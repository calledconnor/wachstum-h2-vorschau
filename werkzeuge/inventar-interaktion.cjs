/*
 * inventar-interaktion.cjs — das vollstaendige Verzeichnis aller
 * pruefbaren Elemente der Seite.
 *
 * Abschnitt 4 des Abschlussauftrags verlangt ein automatisch
 * erzeugtes Inventar jeder Route und jedes interaktiven Elements,
 * jedes mit einer eindeutigen Test-ID, damit keine Stelle
 * stillschweigend uebersprungen wird.
 *
 * Erfasst wird, was ein Besucher tatsaechlich anfassen oder sehen
 * kann: Links (intern, extern, Anker, mailto, tel), Knoepfe,
 * Klappelemente, Formulare und ihre Felder, Zeichenflaechen,
 * bewegte Grafiken, Wischleisten, Videos.
 *
 * Gemessen wird bei 390 und bei 1440 Bildpunkten, weil Kopfzeile und
 * Menue sich dort unterscheiden: am Handy gibt es das Mobilmenue, am
 * Schreibtisch die Hauptnavigation. Ein Element, das nur in einer der
 * beiden Breiten existiert, wird entsprechend vermerkt.
 *
 * Aufruf:  node werkzeuge/inventar-interaktion.cjs [port]
 * Ergebnis: pruefung/final-qa/INTERAKTIONS-INVENTAR.json
 */
const fs = require('fs');
const path = require('path');
const { chromium } = require('/opt/node-tools/node_modules/playwright');

const PORT = process.argv[2] || '8097';
const BASIS = `http://127.0.0.1:${PORT}`;
const BREITEN = [390, 1440];
const ZIEL = 'pruefung/final-qa/INTERAKTIONS-INVENTAR.json';

/* Alle gebauten Routen aus dist. */
function routen() {
  const raus = [];
  const lauf = (verzeichnis, pfad) => {
    for (const e of fs.readdirSync(verzeichnis, { withFileTypes: true })) {
      if (e.isDirectory()) lauf(path.join(verzeichnis, e.name), `${pfad}${e.name}/`);
      else if (e.name === 'index.html') raus.push(pfad || '/');
    }
  };
  lauf('dist', '/');
  return raus.sort();
}

