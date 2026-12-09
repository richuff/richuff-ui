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
import { computed, onMounted, onUnmounted, ref } from 'vue';
import { buildPieGeometry, formatCompactNumber, formatPercent } from '../../core/chart.js';
import { bindChartInteraction } from '../../core/chartInteraction.js';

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

const rootRef = ref<HTMLElement | null>(null);
let unbind: (() => void) | null = null;

onMounted(() => {
  if (rootRef.value) unbind = bindChartInteraction(rootRef.value);
});
onUnmounted(() => {
  unbind?.();
  unbind = null;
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
    value: formatCompactNumber(slice.value),
    percent: props.showPercent ? formatPercent(slice.percent) : '',
  })),
);
</script>

<template>
  <div ref="rootRef" class="rui-chart rui-chart--pie">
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
            class="rui-chart__track"
            :cx="geometry.cx"
            :cy="geometry.cy"
            :r="(geometry.radius + geometry.innerRadius) / 2"
            :stroke-width="geometry.radius - geometry.innerRadius"
          />
          <path
            v-for="slice in geometry.slices"
            :key="slice.name"
            class="rui-chart__slice"
            :d="slice.path"
            :fill="slice.color"
            fill-rule="evenodd"
            :stroke="geometry.innerRadius > 0 ? slice.color : '#ffffff'"
            :stroke-width="geometry.innerRadius > 0 ? 0 : 2"
            :data-rui-chart-item="slice.name"
            :data-rui-chart-value="formatCompactNumber(slice.value)"
            :data-rui-chart-meta="formatPercent(slice.percent)"
            :data-rui-chart-label="slice.name"
            :data-tooltip="`${slice.name}: ${formatCompactNumber(slice.value)} (${formatPercent(slice.percent)})`"
          />
          <template v-if="geometry.innerRadius > 0">
            <text
              class="rui-chart__donut-value"
              :x="geometry.cx"
              :y="geometry.cy - 8"
              text-anchor="middle"
              dominant-baseline="middle"
              data-rui-chart-center="value"
              :data-rui-chart-default="centerValue"
            >
              {{ centerValue }}
            </text>
            <text
              class="rui-chart__donut-label"
              :x="geometry.cx"
              :y="geometry.cy + 14"
              text-anchor="middle"
              dominant-baseline="middle"
              data-rui-chart-center="label"
              :data-rui-chart-default="centerLabel"
            >
              {{ centerLabel }}
            </text>
          </template>
        </svg>
      </div>
      <div v-if="showLegend" class="rui-chart__legend rui-chart__legend--pie">
        <div
          v-for="entry in legendEntries"
          :key="entry.label"
          class="rui-chart__legend-item"
          :data-rui-chart-item="entry.label"
          :data-rui-chart-value="entry.value"
          :data-rui-chart-meta="entry.percent"
          :data-rui-chart-label="entry.label"
        >
          <span class="rui-chart__swatch" :style="{ background: entry.color }" />
          <span class="rui-chart__legend-main">
            <span class="rui-chart__legend-row">
              <span class="rui-chart__legend-label">{{ entry.label }}</span>
              <em class="rui-chart__legend-percent">{{ entry.percent }}</em>
            </span>
            <em class="rui-chart__legend-value">{{ entry.value }}</em>
          </span>
        </div>
      </div>
    </template>
  </div>
</template>