# Animations-Audit · Abschnitte 8, 11, 20

Motion-Design-Engineer, Abschlussprüfung Runde 20.
Stand des Repositorys: `claude/relaxed-euler-00lcsx`. Gemessen gegen die
Bauzustände von 10:16, 10:45 und 11:13 Uhr (die Hauptsitzung hat während
der Prüfung mehrfach neu gebaut, siehe Abschnitt 6).
Geprüft gegen `dist/` über `http://127.0.0.1:8097` (kein Neubau).

Playwright 1.63.0, alle drei Engines headless im Linux-Container:
**Chromium** (`--no-sandbox`), **Firefox**, **WebKit**.
Bildschirmgrößen 390 × 844 und 1440 × 900, zusätzlich 320 × 568 und
844 × 390 (Querformat) für die Haftbereiche.

Messwerte als JSON unter `pruefung/final-qa/messwerte/animation-*.json`.

> **Stand der Dateien.** Die Hauptsitzung hat während dieser Prüfung
> Korrekturen eingespielt und `dist/` um 10:45 Uhr neu gebaut
> (`komponenten.css` 10:41, `hrt.css` 10:39, `haus.ts` 10:36,
> `Haus.astro`, `shop.css`, `tokens.css` 10:33). Alle Zeilenangaben in
> diesem Bericht zeigen auf den **aktuellen** Quellstand; jeder Befund
> wurde gegen diesen Stand nachgeprüft und besteht weiter. Die
> Bildraten aus 4.1 und die große Szenenprüfung aus Abschnitt 2 wurden
> gegen den Stand **davor** gemessen; Abschnitt 6 ist die Nachprüfung
> der Kernpunkte gegen den neuen Stand.

> **Trennung:** Alles unter „Gemessen" stammt aus einem tatsächlich
> durchgeführten Lauf. Urteile sind als *beurteilt* gekennzeichnet.
> Nicht durchgeführte Prüfungen stehen als `NICHT GETESTET` mit Grund.

---

## 0 · Was der Browser kann — die Grundlage für alles Weitere

Gemessen mit `CSS.supports()` auf jeder der 20 geprüften Seiten
(`animation-inventar.json`):

| Fähigkeit | Chromium | Firefox | WebKit |
|---|---|---|---|
| `animation-timeline: view()` | **ja** | **nein** | **ja** |
| `animation-timeline: scroll(self inline)` | **ja** | **nein** | **ja** |
| `timeline-scope: --a` | **ja** | **nein** | **ja** |
| `document.startViewTransition` | ja | ja | ja |
| `html.bewegt` nach dem Laden | ja | ja | ja |

**Das ist der wichtigste Einzelbefund dieses Berichts:** Firefox kann
keine einzige der scroll-gebundenen CSS-Animationen. Dort fällt
**jede** Animation hinter `@supports (animation-timeline: …)` ersatzlos
aus — fünfzehn von fünfundzwanzig benannten CSS-Animationen. Der
gesamte Abschnitt 1 dieses Berichts
prüft deshalb für jede einzelne, ob der Ruhezustand vollständig ist.

Ergebnis vorweg: **er ist es, mit zwei Ausnahmen** (A-002, A-003), und
keine davon versteckt Inhalt.

---

## 1 · Vollständiges Animationsinventar

**25 benannte CSS-Animationen** in drei Gruppen, dazu **60**
`transition`-Deklarationen und **12** JavaScript-gesteuerte Mechaniken.
Spalte „Firefox" sagt, was passiert, wenn `@supports` scheitert.

### 1.1 Scroll-gebundene CSS-Animationen (`animation-timeline`)

Alle liegen hinter `@supports (animation-timeline: view())` **und**
`@media (prefers-reduced-motion: no-preference)`, alle tragen
`animation-duration: 1ms`, `animation-timing-function: linear`,
`animation-fill-mode: both` — die Zeitleiste, nicht die Dauer, steuert
den Ablauf. Die Einzelschreibweise statt der Kurzform ist Absicht: der
Minifizierer faltet `animation` samt Zeitleiste sonst zu einer Zeile,
die kein Browser mehr versteht (Kommentar `grafik.css:330`).

| # | Name | Datei : Zeile | Komponente | Auslöser · Bereich | Eigenschaften | Zweck in einem Satz | Firefox (kein `view()`) |
|---|---|---|---|---|---|---|---|
| 1 | `chronikLinieHoch` | `src/styles/grafik.css:334` | `grafik/Chronik.astro` (`/`, `/ueber-uns/`) | Scroll, `entry 10% → cover 40%` | `transform: scaleY(0→1)` | Die Zeitachse der Firmengeschichte zeichnet sich beim Hereinscrollen senkrecht nach | Linie steht sofort vollständig · **i. O.** |
| 2 | `chronikLinieQuer` | `src/styles/grafik.css:357` (Keyframes), zugewiesen `:297` | dieselbe, ab 640 px Feldbreite | — | `transform: scaleX(0→1)` | Waagerechte Fassung derselben Linie | **läuft nie** — siehe **A-001** |
| 3 | `chronikRing` | `src/styles/grafik.css:343` | `Chronik.astro`, Ringe je Jahr | Scroll, `entry 10% → cover 45%`, gestaffelt bis `entry 26% / cover 65%` | `opacity: 0 → 1` | Die Jahresmarken erscheinen nacheinander, der Reihe nach | Ringe stehen bei `opacity: 1` · **i. O.** (gemessen) |
| 4 | `eskalationSatz` | `src/styles/grafik.css:584` | `grafik/Eskalation.astro` (`/hrt/`) | Scroll, drei Stufen `entry 15/35/60 %` | `opacity 0→1`, `translateY 8px→0` | Die drei Sätze der Eskalationsstufe treten einzeln auf | `opacity: 1`, `transform: none` · **i. O.** (gemessen) |
| 5 | `eskalationNaeher` | `src/styles/grafik.css:600` | dieselbe, Figur „Gegenüber" | Scroll, `entry 20% → cover 25%` | `translateX: 0 → -150px` | Das Gegenüber rückt sichtbar näher — der Kern der Grafik | Figur steht auf `-150px`, also bereits nah · **i. O.** (gemessen) |
| 6 | `eskalationLinie` | `src/styles/grafik.css:609` | dieselbe, Distanzlinie | Scroll, `entry 20% → cover 25%` | `scaleX 1→.34`, `stroke ink→copper` | Die Distanz schrumpft und färbt sich | `scaleX(.34)`, Kupfer · **i. O.** (gemessen) |
| 7 | `kompassFuellen` | `src/styles/grafik.css:720` | `grafik/HrtKompass.astro` (`/hrt/`) | Scroll, **je Modul eigene Zeitleiste** über `timeline-scope`/`view-timeline-name`, `entry 60% → contain 40%`; nur ab 900 px | `stroke-dashoffset: 1000 → 0` | Der Ring färbt genau das Segment, dessen Modul man gerade liest | Alle sechs Bögen voll gezeichnet (`dashoffset: 0`) · **i. O.** (gemessen) |
| 8 | `distanzRing` | `src/styles/grafik.css:814` | `grafik/Distanzringe.astro` (`/hrt/`) | Scroll, je Distanz eigene Zeitleiste, `entry 70% → contain 30%`; nur ab 900 px | `opacity .28→1`, `stroke-width 1→2` | Der Ring, dessen Distanz man liest, tritt hervor | Alle fünf Ringe bleiben bei `opacity .28` · **A-002** |
| 9 | `distanzWeg` | `src/styles/grafik.css:833` | dieselbe, Figur „Anderer" | Scroll, `entry 0% → exit 100%` | `translateX 200 → 14 → 200` | Der Andere kommt heran und geht wieder — eine Begegnung | Figur steht fest auf `150px` (Ruhelage aus `:753`) · **i. O.** (gemessen) |
| 10 | `bandAuf` | `src/styles/grafik.css:1018` | `grafik/Jahresband.astro` (`/ferienprogramm/`) | Scroll, `entry 40% → entry 90%` (Balken 1: `entry 55% → cover 5%`) | `transform: scaleX(0→1)` | Jeder Ferienabschnitt wächst einmal auf seine Länge | Balken voll, `opacity 1` · **i. O.** (gemessen) |
| 11 | `bandAufHoch` | `src/styles/grafik.css:1028` | dieselbe, stehende Fassung ≤ 700 px | wie 10 | `transform: scaleY(0→1)` | dto. senkrecht fürs Handy | **i. O.** |
| 12 | `bandRand` | `src/styles/grafik.css:460` | `.abschnitte-band` (`/hrt/`) | **`scroll(self inline)`** — waagerechtes Scrollen der Leiste selbst, `cover 85% → 100%` | `mask-image` | Der Verlauf am rechten Rand verschwindet, sobald das Ende erreicht ist | Verlauf bleibt stehen · **A-003** (kosmetisch) |
| 13 | `hrtFilmWeg` | `src/styles/seiten/hrt.css:155` | `/hrt/` Kopfbereich, Filmebene | Scroll, `exit 0% → exit 100%`, gemeinsame Zeitleiste `--hrt-kopf` | `translate -50% → -14%`, `opacity 1→0` | Der Film wandert langsamer weg als die Seite — Tiefenwirkung | `translate: 0 -50%`, `opacity 1` · **i. O.** (gemessen) |
| 14 | `hrtGrundWeg` | `src/styles/seiten/hrt.css:160` (+ Neufassung `:509` für ≤ 900 px) | dieselbe, Grundfläche | wie 13 | `translate`, `opacity` | zweite Geschwindigkeit derselben Bewegung | **i. O.** (gemessen) |
| 15 | `hrtTextWeg` | `src/styles/seiten/hrt.css:165` | dieselbe, Textebene | wie 13 | `translate 0 → -40px`, `opacity 1 → .25` | Der Text zieht nach oben ab, dritte Geschwindigkeit | `translate: none`, `opacity 1` · **i. O.** (gemessen) · siehe **A-004** |

Besonderheit zu 13–15: diese drei tragen **keine** eigene
`animation-duration`. Gemessen gilt in Chromium und WebKit
`duration: auto`, die Animation füllt also exakt ihren Zeitleistenbereich
— das ist richtig, weicht aber von der Schreibweise aller übrigen zwölf
(`1ms`) ab. Siehe **A-010**.

### 1.2 Einmalige CSS-Animationen beim Laden

| # | Name | Datei : Zeile | Auslöser | Dauer | Eigenschaften | Zweck | Reduced Motion |
|---|---|---|---|---|---|---|---|
| 16 | `heroTitel` | `src/styles/seiten/home.css:80` | Laden, `/` | 1100 ms | `opacity`, `translateY 22px`, `scale .97`, **`filter: blur(10px)`** | Die Überschrift fährt aus der Unschärfe heran | `animation:none !important` + `opacity/transform/filter` zurückgesetzt (`home.css:162`) · **i. O.** |
| 17 | `claimZeile` | `src/styles/seiten/home.css:91` | Laden, `/`, 300 ms Verzug | 400 ms | `opacity`, `translateY 8px` | Die Unterzeile kommt in einem Stück nach | wie 16 · **i. O.** |
| 18 | `hrtFilmAuf` | `src/styles/seiten/hrt.css:123` | Laden, `/hrt/`, 150 ms Verzug | 1000 ms | `clip-path: inset(14% 50%) → inset(0)`, `opacity` | Der Film öffnet sich aus der Mitte | `animation:none` (`hrt.css:535`) · **i. O.** |
| 19 | `hrtRingZeichnen` | `src/styles/seiten/hrt.css:130` | Laden, `/hrt/`, 5 Ringe à 120 ms Verzug | 1100 ms | `stroke-dashoffset`, `opacity` | Die Distanzringe zeichnen sich einmal | `animation:none` · **i. O.** |
| 20 | `heranfahren` | `src/styles/komponenten.css:324` | Laden, `.photo-loop.single img` — **10 Seiten** | 3000 ms | `transform: scale(1.045 → 1)` | Der eine Bewegungsmoment einer Leistungsseite, dann Ruhe | `animation:none` (`komponenten.css:356`) · **i. O.** |

