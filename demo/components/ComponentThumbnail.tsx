import React from 'react';
import { RuiIcon } from '../../src/react/index.js';
import type { ComponentId } from '../data/catalog.js';

export interface ComponentThumbnailProps {
  id: ComponentId;
}

/**
 * Minimalist miniature UI illustration / wireframe preview for all 42 Overview cards.
 */
export function ComponentThumbnail({ id }: ComponentThumbnailProps): React.ReactElement {
  switch (id) {
    case 'button':
      return (
        <div className="thumb-stage thumb-row">
          <span className="mini-btn mini-btn--primary">Primary</span>
          <span className="mini-btn mini-btn--secondary">Cancel</span>
          <span className="mini-btn mini-btn--soft">
            <RuiIcon name="zap" size={11} />
          </span>
        </div>
      );

    case 'icon':
      return (
        <div className="thumb-stage thumb-icon-grid">
          {(['sparkles', 'zap', 'shield-check', 'layers', 'settings', 'cpu'] as const).map((name) => (
            <span key={name} className="mini-icon-box">
              <RuiIcon name={name} size={14} />
            </span>
          ))}
        </div>
      );

    case 'link':
      return (
        <div className="thumb-stage thumb-col" style={{ gap: 8 }}>
          <span style={{ color: '#4f46e5', fontSize: 12, fontWeight: 600, textDecoration: 'underline', textUnderlineOffset: 3 }}>
            Documentation →
          </span>
          <div className="thumb-row" style={{ gap: 10 }}>
            <span style={{ color: '#059669', fontSize: 11, fontWeight: 600 }}>Success</span>
            <span style={{ color: '#e11d48', fontSize: 11, fontWeight: 600 }}>Danger</span>
          </div>
        </div>
      );

    case 'divider':
      return (
        <div className="thumb-stage thumb-col" style={{ width: '100%', maxWidth: 164, gap: 10 }}>
          <span className="mini-bar" style={{ width: '72%' }} />
          <div style={{ display: 'flex', alignItems: 'center', width: '100%', gap: 6 }}>
            <span style={{ flex: 1, borderTop: '1px dashed #cbd5e1' }} />
            <span style={{ fontSize: 10, color: '#64748b', fontWeight: 600 }}>Section</span>
            <span style={{ flex: 1, borderTop: '1px dashed #cbd5e1' }} />
          </div>
          <span className="mini-bar" style={{ width: '58%' }} />
        </div>
      );

    case 'space':
      return (
        <div className="thumb-stage thumb-row" style={{ gap: 8 }}>
          <span className="mini-space-block" />
          <span className="mini-space-gap" />
          <span className="mini-space-block" />
          <span className="mini-space-gap" />
          <span className="mini-space-block" />
        </div>
      );

    case 'input':
      return (
        <div className="thumb-stage thumb-col" style={{ width: '100%', maxWidth: 168 }}>
          <div className="mini-input mini-input--focus">
            <span>https://api.</span>
            <span className="mini-caret" />
          </div>
          <div className="mini-input">
            <span className="mini-placeholder">Search keywords...</span>
          </div>
        </div>
      );

    case 'input-number':
      return (
        <div className="thumb-stage">
          <div className="mini-num-box">
            <span className="mini-num-btn">−</span>
            <span className="mini-num-val">15</span>
            <span className="mini-num-btn">+</span>
          </div>
        </div>
      );

    case 'checkbox':
      return (
        <div className="thumb-stage thumb-col" style={{ alignItems: 'flex-start', gap: 8 }}>
          <div className="thumb-row" style={{ gap: 8 }}>
            <span className="mini-check mini-check--on">
              <RuiIcon name="check" size={10} strokeWidth={2.6} />
            </span>
            <span className="mini-bar mini-bar--dark" style={{ width: 68 }} />
          </div>
          <div className="thumb-row" style={{ gap: 8 }}>
            <span className="mini-check" />
            <span className="mini-bar" style={{ width: 54 }} />
          </div>
        </div>
      );

    case 'radio':
      return (
        <div className="thumb-stage thumb-col" style={{ alignItems: 'flex-start', gap: 8 }}>
          <div className="thumb-row" style={{ gap: 8 }}>
            <span className="mini-radio mini-radio--on">
              <span className="mini-radio__dot" />
            </span>
            <span className="mini-bar mini-bar--dark" style={{ width: 64 }} />
          </div>
          <div className="thumb-row" style={{ gap: 8 }}>
            <span className="mini-radio" />
            <span className="mini-bar" style={{ width: 50 }} />
          </div>
        </div>
      );

    case 'switch':
      return (
        <div className="thumb-stage thumb-row" style={{ gap: 14 }}>
          <span className="mini-switch mini-switch--on">
            <span className="mini-switch__thumb" />
          </span>
          <span className="mini-switch">
            <span className="mini-switch__thumb" />
          </span>
        </div>
      );

    case 'select':
      return (
        <div className="thumb-stage thumb-col" style={{ width: '100%', maxWidth: 164, gap: 5 }}>
          <div className="mini-select-trigger">
            <span>gemini-3.5-flash</span>
            <RuiIcon name="chevron-down" size={11} />
          </div>
          <div className="mini-select-menu">
            <div className="mini-select-opt is-active">
              <span>gemini-3.5-flash</span>
              <RuiIcon name="check" size={10} />
            </div>
            <div className="mini-select-opt">
              <span>deepseek-v4</span>
            </div>
          </div>
        </div>
      );

    case 'slider':
      return (
        <div className="thumb-stage" style={{ width: '100%', maxWidth: 162 }}>
          <div className="mini-slider-track">
            <div className="mini-slider-fill" style={{ width: '66%' }} />
            <span className="mini-slider-thumb" style={{ left: '66%' }} />
          </div>
        </div>
      );

    case 'rate':
      return (
        <div className="thumb-stage thumb-row" style={{ gap: 4 }}>
          {[1, 2, 3, 4, 5].map((n) => (
            <RuiIcon
              key={n}
              name="star"
              size={15}
              style={{
                color: n <= 4 ? '#f59e0b' : '#cbd5e1',
                fill: n <= 4 ? '#f59e0b' : 'none',
              }}
            />
          ))}
        </div>
      );

    case 'date-picker':
      return (
        <div className="thumb-stage" style={{ width: '100%', maxWidth: 164 }}>
          <div className="mini-input" style={{ justifyContent: 'space-between' }}>
            <span style={{ display: 'inline-flex', alignItems: 'center', gap: 5 }}>
              <RuiIcon name="clock" size={11} style={{ color: '#4f46e5' }} />
              <span>2026-12-08</span>
            </span>
          </div>
        </div>
      );

    case 'upload':
      return (
        <div className="thumb-stage" style={{ width: '100%', maxWidth: 162 }}>
          <div className="mini-upload-box">
            <RuiIcon name="cloud-upload" size={16} style={{ color: '#4f46e5' }} />
            <span>Drop files here</span>
          </div>
        </div>
      );

    case 'avatar':
      return (
        <div className="thumb-stage thumb-row" style={{ gap: 8 }}>
          <span className="mini-avatar">RU</span>
          <span className="mini-avatar mini-avatar--sq">
            <RuiIcon name="bot" size={13} />
          </span>
          <span className="mini-avatar mini-avatar--sm">AI</span>
        </div>
      );

    case 'badge':
      return (
        <div className="thumb-stage thumb-col">
          <div className="thumb-row">
            <span className="mini-badge mini-badge--success">
              <span className="mini-dot mini-dot--live" />
              Healthy
            </span>
            <span className="mini-badge mini-badge--brand">v1.0</span>
          </div>
          <div className="thumb-row">
            <span className="mini-badge mini-badge--warn">
              <span className="mini-dot mini-dot--warn" />
              Warn
            </span>
            <span className="mini-badge mini-badge--danger">
              <span className="mini-dot mini-dot--err" />
              Tripped
            </span>
          </div>
        </div>
      );

    case 'card':
      return (
        <div className="thumb-stage">
          <div className="mini-card">
            <div className="mini-card__head">
              <span className="mini-bar mini-bar--brand" style={{ width: 52 }} />
              <span className="mini-pill-dot" />
            </div>
            <div className="mini-card__body">
              <span className="mini-bar" style={{ width: '92%' }} />
              <span className="mini-bar" style={{ width: '68%' }} />
            </div>
          </div>
        </div>
      );

    case 'collapse':
      return (
        <div className="thumb-stage" style={{ width: '100%', maxWidth: 164 }}>
          <div className="mini-card" style={{ width: '100%' }}>
            <div className="mini-card__head">
              <span className="mini-bar mini-bar--dark" style={{ width: 64 }} />
              <RuiIcon name="chevron-up" size={11} style={{ color: '#4f46e5' }} />
            </div>
            <div className="mini-card__body" style={{ padding: '7px 10px' }}>
              <span className="mini-bar" style={{ width: '88%' }} />
            </div>
            <div className="mini-card__head" style={{ borderTop: '1px solid rgba(15,23,42,0.06)', borderBottom: 'none' }}>
              <span className="mini-bar" style={{ width: 52 }} />
              <RuiIcon name="chevron-down" size={11} style={{ color: '#94a3b8' }} />
            </div>
          </div>
        </div>
      );

    case 'descriptions':
      return (
        <div className="thumb-stage" style={{ width: '100%', maxWidth: 166 }}>
          <div className="mini-desc-grid">
            <div className="mini-desc-cell">
              <span className="mini-bar" style={{ width: 26 }} />
              <span className="mini-bar mini-bar--dark" style={{ width: 46 }} />
            </div>
            <div className="mini-desc-cell">
              <span className="mini-bar" style={{ width: 32 }} />
              <span className="mini-bar mini-bar--brand" style={{ width: 42 }} />
            </div>
          </div>
        </div>
      );

    case 'empty':
      return (
        <div className="thumb-stage thumb-col" style={{ gap: 6 }}>
          <RuiIcon name="inbox" size={22} style={{ color: '#94a3b8' }} />
          <span className="mini-bar" style={{ width: 66 }} />
        </div>
      );

    case 'pagination':
      return (
        <div className="thumb-stage thumb-row" style={{ gap: 4 }}>
          <span className="mini-page">‹</span>
          <span className="mini-page is-active">1</span>
          <span className="mini-page">2</span>
          <span className="mini-page">3</span>
          <span className="mini-page">›</span>
        </div>
      );

    case 'progress':
      return (
        <div className="thumb-stage thumb-col" style={{ width: '100%', maxWidth: 160, gap: 9 }}>
          <div className="mini-prog-track"><div className="mini-prog-fill" style={{ width: '74%', background: '#4f46e5' }} /></div>
          <div className="mini-prog-track"><div className="mini-prog-fill" style={{ width: '92%', background: '#10b981' }} /></div>
        </div>
      );

    case 'skeleton':
      return (
        <div className="thumb-stage">
          <div className="mini-skel-wrap">
            <div className="mini-skel-row">
              <span className="mini-skel-circle" />
              <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: 5 }}>
                <span className="mini-skel-bar" style={{ width: '65%' }} />
                <span className="mini-skel-bar" style={{ width: '42%' }} />
              </div>
            </div>
            <span className="mini-skel-bar" style={{ width: '100%' }} />
            <span className="mini-skel-bar" style={{ width: '76%' }} />
          </div>
        </div>
      );

    case 'statistic':
      return (
        <div className="thumb-stage">
          <div className="mini-stat-card">
            <span className="mini-bar" style={{ width: 46 }} />
            <div className="mini-stat-val">148<span>ms</span></div>
            <span className="mini-stat-trend">↓ 18.4%</span>
          </div>
        </div>
      );

    case 'line-chart':
      return (
        <div className="thumb-stage" style={{ width: '100%', maxWidth: 170 }}>
          <svg viewBox="0 0 170 72" style={{ width: '100%', height: 'auto', display: 'block' }}>
            <defs>
              <linearGradient id="thumb-line-fill" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#4f46e5" stopOpacity="0.22" />
                <stop offset="100%" stopColor="#4f46e5" stopOpacity="0.01" />
              </linearGradient>
            </defs>
            <path d="M8 56 L38 44 L68 48 L98 26 L128 34 L162 14 L162 66 L8 66 Z" fill="url(#thumb-line-fill)" />
            <path d="M8 56 L38 44 L68 48 L98 26 L128 34 L162 14" fill="none" stroke="#4f46e5" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
            <circle cx="98" cy="26" r="3" fill="#ffffff" stroke="#4f46e5" strokeWidth="2" />
          </svg>
        </div>
      );

    case 'bar-chart':
      return (
        <div className="thumb-stage" style={{ width: '100%', maxWidth: 170 }}>
          <div style={{ display: 'flex', alignItems: 'flex-end', gap: 8, height: 64, width: '100%', padding: '0 6px' }}>
            {[46, 64, 52, 34, 24].map((height, index) => (
              <div key={index} style={{ flex: 1, display: 'flex', alignItems: 'flex-end', gap: 2 }}>
                <span style={{ flex: 1, height, borderRadius: '4px 4px 2px 2px', background: 'linear-gradient(180deg, #4f46e5 0%, #818cf8 100%)' }} />
                <span style={{ flex: 1, height: Math.max(12, height * 0.44), borderRadius: '4px 4px 2px 2px', background: 'linear-gradient(180deg, #10b981 0%, #6ee7b7 100%)' }} />
              </div>
            ))}
          </div>
        </div>
      );

    case 'pie-chart':
      return (
        <div className="thumb-stage">
          <div
            style={{
              width: 62,
              height: 62,
              borderRadius: '50%',
              background: 'conic-gradient(#4f46e5 0 46%, #10b981 46% 74%, #f59e0b 74% 89%, #e11d48 89% 100%)',
              WebkitMask: 'radial-gradient(circle, transparent 0 17px, #000 17.5px)',
              mask: 'radial-gradient(circle, transparent 0 17px, #000 17.5px)',
            }}
          />
        </div>
      );

    case 'table':
      return (
        <div className="thumb-stage" style={{ width: '100%', maxWidth: 168 }}>
          <div className="mini-table">
            <div className="mini-table-row mini-table-head">
              <span className="mini-bar mini-bar--dark" style={{ width: 32 }} />
              <span className="mini-bar mini-bar--dark" style={{ width: 28 }} />
              <span className="mini-bar mini-bar--dark" style={{ width: 24 }} />
            </div>
            <div className="mini-table-row">
              <span className="mini-bar" style={{ width: 38 }} />
              <span className="mini-bar mini-bar--brand" style={{ width: 26 }} />
              <span className="mini-pill-dot" />
            </div>
            <div className="mini-table-row">
              <span className="mini-bar" style={{ width: 34 }} />
              <span className="mini-bar" style={{ width: 24 }} />
              <span className="mini-pill-dot" style={{ background: '#f59e0b' }} />
            </div>
          </div>
        </div>
      );

    case 'tag':
      return (
        <div className="thumb-stage thumb-row" style={{ gap: 6 }}>
          <span className="mini-tag mini-tag--brand">Vision ×</span>
          <span className="mini-tag mini-tag--success">Fast ×</span>
        </div>
      );

    case 'timeline':
      return (
        <div className="thumb-stage thumb-col" style={{ alignItems: 'flex-start', gap: 9 }}>
          <div className="thumb-row" style={{ gap: 8 }}>
            <span className="mini-dot mini-dot--live" />
            <span className="mini-bar mini-bar--dark" style={{ width: 82 }} />
          </div>
          <div className="thumb-row" style={{ gap: 8 }}>
            <span className="mini-dot mini-dot--warn" />
            <span className="mini-bar" style={{ width: 66 }} />
          </div>
          <div className="thumb-row" style={{ gap: 8 }}>
            <span className="mini-dot" style={{ background: '#4f46e5' }} />
            <span className="mini-bar" style={{ width: 74 }} />
          </div>
        </div>
      );

    case 'breadcrumb':
      return (
        <div className="thumb-stage thumb-row" style={{ gap: 5, fontSize: 11 }}>
          <span style={{ color: '#94a3b8' }}>Home</span>
          <span style={{ color: '#cbd5e1' }}>/</span>
          <span style={{ color: '#94a3b8' }}>Models</span>
          <span style={{ color: '#cbd5e1' }}>/</span>
          <span style={{ color: '#0f172a', fontWeight: 600 }}>Detail</span>
        </div>
      );

    case 'dropdown':
      return (
        <div className="thumb-stage thumb-col" style={{ gap: 5, width: 146 }}>
          <span className="mini-btn mini-btn--secondary" style={{ gap: 4 }}>
            Actions <RuiIcon name="chevron-down" size={10} />
          </span>
          <div className="mini-select-menu">
            <div className="mini-select-opt is-active"><span>Probe</span></div>
            <div className="mini-select-opt"><span style={{ color: '#e11d48' }}>Trip</span></div>
          </div>
        </div>
      );

    case 'steps':
      return (
        <div className="thumb-stage thumb-row" style={{ gap: 6 }}>
          <span className="mini-step-circle is-done"><RuiIcon name="check" size={10} /></span>
          <span style={{ width: 20, height: 1.5, background: '#10b981' }} />
          <span className="mini-step-circle is-active">2</span>
          <span style={{ width: 20, height: 1.5, background: '#cbd5e1' }} />
          <span className="mini-step-circle">3</span>
        </div>
      );

    case 'tabs':
      return (
        <div className="thumb-stage">
          <div className="mini-tabs">
            <span className="mini-tab is-active">React</span>
            <span className="mini-tab">Vue 3</span>
            <span className="mini-tab">JS</span>
          </div>
        </div>
      );

    case 'alert':
      return (
        <div className="thumb-stage" style={{ width: '100%', maxWidth: 168 }}>
          <div className="mini-alert-box">
            <RuiIcon name="info" size={13} style={{ color: '#4f46e5' }} />
            <div style={{ display: 'flex', flexDirection: 'column', gap: 4, flex: 1 }}>
              <span className="mini-bar mini-bar--brand" style={{ width: '68%' }} />
              <span className="mini-bar" style={{ width: '92%', background: '#c7d2fe' }} />
            </div>
          </div>
        </div>
      );

    case 'drawer':
      return (
        <div className="thumb-stage">
          <div className="mini-drawer-frame">
            <div className="mini-drawer-panel">
              <span className="mini-bar mini-bar--dark" style={{ width: 34 }} />
              <span className="mini-bar" style={{ width: '90%' }} />
              <span className="mini-bar" style={{ width: '68%' }} />
            </div>
          </div>
        </div>
      );

    case 'modal':
      return (
        <div className="thumb-stage">
          <div className="mini-modal-backdrop">
            <div className="mini-modal">
              <div className="mini-modal__head">
                <span className="mini-bar mini-bar--dark" style={{ width: 46 }} />
                <RuiIcon name="x" size={10} />
              </div>
              <div className="mini-modal__body">
                <span className="mini-bar" style={{ width: '88%' }} />
                <span className="mini-bar" style={{ width: '62%' }} />
              </div>
              <div className="mini-modal__foot">
                <span className="mini-btn-xs mini-btn-xs--ghost" />
                <span className="mini-btn-xs mini-btn-xs--primary" />
              </div>
            </div>
          </div>
        </div>
      );

    case 'popconfirm':
      return (
        <div className="thumb-stage thumb-col" style={{ gap: 5 }}>
          <div className="mini-popconfirm">
            <div className="thumb-row" style={{ gap: 5 }}>
              <RuiIcon name="triangle-alert" size={11} style={{ color: '#f59e0b' }} />
              <span className="mini-bar mini-bar--dark" style={{ width: 58 }} />
            </div>
            <div className="thumb-row" style={{ justifyContent: 'flex-end', width: '100%', gap: 4 }}>
              <span className="mini-btn-xs mini-btn-xs--ghost" />
              <span className="mini-btn-xs mini-btn-xs--primary" />
            </div>
          </div>
        </div>
      );

    case 'result':
      return (
        <div className="thumb-stage thumb-col" style={{ gap: 6 }}>
          <span className="mini-result-icon">
            <RuiIcon name="circle-check" size={16} />
          </span>
          <span className="mini-bar mini-bar--dark" style={{ width: 64 }} />
          <span className="mini-bar" style={{ width: 92 }} />
        </div>
      );

    case 'toast':
      return (
        <div className="thumb-stage">
          <div className="mini-toast">
            <span className="mini-toast__bar" />
            <RuiIcon name="circle-check" size={13} style={{ color: '#10b981' }} />
            <div className="mini-toast__lines">
              <span className="mini-bar mini-bar--dark" style={{ width: 78 }} />
              <span className="mini-bar" style={{ width: 52 }} />
            </div>
          </div>
        </div>
      );

    case 'tooltip':
      return (
        <div className="thumb-stage thumb-col" style={{ gap: 6 }}>
          <div className="mini-tooltip">Light-Glass Tip</div>
          <span className="mini-btn mini-btn--secondary">Hover me</span>
        </div>
      );
  }
}
