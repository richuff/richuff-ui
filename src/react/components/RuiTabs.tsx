import React from 'react';
import { cn } from '../../core/dom.js';
import type { TabItemInput } from '../../types/index.js';
import { RuiIcon } from './RuiIcon.js';

export interface RuiTabsProps {
  items: readonly TabItemInput[];
  value: string;
  className?: string;
  onChange?: (value: string) => void;
}

export function RuiTabs({
  items,
  value,
  className = '',
  onChange,
}: RuiTabsProps): React.ReactElement {
  return (
    <div className={cn('rui-tabs', className)} role="tablist">
      {items.map((item) => {
        const val = typeof item === 'string' ? item : item.value;
        const label = typeof item === 'string' ? item : item.label;
        const icon = typeof item === 'string' ? undefined : item.icon;
        const active = val === value;
        return (
          <button
            key={val}
            type="button"
            role="tab"
            aria-selected={active}
            className={cn('rui-tab', active ? 'is-active' : '')}
            onClick={() => {
              if (val !== value) onChange?.(val);
            }}
          >
            {icon ? <RuiIcon name={icon} size={13} /> : null}
            <span>{label}</span>
          </button>
        );
      })}
    </div>
  );
}
