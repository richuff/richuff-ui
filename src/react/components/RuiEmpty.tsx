import React from 'react';
import { cn } from '../../core/dom.js';
import { RuiIcon } from './RuiIcon.js';

export interface RuiEmptyProps {
  description?: string;
  icon?: string;
  action?: React.ReactNode;
  className?: string;
}

export function RuiEmpty({
  description = '暂无相关数据',
  icon = 'inbox',
  action,
  className = '',
}: RuiEmptyProps): React.ReactElement {
  return (
    <div className={cn('rui-empty', className)}>
      <RuiIcon name={icon} size={28} className="rui-empty__icon" />
      <p className="rui-empty__desc">{description}</p>
      {action ?? null}
    </div>
  );
}
