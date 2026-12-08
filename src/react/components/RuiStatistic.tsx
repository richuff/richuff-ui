import React from 'react';
import { cn } from '../../core/dom.js';
import type { TrendDirection } from '../../types/index.js';

export interface RuiStatisticProps {
  label: string;
  value: string | number;
  prefix?: string;
  suffix?: string;
  trend?: string;
  trendDirection?: TrendDirection;
  className?: string;
}

export function RuiStatistic({
  label,
  value,
  prefix = '',
  suffix = '',
  trend = '',
  trendDirection = 'neutral',
  className = '',
}: RuiStatisticProps): React.ReactElement {
  return (
    <div className={cn('rui-statistic', className)}>
      <div className="rui-statistic__label">{label}</div>
      <div className="rui-statistic__row">
        {prefix ? <span className="rui-statistic__affix">{prefix}</span> : null}
        <span className="rui-statistic__value">{value}</span>
        {suffix ? <span className="rui-statistic__affix">{suffix}</span> : null}
      </div>
      {trend ? (
        <div className={cn('rui-statistic__trend', `rui-statistic__trend--${trendDirection}`)}>
          {trend}
        </div>
      ) : null}
    </div>
  );
}
