<script lang="ts">
import type { BadgeVariant, StatusDotType } from '../../types/index.js';

export interface RuiBadgeProps {
  variant?: BadgeVariant;
  dotStatus?: StatusDotType | '';
}
</script>

<script setup lang="ts">
import { cn } from '../../core/dom.js';
import RuiStatusDot from './RuiStatusDot.vue';

withDefaults(defineProps<RuiBadgeProps>(), {
  variant: 'neutral',
  dotStatus: '',
});
</script>

<template>
  <span :class="cn('rui-badge', `rui-badge--${variant}`)">
    <RuiStatusDot v-if="dotStatus" :status="dotStatus" />
    <slot />
  </span>
</template>
