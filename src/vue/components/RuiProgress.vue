<script lang="ts">
import type { ProgressStatus } from '../../types/index.js';

export interface RuiProgressProps {
  percent?: number;
  status?: ProgressStatus;
  showText?: boolean;
}
</script>

<script setup lang="ts">
import { computed } from 'vue';
import { cn } from '../../core/dom.js';

const props = withDefaults(defineProps<RuiProgressProps>(), {
  percent: 0,
  status: 'default',
  showText: true,
});

const clamped = computed(() => Math.max(0, Math.min(100, Math.round(props.percent))));
</script>

<template>
  <div :class="cn('rui-progress', status !== 'default' ? `rui-progress--${status}` : '')">
    <div class="rui-progress__track">
      <div class="rui-progress__bar" :style="{ width: `${clamped}%` }" />
    </div>
    <span v-if="showText" class="rui-progress__label">{{ clamped }}%</span>
  </div>
</template>
