import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { cn, computePopperPosition, normalizeSelectOptions } from '../../core/dom.js';
import type { PopperPosition, SelectOptionInput, SelectOptionItem } from '../../types/index.js';
import { RuiIcon } from './RuiIcon.js';

export interface RuiSelectProps {
  options?: readonly SelectOptionInput[];
  value?: string;
  defaultValue?: string;
  placeholder?: string;
  searchPlaceholder?: string;
  searchable?: boolean | 'auto';
  fullWidth?: boolean;
  disabled?: boolean;
  className?: string;
  style?: React.CSSProperties;
  tooltip?: string;
  ariaLabel?: string;
  children?: React.ReactNode;
  onChange?: (value: string, item: SelectOptionItem) => void;
}

interface ChildElementProps {
  children?: React.ReactNode;
  label?: string;
  value?: string | number;
  disabled?: boolean;
}

function extractOptionsFromChildren(
  children: React.ReactNode,
  group: string | null = null,
): SelectOptionItem[] {
  const list: SelectOptionItem[] = [];
  React.Children.forEach(children, (child) => {
    if (!child || typeof child === 'boolean') return;
    if (Array.isArray(child)) {
      list.push(...extractOptionsFromChildren(child, group));
      return;
    }
    if (!React.isValidElement<ChildElementProps>(child)) return;

    if (child.type === React.Fragment) {
      list.push(...extractOptionsFromChildren(child.props.children, group));
    } else if (child.type === 'optgroup') {
      list.push(...extractOptionsFromChildren(child.props.children, child.props.label ?? ''));
    } else if (child.type === 'option') {
      const label =
        typeof child.props.children === 'string'
          ? child.props.children.trim()
          : String(child.props.value ?? '');
      const rawVal = child.props.value !== undefined ? child.props.value : label;
      list.push({
        value: String(rawVal),
        label,
        disabled: Boolean(child.props.disabled),
        group,
      });
    }
  });
  return list;
}

type RenderEntry =
  | { kind: 'group'; label: string; key: string }
  | { kind: 'option'; item: SelectOptionItem; key: string };

