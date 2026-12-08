import React from 'react';
import { cn } from '../../core/dom.js';
import type { ButtonSize, ButtonVariant } from '../../types/index.js';
import { RuiIcon } from './RuiIcon.js';

export interface RuiButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  size?: ButtonSize;
  icon?: string;
  loading?: boolean;
  tooltip?: string;
}

export function RuiButton({
  variant = 'primary',
  size = 'md',
  icon = '',
  loading = false,
  disabled = false,
  tooltip,
  className = '',
  type = 'button',
  children,
  ...rest
}: RuiButtonProps): React.ReactElement {
  return (
    <button
      type={type}
      disabled={Boolean(disabled || loading)}
      data-tooltip={tooltip || undefined}
      className={cn('rui-btn', `rui-btn--${variant}`, `rui-btn--${size}`, className)}
      {...rest}
    >
      {loading ? (
        <RuiIcon name="loader-circle" size={14} spin />
      ) : icon ? (
        <RuiIcon name={icon} size={14} />
      ) : null}
      {children}
    </button>
  );
}
