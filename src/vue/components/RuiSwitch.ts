import { defineComponent, h } from 'vue';
import { cn } from '../../core/dom.js';

export interface RuiSwitchProps {
  modelValue?: boolean;
  label?: string;
  disabled?: boolean;
}

export const RuiSwitch = defineComponent({
  name: 'RuiSwitch',
  props: {
    modelValue: { type: Boolean, default: false },
    label: { type: String, default: '' },
    disabled: { type: Boolean, default: false },
  },
  emits: {
    'update:modelValue': (_value: boolean) => true,
    change: (_value: boolean) => true,
  },
  setup(props, { emit, attrs }) {
    return () => {
      const extraClass = typeof attrs.class === 'string' ? attrs.class : '';
      return h('label', { class: cn('rui-switch', props.disabled ? 'rui-switch--disabled' : '', extraClass) }, [
        h(
          'button',
          {
            type: 'button',
            role: 'switch',
            'aria-checked': String(Boolean(props.modelValue)),
            disabled: props.disabled,
            class: cn('rui-switch__track', props.modelValue ? 'is-checked' : ''),
            onClick: () => {
              if (props.disabled) return;
              const next = !props.modelValue;
              emit('update:modelValue', next);
              emit('change', next);
            },
          },
          [h('span', { class: 'rui-switch__thumb' })],
        ),
        props.label ? h('span', null, props.label) : null,
      ]);
    };
  },
});
