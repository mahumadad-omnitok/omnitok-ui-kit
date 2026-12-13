# Changelog

Versions before 0.3.0: see `git log`.

## 0.5.0

Two additions to `Button` so admin-ui can drop its raw `<button>` elements (OKN-1170). Nothing that existed changes: the compiled CSS keeps every previous rule, and the default appearance is what admin-ui renders today.

### Added
- `Button` variant `outline-neutral`: secondary button with a 1px grey border, white surface and a light hover (`bg-control-surface text-control-surface-foreground border border-control-border hover:bg-control-hover focus:ring-primary`). It is **not** `outline` (2px primary border that fills with primary on hover), which is unchanged. The name pairs with `outline` and says how it differs; `neutral` was taken by the filled grey button. Works with `loading`, `disabled`, `fullWidth` and the sizes. Use `size="sm"` plus `className="min-h-11"` for admin-ui's `min-h-11 rounded-md border ... px-3 text-sm` buttons.
- `Button` size `icon-xs`, for the small X that removes or clears something inside a chip or a search box: a 16px box (`h-4 w-4 p-0 shrink-0`) with a 12px icon (`[&_svg]:size-3`) and a 32px touch area made with a `before:` pseudo-element (`before:absolute before:-inset-2`), so the chip does not grow. The spinner is 12px. It has no text: **`aria-label` is required** (documented in Storybook). The size sets `position: relative` to anchor the touch area; to place it with `absolute`, wrap it in an element.
- Control tokens (`--omk-control-*`, "r g b" channels), used by `outline-neutral`: `surface`, `surface-foreground`, `border`, `hover`. Default = admin-ui's classes: white, `#111827` (its `--foreground`), neutral-400 `#A3A3A3`, neutral-50 `#FAFAFA`. Marca 2026: white, navy text, navy-70 border `#65638D`, ice hover. Tailwind preset: `bg-control-surface`, `text-control-surface-foreground`, `border-control-border`, `bg-control-hover`.
- Storybook: Button stories for `outline-neutral` (both appearances) and `icon-xs` (chips and search box), and the new contrast pairs in Design System/Contraste.
- Tests: `tests/button.test.tsx` (there was none for `Button`): classes, focus ring, disabled/loading, compiled CSS of the tokens in both appearances, contrast, touch area of `icon-xs`, and the existing sizes unchanged.

