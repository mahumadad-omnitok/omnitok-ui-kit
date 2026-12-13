import { useLayoutEffect } from 'react';
import type { Decorator } from '@storybook/react-vite';
import { APPEARANCE_ATTRIBUTE } from '../../../../../packages/core/tokens.js';

/**
 * Overlays render in a portal under <body>, so the appearance has to be on <html>
 * (as an app does), not on a wrapper. The decorator sets it while the story is
 * mounted and restores it afterwards. Marca 2026 stories use `inline: false` so
 * each one lives in its own iframe in the docs page and they do not collide.
 */
function Appearance({ value, children }: { value: 'actual' | 'marca-2026'; children: React.ReactNode }) {
  useLayoutEffect(() => {
    const root = document.documentElement;
    const previous = root.getAttribute(APPEARANCE_ATTRIBUTE);
    if (value === 'actual') root.removeAttribute(APPEARANCE_ATTRIBUTE);
    else root.setAttribute(APPEARANCE_ATTRIBUTE, value);
    return () => {
      if (previous === null) root.removeAttribute(APPEARANCE_ATTRIBUTE);
      else root.setAttribute(APPEARANCE_ATTRIBUTE, previous);
    };
  }, [value]);
  return <>{children}</>;
}

export const withAppearance =
  (value: 'actual' | 'marca-2026'): Decorator =>
  (Story) => (
    <Appearance value={value}>
      <Story />
    </Appearance>
  );

/** Docs parameters for a story that must render in its own iframe (see above). */
export const ownFrame = { docs: { story: { inline: false, iframeHeight: 460 } } };
