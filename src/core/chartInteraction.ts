/**
 * Framework-agnostic hover interaction for Rui charts.
 * Highlights matching series/slices/legend entries and swaps donut center text.
 */
export function bindChartInteraction(root: HTMLElement): () => void {
  let active: string | null = null;

  const resolveItem = (target: EventTarget | null): Element | null => {
    if (!(target instanceof Element)) return null;
    const item = target.closest('[data-rui-chart-item]');
    if (!item || !root.contains(item)) return null;
    return item;
  };

  const restoreCenter = (): void => {
    root.querySelectorAll<Element>('[data-rui-chart-center]').forEach((node) => {
      const fallback = node.getAttribute('data-rui-chart-default') ?? '';
      if (node.textContent !== fallback) node.textContent = fallback;
    });
  };

  const setActive = (item: Element | null): void => {
    const key = item?.getAttribute('data-rui-chart-item') ?? null;
    if (key === active) return;
    active = key;
    root.classList.toggle('is-hovering', Boolean(key));

    root.querySelectorAll<Element>('[data-rui-chart-item]').forEach((node) => {
      const match = Boolean(key) && node.getAttribute('data-rui-chart-item') === key;
      node.classList.toggle('is-active', match);
    });

    if (!key || !item) {
      restoreCenter();
      return;
    }

    const valueNode = root.querySelector('[data-rui-chart-center="value"]');
    const labelNode = root.querySelector('[data-rui-chart-center="label"]');
    const value = item.getAttribute('data-rui-chart-value');
    const meta = item.getAttribute('data-rui-chart-meta');
    if (valueNode && value) valueNode.textContent = value;
    if (labelNode && meta) labelNode.textContent = meta;
  };

  const onOver = (event: Event): void => {
    const item = resolveItem(event.target);
    if (item) setActive(item);
  };

  const onOut = (event: Event): void => {
    const item = resolveItem(event.target);
    if (!item) return;
    const related = (event as MouseEvent).relatedTarget;
    if (related instanceof Node) {
      if (item.contains(related)) return;
      if (resolveItem(related)) return;
    }
    setActive(null);
  };

  const onLeave = (): void => setActive(null);

  root.addEventListener('mouseover', onOver);
  root.addEventListener('mouseout', onOut);
  root.addEventListener('mouseleave', onLeave);

  return () => {
    root.removeEventListener('mouseover', onOver);
    root.removeEventListener('mouseout', onOut);
    root.removeEventListener('mouseleave', onLeave);
  };
}