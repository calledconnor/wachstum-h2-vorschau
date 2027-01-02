# R3 · Bewegung und WebGL — unabhängige Nachprüfung

Abschnitte 8 („Animationen und Bewegung") und 12 („Shader, WebGL und
Three.js") des Abschlussauftrags, dritte Runde, unabhängig von den
Berichten `ANIMATIONS-AUDIT.md` (Runde 1, Abschnitt 8) und
`WEBGL-AUDIT.md` (Runde 1, Abschnitt 12).

Auftrag war ausdrücklich, diesen beiden Berichten nichts zu glauben,
sondern jede Aussage selbst nachzustellen. Wo ich einen Befund der
ersten Runde widerlege, steht das hier mit der Gegenmessung.

**Keine Projektdatei wurde verändert.** Diese Datei ist die einzige, die
ich angelegt habe. Alle Messskripte liegen außerhalb des Projekts unter
`/tmp/claude-0/-home-user-wachstum-h2-vorschau/b119f435-1a56-521d-95ba-73cd5a16c167/scratchpad/r3/`.

---

## 0 · Stand, Werkzeug, Methode

### 0.1 Gegenstand

Gemessen wurde gegen `dist/` auf `http://127.0.0.1:8097`
(`werkzeuge/mess-server.py`, liefert gzip wie Cloudflare), Zweig
`claude/relaxed-euler-00lcsx`, Commit **2550b3b**.

Die Hauptsitzung hat während meiner Messung zweimal neu gebaut (17:23
und 02:37 Uhr). Ich habe danach die Prüfsummen aller Bündel verglichen:
**sämtliche JS- und CSS-Dateien in `dist/gebaut/` sind byteidentisch
geblieben**, geändert hat sich nur HTML (Rechtstexte). Beispiele:
`haus.DBzdPL5z.js` = `b49809c4273d9466f0dc45b8c09b7d86`,
`three.module.DL7lddbi.js` = `b402d3ae4e305f0d72f5d113ff9ca7e3`,
`Grundlayout.BsTRbx2-.css` = `18828473488b6b588c45619fb5b54c75`.
Keine Messung musste deshalb wiederholt werden.

Playwright 1.63, alle drei Engines headless: Chromium (SwiftShader),
Firefox, WebKit. Breiten 1440 × 900 und 390 × 844, für die Rückfallebene
zusätzlich 800, 899, 900, 1024 und 1200 px. Container mit `nproc` = 4.

### 0.2 Zwei Werkzeugfallen, die ich selbst getreten habe

Das Briefing verlangt, jedes Werkzeug zuerst gegen einen von Hand
bekannten Fall zu prüfen. Das hat sich zweimal ausgezahlt:

**Falle 1 — `werkzeuge/pfade-finden.cjs` startet für *jede* Engine
Chrome.** `browserOptionen()` setzt `executablePath` auf
`CHROME_PATH` beziehungsweise `/opt/pw-browsers/chromium`, unabhängig
davon, welche Engine gestartet wird. Mein erster Firefox-Lauf lief
180 Sekunden in einen Zeitfehler; das Startprotokoll zeigte
`/usr/bin/google-chrome -no-remote -headless -profile … -juggler-pipe`
— also Chromes Programmdatei mit Firefox-Argumenten. Firefox 1543 und
WebKit 2359 sind unter `/opt/pw-browsers` installiert und funktionieren,
wenn man die Optionen weglässt (`werkzeuge/browsermatrix.cjs:50` macht
das korrekt, `pfade-finden.cjs` nicht). **Wer `browserOptionen()` für
Firefox oder WebKit benutzt, misst Chromium und hält es für Firefox.**
Das ist kein Befund an der Website, aber eine Fehlerquelle für jede
künftige Messung in diesem Projekt.

**Falle 2 — mein eigener Reihenlauf hat WebKit falsch gemeldet.** Mein
Skript `a1` besucht 29 Seiten nacheinander in *einem* Tab und liest
danach `document.getAnimations()`. Für WebKit auf `/hrt/` ergab das
`[]` — keine laufende Animation. Eine gezielte Wiederholung mit je
frischem Kontext (`a6`, 3 von 3 Läufen, zwei Messpunkte je Lauf) ergab
`[{"n":"bandRand","z":"running"}]`. Die Listenmessung in einem
durchlaufenden Tab ist für WebKit also unbrauchbar; verlässlich sind
nur die Einzelmessungen `a4`, `a5`, `a6`. Die Treffer des
Deckkraft-Detektors sind davon nicht betroffen, die lesen berechnete
Stile und keine Animationsobjekte.

### 0.3 Der Detektor, von Hand geprüft

Der Detektor sucht Textelemente mit effektiver Deckkraft < 0,9,
versteckter Sichtbarkeit oder einem Versatz > 12 px. Bevor ich ihm etwas
geglaubt habe, habe ich ihn gegen eine selbst geschriebene Seite mit
zwölf bekannten Fällen laufen lassen. Er meldet genau die sechs, die er
melden soll (`opacity:.5` → 0,5; zwei verschachtelte `.5` → 0,25;
`visibility:hidden` am Vorfahren; `translateY(30px)` → Versatz 30;
`translate:0 40px` → Versatz 40; `.3` in einem nicht
ausgenommenen Behälter) und **keinen** der sechs, die er nicht melden
soll (Deckkraft 1; Deckkraft 0,95; 10 px Versatz; `display:none`;
ausgenommene `.lupe`; Element außerhalb des Dokuments).

---

## 1 · Teil A — Das Animationsinventar

### 1.1 Bestand

In `src/styles/` stehen **26 `@keyframes`**, davon sind **25 zugewiesen**
und eines (`ringeDreht`, `komponenten.css:1257`) tot. Zur Laufzeit
bestätigt: Chromium und WebKit führen über alle Seiten **25 benannte
Animationen**, Firefox **10**.

| Name | Keyframes | Zuweisung |
|---|---|---|
| `bandAuf` | grafik.css:1049 | grafik.css:1035 |
| `bandAufHoch` | grafik.css:1050 | grafik.css:1045 |
| `bandRand` | grafik.css:485 | grafik.css:477 |
| `chronikLinieHoch` | grafik.css:373 | grafik.css:334 |
| `chronikLinieQuer` | grafik.css:374 | grafik.css:309, 351, 355 |
| `chronikRing` | grafik.css:375 | grafik.css:360 |
| `claimZeile` | home.css:92 | home.css:91 |
| `distanzRing` | grafik.css:860 | grafik.css:831 |
| `distanzWeg` | grafik.css:864 | grafik.css:850 |
| `eskalationLinie` | grafik.css:646 | grafik.css:626 |
| `eskalationNaeher` | grafik.css:642 | grafik.css:617 |
| `eskalationSatz` | grafik.css:638 | grafik.css:601 |
| `falterPendel` | komponenten.css:1102 | komponenten.css:1085 |
| `falterSchlag` | komponenten.css:1106 | komponenten.css:1088 |
| `falterZug` | komponenten.css:1095 | komponenten.css:1082 |
| `heranfahren` | komponenten.css:329 | komponenten.css:334 |
| `heroTitel` | home.css:82 | home.css:80 |
| `hrtFilmAuf` | hrt.css:132 | hrt.css:131 |
| `hrtFilmWeg` | hrt.css:164 | hrt.css:163 |
| `hrtGrundWeg` | hrt.css:169 **und 530** | hrt.css:168 |
| `hrtRingZeichnen` | hrt.css:141 | hrt.css:138 |
| `hrtTextWeg` | hrt.css:174 | hrt.css:173 |
| `kenBurns` | **komponenten.css:302** | **home.css:113** |
| `kompassFuellen` | grafik.css:760 | grafik.css:737 |
| `photoLoop` | komponenten.css:296 | komponenten.css:309 |
| `ringeDreht` | komponenten.css:1257 | — (tot) |

Dazu **58** `transition*`-Deklarationen (gezählt mit einem
Ausdruck, der nur echte Deklarationen mit Doppelpunkt trifft):
komponenten.css 27, home.css 8, hrt.css 6, ferien.css 4, raeume.css 4,
grafik.css 3, shop.css 3, legal.css 2, reset.css 1, **global.css 0**.

Scroll-getriebene Zeitleisten (`animation-timeline`) laufen nur dort,
wo die Engine sie kennt: `CSS.supports('animation-timeline','view()')`
ist in Chromium und WebKit `true`, in **Firefox `false`** — ebenso für
`scroll(self inline)` und `timeline-scope`.

### 1.2 Was am Inventar der ersten Runde nicht stimmt

Sechs Punkte, jeder einzeln nachgemessen:

1. **22 von 25 Zeilenangaben sind veraltet.** `grafik.css` hat sich um
   rund +17 Zeilen verschoben, `hrt.css` um +8, `komponenten.css` um
   +10 bis +20. Die Tabelle oben zeigt den heutigen Stand.

2. **`kenBurns` steht nicht mehr in `home.css`.** Die Keyframes sind
   nach `komponenten.css:302` gewandert, nur die Zuweisung blieb in
   `home.css:113`.

3. **`photoLoop` ist falsch beschrieben.** Runde 1 nennt „2 Seiten, 4
   Bilder mit −8/−16/−24 s Verzug, 32 s". Gemessen über alle 29
   gebauten Seiten: die Form mit vier Bildern und 32 s gibt es auf
   **genau einer** Seite (`/nextlevel/`). Die zweite Seite
   (`/selfness/`) ist die Variante **`.photo-loop.two`** mit **16 s**
   und einem einzigen `−8s`-Verzug — eine Variante, die das Inventar
   gar nicht kennt. Genau in dieser Variante steckt Befund R3-02.

4. **„Zwölf Animationen fallen in Firefox weg" ist falsch, es sind 15.**
   Der Bericht widerspricht sich hier selbst: sein Abschnitt 0 nennt
   fünfzehn, Abschnitt 7 Punkt 1 nennt zwölf. Gemessen: 25 benannte
   Animationen in Chromium und WebKit, 10 in Firefox, Differenz **15**.

5. **`global.css` hat keine `transition`-Deklaration.** Runde 1 schreibt
   ihr vier zu. In der Datei steht das Wort genau einmal, in Zeile 29,
   in einem Kommentar über das entfernte `@view-transition`. Die
   Gesamtzahl ist 58, nicht 60.

6. **Zwei der zwölf JS-Mechaniken zeigen ins Leere.** `interaktiv.js:208`
   ist heute der Kopierknopf, der Hero-Wechsel beginnt bei Zeile 241
   (Scroll-Hörer 251). `hrt.js:129` ist heute die Zonen-Setzfunktion,
   der Beobachter der Ankernavigation steht bei 174. Außerdem: der
   „Nach oben"-Knopf hat **keinen `IntersectionObserver` mehr** (der
   wurde mit Befund I-010 entfernt, `interaktiv.js:139–172`), er hängt
   nur noch an einem Scroll-Hörer. Die übrigen zehn Angaben stimmen auf
   die Zeile oder auf ±1.

