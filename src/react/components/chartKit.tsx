import React from 'react';
import type {
  CartesianChartGeometry,
  PieChartGeometry,
} from '../../core/chart.js';
import { formatCompactNumber, formatPercent } from '../../core/chart.js';

// Keep CSS pixels and the SVG viewBox in sync when a panel, drawer or sidebar resizes.
export function useChartWidth(ref: React.RefObject<HTMLDivElement | null>): number {
  const [width, setWidth] = React.useState(640);
  React.useEffect(() => {
    const el = ref.current;
    if (!el || typeof ResizeObserver === 'undefined') return;
    const observer = new ResizeObserver(([entry]) => {
      if (entry && entry.contentRect.width > 0)
        setWidth(Math.max(180, Math.floor(entry.contentRect.width)));
    });
    observer.observe(el);
    return () => observer.disconnect();
  }, [ref]);
  return width;
}

export interface ChartLegendEntry {
  label: string;
  color: string;
  percent?: string;
  value?: string;
}

export interface ChartLegendProps {
  entries: readonly ChartLegendEntry[];
  variant: 'line' | 'bar' | 'pie';
}

export function ChartLegend({ entries, variant }: ChartLegendProps): React.ReactElement {
  return (
    <div className={`rui-chart__legend${variant === 'pie' ? ' rui-chart__legend--pie' : ''}`}>
      {entries.map((entry) =>
        variant === 'pie' ? (
          <div
            key={entry.label}
            className="rui-chart__legend-item"
            data-rui-chart-item={entry.label}
            data-rui-chart-value={entry.value}
            data-rui-chart-meta={entry.percent}
            data-rui-chart-label={entry.label}
          >
            <span className="rui-chart__swatch" style={{ background: entry.color }} />
            <span className="rui-chart__legend-main">
              <span className="rui-chart__legend-row">
                <span className="rui-chart__legend-label">{entry.label}</span>
                <em className="rui-chart__legend-percent">{entry.percent}</em>
              </span>
              <em className="rui-chart__legend-value">{entry.value}</em>
            </span>
          </div>
        ) : (
          <div key={entry.label} className="rui-chart__legend-item" data-rui-chart-item={entry.label}>
            <span className="rui-chart__swatch" style={{ background: entry.color }} />
            <span className="rui-chart__legend-label">{entry.label}</span>
          </div>
        ),
      )}
    </div>
  );
}

export function ChartEmpty(): React.ReactElement {
  return <div className="rui-chart__empty">暂无图表数据</div>;
}

export interface CartesianChartSvgProps {
  geometry: CartesianChartGeometry;
  labels: readonly string[];
  kind: 'line' | 'bar';
  showGrid?: boolean;
  ariaLabel: string;
  gradientId: string;
}

