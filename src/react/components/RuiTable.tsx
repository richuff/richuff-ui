import React from 'react';
import { cn } from '../../core/dom.js';
import type { TableColumnItem, TableRowData } from '../../types/index.js';

export interface RuiTableProps {
  columns: readonly TableColumnItem[];
  data: readonly TableRowData[];
  striped?: boolean;
  emptyText?: string;
  className?: string;
}

export function RuiTable({
  columns,
  data,
  striped = false,
  emptyText = '暂无数据',
  className = '',
}: RuiTableProps): React.ReactElement {
  return (
    <div className={cn('rui-table-wrap', className)}>
      <table className={cn('rui-table', striped ? 'rui-table--striped' : '')}>
        <thead>
          <tr>
            {columns.map((col) => (
              <th
                key={col.key}
                style={{ width: col.width, textAlign: col.align ?? 'left' }}
              >
                {col.title}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {data.length === 0 ? (
            <tr>
              <td colSpan={Math.max(1, columns.length)} className="rui-table__empty">
                {emptyText}
              </td>
            </tr>
          ) : (
            data.map((row, rIdx) => (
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
