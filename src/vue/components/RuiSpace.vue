<script lang="ts">
import type { SpaceAlign, SpaceSize } from '../../types/index.js';

export interface RuiSpaceProps {
  direction?: 'horizontal' | 'vertical';
  size?: SpaceSize;
  wrap?: boolean;
  align?: SpaceAlign;
}
</script>

<script setup lang="ts">
import { cn } from '../../core/dom.js';

withDefaults(defineProps<RuiSpaceProps>(), {
  direction: 'horizontal',
  size: 'md',
  wrap: true,
  align: 'center',
});
</script>

<template>
  <div
    :class="cn(
      'rui-space',
      direction === 'vertical' ? 'rui-space--vertical' : '',
      wrap ? 'rui-space--wrap' : '',
      `rui-space--${size}`,
      `rui-space--align-${align}`,
    )"
  >
    <slot />
  </div>
</template>
