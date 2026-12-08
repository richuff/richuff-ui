<script lang="ts">
import type { SemanticStatus } from '../../types/index.js';

export interface RuiAlertProps {
  title: string;
  description?: string;
  type?: SemanticStatus;
  closable?: boolean;
}
</script>

<script setup lang="ts">
import { computed } from 'vue';
import { cn } from '../../core/dom.js';
import RuiButton from './RuiButton.vue';
import RuiIcon from './RuiIcon.vue';

const props = withDefaults(defineProps<RuiAlertProps>(), {
  description: '',
  type: 'info',
  closable: false,
});

const emit = defineEmits<{
  close: [];
}>();

const ALERT_ICONS: Record<SemanticStatus, string> = {
  info: 'info',
  success: 'circle-check',
  warning: 'triangle-alert',
  error: 'circle-alert',
};

const iconName = computed(() => ALERT_ICONS[props.type]);
</script>

<template>
  <div role="alert" :class="cn('rui-alert', `rui-alert--${type}`)">
    <RuiIcon :name="iconName" :size="16" style="margin-top: 2px;" />
    <div class="rui-alert__body">
      <div class="rui-alert__title">{{ title }}</div>
      <div v-if="description" class="rui-alert__desc">{{ description }}</div>
    </div>
    <RuiButton
      v-if="closable"
      variant="ghost"
      size="sm"
      icon="x"
      style="padding: 3px;"
      aria-label="关闭提示"
      @click="emit('close')"
    />
  </div>
</template>