### 1.3 Dauerschleifen

| # | Name | Datei : Zeile | Wo | Dauer | Eigenschaften | Zweck | Pause? |
|---|---|---|---|---|---|---|---|
| 21 | `photoLoop` | `src/styles/komponenten.css:300` | `.photo-loop img`, 2 Seiten, 4 Bilder mit −8/−16/−24 s Verzug | **32 s, `infinite`** | `opacity`, `transform: scale(1.02→1.12)` | Die vier Hero-Fotos wechseln ineinander | Kein Sichtbarkeits-Stopp · **A-005** |
| 22 | `kenBurns` | `src/styles/seiten/home.css:113` | `.hero-home .photo-loop img` | **30 s, `infinite alternate`** | `transform: scale(1 → 1.08)` | Langsames Heranfahren am Startbild | Kein Sichtbarkeits-Stopp · **A-005** |
| 23 | `falterZug` | `src/styles/komponenten.css:1062` | `.szene-wachstum .falter-flug`, 5 Falter (`/`, `/coaching/`, `/aktuelle-kurse/`) | 15–23 s, `infinite` | `transform: translate()`, `opacity` | Die Falter fliegen ihre Bahn und kehren unsichtbar zurück | **nur `.im-bild`** · geprüft, siehe 4.3 |
| 24 | `falterPendel` | `src/styles/komponenten.css:1065` | dieselben, Körper | 3,3–5,1 s, `infinite alternate` | `translateX ±5px` | Querpendeln im Flug | wie 23 |
| 25 | `falterSchlag` | `src/styles/komponenten.css:1068` | dieselben, 10 Flügel | **0,42–0,58 s, `infinite alternate`** | `transform: scaleX(1 → .42)` | Flügelschlag | wie 23 |

Gemessen auf `/`: 5 × `falterZug` + 5 × `falterPendel` + 10 × `falterSchlag`
= **20 gleichzeitig laufende Dauerschleifen**, dazu `kenBurns` und
4 × `photoLoop`. Siehe 4.3 und **A-005**.

### 1.4 Übergänge (`transition`) — 60 Deklarationen

Vollständige Liste je Datei (`grep -c transition`):
`komponenten.css` 26 · `seiten/home.css` 8 · `seiten/hrt.css` 5 ·
`seiten/raeume.css` 4 · `seiten/ferien.css` 4 · `global.css` 4 ·
`seiten/shop.css` 3 · `grafik.css` 3 · `seiten/legal.css` 2 ·
`reset.css` 1. Die tragenden:

| Klasse | Datei : Zeile | Auslöser | Dauer | Eigenschaften | Zweck |
|---|---|---|---|---|---|
| `.reveal`, `.staffel > *` | `komponenten.css:1382` | `IntersectionObserver` entfernt `data-aus` | **320 ms** (`--bew-dauer`), Staffel `+ n × 60 ms`, höchstens 4 Kinder | `opacity`, `transform` (max. **12 px**, `--bew-weg`) | Abschnitte blenden beim Hereinscrollen ein |
| `.kunden-list a` + `::before` | `home.css:135, 142` | Hover / `:focus-visible` | 200 / 220 ms | `color`, `padding-left`, `background`, `scaleY` | Kupferbalken fährt beim Zeigen ein |
| `.hero-wechsel` | `home.css:185` | Zeiger ruht 380 ms auf einem Listeneintrag | 550 / 1200 ms | `opacity`, `transform: scale` | Das Startbild zeigt, worauf man zeigt |
| `.abschnitte-band a` | `grafik.css:446` | Hover / `aria-current` | 180 ms | `color`, `border-color` | Mitlaufende Markierung |
| `.hrt-raeume figure:hover img` | `hrt.css:308` | Hover | 500 ms | `transform: scale(1.035)` | Bild tritt leicht hervor |
| `.raum-bild img`, `.raeume-bild img` | `raeume.css:73, 104` | Hover | 300 ms | `filter` | dto. |
| `.ferien-pfeil` | `ferien.css:80` | `<details>` auf/zu | 200 ms | `transform: rotate(90deg)` | Klappe zeigt ihren Zustand |
| `.btn .icon` | `komponenten.css:1461` | Hover | 180 ms | `transform: translateX(2px)` | Der Pfeil im Knopf rückt nach |
| `.kopieren.fertig` | `interaktiv.js` + CSS | Klick, 1800 ms Rückstellung | — | Text/Klasse | „kopiert" als Rückmeldung |

Globale Abschaltung: `reset.css:8–10` setzt bei
`prefers-reduced-motion: reduce` für **alle** Elemente
`animation-duration: .001ms`, `animation-iteration-count: 1`,
`transition-duration: .001ms` — ein Sicherheitsnetz unter allen
Einzelregeln.

### 1.5 JavaScript-gesteuerte Bewegung

| Datei | Funktion | Mechanik | Dauerlast |
|---|---|---|---|
| `src/scripts/bewegung.ts:136` | `starte()` — Einblenden | Markiert beim Laden nur, was **unter** dem Fenster steht, mit `data-aus`; `IntersectionObserver` (`threshold 0`, `rootMargin 0 0 -6% 0`) nimmt es wieder weg | Hängt sich selbst aus, sobald die Merkliste leer ist (`aufraeumen()`) |
| dto. `:190` | Fangnetz | Ein `requestAnimationFrame` pro Scrollbild, läuft **über die Merkliste**, nicht über das Dokument | entfällt nach dem Durchscrollen |
| dto. `:270` | `lesefortschritt()` | 3-px-Strich `position:fixed` oben; `scaleX` aus `scrollY/max`, auf 0…1 begrenzt | rAF pro Scrollbild, dauerhaft |
| dto. `:306` | `abschnittsleiste()` | `IntersectionObserver` `rootMargin -40% 0 -55%`; der **oberste** sichtbare Abschnitt gewinnt | dauerhaft, aber ereignisgesteuert |
| dto. `:384` | `szenenSichtbarkeit()` | Setzt `.im-bild` an `.szene-wachstum`, `rootMargin 48px`; nimmt sie im versteckten Tab weg | dauerhaft |
| `public/js/interaktiv.js:17` | Kopfhöhe | `ResizeObserver` an `.site-header`, schreibt `--kopfhoehe` | dauerhaft |
| `public/js/interaktiv.js:138` | „Nach oben" | Nur ab `scrollHeight > 3 × innerHeight`; `IntersectionObserver` auf den Fuß + Scroll-Hörer | dauerhaft |
| `public/js/interaktiv.js:208` | Hero-Wechsel | Scroll-Hörer setzt 350 ms Ruhefenster, damit das Bild beim Scrollen nicht springt | dauerhaft, nur `/` |
| `public/js/hrt.js:19` | Kopf-Zeiger | `pointermove` → **ein** `requestAnimationFrame`, gedrosselt | nur `/hrt/`, nur bei Zeigerbewegung |
| `public/js/hrt.js:129` | Abschnittsmarke | `IntersectionObserver` | nur `/hrt/` |
| `public/js/shop.js:50` | Bereichsleiste | `IntersectionObserver` | nur `/shop/` |
| `src/scripts/haus.ts` | Haus-Szene | Three.js + GSAP/ScrollTrigger, dynamisch nachgeladen | nur `/raeume/`, siehe eigenes WebGL-Audit |

Vorprüfung vor dem Nachladen der Szene (`Haus.astro:84–121`): WebGL2,
`deviceMemory ≥ 4`, kein `saveData`, keine reduzierte Bewegung —
sonst bleibt die isometrische Zeichnung stehen. Gemessen: in Firefox
(kein WebGL2 im Container) entsteht **keine** `.haus-leinwand`, die
Zeichnung steht mit `opacity: 1` · **i. O.**

---

## 2 · Zustandsprüfung nach jedem Scrolltest

Nach **jedem** Testschritt und 2 s Ruhe werden alle Textelemente
(`h1…h5, p, li, a, td, th, dt, dd, summary, figcaption, blockquote,
label, button, strong, text, tspan`) mit Text ≥ 2 Zeichen geprüft:

* **effektive Deckkraft** als Produkt über die ganze Vorfahrenkette → Befund bei `< 0,9`
* `visibility: hidden` / `collapse` irgendwo in der Kette
* `transform`-/`translate`-Versatz **> 20 px**

Gezählt wird nur, was wirklich im Fenster steht (`bottom > 0` und
`top < innerHeight − 8`, dieselbe Grenze wie das Fangnetz in
`bewegung.ts:194`). Absichtlich zugeklappte Behälter
(`.mobile-menu`, `.sub-menu`, `dialog`, `[popover]`, `[inert]`, `.lupe`,
`.hero-wechsel`) sind ausgenommen — sie sind kein Animationsbefund.
Der Nullabgleich im Ruhezustand ergab auf allen geprüften Seiten
**0 Treffer** in allen drei Engines, der Detektor erzeugt also keine
Fehlalarme.

### Ergebnis: 8 Seiten × 2 Größen × 3 Engines × 12 Szenarien

| Szenario | Was gemacht wurde | Ergebnis |
|---|---|---|
| sehr langsames Scrollen | 150 Schritte à 20 px, 40 ms Pause | **0 Befunde** in allen drei Engines, beide Größen |
| sehr schnelles Scrollen | ganze Seite in 3 Sprüngen | **0 Befunde** |
| ruckartiges Scrollen | 10 Wechsel vor/zurück (+25 % / −12 %) | 1 Treffer auf `/raeume/` — **kein Befund**, siehe 2.1 |
| Richtungswechsel mitten in der Animation | 40-px-Schritte hinab bis 1400 px, dann zurück bis 600 px | 1–2 Treffer auf `/hrt/` → **A-004** |
| Anhalten mitten in der Animation, 3 s Ruhe | Sprung auf 40 %, kleiner Nachsatz auf 42 %, 3 s warten | **0 Befunde** — nichts bleibt halb stecken |
| Rückwärts bis ganz nach oben | `scrollTo(0,0)`, 1,2 s Ruhe | **0 Befunde** |
| erneut herunter | danach wieder in 3 Sprüngen nach unten | **0 Befunde** — alles läuft korrekt erneut |
| Fenstergröße ändern mitten in der Animation | 390→360 bzw. 1440→1100 und zurück | 1–3 Treffer auf `/raeume/` — **kein Befund**, siehe 2.1 |
| Tabwechsel während der Animation | `visibilitychange` auf `hidden`, 1,5 s, zurück auf `visible`, 120 px weiterscrollen | **0 Befunde** |
| Reload mitten auf der Seite | Reload bei 55 % der Höhe | **0 Befunde**; Scroll-Restoration exakt: siehe 2.2 |
| ohne JavaScript | alle `*.js` per `route()` abgewiesen, dann bei 30/60/95 % geprüft | **0 Befunde**, `html.bewegt` = `false` auf allen 16 Seiten-/Größen-Kombinationen |
| `prefers-reduced-motion: reduce` | eigener Kontext, bei 30/60/100 % geprüft | **0 Befunde**; eine Restanimation: **A-003** |

### 2.1 `/raeume/`: „EG / OG / DG" mit `visibility: hidden` — **kein Befund**

Gemessen in Chromium und WebKit bei `ruckartig`, `groesse-aendern` und
`reload-mitten`, **nicht** in Firefox. Ursache gefunden:
`src/styles/grafik.css:917`

```css
[data-haus-bereit] .haus-schnitt .hausschnitt-svg{ visibility:hidden; }
```

Sobald die Three.js-Szene steht, wird die isometrische Ersatzzeichnung
samt ihren Etagenschildern verborgen — **mit `visibility`, nicht mit
`display`**, damit der Platz erhalten bleibt und nichts springt. An
derselben Stelle steht dann die Leinwand (gemessen: `.haus-leinwand`
420 × 525 px, `opacity: 1`). In Firefox fehlt WebGL2 im Container, die
Marke wird nie gesetzt, die Zeichnung bleibt sichtbar. **Richtiges
Verhalten, bewusst gebaut.**

