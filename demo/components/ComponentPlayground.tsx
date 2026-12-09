import React, { useMemo, useState } from 'react';
import {
  RuiAlert,
  RuiAvatar,
  RuiBadge,
  RuiBreadcrumb,
  RuiButton,
  RuiCard,
  RuiCheckbox,
  RuiCollapse,
  RuiDatePicker,
  RuiDescriptions,
  RuiDivider,
  RuiDrawer,
  RuiDropdown,
  RuiEmpty,
  RuiIcon,
  RuiInput,
  RuiInputNumber,
  RuiLink,
  RuiLineChart,
  RuiModal,
  RuiPagination,
  RuiPieChart,
  RuiBarChart,
  RuiPopconfirm,
  RuiProgress,
  RuiRadioGroup,
  RuiRate,
  RuiResult,
  RuiSelect,
  RuiSkeleton,
  RuiSlider,
  RuiSpace,
  RuiStatistic,
  RuiStatusDot,
  RuiSteps,
  RuiSwitch,
  RuiTable,
  RuiTabs,
  RuiTag,
  RuiTimeline,
  RuiUpload,
  useToast,
  type BreadcrumbItemData,
  type ChartSeriesData,
  type CollapseItemData,
  type DescriptionItemData,
  type DropdownItemData,
  type PieChartDataItem,
  type RadioOptionItem,
  type SelectOptionItem,
  type StepItemData,
  type TabItem,
  type TableColumnItem,
  type TableRowData,
  type TimelineItemData,
  type UploadFileItem,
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

const RADIO_OPTIONS: readonly RadioOptionItem[] = [
  { value: 'auto', label: '自适应熔断' },
  { value: 'healthy', label: '强制健康' },
  { value: 'degraded', label: '手动熔断' },
];

const TABLE_COLS: readonly TableColumnItem[] = [
  { key: 'model', title: '模型名称' },
  { key: 'provider', title: '供应商' },
  { key: 'latency', title: '延迟', align: 'right' },
  { key: 'status', title: '状态', align: 'center' },
];

const TABLE_ROWS: readonly TableRowData[] = [
  { model: 'gemini-3.5-flash', provider: 'Google Gemini', latency: '142 ms', status: '健康' },
  { model: 'deepseek-v4.1-flash', provider: 'DeepSeek', latency: '286 ms', status: '健康' },
  { model: 'Qwen/Qwen2.5-72B', provider: 'SiliconFlow', latency: '920 ms', status: '告警' },
];

const COLLAPSE_ITEMS: readonly CollapseItemData[] = [
  { key: 'kv', title: 'KV-Cache 前缀命中原理', content: '固定静态人设与规范置于 System Prompt 前半段，仅把时间戳和动态树放在末尾。' },
  { key: 'cb', title: '按供应商隔离熔断策略', content: '每个供应商独立维护熔断键 provider_id::model，切换供应商不再互相污染。' },
  { key: 'mcp', title: '按需工具加载机制', content: '桌面类工具仅在命中屏幕或窗口关键词时注入，避免闲聊轮次浪费 Token。' },
];

const TIMELINE_ITEMS: readonly TimelineItemData[] = [
  { title: '主模型响应正常', description: 'gemini-3.5-flash 返回耗时 148ms', timestamp: '14:22:08', status: 'live' },
  { title: '触发超时自动切换', description: '切换备选模型 deepseek-v4.1-flash', timestamp: '14:18:41', status: 'warn' },
  { title: '热重载供应商配置', description: '同步至 config.json 并刷新熔断状态', timestamp: '14:05:12', status: 'muted' },
];

const DESC_ITEMS: readonly DescriptionItemData[] = [
  { label: '当前供应商', value: 'Google Gemini' },
  { label: '主模型', value: 'gemini-3.5-flash' },
  { label: '超时阈值', value: '15s / 连续 3 次熔断' },
  { label: '冷却周期', value: '180 秒' },
];

const BREADCRUMB_ITEMS: readonly BreadcrumbItemData[] = [
  { label: '控制台', icon: 'layout-dashboard' },
  { label: '模型路由' },
  { label: '熔断管理' },
];

const STEP_ITEMS: readonly StepItemData[] = [
  { title: '填写凭证', description: '配置 Base URL 与 API Key' },
  { title: '探测连通性', description: '测试首包响应延迟' },
  { title: '上线生效', description: '热重载至生产服务' },
];

const DROPDOWN_ITEMS: readonly DropdownItemData[] = [
  { key: 'ping', label: '立即测速探测', icon: 'zap' },
  { key: 'reset', label: '恢复健康状态', icon: 'refresh-cw' },
  { key: 'trip', label: '手动强制熔断', icon: 'ban', danger: true, divided: true },
];

const DEMO_TABS: readonly TabItem[] = [
  { value: 'all', label: '全部状态', icon: 'layout-grid' },
  { value: 'healthy', label: '仅健康', icon: 'shield-check' },
  { value: 'degraded', label: '已熔断', icon: 'shield-alert' },
];

const CHART_LABELS: readonly string[] = ['00:00', '04:00', '08:00', '12:00', '16:00', '20:00', '24:00'];

const LINE_SERIES: readonly ChartSeriesData[] = [
  { name: 'Gemini 3.5 Flash', values: [118, 96, 84, 132, 148, 124, 108] },
  { name: 'DeepSeek V4', values: [186, 172, 154, 208, 228, 196, 174] },
];

const BAR_LABELS: readonly string[] = ['华北', '华东', '华南', '西南', '西北'];

const BAR_SERIES: readonly ChartSeriesData[] = [
  { name: '主模型调用', values: [820, 1240, 960, 540, 380] },
  { name: '备选兜底', values: [260, 410, 330, 180, 120] },
];

const PIE_DATA: readonly PieChartDataItem[] = [
  { name: 'Gemini', value: 5600 },
  { name: 'DeepSeek', value: 3800 },
  { name: 'Qwen', value: 2100 },
  { name: '其他', value: 1300 },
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
  const [numVal, setNumVal] = useState(15);
  const [checkA, setCheckA] = useState(true);
  const [checkB, setCheckB] = useState(false);
  const [radioVal, setRadioVal] = useState('auto');
  const [switchA, setSwitchA] = useState(true);
  const [switchB, setSwitchB] = useState(false);
  const [selectedModel, setSelectedModel] = useState('gemini-3.5-flash');
  const [sliderVal, setSliderVal] = useState(68);
  const [rateVal, setRateVal] = useState(4);
  const [dateVal, setDateVal] = useState('2026-12-08');
  const [uploadFiles, setUploadFiles] = useState<UploadFileItem[]>([
    { id: 'demo_1', name: 'agent.config.json', size: 12480, type: 'application/json' },
  ]);
  const [tags, setTags] = useState<string[]>(['Vision', 'ToolCall', 'KV-Cache', 'Fast']);
  const [progressVal, setProgressVal] = useState(72);
  const [page, setPage] = useState(1);
  const [stepIdx, setStepIdx] = useState(1);
  const [activeTab, setActiveTab] = useState('all');
  const [showAlert, setShowAlert] = useState(true);
  const [drawerOpen, setDrawerOpen] = useState(false);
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
      // Clipboard may be unavailable
    }
    toast.success(`已复制${label}`);
  };

  const renderLiveDemo = (): React.ReactElement => {
    switch (doc.id) {
      case 'button':
        return (
          <div className="play-stack">
            <div className="play-row">
              <RuiButton variant="primary" icon="check" onClick={() => toast.success('触发 Primary 按钮')}>Primary</RuiButton>
              <RuiButton variant="secondary" icon="settings">Secondary</RuiButton>
              <RuiButton
                variant="soft"
                icon="zap"
                loading={probing}
                tooltip="点击模拟异步探测"
                onClick={() => {
                  setProbing(true);
                  setTimeout(() => {
                    setProbing(false);
                    toast.success('探测完成：延迟 116ms');
                  }, 1000);
                }}
              >
                {probing ? '探测中...' : '测速探测'}
              </RuiButton>
              <RuiButton variant="danger" icon="trash-2">Danger</RuiButton>
              <RuiButton variant="ghost" icon="refresh-cw">Ghost</RuiButton>
            </div>
            <div className="play-row">
              <RuiButton size="sm" variant="secondary">Small</RuiButton>
              <RuiButton size="md" variant="secondary">Medium</RuiButton>
              <RuiButton size="lg" variant="secondary">Large</RuiButton>
              <RuiButton disabled variant="secondary">Disabled</RuiButton>
            </div>
          </div>
        );

      case 'icon':
        return (
          <div className="play-stack">
            <div className="play-row" style={{ justifyContent: 'space-between' }}>
              <span className="play-label" style={{ marginBottom: 0 }}>共 {allIcons.length} 个图标（点击复制名称）</span>
              <div style={{ width: 240 }}>
                <RuiInput value={iconQuery} placeholder="过滤图标名称..." onChange={setIconQuery} />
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

      case 'link':
        return (
          <RuiSpace size="lg">
            <RuiLink variant="default" href="#link" onClick={(e) => { e.preventDefault(); toast.info('默认链接'); }}>默认链接</RuiLink>
            <RuiLink variant="primary" icon="external-link" href="#link" onClick={(e) => { e.preventDefault(); toast.info('主色链接'); }}>主色链接</RuiLink>
            <RuiLink variant="success" icon="check" href="#link" onClick={(e) => e.preventDefault()}>成功链接</RuiLink>
            <RuiLink variant="warning" href="#link" onClick={(e) => e.preventDefault()}>警告链接</RuiLink>
            <RuiLink variant="danger" href="#link" onClick={(e) => e.preventDefault()}>危险链接</RuiLink>
            <RuiLink disabled>禁用链接</RuiLink>
          </RuiSpace>
        );

      case 'divider':
        return (
          <div className="play-stack">
            <div>上方区块内容</div>
            <RuiDivider>默认居中分割线</RuiDivider>
            <RuiDivider dashed align="left">左侧虚线标题</RuiDivider>
            <div className="play-row">
              <span>React TSX</span>
              <RuiDivider orientation="vertical" />
              <span>Vue 3</span>
              <RuiDivider orientation="vertical" dashed />
              <span>Vue 2</span>
            </div>
          </div>
        );

      case 'space':
        return (
          <div className="play-stack">
            <span className="play-label">水平弹性间距 (size="md")</span>
            <RuiSpace size="md">
              <RuiButton size="sm">操作一</RuiButton>
              <RuiButton size="sm" variant="secondary">操作二</RuiButton>
              <RuiButton size="sm" variant="soft">操作三</RuiButton>
            </RuiSpace>
            <span className="play-label">垂直堆叠间距 (direction="vertical", size="sm")</span>
            <RuiSpace direction="vertical" size="sm">
              <RuiBadge variant="brand">Item A</RuiBadge>
              <RuiBadge variant="success">Item B</RuiBadge>
            </RuiSpace>
          </div>
        );

      case 'input':
        return (
          <div className="play-stack" style={{ maxWidth: 520 }}>
            <RuiInput value={inputText} onChange={setInputText} placeholder="输入 API Base URL..." />
            <RuiInput textarea rows={3} value={textareaText} onChange={setTextareaText} />
            <RuiInput disabled value="只读禁用输入框" />
          </div>
        );

      case 'input-number':
        return (
          <div className="play-row">
            <RuiInputNumber value={numVal} min={5} max={60} step={5} onChange={setNumVal} />
            <RuiInputNumber value={10} disabled />
            <span className="mono-pill">超时限制: {numVal}s</span>
          </div>
        );

      case 'checkbox':
        return (
          <RuiSpace size="lg">
            <RuiCheckbox checked={checkA} onChange={setCheckA} label="启用指标持久化" />
            <RuiCheckbox checked={checkB} indeterminate={!checkB} onChange={setCheckB} label="半选状态示例" />
            <RuiCheckbox checked disabled label="禁用已选" />
          </RuiSpace>
        );

      case 'radio':
        return (
          <div className="play-stack">
            <RuiRadioGroup value={radioVal} options={RADIO_OPTIONS} onChange={(v) => { setRadioVal(v); toast.info(`已选择: ${v}`); }} />
            <span className="mono-pill" style={{ width: 'fit-content' }}>value: {radioVal}</span>
          </div>
        );

      case 'switch':
        return (
          <RuiSpace size="lg">
            <RuiSwitch checked={switchA} label="自动熔断保护" onChange={setSwitchA} />
            <RuiSwitch checked={switchB} label="按需加载工具" onChange={setSwitchB} />
            <RuiSwitch checked disabled label="禁用态" />
          </RuiSpace>
        );

      case 'select':
        return (
          <div className="play-row">
            <div style={{ width: 320, maxWidth: '100%' }}>
              <RuiSelect fullWidth value={selectedModel} options={MODEL_OPTIONS} onChange={(val) => { setSelectedModel(val); toast.success(`已选择模型: ${val}`); }} />
            </div>
            <span className="mono-pill">selected: {selectedModel}</span>
          </div>
        );

      case 'slider':
        return (
          <div className="play-stack" style={{ maxWidth: 420 }}>
            <RuiSlider value={sliderVal} min={0} max={100} onChange={setSliderVal} />
            <RuiSlider value={30} disabled />
          </div>
        );

      case 'rate':
        return (
          <div className="play-row">
            <RuiRate value={rateVal} onChange={(v) => { setRateVal(v); toast.info(`评分: ${v} 星`); }} />
            <span className="mono-pill">{rateVal} / 5</span>
          </div>
        );

      case 'date-picker':
        return (
          <div className="play-row">
            <RuiDatePicker value={dateVal} onChange={(v) => { setDateVal(v); toast.info(`选择日期: ${v}`); }} />
            <span className="mono-pill">{dateVal || '未选择'}</span>
          </div>
        );

      case 'upload':
        return (
          <div style={{ maxWidth: 460 }}>
            <RuiUpload files={uploadFiles} onChange={(next) => { setUploadFiles(next); toast.info(`当前文件数: ${next.length}`); }} />
          </div>
        );

      case 'avatar':
        return (
          <RuiSpace size="md">
            <RuiAvatar text="RU" size="sm" />
            <RuiAvatar text="AI" size="md" />
            <RuiAvatar icon="bot" size="lg" shape="square" />
            <RuiAvatar icon="user" size="md" />
          </RuiSpace>
        );

      case 'badge':
        return (
          <div className="play-stack">
            <div className="play-row">
              <RuiBadge variant="success" dotStatus="live">健康正常</RuiBadge>
              <RuiBadge variant="warning" dotStatus="warn">延迟偏高</RuiBadge>
              <RuiBadge variant="danger" dotStatus="err">已熔断</RuiBadge>
              <RuiBadge variant="brand">主模型</RuiBadge>
              <RuiBadge variant="neutral" dotStatus="muted">备选兜底</RuiBadge>
            </div>
            <div className="play-row" style={{ gap: 18 }}>
              <span className="play-dot-item"><RuiStatusDot status="live" /> Live</span>
              <span className="play-dot-item"><RuiStatusDot status="warn" /> Warning</span>
              <span className="play-dot-item"><RuiStatusDot status="err" /> Error</span>
              <span className="play-dot-item"><RuiStatusDot status="muted" /> Muted</span>
            </div>
          </div>
        );

      case 'card':
        return (
          <div className="play-card-grid">
            <RuiCard title="Default Card" extra={<RuiBadge variant="brand">主卡片</RuiBadge>} interactive>
              纯白底色 + 0.07 透明度极细描边与扩散阴影。
            </RuiCard>
            <RuiCard title="Soft Nested" variant="soft">次级嵌套容器，悬停平滑提亮。</RuiCard>
            <RuiCard title="Recessed" variant="recessed">静默辅助信息区。</RuiCard>
          </div>
        );

      case 'collapse':
        return <RuiCollapse accordion defaultActiveKeys={['kv']} items={COLLAPSE_ITEMS} />;

      case 'descriptions':
        return <RuiDescriptions title="运行时节点详情" columns={2} items={DESC_ITEMS} />;

      case 'empty':
        return (
          <RuiEmpty
            description="暂无匹配的熔断告警记录"
            action={<RuiButton size="sm" variant="secondary" icon="refresh-cw" onClick={() => toast.info('已重新拉取')}>刷新数据</RuiButton>}
          />
        );

      case 'pagination':
        return (
          <RuiPagination
            current={page}
            total={48}
            pageSize={10}
            onChange={(p) => { setPage(p); toast.info(`切换至第 ${p} 页`); }}
          />
        );

      case 'progress':
        return (
          <div className="play-stack" style={{ maxWidth: 460 }}>
            <RuiProgress percent={progressVal} />
            <RuiProgress percent={100} status="success" />
            <RuiProgress percent={56} status="warning" />
            <RuiProgress percent={28} status="danger" />
            <div className="play-row">
              <RuiButton size="sm" variant="secondary" onClick={() => setProgressVal((v) => Math.max(0, v - 10))}>-10%</RuiButton>
              <RuiButton size="sm" variant="secondary" onClick={() => setProgressVal((v) => Math.min(100, v + 10))}>+10%</RuiButton>
            </div>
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
          </div>
        );

      case 'statistic':
        return (
          <div className="play-card-grid">
            <RuiStatistic label="平均响应延迟" value={148} suffix="ms" trend="↓ 18.4% 较昨日" trendDirection="up" />
            <RuiStatistic label="缓存命中率" value="91.6" suffix="%" trend="↑ +4.2%" trendDirection="up" />
            <RuiStatistic label="熔断触发次数" value={2} suffix="次" trend="近 24 小时" trendDirection="neutral" />
          </div>
        );

      case 'line-chart':
        return (
          <div className="play-stack">
            <RuiLineChart labels={CHART_LABELS} series={LINE_SERIES} height={260} />
          </div>
        );

      case 'bar-chart':
        return (
          <div className="play-stack">
            <RuiBarChart labels={BAR_LABELS} series={BAR_SERIES} height={260} />
          </div>
        );

      case 'pie-chart':
        return (
          <div className="play-stack">
            <RuiPieChart
              data={PIE_DATA}
              height={260}
              donut
              centerLabel="总调用量"
              centerValue="12.8k"
            />
          </div>
        );

      case 'table':
        return <RuiTable striped columns={TABLE_COLS} data={TABLE_ROWS} />;

      case 'tag':
        return (
          <div className="play-row">
            {tags.map((t, i) => (
              <RuiTag
                key={t}
                variant={i === 0 ? 'brand' : i === 1 ? 'success' : i === 2 ? 'warning' : 'neutral'}
                closable
                onClose={() => { setTags((prev) => prev.filter((item) => item !== t)); toast.info(`已移除标签: ${t}`); }}
              >
                {t}
              </RuiTag>
            ))}
            {tags.length < 4 ? (
              <RuiButton size="sm" variant="ghost" onClick={() => setTags(['Vision', 'ToolCall', 'KV-Cache', 'Fast'])}>
                重置标签
              </RuiButton>
            ) : null}
          </div>
        );

      case 'timeline':
        return <RuiTimeline items={TIMELINE_ITEMS} />;

      case 'breadcrumb':
        return (
          <RuiBreadcrumb
            items={BREADCRUMB_ITEMS}
            onSelect={(item) => toast.info(`导航至: ${item.label}`)}
          />
        );

      case 'dropdown':
        return (
          <RuiDropdown
            items={DROPDOWN_ITEMS}
            onSelect={(_key, item) => toast.info(`执行菜单操作: ${item.label}`)}
          >
            <RuiButton variant="secondary" icon="chevron-down">更多模型操作</RuiButton>
          </RuiDropdown>
        );

      case 'steps':
        return (
          <div className="play-stack">
            <RuiSteps current={stepIdx} items={STEP_ITEMS} />
            <div className="play-row">
              <RuiButton size="sm" variant="secondary" onClick={() => setStepIdx((i) => Math.max(0, i - 1))}>上一步</RuiButton>
              <RuiButton size="sm" onClick={() => setStepIdx((i) => Math.min(3, i + 1))}>下一步</RuiButton>
            </div>
          </div>
        );

      case 'tabs':
        return (
          <div className="play-stack">
            <RuiTabs items={DEMO_TABS} value={activeTab} onChange={(val) => { setActiveTab(val); toast.info(`已切换标签: ${val}`); }} />
            <div className="play-tab-panel">当前激活视图：<code>{activeTab}</code></div>
          </div>
        );

      case 'alert':
        return (
          <div className="play-stack">
            {showAlert ? (
              <RuiAlert
                type="info"
                closable
                title="KV-Cache 命中优化已启用"
                description="静态系统提示词已前置固定，动态时间戳已后置，显著降低每轮 Token 费用。"
                onClose={() => setShowAlert(false)}
              />
            ) : (
              <RuiButton size="sm" variant="secondary" onClick={() => setShowAlert(true)}>重新显示 Alert</RuiButton>
            )}
            <RuiAlert type="success" title="全部健康模型均在线" />
            <RuiAlert type="warning" title="SiliconFlow 延迟超过 3000ms" />
            <RuiAlert type="error" title="连接被拒绝：请检查 API Key 权限" />
          </div>
        );

      case 'drawer':
        return (
          <div className="play-row">
            <RuiButton icon="panel-left-open" onClick={() => setDrawerOpen(true)}>打开右侧抽屉</RuiButton>
            <RuiDrawer
              open={drawerOpen}
              title="模型供应商参数配置"
              onClose={() => setDrawerOpen(false)}
              footer={
                <>
                  <RuiButton variant="secondary" onClick={() => setDrawerOpen(false)}>取消</RuiButton>
                  <RuiButton icon="save" onClick={() => { setDrawerOpen(false); toast.success('抽屉配置已保存'); }}>保存</RuiButton>
                </>
              }
            >
              <div className="play-stack">
                <div><span className="play-label">供应商地址</span><RuiInput value={inputText} onChange={setInputText} /></div>
                <div><span className="play-label">超时秒数</span><RuiInputNumber value={numVal} min={5} max={60} onChange={setNumVal} /></div>
                <RuiSwitch checked={switchA} label="启用自动熔断降级" onChange={setSwitchA} />
              </div>
            </RuiDrawer>
          </div>
        );

      case 'modal':
        return (
          <div className="play-row">
            <RuiButton icon="layout-dashboard" onClick={() => setModalOpen(true)}>打开对话框</RuiButton>
            <RuiModal
              open={modalOpen}
              title="切换当前生效模型供应商"
              onClose={() => setModalOpen(false)}
              footer={
                <div style={{ display: 'flex', gap: 8 }}>
                  <RuiButton variant="secondary" onClick={() => setModalOpen(false)}>取消</RuiButton>
                  <RuiButton icon="check" onClick={() => { setModalOpen(false); toast.success('已完成供应商切换'); }}>确认切换</RuiButton>
                </div>
              }
            >
              该弹窗使用 Body 级 Portal 渲染，支持点击半透明高斯模糊遮罩或按下 Esc 键快速关闭。
            </RuiModal>
          </div>
        );

      case 'popconfirm':
        return (
          <RuiPopconfirm
            title="确认强制熔断当前模型？"
            confirmText="立即熔断"
            onConfirm={() => toast.warning('已手动触发模型熔断')}
            onCancel={() => toast.info('已取消操作')}
          >
            <RuiButton variant="danger" icon="ban">强制熔断</RuiButton>
          </RuiPopconfirm>
        );

      case 'result':
        return (
          <RuiResult
            status="success"
            title="组件库部署校验通过"
            subtitle="Vanilla TS、React TSX、Vue 3 (.vue) 与 Vue 2 (.ts) 全部严格类型检查无报错。"
            extra={
              <>
                <RuiButton icon="check" onClick={onBackToOverview}>返回总览</RuiButton>
                <RuiButton variant="secondary" onClick={() => toast.success('已重新校验')}>再次验证</RuiButton>
              </>
            }
          />
        );

      case 'toast':
        return (
          <div className="play-row">
            <RuiButton variant="secondary" icon="circle-check" onClick={() => toast.success('配置已保存并热重载生效')}>Success</RuiButton>
            <RuiButton variant="secondary" icon="info" onClick={() => toast.info('正在同步远端模型清单...')}>Info</RuiButton>
            <RuiButton variant="secondary" icon="triangle-alert" onClick={() => toast.warning('当前模型响应延迟偏高 (3820ms)')}>Warning</RuiButton>
            <RuiButton variant="danger" icon="circle-alert" onClick={() => toast.error('探测失败：API Key 校验未通过')}>Error</RuiButton>
          </div>
        );

      case 'tooltip':
        return (
          <div className="play-row">
            <RuiButton variant="soft" icon="info" tooltip="浅色毛玻璃悬浮卡片（非原生黑色提示）">悬停查看单行提示</RuiButton>
            <RuiButton variant="secondary" icon="sparkles" tooltip={'支持多行文本与视口自动防溢出定位\n同时自动接管页面原生 [title] 属性'}>悬停查看多行提示</RuiButton>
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
        <span className="crumb-current">{doc.name} {doc.zhName}</span>
      </div>

      <div className="detail-header">
        <div>
          <h1>{doc.name} <span className="detail-zh">{doc.zhName}</span></h1>
          <p>{doc.summary}</p>
        </div>
        <RuiButton variant="secondary" size="sm" icon="arrow-up" onClick={onBackToOverview}>返回总览</RuiButton>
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
          <button type="button" className="pager-btn" onClick={() => onSelectComponent(prevDoc.id)}>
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
          <button type="button" className="pager-btn pager-btn--next" onClick={() => onSelectComponent(nextDoc.id)}>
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
