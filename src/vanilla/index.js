import { cn, computePopperPosition, createSvgElement, normalizeSelectOptions } from '../core/dom.js';
import { initTooltip } from '../core/tooltip.js';
import { toast } from '../core/toast.js';

export { initTooltip, toast };

export function createIcon(name, options = {}) {
  return createSvgElement(name, options);
}

export function createButton({
  label = '',
  variant = 'primary',
  size = 'md',
  icon = '',
  loading = false,
  disabled = false,
  tooltip = '',
  className = '',
  type = 'button',
  onClick,
} = {}) {
  const btn = document.createElement('button');
  btn.type = type;
  btn.className = cn('rui-btn', `rui-btn--${variant}`, `rui-btn--${size}`, className);
  btn.disabled = Boolean(disabled || loading);
  if (tooltip) btn.setAttribute('data-tooltip', tooltip);

  const renderInner = (isLoading, text, iconName) => {
    btn.innerHTML = '';
    if (isLoading) {
      btn.appendChild(createSvgElement('loader-circle', { spin: true, size: 14 }));
    } else if (iconName) {
      btn.appendChild(createSvgElement(iconName, { size: 14 }));
    }
    if (text) {
      const span = document.createElement('span');
      span.textContent = text;
      btn.appendChild(span);
    }
  };

  renderInner(loading, label, icon);
  if (typeof onClick === 'function') {
    btn.addEventListener('click', onClick);
  }

  return {
    el: btn,
    setLoading(nextLoading, nextLabel = label) {
      btn.disabled = Boolean(disabled || nextLoading);
      renderInner(nextLoading, nextLabel, icon);
    },
    setLabel(nextLabel) {
      renderInner(loading, nextLabel, icon);
    },
    destroy() {
      if (typeof onClick === 'function') btn.removeEventListener('click', onClick);
      btn.remove();
    },
  };
}

export function createCard({
  title = '',
  headerExtra = null,
  content = null,
  variant = 'default',
  interactive = false,
  className = '',
} = {}) {
  const card = document.createElement('div');
  const variantClass = variant === 'soft' ? 'rui-card--soft' : variant === 'recessed' ? 'rui-card--recessed' : '';
  card.className = cn('rui-card', variantClass, interactive ? 'rui-card--interactive' : '', className);

  if (title || headerExtra) {
    const header = document.createElement('div');
    header.className = 'rui-card__header';
    if (title) {
      const h = document.createElement('h3');
      h.className = 'rui-card__title';
      h.textContent = title;
      header.appendChild(h);
    }
    if (headerExtra instanceof Node) header.appendChild(headerExtra);
    card.appendChild(header);
  }

  const body = document.createElement('div');
  body.className = 'rui-card__body';
  if (typeof content === 'string') {
    body.textContent = content;
  } else if (content instanceof Node) {
    body.appendChild(content);
  }
  card.appendChild(body);

  return { el: card, bodyEl: body, destroy: () => card.remove() };
}

export function createBadge({ label = '', variant = 'neutral', dotStatus = '', className = '' } = {}) {
  const badge = document.createElement('span');
  badge.className = cn('rui-badge', `rui-badge--${variant}`, className);
  if (dotStatus) {
    const dot = document.createElement('span');
    dot.className = cn('rui-status-dot', `rui-status-dot--${dotStatus}`);
    badge.appendChild(dot);
  }
  const txt = document.createElement('span');
  txt.textContent = label;
  badge.appendChild(txt);
  return {
    el: badge,
    setLabel(next) {
      txt.textContent = next;
    },
    destroy: () => badge.remove(),
  };
}

export function createInput({
  value = '',
  placeholder = '',
  disabled = false,
  textarea = false,
  rows = 3,
  type = 'text',
  className = '',
  onInput,
  onChange,
} = {}) {
  const el = document.createElement(textarea ? 'textarea' : 'input');
  el.className = cn(textarea ? 'rui-textarea' : 'rui-input', className);
  if (!textarea) el.type = type;
  else el.rows = rows;
  el.value = value ?? '';
  el.placeholder = placeholder;
  el.disabled = Boolean(disabled);
  if (typeof onInput === 'function') el.addEventListener('input', (e) => onInput(e.target.value, e));
  if (typeof onChange === 'function') el.addEventListener('change', (e) => onChange(e.target.value, e));
  return {
    el,
    getValue: () => el.value,
    setValue: (v) => { el.value = v ?? ''; },
    destroy: () => el.remove(),
  };
}