### 2.2 Scroll-Restoration nach Reload — vollständig in Ordnung

Gemessen auf allen 8 Seiten × 2 Größen × 3 Engines, `scrollY` vor und
nach dem Reload:

| Seite | 390 × 844 | 1440 × 900 |
|---|---|---|
| `/` | 3909 → 3909 | 2572 → 2572 |
| `/hrt/` | 12438 → 12438 | 8934 → 8934 |
| `/defence/` | 6634 → 6634 | 4330 → 4330 |
| `/ferienprogramm/` | 4187 → 4187 | 2992 → 2992 |
| `/ueber-uns/` | 4051 → 4051 | 3040 → 3040 |
| `/raeume/` | 6170 → 6170 | 5029 → 5029 |
| `/shop/` | 7535 → 7535 | 5037 → 5037 |
| `/kontakt/` | 984 → 984 | 410 → 410 |

Abweichung in allen 48 Fällen: **0 px**. Firefox und WebKit
gleichlautend (± 70 px Seitenhöhe durch Schriftmetrik). Kein Element
blendet nach dem Reload nach — `bewegung.ts:139–148` markiert nur, was
beim Laden **unter** dem Fenster steht, und das greift auch bei
wiederhergestellter Scrollposition.

---

## 3 · Befunde

**Zwölf Befunde, kein P0, kein P1.** Keine Animation versteckt Inhalt
dauerhaft, keine überdeckt Text, keine blockiert die Navigation, keine
hinterlässt einen hängen gebliebenen Zwischenzustand. Was bleibt, sind
unvollständige Rückfälle, vermeidbare Dauerlast und Kosmetik.

| ID | Kurz | Prio | Wo | Browser |
|---|---|---|---|---|
| A-001 | Waagerechte Chronik-Linie zeichnet sich nicht — Kaskade überschreibt die Animation | P2 | `/ueber-uns/`, `/` ab 1024 px | Chromium, WebKit |
| A-002 | Die fünf Distanzringe bleiben blass statt gefüllt | P2 | `/hrt/` ab 900 px | **Firefox** |
| A-003 | `bandRand` schaltet reduzierte Bewegung nicht ab | P3 | `/hrt/` | Chromium, WebKit |
| A-004 | Kopftext bei 29 % Deckkraft noch im Bild | P2 | `/hrt/` | Chromium, WebKit |
| A-005 | `kenBurns` + `photoLoop` laufen unbegrenzt, auch im versteckten Tab | P2 | `/` | alle drei |
| A-006 | Falter bleiben nach Tabwechsel stehen | P2 | `/`, `/coaching/`, `/aktuelle-kurse/` | **alle drei** |
| A-007 | Haftleisten nehmen im Querformat bis 39,7 % Bildschirm | P2 | `/shop/`, `/hrt/`, `/defence/` | alle drei |
| A-008 | „ViewTransition opt-in disabled" in der Konsole | P3 | alle | nur Chromium |
| A-009 | 4× gedrosselt: p5 fällt auf 30 fps | P2 | `/`, `/coaching/`, `/defence/` bei 1440 px | Chromium |
| A-010 | Drei Animationen ohne `animation-duration` | P3 | `/hrt/` | Chromium, WebKit |
| A-011 | Tote Regeln: leere Medienblöcke, ungenutzter Keyframe | P3 | alle | — |
| A-012 | `behavior:'smooth'` in der Abschnittsleiste | P3 | `/hrt/` | alle |

Die drei, die ich zuerst beheben würde: **A-006** (ein Fehler in allen
drei Engines, mit klarer Ursache in drei Zeilen Code), **A-001** (eine
entworfene Bewegung läuft schlicht nicht) und **A-005** (behebt
zugleich den größten Teil von A-009).

### A-001 · Die waagerechte Chronik-Linie zeichnet sich nicht — die senkrechte Animation überschreibt sie

| | |
|---|---|
| Priorität | P2 mittel |
| Seite | `/ueber-uns/`, `/` |
| Komponente | `src/components/grafik/Chronik.astro`, `.chronik-punkt::before` |
| Browser | Chromium, WebKit (in Firefox läuft gar keine Animation) |
| Bildschirm | ab ca. 1024 × 800 (Feldbreite `.chronik-punkte` ≥ 640 px) |
| Status | FEHLGESCHLAGEN |

**Schritte zum Nachstellen**
1. `/ueber-uns/` in Chromium bei 1440 × 900 öffnen.
2. Zur Chronik scrollen.
3. Rechnerisch: `getComputedStyle(el, '::before').animationName` auslesen.

**Erwartet** Ab 640 px Feldbreite liegt die Linie waagerecht
(`height: 1px`, `width: 365px`, `transform-origin: 0px 0.5px`). Sie soll
dann mit `chronikLinieQuer` (`scaleX(0→1)`) von links nach rechts
gezeichnet werden — so steht es in `grafik.css:309` und der Keyframe
existiert (`:345`).

**Tatsächlich** Es läuft `chronikLinieHoch` (`scaleY(0→1)`). Eine
1 px hohe waagerechte Haarlinie in der Y-Achse zu skalieren bewirkt
keine Zeichenbewegung: die Linie ist zunächst 0 px hoch, also gar nicht
da, und wird dann 1 px hoch. Statt sich aufzubauen, **erscheint sie
schlagartig in voller Länge**.

**Gemessen** `/ueber-uns/`, `.chronik-punkt::before`:

| Browser | Breite | Feldbreite | `height` | `transform-origin` | `animation-name` | `animation-duration` | `animation-timeline` |
|---|---|---|---|---|---|---|---|
| Chromium | 390 | 350 | 78,34 px | `0.5px 0px` | `chronikLinieHoch` | `0.001s` | `view()` |
| Chromium | 1024 | 922 | **1 px** | `0px 0.5px` | **`chronikLinieHoch`** | `0.001s` | `view()` |
| Chromium | 1440 | 1072 | **1 px** | `0px 0.5px` | **`chronikLinieHoch`** | `0.001s` | `view()` |
| WebKit | 1440 | 1072 | **1 px** | `0px 0.5px` | **`chronikLinieHoch`** | `0.001s` | `view()` |
| Firefox | 1440 | 1072 | 1 px | `0px 0.5px` | `chronikLinieQuer` | **`0s`** | — |

Bei 390 px ist das Verhalten richtig: die Linie ist dort 78 px **hoch**
und 1 px breit, `scaleY` ist die passende Achse.

**Vermutete Ursache** Kaskade. Beide Regeln treffen dasselbe
Pseudoelement mit gleicher Spezifität:

* `src/styles/grafik.css:309` — innerhalb `@container chronik (min-width:640px)`: `html.bewegt .chronik-punkt::before{ animation-name:chronikLinieQuer; }`
* `src/styles/grafik.css:334` — innerhalb `@supports (animation-timeline: view())` + `@media (prefers-reduced-motion: no-preference)`: `animation-name:chronikLinieHoch;`

`@container`, `@supports` und `@media` erhöhen die Spezifität **nicht**.
Also entscheidet die Dokumentreihenfolge, und Zeile 322 steht hinter
Zeile 297. Die Zuweisung in Zeile 297 ist wirkungslos.
Nebenwirkung in Firefox: dort gewinnt Zeile 297, aber ohne
`animation-duration` (0 s) und ohne Zeitleiste — eine tote Deklaration.

---

### A-002 · Die fünf Distanzringe bleiben in Firefox dauerhaft blass

| | |
|---|---|
| Priorität | P2 mittel |
| Seite | `/hrt/` |
| Komponente | `src/components/grafik/Distanzringe.astro`, `.distanzen-ring` |
| Browser | **Firefox** (und jeder Browser ohne `animation-timeline`) |
| Bildschirm | 1440 × 900 (ab 900 px, wo die Animation vorgesehen ist) |
| Status | FEHLGESCHLAGEN |

**Schritte zum Nachstellen**
1. `/hrt/` in Firefox bei 1440 × 900 öffnen.
2. Zum Abschnitt „Die fünf Distanzen" scrollen und ganz durchscrollen.
3. `opacity` und `stroke-width` der fünf `.distanzen-ring` lesen.

**Erwartet** Wie beim Kompass (Animation 7), der im Rückfall
**vollständig gefüllt** dasteht, sollten die Ringe ohne Animation ihren
Endzustand zeigen — also deutlich sichtbar sein. Der Kommentar zum
Kompass sagt das ausdrücklich: „Ohne diese Technik … sind alle Segmente
gefuellt. Es fehlt dann nichts, nur die Zuordnung." Für die Distanzringe
fehlt das Gegenstück.

**Tatsächlich** Die Ringe bleiben im Grundzustand aus
`src/styles/grafik.css:757` (`opacity:.28; stroke-width:1`). Die Grafik
wirkt auf dem großen Bildschirm, als wäre sie nicht fertig geladen.

**Gemessen** `.distanzen-ring`, nach vollständigem Durchscrollen:

| Browser | 1440 × 900 | 390 × 844 |
|---|---|---|
| Chromium | `opacity 1`, `stroke-width 2px` | `opacity .28`, `1px` |
| WebKit | `opacity 1`, `stroke-width 2px` | `opacity .28`, `1px` |
| **Firefox** | **`opacity .28`, `1px`** | `opacity .28`, `1px` |

**Einordnung** Kein Inhaltsverlust: die fünf Distanzen stehen vollständig
als Text in `.distanzen-liste`, mit Nummer, Titel und Satz. Nur die
begleitende Zeichnung bleibt blass. Deshalb P2 und nicht P1.
Bei 390 px ist `.28` der beabsichtigte Zustand (die Animation ist dort
per `@media (min-width:900px)` bewusst aus) — der Befund betrifft nur
den großen Bildschirm in Firefox.

**Vermutete Ursache** `src/styles/grafik.css:757` setzt den blassen
Grundzustand; der Endzustand existiert nur als Keyframe `distanzRing`
(`:831`) innerhalb des `@supports`-Blocks. Es fehlt ein
`@supports not (animation-timeline: view())`-Zweig (oder ein
`@media (min-width:900px)`-Grundzustand), der die Ringe ohne Animation
auf `opacity 1 / stroke-width 2` stellt.

---

### A-003 · `bandRand` ist die einzige Animation, die reduzierte Bewegung nicht abschaltet

| | |
|---|---|
| Priorität | P3 klein |
| Seite | `/hrt/` |
| Komponente | `.abschnitte-band`, `src/styles/grafik.css:458–455` |
| Browser | Chromium, WebKit |
| Bildschirm | 390 × 844 und 1440 × 900 |
| Status | FEHLGESCHLAGEN |

**Schritte zum Nachstellen**
1. `/hrt/` mit `prefers-reduced-motion: reduce` öffnen.
2. `document.getAnimations().filter(a => a.playState === 'running')`.

**Erwartet** Bei reduzierter Bewegung läuft keine Animation mehr.

**Tatsächlich** Genau eine bleibt übrig:
`{"name":"bandRand","dauer":0.001,"ziel":"ul.abschnitte-band"}` —
gemessen in Chromium und WebKit, bei beiden Bildschirmgrößen.
In Firefox stattdessen nur die durch `reset.css` auf 0,001 ms
gekürzten `CSSTransition`-Objekte (das ist richtiges Verhalten).

**Gemessen** `animation-szenen-chromium.json` →
`/hrt/ @390x844 → szenen → reduced-motion → laufendeAnimationen`.

