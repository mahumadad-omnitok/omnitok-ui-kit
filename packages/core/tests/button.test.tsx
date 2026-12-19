// @vitest-environment jsdom
import { cleanup, fireEvent, render, screen } from '@testing-library/react';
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

/** Specificity of a selector as [ids, classes/attrs/pseudo-classes, tags]; :where() counts as 0. */
function specificity(selector: string): [number, number, number] {
  const s = selector.replace(/:where\((?:[^()]|\([^()]*\))*\)/g, '').replace(/\\./g, 'x').replace(/\[[^\]]*\]/g, '.a');
  return [
    (s.match(/#[\w-]+/g) ?? []).length,
    (s.match(/\.[\w-]+|:(?!:)[\w-]+/g) ?? []).length,
    (s.match(/(^|[\s>+~])[a-z][\w-]*/gi) ?? []).length,
  ];
}

describe('Button size "icon-xs" (remove/clear X inside chips and search boxes)', () => {
  it('is a 16px round box with no padding that does not shrink inside a flex chip, with a 12px icon', () => {
    render(
      <Button size="icon-xs" aria-label="Quitar etiqueta">
        <svg data-testid="x" />
      </Button>,
    );
    const btn = screen.getByRole('button', { name: 'Quitar etiqueta' });
    has(btn, 'h-4', 'w-4', 'p-0', 'shrink-0', 'rounded-full');
    lacks(btn, 'rounded-md');
    // the existing paddings of the other sizes must not leak in
    expect(btn.className).not.toMatch(/(^|\s)(px|py)-/);
  });

  it('has no pseudo-element touch area and is not positioned (no scroll overflow, no stolen clicks)', async () => {
    render(<Button size="icon-xs" aria-label="Quitar"><svg /></Button>);
    const btn = screen.getByRole('button');
    expect(btn.className).not.toMatch(/(^|[\s:])before:|(^|[\s:])after:/);
    lacks(btn, 'relative', 'absolute');
    const css = await cssOf(btn);
    expect(css).not.toContain('before\\:'); // no utility for a pseudo-element was generated for it
    expect(css).not.toContain('after\\:');
  });

  it('a consumer can position it with absolute (the size does not fix position)', async () => {
    render(<Button size="icon-xs" aria-label="Limpiar" className="absolute right-3 top-3"><svg /></Button>);
    const btn = screen.getByRole('button');
    has(btn, 'absolute');
    lacks(btn, 'relative');
  });

  it('does not run onClick when disabled', () => {
    let clicks = 0;
    render(<Button size="icon-xs" aria-label="Quitar" disabled onClick={() => clicks++}><svg /></Button>);
    fireEvent.click(screen.getByRole('button'));
    expect(clicks).toBe(0);
  });

  it('runs onClick when enabled', () => {
    let clicks = 0;
    render(<Button size="icon-xs" aria-label="Quitar" onClick={() => clicks++}><svg /></Button>);
    fireEvent.click(screen.getByRole('button'));
    expect(clicks).toBe(1);
  });

  it('the 12px icon size loses to any class on the svg (specificity below one class)', async () => {
    render(<Button size="icon-xs" aria-label="Quitar"><svg className="size-4" /></Button>);
    const btn = screen.getByRole('button');
    const css = await compileKitCss(`${btn.className} size-4`);
    let found: string | undefined;
    postcss.parse(css).walkRules((rule) => {
      for (const sel of rule.selectors) {
        if (/size-3/.test(sel) && sel.trim().endsWith('svg')) found = sel;
      }
    });
    expect(found, 'rule that sizes the svg to 12px').toBeDefined();
    const [ids, classes] = specificity(found!);
    expect([ids, classes]).toEqual([0, 0]); // any `.size-4` on the svg (0,1,0) wins
    expect(declsOf(css, '.size-4')['width']).toBe('1rem');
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

  it('while loading shows only the 12px spinner: the children are not rendered, so the 16px box is not deformed', () => {
    render(<Button size="icon-xs" aria-label="Quitando" loading><svg data-testid="x" /></Button>);
    const btn = screen.getByRole('button', { name: 'Quitando' });
    expect((btn as HTMLButtonElement).disabled).toBe(true);
    expect(btn.querySelectorAll('svg')).toHaveLength(1);
    expect(screen.queryByTestId('x')).toBeNull();
    expect(btn.querySelector('svg.animate-spin')?.getAttribute('width')).toBe('12');
  });

  it('other sizes keep rendering their children while loading', () => {
    render(<Button loading>Guardar</Button>);
    expect(screen.getByRole('button').textContent).toBe('Guardar');
  });
});

describe('Button variant "inherit" (the X of a coloured chip)', () => {
  it('takes the colour of its container, fades on hover and focuses with the brand ring', async () => {
    render(<Button variant="inherit" size="icon-xs" aria-label="Quitar"><svg /></Button>);
    const btn = screen.getByRole('button');
    has(btn, 'bg-transparent', 'text-inherit', 'hover:opacity-70', 'focus:ring-2', 'focus:ring-primary');
    expect(btn.className).not.toMatch(/ring-neutral/);
    const css = await cssOf(btn);
    expect(declsOf(css, '.text-inherit')['color']).toBe('inherit');
    expect(declsOf(css, '.hover\\:opacity-70:hover')['opacity']).toBe('0.7');
    btn.focus();
    expect(document.activeElement).toBe(btn);
  });

  it('inherits the colour in the DOM too: a chip with its own colour passes it down', () => {
    render(
      <span style={{ color: 'rgb(217, 119, 6)' }}>
        <Button variant="inherit" size="icon-xs" aria-label="Quitar"><svg /></Button>
      </span>,
    );
    // no colour utility other than text-inherit may override it
    expect(screen.getByRole('button').className).not.toMatch(/(^|\s)text-(?!inherit|xs)/);
  });

  it('ghost has no effect on it (it is already transparent)', () => {
    render(<Button variant="inherit" ghost>x</Button>);
    has(screen.getByRole('button'), 'text-inherit');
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
    lacks(btn, 'h-4', 'rounded-full');
    has(btn, 'rounded-md');
  });

  it.each([
    ['primary', ['bg-primary', 'text-white', 'hover:bg-primary-dark', 'focus:ring-primary']],
    ['accent', ['bg-accent', 'hover:bg-accent-dark', 'focus:ring-accent']],
    ['neutral', ['bg-neutral-200', 'text-neutral-800', 'hover:bg-neutral-300', 'focus:ring-neutral-400']],
    ['accept', ['bg-success', 'hover:bg-success-dark', 'focus:ring-success']],
    ['danger', ['bg-error', 'hover:bg-error-dark', 'focus:ring-error']],
    ['info', ['bg-info', 'hover:bg-info-dark', 'focus:ring-info']],
    ['violet', ['bg-violet', 'hover:bg-violet-dark', 'focus:ring-violet']],
    ['rose', ['bg-rose', 'hover:bg-rose-dark', 'focus:ring-rose']],
    ['teal', ['bg-teal', 'hover:bg-teal-dark', 'focus:ring-teal']],
    ['outline', ['border-2', 'border-primary', 'text-primary', 'hover:bg-primary']],
    ['outline-neutral', ['border', 'border-control-border', 'bg-control-surface', 'hover:bg-control-hover']],
    ['inherit', ['bg-transparent', 'text-inherit', 'hover:opacity-70']],
  ] as [ButtonVariant, string[]][])('variant %s keeps its classes and the shared base', (variant, classes) => {
    render(<Button variant={variant}>x</Button>);
    const btn = screen.getByRole('button');
    has(btn, ...classes);
    has(btn, 'inline-flex', 'rounded-md', 'focus:ring-2');
  });
});
