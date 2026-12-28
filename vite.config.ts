import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { fileURLToPath, URL } from 'node:url';

// GitHub Pages serves the site under /<repo-name>/ — change this if the
// repository is renamed, or override with `vite build --base=...`.
export default defineConfig({
  base: '/game-puzzle/',
  plugins: [react()],
  resolve: {
    alias: { '@': fileURLToPath(new URL('./src', import.meta.url)) },
  },
});
