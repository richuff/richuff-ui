import { createSvgElement, type CreateSvgOptions } from '../../core/dom.js';

export type CreateIconOptions = CreateSvgOptions;

export function createIcon(name: string, options: CreateIconOptions = {}): SVGSVGElement {
  return createSvgElement(name, options);
}
