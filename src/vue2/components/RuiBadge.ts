import { cn } from '../../core/dom.js';
import type { BadgeVariant, StatusDotType } from '../../types/index.js';
import type { Vue2ComponentOptions, Vue2CreateElement, Vue2VNode } from '../types.js';
import { RuiStatusDot } from './RuiStatusDot.js';

export interface RuiBadgeProps extends Record<string, unknown> {
  variant: BadgeVariant;
  dotStatus: StatusDotType | '';
}

export const RuiBadge: Vue2ComponentOptions<RuiBadgeProps> = {
  name: 'RuiBadge',
  props: {
    variant: { type: String, default: 'neutral' },
    dotStatus: { type: String, default: '' },
  },
  render(h: Vue2CreateElement): Vue2VNode {
    const extraClass = typeof this.$attrs.class === 'string' ? this.$attrs.class : '';
    return h(
      'span',
      { class: cn('rui-badge', `rui-badge--${this.variant}`, extraClass) },
      [
        this.dotStatus ? h(RuiStatusDot, { props: { status: this.dotStatus } }) : null,
        ...(this.$slots.default ?? []),
      ],
    );
  },
};
