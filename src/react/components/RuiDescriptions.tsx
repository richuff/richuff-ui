import React from 'react';
import { cn } from '../../core/dom.js';
import type { DescriptionItemData } from '../../types/index.js';

export interface RuiDescriptionsProps {
  title?: string;
  columns?: number;
  items: readonly DescriptionItemData[];
  className?: string;
}

export function RuiDescriptions({
  title = '',
  columns = 2,
  items,
  className = '',
}: RuiDescriptionsProps): React.ReactElement {
  return (
    <div className={cn('rui-descriptions', className)}>
      {title ? <div className="rui-descriptions__title">{title}</div> : null}
      <div
        className="rui-descriptions__grid"
        style={{ ['--rui-desc-cols' as string]: String(Math.max(1, columns)) } as React.CSSProperties}
      >
        {items.map((item, idx) => (
          <div
            key={idx}
            className="rui-descriptions__cell"
            style={item.span && item.span > 1 ? { gridColumn: `span ${item.span}` } : undefined}
          >
            <span className="rui-descriptions__label">{item.label}</span>
            <span className="rui-descriptions__value">{item.value}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
