<script lang="ts">
import type { DividerAlign, DividerOrientation } from '../../types/index.js';

export interface RuiDividerProps {
  orientation?: DividerOrientation;
  align?: DividerAlign;
  dashed?: boolean;
}
</script>

<script setup lang="ts">
import { useSlots } from 'vue';
import { cn } from '../../core/dom.js';

withDefaults(defineProps<RuiDividerProps>(), {
  orientation: 'horizontal',
  align: 'center',
  dashed: false,
});

const slots = useSlots();
</script>

<template>
  <span
    v-if="orientation === 'vertical'"
    role="separator"
    :class="cn('rui-divider--vertical', dashed ? 'rui-divider--dashed' : '')"
  />
  <div
    v-else
    role="separator"
    :class="cn('rui-divider', dashed ? 'rui-divider--dashed' : '', slots.default ? `rui-divider--${align}` : '')"
  >
    <span v-if="slots.default" class="rui-divider__text"><slot /></span>
  </div>
</template>
