<script lang="ts">
import type { TabItemInput } from '../../types/index.js';

export interface RuiTabsProps {
  items?: readonly TabItemInput[];
  modelValue?: string;
}
</script>

<script setup lang="ts">
import { computed } from 'vue';
import { cn } from '../../core/dom.js';
import RuiIcon from './RuiIcon.vue';

const props = withDefaults(defineProps<RuiTabsProps>(), {
  items: () => [],
  modelValue: '',
});

const emit = defineEmits<{
  'update:modelValue': [value: string];
  change: [value: string];
}>();

interface NormalizedTab {
  value: string;
  label: string;
  icon?: string;
}

const normalizedItems = computed<NormalizedTab[]>(() =>
  props.items.map((item) =>
    typeof item === 'string'
      ? { value: item, label: item }
      : { value: item.value, label: item.label, icon: item.icon },
  ),
);

function selectTab(val: string): void {
  if (val === props.modelValue) return;
  emit('update:modelValue', val);
  emit('change', val);
}
</script>

<template>
  <div class="rui-tabs" role="tablist">
    <button
      v-for="item in normalizedItems"
      :key="item.value"
      type="button"
      role="tab"
      :aria-selected="item.value === modelValue"
      :class="cn('rui-tab', item.value === modelValue ? 'is-active' : '')"
      @click="selectTab(item.value)"
    >
      <RuiIcon v-if="item.icon" :name="item.icon" :size="13" />
      <span>{{ item.label }}</span>
    </button>
  </div>
</template>
