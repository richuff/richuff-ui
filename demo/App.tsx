import React, { useMemo, useState } from 'react';
import {
  RuiBadge,
  RuiButton,
  RuiCard,
  RuiIcon,
  RuiInput,
  RuiModal,
  RuiSelect,
  RuiSkeleton,
  RuiSwitch,
  RuiTabs,
  RuiTooltipProvider,
  useToast,
  type SelectOptionItem,
  type TabItem,
} from '../src/react/index.js';
import { LUCIDE_ICONS } from '../src/icons/lucideRegistry.js';

type FrameworkKey = 'react' | 'vue' | 'vanilla';

const FRAMEWORK_TABS: readonly TabItem[] = [
  { value: 'react', label: 'React TSX', icon: 'cpu' },
  { value: 'vue', label: 'Vue 3', icon: 'layers' },
  { value: 'vanilla', label: '原生 TS/JS', icon: 'code-2' },
];

const SNIPPETS: Record<FrameworkKey, string> = {
  react: `import 'richuff-ui/style.css';
import { RuiTooltipProvider, RuiSelect, RuiButton } from 'richuff-ui/react';

<RuiTooltipProvider>
  <RuiSelect value={model} onChange={setModel} options={models} fullWidth />
  <RuiButton icon="zap" tooltip="探测延迟">测速</RuiButton>
</RuiTooltipProvider>`,
  vue: `import 'richuff-ui/style.css';
import { RichuffUIPlugin } from 'richuff-ui/vue';
app.use(RichuffUIPlugin);

// Template
<RuiSelect v-model="model" :options="models" full-width />
<RuiButton icon="zap" v-tooltip="'探测延迟'">测速</RuiButton>`,
  vanilla: `import 'richuff-ui/style.css';
import { initTooltip, toast, createSelect } from 'richuff-ui/vanilla';

initTooltip();
const select = createSelect({
  options: ['gemini-3.5-flash', 'deepseek-v3'],
  value: 'gemini-3.5-flash',
  onChange: (v) => toast.success('已选择 ' + v),
});
document.body.appendChild(select.el);`,
};

const MODEL_OPTIONS: readonly SelectOptionItem[] = [
  { group: 'Google Gemini', value: 'gemini-3.5-flash', label: 'gemini-3.5-flash' },
  { group: 'Google Gemini', value: 'gemini-4-hydrogen', label: 'gemini-4-hydrogen' },
  { group: 'Google Gemini', value: 'gemini-3.8-flash', label: 'gemini-3.8-flash' },
  { group: 'DeepSeek / Qwen', value: 'deepseek-v4.1-flash-1017', label: 'deepseek-v4.1-flash-1017' },
  { group: 'DeepSeek / Qwen', value: 'deepseek-ai/DeepSeek-V3', label: 'deepseek-ai/DeepSeek-V3' },
  { group: 'DeepSeek / Qwen', value: 'Qwen/Qwen2.5-72B-Instruct', label: 'Qwen/Qwen2.5-72B-Instruct' },
  { group: 'Disabled', value: 'legacy-v1', label: 'legacy-v1 (已下线)', disabled: true },
];

const FILTER_TABS: readonly TabItem[] = [
  { value: 'all', label: '全部状态' },
  { value: 'healthy', label: '仅健康' },
  { value: 'degraded', label: '已熔断' },
];

const TOKENS: ReadonlyArray<readonly [string, string]> = [
  ['Canvas', '#F8FAFC'],
  ['Card', '#FFFFFF'],
  ['Brand', '#4F46E5'],
  ['Brand Soft', '#EEF2FF'],
  ['Success', '#10B981'],
  ['Warning', '#F59E0B'],
  ['Danger', '#E11D48'],
];

