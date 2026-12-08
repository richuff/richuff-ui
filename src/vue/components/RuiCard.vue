<script lang="ts">
import type { CardVariant } from '../../types/index.js';

export interface RuiCardProps {
  title?: string;
  variant?: CardVariant;
  interactive?: boolean;
}
</script>

<script setup lang="ts">
import { computed, useSlots } from 'vue';
import { cn } from '../../core/dom.js';

const props = withDefaults(defineProps<RuiCardProps>(), {
  title: '',
  variant: 'default',
  interactive: false,
});

const slots = useSlots();

const variantClass = computed(() =>
  props.variant === 'soft'
    ? 'rui-card--soft'
    : props.variant === 'recessed'
      ? 'rui-card--recessed'
      : '',
);
</script>

<template>
  <div :class="cn('rui-card', variantClass, interactive ? 'rui-card--interactive' : '')">
    <div v-if="title || slots['header-extra']" class="rui-card__header">
      <h3 v-if="title" class="rui-card__title">{{ title }}</h3>
      <span v-else />
      <slot name="header-extra" />
    </div>
    <div class="rui-card__body">
      <slot />
    </div>
  </div>
</template>
