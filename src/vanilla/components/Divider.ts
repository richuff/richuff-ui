import { cn } from '../../core/dom.js';
import type { DividerAlign, DividerOrientation } from '../../types/index.js';

export interface CreateDividerOptions {
  label?: string;
  orientation?: DividerOrientation;
  align?: DividerAlign;
  dashed?: boolean;
  className?: string;
}

export interface DividerInstance {
  el: HTMLElement;
  destroy: () => void;
}

export function createDivider({
  label = '',
  orientation = 'horizontal',
  align = 'center',
  dashed = false,
  className = '',
}: CreateDividerOptions = {}): DividerInstance {
  if (orientation === 'vertical') {
    const el = document.createElement('span');
    el.setAttribute('role', 'separator');
    el.className = cn('rui-divider--vertical', dashed ? 'rui-divider--dashed' : '', className);
    return { el, destroy: () => el.remove() };
  }
  const el = document.createElement('div');
  el.setAttribute('role', 'separator');
  el.className = cn(
    'rui-divider',
    dashed ? 'rui-divider--dashed' : '',
    label ? `rui-divider--${align}` : '',
    className,
  );
  if (label) {
    const text = document.createElement('span');
    text.className = 'rui-divider__text';
    text.textContent = label;
    el.appendChild(text);
  }
  return { el, destroy: () => el.remove() };
}
