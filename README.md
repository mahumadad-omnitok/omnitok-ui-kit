# @omnitok/ui

A React component library built with TypeScript and Tailwind CSS.

## Installation

Install directly from GitHub:

```bash
# Using npm (SSH)
npm install git+ssh://git@github.com:mahumadad-omnitok/omnitok-ui-kit.git#pkg

# Using npm (HTTPS)
npm install git+https://github.com/mahumadad-omnitok/omnitok-ui-kit.git#pkg
```

Each release is tagged (`v0.5.2`, ...; see the CHANGELOG). Pin a tag instead of `#pkg` so an install never changes under you:

```bash
npm install git+https://github.com/mahumadad-omnitok/omnitok-ui-kit.git#v0.5.2
```

Or add to your `package.json`:

```json
{
  "dependencies": {
    "@omnitok/ui": "git+ssh://git@github.com:mahumadad-omnitok/omnitok-ui-kit.git#pkg"
  }
}
```

## Prerequisites

If your project uses Tailwind CSS, see the [Tailwind Preset](#tailwind-preset) section to configure the Omnitok design tokens.

## Usage

Import the styles in your application entry point:

```typescript
import '@omnitok/ui/styles.css';
```

Then import and use components:

```typescript
import { Button, Card, Input, Modal } from '@omnitok/ui';

function App() {
  return (
    <Card>
      <Input placeholder="Enter your name" />
      <Button variant="primary">Submit</Button>
    </Card>
  );
}
```

## Tailwind Preset

`@omnitok/ui` ships a **Tailwind CSS preset** that gives your project the same design tokens (colors, typography, spacing, shadows, animations, etc.) used by the component library. This is useful when you want to build custom UI that stays visually consistent with the kit.

### 1. Install Tailwind CSS

If your project doesn't have Tailwind CSS yet, install it along with its peer dependencies:

```bash
npm install -D tailwindcss @tailwindcss/postcss postcss autoprefixer
```

Then create a `postcss.config.js` (or `.mjs`) in your project root:

```js
export default {
  plugins: {
    '@tailwindcss/postcss': {},
    autoprefixer: {},
  },
};
```

### 2. Import the preset

In your `tailwind.config.ts` (or `.js`), import the preset and add it to the `presets` array:

```ts
import type { Config } from 'tailwindcss';
import omnitokPreset from '@omnitok/ui/tailwind-preset';

const config: Config = {
  presets: [omnitokPreset],
  content: ['./src/**/*.{js,ts,jsx,tsx}'],
};

export default config;
```

This merges the Omnitok design tokens into your Tailwind build so you can use classes like `bg-primary`, `text-accent`, `font-sans` (Nunito Sans), `shadow-card`, `animate-fade-in`, etc. alongside the default Tailwind utilities.

### 3. Import the component styles

Don't forget to also import the compiled CSS for the UI components themselves:

```ts
// In your entry point (e.g. main.tsx or App.tsx)
import '@omnitok/ui/styles.css';
```

> **Note:** The preset provides the theme tokens only. The `styles.css` import is still required for the pre-built component styles.

## Appearances

The kit has two appearances. **Nothing changes by default**: without any attribute the kit looks exactly as in 0.2.x ("actual").

To use the 2026 brand ("Marca 2026"), set the attribute on `<html>` (or any ancestor):

```html
<html data-appearance="marca-2026">
```

and load its fonts (Nunito and Raleway, 400-900) **once**, only when you use that appearance:

```typescript
import '@omnitok/ui/fonts-marca-2026.css';
```

`styles.css` keeps loading Nunito Sans and Open Sans only; it never loads the marca-2026 fonts.

Colours are CSS variables with the `--omk-` prefix (`rgb(var(--omk-color-primary) / <alpha-value>)`), so they do not clash with shadcn variables (`--primary`, `--ring`...). The preset defines them in `:root`, which is why a project that uses the preset without importing `styles.css` gets them too.

| Token (Tailwind) | actual | marca-2026 |
|---|---|---|
| `primary` (CTA) | `#4D4A9D` | `#393689` indigo |
| `surface-brand` | `#4D4A9D` | `#4D4A9D` purple |
| `sidebar` | `#211F4B` | `#23205C` navy |
| `accent` (accent and active state only) | `#FF177B` | `#FF177B` |
| `chart-1` to `chart-8` | generic palette | derived from the brand |

Constant in both appearances: `brand-{indigo,purple,magenta,celeste,navy}` with the allowed tints `-70 -50 -30 -10`, `brand-ice` (`#E4F3FF`), `module-{dsa,content,pim,suite}`, and two accessibility variants that are not tints: `brand-celeste-text` (`#1A75A0`, 5.13:1 on white and 4.53:1 on ice; the manual's `#1F87B5` does not reach 4.5:1) and `brand-magenta-fill` (`#E0156D`, the magenta that can carry normal-size white text, 4.67:1). White text on `#FF177B` is a documented exception (3.71:1): large text only.

Typography: `font-display` (Nunito), `font-kicker` and the `.kicker` utility (Raleway, uppercase, wide tracking). `font-sans` follows the appearance.

See Storybook: *Design System / Tokens* (both appearances side by side) and *Design System / Contraste*.

### Brand assets

`@omnitok/ui/brand` exports `OmnitokLogo`, `ModuleLockup`, `ModuleGlyph` and `ModuleAppIcon`, built from the official brand-kit files (`assets/brand/`, unmodified; hashes in `assets/brand/SHA256SUMS`). They live in their own entry because the logo files are inlined (~315 KB as base64) and must not weigh on `@omnitok/ui` for those who do not use them.

```typescript
import { OmnitokLogo } from '@omnitok/ui/brand';

<OmnitokLogo variant="isotipo" className="h-8 w-auto" />
```

## Available Components

### Basic Components
- `Button` - Customizable button with variants and sizes. `variant="outline-neutral"` is the grey-bordered secondary button (`outline` is the primary-bordered one); `size="icon-xs"` is the small X that removes or clears something inside a chip or search box (**`aria-label` is required**; `variant="inherit"` takes the chip's colour)
- `Input` - Text input field
- `Select` - Dropdown select component
- `Textarea` - Multi-line text input
- `Checkbox` - Checkbox input
- `Radio` - Radio button input

### Display Components
- `Card` - Container card component
- `Badge` - Status badge/tag
- `Avatar` - User avatar display
- `Alert` - Alert/notification messages

### Layout Components
- `Sidebar` - Navigation sidebar
- `Header` - Page header
- `Layout` - Page layout wrapper
- `Breadcrumb` - Breadcrumb navigation

### Data Components
- `Table` - Data table with sorting/pagination
- `Tabs` - Tabbed content navigation
- `Pagination` - Page navigation

### Feedback Components
- `Modal` - Modal dialog
- `Toast` - Toast notifications

### Page Components
- `LoginPage` - Pre-built login page

### Drag and Drop Components
- `SortableList` - Sortable list with drag-and-drop
- `FileDropzone` - File upload dropzone
- `KanbanBoard` - Kanban board layout
- `DraggableCard` - Draggable card component

## Overlays (`@omnitok/ui/overlays`)

Radix-based overlays with the same API as the shadcn files of admin-ui (same export names and props), so an app can swap its local copies for these. They live in their own entry point, so apps that do not use them do not need Radix.

```tsx
import { Dialog, DialogTrigger, DialogContent, DialogHeader, DialogTitle } from '@omnitok/ui/overlays';
```

Install the Radix packages you use next to the kit (they are optional peer dependencies, so the app and the kit share one copy; two copies of Radix break portals and focus scopes):

| Component | Peer dependency |
| --- | --- |
| `Dialog`, `Sheet` | `@radix-ui/react-dialog` `^1.1.2` |
| `AlertDialog` | `@radix-ui/react-alert-dialog` `^1.1.1` |
| `Popover` | `@radix-ui/react-popover` `^1.1.1` |
| `DropdownMenu` | `@radix-ui/react-dropdown-menu` `^2.1.1` |
| `Tooltip` | `@radix-ui/react-tooltip` `^1.1.4` |
| `HoverCard` | `@radix-ui/react-hover-card` `^1.1.1` |
| `ContextMenu` | `@radix-ui/react-context-menu` `^2.2.1` |
| `Command`, `CommandDialog` | `cmdk` `^1.0.0` (and `@radix-ui/react-dialog` for `CommandDialog`) |

`tailwindcss-animate` is registered by the preset (`animate-in`, `fade-in-0`, `zoom-in-95`, `slide-in-from-*`). If your app already registers it, remove it from your `plugins` to avoid emitting its rules twice. It also adds `animation-duration` / `animation-timing-function` to the `duration-*` / `ease-*` utilities, which only matters for an element that has both a CSS animation and one of those classes.

By default they look exactly like admin-ui today. Under `data-appearance="marca-2026"` (on `<html>`: overlays render in a portal under `<body>`) they take the brand through the `--omk-overlay-*` tokens, and layering through the `--omk-z-*` scale (`z-modal`, `z-popover`, `z-tooltip`...).

### Which one to use

| Need | Use | Why |
| --- | --- | --- |
| A form or content in a modal, with scroll, a sticky header and footer | `Dialog` | Radix: focus trap, Escape, `aria-labelledby` from `DialogTitle`, portal |
| "Are you sure?" that must be answered (no click-outside close) | `AlertDialog` | `role="alertdialog"`, focus starts on Cancel |
| A panel that slides from an edge | `Sheet` (`side`) | Same Radix dialog docked to an edge |
| Content that opens next to a trigger (filters, a small form, a date picker) | `Popover` | Radix: focus moves inside, Escape closes, collision-aware placement |
| A list of actions (row "⋯" menu, user menu) | `DropdownMenu` | `role="menu"`, arrow keys, typeahead, checkbox/radio items, submenus. The kit's `Dropdown` is a plain open/close panel |
| The same actions on right click | `ContextMenu` | Same item components as `DropdownMenu` |
| A short label for an icon or truncated text | `Tooltip` (inside one `TooltipProvider`) | `role="tooltip"`, `aria-describedby`, opens on focus too |
| A preview that appears on hover (profile, link) | `HoverCard` | Hover and keyboard focus; do not put anything essential in it |
| Search and run a command, or a filterable list | `Command` / `CommandDialog` | cmdk: filtering, keyboard selection, `role="listbox"` |
| Existing apps of the kit that already use them | `Modal`, `Dropdown`, `SidePanel`, `Toast` | Not removed and not changed. `Modal` and `SidePanel` are controlled (`open`/`onClose`) and have no focus trap; `Dropdown` is a simple panel; `Toast` has no Radix equivalent here |

`Modal`, `Dropdown`, `SidePanel` and `Toast` stay as they are. The new overlays are an addition for apps that follow the shadcn API (admin-ui); new screens in other apps can use either, but prefer the Radix ones for anything modal because of the focus handling.

## Peer Dependencies

This library requires the following peer dependencies:

- `react` >= 18.0.0
- `react-dom` >= 18.0.0
- `@radix-ui/react-*`: only for `@omnitok/ui/overlays` (optional, see above)
