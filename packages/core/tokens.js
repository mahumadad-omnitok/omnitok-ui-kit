// Design tokens of @omnitok/ui: one source for the Tailwind preset, the CSS
// variables and the Storybook pages (tokens and contrast).
//
// Colours are CSS variables holding "r g b" channels (prefix --omk-, so they do
// not clash with the shadcn variables --primary, --ring... of the consumers) and
// Tailwind reads them as rgb(var(--omk-...) / <alpha-value>).
//
// Two appearances:
//   actual      the default, exactly what 0.2.x shipped. Lives in :root.
//   marca-2026  the 2026 brand manual. Applies under [data-appearance="marca-2026"]
//               on <html> or any ancestor, and never edits the :root values.

export const APPEARANCE_ATTRIBUTE = 'data-appearance';
export const APPEARANCES = ['actual', 'marca-2026'];

// ---------------------------------------------------------------------------
// Brand manual 2026 (brand-kit/README.md). Constant in every appearance.
// ---------------------------------------------------------------------------

/** Base colours of the manual. */
export const brandBase = {
  indigo: '#393689', // main · DSA
  purple: '#4D4A9D', // backgrounds
  magenta: '#FF177B', // accent · Content
  celeste: '#6EC1E4', // support · PIM
  ice: '#E4F3FF', // light backgrounds
  navy: '#23205C', // Suite / dark text
};

/** The only tints the manual allows (percentage of colour over white). */
export const TINTS = [70, 50, 30, 10];

/**
 * Accessibility variants. They are not tints: they are the same hue darkened
 * until the contrast reaches WCAG AA (4.5:1) where the manual value does not.
 *  - celeste-text: the manual gives #1F87B5 for text, which reaches only 4.05:1
 *    on white and 3.58:1 on ice. #1A75A0 gives 5.13:1 and 4.53:1.
 *  - magenta-fill: #FF177B under white text is 3.71:1. #E0156D is 4.67:1 and is
 *    the magenta to use when a fill has to carry normal-size white text.
 */
export const accessibilityVariants = {
  'celeste-text': '#1A75A0',
  'magenta-fill': '#E0156D',
};

/** Colour of each module (manual: DSA indigo, Content magenta, PIM celeste, Suite navy). */
export const moduleColors = {
  dsa: brandBase.indigo,
  content: brandBase.magenta,
  pim: brandBase.celeste,
  suite: brandBase.navy,
};

// ---------------------------------------------------------------------------
// Helpers
// ---------------------------------------------------------------------------

export const hexToChannels = (hex) =>
  [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16)).join(' ');

export const channelsToHex = (channels) =>
  '#' +
  channels
    .trim()
    .split(/\s+/)
    .map((n) => Number(n).toString(16).padStart(2, '0'))
    .join('')
    .toUpperCase();

/** `pct` percent of `hex` over white, as a hex colour. */
export const tint = (hex, pct) =>
  '#' +
  [1, 3, 5]
    .map((i) => Math.round(parseInt(hex.slice(i, i + 2), 16) * (pct / 100) + 255 * (1 - pct / 100)))
    .map((n) => n.toString(16).padStart(2, '0'))
    .join('')
    .toUpperCase();

const luminance = (hex) => {
  const [r, g, b] = [1, 3, 5]
    .map((i) => parseInt(hex.slice(i, i + 2), 16) / 255)
    .map((c) => (c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4));
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
};

/** WCAG 2.x contrast ratio between two #RRGGBB colours. */
export const contrastRatio = (a, b) => {
  const [hi, lo] = [luminance(a), luminance(b)].sort((x, y) => y - x);
  return (hi + 0.05) / (lo + 0.05);
};

// ---------------------------------------------------------------------------
// Constant brand tokens: --omk-brand-*, --omk-module-*
// ---------------------------------------------------------------------------

