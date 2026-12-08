import {
  Teleport,
  computed,
  defineComponent,
  h,
  nextTick,
  onBeforeUnmount,
  onMounted,
  ref,
  watch,
} from 'vue';
import { cn, computePopperPosition, normalizeSelectOptions } from '../core/dom.js';
import { initTooltip } from '../core/tooltip.js';
import { toast } from '../core/toast.js';
import { LUCIDE_ICONS, resolveIconName } from '../icons/lucideRegistry.js';

export { toast, initTooltip };

export const RuiIcon = defineComponent({
  name: 'RuiIcon',
  props: {
    name: { type: String, default: 'sparkles' },
    size: { type: [String, Number], default: '1.08em' },
    strokeWidth: { type: [String, Number], default: 1.75 },
    spin: { type: Boolean, default: false },
    title: { type: String, default: '' },
  },
  setup(props, { attrs }) {
    return () => {
      const iconKey = resolveIconName(props.name);
      const nodes = LUCIDE_ICONS[iconKey] || [];
      return h(
        'svg',
        {
          xmlns: 'http://www.w3.org/2000/svg',
          viewBox: '0 0 24 24',
          width: String(props.size),
          height: String(props.size),
          fill: 'none',
          stroke: 'currentColor',
          'stroke-width': String(props.strokeWidth),
          'stroke-linecap': 'round',
          'stroke-linejoin': 'round',
          'aria-hidden': props.title ? undefined : 'true',
          class: cn('rui-icon', props.spin ? 'rui-spin' : '', attrs.class),
        },
        [
          props.title ? h('title', null, props.title) : null,
          ...nodes.map(([tag, nodeAttrs], idx) => h(tag, { ...nodeAttrs, key: idx })),
        ],
      );
    };
  },
});

export const RuiButton = defineComponent({
  name: 'RuiButton',
  props: {
    variant: { type: String, default: 'primary' },
    size: { type: String, default: 'md' },
    icon: { type: String, default: '' },
    loading: { type: Boolean, default: false },
    disabled: { type: Boolean, default: false },
    tooltip: { type: String, default: '' },
    type: { type: String, default: 'button' },
  },
  emits: ['click'],
  setup(props, { slots, emit, attrs }) {
    return () =>
      h(
        'button',
        {
          type: props.type,
          disabled: Boolean(props.disabled || props.loading),
          'data-tooltip': props.tooltip || undefined,
          class: cn('rui-btn', `rui-btn--${props.variant}`, `rui-btn--${props.size}`, attrs.class),
          onClick: (e) => emit('click', e),
        },
        [
          props.loading
            ? h(RuiIcon, { name: 'loader-circle', size: 14, spin: true })
            : props.icon
              ? h(RuiIcon, { name: props.icon, size: 14 })
              : null,
          slots.default ? slots.default() : null,
        ],
      );
  },
});

export const RuiCard = defineComponent({
  name: 'RuiCard',
  props: {
    title: { type: String, default: '' },
    variant: { type: String, default: 'default' },
    interactive: { type: Boolean, default: false },
  },
  setup(props, { slots, attrs }) {
    return () => {
      const variantClass = props.variant === 'soft'
        ? 'rui-card--soft'
        : props.variant === 'recessed'
          ? 'rui-card--recessed'
          : '';
      return h(
        'div',
        { class: cn('rui-card', variantClass, props.interactive ? 'rui-card--interactive' : '', attrs.class) },
        [
          props.title || slots['header-extra']
            ? h('div', { class: 'rui-card__header' }, [
                props.title ? h('h3', { class: 'rui-card__title' }, props.title) : h('span'),
                slots['header-extra'] ? slots['header-extra']() : null,
              ])
            : null,
          h('div', { class: 'rui-card__body' }, slots.default ? slots.default() : null),
        ],
      );
    };
  },
});

export const RuiStatusDot = defineComponent({
  name: 'RuiStatusDot',
  props: { status: { type: String, default: 'live' } },
  setup(props, { attrs }) {
    return () => h('span', { class: cn('rui-status-dot', `rui-status-dot--${props.status}`, attrs.class) });
  },
});

