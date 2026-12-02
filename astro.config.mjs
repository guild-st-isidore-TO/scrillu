import { defineConfig } from 'astro/config';
import react from '@astrojs/react';

export default defineConfig({
  integrations: [react()],
  site: 'https://www.example.com',
  base: '/google-font-to-svg-path',
  vite: {
    build: {
      minify: false
    },
    optimizeDeps: {
      include: ['react', 'react-dom', 'react-dom/client'],
    },
  }
});