export function createSwitch({ checked = false, label = '', disabled = false, onChange, className = '' } = {}) {
  let state = Boolean(checked);
  const root = document.createElement('label');
  root.className = cn('rui-switch', disabled ? 'rui-switch--disabled' : '', className);

  const track = document.createElement('button');
  track.type = 'button';
  track.setAttribute('role', 'switch');
  track.setAttribute('aria-checked', String(state));
  track.disabled = Boolean(disabled);
  track.className = cn('rui-switch__track', state ? 'is-checked' : '');

  const thumb = document.createElement('span');
  thumb.className = 'rui-switch__thumb';
  track.appendChild(thumb);
  root.appendChild(track);

  let labelEl = null;
  if (label) {
    labelEl = document.createElement('span');
    labelEl.textContent = label;
    root.appendChild(labelEl);
  }

  const setChecked = (next, emit = false) => {
    state = Boolean(next);
    track.setAttribute('aria-checked', String(state));
    track.classList.toggle('is-checked', state);
    if (emit && typeof onChange === 'function') onChange(state);
  };

  track.addEventListener('click', () => {
    if (disabled) return;
    setChecked(!state, true);
  });

  return {
    el: root,
    isChecked: () => state,
    setChecked: (v) => setChecked(v, false),
    destroy: () => root.remove(),
  };
}

export function createTabs({ items = [], value = '', onChange, className = '' } = {}) {
  let current = value || (items[0]?.value ?? '');
  const root = document.createElement('div');
  root.className = cn('rui-tabs', className);
  root.setAttribute('role', 'tablist');

  const buttons = new Map();

  const render = () => {
    root.innerHTML = '';
    buttons.clear();
    for (const item of items) {
      const val = typeof item === 'string' ? item : item.value;
      const label = typeof item === 'string' ? item : item.label;
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.role = 'tab';
      btn.className = cn('rui-tab', val === current ? 'is-active' : '');
      btn.setAttribute('aria-selected', String(val === current));
      if (item.icon) btn.appendChild(createSvgElement(item.icon, { size: 13 }));
      const span = document.createElement('span');
      span.textContent = label;
      btn.appendChild(span);
      btn.addEventListener('click', () => {
        if (current === val) return;
        current = val;
        updateActive();
        if (typeof onChange === 'function') onChange(val);
      });
      buttons.set(val, btn);
      root.appendChild(btn);
    }
  };

  const updateActive = () => {
    for (const [val, btn] of buttons.entries()) {
      const active = val === current;
      btn.classList.toggle('is-active', active);
      btn.setAttribute('aria-selected', String(active));
    }
  };

  render();

  return {
    el: root,
    getValue: () => current,
    setValue: (v) => { current = v; updateActive(); },
    destroy: () => root.remove(),
  };
}

