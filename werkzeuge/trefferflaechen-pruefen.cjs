#!/usr/bin/env node
/* Prueft, ob ein Bedienelement auch wirklich ANTWORTET, wo es zu sehen ist.
   -----------------------------------------------------------------------
   Eine Groessenpruefung fragt: Ist das Ziel gross genug? Sie sieht nicht,
   ob dort ueberhaupt das richtige Ziel liegt.

   Auf /cookie-richtlinie-eu/ stehen zwei Kopieren-Knoepfe mit 5 px Abstand
   uebereinander. Beide waren per ::after um 10 px nach oben und unten
   gedehnt, also ueberlappten sie einander, und der spaetere gewann.
   Gemessen: Der Knopf der Mailadresse war sichtbar y 456-484, antwortete
   aber nur bis 479. Wer auf seine unteren fuenf Pixel tippte, kopierte die
   Telefonnummer. Gross genug war er; richtig war er nicht.

   Dieses Werkzeug tastet deshalb die SICHTBARE Flaeche jedes Elements ab
   und meldet, wenn dort ein fremdes Bedienelement antwortet.

   Zwei Fallen, die beim ersten Anlauf Fehlalarme erzeugt haben:

   1. elementFromPoint kennt nur das Sichtfenster. Liegt das Element bei
      y 5615, kommt fuer jeden Punkt "nichts" zurueck - und das sieht aus
      wie "alles in Ordnung". Jedes Element wird deshalb erst in die Mitte
      gescrollt.
   2. Ein Link ueber mehrere Zeilen hat einen Umriss, der auch die
      Zeilenenden daneben einschliesst - dort liegt zu Recht anderer
      Inhalt. Getastet werden deshalb die einzelnen Zeilenkaesten aus
      getClientRects(), nicht der eine grosse Umriss.                    */

const fs = require('fs');
const path = require('path');
const { chromium } = require(path.join(__dirname, 'playwright-finden.cjs'));
const { browserOptionen } = require(path.join(__dirname, 'pfade-finden.cjs'));

const PORT = process.argv[2] || '8097';
const WURZEL = path.join(__dirname, '..', 'dist');
const BREITEN = [390, 1280];

function seiten() {
  const raus = ['/'];
  for (const e of fs.readdirSync(WURZEL, { withFileTypes: true })) {
    if (e.isDirectory() && fs.existsSync(path.join(WURZEL, e.name, 'index.html'))) raus.push(`/${e.name}/`);
  }
  return raus.sort();
}

const ABFRAGE = 'a[href], button, [role="button"], input:not([type="hidden"]), select, summary, textarea';

async function seitePruefen(p, weg, breite) {
  await p.goto(`http://127.0.0.1:${PORT}${weg}`, { waitUntil: 'domcontentloaded' });
  await p.waitForTimeout(140);

  const anzahl = await p.evaluate((q) => document.querySelectorAll(q).length, ABFRAGE);
  const raus = [];

  for (let i = 0; i < anzahl; i++) {
    /* Je Element einzeln: erst heranscrollen, dann tasten. Alles in einem
       Durchgang ginge nicht - nach dem Scrollen stimmen die Kaesten der
       anderen nicht mehr. */
    const befund = await p.evaluate(({ q, i }) => {
      const alle = [...document.querySelectorAll(q)];
      const el = alle[i];
      if (!el) return null;

      const sichtbar = (e) => {
        const cs = getComputedStyle(e);
        if (cs.display === 'none' || cs.visibility === 'hidden' || cs.pointerEvents === 'none') return false;
        if (parseFloat(cs.opacity) < 0.05) return false;
        if (e.closest('[hidden], [aria-hidden="true"], [inert]')) return false;
        return true;
      };
      if (!sichtbar(el)) return null;
      /* Ein Element hinter dem offenen Mobilmenue oder in einem zugeklappten
         Bereich wird nicht getastet - dort liegt mit Absicht etwas davor. */
      if (el.closest('details:not([open])')) return null;

      el.scrollIntoView({ block: 'center', inline: 'nearest' });

      const kaesten = [...el.getClientRects()].filter((r) => r.width >= 2 && r.height >= 2);
      if (!kaesten.length) return null;

      const zielVon = (knoten) => {
        if (!knoten) return null;
        const t = knoten.closest(q);
        return t || null;
      };

      const fremde = new Map();
      let punkte = 0;
      for (const r of kaesten) {
        if (r.bottom < 0 || r.top > innerHeight || r.right < 0 || r.left > innerWidth) continue;
        /* Zwei Pixel Rand lassen: Genau auf der Kante antwortet schon das
           Element dahinter, das ist kein Fehler, sondern Rundung. */
        const xs = [r.left + 2, r.left + r.width / 2, r.right - 2];
        const ys = [r.top + 2, r.top + r.height / 2, r.bottom - 2];
        for (const x of xs) {
          for (const y of ys) {
            if (x < 0 || y < 0 || x > innerWidth || y > innerHeight) continue;
            punkte++;
            const t = zielVon(document.elementFromPoint(x, y));
            if (!t) continue;                       /* kein Bedienelement: in Ordnung */
            if (t === el || el.contains(t) || t.contains(el)) continue;   /* man selbst */
            const name = (t.getAttribute('aria-label') || t.textContent || t.tagName).trim().slice(0, 30);
            fremde.set(name, (fremde.get(name) || 0) + 1);
          }
        }
      }
      if (!fremde.size || !punkte) return null;
      const b = kaesten[0];
      return {
        ich: (el.getAttribute('aria-label') || el.textContent || el.tagName).trim().slice(0, 30),
        marke: el.tagName.toLowerCase() + (el.className ? '.' + String(el.className).split(' ')[0] : ''),
        groesse: `${Math.round(b.width)}x${Math.round(b.height)}`,
        punkte,
        fremd: [...fremde.entries()].map(([n, c]) => `${n} (${c}x)`),
      };
    }, { q: ABFRAGE, i });

    if (befund) raus.push({ weg, breite, ...befund });
  }
  return raus;
}

(async () => {
  const b = await chromium.launch(browserOptionen());
  const alle = [];
  for (const breite of BREITEN) {
    const ctx = await b.newContext({ viewport: { width: breite, height: 844 }, deviceScaleFactor: 1 });
    const p = await ctx.newPage();
    for (const weg of seiten()) alle.push(...await seitePruefen(p, weg, breite));
    await ctx.close();
    process.stdout.write(`  ${breite} px geprueft\n`);
  }
  await b.close();

  if (!alle.length) {
    console.log('\nTrefferflaechen: jedes Bedienelement antwortet dort, wo es zu sehen ist.');
    process.exit(0);
  }
  console.log(`\nFremdes Ziel auf sichtbarer Flaeche: ${alle.length}`);
  for (const f of alle.slice(0, 25)) {
    console.log(`  ${f.weg} @${f.breite}: ${f.marke} "${f.ich}" ${f.groesse}`);
    console.log(`      dort antwortet: ${f.fremd.join(', ')}  (von ${f.punkte} getasteten Punkten)`);
  }
  process.exit(1);
})();
