import { createHash } from 'node:crypto';
import { readdirSync, readFileSync, statSync } from 'node:fs';
import { join, relative } from 'node:path';
import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { describe, expect, it } from 'vitest';
import { ModuleAppIcon, ModuleGlyph, ModuleLockup, OmnitokLogo } from '../src/brand';
import { corePath } from './helpers/css';

const brandDir = join(corePath, '../../assets/brand');

const listFiles = (dir: string): string[] =>
  readdirSync(dir).flatMap((e) => {
    const p = join(dir, e);
    return statSync(p).isDirectory() ? listFiles(p) : [p];
  });

describe('brand-kit files', () => {
  // SHA256SUMS holds the hashes of the files as delivered in brand-kit/.
  const sums = Object.fromEntries(
    readFileSync(join(brandDir, 'SHA256SUMS'), 'utf8')
      .trim()
      .split('\n')
      .map((l) => {
        const [hash, path] = l.split(/\s+/);
        return [path, hash];
      }),
  );

  it('are byte-identical to the manual (same hash), with no extras and none missing', () => {
    const files = listFiles(brandDir)
      .map((f) => relative(brandDir, f))
      .filter((f) => f !== 'SHA256SUMS')
      .sort();
    expect(files).toEqual(Object.keys(sums).sort());
    for (const f of files) {
      const hash = createHash('sha256').update(readFileSync(join(brandDir, f))).digest('hex');
      expect(hash, f).toBe(sums[f]);
    }
  });
});

const html = (el: Parameters<typeof renderToStaticMarkup>[0]) => renderToStaticMarkup(el);
const srcOf = (markup: string) => /src="([^"]+)"/.exec(markup)![1];

describe('brand components', () => {
  it.each([
    ['horizontal', 'omnitok-logo-horizontal.png', 674, 134],
    ['purple', 'omnitok-logo-purple.png', 490, 500],
    ['transparent', 'omnitok-logo-transparent.png', 490, 500],
    ['isotipo', 'omnitok-isotipo.png', 365, 410],
  ] as const)('OmnitokLogo variant=%s renders %s', (variant, file, width, height) => {
    const markup = html(createElement(OmnitokLogo, { variant }));
    expect(srcOf(markup)).toContain(file);
    expect(markup).toContain(`width="${width}"`);
    expect(markup).toContain(`height="${height}"`);
    expect(markup).toContain('alt="Omnitok"');
  });

  it('OmnitokLogo defaults to the horizontal logo and lets the caller size it', () => {
    const markup = html(createElement(OmnitokLogo, { className: 'h-8 w-auto', alt: 'Inicio' }));
    expect(srcOf(markup)).toContain('omnitok-logo-horizontal.png');
    expect(markup).toContain('class="h-8 w-auto"');
    expect(markup).toContain('alt="Inicio"');
  });

  it.each([
    ['solo', 'omnitok-solo.png', 'Omnitok'],
    ['dsa', 'omnitok-dsa.png', 'Omnitok DSA'],
    ['content', 'omnitok-content.png', 'Omnitok Content'],
    ['pim', 'omnitok-pim.png', 'Omnitok PIM'],
    ['suite', 'omnitok-suite.png', 'Omnitok Suite'],
  ] as const)('ModuleLockup module=%s renders %s with the endorsed name', (module, file, alt) => {
    const markup = html(createElement(ModuleLockup, { module }));
    expect(srcOf(markup)).toContain(file);
    expect(markup).toContain(`alt="${alt}"`);
  });

  it.each([
    ['dsa', 'burbuja-dsa.svg', 'Omnitok DSA'],
    ['content', 'burbuja-content.svg', 'Omnitok Content'],
    ['pim', 'burbuja-pim.svg', 'Omnitok PIM'],
  ] as const)('ModuleGlyph module=%s', (module, file, alt) => {
    const markup = html(createElement(ModuleGlyph, { module }));
    expect(srcOf(markup)).toContain(file);
    expect(markup).toContain(`alt="${alt}"`);
  });

  it.each([
    ['dsa', 'Omnitok DSA'],
    ['content', 'Omnitok Content'],
    ['pim', 'Omnitok PIM'],
    ['suite', 'Omnitok Suite'],
  ] as const)('ModuleAppIcon module=%s', (module, alt) => {
    const markup = html(createElement(ModuleAppIcon, { module }));
    expect(srcOf(markup)).toContain(`iconos-app/${module}.svg`);
    expect(markup).toContain(`alt="${alt}"`);
    expect(markup).toContain('width="104"');
  });

  it('every glyph and app icon is a different image', () => {
    const srcs = [
      ...(['dsa', 'content', 'pim'] as const).map((m) => srcOf(html(createElement(ModuleGlyph, { module: m })))),
      ...(['dsa', 'content', 'pim', 'suite'] as const).map((m) => srcOf(html(createElement(ModuleAppIcon, { module: m })))),
    ];
    expect(new Set(srcs).size).toBe(srcs.length);
  });

  it('never writes the name wrongly (OMNITOK, OmniTok, Suite Omnitok)', () => {
    const source = readFileSync(join(corePath, 'src/brand/logos.tsx'), 'utf8');
    expect(source).not.toMatch(/OMNITOK|OmniTok|Suite Omnitok|Omnitok Full/);
  });
});