**Einordnung** Die Animation verändert nur `mask-image`, also die
Breite des Ausblendverlaufs am rechten Rand der Abschnittsleiste, und
sie ist an die **Scrollposition der Leiste** gebunden, nicht an die Zeit.
Wahrgenommene Bewegung entsteht dadurch praktisch nicht. Trotzdem ist
es die einzige Stelle, an der `prefers-reduced-motion` ins Leere läuft:
Der `@supports`-Block bei `grafik.css:458` hat — anders als alle anderen
fünf — **keine** `@media (prefers-reduced-motion: no-preference)`-Hülle.
Zugleich bleibt in Firefox der Verlauf dauerhaft stehen, auch am Ende
der Leiste (gemessen: `mask-image` unverändert
`linear-gradient(90deg, rgb(0,0,0) calc(100% - 44px), rgba(0,0,0,0) 100%)`),
sodass die Leiste dort immer „weitergeht", auch wenn sie zu Ende ist.

---

### A-004 · `/hrt/`: Der Kopftext steht bei Richtungswechsel mit 29 % Deckkraft noch im Bild

| | |
|---|---|
| Priorität | P2 mittel |
| Seite | `/hrt/` |
| Komponente | `.hrt-hero-text`, `src/styles/seiten/hrt.css:165`, Keyframe `hrtTextWeg` `:153` |
| Browser | Chromium, WebKit (Firefox nicht betroffen — dort läuft die Animation nicht) |
| Bildschirm | 390 × 844 **und** 1440 × 900 |
| Status | FEHLGESCHLAGEN |

**Schritte zum Nachstellen**
1. `/hrt/` bei 1440 × 900 öffnen.
2. In 40-px-Schritten bis 1400 px hinabscrollen, dann in 40-px-Schritten
   bis 600 px zurück.
3. 2 s warten, dann die Textelemente messen.

**Erwartet** Text, der im Fenster steht, ist lesbar.

**Tatsächlich** Listeneinträge des Kopfbereichs stehen bei
`opacity 0.294` bzw. `0.545` mit 24–38 px Versatz noch sichtbar im
Fenster.

**Gemessen**

| Browser | Bildschirm | Element | effektive Deckkraft | Versatz | Oberkante |
|---|---|---|---|---|---|
| Chromium | 1440 × 900 | `li` „Ohne Vorkenntnisse" | **0,294** | 38 px | −3 px |
| WebKit | 1440 × 900 | `li` „Ohne Vorkenntnisse" | **0,294** | 38 px | −3 px |
| Chromium | 390 × 844 | `li` „Vor Ort für Teams bis rund 20 Personen" | **0,545** | 24 px | −11 px |
| WebKit | 390 × 844 | dto. + ein weiteres `li` | 0,545 | 24 px | −11 px |

Zusätzlich im Rückfalltest gemessen, mitten im Bereich stehend:
`.hrt-hero-text` bei 1440 → `opacity 0.3946`, `translate 0 -32.29px`;
bei 390 → `opacity 0.6904`, `translate 0 -16.52px`. Die Textebene ist
bei 390 px **599 px hoch**, bei 1440 px **534 px** — sie füllt also einen
großen Teil des Fensters.

