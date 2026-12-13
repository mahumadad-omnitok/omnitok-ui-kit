// Types for tokens.js (used by Storybook; the preset itself is plain JS).
export const APPEARANCE_ATTRIBUTE: string;
export const APPEARANCES: string[];
export const brandBase: Record<'indigo' | 'purple' | 'magenta' | 'celeste' | 'ice' | 'navy', string>;
export const TINTS: number[];
export const accessibilityVariants: Record<'celeste-text' | 'magenta-fill', string>;
export const moduleColors: Record<'dsa' | 'content' | 'pim' | 'suite', string>;
export const brandScale: Record<string, string>;
export const actual: Record<string, string>;
export const marca2026: Record<string, string>;
export const overlayActual: Record<string, string>;
export const overlayMarca2026: Record<string, string>;
export const controlActual: Record<string, string>;
export const controlMarca2026: Record<string, string>;
export const overlayLayout: Record<string, string>;
export const zIndexScale: Record<'sticky' | 'overlay' | 'modal' | 'dropdown' | 'popover' | 'toast' | 'tooltip', number>;
export const fonts: Record<'actual' | 'marca-2026', string>;
export const fontDisplay: string[];
export const fontKicker: string[];
export const legacyHexVars: Record<string, string>;
export function hexToChannels(hex: string): string;
export function channelsToHex(channels: string): string;
export function tint(hex: string, pct: number): string;
export function contrastRatio(a: string, b: string): number;
export function appearanceRules(): Record<string, Record<string, string>>;
export interface ContrastPair {
  appearance: 'actual' | 'marca-2026';
  use: string;
  fg: string;
  bg: string;
  min: number;
  ok: boolean;
  note?: string;
}
export const contrastPairs: ContrastPair[];
