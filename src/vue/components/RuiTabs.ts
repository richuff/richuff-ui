import { defineComponent, h, type PropType } from 'vue';
import { cn } from '../../core/dom.js';
import type { TabItemInput } from '../../types/index.js';
import { RuiIcon } from './RuiIcon.js';

export interface RuiTabsProps {
  items?: readonly TabItemInput[];
  modelValue?: string;
}

export const RuiTabs = defineComponent({
  name: 'RuiTabs',
  props: {
    items: { type: Array as PropType<readonly TabItemInput[]>, default: () => [] },
    modelValue: { type: String, default: '' },
  },
  emits: {
    'update:modelValue': (_value: string) => true,
    change: (_value: string) => true,
  },
  setup(props, { emit, attrs }) {
    return () => {
      const extraClass = typeof attrs.class === 'string' ? attrs.class : '';
      return h(
        'div',
        { class: cn('rui-tabs', extraClass), role: 'tablist' },
        props.items.map((item) => {
          const val = typeof item === 'string' ? item : item.value;
          const label = typeof item === 'string' ? item : item.label;
          const icon = typeof item === 'string' ? undefined : item.icon;
          const active = val === props.modelValue;
          return h(
            'button',
            {
              key: val,
              type: 'button',
              role: 'tab',
              'aria-selected': String(active),
              class: cn('rui-tab', active ? 'is-active' : ''),
              onClick: () => {
                if (val === props.modelValue) return;
                emit('update:modelValue', val);
                emit('change', val);
              },
            },
            [icon ? h(RuiIcon, { name: icon, size: 13 }) : null, h('span', null, label)],
          );
        }),
      );
    };
  },
});