/** name -> hex, e.g. 'indigo', 'indigo-70', 'celeste-text', 'ice'. */
export const brandScale = (() => {
  const scale = {};
  for (const name of ['indigo', 'purple', 'magenta', 'celeste', 'navy']) {
    scale[name] = brandBase[name];
    for (const pct of TINTS) scale[`${name}-${pct}`] = tint(brandBase[name], pct);
  }
  scale.ice = brandBase.ice;
  Object.assign(scale, accessibilityVariants);
  return scale;
})();

// ---------------------------------------------------------------------------
// Appearances: the tokens that change with the appearance
// ---------------------------------------------------------------------------

/** "Actual": the values 0.2.11 shipped. Do not edit without a major decision. */
export const actual = {
  'color-sidebar': '#211F4B',
  'color-sidebar-foreground': '#FFFFFF',
  'color-primary': '#4D4A9D',
  'color-primary-dark': '#3D3A8C',
  'color-primary-light': '#6B68B3',
  'color-primary-foreground': '#FFFFFF',
  'color-accent': '#FF177B',
  'color-accent-dark': '#E0156D',
  'color-accent-light': '#FF4A96',
  'color-surface-brand': '#4D4A9D',
  'chart-1': '#4D4A9D',
  'chart-2': '#FF177B',
  'chart-3': '#00C49F',
  'chart-4': '#FFBB28',
  'chart-5': '#0088FE',
  'chart-6': '#FF8042',
  'chart-7': '#8884D8',
  'chart-8': '#82CA9D',
};

/** "Marca 2026": indigo is the CTA, purple the brand surface, magenta only accent. */
export const marca2026 = {
  'color-sidebar': brandScale.navy,
  'color-sidebar-foreground': '#FFFFFF',
  'color-primary': brandScale.indigo,
  'color-primary-dark': brandScale.navy, // hover/pressed
  'color-primary-light': brandScale['indigo-70'],
  'color-primary-foreground': '#FFFFFF', // 10.18:1
  'color-accent': brandScale.magenta, // accent and active state, never a text-bearing fill
  'color-accent-dark': brandScale['magenta-fill'],
  'color-accent-light': brandScale['magenta-70'],
  'color-surface-brand': brandScale.purple,
  // Charts: derived from the brand (base colours, celeste-text and allowed tints).
  'chart-1': brandScale.indigo,
  'chart-2': brandScale.magenta,
  'chart-3': brandScale['celeste-text'],
  'chart-4': brandScale['indigo-50'],
  'chart-5': brandScale['magenta-50'],
  'chart-6': brandScale.celeste,
  'chart-7': brandScale.navy,
  'chart-8': brandScale['purple-70'],
};

export const fonts = {
  actual: "'Nunito Sans', system-ui, sans-serif",
  'marca-2026': "'Nunito', system-ui, sans-serif",
};
export const fontDisplay = ['Nunito', 'Nunito Sans', 'system-ui', 'sans-serif'];
export const fontKicker = ['Raleway', 'Nunito Sans', 'system-ui', 'sans-serif'];


// ---------------------------------------------------------------------------
// Overlays (Dialog, AlertDialog, Sheet, Popover, menus, Tooltip, HoverCard, Command)
// ---------------------------------------------------------------------------

/**
 * Surface neutrals of the overlays, "actual" appearance. They are the values
 * admin-ui renders today (its shadcn variables --popover, --border, --muted,
 * --accent, --background, --ring and the Tailwind grays of Dialog), so moving the
 * components to the kit changes nothing. Do not edit without a major decision.
 */
