import React, { useState } from 'react';
import { cn } from '../../core/dom.js';
import { RuiIcon } from './RuiIcon.js';

export interface RuiRateProps {
  value: number;
  count?: number;
  allowClear?: boolean;
  disabled?: boolean;
  className?: string;
  onChange?: (value: number) => void;
}

export function RuiRate({
  value,
  count = 5,
  allowClear = true,
  disabled = false,
  className = '',
  onChange,
}: RuiRateProps): React.ReactElement {
  const [hoverIdx, setHoverIdx] = useState(0);
  const activeCount = hoverIdx || value;

  return (
    <div
      role="radiogroup"
      className={cn('rui-rate', className)}
      onMouseLeave={() => setHoverIdx(0)}
    >
      {Array.from({ length: count }, (_, idx) => {
        const starVal = idx + 1;
        return (
          <button
            key={starVal}
            type="button"
            disabled={disabled}
            aria-label={`${starVal} 星`}
            className={cn('rui-rate__star', starVal <= activeCount ? 'is-active' : '')}
            onMouseEnter={() => {
              if (!disabled) setHoverIdx(starVal);
            }}
            onClick={() => {
              if (disabled) return;
              onChange?.(allowClear && value === starVal ? 0 : starVal);
            }}
          >
            <RuiIcon name="star" size={18} />
          </button>
        );
      })}
    </div>
  );
}
