import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import path from 'path';

export default defineConfig({
  plugins: [react()],
  resolve: {
    alias: {
      '@saas/shared': path.resolve(import.meta.dirname, '../shared/index.ts'),
    },
  },
  server: {
    fs: {
      allow: ['..'],
    },
  },
});
