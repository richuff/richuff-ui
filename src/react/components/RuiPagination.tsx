import React from 'react';
import { cn } from '../../core/dom.js';
import { RuiIcon } from './RuiIcon.js';

export interface RuiPaginationProps {
  current: number;
  total: number;
  pageSize?: number;
  className?: string;
  onChange?: (page: number) => void;
}

export function RuiPagination({
  current,
  total,
  pageSize = 10,
  className = '',
  onChange,
}: RuiPaginationProps): React.ReactElement {
  const totalPages = Math.max(1, Math.ceil(total / Math.max(1, pageSize)));
  const page = Math.max(1, Math.min(totalPages, current));

  return (
    <div className={cn('rui-pagination', className)}>
      <button
        type="button"
        className="rui-pagination__btn"
        aria-label="上一页"
        disabled={page <= 1}
        onClick={() => onChange?.(page - 1)}
      >
        <RuiIcon name="chevron-left" size={14} />
      </button>
      {Array.from({ length: totalPages }, (_, idx) => {
        const p = idx + 1;
        return (
          <button
            key={p}
            type="button"
            className={cn('rui-pagination__btn', p === page ? 'is-active' : '')}
            onClick={() => {
              if (p !== page) onChange?.(p);
            }}
          >
            {p}
          </button>
        );
      })}
      <button
        type="button"
        className="rui-pagination__btn"
        aria-label="下一页"
        disabled={page >= totalPages}
        onClick={() => onChange?.(page + 1)}
      >
        <RuiIcon name="chevron-right" size={14} />
      </button>
      <span className="rui-pagination__info">共 {total} 条</span>
    </div>
  );
}
