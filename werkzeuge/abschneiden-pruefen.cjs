#!/usr/bin/env node
/* Findet Text, der ueber den Bildschirmrand hinaussteht und dort
   abgeschnitten wird.
   ---------------------------------------------------------------------
   Die uebliche Pruefung `documentElement.scrollWidth > innerWidth` kann auf
   dieser Seite NIE anschlagen: `html, body { overflow-x: clip }` sorgt
   dafuer, dass scrollWidth nicht ueber clientWidth waechst. Sie meldet auf
   jeder Seite, bei jeder Breite, in jeder Engine "sauber" - auch wenn Text
   abgeschnitten wird. Nachgewiesen von der unabhaengigen Nachpruefung
   (Runde 3, W-4) und hier nachgemessen.

   Dieses Werkzeug misst stattdessen die Kanten der Textelemente selbst.

   Warum das ueberhaupt passiert: Die Ueberschriften brechen seit Runde 19
   bewusst NUR mit Trennstrich (`overflow-wrap: normal`), weil ein Bruch
   ohne Strich "Selbstverteidigun / g" ergab. Chromium und Firefox trennen
   deutsche Komposita selbst; WebKit tut es nicht. Dort stand deshalb
   /defence/ bei 320 px 60 px ueber dem Rand und die Ueberschrift endete
   sichtbar als "Selbstverteidigungsku". Die Trennstellen der haeufigen
   Woerter stehen deshalb fest im HTML (src/data/trennungen.json,
   src/integrationen/trennungen.js) - belegt, dass WebKit weiche
   Trennstriche befolgt: derselbe Kasten 1 Zeile ohne, 3 Zeilen mit.

   Geprueft werden nur Elemente, die Text TRAGEN. Der Bildstreifen ist mit
   112vw absichtlich breiter als das Fenster - das ist der Grund, warum es
   `overflow-x: clip` ueberhaupt gibt, und kein Befund.                  */

const fs = require('fs');
const path = require('path');
const pw = require(path.join(__dirname, 'playwright-finden.cjs'));
const { browserOptionen } = require(path.join(__dirname, 'pfade-finden.cjs'));

const PORT = process.argv[2] || '8097';
const WURZEL = path.join(__dirname, '..', 'dist');
const BREITEN = [320, 360, 375, 390];
const ENGINES = ['chromium', 'firefox', 'webkit'];

/* Abschlusspruefung R21, CI-01: In GitHub Actions heisst die erste Arbeit
   "Abnahmelauf ohne Browsermatrix" und installiert nur Chromium - die drei
   Engines pruefen soll die zweite Arbeit. Dieses Werkzeug startete trotzdem
   Firefox und brach mit "Executable doesn't exist" ab. Folge: Die Abnahme
   war bei jedem Push rot, aus einem Grund, der nichts mit der Seite zu tun
   hat. Ein Tor, das immer rot ist, ist kein Tor.

   Jetzt wird vor dem Start geprueft, welche Engine wirklich da ist.
   Fehlende werden uebersprungen UND im Ergebnis beim Namen genannt - eine
   nicht ausgefuehrte Pruefung darf nicht als bestanden durchgehen. */
function vorhanden(name) {
  try { return fs.existsSync(pw[name].executablePath()); } catch (e) { return false; }
}

function seiten() {
  const raus = ['/'];
  for (const e of fs.readdirSync(WURZEL, { withFileTypes: true })) {
    if (e.isDirectory() && fs.existsSync(path.join(WURZEL, e.name, 'index.html'))) raus.push(`/${e.name}/`);
  }
  return raus.sort();
}

async function pruefen(p, weg) {
  await p.goto(`http://127.0.0.1:${PORT}${weg}`, { waitUntil: 'domcontentloaded' });
  await p.waitForTimeout(120);
  return p.evaluate(() => {
    const raus = [];
    const q = 'h1, h2, h3, h4, h5, h6, p, li, dt, dd, td, th, a, button, label, figcaption, blockquote, summary';
    for (const el of document.querySelectorAll(q)) {
      /* Nur Elemente mit eigenem Text, nicht blosse Huellen. */
      const eigen = [...el.childNodes].some((k) => k.nodeType === 3 && k.textContent.trim());
      if (!eigen) continue;
      const cs = getComputedStyle(el);
      if (cs.display === 'none' || cs.visibility === 'hidden') continue;
      if (el.closest('[hidden], [aria-hidden="true"]')) continue;
      /* Ein eigener Rollbehaelter darf breiter sein - dort kommt man hin. */
      let roller = false;
      for (let a = el; a && a !== document.body; a = a.parentElement) {
        const s = getComputedStyle(a);
        if (s.overflowX === 'auto' || s.overflowX === 'scroll') { roller = true; break; }
      }
      if (roller) continue;
      const b = el.getBoundingClientRect();
      if (b.width < 2 || b.height < 2) continue;
      const ueber = Math.round(b.right - innerWidth);
      if (ueber <= 1) continue;
      raus.push({
        marke: el.tagName.toLowerCase() + (el.className ? '.' + String(el.className).split(' ')[0] : ''),
        text: (el.textContent || '').replace(/\s+/g, ' ').trim().slice(0, 34),
        ueber,
      });
    }
    return raus;
  });
}

