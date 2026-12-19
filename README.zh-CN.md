[English](README.md) | 简体中文

# Richuff UI

从 `gemini_qq_bot` Dashboard 抽离的轻量级浅色玻璃态（Light-Glass）组件库，支持 **原生 JS**、**Vue 3** 与 **React 18/19**，零 Tailwind 运行时强依赖，自带完整设计令牌与 Lucide SVG 图标集。

## 目录结构

- `src/styles/richuff-ui.css` — 浅色玻璃态设计令牌与全套组件样式
- `src/icons/lucideRegistry.js` — 内置 Lucide SVG 图标注册表（支持 FontAwesome 类名映射）
- `src/core/` — 框架无关底层能力（`initTooltip` 全局浅色气泡、`toast` 通知、缩放感知浮层定位）
- `src/vanilla/` — 原生 JS 组件工厂（`createButton`, `createCard`, `createSelect`, `createModal`, `createTabs`, `createSwitch`, `createInput`, `createBadge`, `createSkeleton`, `createIcon`）
- `src/react/` — React 18/19 组件与 Hooks（`RuiButton`, `RuiCard`, `RuiSelect`, `RuiModal`, `RuiTabs`, `RuiSwitch`, `RuiInput`, `RuiBadge`, `RuiStatusDot`, `RuiSkeleton`, `RuiIcon`, `RuiTooltipProvider`, `useTooltip`, `useToast`）
- `src/vue/` — Vue 3 组件与插件（支持 `v-model`、具名插槽、`v-tooltip` 指令、`RichuffUIPlugin`）

## 使用方式

### 1. 原生 JS

```html
<link rel="stylesheet" href="./packages/richuff-ui/src/styles/richuff-ui.css" />
<div id="app"></div>
<script type="module">
  import {
    initTooltip,
    toast,
    createCard,
    createButton,
    createSelect,
    createSwitch,
  } from './packages/richuff-ui/src/vanilla/index.js';

  initTooltip();

  const select = createSelect({
    options: [
      { value: 'gemini', label: 'Gemini 3.5 Flash' },
      { value: 'deepseek', label: 'DeepSeek V4' },
    ],
    value: 'gemini',
    onChange: (val) => toast.success(`已切换模型: ${val}`),
  });

  const btn = createButton({
    label: '测试探测',
    icon: 'zap',
    tooltip: '发送轻量 ping 请求',
    onClick: () => toast.info('探测中...'),
  });

  const card = createCard({ title: '模型控制台', content: select.el, headerExtra: btn.el });
  document.getElementById('app').appendChild(card.el);
</script>
```

### 2. Vue 3

```js
import { createApp } from 'vue';
import 'richuff-ui/style.css';
import { RichuffUIPlugin } from 'richuff-ui/vue';

const app = createApp(App);
app.use(RichuffUIPlugin); // 自动注册全部 Hui* 组件、v-tooltip 指令、$toast 及全局浅色 tooltip
```

```html
<RuiCard title="模型配置">
  <template #header-extra>
    <RuiButton icon="zap" v-tooltip="'探测延迟'" @click="$toast.success('正常')">测速</RuiButton>
  </template>
  <RuiSelect v-model="model" :options="['gemini-3.5-flash', 'deepseek-v3']" full-width />
  <RuiSwitch v-model="enabled" label="启用熔断保护" />
</RuiCard>
```

### 3. React 18 / 19

```jsx
import 'richuff-ui/style.css';
import {
  RuiTooltipProvider,
  RuiCard,
  RuiButton,
  RuiSelect,
  RuiSwitch,
  toast,
} from 'richuff-ui/react';

export function Demo() {
  const [model, setModel] = useState('gemini-3.5-flash');
  const [enabled, setEnabled] = useState(true);

  return (
    <RuiTooltipProvider>
      <RuiCard
        title="模型配置"
        extra={
          <RuiButton icon="zap" tooltip="探测延迟" onClick={() => toast.success('正常')}>
            测速
          </RuiButton>
        }
      >
        <RuiSelect
          value={model}
          onChange={setModel}
          options={['gemini-3.5-flash', 'deepseek-v3']}
          fullWidth
        />
        <RuiSwitch checked={enabled} onChange={setEnabled} label="启用熔断保护" />
      </RuiCard>
    </RuiTooltipProvider>
  );
}
```
