import React from 'react';
import { cn } from '../../core/dom.js';
import type { ProgressStatus } from '../../types/index.js';

export interface RuiProgressProps {
  percent: number;
  status?: ProgressStatus;
  showText?: boolean;
  className?: string;
}

export function RuiProgress({
  percent,
  status = 'default',
  showText = true,
  className = '',
}: RuiProgressProps): React.ReactElement {
  const clamped = Math.max(0, Math.min(100, Math.round(percent)));
  return (
    <div
      className={cn(
        'rui-progress',
        status !== 'default' ? `rui-progress--${status}` : '',
        className,
      )}
    >
      <div className="rui-progress__track">
        <div className="rui-progress__bar" style={{ width: `${clamped}%` }} />
      </div>
      {showText ? <span className="rui-progress__label">{clamped}%</span> : null}
    </div>
  );
}
