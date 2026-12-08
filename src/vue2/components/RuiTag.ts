import { cn } from '../../core/dom.js';
import type { BadgeVariant } from '../../types/index.js';
import type { Vue2ComponentOptions, Vue2CreateElement, Vue2VNode } from '../types.js';
import { RuiIcon } from './RuiIcon.js';

export interface RuiTagProps extends Record<string, unknown> {
  variant: BadgeVariant;
  closable: boolean;
}

export const RuiTag: Vue2ComponentOptions<RuiTagProps> = {
  name: 'RuiTag',
  props: {
    variant: { type: String, default: 'neutral' },
    closable: { type: Boolean, default: false },
  },
  render(h: Vue2CreateElement): Vue2VNode {
    const extraClass = typeof this.$attrs.class === 'string' ? this.$attrs.class : '';
    return h(
      'span',
      { class: cn('rui-tag', `rui-tag--${this.variant}`, extraClass) },
      [
        h('span', {}, this.$slots.default ?? []),
        this.closable
          ? h(
              'button',
              {
                class: 'rui-tag__close',
                attrs: { type: 'button', 'aria-label': '关闭标签' },
                on: {
                  click: (e: MouseEvent) => {
                    e.stopPropagation();
                    this.$emit('close');
                  },
                },
              },
              [h(RuiIcon, { props: { name: 'x', size: 12 } })],
            )
          : null,
      ],
    );
  },
};