/* Aus einem Pfad eine kurze, stabile Kennung machen. */
const kennung = (pfad) => (pfad === '/' ? 'start' : pfad.replace(/^\/|\/$/g, '').replace(/\//g, '-'));

(async () => {
  const browser = await chromium.launch({
    executablePath: '/opt/pw-browsers/chromium-1243/chrome-linux64/chrome',
    args: ['--no-sandbox'],
  });

  const alleRouten = routen();
  const inventar = { erzeugt: new Date().toISOString(), basis: BASIS, routen: {} };
  let laufendeNummer = 0;

  for (const route of alleRouten) {
    const eintrag = { pfad: route, kennung: kennung(route), elemente: [] };
    const gesehen = new Map(); // Waehler -> Index im Inventar

    for (const breite of BREITEN) {
      const ctx = await browser.newContext({ viewport: { width: breite, height: breite < 500 ? 844 : 900 } });
      const seite = await ctx.newPage();
      await seite.goto(BASIS + route, { waitUntil: 'networkidle' });

      /* Das Mobilmenue oeffnen, sonst fehlen seine Links im Inventar.
         Unter 1100 px schaltet komponenten.css darauf um. */
      if (breite < 1100) {
        const knopf = await seite.$('.nav-toggle');
        if (knopf) {
          await knopf.click();
          await seite.waitForTimeout(400);
          await seite.evaluate(() => document.querySelectorAll('.mobile-menu-cat').forEach((d) => { d.open = true; }));
          await seite.waitForTimeout(200);
        }
      }

      const gefunden = await seite.evaluate(() => {
        /* Ein Weg durch den Baum, der dasselbe Element bei jedem Lauf
           gleich benennt: Elternkette mit nth-of-type. */
        const weg = (el) => {
          const teile = [];
          for (let e = el; e && e.nodeType === 1 && e !== document.documentElement; e = e.parentElement) {
            const tag = e.tagName.toLowerCase();
            const geschwister = e.parentElement
              ? Array.from(e.parentElement.children).filter((k) => k.tagName === e.tagName)
              : [e];
            teile.unshift(geschwister.length > 1 ? `${tag}:nth-of-type(${geschwister.indexOf(e) + 1})` : tag);
          }
          return teile.join('>');
        };

        const sichtbar = (el) => {
          const r = el.getBoundingClientRect();
          const cs = getComputedStyle(el);
          return r.width > 0 && r.height > 0 && cs.visibility !== 'hidden' && cs.display !== 'none';
        };

        const raus = [];
        const nimm = (el, art, zusatz) => {
          const r = el.getBoundingClientRect();
          raus.push({
            art,
            waehler: weg(el),
            text: (el.getAttribute('aria-label') || el.textContent || '').trim().replace(/\s+/g, ' ').slice(0, 60),
            sichtbar: sichtbar(el),
            breite_px: Math.round(r.width),
            hoehe_px: Math.round(r.height),
            ...zusatz,
          });
        };

        /* --- Links, nach Zielart getrennt --- */
        for (const a of document.querySelectorAll('a[href]')) {
          const href = a.getAttribute('href');
          let art = 'link-intern';
          if (href.startsWith('#')) art = 'link-anker';
          else if (href.startsWith('mailto:')) art = 'link-mail';
          else if (href.startsWith('tel:')) art = 'link-telefon';
          else if (/^https?:\/\//.test(href)) {
            art = href.includes('wachstum-hoch-zwei.de') ? 'link-shop' : 'link-extern';
          }
          nimm(a, art, {
            ziel: href,
            neues_fenster: a.getAttribute('target') === '_blank',
            rel: a.getAttribute('rel') || null,
            im_menue: !!a.closest('.mobile-menu, .site-nav'),
            in_fusszeile: !!a.closest('footer'),
          });
        }

        /* --- Knoepfe --- */
        for (const b of document.querySelectorAll('button, [role="button"], input[type="submit"], input[type="button"]')) {
          nimm(b, 'knopf', {
            typ: b.getAttribute('type') || null,
            steuert: b.getAttribute('aria-controls') || null,
            erweitert: b.getAttribute('aria-expanded'),
            deaktiviert: b.disabled === true,
          });
        }

        /* --- Klappelemente --- */
        for (const d of document.querySelectorAll('details')) {
          const s = d.querySelector('summary');
          nimm(d, 'klappe', {
            offen_beim_laden: d.open,
            beschriftung: s ? s.textContent.trim().replace(/\s+/g, ' ').slice(0, 50) : null,
          });
        }

        /* --- Formulare und Felder --- */
        for (const f of document.querySelectorAll('form')) {
          nimm(f, 'formular', {
            aktion: f.getAttribute('action'),
            methode: f.getAttribute('method'),
            felder: f.querySelectorAll('input, select, textarea').length,
            datenformular: f.getAttribute('data-formular') || null,
          });
        }
        for (const i of document.querySelectorAll('input, select, textarea')) {
          const id = i.id;
          const label = id ? document.querySelector(`label[for="${CSS.escape(id)}"]`) : i.closest('label');
          nimm(i, 'feld', {
            feldtyp: i.type || i.tagName.toLowerCase(),
            name: i.getAttribute('name') || null,
            pflicht: i.required === true,
            hat_beschriftung: !!label,
            autocomplete: i.getAttribute('autocomplete') || null,
            inputmode: i.getAttribute('inputmode') || null,
          });
        }

        /* --- Grafik und Bewegung --- */
        for (const c of document.querySelectorAll('canvas')) nimm(c, 'leinwand', {});
        for (const v of document.querySelectorAll('video')) {
          nimm(v, 'video', { autoplay: v.autoplay, stumm: v.muted, schleife: v.loop });
        }
        for (const s of document.querySelectorAll('svg')) {
          /* Nur Grafiken von Belang, keine Sprite-Symbole. */
          const r = s.getBoundingClientRect();
          if (r.width < 60 || r.height < 60) continue;
          const bewegt = !!s.querySelector('animate, animateTransform, animateMotion')
            || Array.from(s.querySelectorAll('*')).some((k) => {
              const cs = getComputedStyle(k);
              return cs.animationName !== 'none' || cs.transitionProperty !== 'all';
            });
          nimm(s, 'grafik-svg', { klasse: s.getAttribute('class') || null, bewegt });
        }

        /* --- Elemente mit Scroll-Animation --- */
        for (const e of document.querySelectorAll('[class*="reveal"], [class*="staffel"], [data-animation], [class*="zeitleiste"]')) {
          if (!sichtbar(e) && !e.className.toString().includes('reveal')) continue;
          nimm(e, 'scroll-animation', { klasse: e.className.toString().slice(0, 60) });
        }

        /* --- Wischleisten: alles, was waagerecht scrollt --- */
        for (const e of document.querySelectorAll('*')) {
          if (e.scrollWidth > e.clientWidth + 4 && e.clientWidth > 0) {
            const cs = getComputedStyle(e);
            if (cs.overflowX === 'auto' || cs.overflowX === 'scroll') {
              nimm(e, 'wischleiste', { klasse: e.className.toString().slice(0, 50) });
            }
          }
        }

        return raus;
      });

      /* Zusammenfuehren: dasselbe Element aus beiden Breiten wird ein
         Eintrag, mit Vermerk, in welchen Breiten es vorkommt. */
      for (const g of gefunden) {
        const schluessel = `${g.art}|${g.waehler}`;
        if (gesehen.has(schluessel)) {
          const vorhanden = eintrag.elemente[gesehen.get(schluessel)];
          vorhanden.breiten.push(breite);
          vorhanden.masse[breite] = `${g.breite_px}x${g.hoehe_px}`;
        } else {
          const { breite_px, hoehe_px, ...rest } = g;
          laufendeNummer += 1;
          gesehen.set(schluessel, eintrag.elemente.length);
          eintrag.elemente.push({
            id: `${kennung(route)}-${String(eintrag.elemente.length + 1).padStart(3, '0')}`,
            nr: laufendeNummer,
            ...rest,
            breiten: [breite],
            masse: { [breite]: `${breite_px}x${hoehe_px}` },
            status: 'NICHT GETESTET',
          });
        }
      }

      await seite.close();
      await ctx.close();
    }

    inventar.routen[route] = eintrag;
    process.stdout.write(`  ${route.padEnd(34)} ${String(eintrag.elemente.length).padStart(4)} Elemente\n`);
  }

  await browser.close();

  /* Zusammenfassung nach Art. */
  const nachArt = {};
  for (const r of Object.values(inventar.routen)) {
    for (const e of r.elemente) nachArt[e.art] = (nachArt[e.art] || 0) + 1;
  }
  inventar.zusammenfassung = {
    routen: alleRouten.length,
    elemente: laufendeNummer,
    nach_art: Object.fromEntries(Object.entries(nachArt).sort((a, b) => b[1] - a[1])),
  };

  fs.mkdirSync(path.dirname(ZIEL), { recursive: true });
  fs.writeFileSync(ZIEL, JSON.stringify(inventar, null, 1));

  console.log(`\nInventar: ${alleRouten.length} Routen, ${laufendeNummer} pruefbare Elemente.`);
  for (const [art, n] of Object.entries(inventar.zusammenfassung.nach_art)) {
    console.log(`  ${String(n).padStart(5)}  ${art}`);
  }
  console.log(`\nGeschrieben nach ${ZIEL}`);
})();