(async () => {
  const alle = [];
  const fertig = [];
  const abgebrochen = [];
  const gelaufen = ENGINES.filter(vorhanden);
  const fehlend = ENGINES.filter((n) => !gelaufen.includes(n));
  if (!gelaufen.length) {
    console.log('\nAbschneiden: keine einzige Engine installiert - nichts geprueft.');
    process.exit(1);
  }
  for (const name of gelaufen) {
    /* Je Breite ein frischer Browser statt einem fuer alle vier.
       Vorher hielt ein einziger WebKit 4 x 29 = 116 Seitenaufrufe offen
       und starb in der Nacht zum 2.1.2027 mitten darin ab; der Lauf
       brach mit "Target page, context or browser has been closed" ab,
       nachdem chromium und firefox schon durch waren. WebKit allein
       gestartet lief danach sofort wieder. Vier Starts je Engine kosten
       ein paar Sekunden und nehmen dem Lauf diese Unzuverlaessigkeit. */
    let fehler = null;
    for (const breite of BREITEN) {
      if (fehler) break;
      let b = null;
      try {
        b = await pw[name].launch(name === 'chromium' ? browserOptionen() : {});
        const p = await b.newPage({ viewport: { width: breite, height: 568 }, deviceScaleFactor: 1 });
        for (const weg of seiten()) {
          for (const f of await pruefen(p, weg)) alle.push({ name, breite, weg, ...f });
        }
        await p.close();
      } catch (e) {
        fehler = `${breite} px: ${String(e.message || e).split('\n')[0]}`;
      } finally {
        if (b) await b.close().catch(() => {});
      }
    }
    if (fehler) {
      abgebrochen.push(`${name} (${fehler})`);
      process.stdout.write(`  ${name} ABGEBROCHEN - ${fehler}\n`);
    } else {
      fertig.push(name);
      process.stdout.write(`  ${name} geprueft\n`);
    }
  }

  const nachsatz = fehlend.length
    ? `\n  NICHT GEPRUEFT: ${fehlend.join(' und ')} - nicht installiert.`
      + ' Diese Pruefung laeuft in der Arbeit "Drei Engines" vollstaendig.'
      + ' Die Browsermatrix ersetzt sie NICHT: die misst waagerechten'
      + ' Ueberlauf, und der kann wegen overflow-x:clip nie anschlagen.'
    : '';
  /* Eine Engine, die unterwegs stirbt, darf nicht als "bestanden"
     durchgehen und auch nicht den ganzen Lauf abstuerzen lassen.
     Sie wird genannt, und der Lauf endet mit Fehlercode. */
  const abbruch = abgebrochen.length
    ? `\n  ABGEBROCHEN: ${abgebrochen.join('; ')}.`
      + ' Diese Engine hat NICHT bestanden - sie ist gar nicht fertig geworden.'
    : '';
  if (!alle.length) {
    console.log(`\nAbschneiden: ${fertig.length} Engine(n) (${fertig.join(', ') || 'keine'})`
      + ` x ${BREITEN.length} Breiten x ${seiten().length} Seiten, kein Text ueber dem Rand.${nachsatz}${abbruch}`);
    if (abgebrochen.length) process.exit(1);
    process.exit(0);
  }
  console.log(`\nText ueber dem Rand: ${alle.length}`);
  for (const f of alle.slice(0, 30)) {
    console.log(`  ${f.name} @${f.breite} ${f.weg}: ${f.marke} +${f.ueber} px  "${f.text}"`);
  }
  if (alle.length > 30) console.log(`  ... und ${alle.length - 30} weitere`);
  process.exit(1);
})();
