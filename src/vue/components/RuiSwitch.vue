<script lang="ts">
export interface RuiSwitchProps {
  modelValue?: boolean;
  label?: string;
  disabled?: boolean;
}
</script>

<script setup lang="ts">
import { cn } from '../../core/dom.js';

const props = withDefaults(defineProps<RuiSwitchProps>(), {
  modelValue: false,
  label: '',
  disabled: false,
});

const emit = defineEmits<{
  'update:modelValue': [value: boolean];
  change: [value: boolean];
}>();

function toggle(): void {
  if (props.disabled) return;
  const next = !props.modelValue;
  emit('update:modelValue', next);
  emit('change', next);
}
</script>

<template>
  <label :class="cn('rui-switch', disabled ? 'rui-switch--disabled' : '')">
    <button
      type="button"
      role="switch"
      :aria-checked="Boolean(modelValue)"
      :disabled="disabled"
      :class="cn('rui-switch__track', modelValue ? 'is-checked' : '')"
      @click="toggle"
    >
      <span class="rui-switch__thumb" />
    </button>
    <span v-if="label">{{ label }}</span>
  </label>
</template>
