import React, { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { cn, computePopperPosition } from '../../core/dom.js';
import type { PopperPosition } from '../../types/index.js';
import { RuiButton } from './RuiButton.js';
import { RuiIcon } from './RuiIcon.js';

export interface RuiPopconfirmProps {
  title: string;
  confirmText?: string;
  cancelText?: string;
  children: React.ReactNode;
  className?: string;
  onConfirm?: () => void;
  onCancel?: () => void;
}

export function RuiPopconfirm({
  title,
  confirmText = '确定',
  cancelText = '取消',
  children,
  className = '',
  onConfirm,
  onCancel,
}: RuiPopconfirmProps): React.ReactElement {
  const [open, setOpen] = useState(false);
  const [pos, setPos] = useState<PopperPosition>({ top: 0, left: 0, width: 248, dropUp: false });
  const triggerRef = useRef<HTMLDivElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    if (triggerRef.current) {
      setPos(computePopperPosition(triggerRef.current, { minWidth: 248, maxPopperHeight: 140 }));
    }
    const onPointer = (e: MouseEvent): void => {
      const t = e.target;
      if (!(t instanceof Node)) return;
      if (triggerRef.current?.contains(t) || panelRef.current?.contains(t)) return;
      setOpen(false);
    };
    document.addEventListener('mousedown', onPointer);
    return () => document.removeEventListener('mousedown', onPointer);
  }, [open]);

  return (
    <div ref={triggerRef} className={cn('rui-popconfirm', className)}>
      <div
        onClick={(e) => {
          e.stopPropagation();
          if (!open && triggerRef.current) {
            setPos(computePopperPosition(triggerRef.current, { minWidth: 248, maxPopperHeight: 140 }));
          }
          setOpen((v) => !v);
        }}
      >
        {children}
      </div>
      {open && typeof document !== 'undefined'
        ? createPortal(
            <div
              ref={panelRef}
              className={cn('rui-popconfirm-panel', pos.dropUp ? 'is-drop-up' : '')}
              style={{
                left: `${pos.left}px`,
                top: `${pos.top}px`,
                transform: pos.dropUp ? 'translateY(-100%)' : 'none',
              }}
            >
              <div className="rui-popconfirm-panel__head">
                <RuiIcon name="triangle-alert" size={15} style={{ color: '#f59e0b', marginTop: 2 }} />
                <span>{title}</span>
              </div>
              <div className="rui-popconfirm-panel__actions">
                <RuiButton
                  variant="secondary"
                  size="sm"
                  onClick={() => {
                    setOpen(false);
                    onCancel?.();
                  }}
                >
                  {cancelText}
                </RuiButton>
                <RuiButton
                  variant="primary"
                  size="sm"
                  onClick={() => {
                    setOpen(false);
                    onConfirm?.();
                  }}
                >
                  {confirmText}
                </RuiButton>
              </div>
            </div>,
            document.body,
          )
        : null}
    </div>
  );
}
