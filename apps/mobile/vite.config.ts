import { fileURLToPath } from 'node:url';
import react from '@vitejs/plugin-react';
import { defineConfig } from 'vite';

const ui = (path: string) => fileURLToPath(new URL(`../../packages/ui/src/${path}`, import.meta.url));

export default defineConfig({
  // Relative asset paths, so the build works under any sub-path (it is served at /mobile/ on GitHub Pages).
  base: './',
  plugins: [react()],
  resolve: {
    // Inside this repository the sample runs against the library source.
    // In your own project, delete these aliases and install the package instead.
    alias: [
      { find: '@jspiner/self-hosted-ui/styles.css', replacement: ui('styles/index.scss') },
      { find: '@jspiner/self-hosted-ui/tokens', replacement: ui('tokens/index.ts') },
      { find: '@jspiner/self-hosted-ui', replacement: ui('index.ts') },
    ],
  },
});
