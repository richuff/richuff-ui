import { defineComponent, h, type PropType } from 'vue';
import { cn } from '../../core/dom.js';
import type { StatusDotType } from '../../types/index.js';

export interface RuiStatusDotProps {
  status?: StatusDotType;
}

export const RuiStatusDot = defineComponent({
  name: 'RuiStatusDot',
  props: {
    status: { type: String as PropType<StatusDotType>, default: 'live' },
  },
  setup(props, { attrs }) {
    return () => {
      const extraClass = typeof attrs.class === 'string' ? attrs.class : '';
      return h('span', { class: cn('rui-status-dot', `rui-status-dot--${props.status}`, extraClass) });
    };
  },
});
