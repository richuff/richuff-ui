import { cn } from '../../core/dom.js';
import type { ButtonSize, ButtonVariant } from '../../types/index.js';
import type { Vue2ComponentOptions, Vue2CreateElement, Vue2VNode } from '../types.js';
import { RuiIcon } from './RuiIcon.js';

export interface RuiButtonProps extends Record<string, unknown> {
  variant: ButtonVariant;
  size: ButtonSize;
  icon: string;
  loading: boolean;
  disabled: boolean;
  tooltip: string;
  type: 'button' | 'submit' | 'reset';
}

export const RuiButton: Vue2ComponentOptions<RuiButtonProps> = {
  name: 'RuiButton',
  props: {
    variant: { type: String, default: 'primary' },
    size: { type: String, default: 'md' },
    icon: { type: String, default: '' },
    loading: { type: Boolean, default: false },
    disabled: { type: Boolean, default: false },
    tooltip: { type: String, default: '' },
    type: { type: String, default: 'button' },
  },
  render(h: Vue2CreateElement): Vue2VNode {
    const extraClass = typeof this.$attrs.class === 'string' ? this.$attrs.class : '';
    return h(
      'button',
      {
        class: cn('rui-btn', `rui-btn--${this.variant}`, `rui-btn--${this.size}`, extraClass),
        attrs: {
          type: this.type,
          disabled: Boolean(this.disabled || this.loading),
          'data-tooltip': this.tooltip || undefined,
        },
        on: {
          click: (e: MouseEvent) => this.$emit('click', e),
        },
      },
      [
        this.loading
          ? h(RuiIcon, { props: { name: 'loader-circle', size: 14, spin: true } })
          : this.icon
            ? h(RuiIcon, { props: { name: this.icon, size: 14 } })
            : null,
        ...(this.$slots.default ?? []),
      ],
    );
  },
};
