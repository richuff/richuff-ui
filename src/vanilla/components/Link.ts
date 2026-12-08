import { cn, createSvgElement } from '../../core/dom.js';
import type { LinkVariant } from '../../types/index.js';

export interface CreateLinkOptions {
  label: string;
  href?: string;
  target?: string;
  variant?: LinkVariant;
  underline?: boolean;
  disabled?: boolean;
  icon?: string;
  className?: string;
  onClick?: (e: MouseEvent) => void;
}

export interface LinkInstance {
  el: HTMLAnchorElement;
  destroy: () => void;
}

export function createLink({
  label,
  href = '#',
  target,
  variant = 'primary',
  underline = true,
  disabled = false,
  icon = '',
  className = '',
  onClick,
}: CreateLinkOptions): LinkInstance {
  const el = document.createElement('a');
  el.href = disabled ? 'javascript:void(0)' : href;
  if (target) el.target = target;
  el.className = cn(
    'rui-link',
    `rui-link--${variant}`,
    underline ? 'is-underline' : '',
    disabled ? 'is-disabled' : '',
    className,
  );
  if (icon) el.appendChild(createSvgElement(icon, { size: 14 }));
  const span = document.createElement('span');
  span.textContent = label;
  el.appendChild(span);
  if (onClick && !disabled) el.addEventListener('click', onClick);
  return { el, destroy: () => el.remove() };
}
