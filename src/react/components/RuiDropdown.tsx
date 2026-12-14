import React, { useLayoutEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { cn, computePopperPosition } from '../../core/dom.js';
import type { DropdownItemData, PopperPosition } from '../../types/index.js';
import { RuiIcon } from './RuiIcon.js';

export interface RuiDropdownProps {
  items: readonly DropdownItemData[];
  children: React.ReactNode;
  className?: string;
  onSelect?: (key: string, item: DropdownItemData) => void;
}

export function RuiDropdown({
  items,
  children,
  className = '',
  onSelect,
}: RuiDropdownProps): React.ReactElement {
  const [open, setOpen] = useState(false);
  const [pos, setPos] = useState<PopperPosition>({ top: 0, left: 0, width: 168, dropUp: false });
  const triggerRef = useRef<HTMLDivElement>(null);
  const menuRef = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const button = triggerRef.current?.querySelector('button[aria-haspopup="menu"]');
    button?.setAttribute('aria-expanded', String(open));
    if (!open) return;
    const position = () => {
      if (triggerRef.current) setPos(computePopperPosition(triggerRef.current, { minWidth: 168 }));
    };
    position();
    const close = () => setOpen(false);
    const onPointer = (e: MouseEvent): void => {
      const t = e.target;
      if (!(t instanceof Node)) return;
      if (triggerRef.current?.contains(t) || menuRef.current?.contains(t)) return;
      setOpen(false);
    };
    const onKey = (e: KeyboardEvent): void => {
      if (e.key === 'Escape') {
        close();
        if (button instanceof HTMLElement) button.focus({ preventScroll: true });
      }
    };
    window.addEventListener('resize', position);
    window.addEventListener('scroll', close);
    document.addEventListener('pointerdown', onPointer);
    document.addEventListener('keydown', onKey);
    return () => {
      window.removeEventListener('resize', position);
      window.removeEventListener('scroll', close);
      document.removeEventListener('pointerdown', onPointer);
      document.removeEventListener('keydown', onKey);
    };
  }, [open]);

  return (
    <div ref={triggerRef} className={cn('rui-dropdown', className)}>
      <div
        onClick={(e) => {
          e.stopPropagation();
          if (!open && triggerRef.current) {
            setPos(computePopperPosition(triggerRef.current, { minWidth: 168 }));
          }
          setOpen((v) => !v);
        }}
      >
        {children}
      </div>
      {open && typeof document !== 'undefined'
        ? createPortal(
            <div
              ref={menuRef}
              role="menu"
              className={cn('rui-dropdown-menu', pos.dropUp ? 'is-drop-up' : '')}
              style={{
                left: `${pos.left}px`,
                top: `${pos.top}px`,
                transform: pos.dropUp ? 'translateY(-100%)' : 'none',
              }}
            >
              {items.map((item) => (
                <React.Fragment key={item.key}>
                  {item.divided ? <div className="rui-dropdown-menu__divider" /> : null}
                  <button
                    type="button"
                    disabled={Boolean(item.disabled)}
                    className={cn('rui-dropdown-menu__item', item.danger ? 'is-danger' : '')}
                    onClick={() => {
                      if (item.disabled) return;
                      setOpen(false);
                      onSelect?.(item.key, item);
                    }}
                  >
                    {item.icon ? <RuiIcon name={item.icon} size={14} /> : null}
                    <span>{item.label}</span>
                  </button>
                </React.Fragment>
              ))}
            </div>,
            document.body,
          )
        : null}
    </div>
  );
}