export function createSelect({
  options = [],
  value = '',
  placeholder = '请选择...',
  searchPlaceholder = '快速过滤...',
  searchable = 'auto',
  fullWidth = false,
  disabled = false,
  className = '',
  onChange,
} = {}) {
  let items = normalizeSelectOptions(options);
  let currentValue = value == null ? '' : String(value);
  let isOpen = false;
  let query = '';
  let popperEl = null;

  const root = document.createElement('div');
  root.className = cn('rui-select', fullWidth ? 'rui-select--full' : '', className);

  const trigger = document.createElement('button');
  trigger.type = 'button';
  trigger.className = 'rui-select__trigger';
  trigger.disabled = Boolean(disabled);
  trigger.setAttribute('aria-haspopup', 'listbox');
  trigger.setAttribute('aria-expanded', 'false');

  const valueSpan = document.createElement('span');
  valueSpan.className = 'rui-select__value';
  const chevron = createSvgElement('chevron-down', { className: 'rui-select__chevron', size: 14 });
  trigger.appendChild(valueSpan);
  trigger.appendChild(chevron);
  root.appendChild(trigger);

  const syncTriggerLabel = () => {
    const selected = items.find((i) => i.value === currentValue) || null;
    valueSpan.textContent = selected ? selected.label : placeholder;
    valueSpan.classList.toggle('is-placeholder', !selected);
    trigger.setAttribute('data-tooltip', selected ? selected.label : '');
  };

  const close = () => {
    if (!isOpen) return;
    isOpen = false;
    query = '';
    trigger.classList.remove('is-open');
    trigger.setAttribute('aria-expanded', 'false');
    if (popperEl) {
      popperEl.remove();
      popperEl = null;
    }
    document.removeEventListener('mousedown', onDocPointer);
    document.removeEventListener('keydown', onDocKey);
    window.removeEventListener('scroll', onViewportChange, true);
    window.removeEventListener('resize', onViewportChange);
  };

  const positionPopper = () => {
    if (!popperEl) return;
    const coords = computePopperPosition(trigger, { fullWidth });
    popperEl.style.left = `${coords.left}px`;
    popperEl.style.top = `${coords.top}px`;
    popperEl.style.width = `${coords.width}px`;
    popperEl.style.transform = coords.dropUp ? 'translateY(-100%)' : 'none';
    popperEl.style.transformOrigin = coords.dropUp ? 'bottom center' : 'top center';
  };

  const onDocPointer = (e) => {
    if (root.contains(e.target) || (popperEl && popperEl.contains(e.target))) return;
    close();
  };

  const onDocKey = (e) => {
    if (e.key === 'Escape') close();
  };

  const onViewportChange = (e) => {
    if (popperEl && e.target instanceof Node && popperEl.contains(e.target)) return;
    positionPopper();
  };

  const renderList = (listEl) => {
    listEl.innerHTML = '';
    const q = query.trim().toLowerCase();
    const filtered = q
      ? items.filter((i) => i.label.toLowerCase().includes(q) || i.value.toLowerCase().includes(q) || (i.group && i.group.toLowerCase().includes(q)))
      : items;

    if (!filtered.length) {
      const empty = document.createElement('div');
      empty.className = 'rui-select-popper__empty';
      empty.textContent = '未找到匹配项';
      listEl.appendChild(empty);
      return;
    }

    let lastGroup = null;
    for (const item of filtered) {
      if (item.group && item.group !== lastGroup) {
        const grp = document.createElement('div');
        grp.className = 'rui-select-popper__group';
        grp.textContent = item.group;
        listEl.appendChild(grp);
        lastGroup = item.group;
      }
      const selected = item.value === currentValue;
      const row = document.createElement('div');
      row.role = 'option';
      row.setAttribute('aria-selected', String(selected));
      row.className = cn('rui-select-popper__item', selected ? 'is-selected' : '', item.disabled ? 'is-disabled' : '');

      const lbl = document.createElement('span');
      lbl.textContent = item.label;
      lbl.style.overflow = 'hidden';
      lbl.style.textOverflow = 'ellipsis';
      lbl.style.whiteSpace = 'nowrap';
      row.appendChild(lbl);

      if (selected) {
        const chk = createSvgElement('check', { size: 13 });
        chk.style.color = 'var(--rui-brand-primary)';
        row.appendChild(chk);
      }

      row.addEventListener('click', (e) => {
        e.stopPropagation();
        if (item.disabled) return;
        currentValue = item.value;
        syncTriggerLabel();
        close();
        if (typeof onChange === 'function') onChange(item.value, item);
      });
      listEl.appendChild(row);
    }
  };

  const open = () => {
    if (isOpen || disabled) return;
    isOpen = true;
    trigger.classList.add('is-open');
    trigger.setAttribute('aria-expanded', 'true');

    popperEl = document.createElement('div');
    popperEl.className = 'rui-select-popper';
    popperEl.setAttribute('role', 'listbox');

    const listEl = document.createElement('div');
    listEl.className = 'rui-select-popper__list';

    const showSearch = searchable === true || (searchable === 'auto' && items.length > 6);
    if (showSearch) {
      const searchWrap = document.createElement('div');
      searchWrap.className = 'rui-select-popper__search';
      const searchInput = document.createElement('input');
      searchInput.type = 'text';
      searchInput.className = 'rui-input';
      searchInput.style.padding = '6px 10px';
      searchInput.style.fontSize = '12px';
      searchInput.placeholder = searchPlaceholder;
      searchInput.addEventListener('input', (e) => {
        query = e.target.value;
        renderList(listEl);
      });
      searchInput.addEventListener('click', (e) => e.stopPropagation());
      searchWrap.appendChild(searchInput);
      popperEl.appendChild(searchWrap);
      setTimeout(() => searchInput.focus(), 10);
    }

    renderList(listEl);
    popperEl.appendChild(listEl);
    document.body.appendChild(popperEl);
    positionPopper();

    document.addEventListener('mousedown', onDocPointer);
    document.addEventListener('keydown', onDocKey);
    window.addEventListener('scroll', onViewportChange, true);
    window.addEventListener('resize', onViewportChange);
  };

  trigger.addEventListener('click', (e) => {
    e.stopPropagation();
    if (isOpen) close();
    else open();
  });

  syncTriggerLabel();

  return {
    el: root,
    getValue: () => currentValue,
    setValue(nextVal) {
      currentValue = nextVal == null ? '' : String(nextVal);
      syncTriggerLabel();
    },
    setOptions(nextOptions) {
      items = normalizeSelectOptions(nextOptions);
      syncTriggerLabel();
    },
    open,
    close,
    destroy() {
      close();
      root.remove();
    },
  };
}

