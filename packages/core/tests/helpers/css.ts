import { readFileSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import postcss, { type Root, type Rule } from 'postcss';
import tailwindcss from 'tailwindcss';
import config from '../../tailwind.config';

// fileURLToPath(string), not new URL(...): under jsdom the URL global is not Node's
export const corePath = resolve(dirname(fileURLToPath(import.meta.url)), '../..') + '/';
const indexCssPath = `${corePath}src/styles/index.css`;

/** Compiles src/styles/index.css with the real tailwind.config.ts, as `pnpm build:css` does. */
export async function compileKitCss(utilities = ''): Promise<string> {
  const input = readFileSync(indexCssPath, 'utf8');
  const result = await postcss([
    tailwindcss({ ...config, content: [{ raw: utilities, extension: 'html' }] }),
  ]).process(input, { from: indexCssPath });
  return result.css;
}

export type Vars = Record<string, string>;

/**
 * Custom properties that apply to <html> for a given appearance: the `:root`
 * rules overlaid with the `[data-appearance="<name>"]` rules.
 */
export function cssVars(css: string, appearance?: string): Vars {
  const root = postcss.parse(css);
  const base: Vars = {};
  const scoped: Vars = {};
  root.walkRules((rule: Rule) => {
    const isBase = rule.selectors.includes(':root');
    const isAppearance =
      appearance !== undefined &&
      rule.selectors.some(
        (s) => s === `[data-appearance="${appearance}"]` || s === `:root[data-appearance="${appearance}"]`,
      );
    if (!isBase && !isAppearance) return;
    rule.walkDecls((d) => {
      if (d.prop.startsWith('--')) (isAppearance ? scoped : base)[d.prop] = d.value.trim();
    });
  });
  // :root[data-appearance] outranks :root whatever the source order
  return { ...base, ...scoped };
}

/** Replaces var(--x) / var(--x, fallback) with its value (recursively). */
export function resolveVars(value: string, vars: Vars): string {
  let out = value;
  for (let i = 0; i < 10 && out.includes('var('); i++) {
    out = out.replace(/var\((--[\w-]+)(?:,\s*([^)]*))?\)/g, (_m, name: string, fallback?: string) => {
      if (name in vars) return vars[name];
      if (fallback !== undefined) return fallback.trim();
      throw new Error(`Undefined custom property ${name}`);
    });
  }
  return out;
}

export function channelsToHex(channels: string): string {
  const parts = channels.trim().split(/\s+/).map(Number);
  if (parts.length !== 3 || parts.some((n) => !Number.isInteger(n) || n < 0 || n > 255)) {
    throw new Error(`Not an "r g b" channel triplet: "${channels}"`);
  }
  return '#' + parts.map((n) => n.toString(16).padStart(2, '0')).join('').toUpperCase();
}

/** Hex value of a `--omk-*` colour token under an appearance. */
export function tokenHex(css: string, token: string, appearance?: string): string {
  const vars = cssVars(css, appearance);
  if (!(token in vars)) throw new Error(`Token ${token} is not defined`);
  return channelsToHex(vars[token]);
}

export function declOf(root: Root, selector: string, prop: string): string {
  let found: string | undefined;
  root.walkRules((rule) => {
    if (rule.selectors.includes(selector)) {
      rule.walkDecls(prop, (d) => {
        found = d.value;
      });
    }
  });
  if (found === undefined) throw new Error(`No ${prop} in ${selector}`);
  return found;
}

function luminance(hex: string): number {
  const [r, g, b] = [1, 3, 5]
    .map((i) => parseInt(hex.slice(i, i + 2), 16) / 255)
    .map((c) => (c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4));
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}

/** WCAG 2.x contrast ratio between two #RRGGBB colours. */
export function contrast(a: string, b: string): number {
  const [hi, lo] = [luminance(a), luminance(b)].sort((x, y) => y - x);
  return (hi + 0.05) / (lo + 0.05);
}
