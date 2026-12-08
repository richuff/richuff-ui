import { cn } from '../../core/dom.js';
import type { AvatarShape, AvatarSize } from '../../types/index.js';
import type { Vue2ComponentOptions, Vue2CreateElement, Vue2VNode } from '../types.js';
import { RuiIcon } from './RuiIcon.js';

export interface RuiAvatarProps extends Record<string, unknown> {
  src: string;
  alt: string;
  text: string;
  icon: string;
  size: AvatarSize;
  shape: AvatarShape;
}

export const RuiAvatar: Vue2ComponentOptions<RuiAvatarProps> = {
  name: 'RuiAvatar',
  props: {
    src: { type: String, default: '' },
    alt: { type: String, default: '' },
    text: { type: String, default: '' },
    icon: { type: String, default: '' },
    size: { type: String, default: 'md' },
    shape: { type: String, default: 'circle' },
  },
  render(h: Vue2CreateElement): Vue2VNode {
    const extraClass = typeof this.$attrs.class === 'string' ? this.$attrs.class : '';
    return h(
      'span',
      { class: cn('rui-avatar', `rui-avatar--${this.size}`, `rui-avatar--${this.shape}`, extraClass) },
      this.src
        ? [h('img', { attrs: { src: this.src, alt: this.alt || this.text } })]
        : this.icon
          ? [
              h(RuiIcon, {
                props: {
                  name: this.icon,
                  size: this.size === 'sm' ? 14 : this.size === 'lg' ? 22 : 17,
                },
              }),
            ]
          : [(this.text || 'RU').slice(0, 2).toUpperCase()],
    );
  },
};