export function createModal({
  title = '',
  content = null,
  footer = null,
  closeOnBackdrop = true,
  onClose,
} = {}) {
  let backdrop = null;

  const close = () => {
    if (!backdrop) return;
    document.removeEventListener('keydown', onKey);
    backdrop.remove();
    backdrop = null;
    if (typeof onClose === 'function') onClose();
  };

  const onKey = (e) => {
    if (e.key === 'Escape') close();
  };

  const open = () => {
    if (backdrop || typeof document === 'undefined') return;
    backdrop = document.createElement('div');
    backdrop.className = 'rui-modal-backdrop';
    if (closeOnBackdrop) {
      backdrop.addEventListener('mousedown', (e) => {
        if (e.target === backdrop) close();
      });
    }

    const panel = document.createElement('div');
    panel.className = 'rui-modal';
    panel.setAttribute('role', 'dialog');
    panel.setAttribute('aria-modal', 'true');

    const header = document.createElement('div');
    header.className = 'rui-modal__header';
    const h = document.createElement('h3');
    h.className = 'rui-modal__title';
    h.textContent = title;
    const closeBtn = document.createElement('button');
    closeBtn.type = 'button';
    closeBtn.className = 'rui-btn rui-btn--ghost rui-btn--sm';
    closeBtn.style.padding = '5px';
    closeBtn.setAttribute('aria-label', '关闭弹窗');
    closeBtn.appendChild(createSvgElement('x', { size: 15 }));
    closeBtn.addEventListener('click', close);
    header.appendChild(h);
    header.appendChild(closeBtn);
    panel.appendChild(header);

    const body = document.createElement('div');
    body.className = 'rui-modal__body';
    if (typeof content === 'string') body.textContent = content;
    else if (content instanceof Node) body.appendChild(content);
    panel.appendChild(body);

    if (footer) {
      const foot = document.createElement('div');
      foot.className = 'rui-modal__footer';
      if (footer instanceof Node) foot.appendChild(footer);
      panel.appendChild(foot);
    }

    backdrop.appendChild(panel);
    document.body.appendChild(backdrop);
    document.addEventListener('keydown', onKey);
  };

  return { open, close, destroy: close };
}

export function createSkeleton({ width = '100%', height = '16px', rounded = '8px', className = '' } = {}) {
  const el = document.createElement('div');
  el.className = cn('rui-skeleton', className);
  el.style.width = width;
  el.style.height = height;
  el.style.borderRadius = rounded;
  return { el, destroy: () => el.remove() };
}
