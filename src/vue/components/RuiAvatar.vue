<script lang="ts">
import type { AvatarShape, AvatarSize } from '../../types/index.js';

export interface RuiAvatarProps {
  src?: string;
  alt?: string;
  text?: string;
  icon?: string;
  size?: AvatarSize;
  shape?: AvatarShape;
}
</script>

<script setup lang="ts">
import { cn } from '../../core/dom.js';
import RuiIcon from './RuiIcon.vue';

withDefaults(defineProps<RuiAvatarProps>(), {
  src: '',
  alt: '',
  text: '',
  icon: '',
  size: 'md',
  shape: 'circle',
});
</script>

<template>
  <span :class="cn('rui-avatar', `rui-avatar--${size}`, `rui-avatar--${shape}`)">
    <img v-if="src" :src="src" :alt="alt || text" />
    <RuiIcon v-else-if="icon" :name="icon" :size="size === 'sm' ? 14 : size === 'lg' ? 22 : 17" />
    <template v-else>{{ (text || 'RU').slice(0, 2).toUpperCase() }}</template>
  </span>
</template>
