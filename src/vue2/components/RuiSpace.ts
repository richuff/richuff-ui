import { cn } from '../../core/dom.js';
import type { SpaceAlign, SpaceSize } from '../../types/index.js';
import type { Vue2ComponentOptions, Vue2CreateElement, Vue2VNode } from '../types.js';

export interface RuiSpaceProps extends Record<string, unknown> {
  direction: 'horizontal' | 'vertical';
  size: SpaceSize;
  wrap: boolean;
  align: SpaceAlign;
}

export const RuiSpace: Vue2ComponentOptions<RuiSpaceProps> = {
  name: 'RuiSpace',
  props: {
    direction: { type: String, default: 'horizontal' },
    size: { type: String, default: 'md' },
    wrap: { type: Boolean, default: true },
    align: { type: String, default: 'center' },
  },
  render(h: Vue2CreateElement): Vue2VNode {
    const extraClass = typeof this.$attrs.class === 'string' ? this.$attrs.class : '';
    return h(
      'div',
      {
        class: cn(
          'rui-space',
          this.direction === 'vertical' ? 'rui-space--vertical' : '',
          this.wrap ? 'rui-space--wrap' : '',
          `rui-space--${this.size}`,
          `rui-space--align-${this.align}`,
          extraClass,
        ),
      },
      this.$slots.default ?? [],
    );
  },
};
