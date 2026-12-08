import { cn } from '../../core/dom.js';

export interface CreateSkeletonOptions {
  width?: string;
  height?: string;
  rounded?: string;
  className?: string;
}

export interface SkeletonInstance {
  el: HTMLDivElement;
  destroy: () => void;
}

export function createSkeleton({
  width = '100%',
  height = '16px',
  rounded = '8px',
  className = '',
}: CreateSkeletonOptions = {}): SkeletonInstance {
  const el = document.createElement('div');
  el.className = cn('rui-skeleton', className);
  el.style.width = width;
  el.style.height = height;
  el.style.borderRadius = rounded;
  return { el, destroy: () => el.remove() };
}
