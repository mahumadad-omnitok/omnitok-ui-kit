import type { Preview } from '@storybook/react-vite';
import '../../../packages/core/src/styles/index.css';
// Storybook shows both appearances side by side, so it loads the marca-2026 fonts.
import '../../../packages/core/src/styles/fonts-marca-2026.css';

const preview: Preview = {
  parameters: {
    controls: {
      matchers: {
        color: /(background|color)$/i,
        date: /Date$/i,
      },
    },
    backgrounds: {
      options: {
        light: { name: 'light', value: '#fafafa' },
        white: { name: 'white', value: '#ffffff' },
        dark: { name: 'dark', value: '#171717' },
        sidebar: { name: 'sidebar', value: '#211f4b' }
      }
    },
    options: {
      storySort: {
        order: [
          'Introduction',
          'Design System',
          'Components',
          'Layout',
          'Drag and Drop',
          'Pages',
          'Examples',
        ],
      },
    },
  },

  tags: ['autodocs'],

  initialGlobals: {
    backgrounds: {
      value: 'light'
    }
  }
};

export default preview;
