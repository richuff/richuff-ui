<script lang="ts">
import type { DropdownItemData } from '../../types/index.js';

export interface RuiDropdownProps {
  items?: readonly DropdownItemData[];
}
</script>

<script setup lang="ts">
import { onBeforeUnmount, ref, watch } from 'vue';
import { cn, computePopperPosition } from '../../core/dom.js';
import type { PopperPosition } from '../../types/index.js';
import RuiIcon from './RuiIcon.vue';

withDefaults(defineProps<RuiDropdownProps>(), {
  items: () => [],
});

const emit = defineEmits<{
  select: [key: string, item: DropdownItemData];
}>();

const open = ref(false);
const pos = ref<PopperPosition>({ top: 0, left: 0, width: 168, dropUp: false });
const triggerRef = ref<HTMLDivElement | null>(null);
const menuRef = ref<HTMLDivElement | null>(null);

function onPointer(e: MouseEvent): void {
  const t = e.target;
  if (!(t instanceof Node)) return;
  if (triggerRef.value?.contains(t) || menuRef.value?.contains(t)) return;
  open.value = false;
}

function onKey(e: KeyboardEvent): void {
  if (e.key === 'Escape') open.value = false;
}

watch(open, (isOpen) => {
  if (isOpen) {
    if (triggerRef.value) pos.value = computePopperPosition(triggerRef.value, { minWidth: 168 });
    document.addEventListener('mousedown', onPointer);
    document.addEventListener('keydown', onKey);
  } else {
    document.removeEventListener('mousedown', onPointer);
    document.removeEventListener('keydown', onKey);
  }
});

onBeforeUnmount(() => {
  document.removeEventListener('mousedown', onPointer);
  document.removeEventListener('keydown', onKey);
});

function choose(item: DropdownItemData): void {
  if (item.disabled) return;
  open.value = false;
  emit('select', item.key, item);
}
</script>

<template>
  <div ref="triggerRef" class="rui-dropdown">
    <div @click.stop="open = !open">
      <slot />
    </div>
    <Teleport to="body">
      <div
        v-if="open"
        ref="menuRef"
        role="menu"
        class="rui-dropdown-menu"
        :style="{
          left: `${pos.left}px`,
          top: `${pos.top}px`,
          transform: pos.dropUp ? 'translateY(-100%)' : 'none',
        }"
      >
        <template v-for="item in items" :key="item.key">
          <div v-if="item.divided" class="rui-dropdown-menu__divider" />
          <button
            type="button"
            :disabled="Boolean(item.disabled)"
            :class="cn('rui-dropdown-menu__item', item.danger ? 'is-danger' : '')"
            @click="choose(item)"
          >
            <RuiIcon v-if="item.icon" :name="item.icon" :size="14" />
            <span>{{ item.label }}</span>
          </button>
        </template>
      </div>
    </Teleport>
  </div>
</template>
