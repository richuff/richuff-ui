import React from 'react';
import { cn } from '../../core/dom.js';
import type { RadioOptionItem } from '../../types/index.js';

export interface RuiRadioGroupProps {
  options: readonly RadioOptionItem[];
  value: string;
  direction?: 'horizontal' | 'vertical';
  disabled?: boolean;
  className?: string;
  onChange?: (value: string) => void;
}

export function RuiRadioGroup({
  options,
  value,
  direction = 'horizontal',
  disabled = false,
  className = '',
  onChange,
}: RuiRadioGroupProps): React.ReactElement {
  return (
    <div
      role="radiogroup"
      className={cn(
        'rui-radio-group',
        direction === 'vertical' ? 'rui-radio-group--vertical' : '',
        className,
      )}
    >
      {options.map((opt) => {
        const isDisabled = Boolean(disabled || opt.disabled);
        const active = opt.value === value;
        return (
          <label key={opt.value} className={cn('rui-radio', isDisabled ? 'is-disabled' : '')}>
            <button
              type="button"
              role="radio"
              aria-checked={active}
              disabled={isDisabled}
              className={cn('rui-radio__circle', active ? 'is-checked' : '')}
              onClick={() => {
                if (!isDisabled && !active) onChange?.(opt.value);
              }}
            >
              <span className="rui-radio__dot" />
            </button>
            <span>{opt.label}</span>
          </label>
        );
      })}
    </div>
  );
}
