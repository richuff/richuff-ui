import { cn } from '../../core/dom.js';
import type { TrendDirection } from '../../types/index.js';
import type { Vue2ComponentOptions, Vue2CreateElement, Vue2VNode } from '../types.js';

export interface RuiStatisticProps extends Record<string, unknown> {
  label: string;
  value: string | number;
  prefix: string;
  suffix: string;
  trend: string;
  trendDirection: TrendDirection;
}

export const RuiStatistic: Vue2ComponentOptions<RuiStatisticProps> = {
  name: 'RuiStatistic',
  props: {
    label: { type: String, required: true },
    value: { type: [String, Number], required: true },
    prefix: { type: String, default: '' },
    suffix: { type: String, default: '' },
    trend: { type: String, default: '' },
    trendDirection: { type: String, default: 'neutral' },
  },
  render(h: Vue2CreateElement): Vue2VNode {
    const extraClass = typeof this.$attrs.class === 'string' ? this.$attrs.class : '';
    return h('div', { class: cn('rui-statistic', extraClass) }, [
      h('div', { class: 'rui-statistic__label' }, [this.label]),
      h('div', { class: 'rui-statistic__row' }, [
        this.prefix ? h('span', { class: 'rui-statistic__affix' }, [this.prefix]) : null,
        h('span', { class: 'rui-statistic__value' }, [String(this.value)]),
        this.suffix ? h('span', { class: 'rui-statistic__affix' }, [this.suffix]) : null,
      ]),
      this.trend
        ? h(
            'div',
            { class: cn('rui-statistic__trend', `rui-statistic__trend--${this.trendDirection}`) },
            [this.trend],
          )
        : null,
    ]);
  },
};
