/* Visuelle Dokumentation des Website-Stands fuer einen unabhaengigen
 * Design- und UX-Audit.
 *
 * Nimmt die tatsaechlich gerenderte Seite auf, keine Entwuerfe:
 *   - jede Route in drei Groessen (Desktop, Tablet, Handy)
 *   - je Route und Groesse die ganze Seite und jeden Bildschirmabschnitt
 *   - geoeffnete Navigation, aufgeklappte Abschnitte, gesetzte Filter,
 *     ausgefuellte Formulare (ohne Absenden)
 *   - Bildfolgen der Animationen beim langsamen Scrollen
 *
 * Aendert keine Website-Datei und sendet kein Formular ab.
 *
 * Aufruf: node werkzeuge/doku-bilder.cjs [port] [zielordner]
 */
const { chromium } = require('/opt/node-tools/node_modules/playwright');
const fs = require('fs');
const path = require('path');
const { execSync } = require('child_process');

const PORT = process.argv[2] || '8097';
const BASIS = `http://127.0.0.1:${PORT}`;
const ZIEL = process.argv[3] || path.join(__dirname, '..', '..', 'doku');
const DIST = path.join(__dirname, '..', 'dist');
const GUETE = 78;

const GROESSEN = [
  { name: 'desktop-1440x900', breite: 1440, hoehe: 900 },
  { name: 'tablet-768x1024', breite: 768, hoehe: 1024 },
  { name: 'mobil-390x844', breite: 390, hoehe: 844 },
];

/** Alle gebauten Routen einsammeln. */
function routen(dir = DIST, vor = '/') {
  let out = [];
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    if (e.isDirectory()) out = out.concat(routen(path.join(dir, e.name), vor + e.name + '/'));
    else if (e.name === 'index.html') out.push(vor);
  }
  return out.sort();
}