export default function App(): React.ReactElement {
  const toast = useToast();
  const [framework, setFramework] = useState<FrameworkKey>('react');
  const [selectedModel, setSelectedModel] = useState<string>('gemini-3.5-flash');
  const [inputValue, setInputValue] = useState<string>('');
  const [breakerEnabled, setBreakerEnabled] = useState<boolean>(true);
  const [filterTab, setFilterTab] = useState<string>('all');
  const [probing, setProbing] = useState<boolean>(false);
  const [modalOpen, setModalOpen] = useState<boolean>(false);
  const [iconQuery, setIconQuery] = useState<string>('');

  const allIconNames = useMemo(() => Object.keys(LUCIDE_ICONS).sort(), []);
  const visibleIcons = useMemo(() => {
    const q = iconQuery.trim().toLowerCase();
    return q ? allIconNames.filter((n) => n.includes(q)) : allIconNames;
  }, [allIconNames, iconQuery]);

  const handleProbe = (): void => {
    setProbing(true);
    setTimeout(() => {
      setProbing(false);
      toast.success('探测完成：延迟 128ms');
    }, 1200);
  };

  const handleCopyIcon = async (name: string): Promise<void> => {
    try {
      await navigator.clipboard.writeText(name);
    } catch {
      // Clipboard may be unavailable in non-HTTPS contexts
    }
    toast.success(`已复制图标名称: ${name}`);
  };

  return (
    <RuiTooltipProvider>
      <div className="page-shell">
        <header className="topbar">
          <div className="brand">
            <div className="brand-logo">
              <RuiIcon name="sparkles" size={18} />
            </div>
            <span>Richuff UI</span>
            <RuiBadge variant="brand">v1.0.0</RuiBadge>
          </div>
          <nav className="nav-links">
            <a href="#sec-buttons">按钮与徽章</a>
            <a href="#sec-inputs">表单与选择器</a>
            <a href="#sec-feedback">弹窗与提示</a>
            <a href="#sec-cards">卡片与令牌</a>
            <a href="#sec-icons">图标库</a>
          </nav>
        </header>

        <RuiCard className="hero">
          <div className="hero-grid">
            <div>
              <div className="demo-row">
                <RuiBadge variant="brand" dotStatus="live">
                  React 19 TSX
                </RuiBadge>
                <RuiBadge variant="success">Vue 3</RuiBadge>
                <RuiBadge variant="neutral">Vanilla TS/JS</RuiBadge>
              </div>
              <h1>浅色玻璃态跨框架组件库</h1>
              <p>
                全量使用严格 TypeScript（零 <code>any</code>）与拆分式组件架构，提供 React TSX、Vue 3 与原生
                TS/JS 三端一致的设计令牌与交互体验。
              </p>
              <div className="demo-row">
                <RuiButton
                  icon="sparkles"
                  tooltip="打开 RuiModal 示例"
                  onClick={() => setModalOpen(true)}
                >
                  弹出示例弹窗
                </RuiButton>
                <RuiButton
                  variant="secondary"
                  icon="zap"
                  tooltip="展示右上角轻量提示条"
                  onClick={() => toast.success('Richuff UI TSX 运行正常！')}
                >
                  触发 Toast
                </RuiButton>
              </div>
            </div>
            <div>
              <span className="demo-label">快速接入示例</span>
              <RuiTabs
                items={FRAMEWORK_TABS}
                value={framework}
                onChange={(val) => setFramework(val as FrameworkKey)}
              />
              <pre className="code-box">{SNIPPETS[framework]}</pre>
            </div>
          </div>
        </RuiCard>

        <div className="section-grid">
          <RuiCard id="sec-buttons" title="按钮与状态徽章 (RuiButton / RuiBadge / RuiStatusDot)">
            <span className="demo-label">按钮变体与尺寸</span>
            <div className="demo-row">
              <RuiButton variant="primary" icon="check">
                Primary
              </RuiButton>
              <RuiButton variant="secondary" icon="settings">
                Secondary
              </RuiButton>
              <RuiButton
                variant="soft"
                icon="zap"
                loading={probing}
                tooltip="点击模拟 1.2s 异步加载"
                onClick={handleProbe}
              >
                {probing ? '探测中...' : '测速探测'}
              </RuiButton>
              <RuiButton variant="danger" icon="trash-2">
                Danger
              </RuiButton>
              <RuiButton variant="ghost" icon="refresh-cw">
                Ghost
              </RuiButton>
            </div>
            <div className="demo-row">
              <RuiButton size="sm" variant="secondary">
                Small
              </RuiButton>
              <RuiButton size="md" variant="secondary">
                Medium
              </RuiButton>
              <RuiButton size="lg" variant="secondary">
                Large
              </RuiButton>
              <RuiButton disabled variant="secondary">
                Disabled
              </RuiButton>
            </div>

            <span className="demo-label" style={{ marginTop: 14 }}>
              状态徽章与呼吸状态点
            </span>
            <div className="demo-row">
              <RuiBadge variant="success" dotStatus="live">
                健康正常
              </RuiBadge>
              <RuiBadge variant="warning" dotStatus="warn">
                警告降级
              </RuiBadge>
              <RuiBadge variant="danger" dotStatus="err">
                已熔断
              </RuiBadge>
              <RuiBadge variant="brand">主模型</RuiBadge>
              <RuiBadge variant="neutral" dotStatus="muted">
                备选兜底
              </RuiBadge>
            </div>
          </RuiCard>

          <RuiCard id="sec-inputs" title="表单控件与可搜索下拉框 (RuiSelect / RuiInput / RuiSwitch / RuiTabs)">
            <span className="demo-label">可搜索 Portal 下拉框（支持分组与自动过滤）</span>
            <div className="demo-row">
              <div style={{ flex: 1, minWidth: 220 }}>
                <RuiSelect
                  fullWidth
                  value={selectedModel}
                  options={MODEL_OPTIONS}
                  onChange={(val) => {
                    setSelectedModel(val);
                    toast.info(`已选择模型: ${val}`);
                  }}
                />
              </div>
              <span className="mono-pill">当前值: {selectedModel}</span>
            </div>

            <span className="demo-label" style={{ marginTop: 12 }}>
              输入框与开关
            </span>
            <div className="demo-row">
              <div style={{ flex: 1, minWidth: 180 }}>
                <RuiInput
                  value={inputValue}
                  placeholder="输入供应商 Base URL 或备注..."
                  onChange={setInputValue}
                />
              </div>
              <RuiSwitch
                checked={breakerEnabled}
                label="启用熔断"
                onChange={(next) => {
                  setBreakerEnabled(next);
                  toast.info(next ? '已开启熔断保护' : '已关闭熔断保护');
                }}
              />
            </div>

            <span className="demo-label" style={{ marginTop: 12 }}>
              胶囊标签页
            </span>
            <div className="demo-row">
              <RuiTabs
                items={FILTER_TABS}
                value={filterTab}
                onChange={(v) => {
                  setFilterTab(v);
                  toast.info(`切换筛选: ${v}`);
                }}
              />
            </div>
          </RuiCard>
        </div>

        <div className="section-grid">
          <RuiCard id="sec-feedback" title="反馈层 (Toast / RuiModal / Light-Glass Tooltip / RuiSkeleton)">
            <span className="demo-label">Toast 通知（右上角非弹跳轻量提示）</span>
            <div className="demo-row">
              <RuiButton
                variant="secondary"
                size="sm"
                onClick={() => toast.success('配置已保存并热重载')}
              >
                Success
              </RuiButton>
              <RuiButton
                variant="secondary"
                size="sm"
                onClick={() => toast.info('正在同步远端模型列表...')}
              >
                Info
              </RuiButton>
              <RuiButton
                variant="secondary"
                size="sm"
                onClick={() => toast.warning('当前模型延迟偏高 (4200ms)')}
              >
                Warning
              </RuiButton>
              <RuiButton
                variant="danger"
                size="sm"
                onClick={() => toast.error('连接超时：请检查 API Key')}
              >
                Error
              </RuiButton>
            </div>

            <span className="demo-label" style={{ marginTop: 12 }}>
              模态弹窗与浅色玻璃态 Tooltip
            </span>
            <div className="demo-row">
              <RuiButton icon="layout-dashboard" onClick={() => setModalOpen(true)}>
                打开模态弹窗
              </RuiButton>
              <RuiButton
                variant="soft"
                icon="info"
                tooltip={'这是 Richuff UI 全局浅色玻璃态提示卡片\n支持自动避让视口边界与多行文本'}
              >
                悬停查看浅色 Tooltip
              </RuiButton>
            </div>

            <span className="demo-label" style={{ marginTop: 12 }}>
              骨架屏占位 (RuiSkeleton)
            </span>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
              <RuiSkeleton width="68%" height="14px" />
              <RuiSkeleton width="100%" height="14px" />
              <RuiSkeleton width="44%" height="14px" />
            </div>
          </RuiCard>

          <RuiCard id="sec-cards" title="卡片层级与设计令牌 (Cards & Tokens)">
            <div
              style={{
                display: 'grid',
                gridTemplateColumns: '1fr 1fr',
                gap: 10,
                marginBottom: 14,
              }}
            >
              <RuiCard title="Soft Card" variant="soft">
                用于次级嵌套区块，悬停时平滑提亮并浮现微阴影。
              </RuiCard>
              <RuiCard title="Interactive Card" interactive>
                用于指标/模型卡片，悬停时轻微上浮 1px。
              </RuiCard>
            </div>

            <span className="demo-label">核心色彩令牌</span>
            <div className="swatch-grid">
              {TOKENS.map(([name, hex]) => (
                <div key={name} className="swatch">
                  <div className="swatch-color" style={{ background: hex }} />
                  <div>
                    <strong>{name}</strong>
                    <br />
                    <span style={{ color: '#64748b' }}>{hex}</span>
                  </div>
                </div>
              ))}
            </div>
          </RuiCard>
        </div>

        <RuiCard
          id="sec-icons"
          title="内置 Lucide SVG 图标库（点击任意图标复制名称）"
          extra={
            <div style={{ width: 240 }}>
              <RuiInput
                value={iconQuery}
                placeholder={`搜索 ${allIconNames.length} 个图标...`}
                onChange={setIconQuery}
              />
            </div>
          }
        >
          <div className="icon-grid">
            {visibleIcons.map((name) => (
              <button
                key={name}
                type="button"
                className="icon-tile"
                data-tooltip={`点击复制图标名: ${name}`}
                onClick={() => void handleCopyIcon(name)}
              >
                <RuiIcon name={name} size={20} />
                <span>{name}</span>
              </button>
            ))}
          </div>
        </RuiCard>

        <RuiModal
          open={modalOpen}
          title="Richuff UI React TSX 弹窗"
          onClose={() => setModalOpen(false)}
          footer={
            <div style={{ display: 'flex', gap: 8 }}>
              <RuiButton variant="secondary" onClick={() => setModalOpen(false)}>
                取消
              </RuiButton>
              <RuiButton
                icon="check"
                onClick={() => {
                  setModalOpen(false);
                  toast.success('已确认操作');
                }}
              >
                确认
              </RuiButton>
            </div>
          }
        >
          这是基于 <code>RuiModalProps</code> 接口构建的浅色玻璃态弹窗，支持点击遮罩或按 Esc 键关闭。
        </RuiModal>
      </div>
    </RuiTooltipProvider>
  );
}
