import { cn, createSvgElement } from '../../core/dom.js';

export interface CreateEmptyOptions {
  description?: string;
  icon?: string;
  action?: Node | null;
  className?: string;
}

export interface EmptyInstance {
  el: HTMLDivElement;
  destroy: () => void;
}

export function createEmpty({
  description = '暂无相关数据',
  icon = 'inbox',
  action = null,
  className = '',
}: CreateEmptyOptions = {}): EmptyInstance {
  const el = document.createElement('div');
  el.className = cn('rui-empty', className);
  el.appendChild(createSvgElement(icon, { size: 28, className: 'rui-empty__icon' }));
  const desc = document.createElement('p');
  desc.className = 'rui-empty__desc';
  desc.textContent = description;
  el.appendChild(desc);
  if (action) el.appendChild(action);
  return { el, destroy: () => el.remove() };
}
