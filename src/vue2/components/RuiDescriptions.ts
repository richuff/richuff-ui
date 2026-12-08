import { cn } from '../../core/dom.js';
import type { DescriptionItemData } from '../../types/index.js';
import type { Vue2ComponentOptions, Vue2CreateElement, Vue2VNode } from '../types.js';

export interface RuiDescriptionsProps extends Record<string, unknown> {
  title: string;
  columns: number;
  items: readonly DescriptionItemData[];
}

export const RuiDescriptions: Vue2ComponentOptions<RuiDescriptionsProps> = {
  name: 'RuiDescriptions',
  props: {
    title: { type: String, default: '' },
    columns: { type: Number, default: 2 },
    items: { type: Array, default: () => [] },
  },
  render(h: Vue2CreateElement): Vue2VNode {
    const extraClass = typeof this.$attrs.class === 'string' ? this.$attrs.class : '';
    return h('div', { class: cn('rui-descriptions', extraClass) }, [
      this.title ? h('div', { class: 'rui-descriptions__title' }, [this.title]) : null,
      h(
        'div',
        {
          class: 'rui-descriptions__grid',
          style: { '--rui-desc-cols': String(Math.max(1, this.columns)) },
        },
        this.items.map((item, idx) =>
          h(
            'div',
            {
              key: idx,
              class: 'rui-descriptions__cell',
              style: item.span && item.span > 1 ? { gridColumn: `span ${item.span}` } : undefined,
            },
            [
              h('span', { class: 'rui-descriptions__label' }, [item.label]),
              h('span', { class: 'rui-descriptions__value' }, [item.value]),
            ],
          ),
        ),
      ),
    ]);
  },
};
