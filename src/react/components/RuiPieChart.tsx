import React from 'react';
import { cn } from '../../core/dom.js';
import { buildPieGeometry, formatCompactNumber, formatPercent } from '../../core/chart.js';
import type { PieChartDataItem } from '../../types/index.js';
import { ChartEmpty, ChartLegend, PieChartSvg } from './chartKit.js';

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
  className?: string;
}

export function RuiPieChart({
  data,
  height = 280,
  donut = false,
  innerRadius = 0.62,
  showLegend = true,
  showPercent = true,
  centerLabel = '',
  centerValue = '',
  ariaLabel = '饼图',
  className = '',
}: RuiPieChartProps): React.ReactElement {
  const rootClass = cn('rui-chart', 'rui-chart--pie', className);

  if (data.length === 0) {
    return (
      <div className={rootClass}>
        <ChartEmpty />
      </div>
    );
  }

  const geometry = buildPieGeometry(data, { width: height, height, donut, innerRadius });

  return (
    <div className={rootClass}>
      <div className="rui-chart__canvas">
        <PieChartSvg
          geometry={geometry}
          ariaLabel={ariaLabel}
          centerLabel={centerLabel}
          centerValue={centerValue}
        />
      </div>
      {showLegend ? (
        <ChartLegend
          variant="pie"
          entries={geometry.slices.map((slice) => ({
            label: slice.name,
            color: slice.color,
            meta: showPercent
              ? `${formatPercent(slice.percent)} · ${formatCompactNumber(slice.value)}`
              : formatCompactNumber(slice.value),
          }))}
        />
      ) : null}
    </div>
  );
}