export function CartesianChartSvg({
  geometry,
  labels,
  kind,
  showGrid = true,
  ariaLabel,
  gradientId,
}: CartesianChartSvgProps): React.ReactElement {
  return (
    <svg
      className="rui-chart__svg"
      viewBox={`0 0 ${geometry.width} ${geometry.height}`}
      role="img"
      aria-label={ariaLabel}
      preserveAspectRatio="xMidYMid meet"
    >
      <defs>
        {geometry.series.map((item, index) => (
          <linearGradient key={item.name} id={`${gradientId}-${index}`} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor={item.color} stopOpacity={kind === 'bar' ? 0.95 : 0.22} />
            <stop offset="100%" stopColor={item.color} stopOpacity={kind === 'bar' ? 0.72 : 0.01} />
          </linearGradient>
        ))}
      </defs>

      {geometry.ticks.map((tick) =>
        showGrid || tick.value === 0 ? (
          <line
            key={`grid-${tick.value}`}
            className={tick.value === 0 ? 'rui-chart__axis-line' : 'rui-chart__grid-line'}
            x1={geometry.plot.left}
            x2={geometry.plot.right}
            y1={tick.y}
            y2={tick.y}
          />
        ) : null,
      )}

      {geometry.ticks.map((tick) => (
        <text
          key={`y-${tick.value}`}
          className="rui-chart__axis-label"
          x={geometry.plot.left - 10}
          y={tick.y}
          textAnchor="end"
          dominantBaseline="middle"
        >
          {tick.label}
        </text>
      ))}

      {geometry.xLabels.map((item) => (
        <text
          key={`x-${item.index}`}
          className="rui-chart__x-label"
          x={item.x}
          y={geometry.height - 10}
          textAnchor={item.anchor ?? 'middle'}
        >
          {item.label}
        </text>
      ))}

      {geometry.series.map((item, seriesIndex) => (
        <g
          key={item.name}
          className="rui-chart__series"
          data-rui-chart-item={item.name}
          data-rui-chart-label={item.name}
        >
          {kind === 'line' ? (
            <>
              {item.areaPath ? (
                <path
                  className="rui-chart__area"
                  d={item.areaPath}
                  fill={`url(#${gradientId}-${seriesIndex})`}
                />
              ) : null}
              {item.linePath ? (
                <path className="rui-chart__line" d={item.linePath} stroke={item.color} />
              ) : null}
              {item.points.map((point, index) => (
                <circle
                  key={`${item.name}-${index}`}
                  className="rui-chart__point"
                  cx={point.x}
                  cy={point.y}
                  r={labels.length > 48 ? 1.8 : labels.length > 20 ? 2.4 : 3.2}
                  stroke={item.color}
                  data-tooltip={`${item.name} · ${labels[index] ?? ''}: ${formatCompactNumber(point.value)}`}
                />
              ))}
            </>
          ) : (
            item.bars.map((bar, index) => (
              <rect
                key={`${item.name}-${index}`}
                className="rui-chart__bar"
                x={bar.x}
                y={bar.y}
                width={bar.width}
                height={bar.height}
                rx={bar.radius}
                fill={`url(#${gradientId}-${seriesIndex})`}
                data-tooltip={`${item.name} · ${labels[index] ?? ''}: ${formatCompactNumber(bar.value)}`}
              />
            ))
          )}
        </g>
      ))}
    </svg>
  );
}

export interface PieChartSvgProps {
  geometry: PieChartGeometry;
  ariaLabel: string;
  centerLabel?: string;
  centerValue?: string;
}

export function PieChartSvg({
  geometry,
  ariaLabel,
  centerLabel = '',
  centerValue = '',
}: PieChartSvgProps): React.ReactElement {
  return (
    <svg
      className="rui-chart__svg"
      viewBox={`0 0 ${geometry.width} ${geometry.height}`}
      role="img"
      aria-label={ariaLabel}
      preserveAspectRatio="xMidYMid meet"
    >
      {geometry.innerRadius > 0 ? (
        <circle
          className="rui-chart__track"
          cx={geometry.cx}
          cy={geometry.cy}
          r={(geometry.radius + geometry.innerRadius) / 2}
          strokeWidth={geometry.radius - geometry.innerRadius}
        />
      ) : null}
      {geometry.slices.map((slice) => (
        <path
          key={slice.name}
          className="rui-chart__slice"
          d={slice.path}
          fill={slice.color}
          fillRule="evenodd"
          stroke={geometry.innerRadius > 0 ? slice.color : '#ffffff'}
          strokeWidth={geometry.innerRadius > 0 ? 0 : 2}
          data-rui-chart-item={slice.name}
          data-rui-chart-value={formatCompactNumber(slice.value)}
          data-rui-chart-meta={formatPercent(slice.percent)}
          data-rui-chart-label={slice.name}
          data-tooltip={`${slice.name}: ${formatCompactNumber(slice.value)} (${formatPercent(slice.percent)})`}
        />
      ))}
      {geometry.innerRadius > 0 ? (
        <>
          <text
            className="rui-chart__donut-value"
            x={geometry.cx}
            y={geometry.cy - 6}
            textAnchor="middle"
            dominantBaseline="middle"
            data-rui-chart-center="value"
            data-rui-chart-default={centerValue}
          >
            {centerValue}
          </text>
          <text
            className="rui-chart__donut-label"
            x={geometry.cx}
            y={geometry.cy + 12}
            textAnchor="middle"
            dominantBaseline="middle"
            data-rui-chart-center="label"
            data-rui-chart-default={centerLabel}
          >
            {centerLabel}
          </text>
        </>
      ) : null}
    </svg>
  );
}
