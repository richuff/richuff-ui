import type { Directive } from 'vue';

export const vTooltip: Directive<HTMLElement, string | undefined> = {
  mounted(el, binding) {
    if (binding.value) el.setAttribute('data-tooltip', binding.value);
  },
  updated(el, binding) {
    if (binding.value) el.setAttribute('data-tooltip', binding.value);
    else el.removeAttribute('data-tooltip');
  },
};
