<script lang="ts">
import type { TimelineItemData } from '../../types/index.js';

export interface RuiTimelineProps {
  items?: readonly TimelineItemData[];
}
</script>

<script setup lang="ts">
import RuiStatusDot from './RuiStatusDot.vue';

withDefaults(defineProps<RuiTimelineProps>(), {
  items: () => [],
});
</script>

<template>
  <div class="rui-timeline">
    <div v-for="(item, idx) in items" :key="idx" class="rui-timeline__item">
      <div class="rui-timeline__rail">
        <RuiStatusDot :status="item.status ?? 'live'" />
        <span class="rui-timeline__line" />
      </div>
      <div class="rui-timeline__content">
        <div class="rui-timeline__title">{{ item.title }}</div>
        <div v-if="item.description" class="rui-timeline__desc">{{ item.description }}</div>
        <div class="rui-timeline__time">{{ item.timestamp }}</div>
      </div>
    </div>
  </div>
</template>
