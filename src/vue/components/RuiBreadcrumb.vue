<script lang="ts">
import type { BreadcrumbItemData } from '../../types/index.js';

export interface RuiBreadcrumbProps {
  items?: readonly BreadcrumbItemData[];
  separator?: string;
}
</script>

<script setup lang="ts">
import RuiIcon from './RuiIcon.vue';

withDefaults(defineProps<RuiBreadcrumbProps>(), {
  items: () => [],
  separator: '/',
});

const emit = defineEmits<{
  select: [item: BreadcrumbItemData, index: number];
}>();

function onClick(e: MouseEvent, item: BreadcrumbItemData, idx: number): void {
  if (!item.href) e.preventDefault();
  emit('select', item, idx);
}
</script>

<template>
  <nav aria-label="Breadcrumb" class="rui-breadcrumb">
    <template v-for="(item, idx) in items" :key="idx">
      <span v-if="idx === items.length - 1" class="rui-breadcrumb__item is-current">
        <RuiIcon v-if="item.icon" :name="item.icon" :size="13" />
        <span>{{ item.label }}</span>
      </span>
      <a
        v-else
        :href="item.href ?? '#'"
        class="rui-breadcrumb__item"
        @click="(e) => onClick(e, item, idx)"
      >
        <RuiIcon v-if="item.icon" :name="item.icon" :size="13" />
        <span>{{ item.label }}</span>
      </a>
      <span v-if="idx < items.length - 1" class="rui-breadcrumb__sep">{{ separator }}</span>
    </template>
  </nav>
</template>
