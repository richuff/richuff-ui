import { cn } from '../../core/dom.js';
import type { RadioOptionItem } from '../../types/index.js';
import type { Vue2ComponentOptions, Vue2CreateElement, Vue2VNode } from '../types.js';

export interface RuiRadioGroupProps extends Record<string, unknown> {
  options: readonly RadioOptionItem[];
  value: string;
  direction: 'horizontal' | 'vertical';
  disabled: boolean;
}

export const RuiRadioGroup: Vue2ComponentOptions<RuiRadioGroupProps> = {
  name: 'RuiRadioGroup',
  props: {
    options: { type: Array, default: () => [] },
    value: { type: String, default: '' },
    direction: { type: String, default: 'horizontal' },
    disabled: { type: Boolean, default: false },
  },
  render(h: Vue2CreateElement): Vue2VNode {
    const extraClass = typeof this.$attrs.class === 'string' ? this.$attrs.class : '';
    return h(
      'div',
      {
        attrs: { role: 'radiogroup' },
        class: cn(
          'rui-radio-group',
          this.direction === 'vertical' ? 'rui-radio-group--vertical' : '',
          extraClass,
        ),
      },
      this.options.map((opt) => {
        const isDisabled = Boolean(this.disabled || opt.disabled);
        const active = opt.value === this.value;
        return h(
          'label',
          { key: opt.value, class: cn('rui-radio', isDisabled ? 'is-disabled' : '') },
          [
            h(
              'button',
              {
                class: cn('rui-radio__circle', active ? 'is-checked' : ''),
                attrs: {
                  type: 'button',
                  role: 'radio',
                  'aria-checked': String(active),
                  disabled: isDisabled,
                },
                on: {
                  click: () => {
                    if (isDisabled || active) return;
                    this.$emit('input', opt.value);
                    this.$emit('change', opt.value);
                  },
                },
              },
              [h('span', { class: 'rui-radio__dot' })],
            ),
            h('span', {}, [opt.label]),
          ],
        );
      }),
    );
  },
};
