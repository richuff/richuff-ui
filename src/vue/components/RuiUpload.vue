<script lang="ts">
import type { UploadFileItem } from '../../types/index.js';

export interface RuiUploadProps {
  modelValue?: readonly UploadFileItem[];
  accept?: string;
  multiple?: boolean;
  hint?: string;
  disabled?: boolean;
}
</script>

<script setup lang="ts">
import { ref } from 'vue';
import { cn } from '../../core/dom.js';
import RuiButton from './RuiButton.vue';
import RuiIcon from './RuiIcon.vue';

const props = withDefaults(defineProps<RuiUploadProps>(), {
  modelValue: () => [],
  accept: '',
  multiple: true,
  hint: '点击或拖拽文件到此区域上传',
  disabled: false,
});

const emit = defineEmits<{
  'update:modelValue': [files: UploadFileItem[]];
  change: [files: UploadFileItem[]];
}>();

const inputRef = ref<HTMLInputElement | null>(null);
const dragOver = ref(false);

function appendFiles(incoming: FileList | null): void {
  if (!incoming || props.disabled) return;
  const mapped: UploadFileItem[] = Array.from(incoming).map((f, idx) => ({
    id: `${Date.now()}_${idx}_${f.name}`,
    name: f.name,
    size: f.size,
    type: f.type,
  }));
  const next = props.multiple ? [...props.modelValue, ...mapped] : mapped.slice(0, 1);
  emit('update:modelValue', next);
  emit('change', next);
}

function onInputChange(e: Event): void {
  const el = e.target as HTMLInputElement;
  appendFiles(el.files);
  el.value = '';
}

function onDrop(e: DragEvent): void {
  dragOver.value = false;
  appendFiles(e.dataTransfer?.files ?? null);
}

function removeFile(id: string): void {
  const next = props.modelValue.filter((f) => f.id !== id);
  emit('update:modelValue', next);
  emit('change', next);
}
</script>

<template>
  <div class="rui-upload">
    <input
      ref="inputRef"
      type="file"
      :accept="accept"
      :multiple="multiple"
      :disabled="disabled"
      style="display: none;"
      @change="onInputChange"
    />
    <div
      role="button"
      :tabindex="disabled ? -1 : 0"
      :class="cn('rui-upload__zone', dragOver ? 'is-dragover' : '', disabled ? 'is-disabled' : '')"
      @click="() => { if (!disabled) inputRef?.click(); }"
      @dragover.prevent="() => { if (!disabled) dragOver = true; }"
      @dragleave="dragOver = false"
      @drop.prevent="onDrop"
    >
      <RuiIcon name="cloud-upload" :size="22" />
      <div style="font-size: 13px; font-weight: 600;">选择文件上传</div>
      <div class="rui-upload__hint">{{ hint }}</div>
    </div>

    <div v-if="modelValue.length > 0" class="rui-upload__list">
      <div v-for="item in modelValue" :key="item.id" class="rui-upload__item">
        <span>{{ item.name }} ({{ Math.max(1, Math.round(item.size / 1024)) }} KB)</span>
        <RuiButton
          variant="ghost"
          size="sm"
          icon="x"
          style="padding: 3px;"
          aria-label="移除文件"
          @click="removeFile(item.id)"
        />
      </div>
    </div>
  </div>
</template>
