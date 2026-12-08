import { cn, createSvgElement } from '../../core/dom.js';

export interface CreateDatePickerOptions {
  value?: string;
  min?: string;
  max?: string;
  disabled?: boolean;
  className?: string;
  onChange?: (value: string) => void;
}

export interface DatePickerInstance {
  el: HTMLDivElement;
  getValue: () => string;
  setValue: (value: string) => void;
  destroy: () => void;
}

export function createDatePicker({
  value = '',
  min,
  max,
  disabled = false,
  className = '',
  onChange,
}: CreateDatePickerOptions = {}): DatePickerInstance {
  const root = document.createElement('div');
  root.className = cn('rui-date-picker', className);

  const icon = createSvgElement('clock', { size: 14, className: 'rui-date-picker__icon' });
  const input = document.createElement('input');
  input.type = 'date';
  input.className = 'rui-date-picker__input';
  input.value = value;
  if (min) input.min = min;
  if (max) input.max = max;
  input.disabled = Boolean(disabled);
  input.addEventListener('change', () => onChange?.(input.value));

  root.append(icon, input);

  return {
    el: root,
    getValue: () => input.value,
    setValue: (v: string) => {
      input.value = v;
    },
    destroy: () => root.remove(),
  };
}
