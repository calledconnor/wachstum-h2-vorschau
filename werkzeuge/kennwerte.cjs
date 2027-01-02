/* Abschlusspruefung, Abschnitt 9: Kennwerte unter echten Bedingungen.
 *
 * Gemessen wird dreimal je Route und Profil, damit ein Median gebildet
 * werden kann. Es wird nichts geschaetzt und nichts gerundet, was nicht
 * gemessen wurde: faellt eine Messung aus, steht dort null, nicht ein
 * plausibler Wert.
 *
 *   node werkzeuge/kennwerte.cjs [port]
 *
 * Profile:
 *   schreibtisch  1440 x 900, keine Drosselung
 *   handy         390 x 844, 4-fache CPU-Drosselung, langsames Mobilnetz
 *                 (Chrome-DevTools "Slow 4G": 400 kbit/s hoch,
 *                  1,6 Mbit/s runter, 150 ms Latenz je Richtung)
 *
 * Kein Request geht nach draussen; der Messserver liefert alles lokal.
 */
const { chromium } = require('./playwright-finden.cjs');
const fs = require('fs');

const PORT = process.argv[2] || '8097';
const BASIS = `http://127.0.0.1:${PORT}`;
const LAEUFE = 3;
const ROUTEN = ['/', '/raeume/', '/shop/', '/hrt/', '/kontakt/', '/datenschutz/',
                '/ueber-uns/', '/ferienprogramm/'];

const PROFILE = {
  schreibtisch: { breite: 1440, hoehe: 900, cpu: 1, netz: null },
  handy: {
    breite: 390, hoehe: 844, cpu: 4,
    netz: { offline: false, downloadThroughput: 1.6 * 1024 * 1024 / 8,
            uploadThroughput: 400 * 1024 / 8, latency: 150 },
  },
};

const median = (a) => {
  const s = a.filter((x) => typeof x === 'number' && !Number.isNaN(x)).sort((x, y) => x - y);
  if (!s.length) return null;
  const m = Math.floor(s.length / 2);
  return s.length % 2 ? s[m] : (s[m - 1] + s[m]) / 2;
};

async function einLauf(browser, weg, profil) {
  const ctx = await browser.newContext({
    viewport: { width: profil.breite, height: profil.hoehe },
    deviceScaleFactor: 1,
  });
  const seite = await ctx.newPage();
  const jsFehler = [];
  const konsole = [];
  seite.on('pageerror', (e) => jsFehler.push(String(e).slice(0, 120)));
  seite.on('console', (m) => { if (m.type() === 'error') konsole.push(m.text().slice(0, 120)); });

  const cdp = await ctx.newCDPSession(seite);
  await cdp.send('Performance.enable');
  if (profil.cpu > 1) await cdp.send('Emulation.setCPUThrottlingRate', { rate: profil.cpu });
  if (profil.netz) {
    await cdp.send('Network.enable');
    await cdp.send('Network.emulateNetworkConditions', profil.netz);
  }

  // Beobachter VOR dem Laden setzen, sonst entgehen uns fruehe Eintraege.
  await seite.addInitScript(() => {
    window.__mw = { lcp: 0, cls: 0, lang: [], fcp: 0 };
    try {
      new PerformanceObserver((l) => {
        for (const e of l.getEntries()) window.__mw.lcp = e.startTime;
      }).observe({ type: 'largest-contentful-paint', buffered: true });
      new PerformanceObserver((l) => {
        for (const e of l.getEntries()) if (!e.hadRecentInput) window.__mw.cls += e.value;
      }).observe({ type: 'layout-shift', buffered: true });
      new PerformanceObserver((l) => {
        for (const e of l.getEntries()) window.__mw.lang.push(Math.round(e.duration));
      }).observe({ type: 'longtask', buffered: true });
      new PerformanceObserver((l) => {
        for (const e of l.getEntries()) if (e.name === 'first-contentful-paint') window.__mw.fcp = e.startTime;
      }).observe({ type: 'paint', buffered: true });
    } catch (e) { window.__mw.fehler = String(e); }
  });

  const t0 = Date.now();
  await seite.goto(BASIS + weg, { waitUntil: 'load', timeout: 90000 });
  const ladezeit = Date.now() - t0;
  await seite.waitForTimeout(2500);

  /* LCP wird HIER abgelesen, vor dem Scrollen.
     Erster Anlauf las es am Ende, nach dem Durchscrollen - und bekam auf
     /hrt/ 6200 statt 2102 ms. Der Grund ist kein Seitenfehler, sondern
     ein Fehler meiner Messung: Ein Browser hoert mit dem Melden von
     LCP-Eintraegen erst beim ersten echten Nutzereingriff auf.
     window.scrollTo() aus einem Skript ist keiner. Also meldete jedes
     grosse Bild, das beim Durchscrollen neu ins Bild kam, einen neuen
     LCP-Eintrag - und gemessen wurde am Ende die groesste Grafik der
     ganzen Seite statt der des ersten Bildschirms. Lighthouse, das
     dasselbe ohne Scrollen misst, kam zeitgleich auf 2102 ms.
     CLS dagegen darf und soll weiterlaufen: Verschiebungen beim
     Scrollen sind echte Verschiebungen. Es wird darum zweimal
     abgelesen. */
  const lcpVorScroll = await seite.evaluate(() => Math.round(window.__mw.lcp));

  // Einmal durchscrollen: so entstehen Layoutverschiebungen und
  // Scroll-Animationen ueberhaupt erst.
  await seite.evaluate(async () => {
    const h = document.documentElement.scrollHeight;
    for (let y = 0; y < h; y += window.innerHeight * 0.9) {
      window.scrollTo(0, y);
      await new Promise((r) => setTimeout(r, 90));
    }
    window.scrollTo(0, 0);
  });
  await seite.waitForTimeout(900);

  const mw = await seite.evaluate(() => window.__mw);
  const ueberlauf = await seite.evaluate(() =>
    Math.max(0, document.documentElement.scrollWidth - window.innerWidth));
  const speicher = await seite.evaluate(() =>
    performance.memory ? Math.round(performance.memory.usedJSHeapSize / 1048576) : null);
  const knoten = await seite.evaluate(() => document.getElementsByTagName('*').length);

  // Bilder pro Sekunde beim Scrollen.
  const fps = await seite.evaluate(async () => {
    let n = 0; const start = performance.now();
    return await new Promise((fertig) => {
      const schritt = () => {
        n++;
        if (performance.now() - start >= 1500) fertig(Math.round(n / ((performance.now() - start) / 1000)));
        else { window.scrollBy(0, 24); requestAnimationFrame(schritt); }
      };
      requestAnimationFrame(schritt);
    });
  });

  // TBT: Summe der Anteile ueber 50 ms aller langen Aufgaben.
  const tbt = mw.lang.reduce((s, d) => s + Math.max(0, d - 50), 0);

  await ctx.close();
  return {
    lcp: lcpVorScroll, lcpNachScroll: Math.round(mw.lcp), fcp: Math.round(mw.fcp),
    cls: Math.round(mw.cls * 1000) / 1000,
    tbt, langeAufgaben: mw.lang.length, laengste: Math.max(0, ...mw.lang),
    ladezeit, fps, ueberlauf, speicher, knoten,
    jsFehler: jsFehler.length, konsolenfehler: konsole.length,
    fehlertexte: [...new Set([...jsFehler, ...konsole])].slice(0, 3),
  };
}

