# Runde 3 — Gerätematrix (Abschnitt 5) und 200 % Zoom (Abschnitt 13)

Gemessen gegen `dist/` im Stand von Commit `2550b3b` (Zweig
`claude/relaxed-euler-00lcsx`, `dist/` neu gebaut am 28.12.2026 um 02:37 UTC),
ausgeliefert von `werkzeuge/mess-server.py` auf `http://127.0.0.1:8097`.

Geprüft wurden **29 Routen × 12 Fenstergrößen × 3 Engines = 1044 Seitenaufrufe**,
dazu **8 Seiten × 3 Engines = 24 Aufrufe bei 200 % Zoom**. Engines: Chromium
1243 (`chrome-linux64/chrome`), Firefox 155.0 (Gecko), WebKit 26.6 — die
tatsächlich gestarteten Programme sind im Messprotokoll festgehalten, siehe
Abschnitt „Werkzeugfehler W-2".

Messskript: `/tmp/claude-0/-home-user-wachstum-h2-vorschau/b119f435-1a56-521d-95ba-73cd5a16c167/scratchpad/geraetematrix.cjs`
Bildschirmfotos: `pruefung/final-qa/screenshots/r3-matrix/` (43 Dateien).

Es wurde keine Projektdatei geändert. Geschrieben wurden nur dieser Bericht und
die Bildschirmfotos im genannten Ordner.

---

## 1. Übersicht: saubere Routen je Größe und Engine

„Sauber" heißt: kein waagerechter Überlauf, kein Text aus dem Kasten oder
abgeschnitten, keine Überlappung, kein verdecktes Bedienelement, kein verzerrtes
oder über seine Pixelbreite gezogenes Bild, Navigation im erwarteten Zustand,
keine Konsolenfehler, keine fehlgeschlagenen Anfragen.

| Größe | Chromium | Firefox | WebKit |
| --- | --- | --- | --- |
| 320×568 | 29/29 | 29/29 | 23/29 |
| 360×800 | 29/29 | 29/29 | 28/29 |
| 375×667 | 29/29 | 29/29 | 28/29 |
| 390×844 | 29/29 | 29/29 | 29/29 |
| 430×932 | 29/29 | 29/29 | 29/29 |
| 844×390 (quer) | 22/29 | 22/29 | 23/29 |
| 768×1024 | 25/29 | 25/29 | 24/29 |
| 1024×768 (quer) | 21/29 | 24/29 | 23/29 |
| 1280×800 | 20/29 | 23/29 | 23/29 |
| 1440×900 | 2/29 | 22/29 | 23/29 |
| 1920×1080 | 0/29 | 0/29 | 1/29 |
| 2560×1440 | 0/29 | 1/29 | 0/29 |
| 200 % Zoom (640×400) | 8/8 | 8/8 | 8/8 |

Die Zahlen ab 1440 px fallen fast auf null, weil dort auf **jeder** Seite
dasselbe verzerrte Kopfzeilenlogo steht (Befund B-2). Es ist ein Fehler, nicht
29. Die Einbrüche bei 844, 768, 1024 und 1280 gehen überwiegend auf zu groß
gezogene Bilder zurück (Befund B-4), die ebenfalls wenige Dateien betreffen.

25 Seitenaufrufe sind aus der Wertung genommen, weil der **Messserver** eine
vorhandene Datei mit 404 beantwortet hat; sie wurden einzeln nachgeprüft und
waren dann sauber. Das ist ein Werkzeugfehler, siehe W-1.

---

## 2. Befunde

### B-1 — WebKit: `/defence/` ist bei schmalen Fenstern breiter als der Bildschirm, die Überschrift wird abgeschnitten

**Priorität P1** · Seite `/defence/` · Breiten 320, 360, 375 px · **nur WebKit**
(iOS/iPadOS Safari)

**Nachstellen:** WebKit mit Sichtfenster 320×568 auf `http://127.0.0.1:8097/defence/`,
zum Abschnitt `#kurse` scrollen.

**Erwartet:** Der Inhalt ist so breit wie das Sichtfenster, die Überschrift
„Selbstverteidigungskurse" steht vollständig da.

**Tatsächlich gemessen:**

- `document.body.scrollWidth` = **380** bei `clientWidth` = 320 — und zwar ohne
  jeden Eingriff meinerseits.
- Vollseitiges Bildschirmfoto in WebKit: **380 px breit** (PNG-Kopf gelesen:
  380 × 13445). In Chromium und Firefox dieselbe Seite: 320.
- Im Abschnitt `#kurse`: `.reportage-innen` bekommt eine Spaltenbreite von
  **340,48 px** statt 280; `figure.reportage-bild` reicht bis **x = 380**
  (60 px über den Rand), `h2` bis **x = 360** (40 px über den Rand).
  Chromium an derselben Stelle: Spalte 280 px, `figure` bis 320, `h2`-Text bis
  201.
- Da `html, body { overflow-x: clip }` gilt, lässt sich der abgeschnittene Teil
  **nicht wegscrollen**. Er ist weg.

