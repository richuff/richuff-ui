import React, { useState } from 'react';
import { cn } from '../../core/dom.js';
import { RuiIcon } from './RuiIcon.js';

export interface RuiInputProps {
  value?: string;
  defaultValue?: string;
  placeholder?: string;
  disabled?: boolean;
  textarea?: boolean;
  rows?: number;
  type?: string;
  showPassword?: boolean;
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
  showPassword = false,
  className = '',
  style,
  onChange,
}: RuiInputProps): React.ReactElement {
  const [passwordVisible, setPasswordVisible] = useState<boolean>(false);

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

  const resolvedType = showPassword ? (passwordVisible ? 'text' : 'password') : type;

  if (!showPassword) {
    return (
      <input
        type={resolvedType}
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

  return (
    <div className={cn('rui-input-wrap', className)} style={style}>
      <input
        type={resolvedType}
        className="rui-input rui-input--has-toggle"
        value={value}
        defaultValue={defaultValue}
        placeholder={placeholder}
        disabled={disabled}
        onChange={(e) => onChange?.(e.target.value, e)}
      />
      <button
        type="button"
        disabled={disabled}
        className={cn('rui-input__toggle', passwordVisible ? 'is-visible' : '')}
        aria-label={passwordVisible ? '隐藏密码' : '显示密码'}
        title={passwordVisible ? '隐藏密码' : '显示密码'}
        onMouseDown={(e) => e.preventDefault()}
        onClick={() => setPasswordVisible((prev) => !prev)}
      >
        <RuiIcon name="sparkles" size={14} />
      </button>
    </div>
  );
}
