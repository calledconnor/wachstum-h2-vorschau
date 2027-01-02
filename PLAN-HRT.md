# Plan: HRT-Seite und Startseiten-Werbung

Stand: 8.12.2026 · Schritt 0 abgeschlossen, noch nichts gebaut.

## Was ich gelesen habe

**Referenzen liegen jetzt im Repo** (du hattest sie geschickt, nicht im
Repo):

```
referenz/hrt/HRT-Landingpage.html   1,8 MB, 802 Zeilen, 6 Bilder als Base64
referenz/hrt/hrt-intro.mp4          334 KB, 6,4 s, 848 x 480, H.264
```

### Die sechs eingebetteten Bilder, entpackt und zugeordnet

| Datei | Groesse | Motiv |
|---|---|---|
| bild01.jpg | 1050 x 590 | Schulungsraum leer |
| bild02.png | 2754 x 600 | HRT-Logo mit Schriftzug |
| bild03.jpg | 1050 x 787 | Schulungsraum bestuhlt |
| bild04.jpg | 1000 x 750 | Gebaeude von aussen |
| bild05.png | 600 x 600 | Vitruv-Signet im Kreis |
| bild06.png | 761 x 146 | Wachstum²-Logo |

### Das Video

Dunkler Grund, der Vitruv-Mann zeichnet sich in einem Kreis, dann
erscheint „HRTraining – Handlungsorientiertes Ressourcentraining" und
bleibt stehen. Kein Loop noetig.

**Die Hintergrundfarbe habe ich gemessen, nicht geschaetzt: `#081517`.**
Nicht Petrol, sondern ein sehr dunkles Blaugruen — dicht an unserem
`--ink-deep #0A0A0A`. Der Hero bekommt exakt `#081517`, dann ist keine
Kante zwischen Video und Flaeche zu sehen.

Das Video hat eine Tonspur (AAC), die nicht gebraucht wird — fliegt beim
Neukodieren raus und spart Platz.

### Aufbau des Entwurfs (Reihenfolge, die ich 1:1 uebernehme)

Ankernavigation: Das Modell · Videokurs · Live vor Ort · Offene
Seminare · Angebot finden

`#top` Hero → `#warum` → Fuer wen → `#modell` sechs Module →
`#distanzen` fuenf Selbstschutz-Distanzen → `#auswahl` drei Wege →
`#online` Videokurs → `#live` / `#tagesseminar` / `#schwerpunkte` →
`#offen` / `#termine` → `#referenzen` Zitat → Dozent → FAQ → Abschluss

Preise im Entwurf: **590 €** (Videokurs), **1.800 €** (Tagesseminar),
**990 €** (ein Vertiefungsmodul), **225 €** (offenes Seminar),
**125 €** (zweites offenes Seminar). Alle mit „zzgl. USt., falls
anfallend".

Interaktiv: 6 × `<details>` (FAQ), 2 × `position:sticky`. Ein
`<dialog>` gibt es im Entwurf **nicht** — das Vertiefungsmodul-Overlay
baue ich neu als `<dialog>`, wie im Auftrag gefordert.

## URL

**`/hrt/`**

Begruendung: Das bestehende Schema ist kurz und markennah
(`/nextlevel/`, `/defence/`, `/selfness/`, `/coaching/`). Eine lange
URL wie `/hrt-handlungsorientiertes-ressourcentraining/` waere der
einzige Ausreisser. Der ausgeschriebene Begriff steht in Titel, H1 und
Beschreibung — da zaehlt er fuer die Suche.

## Navigation

```
Leistungen
  Fuer Einrichtungen, Schule & Unternehmen
    Wh2-next Level Fortbildung
    Wh2-Gewaltpraevention
    Wh2-Sozialkompetenz-Training
    Deeskalation im Amt
    Systemische Teamberatung
 +  HRT – Handlungsorientiertes Ressourcentraining      ← neu
  Fuer Privatpersonen
    Wh2-defence Selbstverteidigung
    Wh2-selfness
    Wh2-Kindertanz & Kinderyoga
    Wh2-coaching & Beratung
 +  Ferienprogramm                                      ← neu hier
Shop · Aktuelle Seminare · Kontakt
```

**Raus aus der oberen Leiste:** die Plakette „Ferienprogramm 2026".
Die Seite bleibt unter `/ferienprogramm/`, keine Weiterleitung, kein
SEO-Verlust. Sie ist dann im Leistungen-Menue, im Fussbereich und auf
der Startseite verlinkt.

## Startseite

