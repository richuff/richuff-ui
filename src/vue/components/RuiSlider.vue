<script lang="ts">
export interface RuiSliderProps {
  modelValue?: number;
  min?: number;
  max?: number;
  step?: number;
  showValue?: boolean;
  disabled?: boolean;
}
</script>

<script setup lang="ts">
import { computed } from 'vue';

const props = withDefaults(defineProps<RuiSliderProps>(), {
  modelValue: 50,
  min: 0,
  max: 100,
  step: 1,
  showValue: true,
  disabled: false,
});

const emit = defineEmits<{
  'update:modelValue': [value: number];
  change: [value: number];
}>();

const clamped = computed(() => Math.min(props.max, Math.max(props.min, props.modelValue)));
const pct = computed(() => (props.max === props.min ? 0 : ((clamped.value - props.min) / (props.max - props.min)) * 100));

function onInput(e: Event): void {
  const next = Number((e.target as HTMLInputElement).value);
  emit('update:modelValue', next);
  emit('change', next);
}
</script>

<template>
  <div class="rui-slider">
    <input
      type="range"
      class="rui-slider__input"
      :min="min"
      :max="max"
      :step="step"
      :value="clamped"
      :disabled="disabled"
      :style="{ background: `linear-gradient(to right, var(--rui-brand-primary) ${pct}%, #e2e8f0 ${pct}%)` }"
      @input="onInput"
    />
    <span v-if="showValue" class="rui-slider__value">{{ clamped }}</span>
  </div>
</template>
