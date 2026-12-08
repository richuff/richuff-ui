import React from 'react';
import { cn } from '../../core/dom.js';
import type { BreadcrumbItemData } from '../../types/index.js';
import { RuiIcon } from './RuiIcon.js';

export interface RuiBreadcrumbProps {
  items: readonly BreadcrumbItemData[];
  separator?: string;
  className?: string;
  onSelect?: (item: BreadcrumbItemData, index: number) => void;
}

export function RuiBreadcrumb({
  items,
  separator = '/',
  className = '',
  onSelect,
}: RuiBreadcrumbProps): React.ReactElement {
  return (
    <nav aria-label="Breadcrumb" className={cn('rui-breadcrumb', className)}>
      {items.map((item, idx) => {
        const isLast = idx === items.length - 1;
        return (
          <React.Fragment key={idx}>
            {isLast ? (
              <span className="rui-breadcrumb__item is-current">
                {item.icon ? <RuiIcon name={item.icon} size={13} /> : null}
                <span>{item.label}</span>
              </span>
            ) : (
              <a
                href={item.href ?? '#'}
                className="rui-breadcrumb__item"
                onClick={(e) => {
                  if (!item.href) e.preventDefault();
                  onSelect?.(item, idx);
                }}
              >
                {item.icon ? <RuiIcon name={item.icon} size={13} /> : null}
                <span>{item.label}</span>
              </a>
            )}
            {!isLast ? <span className="rui-breadcrumb__sep">{separator}</span> : null}
          </React.Fragment>
        );
      })}
    </nav>
  );
}