Neuer Abschnitt **direkt nach dem Hero**, vor „Über uns". Begruendung:
Der Hero endet mit den beiden Kundenlisten; wer dort nicht faendig
wird, bekommt sofort die drei konkreten Angebote. Weiter unten
(zwischen „Über uns" und den Markenkarten) waere er leichter zu
uebersehen.

Drei Karten, gleiche Hoehe, ein Knopf pro Karte, auf dem Handy
untereinander, **keine Scroll-Animation**:

| Karte | Inhalt | Bild |
|---|---|---|
| HRT | Nutzen-Satz, „Videokurs ab 590 € pro Team" | Vitruv-Signet oder Schulungsraum |
| Ferienprogramm | Zeitraum und Kernangebot aus der bestehenden Seite | vorhandenes Foto |
| Shop | Starterpakete | vorhandenes Produktfoto |

Gesteuert aus **`data/teaser.json`**: Text, Bild, Knopf und ein
Schalter `sichtbar`. Damit kannst du die Ferienkarte ausserhalb der
Saison ausblenden, ohne Code anzufassen.

## Dateien

```
neu        public/hrt/index.html
neu        public/css/hrt.css
neu        public/js/hrt.js                  Overlay + Ankernavigation, klein
neu        data/hrt-termine.json             leer = "Termine folgen"
neu        data/teaser.json                  Startseitenkarten
neu        werkzeuge/hrt-bauen.py            Seite aus Entwurf + Termine
neu        werkzeuge/hrt-medien.py           Bilder und Video aufbereiten
neu        public/assets/hrt/…               Fotos als WebP in 480/800/1200
neu        public/assets/hrt/hrt-logo.svg    Schriftzug, nachgezeichnet
neu        public/assets/hrt/signet.svg      Vitruv-Signet, nachgezeichnet
neu        public/assets/hrt/intro.mp4|webm  neu kodiert, unter 600 KB, ohne Ton
neu        public/assets/hrt/intro-poster.webp
neu        public/assets/og/hrt-og.jpg       1200 x 630 aus dem letzten Bild
neu        docs/HRT-PFLEGE.md
geaendert  public/index.html                 Teaser-Abschnitt, Navigation
geaendert  alle 26 Seiten                    Navigation (HRT rein, Plakette raus)
geaendert  public/sitemap.xml                /hrt/
geaendert  public/css/styles.css             Menuegruppe
geaendert  docs/lighthouse.md                Messwerte HRT
```

## Hero: so loese ich ihn

* `<video autoplay muted playsinline preload="metadata" poster="…" aria-hidden="true">`,
  MP4 **und** WebM, 1280 breit, dazu eine 640er-Fassung per `media`,
  ohne Tonspur, Ziel unter 600 KB.
* Kein Loop: das Video haelt auf dem letzten Bild.
* Das Poster ist das letzte Bild als WebP, **vorgeladen** — es ist das
  LCP-Element, nicht das Video.
* Beim Scrollen wird das Logo kleiner und weicher, H1 und Knopf treten
  nach vorn: **CSS Scroll-Driven Animation** (`animation-timeline: view()`),
  nur `transform` und `opacity`. Browser ohne Unterstuetzung zeigen es
  statisch. **Kein JavaScript-Scroll-Listener**, kein Pinning.
* Zusaetzlich das Logo als echtes `<img>` mit Alt-Text im Dokument.
* Bei `prefers-reduced-motion: reduce`: nur das Poster, keine Bewegung.

## Offene Punkte — bitte vor dem Livegang klaeren

1. **Termine.** Im Entwurf steht einmal `[DATUM]`. Ich baue
   `data/hrt-termine.json`. Leer heisst: „Neue Termine folgen – jetzt
   unverbindlich vormerken". **`[DATUM]` erscheint nie live.**
2. **E-Mail: hier gibt es eine echte Abweichung im Repo.**
   72 Fundstellen `info@wachstum-h2.de`, aber **2 Fundstellen
   `info@wachstum-hoch-zwei.de`** (auf `/selfness/` und
   `/wh2-selfness-b2b/`). Welche gilt? Ich wuerde beide angleichen.
3. **Name.** Im Repo durchgaengig „Nils Hadenfeld" (11 Fundstellen),
   im Entwurf genauso. Passt — sag nur kurz, ob die Schreibweise
   stimmt, bevor sie in die strukturierten Daten geht.
4. **„Bereits geschult"** (Ordnungsamt Rendsburg, Jobcenter Flensburg,
   Sozialer Dienst Kieler Umland, Bewaehrungshilfe Rendsburg, Bruecke
   Rendsburg, THW) und das **Zitat des Amts Mittelholstein**: Hat Nils
   die Nennung freigegeben? Ohne dein Ja baue ich beides nicht ein.
5. **Nils' Sprachnachrichten vom 06.12.** sind im Auftrag ein leerer
   Platzhalter („[HIER EINTRAGEN]"). Gibt es daraus Wuensche?
6. **Schriften.** Der Entwurf laedt Google Fonts (Montserrat, Inter).
   Das faellt weg, die Seite bekommt Manrope wie der Rest — kein
   fremder Abruf, auch wegen Datenschutz.

## Reihenfolge

1. Medien aufbereiten (Bilder, Video, Poster, OG-Bild, Logos als SVG)
2. `/hrt/` bauen, Inhalt 1:1, Optik nach `DESIGN.md`
3. Pruefen: Abschnitte und Preise gegen den Entwurf, Lighthouse,
   Tastatur, JSON-LD
4. Commit „HRT-Seite"
5. Navigation und Startseite
6. Commit „Startseite und Navigation"
