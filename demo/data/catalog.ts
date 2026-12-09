export type ComponentId =
  | 'button'
  | 'icon'
  | 'link'
  | 'divider'
  | 'space'
  | 'input'
  | 'input-number'
  | 'checkbox'
  | 'radio'
  | 'switch'
  | 'select'
  | 'slider'
  | 'rate'
  | 'date-picker'
  | 'upload'
  | 'avatar'
  | 'badge'
  | 'card'
  | 'collapse'
  | 'descriptions'
  | 'empty'
  | 'pagination'
  | 'progress'
  | 'skeleton'
  | 'statistic'
  | 'line-chart'
  | 'bar-chart'
  | 'pie-chart'
  | 'table'
  | 'tag'
  | 'timeline'
  | 'breadcrumb'
  | 'dropdown'
  | 'steps'
  | 'tabs'
  | 'alert'
  | 'drawer'
  | 'modal'
  | 'popconfirm'
  | 'result'
  | 'toast'
  | 'tooltip';

export type CategoryId = 'basic' | 'form' | 'data' | 'navigation' | 'feedback';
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
  { id: 'data', title: 'Data', zhTitle: '数据展示' },
  { id: 'navigation', title: 'Navigation', zhTitle: '导航组件' },
  { id: 'feedback', title: 'Feedback', zhTitle: '反馈组件' },
];

function quickSnippets(
  comp: string,
  vanillaFn: string,
  reactSample: string,
  vue3Sample: string,
  vue2Sample: string,
  vanillaSample: string,
): FrameworkSnippets {
  return {
    react: `import { ${comp} } from 'richuff-ui/react';\n\n${reactSample}`,
    vue3: `<script setup lang="ts">\nimport { ${comp} } from 'richuff-ui/vue3';\n</script>\n\n<template>\n  ${vue3Sample}\n</template>`,
    vue2: `import { ${comp} } from 'richuff-ui/vue2';\n\n// template:\n// ${vue2Sample}`,
    vanilla: `import { ${vanillaFn} } from 'richuff-ui/vanilla';\n\n${vanillaSample}`,
  };
}

