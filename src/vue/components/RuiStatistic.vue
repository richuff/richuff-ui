<script lang="ts">
import type { TrendDirection } from '../../types/index.js';

export interface RuiStatisticProps {
  label: string;
  value: string | number;
  prefix?: string;
  suffix?: string;
  trend?: string;
  trendDirection?: TrendDirection;
}
</script>

<script setup lang="ts">
import { cn } from '../../core/dom.js';

withDefaults(defineProps<RuiStatisticProps>(), {
  prefix: '',
  suffix: '',
  trend: '',
  trendDirection: 'neutral',
});
</script>

<template>
  <div class="rui-statistic">
    <div class="rui-statistic__label">{{ label }}</div>
    <div class="rui-statistic__row">
      <span v-if="prefix" class="rui-statistic__affix">{{ prefix }}</span>
      <span class="rui-statistic__value">{{ value }}</span>
      <span v-if="suffix" class="rui-statistic__affix">{{ suffix }}</span>
    </div>
    <div v-if="trend" :class="cn('rui-statistic__trend', `rui-statistic__trend--${trendDirection}`)">
      {{ trend }}
    </div>
  </div>
</template>
