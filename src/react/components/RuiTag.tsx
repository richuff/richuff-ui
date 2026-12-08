import React from 'react';
import { cn } from '../../core/dom.js';
import type { BadgeVariant } from '../../types/index.js';
import { RuiIcon } from './RuiIcon.js';

export interface RuiTagProps extends React.HTMLAttributes<HTMLSpanElement> {
  variant?: BadgeVariant;
  closable?: boolean;
  onClose?: () => void;
}

export function RuiTag({
  variant = 'neutral',
  closable = false,
  className = '',
  children,
  onClose,
  ...rest
}: RuiTagProps): React.ReactElement {
  return (
    <span className={cn('rui-tag', `rui-tag--${variant}`, className)} {...rest}>
      <span>{children}</span>
      {closable ? (
        <button
          type="button"
          className="rui-tag__close"
          aria-label="关闭标签"
          onClick={(e) => {
            e.stopPropagation();
            onClose?.();
          }}
        >
          <RuiIcon name="x" size={12} />
        </button>
      ) : null}
    </span>
  );
}
