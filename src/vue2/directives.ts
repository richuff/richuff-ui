import type { Vue2Directive } from './types.js';

export const vTooltip: Vue2Directive = {
  bind(el, binding) {
    if (binding.value) el.setAttribute('data-tooltip', binding.value);
  },
  update(el, binding) {
    if (binding.value) el.setAttribute('data-tooltip', binding.value);
    else el.removeAttribute('data-tooltip');
  },
};
