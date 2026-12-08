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
  RuiStatusDot,
  RuiSwitch,
  RuiTabs,
  useToast,
  type SelectOptionItem,
  type TabItem,
} from '../../src/react/index.js';
import { LUCIDE_ICONS } from '../../src/icons/lucideRegistry.js';
import type { ComponentDocItem, FrameworkTabKey } from '../data/catalog.js';

export interface ComponentPlaygroundProps {
  doc: ComponentDocItem;
  prevDoc: ComponentDocItem | null;
  nextDoc: ComponentDocItem | null;
  onSelectComponent: (id: ComponentDocItem['id']) => void;
  onBackToOverview: () => void;
}

const FRAMEWORK_TABS: readonly TabItem[] = [
  { value: 'react', label: 'React TSX', icon: 'cpu' },
  { value: 'vue3', label: 'Vue 3 (.vue)', icon: 'layers' },
  { value: 'vue2', label: 'Vue 2 (.ts)', icon: 'box' },
  { value: 'vanilla', label: 'Vanilla TS', icon: 'code-2' },
];

const MODEL_OPTIONS: readonly SelectOptionItem[] = [
  { group: 'Google Gemini', value: 'gemini-3.5-flash', label: 'gemini-3.5-flash' },
  { group: 'Google Gemini', value: 'gemini-4-hydrogen', label: 'gemini-4-hydrogen' },
  { group: 'Google Gemini', value: 'gemini-3.8-flash', label: 'gemini-3.8-flash' },
  { group: 'DeepSeek / Qwen', value: 'deepseek-v4.1-flash-1017', label: 'deepseek-v4.1-flash-1017' },
  { group: 'DeepSeek / Qwen', value: 'deepseek-ai/DeepSeek-V3', label: 'deepseek-ai/DeepSeek-V3' },
  { group: 'DeepSeek / Qwen', value: 'Qwen/Qwen2.5-72B-Instruct', label: 'Qwen/Qwen2.5-72B-Instruct' },
  { group: 'Legacy', value: 'legacy-v1', label: 'legacy-v1 (已下线)', disabled: true },
];

const DEMO_TABS: readonly TabItem[] = [
  { value: 'all', label: '全部状态', icon: 'layout-grid' },
  { value: 'healthy', label: '仅健康', icon: 'shield-check' },
  { value: 'degraded', label: '已熔断', icon: 'shield-alert' },
];

