import { cn } from '../../core/dom.js';
import type { TableColumnItem, TableRowData } from '../../types/index.js';
import type { Vue2ComponentOptions, Vue2CreateElement, Vue2VNode } from '../types.js';

export interface RuiTableProps extends Record<string, unknown> {
  columns: readonly TableColumnItem[];
  data: readonly TableRowData[];
  striped: boolean;
  emptyText: string;
}

export const RuiTable: Vue2ComponentOptions<RuiTableProps> = {
  name: 'RuiTable',
  props: {
    columns: { type: Array, default: () => [] },
    data: { type: Array, default: () => [] },
    striped: { type: Boolean, default: false },
    emptyText: { type: String, default: '暂无数据' },
  },
  render(h: Vue2CreateElement): Vue2VNode {
    const extraClass = typeof this.$attrs.class === 'string' ? this.$attrs.class : '';
    return h('div', { class: cn('rui-table-wrap', extraClass) }, [
      h('table', { class: cn('rui-table', this.striped ? 'rui-table--striped' : '') }, [
        h('thead', {}, [
          h(
            'tr',
            {},
            this.columns.map((col) =>
              h(
                'th',
                {
                  key: col.key,
                  style: {
                    ...(col.width ? { width: col.width } : {}),
                    textAlign: col.align ?? 'left',
                  },
                },
                [col.title],
              ),
            ),
          ),
        ]),
        h(
          'tbody',
          {},
          this.data.length === 0
            ? [
                h('tr', {}, [
                  h(
                    'td',
                    {
                      class: 'rui-table__empty',
                      attrs: { colspan: Math.max(1, this.columns.length) },
                    },
                    [this.emptyText],
                  ),
                ]),
              ]
            : this.data.map((row, rIdx) =>
                h(
                  'tr',
                  { key: rIdx },
                  this.columns.map((col) => {
                    const val = row[col.key];
                    return h(
                      'td',
                      { key: col.key, style: { textAlign: col.align ?? 'left' } },
                      [val == null ? '—' : String(val)],
                    );
                  }),
                ),
              ),
        ),
      ]),
    ]);
  },
};
