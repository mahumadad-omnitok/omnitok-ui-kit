import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import dts from 'vite-plugin-dts';
import { resolve } from 'path';

// Third build, run after vite.config.ts: dist/overlays.js, dist/overlays.cjs, dist/overlays.d.ts.
// @radix-ui/* and cmdk are peer dependencies: they stay external so the app and the kit
// share one copy of Radix (two copies break portals, focus scopes and layering).
export default defineConfig({
  plugins: [
    react(),
    dts({
      include: ['src/overlays.ts', 'src/overlays/**/*'],
      entryRoot: 'src',
      // not rolled up: vite-plugin-dts would write the roll-up over dist/index.d.ts
      rollupTypes: false,
    }),
  ],
  build: {
    emptyOutDir: false,
    lib: {
      entry: resolve(__dirname, 'src/overlays.ts'),
      name: 'OmnitokUIOverlays',
      formats: ['es', 'cjs'],
      fileName: (format) => `overlays.${format === 'es' ? 'js' : 'cjs'}`,
    },
    rollupOptions: {
      external: ['react', 'react-dom', 'react/jsx-runtime', /^@radix-ui\//, 'cmdk'],
    },
    minify: 'esbuild',
  },
});
