#!/usr/bin/env node
/* Verdeckter Text
 * =================================================================
 * Findet Stellen, an denen irgendetwas ueber Text liegt: ein
 * angehefteter Ring, eine Grafik mit z-index, ein Abschnitt, der beim
 * Scrollen in einen anderen hineinlaeuft.
 *
 * Warum ein eigenes Werkzeug. Der Kunde hat gemeldet: "Die Animationen
 * sind auf dem Handy manchmal falsch, funktionieren gar nicht oder
 * ueberlappen sich." Keine der bisherigen Pruefungen findet so etwas.
 * axe-core prueft Rollen und Kontraste, layout-pruefen.cjs prueft, ob
 * die Seite breiter wird als das Fenster - aber ob ein Kreis ueber
 * einer Ueberschrift liegt, sieht keines von beiden.
 *
 * Wie gemessen wird. Fuer jede Textstelle wird an mehreren Punkten
 * gefragt, welches Element der Browser dort trifft
 * (document.elementFromPoint). Trifft er etwas, das weder die
 * Textstelle selbst noch einer ihrer Vorfahren oder Nachkommen ist,
 * liegt dort etwas darueber. Das ist derselbe Test, den ein Finger
 * macht, der auf den Text tippt.
 *
 * Geprueft wird nicht nur oben, sondern an mehreren Scrollstaenden:
 * Angeheftete Elemente liegen am Anfang nie im Weg, sondern erst,
 * wenn man an ihnen vorbeigescrollt ist.
 *
 * Nicht gemeldet wird, was absichtlich verdeckt:
 *   - die Kopfzeile, die Abschnittsleiste und die Kategorieleiste im
 *     Shop. Alle drei sind angeheftet, und dass eine solche Leiste
 *     beim Scrollen Inhalt verdeckt, ist ihr Zweck.
 *   - der Knopf "Nach oben", der unten rechts schwebt.
 *
 * Aufruf:  node werkzeuge/ueberdeckung.cjs [port]
 */
const { chromium } = require('./playwright-finden.cjs');
const { browserOptionen } = require('./pfade-finden.cjs');
const fs = require('fs');
const path = require('path');

const PORT = process.argv[2] || '8097';
const BASIS = `http://127.0.0.1:${PORT}`;
const BREITEN = [320, 390, 768, 1024, 1440];
const SCHRITT = 380;          // Scrollweite je Messung
const MAX_STUFEN = 60;        // Deckel fuer sehr lange Seiten

const routen = fs
  .readFileSync(path.join(__dirname, '..', 'pruefung', 'r19', 'routen.txt'), 'utf8')
  .split('\n')
  .map((z) => z.trim())
  .filter(Boolean);

/* Diese Elemente duerfen verdecken. */
const ERLAUBT = [
  '.site-header',    // Kopfzeile
  '.abschnitte',     // Abschnittsleiste
  '.shop-catnav',    // Kategorieleiste im Shop, ebenfalls angeheftet
  '.nach-oben',      // schwebender Knopf unten rechts
  '.mobil-menue',
  '.sprung',
];

