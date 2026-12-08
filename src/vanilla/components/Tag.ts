import { cn, createSvgElement } from '../../core/dom.js';
import type { BadgeVariant } from '../../types/index.js';

export interface CreateTagOptions {
  label: string;
  variant?: BadgeVariant;
  closable?: boolean;
  className?: string;
  onClose?: () => void;
}

export interface TagInstance {
  el: HTMLSpanElement;
  destroy: () => void;
}

export function createTag({
  label,
  variant = 'neutral',
  closable = false,
  className = '',
  onClose,
}: CreateTagOptions): TagInstance {
  const el = document.createElement('span');
  el.className = cn('rui-tag', `rui-tag--${variant}`, className);
  const txt = document.createElement('span');
  txt.textContent = label;
  el.appendChild(txt);

  if (closable) {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'rui-tag__close';
    btn.setAttribute('aria-label', '关闭标签');
    btn.appendChild(createSvgElement('x', { size: 12 }));
    btn.addEventListener('click', () => {
      onClose?.();
      el.remove();
    });
    el.appendChild(btn);
  }
  return { el, destroy: () => el.remove() };
}