### Requires a decision (design)
- **The default `outline-neutral` border is neutral-400 (2.52:1 on white), below the 3:1 that WCAG 1.4.11 asks of a control edge.** It is kept so moving admin-ui's buttons changes nothing. Marca 2026 already uses a border that passes (navy-70, 5.64:1 on white, 4.99:1 on ice). Darkening the default (e.g. neutral-500, 4.74:1) is a one-token change in `controlActual`, listed in the contrast page as an exception.
- **`outline-neutral` hover is neutral-50** (admin-ui's `hover:bg-neutral-50`), lighter than the overlay hover (`#F3F4F6`) used by the menus.

### Migration (admin-ui)
- Replace the raw `<button className="min-h-11 rounded-md border border-neutral-400 bg-white px-3 text-sm font-semibold ...">` with `<Button variant="outline-neutral" size="sm" className="min-h-11">`. The kit's base adds `font-medium` and `focus:ring-offset-2`; pass `className="font-semibold"` if the weight matters. A different text colour (`text-primary`) goes in `className` too: the kit does not merge conflicting classes, so check the result in the compiled CSS order.
- Replace the chip/search X buttons with `<Button size="icon-xs" variant="neutral" ghost aria-label="..."><X /></Button>` (the SVG is sized by the button).
- Update `@omnitok/ui` to ≥ 0.5.0 and keep the preset: the new colours are registered there.

## 0.4.0

Overlays moved from admin-ui's local shadcn files to the kit, with the same API. **The default appearance is what admin-ui renders today.** Nothing that existed changes: the compiled CSS keeps every previous rule.

### Added
- `@omnitok/ui/overlays` entry point: the nine overlays of admin-ui's `components/ui`, with the same exports and props as its shadcn files: `Dialog`, `AlertDialog`, `Sheet`, `Popover`, `DropdownMenu`, `Tooltip`, `HoverCard`, `ContextMenu` and `Command` (+ `CommandDialog`). They stay out of the main entry so apps that do not use them do not need Radix.
- Overlay tokens (`--omk-overlay-*`, "r g b" channels like the rest), default = admin-ui's values: `surface`, `surface-foreground`, `border`, `muted`, `muted-foreground`, `hover`, `hover-foreground`, `background`, `ring`, `backdrop`, and the Dialog glass look (`glass`, `divider`, `title-from/to`, `text-secondary`, `tint-from/to`, `scroll`, `scroll-thumb`). Marca 2026 overrides the brand ones (navy text, ice hover, indigo ring, navy backdrop).
- Radius and padding tokens: `--omk-overlay-radius-{modal,alert,popup,item,control}` (1rem, 0.5rem, calc(0.5rem - 2px), calc(0.5rem - 4px), 0.5rem), `--omk-overlay-padding` (1.5rem), `--omk-overlay-padding-compact` (1rem).
- Z-index scale `--omk-z-{sticky,overlay,modal,dropdown,popover,toast,tooltip}` = 10, 50, 50, 60, 60, 70, 80. admin-ui uses z-50 for everything and relies on portal order; now a popover or menu opened inside a modal is above it.
- Tailwind preset: `overlay-*` colours (`bg-overlay-surface`, `text-overlay-surface-foreground`...), `rounded-overlay-*`, `p-overlay`/`p-overlay-compact`, `z-sticky|overlay|modal|dropdown|popover|toast|tooltip`, and the `tailwindcss-animate` plugin.
- Storybook: Components/Overlays/{Dialog,AlertDialog,Sheet,Popover,DropdownMenu,Tooltip,HoverCard,ContextMenu,Command}, each in both appearances.
- Dependencies: `class-variance-authority`, `tailwind-merge`, `tailwindcss-animate`. Optional peer dependencies (same ranges as admin-ui): `@radix-ui/react-{dialog,alert-dialog,popover,dropdown-menu,tooltip,hover-card,context-menu}` and `cmdk`.

### Requires a decision (design)
- **Dialog and AlertDialog have different radii** (`rounded-2xl` vs `rounded-lg`) and Dialog/AlertDialog/Sheet use `p-6` while popovers use `p-4`. They are separate tokens so the default look is kept; unifying them changes how one of them looks today. Pick one value per kind before merging them.
- **Dialog's "Close" and Command's "Buscar comando"** (sr-only texts) are kept literally as in admin-ui (English and Spanish). Moving them to the kit's i18n would change what a screen reader says today.

### Migration (admin-ui and other shadcn apps)
- Install nothing new for the Radix packages admin-ui already has (same ranges; keep one copy). Add `@omnitok/ui` ≥ 0.4.0 and use the preset (it now registers `tailwindcss-animate`: **remove it from your own `plugins`**; if both stay, every `animate-in`/`duration-*` rule and `@keyframes enter/exit` is emitted twice, identical, which is harmless but doubles that CSS).
- Replace `@/components/ui/<name>` with a re-export of `@omnitok/ui/overlays`: `export * from '@omnitok/ui/overlays'` (names and props are the same). `AlertDialogAction`/`AlertDialogCancel` no longer depend on your `buttonVariants`.
- Put `data-appearance` on `<html>` if you want Marca 2026: overlays render in a portal under `<body>`.
- In the app's CSS, `.modal-responsive` and `.modal-scroll` are no longer needed by Dialog (the kit ships `.omk-modal-*`).
- If your `tailwind.config` defines `animation.fade-in`/`slide-in` (admin-ui does, with kebab-case keyframes), yours win over the preset's `animate-fade-in`/`animate-slide-in` (whose keyframes are `fadeIn`, `slideIn`, `slideInRight`): no keyframe name clashes. Your `animation.enter` (`animate-enter`) does not collide with the plugin's `@keyframes enter` used by `animate-in` (checked by compiling both).
- Existing kit components are unchanged. Use `Modal`, `Dropdown`, `SidePanel` and `Toast` as before; see the README for which to prefer.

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
