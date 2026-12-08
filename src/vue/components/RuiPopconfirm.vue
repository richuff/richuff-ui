<script lang="ts">
export interface RuiPopconfirmProps {
  title: string;
  confirmText?: string;
  cancelText?: string;
}
</script>

<script setup lang="ts">
import { onBeforeUnmount, ref, watch } from 'vue';
import { computePopperPosition } from '../../core/dom.js';
import type { PopperPosition } from '../../types/index.js';
import RuiButton from './RuiButton.vue';
import RuiIcon from './RuiIcon.vue';

withDefaults(defineProps<RuiPopconfirmProps>(), {
  confirmText: '确定',
  cancelText: '取消',
});

const emit = defineEmits<{
  confirm: [];
  cancel: [];
}>();

const open = ref(false);
const pos = ref<PopperPosition>({ top: 0, left: 0, width: 248, dropUp: false });
const triggerRef = ref<HTMLDivElement | null>(null);
const panelRef = ref<HTMLDivElement | null>(null);

function onPointer(e: MouseEvent): void {
  const t = e.target;
  if (!(t instanceof Node)) return;
  if (triggerRef.value?.contains(t) || panelRef.value?.contains(t)) return;
  open.value = false;
}

watch(open, (isOpen) => {
  if (isOpen) {
    if (triggerRef.value) {
      pos.value = computePopperPosition(triggerRef.value, { minWidth: 248, maxPopperHeight: 140 });
    }
    document.addEventListener('mousedown', onPointer);
  } else {
    document.removeEventListener('mousedown', onPointer);
  }
});

onBeforeUnmount(() => document.removeEventListener('mousedown', onPointer));
</script>

<template>
  <div ref="triggerRef" class="rui-popconfirm">
    <div @click.stop="open = !open">
      <slot />
    </div>
    <Teleport to="body">
      <div
        v-if="open"
        ref="panelRef"
        class="rui-popconfirm-panel"
        :style="{
          left: `${pos.left}px`,
          top: `${pos.top}px`,
          transform: pos.dropUp ? 'translateY(-100%)' : 'none',
        }"
      >
        <div class="rui-popconfirm-panel__head">
          <RuiIcon name="triangle-alert" :size="15" style="color: #f59e0b; margin-top: 2px;" />
          <span>{{ title }}</span>
        </div>
        <div class="rui-popconfirm-panel__actions">
          <RuiButton
            variant="secondary"
            size="sm"
            @click="() => { open = false; emit('cancel'); }"
          >
            {{ cancelText }}
          </RuiButton>
          <RuiButton
            variant="primary"
            size="sm"
            @click="() => { open = false; emit('confirm'); }"
          >
            {{ confirmText }}
          </RuiButton>
        </div>
      </div>
    </Teleport>
  </div>
</template>
