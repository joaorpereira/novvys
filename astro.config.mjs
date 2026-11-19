// @ts-check
import { defineConfig } from 'astro/config';
import react from '@astrojs/react';
import sitemap from '@astrojs/sitemap';
import tailwindcss from '@tailwindcss/vite';
import { DEPLOY_BASE, DEPLOY_SITE } from './deploy.config.mjs';
import { SECURITY_HEADERS } from './src/config/security-headers.ts';

// https://astro.build/config
export default defineConfig({
  site: DEPLOY_SITE,
  base: DEPLOY_BASE,
  trailingSlash: 'always',
  build: {
    inlineStylesheets: "always",
  },
  integrations: [
    react(),
    sitemap({
      i18n: {
        defaultLocale: 'pt',
        locales: {
          pt: 'pt-BR',
          en: 'en-US',
          es: 'es-ES',
        },
      },
      serialize(item) {
        const lastmod = new Date().toISOString().slice(0, 10);
        const links = item.links ? [...item.links] : [];
        const defaultUrl =
          links.find((link) => link.lang === 'pt-BR')?.url ?? item.url;
        if (!links.some((link) => link.lang === 'x-default')) {
          links.push({ url: defaultUrl, lang: 'x-default' });
        }
        return {
          ...item,
          lastmod,
          links: links.length > 0 ? links : undefined,
        };
      },
    }),
  ],
  i18n: {
    defaultLocale: 'pt',
    locales: ['pt', 'en', 'es'],
    routing: {
      prefixDefaultLocale: false,
    },
  },
  vite: {
    plugins: [tailwindcss()],
    server: {
      headers: SECURITY_HEADERS,
    },
    preview: {
      headers: SECURITY_HEADERS,
    },
  },
});