Bildschirmfotos: `defence-kurse-webkit-320x568.png` (Überschrift endet sichtbar
als „Selbstverteidigungsku"), Vergleich `defence-kurse-chromium-320x568.png`
(„Selbstverteidigungs-kurse", getrennt, vollständig).

Der Betrag hängt an der Fensterbreite, weil der Inhalt in WebKit immer 380 px
breit wird: 60 px Überhang bei 320, 20 px bei 360, 5 px bei 375, ab 390 px nichts.

**Vermutete Ursache:** `.reportage-innen` ist bei schmalen Fenstern nur
`display:grid` **ohne** `grid-template-columns`; die Spalte ist also eine
automatische Spur. `.reportage-bild` hat
`margin-inline: calc(var(--rand) * -1)` (−20 px je Seite) und enthält ein Bild
mit `width="1600"`. WebKit rechnet die negativen Außenabstände in den
Platzbedarf der Spur ein und macht die Spur entsprechend breiter; Chromium und
Firefox begrenzen sie auf den Behälter. Der Überhang wächst mit der deklarierten
Bildbreite: `width="709"` → kein Überhang, `width="1181"` → +4 px,
`width="1600"` → +60 px.

**Vorschlag:** Der Schmalfall sollte dieselbe Begrenzung bekommen wie der
Breitfall, der bereits `minmax(0, …)` benutzt — also
`.reportage-innen { grid-template-columns: minmax(0, 1fr) }` auch unterhalb von
820 px.

---

### B-2 — Das Kopfzeilenlogo ist ab 1440 px Breite waagerecht gestaucht

**Priorität P1** · **alle 29 Seiten** · Breiten 1440, 1920, 2560 px · **alle drei
Engines**

**Nachstellen:** Beliebige Seite bei 1920×1080 öffnen, Kopfzeile ansehen.

**Erwartet:** Das Logo behält sein Seitenverhältnis. Die Datei
`/assets/logo/logo-wachstum-h2.png` ist 943 × 181 px, Verhältnis **5,210**; das
`<img>` deklariert `width="943" height="181"`, also dasselbe Verhältnis.

**Tatsächlich gemessen** (`.brand img`, `getBoundingClientRect()`):

| Breite | Chromium | Firefox | WebKit |
| --- | --- | --- | --- |
| 1280 | 177,1 × 34 → 5,21 (richtig) | 177,1 × 34 → 5,21 | 177,1 × 34 → 5,21 |
| 1440 | 158,8 × 34 → **4,67** (−10 %) | 173,9 × 34 → 5,12 | 174,0 × 34 → 5,12 |
| 1920 | 110,8 × 34 → **3,26** (−37 %) | 132,5 × 34 → **3,90** (−25 %) | 133,1 × 34 → **3,92** |
| 2560 | 110,8 × 34 → **3,26** | 132,5 × 34 → **3,90** | 133,1 × 34 → **3,92** |

`object-fit` ist `fill`, das Bild wird also wirklich gequetscht und nicht
beschnitten. Bildschirmfoto `kopfzeile-chromium-1920.png`: Schriftzug und
Unterzeile „Akademie für Selbstbehauptung" sind sichtbar zusammengedrückt;
Vergleich `kopfzeile-chromium-1280.png`.

**Vermutete Ursache:** Die Kopfzeile ist eine Flex-Reihe in einem auf 1200 px
begrenzten `.wrap`. `.brand` ist `flex: 0 1 auto` mit `min-width: 0`, das Bild
hat `max-width: 100%` bei fester `height: 34px`. Ab 1440 px wird im
Knopf die lange Beschriftung „Kostenloses Probetraining" eingeblendet
(`span.cta-lang`); die Reihe braucht dann mehr Platz, als die 1200 px hergeben,
und der einzige Teil, der nachgibt, ist das Logo. Weil die Höhe fest ist, wird
es nicht kleiner, sondern schmaler.

**Vorschlag:** `.brand` am Schrumpfen hindern (`flex-shrink: 0`) oder dem Logo
`width: auto; height: 34px; flex: none` geben, damit es das Verhältnis behält,
und den Platz stattdessen bei den Navigationsabständen oder der
Knopfbeschriftung holen.

---

### B-3 — WebKit: Auf `/raeume/` liegt eine Überschrift über dem Text der Nachbarspalte

**Priorität P1** · Seite `/raeume/` · 768×1024 und 844×390 · **nur WebKit**

**Nachstellen:** WebKit, 768×1024, `/raeume/`, zur Zeile
`#sonderveranstaltung` scrollen.

**Erwartet:** „Sonderveranstaltung" bleibt in seiner Spalte.

**Tatsächlich gemessen** (`#sonderveranstaltung .index-name`):

- WebKit: Kasten 38…229, Textkante bei **265** → **36 px** über den Kasten
  hinaus, mitten in die Nachbarspalte, die bei etwa 250 beginnt.
- Chromium, gleiche Stelle, gleiche Größe: Textkante **158**, also 71 px
  **innerhalb** des Kastens.
- Bei 844×390: 10,5 px Überhang in WebKit.

Bildschirmfoto `raeume-sonderveranstaltung-webkit-768.png`: Das fette
„Sonderveranstaltung" liegt sichtbar auf „…die Raster oben passt", beide Texte
sind an der Stelle nicht mehr lesbar. Vergleich
`raeume-sonderveranstaltung-chromium-768.png`.

**Vermutete Ursache:** `hyphens: auto` ist gesetzt, aber WebKit trennt das
Kompositum „Sonderveranstaltung" in diesem Linux-Build nicht, Chromium und
Firefox schon. Ohne Trennung passt das Wort nicht in die 191 px breite Spalte
und läuft heraus, weil `overflow` auf `visible` steht.

**Einschränkung, die ich nicht ausräumen konnte:** Auf echtem macOS/iOS Safari
sind deutsche Trennmuster vorhanden; dort kann der Fehler ausbleiben. Das lässt
sich hier nicht prüfen (siehe „nicht getestet"). Unabhängig davon ist die Spalte
zu schmal für das Wort, wenn nicht getrennt wird.

**Vorschlag:** Für diese Spalte eine Notbremse setzen, die nicht von
Trennmustern abhängt, etwa `overflow-wrap: anywhere` oder
`hyphens: auto` zusammen mit einem weichen Trennzeichen im Text.

---

### B-4 — Bilder werden über ihre Pixelbreite gezogen, bis zum 5,3fachen

**Priorität P2** · 15 Bilddateien · ab 768 px, am stärksten bei 2560 px · alle
Engines

**Nachstellen:** `/kindertanz-yoga/` bei 2560×1440 öffnen, Kopfbild ansehen.

**Erwartet:** Ein Bild wird höchstens auf seine Pixelbreite gezogen.

**Tatsächlich gemessen.** Je Bild der schlimmste Fall; die Dateibreiten stammen
von der Platte (nicht aus `naturalWidth`, siehe W-3), die Kastenbreiten aus
`getBoundingClientRect()`. Gemessen mit **frischem Browserkontext je Route**
(siehe W-6).

| Bilddatei | Datei | größter Kasten | Faktor | `srcset`? | schlimmster Fall |
| --- | --- | --- | --- | --- | --- |
| `/assets/bilder/b2b-team.webp` | 480 px | 2560 px | **5,33×** | ja | `/kindertanz-yoga/` @ 2560 |
| `/assets/bilder/klangschalen-anwendung.webp` | 631 px | 2560 px | **4,06×** | ja | `/selfness/` @ 2560 |
| `/assets/bilder/defence-training-echt.webp` | 709 px | 2560 px | **3,61×** | **nein** | `/defence/` @ 2560 |
| `/assets/bilder/yoga-gruppe-inklusiv.webp` | 709 px | 2560 px | **3,61×** | ja | `/selfness/` @ 2560 |
| `/assets/bilder/systemische-arbeit-figuren.webp` | 850 px | 2560 px | 3,01× | ja | `/coaching/` @ 2560 |
| `/assets/bilder/fortbildung-wh2-weste.webp` | 850 px | 2560 px | 3,01× | **nein** | `/nextlevel/` @ 2560 |
| `/assets/bilder/elternfortbildung.webp` | 480 px | 1072 px | 2,23× | **nein** | `/coaching/` @ 1280 |
| `/assets/bilder/team-besprechung.webp` | 1181 px | 2560 px | 2,17× | ja | `/nextlevel/` @ 2560 |
| `/assets/bilder/fortbildung-gruppe.webp` | 1500 px | 2560 px | 1,71× | ja | `/nextlevel/` @ 2560 |
| `/assets/bilder/hero-startseite.webp` | 1536 px | 2560 px | 1,67× | ja | `/` @ 2560 |
| `/assets/bilder/fortbildung-seminarraum.webp` | 1600 px | 2560 px | 1,60× | ja | `/aktuelle-kurse/` @ 2560 |
| `/assets/bilder/deeskalation-stopp.webp` | 1600 px | 2560 px | 1,60× | ja | `/deeskalation-amt/` @ 2560 |
| `/assets/bilder/kind-superheld.webp` | 1600 px | 2560 px | 1,60× | ja | `/gewaltpraevention/` @ 2560 |
| `/assets/bilder/kinder-ausgrenzung.webp` | 1600 px | 2560 px | 1,60× | ja | `/sozialkompetenz/` @ 2560 |
| `/assets/bilder/fortbildungsplan-2026.webp` | 595 px | 691 px | 1,16× | **nein** | `/aktuelle-kurse/` @ 768 |

Vier Dateien haben **gar kein `srcset`**; dort kann der Browser nichts Besseres
wählen. Bei `b2b-team.webp` ist die größte vorhandene Datei 480 px breit und
wird auf 2560 px gezogen — das ist auf einem großen Monitor als Unschärfe zu
sehen (Bildschirmfoto `gross-2560x1440-b2b-team.png`, Kopfbereich).

**Vermutete Ursache:** Die Kopfbilder laufen randlos über die volle
Fensterbreite (`.photo-loop`, `.bilderband--breit`), während der Textinhalt bei
1200 px endet. Für diese randlosen Bänder fehlen große Varianten.

**Vorschlag:** Für die randlosen Bilder Varianten bis mindestens 2560 px
erzeugen und ins `srcset` aufnehmen; wo keine höher aufgelöste Vorlage existiert
(`b2b-team`, `elternfortbildung`), das Band in der Breite begrenzen statt das
Bild zu strecken.

---

### B-5 — WebKit: Die H1 auf `/allgemeine_geschaeftsbedingungen/` wird bei 320 px abgeschnitten

**Priorität P2** · Seite `/allgemeine_geschaeftsbedingungen/` · 320 px · **nur
WebKit**

**Erwartet:** Die Überschrift steht vollständig da.

**Tatsächlich gemessen:** `main h1` reicht von x = 20 bis **x = 329** bei einem
Sichtfenster von 320 — 9 px stehen außerhalb und sind wegen
`overflow-x: clip` nicht erreichbar. Chromium an derselben Stelle: 20…300, eine
Zeile, passt. Bildschirmfoto `agb-webkit-320-kopf.png`: Das Wort endet sichtbar
als „Geschäftsbedingunge"; Vergleich `agb-chromium-320-kopf.png`.

**Vermutete Ursache:** Dieselbe wie B-3 — WebKit trennt „Geschäftsbedingungen"
nicht. Gleiche Einschränkung zu echtem Safari.

**Vorschlag:** Wie B-3.

---

### B-6 — WebKit: Überschrift auf `/defence/` im Querformat 41 px aus dem Kasten

**Priorität P2** · Seite `/defence/` · 844×390 · **nur WebKit**

**Gemessen:** `section#kurse … div.reportage-text > h2` („Selbstverteidigungs­kurse"),
Kasten 377 px, Textkante **41,5 px** darüber hinaus. Bleibt innerhalb des
844 px breiten Sichtfensters, überschreibt aber den Spaltenrand.

**Vermutete Ursache:** Dieselbe Spurberechnung wie B-1, hier im zweispaltigen
Layout. Mit der dort vorgeschlagenen Änderung dürfte auch dieser Fall
verschwinden.

---

### B-7 — Die Beschriftung „Erwachsene" der Altersleiter steht über ihrer Bahn hinaus

**Priorität P3** · Seite `/defence/` · 768×1024 und 844×390 · **alle drei
Engines**

**Gemessen** (`.altersleiter-bahn--erwachsene .altersleiter-name`):

| Größe | Bahn endet bei | Text endet bei | Überhang | Sichtfenster |
| --- | --- | --- | --- | --- |
| 768×1024 | 730 | 755 | **25,3 px** | 768 |
| 844×390 | 802 | 817 | **15,5 px** | 844 |
| 1024×768 | 973 | 965 | kein | 1024 |
| 1280×800 | 1176 | 1156 | kein | 1280 |

Firefox weicht um 0,1 px ab, WebKit stimmt mit Chromium überein. Der Text bleibt
**innerhalb** des Sichtfensters, nichts wird abgeschnitten; er ragt nur über das
rechte Ende der Zeitachse hinaus (Bildschirmfoto
`defence-altersleiter-chromium-768x1024.png`).

**Vermutete Ursache:** `.altersleiter-bahn--erwachsene` ist absolut gesetzt mit
`left: 85.7%; width: 14.3%`. Bei 768 px sind das 89 px; „Erwachsene" braucht in
der Auszeichnungsschrift rund 114 px.

**Vorschlag:** Für die letzte Bahn `width: auto; right: 0` mit
`text-align: right` setzen oder die Beschriftung unterhalb der Achse führen.

---

### B-8 — WebKit meldet auf drei Seiten 6 px mehr Inhaltsbreite, Ursache nicht gefunden

**Priorität P3** · `/deeskalation-amt/`, `/nextlevel/`, `/sozialkompetenz/` ·
320 px · **nur WebKit**

**Gemessen:** Inhaltsbreite 326 bei `clientWidth` 320. Chromium und Firefox: 320.

Ich konnte **kein** verantwortliches Element benennen. Der Elementdurchlauf
findet nur Elemente, die von einem Vorfahren beschnitten werden (`.photo-loop`,
`.seitenkopf-satz` unter `header.seitenkopf--foto { overflow: clip }`) sowie den
absichtlich bei −9999 px geparkten Sprunglink. Entfernen des Mobilmenüs und des
Sprunglinks aus dem DOM ändert die 326 nicht (gemessen: 326 / 326 / 326).

Sichtbare Folgen habe ich keine gefunden; wegen `overflow-x: clip` entsteht auch
keine Rollleiste. Ich führe es auf, weil es gemessen ist, nicht weil ich es
erklären kann.

---

### B-9 — WebKit: Überschrift auf `/aktuelle-kurse/` 2,9 px aus dem Kasten

**Priorität P3** · `/aktuelle-kurse/` · 320 px · nur WebKit ·
`article.angebot > div > h2` („Fort- und Weiterbildungsprogramm 2026"), Kasten
280 px, Textkante 2,9 px darüber. Gleiche Ursache wie B-3/B-5, nur viel kleiner.

---

## 3. Geprüft und bestanden

Alle folgenden Punkte wurden gemessen, nicht geschätzt.

**Waagerechter Überlauf.** Außer den unter B-1, B-5 und B-8 genannten Fällen
hatte **keine** der 1044 Kombinationen eine Inhaltsbreite über der
Sichtfensterbreite. Insbesondere sind Chromium und Firefox bei **allen** 29
Routen und **allen** 12 Größen überlaufsfrei.

**Überlappende Elemente.** Der Überlappungsmelder (Kästen im normalen Fluss, die
sich zu mehr als 30 % der kleineren Fläche überschneiden) ergab über die gesamte
Matrix **null** Treffer. Der einzige echte Textkollisionsfall, B-3, entsteht
durch überlaufenden Text, nicht durch überlappende Kästen, und wurde von Hand
gefunden.

**Verdeckte Bedienelemente.** Der `elementFromPoint`-Test über bis zu 120
Bedienelemente je Seite ergab über die gesamte Matrix **null** Treffer. Kein
Knopf liegt unter einem Bild, kein Link unter einem Überlagerer.

**Bildverzerrung.** Außer dem Logo (B-2) ist **kein** Bild verzerrt. Der
Nachlauf mit frischem Kontext über 6 Größen × 29 Routen fand genau eine
verzerrte Datei.

**Navigation, Umschaltpunkt 1100 px.** Bei allen Größen über 1100 px ist
`.site-nav` sichtbar und `.nav-toggle` auf `display:none`; bei allen Größen bis
1100 px umgekehrt. Keine einzige echte Abweichung — die 22 Rohtreffer gingen
sämtlich auf Seitenaufrufe zurück, bei denen der Messserver das Stylesheet mit
404 beantwortet hatte (W-1), und waren nach Wiederholung sauber.

**Mobilmenü im Querformat 844×390** (die ausdrückliche Frage des Auftrags):
Das Menü ist mit 1438 px Inhalt deutlich höher als der 390 px hohe Bildschirm,
aber `overflow-y: auto` macht es rollbar. Nach Öffnen beider Klappgruppen
(`details.mobile-menu-cat`) sind **alle 22 Ziele** erreichbar und anklickbar, in
allen drei Engines, bei 844×390 und bei 320×568:

| Engine | Größe | Ziele | nicht erreichbar | nicht klickbar | Trefferhöhe < 44 px |
| --- | --- | --- | --- | --- | --- |
| Chromium | 844×390 | 22 | 0 | 0 | 0 |
| Chromium | 320×568 | 22 | 0 | 0 | 0 |
| Firefox | 844×390 | 22 | 0 | 0 | 0 |
| Firefox | 320×568 | 22 | 0 | 0 | 0 |
| WebKit | 844×390 | 22 | 0 | 0 | 0 |
| WebKit | 320×568 | 22 | 0 | 0 | 0 |

Der Schließknopf misst 44 × 44 px und ist sichtbar; nach Klick ist das Menü zu
(`classList.contains('open')` → `false`). Bildschirmfotos
`menue-quer-offen-*-844x390-oben.png` und `-unten.png`. Einschränkung ohne
Befundcharakter: im Querformat sind nur rund vier Einträge gleichzeitig zu
sehen, man muss viel rollen.

**Große Monitore 1920 und 2560.** Der Inhalt zerfällt nicht. `.wrap` ist auf
1200 px begrenzt, der Leerrand beträgt je Seite 360 px bei 1920 und 680 px bei
2560; der Textsatz bleibt lesbar schmal und zentriert
(`gross-2560x1440-b2b-team.png`, `gross-1920x1080-start-oben.png`). Keine
Überlappung, kein Überlauf, keine leeren Platzhalterflächen. Die beiden echten
Mängel auf großen Schirmen sind das gestauchte Logo (B-2) und die zu groß
gezogenen Bilder (B-4).

**200 % Zoom bei 1280×800**, umgesetzt als Fenster 640×400 ohne
`deviceScaleFactor`, auf `/`, `/raeume/`, `/shop/`, `/kontakt/`, `/hrt/`,
`/defence/`, `/datenschutz/`, `/ferienprogramm/` in allen drei Engines: **24 von
24 Kombinationen sauber**. Kein waagerechter Überlauf, nichts abgeschnitten,
keine Überlappung, kein verdecktes Bedienelement, nichts verloren. Das ist das
beste Ergebnis der ganzen Matrix.

**Die neuen `tel:`-Links mit geschützten Leerzeichen** auf `/zahlungsweisen/`
und `/datenschutz/` (ausdrücklich erbeten): **0 Befunde** bei 320 px, 360 px und
200 % Zoom in allen drei Engines. Messwerte bei 320 px, Chromium:

| Seite | Link | Breite `<a>` | Inhaltskasten des Absatzes | Abstand zum Rand | Zeilen | Trefferhöhe |
| --- | --- | --- | --- | --- | --- | --- |
| `/zahlungsweisen/` | `tel:+4943311340064` | 100 px | 280 px | 41,2 px frei | 1 | 44 px |
| `/datenschutz/` | `tel:+4943311340064` | 133 px | 280 px | 69,3 px frei | 1 | 33 px |
| `/datenschutz/` | `tel:+4943311340064` (2.) | 100 px | 280 px | 41,2 px frei | 1 | 44 px |

Bei 200 % Zoom bleibt es dabei (Link 100 px in 460 px Inhaltskasten). Die
Nummern laufen nirgends aus ihrem Kasten und nirgends über das Sichtfenster.
Grund: `body { overflow-wrap: break-word }` erlaubt dem Browser notfalls auch
innerhalb der mit geschützten Leerzeichen verbundenen Zeichenkette umzubrechen.
Belegt durch Gegenprobe: dieselbe Zeichenkette mit
`overflow-wrap: normal; word-break: keep-all` in einen 80-px-Absatz gesetzt läuft
**170,4 px** heraus und wird vom Melder erkannt — der Melder ist also nicht
blind, die Seite ist in Ordnung. Ein zusätzlicher Melder über **alle** Texte mit
geschützten Leerzeichen und alle `tel:`/`mailto:`-Links fand über die gesamte
Matrix **null** Treffer.

**Die geänderten Rechtsseiten** (`/widerruf/`, `/datenschutz/`,
`/cookie-richtlinie-eu/`, `/zahlungsweisen/`, `/versand__lieferung/`) wurden
vollständig neu gegen den aktuellen Build vermessen, in allen 12 Größen und
allen drei Engines, und sind in allen 180 Kombinationen sauber — abgesehen vom
überall gleichen Kopfzeilenlogo (B-2).

**Konsolenfehler und fehlgeschlagene Anfragen.** Nach Abzug der Werkzeugfehler
(W-1) und der absichtlich gesperrten Fremdserver bleibt **kein einziger**
Konsolenfehler und **keine** fehlgeschlagene Anfrage übrig. Insbesondere:

- `/assets/hrt/marke.mp4` meldete in WebKit zwölfmal „Load request cancelled".
  Nachgemessen: Das Video lädt, `readyState` = 4, `videoWidth` = 848, HTTP 200.
  Das ist das übliche Abbrechen einer Bereichsanfrage bei
  `<video preload="metadata">`, kein Fehler.
- Die Seite lädt keine Fremdressourcen: kein `<iframe>`, kein externes
  `<img>` oder `<script>` im gesamten Build. Die gesperrten Hosts
  (`*.pages.dev`, `www.youtube-nocookie.com`) werden nur als Linkziele genannt.

---

## 4. Widerlegte Befunde und Werkzeugfehler

Dieser Abschnitt ist nach dem Briefing wichtiger als ein neuer Befund. Jeder
Punkt ist ein Fehler **meines** Messaufbaus oder eines Projektwerkzeugs, den ich
selbst erzeugt und dann nachgewiesen habe. Ohne diese Korrekturen hätte dieser
Bericht grob falsche Zahlen genannt.

### W-1 — `mess-server.py` beantwortet vorhandene Dateien mit 404

Das ist der wichtigste Werkzeugbefund, weil er **jede** Aussage über fehlende
Dateien in **jeder** Runde betrifft.

In der Matrix traten 62 fehlgeschlagene Anfragen auf, darunter 404 für
`/css/fonts.css`, `/gebaut/Grundlayout.BsTRbx2-.css`, die Schriftdateien, das
Logo und ganze Seitendokumente. **Alle diese Dateien liegen auf der Platte**
(mit `ls` geprüft).

Mechanismus, in der Standardbibliothek nachgelesen und reproduziert:
`SimpleHTTPRequestHandler.send_head()` fängt **jeden** `OSError` beim Öffnen der
Datei ab und antwortet darauf mit `404 "File not found"`:

```python
try:
    f = open(path, 'rb')
except OSError:
    self.send_error(HTTPStatus.NOT_FOUND, "File not found")
```

Beweis durch Nachstellen: eine zweite Instanz desselben Servers mit
`ulimit -n 64` gestartet, 120 Verbindungen offen gehalten, dann 40 Anfragen auf
eine **vorhandene** Datei → **40 von 40 mit HTTP 404** beantwortet. Ohne die
offenen Verbindungen: 200 von 200 mit HTTP 200.

Gegenprobe am echten Messserver: 1600 Anfragen mit bis zu 100 gleichzeitigen
Verbindungen → ausnahmslos 200. Die 404 traten nur auf, während drei
Browsermatrizen gleichzeitig liefen. Alle 25 betroffenen Kombinationen wurden
einzeln nachgeprüft (2 Durchläufe je Kombination, 50 Läufe): **49 sauber**, ein
erneuter Zufallstreffer, der bei 10 weiteren Wiederholungen derselben
Kombination **0 von 10** mal auftrat.

**Folge für die Bewertung:** Alle daraus abgeleiteten Treffer — 62
fehlgeschlagene Anfragen, 36 Konsolenfehler, 22 Navigations-, 17 Menü- und 13
Bildbefunde — sind Messausfälle, keine Seitenfehler. Wenn das Stylesheet mit 404
beantwortet wird, fehlt die Regel `@media (width<=1100px){.nav-toggle{display:flex}}`,
und der Melder sieht folgerichtig „Menüknopf fehlt".

**Empfehlung:** Jede 404-Meldung gegen diesen Server durch Wiederholung
bestätigen, bevor sie als Befund gilt. Dauerhaft ließe sich das abstellen, indem
`send_head` zwischen „Datei existiert nicht" (404) und „Datei lässt sich gerade
nicht öffnen" (503) unterscheidet.

### W-2 — `browserOptionen()` startet für alle drei Engines Chromium

Das Briefing verweist auf `werkzeuge/pfade-finden.cjs`. Dessen
`browserOptionen()` setzt `executablePath` aus `process.env.CHROME_PATH`
(hier `/usr/bin/google-chrome`) — **unabhängig von der Engine**. Wer der
Anleitung folgt und die Optionen an alle drei Engines gibt, misst dreimal
Chromium.

Beleg: `pw.webkit.launch(browserOptionen())` brach ab, im Playwright-Protokoll
steht `<launching> /usr/bin/google-chrome --inspector-pipe --headless`. Der
`firefox`-Lauf lief sogar durch — in der Prozessliste gab es dabei **keinen
einzigen** Firefox-Prozess, nur `chromium-1243/.../chrome`.

Behoben, indem Firefox und WebKit ohne `executablePath` starten; danach meldet
Playwright `/opt/pw-browsers/firefox-1543/firefox/firefox` (Version 155.0) und
`/opt/pw-browsers/webkit-2359/pw_run.sh` (Version 26.6). Jeder Lauf protokolliert
seitdem die tatsächlich gestartete Binärdatei.

Das Projektwerkzeug `werkzeuge/browsermatrix.cjs` ist davon **nicht** betroffen,
es startet korrekt mit `pw[name].launch(name === 'chromium' ? … : {})`.

### W-3 — `naturalWidth` taugt nicht für Dateigrößen (bestätigt)

Die Warnung des Briefings ließ sich belegen: `/assets/raeume/kursraum-leer-480.avif`
ist 480 px breit, `naturalWidth` meldete **262**. Alle Dateibreiten in diesem
Bericht stammen daher aus einem Verzeichnis von 288 Bilddateien, das direkt von
der Platte gelesen wurde (PNG/JPEG/WebP/GIF aus den Dateiköpfen, 55 AVIF über
`createImageBitmap`). Für **Verzerrung** ist `naturalWidth` dagegen brauchbar,
weil sich der Dichtefaktor im Seitenverhältnis herauskürzt.

### W-4 — Die im Auftrag genannte Überlaufprüfung kann auf dieser Seite nie anschlagen

Der Auftrag nennt `document.documentElement.scrollWidth > innerWidth`. Die Seite
setzt `html, body { overflow-x: clip }`. Damit wächst `scrollWidth` **nie** über
`clientWidth` hinaus, und die Prüfung meldet auf jeder Seite, bei jeder Breite,
in jeder Engine „sauber" — auch dann, wenn Inhalt abgeschnitten wird.

Beleg: Ein künstlich eingefügtes 1200 px breites Element auf `/kontakt/` bei
390 px ließ `scrollWidth` unverändert bei 390. Erst nach Lösen der Klemme
(`overflow-x: visible`) zeigte sich die Inhaltsbreite von 1200.

Deshalb misst dieser Bericht zweigleisig: die Inhaltsbreite bei kurzzeitig
gelöster Klemme (`overflow-x: clip` erzeugt anders als `hidden` keinen
Rollbehälter, das Layout ändert sich dadurch nicht) und zusätzlich jede
Elementkante einzeln. **Ohne diese Korrektur wären B-1 und B-5 unentdeckt
geblieben** — und das sind gerade die Fälle, in denen Text wirklich verloren
geht.

### W-5 — Vier Fehlerquellen in meinem eigenen Melder, die ich erst nachgewiesen habe

Die erste Fassung meines Werkzeugs meldete auf 320 px nur 12 von 29 Routen als
sauber. Alle Abweichungen waren Messfehler:

1. **Geschlossene `<details>` erzeugen Geisterkästen.** `::details-content` hat
   `content-visibility: hidden`; der Inhalt wird nicht gezeichnet, liefert aber
   weiter das Rechteck aus dem letzten Layout. Gemessen auf `/hrt/`: ein `<p>`
   in einem zugeklappten `details` meldet 280 × 112 px bei y = 17962, mit
   `display:block`, `visibility:visible`, `opacity:1`. Diese Phantome lagen auf
   echtem Inhalt und erzeugten je Seite bis zu 13 Scheinüberlappungen.
2. **Hüllrechtecke von `display:inline` über mehrere Zeilen sind keine Kästen.**
   Auf `/coaching/` bricht der Mail-Link über zwei Zeilen; sein Hüllrechteck
   252 × 47 px umschließt den nachfolgenden Knopf „kopieren" vollständig,
   obwohl beide sauber hintereinanderstehen. Derselbe Effekt ließ den
   Verdeckungstest anschlagen, weil die Mitte des Hüllrechtecks in die
   Zeilenlücke fällt. Behoben durch Ausschluss von `display:inline` und durch
   Messen am **ersten** Zeilenkasten.
3. **`scrollWidth` misst Pseudoelemente mit.** Alle `<summary>` auf `/hrt/`
   meldeten 3 px Textüberlauf; `summary` ist `display:flex` mit einem `::after`
   von 9 px, die Textzeile endet aber 41 px **innerhalb** des Kastens. Behoben
   durch Messen der echten Textkanten über Ranges.
4. **`selectNodeContents()` misst Kindelemente mit.** Das war der folgenschwerste
   Fehler: Der Navigationslink „Leistungen" enthält ein `<svg>`-Pfeilchen, das
   bauartbedingt knapp neben dem Linkkasten sitzt (Kasten endet bei 925, Pfeil
   bei 925…936). Daraus wurden **11 px „Text läuft aus dem Kasten" auf jeder
   Seite ab 1440 px Breite** — allein in Firefox 115 Scheintreffer, und die
   Tabelle zeigte 0/29 für 1440, 1920 und 2560. Die reinen Textknoten enden bei
   920, also 5 px **innerhalb**. Behoben durch Messen ausschließlich der direkten
   Textknoten.

Nach allen vier Korrekturen: 29 von 29 Routen bei 320 px sauber, bei
unveränderter Empfindlichkeit (siehe „Positivprobe" unten).

### W-6 — Ein geteilter Browserkontext verfälscht die `srcset`-Auswahl

Die Matrix benutzt eine Seite für alle 29 Routen. Chromium nimmt dann einen
bereits zwischengespeicherten kleineren `srcset`-Kandidaten, statt einen
größeren zu holen. In der Matrix meldete Chromium für das Kopfbild von
`/sozialkompetenz/` bei 1280 px `currentSrc = kinder-ausgrenzung-480.webp`,
Faktor 2,67 — ein scheinbar schwerer Qualitätsmangel. Einzeln geladen nimmt
dasselbe Chromium `kinder-ausgrenzung.webp` mit `naturalWidth` 1280: kein
Befund. Firefox und WebKit waren schon in der Matrix richtig.

Betroffen waren drei Dateien (`kinder-ausgrenzung-480`, `deeskalation-stopp-480`,
`fortbildung-seminarraum-480`). Die Tabelle in B-4 stammt deshalb aus einem
eigenen Lauf mit **frischem Kontext je Route**.

### W-7 — Weitere Scheintreffer, die keine Befunde sind

- **Hängende Satzzeichen.** WebKit meldete auf acht Seiten 7–13 px Textüberlauf
  an Zitaten. Nachgemessen auf der Startseite bei 1280 px: Das öffnende `„`
  steht bei x = 92, der Kasten beginnt bei 104 — 12 px Überhang nach **links**,
  in einen Innenabstand von 64 px hinein. Ursache ist
  `hanging-punctuation: first last`, das nur WebKit umsetzt; Chromium und
  Firefox kennen die Eigenschaft nicht. Das ist gewollte Typografie, nichts wird
  beschnitten.
- **Faule Bilder in der Wischleiste.** Auf `/raeume/` galt ein Bild als „nicht
  geladen". Es steht bei x = 527…757 in einem 280 px breiten
  `overflow-x: auto`-Streifen und trägt `loading="lazy"`. Nach
  `scrollIntoView` plus `scrollLeft = scrollWidth` waren alle drei Bilder
  geladen. Das ist genau das, was `loading="lazy"` tun soll.
- **Nicht gescrollt heißt nicht geladen.** Ohne vollständigen Durchlauf der
  Seite meldete der erste Lauf 64-mal „Bild fehlt"; die Bilder tragen
  `loading="lazy"`. Das Messskript scrollt seitdem erst durch und wartet auf
  `img.complete`.
- **Absichtlich geparkte Elemente.** `a.skip-link` und die Honigtopffelder
  `p.feld-falle` (`position:absolute; left:-9999px; aria-hidden="true"`) sind
  kein Überlauf.
- **SVG-Geometrie.** Formen innerhalb eines `<svg>` messen gegen den
  SVG-Ausschnitt. Auf der Startseite reicht `g.ebene--fern` bis x = −2, das
  `<svg>` steht bei 20…300, die Inhaltsbreite bleibt 320.
- **Das Mobilmenü ist im Ruhezustand kein Überlauf.** Es ist
  `position:fixed; visibility:hidden; transform:translateX(100%)`.
- **Zugeklappte Menügruppen sind nicht „unerreichbar".** Mein erster
  Querformattest meldete 11 von 20 Menüpunkten als nicht erreichbar. Sie lagen
  in zwei zugeklappten `details.mobile-menu-cat`. Nach Öffnen über das
  `summary`: alle erreichbar (siehe Abschnitt 3).

### Positivprobe des Messwerkzeugs

Damit „null Befunde" etwas bedeutet, wurden auf einer geladenen Seite künstliche
Fehler eingebaut und geprüft, ob jeder Melder anspringt. Ergebnis **8 von 8**,
bei unverändert leerem Ausgangsbefund auf derselben Seite:

| Melder | künstlicher Fehler | Reaktion |
| --- | --- | --- |
| waagerechter Überlauf | 1200 px breites `div` | Inhaltsbreite 1200 (+810 px), Element benannt |
| Text abgeschnitten | 60-px-Kasten, `overflow:hidden` | 314,6 px, als abgeschnitten erkannt |
| Text aus dem Kasten | 60-px-Kasten, `overflow:visible` | 289,2 px |
| Überlappung | zwei Absätze, `margin-top:-45px` | 390 × 45 px, 90 % |
| verdecktes Bedienelement | Knopf unter `position:absolute`-Fläche | erkannt, Verdecker benannt |
| Bildverzerrung | Logo in 80 × 300-Kasten, `object-fit:fill` | erkannt |
| Konsolenfehler | `console.error` | erfasst |
| fehlgeschlagene Anfrage | `fetch` auf nicht vorhandene Datei | HTTP 404 erfasst |
| enger Elternkasten (`tel:`) | NBSP-Kette mit `word-break:keep-all` | 170,4 px |

---

## 5. Nicht getestet, mit Grund

- **Echte Geräte und echtes Safari.** Gemessen wurde WebKit 26.6 unter Linux,
  nicht Safari auf iOS oder macOS. Für B-3 und B-5 ist das erheblich: Beide
  hängen daran, dass WebKit deutsche Wörter nicht trennt. Auf einem Apple-Gerät
  mit deutschen Trennmustern können sie ausbleiben. **Diese beiden Befunde
  gehören auf einem echten iPhone und in echtem Safari nachgeprüft**, bevor
  daran etwas geändert wird. B-1 dagegen betrifft die Spurberechnung im Raster
  und ist von Trennmustern unabhängig.
- **Anzeigedichte über 1.** Alle Messungen liefen mit
  `devicePixelRatio = 1`. Retina-Schirme (dpr 2–3) wählen andere
  `srcset`-Kandidaten; die Faktoren in B-4 wären dort noch ungünstiger. Das
  wurde nicht gemessen, weil der Auftrag Fenstergrößen vorgibt und für den
  200-%-Fall ausdrücklich das Halbieren der Fenstergröße statt
  `deviceScaleFactor` verlangt.
- **Berührungsbedienung.** Alle Klicks und Wischbewegungen wurden mit der Maus
  bzw. programmgesteuert ausgelöst, nicht mit echten Berührungsereignissen; die
  Kontexte hatten `hasTouch` nicht gesetzt. Das Rollen der Wischleiste wurde über
  `scrollLeft` geprüft, nicht durch eine Wischgeste.
- **Querformat 390×844 gedreht auf echten Geräten**, Bildschirmtastatur,
  Adressleiste, die sich beim Scrollen einklappt, und daraus folgende
  Höhensprünge (`100vh`-Verhalten). Im Fenster nicht nachstellbar.
- **Formularabsendungen.** Nach den harten Grenzen des Briefings wurde kein
  Formular abgeschickt und keine `mailto:`- oder `tel:`-Navigation ausgelöst.
  Geprüft wurde nur die Darstellung der Links.
- **Fremdserver.** `*.pages.dev` und `www.youtube-nocookie.com` sind gesperrt;
  das Messskript bricht zusätzlich jede Anfrage ab, die nicht an
  `127.0.0.1:8097` geht. Da der Build keine Fremdressourcen einbindet, bleibt
  davon nichts ungeprüft außer dem Verhalten eingebetteter Videos nach dem
  Einwilligen.
- **Bewegung und Animationen.** Alle Kontexte liefen mit
  `reducedMotion: 'reduce'`. Das ist für eine Layoutprüfung die richtige
  Einstellung, weil die Seite Inhalt sonst über
  `html.bewegt .reveal[data-aus] { opacity: 0 }` einblendet und noch nicht
  eingeblendete Abschnitte aus jeder Sichtbarkeitsprüfung herausfielen — das
  Werkzeug würde zu wenig melden. Unter `reduce` gilt
  `.reveal { opacity: 1 !important; transform: none }`, also der Ruhezustand.
  **Das Layout während laufender Einblendungen wurde damit nicht geprüft.**
- **Ursache von B-8.** Die 6 px zusätzlicher Inhaltsbreite in WebKit konnte ich
  keinem Element zuordnen.
- **Trefferflächen, Kontrast, Vorlesesoftware, Tastaturreihenfolge, Ladezeiten.**
  Nicht Gegenstand von Abschnitt 5; gehören zu den Abschnitten anderer Prüfer.
  Eine Ausnahme ist im Rahmen der Menüprüfung mitgemessen: alle 22 Ziele des
  Mobilmenüs sind mindestens 44 px hoch.

---

## 6. Kurzfassung

Chromium und Firefox haben bei allen 29 Routen und allen 12 Größen **keinen**
waagerechten Überlauf, **keine** Überlappung und **kein** verdecktes
Bedienelement. Bei 200 % Zoom sind alle 24 geprüften Kombinationen sauber. Das
Mobilmenü ist auch im Querformat 844×390 vollständig bedienbar.

Zu beheben sind drei Dinge mit Gewicht: das ab 1440 px auf **jeder** Seite
gestauchte Kopfzeilenlogo (B-2, alle Engines), der WebKit-Fall auf `/defence/`,
bei dem unterhalb von 380 px Fensterbreite eine Überschrift verloren geht (B-1),
und die Textkollision auf `/raeume/` in WebKit (B-3). Dazu kommen 15 Bilder, die
auf großen Schirmen bis zum 5,3fachen ihrer Pixelbreite gezogen werden (B-4).

Beim Lesen älterer Berichte ist Vorsicht geboten: Die im Auftrag genannte
Standardprüfung auf waagerechten Überlauf kann auf dieser Seite wegen
`overflow-x: clip` **nie** anschlagen (W-4), der Messserver beantwortet unter
Last vorhandene Dateien mit 404 (W-1), und wer den Startoptionen des Projekts
folgt, misst dreimal Chromium statt dreier Engines (W-2).
