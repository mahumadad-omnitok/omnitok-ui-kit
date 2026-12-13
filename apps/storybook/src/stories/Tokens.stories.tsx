import type { Meta, StoryObj } from '@storybook/react-vite';
import type { CSSProperties } from 'react';
import { Button } from '@omnitok/ui';
import {
  actual,
  brandScale,
  fonts,
  marca2026,
  moduleColors,
  APPEARANCE_ATTRIBUTE,
} from '../../../../packages/core/tokens.js';

const meta: Meta = {
  title: 'Design System/Tokens',
  parameters: { layout: 'fullscreen' },
};
export default meta;

type Appearance = 'actual' | 'marca-2026';

const swatch = (token: string): CSSProperties => ({ backgroundColor: `rgb(var(--omk-${token}))` });

function Swatch({ token, hex, label }: { token: string; hex: string; label?: string }) {
  return (
    <div className="flex items-center gap-3">
      <span className="h-9 w-9 shrink-0 rounded border border-neutral-200" style={swatch(token)} />
      <span className="text-xs leading-tight">
        <span className="block font-semibold text-neutral-800">{label ?? token}</span>
        <span className="block font-mono text-neutral-600">{hex}</span>
      </span>
    </div>
  );
}

const semantic: [string, string][] = [
  ['color-primary', 'primary (CTA)'],
  ['color-primary-dark', 'primary-dark (hover)'],
  ['color-primary-light', 'primary-light'],
  ['color-surface-brand', 'surface-brand'],
  ['color-sidebar', 'sidebar'],
  ['color-accent', 'accent (acento y estado activo)'],
  ['color-accent-dark', 'accent-dark'],
  ['color-accent-light', 'accent-light'],
];

function Column({ appearance }: { appearance: Appearance }) {
  const values = appearance === 'actual' ? actual : marca2026;
  const attrs = appearance === 'actual' ? {} : { [APPEARANCE_ATTRIBUTE]: appearance };
  return (
    <section {...attrs} className="min-w-0 flex-1 rounded-lg border border-neutral-200 bg-white p-6">
      <h2 className="font-display text-2xl font-extrabold text-neutral-900">
        {appearance === 'actual' ? 'Actual (por defecto)' : 'Marca 2026'}
      </h2>
      <p className="kicker mt-1 text-xs text-neutral-600">
        {appearance === 'actual' ? 'sin atributo' : `${APPEARANCE_ATTRIBUTE}="marca-2026"`}
      </p>

      <h3 className="kicker mt-6 text-xs text-neutral-600">Tokens que cambian con la apariencia</h3>
      <div className="mt-3 grid grid-cols-2 gap-3">
        {semantic.map(([token, label]) => (
          <Swatch key={token} token={token} hex={values[token]} label={label} />
        ))}
      </div>

      <h3 className="kicker mt-6 text-xs text-neutral-600">Gráficos (chart-1 a chart-8)</h3>
      <div className="mt-3 flex overflow-hidden rounded border border-neutral-200">
        {[1, 2, 3, 4, 5, 6, 7, 8].map((n) => (
          <span key={n} title={`chart-${n} ${values[`chart-${n}`]}`} className="h-9 flex-1" style={swatch(`chart-${n}`)} />
        ))}
      </div>

      <h3 className="kicker mt-6 text-xs text-neutral-600">Componentes</h3>
      <div className="mt-3 flex flex-wrap items-center gap-3">
        <Button variant="primary">Principal</Button>
        <Button variant="accent">Acento</Button>
        <Button variant="outline">Outline</Button>
      </div>
      <div className="mt-4 rounded bg-sidebar p-3 text-sm text-sidebar-foreground">
        Sidebar · <span className="rounded bg-gradient-active px-2 py-0.5">Ítem activo</span>
      </div>

      <h3 className="kicker mt-6 text-xs text-neutral-600">Tipografía</h3>
      <p className="mt-2 text-sm text-neutral-600">Cuerpo: {fonts[appearance]}</p>
      <p className="font-display text-3xl font-extrabold text-neutral-900">Titular con font-display</p>
      <p className="kicker mt-2 text-sm text-primary">Kicker en Raleway</p>
      <p className="mt-2 text-base text-neutral-800">
        Texto de cuerpo. Nunito es más ancha que Nunito Sans: revisa tablas densas y wizards.
      </p>
    </section>
  );
}

export const LadoALado: StoryObj = {
  name: 'Apariencias lado a lado',
  render: () => (
    <div className="bg-neutral-50 p-6">
      <div className="flex flex-col gap-6 lg:flex-row">
        <Column appearance="actual" />
        <Column appearance="marca-2026" />
      </div>

      <section className="mt-6 rounded-lg border border-neutral-200 bg-white p-6">
        <h2 className="font-display text-2xl font-extrabold text-neutral-900">Marca (constantes)</h2>
        <p className="mt-1 text-sm text-neutral-600">
          Iguales en ambas apariencias. Tintes permitidos: 100 · 70 · 50 · 30 · 10 %. Los tokens celeste-text y
          magenta-fill no son tintes: son el mismo tono oscurecido hasta AA.
        </p>
        <div className="mt-4 grid grid-cols-2 gap-3 md:grid-cols-4 lg:grid-cols-6">
          {Object.entries(brandScale).map(([name, hex]) => (
            <Swatch key={name} token={`brand-${name}`} hex={hex} label={`brand-${name}`} />
          ))}
        </div>
        <h3 className="kicker mt-6 text-xs text-neutral-600">Colores por módulo</h3>
        <div className="mt-3 grid grid-cols-2 gap-3 md:grid-cols-4">
          {Object.entries(moduleColors).map(([name, hex]) => (
            <Swatch key={name} token={`module-${name}`} hex={hex} label={`module-${name}`} />
          ))}
        </div>
      </section>
    </div>
  ),
};
