<script lang="ts">
import type { SemanticStatus } from '../../types/index.js';

export interface RuiResultProps {
  status?: SemanticStatus;
  title: string;
  subtitle?: string;
}
</script>

<script setup lang="ts">
import { computed, useSlots } from 'vue';
import { cn } from '../../core/dom.js';
import RuiIcon from './RuiIcon.vue';

const props = withDefaults(defineProps<RuiResultProps>(), {
  status: 'success',
  subtitle: '',
});

const slots = useSlots();
const RESULT_ICONS: Record<SemanticStatus, string> = {
  success: 'circle-check',
  info: 'info',
  warning: 'triangle-alert',
  error: 'circle-x',
};
const iconName = computed(() => RESULT_ICONS[props.status]);
</script>

<template>
  <div :class="cn('rui-result', `rui-result--${status}`)">
    <div class="rui-result__badge">
      <RuiIcon :name="iconName" :size="24" />
    </div>
    <h3 class="rui-result__title">{{ title }}</h3>
    <p v-if="subtitle" class="rui-result__subtitle">{{ subtitle }}</p>
    <div v-if="slots.extra" class="rui-result__extra">
      <slot name="extra" />
    </div>
  </div>
</template>
