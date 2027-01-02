# Master-Testplan · Abschlussprüfung Wachstum²

Stand: 24.12.2026 · Zweig `claude/relaxed-euler-00lcsx`
Ausgangscommit: `293e559` „Runde 19: Navigation und Fusszeile am Handy"

Dieses Dokument sagt, **was** geprüft wird, **womit**, **wer** es prüft
und **wo das Ergebnis steht**. Es ist der Einstieg in den Ordner
`pruefung/final-qa/`.

---

## 1. Was sich diese Runde an der Prüfbarkeit geändert hat

Zwei Dinge, die vorher nicht möglich waren:

**Firefox und WebKit sind jetzt installiert.** Bis heute lief jede
Messung dieses Projekts allein in Chromium. WebKit ist die Engine von
Safari — damit war Safari, und damit jedes iPhone, ein blinder Fleck.
Er stand als R-09 in den offenen Punkten. Die Download-Server von
Playwright waren von der Netzregel dieser Umgebung gesperrt; nach
Freigabe der zwei Hosts sind beide Engines da und laden die Seite
fehlerfrei. Was damit prüfbar wird, steht in `BROWSER-MATRIX.md`.

**Es gibt ein maschinelles Inventar.** `INTERAKTIONS-INVENTAR.json`
listet jede Route und jedes anfassbare Element mit eigener Kennung.
Vorher wurde geprüft, woran man gerade dachte. Jetzt gibt es eine
Liste, gegen die man abhaken kann — und an der sichtbar wird, was
**nicht** geprüft wurde.

| | |
|---|---|
| Routen | 29 (plus `404.html`, das keine eigene Route ist) |
| Prüfbare Elemente | 3063 |
| Eindeutige interne Linkziele | 33 |
| Eindeutige externe Linkziele | 117 (davon die meisten in der Cookie-Richtlinie) |
| Ankerlinks | 156 |
| Formulare | 4 mit 42 Feldern |
| Klappelemente | 102 |
| Scroll-Animationen | 254 |
| Zeichenflächen | 1 (`<canvas>` der Hausszene) |
| Bewegte SVG | 12 |
| Wischleisten | 8 |

---

## 2. Geräte- und Browsermatrix

| Gerät | Viewport | Chromium | Firefox | WebKit |
|---|---|---|---|---|
| Kleines Smartphone | 320 × 568 | ✓ | ✓ | ✓ |
| Smartphone | 360 × 800 | ✓ | — | — |
| iPhone kompakt | 375 × 667 | ✓ | — | ✓ |
| iPhone Standard | 390 × 844 | ✓ | ✓ | ✓ |
| Großes Smartphone | 430 × 932 | ✓ | — | ✓ |
| Smartphone quer | 844 × 390 | ✓ | — | ✓ |
| Tablet hoch | 768 × 1024 | ✓ | ✓ | ✓ |
| Tablet quer | 1024 × 768 | ✓ | — | — |
| Laptop | 1280 × 800 | ✓ | ✓ | ✓ |
| Desktop | 1440 × 900 | ✓ | ✓ | ✓ |
| Full HD | 1920 × 1080 | ✓ | — | — |
| Großer Desktop | 2560 × 1440 | ✓ | — | — |

Zwischenbreiten zusätzlich: 340, 400, 500, 600, 700, 1150, 1600, 2100.
Layouts dürfen nicht nur an Breakpoints funktionieren.

**Was diese Matrix nicht ersetzt.** Emuliertes WebKit ist nicht
dasselbe wie Safari auf einem echten iPhone. Die Engine ist dieselbe,
die Umgebung nicht: Speicherdruck, Thermik, die echte
Bildschirmtastatur, `-webkit-fill-available`, das Verhalten der
Adressleiste beim Scrollen. Ein Blick aufs eigene Gerät bleibt nötig,
und er steht weiter als Punkt in `RESTPUNKTE.md`.

---

## 3. Arbeitsteilung

Die Prüfung läuft mit mehreren Agenten gleichzeitig. Jeder arbeitet
gegen dieselbe gebaute Seite, keiner verändert Quelldateien — das
Beheben geschieht zentral, weil sich mehrere Agenten sonst in
denselben CSS-Dateien in die Quere kämen.

