import { readdirSync, readFileSync, statSync } from 'node:fs';
import { join } from 'node:path';
import postcss from 'postcss';
import { beforeAll, describe, expect, it } from 'vitest';
import { compileKitCss, corePath, cssVars, declOf, resolveVars, tokenHex } from './helpers/css';

const APPEARANCE = 'marca-2026';
let css: string;

beforeAll(async () => {
  css = await compileKitCss(
    'bg-primary text-primary bg-sidebar bg-accent bg-primary-dark bg-primary-light bg-accent-dark ' +
      'bg-surface-brand bg-module-dsa bg-module-content bg-module-pim bg-module-suite ' +
      'text-brand-celeste-text bg-brand-ice bg-brand-indigo-70 bg-chart-1 font-sans font-display font-kicker ' +
      'bg-gradient-active bg-gradient-brand kicker',
  );
});

// Values of @omnitok/ui 0.2.11 (the "actual" appearance). They are literals on
// purpose: the default appearance must not drift from what consumers have today.
const ACTUAL: Record<string, string> = {
  sidebar: '#211F4B',
  primary: '#4D4A9D',
  'primary-dark': '#3D3A8C',
  'primary-light': '#6B68B3',
  accent: '#FF177B',
  'accent-dark': '#E0156D',
  'accent-light': '#FF4A96',
};
const ACTUAL_CHART = ['#4D4A9D', '#FF177B', '#00C49F', '#FFBB28', '#0088FE', '#FF8042', '#8884D8', '#82CA9D'];

// Values from the brand manual 2026 (brand-kit README / Manual de Marca).
const INDIGO = '#393689';
const PURPLE = '#4D4A9D';
const MAGENTA = '#FF177B';
const CELESTE = '#6EC1E4';
const ICE = '#E4F3FF';
const NAVY = '#23205C';

describe('actual appearance (default, no attribute)', () => {
  it.each(Object.entries(ACTUAL))('--omk-color-%s resolves to %s', (name, hex) => {
    expect(tokenHex(css, `--omk-color-${name}`)).toBe(hex);
  });

  it.each(Object.entries(ACTUAL))('legacy --color-%s keeps its literal hex', (name, hex) => {
    expect(cssVars(css)[`--color-${name}`].toUpperCase()).toBe(hex);
  });

  it.each(ACTUAL_CHART.map((hex, i) => [i + 1, hex] as const))('--omk-chart-%i resolves to %s', (n, hex) => {
    expect(tokenHex(css, `--omk-chart-${n}`)).toBe(hex);
  });

  it('keeps white text on primary and sidebar', () => {
    expect(tokenHex(css, '--omk-color-primary-foreground')).toBe('#FFFFFF');
    expect(tokenHex(css, '--omk-color-sidebar-foreground')).toBe('#FFFFFF');
  });

  it('keeps Nunito Sans as the body font', () => {
    expect(cssVars(css)['--omk-font-sans']).toBe("'Nunito Sans', system-ui, sans-serif");
  });

  it('compiles the utilities to the same colour they had with fixed hex', () => {
    const root = postcss.parse(css);
    const vars = cssVars(css);
    const bg = (cls: string) => resolveVars(declOf(root, cls, 'background-color'), vars);
    expect(bg('.bg-primary')).toBe('rgb(77 74 157 / 1)');
    expect(bg('.bg-sidebar')).toBe('rgb(33 31 75 / 1)');
    expect(bg('.bg-accent')).toBe('rgb(255 23 123 / 1)');
    expect(bg('.bg-primary-dark')).toBe('rgb(61 58 140 / 1)');
    expect(resolveVars(declOf(root, '.bg-gradient-active', 'background-image'), vars)).toBe(
      'linear-gradient(90deg, rgb(255 23 123) 0%, rgb(77 74 157) 100%)',
    );
  });
});