### 1.3 Die fünf geforderten Szenarien

**(a) Ohne JavaScript** — 29 Seiten × 2 Breiten × 3 Engines = 174
Kombinationen, 0 Ladefehler. `html.bewegt` wird in **0 von 58** Fällen
je Engine gesetzt, das Netz greift also. Die verbleibenden
Detektortreffer sind durchweg **statische Gestaltung, keine
Animationsreste**, und ich habe für jeden die Regel im Quelltext
gefunden:

| Treffer | Ursache | Bewertung |
|---|---|---|
| Links mit Deckkraft 0,82 auf /ueber-uns/, /ferienprogramm/, /raeume/, /hrt/ | `brotkrume.css:63` `.brotkrume-inhalt a{opacity:.82}` | Brotkrume, beabsichtigt |
| Beschriftungen mit 0,6 auf /cookie-richtlinie-eu/ | `legal.css:121,125` | beabsichtigt |
| `button.film-halt.noch-nicht` unsichtbar auf /hrt/ | `hrt.css:115` `visibility:hidden` | Pausenknopf vor Filmstart, beabsichtigt |

**(b) Sehr schnell ganz nach unten und sofort wieder nach oben** — 10
Seiten × 2 Breiten × 3 Engines, gemessen sofort, nach 400 ms, nach 2 s
und nach dreimaligem hartem Hin und Her. Ergebnis in allen vier
Messpunkten identisch: 8 Treffer je Engine, **alle** aus der Tabelle
oben. Kein Element bleibt halb durchsichtig stehen, kein Wert ändert
sich zwischen „sofort" und „nach 2 s".

**(c) Während einer laufenden Animation klicken, weiternavigieren,
Zurück-Knopf** — 10 Seiten × 2 Breiten × 3 Engines. Firefox: **0
Treffer**. Chromium und WebKit: je 15 Treffer, **sämtlich auf `/hrt/`**
und sämtlich die Elemente aus Befund R3-04 (der Kopftext bei
wiederhergestellter Scrollhöhe 400 px). Der Zustand nach dem
Zurück-Knopf ist sonst sauber: `html.bewegt` gesetzt, Scrollhöhe
wiederhergestellt, keine hängenden Zwischenzustände.

**(d) Tab verstecken und zurückkommen** — siehe Befund **R3-01**. Das
ist der wichtigste Fund dieser Runde.

**(e) `prefers-reduced-motion: reduce`** — 29 Seiten × 2 Breiten × 3
Engines. Detektortreffer: Chromium 19, Firefox 19, WebKit 14, alle aus
der Tabelle in (a), keiner animationsbedingt. Laufende benannte
Animationen: Chromium **`bandRand`, zweimal, nur auf `/hrt/`**; Firefox
keine; WebKit siehe Falle 2 (im Einzellauf ebenfalls `bandRand`). Keine
davon bewegt sich in der Zeit: `currentTime` war nach 1,5 s unverändert.
Alle Inhalte sind sichtbar. Der Ruhezustand ist in Firefox vollständig
— mit einer Ausnahme, Befund R3-03:

| Element | Chromium | Firefox | WebKit |
|---|---|---|---|
| `.chronik-ring` | Deckkraft 1 | **1** | 1 |
| `.kompass-bogen` | `stroke-dashoffset: 0px` | **0px** | 0px |
| `.eskalation-satz` | Deckkraft 1 | **1** | 1 |
| `.eskalation-linie` | `scaleX(.34)`, kupfer | **gleich** | gleich |
| `.jahresband` | sichtbar | **sichtbar** | sichtbar |
| `.distanzen-ring` | Deckkraft 1, 2 px | **0,28 / 1 px** | 1, 2 px |

---

## 2 · Befunde Teil A

### R3-01 · Nach einem Tabwechsel bleiben Animationen stehen — A-006 ist **nicht** behoben · **P1**

**Seite:** alle 13 Seiten mit `.photo-loop` sowie `/`, `/coaching/` und
`/aktuelle-kurse/` mit `.szene-wachstum`.
**Breite:** 1440 × 900 und 390 × 844.
**Browser:** Chromium, Firefox, WebKit — alle drei, jeder Lauf.

**Schritte zum Nachstellen:** `/coaching/` laden, so scrollen, dass die
Wachstums-Szene im Bild steht (`.im-bild` gesetzt, 20 Falteranimationen
laufen). Dann `document.hidden` auf `true` setzen und `visibilitychange`
auslösen; 1,5 s warten; wieder auf `false` setzen und erneut auslösen;
2 s warten.

**Erwartet:** Die Falter fliegen wieder, so wie es der Kommentar in
`src/scripts/bewegung.ts:412–431` beschreibt.

**Tatsächlich (gemessen, `a8-ergebnis.json`):**

| Schritt | `.im-bild` | laufende Falter |
|---|---|---|
| vorher | ja | 20 |
| versteckt | nein | 0 |
| **zurück** | **nein** | **0** |
| nach 20 px Scrollen | nein | 0 |
| Szene ganz raus und zurück (`/`, `/aktuelle-kurse/`) | ja | 20 |
| Szene ganz raus und zurück (`/coaching/`) | **nein** | **0** |

Dasselbe für die Fotoschleife (`a10-ergebnis.json`): auf `/nextlevel/`,
`/selfness/` und `/` steht nach der Rückkehr
`animation-play-state: paused`, in allen drei Engines.

