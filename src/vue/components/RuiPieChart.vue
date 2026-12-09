<script lang="ts">
import type { PieChartDataItem } from '../../types/index.js';

export interface RuiPieChartProps {
  data: readonly PieChartDataItem[];
  height?: number;
  donut?: boolean;
  innerRadius?: number;
  showLegend?: boolean;
  showPercent?: boolean;
  centerLabel?: string;
  centerValue?: string;
  ariaLabel?: string;
}
</script>

<script setup lang="ts">
import { computed } from 'vue';
import { buildPieGeometry, formatCompactNumber, formatPercent } from '../../core/chart.js';

const props = withDefaults(defineProps<RuiPieChartProps>(), {
  height: 280,
  donut: false,
  innerRadius: 0.62,
  showLegend: true,
  showPercent: true,
  centerLabel: '',
  centerValue: '',
  ariaLabel: '饼图',
});

const geometry = computed(() =>
  buildPieGeometry(props.data, {
    width: props.height,
    height: props.height,
    donut: props.donut,
    innerRadius: props.innerRadius,
  }),
);
const legendEntries = computed(() =>
  geometry.value.slices.map((slice) => ({
    label: slice.name,
    color: slice.color,
    meta: props.showPercent
      ? `${formatPercent(slice.percent)} · ${formatCompactNumber(slice.value)}`
      : formatCompactNumber(slice.value),
  })),
);
</script>

<template>
  <div class="rui-chart rui-chart--pie">
    <div v-if="data.length === 0" class="rui-chart__empty">暂无图表数据</div>
    <template v-else>
      <div class="rui-chart__canvas">
        <svg
          class="rui-chart__svg"
          :viewBox="`0 0 ${geometry.width} ${geometry.height}`"
          role="img"
          :aria-label="ariaLabel"
          preserveAspectRatio="xMidYMid meet"
        >
          <circle
            v-if="geometry.innerRadius > 0"
            class="rui-chart__donut-hole"
            :cx="geometry.cx"
            :cy="geometry.cy"
            :r="geometry.innerRadius"
          />
          <path
            v-for="slice in geometry.slices"
            :key="slice.name"
            class="rui-chart__slice"
            :d="slice.path"
            :fill="slice.color"
            fill-rule="evenodd"
            :data-tooltip="`${slice.name}: ${formatCompactNumber(slice.value)} (${formatPercent(slice.percent)})`"
          />
          <template v-if="geometry.innerRadius > 0 && (centerLabel || centerValue)">
            <text
              v-if="centerValue"
              class="rui-chart__donut-value"
              :x="geometry.cx"
              :y="centerLabel ? geometry.cy - 2 : geometry.cy"
              text-anchor="middle"
              dominant-baseline="middle"
            >
              {{ centerValue }}
            </text>
            <text
              v-if="centerLabel"
              class="rui-chart__donut-label"
              :x="geometry.cx"
              :y="centerValue ? geometry.cy + 22 : geometry.cy"
              text-anchor="middle"
              dominant-baseline="middle"
            >
              {{ centerLabel }}
            </text>
          </template>
        </svg>
      </div>
      <div v-if="showLegend" class="rui-chart__legend rui-chart__legend--pie">
        <div v-for="entry in legendEntries" :key="entry.label" class="rui-chart__legend-item">
          <span class="rui-chart__swatch" :style="{ background: entry.color }" />
          <span class="rui-chart__legend-label">{{ entry.label }}</span>
          <em class="rui-chart__legend-value">{{ entry.meta }}</em>
        </div>
      </div>
    </template>
  </div>
</template>