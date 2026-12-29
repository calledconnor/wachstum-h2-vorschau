/* Wo liegen Browser und axe-core?
 *
 * Abschlusspruefung, Abschnitt 21: Zehn Pruefwerkzeuge trugen feste
 * Pfade in sich - /opt/pw-browsers/chromium fuer den Browser und, noch
 * schlimmer, einen Pfad in den Scratchpad EINER Sitzung fuer axe-core.
 * Der verschwindet mit der Sitzung. Auf dem GitHub-Runner gibt es
 * beides nicht, und der zweite CI-Durchgang scheiterte daran, obwohl
 * mit der Seite nichts war.
 *
 * browserOptionen() gibt die Startoptionen zurueck: einen
 * executablePath nur dort, wo es diesen Browser wirklich gibt. Fehlt
 * er, sucht Playwright selbst - genau das soll es auf einem Runner tun.
 *
 * axeDatei() sucht axe.min.js der Reihe nach und wirft mit einer
 * brauchbaren Meldung, wenn sie nirgends liegt. Ein Werkzeug, das
 * stillschweigend ohne axe weiterlaeuft, waere schlimmer als eines,
 * das abbricht.
 */
'use strict';
const fs = require('fs');
const path = require('path');

const BROWSER = [
  process.env.CHROME_PATH,
  '/opt/pw-browsers/chromium',
  '/opt/pw-browsers/chromium-1243/chrome-linux64/chrome',
];

/* Startoptionen. NUR fuer Chromium: `executablePath` zeigt auf eine
   Chrome-Binaerdatei, und `--no-sandbox` ist ein Chromium-Schalter.

   Abschlusspruefung, W-2: Wer diese Optionen an firefox.launch() oder
   webkit.launch() weitergab, startete in Wahrheit dreimal Chromium. Belegt
   im Playwright-Protokoll eines fremden Durchgangs: `webkit.launch(
   browserOptionen())` brach mit `<launching> /usr/bin/google-chrome
   --inspector-pipe --headless` ab, und der Firefox-Lauf lief sogar durch -
   ohne einen einzigen Firefox-Prozess. Eine Aussage "in allen drei Engines
   geprueft" waere damit falsch gewesen.

   Die Projektwerkzeuge waren nicht betroffen, sie starten mit
   `pw[name].launch(name === 'chromium' ? browserOptionen() : {})`. Damit
   das nicht vom richtigen Aufruf abhaengt, kennt die Funktion jetzt die
   Engine und gibt fuer Firefox und WebKit nur die uebergebenen Optionen
   zurueck. */
function browserOptionen(extra, engine) {
  if (engine && engine !== 'chromium') return Object.assign({}, extra || {});
  const o = Object.assign({ args: ['--no-sandbox', '--disable-dev-shm-usage'] }, extra || {});
  for (const p of BROWSER) {
    if (p && fs.existsSync(p)) { o.executablePath = p; return o; }
  }
  return o;  // Playwright sucht selbst.
}

/* Bequemer und ohne Falle: gibt die richtigen Optionen fuer eine Engine. */
function startOptionen(engine, extra) {
  return browserOptionen(extra, engine);
}

const AXE = [
  () => require.resolve('axe-core/axe.min.js'),
  () => path.join(__dirname, '..', 'node_modules', 'axe-core', 'axe.min.js'),
  () => '/opt/node-tools/node_modules/axe-core/axe.min.js',
];

function axeDatei() {
  const versucht = [];
  for (const f of AXE) {
    try {
      const p = f();
      if (p && fs.existsSync(p)) return p;
      versucht.push(`${p}: nicht vorhanden`);
    } catch (e) { versucht.push(String(e.message).slice(0, 80)); }
  }
  throw new Error(
    'axe-core nicht gefunden. Versucht:\n  ' + versucht.join('\n  ') +
    '\nAbhilfe: npm i --no-save axe-core',
  );
}

module.exports = { browserOptionen, axeDatei, startOptionen};
