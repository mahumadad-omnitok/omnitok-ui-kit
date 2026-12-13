import { clsx, type ClassValue } from 'clsx';
import { extendTailwindMerge } from 'tailwind-merge';
import { zIndexScale } from '../../tokens.js';

// twMerge knows the Tailwind scale only. The overlay utilities (rounded-overlay-*,
// p-overlay, z-modal...) are declared here so that a className passed to a
// component replaces the default of the same kind instead of sitting next to it.
const twMerge = extendTailwindMerge({
  extend: {
    classGroups: {
      z: [{ z: Object.keys(zIndexScale) }],
    },
    theme: {
      borderRadius: ['overlay-modal', 'overlay-alert', 'overlay-popup', 'overlay-item', 'overlay-control'],
      spacing: ['overlay', 'overlay-compact'],
    },
  },
});

/** clsx + tailwind-merge. Only the overlays use it: the kit's own `cn` (utils) is clsx alone. */
export function cn(...inputs: ClassValue[]): string {
  return twMerge(clsx(inputs));
}
