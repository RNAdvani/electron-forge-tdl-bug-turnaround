// vite.config.ts
import { defineConfig } from 'vite';
import path from 'path';

export default defineConfig({
  build: {
    outDir: '.vite/build',
    rollupOptions: {
      external: [
        'tdl', // keep tdl as native
        '@prebuilt-tdlib' // keep tdjson.dll as external
      ]
    },
    target: 'node18', // or node22 if that’s your runtime
  },
  resolve: {
    alias: {
      '@': path.resolve(__dirname, 'src'),
    },
  },
});