**Einordnung** Das ist der entworfene Abgang des Kopfbereichs
(`opacity 1 → .25` über `exit 0% → exit 100%`), nicht ein hängen
gebliebener Zwischenzustand: nach Loslassen bleibt er stabil und
kehrt beim Hochscrollen sauber zurück (im Szenario
„zurueck-nach-oben": 0 Befunde). *Beurteilt:* Ein 0,29-Deckkraft-Text,
der noch 500–600 px Fensterhöhe belegt, ist dennoch ein lesbarer
Textblock in einem nicht lesbaren Zustand. Die harte Prüfgrenze
(< 0,9 nach 2 s Ruhe, im Fenster) ist verletzt. Empfehlung: Endwert
`opacity` von `.25` auf etwa `.6` anheben, **oder** `animation-range`
so legen, dass der Text erst ausblendet, wenn er weitgehend aus dem
Bild ist (z. B. `exit 40% → exit 100%`).

---

### A-005 · `kenBurns` und `photoLoop` laufen unbegrenzt weiter, auch außerhalb des Bildes

| | |
|---|---|
| Priorität | P2 mittel |
| Seite | `/` (`kenBurns` + 4 × `photoLoop`), zweite Seite mit `photo-loop` ohne `.single` |
| Komponente | `src/styles/seiten/home.css:113`, `src/styles/komponenten.css:300` |
| Browser | Chromium, Firefox, WebKit |
| Bildschirm | 390 × 844 und 1440 × 900 |
| Status | FEHLGESCHLAGEN (Teilmessung, siehe 4.3) |

**Erwartet** Dieselbe Sorgfalt wie bei der Wachstums-Szene: dort hängt
die ganze Bewegung an `.im-bild` und hört auf, sobald die Szene aus dem
Bild läuft oder der Tab in den Hintergrund geht
(`bewegung.ts:384–404`). Runde 19 hat `kenBurns` auf
`.photo-loop.single` genau deshalb durch das einmalige `heranfahren`
ersetzt (Kommentar `komponenten.css:310–317`: „Ein unbegrenzt laufender
Zoom auf einem bildschirmfuellenden Foto haelt die Grafikeinheit des
Handys dauerhaft beschaeftigt, und niemand sieht ihm zu.").

**Tatsächlich** Für den Mehrbildfall gilt das weiter nicht: auf `/`
laufen `kenBurns` (30 s, `infinite alternate`) und vier `photoLoop`
(32 s, `infinite`) ohne jede Sichtbarkeitsbindung. Gemessen stehen sie
auch dann auf `playState: "running"`, wenn man 3900 px weit unten steht
und das Startbild längst aus dem Bild ist.

**Gemessen** `animation-inventar.json`, Seite `/`:
`kenBurns` `duration 30000`, `playState running`;
`photoLoop` `duration 32000`, `playState running`, 4 Instanzen
(`animation-delay 0 / −8 / −16 / −24 s`). Der Zustand wurde nach
vollständigem Durchscrollen der Seite erhoben.

Eigener Gegenbeweis zur Wachstums-Szene, gemessen über
`document.getAnimations().filter(a => a.effect.getTiming().iterations === Infinity && a.playState === 'running')`
auf `/` bei 390 × 844 (`animation-speicher2.json`):

| Zustand | laufende Dauerschleifen auf `/` | auf `/coaching/` |
|---|---|---|
| Szene im Bild | `kenBurns` + 20 × Falter | 20 × Falter |
| ganz unten, Startbild weit außerhalb | **`kenBurns`** | **keine** |
| Tab versteckt | **`kenBurns`** | **keine** |

`/coaching/` trägt `.photo-loop.single` und damit das einmalige
`heranfahren` — dort bleibt nach dem Verlassen der Szene **nichts**
übrig. Auf `/` läuft `kenBurns` weiter, auch im versteckten Tab. Genau
dieser Unterschied zeigt, dass die Lösung schon im Projekt steht und nur
für den Mehrbildfall fehlt.

**Vermutete Ursache** `.photo-loop img` bekommt die Animation
bedingungslos (`komponenten.css:300`), `kenBurns` ebenso
(`home.css:112–114`). Es fehlt die Entsprechung zu
`html.bewegt .im-bild …` aus `komponenten.css:1061–1068`.

**Einordnung** Kein sichtbarer Fehler, keine Inhaltsverdeckung — reine
vermeidbare Dauerlast. Deshalb P2.

---

### A-006 · Nach einem Tabwechsel bleiben die Falter stehen, bis die Szene einmal ganz aus dem Bild war

| | |
|---|---|
| Priorität | P2 mittel |
| Seite | `/`, `/coaching/`, `/aktuelle-kurse/` (alle mit `.szene-wachstum`) |
| Komponente | `src/scripts/bewegung.ts:384–404`, `szenenSichtbarkeit()` |
| Browser | **Chromium, Firefox und WebKit** — alle drei |
| Bildschirm | 390 × 844 **und** 1440 × 900 |
| Status | FEHLGESCHLAGEN |

**Schritte zum Nachstellen**
1. `/` öffnen, zur Wachstums-Szene scrollen, bis die Falter fliegen.
2. In einen anderen Tab wechseln (`visibilitychange` → `hidden`).
3. Nach einer Sekunde zurückwechseln. Die Szene steht dabei weiter
   vollständig im Bild.
4. Warten und ein wenig scrollen, ohne die Szene aus dem Bild zu nehmen.

**Erwartet** Die Falter fliegen nach der Rückkehr weiter.

**Tatsächlich** Sie bleiben stehen — dauerhaft. Erst wenn die Szene
einmal vollständig aus dem Fenster gescrollt und wieder hereingeholt
wird, fliegen sie erneut.

**Gemessen** `/`, Zählung über `document.getAnimations()`, gefiltert auf
`falter*`. In jeder Zeile stand die Szene vollständig im Bild
(`sichtbar: true`):

| Schritt | `.im-bild` | `falter`-Animationen | laufend | Szene (oben/unten) |
|---|---|---|---|---|
| 1 · Szene im Bild | **1** | **20** | **20** | 228 / 745 |
| 2 · Tab versteckt | 0 | 0 | 0 | 228 / 745 |
| 3 · zurück, 2,5 s | **0** | **0** | **0** | 228 / 745 |
| 4 · weitere 3 s | **0** | **0** | **0** | 228 / 745 |
| 5 · 30 px gescrollt | **0** | **0** | **0** | 198 / 715 |
| 6 · ganz heraus und wieder herein | **1** | **20** | **20** | 240 / 757 |

Identisch reproduziert in Chromium 390 und 1440, Firefox 1440, WebKit
390 und 1440 — insgesamt **fünf von fünf** Läufen.
(`animation-tabrueckkehr.json`)

**Vermutete Ursache** `src/scripts/bewegung.ts:400–403`:

```js
document.addEventListener('visibilitychange', () => {
  if (!document.hidden) return;
  for (const szene of szenen) szene.classList.remove('im-bild');
});
```

Die Klasse wird beim Verstecken entfernt, aber beim Zurückkommen nie
wieder gesetzt. Gesetzt wird sie nur vom `IntersectionObserver`
(`:388–396`), und der meldet sich nur, wenn sich der **Schnittzustand
ändert**. Die Szene war und bleibt im Bild — es gibt also keinen neuen
Rückruf. Zum Vergleich: der Beobachter des Einblendens macht es richtig
und meldet sich bei `visibilitychange` wieder an
(`bewegung.ts:220–226`, `beiSichtbarkeit`).

**Lösungsrichtung** Im selben Hörer bei `!document.hidden` die
Beobachtung neu anstoßen — entweder die Szenen kurz `unobserve` und
wieder `observe`, oder den Schnittzustand einmal selbst rechnen
(`getBoundingClientRect()` gegen `innerHeight`) und `.im-bild`
entsprechend setzen. Behebt man es wie beim Einblenden, bleibt die
Ersparnis im Hintergrund-Tab erhalten.

---

### A-007 · Angeheftete Leisten nehmen im Querformat bis zu 39,7 % des Bildschirms

| | |
|---|---|
| Priorität | P2 mittel |
| Seite | `/shop/` (155 px), `/hrt/` und `/defence/` (142 px) |
| Komponente | `komponenten.css:64` (`.site-header`), `komponenten.css:1418` (`.abschnitte`), `shop.css:23` (`.shop-catnav`) |
| Browser | Chromium (gemessen), Firefox/WebKit gleich gebaut |
| Bildschirm | **844 × 390 (Querformat)**, 320 × 568 |
| Status | FEHLGESCHLAGEN |

**Schritte zum Nachstellen**
1. `/shop/` bei 844 × 390 öffnen (Handy im Querformat).
2. Bis zur Mitte der Seite scrollen.
3. Höhe aller `position: sticky|fixed`-Elemente am oberen Rand messen.

**Erwartet** Angeheftete Bedienelemente nehmen auf kleinen Bildschirmen
einen vertretbaren Teil der Höhe ein.

**Tatsächlich** Auf `/shop/` im Querformat bleiben von 390 px Höhe nur
235 px für Inhalt.

**Gemessen**

| Seite | Stapel | Höhe | 320 × 568 | 390 × 844 | **844 × 390** |
|---|---|---|---|---|---|
| `/shop/` | Kopf 77 + `shop-catnav` 78 | 155 px | 27,3 % | 18,4 % | **39,7 %** |
| `/hrt/`, `/defence/` | Kopf 77 + `abschnitte` 65 | 142 px | 25,0 % | 16,8 % | **36,4 %** |
| `/`, `/ferienprogramm/`, `/raeume/` | nur Kopf 77 | 77 px | 13,6 % | 9,1 % | **19,7 %** |

Der Lesefortschrittsstrich (3 px, `position: fixed`, `z-index: 70`)
liegt über dem Kopf und kostet keine zusätzliche Höhe.

**Einordnung** Kein Funktionsfehler: die Anker landen alle richtig
(5.3), nichts wird verdeckt, und bei 390 × 844 — der üblichen Haltung —
sind 16,8 bis 18,4 % vertretbar. Das Querformat ist der harte Fall.
*Beurteilt:* Über einem Drittel Bildschirmhöhe für Navigation ist auf
einem Gerät, das 390 px hoch ist, zu viel. Lösungsrichtungen, ohne eine
abgenommene Entscheidung anzutasten: die zweite Leiste unter
`@media (orientation: landscape) and (max-height: 480px)` nicht
anheften, oder ihre Höhe dort auf eine Zeile kürzen.

---

### A-008 · Chromium meldet beim Vor-/Zurückblättern „ViewTransition opt-in disabled"

| | |
|---|---|
| Priorität | P3 klein |
| Seite | alle (Übergang `/` ↔ `/hrt/` geprüft) |
| Komponente | `src/styles/global.css:30` (`@view-transition { navigation: auto; }`) |
| Browser | **nur Chromium** (Firefox und WebKit melden nichts) |
| Bildschirm | 1440 × 900 |
| Status | FEHLGESCHLAGEN (nur Konsolenmeldung) |

**Schritte zum Nachstellen**
1. `/` öffnen, auf „HRT" klicken.
2. Browser-Zurück, dann Browser-Vorwärts.
3. Konsole lesen.

**Erwartet** Keine Fehlermeldung.

**Tatsächlich** Genau eine:
`Transition was aborted because of invalid state. ViewTransition opt-in disabled`

**Gemessen** `animation-scrollen.json` →
`viewTransition.chromium.seitenfehler`. Firefox und WebKit:
leere Liste. Die Navigation selbst ist in allen drei Engines fehlerfrei:
Titel, `h1`, Scrollposition und `html.bewegt` stimmen, **0 versteckte
Elemente** nach dem Zurückblättern.

**Einordnung** Rein kosmetisch — der Übergang wird verworfen, der
Seitenwechsel findet statt. Die Meldung entsteht, wenn Chromium beim
Verlassen einen Dokumentübergang beginnt, das Ziel ihn aber nicht
bestätigt (etwa weil es aus dem BFCache kommt). Sie bleibt trotzdem als
Fehler in der Konsole stehen und wird jeden künftigen Prüflauf stören,
der auf „keine Konsolenfehler" prüft.

---

### A-009 · Unter 4-facher CPU-Drosselung fällt die Startseite bei 1440 px auf 30 fps im schlechtesten Perzentil

| | |
|---|---|
| Priorität | P2 mittel |
| Seite | `/` (30 gedoppelte Bilder), `/coaching/` (20), `/defence/` (19) |
| Komponente | `.szene-wachstum` (20 Dauerschleifen), `kenBurns` + 4 × `photoLoop` auf `/` |
| Browser | Chromium headless, 4 Kerne, keine GPU |
| Bildschirm | 1440 × 900 |
| Status | FEHLGESCHLAGEN |

**Schritte zum Nachstellen**
1. Chromium, 1440 × 900, `Emulation.setCPUThrottlingRate { rate: 4 }`.
2. `/` in 4,5 s einmal ganz hinab und wieder hinauf scrollen.
3. `requestAnimationFrame`-Abstände auswerten.

**Erwartet** Flüssiges Scrollen, also durchgehend 16,7-ms-Bilder.

**Tatsächlich**

| Seite | fps Mittel | **fps 5-%-Perzentil** | Bilder > 33 ms | Bilder > 50 ms | längstes Bild |
|---|---|---|---|---|---|
| `/` | 52,5 | **30,0** | **30** von 238 | 0 | 50,0 ms |
| `/coaching/` | 55,1 | **30,0** | **20** | 1 | **66,7 ms** |
| `/defence/` | 55,3 | **30,0** | **19** | 0 | 50,0 ms |
| `/aktuelle-kurse/` | 58,0 | 59,5 | 8 | 0 | 50,0 ms |
| `/hrt/` | 57,6 | 59,5 | 11 | 0 | 33,4 ms |
| `/shop/` | 58,2 | 59,9 | 5 | 1 | 50,1 ms |
| `/raeume/` | 58,9 | 59,5 | 4 | 0 | 50,0 ms |
| `/ferienprogramm/` | 59,8 | 59,5 | 1 | 0 | 33,3 ms |
| `/ueber-uns/` | **60,0** | **59,9** | **0** | **0** | 16,8 ms |
| `/kontakt/` | **60,0** | **59,9** | **0** | **0** | 16,8 ms |

**Gemessen** `animation-fps.json`. Ohne Drosselung halten **alle zehn
Seiten** in beiden Größen 60 fps (höchstens 3 gedoppelte Bilder). Am
Handy (390 px) hält auch die 4-fache Drosselung 60 fps.

**Vermutete Ursache** Das Muster zeigt auf die Dauerschleifen: die drei
schlechtesten Werte gehören zu `/` und `/coaching/` (beide mit der
Wachstums-Szene, `/` zusätzlich mit `kenBurns` und vier `photoLoop`).
`/ueber-uns/` und `/kontakt/` tragen keine einzige Dauerschleife und
bleiben makellos — obwohl `/ueber-uns/` mit 5527 px länger ist als
`/coaching/` mit 2688 px. `/defence/` hat keine Szene, aber die
umfangreichsten `.reveal`-Staffeln der Seite.

**Einordnung** Kein Hänger: höchstens **ein** Bild über 50 ms je Lauf.
Spürbar ist eher die Häufung gedoppelter Bilder — 30 von 238 Bildern
sind 12,6 % der Scrollzeit bei halber Bildrate. Behebt man **A-005**
(`kenBurns`/`photoLoop` an die Sichtbarkeit hängen), fällt auf `/` der
größte Teil davon weg.

---

### A-010 · Drei Animationen ohne `animation-duration` — abweichend von allen anderen

| | |
|---|---|
| Priorität | P3 klein |
| Seite | `/hrt/` |
| Komponente | `.hrt-hero-film`, `.hrt-hero-grund`, `.hrt-hero-text`, `src/styles/seiten/hrt.css:160–154` |
| Browser | Chromium, WebKit |
| Bildschirm | beide |
| Status | HINWEIS |

**Gemessen** `document.getAnimations()` liefert für diese drei
`duration: "auto"`, für alle übrigen zwölf scroll-gebundenen
Animationen `duration: 1` (ms). Funktional richtig — `auto` füllt genau
den Zeitleistenbereich. Aber: `animation-duration: auto` ist der
Anfangswert erst aus CSS Animations Level 2. Ein Browser, der
`animation-timeline` kennt, aber noch den Level-1-Anfangswert `0s`
führt, ließe diese drei Animationen stumm ausfallen. Die übrigen zwölf
sind durch das ausdrückliche `1ms` dagegen abgesichert. Empfehlung:
`animation-duration: 1ms` auch hier setzen, der Einheitlichkeit und
der Absicherung wegen.

---

### A-011 · Tote Regeln: leere Medienblöcke und ein ungenutzter Keyframe

| | |
|---|---|
| Priorität | P3 klein |
| Seite | alle |
| Komponente | `src/styles/komponenten.css:1233–1237`, `:1206–1208` |
| Browser | — (statisch) |
| Status | HINWEIS |

```css
@media (min-width:1025px) and (prefers-reduced-motion:no-preference){
}
@keyframes ringeDreht{ to{ transform:rotate(360deg); } }
…
@media (prefers-reduced-motion:reduce){
}
```

Die sehr langsame Ringdrehung wurde entfernt, `@keyframes ringeDreht`
und zwei leere Medienblöcke sind stehen geblieben. `ringeDreht` wird
nirgends mehr zugewiesen (geprüft: `grep -rn ringeDreht src/` findet nur
die Definition). Kein Fehlverhalten, aber toter Ballast, der beim
nächsten Lesen Fragen aufwirft.

---

### A-012 · `behavior: 'smooth'` in der Abschnittsleiste — Grenzfall zu Verbot 13

| | |
|---|---|
| Priorität | P3 klein |
| Seite | `/hrt/` |
| Komponente | `src/scripts/bewegung.ts:353–356` |
| Browser | alle |
| Status | HINWEIS / *beurteilt* |

```js
leiste.scrollTo({ left: Math.max(0, ziel),
  behavior: weit || ruhigFrage.matches ? 'auto' : 'smooth' });
```

Verbot 13 nennt „künstliches weiches Scrollen". Hier wird **nicht die
Seite** weich gescrollt, sondern nur die waagerechte Abschnittsleiste,
damit der gerade gelesene Eintrag ins Sichtfeld rückt; bei großem Sprung
und bei reduzierter Bewegung wird hart gesprungen. Gemessen:
`scroll-behavior` am Dokument ist in allen drei Engines `auto`, es gibt
keine Bibliothek wie Lenis, kein `scrollTo({behavior:'smooth'})` auf
`window`, und `reset.css:2–5` dokumentiert ausdrücklich, dass
`scroll-behavior: smooth` entfernt wurde. *Beurteilt:* kein Verstoß,
aber der einzige Rest weichen Scrollens im Projekt — wenn der
Auftraggeber das Verbot streng liest, wäre `'auto'` die saubere Antwort.

---

## 4 · Belastung, Bildrate und Speicher

### 4.1 Bildrate beim Scrollen — gemessen

**Verfahren.** `requestAnimationFrame`-Zeitstempel über **4,5 s**
Scrolldauer je Lauf (gemessen 4500–4533 ms, 238–272 Bilder). Die Seite
wird dabei gleichmäßig einmal ganz hinab und wieder hinauf gefahren.
Aus den Abständen zweier Bilder errechnet: Mittelwert, das schlechteste
5-%-Perzentil der Bildrate (= 95-%-Perzentil der Bilddauer), die Zahl
der Bilder über 33 ms (gedoppelt) und über 50 ms. Drosselung über CDP
`Emulation.setCPUThrottlingRate`.

**Gerät und Umgebung — gilt für jede Zahl in dieser Tabelle:**
Chromium (Playwright 1.63), **headless, Linux-Container, 4 Kerne,
keine GPU**. Bildschirmgrößen 390 × 844 und 1440 × 900.
*Das ist kein Gerätewert.* Ein echtes Mittelklasse-Handy hat eine GPU,
aber weniger Rechenleistung; die Zahlen taugen zum **Vergleich der
Seiten untereinander** und zum Auffinden teurer Stellen, nicht als
Aussage über ein bestimmtes Telefon.

| Seite | 390 · 1× | 390 · 4× | 1440 · 1× | 1440 · 4× |
|---|---|---|---|---|
| `/` | 60 fps · p5 59,9 · >33 ms: 0 · >50 ms: 0 | 59,8 · p5 59,5 · >33: 1 · >50: 0 | 60 · p5 59,5 · >33: 0 · >50: 0 | **52,5 · p5 30,0 · >33: 30 · >50: 0** |
| `/hrt/` | 60 · p5 59,9 · >33: 0 · >50: 0 | 59,8 · p5 59,5 · >33: 1 · >50: 0 | 59,3 · p5 59,9 · >33: 3 · >50: 0 | 57,6 · p5 59,5 · >33: 11 · >50: 0 |
| `/ferienprogramm/` | 60 · p5 59,9 · >33: 0 · >50: 0 | 60 · p5 59,5 · >33: 0 · >50: 0 | 60 · p5 59,9 · >33: 0 · >50: 0 | 59,8 · p5 59,5 · >33: 1 · >50: 0 |
| `/defence/` | 60 · p5 59,9 · >33: 0 · >50: 0 | 59,6 · p5 59,5 · >33: 2 · >50: 0 | 60 · p5 59,9 · >33: 0 · >50: 0 | **55,3 · p5 30,0 · >33: 19 · >50: 0** |
| `/ueber-uns/` | 60 · p5 59,9 · >33: 0 · >50: 0 | 60 · p5 59,9 · >33: 0 · >50: 0 | 60 · p5 59,9 · >33: 0 · >50: 0 | 60 · p5 59,9 · >33: 0 · >50: 0 |
| `/raeume/` | 60 · p5 59,9 · >33: 0 · >50: 0 | 57,6 · p5 59,9 · >33: 5 · **>50: 1** | 60 · p5 59,5 · >33: 0 · >50: 0 | 58,9 · p5 59,5 · >33: 4 · >50: 0 |
| `/shop/` | 60 · p5 59,9 · >33: 0 · >50: 0 | 60 · p5 59,5 · >33: 0 · >50: 0 | 60 · p5 59,9 · >33: 0 · >50: 0 | 58,2 · p5 59,9 · >33: 5 · **>50: 1** |
| `/kontakt/` | 60 · p5 59,9 · >33: 0 · >50: 0 | 60 · p5 59,9 · >33: 0 · >50: 0 | 60 · p5 59,5 · >33: 0 · >50: 0 | 60 · p5 59,9 · >33: 0 · >50: 0 |
| `/coaching/` | 60 · p5 59,9 · >33: 0 · >50: 0 | 59,8 · p5 59,9 · >33: 1 · >50: 0 | 60 · p5 59,9 · >33: 0 · >50: 0 | **55,1 · p5 30,0 · >33: 20 · >50: 1** |
| `/aktuelle-kurse/` | 60 · p5 59,5 · >33: 0 · >50: 0 | 59,8 · p5 59,5 · >33: 1 · >50: 0 | 60 · p5 59,5 · >33: 0 · >50: 0 | 58,0 · p5 59,5 · >33: 8 · >50: 0 |

Der Median der Bilddauer liegt in **allen 40 Läufen** bei 16,7 ms. Die
längste Einzelbilddauer unter 4-facher Drosselung bei 1440 px:
`/coaching/` 66,7 ms, `/` 50,0 ms, `/defence/` 50,0 ms, `/raeume/`
50,0 ms, `/shop/` 50,1 ms, `/hrt/` 33,4 ms, `/ueber-uns/` und
`/kontakt/` 16,8 ms.

Scrollhöhen zum Einordnen (390 / 1440 px):
`/` 7108 / 4676 · `/hrt/` **22 615 / 16 244** · `/ferienprogramm/`
7613 / 5440 · `/defence/` 12 061 / 7873 · `/ueber-uns/` 7366 / 5527 ·
`/raeume/` 11 218 / 9143 · `/shop/` 13 700 / 9158 · `/kontakt/`
1789 / 745 · `/coaching/` 4441 / 2688 · `/aktuelle-kurse/` 8766 / 6316.

**Bewertung.**
* Ohne Drosselung: **60 fps auf allen zehn Seiten, beide Größen.**
  Einzige Ausnahme `/hrt/` bei 1440 px mit 3 gedoppelten Bildern von 272
  — das ist die längste Seite des Projekts (16 244 px) mit dem
  dreischichtigen Kopfbereich.
* Am Handy (390 px) hält auch die 4-fache Drosselung 60 fps: höchstens
  2 gedoppelte Bilder, nur `/raeume/` fällt mit 5 gedoppelten und einem
  Bild über 50 ms ab (dort läuft die Three.js-Szene).
* Teuer wird es nur bei **1440 px mit 4-facher Drosselung**, und dort
  nach einem klaren Muster: `/` (30 gedoppelte Bilder, p5 **30,0 fps**),
  `/coaching/` (20, p5 30,0), `/defence/` (19, p5 30,0). `/` und
  `/coaching/` tragen beide die Wachstums-Szene mit ihren
  20 Dauerschleifen; `/` zusätzlich `kenBurns` und vier `photoLoop`.
  `/aktuelle-kurse/`, die dritte Seite mit der Szene, liegt mit 8
  gedoppelten Bildern dazwischen. Siehe **A-009**.
* Kein einziger Lauf zeigt mehr als **ein** Bild über 50 ms. Es gibt
  also keine spürbaren Hänger, nur eine Häufung gedoppelter Bilder.

### 4.2 Speicher: zehn volle Scrollzyklen — kein Leck

**Verfahren.** Chromium mit `--enable-precise-memory-info`. Vor dem Lauf
`HeapProfiler.collectGarbage` über CDP, dann zehnmal die ganze Seite
hinab und wieder hinauf, nach jedem Zyklus `usedJSHeapSize` lesen, am
Ende erneut Garbage Collection und messen. Parallel gezählt über
gepatchte Globals (`addInitScript`): offene `IntersectionObserver`,
`ResizeObserver`, schwebende `requestAnimationFrame`-Rückrufe und die
Bilanz aus `addEventListener` minus `removeEventListener`.

| Seite (390 × 844) | Heap vorher | Heap nachher | Wachstum | IO | RO | rAF | Hörer |
|---|---|---|---|---|---|---|---|
| `/hrt/` | 781 195 B | 915 941 B | +134 746 B (+17,2 %) | 3 → 3 | 1 → 1 | 0 → 0 | 52 → 52 |
| `/ferienprogramm/` | 854 016 B | 979 872 B | +125 856 B (+14,7 %) | 3 → **1** | 1 → 1 | 0 → 0 | 51 → **45** |
| `/` | 751 464 B | 883 168 B | +131 704 B (+17,5 %) | 3 → **2** | 1 → 1 | 0 → 0 | 83 → **77** |

**Wächst der Heap monoton? Nein.** Der Verlauf je Zyklus zeigt das
erwartete Sägezahnmuster — Anstieg, dann Einsammeln:

* `/hrt/`: 1 059 479 · 1 196 035 · 1 333 475 · 1 469 651 · 1 605 675 ·
  1 741 875 · **933 483** · 1 068 883 · 1 204 919 · 1 339 331
* `/`: 1 022 502 · 1 155 790 · 1 289 070 · 1 421 090 · **924 950** ·
  1 078 402 · 1 209 158 · 1 339 894 · 1 472 254 · **967 606**
* `/ferienprogramm/`: 1 123 010 · 1 253 618 · 1 385 514 · 1 516 150 ·
  1 647 810 · 1 799 510 · 1 928 958 · **1 292 078** · 1 423 838 · 1 553 578

Nach erzwungener Garbage Collection bleiben 125–135 kB über einem
Grundbedarf von 0,75–0,85 MB. Das ist kein wachsender Rest: die Zahl
ist nach zehn Zyklen dieselbe Größenordnung wie nach einem, und die
Zähler sprechen dieselbe Sprache.

**Die Zähler sind der eigentliche Beweis.** Nirgends steigt etwas:
`requestAnimationFrame` steht in allen drei Läufen vor **und** nach den
Zyklen auf **0** schwebenden Rückrufen — es gibt also keine
weiterlaufende rAF-Schleife. Die Zahl der offenen
`IntersectionObserver` und der Ereignis-Hörer **sinkt** sogar: auf `/`
von 83 auf 77 Hörern und von 3 auf 2 Beobachtern, auf
`/ferienprogramm/` von 51 auf 45 und von 3 auf 1. Das ist genau das
Verhalten, das `aufraeumen()` in `src/scripts/bewegung.ts:245–253`
verspricht: eine durchgescrollte Seite hängt ihre Scroll-, Toggle-,
Sichtbarkeits- und `pageshow`-Hörer wieder aus und trennt den
Beobachter. **Gemessen bestätigt. Kein reproduzierbares Speicherleck.**

### 4.3 Pausieren Animationen außerhalb des Bildes und im versteckten Tab?

**Verfahren.** `/` und `/coaching/` bei 390 × 844. Gezählt werden die
`falter*`-Animationen über `document.getAnimations()` und alle
Animationen mit `iterations === Infinity`, die auf `running` stehen.

| Zustand | `.im-bild` | `falter`-Animationen | laufende Dauerschleifen auf `/` |
|---|---|---|---|
| Szene im Bild | 1 | **20** (5 × Zug, 5 × Pendel, 10 × Schlag) | `kenBurns` + 20 Falter |
| ganz unten, Szene weit außerhalb | 0 | **0** | **`kenBurns`** |
| Tab versteckt | 0 | **0** | **`kenBurns`** |

**Die Wachstums-Szene pausiert mustergültig.** Außerhalb des Bildes und
im versteckten Tab sind die 20 Animationen nicht etwa angehalten,
sondern **gar nicht mehr vorhanden** — die CSS-Regel
`html.bewegt .im-bild …` greift ohne die Klasse nicht mehr, der Browser
baut die Animationen ab. Auf `/coaching/` bleibt dann **keine einzige**
Dauerschleife übrig.

Auf `/` bleibt `kenBurns` übrig — auch tief unten auf der Seite und im
versteckten Tab. Das ist **A-005**.

Zu den scroll-gebundenen Animationen: `document.getAnimations()` meldet
sie dauerhaft als `running`, auch wenn sie weit außerhalb des Bildes
liegen (gemessen auf `/ueber-uns/`: `chronikLinieHoch`, `chronikRing`).
Das ist dem Verfahren eigen — eine an eine Zeitleiste gebundene
Animation wird nur beim Fortschreiten der Zeitleiste neu bewertet und
kostet ohne Scrollbewegung keine Bildzeit. **Kein Befund.**

### 4.4 Wechsel zwischen `/raeume/` und `/` — NICHT GETESTET

**Grund:** Die Hauptsitzung hat `src/components/grafik/Haus.astro` um
10:36 Uhr um eine weitere Startbedingung ergänzt und `dist/` um 10:45
neu gebaut. Im gebauten Tor steht jetzt (aus
`dist/gebaut/Haus.astro_…DyJUKCJA.js`):

```js
typeof navigator.hardwareConcurrency === 'number'
  && navigator.hardwareConcurrency > 0
  && navigator.hardwareConcurrency <= 4
```

Dieser Container meldet `hardwareConcurrency: 4` (`nproc` = 4). Die
Bedingung „schwaches Gerät" trifft damit zu und die Three.js-Szene
startet hier **gar nicht mehr**. Gemessen und belegt:

* Alle übrigen Tore offen: `webgl2: true`, `deviceMemory: 16`,
  `saveData: false`, `requestIdleCallback: true`, `[data-haus]`
  vorhanden, `[data-haus-buehne]` vorhanden, `data-raeume` gefüllt.
* Nach 9 s: `canvas: 0`, `.haus-leinwand: 0`, `[data-haus-bereit]: 0`.
* Keine Konsolenmeldung, kein `pageerror`, keine fehlgeschlagene
  Anfrage, kein HTTP-Fehler.
* Netzwerkmitschnitt: angefordert wurden nur
  `Haus.astro_…DyJUKCJA.js`, `script.js`, `interaktiv.js`,
  `formular.js`, `Grundlayout…js`. **`haus.cCacw0qh.js`,
  `three.module.DL7lddbi.js` und `gsap.BB-jB0zI.js` werden nie
  angefordert.**
* `requestIdleCallback` wird nie aufgerufen (eigens instrumentiert:
  `window.__ric` bleibt leer).

Es ist also **kein Fehler**, sondern die beabsichtigte neue Abschaltung.
Ich kann deshalb weder WebGL-Kontextfreigabe noch Speicherwachstum über
zehn Seitenwechsel messen. Eine frühere Messung dazu liegt vor, aber
gegen den **vorherigen** Stand: `messwerte/webgl-navigationsleck*.json`
(09:58–10:14 Uhr), vor der Änderung.

Eine Messung ohne die Szene habe ich trotzdem gemacht, damit der
Seitenwechsel selbst abgedeckt ist: zehnmal `/` ↔ `/raeume/`,
Heap 1 008 948 B → 1 031 099 B, also **+22 151 B (+2,2 %)**;
`canvas: 0 → 0`, Beobachter 2 → 2, Hörer 53 → 53. Der reine
Seitenwechsel leckt nicht.

*Beurteilt, nicht gemessen:* Die neue Schwelle `hardwareConcurrency ≤ 4`
greift weiter, als sie vielleicht soll. Vier Kerne melden nicht nur
schwache Geräte, sondern auch ältere Notebooks und jeder Browser, der
den Wert aus Datenschutzgründen deckelt (Safari meldet höchstens 8,
Tor-artige Einstellungen melden 2). Das ist eine Entscheidung der
Hauptsitzung und kein Befund von mir — ich halte nur fest, dass die
Szene dadurch auf mehr Geräten ausfällt, als die Begründung „schwaches
Gerät" nahelegt, und dass die Zeichnung als Ersatz nachweislich
einspringt.

---

## 5 · Scrollverhalten

### 5.1 Scroll-Hijacking und künstliches weiches Scrollen — sauber

Gesucht und gemessen:

| Gesucht | Ergebnis |
|---|---|
| `scroll-behavior: smooth` in CSS | **nirgends.** `getComputedStyle(html).scrollBehavior` ist in Chromium, Firefox und WebKit `auto`. `reset.css:2–5` hält ausdrücklich fest, dass es in Runde 16 B3 entfernt wurde |
| `window.scrollTo({behavior:'smooth'})` | **nirgends.** Der einzige Treffer ist `interaktiv.js:139` → `window.scrollTo(0, 0)` ohne `behavior`, also hart |
| Lenis, Locomotive, GSAP ScrollSmoother | **nirgends** (`grep -rn 'Lenis\|lenis\|locomotive' src/ public/`: kein Treffer) |
| `wheel`-/`touchmove`-Abfangen | **nirgends.** Kein `preventDefault` auf Scroll-Ereignissen; alle Scroll-Hörer sind `{ passive: true }` |
| Einziger Rest weichen Scrollens | `bewegung.ts:353–356`, nur die **waagerechte Abschnittsleiste**, nicht die Seite → **A-012** |

`scroll-padding-top` ist richtig gestaffelt und passt sich der Zahl der
Leisten an (gemessen): **96 px** als Grundwert (`komponenten.css:1467`),
**153 px** auf Seiten mit `.abschnitte` (`grafik.css` → `calc(var(--kopfhoehe) + 76px)`),
**171 px** auf `/shop/`.

### 5.2 Angeheftete Elemente — wie viel Bildschirm nehmen sie weg

**Verfahren.** Bei 45 % der Scrollhöhe alle Elemente mit
`position: sticky|fixed` einsammeln, nach Oberkante sortieren und die
Kette derer bilden, die tatsächlich oben aufeinander kleben. Gemessen
in Chromium.

| Seite | 320 × 568 | 390 × 844 | **844 × 390 (Querformat)** |
|---|---|---|---|
| `/`, `/ferienprogramm/`, `/raeume/` | 77 px = 13,6 % | 77 px = 9,1 % | 77 px = **19,7 %** |
| `/hrt/`, `/defence/` | 142 px = 25,0 % | 142 px = 16,8 % | 142 px = **36,4 %** |
| `/shop/` | 155 px = 27,3 % | 155 px = 18,4 % | 155 px = **39,7 %** |

Der Stapel besteht aus:
`header.site-header` 77 px (`z-index: 50`) + `div.fortschritt` 3 px
(`position: fixed`, `z-index: 70`, liegt **über** dem Kopf, nimmt keinen
eigenen Platz) + je nach Seite `nav.abschnitte` 65 px (`z-index: 40`,
klebt bei `top: 77px`) oder `nav.shop-catnav` 78 px (`z-index: 40`).

Die `<th>`-Elemente der Shop-Tabelle sind ebenfalls `sticky`
(`shop.css:135`, `left: 0`, `z-index: 1`) — das ist waagerechtes
Festhalten der ersten Tabellenspalte und nimmt keine Bildschirmhöhe weg.

**Befund: A-007.**

### 5.3 Ankerpositionen — 72 von 72 landen frei sichtbar

**Verfahren.** Nicht nur Rechteckvergleich, sondern echter
Verdeckungstest: an der Oberkante des Ziels **und** an der ersten
Textzeile darin wird `document.elementFromPoint()` befragt. Liegt dort
das Ziel selbst (oder ein Kind davon) obenauf, ist der Anker frei.

Gezählt wurden zuerst **alle** Ankerlinks im gebauten Stand: 475 mal
`href="#…"`, davon 354 Verweise auf das SVG-Symbolblatt (`#i-cart`,
`#i-chevron`, …), die keine Navigation sind. Es bleiben **121 echte
Ankerlinks** über 15 Seiten. (Der Auftrag nannte 156; der Unterschied
dürfte aus einer anderen Zählweise der Sprite-Verweise stammen.)

Geprüft wurde eine Stichprobe von **24 Ankern** über 11 Seiten in
**drei** Bildschirmgrößen = **72 Prüfungen**:

| Seite | Anker | 390 × 844 | 844 × 390 quer | 1440 × 900 |
|---|---|---|---|---|
| `/hrt/` | `#inhalt`, `#modell`, `#distanzen`, `#auswahl`, `#online`, `#beratung` | frei, Ziel bei 77/153 px, Text ab 189–245 px | frei | frei |
| `/shop/` | `#inhalt`, `#ausruestung`, `#bekleidung`, `#freizeit` | frei, Ziel bei 171 px | frei | frei |
| `/defence/` | `#inhalt`, `#erwachsene`, `#wahl` | frei | frei | frei |
| `/ferienprogramm/` | `#angebote`, `#anmeldung` | frei, Ziel bei 96 px | frei | frei |
| `/raeume/` | `#baumhaus`, `#coachingraum`, `#anfrage`, `#grosser-kursraum` | frei | frei | frei |
| `/nextlevel/` | `#angebot`, `#gewaltdynamik` | frei | frei | frei |
| `/aktuelle-kurse/` | `#fachkraft` | frei | frei | frei |
| `/datenschutz/` | `#m3` | frei | frei | frei |
| `/kontakt/` | `#inhalt` | frei | frei | frei |

**Ergebnis: 72 von 72 frei sichtbar, kein Ziel unter einer Leiste.**
Das `scroll-padding-top` greift in jedem Fall: auf `/hrt/` und
`/defence/` landen die Ziele bei 153 px, also 11 px unter der
Unterkante des Leistenstapels (142 px); auf `/shop/` bei 171 px, also
16 px unter 155 px; auf Seiten ohne zweite Leiste bei 96 px, 19 px
unter 77 px.

Ein zweiter, gröberer Durchgang über eine andere Stichprobe von
21 Ankern (`animation-scrollen.json`) meldete 18 vermeintliche Treffer —
alle am Anker `#oben`, dem Sprungziel der Schaltfläche „Zurück nach
oben". Dort steht das Ziel bei `y = 0`, und darüber liegt der 3 px hohe
Lesefortschrittsstrich. **Das ist kein Befund:** `#oben` zeigt auf den
Seitenanfang, und 3 px Haarstrich verdecken keinen Inhalt.

### 5.4 View Transitions — Seitenwechsel und Browser-Zurück

`src/styles/global.css:30` setzt `@view-transition { navigation: auto; }`,
`:32–36` schaltet die Übergänge bei reduzierter Bewegung ab.

Gemessen in allen drei Engines bei 1440 × 900: Regel wird gefunden
(`regel: true`), `document.startViewTransition` vorhanden
(`api: true`). Navigation `/` → `/hrt/` → zurück → vorwärts:

| Engine | vor | zurück | vorwärts | Konsolenfehler |
|---|---|---|---|---|
| Chromium | Titel + `h1` korrekt | Titel + `h1` korrekt, `scrollY = 0`, `html.bewegt` gesetzt, **0 versteckte Elemente** | Ziel korrekt | **1**, siehe A-008 |
| Firefox | korrekt | korrekt, 0 versteckte Elemente | korrekt | keiner |
| WebKit | korrekt | korrekt, 0 versteckte Elemente | korrekt | keiner |

Nach dem Browser-Zurück ist die Seite in allen drei Engines vollständig:
`html.bewegt` ist gesetzt, kein Element bleibt ausgeblendet hängen. Die
Rückkehr aus dem BFCache ist in `bewegung.ts:232–234` eigens behandelt
(`pageshow` mit `e.persisted`), und der Hörer bleibt anders als früher
bestehen, solange die Merkliste nicht leer ist — zweimaliges Zurückgehen
wirkt also auch.

Beim Schritt „vorwärts" meldet der Detektor in allen drei Engines ein
Element: `button.film-halt` („Film anhalten") mit 182–194 px Versatz.
Das ist **kein Befund**, sondern eine Grenze meines Messverfahrens: der
Knopf steckt in `.hrt-hero-film`, und diese Ebene ist mit
`translate: 0 -50%` **mittig gesetzt**, nicht bewegt. Mein Detektor kann
Zentrierungs-Translate nicht von Bewegungs-Translate unterscheiden.
Der Knopf selbst trägt keine Verschiebung (`hrt.css:111–117`:
nur `transition` auf `border-color` und `background`).

---

## 6 · Nachprüfung gegen den Neubau von 10:45 Uhr

Weil die Hauptsitzung mitten in der Prüfung Korrekturen eingespielt und
`dist/` neu gebaut hat, habe ich die Kernpunkte gegen den neuen Stand
wiederholt: **12 Seiten × 2 Bildschirmgrößen × 3 Engines = 72
Prüfungen**, jede mit vier Durchgängen (schnelles Scrollen in drei
Sprüngen, ruckartiges Scrollen über zehn Wechsel, reduzierte Bewegung an
drei Positionen, abgewiesene `*.js` an drei Positionen).

Geprüfte Seiten: `/`, `/hrt/`, `/defence/`, `/ferienprogramm/`,
`/ueber-uns/`, `/raeume/`, `/shop/`, `/kontakt/`, `/coaching/`,
`/aktuelle-kurse/`, `/nextlevel/`, `/datenschutz/`.

| Durchgang | verdeckte Textelemente | waagerechter Überlauf | JavaScript-Fehler |
|---|---|---|---|
| schnelles Scrollen | **0** | **0** | 0 |
| ruckartiges Scrollen | **0** | **0** | 0 |
| reduzierte Bewegung | **0** | — | **0** |
| ohne JavaScript | **0** | **0** | — |

Ohne JavaScript bleibt `html.bewegt` in **allen 72 Prüfungen** ungesetzt.

Restanimationen unter reduzierter Bewegung, über die 72 Prüfungen:
**52 ×** keine einzige; **3 ×** `bandRand` (Chromium und WebKit auf
`/hrt/`) — das ist **A-003**, gegen den neuen Stand bestätigt;
**6 ×** `CSSTransition` in Firefox, durch `reset.css:9` auf 0,001 ms
gekürzt und damit wirkungslos.

Eine einzelne Meldung blieb übrig: `webkit 390 /shop/` meldete einmal
`Failed to load resource: 404`. **Nicht reproduzierbar** — ein gezielter
Nachlauf mit vollständigem Antwortmitschnitt in WebKit und Chromium
fand auf `/shop/` keine einzige Antwort ≥ 400. Vermutlich hat der
Testserver während des Neubaus von `dist/` kurz eine Datei nicht
ausgeliefert. Kein Befund.

**Ergebnis: Alle Befunde dieses Berichts bestehen gegen den Stand von
10:45 Uhr weiter, und es ist kein neuer hinzugekommen.** Die
Zeilenangaben wurden auf den aktuellen Quellstand nachgeführt.
(`animation-nachpruefung.json`)

### 6.1 Zweiter Neubau um 11:13 Uhr

`dist/gebaut/Grundlayout.*.css` wurde um 11:13 Uhr erneut gebaut. Die
beiden tragenden Befunde habe ich daraufhin ein drittes Mal gemessen,
in allen drei Engines bei 1440 × 900 — unverändert:

| | Chromium | Firefox | WebKit |
|---|---|---|---|
| **A-001** `.chronik-punkt::before` | `chronikLinieHoch`, 0,001 s, Linie 1 × 365,3 px, `origin 0px 0.5px` | `chronikLinieQuer`, **0 s** (wirkungslos) | `chronikLinieHoch`, 0,001 s |
| **A-002** die fünf `.distanzen-ring` | `1/2px` · `1/2px` · `1/2px` · `1/2px` · `1/2px` | **`0.28/1px`** fünfmal | `1/2px` fünfmal |

Beide Befunde gelten also auch für den Stand von 11:13 Uhr.

---

## 7 · Geprüft und ausdrücklich in Ordnung

Damit die Hauptsitzung weiß, was sie **nicht** anfassen muss:

1. **Rückfall ohne scroll-gebundene Zeitleisten.** Zwölf Animationen
   fallen in Firefox ersatzlos aus. Für zehn davon ist der Ruhezustand
   gemessen vollständig: `chronik-ring` `opacity 1`, `kompass-bogen`
   `stroke-dashoffset 0` (alle sechs Bögen gezeichnet),
   `eskalation-satz` `opacity 1 / transform none`,
   `eskalation-gegenueber` `translateX(-150px)` (also bereits nah),
   `eskalation-linie` `scaleX(.34)` in Kupfer, `jahresband-balken`
   `transform none / opacity 1`, `hrt-hero-film|grund|text` auf ihrer
   Ruhelage mit `opacity 1`. **Nirgends bleibt Inhalt unsichtbar.**
   Die beiden Ausnahmen sind A-002 (blass statt gefüllt) und A-003
   (Verlauf bleibt stehen) — beide ohne Inhaltsverlust.
2. **Ohne JavaScript ist alles da.** Auf 16 Seiten-/Größen-Kombinationen
   mit abgewiesenen `*.js`: `html.bewegt` bleibt `false`, damit greift
   keine einzige `[data-aus]`-Regel, und der Detektor findet **0**
   verdeckte Textelemente — oben, bei 30 %, 60 % und 95 % der Höhe.
   Kein waagerechter Überlauf.
3. **Reduzierte Bewegung.** Dreifach abgesichert: global über
   `reset.css:8–10`, je Komponente über eigene `reduce`-Blöcke
   (`home.css:161`, `hrt.css:535`, `komponenten.css:353`, `:1470`,
   `ferien.css:163`, `shop.css:258`, `raeume.css:92`, `:111`,
   `global.css:32`), und im Skript über
   `bewegung.ts:408` (gar nicht erst starten) plus `:239–243`
   (mitten im Betrieb umgeschaltet → alles sofort fertig). Gemessen:
   0 verdeckte Elemente, eine einzige Restanimation (A-003).
4. **Anhalten mitten in der Animation.** 3 s Ruhe auf 42 % der
   Scrollhöhe, 8 Seiten × 2 Größen × 3 Engines: **nichts bleibt halb
   sichtbar stecken.** Das ist bei scroll-gebundenen Animationen auch
   bauartbedingt so — sie haben keinen eigenen Zeitlauf, der auf halber
   Strecke anhalten könnte.
5. **Rückwärts und wieder vorwärts.** Nach `scrollTo(0,0)` und erneutem
   Hinabscrollen laufen alle Animationen korrekt noch einmal. Keine
   „verbrauchten" Zustände, weil die Einblendungen einmalig sind
   (`data-aus` wird entfernt und nicht neu gesetzt) und die
   scroll-gebundenen rein positionsabhängig sind.
6. **Scroll-Restoration nach Reload.** 48 von 48 Messungen: Abweichung
   0 px, keine Nachblendung.
7. **Ankerpositionen.** 72 von 72 Prüfungen mit echtem
   Verdeckungstest: frei sichtbar.
8. **Kein Scroll-Hijacking, kein künstliches weiches Seitenscrollen.**
   `scroll-behavior` ist überall `auto`, keine Scroll-Bibliothek, alle
   Scroll-Hörer `{ passive: true }`, kein `preventDefault`.
9. **Kein Speicherleck.** Sägezahn statt Monotonie, `requestAnimationFrame`
   0 → 0, Beobachter und Hörer nehmen **ab**.
10. **Die Wachstums-Szene pausiert richtig** — außerhalb des Bildes und
    im versteckten Tab verschwinden alle 20 Animationen vollständig.
    Einzig die Rückkehr ist fehlerhaft (A-006).
11. **Bedingte `@keyframes` funktionieren.** `hrt.css:522` definiert
    `hrtGrundWeg` innerhalb `@media (max-width:900px)` neu. Gemessen bei
    390 px in Chromium: `translate: -50% -39,4%`, also die **mobile**
    Fassung; bei 1440 px: `translate: 0 -28,5%`, also die Grundfassung.
    Der Trick greift in Chromium und WebKit wie beabsichtigt.
12. **Keine Zählanimation** (Verbot 8). `.zahl b` trägt nur
    `font-variant-numeric: tabular-nums`, keine Animation; der
    Kommentar „Zaehlwerke" in `komponenten.css:1356–1359` ist ein
    Überbleibsel ohne Code dahinter.
13. **Kein Parallax auf Fotos, keine Partikel, keine Cursor-Effekte,
    keine Ladeanimation** (Verbot 13). Die einzige mehrschichtige
    Bewegung ist der `/hrt/`-Kopfbereich, und das sind Zeichnung,
    Film und Text — kein Foto. `will-change: transform` auf
    `.hero-home .photo-loop` (`home.css:159`) ist nur eine
    Optimierungsangabe, ohne Parallaxbewegung dahinter.
14. **Keine JavaScript-Fehler.** Über alle Szenarien, Seiten, Größen
    und Engines: kein einziger `pageerror`. Die einzige Konsolenmeldung
    ist A-008.
15. **Kein waagerechter Überlauf** in irgendeinem der Szenarien, auch
    nicht beim Ändern der Fenstergröße mitten in der Animation.

---

## 8 · Was nicht geprüft wurde

| Punkt | Grund |
|---|---|
| Three.js-Speicher und WebGL-Kontextfreigabe über 10 Seitenwechsel | Die Szene startet in diesem Container seit dem Neubau nicht mehr — neues Tor `hardwareConcurrency <= 4`, `nproc` = 4. Belegt in 4.4. Frühere Messung gegen den **alten** Stand: `messwerte/webgl-navigationsleck*.json` |
| Bildrate auf echter Hardware | Headless-Chromium ohne GPU, 4 Kerne. Die Zahlen vergleichen Seiten, sie beschreiben kein Gerät |
| Bildrate in Firefox und WebKit | `Emulation.setCPUThrottlingRate` gibt es nur über CDP, also nur in Chromium. Für Firefox und WebKit wurde stattdessen der Zustand nach jedem Scrollmuster geprüft (Abschnitt 2) |
| Echte Wischgesten auf einem Touchgerät | Playwright erzeugt Scrollpositionen, keine Fingerbewegung mit Schwung. Trägheitsscrollen und Überziehen am Rand sind damit nicht abgedeckt |
| `*.pages.dev`-Vorschau | Vom Netz dieser Umgebung gesperrt (bekannter Punkt) |
| Firefox mit WebGL | Kein WebGL2 im Container. Dadurch ist aber belegt, dass die Ersatzzeichnung einspringt (`opacity 1`) |
| Animationen in Safari auf echtem iOS | Nur WebKit über Playwright verfügbar; das ist nicht dieselbe Fassung wie Safari auf einem iPhone |

---

## 9 · Umfang der Messungen in Zahlen

| | |
|---|---|
| Animationen im Inventar | **25 benannte CSS-Animationen** (15 scroll-gebunden, 5 einmalig beim Laden, 5 Dauerschleifen) + **60** `transition`-Deklarationen + **12** JS-gesteuerte Mechaniken |
| Browser-Engines | 3 (Chromium, Firefox, WebKit) |
| Bildschirmgrößen | 390 × 844, 1440 × 900, 320 × 568, 844 × 390 (quer), 1024 × 800 |
| Szenarien je Seite | 12 |
| Zustandsprüfungen Abschnitt 2 | 8 Seiten × 2 Größen × 3 Engines × 12 Szenarien |
| Nachprüfung Abschnitt 6 | 12 Seiten × 2 Größen × 3 Engines × 4 Durchgänge = **288** Einzelprüfungen |
| Bildratenläufe | 40 (10 Seiten × 2 Größen × 2 Drosselstufen), je 4,5 s, 238–272 Bilder |
| Speicherzyklen | 3 Seiten × 10 volle Hoch-/Runter-Zyklen + 10 Seitenwechsel |
| Ankerprüfungen | 121 echte Ankerlinks gezählt, 24 × 3 Größen = 72 mit Verdeckungstest geprüft |
| Haftbereichsmessungen | 6 Seiten × 3 Größen = 18 |
| Rückfallvergleiche (`@supports`) | 21 Ziele × 2 Größen × 3 Engines = 126 |

---

Zusammenfassung: 12 Befunde (P0: 0, P1: 0, P2: 7, P3: 5). Geprüft:
vollständiges Inventar aller 25 benannten CSS-Animationen, 60
`transition`-Deklarationen und 12 JS-Mechaniken aus dem Quelltext und zur
Laufzeit über `document.getAnimations()` in allen drei Engines; die
Rückfälle hinter `@supports (animation-timeline: …)` in Firefox, das
keine davon unterstützt; zwölf Scrollszenarien (sehr langsam 20 px/40 ms,
sehr schnell, ruckartig, Richtungswechsel, Anhalten mit 3 s Ruhe,
rückwärts und erneut vorwärts, Ankersprung mitten hinein, Reload mitten
auf der Seite, Tabwechsel, Fenstergröße ändern, ohne JavaScript,
reduzierte Bewegung) mit harter Zustandsprüfung aller Textelemente
nach jedem Schritt; Bildraten mit und ohne 4-fache CPU-Drosselung;
Speicher über zehn volle Scrollzyklen mit gezählten Beobachtern, Hörern
und rAF-Schleifen; Pausieren außerhalb des Bildes und im versteckten
Tab; Scroll-Hijacking, Haftbereiche in vier Größen inklusive Querformat,
Ankerpositionen mit echtem Verdeckungstest und View Transitions samt
Browser-Zurück in allen drei Engines; dazu eine vollständige
Nachprüfung der Kernpunkte gegen den Neubau von 10:45 Uhr.
Nicht geprüft: Three.js-Speicher und WebGL-Kontextfreigabe über zehn
Seitenwechsel, weil die Szene seit dem Neubau in diesem Container am Tor
`hardwareConcurrency <= 4` scheitert (4 Kerne) — belegt in 4.4, frühere
Messung gegen den alten Stand in `messwerte/webgl-navigationsleck*.json`;
Bildraten auf echter Hardware und in Firefox/WebKit, weil headless ohne
GPU gemessen wurde und CPU-Drosselung nur über CDP in Chromium geht;
echte Wischgesten mit Trägheitsscrollen, weil Playwright Scrollpositionen
setzt statt Finger zu bewegen; Safari auf echtem iOS; die
`*.pages.dev`-Vorschau, weil vom Netz dieser Umgebung gesperrt.
