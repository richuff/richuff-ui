<script lang="ts">
import type { BadgeVariant } from '../../types/index.js';

export interface RuiTagProps {
  variant?: BadgeVariant;
  closable?: boolean;
}
</script>

<script setup lang="ts">
import { cn } from '../../core/dom.js';
import RuiIcon from './RuiIcon.vue';

withDefaults(defineProps<RuiTagProps>(), {
  variant: 'neutral',
  closable: false,
});

const emit = defineEmits<{
  close: [];
}>();
</script>

<template>
  <span :class="cn('rui-tag', `rui-tag--${variant}`)">
    <span><slot /></span>
    <button
      v-if="closable"
      type="button"
      class="rui-tag__close"
      aria-label="关闭标签"
      @click.stop="emit('close')"
    >
      <RuiIcon name="x" :size="12" />
    </button>
  </span>
</template>
