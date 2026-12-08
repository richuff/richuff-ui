import React from 'react';
import { cn } from '../../core/dom.js';
import { RuiIcon } from './RuiIcon.js';

export interface RuiDatePickerProps {
  value: string;
  min?: string;
  max?: string;
  disabled?: boolean;
  className?: string;
  onChange?: (value: string) => void;
}

export function RuiDatePicker({
  value,
  min,
  max,
  disabled = false,
  className = '',
  onChange,
}: RuiDatePickerProps): React.ReactElement {
  return (
    <div className={cn('rui-date-picker', className)}>
      <RuiIcon name="clock" size={14} className="rui-date-picker__icon" />
      <input
        type="date"
        className="rui-date-picker__input"
        value={value}
        min={min}
        max={max}
        disabled={disabled}
        onChange={(e) => onChange?.(e.target.value)}
      />
    </div>
  );
}
