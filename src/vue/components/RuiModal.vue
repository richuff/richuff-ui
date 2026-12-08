<script lang="ts">
export interface RuiModalProps {
  open?: boolean;
  title?: string;
  closeOnBackdrop?: boolean;
}
</script>

<script setup lang="ts">
import { onBeforeUnmount, onMounted, useSlots } from 'vue';
import RuiButton from './RuiButton.vue';

const props = withDefaults(defineProps<RuiModalProps>(), {
  open: false,
  title: '',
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
      class="rui-modal-backdrop"
      @mousedown="(e) => { if (closeOnBackdrop && e.target === e.currentTarget) close(); }"
    >
      <div class="rui-modal" role="dialog" aria-modal="true">
        <div class="rui-modal__header">
          <h3 class="rui-modal__title">{{ title }}</h3>
          <RuiButton
            variant="ghost"
            size="sm"
            icon="x"
            style="padding: 5px;"
            aria-label="关闭弹窗"
            @click="close"
          />
        </div>
        <div class="rui-modal__body">
          <slot />
        </div>
        <div v-if="slots.footer" class="rui-modal__footer">
          <slot name="footer" />
        </div>
      </div>
    </div>
  </Teleport>
</template>
