import React, { useEffect, useId, useRef } from 'react';
import { cn } from '../../core/dom.js';
import { buildCartesianGeometry, resolveChartColor } from '../../core/chart.js';
import { bindChartInteraction } from '../../core/chartInteraction.js';
import type { ChartSeriesData } from '../../types/index.js';
import { CartesianChartSvg, ChartEmpty, ChartLegend, useChartWidth } from './chartKit.js';

export interface RuiBarChartProps {
  labels: readonly string[];
  series: readonly ChartSeriesData[];
  height?: number;
  showGrid?: boolean;
  showLegend?: boolean;
  yTicks?: number;
  ariaLabel?: string;
  className?: string;
}

export function RuiBarChart({
  labels,
  series,
  height = 210,
  showLegend = true,
  showGrid = true,
  yTicks = 4,
  ariaLabel = '柱状图',
  className = '',
}: RuiBarChartProps): React.ReactElement {
  const gradientId = `rui-bar-${useId().replace(/:/g, '')}`;
  const rootRef = useRef<HTMLDivElement>(null);
  const width = useChartWidth(rootRef);
  const rootClass = cn('rui-chart', 'rui-chart--bar', className);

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
    mode: 'bar',
    height,
    yTicks,
  });

  return (
    <div ref={rootRef} className={rootClass}>
      {showLegend ? (
        <ChartLegend
          variant="bar"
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
          kind="bar"
          showGrid={showGrid}
          ariaLabel={ariaLabel}
          gradientId={gradientId}
        />
      </div>
    </div>
  );
}
