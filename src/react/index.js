import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { cn, computePopperPosition, normalizeSelectOptions } from '../core/dom.js';
import { initTooltip } from '../core/tooltip.js';
import { toast } from '../core/toast.js';
import { LUCIDE_ICONS, resolveIconName } from '../icons/lucideRegistry.js';

export { toast, initTooltip };

const h = React.createElement;

export function RuiIcon({
  name = 'sparkles',
  size = '1.08em',
  strokeWidth = 1.75,
  spin = false,
  title,
  className = '',
  style,
  ...rest
}) {
  const iconKey = resolveIconName(name);
  const nodes = LUCIDE_ICONS[iconKey] || [];
  return h(
    'svg',
    {
      xmlns: 'http://www.w3.org/2000/svg',
      viewBox: '0 0 24 24',
      width: size,
      height: size,
      fill: 'none',
      stroke: 'currentColor',
      strokeWidth,
      strokeLinecap: 'round',
      strokeLinejoin: 'round',
      'aria-hidden': title ? undefined : 'true',
      className: cn('rui-icon', spin ? 'rui-spin' : '', className),
      style,
      ...rest,
    },
    title ? h('title', { key: 'title' }, title) : null,
    ...nodes.map(([tag, attrs], idx) => h(tag, { ...attrs, key: idx })),
  );
}

export function RuiButton({
  variant = 'primary',
  size = 'md',
  icon = '',
  loading = false,
  disabled = false,
  tooltip,
  className = '',
  type = 'button',
  children,
  ...rest
}) {
  return h(
    'button',
    {
      type,
      disabled: Boolean(disabled || loading),
      'data-tooltip': tooltip || undefined,
      className: cn('rui-btn', `rui-btn--${variant}`, `rui-btn--${size}`, className),
      ...rest,
    },
    loading
      ? h(RuiIcon, { name: 'loader-circle', size: 14, spin: true })
      : icon
        ? h(RuiIcon, { name: icon, size: 14 })
        : null,
    children,
  );
}

export function RuiCard({
  title,
  extra,
  variant = 'default',
  interactive = false,
  className = '',
  children,
  ...rest
}) {
  const variantClass = variant === 'soft' ? 'rui-card--soft' : variant === 'recessed' ? 'rui-card--recessed' : '';
  return h(
    'div',
    { className: cn('rui-card', variantClass, interactive ? 'rui-card--interactive' : '', className), ...rest },
    (title || extra)
      ? h(
          'div',
          { className: 'rui-card__header' },
          title ? h('h3', { className: 'rui-card__title' }, title) : h('span'),
          extra || null,
        )
      : null,
    h('div', { className: 'rui-card__body' }, children),
  );
}

export function RuiStatusDot({ status = 'live', className = '', ...rest }) {
  return h('span', { className: cn('rui-status-dot', `rui-status-dot--${status}`, className), ...rest });
}

export function RuiBadge({ variant = 'neutral', dotStatus = '', className = '', children, ...rest }) {
  return h(
    'span',
    { className: cn('rui-badge', `rui-badge--${variant}`, className), ...rest },
    dotStatus ? h(RuiStatusDot, { status: dotStatus }) : null,
    children,
  );
}

export function RuiInput({
  value,
  onChange,
  textarea = false,
  rows = 3,
  className = '',
  ...rest
}) {
  const handleChange = (e) => {
    if (typeof onChange === 'function') onChange(e.target.value, e);
  };
  return h(textarea ? 'textarea' : 'input', {
    className: cn(textarea ? 'rui-textarea' : 'rui-input', className),
    rows: textarea ? rows : undefined,
    value,
    onChange: handleChange,
    ...rest,
  });
}

export function RuiSwitch({
  checked = false,
  onChange,
  label = '',
  disabled = false,
  className = '',
}) {
  return h(
    'label',
    { className: cn('rui-switch', disabled ? 'rui-switch--disabled' : '', className) },
    h(
      'button',
      {
        type: 'button',
        role: 'switch',
        'aria-checked': String(Boolean(checked)),
        disabled: Boolean(disabled),
        className: cn('rui-switch__track', checked ? 'is-checked' : ''),
        onClick: () => {
          if (!disabled && typeof onChange === 'function') onChange(!checked);
        },
      },
      h('span', { className: 'rui-switch__thumb' }),
    ),
    label ? h('span', null, label) : null,
  );
}

