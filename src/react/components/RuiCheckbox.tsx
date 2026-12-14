import React from 'react';
import { cn } from '../../core/dom.js';
import { RuiIcon } from './RuiIcon.js';

export interface RuiCheckboxProps {
  checked?: boolean;
  indeterminate?: boolean;
  label?: React.ReactNode;
  ariaLabel?: string;
  disabled?: boolean;
  className?: string;
  onChange?: (checked: boolean) => void;
}

export function RuiCheckbox({
  checked = false,
  indeterminate = false,
  label,
  ariaLabel,
  disabled = false,
  className = '',
  onChange,
}: RuiCheckboxProps): React.ReactElement {
  return (
    <label className={cn('rui-checkbox', disabled ? 'is-disabled' : '', className)}>
      <button
        type="button"
        role="checkbox"
        aria-label={ariaLabel}
        aria-checked={indeterminate ? 'mixed' : checked}
        disabled={disabled}
        className={cn(
          'rui-checkbox__box',
          checked ? 'is-checked' : '',
          !checked && indeterminate ? 'is-indeterminate' : '',
        )}
        onClick={() => {
          if (!disabled) onChange?.(!checked);
        }}
      >
        {checked ? (
          <RuiIcon name="check" size={12} strokeWidth={2.5} />
        ) : indeterminate ? (
          <RuiIcon name="minus" size={12} strokeWidth={2.5} />
        ) : null}
      </button>
      {label ? <span>{label}</span> : null}
    </label>
  );
}
