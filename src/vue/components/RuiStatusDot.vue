<script lang="ts">
import type { StatusDotType } from '../../types/index.js';

export interface RuiStatusDotProps {
  status?: StatusDotType;
}
</script>

<script setup lang="ts">
import { cn } from '../../core/dom.js';

withDefaults(defineProps<RuiStatusDotProps>(), {
  status: 'live',
});
</script>

<template>
  <span :class="cn('rui-status-dot', `rui-status-dot--${status}`)" />
</template>
