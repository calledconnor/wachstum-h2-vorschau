# Mobile-Audit — Abschnitt 13 „Mobile First"

Stand: 24.12.2026 · Zweig `claude/relaxed-euler-00lcsx` · Commit `293e559`
Prüfer: Mobile-UX- und Frontend-Agent
Aufnahmen: `pruefung/final-qa/screenshots/mobil/`

> **Dieser Bericht wird fortlaufend ergänzt.** Alles unter „Geprüft und
> bestanden" und „Befunde" ist abgeschlossen und belegt. Was noch
> aussteht, steht unten unter „Noch nicht geprüft".

---

## Prüfumfang

**29 Routen** (alle `index.html` unter `dist/`):
`/`, `/agb/`, `/aktuelle-kurse/`, `/allgemeine_geschaeftsbedingungen/`,
`/bestellung_bestaetigen__absenden/`, `/coaching/`, `/cookie-richtlinie-eu/`,
`/datenschutz/`, `/deeskalation-amt/`, `/defence/`, `/ferienprogramm/`,
`/gewaltpraevention/`, `/hrt/`, `/impressum/`, `/kindertanz-yoga/`,
`/kontakt/`, `/nextlevel/`, `/raeume/`, `/selfness/`, `/shop/`,
`/sozialkompetenz/`, `/teamberatung/`, `/ueber-uns/`, `/versand__lieferung/`,
`/vertrag-widerrufen/`, `/wh2-selfness-b2b/`, `/widerruf/`,
`/widerruf_fuer_digitale_inhalte/`, `/zahlungsweisen/`

**11 Breiten:** 320×568, 340×740, 360×800, 375×667, 390×844, 400×800,
430×932, 500×800, 600×800, 700×900, 844×390 (Querformat).
Dazu 195×422 bei `deviceScaleFactor 2` als 200-%-Seitenzoom eines
390-pt-Telefons.