**Vermutete Ursache — belegt am Quelltext.** `bewegung.ts:430–436`:

```ts
document.addEventListener('visibilitychange', () => {
  if (document.hidden) {
    for (const szene of szenen) szene.classList.remove('im-bild');
    return;
  }
  for (const szene of szenen) beobachter.observe(szene);
});
```

Der Kommentar darüber begründet das so: „`observe` auf ein Element, das
schon beobachtet wird, liefert dessen Schnittzustand erneut aus". **Das
ist nicht richtig.** Die Spezifikation von
`IntersectionObserver.observe(target)` sagt: *„If target is in this's
internal [[ObservationTargets]] slot, return."* Es wird also weder neu
beobachtet noch ein Eintrag zugestellt. Genau das messe ich.

Der Kommentar beruft sich außerdem auf `beiSichtbarkeit` weiter oben in
derselben Datei (Zeile 220–226) als „dasselbe Mittel". Das ist ein
anderes Mittel: dort steht beim Verstecken `beobachter.disconnect()`,
und *deshalb* ist das spätere `observe()` eine neue Beobachtung, die
einen Eintrag zustellt. Diese Stelle funktioniert.

**Wie weit reicht der Schaden.** Die Klasse kommt erst zurück, wenn das
Element die Beobachtungsgrenze (Sichtfenster ± 48 px) wirklich einmal
verlässt und wieder betritt. Gemessene Dokumentlagen bei 1440 × 900:

| Seite | Element | Abstand von oben | Höhe |
|---|---|---|---|
| alle 13 | `.photo-loop` | 77–122 px | 504–648 px |
| `/coaching/` | `.szene-wachstum` | **705 px** | 563 px |
| `/` | `.szene-wachstum` | 3857 px | 517 px |
| `/aktuelle-kurse/` | `.szene-wachstum` | 5934 px | 650 px |

Die Fotoschleife steht auf jeder Seite im ersten Bildschirm; sie läuft
erst wieder, wenn man rund eine Bildschirmhöhe nach unten und zurück
scrollt. Auf `/coaching/` liegt auch die Wachstums-Szene im ersten
Bildschirm: Scrollen nach ganz oben genügt dort nicht, man muss aktiv an
ihr vorbeiscrollen.

**Schwerster Fall — zusammen mit R3-02:** Wer den Tab auf `/selfness/`
wechselt, während die Fotoschleife gerade in ihrer Lücke steht, findet
nach der Rückkehr ein **leeres, fast schwarzes Rechteck** an der Stelle
des Hero-Fotos, und zwar dauerhaft. Gemessen: beide Bilder bei
Deckkraft 0, `animation-play-state: paused`, in allen drei Engines.

**Vorschlag:** In `bewegung.ts` vor dem erneuten Beobachten trennen,
also `beobachter.disconnect()` und danach `observe` für jede Szene —
dieselbe Form, die `beiSichtbarkeit` bereits benutzt. Alternativ je
Element `unobserve` und `observe`. Der Kommentar müsste mitkorrigiert
werden, sonst wandert die falsche Begründung in die nächste Runde.

**Einschränkung der Messung:** Ich habe `document.hidden` überschrieben
und `visibilitychange` ausgelöst. Ein *echter* Tabwechsel ließ sich im
Container nicht herstellen: `page.bringToFront()` auf eine zweite Seite
lässt `document.hidden` in allen drei Engines headless auf `false`
(gemessen, siehe `a8-ergebnis.json`, Zweig „echt"). Die Logik der Seite
wird von meinem Verfahren exakt so angesprochen, wie ein echter
Hintergrund-Tab sie anspräche; die Kette bis zum sichtbaren Ergebnis im
Browserfenster ist damit sehr wahrscheinlich, aber nicht direkt
beobachtet.

---

### R3-02 · `/selfness/`: das Hero-Foto verschwindet alle paar Sekunden · **P2**

**Seite:** `/selfness/` (die einzige Seite mit `.photo-loop.two`).
**Breite:** beide. **Browser:** alle drei.

**Schritte:** `/selfness/` laden, den Hero-Bereich 17 s lang im
Halbsekundentakt beobachten.

**Erwartet:** Zwei Fotos lösen einander ohne Lücke ab.

**Tatsächlich (gemessen, `a11-ergebnis.json`):** Von 35 Messpunkten
zeigen **13 (37 %) überhaupt kein Bild**. Der Verlauf der Deckkraft
beider Bilder:

```
1/0 1/0 1/0 1/0 1/0 1/0 0.21/0 0/0 0/0 0/0 0/0 0/0 0/0 0/0
0/1 0/1 0/1 0/1 0/1 0/1 0/1 0/0.98 0/0.15 0/0 0/0 0/0 0/0 0/0 0/0 1/0 …
```

Also rund 3,5 s Bild, rund 3,5 s nichts, wieder 3,5 s Bild, wieder
nichts — fortlaufend. Zwei Bildschirmfotos derselben Fläche
(1440 × 504 px, rechte Hälfte ohne Textschleier):

| Zustand | Mittelwert RGB | Standardabweichung | verschiedene Farben |
|---|---|---|---|
| mit Bild | 43 / 38 / 38 | 37,1 | **61 482** |
| ohne Bild | **8 / 8 / 8** | **0,8** | **6** |

Sechs Farben und eine Standardabweichung von 0,8 heißt: eine
gleichmäßige, fast schwarze Fläche — der Hintergrund `--ink-deep` der
`.photo-loop`.

**Vermutete Ursache.** `@keyframes photoLoop` (`komponenten.css:296`)
ist für **vier** Bilder geschrieben:

```css
0% { opacity:1 } 25% { opacity:1 } 31% { opacity:0 } 100% { opacity:0 }
```

Jedes Bild ist also nur das erste Viertel eines Durchlaufs sichtbar. Bei
vier Bildern mit Verzug 0/−8/−16/−24 s auf 32 s deckt das lückenlos ab
(`/nextlevel/` hat gemessen genau vier Bilder, dort stimmt es). Bei
`.photo-loop.two` (`komponenten.css:316–317`) sind es **zwei** Bilder,
16 s, Verzug 0 s und −8 s — also 0 % und 50 % des Durchlaufs. Sichtbar
sind damit nur 0–25 % und 50–75 %; die andere Hälfte zeigt keines der
beiden Bilder.

**Vorschlag:** Für die Zwei-Bild-Variante eigene Keyframes, deren
Sichtfenster die Hälfte des Durchlaufs abdeckt, etwa
`0%,45%{opacity:1} 51%,100%{opacity:0}`, und sie über
`.photo-loop.two img{ animation-name: … }` zuweisen. Oder, einfacher und
ohne neue Keyframes: der Seite ein drittes und viertes Foto geben und
die Variante `.two` entfallen lassen.

---

### R3-03 · Die blassen Distanzringe — A-002 bestätigt und **weiter als gemeldet** · **P2**

**Seite:** `/hrt/`, Grafik „Die fünf Distanzen" (Behälter 380 × 380 px
bei 1440, 220 × 220 px bei 390).
**Breite:** ab 900 px. **Browser:** Firefox immer; Chromium und WebKit
**zusätzlich bei reduzierter Bewegung**.

**Schritte:** `/hrt/` laden, den Abschnitt vollständig durchscrollen,
danach `.distanzen-ring` auslesen. Fünfmal wiederholt, jedes Mal gleich.

**Erwartet:** Nach dem Durchlauf stehen die Ringe im Endzustand
(Deckkraft 1, `stroke-width: 2`).

**Tatsächlich (gemessen, `a4-ergebnis.json`):**

| Engine | normal 1440 | normal 390 | **reduziert 1440** | reduziert 390 |
|---|---|---|---|---|
| Chromium | 1 / 2 px / `distanzRing` | 0,28 / 1 px | **0,28 / 1 px / keine** | 0,28 / 1 px |
| Firefox | **0,28 / 1 px / keine** | 0,28 / 1 px | 0,28 / 1 px | 0,28 / 1 px |
| WebKit | 1 / 2 px / `distanzRing` | 0,28 / 1 px | **0,28 / 1 px / keine** | 0,28 / 1 px |

