<script lang="ts">
import type { DrawerPlacement } from '../../types/index.js';

export interface RuiDrawerProps {
  open?: boolean;
  title?: string;
  placement?: DrawerPlacement;
  closeOnBackdrop?: boolean;
}
</script>

<script setup lang="ts">
import { onBeforeUnmount, onMounted, useSlots } from 'vue';
import { cn } from '../../core/dom.js';
import RuiButton from './RuiButton.vue';

const props = withDefaults(defineProps<RuiDrawerProps>(), {
  open: false,
  title: '',
  placement: 'right',
  closeOnBackdrop: true,
});

const emit = defineEmits<{
  'update:open': [open: boolean];
  close: [];
}>();

const slots = useSlots();

function close(): void {
  emit('update:open', false);
  emit('close');
}

function onKey(e: KeyboardEvent): void {
  if (e.key === 'Escape' && props.open) close();
}

onMounted(() => document.addEventListener('keydown', onKey));
onBeforeUnmount(() => document.removeEventListener('keydown', onKey));
</script>

<template>
  <Teleport to="body">
    <div
      v-if="open"
      :class="cn('rui-drawer-backdrop', `rui-drawer-backdrop--${placement}`)"
      @mousedown="(e) => { if (closeOnBackdrop && e.target === e.currentTarget) close(); }"
    >
      <div class="rui-drawer" role="dialog" aria-modal="true">
        <div class="rui-drawer__header">
          <h3 class="rui-drawer__title">{{ title }}</h3>
          <RuiButton
            variant="ghost"
            size="sm"
            icon="x"
            style="padding: 5px;"
            aria-label="关闭抽屉"
            @click="close"
          />
        </div>
        <div class="rui-drawer__body">
          <slot />
        </div>
        <div v-if="slots.footer" class="rui-drawer__footer">
          <slot name="footer" />
        </div>
      </div>
    </div>
  </Teleport>
</template>
