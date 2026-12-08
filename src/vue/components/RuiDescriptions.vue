<script lang="ts">
import type { DescriptionItemData } from '../../types/index.js';

export interface RuiDescriptionsProps {
  title?: string;
  columns?: number;
  items?: readonly DescriptionItemData[];
}
</script>

<script setup lang="ts">
withDefaults(defineProps<RuiDescriptionsProps>(), {
  title: '',
  columns: 2,
  items: () => [],
});
</script>

<template>
  <div class="rui-descriptions">
    <div v-if="title" class="rui-descriptions__title">{{ title }}</div>
    <div class="rui-descriptions__grid" :style="{ '--rui-desc-cols': String(Math.max(1, columns)) }">
      <div
        v-for="(item, idx) in items"
        :key="idx"
        class="rui-descriptions__cell"
        :style="item.span && item.span > 1 ? { gridColumn: `span ${item.span}` } : undefined"
      >
        <span class="rui-descriptions__label">{{ item.label }}</span>
        <span class="rui-descriptions__value">{{ item.value }}</span>
      </div>
    </div>
  </div>
</template>
