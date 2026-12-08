<script lang="ts">
export interface RuiRateProps {
  modelValue?: number;
  count?: number;
  allowClear?: boolean;
  disabled?: boolean;
}
</script>

<script setup lang="ts">
import { computed, ref } from 'vue';
import { cn } from '../../core/dom.js';
import RuiIcon from './RuiIcon.vue';

const props = withDefaults(defineProps<RuiRateProps>(), {
  modelValue: 0,
  count: 5,
  allowClear: true,
  disabled: false,
});

const emit = defineEmits<{
  'update:modelValue': [value: number];
  change: [value: number];
}>();

const hoverIdx = ref(0);
const activeCount = computed(() => hoverIdx.value || props.modelValue);

function choose(val: number): void {
  if (props.disabled) return;
  const next = props.allowClear && props.modelValue === val ? 0 : val;
  emit('update:modelValue', next);
  emit('change', next);
}
</script>

<template>
  <div role="radiogroup" class="rui-rate" @mouseleave="hoverIdx = 0">
    <button
      v-for="idx in count"
      :key="idx"
      type="button"
      :disabled="disabled"
      :aria-label="`${idx} 星`"
      :class="cn('rui-rate__star', idx <= activeCount ? 'is-active' : '')"
      @mouseenter="() => { if (!disabled) hoverIdx = idx; }"
      @click="choose(idx)"
    >
      <RuiIcon name="star" :size="18" />
    </button>
  </div>
</template>
