<script lang="ts">
import type { ChartSeriesData } from '../../types/index.js';

export interface RuiLineChartProps {
  labels: readonly string[];
  series: readonly ChartSeriesData[];
  height?: number;
  smooth?: boolean;
  area?: boolean;
  showGrid?: boolean;
  showLegend?: boolean;
  yTicks?: number;
  ariaLabel?: string;
}
</script>

<script setup lang="ts">
import { computed, onMounted, onUnmounted, ref } from 'vue';
import { buildCartesianGeometry, nextChartId, resolveChartColor, formatCompactNumber } from '../../core/chart.js';
import { bindChartInteraction } from '../../core/chartInteraction.js';

const props = withDefaults(defineProps<RuiLineChartProps>(), {
  height: 280,
  smooth: true,
  area: true,
  showGrid: true,
  showLegend: true,
  yTicks: 4,
  ariaLabel: '折线图',
});

const gradientId = nextChartId('rui-line');
const rootRef = ref<HTMLElement | null>(null);
let unbind: (() => void) | null = null;

onMounted(() => {
  if (rootRef.value) unbind = bindChartInteraction(rootRef.value);
});
onUnmounted(() => {
  unbind?.();
  unbind = null;
});

const hasData = computed(() => props.labels.length > 0 && props.series.length > 0);
const geometry = computed(() =>
  buildCartesianGeometry(props.labels, props.series, {
    mode: 'line',
    height: props.height,
    smooth: props.smooth,
    area: props.area,
    yTicks: props.yTicks,
  }),
);
const legendEntries = computed(() =>
  props.series.map((item, index) => ({
    label: item.name,
    color: resolveChartColor(index, item.color),
  })),
);
</script>

<template>
  <div ref="rootRef" class="rui-chart rui-chart--line">
    <div v-if="!hasData" class="rui-chart__empty">暂无图表数据</div>
    <template v-else>
      <div v-if="showLegend" class="rui-chart__legend">
        <div v-for="entry in legendEntries" :key="entry.label" class="rui-chart__legend-item" :data-rui-chart-item="entry.label">
          <span class="rui-chart__swatch" :style="{ background: entry.color }" />
          <span class="rui-chart__legend-label">{{ entry.label }}</span>
        </div>
      </div>
      <div class="rui-chart__canvas">
        <svg
          class="rui-chart__svg"
          :viewBox="`0 0 ${geometry.width} ${geometry.height}`"
          role="img"
          :aria-label="ariaLabel"
          preserveAspectRatio="xMidYMid meet"
        >
          <defs>
            <linearGradient
              v-for="(item, seriesIndex) in geometry.series"
              :id="`${gradientId}-${seriesIndex}`"
              :key="item.name"
              x1="0"
              y1="0"
              x2="0"
              y2="1"
            >
              <stop offset="0%" :stop-color="item.color" stop-opacity="0.22" />
              <stop offset="100%" :stop-color="item.color" stop-opacity="0.01" />
            </linearGradient>
          </defs>

          <template v-for="tick in geometry.ticks" :key="`grid-${tick.value}`">
            <line
              v-if="showGrid || tick.value === 0"
              :class="tick.value === 0 ? 'rui-chart__axis-line' : 'rui-chart__grid-line'"
              :x1="geometry.plot.left"
              :x2="geometry.plot.right"
              :y1="tick.y"
              :y2="tick.y"
            />
          </template>

          <text
            v-for="tick in geometry.ticks"
            :key="`y-${tick.value}`"
            class="rui-chart__axis-label"
            :x="geometry.plot.left - 10"
            :y="tick.y"
            text-anchor="end"
            dominant-baseline="middle"
          >
            {{ tick.label }}
          </text>

          <text
            v-for="item in geometry.xLabels"
            :key="`x-${item.label}`"
            class="rui-chart__x-label"
            :x="item.x"
            :y="geometry.height - 12"
            text-anchor="middle"
          >
            {{ item.label }}
          </text>

          <g
            v-for="(item, seriesIndex) in geometry.series"
            :key="item.name"
            class="rui-chart__series"
            :data-rui-chart-item="item.name"
            :data-rui-chart-label="item.name"
          >
            <path
              v-if="item.areaPath"
              class="rui-chart__area"
              :d="item.areaPath"
              :fill="`url(#${gradientId}-${seriesIndex})`"
            />
            <path v-if="item.linePath" class="rui-chart__line" :d="item.linePath" :stroke="item.color" />
            <circle
              v-for="(point, index) in item.points"
              :key="`${item.name}-${index}`"
              class="rui-chart__point"
              :cx="point.x"
              :cy="point.y"
              r="3.4"
              :stroke="item.color"
              :data-tooltip="`${item.name} · ${labels[index] ?? ''}: ${formatCompactNumber(point.value)}`"
            />
          </g>
        </svg>
      </div>
    </template>
  </div>
</template>