export const RuiBadge = defineComponent({
  name: 'RuiBadge',
  props: {
    variant: { type: String, default: 'neutral' },
    dotStatus: { type: String, default: '' },
  },
  setup(props, { slots, attrs }) {
    return () =>
      h('span', { class: cn('rui-badge', `rui-badge--${props.variant}`, attrs.class) }, [
        props.dotStatus ? h(RuiStatusDot, { status: props.dotStatus }) : null,
        slots.default ? slots.default() : null,
      ]);
  },
});

export const RuiInput = defineComponent({
  name: 'RuiInput',
  props: {
    modelValue: { type: [String, Number], default: '' },
    placeholder: { type: String, default: '' },
    disabled: { type: Boolean, default: false },
    textarea: { type: Boolean, default: false },
    rows: { type: Number, default: 3 },
    type: { type: String, default: 'text' },
  },
  emits: ['update:modelValue', 'change'],
  setup(props, { emit, attrs }) {
    return () =>
      h(props.textarea ? 'textarea' : 'input', {
        class: cn(props.textarea ? 'rui-textarea' : 'rui-input', attrs.class),
        type: props.textarea ? undefined : props.type,
        rows: props.textarea ? props.rows : undefined,
        value: props.modelValue,
        placeholder: props.placeholder,
        disabled: props.disabled,
        onInput: (e) => emit('update:modelValue', e.target.value),
        onChange: (e) => emit('change', e.target.value),
      });
  },
});

export const RuiSwitch = defineComponent({
  name: 'RuiSwitch',
  props: {
    modelValue: { type: Boolean, default: false },
    label: { type: String, default: '' },
    disabled: { type: Boolean, default: false },
  },
  emits: ['update:modelValue', 'change'],
  setup(props, { emit, attrs }) {
    return () =>
      h('label', { class: cn('rui-switch', props.disabled ? 'rui-switch--disabled' : '', attrs.class) }, [
        h(
          'button',
          {
            type: 'button',
            role: 'switch',
            'aria-checked': String(Boolean(props.modelValue)),
            disabled: props.disabled,
            class: cn('rui-switch__track', props.modelValue ? 'is-checked' : ''),
            onClick: () => {
              if (props.disabled) return;
              const next = !props.modelValue;
              emit('update:modelValue', next);
              emit('change', next);
            },
          },
          [h('span', { class: 'rui-switch__thumb' })],
        ),
        props.label ? h('span', null, props.label) : null,
      ]);
  },
});

export const RuiTabs = defineComponent({
  name: 'RuiTabs',
  props: {
    items: { type: Array, default: () => [] },
    modelValue: { type: String, default: '' },
  },
  emits: ['update:modelValue', 'change'],
  setup(props, { emit, attrs }) {
    return () =>
      h(
        'div',
        { class: cn('rui-tabs', attrs.class), role: 'tablist' },
        props.items.map((item) => {
          const val = typeof item === 'string' ? item : item.value;
          const label = typeof item === 'string' ? item : item.label;
          const active = val === props.modelValue;
          return h(
            'button',
            {
              key: val,
              type: 'button',
              role: 'tab',
              'aria-selected': String(active),
              class: cn('rui-tab', active ? 'is-active' : ''),
              onClick: () => {
                if (val === props.modelValue) return;
                emit('update:modelValue', val);
                emit('change', val);
              },
            },
            [item?.icon ? h(RuiIcon, { name: item.icon, size: 13 }) : null, h('span', null, label)],
          );
        }),
      );
  },
});

