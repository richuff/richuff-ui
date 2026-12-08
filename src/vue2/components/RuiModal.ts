import type { Vue2ComponentOptions, Vue2CreateElement, Vue2VNode } from '../types.js';
import { RuiButton } from './RuiButton.js';

export interface RuiModalProps extends Record<string, unknown> {
  value: boolean;
  title: string;
  closeOnBackdrop: boolean;
}

interface RuiModalData extends Record<string, unknown> {
  cleanupKey: (() => void) | null;
}

export const RuiModal: Vue2ComponentOptions<RuiModalProps, RuiModalData> = {
  name: 'RuiModal',
  props: {
    value: { type: Boolean, default: false },
    title: { type: String, default: '' },
    closeOnBackdrop: { type: Boolean, default: true },
  },
  data(): RuiModalData {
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
        class: 'rui-modal-backdrop',
        on: {
          mousedown: (e: MouseEvent) => {
            if (this.closeOnBackdrop && e.target === e.currentTarget) close();
          },
        },
      },
      [
        h(
          'div',
          { class: 'rui-modal', attrs: { role: 'dialog', 'aria-modal': 'true' } },
          [
            h('div', { class: 'rui-modal__header' }, [
              h('h3', { class: 'rui-modal__title' }, [this.title]),
              h(RuiButton, {
                style: { padding: '5px' },
                attrs: { 'aria-label': '关闭弹窗' },
                props: { variant: 'ghost', size: 'sm', icon: 'x' },
                on: { click: close },
              }),
            ]),
            h('div', { class: 'rui-modal__body' }, this.$slots.default ?? []),
            this.$slots.footer
              ? h('div', { class: 'rui-modal__footer' }, this.$slots.footer)
              : null,
          ],
        ),
      ],
    );
  },
};
