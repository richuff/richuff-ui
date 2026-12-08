export type ComponentId =
  | 'button'
  | 'icon'
  | 'card'
  | 'badge'
  | 'input'
  | 'switch'
  | 'select'
  | 'tabs'
  | 'modal'
  | 'toast'
  | 'tooltip'
  | 'skeleton';

export type CategoryId = 'basic' | 'form' | 'navigation' | 'feedback';

export type FrameworkTabKey = 'react' | 'vue3' | 'vue2' | 'vanilla';

export interface PropDocRow {
  name: string;
  description: string;
  type: string;
  defaultValue: string;
}

export interface FrameworkSnippets {
  react: string;
  vue3: string;
  vue2: string;
  vanilla: string;
}

export interface ComponentDocItem {
  id: ComponentId;
  category: CategoryId;
  name: string;
  zhName: string;
  summary: string;
  keywords: readonly string[];
  props: readonly PropDocRow[];
  snippets: FrameworkSnippets;
}

export interface CategoryMeta {
  id: CategoryId;
  title: string;
  zhTitle: string;
}

export const CATEGORIES: readonly CategoryMeta[] = [
  { id: 'basic', title: 'Basic', zhTitle: '基础组件' },
  { id: 'form', title: 'Form', zhTitle: '表单组件' },
  { id: 'navigation', title: 'Navigation', zhTitle: '导航组件' },
  { id: 'feedback', title: 'Feedback', zhTitle: '反馈组件' },
];

