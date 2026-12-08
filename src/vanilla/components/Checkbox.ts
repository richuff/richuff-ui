import { cn, createSvgElement } from '../../core/dom.js';

export interface CreateCheckboxOptions {
  checked?: boolean;
  indeterminate?: boolean;
  label?: string;
  disabled?: boolean;
  className?: string;
  onChange?: (checked: boolean) => void;
}

export interface CheckboxInstance {
  el: HTMLLabelElement;
  isChecked: () => boolean;
  setChecked: (checked: boolean) => void;
  destroy: () => void;
}

export function createCheckbox({
  checked = false,
  indeterminate = false,
  label = '',
  disabled = false,
  className = '',
  onChange,
}: CreateCheckboxOptions = {}): CheckboxInstance {
  let state = Boolean(checked);
  let indet = Boolean(indeterminate);

  const root = document.createElement('label');
  root.className = cn('rui-checkbox', disabled ? 'is-disabled' : '', className);

  const box = document.createElement('button');
  box.type = 'button';
  box.setAttribute('role', 'checkbox');
  box.disabled = Boolean(disabled);
  root.appendChild(box);

  if (label) {
    const span = document.createElement('span');
    span.textContent = label;
    root.appendChild(span);
  }

  const sync = (): void => {
    box.setAttribute('aria-checked', indet ? 'mixed' : String(state));
    box.className = cn(
      'rui-checkbox__box',
      state ? 'is-checked' : '',
      !state && indet ? 'is-indeterminate' : '',
    );
    box.innerHTML = '';
    if (state) box.appendChild(createSvgElement('check', { size: 12, strokeWidth: 2.5 }));
    else if (indet) box.appendChild(createSvgElement('minus', { size: 12, strokeWidth: 2.5 }));
  };

  box.addEventListener('click', () => {
    if (disabled) return;
    indet = false;
    state = !state;
    sync();
    onChange?.(state);
  });

  sync();

  return {
    el: root,
    isChecked: () => state,
    setChecked: (v: boolean) => {
      indet = false;
      state = Boolean(v);
      sync();
    },
    destroy: () => root.remove(),
  };
}
