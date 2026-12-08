import { cn } from '../../core/dom.js';
import type { StatusDotType } from '../../types/index.js';
import type { Vue2ComponentOptions, Vue2CreateElement, Vue2VNode } from '../types.js';

export interface RuiStatusDotProps extends Record<string, unknown> {
  status: StatusDotType;
}

export const RuiStatusDot: Vue2ComponentOptions<RuiStatusDotProps> = {
  name: 'RuiStatusDot',
  props: {
    status: { type: String, default: 'live' },
  },
  render(h: Vue2CreateElement): Vue2VNode {
    const extraClass = typeof this.$attrs.class === 'string' ? this.$attrs.class : '';
    return h('span', {
      class: cn('rui-status-dot', `rui-status-dot--${this.status}`, extraClass),
    });
  },
};
