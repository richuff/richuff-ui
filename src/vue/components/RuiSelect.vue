<script lang="ts">
import type { SelectOptionInput, SelectOptionItem } from '../../types/index.js';

export interface RuiSelectProps {
  options?: readonly SelectOptionInput[];
  modelValue?: string | number;
  placeholder?: string;
  searchPlaceholder?: string;
  searchable?: boolean | 'auto';
  fullWidth?: boolean;
  disabled?: boolean;
  tooltip?: string;
}
</script>

<script setup lang="ts">
import { computed, nextTick, onBeforeUnmount, ref, watch } from 'vue';
import { cn, computePopperPosition, normalizeSelectOptions } from '../../core/dom.js';
import type { PopperPosition } from '../../types/index.js';
import RuiIcon from './RuiIcon.vue';

const props = withDefaults(defineProps<RuiSelectProps>(), {
  options: () => [],
  modelValue: '',
  placeholder: '请选择...',
  searchPlaceholder: '快速过滤...',
  searchable: 'auto',
  fullWidth: false,
  disabled: false,
  tooltip: '',
});

const emit = defineEmits<{
  'update:modelValue': [value: string];
  change: [value: string, item: SelectOptionItem];
}>();

type RenderEntry =
  | { kind: 'group'; label: string; key: string }
  | { kind: 'option'; item: SelectOptionItem; key: string };

const open = ref(false);
const query = ref('');
const coords = ref<PopperPosition>({ top: 0, left: 0, width: 210, dropUp: false });
const rootRef = ref<HTMLDivElement | null>(null);
const popperRef = ref<HTMLDivElement | null>(null);
const searchRef = ref<HTMLInputElement | null>(null);

const items = computed(() => normalizeSelectOptions(props.options));
const currentValue = computed(() => String(props.modelValue));
const selected = computed(() => items.value.find((i) => i.value === currentValue.value) ?? null);
const filtered = computed(() => {
  const q = query.value.trim().toLowerCase();
  if (!q) return items.value;
  return items.value.filter(
    (i) =>
      i.label.toLowerCase().includes(q) ||
      i.value.toLowerCase().includes(q) ||
      Boolean(i.group && i.group.toLowerCase().includes(q)),
  );
});
const showSearch = computed(
  () => props.searchable === true || (props.searchable === 'auto' && items.value.length > 6),
);

const entries = computed<RenderEntry[]>(() => {
  const list: RenderEntry[] = [];
  let lastGroup: string | null = null;
  for (const item of filtered.value) {
    if (item.group && item.group !== lastGroup) {
      list.push({ kind: 'group', label: item.group, key: `grp_${item.group}` });
      lastGroup = item.group;
    }
    list.push({ kind: 'option', item, key: `opt_${item.group ?? ''}_${item.value}` });
  }
  return list;
});

function updatePosition(): void {
  if (!rootRef.value) return;
  coords.value = computePopperPosition(rootRef.value, { fullWidth: props.fullWidth });
}

function close(): void {
  open.value = false;
  query.value = '';
}

function onPointerDown(e: MouseEvent): void {
  const target = e.target;
  if (!(target instanceof Node)) return;
  if (
    (rootRef.value && rootRef.value.contains(target)) ||
    (popperRef.value && popperRef.value.contains(target))
  ) {
    return;
  }
  close();
}

function onKeyDown(e: KeyboardEvent): void {
  if (e.key === 'Escape') close();
}

function onViewport(e: Event): void {
  if (popperRef.value && e.target instanceof Node && popperRef.value.contains(e.target)) return;
  if (open.value) updatePosition();
}

function selectOption(item: SelectOptionItem): void {
  if (item.disabled) return;
  close();
  emit('update:modelValue', item.value);
  emit('change', item.value, item);
}

watch(open, async (isOpen) => {
  if (isOpen) {
    updatePosition();
    document.addEventListener('mousedown', onPointerDown);
    document.addEventListener('keydown', onKeyDown);
    window.addEventListener('scroll', onViewport, true);
    window.addEventListener('resize', onViewport);
    await nextTick();
    searchRef.value?.focus();
  } else {
    document.removeEventListener('mousedown', onPointerDown);
    document.removeEventListener('keydown', onKeyDown);
    window.removeEventListener('scroll', onViewport, true);
    window.removeEventListener('resize', onViewport);
  }
});

onBeforeUnmount(() => {
  document.removeEventListener('mousedown', onPointerDown);
  document.removeEventListener('keydown', onKeyDown);
  window.removeEventListener('scroll', onViewport, true);
  window.removeEventListener('resize', onViewport);
});
</script>

<template>
  <div ref="rootRef" :class="cn('rui-select', fullWidth ? 'rui-select--full' : '')">
    <button
      type="button"
      :disabled="disabled"
      :data-tooltip="tooltip || selected?.label || undefined"
      aria-haspopup="listbox"
      :aria-expanded="open"
      :class="cn('rui-select__trigger', open ? 'is-open' : '')"
      @click.stop="() => { if (!disabled) open = !open; }"
    >
      <span :class="cn('rui-select__value', selected ? '' : 'is-placeholder')">
        {{ selected ? selected.label : placeholder }}
      </span>
      <RuiIcon name="chevron-down" :size="14" class="rui-select__chevron" />
    </button>

    <Teleport to="body">
      <div
        v-if="open"
        ref="popperRef"
        role="listbox"
        class="rui-select-popper"
        :style="{
          left: `${coords.left}px`,
          top: `${coords.top}px`,
          width: `${coords.width}px`,
          transform: coords.dropUp ? 'translateY(-100%)' : 'none',
          transformOrigin: coords.dropUp ? 'bottom center' : 'top center',
        }"
      >
        <div v-if="showSearch" class="rui-select-popper__search">
          <input
            ref="searchRef"
            type="text"
            :value="query"
            :placeholder="searchPlaceholder"
            class="rui-input"
            style="padding: 6px 10px; font-size: 12px;"
            @input="(e) => { query = (e.target as HTMLInputElement).value; }"
            @click.stop
          />
        </div>
        <div class="rui-select-popper__list">
          <template v-for="entry in entries" :key="entry.key">
            <div v-if="entry.kind === 'group'" class="rui-select-popper__group">
              {{ entry.label }}
            </div>
            <div
              v-else
              role="option"
              :aria-selected="entry.item.value === currentValue"
              :class="cn(
                'rui-select-popper__item',
                entry.item.value === currentValue ? 'is-selected' : '',
                entry.item.disabled ? 'is-disabled' : '',
              )"
              @click.stop="selectOption(entry.item)"
            >
              <span style="overflow: hidden; text-overflow: ellipsis; white-space: nowrap;">
                {{ entry.item.label }}
              </span>
              <RuiIcon
                v-if="entry.item.value === currentValue"
                name="check"
                :size="13"
                style="color: var(--rui-brand-primary);"
              />
            </div>
          </template>
          <div v-if="filtered.length === 0" class="rui-select-popper__empty">未找到匹配项</div>
        </div>
      </div>
    </Teleport>
  </div>
</template>
