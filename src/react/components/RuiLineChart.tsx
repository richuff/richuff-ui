import React, { useEffect, useId, useRef } from 'react';
import { cn } from '../../core/dom.js';
import { buildCartesianGeometry, resolveChartColor } from '../../core/chart.js';
import { bindChartInteraction } from '../../core/chartInteraction.js';
import type { ChartSeriesData } from '../../types/index.js';
import { CartesianChartSvg, ChartEmpty, ChartLegend, useChartWidth } from './chartKit.js';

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
  className?: string;
}

export function RuiLineChart({
  labels,
  series,
  height = 210,
  smooth = true,
  area = true,
  showLegend = true,
  showGrid = true,
  yTicks = 4,
  ariaLabel = '折线图',
  className = '',
}: RuiLineChartProps): React.ReactElement {
  const gradientId = `rui-line-${useId().replace(/:/g, '')}`;
  const rootRef = useRef<HTMLDivElement>(null);
  const width = useChartWidth(rootRef);
  const rootClass = cn('rui-chart', 'rui-chart--line', className);

  useEffect(() => {
    const el = rootRef.current;
    if (!el) return undefined;
    return bindChartInteraction(el);
  }, []);

  if (labels.length === 0 || series.length === 0) {
    return (
      <div ref={rootRef} className={rootClass}>
        <ChartEmpty />
      </div>
    );
  }

  const geometry = buildCartesianGeometry(labels, series, {
    width,
    mode: 'line',
    height,
    smooth,
    area,
    yTicks,
  });

  return (
    <div ref={rootRef} className={rootClass}>
      {showLegend ? (
        <ChartLegend
          variant="line"
          entries={series.map((item, index) => ({
            label: item.name,
            color: resolveChartColor(index, item.color),
          }))}
        />
      ) : null}
      <div className="rui-chart__canvas">
        <CartesianChartSvg
          geometry={geometry}
          labels={labels}
          kind="line"
          showGrid={showGrid}
          ariaLabel={ariaLabel}
          gradientId={gradientId}
        />
      </div>
    </div>
  );
}