(async () => {
  const browser = await chromium.launch({ args: ['--no-sandbox', '--enable-precise-memory-info'] });
  const alles = {};
  for (const [pname, profil] of Object.entries(PROFILE)) {
    alles[pname] = {};
    console.log(`\n=== ${pname} (${profil.breite}x${profil.hoehe}, CPU ${profil.cpu}x` +
                `${profil.netz ? ', langsames Mobilnetz' : ', ungedrosselt'}) ===`);
    for (const weg of ROUTEN) {
      const laeufe = [];
      for (let i = 0; i < LAEUFE; i++) {
        try { laeufe.push(await einLauf(browser, weg, profil)); }
        catch (e) { laeufe.push({ fehlgeschlagen: String(e).slice(0, 90) }); }
      }
      const gut = laeufe.filter((l) => !l.fehlgeschlagen);
      const m = {
        laeufe: laeufe.length, gelungen: gut.length,
        lcp: median(gut.map((l) => l.lcp)),
        lcpNachScroll: median(gut.map((l) => l.lcpNachScroll)),
        fcp: median(gut.map((l) => l.fcp)),
        cls: median(gut.map((l) => l.cls)), tbt: median(gut.map((l) => l.tbt)),
        fps: median(gut.map((l) => l.fps)),
        ladezeit: median(gut.map((l) => l.ladezeit)),
        langeAufgaben: median(gut.map((l) => l.langeAufgaben)),
        laengste: median(gut.map((l) => l.laengste)),
        speicher: median(gut.map((l) => l.speicher)),
        knoten: gut.length ? gut[0].knoten : null,
        ueberlauf: Math.max(0, ...gut.map((l) => l.ueberlauf)),
        jsFehler: gut.reduce((s, l) => s + l.jsFehler, 0),
        konsolenfehler: gut.reduce((s, l) => s + l.konsolenfehler, 0),
        fehlertexte: [...new Set(gut.flatMap((l) => l.fehlertexte))].slice(0, 3),
        einzeln: laeufe,
      };
      alles[pname][weg] = m;
      console.log(`  ${weg.padEnd(18)} LCP ${String(m.lcp).padStart(5)} ms  ` +
        `(nach Scroll ${String(m.lcpNachScroll).padStart(5)})  ` +
        `CLS ${String(m.cls).padStart(5)}  TBT ${String(m.tbt).padStart(4)} ms  ` +
        `fps ${String(m.fps).padStart(3)}  Ueberlauf ${m.ueberlauf}  ` +
        `Fehler ${m.jsFehler + m.konsolenfehler}`);
    }
  }
  await browser.close();
  const ziel = 'pruefung/final-qa/messwerte/kennwerte.json';
  fs.mkdirSync('pruefung/final-qa/messwerte', { recursive: true });
  fs.writeFileSync(ziel, JSON.stringify(alles, null, 2));
  console.log(`\nGeschrieben: ${ziel}`);
})();
