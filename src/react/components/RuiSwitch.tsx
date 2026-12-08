import React from 'react';
import { cn } from '../../core/dom.js';

export interface RuiSwitchProps {
  checked?: boolean;
  label?: React.ReactNode;
  disabled?: boolean;
  className?: string;
  onChange?: (checked: boolean) => void;
}

export function RuiSwitch({
  checked = false,
  label,
  disabled = false,
  className = '',
  onChange,
}: RuiSwitchProps): React.ReactElement {
  return (
    <label className={cn('rui-switch', disabled ? 'rui-switch--disabled' : '', className)}>
      <button
        type="button"
        role="switch"
        aria-checked={checked}
        disabled={disabled}
        className={cn('rui-switch__track', checked ? 'is-checked' : '')}
        onClick={() => {
          if (!disabled) onChange?.(!checked);
        }}
      >
        <span className="rui-switch__thumb" />
      </button>
      {label ? <span>{label}</span> : null}
    </label>
  );
}
