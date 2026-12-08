<script lang="ts">
import type { RadioOptionItem } from '../../types/index.js';

export interface RuiRadioGroupProps {
  options?: readonly RadioOptionItem[];
  modelValue?: string;
  direction?: 'horizontal' | 'vertical';
  disabled?: boolean;
}
</script>

<script setup lang="ts">
import { cn } from '../../core/dom.js';

const props = withDefaults(defineProps<RuiRadioGroupProps>(), {
  options: () => [],
  modelValue: '',
  direction: 'horizontal',
  disabled: false,
});

const emit = defineEmits<{
  'update:modelValue': [value: string];
  change: [value: string];
}>();

function select(opt: RadioOptionItem): void {
  if (props.disabled || opt.disabled || opt.value === props.modelValue) return;
  emit('update:modelValue', opt.value);
  emit('change', opt.value);
}
</script>

<template>
  <div
    role="radiogroup"
    :class="cn('rui-radio-group', direction === 'vertical' ? 'rui-radio-group--vertical' : '')"
  >
    <label
      v-for="opt in options"
      :key="opt.value"
      :class="cn('rui-radio', disabled || opt.disabled ? 'is-disabled' : '')"
    >
      <button
        type="button"
        role="radio"
        :aria-checked="opt.value === modelValue"
        :disabled="Boolean(disabled || opt.disabled)"
        :class="cn('rui-radio__circle', opt.value === modelValue ? 'is-checked' : '')"
        @click="select(opt)"
      >
        <span class="rui-radio__dot" />
      </button>
      <span>{{ opt.label }}</span>
    </label>
  </div>
</template>
