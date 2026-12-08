import { cn } from '../../core/dom.js';
import type { Vue2ComponentOptions, Vue2CreateElement, Vue2VNode } from '../types.js';
import { RuiIcon } from './RuiIcon.js';

export interface RuiPaginationProps extends Record<string, unknown> {
  value: number;
  total: number;
  pageSize: number;
}

export const RuiPagination: Vue2ComponentOptions<RuiPaginationProps> = {
  name: 'RuiPagination',
  props: {
    value: { type: Number, default: 1 },
    total: { type: Number, required: true },
    pageSize: { type: Number, default: 10 },
  },
  render(h: Vue2CreateElement): Vue2VNode {
    const extraClass = typeof this.$attrs.class === 'string' ? this.$attrs.class : '';
    const totalPages = Math.max(1, Math.ceil(this.total / Math.max(1, this.pageSize)));
    const page = Math.max(1, Math.min(totalPages, this.value));
    const go = (next: number): void => {
      const clamped = Math.max(1, Math.min(totalPages, next));
      if (clamped === page) return;
      this.$emit('input', clamped);
      this.$emit('change', clamped);
    };

    return h('div', { class: cn('rui-pagination', extraClass) }, [
      h(
        'button',
        {
          class: 'rui-pagination__btn',
          attrs: { type: 'button', 'aria-label': '上一页', disabled: page <= 1 },
          on: { click: () => go(page - 1) },
        },
        [h(RuiIcon, { props: { name: 'chevron-left', size: 14 } })],
      ),
      ...Array.from({ length: totalPages }, (_, idx) => {
        const p = idx + 1;
        return h(
          'button',
          {
            key: p,
            class: cn('rui-pagination__btn', p === page ? 'is-active' : ''),
            attrs: { type: 'button' },
            on: { click: () => go(p) },
          },
          [String(p)],
        );
      }),
      h(
        'button',
        {
          class: 'rui-pagination__btn',
          attrs: { type: 'button', 'aria-label': '下一页', disabled: page >= totalPages },
          on: { click: () => go(page + 1) },
        },
        [h(RuiIcon, { props: { name: 'chevron-right', size: 14 } })],
      ),
      h('span', { class: 'rui-pagination__info' }, [`共 ${this.total} 条`]),
    ]);
  },
};