const MESSUNG = (erlaubt) => {
  const treffer = [];
  const erlaubtTrifft = (el) => erlaubt.some((w) => el.closest(w));

  /* Ein geschlossenes <details> blendet seinen Inhalt mit
     content-visibility aus. Chromium behaelt dafuer den Kasten aus dem
     letzten Aufbau, also liefert getBoundingClientRect weiter Masse -
     gezeichnet wird aber nichts. Ohne diese Pruefung meldet das
     Werkzeug jede eingeklappte Liste als verdeckt. */
  const eingeklappt = (el) => {
    for (let e = el.parentElement; e; e = e.parentElement) {
      if (e.tagName === 'DETAILS' && !e.open) return true;
      if (getComputedStyle(e).contentVisibility === 'hidden') return true;
    }
    return false;
  };

  const sichtbar = (el) => {
    const cs = getComputedStyle(el);
    return cs.visibility !== 'hidden' && cs.display !== 'none' && Number(cs.opacity) > 0.05;
  };

  for (const el of document.querySelectorAll(
    'h1, h2, h3, h4, p, li, dt, dd, th, td, figcaption, label, button, a, summary'
  )) {
    if (!el.firstChild || !el.textContent.trim()) continue;
    // Nur Elemente, die den Text selbst tragen, nicht ihre Behaelter.
    if (![...el.childNodes].some((n) => n.nodeType === 3 && n.nodeValue.trim())) continue;
    if (!sichtbar(el)) continue;
    if (eingeklappt(el)) continue;

    const r = el.getBoundingClientRect();
    if (r.width < 8 || r.height < 6) continue;
    if (r.bottom < 0 || r.top > innerHeight || r.right < 0 || r.left > innerWidth) continue;

    /* Sechs Punkte: erste und letzte Zeile, jeweils links, Mitte,
       rechts. Ein Kreis ueber der Mitte eines Absatzes trifft den
       Mittelpunkt, ein Balken am Rand die Ecken. */
    const ys = [r.top + Math.min(8, r.height / 2), r.bottom - Math.min(8, r.height / 2)];
    const xs = [r.left + 6, r.left + r.width / 2, r.right - 6];
    const zaehler = new Map();
    for (const y of ys) {
      if (y < 0 || y > innerHeight) continue;
      for (const x of xs) {
        if (x < 0 || x > innerWidth) continue;
        const oben = document.elementFromPoint(x, y);
        if (!oben || oben === el) continue;
        if (el.contains(oben) || oben.contains(el)) continue;
        if (erlaubtTrifft(oben)) continue;

        /* Nur was wirklich obenauf liegt.
           Bei 320 px stossen enge Kaesten aneinander, und der Browser
           liefert an einem Randpunkt schon mal das Nachbarelement -
           ein ruhig danebenstehendes <h2> ist aber keine Ueberdeckung.
           Gemeldet wird deshalb nur, was aus dem Fluss genommen ist
           (angeheftet, absolut, fest), eine eigene Stapelebene hat
           oder eine Zeichenflaeche ist. */
        const cs = getComputedStyle(oben);
        const obenauf =
          cs.position === 'sticky' || cs.position === 'fixed' || cs.position === 'absolute' ||
          (cs.zIndex !== 'auto' && Number(cs.zIndex) > 0) ||
          ['svg', 'canvas', 'img', 'video'].includes(oben.tagName.toLowerCase());
        if (!obenauf) continue;

        const schluessel = oben.tagName.toLowerCase() + (oben.className ? '.' + String(oben.className).split(' ')[0] : '');
        zaehler.set(schluessel, (zaehler.get(schluessel) || 0) + 1);
      }
    }
    /* Ein einzelner Punkt kann Rundung sein. Zwei sind eine Flaeche. */
    for (const [darueber, n] of zaehler) {
      if (n < 2) continue;
      treffer.push({
        text: el.textContent.trim().slice(0, 42),
        waehler: el.tagName.toLowerCase() + (el.className ? '.' + String(el.className).split(' ')[0] : ''),
        darueber,
        punkte: n,
      });
    }
  }
  return treffer;
};

(async () => {
  const browser = await chromium.launch(browserOptionen({
    args: ['--no-sandbox'],
  });
  const befunde = [];
  let messungen = 0;

  for (const breite of BREITEN) {
    const ctx = await browser.newContext({ viewport: { width: breite, height: 844 } });
    for (const route of routen) {
      const seite = await ctx.newPage();
      try {
        await seite.goto(BASIS + route, { waitUntil: 'load' });
        await seite.evaluate(() => {
          for (const el of document.querySelectorAll('[data-aus]')) el.removeAttribute('data-aus');
        });
        await seite.waitForTimeout(260);

        const hoehe = await seite.evaluate(() => document.documentElement.scrollHeight);
        const stufen = Math.min(MAX_STUFEN, Math.ceil(hoehe / SCHRITT));
        const gesehen = new Set();

        for (let i = 0; i < stufen; i++) {
          await seite.evaluate((y) => window.scrollTo(0, y), i * SCHRITT);
          await seite.waitForTimeout(70);
          await seite.evaluate(() => {
            for (const el of document.querySelectorAll('[data-aus]')) el.removeAttribute('data-aus');
          });
          const treffer = await seite.evaluate(MESSUNG, ERLAUBT);
          messungen++;
          for (const t of treffer) {
            const schluessel = `${route}|${breite}|${t.waehler}|${t.darueber}`;
            if (gesehen.has(schluessel)) continue;
            gesehen.add(schluessel);
            befunde.push({ route, breite, ...t });
          }
        }
      } catch (e) {
        befunde.push({ route, breite, text: 'FEHLER: ' + e.message.slice(0, 80), waehler: '', darueber: '' });
      }
      await seite.close();
    }
    process.stdout.write(`  ${breite} px geprueft\n`);
  }
  await browser.close();

  console.log(`\nVerdeckter Text: ${routen.length} Seiten x ${BREITEN.length} Breiten, ${messungen} Scrollstaende.`);
  if (!befunde.length) {
    console.log('Befunde: keine.');
    return;
  }
  for (const b of befunde.slice(0, 60)) {
    console.log(`  ${b.route} @${b.breite}px  ${b.waehler} liegt unter ${b.darueber}`);
    console.log(`      "${b.text}"`);
  }
  console.log(`Befunde: ${befunde.length}`);
  process.exitCode = 1;
})();
