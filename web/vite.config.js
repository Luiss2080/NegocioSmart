import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  plugins: [react(), tailwindcss()],
  server: { host: '127.0.0.1', proxy: { '/api': 'http://127.0.0.1:50425' } },
  preview: { host: '127.0.0.1', proxy: { '/api': 'http://127.0.0.1:50425' } },
  test: { environment: 'jsdom', globals: true, setupFiles: './src/pruebas/preparar.js' },
});
