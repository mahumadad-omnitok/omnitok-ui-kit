import { execFileSync } from 'node:child_process';
import { existsSync, readFileSync } from 'node:fs';
import { homedir } from 'node:os';
import { join } from 'node:path';
import postcss from 'postcss';
import colors from 'tailwindcss/colors';
import defaultTheme from 'tailwindcss/defaultTheme';
import { beforeAll, describe, expect, it } from 'vitest';
import { compileKitCss, corePath, cssVars, declOf, resolveVars, tokenHex } from './helpers/css';

// The default values of the overlay tokens have to be what admin-ui renders
// today. They are read from admin-ui's own index.css (never copied by hand):
// live with `git show` when the repo is next to this one, otherwise from the
// verbatim fixture generated from it.
const ADMIN_UI_REPO = process.env.ADMIN_UI_REPO ?? join(homedir(), 'Dev/work/omnitok-connect-admin-ui');
const FIXTURE = join(corePath, 'tests/fixtures/admin-ui-index-root.css');
const hasLiveAdminUi = existsSync(join(ADMIN_UI_REPO, '.git'));

function liveRootBlock(): string {
  const css = execFileSync('git', ['-C', ADMIN_UI_REPO, 'show', 'origin/develop:src/index.css'], { encoding: 'utf8' });
  return /^ {2}:root \{[\s\S]*?^ {2}\}/m.exec(css)![0];
}