export function RuiSelect({
  options,
  value,
  defaultValue,
  onChange,
  placeholder = '请选择...',
  searchPlaceholder = '快速过滤...',
  searchable = 'auto',
  fullWidth = false,
  disabled = false,
  className = '',
  style,
  tooltip,
  ariaLabel,
  children,
}: RuiSelectProps): React.ReactElement {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState('');
  const [coords, setCoords] = useState<PopperPosition>({
    top: 0,
    left: 0,
    width: 210,
    dropUp: false,
  });
  const rootRef = useRef<HTMLDivElement>(null);
  const popperRef = useRef<HTMLDivElement>(null);
  const searchRef = useRef<HTMLInputElement>(null);

  const items = useMemo(
    () => (Array.isArray(options) ? normalizeSelectOptions(options) : extractOptionsFromChildren(children)),
    [options, children],
  );

  const currentValue = value ?? defaultValue ?? '';

  const selected = useMemo(
    () => items.find((i) => i.value === currentValue) ?? null,
    [items, currentValue],
  );

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return items;
    return items.filter(
      (i) =>
        i.label.toLowerCase().includes(q) ||
        i.value.toLowerCase().includes(q) ||
        Boolean(i.group && i.group.toLowerCase().includes(q)),
    );
  }, [items, query]);

  const updatePosition = useCallback(() => {
    if (!rootRef.current) return;
    setCoords(computePopperPosition(rootRef.current, { fullWidth }));
  }, [fullWidth]);

  useEffect(() => {
    if (!open) return;
    updatePosition();
    const onPointerDown = (e: MouseEvent): void => {
      const target = e.target;
      if (!(target instanceof Node)) return;
      if (
        (rootRef.current && rootRef.current.contains(target)) ||
        (popperRef.current && popperRef.current.contains(target))
      ) {
        return;
      }
      setOpen(false);
      setQuery('');
    };
    const onKeyDown = (e: KeyboardEvent): void => {
      if (e.key === 'Escape') {
        e.preventDefault();
        setOpen(false);
        setQuery('');
        rootRef.current?.querySelector('button')?.focus();
      }
    };
    const onViewport = (e: Event): void => {
      if (popperRef.current && e.target instanceof Node && popperRef.current.contains(e.target)) {
        return;
      }
      updatePosition();
    };
    document.addEventListener('mousedown', onPointerDown);
    document.addEventListener('keydown', onKeyDown);
    window.addEventListener('scroll', onViewport, true);
    window.addEventListener('resize', onViewport);
    return () => {
      document.removeEventListener('mousedown', onPointerDown);
      document.removeEventListener('keydown', onKeyDown);
      window.removeEventListener('scroll', onViewport, true);
      window.removeEventListener('resize', onViewport);
    };
  }, [open, updatePosition]);

  const showSearch = searchable === true || (searchable === 'auto' && items.length > 6);

  const entries: RenderEntry[] = [];
  let lastGroup: string | null = null;
  for (const item of filtered) {
    if (item.group && item.group !== lastGroup) {
      entries.push({ kind: 'group', label: item.group, key: `grp_${item.group}` });
      lastGroup = item.group;
    }
    entries.push({ kind: 'option', item, key: `opt_${item.group ?? ''}_${item.value}` });
  }

  const portalHost =
    typeof document !== 'undefined'
      ? ((rootRef.current?.closest('dialog[open]') as HTMLElement | null) ?? document.body)
      : null;

  const popper =
    open && portalHost
      ? createPortal(
          <div
            ref={popperRef}
            role="listbox"
            className={cn('rui-select-popper', coords.dropUp ? 'is-drop-up' : '')}
            style={{
              left: `${coords.left}px`,
              top: `${coords.top}px`,
              width: `${coords.width}px`,
              maxHeight: coords.dropUp ? `${coords.top - 8}px` : `calc(100dvh - ${coords.top + 8}px)`,
              transform: coords.dropUp ? 'translateY(-100%)' : 'none',
              transformOrigin: coords.dropUp ? 'bottom center' : 'top center',
            }}
          >
            {showSearch ? (
              <div className="rui-select-popper__search">
                <input
                  ref={searchRef}
                  type="text"
                  value={query}
                  placeholder={searchPlaceholder}
                  className="rui-input"
                  style={{ padding: '6px 10px', fontSize: '12px' }}
                  onChange={(e) => setQuery(e.target.value)}
                  onClick={(e) => e.stopPropagation()}
                />
              </div>
            ) : null}
            <div className="rui-select-popper__list">
              {entries.map((entry) => {
                if (entry.kind === 'group') {
                  return (
                    <div key={entry.key} className="rui-select-popper__group">
                      {entry.label}
                    </div>
                  );
                }
                const { item } = entry;
                const isSelected = item.value === currentValue;
                return (
                  <div
                    key={entry.key}
                    role="option"
                    aria-selected={isSelected}
                    className={cn(
                      'rui-select-popper__item',
                      isSelected ? 'is-selected' : '',
                      item.disabled ? 'is-disabled' : '',
                    )}
                    onClick={(e) => {
                      e.stopPropagation();
                      if (item.disabled) return;
                      setOpen(false);
                      setQuery('');
                      onChange?.(item.value, item);
                    }}
                  >
                    <span
                      style={{
                        overflow: 'hidden',
                        textOverflow: 'ellipsis',
                        whiteSpace: 'nowrap',
                      }}
                    >
                      {item.label}
                    </span>
                    {isSelected ? (
                      <RuiIcon
                        name="check"
                        size={13}
                        style={{ color: 'var(--rui-brand-primary)' }}
                      />
                    ) : null}
                  </div>
                );
              })}
              {filtered.length === 0 ? (
                <div className="rui-select-popper__empty">未找到匹配项</div>
              ) : null}
            </div>
          </div>,
          portalHost,
        )
      : null;

  return (
    <div
      ref={rootRef}
      className={cn('rui-select', fullWidth ? 'rui-select--full' : '', className)}
      style={style}
    >
      <button
        type="button"
        disabled={disabled}
        aria-label={ariaLabel}
        data-tooltip={tooltip || selected?.label || undefined}
        aria-haspopup="listbox"
        aria-expanded={open}
        className={cn('rui-select__trigger', open ? 'is-open' : '')}
        onClick={(e) => {
          e.stopPropagation();
          if (disabled) return;
          if (!open) updatePosition();
          setOpen((prev) => {
            const next = !prev;
            if (next) {
              setQuery('');
              setTimeout(() => searchRef.current?.focus(), 10);
            }
            return next;
          });
        }}
      >
        <span className={cn('rui-select__value', selected ? '' : 'is-placeholder')}>
          {selected ? selected.label : placeholder}
        </span>
        <RuiIcon name="chevron-down" size={14} className="rui-select__chevron" />
      </button>
      {popper}
    </div>
  );
}
