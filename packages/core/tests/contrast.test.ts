import { beforeAll, describe, expect, it } from 'vitest';
import { contrastPairs } from '../tokens.js';
import { compileKitCss, contrast, cssVars, tokenHex } from './helpers/css';

const APPEARANCE = 'marca-2026';
const WHITE = '#FFFFFF';
const ICE = '#E4F3FF';
const AA = 4.5;
let css: string;

beforeAll(async () => {
  css = await compileKitCss('');
});

// Pairs resolved from the compiled stylesheet (the runtime path), not from tokens.js.
describe('marca-2026 contrast (WCAG AA, 4.5:1)', () => {
  const hex = (token: string) => tokenHex(css, token, APPEARANCE);

  it.each([
    ['text on primary (primary-foreground on primary)', '--omk-color-primary-foreground', '--omk-color-primary'],
    ['text on primary-dark', '--omk-color-primary-foreground', '--omk-color-primary-dark'],
    ['sidebar-foreground on the navy sidebar', '--omk-color-sidebar-foreground', '--omk-color-sidebar'],
    ['text on the purple brand surface', '--omk-color-primary-foreground', '--omk-color-surface-brand'],
    ['white text on magenta-fill', '--omk-color-primary-foreground', '--omk-brand-magenta-fill'],
  ])('%s', (_name, fg, bg) => {
    expect(contrast(hex(fg), hex(bg))).toBeGreaterThanOrEqual(AA);
  });

  it.each([
    ['white', WHITE],
    ['ice', ICE],
  ])('celeste-text on %s', (_name, bg) => {
    expect(contrast(hex('--omk-brand-celeste-text'), bg)).toBeGreaterThanOrEqual(AA);
  });

  it('celeste-text is the documented #1A75A0, not the manual #1F87B5 that fails AA', () => {
    expect(hex('--omk-brand-celeste-text')).toBe('#1A75A0');
    expect(contrast('#1F87B5', WHITE)).toBeLessThan(AA);
    expect(contrast('#1F87B5', ICE)).toBeLessThan(AA);
  });

  it('keeps the actual appearance readable too', () => {
    const actual = (t: string) => tokenHex(css, t);
    expect(contrast(actual('--omk-color-primary-foreground'), actual('--omk-color-primary'))).toBeGreaterThanOrEqual(AA);
    expect(contrast(actual('--omk-color-sidebar-foreground'), actual('--omk-color-sidebar'))).toBeGreaterThanOrEqual(AA);
  });
});

describe('forbidden pairs are exceptions, not text tokens', () => {
  it('white on magenta #FF177B at normal size fails AA', () => {
    expect(contrast(WHITE, '#FF177B')).toBeLessThan(AA);
  });

  it('no foreground token is declared for magenta or celeste fills', () => {
    const names = Object.keys(cssVars(css, APPEARANCE));
    expect(names.filter((n) => /accent-foreground|magenta-foreground|celeste-foreground|module-.*-foreground/.test(n))).toEqual([]);
  });

  it('every foreground token passes AA over the token it is named after', () => {
    const vars = cssVars(css, APPEARANCE);
    for (const fg of Object.keys(vars).filter((k) => k.endsWith('-foreground'))) {
      const bg = fg.replace('-foreground', '');
      expect(vars[bg], `${bg} must exist for ${fg}`).toBeDefined();
      expect(contrast(tokenHex(css, fg, APPEARANCE), tokenHex(css, bg, APPEARANCE)), fg).toBeGreaterThanOrEqual(AA);
    }
  });
});

describe('contrast table of the Storybook page', () => {
  it.each(contrastPairs.map((p) => [p.use, p] as const))('%s', (_use, pair) => {
    const ratio = contrast(pair.fg, pair.bg);
    // the table never lies: `ok` is exactly "ratio reaches the threshold of that use"
    expect(ratio >= pair.min).toBe(pair.ok);
    // an exception must say why
    if (!pair.ok) expect(pair.note).toBeTruthy();
  });

  it('documents the white-on-magenta exception', () => {
    const pair = contrastPairs.find((p) => p.use.includes('blanco normal sobre magenta'));
    expect(pair).toBeDefined();
    expect(pair!.ok).toBe(false);
  });
});
