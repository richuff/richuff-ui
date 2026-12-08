import React from 'react';
import { cn } from '../../core/dom.js';

export interface RuiInputProps {
  value?: string;
  defaultValue?: string;
  placeholder?: string;
  disabled?: boolean;
  textarea?: boolean;
  rows?: number;
  type?: string;
  className?: string;
  style?: React.CSSProperties;
  onChange?: (value: string, event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => void;
}

export function RuiInput({
  value,
  defaultValue,
  placeholder = '',
  disabled = false,
  textarea = false,
  rows = 3,
  type = 'text',
  className = '',
  style,
  onChange,
}: RuiInputProps): React.ReactElement {
  if (textarea) {
    return (
      <textarea
        className={cn('rui-textarea', className)}
        rows={rows}
        value={value}
        defaultValue={defaultValue}
        placeholder={placeholder}
        disabled={disabled}
        style={style}
        onChange={(e) => onChange?.(e.target.value, e)}
      />
    );
  }

  return (
    <input
      type={type}
      className={cn('rui-input', className)}
      value={value}
      defaultValue={defaultValue}
      placeholder={placeholder}
      disabled={disabled}
      style={style}
      onChange={(e) => onChange?.(e.target.value, e)}
    />
  );
}
