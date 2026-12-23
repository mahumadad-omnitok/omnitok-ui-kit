// @vitest-environment jsdom
import { cleanup, render, screen } from '@testing-library/react';
import { afterEach, describe, expect, it } from 'vitest';
import { Button, LoginPage } from '../src';

afterEach(cleanup);

const tokens = (el: Element) => Array.from(el.classList);

/** Class tokens that `Button` renders for a variant, read from the component itself. */
function variantTokens(variant: 'primary' | 'accent') {
  const { unmount } = render(<Button variant={variant}>x</Button>);
  const out = tokens(screen.getByRole('button'));
  unmount();
  return out;
}

describe('LoginPage submit button (Marca 2026: CTA is primary, accent is for accents)', () => {
  it.each(['gradient', 'split', 'centered'] as const)('uses the primary variant and not accent (%s)', (variant) => {
    const primary = variantTokens('primary');
    const accent = variantTokens('accent');
    const onlyPrimary = primary.filter((c) => !accent.includes(c));
    const onlyAccent = accent.filter((c) => !primary.includes(c));
    expect(onlyPrimary.length).toBeGreaterThan(0);
    expect(onlyAccent.length).toBeGreaterThan(0);

    render(<LoginPage language="es" variant={variant} />);
    const submit = screen.getByRole('button', { name: 'Iniciar Sesión' });
    expect(submit.getAttribute('type')).toBe('submit');
    const got = tokens(submit);
    onlyPrimary.forEach((c) => expect(got).toContain(c));
    onlyAccent.forEach((c) => expect(got).not.toContain(c));
  });
});

describe('LoginPage titles (Marca 2026: titles use font-display)', () => {
  it('puts font-display on the form title', () => {
    render(<LoginPage language="es" />);
    expect(tokens(screen.getByRole('heading', { level: 1 }))).toContain('font-display');
  });

  it('puts font-display on the hero title of the split panel', () => {
    render(<LoginPage language="es" variant="split" />);
    expect(tokens(screen.getByRole('heading', { level: 2 }))).toContain('font-display');
  });
});
