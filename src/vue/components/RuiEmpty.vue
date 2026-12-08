<script lang="ts">
export interface RuiEmptyProps {
  description?: string;
  icon?: string;
}
</script>

<script setup lang="ts">
import RuiIcon from './RuiIcon.vue';

withDefaults(defineProps<RuiEmptyProps>(), {
  description: '暂无相关数据',
  icon: 'inbox',
});
</script>

<template>
  <div class="rui-empty">
    <RuiIcon :name="icon" :size="28" class="rui-empty__icon" />
    <p class="rui-empty__desc">{{ description }}</p>
    <slot />
  </div>
</template>
