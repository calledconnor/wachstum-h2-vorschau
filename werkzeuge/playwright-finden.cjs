/* Playwright liegt je nach Umgebung woanders.
 *
 * Abschlusspruefung, Abschnitt 21: Die Pruefwerkzeuge liefen alle mit
 * einem festen Pfad - require('/opt/node-tools/node_modules/playwright').
 * Den gibt es nur in diesem Entwicklungscontainer. Auf einem
 * GitHub-Runner scheiterten darum alle einundzwanzig Werkzeuge mit
 * MODULE_NOT_FOUND, und der erste CI-Durchgang war rot, obwohl mit der
 * Seite nichts war. Das hier sucht Playwright da, wo es sein kann, und
 * sagt klar, wenn es nirgends liegt.
 */
'use strict';

const ORTE = [
  'playwright',                                   // im Projekt installiert
  '@playwright/test',                             // die Testvariante
  '/opt/node-tools/node_modules/playwright',      // dieser Container
];

function finden() {
  const versucht = [];
  for (const ort of ORTE) {
    try {
      const pw = require(ort);
      if (pw && pw.chromium) return pw;
      versucht.push(`${ort}: geladen, aber ohne chromium`);
    } catch (e) {
      versucht.push(`${ort}: ${e.code || e.message}`);
    }
  }
  throw new Error(
    'Playwright nicht gefunden. Versucht:\n  ' + versucht.join('\n  ') +
    '\nAbhilfe: npm i -D playwright  oder  npx playwright install',
  );
}

module.exports = finden();
