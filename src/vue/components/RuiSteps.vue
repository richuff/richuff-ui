<script lang="ts">
import type { StepItemData } from '../../types/index.js';

export interface RuiStepsProps {
  items?: readonly StepItemData[];
  current?: number;
}
</script>

<script setup lang="ts">
import { cn } from '../../core/dom.js';
import type { StepStatus } from '../../types/index.js';
import RuiIcon from './RuiIcon.vue';

const props = withDefaults(defineProps<RuiStepsProps>(), {
  items: () => [],
  current: 0,
});

function resolveStatus(item: StepItemData, idx: number): StepStatus {
  return item.status ?? (idx < props.current ? 'finish' : idx === props.current ? 'process' : 'wait');
}
</script>

<template>
  <div class="rui-steps">
    <div
      v-for="(item, idx) in items"
      :key="idx"
      :class="cn('rui-step', `rui-step--${resolveStatus(item, idx)}`)"
    >
      <span class="rui-step__icon">
        <RuiIcon v-if="resolveStatus(item, idx) === 'finish'" name="check" :size="13" />
        <RuiIcon v-else-if="resolveStatus(item, idx) === 'error'" name="x" :size="13" />
        <template v-else>{{ idx + 1 }}</template>
      </span>
      <div>
        <div class="rui-step__title">{{ item.title }}</div>
        <div v-if="item.description" class="rui-step__desc">{{ item.description }}</div>
      </div>
    </div>
  </div>
</template>