/** `--name: value;` declarations of the :root block, without comments. */
function adminUiRoot(source: string): Record<string, string> {
  const out: Record<string, string> = {};
  for (const m of source.replace(/\/\*[\s\S]*?\*\//g, '').matchAll(/(--[\w-]+):\s*([^;]+);/g)) out[m[1]] = m[2].trim();
  return out;
}

function hslToHex(hsl: string): string {
  const [h, s, l] = hsl.match(/[\d.]+/g)!.map(Number);
  const [sn, ln] = [s / 100, l / 100];
  const a = sn * Math.min(ln, 1 - ln);
  const f = (n: number) => {
    const k = (n + h / 30) % 12;
    return Math.round(255 * (ln - a * Math.max(-1, Math.min(k - 3, 9 - k, 1))));
  };
  return '#' + [f(0), f(8), f(4)].map((v) => v.toString(16).padStart(2, '0')).join('').toUpperCase();
}

const fullHex = (hex: string) =>
  (hex.length === 4 ? '#' + [...hex.slice(1)].map((c) => c + c).join('') : hex).toUpperCase();

const UTILITIES =
  'bg-overlay-surface text-overlay-surface-foreground border-overlay-border bg-overlay-hover ' +
  'bg-overlay-backdrop/50 p-overlay p-overlay-compact rounded-overlay-modal rounded-overlay-alert ' +
  'rounded-overlay-popup rounded-overlay-item rounded-overlay-control ' +
  'z-sticky z-overlay z-modal z-dropdown z-popover z-toast z-tooltip ' +
  'from-overlay-title-from bg-overlay-glass/95 ring-overlay-ring';

let css: string;
let adminUi: Record<string, string>;

beforeAll(async () => {
  css = await compileKitCss(UTILITIES);
  adminUi = adminUiRoot(hasLiveAdminUi ? liveRootBlock() : readFileSync(FIXTURE, 'utf8'));
});

describe('admin-ui fixture', () => {
  it.skipIf(!hasLiveAdminUi)('is the current :root block of admin-ui origin/develop', () => {
    expect(adminUiRoot(readFileSync(FIXTURE, 'utf8'))).toEqual(adminUiRoot(liveRootBlock()));
  });
});

describe('overlay tokens: default appearance equals admin-ui today', () => {
  // kit token  ->  shadcn variable of admin-ui it replaces
  const SHADCN: Record<string, string> = {
    'overlay-surface': '--popover',
    'overlay-surface-foreground': '--popover-foreground',
    'overlay-border': '--border',
    'overlay-muted': '--muted',
    'overlay-muted-foreground': '--muted-foreground',
    'overlay-hover': '--accent',
    'overlay-hover-foreground': '--accent-foreground',
    'overlay-background': '--background',
    'overlay-ring': '--ring',
  };

  it.each(Object.entries(SHADCN))('--omk-%s is admin-ui %s', (token, variable) => {
    expect(adminUi[variable], variable).toBeDefined();
    const kit = tokenHex(css, `--omk-${token}`);
    const expected = hslToHex(adminUi[variable]);
    expect(kit).toBe(expected);
  });

  // Colours admin-ui writes as Tailwind palette classes in Dialog (bg-white/95, gray-100...).
  const PALETTE: Record<string, string> = {
    'overlay-glass': colors.white,
    'overlay-divider': colors.gray[100],
    'overlay-title-from': colors.gray[900],
    'overlay-title-to': colors.gray[700],
    'overlay-text-secondary': colors.gray[600],
    'overlay-tint-from': colors.blue[50],
    'overlay-tint-to': colors.purple[50],
    'overlay-scroll': colors.gray[400],
    'overlay-scroll-thumb': colors.gray[300],
    'overlay-backdrop': colors.black,
  };

  it.each(Object.entries(PALETTE))('--omk-%s is the Tailwind palette colour admin-ui uses', (token, hex) => {
    expect(tokenHex(css, `--omk-${token}`)).toBe(fullHex(hex));
  });

  it('keeps the radii of each component (Dialog 2xl, AlertDialog radius, popups radius-2px, items radius-4px)', () => {
    const vars = cssVars(css);
    const radius = adminUi['--radius'];
    expect(radius).toBe('0.5rem');
    expect(vars['--omk-overlay-radius-modal']).toBe(defaultTheme.borderRadius['2xl']);
    expect(vars['--omk-overlay-radius-alert']).toBe(radius);
    expect(vars['--omk-overlay-radius-control']).toBe(radius);
    expect(vars['--omk-overlay-radius-popup']).toBe(`calc(${radius} - 2px)`);
    expect(vars['--omk-overlay-radius-item']).toBe(`calc(${radius} - 4px)`);
  });

  it('keeps the paddings (p-6 for Dialog, AlertDialog and Sheet; p-4 for popovers)', () => {
    const vars = cssVars(css);
    expect(vars['--omk-overlay-padding']).toBe(defaultTheme.spacing[6]);
    expect(vars['--omk-overlay-padding-compact']).toBe(defaultTheme.spacing[4]);
  });
});

describe('overlay tokens: z-index scale', () => {
  const z = (name: string) => Number(cssVars(css)[`--omk-z-${name}`]);

  it('orders layers: sticky < overlay <= modal < dropdown <= popover < toast < tooltip', () => {
    expect(z('sticky')).toBeLessThan(z('overlay'));
    expect(z('overlay')).toBeLessThanOrEqual(z('modal'));
    expect(z('modal')).toBeLessThan(z('dropdown'));
    expect(z('modal')).toBeLessThan(z('popover'));
    expect(z('dropdown')).toBeLessThanOrEqual(z('popover'));
    expect(z('popover')).toBeLessThan(z('toast'));
    expect(z('toast')).toBeLessThan(z('tooltip'));
  });

  it('keeps z-50 (what admin-ui uses everywhere) for the modal and its backdrop', () => {
    expect(z('overlay')).toBe(50);
    expect(z('modal')).toBe(50);
  });

  it('exposes every layer by name in the Tailwind preset', () => {
    const root = postcss.parse(css);
    const vars = cssVars(css);
    for (const name of ['sticky', 'overlay', 'modal', 'dropdown', 'popover', 'toast', 'tooltip']) {
      expect(resolveVars(declOf(root, `.z-${name}`, 'z-index'), vars), name).toBe(String(z(name)));
    }
  });
});

describe('overlay tokens: Tailwind preset', () => {
  it('reads colours as rgb(var(--omk-…) / alpha) so the appearance and opacity modifiers work', () => {
    const root = postcss.parse(css);
    const vars = cssVars(css);
    expect(resolveVars(declOf(root, '.bg-overlay-surface', 'background-color'), vars)).toBe('rgb(255 255 255 / 1)');
    expect(resolveVars(declOf(root, '.bg-overlay-backdrop\\/50', 'background-color'), vars)).toBe('rgb(0 0 0 / 0.5)');
    expect(declOf(root, '.bg-overlay-glass\\/95', 'background-color')).toContain('var(--omk-overlay-glass)');
  });

  it('exposes radii and paddings by name', () => {
    const root = postcss.parse(css);
    expect(declOf(root, '.rounded-overlay-modal', 'border-radius')).toBe('var(--omk-overlay-radius-modal)');
    expect(declOf(root, '.rounded-overlay-popup', 'border-radius')).toBe('var(--omk-overlay-radius-popup)');
    expect(declOf(root, '.p-overlay', 'padding')).toBe('var(--omk-overlay-padding)');
    expect(declOf(root, '.p-overlay-compact', 'padding')).toBe('var(--omk-overlay-padding-compact)');
  });
});

describe('overlay tokens: marca-2026 appearance', () => {
  const APPEARANCE = 'marca-2026';
  it('takes the brand: navy text, ice hover, indigo ring, navy backdrop', () => {
    expect(tokenHex(css, '--omk-overlay-surface-foreground', APPEARANCE)).toBe('#23205C');
    expect(tokenHex(css, '--omk-overlay-hover', APPEARANCE)).toBe('#E4F3FF');
    expect(tokenHex(css, '--omk-overlay-ring', APPEARANCE)).toBe('#393689');
    expect(tokenHex(css, '--omk-overlay-backdrop', APPEARANCE)).toBe('#23205C');
  });

  it('does not touch the layout tokens (radii, paddings, z-index)', () => {
    const base = cssVars(css);
    const marca = cssVars(css, APPEARANCE);
    for (const k of Object.keys(base).filter((n) => /^--omk-(overlay-(radius|padding)|z-)/.test(n))) {
      expect(marca[k], k).toBe(base[k]);
    }
  });
});
