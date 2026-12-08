import { cn } from '../../core/dom.js';

export interface CreateSwitchOptions {
  checked?: boolean;
  label?: string;
  disabled?: boolean;
  className?: string;
  onChange?: (checked: boolean) => void;
}

export interface SwitchInstance {
  el: HTMLLabelElement;
  isChecked: () => boolean;
  setChecked: (checked: boolean) => void;
  destroy: () => void;
}

export function createSwitch({
  checked = false,
  label = '',
  disabled = false,
  className = '',
  onChange,
}: CreateSwitchOptions = {}): SwitchInstance {
  let state = Boolean(checked);
  const root = document.createElement('label');
  root.className = cn('rui-switch', disabled ? 'rui-switch--disabled' : '', className);

  const track = document.createElement('button');
  track.type = 'button';
  track.setAttribute('role', 'switch');
  track.setAttribute('aria-checked', String(state));
  track.disabled = Boolean(disabled);
  track.className = cn('rui-switch__track', state ? 'is-checked' : '');

  const thumb = document.createElement('span');
  thumb.className = 'rui-switch__thumb';
  track.appendChild(thumb);
  root.appendChild(track);

  if (label) {
    const labelEl = document.createElement('span');
    labelEl.textContent = label;
    root.appendChild(labelEl);
  }

  const setChecked = (next: boolean, emit = false): void => {
    state = Boolean(next);
    track.setAttribute('aria-checked', String(state));
    track.classList.toggle('is-checked', state);
    if (emit && onChange) onChange(state);
  };

  track.addEventListener('click', () => {
    if (!disabled) setChecked(!state, true);
  });

  return {
    el: root,
    isChecked: () => state,
    setChecked: (v: boolean) => setChecked(v, false),
    destroy: () => root.remove(),
  };
}
