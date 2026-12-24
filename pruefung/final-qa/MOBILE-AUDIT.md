# Mobile-Audit — Abschnitt 13 „Mobile First"

Stand: 24.12.2026 · Zweig `claude/relaxed-euler-00lcsx` · Commit `293e559`
Prüfer: Mobile-UX- und Frontend-Agent
Aufnahmen: `pruefung/final-qa/screenshots/mobil/`

> **Abgeschlossen.** Alles unter „Geprüft und bestanden" und „Befunde"
> ist gemessen und belegt. Was ich nicht prüfen konnte, steht mit Grund
> unter „Nicht geprüft" — ein nicht durchgeführter Test ist dort als
> solcher benannt, nicht als bestanden.
>
> Gemessenes und Beurteiltes sind getrennt: Tabellen unter **Gemessen**
> enthalten Zahlen aus dem Browser, Absätze unter **Beurteilung** oder
> **Einordnung** sind mein Urteil nach Ansicht der Aufnahmen.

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

### M-001 · Der Menüknopf verlässt bei 200 % Seitenzoom das Fenster

| | |
|---|---|
| Priorität | P2 mittel |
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
von `html{overflow-x:clip}` verdeckt. Die Kopfzeile hat dann keine
Navigation mehr.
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

**Einordnung, ehrlich — darum P2 und nicht P1:**
Bei keiner realen Gerätebreite (320–430 px) tritt das auf; es betrifft
ausschließlich den Seitenzoom, den iOS Safari und Chrome für Android
beide anbieten und den die Zielgruppe (Eltern, Fachkräfte, ältere
Besucher) tatsächlich benutzt.
Entschärfend kommt hinzu — nachgemessen bei 195 px: die **Fußzeile
trägt 28 sichtbare Navigationslinks** („Ferienprogramm", „Defence",
„Selfness", „Kindertanz & Yoga", „Coaching", „Next Level",
„Gewaltprävention", „Sozialkompetenz" und weitere). Jede Seite bleibt
also erreichbar, nur eben über den Seitenfuß statt über das Menü.
Das ist ein Funktionsverlust nach WCAG 1.4.4, aber keine Sackgasse.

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
### M-012 · `/shop/`: ein Absatz läuft am Telefon als 25 px schmale Buchstabensäule über 918 px

| | |
|---|---|
| Priorität | **P0 kritisch** |
| Seite | `/shop/` |
| Komponente | das **einzige** verbliebene `<a class="index-zeile">` der Site, Zeile „Online-Akademie – im Aufbau" (`href="/kontakt/?thema=akademie"`) · Regel `src/styles/komponenten.css:1124` |
| Browser | Chromium **und** WebKit, bis auf Rundungsstellen identisch |
| Bildschirm | 320, 360, 390, 400, 430, 500, 600, 700 px — überall kaputt, nur unterschiedlich stark |
| Status | FEHLGESCHLAGEN |
| Aufnahme | `screenshots/mobil/shop-index-zeile-defekt-390.png` und `-360.png` |

