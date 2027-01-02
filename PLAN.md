# Plan: vollständiger, originalgetreuer Nachbau

Stand 2026-12-01. Grundlage ist eine Bestandsaufnahme aller 13 Live-Inhaltsseiten,
gerendert im Browser (nicht nur HTML abgerufen), mit vollständiger Bild-, Text-
und Bausteinliste. Die Live-Texte liegen in `_quelle/live-texte/`, die Bildliste
in `_quelle/live-bilder.json`.

## 1. Befund

Gemessen: Textmenge live gegen meinen bisherigen Stand.

| Seite | live | bisher | Deckung |
|---|---:|---:|---:|
| /defence/ | 4.630 | 1.167 | **25 %** |
| /nextlevel/ | 5.543 | 1.864 | **34 %** |
| /selfness/ | 3.178 | 1.181 | **37 %** |
| /aktuelle-kurse/ | 4.830 | 2.370 | **49 %** |
| /coaching/ | 2.149 | 1.105 | **51 %** |
| /sozialkompetenz/ | 1.704 | 1.076 | **63 %** |
| /deeskalation-amt/ | 1.406 | 1.285 | 91 % |
| /gewaltpraevention/ | 1.216 | 1.175 | 97 % |
| /wh2-selfness-b2b/ | 1.334 | 1.334 | 100 % |
| /teamberatung/ | 562 | 700 | 125 % |
| / | 3.073 | 5.711 | 186 % |
| /kontakt/ | 174 | 586 | 337 % |

Sechs Seiten sind deutlich zu dünn. Konkret fehlen zum Beispiel:

- **/defence/**: sämtliche Preise (32 €/Monat zzgl. 25 € Jahresbeitrag,
  Muay Thai Minis/Maxis 35 €, Muay Thai für Frauen 38 €), die Liste der acht
  Trainingsorte, der Hinweis auf 4× kostenloses Probetraining, der komplette
  Block „Muay Thai für Frauen", die Abschnitte Selbstverteidigungskurse und
  Erwachsenentraining mit eigenen Texten.
- **/nextlevel/**: das vollständige Fortbildungsangebot (8 Punkte), die
  einzelnen Fortbildungen als eigene Blöcke mit Zielen, das Fortbildungs-
  programm 2026 und **zwei echte Referenzen mit Namen und Einrichtung**
  (IBAF, Brücke Flensburg gGmbH).
- **/aktuelle-kurse/**: der komplette Trainings- und Kursplan.

Weiter fehlen bisher **ganz**:

- **Video-Einbindung.** `/gewaltpraevention/` bindet ein echtes YouTube-Video
  ein (`youtu.be/xrZ87a9QFVY`). Auch `/nextlevel/`, `/coaching/` und
  `/aktuelle-kurse/` haben Video-Bausteine.
- **Akkordeon** auf `/kontakt/`.
- **Icon-Box-Blöcke**: nextlevel 4, aktuelle-kurse 3, shop 11.
- **22 Bilder**, die ich nie geladen habe — darunter
  `woman-in-actoin-on-self-defense-training.jpg` (echtes Selbstverteidigungs-
  foto), `modern-empty-crossfit-gym-or-fitness-studio.jpg`,
  `elternfortbildung-gross.jpg`, `Wh2-Fobiplan26-klein.jpg` (Fortbildungsplan).

Insgesamt nutzt die Live-Seite **66 Bilder**. Mein Stand hat davon einen Teil.

## 2. Wie kopiert wird

1. **Text wörtlich.** Jeder Satz aus `_quelle/live-texte/`. Erlaubt sind nur
   Tippfehler-Korrekturen, und jede davon kommt in CHANGELOG.md.
2. **Aufbau wie live.** Reihenfolge der Abschnitte, Spaltenzahl, welches Bild
   neben welchem Text steht. Vorlage sind die Vollbild-Aufnahmen der
   Live-Seiten.
3. **Keine Vereinfachung.** Wenn live sechs Blöcke stehen, stehen hier sechs.
4. **Bilder vollständig.** Alle 66 in Originalauflösung ziehen, als WebP mit
   Breite/Höhe, semantisch benannt, keine `clipdealer-`-Dateinamen im Quelltext.
5. **Nichts erfinden.** Fehlt etwas, kommt ein sichtbarer Platzhalter plus
   Eintrag in OFFEN.md.

## 3. Was besser wird (und nur das)

| Bereich | Live | Hier |
|---|---|---|
| Technik | WordPress + Elementor, ~170 KB HTML je Seite | statisches HTML, kein Framework |
| Schrift | Manrope über WordPress geladen | Manrope lokal, 92 KB, kein externer Aufruf |
| Bilder | JPG/PNG, teils 500 KB+, ohne Größenangabe | WebP mit `width`/`height` und `loading="lazy"` |
| Video | YouTube lädt sofort mit | lädt **erst nach Klick**, über `youtube-nocookie.com` |
| Überschriften | H1 fehlt auf Elementor-Seiten, Titel sind Slugs | genau eine H1, eigene Titel und Beschreibungen |
| Kontrast | teils unter 4,5:1 | durchgehend über 4,5:1, gemessen |
| Tap-Flächen | teils 19–34 px | mind. 44 px |
| Generierte Bilder mit eingebranntem Text | 6 Stück | durch echte Fotos ersetzt |
| Shop | WooCommerce auf der Hauptdomain | Schaufenster, Kauf über die Subdomain |

## 4. Bewegung

Zurückhaltend, nach der Vault-Regel „eine Idee pro Seite":

- **Hero**: langsamer Ken-Burns auf dem echten Foto. Der eine Moment.
- **Scroll-Reveal**: bereits vorhanden, gestaffelt, dezent.
- **Akkordeon und Filter**: Zustandswechsel, keine Deko.
- **Zählwerk** für Kennzahlen nur, wenn es echte Zahlen gibt.
- Alles respektiert `prefers-reduced-motion`.

Ausdrücklich **nicht**: Parallax über die ganze Seite, Cursor-Effekte,
Glassmorphism, Verläufe, animierte Verläufe, Marquees ohne Inhalt.

## 5. Reihenfolge

1. Alle 66 Bilder ziehen, konvertieren, benennen → `_quelle/bilder.md` als Karte
2. Bausteine bauen: Video-nach-Klick, Akkordeon, Icon-Box, Preis-Block, Referenz
3. Seiten in dieser Reihenfolge vervollständigen: defence, nextlevel, selfness,
   aktuelle-kurse, coaching, sozialkompetenz
4. Die vier bereits passenden Seiten gegenprüfen
5. Shop gegen die Live-Produktliste prüfen
6. Prüflauf: Links, Kontrast, Tap-Flächen, Overflow, externe Aufrufe,
   Textdeckung je Seite gegen `_quelle/live-texte/`
7. Vorschau neu bauen und veröffentlichen

## 6. Fertig ist es, wenn

- Jede Seite erreicht **mindestens 95 %** Textdeckung gegen live.
- Jedes der 66 Live-Bilder ist entweder übernommen oder in OFFEN.md begründet.
- Kein externer Aufruf beim Laden, YouTube erst nach Klick.
- Kontrast überall über 4,5:1, Tap-Flächen ab 44 px, eine H1 je Seite.
- Kein horizontales Scrollen bei 375, 768, 1280 px.
