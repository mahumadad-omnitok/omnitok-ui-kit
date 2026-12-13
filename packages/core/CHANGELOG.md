# Changelog

Versions before 0.3.0: see `git log`.

## 0.4.0 (in progress)

Overlays moved from admin-ui's local shadcn files to the kit, with the same API. **The default appearance is what admin-ui renders today.** Nothing that existed changes: the compiled CSS keeps every previous rule.

### Added
- `@omnitok/ui/overlays` entry point: `Dialog`, `AlertDialog` and `Sheet` (same exports and props as admin-ui's `ui/dialog.tsx`, `ui/alert-dialog.tsx`, `ui/sheet.tsx`). They stay out of the main entry so apps that do not use them do not need Radix.
- Overlay tokens (`--omk-overlay-*`, "r g b" channels like the rest), default = admin-ui's values: `surface`, `surface-foreground`, `border`, `muted`, `muted-foreground`, `hover`, `hover-foreground`, `background`, `ring`, `backdrop`, and the Dialog glass look (`glass`, `divider`, `title-from/to`, `text-secondary`, `tint-from/to`, `scroll`, `scroll-thumb`). Marca 2026 overrides the brand ones (navy text, ice hover, indigo ring, navy backdrop).
- Radius and padding tokens: `--omk-overlay-radius-{modal,alert,popup,item,control}` (1rem, 0.5rem, calc(0.5rem - 2px), calc(0.5rem - 4px), 0.5rem), `--omk-overlay-padding` (1.5rem), `--omk-overlay-padding-compact` (1rem).
- Z-index scale `--omk-z-{sticky,overlay,modal,dropdown,popover,toast,tooltip}` = 10, 50, 50, 60, 60, 70, 80. admin-ui uses z-50 for everything and relies on portal order; now a popover or menu opened inside a modal is above it.
- Tailwind preset: `overlay-*` colours (`bg-overlay-surface`, `text-overlay-surface-foreground`...), `rounded-overlay-*`, `p-overlay`/`p-overlay-compact`, `z-sticky|overlay|modal|dropdown|popover|toast|tooltip`, and the `tailwindcss-animate` plugin.
- Storybook: Components/Overlays/{Dialog,AlertDialog,Sheet}, each in both appearances.
- Dependencies: `class-variance-authority`, `tailwind-merge`, `tailwindcss-animate`. Optional peer dependencies: `@radix-ui/react-dialog`, `@radix-ui/react-alert-dialog`.

### Requires a decision (design)
- **Dialog and AlertDialog have different radii** (`rounded-2xl` vs `rounded-lg`) and Dialog/AlertDialog/Sheet use `p-6` while popovers use `p-4`. They are separate tokens so the default look is kept; unifying them changes how one of them looks today. Pick one value per kind before merging them.
- **Dialog's "Close" and Command's "Buscar comando"** (sr-only texts) are kept literally as in admin-ui (English and Spanish). Moving them to the kit's i18n would change what a screen reader says today.

### Notes
- `.modal-responsive` / `.modal-scroll` of admin-ui's `index.css` are `.omk-modal-responsive` / `.omk-modal-scroll` in the kit (internal to `Dialog`), so the app's own copies and the kit's do not collide.

## 0.3.0

Tokens of the 2026 brand manual as CSS variables, with two appearances. **The default appearance is exactly the one of 0.2.11**: updating without doing anything changes no colour, font or size of any component.

### Added
- `[data-appearance="marca-2026"]` appearance (on `<html>` or any ancestor): indigo `#393689` as `primary`, purple `#4D4A9D` as `surface-brand`, navy `#23205C` as `sidebar`, magenta only as `accent`, chart palette derived from the brand. It never edits the `:root` values.
- Brand tokens (constant): `brand-{indigo,purple,magenta,celeste,navy}[-70|-50|-30|-10]`, `brand-ice`, `brand-celeste-text`, `brand-magenta-fill`, and `module-{dsa,content,pim,suite}`.
- `primary-foreground` and `sidebar-foreground` (white in both appearances).
- `font-display` (Nunito), `font-kicker` (Raleway) and the `.kicker` utility.
- `@omnitok/ui/fonts-marca-2026.css`: Nunito + Raleway 400-900, loaded only by who uses the appearance.
- `@omnitok/ui/brand`: `OmnitokLogo`, `ModuleLockup`, `ModuleGlyph`, `ModuleAppIcon` and the official brand-kit files in `assets/brand/`.
- Storybook pages *Design System / Tokens* and *Design System / Contraste*.
- Tests (`pnpm --filter @omnitok/ui test`): default values, marca-2026 values, contrast, no hex in `src/components`, brand-kit file hashes.

### Changed (no visual change by default)
- `tailwind.preset.js`: `primary`, `accent`, `sidebar` and `chart-*` are now `rgb(var(--omk-...) / <alpha-value>)` instead of fixed hex; the default values are the previous ones. `gradient-active` and `gradient-brand` use the same variables. The preset now needs `tailwindcss/plugin` (already part of tailwindcss) and ships `tokens.js` next to it in `dist/`.
- `font-sans` is `var(--omk-font-sans)`: `'Nunito Sans', system-ui, sans-serif` by default (as before).
- The legacy `--color-*` variables keep their hex values in `:root`; the marca-2026 appearance also overrides `--color-sidebar`, `--color-primary*` and `--color-accent*`.

### Migration
- **Nothing to do** to stay on the current look.
- To try "Marca 2026": add `data-appearance="marca-2026"` to `<html>` and `import '@omnitok/ui/fonts-marca-2026.css'` once. Remove the attribute to go back.
- If you read `theme('colors.primary')` (or `resolveConfig`) expecting a hex string, you now get `rgb(var(--omk-color-primary) / <alpha-value>)`.
- If you override `--primary`, `--ring` etc. (shadcn), nothing clashes: the kit uses the `--omk-` prefix.
- `primary-dark` and `primary-light` are kept for compatibility; in marca-2026 they are navy and indigo at 70 %.
- Known issue: the five lockup PNG of the brand kit have a flat `#393689` rectangle where the wordmark should be (see `ModuleLockup`). Files are kept as delivered; do not use `ModuleLockup` in screens until design replaces them.