**Schritte zum Nachstellen**
1. `/shop/` bei 390 × 844 öffnen.
2. Bis `y ≈ 11 080 px` scrollen (Abschnitt „Weitere Artikel", direkt nach
   „Schlüsselband Wachstum").
3. Die Zeile „Online-Akademie – im Aufbau" ansehen.

**Erwartet** Ein Satz über die volle Spaltenbreite, wie in den beiden
Zeilen direkt darüber („Becher WACHSTUM-DEFENCE", „Schlüsselband
Wachstum"), die 350 px breit und 109 px hoch sind.
**Tatsächlich** Der Satz „Kurse zum Nachlernen zwischen den Trainings.
Sag uns Bescheid, wenn du dabei sein willst." steht als senkrechte
Buchstabensäule: `Ku / rse / zu / m / Na / chl / er / ne / n / zw / …`

**Gemessen** `p.index-nutzen`:

| Fensterbreite | Breite | Höhe | Zeilen | Zeichen je Zeile |
|---|---|---|---|---|
| 320 px | **0 px** | **1 938 px** | 76 | — unsichtbar/unlesbar |
| 360 px | **7 px** | **1 938 px** | 76 | 1,2 |
| **390 px** | **25 px** | **918 px** | **36** | **2,5** |
| 400 px | 30 px | 740 px | 29 | 3,1 |
| 430 px | 46 px | 485 px | 19 | 4,7 |
| 500 px | 83 px | 281 px | 11 | 8,3 |
| 700 px | 183 px | 128 px | 5 | 18 |
| 844 px | 251 px | 66 px | 3 | 30 — erst hier brauchbar |

Bei 360 px sind das **1 938 px = 2,3 Bildschirmhöhen** unleserliche
Buchstabensäule. In WebKit dieselben Werte (bei 430 px 459 statt 485 px).

**Ursache — belegt, nicht vermutet**

`src/styles/komponenten.css:1124` setzt
`.index-zeile { display:grid; grid-template-columns: minmax(0,7fr) minmax(0,5fr) auto; column-gap: clamp(16px,2.6vw,40px) }`.
Das Kindelement `p.index-titel` wird jedoch mit
**`grid-column: titel`** platziert — eine **benannte Rasterlinie, die es
in dieser Vorlage nicht gibt**. Sie existiert nur in der neueren Regel
`.index-feld`, die für die umgebaute Fassung `li.index-zeile > a.index-feld`
gedacht ist. Eine unbekannte benannte Linie erzeugt eine **implizite
Spur am Ende des Rasters**. Gemessen bei 390 px:

```
grid-template-columns:  24,5px  17,5px  16,8px  |  0px  227,2px
                        (7fr)   (5fr)   (auto)  |  implizit, dorthin
                                                    rutscht der Titel
```

Die 227 px für den Titel und 16,8 px für den Pfeil gehen vom 370 px
breiten Behälter ab; für `7fr + 5fr` bleiben 42 px — daher 24,5 px für
den Fließtext.

`grafik.css:29–45` beschreibt genau diese Übergangslage:
„Die Regeln sprechen `li.index-zeile` an, nicht `.index-zeile` … Solange
noch nicht jede Seite umgebaut ist, stehen beide Fassungen nebeneinander
… Fällt mit den letzten alten Index-Listen weg (P7)."

**Es ist genau eine Stelle übrig.** Gezählt über alle 29 gebauten Seiten:

| Seite | `<a class="index-zeile">` (alt) | `<li class="index-zeile">` (neu) |
|---|---|---|
| `/shop/` | **1** | 2 |
| `/ferienprogramm/` | 0 | 8 |
| `/hrt/` | 0 | 11 |
| `/raeume/` | 0 | 12 |
| `/ueber-uns/` | 0 | 2 |
| `/` | 0 | 0 |

Die Zeile auf `/shop/` auf dieselbe Struktur umzustellen wie ihre beiden
Nachbarzeilen (`<li class="index-zeile"><a class="index-feld">…`) behebt
es und schließt zugleich den in `grafik.css` angekündigten Umbau ab.

---

### M-013 · Das Widerrufsformular ist am Telefon eine Treppe aus sechs verschieden eingerückten Feldern

| | |
|---|---|
| Priorität | P2 mittel |
| Seite | `/vertrag-widerrufen/` |
| Komponente | das eingebettete Widerrufsformular |
| Browser | Chromium **und** WebKit, unterschiedlich kaputt |
| Bildschirm | 390 × 844 |
| Status | FEHLGESCHLAGEN |
| Aufnahme | `screenshots/mobil/vertrag-widerrufen-390-chromium.png` / `-webkit.png` |

> Dass dieses Formular ungestaltet ist, steht bereits in
> `pruefung/r19/RESTPUNKTE.md` R-01. **Neu ist hier allein die
> Vermessung am Telefon** — und der Umstand, dass Chromium und WebKit
> es verschieden falsch darstellen.

**Erwartet** Beschriftung über dem Feld, Feld über die volle Breite,
Felder links bündig.
**Tatsächlich** Jede Beschriftung steht **in derselben Zeile** vor ihrem
Feld. Weil die Beschriftungen verschieden lang sind, beginnt jedes Feld
an einer anderen Stelle.

**Gemessen** Linke Kanten der sechs Eingabefelder bei 390 px:

| Feld | Chromium x | WebKit x |
|---|---|---|
| `order-ident` | 20 | 20 |
| `email` | **168** | **168** |
| `first-name` | **92** | **92** |
| `last-name` | **202** | 20 |
| `cc-site-url` | **192** | 20 |
| `comments` (Textfeld) | **169** | **169** |

Chromium: **sechs Felder, sechs verschiedene linke Kanten**
(20/92/168/169/192/202). Feldbreite durchgehend **161 px** von 350 px
Spaltenbreite (46 %). Schriftgröße in allen sechs Feldern **13,33 px** —
das ist Chromiums Vorgabewert für ungestaltete `input`-Elemente, also
**unter** den 16 px, die auf einem Telefon lesbar sind.
WebKit: Felder **192 px** breit, Schriftgröße **16 px** in allen sechs
(WebKit-Vorgabe) — dort also kein Lesbarkeitsproblem, aber dieselbe
Treppe.
Der Absendeknopf „Widerruf bestätigen" ist vorhanden und funktioniert
strukturell; ein Einwilligungs-Kästchen gibt es in diesem Formular nicht.

**Vermutete Ursache** Das Formular trägt keine der Projektklassen
(`.field-group`, `.field-input`) und erbt deshalb nichts von
`komponenten.css`. Reine Gestaltungsarbeit — der **Rechtstext** bleibt
unberührt, es geht nur um `label { display:block }` und
`input { width:100%; font-size:1rem }`.

---

### M-014 · Zustimmungskästchen sind 20 × 20 px

| | |
|---|---|
| Priorität | P3 klein |
| Seite | `/raeume/`, `/ferienprogramm/` |
| Komponente | `input#raum-ok`, `input#f-ok` in `.feld-einwilligung` |
| Browser | Chromium und WebKit |
| Bildschirm | 390 × 844 |
| Status | FEHLGESCHLAGEN — aber entschärft |

**Gemessen** Beide Kästchen sind **20 × 20 px**, beide `required`.
WCAG 2.2 · 2.5.8 „Zielgröße (Minimum)" verlangt 24 × 24 px.
**Entschärfung, geprüft:** Die zugehörige `label[for=…]` ist
**313 × 65 px** groß und **schaltet das Kästchen** — nachgestellt mit
einem echten Klick auf die Beschriftungsmitte: `checked` wechselt von
`false` auf `true`, `elementFromPoint` trifft das `LABEL`. Die wirksame
Trefferfläche ist damit 313 × 65 px; der Abstand zum nächsten
Bedienelement beträgt 26 px. **Kein WCAG-Verstoß**, aber wer auf das
Kästchen selbst zielt, hat 20 px. 24 px wären einen Zeilenumbruch wert.
(Die 24-px-Kästchen auf `/cookie-richtlinie-eu/` sind eine abgenommene
Entscheidung aus Runde 17 und hier kein Befund.)

---

### M-015 · „kopieren"-Knöpfe sind 66 × 27 px

| | |
|---|---|
| Priorität | P3 klein |
| Seite | `/kontakt/`, `/impressum/`, `/coaching/`, `/aktuelle-kurse/`, `/hrt/`, `/raeume/`, `/sozialkompetenz/`, `/deeskalation-amt/`, `/ferienprogramm/` |
| Komponente | `button.kopieren` (`komponenten.css:1510`) |
| Browser | Chromium |
| Bildschirm | 390 × 844 |
| Status | FEHLGESCHLAGEN |

**Gemessen** Breite durchgehend **66 px**, Höhe **26–28 px** je nach
Seite. Über 44 px liegt die Empfehlung für Daumenziele; über 24 × 24 px
liegt die WCAG-2.2-Mindestgröße, die eingehalten ist. Gezählt über alle
29 Routen: **17 Knöpfe auf 9 Seiten** (`/kontakt/` 3, `/raeume/` 3,
`/aktuelle-kurse/`, `/ferienprogramm/`, `/hrt/`, `/impressum/` je 2,
`/coaching/`, `/deeskalation-amt/`, `/sozialkompetenz/` je 1). Sie stehen jeweils direkt neben einer Telefonnummer
oder E-Mail-Adresse, die selbst ein 44 px hohes Ziel ist — die Gefahr
ist eher der Fehlgriff auf den Nachbarn als das Nichttreffen.

---

### M-016 · `env(safe-area-inset-*)` wird nirgends benutzt

| | |
|---|---|
| Priorität | P3 klein |
| Seite | alle |
| Komponente | `src/styles/*` |
| Browser | nicht in einem Browser prüfbar — siehe unten |
| Bildschirm | iPhone mit Home-Indikator / Notch |
| Status | **TEILWEISE GEPRÜFT** |

**Gemessen** `grep` über `src/` und das gebaute CSS: **null** Treffer für
`env(` oder `safe-area-inset`.
Feste Elemente am Telefon, vollständig erhoben über alle 29 Routen:

| Element | Position | relevant für Safe Area? |
|---|---|---|
| `header#oben.site-header` | `sticky; top:0` | oben — Notch nur im Querformat relevant |
| `div#mobilmenue.mobile-menu` | **`fixed; inset:0`**, `padding:32px`, `overflow-y:auto` | **ja**, unten und seitlich |
| `div.fortschritt` | `fixed; top:0`, 3 px hoch | nein |
| `nav.abschnitte`, `nav.shop-catnav` | `sticky; top:77px` bzw. `0` | nein |
| `.nach-oben` | `fixed; bottom:16px` — aber **`display:none` unter 1120 px** | **nein**, am Telefon gibt es ihn nicht |

**Beurteilung** Weil `.nach-oben` am Telefon gar nicht erscheint
(`komponenten.css:1490–1504`, bewusste Entscheidung F-10), gibt es unten
**kein schwebendes Bedienelement**, das der Home-Indikator verdecken
könnte. Es bleibt das Vollbildmenü: sein unterer Innenabstand von 32 px
liegt 2 px unter den 34 pt des Home-Indikators im Hochformat, und im
Querformat eines Geräts mit Notch läge der seitliche Innenabstand von
32 px unter den 44 pt Seiteneinzug. Das Menü ist scrollbar, der Schaden
also begrenzt.
**Warum nicht abschließend geprüft:** Weder Playwright/Chromium noch
Playwright/WebKit bilden Notch oder Home-Indikator nach; `env()` löst
dort immer zu `0px` auf. Das ist nur an einem echten iPhone zu sehen.
Empfehlung ohne Messung: `padding: var(--s4)` des Menüs um
`max(32px, env(safe-area-inset-*))` ergänzen — kostet nichts, wo es
keine Safe Area gibt.

---
### M-017 · Das Fortbildungsprogramm 2026 steht nur als Bild da — am Telefon 4 bis 5 px hohe Schrift, auch in der Lupe

| | |
|---|---|
| Priorität | P2 mittel |
| Seite | `/aktuelle-kurse/` |
| Komponente | `img.zoombar` → `/assets/.../fortbildungsplan-2026.webp`, Lupe `dialog.lupe` |
| Browser | Chromium **und** WebKit, identische Werte |
| Bildschirm | 390 × 844 |
| Status | FEHLGESCHLAGEN |

**Schritte zum Nachstellen**
1. `/aktuelle-kurse/` bei 390 × 844 öffnen, bis zum Plakat
   „Fortbildungsprogramm 2026" scrollen.
2. Versuchen, einen Kurstermin zu lesen.
3. Auf das Bild tippen, damit die Lupe aufgeht, und es noch einmal
   versuchen.

**Erwartet** Termine, Module und Preise sind am Telefon lesbar — zur Not
nach dem Antippen.
**Tatsächlich** Beides nicht.

**Gemessen**

| | Wert |
|---|---|
| Datei | 595 × 842 px |
| Anzeige auf der Seite | 350 × 340 px, `object-fit: cover`, `object-position: 50% 50%` → **31 % des Plakats abgeschnitten** |
| Schrifthöhe in der Datei (gemessen über die dunklen Zeilen im Kursblock) | min **7 px**, Median **9 px** |
| Maßstab bei 350 CSS px | 350 / 595 = **0,588** |
| **Schrifthöhe auf dem Schirm** | **min 4,1 px, Median 5,3 px** |

Die Lupe funktioniert (geprüft, in beiden Engines: `dialog.lupe` öffnet,
`object-fit: contain`, Schließknopf vorhanden, nichts mehr abgeschnitten
— 350 × 495 px). Sie **vergrößert aber nicht**: das Bild ist in der Lupe
**genauso 350 px breit** wie auf der Seite, Faktor **1,00**. Die Schrift
bleibt bei 5,3 px.

**Der Inhalt steht nirgends sonst.** Im Seitentext gesucht:

| gesucht | Treffer im Seitentext |
|---|---|
| Moduldatum „04.02.26" aus dem Plakat | **0** |
| Kurstitel „Traumasensibles Arbeiten" | **0** |
| Preis „190" | **0** |

Der Alternativtext lautet nur „Fortbildungsprogramm 2026 der
Wachstum²-Akademie" und gibt nichts davon wieder. Wer am Telefon
wissen will, wann Modul 1 stattfindet und was es kostet, erfährt es auf
dieser Seite nicht.

**Vermutete Ursache** Ein für den Ausdruck gemachtes A4-Plakat wurde als
Bild eingebunden. Zwei Wege, die beide ohne neue Fakten auskommen:
die Lupe über die Fensterbreite hinaus zoombar machen **und** eine
höher aufgelöste Datei hinterlegen (das Original dürfte als PDF
vorliegen) — oder die acht Kurse als normale Textliste setzen, wie es
die Abschnitte darunter bereits tun.

---

## Safari-Runde (WebKit 26.6) — vollständiger Durchgang über alle 29 Routen bei 390 px

`pruefung/r19/RESTPUNKTE.md` R-09 sagt: „WebKit nicht installiert — Safari
ist ungetestet." **Das stimmt nicht mehr.** In dieser Umgebung läuft
Playwright 1.63.0 mit WebKit 26.6. Ich habe damit alle 29 Routen bei
390 × 844 durchlaufen, Aufnahmen gemacht und mit Chromium verglichen.

### Ergebnis: keine Safari-eigenen Fehler

| Prüfung | Chromium | WebKit | Unterschied |
|---|---|---|---|
| Waagerechter Überlauf, 29 Routen | 0 | **0** | keiner |
| JavaScript-Fehler, 29 Routen | 0 | **0** | keiner |
| Mobiles Menü (öffnen, scrollen, Hintergrundsperre, Trefferflächen) | in Ordnung | **in Ordnung** | keiner, Zahlen identisch |
| Wischleisten (Maske, Schnappen, Vorschau des Folgebildes) | in Ordnung | **in Ordnung** | keiner |
| Verzögertes Laden in der Bildergalerie `/raeume/` | lädt bei echter Wischgeste | **lädt bei echter Wischgeste** | keiner |
| Menüknopf bei 200 % Zoom | fällt unter 255 px heraus | fällt unter **232 px** heraus | nur die Schwelle, siehe M-001 |
| Defekte Zeile `/shop/` (M-012) | 25 × 918 px | **25 × 918 px** | keiner |
| Silbentrennung | `hyphens:auto`, 3 Zeilen, 82 px | **`hyphens:auto`, 3 Zeilen, 82 px** | nur die Stelle des Umbruchs innerhalb derselben 3 Zeilen |

### Scrollhöhe je Route, beide Engines

WebKit baut durchweg etwas höher — Schriftmetrik, nicht Layout:

| Route | Chromium | WebKit | Δ |
|---|---|---|---|
| `/datenschutz/` | 79 951 | 82 938 | +3,7 % |
| `/vertrag-widerrufen/` | 1 905 | 1 969 | +3,4 % |
| `/allgemeine_geschaeftsbedingungen/` | 16 751 | 17 300 | +3,3 % |
| `/widerruf_fuer_digitale_inhalte/` | 4 638 | 4 753 | +2,5 % |
| `/versand__lieferung/` | 3 040 | 3 098 | +1,9 % |
| alle übrigen 24 Routen | — | — | **unter 1,7 %** |
| `/bestellung_bestaetigen__absenden/`, `/teamberatung/`, `/zahlungsweisen/` | — | — | **0** |

Größte Abweichung 3,7 %, kein Ausreißer. Kein Hinweis auf ein anderes
Layout.

### Elementvergleich

Position, Breite, Höhe und Schrift von rund 5 000 Elementen je Route
gegenübergestellt. Die 389 gemeldeten Abweichungen sind restlos
Messrauschen:

* **Schriftart** (240 ×): `"Bricolage Grotesque"` gegen
  `Bricolage Grotesque` — Chromium gibt den Familiennamen in
  Anführungszeichen zurück, WebKit nicht. Dieselbe Schrift.
* **Schriftgröße** (47 ×): `17.28px` gegen `17.280001px` — Rundung.
* **`span`-Breite** (29 ×): `7` gegen `350` beim Trennpunkt `·` in
  `span.foot-kontakt`. Dieselbe Darstellung: Chromium gibt für ein
  umbrechendes Inline-Element das letzte Bruchstück zurück, WebKit das
  umschließende Rechteck.
* **`input#f-ort`** auf `/ferienprogramm/`: 13,33 px / 161 px gegen
  16 px / 192 px. Das ist die **Honigfalle** `p.feld-falle` — geprüft:
  `position:absolute; left:-9999px; width:1px; height:1px; overflow:hidden`,
  im gerenderten Zustand bei `x = −9999`, für Menschen unsichtbar.
  Kein Befund.

**Einzige echte Abweichung:** die Formularfelder auf
`/vertrag-widerrufen/` (M-013) — 161 px/13,33 px in Chromium gegen
192 px/16 px in WebKit. Ursache ist, dass das Formular keinerlei eigene
Gestaltung hat und beide Engines ihre jeweilige Vorgabe anwenden.
**Für Safari ist das die bessere Darstellung**, weil 16 px dort kein
Zoom beim Hineintippen auslöst.

### Pixelvergleich der Aufnahmen

`compare -metric AE -fuzz 8%` über alle 29 Routenpaare bei 390 × 844:
1,65 % (`/wh2-selfness-b2b/`) bis 12,68 % (`/vertrag-widerrufen/`)
abweichende Bildpunkte. Drei Paare mit den größten Abweichungen von Hand
angesehen (`/vertrag-widerrufen/`, `/datenschutz/`, `/zahlungsweisen/`):
in allen drei Fällen Kantenglättung der Schrift und andere
Zeilenumbruchstellen in langen Texten — **kein verschobenes, fehlendes
oder falsch dargestelltes Bauteil**.

**Fazit zur Safari-Runde:** R-09 kann geschlossen werden. Safari zeigt
die Seite so wie Chromium. Alle Befunde dieses Berichts treten in beiden
Engines auf; keiner ist Safari-spezifisch.

---

## Weitere Messwerte ohne Befund

### Kopfbereich bis zum ersten Inhalt (Prüfpunkt 4, 390 × 844)

Gemessen wurde nicht die Höhe des `<header>`, sondern der Weg bis zum
ersten echten Fließtextabsatz (≥ 80 Zeichen) — die Überschrift ist
Inhalt, kein Vorspann.

| Seitentyp | `h1` bei | erster Absatz bei | Anteil der Fensterhöhe |
|---|---|---|---|
| Rechts-/Infoseiten (11 Routen) | 185 px | 224–386 px | **27–46 %** |
| Fotoseiten `.seitenkopf--foto` (12 Routen) | **453 px (54 %)** | 506–581 px | **60–69 %** |
| `/ueber-uns/`, `/raeume/`, `/ferienprogramm/` | 201 px | 269–382 px | 32–45 % |
| `/hrt/` | 185 px | 303 px | 36 % (trotz 988 px hohem Kopf) |
| `/` (Startbild, geschützt) | 101 px | 267 px | 32 % (trotz 1 088 px hohem Kopf) |
| `/wh2-selfness-b2b/` | 453 px | **1 403 px** | **166 %** → M-004 |

**Kein Befund für die Fotoseiten:** Das 260 px hohe Foto, die 77 px hohe
Kopfleiste und die Brotkrumen ergeben zusammen, dass die Überschrift bei
453 px = **54 %** steht — innerhalb der 60-%-Grenze. Der erste
Fließtextabsatz liegt knapp darüber, aber zwischen Überschrift und
Absatz steht bei allen diesen Seiten noch der Vorspannsatz, also
Inhalt. Einzige Ausnahme ist `/wh2-selfness-b2b/` (M-004).

### Abgeschnittene Gesichter und Motive (Prüfpunkt 6)

Alle 176 geladenen Bilder vermessen (echte Dateimaße gegen Anzeigebox).
13 Bilder mit über 25 % Beschnitt → M-010. **15 Bilder mit Personen
darauf habe ich einzeln bei 390 px aufgenommen und angesehen**: die drei
Porträts auf `/ueber-uns/` jeweils für sich, dazu zwölf weitere aus
`/kindertanz-yoga/`, `/selfness/` (2×), `/defence/`,
`/gewaltpraevention/` (2×), `/sozialkompetenz/`, `/deeskalation-amt/`,
`/aktuelle-kurse/`, `/nextlevel/`, `/wh2-selfness-b2b/` und
`/coaching/`. Ergebnis: **kein angeschnittenes Gesicht.** Bei den drei
Porträts auf `/ueber-uns/` fällt zwar 47 % der Bildbreite weg, der
mittige Zuschnitt trifft aber alle drei Gesichter vollständig. Verzerrte Bilder (`object-fit:fill`
oder `none` bei abweichendem Seitenverhältnis): **0**.

### Textspalten bei Zwischenbreiten

340, 400, 500, 600 und 700 px über alle 29 Routen auf zu schmale
Rasterspalten (< 130 px) und zu enge Textspalten (< 22 Zeichen je Zeile)
geprüft. Einziger wiederkehrender Treffer ist die Brotkrumenleiste
(`ol`, 2 Spalten, schmalste 28 px — das ist der Link „Start", korrekt).
Dazu der Fund M-012 auf `/shop/`. **Sonst nichts.**

### Querformat 844 × 390

Aufnahmen von `/`, `/defence/`, `/kontakt/`, `/hrt/`, `/shop/`,
`/ferienprogramm/` angesehen. Das Startbild wechselt sauber in zwei
Spalten („Geschäftskunden" links, „Privatkunden" rechts), die Fotoköpfe
legen die Überschrift aufs Bild, die Kopfleiste bleibt bei 844 px noch
beim Menüknopf. Scrollhöhe und Überlauf: unauffällig (`scrollWidth = 844`
auf allen 29 Routen). **Kein Befund.**

---
## Nicht geprüft

| Punkt | Grund |
|---|---|
| Echtes Verhalten von `env(safe-area-inset-*)` am iPhone | Weder Chromium noch WebKit unter Playwright bilden Notch oder Home-Indikator nach; `env()` liefert dort immer `0px`. Die statische Lage ist in M-016 erhoben. |
| Ein-/Ausblenden der Browserleiste beim Scrollen am echten Telefon | In Playwright gibt es keine Browserleiste, deren Höhe sich ändert. Ersatzweise geprüft: die Seite benutzt **kein** `100vh`, nur `100svh` — damit kann die Leiste nichts abschneiden. |
| `*.pages.dev`-Vorschau | Im Netz dieser Umgebung gesperrt (bekannt, R-08). Alle Messungen laufen gegen den lokalen Server auf `dist/`. |
| Echte Fingerbedienung (Zweifingerzoom, Trägheitsscrollen, Gummiband) | Mit Playwright nicht nachstellbar. Programmatische Wischgesten (`mouse.down/move/up`) wurden benutzt, wo es auf das Ergebnis ankam (Bildergalerie `/raeume/`). |
| Firefox | Nicht im Auftrag; Firefox ist in dieser Umgebung vorhanden, aber Abschnitt 13 nennt Chromium und WebKit. |
| Vollbildaufnahmen von `/datenschutz/` und `/allgemeine_geschaeftsbedingungen/` in WebKit | Bei `deviceScaleFactor 2` überschreiten 82 938 bzw. 17 300 px die 32 767-px-Grenze einer PNG-Aufnahme. Fensteraufnahmen und alle Messwerte liegen vor. |

---

## Zusammenfassung

Zusammenfassung: 17 Befunde (P0: 1, P1: 1, P2: 6, P3: 9). Geprüft: 29 Routen auf 11 Breiten von 320 bis 844 px in Chromium und eine vollständige Runde über alle 29 Routen bei 390 px in WebKit 26.6, dazu 200-%-Seitenzoom (195 × 422 @2), Querformat 844 × 390, 123 Bildschirmaufnahmen (alle bei 390 px einzeln angesehen), waagerechter Überlauf, überstehende Elemente, Zeilenlängen, Kopfbereichshöhen, Scrollstrecken, Wischleisten, Tabellen, 176 Bilder auf Auflösung und Beschnitt, das mobile Menü, Trefferflächen, Formularfelder und JavaScript-Fehler. Nicht geprüft: Safe-Area-Verhalten am echten iPhone (von keiner Engine nachgebildet), das Ein- und Ausblenden der Browserleiste, die gesperrte `*.pages.dev`-Vorschau und echte Fingergesten — jeweils mit Begründung oben.

**Die drei wichtigsten Befunde**

1. **M-012 (P0)** — Auf `/shop/` läuft der Satz der Zeile „Online-Akademie –
   im Aufbau" als 25 px schmale Buchstabensäule über 918 px (bei 360 px
   Fensterbreite: 7 px breit, 1 938 px hoch). Ursache belegt: die letzte
   verbliebene alte `<a class="index-zeile">`-Zeile der Site trifft auf
   eine benannte Rasterlinie, die es in ihrer Vorlage nicht gibt.
2. **M-004 (P1)** — `/wh2-selfness-b2b/` ist nie auf das Gestaltungssystem
   umgestellt worden: rohe Punktliste mit Links im Fließtext, zwei Fotos
   ohne Abstand und mit ungleicher Breite, erster Fließtext erst bei
   166 % der Fensterhöhe, E-Mail-Adresse ohne Verknüpfung.
3. **M-005 (P2)** — `/allgemeine_geschaeftsbedingungen/` und `/widerruf/`
   sind je rund 20 Bildschirme lang und haben **genau eine** Überschrift;
   das zwölfzeilige Inhaltsverzeichnis der AGB ist ein Absatz mit `<br>`
   statt verlinkter Sprungmarken. Knapp dahinter **M-001 (P2)**: bei
   200 % Seitenzoom verlässt der Menüknopf das Fenster (WCAG 2.2 · 1.4.4).

**Was gut ist und ausdrücklich bestanden hat:** kein einziger
waagerechter Überlauf auf 29 Routen × 11 Breiten in zwei Engines; WCAG
1.4.10 bei 320 px vollständig erfüllt; null JavaScript-Fehler; kein
`100vh` im ganzen Projekt; alle Wischleisten mit sichtbarem Hinweis; die
HRT-Tabelle vorbildlich in Zeilen umgebaut; Zeilenlängen mit einem
Median von 34 Zeichen genau richtig; kein angeschnittenes Gesicht; und
**Safari zeigt die Seite wie Chromium** — R-09 aus Runde 19 kann
geschlossen werden.