Runde 1 meldet das nur für Firefox. Gemessen betrifft es **alle drei
Engines**, sobald jemand reduzierte Bewegung eingeschaltet hat — also
genau die Nutzergruppe, die die Animation ohnehin nicht sehen soll, der
aber trotzdem das fertige Bild zusteht.

**Ursache.** `grafik.css:774` setzt den Grundzustand
`opacity:.28; stroke-width:1`. Der Endzustand steht ausschließlich in
`@supports (animation-timeline: view()) and (timeline-scope: --a)` →
`@media (min-width:900px) and (prefers-reduced-motion: no-preference)`
(ab Zeile 831). Es gibt keinen Gegenzweig für „Engine kann es nicht"
oder „Nutzer will es nicht".

**Kein Textverlust:** die fünf Distanzen stehen vollständig in
`.distanzen-liste` daneben. Es geht um ein unfertig aussehendes Bild,
nicht um fehlende Information.

**Vorschlag:** Den Endzustand aus dem Animationsblock herausziehen und
als Grundzustand setzen, dann in `no-preference` von dort wegstarten
lassen — dieselbe Lösung, die A-001 für `chronikLinieQuer` schon
bekommen hat (`grafik.css:348–355`).

---

### R3-04 · Der Kopftext auf `/hrt/` steht bei 33 % Deckkraft im Bild — A-004 bestätigt, Zahlen korrigiert · **P2**

**Seite:** `/hrt/`. **Breite:** beide. **Browser:** Chromium und WebKit
(Firefox nicht, dort fehlt `animation-timeline`).

**Schritte:** In 40-px-Schritten bis 1400 px scrollen, dann in
40-px-Schritten zurück bis 600 px, 2 s warten, messen.

**Tatsächlich (gemessen, `a7-ergebnis.json`, bei scrollY = 600):**

| Engine / Breite | Deckkraft | Versatz | im Bild |
|---|---|---|---|
| Chromium 1440 | **0,334** | 0 / −35,5 px | 3 Listenpunkte, Teil des Aktionsknopfs |
| WebKit 1440 | 0,334 | 0 / −35,5 px | dieselben |
| Chromium 390 | **0,654** | 0 / −18,5 px | dieselben |
| WebKit 390 | 0,653 | 0 / −18,5 px | dieselben |
| Firefox beide | 1 | keiner | — |

Betroffen sind namentlich: die Listenpunkte „Online oder vor Ort",
„Vor Ort für Teams bis rund 20 Personen", „Ohne Vorkenntnisse" (bei
63–94 px unter der Fensteroberkante, also klar im Bild), der
Aktionsknopf `a.btn.btn-primary` „Passendes Angebot finden" und der
Telefonlink `a.hrt-tel` (beide beginnen 38 px oberhalb der Kante, also
teilweise sichtbar). Dass **der primäre Aktionsknopf und die
Telefonnummer** mit betroffen sind, steht in Runde 1 nicht.

**Eine Angabe aus Runde 1 ist zu groß.** Dort heißt es, der Text belege
„noch 500 bis 600 px Fensterhöhe". Gemessen ist das *Element* 534 px
(1440) beziehungsweise 599 px (390) hoch, im Fenster steht davon aber
nur der untere Rest: Oberkante −417 px, Unterkante +117 px, also
**117 px** bei 1440 und 147 px bei 390.

**Ursache:** `@keyframes hrtTextWeg` (`hrt.css:174`) endet bei
`opacity:.25`, die Zeitleiste (`exit 0% exit 100%`) ist zu dem Zeitpunkt
erst zu rund 75 % durchlaufen.

**Vorschlag:** Entweder den Endwert auf 0 setzen, damit der Text
verschwunden ist, bevor er im Bild halb durchsichtig steht, oder den
Bereich auf `exit -20% exit 60%` ziehen, damit der Endzustand erreicht
ist, solange das Element schon draußen ist.

---

### R3-05 · Beim Drucken und für Vorlesegeräte ist die Zeichnung **nicht** der Inhalt · **P2**

**Seite:** `/raeume/`. **Breite:** ab 900 px, sobald die Szene läuft.
**Browser:** Chromium (per CDP gemessen).

**Schritte:** `/raeume/` laden, auf `data-haus-bereit="ja"` warten, dann
(a) `emulateMedia({media:'print'})` setzen und die Sichtbarkeit der SVG
lesen, (b) `Accessibility.getFullAXTree` abrufen.

**Erwartet:** Der Kommentar in `grafik.css:905` sagt: „Sie bleibt im
Dokument: beim Drucken und fuer Vorlesegeraete ist sie der Inhalt."

**Tatsächlich (gemessen, `b4-ergebnis.json`):**

* Im Druckmedium bleibt `.haus-schnitt .hausschnitt-svg` auf
  `visibility: hidden`. Einen `@media print`-Gegenzweig gibt es
  nirgends: `@media print` steht im ganzen Projekt nur in
  `hilfen.css:97` und `legal.css:65`, beide betreffen etwas anderes.
  **Ausgedruckt ist an der Stelle nichts.**
* Vor dem Laden der Szene und bei 800 px steht die Zeichnung als Knoten
  `image` mit dem Namen „Das Haus in der Fehmarnstraße 16,
  auseinandergezogen Drei Etagen übere…" im Barrierebaum. **Mit
  laufender Szene ist dieser Knoten weg**, und die Leinwand trägt
  `aria-hidden="true"`.
* Die `figcaption` bleibt in beiden Fällen sichtbar und lesbar.

Die Aussage des Kommentars trifft also in beiden Teilen nicht zu.

**Vorschlag:** Entweder die Regel um einen Druckzweig ergänzen
(`@media print { [data-haus-bereit] .haus-schnitt .hausschnitt-svg { visibility: visible } }`
und die Leinwand dort ausblenden) und das `visibility:hidden` durch
etwas ersetzen, das die SVG im Barrierebaum lässt — oder den Kommentar
auf das zurücknehmen, was wirklich stimmt.

---

### R3-06 · A-003 (`bandRand`) — teils bestätigt, teils widerlegt · **P3**

Runde 1 meldet `bandRand` als „die einzige Animation, die reduzierte
Bewegung nicht abschaltet", gemessen in Chromium und WebKit, und
zusätzlich: „in Firefox bleibt der Verlauf dauerhaft stehen, auch am
Ende der Leiste".

**Bestätigt:** `grafik.css:477` liegt in
`@supports (animation-timeline: scroll(self inline))` **ohne**
`prefers-reduced-motion`-Klammer. Chromium und WebKit führen die
Animation auch bei reduzierter Bewegung (Chromium 3/3, WebKit 3/3
Läufe, zwei Messpunkte je Lauf, `a6`).

**Bestätigt:** In Firefox gibt es gar keine Animation
(`animation-name: none`), und die Maske bleibt bei 390 px auch nach
`scrollLeft = scrollWidth` (386 von 776) bei
`linear-gradient(to right, #000 calc(100% - 44px), transparent 100%)`.
Die Leiste sieht dort immer aus, als ginge sie weiter.

**Widerlegt — die Animation bewegt nichts.** Gemessen (`a4`, `a5`):
`currentTime` steht bei 1440 px auf `null` (keine scrollbare Strecke,
die Zeitleiste ist inaktiv) und bei 390 px konstant auf −84,9984 %
(Chromium) beziehungsweise −85 % (WebKit) — an **vier** Scrollstellen
der Seite und über 1,5 s hinweg unverändert. Am Ende der Leiste
berechnet sich die Maske in beiden Engines zu
`linear-gradient(90deg, rgb(0,0,0) 100%, rgba(0,0,0,0) 100%)`, **mit und
ohne reduzierte Bewegung gleich**. Es gibt also keine zusätzliche
Bewegung für jemanden, der keine will; es ist eine an die Scrollposition
gebundene Zustandsänderung.

**Neu gemessen:** Bei 1440, 1200 und 1024 px läuft die Leiste gar nicht
über (`scrollWidth` = `clientWidth` = 1200 bzw. 1024). Der Verlauf
schneidet dort trotzdem dauerhaft 44 px ab — er fällt aber auf leere
Fläche: kein einziger Linktext ragt in die 44 px hinein (gemessen,
`a5-ergebnis.json`). Bei 390 px ragen vier Beschriftungen hinein, und
genau dafür ist der Verlauf da.

