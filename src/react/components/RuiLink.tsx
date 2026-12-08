import React from 'react';
import { cn } from '../../core/dom.js';
import type { LinkVariant } from '../../types/index.js';
import { RuiIcon } from './RuiIcon.js';

export interface RuiLinkProps extends React.AnchorHTMLAttributes<HTMLAnchorElement> {
  variant?: LinkVariant;
  underline?: boolean;
  disabled?: boolean;
  icon?: string;
}

export function RuiLink({
  variant = 'primary',
  underline = true,
  disabled = false,
  icon = '',
  href = '#',
  className = '',
  children,
  onClick,
  ...rest
}: RuiLinkProps): React.ReactElement {
  return (
    <a
      href={disabled ? undefined : href}
      aria-disabled={disabled || undefined}
      className={cn(
        'rui-link',
        `rui-link--${variant}`,
        underline ? 'is-underline' : '',
        disabled ? 'is-disabled' : '',
        className,
      )}
      onClick={(e) => {
        if (disabled) {
          e.preventDefault();
          return;
        }
        onClick?.(e);
      }}
      {...rest}
    >
      {icon ? <RuiIcon name={icon} size={14} /> : null}
      {children}
    </a>
  );
}
