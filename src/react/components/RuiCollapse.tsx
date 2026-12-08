import React, { useState } from 'react';
import { cn } from '../../core/dom.js';
import type { CollapseItemData } from '../../types/index.js';
import { RuiIcon } from './RuiIcon.js';

export interface RuiCollapseProps {
  items: readonly CollapseItemData[];
  defaultActiveKeys?: readonly string[];
  accordion?: boolean;
  className?: string;
  onChange?: (keys: string[]) => void;
}

export function RuiCollapse({
  items,
  defaultActiveKeys = [],
  accordion = false,
  className = '',
  onChange,
}: RuiCollapseProps): React.ReactElement {
  const [openKeys, setOpenKeys] = useState<string[]>([...defaultActiveKeys]);

  const toggle = (key: string): void => {
    const exists = openKeys.includes(key);
    let next: string[];
    if (exists) next = openKeys.filter((k) => k !== key);
    else next = accordion ? [key] : [...openKeys, key];
    setOpenKeys(next);
    onChange?.(next);
  };

  return (
    <div className={cn('rui-collapse', className)}>
      {items.map((item) => {
        const isOpen = openKeys.includes(item.key);
        return (
          <div key={item.key} className={cn('rui-collapse__item', isOpen ? 'is-open' : '')}>
            <button
              type="button"
              className="rui-collapse__header"
              disabled={Boolean(item.disabled)}
              aria-expanded={isOpen}
              onClick={() => toggle(item.key)}
            >
              <span>{item.title}</span>
              <RuiIcon name="chevron-down" size={15} className="rui-collapse__chevron" />
            </button>
            {isOpen ? <div className="rui-collapse__body">{item.content}</div> : null}
          </div>
        );
      })}
    </div>
  );
}
