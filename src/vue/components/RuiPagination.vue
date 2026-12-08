<script lang="ts">
export interface RuiPaginationProps {
  modelValue?: number;
  total: number;
  pageSize?: number;
}
</script>

<script setup lang="ts">
import { computed } from 'vue';
import { cn } from '../../core/dom.js';
import RuiIcon from './RuiIcon.vue';

const props = withDefaults(defineProps<RuiPaginationProps>(), {
  modelValue: 1,
  pageSize: 10,
});

const emit = defineEmits<{
  'update:modelValue': [page: number];
  change: [page: number];
}>();

const totalPages = computed(() => Math.max(1, Math.ceil(props.total / Math.max(1, props.pageSize))));
const page = computed(() => Math.max(1, Math.min(totalPages.value, props.modelValue)));

function go(nextPage: number): void {
  const clamped = Math.max(1, Math.min(totalPages.value, nextPage));
  if (clamped === page.value) return;
  emit('update:modelValue', clamped);
  emit('change', clamped);
}
</script>

<template>
  <div class="rui-pagination">
    <button
      type="button"
      class="rui-pagination__btn"
      aria-label="上一页"
      :disabled="page <= 1"
      @click="go(page - 1)"
    >
      <RuiIcon name="chevron-left" :size="14" />
    </button>
    <button
      v-for="p in totalPages"
      :key="p"
      type="button"
      :class="cn('rui-pagination__btn', p === page ? 'is-active' : '')"
      @click="go(p)"
    >
      {{ p }}
    </button>
    <button
      type="button"
      class="rui-pagination__btn"
      aria-label="下一页"
      :disabled="page >= totalPages"
      @click="go(page + 1)"
    >
      <RuiIcon name="chevron-right" :size="14" />
    </button>
    <span class="rui-pagination__info">共 {{ total }} 条</span>
  </div>
</template>
