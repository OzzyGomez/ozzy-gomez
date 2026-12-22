import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  build: {
    // Keep CRA's output folder so `gh-pages -d build` keeps working.
    outDir: 'build',
  },
  server: {
    port: 3000,
    open: true,
  },
});
