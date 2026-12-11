import React, { useMemo, useState } from 'react';
import { cn } from '../../core/dom.js';
import { cycleSortState, isColumnSortable, sortTableRows } from '../../core/tableSort.js';
import type { TableColumnItem, TableRowData, TableSortState } from '../../types/index.js';

export interface RuiTableProps {
  columns: readonly TableColumnItem[];
  data: readonly TableRowData[];
  striped?: boolean;
  emptyText?: string;
  className?: string;
  defaultSort?: TableSortState | null;
  sortState?: TableSortState | null;
  onSortChange?: (next: TableSortState) => void;
}

export function RuiTable({
  columns,
  data,
  striped = false,
  emptyText = '暂无数据',
  className = '',
  defaultSort = null,
  sortState,
  onSortChange,
}: RuiTableProps): React.ReactElement {
  const [innerSort, setInnerSort] = useState<TableSortState>(
    () => defaultSort ?? { key: '', dir: '' },
  );
  const activeSort = sortState !== undefined ? (sortState ?? { key: '', dir: '' }) : innerSort;

  const sortedData = useMemo(
    () => sortTableRows(data, columns, activeSort),
    [data, columns, activeSort],
  );

  const handleSort = (key: string) => {
    const next = cycleSortState(activeSort, key);
    onSortChange?.(next);
    if (sortState === undefined) setInnerSort(next);
  };

  return (
    <div className={cn('rui-table-wrap', className)}>
      <table className={cn('rui-table', striped ? 'rui-table--striped' : '')}>
        <thead>
          <tr>
            {columns.map((col) => {
              const canSort = isColumnSortable(col);
              const active = Boolean(canSort && activeSort.key === col.key && activeSort.dir);
              const dir = active ? activeSort.dir : '';
              return (
                <th
                  key={col.key}
                  className={
                    cn(
                      col.align === 'right' ? 'is-num' : '',
                      col.align === 'center' ? 'is-center' : '',
                      canSort ? 'is-sortable' : '',
                      active ? 'is-sorted' : '',
                    ) || undefined
                  }
                  style={{ width: col.width, textAlign: col.align ?? 'left' }}
                  aria-sort={active ? (dir === 'asc' ? 'ascending' : 'descending') : undefined}
                >
                  {canSort ? (
                    <button
                      type="button"
                      className="th-btn"
                      onClick={() => handleSort(col.key)}
                      title={dir === '' ? '点击按此列升序' : dir === 'asc' ? '点击改为降序' : '点击恢复默认顺序'}
                    >
                      <span className="th-label">{col.title}</span>
                      <i className={cn('th-sort', dir ? `is-${dir}` : '')} aria-hidden="true">
                        <svg viewBox="0 0 10 14" width="7" height="10" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
                          <path className="th-sort__up" d="M2 5.5 5 2.5l3 3" />
                          <path className="th-sort__down" d="M2 8.5 5 11.5l3-3" />
                        </svg>
                      </i>
                    </button>
                  ) : (
                    <span className="th-label">{col.title}</span>
                  )}
                </th>
              );
            })}
          </tr>
        </thead>
        <tbody>
          {sortedData.length === 0 ? (
            <tr>
              <td colSpan={Math.max(1, columns.length)} className="rui-table__empty">
                {emptyText}
              </td>
            </tr>
          ) : (
            sortedData.map((row, rIdx) => (
              <tr key={rIdx}>
                {columns.map((col) => {
                  const val = row[col.key];
                  return (
                    <td key={col.key} style={{ textAlign: col.align ?? 'left' }}>
                      {val == null ? '—' : String(val)}
                    </td>
                  );
                })}
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  );
}
