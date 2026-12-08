import { cn } from '../../core/dom.js';
import type { DescriptionItemData } from '../../types/index.js';

export interface CreateDescriptionsOptions {
  title?: string;
  columns?: number;
  items: readonly DescriptionItemData[];
  className?: string;
}

export interface DescriptionsInstance {
  el: HTMLDivElement;
  destroy: () => void;
}

export function createDescriptions({
  title = '',
  columns = 2,
  items,
  className = '',
}: CreateDescriptionsOptions): DescriptionsInstance {
  const root = document.createElement('div');
  root.className = cn('rui-descriptions', className);

  if (title) {
    const head = document.createElement('div');
    head.className = 'rui-descriptions__title';
    head.textContent = title;
    root.appendChild(head);
  }

  const grid = document.createElement('div');
  grid.className = 'rui-descriptions__grid';
  grid.style.setProperty('--rui-desc-cols', String(Math.max(1, columns)));

  for (const item of items) {
    const cell = document.createElement('div');
    cell.className = 'rui-descriptions__cell';
    if (item.span && item.span > 1) cell.style.gridColumn = `span ${item.span}`;
    const lbl = document.createElement('span');
    lbl.className = 'rui-descriptions__label';
    lbl.textContent = item.label;
    const val = document.createElement('span');
    val.className = 'rui-descriptions__value';
    val.textContent = item.value;
    cell.append(lbl, val);
    grid.appendChild(cell);
  }
  root.appendChild(grid);
  return { el: root, destroy: () => root.remove() };
}
