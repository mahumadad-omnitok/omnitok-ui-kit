import { cleanup } from '@testing-library/react';
import { afterAll, afterEach, beforeAll } from 'vitest';
import { compileKitCss, cssVars, resolveVars } from './css';
import postcss from 'postcss';

// jsdom lacks what Radix reads from the browser.
export function installDomPolyfills(): void {
  class RO {
    observe() {}
    unobserve() {}
    disconnect() {}
  }
  (globalThis as { ResizeObserver?: unknown }).ResizeObserver ??= RO;
  const proto = window.HTMLElement.prototype as unknown as Record<string, unknown>;
  proto.hasPointerCapture ??= () => false;
  proto.setPointerCapture ??= () => {};
  proto.releasePointerCapture ??= () => {};
  proto.scrollIntoView ??= () => {};
}

let kitCss = '';
let style: HTMLStyleElement | undefined;

/** Compiles the kit CSS for the given utilities and injects it, so tests can resolve z-index from real rules. */
export function useKitCss(utilities: string): void {
  beforeAll(async () => {
    kitCss = await compileKitCss(utilities);
    style = document.createElement('style');
    style.textContent = kitCss;
    document.head.appendChild(style);
  });
  afterAll(() => style?.remove());
  afterEach(() => cleanup());
}

/** Resolved z-index of an element, from the z-* utility among its classes. */
export function zIndexOf(el: Element): number {
  const root = postcss.parse(kitCss);
  const vars = cssVars(kitCss);
  let z: number | undefined;
  for (const cls of Array.from(el.classList)) {
    root.walkRules((rule) => {
      if (rule.selectors.includes(`.${cls.replace(/[:/[\]]/g, '\\$&')}`)) {
        rule.walkDecls('z-index', (d) => {
          z = Number(resolveVars(d.value, vars));
        });
      }
    });
  }
  if (z === undefined) throw new Error(`No z-index utility on <${el.tagName.toLowerCase()} class="${el.className}">`);
  return z;
}
