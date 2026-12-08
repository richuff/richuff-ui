import { cn } from '../../core/dom.js';
import { LUCIDE_ICONS, resolveIconName } from '../../icons/lucideRegistry.js';
import type { Vue2ComponentOptions, Vue2CreateElement, Vue2VNode } from '../types.js';

export interface RuiIconProps extends Record<string, unknown> {
  name: string;
  size: string | number;
  strokeWidth: string | number;
  spin: boolean;
  title: string;
}

export const RuiIcon: Vue2ComponentOptions<RuiIconProps> = {
  name: 'RuiIcon',
  props: {
    name: { type: String, default: 'sparkles' },
    size: { type: [String, Number], default: '1.08em' },
    strokeWidth: { type: [String, Number], default: 1.75 },
    spin: { type: Boolean, default: false },
    title: { type: String, default: '' },
  },
  render(h: Vue2CreateElement): Vue2VNode {
    const iconKey = resolveIconName(this.name);
    const nodes = LUCIDE_ICONS[iconKey] ?? [];
    const extraClass = typeof this.$attrs.class === 'string' ? this.$attrs.class : '';
    const children: Vue2VNode[] = [];
    if (this.title) {
      children.push(h('title', {}, [this.title]));
    }
    for (let i = 0; i < nodes.length; i += 1) {
      const tuple = nodes[i];
      if (!tuple) continue;
      const [tag, attrs] = tuple;
      children.push(h(tag, { key: i, attrs: { ...attrs } }));
    }

    return h(
      'svg',
      {
        class: cn('rui-icon', this.spin ? 'rui-spin' : '', extraClass),
        attrs: {
          xmlns: 'http://www.w3.org/2000/svg',
          viewBox: '0 0 24 24',
          width: String(this.size),
          height: String(this.size),
          fill: 'none',
          stroke: 'currentColor',
          'stroke-width': String(this.strokeWidth),
          'stroke-linecap': 'round',
          'stroke-linejoin': 'round',
          'aria-hidden': this.title ? undefined : 'true',
        },
      },
      children,
    );
  },
};