export const overlayActual = {
  'overlay-surface': '#FFFFFF',
  'overlay-surface-foreground': '#111827',
  'overlay-border': '#E5E7EB',
  'overlay-muted': '#F3F4F6',
  'overlay-muted-foreground': '#6B7280',
  'overlay-hover': '#F3F4F6',
  'overlay-hover-foreground': '#384352',
  'overlay-background': '#F9FAFB',
  'overlay-ring': '#4C499C',
  'overlay-backdrop': '#000000',
  // Dialog "glass" look (admin-ui writes these as Tailwind gray/blue/purple classes)
  'overlay-glass': '#FFFFFF',
  'overlay-divider': '#F3F4F6',
  'overlay-title-from': '#111827',
  'overlay-title-to': '#374151',
  'overlay-text-secondary': '#4B5563',
  'overlay-tint-from': '#EFF6FF',
  'overlay-tint-to': '#FAF5FF',
  'overlay-scroll': '#9CA3AF',
  'overlay-scroll-thumb': '#D1D5DB',
};

/** Overlays in marca-2026: navy text, ice surfaces for hover and background, indigo ring and navy backdrop. */
export const overlayMarca2026 = {
  'overlay-surface-foreground': brandScale.navy,
  'overlay-border': brandScale['indigo-10'],
  'overlay-muted': brandScale.ice,
  'overlay-muted-foreground': brandScale['navy'],
  'overlay-hover': brandScale.ice,
  'overlay-hover-foreground': brandScale.navy,
  'overlay-background': brandScale.ice,
  'overlay-ring': brandScale.indigo,
  'overlay-backdrop': brandScale.navy,
  'overlay-divider': brandScale['indigo-10'],
  'overlay-title-from': brandScale.navy,
  'overlay-title-to': brandScale.indigo,
  'overlay-text-secondary': brandScale.navy,
  'overlay-tint-from': brandScale.ice,
  'overlay-tint-to': brandScale['purple-10'],
};

// ---------------------------------------------------------------------------
// Controls (Button "outline-neutral": secondary buttons with a grey border)
// ---------------------------------------------------------------------------

/**
 * "Actual": what admin-ui's secondary buttons render today
 * (`border-neutral-400 bg-white text-foreground hover:bg-neutral-50`). Do not
 * edit without a major decision. neutral-400 is only 2.52:1 on white, below the
 * 3:1 that WCAG 1.4.11 asks of a border that is the only edge of a control; it is
 * kept so moving the buttons to the kit changes nothing, and marca-2026 fixes it.
 */
export const controlActual = {
  'control-surface': '#FFFFFF',
  'control-surface-foreground': '#111827',
  'control-border': '#A3A3A3',
  'control-hover': '#FAFAFA',
};

/** Controls in marca-2026: navy text, ice hover, navy-70 border (5.64:1 on white, 4.99:1 on ice). */
export const controlMarca2026 = {
  'control-surface-foreground': brandScale.navy,
  'control-border': brandScale['navy-70'],
  'control-hover': brandScale.ice,
};

/**
 * Overlay radii and paddings (same in every appearance). One token per kind of
 * overlay, each with the value its admin-ui component has today: Dialog is
 * rounded-2xl and AlertDialog rounded-lg, so they stay two tokens until design
 * picks one value (see CHANGELOG, "requires a decision").
 */
export const overlayLayout = {
  '--omk-overlay-radius-modal': '1rem',
  '--omk-overlay-radius-alert': '0.5rem',
  '--omk-overlay-radius-popup': 'calc(0.5rem - 2px)',
  '--omk-overlay-radius-item': 'calc(0.5rem - 4px)',
  '--omk-overlay-radius-control': '0.5rem',
  '--omk-overlay-padding': '1.5rem',
  '--omk-overlay-padding-compact': '1rem',
};

/**
 * Stacking order. admin-ui puts every overlay on z-50 and relies on the order of
 * the portals in the DOM; here a popover, menu or select opened from inside a
 * modal is always above it. Modal and backdrop keep 50.
 */
export const zIndexScale = {
  sticky: 10,
  overlay: 50,
  modal: 50,
  dropdown: 60,
  popover: 60,
  toast: 70,
  tooltip: 80,
};

