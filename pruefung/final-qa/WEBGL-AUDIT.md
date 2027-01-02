# WebGL-, Shader- und Motion-Prüfung

Abschnitt 12 („Shader, WebGL und Three.js") und Abschnitt 10
(„Animationen auf schwächeren Geräten") des Abschlussauftrags.

Gegenstand: die einzige Echtzeitszene der Website, das Gebäudemodell auf
`/raeume/` (`src/scripts/haus.ts`, eingebunden über
`src/components/grafik/Haus.astro`, Rückfallebene
`src/components/grafik/HausSchnitt.astro`, Stile `src/styles/grafik.css`
Zeile 874–960). Dazu die übrigen selbst gebauten Grafiken unter
`src/components/grafik/`.

---

## 1 · Umfang und Methode

Geprüft gegen den lokalen Messserver `http://127.0.0.1:8097/` (gzip wie
Cloudflare Pages) auf dem Stand von `dist/` vom 24.12. 09:41.

| Werkzeug | Zweck |
|---|---|
| Playwright 1.63 Chromium 158.0.8127.36 | alle Messungen |
| Playwright Firefox 155, WebKit 26.6 | Gegenprobe Rückfallebene |
| CDP `Emulation.setCPUThrottlingRate` | Drosselung 4× und 6× |
| CDP `Performance.getMetrics`, `HeapProfiler.collectGarbage` | Speicher, Leerlauflast |
| `renderer.info` | über einen Haken, der beim Ausliefern an `three.module.*.js` angehängt wird. Die Dateien auf der Platte bleiben unverändert. |
| Eigener GL-Spion auf `HTMLCanvasElement.prototype.getContext` | Draw Calls, Dreiecke, `compileShader`, `linkProgram`, Kontextzahl |
| `PerformanceObserver` longtask / LCP / layout-shift | Startverhalten |

**Zwei Einschränkungen, die bei jeder Zahl mitzulesen sind.**

1. Der Prüfrechner hat keine GPU. Chromium rastert über
   **SwiftShader** (`ANGLE (Google, Vulkan 1.3.0 (SwiftShader Device
   (Subzero)), SwiftShader driver)`). Füllratenabhängige Werte — die
   Dauer eines `render()`-Aufrufs, die Shader-Übersetzung — sind
   deshalb eine **Obergrenze**, auf echter Hardware schneller. Die
   CPU-seitigen Werte — Zahl der Draw Calls, Zahl der rAF-Aufrufe,
   Skriptzeit, Bündelgröße, Lebenszyklus — sind davon **nicht**
   betroffen und gelten unverändert.
2. `KHR_parallel_shader_compile` ist in dieser Umgebung **nicht
   vorhanden** (gemessen, `getExtension` liefert `null`). Die
   Shader-Übersetzung ist deshalb über die Dauer des ersten
   `render()`-Aufrufs im Vergleich zu den folgenden gemessen, nicht
   über die Erweiterung.

Messwerte: `pruefung/final-qa/messwerte/webgl-*.json` (16 Dateien).
Bildschirmaufnahmen: `pruefung/final-qa/screenshots/webgl/` (39 Dateien).

---

## 2 · Was nachweislich funktioniert

Damit die Befundliste nicht den falschen Eindruck hinterlässt — das
Folgende ist gemessen und in Ordnung:

- **Die Szene blockiert den ersten Bildaufbau nicht.** FCP 384 ms,
  `haus.js` beginnt erst bei 458,9 ms, `three.module.js` bei 490 ms
  (Desktop 1440, ungedrosselt). CLS 0,0000. Der `requestIdleCallback`
  in `Haus.astro` tut, was er soll.
- **Die Renderschleife pausiert, wenn niemand hinsieht.** Szene
  ausserhalb des Bildes, 3 s gemessen: **0 Renderaufrufe/s, 0 Draw
  Calls/s**. Tab versteckt (`document.hidden` erzwungen,
  `visibilitychange` ausgelöst), 3 s: ebenfalls **0/s**. Die Prüfung in
  `zeichnen()` (haus.ts 171) greift.
- **Kein Speicherleck über Seitenwechsel.** 10× `/raeume/` ↔ `/`, danach
  erzwungene Speicherbereinigung: Heap 4,52 MB am Anfang → **4,57 MB**
  am Ende, Knoten 2091 → 2091, Zuhörer 134 → 134, `canvas`-Elemente
  stets 1. Ohne erzwungene Bereinigung wächst der Heap um rund 0,8 MB je
  Runde; V8 holt das vollständig zurück. Eine Gegenprobe mit
  `/kontakt/` zeigt dasselbe Muster. Die Site nutzt volle
  Seitenwechsel, keinen Client-Router — deshalb schadet das fehlende
  Aufräumen heute nicht (siehe aber W-015).
- **Die Rückfallebene steht in allen vier geprüften Fällen.** Ohne
  WebGL (`getContext` liefert `null` für `webgl`/`webgl2`), bei
  `prefers-reduced-motion: reduce`, bei `deviceMemory: 2` und in
  Firefox (dort headless ohne WebGL2): keine Leinwand, SVG `visible`,
  30 Pfade, `title` und `desc` gesetzt, 7 Listeneinträge, **keine
  JavaScript-Fehler**. Siehe `kein-webgl-desktop.png`,
  `kein-webgl-handy.png`, `reduced-motion-*.png`.
- **Trefferflächen sind großzügig.** Listeneinträge 588 × 153 px
  (Desktop), 350 × 100–125 px (390 px). Weit über 44 px.
- **Die Hervorhebung über die Liste funktioniert** mit Zeiger, Fokus
  und Tippen (gemessen: 13 Renderaufrufe nach `mouseenter`, `data-aktiv`
  wandert korrekt, kupferne Deckfläche im Modell sichtbar,
  `hover-konferenzraum.png`).
- **Die Renderauflösung ist gedeckelt.** `setPixelRatio(min(dpr, 1,5|2))`
  greift: bei 390 px und dpr 3 → Puffer 525 × 657 (0,345 MP), nicht
  1575 × 1971. Bei 2560 px und dpr 2 → 840 × 1050 (0,882 MP).
- **Keine unbehandelten JavaScript-Fehler** in irgendeinem der Läufe,
  einschließlich des erzwungenen Kontextverlusts.

---

## 3 · Messwerte im Überblick

### 3.1 Ladeverhalten

| | Desktop 1440, 1× | Handy 390, 4× CPU | Handy 390, 6× CPU |
|---|---|---|---|
| FCP / LCP | 384 ms | 572 ms | 536 ms |
| CLS | 0,0000 | 0,0000 | 0,0000 |
| `haus.js` Beginn | 458,9 ms | 929,7 ms | 747,1 ms |
| `three.module.js` | 490 → 640,7 ms | 951,2 → 997,3 ms | 887,1 → 984,9 ms |
| **erstes gerendertes Bild** | **917,5 ms** | **1306,1 ms** | **1371,5 ms** |
| Dauer dieses ersten `render()` | **80,2 ms** | **135,9 ms** | **210,9 ms** |
| folgende `render()` | 1,1–1,7 ms | 3,0–54,9 ms | 6,5–49,1 ms |
| lange Aufgaben (>50 ms) | 4, zus. 442 ms, längste 215 ms | 10, zus. 1132 ms, längste 315 ms | 12, zus. 1541 ms, längste **534 ms** |

### 3.2 Bündelgröße

| Datei | roh | gzip |
|---|---|---|
| `three.module.DL7lddbi.js` | 742 280 B | **184 241 B** |
| `gsap.BB-jB0zI.js` | 69 989 B | 27 045 B |
| `ScrollTrigger.CJwmeukk.js` | 42 830 B | 17 380 B |
| `haus.BgUsLueW.js` | 5 000 B | 2 422 B |
| `Haus.astro…index_0_lang.js` | 2 440 B | 1 239 B |
| **Summe Szene** | **862 539 B (842,3 KB)** | **232 327 B (226,9 KB)** |
| übriges JS der Seite | 28 858 B | ca. 9,4 KB |
| HTML der Seite `/raeume/` | 52 754 B | 10 745 B |

Die Szene macht **96,8 % des gesamten JavaScripts** der Seite aus und
ist gzip-komprimiert rund **21-mal so groß wie das HTML** der Seite.
Geladen wird sie nur auf `/raeume/` (geprüft: keine andere der 30
gebauten Seiten verweist auf das Haus-Skript).

### 3.3 Renderlast (aus `renderer.info`, identisch auf allen Geräten)

| | Wert |
|---|---|
| Draw Calls je Bild | **70** |
| Dreiecke je Bild | **120** |
| Linien je Bild | 120 |
| Geometrien | 20 |
| Texturen | **0** |
| Shaderprogramme | **2** (4 `compileShader`, 2 `linkProgram`) |
| Pufferdaten gesamt | 25 440 B |

### 3.4 Renderauflösung

| Fenster | dpr | `setPixelRatio` | Leinwand CSS | Zeichenpuffer | Megapixel |
|---|---|---|---|---|---|
| 390 × 844 | 2 | 1,5 | 350 × 438 | 525 × 657 | 0,345 |
| 390 × 844 | 3 | 1,5 | 350 × 438 | 525 × 657 | 0,345 |
| 768 × 1024 | 2 | 1,5 | 360 × 450 | 540 × 675 | 0,365 |
| 1024 × 768 | 1 | 1 | 357 × 447 | 357 × 447 | 0,160 |
| 1440 × 900 | 1 | 1 | 420 × 525 | 420 × 525 | 0,221 |
| 1440 × 900 | 2 | 2 | 420 × 525 | 840 × 1050 | 0,882 |
| 1920 × 1080 | 1 | 1 | 420 × 525 | 420 × 525 | 0,221 |
| 2560 × 1440 | 1 | 1 | 420 × 525 | 420 × 525 | 0,221 |
| 2560 × 1440 | 2 | 2 | 420 × 525 | 840 × 1050 | 0,882 |

Die Bühne wächst ab 1440 px nicht mehr: auf einem 2560-px-Bildschirm
belegt der „starke Moment" der Seite 420 von 2560 px Breite (16 %).

### 3.5 Bildrate beim Scrollen durch die Szene

Chromium 158, SwiftShader, 4,5 s Scrollen mit Radschritten 120 px / 55 ms.

| Lauf | Mittel | 5-%-Perzentil | Bilder > 33 ms | > 50 ms | längstes Bild | `render()` Mittel / Max |
|---|---|---|---|---|---|---|
| Desktop 1440, dpr 1, **ungedrosselt** | 59,3 fps | 59,88 fps | 3 | 0 | 33,4 ms | 3,96 / 13,2 ms |
| Desktop 1440, dpr 1, **CPU 4×** | 53,8 fps | **30,03 fps** | 15 | 4 | **133,3 ms** | 16,16 / **108,4 ms** |
| Desktop 2560, dpr 2, ungedrosselt | 58,7 fps | 59,52 fps | 5 | 0 | 50,0 ms | 2,32 / 8,2 ms |
| Handy 390, dpr 3, ungedrosselt | 60,0 fps | 59,88 fps | 0 | 0 | 16,8 ms | **0 Renderaufrufe** |
| Handy 390, dpr 3, **CPU 4×** | 60,0 fps | 59,88 fps | 0 | 0 | 16,8 ms | **0 Renderaufrufe** |

Die beiden Handy-Läufe sind glatt, weil die Szene beim Scrollen dort
**gar nicht rechnet** — am Handy gibt es keine Zeitleiste (haus.ts 234,
248). Das ist gewollt, hat aber die Folge aus W-007.

### 3.6 Lebenszyklus

| Prüfung | Ergebnis |
|---|---|
| Szene ausserhalb des Bildes, 3 s | **0 Renderaufrufe/s, 0 Draw Calls/s** — pausiert korrekt |
| Tab versteckt, 3 s, dabei gescrollt | **0 Renderaufrufe/s, 0 Draw Calls/s** — pausiert korrekt |
| `.dispose()` auf Geometrien/Materialien/Renderer | **nicht vorhanden** (kein Vorkommen in haus.ts) |
| `removeEventListener` / `IntersectionObserver.disconnect()` | **nicht vorhanden** |
| 10 Seitenwechsel, Heap nach erzwungener Bereinigung | 4,52 → 4,57 MB, **kein Wachstum** |
| 10 Seitenwechsel, `canvas` im DOM | konstant 1 |
| WebGL-Kontexte je Dokument | **2** (einer davon ist die Prüfleinwand, siehe W-013) |
| `WEBGL_lose_context` erzwungen | `webglcontextlost` ja, `webglcontextrestored` **nein**, 13 weitere `render()` auf verlorenen Kontext, leerer Kasten bleibt stehen (W-005) |

### 3.7 Leerlauflast (5 s ohne jede Eingabe)

| Seite | rAF/s | Renderaufrufe/s | Skriptzeit/s | Aufgabenzeit/s |
|---|---|---|---|---|
| `/raeume/`, Szene im Bild | **64,0** | 0 | 2,7 ms | 17,7 ms |
| `/raeume/`, Szene weit weg (ganz oben) | **64,2** | 0 | 3,6 ms | 18,0 ms |
| `/kontakt/` (Gegenprobe) | **0** | – | 0 ms | 0,7 ms |
| `/hrt/` (viele CSS-Animationen) | **0** | – | 0 ms | 3,1 ms |

---

## 4 · Befunde

### W-001 · Die Szene zeigt im Ruhezustand weniger als die Zeichnung, die sie verdeckt

| | |
|---|---|
| Priorität | P1 hoch |
| Seite | /raeume/ |
| Komponente | src/scripts/haus.ts (HOEHE/SPREIZUNG, Zeile 46–48, 110), src/styles/grafik.css:905 |
| Browser | Chromium, WebKit |
| Bildschirm | 1440 × 900 (Desktop-Zweig, ab 900 px) |
| Status | FEHLGESCHLAGEN |

**Schritte zum Nachstellen**
1. `/raeume/` im Desktop-Fenster öffnen, warten bis `data-haus-bereit="ja"`.
2. Bis zum Beginn der Szene scrollen (Scrollfortschritt 0, Bühne klebt).
3. Die Bühne ansehen und mit `kein-webgl-desktop.png` vergleichen.

**Erwartet** Die Echtzeitszene ersetzt die Zeichnung erst, wenn sie
mindestens so viel zeigt wie diese.

**Tatsächlich** Bei Fortschritt 0 ist das Haus geschlossen. Die Etagen
liegen `HOEHE + 2 = 11` Einheiten auseinander, die Räume sind `HOEHE = 9`
hoch — sie verschwinden fast vollständig zwischen den Platten. Sichtbar
ist ein Stapel aus drei grauen Platten und genau **ein** Raum (das
Baumhaus im Dachgeschoss, weil darüber nichts mehr liegt). Von sieben
Räumen sind sechs unsichtbar. Gleichzeitig blendet
`[data-haus-bereit] .haus-schnitt .hausschnitt-svg{ visibility:hidden }`
(grafik.css:905) die isometrische Zeichnung aus, die alle drei Etagen
auseinandergezogen, mit Raumumrissen **und** mit den Schildern DG/OG/EG
zeigt. Bei Fortschritt 1,0 steht wieder derselbe Plattenstapel.

**Gemessen** Bildanalyse der Bühnenaufnahme (420 × 525 px, Schwelle 18
gegenüber Hintergrund):
`folge-000.png` Inhalt y 185–524, **Füllgrad 13,5 %**;
`folge-055.png` (aufgefahren) Inhalt y 42–524, Füllgrad 30,1 %;
`kein-webgl-desktop.png` Zeichnung aufgefahren, 30 Pfade, 3 Textschilder.
Datei: `messwerte/webgl-szenenfolge.json`.

**Vermutete Ursache** Die Szene beginnt im geschlossenen Zustand
(`zustand.spreizung = 0`, haus.ts 208) und fährt erst ab Fortschritt
0,25 auseinander, während die Zeichnung sofort verdeckt wird. Die
Zeichnung wird ausgeblendet, sobald `starteHaus` durchgelaufen ist
(haus.ts 360), nicht erst wenn die Szene etwas Gleichwertiges zeigt.
Vergleichsaufnahmen: `normal-desktop.png` gegen `kein-webgl-desktop.png`.

---

### W-002 · Die Szene hat keine Etagenschilder, die Zeichnung hat sie

| | |
|---|---|
| Priorität | P2 mittel |
| Seite | /raeume/ |
| Komponente | src/scripts/haus.ts (ETAGEN, Zeile 41) |
| Browser | Chromium, WebKit |
| Bildschirm | 390 × 844 und 1440 × 900 |
| Status | FEHLGESCHLAGEN |

**Schritte zum Nachstellen**
1. `/raeume/` am Handy (390 px) öffnen, Szene lädt.
2. Aufnahme `normal-handy.png` mit `kein-webgl-handy.png` vergleichen.

**Erwartet** Wer drei schwebende Platten sieht, erfährt, welche davon
Erd-, Ober- und Dachgeschoss ist.

**Tatsächlich** Die SVG-Zeichnung trägt drei `<text>`-Schilder „DG",
„OG", „EG" am linken Rand. Die Echtzeitszene zeichnet **keinen einzigen
Text**. Sobald die Szene läuft, sind die Schilder weg. Am Handy, wo die
Etagen von Anfang an auseinanderstehen, sieht der Besucher drei
unbeschriftete Platten.

**Gemessen** `svgTexte: ["DG","OG","EG"]` in
`messwerte/webgl-rueckfallebene.json`; Szene: 0 Textelemente, 2
Shaderprogramme (Lambert, LineBasic), keine Textur und kein Sprite
(`renderer.info.memory.textures = 0`).

**Vermutete Ursache** Beim Bau der Stockwerke (haus.ts 108–149) wird
nur Geometrie erzeugt, kein Schild. Die Etagenkürzel aus `ETAGEN`
werden ausschließlich zum Filtern der Räume benutzt.

---

### W-003 · Zeiger auf einen Listeneintrag schiebt das Modell aus dem Rahmen

| | |
|---|---|
| Priorität | P1 hoch |
| Seite | /raeume/ |
| Komponente | src/scripts/haus.ts, `zeigen()` Zeile 286–291 gegen `anwenden()` Zeile 219 |
| Browser | Chromium |
| Bildschirm | 1440 × 900 (nur Desktop-Zweig) |
| Status | FEHLGESCHLAGEN |

**Schritte zum Nachstellen**
1. `/raeume/` öffnen, bis zum Beginn der Szene scrollen (Fortschritt 0,
   Haus geschlossen).
2. Mit dem Zeiger über „Großer Kurs- und Bewegungsraum" fahren.
3. Die Bühne ansehen.

**Erwartet** Das Haus fährt auseinander und bleibt dabei im Bild, so
wie beim Scrollen.

**Tatsächlich** Das Haus fährt auseinander, wächst dabei aber nur nach
oben: das Dachgeschoss wird am oberen Rand der Bühne abgeschnitten,
unten bleibt die Hälfte der Fläche leer.

**Gemessen** Bildanalyse der Bühnenaufnahme 420 × 525 px, Zahl der
Modellpixel in den obersten drei Zeilen:
vor dem Zeigen **0**;
`rahmen-hover-grosser-kursraum.png` **633**;
`rahmen-hover-kleiner-kursraum.png` **552**;
`rahmen-hover-baumhaus.png` 0 (Dachgeschoss, dort trifft es zufällig).
Inhaltsbereich wächst von y 185–524 auf y 0–524.
Datei: `messwerte/webgl-hover-rahmen.json`.

**Vermutete Ursache** `anwenden()` setzt nach jedem Auffahren
`welt.position.y = -((ETAGEN.length - 1) * stufe) / 2` (Zeile 219) und
hält das Modell so in der Bildmitte. `zeigen()` animiert dagegen nur
`s.gruppe.position.y` auf `index * (HOEHE + 2) + index * SPREIZUNG`
(Zeile 288) und lässt `welt.position.y` auf dem Wert des geschlossenen
Hauses (−11) stehen. Der Schwerpunkt wandert dadurch um 106 Einheiten
nach oben, bei einer halben Bildhöhe von 151,25 Einheiten. Tritt nur
auf, solange `zustand.spreizung` noch nicht 1 ist — also genau beim
ersten Kontakt mit der Liste, bevor man durchgescrollt hat.

---

### W-004 · Der Klick ins Modell ist toter Code

| | |
|---|---|
| Priorität | P2 mittel |
| Seite | /raeume/ |
| Komponente | src/scripts/haus.ts Zeile 322–339 gegen src/styles/grafik.css:901 |
| Browser | Chromium |
| Bildschirm | 1440 × 900 |
| Status | FEHLGESCHLAGEN |

**Schritte zum Nachstellen**
1. `/raeume/` öffnen, bis zur Szene scrollen.
2. Mitten auf das Modell klicken.

**Erwartet** Laut Quelltextkommentar („Klick im Modell springt zum
Eintrag in der Liste", haus.ts 321) springt die Seite zum passenden
Listeneintrag und hebt ihn hervor.

**Tatsächlich** Nichts passiert. Der Zuhörer hängt an der Leinwand, die
Leinwand nimmt aber keine Zeigerereignisse an.

**Gemessen** `getComputedStyle(canvas).pointerEvents === "none"`;
`document.elementFromPoint` in der Mitte der Leinwand liefert
`FIGURE.hausschnitt haus-schnitt`, nicht die Leinwand. Vor und nach dem
Klick: `scrollY` 4951 → 4951, aktiver Eintrag `konferenzraum` →
`konferenzraum` (unverändert).
Datei: `messwerte/webgl-bedienung.json`.

**Vermutete Ursache** `grafik.css:901` setzt
`.haus-leinwand{ display:block; pointer-events:none; }` mit der
begründeten Absicht, die Bildunterschrift darunter bedienbar zu halten.
Der Kommentar dort sagt ausdrücklich „die Zuhörer hängen an der
Raumliste, nicht hier" — der Klickzuhörer in haus.ts ist aber nie
entfernt worden. Übrig bleiben ein `THREE.Raycaster`, ein
`THREE.Vector2` und 18 Zeilen, die nie laufen können.

---

### W-005 · Nach einem Kontextverlust bleibt ein leerer weißer Kasten stehen

| | |
|---|---|
| Priorität | P1 hoch |
| Seite | /raeume/ |
| Komponente | src/scripts/haus.ts (kein `webglcontextlost`-Zuhörer), src/styles/grafik.css:905 |
| Browser | Chromium |
| Bildschirm | 1440 × 900 |
| Status | FEHLGESCHLAGEN |

**Schritte zum Nachstellen**
1. `/raeume/` öffnen, warten bis die Szene läuft.
2. `canvas.haus-leinwand`, `getExtension('WEBGL_lose_context').loseContext()`.
3. Weiterscrollen.

**Erwartet** Entweder erholt sich die Szene (`restoreContext`) oder die
isometrische Zeichnung kommt zurück. Der Besucher darf keine leere
Fläche sehen.

**Tatsächlich** `webglcontextlost` feuert, `webglcontextrestored` nie.
`data-haus-bereit` bleibt auf `"ja"`, die Zeichnung bleibt deshalb auf
`visibility: hidden`. An der Stelle des Hauses steht ein leerer Kasten
von 420 × 525 px mit dem Sinnbild für ein kaputtes Bild in der linken
oberen Ecke. Die Seite läuft sonst weiter, es gibt keinen Fehler in der
Konsole — der Besucher sieht nur, dass das Hauptbild fehlt.

**Gemessen** Ereignisse `["lost"]`; `gl.isContextLost() === true`;
13 weitere `render()`-Aufrufe auf den verlorenen Kontext (Zähler 1 → 14);
`svgVisibility: "hidden"`; `bereitAttr: "ja"`; 0 JavaScript-Fehler.
Aufnahme: `screenshots/webgl/kontextverlust-1440.png`.
Datei: `messwerte/webgl-lebenszyklus.json`.

**Vermutete Ursache** In `haus.ts` gibt es keinen Zuhörer auf
`webglcontextlost`/`webglcontextrestored` und keinen Weg zurück: das
Attribut `data-haus-bereit` wird einmal gesetzt (Zeile 360) und nie
wieder entfernt. Ein Kontextverlust ist auf Mobilgeräten keine
Seltenheit — er tritt auf, wenn der Browser bei Speicherdruck oder nach
längerer Zeit im Hintergrund GPU-Ressourcen einzieht.

---

### W-006 · Es gibt nur eine Qualitätsstufe, und die Geräteprüfung greift in Safari und Firefox gar nicht

| | |
|---|---|
| Priorität | P1 hoch |
| Seite | /raeume/ |
| Komponente | src/components/grafik/Haus.astro Zeile 86–101, src/scripts/haus.ts Zeile 70–71 |
| Browser | Chromium / Firefox / WebKit |
| Bildschirm | alle |
| Status | FEHLGESCHLAGEN |

**Schritte zum Nachstellen**
1. `/raeume/` in WebKit und in Firefox öffnen.
2. `navigator.deviceMemory` und `navigator.connection` abfragen.
3. In Chromium die Renderlast bei 390 px und bei 1440 px vergleichen.

**Erwartet** Der Auftrag verlangt drei Stufen: volle Darstellung auf
starken Geräten, **reduzierte Auflösung und vereinfachte Geometrie** auf
schwachen, statische Alternative ohne Grafikunterstützung.

**Tatsächlich** Vorhanden sind nur Stufe „voll" und Stufe „aus". Eine
mittlere Stufe gibt es nicht. Der einzige geräteabhängige Unterschied ist
die Pixeldichte (1,5 statt 2) — und die hängt nicht an der
Leistungsfähigkeit, sondern an
`window.matchMedia('(max-width: 899px)')`, also allein an der
Fensterbreite. Geometrie, Draw Calls, Materialien und Lichter sind auf
jedem Gerät identisch.

Dazu kommt: die Abschaltung stützt sich auf zwei Browsermerkmale, die
es nur in Chromium gibt.

**Gemessen**

| Merkmal | Chromium | Firefox 155 | WebKit 26.6 |
|---|---|---|---|
| `navigator.deviceMemory` | 16 | **nicht vorhanden** | **nicht vorhanden** |
| `navigator.connection` | vorhanden | **nicht vorhanden** | **nicht vorhanden** |
| daraus `wenigSpeicher` | false | **immer false** | **immer false** |
| daraus `sparsam` | false | **immer false** | **immer false** |

Renderlast 390 px gegen 1440 px (`renderer.info`): Draw Calls **70 zu
70**, Dreiecke **120 zu 120**, Geometrien **20 zu 20**, Programme
**2 zu 2**. Keine Vereinfachung.
Dateien: `messwerte/webgl-geraeteerkennung.json`,
`messwerte/webgl-laden.json`, `messwerte/webgl-aufloesung-browser.json`.

**Vermutete Ursache** `Haus.astro` 98–99 prüft
`typeof nav.deviceMemory === 'number' && nav.deviceMemory < 4` und
`nav.connection?.saveData === true`. Beide Eigenschaften gehören zu
Chromium-eigenen Entwürfen, die weder WebKit noch Gecko umgesetzt haben.
Auf jedem iPhone und jedem iPad — also für einen erheblichen Teil der
Besucher — bleibt von der Geräteprüfung nur „kann WebGL2" übrig. Ein
altes iPhone mit 2 GB Arbeitsspeicher bekommt dieselben 842 KB und
dieselben 70 Draw Calls wie ein Arbeitsplatzrechner. Breit verfügbare
Merkmale wie `navigator.hardwareConcurrency` (in allen drei Engines
vorhanden, hier 4) werden nicht ausgewertet, ebenso wenig eine
Nachmessung der tatsächlich erreichten Bildrate.

---

### W-007 · 227 KB gzip für ein Bild, das am Handy genau einmal gezeichnet wird

| | |
|---|---|
| Priorität | P1 hoch |
| Seite | /raeume/ |
| Komponente | src/scripts/haus.ts Zeile 51–53, 234–238 |
| Browser | Chromium |
| Bildschirm | 390 × 844 |
| Status | FEHLGESCHLAGEN |

**Schritte zum Nachstellen**
1. `/raeume/` bei 390 × 844 öffnen, Szene lädt.
2. 4,5 s durch die Szene scrollen.
3. `renderer.info.render.frame` und die Zahl der `render()`-Aufrufe lesen.

**Erwartet** Aufwand und Ertrag stehen in einem vertretbaren Verhältnis.

**Tatsächlich** Am Handy gibt es bewusst keine Scroll-Zeitleiste
(haus.ts 234–238, 248). Die Szene zeichnet beim Laden **ein** Bild und
danach nur noch, wenn jemand einen Listeneintrag antippt. Für dieses
eine Standbild werden three.js, GSAP und ScrollTrigger geladen:
**842,3 KB roh, 226,9 KB gzip**. Dasselbe Bild steht bereits als
SVG im Dokument — 4 351 Zeichen, 30 Pfade, bereits bezahlt, mit
Etagenschildern (W-002) und ohne Beschnitt (W-012).

**Gemessen** Scrolllauf Handy 390 px, dpr 3, 4,5 s: **0 Renderaufrufe,
0 Draw Calls** (ungedrosselt und bei 4× CPU-Drosselung gleich). Anteil
der Szene am JavaScript der Seite: **96,8 %** (860 786 von 889 644 B
roh). Erstes Bild der Szene bei 4× Drosselung nach **1306 ms**, bei 6×
nach **1372 ms** — bis dahin steht die SVG-Zeichnung, die dasselbe
zeigt.
Dateien: `messwerte/webgl-bildrate.json`, `messwerte/webgl-laden.json`,
`messwerte/webgl-startverhalten.json`.

**Vermutete Ursache** Die Entscheidung, am Handy nichts zu kleben
(Masterprompt P3), ist richtig. Nur wird die Szene trotzdem geladen.
Die Abfrage in `Haus.astro` prüft Speicher, Datensparmodus und
Bewegungsvorliebe, aber nicht, ob auf dieser Bildschirmbreite überhaupt
eine Bewegung stattfindet.

---

### W-008 · Der erste Bildaufbau der Szene blockiert den Hauptfaden 80 bis 211 ms

| | |
|---|---|
| Priorität | P2 mittel |
| Seite | /raeume/ |
| Komponente | src/scripts/haus.ts Zeile 64–149, 358–359 |
| Browser | Chromium |
| Bildschirm | 390 × 844 mit 4× und 6× CPU-Drosselung |
| Status | FEHLGESCHLAGEN |

**Schritte zum Nachstellen**
1. CDP `Emulation.setCPUThrottlingRate` auf 6 setzen.
2. `/raeume/` bei 390 × 844 laden.
3. Dauer des ersten `render()` und die langen Aufgaben lesen.

**Erwartet** Kein einzelner Arbeitsschritt blockiert die Bedienung
länger als etwa 50 ms.

**Tatsächlich** Der erste `render()` dauert ein Vielfaches der
folgenden. In derselben langen Aufgabe stecken Szenenaufbau,
Shaderübersetzung, Programm-Verknüpfung und das erste Zeichnen.

**Gemessen**

| | erster `render()` | folgende | längste lange Aufgabe | lange Aufgaben gesamt |
|---|---|---|---|---|
| Desktop 1440, 1× | **80,2 ms** | 1,1–1,7 ms | 215 ms | 4, zus. 442 ms |
| Handy 390, 4× | **135,9 ms** | 3,0–54,9 ms | 315 ms | 10, zus. 1132 ms |
| Handy 390, 6× | **210,9 ms** | 6,5–49,1 ms | **534 ms** | 12, zus. 1541 ms |

Die Shaderübersetzung ließ sich nicht getrennt messen:
`KHR_parallel_shader_compile` ist nicht vorhanden, und `compileShader`
und `linkProgram` kehren unter ANGLE sofort zurück (gemessen 0,00 ms für
4 Shader und 2 Programme) — die eigentliche Arbeit fällt erst beim
ersten Zeichenaufruf an. Die Differenz zwischen erstem und folgenden
Renderaufrufen ist deshalb die beste verfügbare Näherung: rund
**78 ms** (Desktop), **133 ms** (4×), **204 ms** (6×) einmaliger
Aufwand. Mit echter GPU fällt dieser Wert, verschwindet aber nicht.
Datei: `messwerte/webgl-startverhalten.json`.

**Vermutete Ursache** `messen()` und `anwenden()` am Ende von
`starteHaus` (Zeile 358–359) lösen beide `zeichnen()` aus, das zu einem
einzigen rAF zusammenfällt. In diesem einen Bild werden 2 Programme
übersetzt und verknüpft, 20 Geometrien hochgeladen und 70 Draw Calls
abgesetzt. Es gibt kein Aufwärmen über mehrere Bilder.

---

### W-009 · 70 Draw Calls für 120 Dreiecke

| | |
|---|---|
| Priorität | P2 mittel |
| Seite | /raeume/ |
| Komponente | src/scripts/haus.ts Zeile 115–147 |
| Browser | Chromium |
| Bildschirm | alle |
| Status | FEHLGESCHLAGEN |

**Schritte zum Nachstellen**
1. `/raeume/` laden, `renderer.info.render` auslesen.

**Erwartet** Eine Szene aus zehn Quadern kommt mit wenigen Draw Calls aus.

**Tatsächlich** Jeder Quader wird in sechs Zeichenaufrufe zerlegt, dazu
kommt je ein Aufruf für die Kantenlinien. Das Verhältnis ist
**0,58 Draw Calls je Dreieck**.

**Gemessen** `renderer.info.render`: `calls: 70`, `triangles: 120`,
`lines: 120`, `frame: 1`; `renderer.info.memory`: `geometries: 20`,
`textures: 0`; 2 Programme. Rechnung: 3 Geschossplatten × (6 + 1) = 21,
7 Raumquader × (6 + 1) = 49, zusammen 70.
Dateien: `messwerte/webgl-laden.json`, `messwerte/webgl-bildrate.json`.

**Vermutete Ursache** Jeder Quader bekommt ein Array aus sechs
`MeshLambertMaterial` (Zeile 117–122 und 131–135), nur damit die
Deckfläche heller ist als die Seiten. Three.js legt für jedes
Material-Array eine eigene Zeichengruppe an. Insgesamt entstehen so
**60 Materialinstanzen** für zwei unterschiedliche Farbpaare. Dazu
kommen zehn eigene `LineSegments` mit `EdgesGeometry`. Bei 120 Dreiecken
fällt das auf schneller Hardware nicht auf — es erklärt aber, warum ein
`render()` unter 4× Drosselung im Mittel 16,2 ms und in der Spitze
108,4 ms braucht, obwohl fast nichts zu rastern ist.

---

### W-010 · Auf /raeume/ läuft dauerhaft eine rAF-Schleife, auch wenn nichts zu sehen ist

| | |
|---|---|
| Priorität | P2 mittel |
| Seite | /raeume/ |
| Komponente | src/scripts/haus.ts Zeile 52–54 (GSAP-Ticker), 248–259 |
| Browser | Chromium |
| Bildschirm | 1440 × 900 |
| Status | FEHLGESCHLAGEN |

**Schritte zum Nachstellen**
1. `/raeume/` laden, Szene starten lassen, ganz nach oben scrollen.
2. 5 s lang nichts tun.
3. `requestAnimationFrame`-Aufrufe und CPU-Zeit über CDP zählen.

**Erwartet** Eine ruhende Seite verbraucht keine Rechenzeit.

**Tatsächlich** Der GSAP-Ticker läuft weiter, solange die Seite offen
ist, unabhängig davon, ob die Szene im Bild ist. Der Renderer selbst
verhält sich korrekt (0 Renderaufrufe), aber die Schleife darum nicht.

**Gemessen** 5 s ohne Eingabe:

| Seite | rAF/s | Renderaufrufe/s | Skriptzeit/s | Aufgabenzeit/s |
|---|---|---|---|---|
| `/raeume/`, Szene im Bild | 64,0 | 0 | 2,7 ms | 17,7 ms |
| `/raeume/`, ganz oben, Szene weit weg | **64,2** | 0 | 3,6 ms | **18,0 ms** |
| `/kontakt/` | **0** | – | 0 ms | 0,7 ms |
| `/hrt/` (CSS-Scrollanimationen) | **0** | – | 0 ms | 3,1 ms |

Datei: `messwerte/webgl-leerlauf.json`.

**Vermutete Ursache** `gsap.registerPlugin(ScrollTrigger)` und die
Zeitleiste halten den GSAP-Ticker dauerhaft am Leben. Die eigene
Sparsamkeit in `zeichnen()` (IntersectionObserver, `document.hidden`)
greift erst eine Ebene darunter. Auf einem Telefon sind 18 ms
Aufgabenzeit je Sekunde für eine ruhende Seite spürbar in der Laufzeit
des Akkus. Auffällig im Vergleich: `/hrt/` erreicht dieselben
Scrollanimationen mit reinem CSS (`animation-timeline: view()`) und
**null** rAF-Aufrufen.

---

### W-011 · Die ganze Choreografie läuft in 710 px Scrollweg, je Raum bleiben 30 px

| | |
|---|---|
| Priorität | P2 mittel |
| Seite | /raeume/ |
| Komponente | src/scripts/haus.ts Zeile 245–264, src/styles/grafik.css:946 |
| Browser | Chromium |
| Bildschirm | 1440 × 900 |
| Status | FEHLGESCHLAGEN |

**Schritte zum Nachstellen**
1. `/raeume/` laden, `strecke()` nachrechnen:
   `max(700, wurzel.offsetHeight − buehne.offsetHeight − 60)`.
2. Mit Radschritten von 120 px durch die Szene scrollen und zählen, wie
   viele Schritte die Hervorhebungsphase dauert.

**Erwartet** Wer sieben Räume nacheinander aufleuchten lässt, gibt jedem
genug Weg, dass man ihn wahrnimmt und zuordnen kann.

**Tatsächlich** Die vier Abschnitte (Drehen, Auffahren, sieben Räume
hervorheben, Zusammensetzen) teilen sich 710 px. Auf die
Hervorhebungsphase (0,55 bis 0,85) entfallen 30 % davon = 213 px für
sieben Räume, also **30,4 px je Raum** — weniger als ein Drittel einer
Radbewegung. Beim normalen Scrollen huschen die sieben Hervorhebungen
vorbei, ohne dass eine davon stehen bleibt.

**Gemessen** `wurzel.offsetHeight = 1295`, `buehne.offsetHeight = 525`,
`klebstelle = 141` → `strecke = 710` px.
Dokumenthöhe 10 043 px, die Szene nutzt davon 7,1 %.
Beim Scrolllauf über 4,5 s mit 120-px-Schritten wurden im ganzen
Zeitraum nur **25 Renderaufrufe** gezählt — der Rest der Strecke liegt
ausserhalb des Beobachtungsfensters.
Dateien: `messwerte/webgl-szenenfolge.json`, `messwerte/webgl-bildrate.json`.

**Vermutete Ursache** `strecke()` leitet den Weg aus der Höhe der
Raumliste ab, die mit sieben Einträgen zu 153 px nur 1295 px hoch ist.
Die Zahl der Räume geht in die Streckenberechnung nicht ein, obwohl die
Hervorhebungsphase genau mit ihr skaliert.

---

### W-012 · Am Handy wird die unterste Etage vom Rand der Leinwand beschnitten

| | |
|---|---|
| Priorität | P3 klein |
| Seite | /raeume/ |
| Komponente | src/styles/grafik.css:883–898, src/scripts/haus.ts `messen()` Zeile 152–166 |
| Browser | Chromium |
| Bildschirm | 390 × 844, dpr 3 |
| Status | FEHLGESCHLAGEN |

**Schritte zum Nachstellen**
1. `/raeume/` bei 390 × 844 laden, Szene starten lassen.
2. Die Bühne allein aufnehmen (`handy-buehne.png`).

**Erwartet** Das Modell steht vollständig im Rahmen.

**Tatsächlich** Die untere Spitze der Erdgeschossplatte läuft in die
Bildunterschrift hinein und wird am unteren Rand der Leinwand
abgeschnitten.

**Gemessen** Bühne 350 × 438 CSS, Leinwandpuffer 525 × 657.
Abstand Bildunterschrift zur Unterkante der Leinwand: **−24 px**
(Überlappung). In der Bühnenaufnahme 1050 × 1314 px liegen **203
Modellpixel** in den untersten drei Zeilen; der Inhalt reicht bis
y = 1313 von 1314. Zum Vergleich: in der SVG-Rückfallebene
(`kein-webgl-handy.png`) steht dieselbe Platte vollständig im Bild.
Datei: `messwerte/webgl-bedienung.json`.

**Vermutete Ursache** `messen()` setzt den Ausschnitt mit festem
`sicht = 242` (Zeile 158). Im Handy-Zweig steht `zustand.spreizung`
dauerhaft auf 1, das Modell ist dann über die volle Spreizung hoch.
Zusammen mit `.haus-schnitt .hausschnitt-text{ inset-block-end:-2.6em }`
(grafik.css:894) überlappen Text und Modellfuß.

---

### W-013 · Die Prüfleinwand gibt ihren WebGL2-Kontext nie frei

| | |
|---|---|
| Priorität | P3 klein |
| Seite | /raeume/ |
| Komponente | src/components/grafik/Haus.astro Zeile 90–96 |
| Browser | Chromium |
| Bildschirm | alle |
| Status | FEHLGESCHLAGEN |

**Schritte zum Nachstellen**
1. `HTMLCanvasElement.prototype.getContext` protokollieren.
2. `/raeume/` laden.

**Erwartet** Ein Kontext, der nur als Fähigkeitsprüfung dient, wird
danach freigegeben.

**Tatsächlich** Es bleiben zwei WebGL2-Kontexte je Dokument bestehen:
der des Renderers und der der Prüfleinwand, die in
`document.createElement('canvas').getContext('webgl2')` entsteht und nie
wieder angefasst wird.

**Gemessen** `getContext`-Protokoll je Seitenaufruf:
`[{type:"webgl2", ok:true, t:439}, {type:"webgl2", ok:true, t:857}]`.
Konstant 2 über alle 10 Navigationsrunden, kein Wachstum.
Dateien: `messwerte/webgl-startverhalten.json`,
`messwerte/webgl-navigationsleck.json`.

**Vermutete Ursache** Browser begrenzen die Zahl gleichzeitiger
WebGL-Kontexte (Chromium derzeit 16) und werfen bei Überschreitung den
ältesten weg. Hier ist es heute harmlos, weil es nur einer ist und die
Site volle Seitenwechsel nutzt. Sauber wäre
`getExtension('WEBGL_lose_context')?.loseContext()` direkt nach der
Prüfung.

---

### W-014 · Dieselbe Hauszeichnung steht zweimal auf einer Seite

| | |
|---|---|
| Priorität | P2 mittel |
| Seite | /raeume/ |
| Komponente | src/pages/raeume/index.astro Zeile 302 und 422 |
| Browser | Chromium |
| Bildschirm | 1440 × 900 und 390 × 844 |
| Status | FEHLGESCHLAGEN |

**Schritte zum Nachstellen**
1. `/raeume/` laden, alle `.hausschnitt` auflisten.
2. Einmal mit WebGL und einmal ohne.

**Erwartet** Ein Motiv, einmal.

**Tatsächlich** Die isometrische Hauszeichnung steht zweimal im
Dokument: einmal bei y = 224 als eigenständige Grafik mit dem großen
Kursraum hervorgehoben (`haus-kopf`, 420 × 300, sichtbar), und einmal
bei y = 5111 als Standbild der Szene (`haus-modell`, 420 × 525). Mit
WebGL sieht der Besucher erst die Zeichnung, dann weiter unten dasselbe
Haus als Modell — das im Ruhezustand weniger zeigt (W-001). **Ohne**
WebGL sieht er buchstäblich zweimal dieselbe Zeichnung auf derselben
Seite.

**Gemessen** Zwei `.hausschnitt`-Elemente, `aria-labelledby`
`haus-kopf-titel…` bei y 224 (`visibility: visible`, 30 Pfade) und
`haus-modell-titel…` bei y 5111 (`visibility: hidden`, 30 Pfade).
Aufnahmen: `haus-kopf-zeichnung.png`, `kein-webgl-desktop.png`.

**Vermutete Ursache** `raeume/index.astro` bindet in Zeile 302
`<HausSchnitt … kennung="haus-kopf" hinweis={false} />` ein und in
Zeile 422 `<Haus … />`, das intern wieder `HausSchnitt` enthält. Die
Dopplung ist im Quelltext nirgends begründet.

---

### W-015 · Kein Aufräumen: dispose, removeEventListener und disconnect fehlen vollständig

| | |
|---|---|
| Priorität | P3 klein |
| Seite | /raeume/ |
| Komponente | src/scripts/haus.ts (ganze Datei) |
| Browser | Chromium |
| Bildschirm | 1440 × 900 |
| Status | FEHLGESCHLAGEN (ohne heutige Auswirkung) |

**Schritte zum Nachstellen**
1. `grep -nE "dispose|removeEventListener|disconnect|pagehide" src/scripts/haus.ts`
2. 10× zwischen `/raeume/` und `/` wechseln, Heap und Knoten messen.

**Erwartet** Was angelegt wird, wird auch wieder freigegeben: 20
Geometrien, 61 Materialien, der Renderer, der IntersectionObserver, der
`visibilitychange`- und der `resize`-Zuhörer, 28 Zuhörer an den
Listeneinträgen.

**Tatsächlich** In `haus.ts` gibt es **kein einziges** `dispose()`,
`removeEventListener`, `disconnect()`, `pagehide` oder `beforeunload`.
Der IntersectionObserver beobachtet die Bühne, bis das Dokument stirbt;
der `visibilitychange`-Zuhörer hängt am `document` und wird nie
abgemeldet.

**Gemessen** Heute **ohne Folge**: 10 vollständige Seitenwechsel,
danach erzwungene Speicherbereinigung → Heap 4,52 MB → 4,57 MB, Knoten
2091 → 2091, Zuhörer 134 → 134, `canvas` konstant 1, WebGL-Kontexte
konstant 2. Ohne erzwungene Bereinigung wächst der Heap um rund 0,83 MB
je Runde (6,32 → 12,96 MB über 10 Runden) und fällt beim nächsten GC
vollständig zurück.
Dateien: `messwerte/webgl-navigationsleck-cdp.json`,
`messwerte/webgl-navigationsleck-gc.json`.

**Vermutete Ursache** Die Site navigiert mit vollen Seitenwechseln
(kein `ClientRouter`, keine View Transitions — geprüft), deshalb räumt
der Browser alles mit dem Dokument ab. Der Befund ist trotzdem zu
notieren: sobald jemand Astros `ClientRouter` einschaltet, läuft
`starteHaus` bei jedem Seitenwechsel erneut, ohne dass der alte
Renderer, die 20 Geometrien, die 61 Materialien und der WebGL-Kontext
freigegeben werden. Das ist die häufigste Leckstelle bei Three.js
überhaupt. Eine Rückgabefunktion aus `starteHaus` kostet zwanzig Zeilen.

---

### W-016 · Der Quelltextkommentar nennt 150 KB, gemessen sind es 227 KB gzip

| | |
|---|---|
| Priorität | P3 klein |
| Seite | – (Quelltext) |
| Komponente | src/components/grafik/Haus.astro Zeile 80 |
| Browser | – |
| Bildschirm | – |
| Status | FEHLGESCHLAGEN |

**Erwartet** Kommentare, die eine Entscheidung mit einer Zahl
begründen, nennen die richtige Zahl.

**Tatsächlich** Dort steht „saveData: wer Daten spart, bekommt keine
150 KB Szene".

**Gemessen** 226,9 KB gzip, 842,3 KB roh (Aufstellung in Abschnitt 3.2).
Der genannte Wert ist um den Faktor 1,5 zu niedrig.

---

### W-017 · Startseite am Handy unter 4× CPU-Drosselung: 5-%-Perzentil 29,9 fps

| | |
|---|---|
| Priorität | P2 mittel |
| Seite | / |
| Komponente | nicht eingegrenzt (ausserhalb der Szene) |
| Browser | Chromium |
| Bildschirm | 390 × 844, dpr 3, CPU 4× |
| Status | FEHLGESCHLAGEN |

**Schritte zum Nachstellen**
1. CDP-Drosselung 4×, 390 × 844, dpr 3.
2. `/` laden, 4,2 s mit 140-px-Radschritten scrollen.

**Erwartet** Auf einem Mittelklassetelefon bleibt das Scrollen glatt.

**Tatsächlich** Die Startseite ist unter den vier geprüften Seiten die
einzige mit sichtbarem Stocken.

**Gemessen**

| Seite | Mittel | 5-%-Perzentil | > 33 ms | > 50 ms | längstes Bild |
|---|---|---|---|---|---|
| `/` | **48,6 fps** | **29,94 fps** | **38** | 3 | **100 ms** |
| `/hrt/` | 57,4 fps | 59,52 fps | 11 | 0 | 33,4 ms |
| `/ferienprogramm/` | 60,0 fps | 59,88 fps | 0 | 0 | 16,8 ms |
| `/raeume/` | 58,1 fps | 59,52 fps | 4 | 2 | 83,3 ms |

Datei: `messwerte/webgl-animationen-last.json`.

**Vermutete Ursache** Nicht eingegrenzt — gehört nicht zur Szene. Hier
nur gemeldet, weil Abschnitt 10 des Auftrags „Animationen auf
schwächeren Geräten" verlangt und dieser Wert der schlechteste der
Messreihe ist. Die zuständige Prüfung sollte das Startbild und die
Einblendungen aus `bewegung.ts` nachmessen.

---

### W-018 · Kompassgrafik: Figur in Quadrat und Kreis — Designverbot 2 zu klären

| | |
|---|---|
| Priorität | P3 klein |
| Seite | /hrt/ |
| Komponente | src/components/grafik/HrtKompass.astro |
| Browser | Chromium |
| Bildschirm | 1440 × 900 |
| Status | ZU ENTSCHEIDEN (Urteil, kein Messwert) |

Designverbot 2 untersagt „Symbole in Kästen oder Kreisen". Die
Kompassgrafik zeigt eine Strichfigur in einem Quadrat, umschlossen von
einem Kreis und einem segmentierten Ring (`grafik-HrtKompass.png`).
Nach meinem Urteil ist das **kein** Verstoß im gemeinten Sinn: Quadrat
und Kreis sind hier das Zitat auf Leonardos Proportionsfigur und damit
der Inhalt der Grafik, nicht eine Kachel um ein Piktogramm. Ich notiere
es, damit die Hauptsitzung bewusst entscheidet und der Punkt nicht in
zwei Prüfberichten unterschiedlich beurteilt wird.

---

## 5 · Urteil: Bringt die Szene einem Mietinteressenten mehr als ein Foto oder ein sauberer Grundriss?

Das ist ein Urteil, kein Messwert. Es stützt sich auf die Aufnahmen
`normal-desktop.png`, `normal-handy.png`, `folge-000.png` bis
`folge-100.png`, `handy-buehne.png`, `kein-webgl-desktop.png`,
`kein-webgl-handy.png` und `haus-kopf-zeichnung.png`, die ich mir
angesehen habe.

**Versteht ein Besucher, was er sieht?** Am Desktop im Ruhezustand:
nein. Dort steht ein Stapel aus drei grauen Platten mit einem weißen
Kästchen obendrauf; das liest sich eher wie ein Block Papier als wie
ein Haus (W-001). Erst beim Durchscrollen wird daraus ein
auseinandergezogenes Gebäude, und dann ist es gut lesbar. Am Handy
steht es von Anfang an offen und ist sofort verständlich — es fehlen
aber die Etagenschilder (W-002), sodass man drei Platten sieht, ohne zu
wissen, welche das Erdgeschoss ist.

**Materialqualität, Licht, Perspektive.** Hier ist die Arbeit gelungen.
Orthografische Kamera statt Fluchtpunkt, ein gerichtetes Licht plus
Himmelslicht, `flatShading`, matte Lambert-Flächen, Kanten als
Haarlinie mit 32 % Deckkraft, Papierweiß gegen zwei Grautöne, Kupfer
nur für die Auswahl — das wirkt tatsächlich wie ein Architekturmodell
aus Graupappe und nicht wie Spielzeug. Keine Spiegelung, kein Glanz,
kein Schlagschatten, keine Gummifarben. Das ist handwerklich die beste
Eigenschaft der Szene und entspricht der in der Datei festgehaltenen
Kunstrichtung.

**Bedienbarkeit am Handy.** Die Szene ist dort reine Zierde. Sie
reagiert nicht auf das Scrollen (gemessen: 0 Renderaufrufe über 4,5 s),
sie nimmt keine Berührung an (`pointer-events: none`), sie lässt sich
nicht drehen und nicht zoomen. Bedient wird ausschließlich über die
Liste darunter — und die Liste scrollt beim Antippen sofort zum
Raumabschnitt weiter, sodass das Modell nach 400 ms aus dem Bild ist
(gemessen: Bühne nach dem Tippen ausserhalb des Sichtfensters). Der
Blick auf die Hervorhebung bleibt also bestenfalls eine knappe halbe
Sekunde.

**Die Kernfrage, ehrlich beantwortet: nein.**

Drei Gründe, in der Reihenfolge ihres Gewichts.

1. **Das Einzige, was das Modell über die Liste hinaus beiträgt, ist
   erfunden.** Fläche und Etage stehen schon als Text direkt daneben.
   Die einzige zusätzliche Aussage des Modells ist *wo im Grundriss* ein
   Raum liegt — und genau diese Angabe ist nicht belegt. Jeder Raum
   trägt `"lage_geprueft": false`, das Projekt führt das als offene
   Frage F-6. Es werden also 227 KB gzip aufgewendet, um eine geschätzte
   Anordnung räumlich zu behaupten. Die Bildunterschrift sagt das
   redlich dazu — aber eine Grafik, die ihre eigene Hauptaussage
   relativieren muss, trägt wenig.
2. **Die statische Zeichnung ist in fast jeder Hinsicht die bessere
   Grafik.** Sie steht sofort, ist vollständig aufgefahren, hat
   Etagenschilder, wird nicht beschnitten, überlebt einen
   Kontextverlust, kostet 4 351 Zeichen statt 842 KB und steht im
   Ausdruck. Der Vergleich `kein-webgl-handy.png` gegen
   `normal-handy.png` ist eindeutig: die Rückfallebene sieht besser aus
   als das, worauf sie zurückfällt.
3. **Was ein Mietinteressent wirklich wissen will, zeigt das Modell
   nicht.** Lichteinfall, Deckenhöhe, Bodenbelag, Blick aus dem Fenster,
   Zustand, Atmosphäre, wie 66 m² sich anfühlen, wenn zwanzig Leute
   darin Yoga machen. Dafür gibt es die drei Fotos des Kursraums und das
   Foto des Konferenzraums, die auf derselben Seite bereits vorhanden
   sind. Ein Mietinteressent entscheidet nach Fotos und nach einem
   Besichtigungstermin, nicht nach einer Explosionszeichnung.

**Was stattdessen stärker wäre**, in dieser Reihenfolge:

- Die vorhandene isometrische Zeichnung behalten und zur eigentlichen
  Navigation machen: Zeigen und Antippen eines Raums im SVG hebt ihn
  hervor und führt zum Abschnitt. Das ist dieselbe Interaktion, die die
  Szene heute bietet, kostet aber null zusätzliches JavaScript, bleibt
  druckbar, lesbar mit Vorleseprogramm und funktioniert auf jedem Gerät
  gleich. Die Hervorhebung existiert bereits (`hausschnitt-raum--aktiv`
  in grafik.css:860).
- Pro Raum ein gutes Foto in der Liste statt der Zahlenspalte allein —
  die Fotos für Kursraum und Konferenzraum liegen schon im Datensatz,
  für die übrigen Räume fehlen sie.
- Wenn die Räumlichkeit wirklich erlebbar werden soll: eine
  Rundumaufnahme oder ein 30-Sekunden-Gang durch das Haus. Das zeigt
  Lichtstimmung und Größe, was ein Quaderstapel grundsätzlich nicht
  kann.
- Wenn das Modell bleiben soll, ist der Mindestumfang: Etagenschilder
  (W-002), aufgefahrener Ruhezustand (W-001), Bildausschnitt beim
  Zeigen korrigieren (W-003), am Handy gar nicht erst laden (W-007),
  Kontextverlust abfangen (W-005).

Nichts davon mindert die handwerkliche Qualität der Umsetzung. Die
Szene ist sauber geschrieben, sparsam gebaut, sie pausiert korrekt und
sie hat eine echte Rückfallebene — das ist mehr, als die meisten
Three.js-Einbauten im Netz bieten. Sie löst nur ein Problem, das der
Besucher nicht hat.

---

## 6 · Die übrigen eigenen Grafiken

Alle Werte gemessen am gebauten Dokument (Chromium 1440 × 900),
`messwerte/webgl-grafiken-inventar.json`, Aufnahmen
`screenshots/webgl/grafik-*.png`.

| Grafik | Seite | Inline-SVG | Pfade / Linien / Kreise / Text | Knoten | Größe | Bewegung | Beitrag |
|---|---|---|---|---|---|---|---|
| **HrtKompass** | /hrt/ | 1 824 B | 17 / 0 / 2 / 0 | 22 | 360 × 360 | 6 × `kompassFuellen` an `animation-timeline: --kompass-n` (Scrollachse) | **Funktional.** Zeigt sechs Abschnitte als Ring, der sich beim Lesen füllt — gibt dem Leser seinen Ort im Text. Siehe W-018. |
| **Distanzringe** | /hrt/ | 966 B | 2 / 0 / 7 / 0 | 11 | 380 × 380 | 5 × `distanzRing` + `distanzWeg` an `view()` | **Gestalterisch und funktional.** Fünf konzentrische Ringe, zwei Strichfiguren. Erklärt die fünf Distanzzonen räumlich, was Text allein nicht kann. Sehr sparsam. |
| **Eskalation** | /hrt/ u. a. | 637 B | 2 / 1 / 2 / 0 | 7 | 520 × 195 | `eskalationLinie`, `eskalationNaeher` an `view()` | **Funktional.** Zwei Figuren, eine kupferne Linie auf Armlänge. Minimal, trägt den Begriff „Abstand" bildlich. |
| **Chronik** | /, /ueber-uns/ | 549 B | 0 / 0 / 3 / 0 | 3 | 1072 × 123 | `chronikRing` an `view()` | **Funktional.** Drei Punkte auf einer Zeitachse. Sehr klein, aber sie verankert die Jahreszahlen. |
| **Jahresband** | /ferienprogramm/ | 2 429 B | 0 / 14 / 0 / 15 | 45 | 1072 × 86 | `bandAuf` an `view()`, gekapselt in `@supports` und `prefers-reduced-motion: no-preference` | **Funktional, die stärkste der Reihe.** Zwölf Monate mit Ferienbalken und Heute-Marke. Beantwortet „wann und wie lang" auf einen Blick. Zwei Fassungen (liegend/stehend). |
| **Index** | /, /raeume/ u. a. | 747 B | 3 / 0 / 0 / 0 | 3 | 1072 × 405 | nur `transition` auf `transform, color` | **Funktional.** Reine Navigationsliste mit drei Pfeilglyphen. Kein Flächenfüller. |
| **Bereiche** | 7 Seiten | 1 008 B | 4 / 0 / 0 / 0 | 4 | 1072 × 822 | nur `transition` | **Funktional.** Wie Index, eine Ebene höher. |
| **HausSchnitt (SVG)** | /raeume/ | 4 351 B | 30 / 0 / 0 / 3 | 45 | 420 × 300 bzw. 420 × 525 | keine | **Funktional und die beste Grafik der Seite.** Siehe Abschnitt 5. Zur Dopplung siehe W-014. |
| **Zeitbalken** | /hrt/ | kein SVG | – | – | 507 × 219 | keine (bewusst: „zeigt eine Dauer, keinen Fortschritt") | **Funktional.** Proportionaler Balken über einer Minutenliste; der Balken ist `aria-hidden`, die Inhalte stehen im Text. Sauber gelöst. |
| **Abschnittsnavigation** | /hrt/ | kein SVG | – | – | 1200 × 44 | `bandRand` an `scroll(self inline)` — zeigt an, dass das Band seitlich weiterläuft | **Funktional.** Sprungleiste. Die einzige Bewegung dient dem Hinweis auf Überlauf. |
| **Kennzeile** | 4 Seiten | kein SVG | – | – | 1072 × 53 | keine | **Funktional.** Eckdaten als Paare. |
| **Preisleiste** | /raeume/, /hrt/ | kein SVG | – | – | 1072 × 60 | keine | **Funktional.** Preise als Paare. |

**Gesamturteil zu den übrigen Grafiken:** keine einzige ist ein
Flächenfüller. Die größte liegt bei 2 429 Zeichen Inline-SVG; zusammen
kosten alle zwölf weniger als 15 KB und **null** zusätzliches
JavaScript. Alle Bewegung läuft über CSS-Scrollzeitachsen
(`animation-timeline`, 26 Vorkommen in `grafik.css`), die der Browser
auf dem Compositor abwickelt — gemessen **0 rAF-Aufrufe je Sekunde** im
Leerlauf auf `/hrt/`, gegen 64/s auf `/raeume/`. Der Schutz über
`prefers-reduced-motion` ist in `grafik.css` fünfmal gesetzt, und die
Klasse `html.bewegt` wird nur von `bewegung.ts` vergeben. Das ist
durchweg der sparsamere und robustere Weg als die Three.js-Szene — die
Website kann, was sie an Bewegung braucht, offenbar schon ohne sie.

---

## 7 · Was ich nicht prüfen konnte

- **Shader-Übersetzungszeit getrennt vom ersten Zeichnen.**
  `KHR_parallel_shader_compile` ist in dieser Umgebung nicht vorhanden
  (gemessen). Es bleibt die Näherung aus W-008.
- **Verhalten auf echter GPU-Hardware.** Alle Füllraten- und
  Rasterwerte stammen von SwiftShader. Sie sind Obergrenzen.
- **Firefox mit WebGL2.** Headless Firefox 155 meldet in dieser
  Umgebung kein WebGL2; dort wurde deshalb nur die Rückfallebene
  geprüft (sie funktioniert).
- **Echter Kontextverlust durch Speicherdruck** (statt erzwungen über
  `WEBGL_lose_context`) und das Verhalten nach Rückkehr aus dem
  bfcache — beides nicht reproduzierbar ohne echtes Gerät.
- **Die Vorschauadresse `*.pages.dev`** ist vom Netz dieser Umgebung
  gesperrt; es wurde ausschließlich gegen `dist/` gemessen.
- **Zahl der `canvas`-Elemente nach Wechseln mit Client-Router** — es
  gibt keinen; W-015 beschreibt das Risiko, nicht einen heutigen Schaden.

---

Zusammenfassung: 18 Befunde (P0: 0, P1: 5, P2: 8, P3: 5). Geprüft: Ladeverhalten und Bündelgröße, Shader- und Programmzahl, Renderlast aus `renderer.info`, Renderauflösung bei neun Fenster/dpr-Kombinationen, Bildrate beim Scrollen in fünf Konfigurationen mit und ohne 4×-CPU-Drosselung, Pausieren ausserhalb des Bildes und bei verstecktem Tab, Aufräumen und Speicherverhalten über 10 Seitenwechsel mit erzwungener Speicherbereinigung, erzwungener Kontextverlust, fehlendes WebGL, reduzierte Bewegung, wenig Speicher, Bedienung mit Zeiger, Tastatur und Finger, Leerlauflast auf vier Seiten, Bildrate von vier Seiten unter Drosselung, sowie alle zwölf eigenen Grafiken. Nicht geprüft: Shader-Übersetzung getrennt vom ersten Zeichnen, weil `KHR_parallel_shader_compile` fehlt; Verhalten auf echter GPU, weil der Prüfrechner über SwiftShader rastert; Firefox mit WebGL2, weil die Engine hier keines meldet; echter Kontextverlust durch Speicherdruck und bfcache-Rückkehr, weil dafür ein echtes Gerät nötig ist; die Vorschauadresse `*.pages.dev`, weil sie vom Netz dieser Umgebung gesperrt ist.
