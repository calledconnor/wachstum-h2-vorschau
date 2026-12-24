/*
 * browsermatrix.cjs — dieselbe Seite in drei Engines.
 *
 * Abschnitt 5 des Abschlussauftrags verlangt Chromium, Firefox und
 * WebKit. WebKit ist die Engine von Safari; bis zu dieser Runde war
 * sie in dieser Umgebung nicht installiert, und Safari deshalb ein
 * blinder Fleck.
 *
 * Gemessen wird je Route und Engine:
 *   - unbehandelte JavaScript-Fehler
 *   - Konsolenmeldungen vom Typ error
 *   - fehlgeschlagene Netzwerkanfragen
 *   - Anfragen an fremde Server
 *   - waagerechter Ueberlauf
 *   - Hoehe des Dokuments und Zahl der sichtbaren Textknoten
 *
 * Die letzten beiden dienen dem Vergleich: weichen Dokumenthoehe oder
 * Textmenge zwischen den Engines stark ab, rendert eine von ihnen
 * etwas anders - meist ein nicht unterstuetztes CSS-Merkmal.
 *
 * Aufruf:  node werkzeuge/browsermatrix.cjs [port] [breite]
 */
const fs = require('fs');
const path = require('path');
const pw = require('/opt/node-tools/node_modules/playwright');

const PORT = process.argv[2] || '8097';
const BREITE = Number(process.argv[3] || 390);
const BASIS = `http://127.0.0.1:${PORT}`;
const ENGINES = ['chromium', 'firefox', 'webkit'];

function routen() {
  const raus = [];
  const lauf = (v, p) => {
    for (const e of fs.readdirSync(v, { withFileTypes: true })) {
      if (e.isDirectory()) lauf(path.join(v, e.name), `${p}${e.name}/`);
      else if (e.name === 'index.html') raus.push(p || '/');
    }
  };
  lauf('dist', '/');
  return raus.sort();
}

(async () => {
  const alle = routen();
  const ergebnis = {};
  const befunde = [];

  for (const name of ENGINES) {
    const browser = await pw[name].launch(name === 'chromium' ? { args: ['--no-sandbox'] } : {});
    ergebnis[name] = {};

    for (const route of alle) {
      const ctx = await browser.newContext({
        viewport: { width: BREITE, height: BREITE < 500 ? 844 : 900 },
      });
      const seite = await ctx.newPage();

      const jsFehler = [];
      const konsole = [];
      const kaputt = [];
      const fremd = new Set();

      seite.on('pageerror', (e) => jsFehler.push(String(e.message).slice(0, 140)));
      seite.on('console', (m) => { if (m.type() === 'error') konsole.push(m.text().slice(0, 140)); });
      seite.on('requestfailed', (r) => {
        const f = r.failure();
        /* Abgebrochene Anfragen beim Seitenwechsel zaehlen nicht. */
        if (f && /ERR_ABORTED|NS_BINDING_ABORTED|cancelled/i.test(f.errorText)) return;
        kaputt.push(`${r.url().slice(0, 90)} (${f ? f.errorText : '?'})`);
      });
      seite.on('request', (r) => {
        const u = new URL(r.url());
        if (u.hostname !== '127.0.0.1' && u.protocol !== 'data:' && u.protocol !== 'blob:') fremd.add(u.hostname);
      });

      try {
        await seite.goto(BASIS + route, { waitUntil: 'load', timeout: 30000 });
        /* Zeit fuer Schriften, verzoegerte Skripte und erste Animationen. */
        await seite.waitForTimeout(1400);

        const mass = await seite.evaluate(() => {
          const d = document.documentElement;
          let text = 0;
          const lauf = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
          let k;
          while ((k = lauf.nextNode())) if (k.textContent.trim().length > 1) text += 1;
          /* Welches Element laeuft ueber? */
          let ueberlaeufer = null;
          if (d.scrollWidth > window.innerWidth + 1) {
            for (const e of document.querySelectorAll('body *')) {
              const r = e.getBoundingClientRect();
              if (r.right > window.innerWidth + 1 && r.width > 0) {
                ueberlaeufer = `${e.tagName.toLowerCase()}.${String(e.className).split(' ')[0]} bis ${Math.round(r.right)}`;
                break;
              }
            }
          }
          return {
            dokumenthoehe: Math.round(d.scrollHeight),
            fensterbreite: window.innerWidth,
            scrollbreite: Math.round(d.scrollWidth),
            textknoten: text,
            ueberlaeufer,
          };
        });

        ergebnis[name][route] = { ...mass, jsFehler, konsole, kaputt, fremd: [...fremd] };
      } catch (e) {
        ergebnis[name][route] = { fehler: String(e.message).slice(0, 160) };
      }

      await seite.close();
      await ctx.close();
    }

    await browser.close();
    process.stdout.write(`  ${name} geprueft\n`);
  }

  /* --- Auswertung --- */
  for (const route of alle) {
    const c = ergebnis.chromium[route] || {};
    for (const name of ENGINES) {
      const e = ergebnis[name][route];
      if (!e) continue;
      if (e.fehler) { befunde.push(`${route} @${name}: Seite nicht ladbar - ${e.fehler}`); continue; }
      for (const f of e.jsFehler) befunde.push(`${route} @${name}: JS-Fehler - ${f}`);
      for (const f of e.konsole) befunde.push(`${route} @${name}: Konsolenfehler - ${f}`);
      for (const f of e.kaputt) befunde.push(`${route} @${name}: Anfrage fehlgeschlagen - ${f}`);
      for (const f of e.fremd) befunde.push(`${route} @${name}: fremder Server - ${f}`);
      if (e.ueberlaeufer) {
        befunde.push(`${route} @${name}: waagerechter Ueberlauf ${e.scrollbreite} > ${e.fensterbreite} durch ${e.ueberlaeufer}`);
      }
      /* Vergleich gegen Chromium. */
      if (name !== 'chromium' && c.dokumenthoehe) {
        const abw = Math.abs(e.dokumenthoehe - c.dokumenthoehe) / c.dokumenthoehe;
        if (abw > 0.12) {
          befunde.push(`${route} @${name}: Dokumenthoehe weicht ${Math.round(abw * 100)} % von Chromium ab `
            + `(${e.dokumenthoehe} gegen ${c.dokumenthoehe} px)`);
        }
        if (c.textknoten && Math.abs(e.textknoten - c.textknoten) > 2) {
          befunde.push(`${route} @${name}: ${e.textknoten} sichtbare Textknoten gegen ${c.textknoten} in Chromium`);
        }
      }
    }
  }

  const ziel = `pruefung/final-qa/messwerte/browsermatrix-${BREITE}px.json`;
  fs.mkdirSync(path.dirname(ziel), { recursive: true });
  fs.writeFileSync(ziel, JSON.stringify({ breite: BREITE, erzeugt: new Date().toISOString(), ergebnis, befunde }, null, 1));

  console.log(`\nBrowsermatrix bei ${BREITE} px: ${alle.length} Routen x 3 Engines = ${alle.length * 3} Laeufe.`);
  if (!befunde.length) console.log('Befunde: keine.');
  else {
    console.log(`Befunde: ${befunde.length}`);
    for (const b of befunde.slice(0, 60)) console.log('  ' + b);
    if (befunde.length > 60) console.log(`  ... und ${befunde.length - 60} weitere, alle in ${ziel}`);
  }
  console.log(`\nMesswerte in ${ziel}`);
})();