export const COMPONENT_CATALOG: readonly ComponentDocItem[] = [
  {
    id: 'button',
    category: 'basic',
    name: 'Button',
    zhName: '按钮',
    summary: '常用的操作按钮，支持 5 种语义变体、3 种尺寸、内置 Lucide 图标、加载态与浅色 Tooltip。',
    keywords: ['button', 'btn', '按钮', 'action', 'loading'],
    props: [
      { name: 'variant', description: '按钮风格变体', type: "'primary' | 'secondary' | 'soft' | 'danger' | 'ghost'", defaultValue: "'primary'" },
      { name: 'size', description: '按钮尺寸', type: "'sm' | 'md' | 'lg'", defaultValue: "'md'" },
      { name: 'icon', description: '内置 Lucide 图标名', type: 'string', defaultValue: "''" },
      { name: 'loading', description: '是否处于异步加载态', type: 'boolean', defaultValue: 'false' },
      { name: 'disabled', description: '是否禁用按钮', type: 'boolean', defaultValue: 'false' },
      { name: 'tooltip', description: '悬停浅色玻璃态提示文案', type: 'string', defaultValue: "''" },
    ],
    snippets: {
      react: `import { RuiButton } from 'richuff-ui/react';

<RuiButton variant="primary" icon="zap" tooltip="发送轻量探测">
  测速探测
</RuiButton>
<RuiButton variant="secondary" size="sm">次要操作</RuiButton>`,
      vue3: `<script setup lang="ts">
import { RuiButton } from 'richuff-ui/vue3';
</script>

<template>
  <RuiButton variant="primary" icon="zap" tooltip="发送轻量探测">
    测速探测
  </RuiButton>
</template>`,
      vue2: `import { RuiButton } from 'richuff-ui/vue2';

// template:
// <RuiButton variant="primary" icon="zap" @click="onPing">测速探测</RuiButton>`,
      vanilla: `import { createButton } from 'richuff-ui/vanilla';

const btn = createButton({
  label: '测速探测',
  variant: 'primary',
  icon: 'zap',
  tooltip: '发送轻量探测',
  onClick: () => console.log('clicked'),
});
document.body.appendChild(btn.el);`,
    },
  },
  {
    id: 'icon',
    category: 'basic',
    name: 'Icon',
    zhName: '图标',
    summary: '内置 90+ 统一 1.75px 线宽的 Lucide SVG 矢量图标，支持自动兼容 FontAwesome 类名映射与旋转动画。',
    keywords: ['icon', 'svg', 'lucide', '图标'],
    props: [
      { name: 'name', description: 'Lucide 图标名称或 fa-* 类名', type: 'string', defaultValue: "'sparkles'" },
      { name: 'size', description: '宽高尺寸（px 或 em）', type: 'string | number', defaultValue: "'1.08em'" },
      { name: 'strokeWidth', description: 'SVG 描边线宽', type: 'string | number', defaultValue: '1.75' },
      { name: 'spin', description: '是否开启持续旋转动画', type: 'boolean', defaultValue: 'false' },
      { name: 'title', description: '无障碍可读标题', type: 'string', defaultValue: "''" },
    ],
    snippets: {
      react: `import { RuiIcon } from 'richuff-ui/react';

<RuiIcon name="sparkles" size={18} />
<RuiIcon name="loader-circle" size={18} spin />`,
      vue3: `<script setup lang="ts">
import { RuiIcon } from 'richuff-ui/vue3';
</script>

<template>
  <RuiIcon name="sparkles" :size="18" />
  <RuiIcon name="loader-circle" :size="18" spin />
</template>`,
      vue2: `import { RuiIcon } from 'richuff-ui/vue2';

// template:
// <RuiIcon name="sparkles" :size="18" />`,
      vanilla: `import { createIcon } from 'richuff-ui/vanilla';

const svg = createIcon('sparkles', { size: 20 });
document.body.appendChild(svg);`,
    },
  },
  {
    id: 'card',
    category: 'basic',
    name: 'Card',
    zhName: '卡片',
    summary: '浅色层次容器卡片，通过细腻极细边框与扩散阴影构建主卡、次级柔和卡与凹陷信息块。',
    keywords: ['card', 'panel', 'surface', '卡片', '容器'],
    props: [
      { name: 'title', description: '卡片标题', type: 'string | ReactNode', defaultValue: "''" },
      { name: 'extra', description: '标题栏右侧附加操作区（Vue 为 #header-extra 插槽）', type: 'ReactNode / Slot', defaultValue: '—' },
      { name: 'variant', description: '表面层级风格', type: "'default' | 'soft' | 'recessed'", defaultValue: "'default'" },
      { name: 'interactive', description: '悬停时是否轻微上浮并增强阴影', type: 'boolean', defaultValue: 'false' },
    ],
    snippets: {
      react: `import { RuiCard, RuiBadge } from 'richuff-ui/react';

<RuiCard title="模型健康概览" extra={<RuiBadge variant="success">在线</RuiBadge>} interactive>
  卡片正文内容区域
</RuiCard>`,
      vue3: `<script setup lang="ts">
import { RuiCard, RuiBadge } from 'richuff-ui/vue3';
</script>

<template>
  <RuiCard title="模型健康概览" interactive>
    <template #header-extra><RuiBadge variant="success">在线</RuiBadge></template>
    卡片正文内容区域
  </RuiCard>
</template>`,
      vue2: `import { RuiCard } from 'richuff-ui/vue2';

// template:
// <RuiCard title="模型健康概览" :interactive="true">卡片正文内容区域</RuiCard>`,
      vanilla: `import { createCard } from 'richuff-ui/vanilla';

const card = createCard({
  title: '模型健康概览',
  variant: 'soft',
  interactive: true,
  content: '卡片正文内容区域',
});
document.body.appendChild(card.el);`,
    },
  },
  {
    id: 'badge',
    category: 'basic',
    name: 'Badge',
    zhName: '徽章与状态点',
    summary: '紧凑的胶囊状态标签与克制柔和的呼吸状态点，适用于健康监控、版本标注与分类计数。',
    keywords: ['badge', 'tag', 'status', 'dot', '徽章', '标签', '状态'],
    props: [
      { name: 'variant', description: '语义色变体', type: "'neutral' | 'brand' | 'success' | 'warning' | 'danger'", defaultValue: "'neutral'" },
      { name: 'dotStatus', description: '可选前置状态呼吸点类型', type: "'live' | 'warn' | 'err' | 'muted' | ''", defaultValue: "''" },
    ],
    snippets: {
      react: `import { RuiBadge, RuiStatusDot } from 'richuff-ui/react';

<RuiBadge variant="success" dotStatus="live">健康正常</RuiBadge>
<RuiBadge variant="danger" dotStatus="err">已熔断</RuiBadge>
<RuiStatusDot status="warn" />`,
      vue3: `<script setup lang="ts">
import { RuiBadge, RuiStatusDot } from 'richuff-ui/vue3';
</script>

<template>
  <RuiBadge variant="success" dot-status="live">健康正常</RuiBadge>
  <RuiStatusDot status="warn" />
</template>`,
      vue2: `import { RuiBadge } from 'richuff-ui/vue2';

// template:
// <RuiBadge variant="success" dot-status="live">健康正常</RuiBadge>`,
      vanilla: `import { createBadge } from 'richuff-ui/vanilla';

const badge = createBadge({ label: '健康正常', variant: 'success', dotStatus: 'live' });
document.body.appendChild(badge.el);`,
    },
  },
  {
    id: 'input',
    category: 'form',
    name: 'Input',
    zhName: '输入框',
    summary: '高对比度简洁文本输入控件，聚焦时呈现柔和靛蓝光环，支持单行输入与多行文本域切换。',
    keywords: ['input', 'textarea', 'form', '输入', '文本框'],
    props: [
      { name: 'value / modelValue', description: '当前输入值', type: 'string | number', defaultValue: "''" },
      { name: 'placeholder', description: '占位提示文案', type: 'string', defaultValue: "''" },
      { name: 'textarea', description: '是否渲染为多行文本域', type: 'boolean', defaultValue: 'false' },
      { name: 'rows', description: '文本域默认行数', type: 'number', defaultValue: '3' },
      { name: 'disabled', description: '是否禁用输入', type: 'boolean', defaultValue: 'false' },
    ],
    snippets: {
      react: `import { RuiInput } from 'richuff-ui/react';

<RuiInput value={url} onChange={setUrl} placeholder="https://api.example.com/v1" />
<RuiInput textarea rows={3} value={notes} onChange={setNotes} placeholder="备注信息" />`,
      vue3: `<script setup lang="ts">
import { ref } from 'vue';
import { RuiInput } from 'richuff-ui/vue3';
const url = ref('');
</script>

<template>
  <RuiInput v-model="url" placeholder="https://api.example.com/v1" />
</template>`,
      vue2: `import { RuiInput } from 'richuff-ui/vue2';

// template:
// <RuiInput v-model="url" placeholder="https://api.example.com/v1" />`,
      vanilla: `import { createInput } from 'richuff-ui/vanilla';

const input = createInput({
  placeholder: 'https://api.example.com/v1',
  onInput: (val) => console.log(val),
});
document.body.appendChild(input.el);`,
    },
  },
  {
    id: 'switch',
    category: 'form',
    name: 'Switch',
    zhName: '开关',
    summary: '双态切换开关，具备平滑物理缓动滑块、完整 `role="switch"` 无障碍语义与禁用态。',
    keywords: ['switch', 'toggle', '开关', '切换'],
    props: [
      { name: 'checked / modelValue', description: '当前开关状态', type: 'boolean', defaultValue: 'false' },
      { name: 'label', description: '右侧文字说明', type: 'string | ReactNode', defaultValue: "''" },
      { name: 'disabled', description: '是否禁用交互', type: 'boolean', defaultValue: 'false' },
      { name: 'onChange', description: '状态变化回调', type: '(checked: boolean) => void', defaultValue: '—' },
    ],
    snippets: {
      react: `import { RuiSwitch } from 'richuff-ui/react';

<RuiSwitch checked={enabled} onChange={setEnabled} label="启用自动熔断降级" />`,
      vue3: `<script setup lang="ts">
import { ref } from 'vue';
import { RuiSwitch } from 'richuff-ui/vue3';
const enabled = ref(true);
</script>

<template>
  <RuiSwitch v-model="enabled" label="启用自动熔断降级" />
</template>`,
      vue2: `import { RuiSwitch } from 'richuff-ui/vue2';

// template:
// <RuiSwitch v-model="enabled" label="启用自动熔断降级" />`,
      vanilla: `import { createSwitch } from 'richuff-ui/vanilla';

const sw = createSwitch({
  checked: true,
  label: '启用自动熔断降级',
  onChange: (checked) => console.log(checked),
});
document.body.appendChild(sw.el);`,
    },
  },
  {
    id: 'select',
    category: 'form',
    name: 'Select',
    zhName: '选择器',
    summary: 'Body 级 Portal 浮层下拉选择器，缩放感知智能避让视口边界，支持分组、禁用项与关键字实时过滤。',
    keywords: ['select', 'dropdown', 'combobox', '选择器', '下拉'],
    props: [
      { name: 'options', description: '选项列表（支持字符串或分组对象）', type: 'readonly SelectOptionInput[]', defaultValue: '[]' },
      { name: 'value / modelValue', description: '当前选中值', type: 'string', defaultValue: "''" },
      { name: 'searchable', description: '是否开启搜索框（auto 为超过 6 项自动启用）', type: "boolean | 'auto'", defaultValue: "'auto'" },
      { name: 'fullWidth', description: '是否撑满父容器宽度', type: 'boolean', defaultValue: 'false' },
      { name: 'placeholder', description: '未选择时的占位文字', type: 'string', defaultValue: "'请选择...'" },
    ],
    snippets: {
      react: `import { RuiSelect } from 'richuff-ui/react';

<RuiSelect
  fullWidth
  value={model}
  onChange={setModel}
  options={[
    { group: 'Gemini', value: 'gemini-3.5-flash', label: 'gemini-3.5-flash' },
    { group: 'DeepSeek', value: 'deepseek-v3', label: 'deepseek-v3' },
  ]}
/>`,
      vue3: `<script setup lang="ts">
import { ref } from 'vue';
import { RuiSelect } from 'richuff-ui/vue3';
const model = ref('gemini-3.5-flash');
</script>

<template>
  <RuiSelect v-model="model" :options="['gemini-3.5-flash', 'deepseek-v3']" full-width />
</template>`,
      vue2: `import { RuiSelect } from 'richuff-ui/vue2';

// template:
// <RuiSelect v-model="model" :options="['gemini-3.5-flash', 'deepseek-v3']" full-width />`,
      vanilla: `import { createSelect } from 'richuff-ui/vanilla';

const select = createSelect({
  fullWidth: true,
  value: 'gemini-3.5-flash',
  options: ['gemini-3.5-flash', 'deepseek-v3'],
  onChange: (val) => console.log(val),
});
document.body.appendChild(select.el);`,
    },
  },
  {
    id: 'tabs',
    category: 'navigation',
    name: 'Tabs',
    zhName: '标签页',
    summary: '分段胶囊式标签切换器，适用于供应商切换、状态筛选与多视图导航，支持前置图标。',
    keywords: ['tabs', 'segmented', 'navigation', '标签页', '导航', '切换'],
    props: [
      { name: 'items', description: '标签配置数组', type: 'readonly TabItemInput[]', defaultValue: '[]' },
      { name: 'value / modelValue', description: '当前激活的标签值', type: 'string', defaultValue: "''" },
      { name: 'onChange', description: '切换标签回调', type: '(value: string) => void', defaultValue: '—' },
    ],
    snippets: {
      react: `import { RuiTabs } from 'richuff-ui/react';

<RuiTabs
  value={tab}
  onChange={setTab}
  items={[
    { value: 'all', label: '全部', icon: 'layout-grid' },
    { value: 'healthy', label: '健康', icon: 'shield-check' },
  ]}
/>`,
      vue3: `<script setup lang="ts">
import { ref } from 'vue';
import { RuiTabs } from 'richuff-ui/vue3';
const tab = ref('all');
</script>

<template>
  <RuiTabs v-model="tab" :items="[{ value: 'all', label: '全部' }, { value: 'healthy', label: '健康' }]" />
</template>`,
      vue2: `import { RuiTabs } from 'richuff-ui/vue2';

// template:
// <RuiTabs v-model="tab" :items="items" />`,
      vanilla: `import { createTabs } from 'richuff-ui/vanilla';

const tabs = createTabs({
  value: 'all',
  items: [{ value: 'all', label: '全部' }, { value: 'healthy', label: '健康' }],
  onChange: (v) => console.log(v),
});
document.body.appendChild(tabs.el);`,
    },
  },
  {
    id: 'modal',
    category: 'feedback',
    name: 'Modal',
    zhName: '模态弹窗',
    summary: '带背景高斯模糊遮罩的居中对话框，支持 Esc 快捷键关闭、点击遮罩关闭与自定义底部操作栏。',
    keywords: ['modal', 'dialog', 'popup', '弹窗', '对话框'],
    props: [
      { name: 'open / value', description: '是否显示弹窗', type: 'boolean', defaultValue: 'false' },
      { name: 'title', description: '弹窗标题', type: 'string | ReactNode', defaultValue: "''" },
      { name: 'footer', description: '底部操作区（Vue 为 #footer 插槽）', type: 'ReactNode / Slot', defaultValue: 'null' },
      { name: 'closeOnBackdrop', description: '点击遮罩层是否关闭弹窗', type: 'boolean', defaultValue: 'true' },
    ],
    snippets: {
      react: `import { RuiModal, RuiButton } from 'richuff-ui/react';

<RuiModal
  open={open}
  title="确认切换供应商"
  onClose={() => setOpen(false)}
  footer={<RuiButton onClick={() => setOpen(false)}>确认</RuiButton>}
>
  切换后将立即热重载对话客户端。
</RuiModal>`,
      vue3: `<script setup lang="ts">
import { ref } from 'vue';
import { RuiModal, RuiButton } from 'richuff-ui/vue3';
const open = ref(false);
</script>

<template>
  <RuiModal v-model:open="open" title="确认切换供应商">
    切换后将立即热重载对话客户端。
    <template #footer><RuiButton @click="open = false">确认</RuiButton></template>
  </RuiModal>
</template>`,
      vue2: `import { RuiModal } from 'richuff-ui/vue2';

// template:
// <RuiModal v-model="open" title="确认切换供应商">内容</RuiModal>`,
      vanilla: `import { createModal } from 'richuff-ui/vanilla';

const modal = createModal({
  title: '确认切换供应商',
  content: '切换后将立即热重载对话客户端。',
});
modal.open();`,
    },
  },
  {
    id: 'toast',
    category: 'feedback',
    name: 'Toast',
    zhName: '轻量通知',
    summary: '右上角浮出式商业反馈条，左侧带语义色竖条，无夸张弹跳动画，支持 success / info / warning / error。',
    keywords: ['toast', 'message', 'notification', '通知', '消息', '提示'],
    props: [
      { name: 'toast.success(msg, ms?)', description: '成功状态通知', type: '(message: string, duration?: number) => () => void', defaultValue: '3200ms' },
      { name: 'toast.info(msg, ms?)', description: '普通信息通知', type: '(message: string, duration?: number) => () => void', defaultValue: '3200ms' },
      { name: 'toast.warning(msg, ms?)', description: '告警提示通知', type: '(message: string, duration?: number) => () => void', defaultValue: '3200ms' },
      { name: 'toast.error(msg, ms?)', description: '错误失败通知', type: '(message: string, duration?: number) => () => void', defaultValue: '3200ms' },
    ],
    snippets: {
      react: `import { useToast } from 'richuff-ui/react';

const toast = useToast();
toast.success('配置已保存并热重载');`,
      vue3: `<script setup lang="ts">
import { toast } from 'richuff-ui/vue3';
toast.success('配置已保存并热重载');
</script>`,
      vue2: `// 注册 RichuffUIPlugin 后可通过 this.$toast 调用
this.$toast.success('配置已保存并热重载');`,
      vanilla: `import { toast } from 'richuff-ui/vanilla';

toast.success('配置已保存并热重载');`,
    },
  },
  {
    id: 'tooltip',
    category: 'feedback',
    name: 'Tooltip',
    zhName: '浅色提示气泡',
    summary: '全局自动接管原生 [title] 与 [data-tooltip] 属性，渲染为浅色毛玻璃卡片气泡，自动避让边界并兼容页面缩放。',
    keywords: ['tooltip', 'hover', 'title', 'popover', '文字提示', '气泡'],
    props: [
      { name: 'delay', description: '首次悬停弹出延迟（毫秒）', type: 'number', defaultValue: '180' },
      { name: 'quickDelay', description: '连续切换目标时的快速延迟', type: 'number', defaultValue: '40' },
      { name: 'selector', description: '自动接管的 DOM 属性选择器', type: 'string', defaultValue: "'[title], [data-tooltip]'" },
    ],
    snippets: {
      react: `import { RuiTooltipProvider, RuiButton } from 'richuff-ui/react';

<RuiTooltipProvider>
  <RuiButton tooltip="自动替换原生黑色 title 提示">悬停查看</RuiButton>
</RuiTooltipProvider>`,
      vue3: `<template>
  <!-- 注册 RichuffUIPlugin 后自动启用全局浅色 Tooltip -->
  <button v-tooltip="'浅色玻璃态提示卡片'">悬停查看</button>
</template>`,
      vue2: `// 注册 RichuffUIPlugin 后可直接使用 v-tooltip 指令或原生 title
// <button v-tooltip="'浅色玻璃态提示卡片'">悬停查看</button>`,
      vanilla: `import { initTooltip } from 'richuff-ui/vanilla';

const controller = initTooltip({ delay: 180 });
// 页面中所有 [title] 或 [data-tooltip] 元素自动生效`,
    },
  },
  {
    id: 'skeleton',
    category: 'feedback',
    name: 'Skeleton',
    zhName: '骨架屏',
    summary: '柔和呼吸脉冲占位块，用于在列表、指标卡或异步面板加载完成前维持版面稳定，防止布局抖动。',
    keywords: ['skeleton', 'loading', 'shimmer', 'placeholder', '骨架屏', '占位'],
    props: [
      { name: 'width', description: '占位条宽度', type: 'string', defaultValue: "'100%'" },
      { name: 'height', description: '占位条高度', type: 'string', defaultValue: "'16px'" },
      { name: 'rounded', description: '圆角半径', type: 'string', defaultValue: "'8px'" },
    ],
    snippets: {
      react: `import { RuiSkeleton } from 'richuff-ui/react';

<RuiSkeleton width="60%" height="14px" />
<RuiSkeleton width="100%" height="14px" />`,
      vue3: `<script setup lang="ts">
import { RuiSkeleton } from 'richuff-ui/vue3';
</script>

<template>
  <RuiSkeleton width="60%" height="14px" />
  <RuiSkeleton width="100%" height="14px" />
</template>`,
      vue2: `import { RuiSkeleton } from 'richuff-ui/vue2';

// template:
// <RuiSkeleton width="60%" height="14px" />`,
      vanilla: `import { createSkeleton } from 'richuff-ui/vanilla';

const sk = createSkeleton({ width: '60%', height: '14px' });
document.body.appendChild(sk.el);`,
    },
  },
];