**Bewertung:** Als Befund über fehlende Bewegungsrücksicht ist A-003
sachlich zu hoch gehängt; was bleibt, ist die Firefox-Hälfte: dort
verschwindet der Verlauf am Ende nie. Das ist P3 und betrifft nur die
schmale Breite.

---

### R3-07 · Tote Keyframes und leere Medienblöcke — A-011 bestätigt, Zahl korrigiert · **P3**

`@keyframes ringeDreht` (`komponenten.css:1257`) wird nirgends
zugewiesen (geprüft über alle `animation`- und `animation-name`-Werte in
`src/styles/**`).

Leere Medienblöcke sind es **vier**, nicht zwei: `komponenten.css:1255`
und `1265`, `hrt.css:406` und `500`.

---

## 3 · Teil B — Die Szene auf `/raeume/`

### 3.1 Lädt sie, und was kostet sie?

Bei 1440 × 900 steht `data-haus-bereit="ja"` nach **357–452 ms**
(mehrere Läufe), eine Leinwand, die SVG geht auf `visibility: hidden`.
Zwei WebGL-Kontexte werden erzeugt (einer davon ist die
Fähigkeitsprüfung des Torwächters).

Übertragungsgrößen, gelesen aus `Content-Length` bei eingeschalteter
gzip-Auslieferung (`b2-ergebnis.json`):

| Datei | gzip | roh |
|---|---|---|
| `three.module.DL7lddbi.js` | **185 029 B** | 742 280 B |
| `gsap.BB-jB0zI.js` | 27 113 B | 69 989 B |
| `ScrollTrigger.CJwmeukk.js` | 17 403 B | 42 830 B |
| `haus.DBzdPL5z.js` | 2 840 B | 6 113 B |
| **Szene zusammen** | **232 385 B = 226,9 KiB** | 861 212 B |
| Torwächter-Skript | 1 296 B | |
| übriges JS der Seite | 13 849 B | |
| HTML | 11 997 B | |
| CSS | 27 245 B | |

Die Szene ist damit **94,4 %** des JavaScripts der Seite (Runde 1 nennt
96,8 %) und **19,4-mal** so groß wie das gesamte gzip-komprimierte HTML.

### 3.2 Zeichenaufrufe

`renderer.info` nach einem Bild: **`calls: 73`, `triangles: 126`,
`lines: 120`, `geometries: 21`, `textures: 3`, `programs: 3`**,
`pixelRatio: 1`, Leinwand 420 × 525 CSS und 420 × 525 Puffer.

Gegenprobe auf GL-Ebene (umhüllte `drawElements`, `drawArrays`, `clear`
auf `WebGL2RenderingContext.prototype`): 3650 Zeichenaufrufe auf 50
`clear` = **exakt 73 je Bild**. Zwei unabhängige Verfahren, gleiches
Ergebnis.

Gegenüber Runde 1 (70 Aufrufe, 0 Texturen, 2 Programme) sind es drei
mehr — das sind die drei Sprite-Schilder „EG", „OG", „DG", die als
Behebung von W-002 dazugekommen sind. Sie sind auf den Bildschirmfotos
klar lesbar und stoßen an keiner Scrollstelle mit der Bildunterschrift
zusammen: Die Leinwand überlappt die Unterschrift zwar geometrisch um
25 px, zeichnet dort aber nie etwas hin. Gemessen an sechs Scrollstellen
durch den gehefteten Bereich: Ausblenden der Leinwand ändert **0 von
16 994 Bildpunkten** der Unterschrift (`b13`).

### 3.3 Bildrate

Gemessen über **5,2 Sekunden** Radscrollen je Lauf, Bildzeiten aus
`requestAnimationFrame` (`b5-fps.cjs`):

| Lauf | Bilder | Mittel | 5. Perzentil | > 33 ms | > 50 ms | längstes Bild | lange Aufgaben |
|---|---|---|---|---|---|---|---|
| Szene 1440, ungedrosselt | 312 | **59,8 fps** | 59,9 | 1 | 0 | 33,4 ms | 0 |
| Szene 1440, **CPU 4×** | 310 | **59,2 fps** | 59,5 | 4 | 0 | 33,3 ms | 0 |
| Startseite 1440, ungedrosselt | 313 | 60,0 | 59,9 | 0 | 0 | 16,8 ms | 0 |
| Startseite 1440, CPU 4× | 314 | **59,8** | 59,9 | 1 | 0 | 33,3 ms | 0 |
| `/kontakt/` 1440, CPU 4× (Gegenprobe) | 313 | 60,0 | 59,9 | 0 | 0 | 16,8 ms | 0 |
| Rückfall 800, ungedrosselt | 315 | 60,0 | 59,9 | 0 | 0 | 16,8 ms | 0 |

Die Szene hält also 60 Bilder je Sekunde, auch unter vierfacher
CPU-Drosselung, und kostet dabei 73 Zeichenaufrufe je Bild.

**Nebenbei widerlegt:** Runde 1 (A-009) meldet für die Startseite bei
1440 px unter vierfacher Drosselung ein 5-%-Perzentil von **30 fps**.
Gemessen sind es **59,9 fps**. Die Behebung in `hilfen.css:44` zusammen
mit dem Beobachter in `bewegung.ts` wirkt; dieser Befund ist erledigt.

### 3.4 Hält sie an, wenn niemand hinsieht?

Gemessen mit denselben GL-Zählern (`b2-ergebnis.json`):

| Lage | Zeichenaufrufe | `clear` | `requestAnimationFrame` |
|---|---|---|---|
| im Bild, 3 s ohne Scrollen | **0** | **0** | **193** (= 64/s) |
| im Bild, Scrollen | 3650 | 50 | 361 |
| weit außerhalb (Bühne bei −3480 px), 3 s | **0** | **0** | 192 |
| Tab versteckt, dabei scrollend, 2 s | **0** | **0** | 371 |
| zurück zur Sichtbarkeit | **73** | **1** | 78 |

Das Rendern steht also still, sobald es nichts Neues zu zeigen gibt, bei
verstecktem Tab und außerhalb des Sichtbereichs. Beim Zurückkommen wird
genau ein Bild gezeichnet. Das ist richtig umgesetzt.

**Was nicht stillsteht**, siehe Befund **R3-08**: die
`requestAnimationFrame`-Schleife selbst läuft mit rund 64 Aufrufen je
Sekunde weiter, auch wenn 0 Bilder gezeichnet werden.

### 3.5 Aufräumen und Speicher

`aufraeumen()` hängt an `pagehide` und `astro:before-swap` (letzteres
feuert nie, weil das Projekt keinen `ClientRouter` benutzt — das ist in
Ordnung, nur wirkungslos). Gemessen:

* `IntersectionObserver.disconnect` 1 → 2,
* `removeEventListener` kommt um `resize`, `webglcontextlost`,
  `webglcontextrestored`, `webglcontextcreationerror` hinzu,
* nach `pagehide` und weiterem Scrollen: **0 Zeichenaufrufe, 0 `clear`**.

Speicher über fünf Seitenwechsel, mit erzwungener Speicherbereinigung
(`HeapProfiler.collectGarbage`) und `Runtime.getHeapUsage`:

| Schritt | Halde | Leinwände |
|---|---|---|
| `/kontakt/` (Ausgang) | 1 153 KB | — |
| `/raeume/` 1 | 4 428 KB | 1 |
| `/kontakt/` danach | 1 328 KB | 0 |
| `/raeume/` 5 | 4 457 KB | 1 |
| `/kontakt/` danach | **1 329 KB** | 0 |

Zwischen dem ersten und dem fünften Durchgang wächst die Halde um
**1 KB**. Kein Leck.

### 3.6 Kontextverlust und Wiederherstellung

Ausgelöst über `WEBGL_lose_context.loseContext()` (`b2`, `b8`):

