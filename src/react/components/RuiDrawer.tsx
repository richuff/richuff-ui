import React, { useEffect } from 'react';
import { createPortal } from 'react-dom';
import { cn } from '../../core/dom.js';
import type { DrawerPlacement } from '../../types/index.js';
import { RuiButton } from './RuiButton.js';

export interface RuiDrawerProps {
  open: boolean;
  title?: React.ReactNode;
  placement?: DrawerPlacement;
  footer?: React.ReactNode;
  closeOnBackdrop?: boolean;
  children?: React.ReactNode;
  onClose?: () => void;
}

export function RuiDrawer({
  open,
  title = '',
  placement = 'right',
  footer = null,
  closeOnBackdrop = true,
  children,
  onClose,
}: RuiDrawerProps): React.ReactPortal | null {
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent): void => {
      if (e.key === 'Escape') onClose?.();
    };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [open, onClose]);

  if (!open || typeof document === 'undefined') return null;

  return createPortal(
    <div
      className={cn('rui-drawer-backdrop', `rui-drawer-backdrop--${placement}`)}
      onMouseDown={(e) => {
        if (closeOnBackdrop && e.target === e.currentTarget) onClose?.();
      }}
    >
      <div className="rui-drawer" role="dialog" aria-modal="true">
        <div className="rui-drawer__header">
          <h3 className="rui-drawer__title">{title}</h3>
          <RuiButton
            variant="ghost"
            size="sm"
            icon="x"
            style={{ padding: 5 }}
            aria-label="关闭抽屉"
            onClick={() => onClose?.()}
          />
        </div>
        <div className="rui-drawer__body">{children}</div>
        {footer ? <div className="rui-drawer__footer">{footer}</div> : null}
      </div>
    </div>,
    document.body,
  );
}
