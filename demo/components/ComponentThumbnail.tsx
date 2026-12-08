import React from 'react';
import { RuiIcon } from '../../src/react/index.js';
import type { ComponentId } from '../data/catalog.js';

export interface ComponentThumbnailProps {
  id: ComponentId;
}

/**
 * Minimalist miniature UI illustration / wireframe preview for each Overview card.
 * Inspired by Element Plus Component Overview with Richuff UI's light-glass palette.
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
  }
}
