import { cn } from '../../core/dom.js';
import type { SemanticStatus } from '../../types/index.js';
import type { Vue2ComponentOptions, Vue2CreateElement, Vue2VNode } from '../types.js';
import { RuiIcon } from './RuiIcon.js';

export interface RuiResultProps extends Record<string, unknown> {
  status: SemanticStatus;
  title: string;
  subtitle: string;
}

const RESULT_ICONS: Record<SemanticStatus, string> = {
  success: 'circle-check',
  info: 'info',
  warning: 'triangle-alert',
  error: 'circle-x',
};

export const RuiResult: Vue2ComponentOptions<RuiResultProps> = {
  name: 'RuiResult',
  props: {
    status: { type: String, default: 'success' },
    title: { type: String, required: true },
    subtitle: { type: String, default: '' },
  },
  render(h: Vue2CreateElement): Vue2VNode {
    const extraClass = typeof this.$attrs.class === 'string' ? this.$attrs.class : '';
    return h('div', { class: cn('rui-result', `rui-result--${this.status}`, extraClass) }, [
      h('div', { class: 'rui-result__badge' }, [
        h(RuiIcon, { props: { name: RESULT_ICONS[this.status], size: 24 } }),
      ]),
      h('h3', { class: 'rui-result__title' }, [this.title]),
      this.subtitle ? h('p', { class: 'rui-result__subtitle' }, [this.subtitle]) : null,
      this.$slots.extra ? h('div', { class: 'rui-result__extra' }, this.$slots.extra) : null,
    ]);
  },
};
