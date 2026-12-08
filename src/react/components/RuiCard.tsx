import React from 'react';
import { cn } from '../../core/dom.js';
import type { CardVariant } from '../../types/index.js';

export interface RuiCardProps extends Omit<React.HTMLAttributes<HTMLDivElement>, 'title'> {
  title?: React.ReactNode;
  extra?: React.ReactNode;
  variant?: CardVariant;
  interactive?: boolean;
}

export function RuiCard({
  title,
  extra,
  variant = 'default',
  interactive = false,
  className = '',
  children,
  ...rest
}: RuiCardProps): React.ReactElement {
  const variantClass =
    variant === 'soft' ? 'rui-card--soft' : variant === 'recessed' ? 'rui-card--recessed' : '';

  return (
    <div
      className={cn('rui-card', variantClass, interactive ? 'rui-card--interactive' : '', className)}
      {...rest}
    >
      {title || extra ? (
        <div className="rui-card__header">
          {title ? <h3 className="rui-card__title">{title}</h3> : <span />}
          {extra ?? null}
        </div>
      ) : null}
      <div className="rui-card__body">{children}</div>
    </div>
  );
}
