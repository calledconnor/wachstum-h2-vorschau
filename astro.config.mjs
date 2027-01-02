// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import { sitemapEintraege } from './src/data/sitemap-rang.js';
import trennungen from './src/integrationen/trennungen.js';

/**
 * Wachstum² – Vorschauseite.
 *
 * Statische Ausgabe nach `dist/`, ein Ordner je Adresse, Schrägstrich am
 * Ende. Das muss so bleiben: alle 29 Adressen sind indexiert, und
 * `public/_redirects` fuehrt 35 alte Live-Adressen darauf.
 *
 * `inlineStylesheets: 'never'` ist Absicht. Astro legt kleine Stilblöcke
 * sonst als <style> in die Seite. Die Inhaltssicherheitsrichtlinie in
 * `public/_headers` soll aber ohne 'unsafe-inline' auskommen.
 */
export default defineConfig({
  site: 'https://wachstum-hoch-zwei.de',
  output: 'static',
  trailingSlash: 'always',
  compressHTML: true,
  build: {
    format: 'directory',
    inlineStylesheets: 'never',
    assets: 'gebaut',
  },
  devToolbar: { enabled: false },
  integrations: [
    // Setzt nach dem Bauen die weichen Trennstriche der bekannten
    // langen Woerter (Runde 16, Paket B2).
    trennungen(),
    sitemap({
      // Die 404-Seite gehoert nicht in die Sitemap.
      filter: (seite) => !seite.endsWith('/404.html') && !seite.endsWith('/404/'),
      serialize: sitemapEintraege,
    }),
  ],
  vite: {
    build: {
      // Keine Dateinamen mit Hash fuer die Skripte, die `_headers`
      // namentlich kennt.
      assetsInlineLimit: 0,
    },
  },
});