| Schritt | `data-haus-bereit` | SVG | Zeichenaufrufe seither |
|---|---|---|---|
| vorher | `ja` | hidden | 146 |
| nach Verlust | **entfernt** | **visible** | **+0** |
| nach Verlust, weiter scrollend | entfernt | visible | **+0** |
| nach `restoreContext()` | `ja` | hidden | +73 (ein Bild) |
| danach scrollend | `ja` | hidden | +1533 |

Zähler: `lost: 1, restored: 1`. **Null Seitenfehler, null
Konsolenmeldungen.** Runde 1 meldete hier noch 13 weitere
`render()`-Aufrufe nach dem Verlust; die gibt es nicht mehr. W-005 ist
behoben, und die Wiederherstellung funktioniert.

Die Rückfallzeichnung erscheint nach dem Verlust **an genau derselben
Stelle** wie die Leinwand (beide 184 / 125, 420 × 525) und ist sichtbar;
die tote Leinwand liegt mit `pointer-events: none` darüber und zeichnet
nichts. Ich habe beide Zustände abfotografiert: vorher das gerenderte
Modell (568 Farben, Mittelwert 231/230/228), nachher die Strichzeichnung
(1 558 Farben, Mittelwert 239/238/236). Der Nutzer sieht also nach einem
Kontextverlust die Zeichnung, keine Leerstelle.

### 3.7 Die Rückfallebene

Alle sechs Abschaltbedingungen aus `Haus.astro:117–133` greifen
(`b3-ergebnis.json`). In **jedem** dieser Fälle ist die SVG sichtbar,
`data-haus-bereit` ist `null`, es gibt 0 Leinwände, und — wichtig — das
Szenenbündel wird **gar nicht erst angefordert** (`angefordert: []`):

| Bedingung | Szene | SVG |
|---|---|---|
| 800 px | nein | sichtbar |
| 899 px | nein | sichtbar |
| **900 px** | **ja** (Bühne 311 × 389) | hidden |
| 1440 px | ja (Bühne 420 × 525) | hidden |
| `prefers-reduced-motion: reduce` | nein | sichtbar |
| `connection.saveData` | nein | sichtbar |
| `hardwareConcurrency: 2` | nein | sichtbar |
| `deviceMemory: 2` | nein | sichtbar |
| kein WebGL2 | nein | sichtbar |

Die Zeichnung trägt in jedem Fall denselben Inhalt: `['DG','OG','EG']`,
30 Pfade, alle sieben Räume (`baumhaus`, `kleiner-kursraum`,
`konferenzraum`, `kueche`, `coachingraum`, `grosser-kursraum`,
`lagerraum`), Titel, `<desc>` und die Bildunterschrift.

**Firefox bekommt die Szene nie.** In diesem Container meldet Firefox
weder WebGL2 noch WebGL1 (gemessen über `canvas.getContext`), die
Fähigkeitsprüfung schlägt also fehl und die Zeichnung bleibt stehen.
Ob das an der Containerumgebung liegt oder an Firefox selbst, konnte ich
nicht entscheiden — siehe „nicht getestet".

### 3.8 Bedienbarkeit unter Last

Gemessen im Dokument selbst (`b7-ergebnis.json`): Zeit vom
Eingabeereignis bis zur sichtbaren Reaktion (`data-aktiv` am
Listeneintrag), über einen `MutationObserver` mit `performance.now()`.

| Drosselung | Zeiger → Hervorhebung | Tastaturfokus → Reaktion | längste Eingabeereignisdauer | lange Aufgaben |
|---|---|---|---|---|
| 1× | 8 / 14 / 15 / 8 ms | 3 ms | 16 ms | 2 (längste 232 ms, beim Start) |
| **4×** | 37 / 25 / 8 / 15 ms | 13 ms | **56 ms** | 3 (längste 164 ms) |
| 6× | 22 / 14 / 19 / 15 ms | 15 ms | 48 ms | 1 (169 ms) |

Die Seite bleibt bedienbar. Die Szene blockiert die Eingabe nicht; die
längste Eingabeereignisdauer bleibt auch bei vierfacher Drosselung mit
56 ms deutlich unter der üblichen 200-ms-Schwelle. Die langen Aufgaben
fallen beim Aufbau der Szene an, nicht währenddessen.

---

## 4 · Befunde Teil B

### R3-08 · Die Bildschleife läuft leer weiter · **P3**

**Seite:** `/raeume/`, ab 900 px. **Browser:** Chromium (so gemessen).

**Schritte:** Szene laden, ins Bild scrollen, 3 s nichts tun,
`requestAnimationFrame`-Aufrufe und GL-Zeichenaufrufe zählen.

**Tatsächlich:** **193 `requestAnimationFrame` in 3 s (≈ 64/s)** bei
**0 Zeichenaufrufen**. Dasselbe außerhalb des Sichtbereichs (192 in 3 s)
und im versteckten Tab (371 in 2 s).

**Ursache:** Der Torwächter in `haus.ts:211–220` verhindert das
`render()`, aber die Schleife, die `zeichnen()` ruft, läuft weiter. Das
kostet keine Zeichenarbeit, hält aber den Hauptfaden und damit auf
Mobilgeräten den Takt wach. Entspricht W-010 aus Runde 1, unverändert.

**Vorschlag:** Die Schleife im `IntersectionObserver` und im
`visibilitychange`-Hörer wirklich anhalten (`cancelAnimationFrame` und
beim Wiedereintritt neu starten), statt sie leerlaufen zu lassen.

---

### R3-09 · `renderer.dispose()` gibt den GL-Kontext nicht frei · **P3**

**Seite:** `/raeume/`. **Browser:** Chromium.

**Schritte:** Szene laden, `pagehide` auslösen, danach
`isContextLost()` auf beiden WebGL-Kontexten abfragen.

**Erwartet:** Der Kontext ist freigegeben.

**Tatsächlich:** `kontextVerloren: [false, false]`. Geometrien und
Materialien werden korrekt entsorgt (`szene.traverse`), das Rendern hört
auf, und die Halde wächst über fünf Seitenwechsel nur um 1 KB — der
GPU-Kontext selbst bleibt aber bestehen, bis der Browser ihn einsammelt.
Browser begrenzen die Zahl gleichzeitiger WebGL-Kontexte (meist auf 8
bis 16); auf Geräten mit knappem Grafikspeicher kann das nach vielen
Besuchen der Seite zum Verlust älterer Kontexte führen.

**Vorschlag:** In `aufraeumen()` nach `renderer.dispose()` zusätzlich
`renderer.forceContextLoss()` aufrufen. Das ist eine Zeile und der
dafür vorgesehene Weg.

---

### R3-10 · Die Zeichnung kann nicht, was die Szene kann · **P3**

**Seite:** `/raeume/`. **Breite:** unter 900 px, reduzierte Bewegung,
Sparmodus, schwaches Gerät, kein WebGL2 — also in jedem Rückfall.

**Schritte:** Bei 1440 px und bei 800 px mit dem Zeiger auf einen
Listeneintrag fahren und prüfen, ob der zugehörige Raum hervorgehoben
wird.

**Tatsächlich (gemessen, `b9`):**

| Breite | Szene | `data-aktiv` am Eintrag | Hervorhebung im Bild |
|---|---|---|---|
| 1440 px | läuft | **ja** (`kleiner-kursraum`) | ja, Raum wird kupferfarben (37,6 % der Bildpunkte ändern sich) |
| 800 px | Zeichnung | **nein** | nein |

Die SVG **hat** je Raum ein Element mit `data-raum="…"`
(`[data-raum="kleiner-kursraum"]`, Klasse `hausschnitt-raum`), es wird
nur nichts damit gemacht. Die Hervorhebung ließe sich dort mit wenigen
Zeilen CSS und ohne jedes Drei-D nachrüsten.

---

## 5 · Teil C — Mein Urteil über die Szene

Das Urteil aus `WEBGL-AUDIT.md` lautet, die Szene zeige nichts, was die
Zeichnung nicht auch zeigt, und das einzige, was sie zusätzlich zeige,
sei erfunden. Ich teile es **nicht vollständig**. Begründung, Punkt für
Punkt gemessen:

