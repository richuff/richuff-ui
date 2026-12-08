import React from 'react';
import { cn } from '../../core/dom.js';
import type { TimelineItemData } from '../../types/index.js';
import { RuiStatusDot } from './RuiStatusDot.js';

export interface RuiTimelineProps {
  items: readonly TimelineItemData[];
  className?: string;
}

export function RuiTimeline({ items, className = '' }: RuiTimelineProps): React.ReactElement {
  return (
    <div className={cn('rui-timeline', className)}>
      {items.map((item, idx) => (
        <div key={idx} className="rui-timeline__item">
          <div className="rui-timeline__rail">
            <RuiStatusDot status={item.status ?? 'live'} />
            <span className="rui-timeline__line" />
          </div>
          <div className="rui-timeline__content">
            <div className="rui-timeline__title">{item.title}</div>
            {item.description ? (
              <div className="rui-timeline__desc">{item.description}</div>
            ) : null}
            <div className="rui-timeline__time">{item.timestamp}</div>
          </div>
        </div>
      ))}
    </div>
  );
}
