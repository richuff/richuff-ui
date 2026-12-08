<script lang="ts">
export interface RuiInputNumberProps {
  modelValue?: number;
  min?: number;
  max?: number;
  step?: number;
  disabled?: boolean;
}
</script>

<script setup lang="ts">
import { cn } from '../../core/dom.js';
import RuiIcon from './RuiIcon.vue';

const props = withDefaults(defineProps<RuiInputNumberProps>(), {
  modelValue: 0,
  min: Number.NEGATIVE_INFINITY,
  max: Number.POSITIVE_INFINITY,
  step: 1,
  disabled: false,
});

const emit = defineEmits<{
  'update:modelValue': [value: number];
  change: [value: number];
}>();

function commit(raw: number): void {
  const clamped = Math.min(props.max, Math.max(props.min, Number(raw.toFixed(6))));
  emit('update:modelValue', clamped);
  emit('change', clamped);
}

function onInput(e: Event): void {
  const parsed = Number((e.target as HTMLInputElement).value);
  if (Number.isFinite(parsed)) commit(parsed);
}
</script>

<template>
  <div :class="cn('rui-input-number', disabled ? 'is-disabled' : '')">
    <button
      type="button"
      class="rui-input-number__btn"
      aria-label="减少"
      :disabled="disabled || modelValue <= min"
      @click="commit(modelValue - step)"
    >
      <RuiIcon name="minus" :size="13" />
    </button>
    <input
      type="text"
      inputmode="decimal"
      class="rui-input-number__input"
      :disabled="disabled"
      :value="String(modelValue)"
      @change="onInput"
    />
    <button
      type="button"
      class="rui-input-number__btn"
      aria-label="增加"
      :disabled="disabled || modelValue >= max"
      @click="commit(modelValue + step)"
    >
      <RuiIcon name="plus" :size="13" />
    </button>
  </div>
</template>
