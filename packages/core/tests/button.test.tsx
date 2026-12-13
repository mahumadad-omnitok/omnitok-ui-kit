// @vitest-environment jsdom
import { cleanup, render, screen } from '@testing-library/react';
import postcss from 'postcss';
import colors from 'tailwindcss/colors';
import { afterEach, beforeAll, describe, expect, it } from 'vitest';
import { Button, type ButtonSize, type ButtonVariant } from '../src';
import { compileKitCss, contrast, tokenHex } from './helpers/css';

const APPEARANCE = 'marca-2026';
const WHITE = '#FFFFFF';
const ICE = '#E4F3FF';
const AA = 4.5;
const NON_TEXT = 3; // WCAG 1.4.11
const MIN_TARGET = 24; // WCAG 2.5.8, CSS px

afterEach(cleanup);

const has = (el: Element, ...cls: string[]) => expect(Array.from(el.classList)).toEqual(expect.arrayContaining(cls));
const lacks = (el: Element, ...cls: string[]) => cls.forEach((c) => expect(Array.from(el.classList)).not.toContain(c));

/** The class list of a rendered button, compiled with the real tailwind config. */
async function cssOf(...buttons: HTMLElement[]) {
  return compileKitCss(buttons.map((b) => b.className).join(' '));
}

const declsOf = (css: string, selector: string) => {
  const out: Record<string, string> = {};
  postcss.parse(css).walkRules((rule) => {
    if (rule.selectors.includes(selector)) rule.walkDecls((d) => void (out[d.prop] = d.value));
  });
  return out;
};

describe('Button variant "outline-neutral" (grey-bordered secondary button)', () => {
  it('has a 1px border on the control tokens, not the 2px primary border of "outline"', () => {
    render(<Button variant="outline-neutral">Cancelar</Button>);
    const btn = screen.getByRole('button', { name: 'Cancelar' });
    has(btn, 'border', 'border-control-border', 'bg-control-surface', 'text-control-surface-foreground');
    has(btn, 'hover:bg-control-hover');
    lacks(btn, 'border-2');
    lacks(btn, 'border-primary');
  });

  it('keeps the kit focus ring (ring-2 in the primary colour), the same as the other variants', () => {
    render(<Button variant="outline-neutral">Cancelar</Button>);
    const btn = screen.getByRole('button');
    has(btn, 'focus:outline-none', 'focus:ring-2', 'focus:ring-offset-2', 'focus:ring-primary');
    btn.focus();
    expect(document.activeElement).toBe(btn);
  });

  it('is disabled (not clickable, dimmed) when disabled or loading', () => {
    render(
      <>
        <Button variant="outline-neutral" disabled>Uno</Button>
        <Button variant="outline-neutral" loading>Dos</Button>
      </>,
    );
    for (const name of ['Uno', 'Dos']) {
      const btn = screen.getByRole('button', { name });
      expect((btn as HTMLButtonElement).disabled).toBe(true);
      has(btn, 'opacity-50', 'cursor-not-allowed');
    }
  });

  it('keeps the existing "outline" untouched', () => {
    render(<Button variant="outline">Outline</Button>);
    has(screen.getByRole('button'), 'border-2', 'border-primary', 'hover:bg-primary', 'hover:text-white');
  });

  describe('compiled CSS (what a consumer app ships)', () => {
    let css: string;
    beforeAll(async () => {
      render(<Button variant="outline-neutral">x</Button>);
      css = await cssOf(screen.getByRole('button'));
      cleanup();
    });

    it('resolves the utilities to the control tokens', () => {
      expect(declsOf(css, '.border-control-border')['border-color']).toContain('var(--omk-control-border)');
      expect(declsOf(css, '.bg-control-surface')['background-color']).toContain('var(--omk-control-surface)');
      expect(declsOf(css, '.text-control-surface-foreground')['color']).toContain('var(--omk-control-surface-foreground)');
      expect(declsOf(css, '.hover\\:bg-control-hover:hover')['background-color']).toContain('var(--omk-control-hover)');
    });

    it('default appearance = what admin-ui renders today (white, foreground, neutral-50; border darkened to neutral-500)', () => {
      expect(tokenHex(css, '--omk-control-border')).toBe(colors.neutral[500].toUpperCase());
      expect(tokenHex(css, '--omk-control-surface')).toBe(WHITE);
      expect(tokenHex(css, '--omk-control-surface-foreground')).toBe(colors.gray[900].toUpperCase());
      expect(tokenHex(css, '--omk-control-hover')).toBe(colors.neutral[50].toUpperCase());
    });

    it('marca-2026 changes border, text and hover (brand navy and ice), keeps the white surface', () => {
      const t = (name: string) => tokenHex(css, name, APPEARANCE);
      expect(t('--omk-control-border')).not.toBe(tokenHex(css, '--omk-control-border'));
      expect(t('--omk-control-surface-foreground')).toBe('#23205C'); // navy
      expect(t('--omk-control-hover')).toBe(ICE);
      expect(t('--omk-control-surface')).toBe(WHITE);
    });

    it.each([
      ['actual', undefined],
      [APPEARANCE, APPEARANCE],
    ])('%s: text is readable (AA) on the surface and on hover', (_n, appearance) => {
      const t = (name: string) => tokenHex(css, name, appearance);
      expect(contrast(t('--omk-control-surface-foreground'), t('--omk-control-surface'))).toBeGreaterThanOrEqual(AA);
      expect(contrast(t('--omk-control-surface-foreground'), t('--omk-control-hover'))).toBeGreaterThanOrEqual(AA);
    });

    it.each([
      ['actual', undefined, [WHITE]],
      [APPEARANCE, APPEARANCE, [WHITE, ICE]],
    ])('%s: the border is visible (3:1) on its backgrounds', (_n, appearance, backgrounds) => {
      const border = tokenHex(css, '--omk-control-border', appearance);
      for (const bg of backgrounds as string[]) expect(contrast(border, bg)).toBeGreaterThanOrEqual(NON_TEXT);
    });
  });
});

