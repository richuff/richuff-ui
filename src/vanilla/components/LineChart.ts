import type { ChartSeriesData } from '../../types/index.js';
import { buildCartesianGeometry, nextChartId, resolveChartColor } from '../../core/chart.js';
import { bindChartInteraction } from '../../core/chartInteraction.js';
import {
  createChartEmpty,
  createChartLegend,
  createChartRoot,
  renderCartesianSvg,
} from './chartShared.js';

export interface CreateLineChartOptions {
  labels: readonly string[];
  series: readonly ChartSeriesData[];
  height?: number;
  smooth?: boolean;
  area?: boolean;
  showGrid?: boolean;
  showLegend?: boolean;
  yTicks?: number;
  ariaLabel?: string;
  className?: string;
}

export interface LineChartInstance {
  el: HTMLDivElement;
  destroy: () => void;
}

export function createLineChart({
  labels,
  series,
  height = 280,
  smooth = true,
  area = true,
  showLegend = true,
  showGrid = true,
  yTicks = 4,
  ariaLabel = '折线图',
  className = '',
}: CreateLineChartOptions): LineChartInstance {
  const root = createChartRoot(className, 'line');

  if (labels.length === 0 || series.length === 0) {
    root.appendChild(createChartEmpty());
    return { el: root, destroy: () => root.remove() };
  }

  if (showLegend) {
    root.appendChild(
      createChartLegend(
        series.map((item, index) => ({
          label: item.name,
          color: resolveChartColor(index, item.color),
        })),
        'line',
      ),
    );
  }

  const geometry = buildCartesianGeometry(labels, series, {
    mode: 'line',
    height,
    smooth,
    area,
    yTicks,
  });

  const canvas = document.createElement('div');
  canvas.className = 'rui-chart__canvas';
  canvas.appendChild(renderCartesianSvg(geometry, labels, 'line', ariaLabel, showGrid, nextChartId('rui-line')));
  root.appendChild(canvas);

  const unbind = bindChartInteraction(root);
  return {
    el: root,
    destroy: () => {
      unbind();
      root.remove();
    },
  };
}