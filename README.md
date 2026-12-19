English | [简体中文](README.zh-CN.md)

# Richuff UI

A lightweight **light-glass (glassmorphism)** component library extracted from the `gemini_qq_bot` dashboard. It supports **Vanilla JS**, **Vue 3** and **React 18/19**, with zero Tailwind runtime dependency, complete design tokens and a built-in Lucide SVG icon set. A Vue 2 entry (`richuff-ui/vue2`) is also declared in `package.json`.

## Project structure

- `src/styles/richuff-ui.css` — light-glass design tokens and the full component stylesheet
- `src/icons/lucideRegistry.js` — built-in Lucide SVG icon registry (supports FontAwesome-style class names)
- `src/core/` — framework-agnostic primitives (`initTooltip` global light tooltip, `toast` notifications, scale-aware floating positioning)
- `src/vanilla/` — Vanilla JS component factories (`createButton`, `createCard`, `createSelect`, `createModal`, `createTabs`, `createSwitch`, `createInput`, `createBadge`, `createSkeleton`, `createIcon`, and more)
- `src/react/` — React 18/19 components and hooks (`RuiButton`, `RuiCard`, `RuiSelect`, `RuiModal`, `RuiTabs`, `RuiSwitch`, `RuiInput`, `RuiBadge`, `RuiStatusDot`, `RuiSkeleton`, `RuiIcon`, `RuiTooltipProvider`, `useTooltip`, `useToast`, etc.)
- `src/vue/` — Vue 3 components and plugin (supports `v-model`, named slots, the `v-tooltip` directive and `RichuffUIPlugin`)

## Usage

### 1. Vanilla JS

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
    onChange: (val) => toast.success(`Model switched: ${val}`),
  });

  const btn = createButton({
    label: 'Test probe',
    icon: 'zap',
    tooltip: 'Send a lightweight ping request',
    onClick: () => toast.info('Probing...'),
  });

  const card = createCard({ title: 'Model console', content: select.el, headerExtra: btn.el });
  document.getElementById('app').appendChild(card.el);
</script>
```

### 2. Vue 3

```js
import { createApp } from 'vue';
import 'richuff-ui/style.css';
import { RichuffUIPlugin } from 'richuff-ui/vue';

const app = createApp(App);
app.use(RichuffUIPlugin); // Automatically registers all Rui* components, the v-tooltip directive, $toast and the global light tooltip
```

```html
<RuiCard title="Model configuration">
  <template #header-extra>
    <RuiButton icon="zap" v-tooltip="'Probe latency'" @click="$toast.success('OK')">Speed test</RuiButton>
  </template>
  <RuiSelect v-model="model" :options="['gemini-3.5-flash', 'deepseek-v3']" full-width />
  <RuiSwitch v-model="enabled" label="Enable circuit breaker protection" />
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
        title="Model configuration"
        extra={
          <RuiButton icon="zap" tooltip="Probe latency" onClick={() => toast.success('OK')}>
            Speed test
          </RuiButton>
        }
      >
        <RuiSelect
          value={model}
          onChange={setModel}
          options={['gemini-3.5-flash', 'deepseek-v3']}
          fullWidth
        />
        <RuiSwitch checked={enabled} onChange={setEnabled} label="Enable circuit breaker protection" />
      </RuiCard>
    </RuiTooltipProvider>
  );
}
```
