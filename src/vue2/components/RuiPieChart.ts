import { cn } from '../../core/dom.js';
import {
  buildPieGeometry,
  formatCompactNumber,
  formatPercent,
} from '../../core/chart.js';
import type { PieChartDataItem } from '../../types/index.js';
import type { Vue2ComponentOptions, Vue2CreateElement, Vue2VNode } from '../types.js';

export interface RuiPieChartProps extends Record<string, unknown> {
  data: readonly PieChartDataItem[];
  height: number;
  donut: boolean;
  innerRadius: number;
  showLegend: boolean;
  showPercent: boolean;
  centerLabel: string;
  centerValue: string;
  ariaLabel: string;
}

export const RuiPieChart: Vue2ComponentOptions<RuiPieChartProps> = {
  name: 'RuiPieChart',
  props: {
    data: { type: Array, default: () => [] },
    height: { type: Number, default: 280 },
    donut: { type: Boolean, default: false },
    innerRadius: { type: Number, default: 0.62 },
    showLegend: { type: Boolean, default: true },
    showPercent: { type: Boolean, default: true },
    centerLabel: { type: String, default: '' },
    centerValue: { type: String, default: '' },
    ariaLabel: { type: String, default: '饼图' },
  },
  render(h: Vue2CreateElement): Vue2VNode {
    const extraClass = typeof this.$attrs.class === 'string' ? this.$attrs.class : '';
    const rootClass = cn('rui-chart', 'rui-chart--pie', extraClass);

    if (this.data.length === 0) {
      return h('div', { class: rootClass }, [
        h('div', { class: 'rui-chart__empty' }, ['暂无图表数据']),
      ]);
    }

    const geometry = buildPieGeometry(this.data, {
      width: this.height,
      height: this.height,
      donut: this.donut,
      innerRadius: this.innerRadius,
    });

    const svgChildren: Vue2VNode[] = [];
    if (geometry.innerRadius > 0) {
      svgChildren.push(
        h('circle', {
          attrs: {
            class: 'rui-chart__donut-hole',
            cx: geometry.cx,
            cy: geometry.cy,
            r: geometry.innerRadius,
          },
        }),
      );
    }
    for (const slice of geometry.slices) {
      svgChildren.push(
        h('path', {
          attrs: {
            class: 'rui-chart__slice',
            d: slice.path,
            fill: slice.color,
            'fill-rule': 'evenodd',
            'data-tooltip': `${slice.name}: ${formatCompactNumber(slice.value)} (${formatPercent(slice.percent)})`,
          },
        }),
      );
    }
    if (geometry.innerRadius > 0 && (this.centerLabel || this.centerValue)) {
      if (this.centerValue) {
        svgChildren.push(
          h(
            'text',
            {
              attrs: {
                class: 'rui-chart__donut-value',
                x: geometry.cx,
                y: this.centerLabel ? geometry.cy - 2 : geometry.cy,
                'text-anchor': 'middle',
                'dominant-baseline': 'middle',
              },
            },
            [this.centerValue],
          ),
        );
      }
      if (this.centerLabel) {
        svgChildren.push(
          h(
            'text',
            {
              attrs: {
                class: 'rui-chart__donut-label',
                x: geometry.cx,
                y: this.centerValue ? geometry.cy + 22 : geometry.cy,
                'text-anchor': 'middle',
                'dominant-baseline': 'middle',
              },
            },
            [this.centerLabel],
          ),
        );
      }
    }

    const svg = h(
      'svg',
      {
        attrs: {
          class: 'rui-chart__svg',
          viewBox: `0 0 ${geometry.width} ${geometry.height}`,
          role: 'img',
          'aria-label': this.ariaLabel,
          preserveAspectRatio: 'xMidYMid meet',
        },
      },
      svgChildren,
    );

    const legend = this.showLegend
      ? h(
          'div',
          { class: 'rui-chart__legend rui-chart__legend--pie' },
          geometry.slices.map((slice) =>
            h('div', { class: 'rui-chart__legend-item' }, [
              h('span', { class: 'rui-chart__swatch', style: { background: slice.color } }),
              h('span', { class: 'rui-chart__legend-label' }, [slice.name]),
              h(
                'em',
                { class: 'rui-chart__legend-value' },
                [
                  this.showPercent
                    ? `${formatPercent(slice.percent)} · ${formatCompactNumber(slice.value)}`
                    : formatCompactNumber(slice.value),
                ],
              ),
            ]),
          ),
        )
      : null;

    return h('div', { class: rootClass }, [
      h('div', { class: 'rui-chart__canvas' }, [svg]),
      legend,
    ]);
  },
};