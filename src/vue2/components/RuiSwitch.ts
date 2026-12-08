import { cn } from '../../core/dom.js';
import type { Vue2ComponentOptions, Vue2CreateElement, Vue2VNode } from '../types.js';

export interface RuiSwitchProps extends Record<string, unknown> {
  value: boolean;
  label: string;
  disabled: boolean;
}

export const RuiSwitch: Vue2ComponentOptions<RuiSwitchProps> = {
  name: 'RuiSwitch',
  props: {
    value: { type: Boolean, default: false },
    label: { type: String, default: '' },
    disabled: { type: Boolean, default: false },
  },
  render(h: Vue2CreateElement): Vue2VNode {
    const extraClass = typeof this.$attrs.class === 'string' ? this.$attrs.class : '';
    return h(
      'label',
      { class: cn('rui-switch', this.disabled ? 'rui-switch--disabled' : '', extraClass) },
      [
        h(
          'button',
          {
            class: cn('rui-switch__track', this.value ? 'is-checked' : ''),
            attrs: {
              type: 'button',
              role: 'switch',
              'aria-checked': String(Boolean(this.value)),
              disabled: this.disabled,
            },
            on: {
              click: () => {
                if (this.disabled) return;
                const next = !this.value;
                this.$emit('input', next);
                this.$emit('change', next);
              },
            },
          },
          [h('span', { class: 'rui-switch__thumb' })],
        ),
        this.label ? h('span', {}, [this.label]) : null,
      ],
    );
  },
};
