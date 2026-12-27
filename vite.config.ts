/// <reference types="vitest/config" />
import { defineConfig, loadEnv } from 'vite';
import react from '@vitejs/plugin-react';
import { fileURLToPath } from 'node:url';

// The base path is the repository name for GitHub Pages project sites.
// For a custom domain, build with VITE_BASE_PATH=/ (see README).
// Public defaults so the build works without a local .env file (for example in CI).
// Real values come from .env, .env.local or the environment; see .env.example.
process.env.VITE_SITE_URL ??= 'https://mostafadevelper.github.io/Wazzan-Website/';

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), '');
  const base = env.VITE_BASE_PATH || '/Wazzan-Website/';
  return {
    base,
    plugins: [react()],
    resolve: { alias: { '@': fileURLToPath(new URL('./src', import.meta.url)) } },
    build: { sourcemap: false, chunkSizeWarningLimit: 600 },
    test: {
      globals: true,
      environment: 'jsdom',
      setupFiles: ['./tests/setup.ts'],
      include: ['tests/**/*.test.{ts,tsx}'],
      css: false,
    },
  };
});
