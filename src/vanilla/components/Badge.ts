import { cn } from '../../core/dom.js';
import type { BadgeVariant, StatusDotType } from '../../types/index.js';

export interface CreateBadgeOptions {
  label?: string;
  variant?: BadgeVariant;
  dotStatus?: StatusDotType | '';
  className?: string;
}

export interface BadgeInstance {
  el: HTMLSpanElement;
  setLabel: (next: string) => void;
  destroy: () => void;
}

export function createBadge({
  label = '',
  variant = 'neutral',
  dotStatus = '',
  className = '',
}: CreateBadgeOptions = {}): BadgeInstance {
  const badge = document.createElement('span');
  badge.className = cn('rui-badge', `rui-badge--${variant}`, className);
  if (dotStatus) {
    const dot = document.createElement('span');
    dot.className = cn('rui-status-dot', `rui-status-dot--${dotStatus}`);
    badge.appendChild(dot);
  }
  const txt = document.createElement('span');
  txt.textContent = label;
  badge.appendChild(txt);
  return {
    el: badge,
    setLabel: (next: string) => {
      txt.textContent = next;
    },
    destroy: () => badge.remove(),
  };
}
