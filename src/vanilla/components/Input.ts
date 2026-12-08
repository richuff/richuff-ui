import { cn } from '../../core/dom.js';

export interface CreateInputOptions {
  value?: string;
  placeholder?: string;
  disabled?: boolean;
  textarea?: boolean;
  rows?: number;
  type?: string;
  className?: string;
  onInput?: (value: string, event: Event) => void;
  onChange?: (value: string, event: Event) => void;
}

export interface InputInstance {
  el: HTMLInputElement | HTMLTextAreaElement;
  getValue: () => string;
  setValue: (value: string) => void;
  destroy: () => void;
}

export function createInput({
  value = '',
  placeholder = '',
  disabled = false,
  textarea = false,
  rows = 3,
  type = 'text',
  className = '',
  onInput,
  onChange,
}: CreateInputOptions = {}): InputInstance {
  const el = document.createElement(textarea ? 'textarea' : 'input');
  el.className = cn(textarea ? 'rui-textarea' : 'rui-input', className);
  if (el instanceof HTMLInputElement) {
    el.type = type;
  } else {
    el.rows = rows;
  }
  el.value = value;
  el.placeholder = placeholder;
  el.disabled = Boolean(disabled);
  if (onInput) el.addEventListener('input', (e) => onInput(el.value, e));
  if (onChange) el.addEventListener('change', (e) => onChange(el.value, e));
  return {
    el,
    getValue: () => el.value,
    setValue: (v: string) => {
      el.value = v;
    },
    destroy: () => el.remove(),
  };
}
