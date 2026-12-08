import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  RuiBadge,
  RuiButton,
  RuiIcon,
  RuiTooltipProvider,
  useToast,
} from '../src/react/index.js';
import {
  CATEGORIES,
  COMPONENT_CATALOG,
  type ComponentDocItem,
  type ComponentId,
} from './data/catalog.js';
import { ComponentThumbnail } from './components/ComponentThumbnail.js';
import { ComponentPlayground } from './components/ComponentPlayground.js';

type ActiveRoute = 'overview' | ComponentId;

export default function App(): React.ReactElement {
  const toast = useToast();
  const [route, setRoute] = useState<ActiveRoute>('overview');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [mobileMenuOpen, setMobileMenuOpen] = useState<boolean>(false);
  const topSearchRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent): void => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        topSearchRef.current?.focus();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const filteredCatalog = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return COMPONENT_CATALOG;
    return COMPONENT_CATALOG.filter(
      (item) =>
        item.name.toLowerCase().includes(q) ||
        item.zhName.toLowerCase().includes(q) ||
        item.summary.toLowerCase().includes(q) ||
        item.keywords.some((kw) => kw.toLowerCase().includes(q)),
    );
  }, [searchQuery]);

  const groupedOverview = useMemo(
    () =>
      CATEGORIES.map((cat) => ({
        category: cat,
        items: filteredCatalog.filter((item) => item.category === cat.id),
      })).filter((group) => group.items.length > 0),
    [filteredCatalog],
  );

  const activeDocIndex = useMemo(
    () => (route === 'overview' ? -1 : COMPONENT_CATALOG.findIndex((item) => item.id === route)),
    [route],
  );

  const activeDoc: ComponentDocItem | null =
    activeDocIndex >= 0 ? (COMPONENT_CATALOG[activeDocIndex] ?? null) : null;
  const prevDoc: ComponentDocItem | null =
    activeDocIndex > 0 ? (COMPONENT_CATALOG[activeDocIndex - 1] ?? null) : null;
  const nextDoc: ComponentDocItem | null =
    activeDocIndex >= 0 && activeDocIndex < COMPONENT_CATALOG.length - 1
      ? (COMPONENT_CATALOG[activeDocIndex + 1] ?? null)
      : null;

  const navigateTo = (nextRoute: ActiveRoute): void => {
    setRoute(nextRoute);
    setMobileMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleCopyInstall = async (): Promise<void> => {
    const cmd = 'npm install richuff-ui';
    try {
      await navigator.clipboard.writeText(cmd);
    } catch {
      // Clipboard may be restricted in non-HTTPS contexts
    }
    toast.success(`已复制安装命令: ${cmd}`);
  };

  return (
    <RuiTooltipProvider>
      <div className="docs-app">
        {/* Top Sticky Glass Navigation Bar */}
        <header className="docs-topbar">
          <div className="docs-topbar__left">
            <button
              type="button"
              className="mobile-menu-btn"
              aria-label="切换侧边目录"
              onClick={() => setMobileMenuOpen((v) => !v)}
            >
              <RuiIcon name={mobileMenuOpen ? 'x' : 'menu'} size={18} />
            </button>
            <button
              type="button"
              className="docs-brand"
              onClick={() => navigateTo('overview')}
            >
              <span className="docs-brand__logo">
                <RuiIcon name="sparkles" size={16} />
              </span>
              <span className="docs-brand__name">Richuff UI</span>
              <RuiBadge variant="brand">v1.0.0</RuiBadge>
            </button>

            <div className="docs-fw-pills">
              <span className="fw-pill fw-pill--active">React TSX</span>
              <span className="fw-pill">Vue 3</span>
              <span className="fw-pill">Vue 2</span>
              <span className="fw-pill">Vanilla TS</span>
            </div>
          </div>

          <div className="docs-topbar__right">
            <div className="docs-top-search">
              <RuiIcon name="search" size={14} className="docs-top-search__icon" />
              <input
                ref={topSearchRef}
                type="text"
                value={searchQuery}
                placeholder="Search components..."
                onChange={(e) => {
                  setSearchQuery(e.target.value);
                  if (route !== 'overview') setRoute('overview');
                }}
              />
              {searchQuery ? (
                <button
                  type="button"
                  className="docs-top-search__clear"
                  aria-label="清空搜索"
                  onClick={() => setSearchQuery('')}
                >
                  <RuiIcon name="x" size={12} />
                </button>
              ) : (
                <kbd className="docs-kbd">Ctrl K</kbd>
              )}
            </div>

            <RuiButton
              variant="ghost"
              size="sm"
              icon="terminal"
              tooltip="复制安装命令"
              onClick={() => void handleCopyInstall()}
            >
              Install
            </RuiButton>
          </div>
        </header>

        {/* Documentation Shell: Fixed 220px Sidebar + Main Canvas */}
        <div className="docs-body">
          <aside className={`docs-sidebar ${mobileMenuOpen ? 'is-open' : ''}`}>
            <div className="docs-sidebar__inner">
              <div className="sidebar-section">
                <div className="sidebar-heading">Overview</div>
                <button
                  type="button"
                  className={`sidebar-link ${route === 'overview' ? 'is-active' : ''}`}
                  onClick={() => navigateTo('overview')}
                >
                  <RuiIcon name="layout-grid" size={14} />
                  <span>Overview 组件总览</span>
                </button>
              </div>

              {CATEGORIES.map((cat) => {
                const items = COMPONENT_CATALOG.filter((c) => c.category === cat.id);
                return (
                  <div key={cat.id} className="sidebar-section">
                    <div className="sidebar-heading">
                      <span>{cat.title}</span>
                      <span className="sidebar-heading__zh">{cat.zhTitle}</span>
                    </div>
                    <div className="sidebar-list">
                      {items.map((item) => (
                        <button
                          key={item.id}
                          type="button"
                          className={`sidebar-link ${route === item.id ? 'is-active' : ''}`}
                          onClick={() => navigateTo(item.id)}
                        >
                          <span className="sidebar-link__en">{item.name}</span>
                          <span className="sidebar-link__zh">{item.zhName}</span>
                        </button>
                      ))}
                    </div>
                  </div>
                );
              })}
            </div>
          </aside>

          {mobileMenuOpen ? (
            <div
              className="docs-sidebar-mask"
              onClick={() => setMobileMenuOpen(false)}
            />
          ) : null}

          <main className="docs-main">
            <div className="docs-main__inner">
              {route === 'overview' || !activeDoc ? (
                <div className="overview-page">
                  <div className="overview-hero">
                    <div className="overview-hero__head">
                      <div>
                        <h1>Overview 组件总览</h1>
                        <p>
                          Richuff UI 商业级浅色玻璃态（Light-Glass）组件集合，基于严格 TypeScript（零{' '}
                          <code>any</code>）构建，提供 React TSX、Vue 3 (.vue)、Vue 2 (.ts) 与原生 TS/JS 一致体验。
                        </p>
                      </div>
                      <div className="overview-stat">
                        <span className="overview-stat__num">{COMPONENT_CATALOG.length}</span>
                        <span className="overview-stat__label">核心组件</span>
                      </div>
                    </div>

                    <div className="overview-search">
                      <RuiIcon name="search" size={16} className="overview-search__icon" />
                      <input
                        type="text"
                        value={searchQuery}
                        placeholder="搜索组件名称、中文名或关键词（如 Select、弹窗、Tooltip）..."
                        onChange={(e) => setSearchQuery(e.target.value)}
                      />
                      {searchQuery ? (
                        <button
                          type="button"
                          className="overview-search__clear"
                          onClick={() => setSearchQuery('')}
                        >
                          清除
                        </button>
                      ) : null}
                    </div>
                  </div>

                  {groupedOverview.length === 0 ? (
                    <div className="overview-empty">
                      <RuiIcon name="search" size={28} style={{ color: '#94a3b8' }} />
                      <p>未找到与「{searchQuery}」匹配的组件</p>
                      <RuiButton variant="secondary" size="sm" onClick={() => setSearchQuery('')}>
                        重置筛选
                      </RuiButton>
                    </div>
                  ) : (
                    groupedOverview.map(({ category, items }) => (
                      <section key={category.id} className="overview-section">
                        <div className="overview-section__header">
                          <h2>
                            {category.title} <span>{category.zhTitle}</span>
                          </h2>
                          <span className="overview-count-pill">{items.length}</span>
                        </div>

                        <div className="overview-grid">
                          {items.map((item) => (
                            <button
                              key={item.id}
                              type="button"
                              className="overview-card"
                              onClick={() => navigateTo(item.id)}
                            >
                              <div className="overview-card__header">
                                <span className="overview-card__title">
                                  {item.name} <em>{item.zhName}</em>
                                </span>
                                <RuiIcon
                                  name="chevron-right"
                                  size={14}
                                  className="overview-card__arrow"
                                />
                              </div>
                              <div className="overview-card__preview">
                                <ComponentThumbnail id={item.id} />
                              </div>
                            </button>
                          ))}
                        </div>
                      </section>
                    ))
                  )}
                </div>
              ) : (
                <ComponentPlayground
                  doc={activeDoc}
                  prevDoc={prevDoc}
                  nextDoc={nextDoc}
                  onSelectComponent={(id) => navigateTo(id)}
                  onBackToOverview={() => navigateTo('overview')}
                />
              )}
            </div>
          </main>
        </div>
      </div>
    </RuiTooltipProvider>
  );
}
