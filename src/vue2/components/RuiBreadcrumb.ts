import { cn } from '../../core/dom.js';
import type { BreadcrumbItemData } from '../../types/index.js';
import type { Vue2ComponentOptions, Vue2CreateElement, Vue2VNode } from '../types.js';
import { RuiIcon } from './RuiIcon.js';

export interface RuiBreadcrumbProps extends Record<string, unknown> {
  items: readonly BreadcrumbItemData[];
  separator: string;
}

export const RuiBreadcrumb: Vue2ComponentOptions<RuiBreadcrumbProps> = {
  name: 'RuiBreadcrumb',
  props: {
    items: { type: Array, default: () => [] },
    separator: { type: String, default: '/' },
  },
  render(h: Vue2CreateElement): Vue2VNode {
    const extraClass = typeof this.$attrs.class === 'string' ? this.$attrs.class : '';
    const children: Vue2VNode[] = [];
    this.items.forEach((item, idx) => {
      const isLast = idx === this.items.length - 1;
      if (isLast) {
        children.push(
          h('span', { key: `item_${idx}`, class: 'rui-breadcrumb__item is-current' }, [
            item.icon ? h(RuiIcon, { props: { name: item.icon, size: 13 } }) : null,
            h('span', {}, [item.label]),
          ]),
        );
      } else {
        children.push(
          h(
            'a',
            {
              key: `item_${idx}`,
              class: 'rui-breadcrumb__item',
              attrs: { href: item.href ?? '#' },
              on: {
                click: (e: MouseEvent) => {
                  if (!item.href) e.preventDefault();
                  this.$emit('select', item, idx);
                },
              },
            },
            [
              item.icon ? h(RuiIcon, { props: { name: item.icon, size: 13 } }) : null,
              h('span', {}, [item.label]),
            ],
          ),
        );
        children.push(h('span', { key: `sep_${idx}`, class: 'rui-breadcrumb__sep' }, [this.separator]));
      }
    });
    return h('nav', { attrs: { 'aria-label': 'Breadcrumb' }, class: cn('rui-breadcrumb', extraClass) }, children);
  },
};
