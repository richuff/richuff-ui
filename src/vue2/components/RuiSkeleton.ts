import { cn } from '../../core/dom.js';
import type { Vue2ComponentOptions, Vue2CreateElement, Vue2VNode } from '../types.js';

export interface RuiSkeletonProps extends Record<string, unknown> {
  width: string;
  height: string;
  rounded: string;
}

export const RuiSkeleton: Vue2ComponentOptions<RuiSkeletonProps> = {
  name: 'RuiSkeleton',
  props: {
    width: { type: String, default: '100%' },
    height: { type: String, default: '16px' },
    rounded: { type: String, default: '8px' },
  },
  render(h: Vue2CreateElement): Vue2VNode {
    const extraClass = typeof this.$attrs.class === 'string' ? this.$attrs.class : '';
    return h('div', {
      class: cn('rui-skeleton', extraClass),
      style: { width: this.width, height: this.height, borderRadius: this.rounded },
    });
  },
};
