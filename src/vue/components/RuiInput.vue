<script lang="ts">
export interface RuiInputProps {
  modelValue?: string | number;
  placeholder?: string;
  disabled?: boolean;
  textarea?: boolean;
  rows?: number;
  type?: string;
  showPassword?: boolean;
}
</script>

<script setup lang="ts">
import { computed, ref } from 'vue';
import RuiIcon from './RuiIcon.vue';

const props = withDefaults(defineProps<RuiInputProps>(), {
  modelValue: '',
  placeholder: '',
  disabled: false,
  textarea: false,
  rows: 3,
  type: 'text',
  showPassword: false,
});

const emit = defineEmits<{
  'update:modelValue': [value: string];
  change: [value: string];
}>();

const passwordVisible = ref(false);
const resolvedType = computed(() =>
  props.showPassword ? (passwordVisible.value ? 'text' : 'password') : props.type,
);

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
  <div v-else-if="showPassword" class="rui-input-wrap">
    <input
      class="rui-input rui-input--has-toggle"
      :type="resolvedType"
      :value="String(modelValue)"
      :placeholder="placeholder"
      :disabled="disabled"
      @input="onInput"
      @change="onChange"
    />
    <button
      type="button"
      class="rui-input__toggle"
      :class="{ 'is-visible': passwordVisible }"
      :disabled="disabled"
      :aria-label="passwordVisible ? '隐藏密码' : '显示密码'"
      :title="passwordVisible ? '隐藏密码' : '显示密码'"
      @mousedown.prevent
      @click="passwordVisible = !passwordVisible"
    >
      <RuiIcon name="sparkles" :size="14" />
    </button>
  </div>
  <input
    v-else
    class="rui-input"
    :type="resolvedType"
    :value="String(modelValue)"
    :placeholder="placeholder"
    :disabled="disabled"
    @input="onInput"
    @change="onChange"
  />
</template>
