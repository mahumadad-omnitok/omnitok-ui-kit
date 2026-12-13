import type { Meta, StoryObj } from '@storybook/react-vite';
import { contrastPairs, contrastRatio } from '../../../../packages/core/tokens.js';

const meta: Meta = {
  title: 'Design System/Contraste',
  parameters: {
    layout: 'fullscreen',
    // The page shows failing pairs on purpose (the documented exceptions).
    a11y: { config: { rules: [{ id: 'color-contrast', enabled: false }] } },
  },
};
export default meta;

const groups = [
  { appearance: 'marca-2026', title: 'Marca 2026' },
  { appearance: 'actual', title: 'Actual (por defecto)' },
] as const;

export const TablaDePares: StoryObj = {
  name: 'Tabla de pares',
  render: () => (
    <div className="bg-neutral-50 p-6">
      <h1 className="font-display text-3xl font-extrabold text-neutral-900">Contraste (WCAG 2.x)</h1>
      <p className="mt-2 max-w-3xl text-sm text-neutral-700">
        Texto normal y componentes de texto: mínimo 4,5:1 (AA). Texto grande (≥ 18,7 px bold) y elementos no textuales
        como el foco: mínimo 3:1. Las filas marcadas <strong>Excepción</strong> son pares que el manual o el plan
        prohíben para ese uso: se documentan aquí y no son tokens de texto.
      </p>
      {groups.map(({ appearance, title }) => (
        <section key={appearance} className="mt-6 overflow-x-auto rounded-lg border border-neutral-200 bg-white">
          <h2 className="px-4 pt-4 font-display text-xl font-extrabold text-neutral-900">{title}</h2>
          <table className="mt-2 w-full text-left text-sm">
            <thead className="kicker text-xs text-neutral-600">
              <tr>
                <th className="px-4 py-2">Uso</th>
                <th className="px-4 py-2">Muestra</th>
                <th className="px-4 py-2">Texto / fondo</th>
                <th className="px-4 py-2 text-right">Ratio</th>
                <th className="px-4 py-2 text-right">Mínimo</th>
                <th className="px-4 py-2">Resultado</th>
              </tr>
            </thead>
            <tbody>
              {contrastPairs
                .filter((p) => p.appearance === appearance)
                .map((p) => {
                  const ratio = contrastRatio(p.fg, p.bg);
                  const passes = ratio >= p.min;
                  return (
                    <tr key={p.use} className="border-t border-neutral-200 align-top">
                      <td className="px-4 py-2 text-neutral-800">
                        {p.use}
                        {p.note && <span className="mt-1 block text-xs text-neutral-600">{p.note}</span>}
                      </td>
                      <td className="px-4 py-2">
                        <span
                          className="inline-block rounded border border-neutral-200 px-3 py-1 font-bold"
                          style={{ color: p.fg, backgroundColor: p.bg }}
                        >
                          Aa
                        </span>
                      </td>
                      <td className="px-4 py-2 font-mono text-xs text-neutral-700">
                        {p.fg} / {p.bg}
                      </td>
                      <td className="px-4 py-2 text-right font-mono">{ratio.toFixed(2)}:1</td>
                      <td className="px-4 py-2 text-right font-mono">{p.min}:1</td>
                      <td className="px-4 py-2 font-semibold">
                        {p.ok ? (passes ? 'Pasa' : 'No pasa') : passes ? 'Pasa (revisar)' : 'No pasa · Excepción'}
                      </td>
                    </tr>
                  );
                })}
            </tbody>
          </table>
        </section>
      ))}
    </div>
  ),
};
