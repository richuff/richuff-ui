import { cn, createSvgElement } from '../../core/dom.js';
import type { AvatarShape, AvatarSize } from '../../types/index.js';

export interface CreateAvatarOptions {
  src?: string;
  alt?: string;
  text?: string;
  icon?: string;
  size?: AvatarSize;
  shape?: AvatarShape;
  className?: string;
}

export interface AvatarInstance {
  el: HTMLSpanElement;
  destroy: () => void;
}

export function createAvatar({
  src = '',
  alt = '',
  text = '',
  icon = '',
  size = 'md',
  shape = 'circle',
  className = '',
}: CreateAvatarOptions = {}): AvatarInstance {
  const el = document.createElement('span');
  el.className = cn('rui-avatar', `rui-avatar--${size}`, `rui-avatar--${shape}`, className);

  if (src) {
    const img = document.createElement('img');
    img.src = src;
    img.alt = alt || text;
    el.appendChild(img);
  } else if (icon) {
    el.appendChild(createSvgElement(icon, { size: size === 'sm' ? 14 : size === 'lg' ? 22 : 17 }));
  } else {
    el.textContent = (text || 'RU').slice(0, 2).toUpperCase();
  }
  return { el, destroy: () => el.remove() };
}
