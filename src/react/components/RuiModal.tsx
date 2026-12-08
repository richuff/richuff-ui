import React, { useEffect } from 'react';
import { createPortal } from 'react-dom';
import { RuiButton } from './RuiButton.js';

export interface RuiModalProps {
  open: boolean;
  title?: React.ReactNode;
  footer?: React.ReactNode;
  closeOnBackdrop?: boolean;
  children?: React.ReactNode;
  onClose?: () => void;
}

export function RuiModal({
  open,
  onClose,
  title = '',
  footer = null,
  closeOnBackdrop = true,
  children,
}: RuiModalProps): React.ReactPortal | null {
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
      className="rui-modal-backdrop"
      onMouseDown={(e) => {
        if (closeOnBackdrop && e.target === e.currentTarget) onClose?.();
      }}
    >
      <div className="rui-modal" role="dialog" aria-modal="true">
        <div className="rui-modal__header">
          <h3 className="rui-modal__title">{title}</h3>
          <RuiButton
            variant="ghost"
            size="sm"
            icon="x"
            style={{ padding: '5px' }}
            aria-label="关闭弹窗"
            onClick={() => onClose?.()}
          />
        </div>
        <div className="rui-modal__body">{children}</div>
        {footer ? <div className="rui-modal__footer">{footer}</div> : null}
      </div>
    </div>,
    document.body,
  );
}
