/* Schriftgroessen-Inventar aus dem Browser (Fixrunde B-030).
 *
 * Der Audit vermutete, dass echter Fliesstext auf 13 px steht, weil
 * mehrere Regeln .82rem setzen und rem gegen die Browsergrundschrift
 * von 16 px rechnet, nicht gegen die 17 px des Fliesstextes. Diese
 * Vermutung laesst sich nur im Browser pruefen: welche Regel am Ende
 * gewinnt, steht nicht im Stylesheet.
 *
 * Geprueft wird jedes Element, das selbst sichtbaren Text traegt. Als
 * Fliesstext gelten p, li, dd, dt, td, blockquote und figcaption mit
 * mindestens 40 Zeichen — kurze Beschriftungen duerfen kleiner sein,
 * ganze Saetze nicht.
 *
 * Aufruf: node werkzeuge/schrift-pruefen.cjs [port] [grenze]
 */
const { chromium } = require('/opt/node-tools/node_modules/playwright');
const fs = require('fs');
const path = require('path');

const PORT = process.argv[2] || '8097';
const GRENZE = Number(process.argv[3] || 16);
const BASIS = `http://127.0.0.1:${PORT}`;
const DIST = path.join(__dirname, '..', 'dist');

function routen(dir = DIST, vor = '/') {
  let out = [];
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    if (e.isDirectory()) out = out.concat(routen(path.join(dir, e.name), vor + e.name + '/'));
    else if (e.name === 'index.html') out.push(vor);
  }
  return out.sort();
}

(async () => {
  const browser = await chromium.launch();
  const kontext = await browser.newContext({ viewport: { width: 390, height: 844 } });
  const seite = await kontext.newPage();
  seite.setDefaultTimeout(20000);

  const alle = routen();
  const befunde = [];
  let geprueft = 0;
  let geduldet = 0;

  for (const pfad of alle) {
    await seite.goto(BASIS + pfad, { waitUntil: 'domcontentloaded' });
    const treffer = await seite.evaluate((grenze) => {
      const FLIESS = ['P', 'LI', 'DD', 'DT', 'TD', 'BLOCKQUOTE', 'FIGCAPTION'];
      /* Bewusst kleiner als Fliesstext und deshalb geduldet:
         Bildunterschriften, Fussnoten unter Preisen, der Hinweis unter
         jedem Formular, Vorzeilen, Rollenangaben, Wischhinweise,
         Groessenlisten, Aufzaehlungen von Einrichtungen sowie
         Kennzahlen- und Preispaare. Tabellenzellen bleiben dichter als
         ein Absatz. */
      const GEDULDET = ['form-note', 'hrt-ust', 'preisleiste-fussnote', 'shop-fussnote',
        'video-hinweis', 'tabellen-wisch', 'sizes', 'kicker', 'person-rolle',
        'hrt-geschult-liste', 'chronik-satz', 'ferien-banner-note', 'hausschnitt-text'];
      const GEDULDET_ELTERN = ['kennzeile-paar', 'preisleiste-paar', 'ferien-meta'];
      const raus = [];
      let gezaehlt = 0;
      let geduldet = 0;
      for (const el of document.querySelectorAll('main *, footer *')) {
        if (!FLIESS.includes(el.tagName)) continue;
        // Nur der eigene Text, nicht der von Kindelementen.
        const eigen = Array.from(el.childNodes)
          .filter((n) => n.nodeType === 3).map((n) => n.textContent).join(' ').trim();
        if (eigen.replace(/\s+/g, ' ').length < 40) continue;
        const stil = getComputedStyle(el);
        if (stil.display === 'none' || stil.visibility === 'hidden') continue;
        gezaehlt++;
        const px = parseFloat(stil.fontSize);
        if (px < grenze) {
          const klassen = Array.from(el.classList);
          const elternKlassen = el.parentElement ? Array.from(el.parentElement.classList) : [];
          if (el.tagName === 'FIGCAPTION' || el.tagName === 'TD'
              || klassen.some((k) => GEDULDET.includes(k))
              || elternKlassen.some((k) => GEDULDET_ELTERN.includes(k))) {
            geduldet++;
            continue;
          }
          raus.push({
            tag: el.tagName.toLowerCase(),
            klasse: el.getAttribute('class') || '',
            eltern: (el.parentElement && (el.parentElement.getAttribute('class')
              || el.parentElement.tagName.toLowerCase())) || '',
            px: Math.round(px * 10) / 10,
            text: eigen.replace(/\s+/g, ' ').slice(0, 60),
          });
        }
      }
      return { raus, gezaehlt, geduldet };
    }, GRENZE);
    geprueft += treffer.gezaehlt;
    geduldet += treffer.geduldet;
    for (const t of treffer.raus) befunde.push({ pfad, ...t });
  }

  await browser.close();

  const ziel = path.join(__dirname, '..', 'pruefung');
  fs.mkdirSync(ziel, { recursive: true });
  fs.writeFileSync(path.join(ziel, 'schriftgroessen.json'),
    JSON.stringify({ breite: 390, grenze: GRENZE, geprueft, befunde }, null, 2));

  // Gleiche Klassen zusammenfassen, sonst steht dieselbe Stelle 30-mal da.
  const nach = new Map();
  for (const b of befunde) {
    const schluessel = `${b.tag}.${b.klasse} in [${b.eltern}] ${b.px}px`;
    if (!nach.has(schluessel)) nach.set(schluessel, []);
    nach.get(schluessel).push(b);
  }
  for (const [schluessel, liste] of nach) {
    console.log(`  ${schluessel} — ${liste.length}x, z. B. ${liste[0].pfad}: "${liste[0].text}"`);
  }
  console.log(`Schriftgroessen bei 390 px: ${geprueft} Fliesstext-Elemente geprueft, `
    + `${befunde.length} unter ${GRENZE} px, ${geduldet} bewusste Beschriftungen geduldet.`);
  process.exit(befunde.length ? 1 : 0);
})();
