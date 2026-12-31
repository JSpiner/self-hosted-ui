/// <reference types="vitest/config" />
import react from '@vitejs/plugin-react';
import { defineConfig } from 'vite';

export default defineConfig({
  plugins: [react()],
  build: {
    lib: {
      entry: { index: 'src/index.ts', tokens: 'src/tokens/index.ts' },
      formats: ['es'],
      cssFileName: 'styles',
    },
    // Dependencies stay as imports, so apps share one copy of React and the headless layer.
    rollupOptions: { external: [/^react($|\/)/, /^react-dom($|\/)/, /^@base-ui\/react($|\/)/] },
    sourcemap: true,
  },
  test: {
    environment: 'jsdom',
    setupFiles: ['./vitest.setup.ts'],
    css: { modules: { classNameStrategy: 'non-scoped' } },
  },
});
