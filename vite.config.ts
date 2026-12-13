import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import { fileURLToPath } from 'node:url';
import { loadEnv } from 'vite';
import { defineConfig } from 'vitest/config';

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), 'VITE_');
  const siteUrl = (
    env.VITE_APP_URL || 'https://zalven-official.github.io/jesus-prophecies'
  ).replace(/\/+$/, '');
  const configuredBasePath = env.VITE_BASE_PATH ?? '/jesus-prophecies';
  const base = configuredBasePath
    ? `/${configuredBasePath.replace(/^\/+|\/+$/g, '')}/`
    : '/';

  return {
    base,
    plugins: [
      react(),
      tailwindcss(),
      {
        name: 'replace-site-url',
        transformIndexHtml(html) {
          return html.replaceAll('__SITE_URL__', siteUrl);
        },
      },
    ],
    resolve: {
      alias: {
        '@': fileURLToPath(new URL('./src', import.meta.url)),
      },
    },
    test: {
      css: true,
      environment: 'jsdom',
      setupFiles: ['./src/test/setup.ts'],
    },
  };
});