**Was die Szene wirklich zusätzlich kann.** Sie verbindet die Liste mit
dem Bild: Zeiger auf einen Listeneintrag, und der Raum leuchtet kupfern
auf (Befund R3-10, 37,6 % geänderte Bildpunkte). Das ist eine echte
Hilfe bei der Frage „wo liegt welcher Raum", und die Zeichnung hat sie
nicht. Das Argument aus Runde 1, es fehlten Etagenbeschriftungen, gilt
außerdem nicht mehr: die drei Sprite-Schilder „DG", „OG", „EG" sind seit
der Behebung von W-002 da und auf den Bildschirmfotos klar lesbar.

**Was die Szene *nicht* zusätzlich zeigt.** Ich habe beide Bilder
nebeneinander abfotografiert (3-D-Modell und Zeichnung, gleiche Stelle,
gleiche Größe). Beide zeigen dieselben drei Etagen, dieselben
Raumflächen, dieselben Beschriftungen. Die Zeichnung ist dabei **besser
lesbar**: klare Umrisse, deutlichere Trennung der Etagen, wärmerer Ton;
das Modell ist grau auf grau mit flachen Schattierungen. Das ist eine
Beobachtung an den Bildern, kein Messwert, aber beide Dateien liegen
vor.

**Zum Vorwurf des Erfundenen — er stimmt, aber enger als gemeldet.**
Ich habe `src/data/raeume.json` durchgerechnet. Jeder Raum trägt
`"lage_geprueft": false`, und `_lage_hinweis` nennt die Anordnung
ausdrücklich geschätzt (offene Frage F-6). Aber: die Produkte aus
`lage.b × lage.t` ergeben **exakt** die dokumentierten Flächen
(88 × 75 = 6 600 → 66 m²; 50 × 56 → 28; 50 × 40 → 20; 40 × 35 → 14;
64 × 35 → 22,4 gegenüber 22,45; 56 × 25 → 14; 50 × 32 → 16), und die
Räume im Obergeschoss überlappen sich nicht. **Die Flächenverhältnisse
sind also belegt, erfunden ist allein die Lage im Grundriss.** Genau das
sagen `figcaption` und `<desc>` auch: „Die Flächen sind maßstäblich
zueinander. Wo genau im Haus ein Raum liegt, ist in dieser Zeichnung
geschätzt." Dieser Satz steht bei der Zeichnung. **Bei der laufenden
Szene steht er ebenfalls** — die `figcaption` bleibt sichtbar, das habe
ich gemessen.

**Was ich stattdessen für den tragenden Einwand halte.** Es ist der
Preis. Die Szene kostet **226,9 KiB gzip** an JavaScript, das sind
94,4 % des JavaScripts der Seite und das 19,4-fache des gesamten
komprimierten HTML. Dafür liefert sie gegenüber einer 4 537 Byte großen
Inline-SVG **eine** zusätzliche Fähigkeit: die Hervorhebung beim
Überfahren — die sich, wie Befund R3-10 zeigt, an derselben SVG mit
wenigen Zeilen nachrüsten ließe, weil die `data-raum`-Marken schon da
sind. Dazu kommt, dass die Szene auf allen schmalen Geräten, bei
reduzierter Bewegung, im Sparmodus, auf schwachen Geräten und in Firefox
ohnehin nicht läuft; der Rückfall ist also nicht der Ausnahmefall,
sondern für einen großen Teil der Besucher der Normalfall.

**Mein Urteil:** Handwerklich ist die Szene in Ordnung — sie lädt
schnell, hält 60 fps, hört auf zu rechnen, wenn niemand hinsieht,
übersteht einen Kontextverlust und gibt ihren Speicher frei. Der
Nutzen, den sie über die Zeichnung hinaus stiftet, rechtfertigt 226,9 KiB
aber nicht. Wenn die Entscheidung ansteht, würde ich die Hervorhebung in
die SVG holen und die Szene streichen. Das ist eine
Gestaltungsentscheidung und liegt nicht bei mir; was ich dazu beitragen
kann, sind die Zahlen oben.

---

## 6 · Die Frage zum `three`-Import

Gefragt war: wie viele `three`-Symbole die Szene benutzt, ob benannte
Importe die Szene verändern würden, und wie viel es wirklich spart.

### 6.1 Welcher Import kostet

`src/scripts/haus.ts` hat **zwei** `three`-Importe:

* Zeile 19: `import type * as THREE_NS from 'three';` — reiner
  Typ-Import, wird beim Übersetzen gelöscht und kostet **nichts**.
* Zeile 63: `const THREE = (await import('three')) as typeof THREE_NS;`
  — **das ist der teure.** Ein dynamischer Namensraum-Import; der
  Bündler muss das vollständige Modul mit allen Exporten liefern.

Die Codeanalyse, die „`import * as THREE`" nennt, meint also der Sache
nach Zeile 63.

### 6.2 Wie viele Symbole die Szene benutzt

**18**, gezählt über alle `THREE.`-Zugriffe in `haus.ts`:

`WebGLRenderer`, `Scene`, `OrthographicCamera`, `DirectionalLight`,
`HemisphereLight`, `Group`, `MeshLambertMaterial`, `LineBasicMaterial`,
`Mesh`, `BoxGeometry`, `LineSegments`, `EdgesGeometry`, `CanvasTexture`,
`Sprite`, `SpriteMaterial`, `MathUtils`, `Raycaster`, `Vector2`.

Das ausgelieferte Bündel exportiert dagegen **443** Namen.

### 6.3 Was es spart — gemessen, nicht geschätzt

Ich habe drei Varianten mit **dem Werkzeug des Projekts** gebaut (dessen
eigenes `node_modules`, Vite 8.4.2 mit rolldown, Minifizierer `oxc`):

| Variante | `three`-Bündel roh | gzip −9 | Einstiegsdatei gzip | exportierte Namen |
|---|---|---|---|---|
| **A** `await import('three')` (heute) | **742 280 B** | **184 310 B** | 1 394 B | **443** |
| **B** `const {…18 Namen…} = await import('three')` | 545 155 B | 132 249 B | 1 530 B | **18** |
| **C** statische benannte Importe, eine Datei | — | 132 451 B (gesamt) | — | — |

**Variante A reproduziert das ausgelieferte Bündel byteweise:**
742 280 B, derselbe Inhaltsschlüssel `DL7lddbi`, ebenfalls 443 Exporte.
Damit ist das Experiment gegen die Wirklichkeit geeicht.

**Ersparnis B gegenüber A:** 197 125 B roh, **52 061 B gzip** am Bündel,
abzüglich 136 B, um die die Einstiegsdatei wächst → netto
**≈ 51,9 KB gzip**, also **−28,2 %** des `three`-Bündels. Das ist **mehr**
als die rund 44 KB, die die Codeanalyse vorhergesagt hat. Gemessen an
der Seite insgesamt: 232 385 B → 180 460 B Szenen-JS, ein Rückgang um
22 %.

Variante C zeigt nebenbei: das späte Laden kostet nichts an Bytes
(132 451 gegenüber 132 249 + 1 530), man darf es also behalten.

### 6.4 Ändert es die Szene? Nein — gemessen

Ich habe die **vollständige** Szene nachgebaut (drei Etagen, sieben
Raumquader, Kantenlinien, drei Sprite-Schilder, Raycaster) und in beiden
Importformen gerendert:

| | Variante A | Variante B |
|---|---|---|
| `renderer.info` | calls 73, triangles 126, lines 120, geometries 21, textures 3, programs 3 | **identisch** |
| PNG | 29 215 B, SHA-256 `1ccef8b604751466371fd0ab…` | **29 215 B, derselbe Schlüssel** |
| Seitenfehler | keine | keine |

Das Bild ist **byteidentisch**. Ein Wechsel auf benannte Importe ändert
an der Szene nichts.

### 6.5 Empfehlung

Zeile 63 in `src/scripts/haus.ts` auf eine destrukturierende Form
umstellen und die 18 Namen aufzählen; Zeile 19 kann als Typ-Import
bleiben oder entfallen. Das spart gemessen rund 52 KB gzip, ändert kein
Bildpunkt und ist ein Eingriff in eine einzige Anweisung. Der
Typ-Import in Zeile 19 muss dafür **nicht** angefasst werden — er kostet
ohnehin nichts.

