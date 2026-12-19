import plugin from 'tailwindcss/plugin';
import animate from 'tailwindcss-animate';
import { appearanceRules, fontDisplay, fontKicker, TINTS, zIndexScale } from './tokens.js';

// Colours that change with the appearance are CSS variables ("r g b" channels,
// prefix --omk-). tokens.js defines them: :root holds the "actual" values (what
// 0.2.x shipped) and [data-appearance="marca-2026"] holds the 2026 brand.
const color = (name) => `rgb(var(--omk-${name}) / <alpha-value>)`;
const tints = (name) => ({
  DEFAULT: color(`brand-${name}`),
  ...Object.fromEntries(TINTS.map((pct) => [pct, color(`brand-${name}-${pct}`)])),
});

/** @type {import('tailwindcss').Config} */
export default {
  plugins: [
    // animate-in / animate-out / fade-in-0 / zoom-in-95 / slide-in-from-*: used by the overlays
    animate,
    plugin(({ addBase, addComponents }) => {
      addBase(appearanceRules());
      addComponents({
        // Kickers and uppercase labels (brand manual: Raleway, uppercase, wide tracking)
        '.kicker': {
          fontFamily: fontKicker.map((f) => (f.includes(' ') ? `'${f}'` : f)).join(', '),
          fontWeight: '700',
          textTransform: 'uppercase',
          letterSpacing: '0.14em',
        },
      });
    }),
  ],
  theme: {
    extend: {
      colors: {
        // Brand Colors (variables: they change with the appearance)
        sidebar: {
          DEFAULT: color('color-sidebar'),
          foreground: color('color-sidebar-foreground'),
        },
        primary: {
          DEFAULT: color('color-primary'),
          dark: color('color-primary-dark'),
          light: color('color-primary-light'),
          foreground: color('color-primary-foreground'),
        },
        accent: {
          DEFAULT: color('color-accent'),
          dark: color('color-accent-dark'),
          light: color('color-accent-light'),
        },
        'surface-brand': color('color-surface-brand'),

        // Brand manual 2026 (constant in every appearance). Tints: 70/50/30/10 only.
        brand: {
          indigo: tints('indigo'),
          purple: tints('purple'),
          magenta: { ...tints('magenta'), fill: color('brand-magenta-fill') },
          celeste: { ...tints('celeste'), text: color('brand-celeste-text') },
          navy: tints('navy'),
          ice: color('brand-ice'),
        },
        // Module colours (DSA indigo, Content magenta, PIM celeste, Suite navy)
        module: {
          dsa: color('module-dsa'),
          content: color('module-content'),
          pim: color('module-pim'),
          suite: color('module-suite'),
        },

        // Auxiliary Colors
        violet: {
          DEFAULT: '#8B5CF6',
          light: '#A78BFA',
          dark: '#7C3AED',
        },
        rose: {
          DEFAULT: '#EC4899',
          light: '#F472B6',
          dark: '#DB2777',
        },
        teal: {
          DEFAULT: '#14B8A6',
          light: '#2DD4BF',
          dark: '#0D9488',
        },

        // Neutral Colors
        neutral: {
          50: '#fafafa',
          100: '#f5f5f5',
          200: '#e5e5e5',
          300: '#d4d4d4',
          400: '#a3a3a3',
          500: '#737373',
          600: '#525252',
          700: '#404040',
          800: '#262626',
          900: '#171717',
        },

        // Semantic Colors
        success: {
          DEFAULT: '#22c55e',
          light: '#86efac',
          dark: '#16a34a',
        },
        warning: {
          DEFAULT: '#f59e0b',
          light: '#fcd34d',
          dark: '#d97706',
        },
        error: {
          DEFAULT: '#ef4444',
          light: '#fca5a5',
          dark: '#dc2626',
        },
        info: {
          DEFAULT: '#3b82f6',
          light: '#93c5fd',
          dark: '#2563eb',
        },

        // Overlays (Dialog, Popover, menus...): variables, they change with the appearance
        // Controls: secondary buttons (Button "outline-neutral")
        control: {
          surface: { DEFAULT: color('control-surface'), foreground: color('control-surface-foreground') },
          hover: color('control-hover'),
          border: color('control-border'),
        },
        overlay: {
          surface: { DEFAULT: color('overlay-surface'), foreground: color('overlay-surface-foreground') },
          muted: { DEFAULT: color('overlay-muted'), foreground: color('overlay-muted-foreground') },
          hover: { DEFAULT: color('overlay-hover'), foreground: color('overlay-hover-foreground') },
          border: color('overlay-border'),
          background: color('overlay-background'),
          ring: color('overlay-ring'),
          backdrop: color('overlay-backdrop'),
          glass: color('overlay-glass'),
          divider: color('overlay-divider'),
          'title-from': color('overlay-title-from'),
          'title-to': color('overlay-title-to'),
          'text-secondary': color('overlay-text-secondary'),
          'tint-from': color('overlay-tint-from'),
          'tint-to': color('overlay-tint-to'),
          scroll: color('overlay-scroll'),
          'scroll-thumb': color('overlay-scroll-thumb'),
        },

        // BI Chart Colors (variables: derived from the brand in marca-2026)
        chart: Object.fromEntries([1, 2, 3, 4, 5, 6, 7, 8].map((n) => [n, color(`chart-${n}`)])),
      },

      fontFamily: {
        // Body font follows the appearance: Nunito Sans (actual) / Nunito (marca-2026)
        sans: 'var(--omk-font-sans)',
        display: fontDisplay,
        kicker: fontKicker,
        mono: ['Open Sans', 'monospace'],
      },

      fontSize: {
        xs: ['0.75rem', { lineHeight: '1rem' }],
        sm: ['0.875rem', { lineHeight: '1.25rem' }],
        base: ['1rem', { lineHeight: '1.5rem' }],
        lg: ['1.125rem', { lineHeight: '1.75rem' }],
        xl: ['1.25rem', { lineHeight: '1.75rem' }],
        '2xl': ['1.5rem', { lineHeight: '2rem' }],
        '3xl': ['1.875rem', { lineHeight: '2.25rem' }],
        '4xl': ['2.25rem', { lineHeight: '2.5rem' }],
      },

      spacing: {
        '4.5': '1.125rem',
        '18': '4.5rem',
        '88': '22rem',
        sidebar: '260px',
        'sidebar-collapsed': '64px',
        overlay: 'var(--omk-overlay-padding)',
        'overlay-compact': 'var(--omk-overlay-padding-compact)',
      },

      borderRadius: {
        DEFAULT: '8px',
        'overlay-modal': 'var(--omk-overlay-radius-modal)',
        'overlay-alert': 'var(--omk-overlay-radius-alert)',
        'overlay-popup': 'var(--omk-overlay-radius-popup)',
        'overlay-item': 'var(--omk-overlay-radius-item)',
        'overlay-control': 'var(--omk-overlay-radius-control)',
      },

      // Stacking order of the overlays (values in tokens.js)
      zIndex: Object.fromEntries(Object.keys(zIndexScale).map((k) => [k, `var(--omk-z-${k})`])),

      boxShadow: {
        card: '0 1px 3px 0 rgb(0 0 0 / 0.1), 0 1px 2px -1px rgb(0 0 0 / 0.1)',
        'card-hover': '0 4px 6px -1px rgb(0 0 0 / 0.1), 0 2px 4px -2px rgb(0 0 0 / 0.1)',
        modal: '0 25px 50px -12px rgb(0 0 0 / 0.25)',
        sidebar: '2px 0 8px rgba(0, 0, 0, 0.1)',
      },

      backgroundImage: {
        'gradient-active':
          'linear-gradient(90deg, rgb(var(--omk-color-accent)) 0%, rgb(var(--omk-color-primary)) 100%)',
        'gradient-brand':
          'linear-gradient(135deg, rgb(var(--omk-color-primary)) 0%, rgb(var(--omk-color-accent)) 100%)',
      },

      animation: {
        'fade-in': 'fadeIn 0.2s ease-in-out',
        'slide-in': 'slideIn 0.3s ease-out',
        'slide-in-right': 'slideInRight 0.3s ease-out',
        'spin-slow': 'spin 2s linear infinite',
      },

      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        slideIn: {
          '0%': { transform: 'translateX(-100%)' },
          '100%': { transform: 'translateX(0)' },
        },
        slideInRight: {
          '0%': { transform: 'translateX(100%)' },
          '100%': { transform: 'translateX(0)' },
        },
      },

      transitionDuration: {
        DEFAULT: '200ms',
      },
    },
  },
};
