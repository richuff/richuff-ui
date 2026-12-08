import { cn, createSvgElement } from '../../core/dom.js';

export interface CreatePaginationOptions {
  current?: number;
  total: number;
  pageSize?: number;
  className?: string;
  onChange?: (page: number) => void;
}

export interface PaginationInstance {
  el: HTMLDivElement;
  setPage: (page: number) => void;
  destroy: () => void;
}

export function createPagination({
  current = 1,
  total,
  pageSize = 10,
  className = '',
  onChange,
}: CreatePaginationOptions): PaginationInstance {
  const totalPages = Math.max(1, Math.ceil(total / Math.max(1, pageSize)));
  let page = Math.max(1, Math.min(totalPages, current));

  const root = document.createElement('div');
  root.className = cn('rui-pagination', className);

  const render = (): void => {
    root.innerHTML = '';

    const prev = document.createElement('button');
    prev.type = 'button';
    prev.className = 'rui-pagination__btn';
    prev.disabled = page <= 1;
    prev.appendChild(createSvgElement('chevron-left', { size: 14 }));
    prev.addEventListener('click', () => go(page - 1));
    root.appendChild(prev);

    for (let p = 1; p <= totalPages; p += 1) {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = cn('rui-pagination__btn', p === page ? 'is-active' : '');
      btn.textContent = String(p);
      btn.addEventListener('click', () => go(p));
      root.appendChild(btn);
    }

    const next = document.createElement('button');
    next.type = 'button';
    next.className = 'rui-pagination__btn';
    next.disabled = page >= totalPages;
    next.appendChild(createSvgElement('chevron-right', { size: 14 }));
    next.addEventListener('click', () => go(page + 1));
    root.appendChild(next);

    const info = document.createElement('span');
    info.className = 'rui-pagination__info';
    info.textContent = `共 ${total} 条`;
    root.appendChild(info);
  };

  const go = (nextPage: number, emit = true): void => {
    const clamped = Math.max(1, Math.min(totalPages, nextPage));
    if (clamped === page) return;
    page = clamped;
    render();
    if (emit) onChange?.(page);
  };

  render();

  return {
    el: root,
    setPage: (p: number) => go(p, false),
    destroy: () => root.remove(),
  };
}
