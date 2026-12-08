<script lang="ts">
export interface RuiInputProps {
  modelValue?: string | number;
  placeholder?: string;
  disabled?: boolean;
  textarea?: boolean;
  rows?: number;
  type?: string;
}
</script>

<script setup lang="ts">
withDefaults(defineProps<RuiInputProps>(), {
  modelValue: '',
  placeholder: '',
  disabled: false,
  textarea: false,
  rows: 3,
  type: 'text',
});

const emit = defineEmits<{
  'update:modelValue': [value: string];
  change: [value: string];
}>();

function onInput(e: Event): void {
  const target = e.target as HTMLInputElement | HTMLTextAreaElement;
  emit('update:modelValue', target.value);
}

function onChange(e: Event): void {
  const target = e.target as HTMLInputElement | HTMLTextAreaElement;
  emit('change', target.value);
}
</script>

<template>
  <textarea
    v-if="textarea"
    class="rui-textarea"
    :rows="rows"
    :value="String(modelValue)"
    :placeholder="placeholder"
    :disabled="disabled"
    @input="onInput"
    @change="onChange"
  />
  <input
    v-else
    class="rui-input"
    :type="type"
    :value="String(modelValue)"
    :placeholder="placeholder"
    :disabled="disabled"
    @input="onInput"
    @change="onChange"
  />
</template>