export const COMPONENT_CATALOG: readonly ComponentDocItem[] = [
  // =========================================================================
  // Basic (5)
  // =========================================================================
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
    snippets: quickSnippets(
      'RuiButton',
      'createButton',
      `<RuiButton variant="primary" icon="zap" tooltip="发送轻量探测">测速探测</RuiButton>`,
      `<RuiButton variant="primary" icon="zap" tooltip="发送轻量探测">测速探测</RuiButton>`,
      `<RuiButton variant="primary" icon="zap" @click="onPing">测速探测</RuiButton>`,
      `const btn = createButton({ label: '测速探测', variant: 'primary', icon: 'zap' });\ndocument.body.appendChild(btn.el);`,
    ),
  },
  {
    id: 'icon',
    category: 'basic',
    name: 'Icon',
    zhName: '图标',
    summary: '内置 90+ 统一 1.75px 线宽的 Lucide SVG 矢量图标，支持自动兼容 FontAwesome 类名映射与旋转动画。',
    keywords: ['icon', 'svg', 'lucide', '图标'],
    props: [
      { name: 'name', description: 'Lucide 图标名或 fa-* 类名', type: 'string', defaultValue: "'sparkles'" },
      { name: 'size', description: '图标尺寸', type: 'string | number', defaultValue: "'1.08em'" },
      { name: 'strokeWidth', description: '描边线宽', type: 'string | number', defaultValue: '1.75' },
      { name: 'spin', description: '是否开启旋转动画', type: 'boolean', defaultValue: 'false' },
    ],
    snippets: quickSnippets(
      'RuiIcon',
      'createIcon',
      `<RuiIcon name="sparkles" size={18} />\n<RuiIcon name="loader-circle" size={18} spin />`,
      `<RuiIcon name="sparkles" :size="18" />`,
      `<RuiIcon name="sparkles" :size="18" />`,
      `document.body.appendChild(createIcon('sparkles', { size: 20 }));`,
    ),
  },
  {
    id: 'link',
    category: 'basic',
    name: 'Link',
    zhName: '文字链接',
    summary: '语义化文字超链接，支持前置图标、悬停下划线、5 种语义色彩及禁用态。',
    keywords: ['link', 'anchor', 'href', '文字链接', '链接'],
    props: [
      { name: 'variant', description: '链接语义色', type: "'default' | 'primary' | 'success' | 'warning' | 'danger'", defaultValue: "'primary'" },
      { name: 'underline', description: '悬停是否显示下划线', type: 'boolean', defaultValue: 'true' },
      { name: 'icon', description: '前置图标名称', type: 'string', defaultValue: "''" },
      { name: 'disabled', description: '是否禁用链接', type: 'boolean', defaultValue: 'false' },
    ],
    snippets: quickSnippets(
      'RuiLink',
      'createLink',
      `<RuiLink variant="primary" icon="external-link" href="#docs">查看文档</RuiLink>`,
      `<RuiLink variant="primary" icon="external-link" href="#docs">查看文档</RuiLink>`,
      `<RuiLink variant="primary" icon="external-link" href="#docs">查看文档</RuiLink>`,
      `const link = createLink({ label: '查看文档', icon: 'external-link', href: '#docs' });\ndocument.body.appendChild(link.el);`,
    ),
  },
  {
    id: 'divider',
    category: 'basic',
    name: 'Divider',
    zhName: '分割线',
    summary: '区隔内容的极细水平或垂直分割线，支持虚线样式与左/中/右文字嵌入。',
    keywords: ['divider', 'separator', 'hr', '分割线'],
    props: [
      { name: 'orientation', description: '方向', type: "'horizontal' | 'vertical'", defaultValue: "'horizontal'" },
      { name: 'align', description: '嵌入文字对齐位置', type: "'left' | 'center' | 'right'", defaultValue: "'center'" },
      { name: 'dashed', description: '是否为虚线', type: 'boolean', defaultValue: 'false' },
    ],
    snippets: quickSnippets(
      'RuiDivider',
      'createDivider',
      `<RuiDivider dashed align="left">高级配置</RuiDivider>`,
      `<RuiDivider dashed align="left">高级配置</RuiDivider>`,
      `<RuiDivider :dashed="true" align="left">高级配置</RuiDivider>`,
      `document.body.appendChild(createDivider({ label: '高级配置', dashed: true }).el);`,
    ),
  },
  {
    id: 'space',
    category: 'basic',
    name: 'Space',
    zhName: '间距布局',
    summary: '统一控制水平或垂直排列元素间距的弹性容器，避免手动维护杂乱的 margin。',
    keywords: ['space', 'gap', 'layout', 'flex', '间距'],
    props: [
      { name: 'direction', description: '排列方向', type: "'horizontal' | 'vertical'", defaultValue: "'horizontal'" },
      { name: 'size', description: '间距档位', type: "'sm' | 'md' | 'lg'", defaultValue: "'md'" },
      { name: 'wrap', description: '是否自动换行', type: 'boolean', defaultValue: 'true' },
      { name: 'align', description: '交叉轴对齐方式', type: "'start' | 'center' | 'end' | 'stretch'", defaultValue: "'center'" },
    ],
    snippets: quickSnippets(
      'RuiSpace',
      'createSpace',
      `<RuiSpace size="md"><RuiButton>保存</RuiButton><RuiButton variant="secondary">取消</RuiButton></RuiSpace>`,
      `<RuiSpace size="md"><RuiButton>保存</RuiButton><RuiButton variant="secondary">取消</RuiButton></RuiSpace>`,
      `<RuiSpace size="md"><RuiButton>保存</RuiButton></RuiSpace>`,
      `const box = createSpace({ size: 'md', children: [btn1.el, btn2.el] });`,
    ),
  },

  // =========================================================================
  // Form (10)
  // =========================================================================
  {
    id: 'input',
    category: 'form',
    name: 'Input',
    zhName: '输入框',
    summary: '高对比度简洁文本输入控件，聚焦时呈现柔和靛蓝光环，支持单行输入与多行文本域切换。',
    keywords: ['input', 'textarea', 'form', '输入框', '文本框'],
    props: [
      { name: 'value / modelValue', description: '当前输入值', type: 'string | number', defaultValue: "''" },
      { name: 'placeholder', description: '占位提示文案', type: 'string', defaultValue: "''" },
      { name: 'textarea', description: '是否渲染为多行文本域', type: 'boolean', defaultValue: 'false' },
      { name: 'rows', description: '文本域默认行数', type: 'number', defaultValue: '3' },
      { name: 'disabled', description: '是否禁用输入', type: 'boolean', defaultValue: 'false' },
    ],
    snippets: quickSnippets(
      'RuiInput',
      'createInput',
      `<RuiInput value={url} onChange={setUrl} placeholder="https://api.example.com/v1" />`,
      `<RuiInput v-model="url" placeholder="https://api.example.com/v1" />`,
      `<RuiInput v-model="url" placeholder="https://api.example.com/v1" />`,
      `const input = createInput({ placeholder: 'https://api.example.com/v1' });`,
    ),
  },
  {
    id: 'input-number',
    category: 'form',
    name: 'InputNumber',
    zhName: '数字输入框',
    summary: '带加减步进按钮的数值输入控件，自动处理上下限裁剪与等宽数字对齐。',
    keywords: ['input-number', 'number', 'stepper', 'counter', '数字输入框', '计数器'],
    props: [
      { name: 'value / modelValue', description: '当前数值', type: 'number', defaultValue: '0' },
      { name: 'min', description: '允许的最小值', type: 'number', defaultValue: '-Infinity' },
      { name: 'max', description: '允许的最大值', type: 'number', defaultValue: 'Infinity' },
      { name: 'step', description: '步进增量', type: 'number', defaultValue: '1' },
      { name: 'disabled', description: '是否禁用', type: 'boolean', defaultValue: 'false' },
    ],
    snippets: quickSnippets(
      'RuiInputNumber',
      'createInputNumber',
      `<RuiInputNumber value={timeout} min={5} max={120} step={5} onChange={setTimeoutVal} />`,
      `<RuiInputNumber v-model="timeout" :min="5" :max="120" :step="5" />`,
      `<RuiInputNumber v-model="timeout" :min="5" :max="120" :step="5" />`,
      `const num = createInputNumber({ value: 15, min: 5, max: 120, step: 5 });`,
    ),
  },
  {
    id: 'checkbox',
    category: 'form',
    name: 'Checkbox',
    zhName: '多选框',
    summary: '在一组备选项中进行多选，支持半选（indeterminate）与禁用状态。',
    keywords: ['checkbox', 'check', 'multi', '多选框', '复选框'],
    props: [
      { name: 'checked / modelValue', description: '是否选中', type: 'boolean', defaultValue: 'false' },
      { name: 'indeterminate', description: '半选状态样式', type: 'boolean', defaultValue: 'false' },
      { name: 'label', description: '选项说明文字', type: 'string', defaultValue: "''" },
      { name: 'disabled', description: '是否禁用', type: 'boolean', defaultValue: 'false' },
    ],
    snippets: quickSnippets(
      'RuiCheckbox',
      'createCheckbox',
      `<RuiCheckbox checked={agreed} onChange={setAgreed} label="自动记录熔断指标" />`,
      `<RuiCheckbox v-model="agreed" label="自动记录熔断指标" />`,
      `<RuiCheckbox v-model="agreed" label="自动记录熔断指标" />`,
      `const cb = createCheckbox({ checked: true, label: '自动记录熔断指标' });`,
    ),
  },
  {
    id: 'radio',
    category: 'form',
    name: 'Radio',
    zhName: '单选框组',
    summary: '在一组互斥选项中进行单项选择，支持水平与垂直排列。',
    keywords: ['radio', 'radiogroup', '单选框', '单选'],
    props: [
      { name: 'options', description: '单选选项列表', type: 'readonly RadioOptionItem[]', defaultValue: '[]' },
      { name: 'value / modelValue', description: '当前选中值', type: 'string', defaultValue: "''" },
      { name: 'direction', description: '排列方向', type: "'horizontal' | 'vertical'", defaultValue: "'horizontal'" },
      { name: 'disabled', description: '是否整体禁用', type: 'boolean', defaultValue: 'false' },
    ],
    snippets: quickSnippets(
      'RuiRadioGroup',
      'createRadioGroup',
      `<RuiRadioGroup value={mode} onChange={setMode} options={[{ value: 'auto', label: '自适应' }, { value: 'manual', label: '手动' }]} />`,
      `<RuiRadioGroup v-model="mode" :options="options" />`,
      `<RuiRadioGroup v-model="mode" :options="options" />`,
      `const radio = createRadioGroup({ value: 'auto', options: [{ value: 'auto', label: '自适应' }] });`,
    ),
  },
  {
    id: 'switch',
    category: 'form',
    name: 'Switch',
    zhName: '开关',
    summary: '双态切换开关，具备平滑物理缓动滑块、完整无障碍语义与禁用态。',
    keywords: ['switch', 'toggle', '开关', '切换'],
    props: [
      { name: 'checked / modelValue', description: '当前开关状态', type: 'boolean', defaultValue: 'false' },
      { name: 'label', description: '右侧文字说明', type: 'string', defaultValue: "''" },
      { name: 'disabled', description: '是否禁用交互', type: 'boolean', defaultValue: 'false' },
    ],
    snippets: quickSnippets(
      'RuiSwitch',
      'createSwitch',
      `<RuiSwitch checked={enabled} onChange={setEnabled} label="启用自动熔断降级" />`,
      `<RuiSwitch v-model="enabled" label="启用自动熔断降级" />`,
      `<RuiSwitch v-model="enabled" label="启用自动熔断降级" />`,
      `const sw = createSwitch({ checked: true, label: '启用自动熔断降级' });`,
    ),
  },
  {
    id: 'select',
    category: 'form',
    name: 'Select',
    zhName: '选择器',
    summary: 'Body 级 Portal 浮层下拉选择器，缩放感知智能避让视口边界，支持分组与关键字实时过滤。',
    keywords: ['select', 'dropdown', 'combobox', '选择器', '下拉'],
    props: [
      { name: 'options', description: '选项列表（支持分组对象）', type: 'readonly SelectOptionInput[]', defaultValue: '[]' },
      { name: 'value / modelValue', description: '当前选中值', type: 'string', defaultValue: "''" },
      { name: 'searchable', description: '搜索框开关', type: "boolean | 'auto'", defaultValue: "'auto'" },
      { name: 'fullWidth', description: '是否撑满宽度', type: 'boolean', defaultValue: 'false' },
    ],
    snippets: quickSnippets(
      'RuiSelect',
      'createSelect',
      `<RuiSelect fullWidth value={model} onChange={setModel} options={['gemini-3.5-flash', 'deepseek-v3']} />`,
      `<RuiSelect v-model="model" :options="['gemini-3.5-flash', 'deepseek-v3']" full-width />`,
      `<RuiSelect v-model="model" :options="['gemini-3.5-flash', 'deepseek-v3']" full-width />`,
      `const sel = createSelect({ value: 'gemini-3.5-flash', options: ['gemini-3.5-flash', 'deepseek-v3'] });`,
    ),
  },
  {
    id: 'slider',
    category: 'form',
    name: 'Slider',
    zhName: '滑块',
    summary: '通过拖动滑块在连续区间内精确选择数值，带实时靛蓝高亮轨道与右侧数值显示。',
    keywords: ['slider', 'range', '滑块', '区间'],
    props: [
      { name: 'value / modelValue', description: '当前数值', type: 'number', defaultValue: '50' },
      { name: 'min', description: '最小值', type: 'number', defaultValue: '0' },
      { name: 'max', description: '最大值', type: 'number', defaultValue: '100' },
      { name: 'step', description: '步长', type: 'number', defaultValue: '1' },
      { name: 'showValue', description: '是否展示当前数值', type: 'boolean', defaultValue: 'true' },
    ],
    snippets: quickSnippets(
      'RuiSlider',
      'createSlider',
      `<RuiSlider value={temp} min={0} max={100} onChange={setTemp} />`,
      `<RuiSlider v-model="temp" :min="0" :max="100" />`,
      `<RuiSlider v-model="temp" :min="0" :max="100" />`,
      `const slider = createSlider({ value: 65, min: 0, max: 100 });`,
    ),
  },
  {
    id: 'rate',
    category: 'form',
    name: 'Rate',
    zhName: '评分',
    summary: '星级评价组件，支持悬停预览、点击清空与自定义最大星数。',
    keywords: ['rate', 'rating', 'star', '评分', '星级'],
    props: [
      { name: 'value / modelValue', description: '当前星级分值', type: 'number', defaultValue: '0' },
      { name: 'count', description: '总星数', type: 'number', defaultValue: '5' },
      { name: 'allowClear', description: '再次点击当前星级是否允许清空', type: 'boolean', defaultValue: 'true' },
      { name: 'disabled', description: '是否为只读禁用态', type: 'boolean', defaultValue: 'false' },
    ],
    snippets: quickSnippets(
      'RuiRate',
      'createRate',
      `<RuiRate value={score} onChange={setScore} />`,
      `<RuiRate v-model="score" />`,
      `<RuiRate v-model="score" />`,
      `const rate = createRate({ value: 4, count: 5 });`,
    ),
  },
  {
    id: 'date-picker',
    category: 'form',
    name: 'DatePicker',
    zhName: '日期选择器',
    summary: '轻量化浅色日期输入器，支持日期范围边界限制（min / max）与统一焦点光环样式。',
    keywords: ['date', 'datepicker', 'calendar', '日期选择器', '日历'],
    props: [
      { name: 'value / modelValue', description: 'ISO 日期字符串 (YYYY-MM-DD)', type: 'string', defaultValue: "''" },
      { name: 'min', description: '最小可选日期', type: 'string', defaultValue: 'undefined' },
      { name: 'max', description: '最大可选日期', type: 'string', defaultValue: 'undefined' },
      { name: 'disabled', description: '是否禁用', type: 'boolean', defaultValue: 'false' },
    ],
    snippets: quickSnippets(
      'RuiDatePicker',
      'createDatePicker',
      `<RuiDatePicker value={date} onChange={setDate} />`,
      `<RuiDatePicker v-model="date" />`,
      `<RuiDatePicker v-model="date" />`,
      `const dp = createDatePicker({ value: '2026-12-08' });`,
    ),
  },
  {
    id: 'upload',
    category: 'form',
    name: 'Upload',
    zhName: '文件上传',
    summary: '支持点击选取与拖拽释放的浅色虚线上传区域，内置文件清单与单项移除操作。',
    keywords: ['upload', 'file', 'dropzone', '上传', '文件'],
    props: [
      { name: 'files / modelValue', description: '已选文件列表', type: 'readonly UploadFileItem[]', defaultValue: '[]' },
      { name: 'accept', description: '接受的文件 MIME 或扩展名', type: 'string', defaultValue: "''" },
      { name: 'multiple', description: '是否允许多选', type: 'boolean', defaultValue: 'true' },
      { name: 'hint', description: '上传区辅助提示文案', type: 'string', defaultValue: "'点击或拖拽文件到此区域上传'" },
    ],
    snippets: quickSnippets(
      'RuiUpload',
      'createUpload',
      `<RuiUpload files={files} onChange={setFiles} accept=".json,.md" />`,
      `<RuiUpload v-model="files" accept=".json,.md" />`,
      `<RuiUpload v-model="files" accept=".json,.md" />`,
      `const up = createUpload({ accept: '.json,.md', onChange: (list) => console.log(list) });`,
    ),
  },

  // =========================================================================
  // Data (13)
  // =========================================================================
  {
    id: 'avatar',
    category: 'data',
    name: 'Avatar',
    zhName: '头像',
    summary: '支持图片、图标与双字母缩写展示，提供圆形与圆角方形以及三种标准尺寸。',
    keywords: ['avatar', 'user', 'profile', '头像'],
    props: [
      { name: 'src', description: '图片地址', type: 'string', defaultValue: "''" },
      { name: 'text', description: '无图片时的姓名/缩写文本', type: 'string', defaultValue: "''" },
      { name: 'icon', description: '图标头像名称', type: 'string', defaultValue: "''" },
      { name: 'size', description: '头像尺寸', type: "'sm' | 'md' | 'lg'", defaultValue: "'md'" },
      { name: 'shape', description: '头像形状', type: "'circle' | 'square'", defaultValue: "'circle'" },
    ],
    snippets: quickSnippets(
      'RuiAvatar',
      'createAvatar',
      `<RuiAvatar text="RU" size="md" />\n<RuiAvatar icon="bot" shape="square" />`,
      `<RuiAvatar text="RU" size="md" />`,
      `<RuiAvatar text="RU" size="md" />`,
      `document.body.appendChild(createAvatar({ text: 'RU', size: 'md' }).el);`,
    ),
  },
  {
    id: 'badge',
    category: 'data',
    name: 'Badge',
    zhName: '徽章与状态点',
    summary: '紧凑的胶囊状态标签与克制柔和的呼吸状态点，适用于健康监控、版本标注与分类计数。',
    keywords: ['badge', 'status', 'dot', '徽章', '状态'],
    props: [
      { name: 'variant', description: '语义色变体', type: "'neutral' | 'brand' | 'success' | 'warning' | 'danger'", defaultValue: "'neutral'" },
      { name: 'dotStatus', description: '前置状态呼吸点', type: "'live' | 'warn' | 'err' | 'muted' | ''", defaultValue: "''" },
    ],
    snippets: quickSnippets(
      'RuiBadge',
      'createBadge',
      `<RuiBadge variant="success" dotStatus="live">健康正常</RuiBadge>`,
      `<RuiBadge variant="success" dot-status="live">健康正常</RuiBadge>`,
      `<RuiBadge variant="success" dot-status="live">健康正常</RuiBadge>`,
      `document.body.appendChild(createBadge({ label: '健康正常', variant: 'success', dotStatus: 'live' }).el);`,
    ),
  },
  {
    id: 'card',
    category: 'data',
    name: 'Card',
    zhName: '卡片',
    summary: '浅色层次容器卡片，通过细腻极细边框与扩散阴影构建主卡、次级柔和卡与凹陷信息块。',
    keywords: ['card', 'panel', 'surface', '卡片', '容器'],
    props: [
      { name: 'title', description: '卡片标题', type: 'string', defaultValue: "''" },
      { name: 'extra', description: '标题栏右侧附加区', type: 'ReactNode / #header-extra', defaultValue: '—' },
      { name: 'variant', description: '表面层级风格', type: "'default' | 'soft' | 'recessed'", defaultValue: "'default'" },
      { name: 'interactive', description: '悬停时是否轻微上浮', type: 'boolean', defaultValue: 'false' },
    ],
    snippets: quickSnippets(
      'RuiCard',
      'createCard',
      `<RuiCard title="模型健康概览" interactive>正文内容</RuiCard>`,
      `<RuiCard title="模型健康概览" interactive>正文内容</RuiCard>`,
      `<RuiCard title="模型健康概览" :interactive="true">正文内容</RuiCard>`,
      `document.body.appendChild(createCard({ title: '模型健康概览', content: '正文内容' }).el);`,
    ),
  },
  {
    id: 'collapse',
    category: 'data',
    name: 'Collapse',
    zhName: '折叠面板',
    summary: '通过折叠面板收纳长篇配置说明、FAQ 或多级调试信息，支持手风琴互斥模式。',
    keywords: ['collapse', 'accordion', 'panel', '折叠面板', '手风琴'],
    props: [
      { name: 'items', description: '面板项数据', type: 'readonly CollapseItemData[]', defaultValue: '[]' },
      { name: 'defaultActiveKeys', description: '默认展开项的 key 数组', type: 'readonly string[]', defaultValue: '[]' },
      { name: 'accordion', description: '是否开启手风琴模式', type: 'boolean', defaultValue: 'false' },
    ],
    snippets: quickSnippets(
      'RuiCollapse',
      'createCollapse',
      `<RuiCollapse accordion defaultActiveKeys={['a']} items={items} />`,
      `<RuiCollapse accordion :default-active-keys="['a']" :items="items" />`,
      `<RuiCollapse :accordion="true" :items="items" />`,
      `document.body.appendChild(createCollapse({ accordion: true, items }).el);`,
    ),
  },
  {
    id: 'descriptions',
    category: 'data',
    name: 'Descriptions',
    zhName: '描述列表',
    summary: '成组展示多个只读字段的结构化键值详情网格，适合展示供应商参数或实例元数据。',
    keywords: ['descriptions', 'kv', 'detail', 'meta', '描述列表', '详情'],
    props: [
      { name: 'title', description: '描述列表标题', type: 'string', defaultValue: "''" },
      { name: 'columns', description: '每行网格列数', type: 'number', defaultValue: '2' },
      { name: 'items', description: '键值对列表数据', type: 'readonly DescriptionItemData[]', defaultValue: '[]' },
    ],
    snippets: quickSnippets(
      'RuiDescriptions',
      'createDescriptions',
      `<RuiDescriptions title="运行时信息" columns={2} items={items} />`,
      `<RuiDescriptions title="运行时信息" :columns="2" :items="items" />`,
      `<RuiDescriptions title="运行时信息" :columns="2" :items="items" />`,
      `document.body.appendChild(createDescriptions({ title: '运行时信息', columns: 2, items }).el);`,
    ),
  },
  {
    id: 'empty',
    category: 'data',
    name: 'Empty',
    zhName: '空状态',
    summary: '空数据或搜索无结果时的静默占位展示，支持自定义图标与快捷引导操作。',
    keywords: ['empty', 'placeholder', 'nodata', '空状态'],
    props: [
      { name: 'description', description: '空状态描述文案', type: 'string', defaultValue: "'暂无相关数据'" },
      { name: 'icon', description: '居中展示图标', type: 'string', defaultValue: "'inbox'" },
      { name: 'action', description: '底部引导按钮（Vue 为默认插槽）', type: 'ReactNode / Slot', defaultValue: '—' },
    ],
    snippets: quickSnippets(
      'RuiEmpty',
      'createEmpty',
      `<RuiEmpty description="暂无熔断日志记录" action={<RuiButton size="sm">刷新</RuiButton>} />`,
      `<RuiEmpty description="暂无熔断日志记录"><RuiButton size="sm">刷新</RuiButton></RuiEmpty>`,
      `<RuiEmpty description="暂无熔断日志记录" />`,
      `document.body.appendChild(createEmpty({ description: '暂无熔断日志记录' }).el);`,
    ),
  },
  {
    id: 'pagination',
    category: 'data',
    name: 'Pagination',
    zhName: '分页',
    summary: '等宽数字对齐的分页导航条，提供上/下一页按钮、页码高亮与总条数统计。',
    keywords: ['pagination', 'pager', 'page', '分页'],
    props: [
      { name: 'current / modelValue', description: '当前页码', type: 'number', defaultValue: '1' },
      { name: 'total', description: '数据总条数', type: 'number', defaultValue: '必填' },
      { name: 'pageSize', description: '每页条数', type: 'number', defaultValue: '10' },
    ],
    snippets: quickSnippets(
      'RuiPagination',
      'createPagination',
      `<RuiPagination current={page} total={48} pageSize={10} onChange={setPage} />`,
      `<RuiPagination v-model="page" :total="48" :page-size="10" />`,
      `<RuiPagination v-model="page" :total="48" :page-size="10" />`,
      `document.body.appendChild(createPagination({ current: 1, total: 48 }).el);`,
    ),
  },
  {
    id: 'progress',
    category: 'data',
    name: 'Progress',
    zhName: '进度条',
    summary: '平滑过渡的线性进度条，支持品牌靛蓝及成功/警告/危险三种语义状态。',
    keywords: ['progress', 'bar', 'percent', '进度条'],
    props: [
      { name: 'percent', description: '进度百分比 (0-100)', type: 'number', defaultValue: '0' },
      { name: 'status', description: '进度条语义状态', type: "'default' | 'success' | 'warning' | 'danger'", defaultValue: "'default'" },
      { name: 'showText', description: '是否显示百分比文字', type: 'boolean', defaultValue: 'true' },
    ],
    snippets: quickSnippets(
      'RuiProgress',
      'createProgress',
      `<RuiProgress percent={78} status="success" />`,
      `<RuiProgress :percent="78" status="success" />`,
      `<RuiProgress :percent="78" status="success" />`,
      `document.body.appendChild(createProgress({ percent: 78, status: 'success' }).el);`,
    ),
  },
  {
    id: 'skeleton',
    category: 'data',
    name: 'Skeleton',
    zhName: '骨架屏',
    summary: '柔和呼吸脉冲占位块，用于在列表、指标卡或异步面板加载完成前维持版面稳定。',
    keywords: ['skeleton', 'loading', 'shimmer', '骨架屏', '占位'],
    props: [
      { name: 'width', description: '占位条宽度', type: 'string', defaultValue: "'100%'" },
      { name: 'height', description: '占位条高度', type: 'string', defaultValue: "'16px'" },
      { name: 'rounded', description: '圆角半径', type: 'string', defaultValue: "'8px'" },
    ],
    snippets: quickSnippets(
      'RuiSkeleton',
      'createSkeleton',
      `<RuiSkeleton width="60%" height="14px" />`,
      `<RuiSkeleton width="60%" height="14px" />`,
      `<RuiSkeleton width="60%" height="14px" />`,
      `document.body.appendChild(createSkeleton({ width: '60%', height: '14px' }).el);`,
    ),
  },
  {
    id: 'statistic',
    category: 'data',
    name: 'Statistic',
    zhName: '统计数值',
    summary: '带等宽数字、前后缀单位与涨跌趋势标注的 KPI 指标卡片。',
    keywords: ['statistic', 'kpi', 'metric', 'number', '统计数值', '指标'],
    props: [
      { name: 'label', description: '指标标题', type: 'string', defaultValue: '必填' },
      { name: 'value', description: '指标数值', type: 'string | number', defaultValue: '必填' },
      { name: 'prefix / suffix', description: '前后缀单位', type: 'string', defaultValue: "''" },
      { name: 'trend', description: '趋势描述文案', type: 'string', defaultValue: "''" },
      { name: 'trendDirection', description: '趋势色彩方向', type: "'up' | 'down' | 'neutral'", defaultValue: "'neutral'" },
    ],
    snippets: quickSnippets(
      'RuiStatistic',
      'createStatistic',
      `<RuiStatistic label="平均响应延迟" value={148} suffix="ms" trend="↓ 18.4% 较昨日" trendDirection="up" />`,
      `<RuiStatistic label="平均响应延迟" :value="148" suffix="ms" trend="↓ 18.4%" trend-direction="up" />`,
      `<RuiStatistic label="平均响应延迟" :value="148" suffix="ms" />`,
      `document.body.appendChild(createStatistic({ label: '平均响应延迟', value: 148, suffix: 'ms' }).el);`,
    ),
  },
  {
    id: 'line-chart',
    category: 'data',
    name: 'LineChart',
    zhName: '折线图',
    summary: '轻量 SVG 折线面积图，默认采用品牌靛蓝同色系渐变、极细网格与浅色图例，支持多序列、平滑曲线与悬停高亮。',
    keywords: ['line', 'chart', 'area', 'trend', '折线图', '趋势图', '面积图'],
    props: [
      { name: 'labels', description: 'X 轴分类标签', type: 'readonly string[]', defaultValue: '[]' },
      { name: 'series', description: '数据序列（名称 / 数值 / 可选颜色）', type: 'readonly ChartSeriesData[]', defaultValue: '[]' },
      { name: 'height', description: '图表高度（SVG 视口高度）', type: 'number', defaultValue: '280' },
      { name: 'smooth', description: '是否使用平滑贝塞尔曲线', type: 'boolean', defaultValue: 'true' },
      { name: 'area', description: '是否绘制渐变面积', type: 'boolean', defaultValue: 'true' },
      { name: 'showGrid', description: '是否显示水平网格线', type: 'boolean', defaultValue: 'true' },
      { name: 'showLegend', description: '是否显示顶部图例', type: 'boolean', defaultValue: 'true' },
    ],
    snippets: quickSnippets(
      'RuiLineChart',
      'createLineChart',
      `<RuiLineChart labels={labels} series={series} height={260} />`,
      `<RuiLineChart :labels="labels" :series="series" :height="260" />`,
      `<RuiLineChart :labels="labels" :series="series" :height="260" />`,
      `const chart = createLineChart({ labels, series, height: 260 });\ndocument.body.appendChild(chart.el);`,
    ),
  },
  {
    id: 'bar-chart',
    category: 'data',
    name: 'BarChart',
    zhName: '柱状图',
    summary: '分组柱状图，圆角柱体搭配柔和竖向渐变，自动计算优雅刻度，适合对比多模型、多区域的数据量级。',
    keywords: ['bar', 'chart', 'column', '柱状图', '条形图'],
    props: [
      { name: 'labels', description: 'X 轴分类标签', type: 'readonly string[]', defaultValue: '[]' },
      { name: 'series', description: '数据序列（名称 / 数值 / 可选颜色）', type: 'readonly ChartSeriesData[]', defaultValue: '[]' },
      { name: 'height', description: '图表高度（SVG 视口高度）', type: 'number', defaultValue: '280' },
      { name: 'showGrid', description: '是否显示水平网格线', type: 'boolean', defaultValue: 'true' },
      { name: 'showLegend', description: '是否显示顶部图例', type: 'boolean', defaultValue: 'true' },
    ],
    snippets: quickSnippets(
      'RuiBarChart',
      'createBarChart',
      `<RuiBarChart labels={labels} series={series} height={260} />`,
      `<RuiBarChart :labels="labels" :series="series" :height="260" />`,
      `<RuiBarChart :labels="labels" :series="series" :height="260" />`,
      `const chart = createBarChart({ labels, series, height: 260 });\ndocument.body.appendChild(chart.el);`,
    ),
  },
  {
    id: 'pie-chart',
    category: 'data',
    name: 'PieChart',
    zhName: '饼图',
    summary: '环形饼图，支持中心指标文案、切片留白与百分比图例，默认配色与整体品牌色板保持一致。',
    keywords: ['pie', 'donut', 'chart', '饼图', '环形图', '占比'],
    props: [
      { name: 'data', description: '切片数据（名称 / 数值 / 可选颜色）', type: 'readonly PieChartDataItem[]', defaultValue: '[]' },
      { name: 'height', description: '图表高度（SVG 视口高度）', type: 'number', defaultValue: '280' },
      { name: 'donut', description: '是否渲染为环形图', type: 'boolean', defaultValue: 'false' },
      { name: 'innerRadius', description: '环形内径比例（0.1 - 0.92）', type: 'number', defaultValue: '0.62' },
      { name: 'showPercent', description: '图例中是否显示百分比', type: 'boolean', defaultValue: 'true' },
      { name: 'centerLabel / centerValue', description: '环形图中心标题与数值', type: 'string', defaultValue: "''" },
    ],
    snippets: quickSnippets(
      'RuiPieChart',
      'createPieChart',
      `<RuiPieChart data={data} donut centerLabel="总调用量" centerValue="12.8k" />`,
      `<RuiPieChart :data="data" donut center-label="总调用量" center-value="12.8k" />`,
      `<RuiPieChart :data="data" :donut="true" center-label="总调用量" center-value="12.8k" />`,
      `const chart = createPieChart({ data, donut: true, centerLabel: '总调用量', centerValue: '12.8k' });\ndocument.body.appendChild(chart.el);`,
    ),
  },
  {
    id: 'table',
    category: 'data',
    name: 'Table',
    zhName: '表格',
    summary: '商业级浅色数据表格，支持列宽、对齐方式、斑马纹、等宽数字对齐与空态提示。',
    keywords: ['table', 'grid', 'list', '表格', '数据表'],
    props: [
      { name: 'columns', description: '列定义数组', type: 'readonly TableColumnItem[]', defaultValue: '[]' },
      { name: 'data', description: '行数据数组', type: 'readonly TableRowData[]', defaultValue: '[]' },
      { name: 'striped', description: '是否启用斑马纹', type: 'boolean', defaultValue: 'false' },
      { name: 'emptyText', description: '空数据占位文案', type: 'string', defaultValue: "'暂无数据'" },
    ],
    snippets: quickSnippets(
      'RuiTable',
      'createTable',
      `<RuiTable striped columns={columns} data={rows} />`,
      `<RuiTable striped :columns="columns" :data="rows" />`,
      `<RuiTable :striped="true" :columns="columns" :data="rows" />`,
      `document.body.appendChild(createTable({ striped: true, columns, data: rows }).el);`,
    ),
  },
  {
    id: 'tag',
    category: 'data',
    name: 'Tag',
    zhName: '标签',
    summary: '用于关键词标记、模型能力标注和可关闭筛选项的方圆角标签。',
    keywords: ['tag', 'chip', 'label', '标签'],
    props: [
      { name: 'variant', description: '语义色变体', type: "'neutral' | 'brand' | 'success' | 'warning' | 'danger'", defaultValue: "'neutral'" },
      { name: 'closable', description: '是否显示关闭按钮', type: 'boolean', defaultValue: 'false' },
      { name: 'onClose', description: '点击关闭回调', type: '() => void', defaultValue: '—' },
    ],
    snippets: quickSnippets(
      'RuiTag',
      'createTag',
      `<RuiTag variant="brand" closable onClose={() => {}}>Vision</RuiTag>`,
      `<RuiTag variant="brand" closable @close="onRemove">Vision</RuiTag>`,
      `<RuiTag variant="brand" :closable="true" @close="onRemove">Vision</RuiTag>`,
      `document.body.appendChild(createTag({ label: 'Vision', variant: 'brand', closable: true }).el);`,
    ),
  },
  {
    id: 'timeline',
    category: 'data',
    name: 'Timeline',
    zhName: '时间线',
    summary: '垂直时间轴组件，清晰呈现链路追踪步骤、模型降级切换记录与系统发布历程。',
    keywords: ['timeline', 'history', 'trace', '时间线', '时间轴'],
    props: [
      { name: 'items', description: '时间线节点数据列表', type: 'readonly TimelineItemData[]', defaultValue: '[]' },
    ],
    snippets: quickSnippets(
      'RuiTimeline',
      'createTimeline',
      `<RuiTimeline items={[{ title: '主模型请求超时', timestamp: '12:04:12', status: 'warn' }]} />`,
      `<RuiTimeline :items="items" />`,
      `<RuiTimeline :items="items" />`,
      `document.body.appendChild(createTimeline({ items }).el);`,
    ),
  },

  // =========================================================================
  // Navigation (4)
  // =========================================================================
  {
    id: 'breadcrumb',
    category: 'navigation',
    name: 'Breadcrumb',
    zhName: '面包屑',
    summary: '显示当前页面在系统层级结构中的路径，并支持快速返回任意上级节点。',
    keywords: ['breadcrumb', 'path', 'nav', '面包屑'],
    props: [
      { name: 'items', description: '路径节点数组', type: 'readonly BreadcrumbItemData[]', defaultValue: '[]' },
      { name: 'separator', description: '分隔符文本', type: 'string', defaultValue: "'/'" },
    ],
    snippets: quickSnippets(
      'RuiBreadcrumb',
      'createBreadcrumb',
      `<RuiBreadcrumb items={[{ label: '控制台', icon: 'layout-dashboard' }, { label: '熔断管理' }]} />`,
      `<RuiBreadcrumb :items="items" />`,
      `<RuiBreadcrumb :items="items" />`,
      `document.body.appendChild(createBreadcrumb({ items }).el);`,
    ),
  },
  {
    id: 'dropdown',
    category: 'navigation',
    name: 'Dropdown',
    zhName: '下拉菜单',
    summary: '浅色毛玻璃 Portal 浮动操作菜单，支持图标项、分割线、危险操作着色与禁用态。',
    keywords: ['dropdown', 'menu', 'context', '下拉菜单', '菜单'],
    props: [
      { name: 'items', description: '菜单项配置数组', type: 'readonly DropdownItemData[]', defaultValue: '[]' },
      { name: 'onSelect', description: '点击菜单项回调', type: '(key: string, item: DropdownItemData) => void', defaultValue: '—' },
    ],
    snippets: quickSnippets(
      'RuiDropdown',
      'createDropdown',
      `<RuiDropdown items={items} onSelect={(k) => console.log(k)}><RuiButton variant="secondary">更多操作</RuiButton></RuiDropdown>`,
      `<RuiDropdown :items="items" @select="onSelect"><RuiButton variant="secondary">更多操作</RuiButton></RuiDropdown>`,
      `<RuiDropdown :items="items" @select="onSelect"><RuiButton variant="secondary">更多操作</RuiButton></RuiDropdown>`,
      `document.body.appendChild(createDropdown({ trigger: btn.el, items }).el);`,
    ),
  },
  {
    id: 'steps',
    category: 'navigation',
    name: 'Steps',
    zhName: '步骤条',
    summary: '引导用户按照既定流程完成多步任务，清晰区分等待、进行中、已完成与异常状态。',
    keywords: ['steps', 'wizard', 'flow', '步骤条'],
    props: [
      { name: 'items', description: '步骤配置列表', type: 'readonly StepItemData[]', defaultValue: '[]' },
      { name: 'current', description: '当前激活步骤索引（从 0 开始）', type: 'number', defaultValue: '0' },
    ],
    snippets: quickSnippets(
      'RuiSteps',
      'createSteps',
      `<RuiSteps current={1} items={[{ title: '填写密钥' }, { title: '连通测试' }, { title: '上线生效' }]} />`,
      `<RuiSteps :current="1" :items="items" />`,
      `<RuiSteps :current="1" :items="items" />`,
      `document.body.appendChild(createSteps({ current: 1, items }).el);`,
    ),
  },
  {
    id: 'tabs',
    category: 'navigation',
    name: 'Tabs',
    zhName: '标签页',
    summary: '分段胶囊式标签切换器，适用于供应商切换、状态筛选与多视图导航，支持前置图标。',
    keywords: ['tabs', 'segmented', 'navigation', '标签页', '切换'],
    props: [
      { name: 'items', description: '标签配置数组', type: 'readonly TabItemInput[]', defaultValue: '[]' },
      { name: 'value / modelValue', description: '当前激活标签值', type: 'string', defaultValue: "''" },
    ],
    snippets: quickSnippets(
      'RuiTabs',
      'createTabs',
      `<RuiTabs value={tab} onChange={setTab} items={[{ value: 'all', label: '全部' }, { value: 'healthy', label: '健康' }]} />`,
      `<RuiTabs v-model="tab" :items="items" />`,
      `<RuiTabs v-model="tab" :items="items" />`,
      `document.body.appendChild(createTabs({ value: 'all', items }).el);`,
    ),
  },

  // =========================================================================
  // Feedback (7)
  // =========================================================================
  {
    id: 'alert',
    category: 'feedback',
    name: 'Alert',
    zhName: '提示横幅',
    summary: '页面内嵌式语义通知条，用于展示重要配置提示、成功状态、降级警告或错误摘要。',
    keywords: ['alert', 'banner', 'notice', '警告', '提示横幅'],
    props: [
      { name: 'title', description: '主提示标题', type: 'string', defaultValue: '必填' },
      { name: 'description', description: '辅助说明文字', type: 'string', defaultValue: "''" },
      { name: 'type', description: '语义类型', type: "'info' | 'success' | 'warning' | 'error'", defaultValue: "'info'" },
      { name: 'closable', description: '是否允许关闭', type: 'boolean', defaultValue: 'false' },
    ],
    snippets: quickSnippets(
      'RuiAlert',
      'createAlert',
      `<RuiAlert type="info" title="KV-Cache 命中优化已开启" description="静态系统提示词已固定置于前缀。" />`,
      `<RuiAlert type="info" title="KV-Cache 命中优化已开启" />`,
      `<RuiAlert type="info" title="KV-Cache 命中优化已开启" />`,
      `document.body.appendChild(createAlert({ type: 'info', title: 'KV-Cache 命中优化已开启' }).el);`,
    ),
  },
  {
    id: 'drawer',
    category: 'feedback',
    name: 'Drawer',
    zhName: '抽屉',
    summary: '从屏幕右侧或左侧滑出的浅色面板，适合承载表单编辑、日志详情与侧栏配置。',
    keywords: ['drawer', 'sheet', 'slideover', '抽屉', '侧边栏'],
    props: [
      { name: 'open / value', description: '是否打开抽屉', type: 'boolean', defaultValue: 'false' },
      { name: 'title', description: '抽屉标题', type: 'string', defaultValue: "''" },
      { name: 'placement', description: '弹出方向', type: "'right' | 'left'", defaultValue: "'right'" },
      { name: 'closeOnBackdrop', description: '点击遮罩是否关闭', type: 'boolean', defaultValue: 'true' },
    ],
    snippets: quickSnippets(
      'RuiDrawer',
      'createDrawer',
      `<RuiDrawer open={open} title="编辑模型参数" onClose={() => setOpen(false)}>配置表单</RuiDrawer>`,
      `<RuiDrawer v-model:open="open" title="编辑模型参数">配置表单</RuiDrawer>`,
      `<RuiDrawer v-model="open" title="编辑模型参数">配置表单</RuiDrawer>`,
      `const drawer = createDrawer({ title: '编辑模型参数', content: '配置表单' });\ndrawer.open();`,
    ),
  },
  {
    id: 'modal',
    category: 'feedback',
    name: 'Modal',
    zhName: '对话框',
    summary: '带背景高斯模糊遮罩的居中对话框，支持 Esc 快捷键关闭、点击遮罩关闭与自定义底部操作栏。',
    keywords: ['modal', 'dialog', 'popup', '对话框', '弹窗'],
    props: [
      { name: 'open / value', description: '是否显示弹窗', type: 'boolean', defaultValue: 'false' },
      { name: 'title', description: '弹窗标题', type: 'string', defaultValue: "''" },
      { name: 'footer', description: '底部操作区', type: 'ReactNode / #footer', defaultValue: 'null' },
      { name: 'closeOnBackdrop', description: '点击遮罩是否关闭', type: 'boolean', defaultValue: 'true' },
    ],
    snippets: quickSnippets(
      'RuiModal',
      'createModal',
      `<RuiModal open={open} title="确认切换供应商" onClose={() => setOpen(false)}>切换后立即生效</RuiModal>`,
      `<RuiModal v-model:open="open" title="确认切换供应商">切换后立即生效</RuiModal>`,
      `<RuiModal v-model="open" title="确认切换供应商">切换后立即生效</RuiModal>`,
      `const modal = createModal({ title: '确认切换供应商', content: '切换后立即生效' });\nmodal.open();`,
    ),
  },
  {
    id: 'popconfirm',
    category: 'feedback',
    name: 'Popconfirm',
    zhName: '气泡确认框',
    summary: '轻量级就地二次确认气泡，比完整 Modal 更克制，适用于删除、熔断重置等危险操作。',
    keywords: ['popconfirm', 'confirm', 'popover', '气泡确认框', '确认'],
    props: [
      { name: 'title', description: '确认提示文案', type: 'string', defaultValue: '必填' },
      { name: 'confirmText', description: '确认按钮文字', type: 'string', defaultValue: "'确定'" },
      { name: 'cancelText', description: '取消按钮文字', type: 'string', defaultValue: "'取消'" },
    ],
    snippets: quickSnippets(
      'RuiPopconfirm',
      'createPopconfirm',
      `<RuiPopconfirm title="确认强制熔断该模型？" onConfirm={onTrip}><RuiButton variant="danger">熔断</RuiButton></RuiPopconfirm>`,
      `<RuiPopconfirm title="确认强制熔断该模型？" @confirm="onTrip"><RuiButton variant="danger">熔断</RuiButton></RuiPopconfirm>`,
      `<RuiPopconfirm title="确认强制熔断该模型？" @confirm="onTrip"><RuiButton variant="danger">熔断</RuiButton></RuiPopconfirm>`,
      `document.body.appendChild(createPopconfirm({ trigger: btn.el, title: '确认强制熔断？' }).el);`,
    ),
  },
  {
    id: 'result',
    category: 'feedback',
    name: 'Result',
    zhName: '结果页',
    summary: '用于对一系列操作任务的处理结果进行居中清晰反馈，支持四种语义状态与附加操作按钮。',
    keywords: ['result', 'success', 'error', 'status', '结果页'],
    props: [
      { name: 'status', description: '结果状态类型', type: "'success' | 'info' | 'warning' | 'error'", defaultValue: "'success'" },
      { name: 'title', description: '结果标题', type: 'string', defaultValue: '必填' },
      { name: 'subtitle', description: '补充说明文案', type: 'string', defaultValue: "''" },
      { name: 'extra', description: '底部操作按钮区', type: 'ReactNode / #extra', defaultValue: '—' },
    ],
    snippets: quickSnippets(
      'RuiResult',
      'createResult',
      `<RuiResult status="success" title="部署已完成" subtitle="全部容器均处于 Healthy 状态。" />`,
      `<RuiResult status="success" title="部署已完成" subtitle="全部容器均处于 Healthy 状态。" />`,
      `<RuiResult status="success" title="部署已完成" subtitle="全部容器均处于 Healthy 状态。" />`,
      `document.body.appendChild(createResult({ status: 'success', title: '部署已完成' }).el);`,
    ),
  },
  {
    id: 'toast',
    category: 'feedback',
    name: 'Toast',
    zhName: '消息通知',
    summary: '右上角浮出式商业反馈条，左侧带语义色竖条，无夸张弹跳动画，支持 4 种状态。',
    keywords: ['toast', 'message', 'notification', '消息', '通知'],
    props: [
      { name: 'toast.success(msg, ms?)', description: '成功通知', type: '(message: string, duration?: number) => () => void', defaultValue: '3200ms' },
      { name: 'toast.info(msg, ms?)', description: '信息通知', type: '(message: string, duration?: number) => () => void', defaultValue: '3200ms' },
      { name: 'toast.warning(msg, ms?)', description: '警告通知', type: '(message: string, duration?: number) => () => void', defaultValue: '3200ms' },
      { name: 'toast.error(msg, ms?)', description: '错误通知', type: '(message: string, duration?: number) => () => void', defaultValue: '3200ms' },
    ],
    snippets: quickSnippets(
      'useToast',
      'toast',
      `const toast = useToast();\ntoast.success('配置已保存并热重载');`,
      `toast.success('配置已保存并热重载')`,
      `this.$toast.success('配置已保存并热重载');`,
      `toast.success('配置已保存并热重载');`,
    ),
  },
  {
    id: 'tooltip',
    category: 'feedback',
    name: 'Tooltip',
    zhName: '浅色提示气泡',
    summary: '全局自动接管原生 [title] 与 [data-tooltip] 属性，渲染为浅色毛玻璃卡片气泡。',
    keywords: ['tooltip', 'hover', 'title', '文字提示', '气泡'],
    props: [
      { name: 'delay', description: '首次悬停弹出延迟（毫秒）', type: 'number', defaultValue: '180' },
      { name: 'quickDelay', description: '连续切换目标快速延迟', type: 'number', defaultValue: '40' },
      { name: 'selector', description: '自动接管的 DOM 属性选择器', type: 'string', defaultValue: "'[title], [data-tooltip]'" },
    ],
    snippets: quickSnippets(
      'RuiTooltipProvider',
      'initTooltip',
      `<RuiTooltipProvider><RuiButton tooltip="浅色玻璃态提示">悬停</RuiButton></RuiTooltipProvider>`,
      `<button v-tooltip="'浅色玻璃态提示'">悬停</button>`,
      `<button v-tooltip="'浅色玻璃态提示'">悬停</button>`,
      `initTooltip({ delay: 180 });`,
    ),
  },
];
