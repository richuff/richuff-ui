<script lang="ts">
export interface RuiSkeletonProps {
  width?: string;
  height?: string;
  rounded?: string;
}
</script>

<script setup lang="ts">
withDefaults(defineProps<RuiSkeletonProps>(), {
  width: '100%',
  height: '16px',
  rounded: '8px',
});
</script>

<template>
  <div class="rui-skeleton" :style="{ width, height, borderRadius: rounded }" />
</template>
