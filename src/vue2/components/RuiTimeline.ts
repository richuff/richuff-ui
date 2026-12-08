import { cn } from '../../core/dom.js';
import type { TimelineItemData } from '../../types/index.js';
import type { Vue2ComponentOptions, Vue2CreateElement, Vue2VNode } from '../types.js';
import { RuiStatusDot } from './RuiStatusDot.js';

export interface RuiTimelineProps extends Record<string, unknown> {
  items: readonly TimelineItemData[];
}

export const RuiTimeline: Vue2ComponentOptions<RuiTimelineProps> = {
  name: 'RuiTimeline',
  props: {
    items: { type: Array, default: () => [] },
  },
  render(h: Vue2CreateElement): Vue2VNode {
    const extraClass = typeof this.$attrs.class === 'string' ? this.$attrs.class : '';
    return h(
      'div',
      { class: cn('rui-timeline', extraClass) },
      this.items.map((item, idx) =>
        h('div', { key: idx, class: 'rui-timeline__item' }, [
          h('div', { class: 'rui-timeline__rail' }, [
            h(RuiStatusDot, { props: { status: item.status ?? 'live' } }),
            h('span', { class: 'rui-timeline__line' }),
          ]),
          h('div', { class: 'rui-timeline__content' }, [
            h('div', { class: 'rui-timeline__title' }, [item.title]),
            item.description ? h('div', { class: 'rui-timeline__desc' }, [item.description]) : null,
            h('div', { class: 'rui-timeline__time' }, [item.timestamp]),
          ]),
        ]),
      ),
    );
  },
};