describe('marca-2026 appearance', () => {
  const hexOf = (token: string) => tokenHex(css, token, APPEARANCE);

  it.each([
    ['--omk-color-primary', INDIGO],
    ['--omk-color-surface-brand', PURPLE],
    ['--omk-color-sidebar', NAVY],
    ['--omk-color-accent', MAGENTA],
    ['--omk-brand-indigo', INDIGO],
    ['--omk-brand-purple', PURPLE],
    ['--omk-brand-magenta', MAGENTA],
    ['--omk-brand-celeste', CELESTE],
    ['--omk-brand-ice', ICE],
    ['--omk-brand-navy', NAVY],
    ['--omk-module-dsa', INDIGO],
    ['--omk-module-content', MAGENTA],
    ['--omk-module-pim', CELESTE],
    ['--omk-module-suite', NAVY],
  ])('%s resolves to %s', (token, hex) => {
    expect(hexOf(token)).toBe(hex);
  });

  it('overrides the legacy --color-* variables of the kit too', () => {
    const vars = cssVars(css, APPEARANCE);
    expect(vars['--color-primary'].toUpperCase()).toBe(INDIGO);
    expect(vars['--color-sidebar'].toUpperCase()).toBe(NAVY);
    expect(vars['--color-accent'].toUpperCase()).toBe(MAGENTA);
  });

  it('keeps the semantic and auxiliary colours', () => {
    const vars = cssVars(css, APPEARANCE);
    expect(vars['--color-success'].toUpperCase()).toBe('#22C55E');
    expect(vars['--color-warning'].toUpperCase()).toBe('#F59E0B');
    expect(vars['--color-error'].toUpperCase()).toBe('#EF4444');
    expect(vars['--color-info'].toUpperCase()).toBe('#3B82F6');
  });

  it('uses Nunito (not Nunito Sans) for the body', () => {
    expect(cssVars(css, APPEARANCE)['--omk-font-sans']).toBe("'Nunito', system-ui, sans-serif");
  });

  it('derives the chart palette from the brand: every series is a brand colour or an allowed tint', () => {
    const vars = cssVars(css, APPEARANCE);
    const brand = new Set(
      Object.entries(vars)
        .filter(([k]) => k.startsWith('--omk-brand-'))
        .map(([, v]) => v),
    );
    for (let n = 1; n <= 8; n++) {
      expect(brand.has(vars[`--omk-chart-${n}`]), `chart-${n}`).toBe(true);
    }
  });

  it('only defines the allowed tints (100, 70, 50, 30, 10 %), computed against white', () => {
    const vars = cssVars(css, APPEARANCE);
    const tinted = Object.keys(vars).filter((k) => /^--omk-brand-[a-z]+-\d+$/.test(k));
    expect(tinted.length).toBeGreaterThan(0);
    const mix = (hex: string, p: number) =>
      [1, 3, 5].map((i) => Math.round(parseInt(hex.slice(i, i + 2), 16) * p + 255 * (1 - p))).join(' ');
    for (const k of tinted) {
      const [, name, pct] = /^--omk-brand-([a-z]+)-(\d+)$/.exec(k)!;
      expect([70, 50, 30, 10], k).toContain(Number(pct));
      const base: Record<string, string> = { indigo: INDIGO, purple: PURPLE, magenta: MAGENTA, celeste: CELESTE, navy: NAVY };
      expect(vars[k], k).toBe(mix(base[name], Number(pct) / 100));
    }
  });

  it('maps the Tailwind utilities to the appearance variables', () => {
    const root = postcss.parse(css);
    const vars = cssVars(css, APPEARANCE);
    const bg = (cls: string) => resolveVars(declOf(root, cls, 'background-color'), vars);
    expect(bg('.bg-primary')).toBe('rgb(57 54 137 / 1)');
    expect(bg('.bg-sidebar')).toBe('rgb(35 32 92 / 1)');
    expect(bg('.bg-module-pim')).toBe('rgb(110 193 228 / 1)');
    expect(bg('.bg-brand-ice')).toBe('rgb(228 243 255 / 1)');
  });
});

describe('typography', () => {
  it.each([
    [undefined, "'Nunito Sans', system-ui, sans-serif"],
    [APPEARANCE, "'Nunito', system-ui, sans-serif"],
  ])('the html and .font-sans font follow the appearance (%s)', (appearance, expected) => {
    const root = postcss.parse(css);
    const vars = cssVars(css, appearance);
    expect(resolveVars(declOf(root, 'html', 'font-family'), vars).replace(/"/g, "'")).toBe(expected);
    expect(resolveVars(declOf(root, '.font-sans', 'font-family'), vars).replace(/"/g, "'")).toBe(expected);
  });

  it('exposes font-display (Nunito) and font-kicker (Raleway) and a .kicker utility', () => {
    const root = postcss.parse(css);
    expect(declOf(root, '.font-display', 'font-family')).toMatch(/^Nunito,/);
    expect(declOf(root, '.font-kicker', 'font-family')).toMatch(/^Raleway,/);
    expect(declOf(root, '.kicker', 'text-transform')).toBe('uppercase');
    expect(declOf(root, '.kicker', 'font-family')).toMatch(/Raleway/);
    expect(parseFloat(declOf(root, '.kicker', 'letter-spacing'))).toBeGreaterThanOrEqual(0.1);
  });

  it('does not load the marca-2026 fonts from the default stylesheet', () => {
    const imports = [...css.matchAll(/@import url\(([^)]+)\)/g)].map((m) => m[1]);
    expect(imports).toHaveLength(1);
    expect(imports[0]).toContain('Nunito+Sans');
    expect(imports[0]).toContain('Open+Sans');
    expect(imports[0]).not.toContain('Raleway');
  });

  it('ships the marca-2026 fonts in their own stylesheet, loaded once', () => {
    const fonts = readFileSync(join(corePath, 'src/styles/fonts-marca-2026.css'), 'utf8');
    const imports = [...fonts.matchAll(/@import url\(([^)]+)\)/g)].map((m) => m[1]);
    expect(imports).toHaveLength(1);
    expect(imports[0]).toContain('family=Nunito:wght@400..900');
    expect(imports[0]).toContain('family=Raleway:wght@400..900');
    expect(imports[0]).not.toContain('Nunito+Sans');
  });
});

describe('components', () => {
  it('contain no hex colours (colours come from the preset tokens)', () => {
    const files: string[] = [];
    const walk = (dir: string) => {
      for (const entry of readdirSync(dir)) {
        const p = join(dir, entry);
        if (statSync(p).isDirectory()) walk(p);
        else if (/\.(ts|tsx|css)$/.test(p)) files.push(p);
      }
    };
    walk(join(corePath, 'src/components'));
    expect(files.length).toBeGreaterThan(20);
    const offenders = files.filter((f) => /#[0-9a-fA-F]{3,8}\b/.test(readFileSync(f, 'utf8')));
    expect(offenders).toEqual([]);
  });
});
