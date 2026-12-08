<script lang="ts">
import type { LinkVariant } from '../../types/index.js';

export interface RuiLinkProps {
  href?: string;
  target?: string;
  variant?: LinkVariant;
  underline?: boolean;
  disabled?: boolean;
  icon?: string;
}
</script>

<script setup lang="ts">
import { cn } from '../../core/dom.js';
import RuiIcon from './RuiIcon.vue';

const props = withDefaults(defineProps<RuiLinkProps>(), {
  href: '#',
  target: undefined,
  variant: 'primary',
  underline: true,
  disabled: false,
  icon: '',
});

const emit = defineEmits<{
  click: [event: MouseEvent];
}>();

function onClick(e: MouseEvent): void {
  if (props.disabled) {
    e.preventDefault();
    return;
  }
  emit('click', e);
}
</script>

<template>
  <a
    :href="disabled ? undefined : href"
    :target="target"
    :aria-disabled="disabled || undefined"
    :class="cn('rui-link', `rui-link--${variant}`, underline ? 'is-underline' : '', disabled ? 'is-disabled' : '')"
    @click="onClick"
  >
    <RuiIcon v-if="icon" :name="icon" :size="14" />
    <slot />
  </a>
</template>