Zu bedenken ist nur: `three` veröffentlicht laufend neue Fassungen, und
eine destrukturierende Zuweisung bricht lauter, wenn ein Name einmal
wegfällt (`undefined` statt Übersetzungsfehler). Ein kurzer
Vorhandenseins-Test nach dem Import, oder die statische Form aus
Variante C in einer eigenen, weiterhin dynamisch geladenen Datei, fängt
das ab.

---

## 7 · Geprüft und in Ordnung

* **Ohne JavaScript ist jede der 29 Seiten vollständig.** 174
  Kombinationen, 0 Fehler, `html.bewegt` nirgends gesetzt, kein
  Element unter Deckkraft 0,9 außer den drei statischen
  Gestaltungsfällen.
* **Schnelles Durchscrollen hinterlässt nichts.** Vier Messpunkte je
  Lauf, 60 Kombinationen, keine Abweichung zwischen „sofort" und „nach
  2 Sekunden".
* **Zurück-Knopf nach Navigation während laufender Animation:** sauber,
  außer dem bekannten Kopftext auf `/hrt/`.
* **A-001 behoben:** `chronikLinieQuer` wird im Animationsblock wieder
  zugewiesen (`grafik.css:348–355`); `.chronik-ring` steht in allen drei
  Engines auf Deckkraft 1.
* **A-005 / A-009 behoben:** `hilfen.css:44` hält die Fotoschleife an,
  und die Startseite liegt unter vierfacher Drosselung bei 59,8 fps statt
  bei den gemeldeten 30.
* **A-008 erledigt:** `@view-transition` ist aus `global.css` entfernt,
  es gibt im ganzen `src/` keinen `ClientRouter`.
* **W-001 behoben:** `GRUNDSPREIZUNG = 0.35`, die Etagen stehen auch im
  Ausgangszustand getrennt.
* **W-002 behoben:** drei Sprite-Schilder, `textures: 3`,
  `programs: 3`, 73 statt 70 Zeichenaufrufe, lesbar auf den Bildern.
* **W-003 behoben:** `welt.position.y` wird in `zeigen()` mitgeführt.
* **W-005 behoben:** Kontextverlust wird abgefangen, das Rendern hört
  sofort auf (0 weitere Aufrufe statt 13), die Zeichnung kommt zurück,
  die Wiederherstellung funktioniert, null Fehler.
* **W-015 behoben:** `aufraeumen()` trennt Beobachter und Hörer, tötet
  die Zeitleiste, entsorgt Geometrien und Materialien; 1 KB Zuwachs über
  fünf Seitenwechsel.
* **Alle sechs Abschaltbedingungen** der Szene greifen, und zwar bevor
  das Bündel angefordert wird.
* **Die Szene hält 60 fps**, auch unter vierfacher CPU-Drosselung, und
  blockiert die Eingabe nicht (längste Eingabeereignisdauer 56 ms).
* **Die Szene rechnet nicht, wenn niemand hinsieht:** 0 Zeichenaufrufe
  im Ruhezustand, außerhalb des Bildes und im versteckten Tab.
* **Die Bildunterschrift bleibt sichtbar**, auch mit laufender Szene,
  und die Leinwand zeichnet nie über sie (0 von 16 994 Bildpunkten).

---

## 8 · Nicht getestet, und warum

* **Echte Grafikhardware.** Chromium rendert hier über SwiftShader
  (`ANGLE (Google, Vulkan 1.3.0 (SwiftShader Device (Subzero)))`), also
  per Software. Die gemessenen 60 fps bei 73 Zeichenaufrufen sind
  deshalb eher eine untere Schranke, sagen aber nichts über
  GPU-Eigenheiten echter Geräte.
* **Firefox mit WebGL.** Firefox meldet in diesem Container weder WebGL2
  noch WebGL1. Ob die Szene in einem echten Firefox läuft, ist damit
  **nicht geprüft**. Dass die Rückfallebene dort sauber greift, ist
  geprüft.
* **Bildrate in Firefox und WebKit.** `Emulation.setCPUThrottlingRate`
  und die Bildzeitzählung laufen über CDP, das es nur in Chromium gibt.
* **Ein echter Tabwechsel.** `page.bringToFront()` lässt
  `document.hidden` headless in allen drei Engines auf `false`. Befund
  R3-01 beruht deshalb auf überschriebenem `document.hidden` mit
  ausgelöstem `visibilitychange` — die Logik der Seite wird dadurch
  exakt angesprochen, die Kette bis zum Fensterinhalt eines echten
  Hintergrund-Tabs ist aber nicht direkt beobachtet.
* **Rückkehr aus dem BFCache.** Playwright stellt keine verlässliche
  BFCache-Wiederherstellung her; `pageshow` mit `persisted: true` konnte
  ich nicht auslösen.
* **Echter Kontextverlust durch Speichermangel.** Nur der synthetische
  über `WEBGL_lose_context` ist geprüft.
* **Echte Berührungsgesten mit Nachlauf** und Safari auf echtem iOS.
* **`A-012` (`behavior: 'smooth'` in `bewegung.ts:355`).** Im Quelltext
  unverändert vorhanden; ich habe den Befund nicht eigenständig
  nachgemessen, weil er in den Bereich der Nutzerreisen fällt.
* **Die Vorschau unter `*.pages.dev`.** Durch die Netzregeln dieser
  Sitzung gesperrt, das ist so gewollt.

---

## 9 · Zusammenfassung

| Nr. | Priorität | Kurzfassung | Verhältnis zu Runde 1 |
|---|---|---|---|
| R3-01 | **P1** | Nach einem Tabwechsel bleiben Fotoschleife und Wachstums-Szene stehen; die Behebung von A-006 beruht auf einer falschen Annahme über `IntersectionObserver.observe` | **A-006 ist nicht behoben** |
| R3-02 | P2 | `/selfness/`: das Hero-Foto fehlt rund 4 s je 16-s-Durchlauf, Fläche dann fast schwarz | neu |
| R3-03 | P2 | Distanzringe bleiben blass — nicht nur in Firefox, sondern in **allen drei** Engines bei reduzierter Bewegung | A-002 bestätigt und erweitert |
| R3-04 | P2 | `/hrt/`-Kopftext bei 33 % Deckkraft im Bild, betroffen auch Aktionsknopf und Telefonnummer; die „500–600 px" aus Runde 1 sind tatsächlich 117 px | A-004 bestätigt, Zahlen korrigiert |
| R3-05 | P2 | Beim Drucken und im Barrierebaum ist die Zeichnung **nicht** der Inhalt, anders als der Quellkommentar behauptet | neu |
| R3-06 | P3 | `bandRand` läuft bei reduzierter Bewegung zwar mit, bewegt aber nichts; in Firefox verschwindet der Verlauf nie | A-003 teils widerlegt |
| R3-07 | P3 | `ringeDreht` tot, **vier** leere Medienblöcke statt zwei | A-011 bestätigt, Zahl korrigiert |
| R3-08 | P3 | Leerlaufende `requestAnimationFrame`-Schleife, 64 Aufrufe je Sekunde ohne Zeichenarbeit | W-010 unverändert |
| R3-09 | P3 | `renderer.dispose()` gibt den GL-Kontext nicht frei | neu |
| R3-10 | P3 | Die Rückfallzeichnung hat keine Hervorhebung, obwohl sie die `data-raum`-Marken dafür schon trägt | neu |

Widerlegt oder zu hoch gehängt waren: **A-009** (30 fps auf der
Startseite — gemessen 59,8), die **Browserliste und Wirkung von
A-003**, die **Zahlenangaben** in A-004 und A-011, sowie sechs Angaben
im Inventar (Zeilennummern, `kenBurns`, `photoLoop`, „zwölf statt
fünfzehn", `global.css`, zwei JS-Zeilen).

Zur `three`-Frage, kurz: **18 benutzte Symbole gegenüber 443
ausgelieferten; benannte Importe ändern das Bild nicht (byteidentisches
PNG, gleiche `renderer.info`); die Ersparnis beträgt gemessen rund
52 KB gzip, also mehr als die vorhergesagten 44 KB.**