/** Legacy hex variables of styles/index.css that the appearance also overrides. */
export const legacyHexVars = {
  'color-sidebar': '--color-sidebar',
  'color-primary': '--color-primary',
  'color-primary-dark': '--color-primary-dark',
  'color-primary-light': '--color-primary-light',
  'color-accent': '--color-accent',
  'color-accent-dark': '--color-accent-dark',
  'color-accent-light': '--color-accent-light',
};

const channelVars = (tokens) =>
  Object.fromEntries(Object.entries(tokens).map(([k, hex]) => [`--omk-${k}`, hexToChannels(hex)]));

/** CSS declarations of every appearance, keyed by selector. Used by the preset plugin. */
export const appearanceRules = () => {
  const brand = Object.fromEntries(
    Object.entries(brandScale).map(([k, hex]) => [`--omk-brand-${k}`, hexToChannels(hex)]),
  );
  const modules = Object.fromEntries(
    Object.entries(moduleColors).map(([k, hex]) => [`--omk-module-${k}`, hexToChannels(hex)]),
  );
  const legacy = Object.fromEntries(
    Object.entries(legacyHexVars).map(([k, v]) => [v, marca2026[k]]),
  );
  const selector = `[${APPEARANCE_ATTRIBUTE}="marca-2026"]`;
  return {
    ':root': {
      ...channelVars(actual),
      ...channelVars(overlayActual),
      ...channelVars(controlActual),
      ...overlayLayout,
      ...Object.fromEntries(Object.entries(zIndexScale).map(([k, v]) => [`--omk-z-${k}`, String(v)])),
      ...brand,
      ...modules,
      '--omk-font-sans': fonts.actual,
    },
    // :root[...] outranks :root, so the appearance wins wherever it is declared
    [`:root${selector}, ${selector}`]: {
      ...channelVars(marca2026),
      ...channelVars(overlayMarca2026),
      ...channelVars(controlMarca2026),
      ...legacy,
      '--omk-font-sans': fonts['marca-2026'],
    },
  };
};

// ---------------------------------------------------------------------------
// Contrast table (Storybook "Contraste" page and tests)
// ---------------------------------------------------------------------------

const WHITE = '#FFFFFF';
const AA = 4.5;
const LARGE = 3; // large text (>= 18.7 px bold / 24 px) and UI components

/**
 * Pairs used by the kit. `min` is the WCAG threshold for the use of the pair.
 * `ok: false` rows are pairs the manual or the plan forbid for that use: they
 * stay documented as exceptions and must never become a text token.
 */
