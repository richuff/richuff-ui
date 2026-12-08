import React from 'react';
import { cn } from '../../core/dom.js';
import type { StepItemData, StepStatus } from '../../types/index.js';
import { RuiIcon } from './RuiIcon.js';

export interface RuiStepsProps {
  items: readonly StepItemData[];
  current?: number;
  className?: string;
}

export function RuiSteps({
  items,
  current = 0,
  className = '',
}: RuiStepsProps): React.ReactElement {
  return (
    <div className={cn('rui-steps', className)}>
      {items.map((item, idx) => {
        const status: StepStatus =
          item.status ?? (idx < current ? 'finish' : idx === current ? 'process' : 'wait');
        return (
          <div key={idx} className={cn('rui-step', `rui-step--${status}`)}>
            <span className="rui-step__icon">
              {status === 'finish' ? (
                <RuiIcon name="check" size={13} />
              ) : status === 'error' ? (
                <RuiIcon name="x" size={13} />
              ) : (
                idx + 1
              )}
            </span>
            <div>
              <div className="rui-step__title">{item.title}</div>
              {item.description ? <div className="rui-step__desc">{item.description}</div> : null}
            </div>
          </div>
        );
      })}
    </div>
  );
}