export function ComponentPlayground({
  doc,
  prevDoc,
  nextDoc,
  onSelectComponent,
  onBackToOverview,
}: ComponentPlaygroundProps): React.ReactElement {
  const toast = useToast();
  const [framework, setFramework] = useState<FrameworkTabKey>('react');
  const [probing, setProbing] = useState(false);
  const [iconQuery, setIconQuery] = useState('');
  const [inputText, setInputText] = useState('https://generativelanguage.googleapis.com/v1beta/openai');
  const [textareaText, setTextareaText] = useState('支持自动熔断降级与多供应商隔离配置。');
  const [switchA, setSwitchA] = useState(true);
  const [switchB, setSwitchB] = useState(false);
  const [selectedModel, setSelectedModel] = useState('gemini-3.5-flash');
  const [activeTab, setActiveTab] = useState('all');
  const [modalOpen, setModalOpen] = useState(false);

  const allIcons = useMemo(() => Object.keys(LUCIDE_ICONS).sort(), []);
  const filteredIcons = useMemo(() => {
    const q = iconQuery.trim().toLowerCase();
    return q ? allIcons.filter((n) => n.includes(q)) : allIcons;
  }, [allIcons, iconQuery]);

  const handleCopy = async (text: string, label: string): Promise<void> => {
    try {
      await navigator.clipboard.writeText(text);
    } catch {
      // Clipboard API may be unavailable on non-HTTPS origins
    }
    toast.success(`已复制${label}`);
  };

  const renderLiveDemo = (): React.ReactElement => {
    switch (doc.id) {
      case 'button':
        return (
          <div className="play-stack">
            <div>
              <span className="play-label">语义变体与加载态</span>
              <div className="play-row">
                <RuiButton variant="primary" icon="check" onClick={() => toast.success('触发 Primary 按钮')}>
                  Primary
                </RuiButton>
                <RuiButton variant="secondary" icon="settings">
                  Secondary
                </RuiButton>
                <RuiButton
                  variant="soft"
                  icon="zap"
                  loading={probing}
                  tooltip="点击模拟 1.1s 异步探测"
                  onClick={() => {
                    setProbing(true);
                    setTimeout(() => {
                      setProbing(false);
                      toast.success('探测完成：延迟 116ms');
                    }, 1100);
                  }}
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
            </div>
            <div>
              <span className="play-label">尺寸与禁用态</span>
              <div className="play-row">
                <RuiButton size="sm" variant="secondary">Small</RuiButton>
                <RuiButton size="md" variant="secondary">Medium</RuiButton>
                <RuiButton size="lg" variant="secondary">Large</RuiButton>
                <RuiButton disabled variant="secondary">Disabled</RuiButton>
              </div>
            </div>
          </div>
        );

      case 'icon':
        return (
          <div className="play-stack">
            <div className="play-row" style={{ justifyContent: 'space-between' }}>
              <span className="play-label" style={{ marginBottom: 0 }}>
                共 {allIcons.length} 个内置 Lucide SVG 图标（点击复制图标名）
              </span>
              <div style={{ width: 240 }}>
                <RuiInput
                  value={iconQuery}
                  placeholder="过滤图标名称..."
                  onChange={setIconQuery}
                />
              </div>
            </div>
            <div className="icon-grid">
              {filteredIcons.map((name) => (
                <button
                  key={name}
                  type="button"
                  className="icon-tile"
                  data-tooltip={`点击复制: ${name}`}
                  onClick={() => void handleCopy(name, `图标名: ${name}`)}
                >
                  <RuiIcon name={name} size={20} />
                  <span>{name}</span>
                </button>
              ))}
            </div>
          </div>
        );

      case 'card':
        return (
          <div className="play-card-grid">
            <RuiCard
              title="Default Card"
              extra={<RuiBadge variant="brand">主卡片</RuiBadge>}
              interactive
            >
              采用纯白底色、0.07 透明度极细描边与扩散阴影，悬停时轻微上浮 1px。
            </RuiCard>
            <RuiCard title="Soft Nested Card" variant="soft">
              用于主卡片内部的次级嵌套模块，悬停时平滑提亮并浮现微阴影。
            </RuiCard>
            <RuiCard title="Recessed Surface" variant="recessed">
              用于静默展示只读参数、状态摘要或辅助配置信息。
            </RuiCard>
          </div>
        );

      case 'badge':
        return (
          <div className="play-stack">
            <div>
              <span className="play-label">语义胶囊徽章</span>
              <div className="play-row">
                <RuiBadge variant="success" dotStatus="live">健康正常</RuiBadge>
                <RuiBadge variant="warning" dotStatus="warn">延迟偏高</RuiBadge>
                <RuiBadge variant="danger" dotStatus="err">已熔断</RuiBadge>
                <RuiBadge variant="brand">主模型</RuiBadge>
                <RuiBadge variant="neutral" dotStatus="muted">备选兜底</RuiBadge>
              </div>
            </div>
            <div>
              <span className="play-label">独立呼吸状态点 (RuiStatusDot)</span>
              <div className="play-row" style={{ gap: 18 }}>
                <span className="play-dot-item"><RuiStatusDot status="live" /> Live</span>
                <span className="play-dot-item"><RuiStatusDot status="warn" /> Warning</span>
                <span className="play-dot-item"><RuiStatusDot status="err" /> Error</span>
                <span className="play-dot-item"><RuiStatusDot status="muted" /> Muted</span>
              </div>
            </div>
          </div>
        );

      case 'input':
        return (
          <div className="play-stack" style={{ maxWidth: 520 }}>
            <div>
              <span className="play-label">单行输入框</span>
              <RuiInput value={inputText} onChange={setInputText} placeholder="输入 API Base URL..." />
            </div>
            <div>
              <span className="play-label">多行文本域</span>
              <RuiInput textarea rows={3} value={textareaText} onChange={setTextareaText} />
            </div>
            <div>
              <span className="play-label">禁用态</span>
              <RuiInput disabled value="只读不可编辑字段" />
            </div>
          </div>
        );

      case 'switch':
        return (
          <div className="play-row" style={{ gap: 24 }}>
            <RuiSwitch
              checked={switchA}
              label="自动熔断保护"
              onChange={(next) => {
                setSwitchA(next);
                toast.info(next ? '已开启自动熔断' : '已关闭自动熔断');
              }}
            />
            <RuiSwitch
              checked={switchB}
              label="按需加载工具"
              onChange={(next) => {
                setSwitchB(next);
                toast.info(next ? '已开启按需加载' : '已关闭按需加载');
              }}
            />
            <RuiSwitch checked disabled label="禁用态（开启）" />
          </div>
        );

      case 'select':
        return (
          <div className="play-row" style={{ alignItems: 'center' }}>
            <div style={{ width: 320, maxWidth: '100%' }}>
              <RuiSelect
                fullWidth
                value={selectedModel}
                options={MODEL_OPTIONS}
                onChange={(val) => {
                  setSelectedModel(val);
                  toast.success(`已选择模型: ${val}`);
                }}
              />
            </div>
            <span className="mono-pill">selected: {selectedModel}</span>
          </div>
        );

      case 'tabs':
        return (
          <div className="play-stack">
            <RuiTabs
              items={DEMO_TABS}
              value={activeTab}
              onChange={(val) => {
                setActiveTab(val);
                toast.info(`已切换标签: ${val}`);
              }}
            />
            <div className="play-tab-panel">
              当前激活视图：<code>{activeTab}</code>
            </div>
          </div>
        );

      case 'modal':
        return (
          <div className="play-row">
            <RuiButton icon="layout-dashboard" onClick={() => setModalOpen(true)}>
              打开模态弹窗
            </RuiButton>
            <RuiModal
              open={modalOpen}
              title="切换当前生效模型供应商"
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
                      toast.success('已完成供应商切换');
                    }}
                  >
                    确认切换
                  </RuiButton>
                </div>
              }
            >
              该弹窗使用 Body 级 Portal 渲染，支持点击半透明高斯模糊遮罩或按下 Esc 键快速关闭。
            </RuiModal>
          </div>
        );

      case 'toast':
        return (
          <div className="play-row">
            <RuiButton variant="secondary" icon="circle-check" onClick={() => toast.success('配置已保存并热重载生效')}>
              Success
            </RuiButton>
            <RuiButton variant="secondary" icon="info" onClick={() => toast.info('正在同步远端模型清单...')}>
              Info
            </RuiButton>
            <RuiButton variant="secondary" icon="triangle-alert" onClick={() => toast.warning('当前模型响应延迟偏高 (3820ms)')}>
              Warning
            </RuiButton>
            <RuiButton variant="danger" icon="circle-alert" onClick={() => toast.error('探测失败：API Key 校验未通过')}>
              Error
            </RuiButton>
          </div>
        );

      case 'tooltip':
        return (
          <div className="play-row">
            <RuiButton
              variant="soft"
              icon="info"
              tooltip="浅色毛玻璃悬浮卡片（非原生黑色提示）"
            >
              悬停查看单行提示
            </RuiButton>
            <RuiButton
              variant="secondary"
              icon="sparkles"
              tooltip={'支持多行文本与视口自动防溢出定位\n同时自动接管页面原生 [title] 属性'}
            >
              悬停查看多行提示
            </RuiButton>
          </div>
        );

      case 'skeleton':
        return (
          <div className="play-stack" style={{ maxWidth: 440 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
              <RuiSkeleton width="42px" height="42px" rounded="9999px" />
              <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: 8 }}>
                <RuiSkeleton width="52%" height="14px" />
                <RuiSkeleton width="34%" height="12px" />
              </div>
            </div>
            <RuiSkeleton width="100%" height="14px" />
            <RuiSkeleton width="84%" height="14px" />
            <RuiSkeleton width="66%" height="14px" />
          </div>
        );
    }
  };

  return (
    <div className="detail-view">
      <div className="detail-breadcrumb">
        <button type="button" className="crumb-link" onClick={onBackToOverview}>
          <RuiIcon name="layout-grid" size={13} />
          <span>Overview 组件总览</span>
        </button>
        <RuiIcon name="chevron-right" size={13} style={{ color: '#94a3b8' }} />
        <span className="crumb-current">
          {doc.name} {doc.zhName}
        </span>
      </div>

      <div className="detail-header">
        <div>
          <h1>
            {doc.name} <span className="detail-zh">{doc.zhName}</span>
          </h1>
          <p>{doc.summary}</p>
        </div>
        <RuiButton variant="secondary" size="sm" icon="arrow-up" onClick={onBackToOverview}>
          返回总览
        </RuiButton>
      </div>

      <RuiCard title="交互演示 (Live Playground)" className="detail-section">
        {renderLiveDemo()}
      </RuiCard>

      <RuiCard
        title="多框架接入代码 (Multi-Framework Usage)"
        className="detail-section"
        extra={
          <RuiButton
            variant="ghost"
            size="sm"
            icon="save"
            tooltip="复制当前框架示例代码"
            onClick={() => void handleCopy(doc.snippets[framework], `${framework} 示例代码`)}
          >
            复制代码
          </RuiButton>
        }
      >
        <RuiTabs
          items={FRAMEWORK_TABS}
          value={framework}
          onChange={(val) => setFramework(val as FrameworkTabKey)}
        />
        <pre className="code-box">{doc.snippets[framework]}</pre>
      </RuiCard>

      <RuiCard title="API 属性说明 (TypeScript Props)" className="detail-section">
        <div className="api-table-wrap">
          <table className="api-table">
            <thead>
              <tr>
                <th>属性 / 方法</th>
                <th>说明</th>
                <th>类型</th>
                <th>默认值</th>
              </tr>
            </thead>
            <tbody>
              {doc.props.map((row) => (
                <tr key={row.name}>
                  <td><code>{row.name}</code></td>
                  <td>{row.description}</td>
                  <td><code className="type-code">{row.type}</code></td>
                  <td><code>{row.defaultValue}</code></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </RuiCard>

      <div className="detail-pager">
        {prevDoc ? (
          <button
            type="button"
            className="pager-btn"
            onClick={() => onSelectComponent(prevDoc.id)}
          >
            <RuiIcon name="chevron-left" size={14} />
            <div>
              <span className="pager-hint">上一个组件</span>
              <strong>{prevDoc.name} {prevDoc.zhName}</strong>
            </div>
          </button>
        ) : (
          <span />
        )}
        {nextDoc ? (
          <button
            type="button"
            className="pager-btn pager-btn--next"
            onClick={() => onSelectComponent(nextDoc.id)}
          >
            <div>
              <span className="pager-hint">下一个组件</span>
              <strong>{nextDoc.name} {nextDoc.zhName}</strong>
            </div>
            <RuiIcon name="chevron-right" size={14} />
          </button>
        ) : (
          <span />
        )}
      </div>
    </div>
  );
}