export const contrastPairs = [
  // --- Marca 2026, pairs that carry text -----------------------------------
  { appearance: 'marca-2026', use: 'Botón principal: texto sobre primary (índigo)', fg: WHITE, bg: brandScale.indigo, min: AA, ok: true },
  { appearance: 'marca-2026', use: 'Hover del botón principal: texto sobre primary-dark (navy)', fg: WHITE, bg: brandScale.navy, min: AA, ok: true },
  { appearance: 'marca-2026', use: 'Sidebar: sidebar-foreground sobre navy', fg: WHITE, bg: brandScale.navy, min: AA, ok: true },
  { appearance: 'marca-2026', use: 'Superficie de marca: texto blanco sobre púrpura', fg: WHITE, bg: brandScale.purple, min: AA, ok: true },
  { appearance: 'marca-2026', use: 'Texto índigo sobre blanco', fg: brandScale.indigo, bg: WHITE, min: AA, ok: true },
  { appearance: 'marca-2026', use: 'Texto índigo sobre hielo', fg: brandScale.indigo, bg: brandBase.ice, min: AA, ok: true },
  { appearance: 'marca-2026', use: 'Texto navy sobre blanco', fg: brandScale.navy, bg: WHITE, min: AA, ok: true },
  { appearance: 'marca-2026', use: 'Texto navy sobre hielo', fg: brandScale.navy, bg: brandBase.ice, min: AA, ok: true },
  { appearance: 'marca-2026', use: 'Celeste de texto (celeste-text) sobre blanco', fg: brandScale['celeste-text'], bg: WHITE, min: AA, ok: true },
  { appearance: 'marca-2026', use: 'Celeste de texto (celeste-text) sobre hielo', fg: brandScale['celeste-text'], bg: brandBase.ice, min: AA, ok: true },
  { appearance: 'marca-2026', use: 'Texto blanco sobre magenta-fill (magenta que sí lleva texto)', fg: WHITE, bg: brandScale['magenta-fill'], min: AA, ok: true },
  // --- Marca 2026, non-text and large-text uses ----------------------------
  { appearance: 'marca-2026', use: 'Foco (ring índigo) sobre blanco', fg: brandScale.indigo, bg: WHITE, min: LARGE, ok: true },
  { appearance: 'marca-2026', use: 'Foco (ring índigo) sobre hielo', fg: brandScale.indigo, bg: brandBase.ice, min: LARGE, ok: true },
  { appearance: 'marca-2026', use: 'Ítem activo del sidebar: blanco sobre magenta, solo label ≥ 18,7 px bold', fg: WHITE, bg: brandBase.magenta, min: LARGE, ok: true },
  { appearance: 'marca-2026', use: 'Botón outline-neutral: borde (control-border) sobre blanco', fg: controlMarca2026['control-border'], bg: WHITE, min: LARGE, ok: true },
  { appearance: 'marca-2026', use: 'Botón outline-neutral: borde (control-border) sobre hielo', fg: controlMarca2026['control-border'], bg: brandBase.ice, min: LARGE, ok: true },
  // --- Excepciones documentadas: no son tokens de texto --------------------
  { appearance: 'marca-2026', use: 'EXCEPCIÓN · Texto blanco normal sobre magenta (#FF177B)', fg: WHITE, bg: brandBase.magenta, min: AA, ok: false, note: 'El manual lo prohíbe en tamaño normal. Usar magenta-fill o un label ≥ 18,7 px bold.' },
  { appearance: 'marca-2026', use: 'EXCEPCIÓN · Texto magenta sobre blanco', fg: brandBase.magenta, bg: WHITE, min: AA, ok: false, note: 'Magenta solo como acento o estado activo; nunca texto de cuerpo.' },
  { appearance: 'marca-2026', use: 'EXCEPCIÓN · Celeste #6EC1E4 como texto o ícono informativo sobre blanco', fg: brandBase.celeste, bg: WHITE, min: AA, ok: false, note: 'Solo decoración y fondos. Para texto, celeste-text.' },
  { appearance: 'marca-2026', use: 'SUPERADO · Celeste de texto del manual #1F87B5 sobre blanco', fg: '#1F87B5', bg: WHITE, min: AA, ok: false, note: 'No llega a AA; reemplazado por celeste-text (#1A75A0).' },
  { appearance: 'marca-2026', use: 'SUPERADO · Celeste de texto del manual #1F87B5 sobre hielo', fg: '#1F87B5', bg: brandBase.ice, min: AA, ok: false, note: 'No llega a AA; reemplazado por celeste-text (#1A75A0).' },
  // --- Actual (default) ----------------------------------------------------
  { appearance: 'actual', use: 'Botón principal: texto blanco sobre primary', fg: WHITE, bg: actual['color-primary'], min: AA, ok: true },
  { appearance: 'actual', use: 'EXCEPCIÓN · Botón outline-neutral: borde neutral-400 sobre blanco', fg: controlActual['control-border'], bg: WHITE, min: LARGE, ok: false, note: 'Es el borde que admin-ui usa hoy; no llega a 3:1 (1.4.11). Se conserva para no cambiar nada; marca-2026 lo corrige.' },
  { appearance: 'actual', use: 'Sidebar: texto blanco sobre sidebar', fg: WHITE, bg: actual['color-sidebar'], min: AA, ok: true },
];