/** Aus "/raeume/" wird "raeume", aus "/" wird "startseite". */
const ordnerName = (pfad) => (pfad === '/' ? 'startseite' : pfad.replace(/^\/|\/$/g, '').replace(/\//g, '-'));
const nr = (n) => String(n).padStart(2, '0');

function lege(...teile) {
  const p = path.join(...teile);
  fs.mkdirSync(p, { recursive: true });
  return p;
}

async function schuss(seite, datei, optionen = {}) {
  await seite.screenshot({ path: datei, type: 'jpeg', quality: GUETE, ...optionen });
}

/** Bewegung anhalten, damit ganzseitige Aufnahmen nicht verwischen. */
async function bewegungAnhalten(seite) {
  await seite.addStyleTag({
    content: '*,*::before,*::after{animation-play-state:paused !important;}',
  }).catch(() => {});
}

async function seiteLaden(kontext, pfad) {
  const seite = await kontext.newPage();
  seite.setDefaultTimeout(20000);
  const fehler = [];
  seite.on('pageerror', (e) => fehler.push(String(e)));
  await seite.goto(BASIS + pfad, { waitUntil: 'networkidle', timeout: 45000 });
  // Bilder und Schriften abwarten, sonst fehlen sie auf dem Foto.
  // Wichtig: Bilder mit loading="lazy" unterhalb des Bildschirms laden
  // nie und melden weder load noch error. Ein Promise darauf wuerde
  // ewig warten, und page.evaluate kennt keine Zeitgrenze. Deshalb
  // warten wir nur auf sichtbare Bilder und hoechstens vier Sekunden.
  await seite.evaluate(() => new Promise((fertig) => {
    const schluss = setTimeout(fertig, 4000);
    const sichtbar = Array.from(document.images).filter((i) => {
      if (i.complete) return false;
      const r = i.getBoundingClientRect();
      return r.bottom > 0 && r.top < innerHeight * 1.5;
    });
    Promise.all([
      document.fonts ? document.fonts.ready : Promise.resolve(),
      ...sichtbar.map((i) => new Promise((f) => { i.onload = i.onerror = f; })),
    ]).then(() => { clearTimeout(schluss); fertig(); }, () => { clearTimeout(schluss); fertig(); });
  })).catch(() => {});
  await seite.waitForTimeout(600);
  return { seite, fehler };
}

/* ---------- eine Route in einer Groesse ---------------------------- */
async function routeAufnehmen(browser, pfad, groesse, wurzel, bericht) {
  const kontext = await browser.newContext({
    viewport: { width: groesse.breite, height: groesse.hoehe },
    deviceScaleFactor: 1,
  });
  const { seite, fehler } = await seiteLaden(kontext, pfad);
  const ordner = lege(wurzel, 'seiten', ordnerName(pfad), groesse.name);

  // Ganze Seite, Bewegung angehalten.
  // Sehr lange Seiten (die Datenschutzerklaerung am Handy) sprengen die
  // Groessengrenze von Chromium: "Unable to encode screenshot". Das darf
  // nicht die Bildschirmabschnitte mitreissen, die danach kommen — die
  // sind fuer die Beurteilung wichtiger als ein Bild von drei Metern.
  await bewegungAnhalten(seite);
  await seite.waitForTimeout(200);
  try {
    await schuss(seite, path.join(ordner, 'ganze-seite.jpg'), { fullPage: true });
  } catch (e) {
    bericht.abbrueche.push(`${pfad} · ${groesse.name} · ganze Seite: ${e.message.split('\n')[0]}`
      + ' — die Bildschirmabschnitte stehen vollstaendig daneben.');
  }

  // Bildschirmabschnitte von oben nach unten
  const hoehe = await seite.evaluate(() => document.body.scrollHeight);
  const schritte = Math.max(1, Math.min(14, Math.ceil(hoehe / groesse.hoehe)));
  for (let i = 0; i < schritte; i++) {
    await seite.evaluate((y) => window.scrollTo(0, y), i * groesse.hoehe);
    await seite.waitForTimeout(260);
    await schuss(seite, path.join(ordner, `abschnitt-${nr(i + 1)}.jpg`));
  }
  await seite.evaluate(() => window.scrollTo(0, 0));

  if (fehler.length) bericht.konsolenfehler.push(`${pfad} (${groesse.name}): ${fehler.join(' | ')}`);
  await kontext.close();
  return schritte;
}

/* ---------- interaktive Zustaende ---------------------------------- */
async function interaktivAufnehmen(browser, pfad, groesse, wurzel, bericht) {
  const kontext = await browser.newContext({
    viewport: { width: groesse.breite, height: groesse.hoehe },
    deviceScaleFactor: 1,
  });
  const { seite } = await seiteLaden(kontext, pfad);
  const ordner = path.join(wurzel, 'seiten', ordnerName(pfad), 'interaktiv');
  let gemacht = 0;
  const merke = (was) => { gemacht++; bericht.interaktiv.push(`${pfad} · ${groesse.name} · ${was}`); };

  // 1. Navigation oeffnen (nur wo der Knopf sichtbar ist)
  const knopf = seite.locator('.nav-toggle');
  if (await knopf.count() && await knopf.first().isVisible()) {
    await knopf.first().click();
    await seite.waitForTimeout(500);
    await bewegungAnhalten(seite);
    lege(ordner);
    await schuss(seite, path.join(ordner, `${groesse.name}-navigation-offen.jpg`));
    merke('Navigation offen');
    // Untermenue im Mobilmenue aufklappen
    const unter = seite.locator('.site-nav details, .mobil-menue details, nav details');
    if (await unter.count()) {
      await seite.evaluate(() => document.querySelectorAll('nav details, .site-nav details').forEach((d) => d.open = true));
      await seite.waitForTimeout(350);
      lege(ordner);
      await schuss(seite, path.join(ordner, `${groesse.name}-navigation-untermenue.jpg`));
      merke('Navigation Untermenue');
    }
    await seite.keyboard.press('Escape').catch(() => {});
    await seite.evaluate(() => { const b = document.querySelector('.nav-toggle'); if (b && b.getAttribute('aria-expanded') === 'true') b.click(); });
    await seite.waitForTimeout(300);
  }

  // 2. Alle Aufklapp-Abschnitte oeffnen
  const anzahlDetails = await seite.locator('main details').count();
  if (anzahlDetails) {
    await seite.evaluate(() => document.querySelectorAll('main details').forEach((d) => d.open = true));
    await seite.waitForTimeout(500);
    await bewegungAnhalten(seite);
    lege(ordner);
    await schuss(seite, path.join(ordner, `${groesse.name}-abschnitte-aufgeklappt.jpg`), { fullPage: true });
    merke(`${anzahlDetails} Abschnitte aufgeklappt`);
    await seite.evaluate(() => document.querySelectorAll('main details').forEach((d) => d.open = false));
  }

  // 3. Filter durchschalten
  const filter = seite.locator('[data-filter]');
  const anzahlFilter = await filter.count();
  for (let i = 0; i < Math.min(anzahlFilter, 4); i++) {
    const f = filter.nth(i);
    if (!(await f.isVisible().catch(() => false))) continue;
    const wert = (await f.getAttribute('data-filter')) || String(i);
    await f.click().catch(() => {});
    await seite.waitForTimeout(450);
    await bewegungAnhalten(seite);
    lege(ordner);
    await schuss(seite, path.join(ordner, `${groesse.name}-filter-${wert.replace(/[^a-z0-9-]/gi, '')}.jpg`), { fullPage: true });
    merke(`Filter ${wert}`);
  }

  // 4. Formular ausfuellen — ohne Absenden
  const formular = seite.locator('form').first();
  if (await formular.count()) {
    await formular.scrollIntoViewIfNeeded().catch(() => {});
    await seite.waitForTimeout(300);
    lege(ordner);
    await schuss(seite, path.join(ordner, `${groesse.name}-formular-leer.jpg`));
    merke('Formular leer');

    // Beispielwerte eintragen. Es wird nichts abgeschickt: kein Klick auf
    // den Absendeknopf, und submit wird zusaetzlich abgefangen.
    await seite.evaluate(() => {
      document.querySelectorAll('form').forEach((f) => f.addEventListener('submit', (e) => e.preventDefault(), true));
      const setze = (el, wert) => {
        const s = Object.getOwnPropertyDescriptor(el.constructor.prototype, 'value');
        if (s && s.set) s.set.call(el, wert); else el.value = wert;
        el.dispatchEvent(new Event('input', { bubbles: true }));
        el.dispatchEvent(new Event('change', { bubbles: true }));
      };
      for (const el of document.querySelectorAll('form input, form textarea, form select')) {
        if (el.type === 'hidden' || el.disabled) continue;
        if (el.name && /honig|honey|gotcha|bot/i.test(el.name)) continue;
        if (el.tagName === 'SELECT') { if (el.options.length > 1) { el.selectedIndex = 1; el.dispatchEvent(new Event('change', { bubbles: true })); } continue; }
        if (el.type === 'checkbox' || el.type === 'radio') { continue; }
        const beispiele = {
          email: 'beispiel@example.org', tel: '04331 13 400 64', date: '2027-03-15',
          number: '12', time: '18:00', url: 'https://example.org',
        };
        setze(el, beispiele[el.type] || (el.tagName === 'TEXTAREA'
          ? 'Beispieltext fuer die Dokumentation. Es wird nichts abgesendet.'
          : 'Beispieleingabe'));
      }
    });
    await seite.waitForTimeout(400);
    await bewegungAnhalten(seite);
    await schuss(seite, path.join(ordner, `${groesse.name}-formular-ausgefuellt.jpg`));
    merke('Formular ausgefuellt (nicht abgesendet)');

    // Tastaturfokus auf dem ersten Feld
    const ersterFokus = seite.locator('form input:not([type=hidden]), form textarea, form select').first();
    if (await ersterFokus.count()) {
      await ersterFokus.focus().catch(() => {});
      await seite.waitForTimeout(250);
      await schuss(seite, path.join(ordner, `${groesse.name}-formular-fokus.jpg`));
      merke('Formular mit Tastaturfokus');
    }
  }

  await kontext.close();
  return gemacht;
}

/* ---------- Bildfolgen der Animationen ----------------------------- */
async function animationAufnehmen(browser, pfad, groesse, wurzel, bericht) {
  const kontext = await browser.newContext({
    viewport: { width: groesse.breite, height: groesse.hoehe },
    deviceScaleFactor: 1,
  });
  const { seite } = await seiteLaden(kontext, pfad);
  const name = ordnerName(pfad);

  // a) langsames Scrollen ueber die ganze Seite
  const ordnerScroll = lege(wurzel, 'animationen', `${name}-${groesse.name}`, 'langsames-scrollen');
  const hoehe = await seite.evaluate(() => document.body.scrollHeight - innerHeight);
  const BILDER = 16;
  for (let i = 0; i < BILDER; i++) {
    await seite.evaluate((y) => window.scrollTo(0, y), Math.round((hoehe * i) / (BILDER - 1)));
    await seite.waitForTimeout(420);
    await schuss(seite, path.join(ordnerScroll, `bild-${nr(i + 1)}.jpg`));
  }
  bericht.animationen.push(`${pfad} · ${groesse.name} · langsames Scrollen, ${BILDER} Bilder`);

  // b) zeitgesteuerte Schleifen an Ort und Stelle (Falter, Ken Burns)
  const szene = seite.locator('.szene-wachstum, .hero, .photo-loop').first();
  if (await szene.count()) {
    await szene.scrollIntoViewIfNeeded().catch(() => {});
    await seite.waitForTimeout(700);
    const ordnerSchleife = lege(wurzel, 'animationen', `${name}-${groesse.name}`, 'schleife-an-ort-und-stelle');
    for (let i = 0; i < 10; i++) {
      await schuss(seite, path.join(ordnerSchleife, `bild-${nr(i + 1)}.jpg`));
      await seite.waitForTimeout(1500);
    }
    bericht.animationen.push(`${pfad} · ${groesse.name} · Schleife an Ort und Stelle, 10 Bilder im Abstand von 1,5 s`);
  }

  await kontext.close();
}

/* ---------- Hauptlauf ---------------------------------------------- */
(async () => {
  const commit = execSync('git rev-parse HEAD', { cwd: path.join(__dirname, '..') }).toString().trim();
  const kurz = commit.slice(0, 7);
  const sauber = execSync('git status --porcelain', { cwd: path.join(__dirname, '..') }).toString().trim() === '';
  const wurzel = lege(ZIEL, `wachstum-h2-doku-${kurz}`);

  // Mit NUR=/kontakt/,/shop/ laesst sich ein Probelauf auf wenige
  // Routen beschraenken.
  const filter = (process.env.NUR || '').split(',').filter(Boolean);
  const alle = routen().filter((r) => !filter.length || filter.includes(r));
  console.log(`${alle.length} Routen · 3 Groessen · Commit ${kurz}${sauber ? '' : ' (Arbeitskopie NICHT sauber!)'}`);

  // Ein Lauf ueber einzelne Routen (NUR=...) soll den Bericht des
  // vollstaendigen Laufs ergaenzen, nicht ueberschreiben. Sonst steht
  // nach einer Nachaufnahme nur noch diese eine Route darin.
  const berichtDatei = path.join(wurzel, 'bericht.json');
  const vorher = fs.existsSync(berichtDatei)
    ? JSON.parse(fs.readFileSync(berichtDatei, 'utf-8')) : null;
  const bericht = {
    interaktiv: [], animationen: [], konsolenfehler: [], abbrueche: [], abschnitte: {},
  };
  if (vorher && filter.length) {
    const fremd = (zeile) => !filter.some((r) => zeile.startsWith(r + ' '));
    bericht.interaktiv = (vorher.interaktiv || []).filter(fremd);
    bericht.animationen = (vorher.animationen || []).filter(fremd);
    bericht.konsolenfehler = (vorher.konsolenfehler || []).filter((z) => !filter.some((r) => z.startsWith(r + ' ')));
    bericht.abbrueche = (vorher.abbrueche || []).filter(fremd);
    bericht.abschnitte = Object.fromEntries(Object.entries(vorher.abschnitte || {})
      .filter(([k]) => !filter.some((r) => k.startsWith(r + ' '))));
    bericht.routen_vorher = vorher.routen;
    bericht.nachaufnahme = (vorher.nachaufnahme || []).concat([{
      routen: filter, zeitpunkt: new Date().toISOString(), sauber,
    }]);
  }
  const browser = await chromium.launch();

  for (const [i, pfad] of alle.entries()) {
    process.stdout.write(`[${i + 1}/${alle.length}] ${pfad} `);
    for (const g of GROESSEN) {
      try {
        const n = await routeAufnehmen(browser, pfad, g, wurzel, bericht);
        bericht.abschnitte[`${pfad} ${g.name}`] = n;
        process.stdout.write('.');
      } catch (e) {
        bericht.abbrueche.push(`${pfad} · ${g.name} · Seiten: ${e.message}`);
        process.stdout.write('x');
      }
    }
    // Interaktives: Handy (Menue) und Desktop
    for (const g of [GROESSEN[2], GROESSEN[0]]) {
      try {
        await interaktivAufnehmen(browser, pfad, g, wurzel, bericht);
        process.stdout.write('i');
      } catch (e) {
        bericht.abbrueche.push(`${pfad} · ${g.name} · Interaktiv: ${e.message}`);
        process.stdout.write('x');
      }
    }
    console.log('');
  }

  // Animationen nur dort, wo es etwas zu sehen gibt
  const BEWEGT = ['/', '/coaching/', '/aktuelle-kurse/', '/hrt/', '/raeume/', '/ferienprogramm/', '/gewaltpraevention/'];
  for (const pfad of BEWEGT) {
    if (!alle.includes(pfad)) continue;
    for (const g of [GROESSEN[0], GROESSEN[2]]) {
      console.log(`Animation ${pfad} ${g.name}`);
      try {
        await animationAufnehmen(browser, pfad, g, wurzel, bericht);
      } catch (e) {
        bericht.abbrueche.push(`${pfad} · ${g.name} · Animation: ${e.message}`);
      }
    }
  }

  await browser.close();
  fs.writeFileSync(berichtDatei, JSON.stringify({
    commit,
    sauber: vorher && filter.length ? (vorher.sauber && sauber) : sauber,
    erstellt: vorher && filter.length ? vorher.erstellt : new Date().toISOString(),
    routen: vorher && filter.length
      ? Array.from(new Set((vorher.routen || []).concat(alle))).sort() : alle,
    ...bericht,
  }, null, 2));
  console.log(`\nFertig: ${wurzel}`);
})();
