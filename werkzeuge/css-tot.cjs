/* Welche CSS-Regeln greifen auf keiner Seite, in keinem Zustand?
 *
 * Nicht Coverage einer Seite, sondern eine Zustandsmatrix: jede der 30
 * Seiten wird geladen, danach werden Menue, Klappen, Filter und
 * Formulare geoeffnet. Erst dann wird jeder Selektor jeder Regel gegen
 * das Dokument geprueft. Ein Selektor, der nirgends und in keinem
 * Zustand passt, ist tot.
 *
 * Pseudoklassen und Pseudoelemente werden abgeschnitten: :hover laesst
 * sich nicht abfragen, die Grundform schon.
 */
const { chromium } = require('/opt/node-tools/node_modules/playwright');
const fs = require('fs');

const BASIS = `http://127.0.0.1:${process.argv[2] || 8097}`;
const routen = fs.readFileSync(__dirname + '/../pruefung/r19/routen.txt', 'utf8')
  .trim().split('\n').filter(Boolean);

/* Alle Selektoren aus den Quelldateien sammeln. */
function selektoren() {
  const dateien = [];
  const w = (d) => fs.readdirSync(d, { withFileTypes: true }).forEach((e) => {
    const p = d + '/' + e.name;
    if (e.isDirectory()) w(p); else if (e.name.endsWith('.css')) dateien.push(p);
  });
  w(__dirname + '/../src/styles');
  const raus = [];
  for (const datei of dateien) {
    const text = fs.readFileSync(datei, 'utf8');
    // Kommentare raus
    const ohne = text.replace(/\/\*[\s\S]*?\*\//g, '');
    const zeilen = ohne.split('\n');
    let tiefe = 0;
    ohne.replace(/([^{}]+)\{/g, () => '');
    // Zeilenweise: alles vor einer oeffnenden Klammer, das kein @ ist.
    let puffer = '';
    let nr = 0;
    for (const zeile of zeilen) {
      nr++;
      for (const zeichen of zeile) {
        if (zeichen === '{') {
          const kopf = puffer.trim();
          puffer = '';
          if (!kopf || kopf.startsWith('@') || kopf.includes(':root')) continue;
          if (/^\d|^from$|^to$/.test(kopf)) continue;  // Keyframe-Stufen
          for (const teil of kopf.split(',')) {
            const s = teil.trim();
            if (s && !/^\d+%$/.test(s)) raus.push({ datei: datei.split('/styles/')[1], zeile: nr, sel: s });
          }
        } else if (zeichen === '}') { puffer = ''; }
        else puffer += zeichen;
      }
      puffer += ' ';
    }
  }
  return raus;
}

/* Pseudoklassen entfernen, die sich nicht abfragen lassen. */
function abfragbar(sel) {
  return sel
    .replace(/::[a-z-]+(\([^)]*\))?/g, '')
    .replace(/:(hover|focus-visible|focus-within|focus|active|visited|target|first-line|first-letter|placeholder|placeholder-shown|user-invalid|invalid|valid|checked|disabled|default|indeterminate|backdrop|modal|popover-open|open)\b/g, '')
    .replace(/\s+/g, ' ')
    .trim();
}

(async () => {
  const alle = selektoren();
  const liste = [...new Set(alle.map((a) => a.sel))];
  const browser = await chromium.launch({ executablePath: '/opt/pw-browsers/chromium', args: ['--no-sandbox'] });
  const seite = await browser.newPage({ viewport: { width: 390, height: 844 } });
  const getroffen = new Set();

  for (const breite of [390, 1440]) {
    await seite.setViewportSize({ width: breite, height: breite === 390 ? 844 : 900 });
    for (const route of routen) {
      await seite.goto(BASIS + route, { waitUntil: 'domcontentloaded' });
      // Zustaende oeffnen
      await seite.evaluate(() => {
        document.querySelectorAll('details').forEach((d) => { d.open = true; });
        const m = document.querySelector('.mobile-menu');
        if (m) { m.classList.add('open'); m.removeAttribute('inert'); }
        document.querySelectorAll('dialog').forEach((d) => { try { d.setAttribute('open',''); } catch {} });
      });
      await seite.waitForTimeout(60);
      const treffer = await seite.evaluate((sels) => {
        const da = [];
        for (const s of sels) {
          try { if (document.querySelector(s)) da.push(s); } catch { da.push(s); /* ungueltig: nicht als tot melden */ }
        }
        return da;
      }, liste.map(abfragbar));
      for (const t of treffer) getroffen.add(t);
    }
  }
  await browser.close();

  const tot = alle.filter((a) => !getroffen.has(abfragbar(a.sel)));
  const proDatei = {};
  for (const t of tot) (proDatei[t.datei] ??= []).push(t);
  fs.writeFileSync(__dirname + '/../pruefung/r19/css-tot.json', JSON.stringify({ geprueft: alle.length, tot: tot.length, proDatei }, null, 1));
  console.log(`Selektoren geprueft: ${alle.length}  tot: ${tot.length}`);
  for (const [d, l] of Object.entries(proDatei).sort((a,b)=>b[1].length-a[1].length)) {
    console.log(`\n${d}  (${l.length})`);
    console.log('  ' + l.map((x) => `${x.zeile}:${x.sel}`).join('\n  '));
  }
})();
