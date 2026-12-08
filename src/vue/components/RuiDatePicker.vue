<script lang="ts">
export interface RuiDatePickerProps {
  modelValue?: string;
  min?: string;
  max?: string;
  disabled?: boolean;
}
</script>

<script setup lang="ts">
import RuiIcon from './RuiIcon.vue';

withDefaults(defineProps<RuiDatePickerProps>(), {
  modelValue: '',
  min: undefined,
  max: undefined,
  disabled: false,
});

const emit = defineEmits<{
  'update:modelValue': [value: string];
  change: [value: string];
}>();

function onChange(e: Event): void {
  const val = (e.target as HTMLInputElement).value;
  emit('update:modelValue', val);
  emit('change', val);
}
</script>

<template>
  <div class="rui-date-picker">
    <RuiIcon name="clock" :size="14" class="rui-date-picker__icon" />
    <input
      type="date"
      class="rui-date-picker__input"
      :value="modelValue"
      :min="min"
      :max="max"
      :disabled="disabled"
      @change="onChange"
    />
  </div>
</template>
