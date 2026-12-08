import { cn } from '../../core/dom.js';
import type { SemanticStatus } from '../../types/index.js';
import type { Vue2ComponentOptions, Vue2CreateElement, Vue2VNode } from '../types.js';
import { RuiButton } from './RuiButton.js';
import { RuiIcon } from './RuiIcon.js';

export interface RuiAlertProps extends Record<string, unknown> {
  title: string;
  description: string;
  type: SemanticStatus;
  closable: boolean;
}

const ALERT_ICONS: Record<SemanticStatus, string> = {
  info: 'info',
  success: 'circle-check',
  warning: 'triangle-alert',
  error: 'circle-alert',
};

export const RuiAlert: Vue2ComponentOptions<RuiAlertProps> = {
  name: 'RuiAlert',
  props: {
    title: { type: String, required: true },
    description: { type: String, default: '' },
    type: { type: String, default: 'info' },
    closable: { type: Boolean, default: false },
  },
  render(h: Vue2CreateElement): Vue2VNode {
    const extraClass = typeof this.$attrs.class === 'string' ? this.$attrs.class : '';
    return h(
      'div',
      { attrs: { role: 'alert' }, class: cn('rui-alert', `rui-alert--${this.type}`, extraClass) },
      [
        h(RuiIcon, { style: { marginTop: '2px' }, props: { name: ALERT_ICONS[this.type], size: 16 } }),
        h('div', { class: 'rui-alert__body' }, [
          h('div', { class: 'rui-alert__title' }, [this.title]),
          this.description ? h('div', { class: 'rui-alert__desc' }, [this.description]) : null,
        ]),
        this.closable
          ? h(RuiButton, {
              style: { padding: '3px' },
              attrs: { 'aria-label': '关闭提示' },
              props: { variant: 'ghost', size: 'sm', icon: 'x' },
              on: { click: () => this.$emit('close') },
            })
          : null,
      ],
    );
  },
};
