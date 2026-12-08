import { cn, computePopperPosition } from '../../core/dom.js';
import type { DropdownItemData, PopperPosition } from '../../types/index.js';
import type { Vue2ComponentOptions, Vue2CreateElement, Vue2VNode } from '../types.js';
import { RuiIcon } from './RuiIcon.js';

export interface RuiDropdownProps extends Record<string, unknown> {
  items: readonly DropdownItemData[];
}

interface RuiDropdownData extends Record<string, unknown> {
  open: boolean;
  pos: PopperPosition;
  cleanup: (() => void) | null;
}

export const RuiDropdown: Vue2ComponentOptions<RuiDropdownProps, RuiDropdownData> = {
  name: 'RuiDropdown',
  props: {
    items: { type: Array, default: () => [] },
  },
  data(): RuiDropdownData {
    return {
      open: false,
      pos: { top: 0, left: 0, width: 168, dropUp: false },
      cleanup: null,
    };
  },
  watch: {
    open(isOpen: boolean): void {
      if (isOpen) {
        if (this.$el) this.pos = computePopperPosition(this.$el, { minWidth: 168 });
        const onPointer = (e: MouseEvent): void => {
          if (e.target instanceof Node && this.$el?.contains(e.target)) return;
          this.open = false;
        };
        const onKey = (e: KeyboardEvent): void => {
          if (e.key === 'Escape') this.open = false;
        };
        document.addEventListener('mousedown', onPointer);
        document.addEventListener('keydown', onKey);
        this.cleanup = () => {
          document.removeEventListener('mousedown', onPointer);
          document.removeEventListener('keydown', onKey);
        };
      } else if (this.cleanup) {
        this.cleanup();
        this.cleanup = null;
      }
    },
  },
  beforeDestroy(): void {
    if (this.cleanup) {
      this.cleanup();
      this.cleanup = null;
    }
  },
  render(h: Vue2CreateElement): Vue2VNode {
    const extraClass = typeof this.$attrs.class === 'string' ? this.$attrs.class : '';
    const menuChildren: Vue2VNode[] = [];
    for (const item of this.items) {
      if (item.divided) {
        menuChildren.push(h('div', { key: `div_${item.key}`, class: 'rui-dropdown-menu__divider' }));
      }
      menuChildren.push(
        h(
          'button',
          {
            key: item.key,
            class: cn('rui-dropdown-menu__item', item.danger ? 'is-danger' : ''),
            attrs: { type: 'button', disabled: Boolean(item.disabled) },
            on: {
              click: () => {
                if (item.disabled) return;
                this.open = false;
                this.$emit('select', item.key, item);
              },
            },
          },
          [
            item.icon ? h(RuiIcon, { props: { name: item.icon, size: 14 } }) : null,
            h('span', {}, [item.label]),
          ],
        ),
      );
    }

    return h('div', { class: cn('rui-dropdown', extraClass) }, [
      h(
        'div',
        {
          on: {
            click: (e: MouseEvent) => {
              e.stopPropagation();
              this.open = !this.open;
            },
          },
        },
        this.$slots.default ?? [],
      ),
      this.open
        ? h(
            'div',
            {
              class: 'rui-dropdown-menu',
              attrs: { role: 'menu' },
              style: {
                left: `${this.pos.left}px`,
                top: `${this.pos.top}px`,
                transform: this.pos.dropUp ? 'translateY(-100%)' : 'none',
              },
            },
            menuChildren,
          )
        : null,
    ]);
  },
};
