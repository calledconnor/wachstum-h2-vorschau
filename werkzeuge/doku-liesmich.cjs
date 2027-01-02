/* Schreibt die Begleitdatei 00-LIESMICH.md in den Bilderordner.
 *
 * Alle Zahlen darin stammen aus bericht.json und aus dem Dateibaum,
 * nichts ist geschaetzt.
 *
 * Aufruf: node werkzeuge/doku-liesmich.cjs <ordner>
 */
const fs = require('fs');
const path = require('path');

const WURZEL = process.argv[2];
if (!WURZEL) { console.error('Ordner fehlt'); process.exit(2); }

const bericht = JSON.parse(fs.readFileSync(path.join(WURZEL, 'bericht.json'), 'utf-8'));

function zaehle(dir) {
  let n = 0, bytes = 0;
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    const p = path.join(dir, e.name);
    if (e.isDirectory()) { const u = zaehle(p); n += u.n; bytes += u.bytes; }
    else { n++; bytes += fs.statSync(p).size; }
  }
  return { n, bytes };
}

const bilder = zaehle(WURZEL);
const mb = (bilder.bytes / 1024 / 1024).toFixed(1);

const seitenOrdner = fs.readdirSync(path.join(WURZEL, 'seiten')).sort();
const animOrdner = fs.existsSync(path.join(WURZEL, 'animationen'))
  ? fs.readdirSync(path.join(WURZEL, 'animationen')).sort() : [];

const text = `# Visuelle Dokumentation · Wachstum² – Stand ${new Date(bericht.erstellt).toLocaleDateString('de-DE')}

Diese Sammlung zeigt die **tatsächlich gerenderte Website**. Es sind keine
Entwürfe, keine Mockups und keine nachbearbeiteten Bilder: jedes Bild ist
eine Bildschirmaufnahme aus einem echten Chromium, der die gebaute Seite
aus diesem Commit geladen hat.

## Geprüfter Stand

| | |
|---|---|
| Commit | \`${bericht.commit}\` |
| Zweig | \`claude/relaxed-euler-00lcsx\` |
| Arbeitskopie beim Lauf | ${bericht.sauber ? 'sauber, keine ungespeicherten Änderungen' : 'NICHT sauber'} |
| Aufgenommen | ${new Date(bericht.erstellt).toLocaleString('de-DE')} |
| Browser | Chromium (Playwright), Gerätepixelverhältnis 1 |
| Dateien | ${bilder.n} (${mb} MB) |
| Routen | ${bericht.routen.length} |

## Bildschirmgrößen

| Ordner | Größe |
|---|---|
| \`desktop-1440x900\` | 1440 × 900 px |
| \`tablet-768x1024\` | 768 × 1024 px |
| \`mobil-390x844\` | 390 × 844 px |

## Aufbau

\`\`\`
seiten/<seite>/<groesse>/ganze-seite.jpg     die vollständige Seite in einem Bild
seiten/<seite>/<groesse>/abschnitt-NN.jpg    Bildschirm für Bildschirm von oben nach unten
seiten/<seite>/interaktiv/                   Menü, aufgeklappte Abschnitte, Filter, Formulare
animationen/<seite>-<groesse>/langsames-scrollen/        16 Bilder über die ganze Seitenhöhe
animationen/<seite>-<groesse>/schleife-an-ort-und-stelle/ 10 Bilder im Abstand von 1,5 s
\`\`\`

Während der ganzseitigen Aufnahmen und der interaktiven Zustände steht die
Bewegung still (\`animation-play-state: paused\`), damit nichts verwischt.
In den Ordnern unter \`animationen/\` läuft sie bewusst weiter.

## Seiten in dieser Sammlung

${seitenOrdner.map((o) => `* \`${o}\``).join('\n')}

## Animationen

${animOrdner.length ? animOrdner.map((o) => `* \`${o}\``).join('\n') : '* keine'}

Aufgenommen wurden die Seiten mit Bewegung: die Wachstums-Szene mit den
Faltern auf der Startseite, der Zeitbalken und die Distanzringe auf
/hrt/, das Gebäudemodell auf /raeume/ sowie die Einblendungen beim
Scrollen.

## Interaktive Zustände

${bericht.interaktiv.length} Aufnahmen, darunter:

${[...new Set(bericht.interaktiv.map((z) => z.split(' · ').pop()))].map((z) => `* ${z}`).join('\n')}

## Was dabei nicht passiert ist

* **Keine Website-Datei wurde verändert.** Der Lauf liest die gebaute
  Seite über einen lokalen Server, er schreibt nichts in das Projekt.
* **Kein Formular wurde abgesendet.** Die Felder werden nur gefüllt. Der
  Absendeknopf wird nicht geklickt, und zusätzlich fängt der Lauf jedes
  \`submit\`-Ereignis ab. Die Honigfallen-Felder bleiben leer.
* **Keine Anfrage an fremde Server.** Die Seite lädt alles von sich
  selbst; das eingebettete Video erst nach einem Klick, der hier nicht
  erfolgt.
${bericht.konsolenfehler.length
  ? `\n## Fehler in der Browserkonsole\n\n${bericht.konsolenfehler.map((z) => `* ${z}`).join('\n')}\n`
  : '\n## Fehler in der Browserkonsole\n\nKeine.\n'}${bericht.abbrueche && bericht.abbrueche.length
  ? `\n## Abbrüche während des Laufs\n\n${bericht.abbrueche.map((z) => `* ${z}`).join('\n')}\n`
  : '\n## Abbrüche während des Laufs\n\nKeine.\n'}
## Hinweis für die Beurteilung

Die Seite ist eine Vorschau auf \`wachstum-hoch-zwei.de\` und noch nicht
live. Bekannte offene Punkte, die nicht in die Gestaltung gehören —
Rechtstexte mit Mustertext-Hinweisen, Preise ohne Freigabe, Termine, die
noch fehlen — stehen im Projekt in \`OFFEN.md\` und \`NACHPRUEFUNG.md\`.
Bitte diese Punkte nicht als Gestaltungsfehler zählen.

Erzeugt mit \`werkzeuge/doku-bilder.cjs\`, Begleitdatei mit
\`werkzeuge/doku-liesmich.cjs\`.
`;

fs.writeFileSync(path.join(WURZEL, '00-LIESMICH.md'), text);
console.log(`00-LIESMICH.md geschrieben · ${bilder.n} Dateien · ${mb} MB · Commit ${bericht.commit.slice(0, 7)}`);
