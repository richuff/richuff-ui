import { cn, createSvgElement } from '../../core/dom.js';
import type { ButtonSize, ButtonVariant } from '../../types/index.js';

export interface CreateButtonOptions {
  label?: string;
  variant?: ButtonVariant;
  size?: ButtonSize;
  icon?: string;
  loading?: boolean;
  disabled?: boolean;
  tooltip?: string;
  className?: string;
  type?: 'button' | 'submit' | 'reset';
  onClick?: (event: MouseEvent) => void;
}

export interface ButtonInstance {
  el: HTMLButtonElement;
  setLoading: (loading: boolean, nextLabel?: string) => void;
  setLabel: (nextLabel: string) => void;
  destroy: () => void;
}

export function createButton({
  label = '',
  variant = 'primary',
  size = 'md',
  icon = '',
  loading = false,
  disabled = false,
  tooltip = '',
  className = '',
  type = 'button',
  onClick,
}: CreateButtonOptions = {}): ButtonInstance {
  const btn = document.createElement('button');
  btn.type = type;
  btn.className = cn('rui-btn', `rui-btn--${variant}`, `rui-btn--${size}`, className);
  btn.disabled = Boolean(disabled || loading);
  if (tooltip) btn.setAttribute('data-tooltip', tooltip);

  let currentLabel = label;
  let currentLoading = loading;

  const renderInner = (isLoading: boolean, text: string, iconName: string): void => {
    btn.innerHTML = '';
    if (isLoading) {
      btn.appendChild(createSvgElement('loader-circle', { spin: true, size: 14 }));
    } else if (iconName) {
      btn.appendChild(createSvgElement(iconName, { size: 14 }));
    }
    if (text) {
      const span = document.createElement('span');
      span.textContent = text;
      btn.appendChild(span);
    }
  };

  renderInner(currentLoading, currentLabel, icon);
  if (onClick) btn.addEventListener('click', onClick);

  return {
    el: btn,
    setLoading(nextLoading: boolean, nextLabel: string = currentLabel): void {
      currentLoading = nextLoading;
      currentLabel = nextLabel;
      btn.disabled = Boolean(disabled || nextLoading);
      renderInner(nextLoading, nextLabel, icon);
    },
    setLabel(nextLabel: string): void {
      currentLabel = nextLabel;
      renderInner(currentLoading, nextLabel, icon);
    },
    destroy(): void {
      if (onClick) btn.removeEventListener('click', onClick);
      btn.remove();
    },
  };
}
