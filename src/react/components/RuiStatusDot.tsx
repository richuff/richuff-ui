import React from 'react';
import { cn } from '../../core/dom.js';
import type { StatusDotType } from '../../types/index.js';

export interface RuiStatusDotProps extends React.HTMLAttributes<HTMLSpanElement> {
  status?: StatusDotType;
}

export function RuiStatusDot({
  status = 'live',
  className = '',
  ...rest
}: RuiStatusDotProps): React.ReactElement {
  return <span className={cn('rui-status-dot', `rui-status-dot--${status}`, className)} {...rest} />;
}
