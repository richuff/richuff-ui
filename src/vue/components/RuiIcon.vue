<script lang="ts">
export interface RuiIconProps {
  name?: string;
  size?: string | number;
  strokeWidth?: string | number;
  spin?: boolean;
  title?: string;
}
</script>

<script setup lang="ts">
import { computed, h, defineComponent, type PropType } from 'vue';
import { cn } from '../../core/dom.js';
import { LUCIDE_ICONS, resolveIconName, type SvgNodeTuple } from '../../icons/lucideRegistry.js';

const props = withDefaults(defineProps<RuiIconProps>(), {
  name: 'sparkles',
  size: '1.08em',
  strokeWidth: 1.75,
  spin: false,
  title: '',
});

const nodes = computed<readonly SvgNodeTuple[]>(() => {
  const key = resolveIconName(props.name);
  return LUCIDE_ICONS[key] ?? [];
});

const SvgNode = defineComponent({
  props: {
    tuple: { type: Array as unknown as PropType<SvgNodeTuple>, required: true },
  },
  setup(nodeProps) {
    return () => {
      const [tag, attrs] = nodeProps.tuple;
      return h(tag, attrs);
    };
  },
});
</script>

<template>
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 24 24"
    :width="String(size)"
    :height="String(size)"
    fill="none"
    stroke="currentColor"
    :stroke-width="String(strokeWidth)"
    stroke-linecap="round"
    stroke-linejoin="round"
    :aria-hidden="title ? undefined : 'true'"
    :class="cn('rui-icon', spin ? 'rui-spin' : '')"
  >
    <title v-if="title">{{ title }}</title>
    <SvgNode v-for="(tuple, idx) in nodes" :key="idx" :tuple="tuple" />
  </svg>
</template>
