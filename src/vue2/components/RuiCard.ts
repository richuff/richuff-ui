import { cn } from '../../core/dom.js';
import type { CardVariant } from '../../types/index.js';
import type { Vue2ComponentOptions, Vue2CreateElement, Vue2VNode } from '../types.js';

export interface RuiCardProps extends Record<string, unknown> {
  title: string;
  variant: CardVariant;
  interactive: boolean;
}

export const RuiCard: Vue2ComponentOptions<RuiCardProps> = {
  name: 'RuiCard',
  props: {
    title: { type: String, default: '' },
    variant: { type: String, default: 'default' },
    interactive: { type: Boolean, default: false },
  },
  render(h: Vue2CreateElement): Vue2VNode {
    const variantClass =
      this.variant === 'soft'
        ? 'rui-card--soft'
        : this.variant === 'recessed'
          ? 'rui-card--recessed'
          : '';
    const extraClass = typeof this.$attrs.class === 'string' ? this.$attrs.class : '';
    const headerExtra = this.$slots.headerExtra ?? this.$slots['header-extra'];

    return h(
      'div',
      {
        class: cn('rui-card', variantClass, this.interactive ? 'rui-card--interactive' : '', extraClass),
      },
      [
        this.title || headerExtra
          ? h('div', { class: 'rui-card__header' }, [
              this.title ? h('h3', { class: 'rui-card__title' }, [this.title]) : h('span'),
              ...(headerExtra ?? []),
            ])
          : null,
        h('div', { class: 'rui-card__body' }, this.$slots.default ?? []),
      ],
    );
  },
};
