import { cn } from '../../core/dom.js';
import type { DrawerPlacement } from '../../types/index.js';
import type { Vue2ComponentOptions, Vue2CreateElement, Vue2VNode } from '../types.js';
import { RuiButton } from './RuiButton.js';

export interface RuiDrawerProps extends Record<string, unknown> {
  value: boolean;
  title: string;
  placement: DrawerPlacement;
  closeOnBackdrop: boolean;
}

interface RuiDrawerData extends Record<string, unknown> {
  cleanupKey: (() => void) | null;
}

export const RuiDrawer: Vue2ComponentOptions<RuiDrawerProps, RuiDrawerData> = {
  name: 'RuiDrawer',
  props: {
    value: { type: Boolean, default: false },
    title: { type: String, default: '' },
    placement: { type: String, default: 'right' },
    closeOnBackdrop: { type: Boolean, default: true },
  },
  data(): RuiDrawerData {
    return { cleanupKey: null };
  },
  mounted(): void {
    const onKey = (e: KeyboardEvent): void => {
      if (e.key === 'Escape' && this.value) {
        this.$emit('input', false);
        this.$emit('close');
      }
    };
    document.addEventListener('keydown', onKey);
    this.cleanupKey = () => document.removeEventListener('keydown', onKey);
  },
  beforeDestroy(): void {
    if (this.cleanupKey) {
      this.cleanupKey();
      this.cleanupKey = null;
    }
  },
  render(h: Vue2CreateElement): Vue2VNode | null {
    if (!this.value) return null;
    const close = (): void => {
      this.$emit('input', false);
      this.$emit('close');
    };
    return h(
      'div',
      {
        class: cn('rui-drawer-backdrop', `rui-drawer-backdrop--${this.placement}`),
        on: {
          mousedown: (e: MouseEvent) => {
            if (this.closeOnBackdrop && e.target === e.currentTarget) close();
          },
        },
      },
      [
        h('div', { class: 'rui-drawer', attrs: { role: 'dialog', 'aria-modal': 'true' } }, [
          h('div', { class: 'rui-drawer__header' }, [
            h('h3', { class: 'rui-drawer__title' }, [this.title]),
            h(RuiButton, {
              style: { padding: '5px' },
              attrs: { 'aria-label': '关闭抽屉' },
              props: { variant: 'ghost', size: 'sm', icon: 'x' },
              on: { click: close },
            }),
          ]),
          h('div', { class: 'rui-drawer__body' }, this.$slots.default ?? []),
          this.$slots.footer ? h('div', { class: 'rui-drawer__footer' }, this.$slots.footer) : null,
        ]),
      ],
    );
  },
};
