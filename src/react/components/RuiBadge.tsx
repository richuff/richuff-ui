import React from 'react';
import { cn } from '../../core/dom.js';
import type { BadgeVariant, StatusDotType } from '../../types/index.js';
import { RuiStatusDot } from './RuiStatusDot.js';

export interface RuiBadgeProps extends React.HTMLAttributes<HTMLSpanElement> {
  variant?: BadgeVariant;
  dotStatus?: StatusDotType | '';
}

export function RuiBadge({
  variant = 'neutral',
  dotStatus = '',
  className = '',
  children,
  ...rest
}: RuiBadgeProps): React.ReactElement {
  return (
    <span className={cn('rui-badge', `rui-badge--${variant}`, className)} {...rest}>
      {dotStatus ? <RuiStatusDot status={dotStatus} /> : null}
      {children}
    </span>
  );
}
