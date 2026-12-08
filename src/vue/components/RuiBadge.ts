import { defineComponent, h, type PropType } from 'vue';
import { cn } from '../../core/dom.js';
import type { BadgeVariant, StatusDotType } from '../../types/index.js';
import { RuiStatusDot } from './RuiStatusDot.js';

export interface RuiBadgeProps {
  variant?: BadgeVariant;
  dotStatus?: StatusDotType | '';
}

export const RuiBadge = defineComponent({
  name: 'RuiBadge',
  props: {
    variant: { type: String as PropType<BadgeVariant>, default: 'neutral' },
    dotStatus: { type: String as PropType<StatusDotType | ''>, default: '' },
  },
  setup(props, { slots, attrs }) {
    return () => {
      const extraClass = typeof attrs.class === 'string' ? attrs.class : '';
      return h('span', { class: cn('rui-badge', `rui-badge--${props.variant}`, extraClass) }, [
        props.dotStatus ? h(RuiStatusDot, { status: props.dotStatus }) : null,
        slots.default ? slots.default() : null,
      ]);
    };
  },
});