| Prüfbereich | Auftrag aus | Ergebnis in |
|---|---|---|
| Mobile UX, 320–430 px, Querformat, Zoom | §13 | `MOBILE-AUDIT.md` |
| Desktop UX, 1024–2560 px, Creative Direction | §14, §17 | `DESKTOP-AUDIT.md` |
| Jede Interaktion in drei Engines, Navigation, Formulare | §6, §7, §15 | `FEHLER-INTERAKTION.md`, `TESTABDECKUNG.md` |
| Astro- und Codequalität, Bundles, Bilder, Sicherheit, SEO | §18 | `CODEQUALITAET.md` |
| Animationsinventar und Belastungstests | §8, §20 | `ANIMATIONS-AUDIT.md` |
| Laufzeit, Traces, Long Tasks, Speicher, Kennzahlen | §9, §10 | `PERFORMANCE-BERICHT.md` |
| Barrierefreiheit von Hand, WCAG 2.2 AA | §19 | `BARRIEREFREIHEIT.md` |
| Acht Nutzerreisen | §16 | `USER-JOURNEYS.md` |
| WebGL, Three.js, Hausmodell | §12 | `WEBGL-AUDIT.md` |
| Browsermatrix, Konsolenfehler, Renderunterschiede | §5 | `BROWSER-MATRIX.md` |

---

## 4. Statuswerte

Jeder Befund und jedes geprüfte Element trägt genau einen:

| Wert | Bedeutung |
|---|---|
| `BESTANDEN` | geprüft, in Ordnung |
| `FEHLGESCHLAGEN` | geprüft, Fehler bestätigt, noch offen |
| `BEHOBEN UND ERNEUT GETESTET` | Fehler behoben, Nachprüfung bestanden |
| `BLOCKIERT` | nicht prüfbar, Grund genannt |
| `NICHT GETESTET` | nicht geprüft, Grund genannt |
| `NICHT ANWENDBAR` | trifft auf dieses Element nicht zu |

Ein Test, der nicht gelaufen ist, ist nie `BESTANDEN`. Diese Regel ist
der Grund, warum der Ordner auch unbequeme Zeilen enthält.

---

## 5. Prioritäten

| Stufe | Bedeutung | Beispiel |
|---|---|---|
| P0 | hindert einen Besucher daran, sein Ziel zu erreichen | toter Knopf, Formular sendet nicht, unlesbarer Text |
| P1 | kostet spürbar Vertrauen oder Anfragen | Seite ruckelt, Navigation hakt, Inhalt verdeckt |
| P2 | sichtbarer Mangel ohne Funktionsverlust | schiefe Abstände, schwache Komposition |
| P3 | Feinheit | ein Pixel Versatz, ein zu großer Rand |

---

## 6. Performance-Ziele

| Kennzahl | Ziel | Wie gemessen |
|---|---|---|
| LCP | ≤ 2,5 s | Lighthouse mobil, Median aus 3 Läufen |
| CLS | ≤ 0,1 | PerformanceObserver, echte Interaktion |
| INP | ≤ 200 ms | Laborersatz über Event-Timing; **ohne Felddaten nicht als bestanden zu werten** |
| TBT | < 200 ms | Lighthouse mobil |
| Lighthouse mobil | ≥ 90 | 3 Läufe, Median und schlechtester |
| Lighthouse Desktop | ≥ 95 | 3 Läufe |
| Animationen | möglichst 60 fps | Frame-Timing, auch mit 4× CPU-Drosselung |
| Unbehandelte JS-Fehler | 0 | alle drei Engines |
| Waagerechte Überläufe | 0 | alle Breiten, alle Engines |

Jede Messung nennt Gerät, Browser, Netzprofil und CPU-Drosselung.
Ohne diese vier Angaben ist eine Zahl wertlos.

---

## 7. Drei Runden

**Runde 1 — finden.** Inventar, Messungen, Befunde. Nichts wird
geändert.

**Runde 2 — beheben.** Jeder bestätigte Fehler bekommt eine Ursache,
eine Lösung und einen Commit. Ursachen, nicht Symptome: kein
`!important`, kein Timeout, kein pauschaler Override, nur damit ein
Test grün wird.

**Runde 3 — unabhängig nachprüfen.** Dieselben Bereiche, neue Augen.
Der neue Stand gilt nicht als richtig, nur weil er von uns ist. Findet
Runde 3 etwas, beginnt für diesen Bereich der Zyklus von vorn.

---

## 8. Was diese Prüfung nicht leisten kann

Ehrlich vorweg, damit es am Ende nicht als Erfolg verkauft wird:

- **Kein echtes iPhone, kein echtes Android-Gerät.** Nur Engines in
  einem Linux-Container.
- **Keine Felddaten.** INP und LCP echter Besucher kann niemand hier
  messen. Alles sind Laborwerte.
- **Keine Messung der Live-Adresse.** `*.pages.dev` ist vom Netz
  dieser Umgebung gesperrt. Gemessen wird die lokal gebaute Seite, die
  bis auf Cloudflares Kopfzeilen und Kompression dieselbe ist.
- **Kein Screenreader.** NVDA, JAWS und VoiceOver laufen hier nicht.
  Geprüft wird der Barrierebaum, den der Browser aufbaut — das ist die
  Grundlage, auf der ein Screenreader arbeitet, aber nicht sein
  tatsächliches Verhalten.
