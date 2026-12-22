import { defineConfig } from 'vite';

export default defineConfig({
  resolve: {
    dedupe: ['lit'],
  },
  build: {
    outDir: '../tutor/webdist',
    emptyOutDir: true,
  },
  server: {
    port: 5175,
    proxy: {
      '/api': { target: 'http://localhost:8095' },
      '/ws': { target: 'ws://localhost:8095', ws: true },
    },
  },
});