export const RuiSelect = defineComponent({
  name: 'RuiSelect',
  props: {
    options: { type: Array, default: () => [] },
    modelValue: { type: [String, Number], default: '' },
    placeholder: { type: String, default: '请选择...' },
    searchPlaceholder: { type: String, default: '快速过滤...' },
    searchable: { type: [Boolean, String], default: 'auto' },
    fullWidth: { type: Boolean, default: false },
    disabled: { type: Boolean, default: false },
    tooltip: { type: String, default: '' },
  },
  emits: ['update:modelValue', 'change'],
  setup(props, { emit, attrs }) {
    const open = ref(false);
    const query = ref('');
    const coords = ref({ top: 0, left: 0, width: 210, dropUp: false });
    const rootRef = ref(null);
    const popperRef = ref(null);
    const searchRef = ref(null);

    const items = computed(() => normalizeSelectOptions(props.options));
    const currentValue = computed(() => (props.modelValue == null ? '' : String(props.modelValue)));
    const selected = computed(() => items.value.find((i) => i.value === currentValue.value) || null);
    const filtered = computed(() => {
      const q = query.value.trim().toLowerCase();
      if (!q) return items.value;
      return items.value.filter(
        (i) =>
          i.label.toLowerCase().includes(q) ||
          i.value.toLowerCase().includes(q) ||
          (i.group && i.group.toLowerCase().includes(q)),
      );
    });
    const showSearch = computed(
      () => props.searchable === true || (props.searchable === 'auto' && items.value.length > 6),
    );

    const updatePosition = () => {
      if (!rootRef.value) return;
      coords.value = computePopperPosition(rootRef.value, { fullWidth: props.fullWidth });
    };

    const close = () => {
      open.value = false;
      query.value = '';
    };

    const onPointerDown = (e) => {
      if (
        (rootRef.value && rootRef.value.contains(e.target)) ||
        (popperRef.value && popperRef.value.contains(e.target))
      ) return;
      close();
    };
    const onKeyDown = (e) => {
      if (e.key === 'Escape') close();
    };
    const onViewport = (e) => {
      if (popperRef.value && e.target instanceof Node && popperRef.value.contains(e.target)) return;
      if (open.value) updatePosition();
    };

    watch(open, async (isOpen) => {
      if (isOpen) {
        updatePosition();
        document.addEventListener('mousedown', onPointerDown);
        document.addEventListener('keydown', onKeyDown);
        window.addEventListener('scroll', onViewport, true);
        window.addEventListener('resize', onViewport);
        await nextTick();
        searchRef.value?.focus();
      } else {
        document.removeEventListener('mousedown', onPointerDown);
        document.removeEventListener('keydown', onKeyDown);
        window.removeEventListener('scroll', onViewport, true);
        window.removeEventListener('resize', onViewport);
      }
    });

    onBeforeUnmount(() => {
      document.removeEventListener('mousedown', onPointerDown);
      document.removeEventListener('keydown', onKeyDown);
      window.removeEventListener('scroll', onViewport, true);
      window.removeEventListener('resize', onViewport);
    });

    return () => {
      const entries = [];
      let lastGroup = null;
      for (const item of filtered.value) {
        if (item.group && item.group !== lastGroup) {
          entries.push({ kind: 'group', label: item.group, key: `grp_${item.group}` });
          lastGroup = item.group;
        }
        entries.push({ kind: 'option', item, key: `opt_${item.group || ''}_${item.value}` });
      }

      return h(
        'div',
        { ref: rootRef, class: cn('rui-select', props.fullWidth ? 'rui-select--full' : '', attrs.class) },
        [
          h(
            'button',
            {
              type: 'button',
              disabled: props.disabled,
              'data-tooltip': props.tooltip || selected.value?.label || undefined,
              'aria-haspopup': 'listbox',
              'aria-expanded': String(open.value),
              class: cn('rui-select__trigger', open.value ? 'is-open' : ''),
              onClick: (e) => {
                e.stopPropagation();
                if (!props.disabled) open.value = !open.value;
              },
            },
            [
              h(
                'span',
                { className: undefined, class: cn('rui-select__value', selected.value ? '' : 'is-placeholder') },
                selected.value ? selected.value.label : props.placeholder,
              ),
              h(RuiIcon, { name: 'chevron-down', size: 14, class: 'rui-select__chevron' }),
            ],
          ),
          open.value
            ? h(Teleport, { to: 'body' }, [
                h(
                  'div',
                  {
                    ref: popperRef,
                    role: 'listbox',
                    class: 'rui-select-popper',
                    style: {
                      left: `${coords.value.left}px`,
                      top: `${coords.value.top}px`,
                      width: `${coords.value.width}px`,
                      transform: coords.value.dropUp ? 'translateY(-100%)' : 'none',
                      transformOrigin: coords.value.dropUp ? 'bottom center' : 'top center',
                    },
                  },
                  [
                    showSearch.value
                      ? h('div', { class: 'rui-select-popper__search' }, [
                          h('input', {
                            ref: searchRef,
                            type: 'text',
                            value: query.value,
                            placeholder: props.searchPlaceholder,
                            class: 'rui-input',
                            style: { padding: '6px 10px', fontSize: '12px' },
                            onInput: (e) => { query.value = e.target.value; },
                            onClick: (e) => e.stopPropagation(),
                          }),
                        ])
                      : null,
                    h('div', { class: 'rui-select-popper__list' }, [
                      ...entries.map((entry) => {
                        if (entry.kind === 'group') {
                          return h('div', { key: entry.key, class: 'rui-select-popper__group' }, entry.label);
                        }
                        const { item } = entry;
                        const isSelected = item.value === currentValue.value;
                        return h(
                          'div',
                          {
                            key: entry.key,
                            role: 'option',
                            'aria-selected': String(isSelected),
                            class: cn('rui-select-popper__item', isSelected ? 'is-selected' : '', item.disabled ? 'is-disabled' : ''),
                            onClick: (e) => {
                              e.stopPropagation();
                              if (item.disabled) return;
                              close();
                              emit('update:modelValue', item.value);
                              emit('change', item.value, item);
                            },
                          },
                          [
                            h('span', { style: { overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' } }, item.label),
                            isSelected ? h(RuiIcon, { name: 'check', size: 13, style: { color: 'var(--rui-brand-primary)' } }) : null,
                          ],
                        );
                      }),
                      filtered.value.length === 0
                        ? h('div', { class: 'rui-select-popper__empty' }, '未找到匹配项')
                        : null,
                    ]),
                  ],
                ),
              ])
            : null,
        ],
      );
    };
  },
});

export const RuiModal = defineComponent({
  name: 'RuiModal',
  props: {
    open: { type: Boolean, default: false },
    title: { type: String, default: '' },
    closeOnBackdrop: { type: Boolean, default: true },
  },
  emits: ['update:open', 'close'],
  setup(props, { slots, emit }) {
    const close = () => {
      emit('update:open', false);
      emit('close');
    };
    const onKey = (e) => {
      if (e.key === 'Escape' && props.open) close();
    };
    onMounted(() => document.addEventListener('keydown', onKey));
    onBeforeUnmount(() => document.removeEventListener('keydown', onKey));

    return () => {
      if (!props.open) return null;
      return h(Teleport, { to: 'body' }, [
        h(
          'div',
          {
            class: 'rui-modal-backdrop',
            onMousedown: (e) => {
              if (props.closeOnBackdrop && e.target === e.currentTarget) close();
            },
          },
          [
            h('div', { class: 'rui-modal', role: 'dialog', 'aria-modal': 'true' }, [
              h('div', { class: 'rui-modal__header' }, [
                h('h3', { class: 'rui-modal__title' }, props.title),
                h(RuiButton, {
                  variant: 'ghost',
                  size: 'sm',
                  icon: 'x',
                  style: { padding: '5px' },
                  'aria-label': '关闭弹窗',
                  onClick: close,
                }),
              ]),
              h('div', { class: 'rui-modal__body' }, slots.default ? slots.default() : null),
              slots.footer ? h('div', { class: 'rui-modal__footer' }, slots.footer()) : null,
            ]),
          ],
        ),
      ]);
    };
  },
});

export const RuiSkeleton = defineComponent({
  name: 'RuiSkeleton',
  props: {
    width: { type: String, default: '100%' },
    height: { type: String, default: '16px' },
    rounded: { type: String, default: '8px' },
  },
  setup(props, { attrs }) {
    return () =>
      h('div', {
        class: cn('rui-skeleton', attrs.class),
        style: { width: props.width, height: props.height, borderRadius: props.rounded },
      });
  },
});

export const vTooltip = {
  mounted(el, binding) {
    if (binding.value) el.setAttribute('data-tooltip', String(binding.value));
  },
  updated(el, binding) {
    if (binding.value) el.setAttribute('data-tooltip', String(binding.value));
    else el.removeAttribute('data-tooltip');
  },
};

export const RichuffUIPlugin = {
  install(app, { autoTooltip = true } = {}) {
    const components = {
      RuiIcon,
      RuiButton,
      RuiCard,
      RuiBadge,
      RuiStatusDot,
      RuiInput,
      RuiSwitch,
      RuiTabs,
      RuiSelect,
      RuiModal,
      RuiSkeleton,
    };
    for (const [name, comp] of Object.entries(components)) {
      app.component(name, comp);
    }
    app.directive('tooltip', vTooltip);
    app.config.globalProperties.$toast = toast;
    if (autoTooltip && typeof document !== 'undefined') {
      initTooltip();
    }
  },
};
