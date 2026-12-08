import { cn } from '../../core/dom.js';
import type { Vue2ComponentOptions, Vue2CreateElement, Vue2VNode } from '../types.js';

export interface RuiInputProps extends Record<string, unknown> {
  value: string | number;
  placeholder: string;
  disabled: boolean;
  textarea: boolean;
  rows: number;
  type: string;
}

export const RuiInput: Vue2ComponentOptions<RuiInputProps> = {
  name: 'RuiInput',
  props: {
    value: { type: [String, Number], default: '' },
    placeholder: { type: String, default: '' },
    disabled: { type: Boolean, default: false },
    textarea: { type: Boolean, default: false },
    rows: { type: Number, default: 3 },
    type: { type: String, default: 'text' },
  },
  render(h: Vue2CreateElement): Vue2VNode {
    const extraClass = typeof this.$attrs.class === 'string' ? this.$attrs.class : '';
    return h(this.textarea ? 'textarea' : 'input', {
      class: cn(this.textarea ? 'rui-textarea' : 'rui-input', extraClass),
      attrs: {
        type: this.textarea ? undefined : this.type,
        rows: this.textarea ? this.rows : undefined,
        placeholder: this.placeholder,
        disabled: this.disabled,
      },
      domProps: {
        value: String(this.value),
      },
      on: {
        input: (e: Event) => {
          const target = e.target as HTMLInputElement | HTMLTextAreaElement;
          this.$emit('input', target.value);
        },
        change: (e: Event) => {
          const target = e.target as HTMLInputElement | HTMLTextAreaElement;
          this.$emit('change', target.value);
        },
      },
    });
  },
};
