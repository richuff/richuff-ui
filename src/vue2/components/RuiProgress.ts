import { cn } from '../../core/dom.js';
import type { ProgressStatus } from '../../types/index.js';
import type { Vue2ComponentOptions, Vue2CreateElement, Vue2VNode } from '../types.js';

export interface RuiProgressProps extends Record<string, unknown> {
  percent: number;
  status: ProgressStatus;
  showText: boolean;
}

export const RuiProgress: Vue2ComponentOptions<RuiProgressProps> = {
  name: 'RuiProgress',
  props: {
    percent: { type: Number, default: 0 },
    status: { type: String, default: 'default' },
    showText: { type: Boolean, default: true },
  },
  render(h: Vue2CreateElement): Vue2VNode {
    const extraClass = typeof this.$attrs.class === 'string' ? this.$attrs.class : '';
    const clamped = Math.max(0, Math.min(100, Math.round(this.percent)));
    return h(
      'div',
      {
        class: cn(
          'rui-progress',
          this.status !== 'default' ? `rui-progress--${this.status}` : '',
          extraClass,
        ),
      },
      [
        h('div', { class: 'rui-progress__track' }, [
          h('div', { class: 'rui-progress__bar', style: { width: `${clamped}%` } }),
        ]),
        this.showText ? h('span', { class: 'rui-progress__label' }, [`${clamped}%`]) : null,
      ],
    );
  },
};