export function RuiTabs({ items = [], value, onChange, className = '' }) {
  return h(
    'div',
    { className: cn('rui-tabs', className), role: 'tablist' },
    items.map((item) => {
      const val = typeof item === 'string' ? item : item.value;
      const label = typeof item === 'string' ? item : item.label;
      const active = val === value;
      return h(
        'button',
        {
          key: val,
          type: 'button',
          role: 'tab',
          'aria-selected': String(active),
          className: cn('rui-tab', active ? 'is-active' : ''),
          onClick: () => {
            if (val !== value && typeof onChange === 'function') onChange(val);
          },
        },
        item?.icon ? h(RuiIcon, { name: item.icon, size: 13 }) : null,
        h('span', null, label),
      );
    }),
  );
}

function extractOptionsFromChildren(children, group = null) {
  const list = [];
  React.Children.forEach(children, (child) => {
    if (!child || typeof child === 'boolean') return;
    if (Array.isArray(child)) {
      list.push(...extractOptionsFromChildren(child, group));
    } else if (React.isValidElement(child)) {
      if (child.type === React.Fragment) {
        list.push(...extractOptionsFromChildren(child.props?.children, group));
      } else if (child.type === 'optgroup') {
        list.push(...extractOptionsFromChildren(child.props?.children, child.props?.label || ''));
      } else if (child.type === 'option') {
        const label = typeof child.props?.children === 'string'
          ? child.props.children.trim()
          : String(child.props?.value ?? '');
        const rawVal = child.props?.value !== undefined ? child.props.value : label;
        list.push({
          value: rawVal == null ? '' : String(rawVal),
          label,
          disabled: Boolean(child.props?.disabled),
          group,
        });
      }
    }
  });
  return list;
}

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
  children,
}) {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState('');
  const [coords, setCoords] = useState({ top: 0, left: 0, width: 210, dropUp: false });
  const rootRef = useRef(null);
  const popperRef = useRef(null);
  const searchRef = useRef(null);

  const items = useMemo(() => {
    if (Array.isArray(options)) return normalizeSelectOptions(options);
    return extractOptionsFromChildren(children);
  }, [options, children]);

  const currentValue = value !== undefined && value !== null
    ? String(value)
    : (defaultValue !== undefined && defaultValue !== null ? String(defaultValue) : '');

  const selected = useMemo(
    () => items.find((i) => i.value === currentValue) || null,
    [items, currentValue],
  );

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return items;
    return items.filter(
      (i) =>
        i.label.toLowerCase().includes(q) ||
        i.value.toLowerCase().includes(q) ||
        (i.group && i.group.toLowerCase().includes(q)),
    );
  }, [items, query]);

  const updatePosition = useCallback(() => {
    if (!rootRef.current) return;
    setCoords(computePopperPosition(rootRef.current, { fullWidth }));
  }, [fullWidth]);

  useEffect(() => {
    if (!open) return;
    updatePosition();
    const onPointerDown = (e) => {
      if (
        (rootRef.current && rootRef.current.contains(e.target)) ||
        (popperRef.current && popperRef.current.contains(e.target))
      ) return;
      setOpen(false);
      setQuery('');
    };
    const onKeyDown = (e) => {
      if (e.key === 'Escape') {
        setOpen(false);
        setQuery('');
      }
    };
    const onViewport = (e) => {
      if (popperRef.current && e.target instanceof Node && popperRef.current.contains(e.target)) return;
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

  const entries = [];
  let lastGroup = null;
  for (const item of filtered) {
    if (item.group && item.group !== lastGroup) {
      entries.push({ kind: 'group', label: item.group, key: `grp_${item.group}` });
      lastGroup = item.group;
    }
    entries.push({ kind: 'option', item, key: `opt_${item.group || ''}_${item.value}` });
  }

  const popper = open && typeof document !== 'undefined'
    ? createPortal(
        h(
          'div',
          {
            ref: popperRef,
            role: 'listbox',
            className: 'rui-select-popper',
            style: {
              left: `${coords.left}px`,
              top: `${coords.top}px`,
              width: `${coords.width}px`,
              transform: coords.dropUp ? 'translateY(-100%)' : 'none',
              transformOrigin: coords.dropUp ? 'bottom center' : 'top center',
            },
          },
          showSearch
            ? h(
                'div',
                { className: 'rui-select-popper__search' },
                h('input', {
                  ref: searchRef,
                  type: 'text',
                  value: query,
                  placeholder: searchPlaceholder,
                  className: 'rui-input',
                  style: { padding: '6px 10px', fontSize: '12px' },
                  onChange: (e) => setQuery(e.target.value),
                  onClick: (e) => e.stopPropagation(),
                }),
              )
            : null,
          h(
            'div',
            { className: 'rui-select-popper__list' },
            entries.map((entry) => {
              if (entry.kind === 'group') {
                return h('div', { key: entry.key, className: 'rui-select-popper__group' }, entry.label);
              }
              const { item } = entry;
              const isSelected = item.value === currentValue;
              return h(
                'div',
                {
                  key: entry.key,
                  role: 'option',
                  'aria-selected': String(isSelected),
                  className: cn('rui-select-popper__item', isSelected ? 'is-selected' : '', item.disabled ? 'is-disabled' : ''),
                  onClick: (e) => {
                    e.stopPropagation();
                    if (item.disabled) return;
                    setOpen(false);
                    setQuery('');
                    if (typeof onChange === 'function') onChange(item.value, item);
                  },
                },
                h('span', { style: { overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' } }, item.label),
                isSelected ? h(RuiIcon, { name: 'check', size: 13, style: { color: 'var(--rui-brand-primary)' } }) : null,
              );
            }),
            filtered.length === 0 ? h('div', { className: 'rui-select-popper__empty' }, '未找到匹配项') : null,
          ),
        ),
        document.body,
      )
    : null;

  return h(
    'div',
    { ref: rootRef, className: cn('rui-select', fullWidth ? 'rui-select--full' : '', className), style },
    h(
      'button',
      {
        type: 'button',
        disabled: Boolean(disabled),
        'data-tooltip': tooltip || selected?.label || undefined,
        'aria-haspopup': 'listbox',
        'aria-expanded': String(open),
        className: cn('rui-select__trigger', open ? 'is-open' : ''),
        onClick: (e) => {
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
        },
      },
      h('span', { className: cn('rui-select__value', selected ? '' : 'is-placeholder') }, selected ? selected.label : placeholder),
      h(RuiIcon, { name: 'chevron-down', size: 14, className: 'rui-select__chevron' }),
    ),
    popper,
  );
}

export function RuiModal({
  open = false,
  onClose,
  title = '',
  footer = null,
  closeOnBackdrop = true,
  children,
}) {
  useEffect(() => {
    if (!open) return;
    const onKey = (e) => {
      if (e.key === 'Escape' && typeof onClose === 'function') onClose();
    };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [open, onClose]);

  if (!open || typeof document === 'undefined') return null;

  return createPortal(
    h(
      'div',
      {
        className: 'rui-modal-backdrop',
        onMouseDown: (e) => {
          if (closeOnBackdrop && e.target === e.currentTarget && typeof onClose === 'function') onClose();
        },
      },
      h(
        'div',
        { className: 'rui-modal', role: 'dialog', 'aria-modal': 'true' },
        h(
          'div',
          { className: 'rui-modal__header' },
          h('h3', { className: 'rui-modal__title' }, title),
          h(RuiButton, {
            variant: 'ghost',
            size: 'sm',
            icon: 'x',
            style: { padding: '5px' },
            'aria-label': '关闭弹窗',
            onClick: onClose,
          }),
        ),
        h('div', { className: 'rui-modal__body' }, children),
        footer ? h('div', { className: 'rui-modal__footer' }, footer) : null,
      ),
    ),
    document.body,
  );
}

export function RuiSkeleton({ width = '100%', height = '16px', rounded = '8px', className = '', style }) {
  return h('div', {
    className: cn('rui-skeleton', className),
    style: { width, height, borderRadius: rounded, ...style },
  });
}

export function useTooltip(options) {
  useEffect(() => {
    const controller = initTooltip(options);
    return () => controller.destroy();
  }, []);
}

export function RuiTooltipProvider({ children, ...options }) {
  useTooltip(options);
  return children ?? null;
}

export function useToast() {
  return toast;
}