**Browser:** Chromium 158.0.8127.36 und **WebKit 26.6** (Safari-Engine).
WebKit ist in dieser Umgebung inzwischen vorhanden — `pruefung/r19/RESTPUNKTE.md`
R-09 („WebKit nicht installiert") ist damit überholt.

---

## Geprüft und bestanden

| # | Prüfpunkt | Ergebnis |
|---|---|---|
| 1 | Waagerechter Überlauf `scrollWidth > innerWidth` | **BESTANDEN.** 29 Routen × 11 Breiten in Chromium, 29 Routen bei 390 px in WebKit: `document.documentElement.scrollWidth` ist auf **jeder** Messung exakt gleich `innerWidth`. Kein einziger Überlauf. |
| 2 | Elemente über dem Rand (`right > innerWidth+1`) | **BESTANDEN.** Alle Treffer sind die absichtlich übergroßen Kopfbildfotos (`.photo-loop img`, 1,02–1,12-fach skaliert für die Bildbewegung) innerhalb von `.seitenkopf--foto { overflow:clip }` bzw. `.hero { overflow:clip }`. Sie werden sauber beschnitten und erzeugen keine Scrollbreite. |
| 3 | Zeichen pro Zeile ≤ 85 | **BESTANDEN.** 853 gemessene Textblöcke bei 390 px: Minimum 2, Median **34**, 90. Perzentil **42**, 99. Perzentil 46, Maximum 46. Kein Block über 85. (Ein Treffer mit 106 war die Honigfalle `p.field-group` auf `/raeume/`, ein `select` mit Optionstexten — kein Fließtext.) |
| 5 | Wischleisten mit sichtbarem Hinweis | **BESTANDEN**, siehe Einzelnachweis unten. |
| 9 | `100vh` statt `100dvh`/`svh` | **BESTANDEN.** `grep` über `src/` und über das gebaute CSS in `dist/`: **null** Vorkommen von `vh`. Es werden ausschließlich `svh` benutzt (7 Stellen, u. a. `seitenkopf.css:67 max-height:40svh`, `hrt.css:36 clamp(480px, calc(100svh - var(--kopfhoehe,76px)), 760px)`). Die Browserleiste am Telefon kann damit nichts abschneiden. |
| — | WCAG 2.2 · 1.4.10 Reflow bei 320 px | **BESTANDEN.** Alle 29 Routen bei 320×568: `scrollWidth = 320`, kein zweidimensionales Scrollen, kein überstehendes Element. |
| — | JavaScript-Fehler | **BESTANDEN.** 29 Routen × 2 Engines, `pageerror` und `console.error` mitgeschnitten: **0 Fehler** in Chromium, **0 in WebKit**. |
| — | Mobiles Menü | **BESTANDEN bis auf M-007.** In beiden Engines bei 390×844, 320×568 und 844×390: Menü öffnet, `overflow-y:auto` (scrollbar), Hintergrund gesperrt (`body{overflow:hidden}`, `html{overflow:clip}`), **alle 20 Einträge ≥ 44 px hoch**, Verhalten in Chromium und WebKit identisch. Das Negativ-Logo im Menükopf ist korrekt hell auf Schwarz. |

### Nachweis zu Punkt 5 — Wischleisten

| Ort | Überlauf bei 390 px | Sichtbarer Hinweis |
|---|---|---|
| `nav.abschnitte > ul` auf `/aktuelle-kurse/` (+105 px), `/defence/` (+366 px), `/nextlevel/` (+32 px) | ja | **Ja** — `mask-image: linear-gradient(90deg,#000 calc(100% - 44px),transparent)`. In der Aufnahme nachgesehen: der letzte Knopf blendet sichtbar aus. |
| `ul.abschnitte-band` auf `/hrt/` (+386 px) | ja | **Ja** — gleiche 44-px-Maske, dazu `scroll-snap-type:x proximity`. |
| `div.raum-bilder` auf `/raeume/` (+559 px) | ja | **Ja** — `flex:0 0 82%`, das Folgebild lugt mit 18 % herein. Dazu `role="group"` und `:focus-visible`-Rahmen. In der Aufnahme bestätigt. |
| `section.scroll` mit Tabellen auf `/shop/` (+172 px, +112 px) | ja | **Ja** — sichtbarer Satz „Seitlich wischen, um alle Spalten zu sehen." **plus** `aria-label="… Tabelle waagerecht scrollen"`. In der Aufnahme bestätigt. |
| `table` auf `/hrt/` | **nein** | Die Tabelle bricht unter 760 px in gestapelte Zeilen um; jede Zelle trägt über `td::before { content: attr(data-weg) }` ihren Spaltennamen. Keine abgeschnittene Tabelle. Vorbildlich gelöst. |

**Keine abgeschnittene Tabelle und keine Wischleiste ohne Hinweis gefunden.**

### Scrollstrecke je Seite bei 390 px (Punkt 7)

| Route | px | über 12 000? |
|---|---|---|
| `/datenschutz/` | **79 951** | ja — siehe M-006 |
| `/hrt/` | 23 459 | ja — gerechtfertigt: längste Leistungsseite, mit `nav.abschnitte` als Sprungleiste |
| `/widerruf/` | 16 871 | ja — siehe M-005 |
| `/allgemeine_geschaeftsbedingungen/` | 16 751 | ja — siehe M-005 |
| `/shop/` | 14 544 | ja — gerechtfertigt: Warenliste mit Sprungleiste `nav.shop-catnav` |
| `/defence/` | 12 905 | ja — gerechtfertigt: fünf Gruppen + acht Orte, mit Sprungleiste |
| `/raeume/` | 12 062 | knapp — gerechtfertigt |
| `/nextlevel/` | 10 975 | nein |
| `/aktuelle-kurse/` | 9 610 | nein |
| übrige 20 Routen | 1 639 – 8 457 | nein |

Median aller 29 Routen: **6 324 px** (7,5 Bildschirmhöhen). Das ist für
eine Inhaltsseite angemessen.

---

## Befunde

### M-001 · Der Menüknopf verlässt bei 200 % Seitenzoom das Fenster — die Navigation ist dann nicht erreichbar

| | |
|---|---|
| Priorität | P1 hoch |
| Seite | alle 29 Routen (Kopfzeile) |
| Komponente | `src/styles/komponenten.css` ~Z. 60–80, `a.brand` / `header#oben .wrap` |
| Browser | Chromium **und** WebKit |
| Bildschirm | 195 × 422 bei `deviceScaleFactor 2` (= 200 % Seitenzoom auf 390 pt) |
| Status | FEHLGESCHLAGEN |

**Schritte zum Nachstellen**
1. Fenster auf 195 × 422 setzen (oder in iOS Safari „Seitenzoom 200 %" auf
   einem 390-pt-Telefon einstellen).
2. Irgendeine Seite öffnen.
3. Den Menüknopf oben rechts suchen.

**Erwartet** Der Menüknopf bleibt erreichbar. WCAG 2.2 · 1.4.4 „Textgröße
ändern" verlangt 200 % ohne Verlust von Inhalt **oder Funktion**.
**Tatsächlich** Der Knopf liegt vollständig außerhalb des Fensters und wird
von `html{overflow-x:clip}` verdeckt. Die Seite hat dann **keine**
Navigation mehr — nur noch die Fußzeile.
**Gemessen**

| Fensterbreite | Knopf links / rechts | innerhalb? |
|---|---|---|
| 390 px | 326 / 370 | ja |
| 320 px | 256 / 300 | ja |
| 280 px | 221 / 260 | ja |
| **255 px** | 221 / 257 | **nein (Chromium, erste Breite mit Überhang)** |
| **232 px** | 221 / 233 | **nein (WebKit, erste Breite mit Überhang)** |
| 195 px | 221 / 257 | nein — `elementFromPoint` in der Knopfmitte liefert das Logo, nicht den Knopf |

`document.querySelector('button.nav-toggle').getBoundingClientRect()` ergibt
bei `innerWidth = 195` ein `left` von **221** — der Knopf beginnt 26 px
hinter dem rechten Fensterrand.

**Vermutete Ursache** `a.brand` ist ein Flex-Element mit `flex: 0 0 auto`
und einer Eigenbreite von **177,125 px** (das Logo `logo-wachstum-h2.png`
mit `height:34px; width:auto`, `src/styles/komponenten.css:73`). Dazu
`.wrap { padding: 0 20px }` = 40 px und der 36–44 px breite Knopf. Die
Summe ist rund 265 px; darunter wächst die Flex-Zeile über den Behälter
hinaus statt umzubrechen oder das Logo zu verkleinern.
Abhilfeansatz (nicht umgesetzt, Abschnitt 1 des Briefings): `a.brand`
`min-width:0` geben und `.site-header .brand img { max-width:100%;
height:auto }` oder unterhalb ~280 px auf die kurze Bildmarke wechseln.

**Einordnung, ehrlich:** bei keiner realen Gerätebreite (320–430 px) tritt
das auf. Es betrifft ausschließlich den Fall „Seitenzoom", den iOS Safari
und Chrome für Android aber beide anbieten und der bei der Zielgruppe
(Eltern, Fachkräfte, ältere Besucher) tatsächlich benutzt wird.

---

### M-002 · Die Startseiten-Überschrift wird bei 200 % Seitenzoom am rechten Rand abgeschnitten

| | |
|---|---|
| Priorität | P3 klein |
| Seite | `/` |
| Komponente | `div.wrap.hero-inner` (Raster) → `main h1` |
| Browser | Chromium und WebKit, gleiches Verhalten |
| Bildschirm | 195 × 422 @2 |
| Status | FEHLGESCHLAGEN |

**Erwartet** „Wachstum²" passt in die Spalte oder bricht um.
**Tatsächlich** Das `h1` ist 190 px breit und beginnt bei x = 20 → rechter
Rand bei **210 px** in einem 195 px breiten Fenster. Die hochgestellte ²
wird von `header.hero { overflow:clip }` abgeschnitten.
**Gemessen** `h1`: `left=20 right=210 width=190`, `innerWidth=195`,
Überhang **15 px**. `h1.scrollWidth === h1.clientWidth` (190), der Text
selbst passt also in seine Box — die **Box** ist zu breit.
Elternkette: `div.wrap.hero-inner` ist `display:grid`, `width:195px`,
`padding:20px/20px` → verfügbar wären 155 px.
**Vermutete Ursache** Rasterelemente haben voreingestellt `min-width:auto`;
die Spur wird auf die Mindestbreite des unteilbaren Wortes „Wachstum²" in
der Hero-Schriftgröße gedehnt. Dieselbe Ursachenklasse wie M-001
(Behälter kann nicht unter die Eigenbreite seines Inhalts schrumpfen).
Das Startbild ist im Aufbau geschützt; ein `min-width:0` auf dem
Rasterelement wäre eine reine Reparatur, keine Umgestaltung.

---

### M-003 · Vier Leistungsseiten wiederholen Überschrift und Vorspann unmittelbar darunter noch einmal

| | |
|---|---|
| Priorität | P2 mittel |
| Seite | `/selfness/`, `/coaching/`, `/deeskalation-amt/`, `/aktuelle-kurse/` |
| Komponente | `SeitenKopf.astro` (`.seitenkopf-satz`) + erster Inhaltsabschnitt der jeweiligen Seite |
| Browser | Chromium (in WebKit identisch) |
| Bildschirm | 390 × 844 |
| Status | FEHLGESCHLAGEN |

**Schritte zum Nachstellen**
1. `/selfness/` bei 390 × 844 öffnen.
2. Einen Bildschirm weit scrollen.

**Erwartet** Nach dem Vorspann kommt neue Information.
**Tatsächlich** Dieselbe Überschrift und ein fast wortgleicher Vorspann
stehen ein zweites Mal da. Am Telefon fallen beide in die ersten zwei
Bildschirme; am Schreibtisch steht der erste Satz auf dem Foto und der
Wiederholung fällt weniger auf.
**Gemessen**

| Seite | Überschrift | Wiederholung | Wortgleichheit Vorspann | Höhe der Wiederholung |
|---|---|---|---|---|
| `/selfness/` | `h1` „Gesund bleiben" @453 | `h2` „Gesund bleiben" @740 | 41 % (WHO-Satz) | **266 px = 32 %** eines 844-px-Schirms |
| `/coaching/` | `h1` „Systemisch-lösungsorientierte Beratung" @453 | `h2` wortgleich @767 | **55 %** („im 1:1-Setting" ↔ „im 1:1 Setting") | **207 px = 25 %** |
| `/deeskalation-amt/` | `h1` „Deeskalation in Amt, Behörde & Jobcenter" @453 | `h2` 56 % gleich @756 | 37 % | **317 px = 38 %** |
| `/aktuelle-kurse/` | `h3` „Fachkraft für systemische Gewalt­prävention" @1036 | `h2` **identisch** @1645 | — | — |

Überschriften-Gleichheit bei `/selfness/` und `/coaching/`: **100 %**.

**Vermutete Ursache** Der Vorspann in `SeitenKopf.astro` wurde zusätzlich
zum bestehenden Einleitungsabsatz der Seite eingeführt, ohne den alten zu
entfernen. Keine CSS-Frage — der Text steht zweimal im Markup.

---

### M-004 · `/wh2-selfness-b2b/` ist am Telefon eine ungestaltete Seite

| | |
|---|---|
| Priorität | P1 hoch |
| Seite | `/wh2-selfness-b2b/` |
| Komponente | Seiteninhalt (einzige Seite der Site mit rohen Punktlisten im Hauptteil) |
| Browser | Chromium und WebKit |
| Bildschirm | 390 × 844 |
| Status | FEHLGESCHLAGEN |

**Schritte zum Nachstellen**
1. `/wh2-selfness-b2b/` bei 390 × 844 öffnen, langsam nach unten scrollen.

**Erwartet** Dieselbe Gestaltung wie die anderen Angebotsseiten.
**Tatsächlich** Fünf voneinander unabhängige Mängel, alle sichtbar in
`screenshots/mobil/wh2-selfness-b2b-390-chromium-voll.png`:

**Gemessen**

1. **Rohe Linkliste im Fließtext.** Bei y = 696–766 steht eine
   `ul` mit `list-style-type: disc` und zwei unterstrichenen Links
   („Home", „Sozialkompetenz-Training"). `/wh2-selfness-b2b/` ist die
   **einzige** der 29 Routen außerhalb der Rechtsseiten mit `disc`-Punkten
   im Hauptteil (geprüft über alle Routen). „Home" wiederholt außerdem
   das „Start" der Brotkrumenleiste 619 px darüber.
2. **Zwei Fotos ohne Abstand und mit ungleicher Breite.**
   `selfness-b2b-team.webp` 300 × 267 bei x = 20, y = 993 —
   `selfness-b2b-meditation.webp` 350 × 143 bei x = 20, y = 1260.
   Abstand dazwischen: **0 px**. Rechte Kanten bei 320 bzw. 370 px.
   (Alle anderen Bildpaare der Seite haben 15–16 px Abstand.)
3. **Erster Fließtextabsatz mit ≥ 80 Zeichen erst bei y = 1403**
   = **166 %** der Fensterhöhe. Zum Vergleich: alle anderen 27 messbaren
   Routen liegen zwischen 224 und 581 px (27–69 %).
4. **Leerlauf im Kopf:** zwischen Unterkante `h1` (490) und `h2`
   „Wh2-Selfness" (658) liegen **168 px** ohne Inhalt. Die beiden
   Überschriften sind zudem fast gleich („Wh2-selfness B2B" / „Wh2-Selfness").
5. **`info@wachstum-h2.de` ist kein Link.** Die Seite enthält
   **0** `a[href^=mailto]`, die Adresse steht nur als Text. Auf anderen
   Seiten (`/kontakt/`, `/coaching/`, `/impressum/`) gibt es dafür einen
   „kopieren"-Knopf. Am Telefon ist eine nicht antippbare Adresse eine
   Sackgasse.

**Vermutete Ursache** Die Seite wurde offenbar unverändert aus der
Altsite übernommen und nie auf die Komponenten der neuen Site umgestellt.

---
### M-005 · Zwei Rechtsseiten sind 20 Bildschirme lang und haben keine einzige Zwischenüberschrift

| | |
|---|---|
| Priorität | P2 mittel |
| Seite | `/allgemeine_geschaeftsbedingungen/`, `/widerruf/` |
| Komponente | Seiteninhalt |
| Browser | Chromium (WebKit: +3,3 % bzw. +0,7 % länger) |
| Bildschirm | 390 × 844 |
| Status | FEHLGESCHLAGEN |

**Erwartet** Auf einem Telefon braucht ein langer Text Haltepunkte.
**Tatsächlich** Beide Seiten bestehen aus einem durchgehenden Textblock.
**Gemessen**

| Seite | Scrollstrecke | = Bildschirme | Überschriften im `main` | längste Strecke ohne Überschrift |
|---|---|---|---|---|
| `/allgemeine_geschaeftsbedingungen/` | 16 751 px | 19,8 | **1** (nur das `h1`) | **19 721 Zeichen** |
| `/widerruf/` | 16 871 px | 20,0 | **1** (nur das `h1`) | **19 549 Zeichen** |
| `/widerruf_fuer_digitale_inhalte/` | 4 638 px | 5,5 | 1 | 4 107 Zeichen |
| `/zahlungsweisen/` | 3 486 px | 4,1 | 1 | 1 933 Zeichen |
| `/versand__lieferung/` | 3 040 px | 3,6 | 1 | 1 841 Zeichen |

Zum Vergleich: `/datenschutz/` ist mit 79 951 px fast fünfmal so lang,
hat aber **29 Überschriften und 35 funktionierende Sprungmarken**
(`href="#m14"` → `id="m14"` usw.) und ist dadurch benutzbar.

**Dazu auf `/allgemeine_geschaeftsbedingungen/`:** Ganz oben steht ein
zwölfzeiliges Inhaltsverzeichnis („1. Geltungsbereich … 12.
Schlussbestimmungen"). Es ist **kein Verzeichnis, sondern ein einziger
Absatz mit `<br>`** — die Zeilen sind keine Links, und es gibt keine
`id`-Ziele im `main` (`grep` ergibt 0 Treffer für `<p|li|h[1-6] … id=`).
Wer darauf tippt, passiert nichts; wer Punkt 9 lesen will, scrollt blind
durch 14 Bildschirme.

**Vermutete Ursache** Importierter Rechtstext, der nie in Abschnitte
zerlegt wurde. Der Textinhalt ist Fachsache (siehe
`pruefung/final-qa/RECHTSSEITEN.md`), das **Zerlegen in `h2` und das
Verlinken des vorhandenen Verzeichnisses ist es nicht** — die
Gliederungstitel stehen bereits wörtlich im Text.

---

### M-006 · `/datenschutz/` ist am Telefon 95 Bildschirme lang

| | |
|---|---|
| Priorität | P3 klein |
| Seite | `/datenschutz/` |
| Browser | Chromium (WebKit: 82 938 px, +3,7 %) |
| Bildschirm | 390 × 844 |
| Status | GEMESSEN — teilweise gerechtfertigt |

**Gemessen** `scrollHeight = 79 951 px` bei 390 px Breite = **94,7
Bildschirmhöhen**. Bei 320 px sind es 100 109 px. Längste Strecke ohne
Zwischenüberschrift: 11 045 Zeichen; 18 Strecken über 900 Zeichen.

**Beurteilung** Die Länge selbst ist der Preis einer vollständigen
DSGVO-Erklärung und insoweit gerechtfertigt. Die Seite hat ein
funktionierendes Sprungverzeichnis (23 Links) — das ist der richtige Weg.
Was fehlt: Nach einem Sprung kommt man **nicht** zum Verzeichnis zurück.
Der Textlink „Nach oben" steht nur ganz unten in der Fußzeile (so
entschieden in `OFFEN.md` F-10), bei 79 951 px also unerreichbar weit weg.
Ein „Zum Verzeichnis"-Link am Ende jedes Abschnitts wäre die kleinste
Lösung und berührt F-10 nicht, weil er mitscrollt statt zu schweben.

---

### M-007 · Der wichtigste Knopf im Menü liegt beim Öffnen unterhalb des Fensters

| | |
|---|---|
| Priorität | P2 mittel |
| Seite | alle 29 Routen |
| Komponente | `div#mobilmenue.mobile-menu` |
| Browser | Chromium **und** WebKit, identische Zahlen |
| Bildschirm | 390 × 844 |
| Status | FEHLGESCHLAGEN |

**Schritte zum Nachstellen**
1. Bei 390 × 844 eine beliebige Seite öffnen.
2. Den Menüknopf antippen.
3. Ohne zu scrollen schauen, ob „Kostenloses Probetraining" sichtbar ist.

**Erwartet** Der Handlungsaufruf des Menüs ist beim Öffnen sichtbar.
**Tatsächlich** Er steht 21 px unterhalb der Fensterkante und wird erst
nach dem Scrollen im Menü sichtbar. Einen sichtbaren Hinweis darauf, dass
das Menü weitergeht, gibt es nicht (keine Abblendung, kein Pfeil); nur die
an der Kante abgeschnittene Trennlinie unter „Kontakt" deutet es an.
**Gemessen** Menühöhe `clientHeight = 844`, Inhalt `scrollHeight = **951**`
→ 107 px Überhang. „Kostenloses Probetraining" liegt bei y = **865–919**.
Von 20 Einträgen ist genau dieser eine außerhalb. Alle Einträge sind
≥ 44 px hoch, das Menü ist scrollbar (`overflow-y:auto`), der Hintergrund
ist korrekt gesperrt. Bei 320 × 568 liegen 12 von 20 Einträgen außerhalb,
im Querformat 844 × 390 sechzehn von 20 — dort ist Scrollen normal.

**Vermutete Ursache** 20 Einträge à 44 px + Kopf + 32 px Fußabstand
passen nicht in 844 px. Kleinster Eingriff: den Probetrainings-Knopf
über die Liste setzen oder ihn als festen Streifen am unteren Menürand
verankern.

---

### M-008 · Logo-Maßangaben sind falsch — das Logo springt beim Laden um 89 px in der Breite

| | |
|---|---|
| Priorität | P3 klein |
| Seite | alle 29 Routen (Fußzeile und Menükopf) |
| Komponente | `div.footer-brand img`, `div.mobile-menu-head img` → `/assets/logo/logo-wachstum-h2-negativ.png` |
| Browser | Chromium |
| Bildschirm | 390 × 844 |
| Status | FEHLGESCHLAGEN |

**Erwartet** `width`/`height` beschreiben die Datei, damit der Browser
vor dem Laden den richtigen Platz reserviert.
**Tatsächlich** Das Markup lautet
`<img src="/assets/logo/logo-wachstum-h2-negativ.png" alt="Wachstum²" width="943" height="181">`.
Die **Datei ist aber 300 × 135** — 943 × 181 sind die Maße der *anderen*
Logodatei `logo-wachstum-h2.png`.
**Gemessen** Mit künstlich verzögertem Bild (`page.route`, 4 s) auf
`/kontakt/`, Fußzeile im Sichtfeld:

| | reservierte Box | nach dem Laden | Sprung |
|---|---|---|---|
| Fußzeilen-Logo | **156 × 30 px** | **67 × 30 px** | **−89 px Breite (−57 %)** |

Seitenverhältnis laut Attribut 5,21, tatsächlich **2,22**. Der gemessene
**CLS bleibt 0**, weil die CSS-Regeln `height:32px; width:auto`
(`komponenten.css:459` bzw. `:149`) die Höhe festhalten und darunter
nichts verrutscht — sichtbar ist trotzdem ein Breitensprung.

**Vermutete Ursache** Beim Einsetzen der Negativfassung wurden die
Attribute der hellen Fassung übernommen. Richtig wäre `width="300"
height="135"`.

---

### M-009 · Fünf Fotos sind auf einem 2×-Schirm sichtbar weich

| | |
|---|---|
| Priorität | P3 klein |
| Seite | `/wh2-selfness-b2b/`, `/kindertanz-yoga/`, `/coaching/`, `/selfness/` |
| Browser | Chromium, `deviceScaleFactor 2` |
| Bildschirm | 390 × 844 |
| Status | FEHLGESCHLAGEN |

**Gemessen** 176 Bilder gemessen (angezeigte CSS-Breite gegen die
**echte** Dateibreite auf der Platte, nicht gegen `naturalWidth` — das ist
bei `srcset` dichtekorrigiert und als Maß untauglich). Median der Dichte:
**4,23×**, 25. Perzentil 2,29× — der Bildbestand ist also insgesamt gut.
Unter 1,6× liegen fünf Bilder:

| Dichte | Seite | Datei | Anzeige | Datei |
|---|---|---|---|---|
| **1,00×** | `/wh2-selfness-b2b/` | `selfness-b2b-team.webp` | 300 × 267 | 300 × 267 — **kein `srcset`** |
| 1,23× | `/kindertanz-yoga/` | `b2b-team.webp` | 391 × 261 | 480 × 427 |
| 1,37× | `/coaching/` | `elternfortbildung.webp` | 350 × 200 | 480 × 320 — kein `srcset` |
| 1,37× | `/wh2-selfness-b2b/` | `b2b-team.webp` | 350 × 263 | 480 × 427 — kein `srcset` |
| 1,46× | `/selfness/` | `klangschalen-anwendung.webp` | 433 × 288 | 631 × 742 — kein `srcset` |

**Vermutete Ursache** Diesen fünf Bildern fehlt die `-800`-Variante bzw.
das `srcset`, das alle übrigen Fotos haben.

---

### M-010 · Panoramafotos werden am Telefon zur Hälfte weggeschnitten

| | |
|---|---|
| Priorität | P3 klein |
| Seite | `/nextlevel/`, `/selfness/`, `/wh2-selfness-b2b/` |
| Komponente | `.photo-frame img { object-fit:cover }` mit `aspect-ratio` 4:3 |
| Browser | Chromium |
| Bildschirm | 390 × 844 |
| Status | FEHLGESCHLAGEN |

**Gemessen** 63 Bilder mit `object-fit:cover`; Median-Beschnitt **11 %**,
90. Perzentil 43 %. Über 25 % liegen 13 Bilder, die auffälligsten:

| weg | Richtung | Seite | Datei | Datei-Verhältnis → Box-Verhältnis |
|---|---|---|---|---|
| 76 % | links+rechts | `/` | `hero-startseite-800.webp` | 1,50 → 0,36 — **Startbild, geschützt** |
| 47 % | links+rechts | `/ueber-uns/` | `portrait-sw-sitzend-800.webp` | 1,51 → 0,80 |
| 47 % | links+rechts | `/ueber-uns/` | `barbara-nissen.webp` | 1,50 → 0,80 |
| **46 %** | links+rechts | `/nextlevel/` | `fortbildung-seminarraum-breit-800.webp` | **2,48 → 1,33** |
| **46 %** | links+rechts | `/selfness/` | `meditation-breit-800.webp` | **2,45 → 1,33** |
| **46 %** | links+rechts | `/wh2-selfness-b2b/` | `meditation-breit-800.webp` | **2,45 → 1,33** |
| 43 % | oben+unten | `/selfness/` | `klangschalen-anwendung.webp` | 0,85 → 1,50 |
| 31 % | oben+unten | `/aktuelle-kurse/` | `fortbildungsplan-2026.webp` | 0,71 → 1,03 |

**Beurteilung, getrennt vom Messwert:** Die drei `*-breit-*`-Dateien
(Seitenverhältnis 2,45–2,48) sind ausdrücklich **Breitformate** und werden
in eine fast quadratische 4:3-Box gezwängt. Dabei geht fast die Hälfte
des Motivs verloren — das ist die falsche Quelldatei für diese Stelle,
nicht nur ein Zuschnitt.

**Die drei Porträts auf `/ueber-uns/` habe ich einzeln in den Aufnahmen
nachgesehen** (`portrait-0/1/2`): trotz 47 % Beschnitt sind **alle drei
Gesichter vollständig und mittig** — Nils Hadenfeld, Henrik Bornhöft,
Barbara Nissen. Hier ist der Messwert hoch, das Ergebnis aber in Ordnung.
**Kein angeschnittenes Gesicht auf der gesamten Site gefunden.**

---

### M-011 · Die drei Porträts auf `/ueber-uns/` bleiben bei jeder Breite 220 px schmal

| | |
|---|---|
| Priorität | P3 klein |
| Seite | `/ueber-uns/` |
| Komponente | `figure.person-foto` |
| Browser | Chromium |
| Bildschirm | 320 bis 700 px |
| Status | FEHLGESCHLAGEN |

**Erwartet** Am Telefon füllt ein Porträt die Spalte oder sitzt bewusst
neben Text.
**Tatsächlich** Es steht links, 220 px breit, rechts daneben ist nichts.
**Gemessen** `figure.person-foto` ist bei **jeder** geprüften Breite
exakt 220 px breit:

| Fensterbreite | Inhaltsspalte | Bild | ungenutzt rechts |
|---|---|---|---|
| 320 px | 280 px | 220 px | 60 px (21 %) |
| **390 px** | **350 px** | **220 px** | **130 px (37 %)** |
| 500 px | 450 px | 220 px | 230 px (51 %) |
| 700 px | 630 px | 220 px | 410 px (65 %) |

Dreimal auf derselben Seite. Erst ab der Tablet-Schwelle greift das
zweispaltige Raster, in dem das Maß gedacht war.

---
