<script lang="ts">
export interface RuiCheckboxProps {
  modelValue?: boolean;
  indeterminate?: boolean;
  label?: string;
  disabled?: boolean;
}
</script>

<script setup lang="ts">
import { cn } from '../../core/dom.js';
import RuiIcon from './RuiIcon.vue';

const props = withDefaults(defineProps<RuiCheckboxProps>(), {
  modelValue: false,
  indeterminate: false,
  label: '',
  disabled: false,
});

const emit = defineEmits<{
  'update:modelValue': [checked: boolean];
  change: [checked: boolean];
}>();

function toggle(): void {
  if (props.disabled) return;
  const next = !props.modelValue;
  emit('update:modelValue', next);
  emit('change', next);
}
</script>

<template>
  <label :class="cn('rui-checkbox', disabled ? 'is-disabled' : '')">
    <button
      type="button"
      role="checkbox"
      :aria-checked="indeterminate ? 'mixed' : Boolean(modelValue)"
      :disabled="disabled"
      :class="cn('rui-checkbox__box', modelValue ? 'is-checked' : '', !modelValue && indeterminate ? 'is-indeterminate' : '')"
      @click="toggle"
    >
      <RuiIcon v-if="modelValue" name="check" :size="12" :stroke-width="2.5" />
      <RuiIcon v-else-if="indeterminate" name="minus" :size="12" :stroke-width="2.5" />
    </button>
    <span v-if="label">{{ label }}</span>
    <slot v-else />
  </label>
</template>
