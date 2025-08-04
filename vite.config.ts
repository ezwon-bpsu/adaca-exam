import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import path from 'path';
import tailwindcss from 'tailwindcss';

export default defineConfig({
  plugins: [
    react({
      jsxImportSource: '@emotion/react',
      babel: {
        plugins: ['@emotion/babel-plugin'],
      },
    }),
  ],
  css: {
    postcss: {
      plugins: [tailwindcss()],
    },
  },
  server: {
    allowedHosts: ['.localhost', '*.localhost'],
  },
  resolve: {
    alias: {
      api: path.resolve(__dirname, './src/api'),
      features: path.resolve(__dirname, './src/features'),
      components: path.resolve(__dirname, './src/components'),
      generated: path.resolve(__dirname, './src/generated'),
    },
  },
});
