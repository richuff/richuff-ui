import { defineComponent, h, type PropType } from 'vue';
import { cn } from '../../core/dom.js';
import type { ButtonSize, ButtonVariant } from '../../types/index.js';
import { RuiIcon } from './RuiIcon.js';

export interface RuiButtonProps {
  variant?: ButtonVariant;
  size?: ButtonSize;
  icon?: string;
  loading?: boolean;
  disabled?: boolean;
  tooltip?: string;
  type?: 'button' | 'submit' | 'reset';
}

export const RuiButton = defineComponent({
  name: 'RuiButton',
  props: {
    variant: { type: String as PropType<ButtonVariant>, default: 'primary' },
    size: { type: String as PropType<ButtonSize>, default: 'md' },
    icon: { type: String, default: '' },
    loading: { type: Boolean, default: false },
    disabled: { type: Boolean, default: false },
    tooltip: { type: String, default: '' },
    type: { type: String as PropType<'button' | 'submit' | 'reset'>, default: 'button' },
  },
  emits: {
    click: (_e: MouseEvent) => true,
  },
  setup(props, { slots, emit, attrs }) {
    return () => {
      const extraClass = typeof attrs.class === 'string' ? attrs.class : '';
      return h(
        'button',
        {
          type: props.type,
          disabled: Boolean(props.disabled || props.loading),
          'data-tooltip': props.tooltip || undefined,
          class: cn('rui-btn', `rui-btn--${props.variant}`, `rui-btn--${props.size}`, extraClass),
          onClick: (e: MouseEvent) => emit('click', e),
        },
        [
          props.loading
            ? h(RuiIcon, { name: 'loader-circle', size: 14, spin: true })
            : props.icon
              ? h(RuiIcon, { name: props.icon, size: 14 })
              : null,
          slots.default ? slots.default() : null,
        ],
      );
    };
  },
});