describe('Button size "icon-xs" (remove/clear X inside chips and search boxes)', () => {
  it('is a 16px square with no padding that does not shrink inside a flex chip, with a 12px icon', () => {
    render(
      <Button size="icon-xs" aria-label="Quitar etiqueta">
        <svg data-testid="x" />
      </Button>,
    );
    const btn = screen.getByRole('button', { name: 'Quitar etiqueta' });
    has(btn, 'h-4', 'w-4', 'p-0', 'shrink-0', '[&_svg]:size-3');
    // the existing paddings of the other sizes must not leak in
    expect(btn.className).not.toMatch(/(^|\s)(px|py)-/);
  });

  it('extends the touch area with a pseudo-element instead of growing the chip', async () => {
    render(<Button size="icon-xs" aria-label="Quitar"><svg /></Button>);
    const btn = screen.getByRole('button');
    has(btn, 'relative', 'before:absolute', 'before:-inset-2');
    const css = await cssOf(btn);
    const before = declsOf(css, '.before\\:-inset-2::before');
    expect(before['inset']).toBe('-0.5rem');
    expect(before['content']).toBeDefined();
    expect(declsOf(css, '.before\\:absolute::before')['position']).toBe('absolute');
    expect(declsOf(css, '.relative')['position']).toBe('relative');
    // 16px box + 8px on each side must reach the WCAG 2.5.8 minimum target
    const box = parseFloat(declsOf(css, '.h-4')['height']) * 16;
    const outset = Math.abs(parseFloat(before['inset'])) * 16;
    expect(box + 2 * outset).toBeGreaterThanOrEqual(MIN_TARGET);
  });

  it('is found by its aria-label and works with every variant, ghost and disabled', () => {
    render(
      <>
        <Button size="icon-xs" aria-label="Limpiar búsqueda" variant="neutral" ghost><svg /></Button>
        <Button size="icon-xs" aria-label="Quitar filtro" variant="outline-neutral" disabled><svg /></Button>
      </>,
    );
    expect((screen.getByRole('button', { name: 'Limpiar búsqueda' }) as HTMLButtonElement).disabled).toBe(false);
    expect((screen.getByRole('button', { name: 'Quitar filtro' }) as HTMLButtonElement).disabled).toBe(true);
  });

  it('shows a 12px spinner while loading and keeps the accessible name', () => {
    render(<Button size="icon-xs" aria-label="Quitando" loading><svg data-testid="x" /></Button>);
    const btn = screen.getByRole('button', { name: 'Quitando' });
    expect((btn as HTMLButtonElement).disabled).toBe(true);
    expect(btn.querySelector('svg.animate-spin')?.getAttribute('width')).toBe('12');
  });
});

describe('Button existing sizes are unchanged', () => {
  const SIZES: Record<Exclude<ButtonSize, 'icon-xs'>, string[]> = {
    xs: ['px-2', 'py-0.5', 'text-xs', 'gap-1'],
    sm: ['px-3', 'py-1.5', 'text-sm', 'gap-1.5'],
    md: ['px-4', 'py-2', 'text-base', 'gap-2'],
    lg: ['px-6', 'py-3', 'text-lg', 'gap-2.5'],
  };
  it.each(Object.entries(SIZES))('%s', (size, classes) => {
    render(<Button size={size as ButtonSize}>x</Button>);
    const btn = screen.getByRole('button');
    has(btn, ...classes);
    lacks(btn, 'h-4', 'before:absolute');
  });

  it('every variant keeps rendering', () => {
    const variants: ButtonVariant[] = ['primary', 'accent', 'neutral', 'accept', 'danger', 'info', 'violet', 'rose', 'teal', 'outline', 'outline-neutral'];
    render(<>{variants.map((v) => <Button key={v} variant={v}>{v}</Button>)}</>);
    expect(screen.getAllByRole('button')).toHaveLength(variants.length);
  });
});
