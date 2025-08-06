import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react()],
  server: {
    port: 3000,
    open: true,
    proxy: {
      '/upload': 'http://localhost:8080',
      '/results': 'http://localhost:8080',
      '/download': 'http://localhost:8080',
      '/progress': 'http://localhost:8080',
    },
  },
  build: {
    outDir: 'dist',
  },
  css: {
    postcss: {
      plugins: [
        require('tailwindcss'),
        require('autoprefixer'),
      ],
    },
  },
});