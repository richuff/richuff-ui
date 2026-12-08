import React from 'react';
import { cn } from '../../core/dom.js';
import type { SpaceAlign, SpaceSize } from '../../types/index.js';

export interface RuiSpaceProps extends React.HTMLAttributes<HTMLDivElement> {
  direction?: 'horizontal' | 'vertical';
  size?: SpaceSize;
  wrap?: boolean;
  align?: SpaceAlign;
}

export function RuiSpace({
  direction = 'horizontal',
  size = 'md',
  wrap = true,
  align = 'center',
  className = '',
  children,
  ...rest
}: RuiSpaceProps): React.ReactElement {
  return (
    <div
      className={cn(
        'rui-space',
        direction === 'vertical' ? 'rui-space--vertical' : '',
        wrap ? 'rui-space--wrap' : '',
        `rui-space--${size}`,
        `rui-space--align-${align}`,
        className,
      )}
      {...rest}
    >
      {children}
    </div>
  );
}
