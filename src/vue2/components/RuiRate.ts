import { cn } from '../../core/dom.js';
import type { Vue2ComponentOptions, Vue2CreateElement, Vue2VNode } from '../types.js';
import { RuiIcon } from './RuiIcon.js';

export interface RuiRateProps extends Record<string, unknown> {
  value: number;
  count: number;
  allowClear: boolean;
  disabled: boolean;
}

interface RuiRateData extends Record<string, unknown> {
  hoverIdx: number;
}

export const RuiRate: Vue2ComponentOptions<RuiRateProps, RuiRateData> = {
  name: 'RuiRate',
  props: {
    value: { type: Number, default: 0 },
    count: { type: Number, default: 5 },
    allowClear: { type: Boolean, default: true },
    disabled: { type: Boolean, default: false },
  },
  data(): RuiRateData {
    return { hoverIdx: 0 };
  },
  render(h: Vue2CreateElement): Vue2VNode {
    const extraClass = typeof this.$attrs.class === 'string' ? this.$attrs.class : '';
    const activeCount = this.hoverIdx || this.value;
    return h(
      'div',
      {
        attrs: { role: 'radiogroup' },
        class: cn('rui-rate', extraClass),
        on: { mouseleave: () => { this.hoverIdx = 0; } },
      },
      Array.from({ length: this.count }, (_, idx) => {
        const starVal = idx + 1;
        return h(
          'button',
          {
            key: starVal,
            class: cn('rui-rate__star', starVal <= activeCount ? 'is-active' : ''),
            attrs: { type: 'button', disabled: this.disabled, 'aria-label': `${starVal} 星` },
            on: {
              mouseenter: () => { if (!this.disabled) this.hoverIdx = starVal; },
              click: () => {
                if (this.disabled) return;
                const next = this.allowClear && this.value === starVal ? 0 : starVal;
                this.$emit('input', next);
                this.$emit('change', next);
              },
            },
          },
          [h(RuiIcon, { props: { name: 'star', size: 18 } })],
        );
      }),
    );
  },
};
