<script lang="ts">
import type { CollapseItemData } from '../../types/index.js';

export interface RuiCollapseProps {
  items?: readonly CollapseItemData[];
  defaultActiveKeys?: readonly string[];
  accordion?: boolean;
}
</script>

<script setup lang="ts">
import { ref } from 'vue';
import { cn } from '../../core/dom.js';
import RuiIcon from './RuiIcon.vue';

const props = withDefaults(defineProps<RuiCollapseProps>(), {
  items: () => [],
  defaultActiveKeys: () => [],
  accordion: false,
});

const emit = defineEmits<{
  change: [keys: string[]];
}>();

const openKeys = ref<string[]>([...props.defaultActiveKeys]);

function toggle(key: string): void {
  const exists = openKeys.value.includes(key);
  if (exists) openKeys.value = openKeys.value.filter((k) => k !== key);
  else openKeys.value = props.accordion ? [key] : [...openKeys.value, key];
  emit('change', [...openKeys.value]);
}
</script>

<template>
  <div class="rui-collapse">
    <div
      v-for="item in items"
      :key="item.key"
      :class="cn('rui-collapse__item', openKeys.includes(item.key) ? 'is-open' : '')"
    >
      <button
        type="button"
        class="rui-collapse__header"
        :disabled="Boolean(item.disabled)"
        :aria-expanded="openKeys.includes(item.key)"
        @click="toggle(item.key)"
      >
        <span>{{ item.title }}</span>
        <RuiIcon name="chevron-down" :size="15" class="rui-collapse__chevron" />
      </button>
      <div v-if="openKeys.includes(item.key)" class="rui-collapse__body">
        {{ item.content }}
      </div>
    </div>
  </div>
</template>
