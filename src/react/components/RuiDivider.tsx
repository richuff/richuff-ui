import React from 'react';
import { cn } from '../../core/dom.js';
import type { DividerAlign, DividerOrientation } from '../../types/index.js';

export interface RuiDividerProps {
  orientation?: DividerOrientation;
  align?: DividerAlign;
  dashed?: boolean;
  className?: string;
  children?: React.ReactNode;
}

export function RuiDivider({
  orientation = 'horizontal',
  align = 'center',
  dashed = false,
  className = '',
  children,
}: RuiDividerProps): React.ReactElement {
  if (orientation === 'vertical') {
    return (
      <span
        role="separator"
        className={cn('rui-divider--vertical', dashed ? 'rui-divider--dashed' : '', className)}
      />
    );
  }
  return (
    <div
      role="separator"
      className={cn(
        'rui-divider',
        dashed ? 'rui-divider--dashed' : '',
        children ? `rui-divider--${align}` : '',
        className,
      )}
    >
      {children ? <span className="rui-divider__text">{children}</span> : null}
    </div>
  );
}
