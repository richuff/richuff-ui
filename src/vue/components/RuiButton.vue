<script lang="ts">
import type { ButtonSize, ButtonVariant } from '../../types/index.js';

export interface RuiButtonProps {
  variant?: ButtonVariant;
  size?: ButtonSize;
  icon?: string;
  loading?: boolean;
  disabled?: boolean;
  tooltip?: string;
  type?: 'button' | 'submit' | 'reset';
}
</script>

<script setup lang="ts">
import { cn } from '../../core/dom.js';
import RuiIcon from './RuiIcon.vue';

withDefaults(defineProps<RuiButtonProps>(), {
  variant: 'primary',
  size: 'md',
  icon: '',
  loading: false,
  disabled: false,
  tooltip: '',
  type: 'button',
});

const emit = defineEmits<{
  click: [event: MouseEvent];
}>();
</script>

<template>
  <button
    :type="type"
    :disabled="Boolean(disabled || loading)"
    :data-tooltip="tooltip || undefined"
    :class="cn('rui-btn', `rui-btn--${variant}`, `rui-btn--${size}`)"
    @click="(e) => emit('click', e)"
  >
    <RuiIcon v-if="loading" name="loader-circle" :size="14" spin />
    <RuiIcon v-else-if="icon" :name="icon" :size="14" />
    <slot />
  </button>
</template>
