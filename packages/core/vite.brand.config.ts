import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import dts from 'vite-plugin-dts';
import { resolve } from 'path';

// Second build, run after vite.config.ts: dist/brand.js, dist/brand.cjs, dist/brand.d.ts.
// It does not empty dist/ (the main build did that first).
export default defineConfig({
  plugins: [
    react(),
    dts({
      include: ['src/brand.ts', 'src/brand/**/*'],
      entryRoot: 'src',
      // not rolled up: vite-plugin-dts would write the roll-up over dist/index.d.ts
      // (it takes the output name from package.json "types")
      rollupTypes: false,
    }),
  ],
  build: {
    emptyOutDir: false,
    lib: {
      entry: resolve(__dirname, 'src/brand.ts'),
      name: 'OmnitokUIBrand',
      formats: ['es', 'cjs'],
      fileName: (format) => `brand.${format === 'es' ? 'js' : 'cjs'}`,
    },
    rollupOptions: {
      external: ['react', 'react-dom', 'react/jsx-runtime'],
    },
    minify: 'esbuild',
  },
});
