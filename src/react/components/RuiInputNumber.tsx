import React from 'react';
import { cn } from '../../core/dom.js';
import { RuiIcon } from './RuiIcon.js';

export interface RuiInputNumberProps {
  value: number;
  min?: number;
  max?: number;
  step?: number;
  disabled?: boolean;
  className?: string;
  onChange?: (value: number) => void;
}

export function RuiInputNumber({
  value,
  min = Number.NEGATIVE_INFINITY,
  max = Number.POSITIVE_INFINITY,
  step = 1,
  disabled = false,
  className = '',
  onChange,
}: RuiInputNumberProps): React.ReactElement {
  const clamp = (n: number): number => Math.min(max, Math.max(min, Number(n.toFixed(6))));

  return (
    <div className={cn('rui-input-number', disabled ? 'is-disabled' : '', className)}>
      <button
        type="button"
        className="rui-input-number__btn"
        aria-label="减少"
        disabled={disabled || value <= min}
        onClick={() => onChange?.(clamp(value - step))}
      >
        <RuiIcon name="minus" size={13} />
      </button>
      <input
        type="text"
        inputMode="decimal"
        className="rui-input-number__input"
        disabled={disabled}
        value={String(value)}
        onChange={(e) => {
          const parsed = Number(e.target.value);
          if (Number.isFinite(parsed)) onChange?.(clamp(parsed));
        }}
      />
      <button
        type="button"
        className="rui-input-number__btn"
        aria-label="增加"
        disabled={disabled || value >= max}
        onClick={() => onChange?.(clamp(value + step))}
      >
        <RuiIcon name="plus" size={13} />
      </button>
    </div>
  );
}
