import { cn } from '../../core/dom.js';
import type { SpaceAlign, SpaceSize } from '../../types/index.js';

export interface CreateSpaceOptions {
  direction?: 'horizontal' | 'vertical';
  size?: SpaceSize;
  wrap?: boolean;
  align?: SpaceAlign;
  children?: readonly Node[];
  className?: string;
}

export interface SpaceInstance {
  el: HTMLDivElement;
  destroy: () => void;
}

export function createSpace({
  direction = 'horizontal',
  size = 'md',
  wrap = true,
  align = 'center',
  children = [],
  className = '',
}: CreateSpaceOptions = {}): SpaceInstance {
  const el = document.createElement('div');
  el.className = cn(
    'rui-space',
    direction === 'vertical' ? 'rui-space--vertical' : '',
    wrap ? 'rui-space--wrap' : '',
    `rui-space--${size}`,
    `rui-space--align-${align}`,
    className,
  );
  for (const child of children) el.appendChild(child);
  return { el, destroy: () => el.remove() };
}
