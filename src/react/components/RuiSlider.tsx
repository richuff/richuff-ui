import React from 'react';
import { cn } from '../../core/dom.js';

export interface RuiSliderProps {
  value: number;
  min?: number;
  max?: number;
  step?: number;
  showValue?: boolean;
  disabled?: boolean;
  className?: string;
  onChange?: (value: number) => void;
}

export function RuiSlider({
  value,
  min = 0,
  max = 100,
  step = 1,
  showValue = true,
  disabled = false,
  className = '',
  onChange,
}: RuiSliderProps): React.ReactElement {
  const clamped = Math.min(max, Math.max(min, value));
  const pct = max === min ? 0 : ((clamped - min) / (max - min)) * 100;

  return (
    <div className={cn('rui-slider', className)}>
      <input
        type="range"
        className="rui-slider__input"
        min={min}
        max={max}
        step={step}
        value={clamped}
        disabled={disabled}
        style={{
          background: `linear-gradient(to right, var(--rui-brand-primary) ${pct}%, #e2e8f0 ${pct}%)`,
        }}
        onChange={(e) => onChange?.(Number(e.target.value))}
      />
      {showValue ? <span className="rui-slider__value">{clamped}</span> : null}
    </div>
  );
}
