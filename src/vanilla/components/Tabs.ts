import { cn, createSvgElement } from '../../core/dom.js';
import type { TabItemInput } from '../../types/index.js';

export interface CreateTabsOptions {
  items?: readonly TabItemInput[];
  value?: string;
  className?: string;
  onChange?: (value: string) => void;
}

export interface TabsInstance {
  el: HTMLDivElement;
  getValue: () => string;
  setValue: (value: string) => void;
  destroy: () => void;
}

export function createTabs({
  items = [],
  value = '',
  className = '',
  onChange,
}: CreateTabsOptions = {}): TabsInstance {
  const firstItem = items[0];
  let current = value || (firstItem ? (typeof firstItem === 'string' ? firstItem : firstItem.value) : '');
  const root = document.createElement('div');
  root.className = cn('rui-tabs', className);
  root.setAttribute('role', 'tablist');

  const buttons = new Map<string, HTMLButtonElement>();

  const updateActive = (): void => {
    for (const [val, btn] of buttons.entries()) {
      const active = val === current;
      btn.classList.toggle('is-active', active);
      btn.setAttribute('aria-selected', String(active));
    }
  };

  for (const item of items) {
    const val = typeof item === 'string' ? item : item.value;
    const label = typeof item === 'string' ? item : item.label;
    const icon = typeof item === 'string' ? undefined : item.icon;
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.role = 'tab';
    btn.className = cn('rui-tab', val === current ? 'is-active' : '');
    btn.setAttribute('aria-selected', String(val === current));
    if (icon) btn.appendChild(createSvgElement(icon, { size: 13 }));
    const span = document.createElement('span');
    span.textContent = label;
    btn.appendChild(span);
    btn.addEventListener('click', () => {
      if (current === val) return;
      current = val;
      updateActive();
      if (onChange) onChange(val);
    });
    buttons.set(val, btn);
    root.appendChild(btn);
  }

  return {
    el: root,
    getValue: () => current,
    setValue: (v: string) => {
      current = v;
      updateActive();
    },
    destroy: () => root.remove(),
  };
}
