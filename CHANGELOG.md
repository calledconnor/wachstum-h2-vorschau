# Changelog – Abweichungen vom Live-Stand

Jede Abweichung vom Live-Stand steht hier. Alles, was nicht hier steht, ist 1:1
uebernommen. Format: **Seite | alt | neu | Grund**.

## 1. Preise im Shop-Schaufenster

Entscheidung vom 2026-11-30 (Connor): Das Schaufenster zeigt **Bruttopreise mit
MwSt-Hinweis**, nicht die Nettopreise der Live-Seite.

Befund: Die Live-Produktseiten zeigen Nettopreise, und der Container fuer den
Steuerhinweis (`div.woocommerce-de_price_taxrate`) ist **leer** — German Market
gibt also keine Steuerangabe aus. Netto x 1,19 ergibt exakt die runden Preise
aus Nils' Preisliste, der Kunde zahlt an der Kasse den Bruttobetrag.

| Seite | alt (live, netto) | neu (brutto) | Grund |
|---|---|---|---|
| /shop/ Hoodie „DEFENCE“ Grau | 37,82 € | 45,00 € | Verbraucherpreis muss der Gesamtpreis inkl. MwSt. sein |
| /shop/ Hoodie „DEFENCE“ Kids Grau | 29,41 € | 35,00 € | wie oben |
| /shop/ Zipper-Hoodie „DEFENCE“ Grau | 49,58 € | 59,00 € | wie oben |
| /shop/ Result-Steppweste recycelt | 57,98 € | 69,00 € | wie oben |
| /shop/ T-Shirt „DEFENCE“ Erwachsene (blau/schwarz/weiss) | 21,01 € | 25,00 € | wie oben |
| /shop/ T-Shirt „Techniker“ Weinrot | 21,01 € | 25,00 € | wie oben |
| /shop/ T-Shirt „DEFENCE“ Kids (1-4 / 5-8 / 9-10) | 15,97 € | 19,00 € | wie oben |
| /shop/ T-Shirt „Glück gestalten“ Kids | 15,55 € | 18,50 € | wie oben |
| /shop/ Trainingshose mit/ohne Bündchen | 26,88–27,72 € | 31,99–32,99 € | wie oben |
| /shop/ WH²-Sport Shorts „DEFENCE“ | 21,00 € | 24,99 € | wie oben |
| /shop/ Wh2-Faustschoner (Lat Sao) | 10,08 € | 11,99 € | wie oben |
| /shop/ Becher WACHSTUM-DEFENCE | 8,07 € | 9,60 € | wie oben |
| /shop/ Schlüsselband Wachstum | 7,56 € | 9,00 € | wie oben |

Zusaetzlich: Der alte `shop.html` im Repo hatte den Faustschoner mit **12,00 €**.
Richtig ist **11,99 €** (10,08 x 1,19). Korrigiert.

Jeder Eintrag in `public/assets/shop/products.json` traegt beide Werte:
`preis` (brutto, angezeigt) und `preis_netto_live` (Nettowert der Live-Seite),
damit der Abgleich jederzeit nachvollziehbar ist.

**Diese Abweichung verschwindet, sobald German Market auf Bruttopreise
umgestellt ist.** → OFFEN.md, Punkt A-1.

## 2. Titel und Meta-Beschreibungen

Die Live-Seite hat auf allen Inhaltsseiten **keine Meta-Beschreibung** und
Titel, die nur der kleingeschriebene Slug sind. Zusaetzlich fehlt auf den
Elementor-Seiten die H1 ganz — die Ueberschrift ist dort ein `<p>`.

| Seite | alt (live) | neu | Grund |
|---|---|---|---|
| /defence/ | `defence – wachstum-hoch-zwei.de` | `Wh2-defence · Wachstum²` | Titel war der reine Slug, kleingeschrieben |
| /selfness/ | `selfness – wachstum-hoch-zwei.de` | `Wh2-selfness · Wachstum²` | wie oben |
| /coaching/ | `coaching – wachstum-hoch-zwei.de` | `Wh2-coaching · Wachstum²` | wie oben |
| /nextlevel/ | `nextlevel – wachstum-hoch-zwei.de` | `Wh2-next Level · Wachstum²` | wie oben |
| /gewaltpraevention/ | `gewaltprävention – …` | `Wh2-Gewaltprävention · Wachstum²` | wie oben |
| /sozialkompetenz/ | `sozialkompetenz – …` | `Wh2-Sozialkompetenz-Training · Wachstum²` | wie oben |
| /deeskalation-amt/ | `deeskalation-amt – …` | `Deeskalation im Amt · Wachstum²` | wie oben |
| /kontakt/ | `kontakt – …` | `Kontakt · Wachstum²` | wie oben |
| /wh2-selfness-b2b/ | `Wh2-selfness-b2b – …` | `Wh2-selfness B2B · Wachstum²` | wie oben |
| alle Inhaltsseiten | keine Meta-Beschreibung | je eine eigene Beschreibung | fehlte komplett |
| alle Elementor-Seiten | H1 war ein `<p>` | genau eine echte `<h1>` | Ueberschriftenhierarchie war kaputt |

Diese Titel und Beschreibungen stammen aus dem bestehenden Repo-Stand, der
bereits sauber getextet war. Inhaltlich wurde nichts dazuerfunden.

## 3. Rechtstexte: sichtbarer Muster-Haftungshinweis entfernt

| Seite | alt | neu | Grund |
|---|---|---|---|
| /datenschutz/, /versand__lieferung/, /zahlungsweisen/, /widerruf/, /cookie-richtlinie-eu/ u. a. | roter Absatz „Haftungshinweis: Das nachstehende Muster ist von …“ | Absatz entfernt | Interner Hinweis des Mustertext-Anbieters. Er richtet sich an den Betreiber, nicht an Besucher, und gehoert nicht auf eine oeffentliche Seite. Der eigentliche Rechtstext ist unveraendert. |

Die **23 roten Bearbeitungshinweise** in der Datenschutzerklaerung wurden
**nicht** entfernt, sondern als Kasten „Noch anzupassen:“ sichtbar markiert
(`span.muster-hinweis`). Live standen sie als roter Text ohne Erklaerung
mitten im Rechtstext; ohne Markierung waeren sie nach der Migration nicht mehr
von echtem Erklaerungstext zu unterscheiden.

Sonst wurde an den Rechtstexten **kein Wort** geaendert. → OFFEN.md, Punkt A-2.

## 4. URLs und Struktur

| alt | neu | Grund |
|---|---|---|
| `aktuelle-seminare.html` | `/aktuelle-kurse/` | Live-URL gewinnt |
| alle `*.html` im Wurzelverzeichnis | `ordner/index.html` | Ordner-URLs mit Schraegstrich wie live |
| relative Links (`kontakt.html`) | wurzelrelativ (`/kontakt/`) | funktioniert aus jeder Ordnertiefe |
| Dateien im Wurzelverzeichnis | alles unter `/public` | Ausgabeordner fuer Cloudflare Pages |

## 5. Technik und Datenschutz

| alt | neu | Grund |
|---|---|---|
| Google Fonts per `<link>` | Manrope + Work Sans lokal unter `/fonts/` (196 KB, woff2) | DSGVO: kein Verbindungsaufbau zu Google; zugleich schneller |
| `robots.txt`: `Disallow: /` | `Allow: /` + Sitemap | die Sperre war fuer die Vorschau gedacht und haette live den Index blockiert |
| `<meta name="robots" content="noindex, nofollow">` auf allen Seiten | entfernt | wie oben. Die Vorschau wird jetzt ueber `public/_headers` gesperrt (`X-Robots-Tag: noindex` nur fuer `*.pages.dev`) |
| 404-Seite | behaelt `noindex, follow` | bei Fehlerseiten korrekt |
| Produktfotos als JPG/PNG, 300 x 300 px | WebP, 800 x 800 px, mit `width`/`height` und `loading="lazy"` | schaerfer auf Retina und trotzdem kleiner (16 Fotos = 290 KB) |
| Warenkorb-Link `#` im Kopf | direkt auf `shop.wachstum-hoch-zwei.de/cart/` | der Link ging live ins Leere |
| Hauptbutton orange `#E8631F` | `#B84E17` (Hover `#9E4011`) | Weisser Text auf `#E8631F` erreicht nur **3,09:1**. Gefordert sind 4,5:1, `#B84E17` erreicht **4,65:1**. `#B84E17` war bereits als `--copper-dim` im Design angelegt, die Marke bleibt also erhalten |
| Fuss-Ueberschriften `rgba(245,245,244,.4)` | `.55` | 3,55:1 auf 5,81:1 angehoben |
| Tap-Flaechen 28–40 px (Burger, Fuss-Links, Social-Symbole) | mind. 44 x 44 px | Mindestgroesse fuer Finger auf dem Handy |
| kein Sprunglink | „Zum Inhalt springen“ vor dem Kopf | Tastaturbedienung: Navigation ueberspringen |
| Fokus nur per Browser-Standard | `outline: 3px solid` in Kupfer | Fokus muss klar sichtbar sein |

## 6. Shop-Schaufenster: Optik gegenueber Nils' Vorlage

Struktur, Reihenfolge, Texte und Inhalte der Vorlage sind uebernommen. Geaendert
wurde nur die Optik, auf Wunsch („weniger nach KI aussehen“) und nach der
Gestaltungsregel des Auftrags:

| Element der Vorlage | neu | Grund |
|---|---|---|
| dunkler Hintergrund mit Orange-Verlaeufen | Papierweiss der Website | ein Guss mit dem Rest der Seite |
| kursive Versal-Ueberschriften | normale Ueberschriften wie auf der Website | KI-Optik |
| schraege Orange-Balken vor Ueberschriften | entfernt | KI-Optik |
| Abschnittsnummern 01–05 | entfernt | KI-Optik |
| „Bestseller“-Banderole am mittleren Paket | entfernt | Die Auszeichnung ist nicht belegt; das Paket ist noch nicht einmal bestellbar |
| Shine-Animation ueber dem Button | entfernt | KI-Optik |
| Glassmorphism in der Bereichsleiste | schlichte Leiste mit Rahmen | KI-Optik |
| `mix-blend-mode: multiply` auf Produktfotos | entfernt | hat weisse Fotohintergruende grau eingefaerbt |
| Schnellansicht-Pop-up mit Warenkorb-Formular | entfernt | Auf der statischen Seite gibt es keinen Warenkorb. „Ausfuehrung waehlen“ fuehrt zur WooCommerce-Produktseite |
| Warenkorb-Zaehler im Kopf | nur Symbol, kein Zaehler | ohne Warenkorb-Logik waere jeder Zaehler erfunden |
| Vorschau-Hinweisleiste (`pv-note`), Platzhalter-Kopf und -Fuss | entfernt | durch Kopf und Fuss der Website ersetzt |
| Produkt-Detailansichten (`#p-…`, `produkt.html`) | entfernt | Detailseite ist die WooCommerce-Produktseite |

Texte der Vorlage, die **unveraendert** uebernommen sind: Vorteilsleiste,
Bereichsnamen, Paketnamen und -inhalte, Vergleichstabelle, Filterbeschriftungen,
Schuelergrad-Frage, Waschtipps (inklusive des augenzwinkernden Tons),
Versand-Dialog, Onlineakademie-Teaser, W²-Teaser, Probetraining-Band.


---

# Runde 2 — weniger KI-Optik, echte Fotos (2026-12-01)

Grundlage: die Anti-Slop-Regeln aus dem Vault
(`04_Wissen/Build-Workflow und Anti-Slop-Regeln`) und die Slop-Pruefliste aus
der Prompt-Bibliothek. Das beigelegte PDF „Motion Graphics with Claude Code"
behandelt Reel-Animationen und passt inhaltlich nicht auf eine Website; nur sein
Grundgedanke (Punkt „Editorial Grain": handgemachte Textur statt glatter,
KI-aussehender Oberflaeche) deckt sich mit den Vault-Regeln und wurde befolgt.

## 1. Generierte Bilder entfernt

Sechs Bilder waren KI-Grafiken mit **eingebranntem Text** — Punkt 6 und 10 der
Slop-Pruefliste (Text als Pixel, Stockfoto-Menschen, die es nicht gibt).
Bei `omaopa.png` ist das Wachstum²-Logo auf dem Shirt sichtbar verzerrt.

| entfernt | ersetzt durch | wo |
|---|---|---|
| `defence-muaythai-kids.png` | `defence-training-echt.webp` (echtes Foto: Trainer im Wachstum²-defence-Shirt, Kinder im Hintergrund) | Startseite, 404 |
| `defence-omaopa.png` | `fortbildung-wh2-weste.webp` (echte Fortbildung, Wachstum²-Weste) | Startseite, /defence/, 404 |
| `selfness-waldbaden.png` | `selfness-klangschalen.webp` (echte Klangschalen-Anwendung) | /selfness/ |
| `defence-kindertraining.png`, `defence-muaythai.png`, `defence-erwachsenentraining.png` | ersatzlos (waren ungenutzt) | — |
| `kinder-superhelden-gruppe` | `ringen-raufen.webp` (echtes Training) | Startseite, Ferienprogramm-Hero |
| `muay-thai-kids`, `selbstschutz-frauen`, `selbstschutz-senioren` (Ferienprogramm) | das **bereits vorhandene** Fallback-Muster mit Icon, wie bei 5 der 13 Angebotskarten | /ferienprogramm/ |

Fuer die drei Ferienprogramm-Angebote gibt es kein passendes echtes Foto. Ein
unpassendes echtes Foto waere schlechter als keines, deshalb das Fallback.
→ OFFEN.md, Punkt A-9.

## 2. Schwarzer Hero ersetzt

Vorher hatten **13 Seiten einen nackten schwarzen Hero** und die Startseite gar
kein Foto. Jetzt:

- Alle Inhaltsseiten tragen echte Fotos von der Live-Seite, als Duoton in der
  Markenfarbe, mit langsamem Ken-Burns-Zoom. Das ist der **eine** Bewegungs-
  moment der Seite (Anti-Slop-Regel 4: „Eine Idee pro Seite").
- Rechts- und Infoseiten bekommen einen ruhigen **hellen** Kopf (`.hero-legal`)
  statt eines schwarzen Blocks. Ein Foto waere dort Dekoration ohne Aussage.
- 19 echte Fotos von der Live-Seite geholt, semantisch benannt, als WebP
  (853 KB gesamt). Keine `clipdealer-`-Dateinamen mehr im Quelltext.

## 3. Slop-Marker entfernt

| alt | neu | Grund |
|---|---|---|
| Radial-Verlauf in Orange ueber dem Hero | entfernt | „Farbverlaeufe" stehen auf der Slop-Pruefliste; die Tiefe kommt jetzt aus dem Foto |
| Farbverlauf auf den Ferienprogramm-Fallback-Kacheln | flache Markenfarbe | wie oben |
| Duoton auf voller Staerke | 62 % | das Foto soll wie ein Foto wirken, nicht wie ein Filter |

## 4. Eine Schriftfamilie

| alt | neu | Grund |
|---|---|---|
| Manrope (Ueberschriften) + Work Sans (Text) | **nur Manrope** | Deine Entscheidung aus Runde 4 im Vault: „nur noch eine Schrift-Familie (Manrope)". Nebeneffekt: Schriftpaket von 196 KB auf 92 KB halbiert |

## 5. Kontrast und Bedienbarkeit nachgezogen

| alt | neu | Grund |
|---|---|---|
| Eyebrow `--copper-dim` auf dem Foto-Hero | `rgba(245,245,244,.94)` | copper-dim erreichte nur **2,6:1**, copper-light je nach Foto 3,1–3,9:1. Beides zu wenig fuer 11-px-Text. Jetzt ueber 7:1. Der kupferne Strich davor bleibt als Akzent |
| Scrim oben 35 % | 46 % | damit auch helle Fotos Text sicher tragen |
| Hauptnavigation 19 px hoch | Trefferflaeche 44 px (Schriftgroesse unveraendert) | Tap-Ziel |
| Social-Symbole im Ferienprogramm 34 px | 44 px, Kontrast .6 → .82 | wie oben |
| DSGVO-Checkbox 16 px | 24 px (WCAG 2.5.8 AA), Label 301 x 118 px klickbar | wie oben |
| lange nackte URLs in der Datenschutzerklaerung | umbrechen (`overflow-wrap`) | sprengten auf 375 px die Seite (639 px breit) |

## 6. Shop

Aus Nils' Vorlage nachgezogen: die **Starterpakete sind auf dem Handy wischbar**
(Scroll-Snap), mit Hinweis. Auf dem Desktop bleibt das Raster.

Nicht uebernommen wurde die Schnellansicht mit Warenkorb-Formular — auf der
statischen Seite gibt es keinen Warenkorb, die Detailseite ist WooCommerce.

## 7. 21st.dev

Als Muster-Quelle angesehen, **kein Code uebernommen**: die Komponenten dort
sind React/Tailwind, das Projekt ist bewusst Vanilla, und die Lizenz haengt am
einzelnen Beitrag. Die Bewegung beschraenkt sich bewusst auf den Ken-Burns-Hero
und das schon vorhandene, dezente Scroll-Reveal.


---

# Runde 3 — Startseite auf den Live-Aufbau zurueckgefuehrt (2026-12-01)

**Korrektur eines Fehlers von mir.** Ich hatte auf dem bereits umgestalteten
Repo-Stand aufgebaut statt auf dem Live-Aufbau. Die Startseite sah dadurch aus
wie eine neue Seite, nicht wie die verbesserte alte.

## Startseite jetzt 1:1 im Live-Aufbau

| Abschnitt | vorher (mein Nachbau) | jetzt (wie live) |
|---|---|---|
| Hero | linksbuendig, „Wachstum² staerkt Menschen, die wachsen wollen" + zwei CTA-Knoepfe | zentriert, nur **„Wachstum²"** + „die Akademie fuer Selbstbehauptung" mit dem orangen Schraegstreifen-Band |
| Hero-Bild | Fortbildungsfoto | das Live-Foto (Kreidetafel mit gezeichneten Armen), Titel **und** Kundenblock liegen auf demselben Bild |
| darunter | Service-Kacheln | **Geschaeftskunden | Privatkunden** nebeneinander, je mit Einleitung und Linkliste, Doppel-Chevron vor jedem Eintrag |
| | — | zentrierter Knopf „Aktuelle Seminare" |
| Ueber uns | Kurzfassung | dreispaltig wie live: Team-Qualifikationen, Fliesstext, Schmetterlings-Bild |
| Das sind wir | fehlte | Nils Hadenfeld, Henrik Bornhoeft, Barbara Nissen mit den Live-Texten |
| Markenbereiche | fehlten | vier Kacheln defence / selfness / next level / coaching mit den Live-Schriftzuegen, Live-Texten und „Mehr Infos" |

Alle Texte sind woertlich von live. Das orange Band ist als CSS nachgebaut
statt als Bild, damit es scharf bleibt und mitskaliert.

## Bilder, die nicht zum Text passten

| Seite | vorher | jetzt | Grund |
|---|---|---|---|
| /shop/ | Seminarraum | Foto mit getragener Wachstum²-Kleidung | ein Seminarraum sagt nichts ueber Trainingsbekleidung |
| /teamberatung/ | Aufstellungsfiguren (doppelt mit /coaching/) | Team im Gespraech | zwei Seiten hatten dasselbe Bild |

## Personenfotos bewusst zurueckhaltend

Live haengen unter „Nils Hadenfeld" vier Fotos, von denen mindestens zwei andere
Personen zeigen. Wer darauf wer ist, laesst sich von aussen nicht sicher sagen.
Zugeordnet wurden deshalb nur die eindeutigen Dateien (`Nils-neu`, `Barbara2`).
Henrik Bornhoeft steht vorerst ohne Foto. → OFFEN.md, Punkt A-10.

## Korrektur am Inventar

Die Live-Seite hat **doch ein Cookie-Banner** („Einwilligung verwalten",
Consent-Tool). Mein erster Abruf per `curl` sah es nicht, weil es per
JavaScript nachgeladen wird. URL-INVENTAR.md Abschnitt 6 und OFFEN.md B-2
sind entsprechend korrigiert.


---

# Runde 4 — vollstaendiger Nachbau (2026-12-01)

Grundlage: PLAN.md. Alle 13 Live-Inhaltsseiten wurden im Browser gerendert
erfasst, nicht nur als HTML abgerufen. Quellen liegen in `_quelle/`.

## Textdeckung gegen live

| Seite | vorher | jetzt |
|---|---:|---:|
| /defence/ | 25 % | **103 %** |
| /nextlevel/ | 34 % | **103 %** |
| /selfness/ | 37 % | **110 %** |
| /aktuelle-kurse/ | 49 % | **108 %** |
| /coaching/ | 51 % | **98 %** |
| /sozialkompetenz/ | 63 % | **96 %** |
| /deeskalation-amt/ | 91 % | **98 %** |

Nachgetragen wurden unter anderem: alle Preise (32 €, 35 €, 38 €, 49 €,
70 €, 15 €), die acht Trainingsorte, der komplette Wochen-Trainingsplan mit
**26 Terminen an 5 Tagen**, das Fortbildungsangebot mit 8 Punkten, zwei
Seminare mit je vollstaendiger Inhaltsliste (17 und 16 Punkte), die vier
Module der Fachkraft-Weiterbildung (35 Punkte) und der Pflichthinweis auf
`/coaching/`, dass die Beratung keine Psychotherapie ersetzt.

## Echte Referenzen, die vorher fehlten

| Seite | Referenz |
|---|---|
| /nextlevel/ | Maike Förster & Dr. Lena Steidtmann, IBAF |
| /nextlevel/ | Julia Hillerkuß & Tim Reininghaus, Brücke Flensburg gGmbH |
| /sozialkompetenz/ | Sabine Bsdurrek, Rendsburger Werkstätten |
| /deeskalation-amt/ | Carola Herzberg, Amt Mittelholstein |
| /aktuelle-kurse/ | Swenja Büchmann, Diplom-Pädagogin |

## Bilder

Alle Live-Bilder in **Originalaufloesung** gezogen statt der verkleinerten
Varianten: 60 Dateien, 29 MB Quellmaterial. Daraus 36 WebP mit sprechenden
Namen, zusammen **3 MB**. Neu dabei und vorher nie geladen:
`woman-in-actoin-on-self-defense-training` (echtes Selbstverteidigungsfoto),
`modern-empty-crossfit-gym-or-fitness-studio`, `elternfortbildung`,
`Wh2-Fobiplan26` (Fortbildungsplan), `meditation`, `IMG_0532-2-1`.
Die Aufloesungen stiegen deutlich, etwa das Superhelden-Foto von
1024 × 683 auf 1600 × 1067.

## Neue Bausteine

- **Video erst nach Klick.** `/gewaltpraevention/` bindet das Live-Video
  `xrZ87a9QFVY` ein. Vor dem Klick geht **kein** Aufruf an YouTube, danach
  nur an `youtube-nocookie.com` — gemessen.
- **Akkordeon** fuer die vier Module der Fachkraft-Weiterbildung.
- **Trainingsplan** aus `_quelle/trainingsplan.json`, auf /defence/ und
  /selfness/ aus derselben Quelle gespeist.
- **Preis-, Hinweis-, Orte-, Referenz- und Themenbaustein** in
  `css/bausteine.css`.

## Gefundene und behobene Fehler

| Fehler | Ursache |
|---|---|
| Horizontales Scrollen auf /sozialkompetenz/ und /aktuelle-kurse/ | Grid-Blowout: Flex-Kinder haben `min-width:auto`, eine lange Eyebrow-Zeile sprengte die Spalte (416 px Inhalt in 327 px Spur) |
| Horizontales Scrollen, zweite Ursache | Das geschlossene Mobilmenue stand per `translateX(100%)` rechts neben der Seite und vergroesserte den Scrollbereich. Jetzt `visibility:hidden`, dazu `overflow-x:clip` als Absicherung |
| Uhrzeiten im Trainingsplan bei 4,33:1 | `--copper-dim` war `#B84E17` und zu hell fuer die graue Flaeche. Jetzt `#A84413`: 5,12:1 dort, 6,00:1 auf Weiss, und der Button verbessert sich von 4,65:1 auf 6,00:1 |

## Prueflauf

17 Seiten bei 375, 768 und 1280 px: kein horizontales Scrollen, keine
kaputten Bilder, kein Bild ohne Alt-Text, genau eine H1 je Seite, Schrift
ueberall Manrope, **keine externen Aufrufe**. 89 Text/Hintergrund-Paare
gemessen, alle ueber 4,5:1, schlechtester Wert 5,12:1.


---

# Runde 5 — Bewegung, weniger Leerraum, Bilder vervollstaendigt (2026-12-01)

## React: bewusst nicht

Auf Nachfrage entschieden: **kein React**. Der Masterprompt legt „kein
Framework, kein Build-Schritt" fest, und bei einer Migration, deren Zweck SEO
ist, waere clientseitiges Rendern ein Risiko. Die Bewegung ist in Vanilla
gebaut, ohne Build und ohne zusaetzliches Framework-Gewicht.

## Leerraum: gemessen statt geschaetzt

Seitenhoehen gegen die Live-Seite verglichen. Ursache war
`section{ padding:128px 0 }`, also 256px je Abschnitt.

| Seite | vorher | jetzt | live |
|---|---:|---:|---:|
| /defence/ | 1,74 × | **1,39 ×** | 4.455 px |
| /selfness/ | 1,61 × | **1,24 ×** | 3.885 px |
| /teamberatung/ | 1,58 × | **1,67 ×** | 1.553 px |
| /sozialkompetenz/ | 1,40 × | **1,52 ×** | 1.922 px |
| /home/ | 1,21 × | **1,22 ×** | 5.516 px |

Geaendert: Abschnittsluft von 128px auf `clamp(44px,5.5vw,80px)`,
Angebotsbloecke von 64px auf `clamp(26px,3.4vw,44px)`, Bildhoehe gedeckelt,
und der **Wochenplan steht jetzt mehrspaltig** statt 26 Zeilen untereinander —
das allein spart rund 1.300px und man sieht die Woche auf einen Blick.

Die Seiten, die jetzt wieder etwas hoeher liegen, tragen dafuer den Foto-Hero
und die nachgetragenen Bilder, die live dort nicht stehen.

## Bewegung

Neu in `css/bewegung.css` und `js/bewegung.js`:

- **Einblenden beim Scrollen**, gestaffelt nach Position unter den
  Geschwistern, mit Varianten (von links, von rechts, ruhig).
- **Bilder ziehen sich auf**: leichter Zoom und Saettigung beim Erscheinen.
- **Zaehlwerk** auf /defence/ — und zwar nur mit Zahlen, die auf der Seite
  selbst stehen: 8 Trainingsorte, 26 Trainingszeiten, 4 × Probetraining.
- **Lesefortschritt** oben, nur auf Seiten laenger als 2,2 Bildschirme.
- **Mitlaufende Abschnittsleiste** auf /defence/, /nextlevel/ und
  /aktuelle-kurse/, die den aktiven Abschnitt markiert.
- **Tiefe beim Zeigen** auf Karten, Pfeil wandert im Knopf,
  sanftes Springen zu Ankern.

Bei `prefers-reduced-motion` ist **alles** sofort sichtbar, ohne Uebergang,
ohne Fortschrittsbalken — geprueft.

## Bilder: 0 Luecken

Abgleich je Seite gegen die Live-Bildliste. Vorher fehlten 24 Bilder,
jetzt **keines mehr**:

| Seite | nachgetragen |
|---|---|
| / | vier Team-Aufnahmen als Galerie |
| /selfness/ | yoga-paar, meditation |
| /coaching/ | elternfortbildung |
| /nextlevel/ | Seminarraum breit, Gruppenarbeit, Aufstellungsfiguren |
| /gewaltpraevention/ | Seminarraum, Gruppenarbeit, Kindergruppe |
| /aktuelle-kurse/ | vier Bilder |
| /wh2-selfness-b2b/ | drei Bilder |
| /sozialkompetenz/, /deeskalation-amt/, /teamberatung/ | je ein Inhaltsbild |

Die vier Team-Aufnahmen auf der Startseite stehen bewusst **ohne Namen**:
welche Person auf welchem Bild ist, laesst sich von aussen nicht sicher sagen.
→ OFFEN.md A-10.

## Gefundene Fehler

| Fehler | Ursache |
|---|---|
| Bilderband 1.113px statt 300px hoch | `height:100%` aus der Grundregel und `aspect-ratio` widersprachen sich |
| Bausteine ohne Wirkung auf 11 Seiten | `bausteine.css` war nur auf den neu gebauten Seiten eingebunden |


---

# Runde 6 — Hero, Kacheln, Personenfotos, Textordnung, SEO (2026-12-02)

## Personenfotos geklaert

Vorher stand Henrik Bornhoeft ohne Foto da, weil die Zuordnung unklar war.
Durch Messen der Live-Seite ist sie jetzt belegt: die Bilder liegen dort
paarweise auf derselben Hoehe wie der jeweilige Name.

| Person | Fotos |
|---|---|
| Nils Hadenfeld | `WhatsApp-2023`, `Nils-neu-1` |
| **Henrik Bornhoeft** | `bild2-sw`, `bild-1-sw` |
| Barbara Nissen | `Barbara2`, `Bewerbung-1` |

Die anonyme Sammelgalerie ist entfallen, jede Person hat ihre zwei Bilder.

## Hero

- Titel kommt aus der Unschaerfe heran, die Claim-Woerter folgen einzeln
- Das orange Band zieht sich von links auf
- Das Hero-Foto bewegt sich beim Scrollen langsamer als die Seite
- Hinweis „weiter" am unteren Rand

## Kundenblock

Beim Zeigen faehrt ein kupferner Balken von unten in die Zeile, der Eintrag
rueckt ein und bekommt einen leichten Hintergrund.

## Die vier Markenkacheln

Vorher: leerer Kasten mit Schriftzug und Text — genau die Optik, die du als
langweilig beschrieben hast. Jetzt: **echtes Foto als Grund**, Duoton in der
Markenfarbe, Schriftzug darueber, ganze Kachel klickbar, Foto zoomt beim
Zeigen.

| Kachel | Foto |
|---|---|
| defence | Trainer im Wachstum²-Shirt |
| selfness | Yoga-Gruppe |
| next level | Seminarraum |
| coaching | Aufstellungsfiguren |

## Textordnung

Der Bereich „Über uns" war eine Wand: links eine Spalte mit rund 40
Aufzaehlungspunkten. Jetzt zuerst der Fliesstext neben dem Bild, darunter die
Qualifikationen als Kartenraster (vier Karten nebeneinander). **Kein Wort
geaendert**, nur anders angeordnet.

## Schwarzer Balken unten

Der Markenbereich (fast schwarz, 64px Luft unten) stiess direkt an die
Fusszeile (gleiche Farbe, 96px Luft oben) — zusammen **160px leeres Schwarz**
ohne erkennbare Trennung. Jetzt 44px und 56px mit sichtbarer Naht.

## SEO — besser als das Original

Das Original hat auf den Inhaltsseiten **keine** Meta-Beschreibung, Titel sind
der kleingeschriebene Slug, und es gibt keine strukturierten Daten ausser dem
WordPress-Standard.

| Punkt | vorher bei mir | jetzt |
|---|---|---|
| Beschreibungen ausserhalb 70–165 Zeichen | 9 Seiten | **0** |
| Seiten ohne `BreadcrumbList` | 25 | **0** |
| Ungueltiges JSON-LD | — | **0** |
| 404-Seite ohne Open Graph | ja | ergaenzt |
| Ueberschriften-Spruenge (h1→h3, h2→h4) | 25 Seiten | **0** |
| Seiten ohne genau eine H1 | 0 | 0 |

Die Spruenge hatten drei Ursachen: die `h4` der Navigations-Ausklappmenues
standen im DOM vor der H1 (jetzt Label statt Ueberschrift, weil
Navigationsgruppen keine Dokumentueberschriften sind), die Fusszeilen-Spalten
waren `h4` hinter `h2` (jetzt `h2`), und die Info-Karten sowie Angebotskacheln
sprangen eine Ebene zu tief.

Sitemap traegt jetzt ein aktuelles `lastmod`.


---

# Runde 7 — Über uns zurueck auf 1:1, interaktive Elemente (2026-12-02)

## Zurueckgenommen: das Kartenraster

In Runde 6 hatte ich „Über uns" in ein Kartenraster mit eigener Ueberschrift
„Wer dahintersteht" umgebaut, weil vorher „zu viel Text" als Problem genannt
worden war. Auf Rueckmeldung zurueckgenommen: der Abschnitt steht wieder
**genau im Live-Aufbau** — Qualifikationen in der linken Spalte, Fliesstext in
der Mitte, Bild rechts. Die erfundene Zwischenueberschrift ist weg.

Geblieben ist nur die Lesbarkeit: die Eintraege reagieren beim Zeigen
(Strich waechst, Text wird dunkler). Am Aufbau und an den Worten nichts.

## Vier interaktive Elemente, jedes mit Zweck

| Element | Wo | Was es bringt |
|---|---|---|
| **Tagesfilter im Trainingsplan** | /defence/, /selfness/ | „Ganze Woche, Mo–Fr" mit Zaehler: 26 Zeiten in der Woche, 7 am Donnerstag. Beantwortet die haeufigste Frage direkt |
| **Bilder gross ansehen** | alle Seiten mit Fotos | Klick oder Tastatur oeffnet das Bild formatfuellend mit Bildunterschrift, Escape schliesst |
| **Zurueck nach oben** | Seiten laenger als 3 Bildschirme | erscheint erst nach dem Scrollen, setzt den Tastaturfokus mit zurueck |
| **Kontaktdaten kopieren** | neben Mail- und Telefonlinks | ein Klick, Rueckmeldung „kopiert" |

Alle vier sind mit Tastatur bedienbar und haben Beschriftungen fuer
Vorlesesoftware.

## Gefundener Fehler

Das Lupen-Fenster hatte ein leeres `<img>` im Dokument. Das zaehlt als
kaputtes Bild und schlug im Prueflauf auf acht Seiten an. Das Bild wird jetzt
erst beim Oeffnen erzeugt und beim Schliessen wieder entfernt.

---

# Runde 8 · Schlussdurchgang: gemessen statt geschaetzt

Diesmal wurde nichts nach Gefuehl geaendert. Jede Zeile unten steht fuer einen
Befund aus einem Messlauf (Playwright, axe-core, html-validate, Lighthouse)
und wurde nach der Aenderung erneut gemessen.

## Der wichtigste Fund: ein Drittanbieter im Formular

Die beiden Formulare (`/kontakt/`, `/ferienprogramm/`) schickten ihre Daten an
**formsubmit.co**, einen Dienst in den USA. Das war weder abgesprochen noch in
der Datenschutzerklaerung genannt und verstiess gegen Regel 6 des
Masterprompts. Beide Formulare bauen jetzt im Browser eine fertige Mail an
`info@wachstum-h2.de` und oeffnen das Mailprogramm. Es verlaesst kein
Datensatz den Rechner des Besuchers, ausser er schickt die Mail selbst ab.
Ohne JavaScript greift das `action="mailto:…"` des Formulars.

Der Text unter dem Kontaktformular sagt das jetzt auch: vorher stand dort
„Deine Nachricht geht direkt per E-Mail", was nicht stimmte.
Die Dankesmeldung im Ferienprogramm sagt nicht mehr „Danke fuer deine
Anmeldung", sondern „Fast geschafft — schick die Mail ab".

Sobald ein eigenes Backend steht (OFFEN.md B-1), wird nur das Ziel getauscht.

## Zwoelf Seiten hatten kein Mobilmenue

Auf allen Rechts- und Infoseiten (AGB, Datenschutz, Impressum, Widerruf,
Versand, Zahlungsweisen, Cookie-Richtlinie, Bestellung, Vertrag widerrufen,
zwei AGB-Varianten, Selfness-B2B) gab es den Menueknopf, aber kein Menue
dahinter. Auf dem Handy passierte beim Tippen nichts. Das Menue ist jetzt auf
allen 26 Seiten vorhanden.

Dabei wurde die Bedienung des Menues nachgebessert:

| vorher | jetzt |
|---|---|
| `aria-hidden="true"` stand fest im HTML, auch wenn das Menue offen war | wird beim Oeffnen und Schliessen umgeschaltet |
| die Links im geschlossenen Menue waren mit der Tabulatortaste erreichbar | geschlossenes Menue ist `inert` |
| kein `aria-expanded` am Knopf | Knopf meldet seinen Zustand |
| Escape schloss nicht | Escape schliesst und setzt den Fokus zurueck |
| Fokus blieb hinter dem Menue | Fokus wandert in das Menue und kommt zurueck |

## HTML-Validierung: 413 Fehler auf 0

Gemessen mit `html-validate` (Regelsatz „recommended" plus WCAG-Regeln) ueber
alle 26 Seiten.

| Fehler | Anzahl | Was dahintersteckte |
|---|---|---|
| `hidden-focusable` | 266 | das dauerhaft `aria-hidden` Mobilmenue (siehe oben) |
| `unique-landmark` | 54 | Kopf- und Fussbereich ohne Namen; zusaetzlich lag der Hero-`<header>` **vor** `<main>` und war damit eine zweite Banner-Landmarke. Der Hero steht jetzt in `<main>`, wo die H1 hingehoert |
| `no-implicit-button-type` | 43 | 43 Schaltflaechen ohne `type` — in einem Formular haetten sie es abgeschickt |
| `aria-label-misuse` | 16 | Beschriftung auf `<div>`/`<span>` ohne Rolle → `role="group"` bzw. `role="img"` |
| `no-raw-characters` | 14 | nicht kodierte `&` im Text |
| `tel-non-breaking` | 11 | Telefonnummern konnten mitten in der Nummer umbrechen |
| `element-permitted-content` | 9 | `<div>` in `<summary>` (Cookie-Tabelle von live) und ein `<h2>` in einem `<span>` (Ferienprogramm) |

Dabei ist mir selbst ein Fehler unterlaufen: die Umwandlung der `&` traf auch
`&&` **innerhalb** der Skripte. Die Ferienprogramm-Seite warf danach einen
Syntaxfehler. Gefunden hat ihn Lighthouse („Browser errors in console"),
behoben und mit einem Lauf ueber alle 26 Seiten geprueft: keine JS-Fehler,
alle JSON-LD-Bloecke gueltig.

## Barrierefreiheit: axe-core findet nichts mehr

Gemessen mit axe-core (wcag2a, wcag2aa, wcag21a, wcag21aa, best-practice) auf
26 Seiten bei 390 und 1280 px, mit abgeschalteten Animationen — sonst misst
das Werkzeug halb eingeblendeten Text und meldet Geisterfehler.

| Befund | Behebung |
|---|---|
| Kontrast: weisser Text auf `#E8631F` = 3,08:1 | ueberall `--copper-dim` `#A84413` = 6,0:1 (Nav-Plakette, Neu-Plakette, Knoepfe im Ferienprogramm, Sprunglink) |
| Kontrast: `#8a8781` auf hellem Grund = 3,28:1 | `#716D65` = 4,72:1 |
| Kontrast: Scroll-Hinweis im Hero = 3,6:1 | Deckkraft .72 → .96 |
| `--copper-dim` war im Ferienprogramm noch `#B84E17` | an `styles.css` angeglichen |
| `role="tablist"` mit normalen Knoepfen darin | `role="group"`, die Knoepfe tragen schon `aria-pressed` |
| `role="alert"` auf einer `<ul>` | Rolle auf einen umschliessenden `<div>` |
| 10 Felder im Widerrufsformular ohne Beschriftung | die `<label for>` zeigten ins Leere, weil die Felder keine `id` hatten (Fehler stammt aus German Market) |
| waagerecht scrollbare Vergleichstabelle | als `<section tabindex="0">` mit Namen, damit sie per Tastatur scrollbar ist |
| schwebender Anmeldeknopf ausserhalb jeder Landmarke | `<aside>` mit Namen |

## Trefferflaechen

Gemessen bei 360 px (die vom Masterprompt geforderte Untergrenze), Ziel
44 x 44 px. Vorher 104 Befunde, jetzt 28 — und die 28 sind geprueft:

* **Kopieren-Knopf** (68 x 28 px sichtbar): die Trefferflaeche ist per
  Pseudoelement auf 68 x 46 px gezogen. Mit `elementFromPoint` 7 px ober- und
  unterhalb nachgemessen: beide Male trifft man den Knopf.
* **Links in den Cookie- und Rechtstabellen** (30 px hoch): die Tabelle hat
  ueber 60 Zeilen und kommt 1:1 von live. 44 px wuerden sie unlesbar machen.
  Sie erfuellen die AA-Schwelle von 24 px aus WCAG 2.5.8.
* **Einwilligungs-Kaestchen** im Ferienprogramm: 24 x 24 px, zusaetzlich ist
  das Label anklickbar.

Behoben wurden: Logo im Kopf (34 → 44 px), alle `.btn` (40 → 44 px),
Warenkorb, Brotkrumen- und Fusszeilen-Links (zu schmal), Sprunglink,
alle Eingabefelder (21 → 44 px), Absendeknopf im Widerrufsformular.

## Vier Pfeile zeigten in die falsche Richtung

Das Chevron im Sprite (`M6 9l6 6 6-6`) zeigt nach **unten**. Davon ausgehend
war gedreht worden, als zeige es nach rechts:

| Element | vorher | jetzt |
|---|---|---|
| „Zurueck nach oben" | zeigte nach rechts | nach oben |
| Scroll-Hinweis im Hero | nach links | nach unten |
| Akkordeon im geoeffneten Zustand | nach links | nach oben |
| Mobilmenue-Kategorie geoeffnet | schraeg (45°) | nach oben |

## Bilder: 24 JPG raus, feste Groessen rein, mehrere Aufloesungen

* **24 JPG-Dateien** in WebP umgewandelt und die alten geloescht.
* **14 Bildquellen** hatten keine `width`/`height` — ohne die Angaben springt
  das Layout beim Laden. Dabei fiel auf: beim Logo im Fussbereich und im
  Mobilmenue setzte das CSS nur die Hoehe. Mit der neuen Breitenangabe wurde
  das Logo verzerrt (261 x 32 statt 177 x 34). `width:auto` ergaenzt.
* **51 Bilder** haben jetzt `srcset` mit 480/800/1200 px und ein `sizes`, das
  aus der **gemessenen** Anzeigebreite bei 390 und 1280 px stammt — nicht
  geraten. Ein Handy laedt damit die 800er statt der 1536er Fassung.

Ergebnis Lighthouse mobil: `/aktuelle-kurse/` 88 → 96, Startseite 90 → 96,
groesstes Element (LCP) 3,9 s → 2,6 s.

## Lighthouse (zum ersten Mal wirklich gemessen)

Lokaler Lauf, Chrome ohne Erweiterungen, je Seite Desktop und Mobil.

| Seite | Leistung (D/M) | Barrierefreiheit | Beste Praxis | SEO |
|---|---|---|---|---|
| Startseite | 99 / 96 | 100 | 100 | 100 |
| /defence/ | 100 / 98 | 100 | 100 | 100 |
| /shop/ | 100 / 95 | 100 | 100 | 100 |
| /kontakt/ | 100 / 98 | 100 | 100 | 100 |
| /agb/ | 100 / 100 | 100 | 100 | 100 |
| /ferienprogramm/ | 100 / 95 | 100 | 100 | 100 |
| /selfness/ | 100 / 95 | 100 | 100 | 100 |
| /aktuelle-kurse/ | 99 / 96 | 100 | 100 | 100 |

Ziel des Masterprompts war ≥ 90 in allen Kategorien. Erreicht.

Was Lighthouse noch anmerkt — „Cache-Dauer", „Komprimierung", „Minifizierung" —
kommt vom lokalen Testserver. Cloudflare Pages liefert Brotli und Cache-Header
von sich aus. Die CSS-Dateien bleiben absichtlich lesbar.

## SEO gegen die Live-Seite abgeglichen

Alle 21 Inhalts- und Rechtsseiten einzeln von live geholt und verglichen:

* **Live hat auf keiner einzigen Seite eine Meta-Description.** Keine.
* **Live hat auf den meisten Seiten keine H1** — auch nicht auf der Startseite.
* Live-Titel sind WordPress-Standard: `defence – wachstum-hoch-zwei.de`.
* Canonical fehlt auf `/shop/`.

Damit ist keine Angabe verschlechtert worden, es sind nur fehlende ergaenzt
worden — genau der Fall, den Regel 4 erlaubt.

**Weiterleitungen:** die Live-Sitemap kennt 58 Adressen. 24 davon sind eigene
Seiten, 34 gehen per 301 weiter. Ohne Ziel waren noch `/author/nils/` und
`/author/marco/` — beide stehen in der Live-Sitemap. Sie gehen jetzt auf die
Startseite. **Keine Live-Adresse ohne Ziel.**

## Gestaltung

* **Das Streifenband fehlte bei den Personen.** Auf der Live-Seite schliesst
  es jeden der drei Personentexte ab. Es ist das einzige wiederkehrende
  Erkennungszeichen der Marke und ist jetzt wieder da, mit Aufziehbewegung.
* **Der Knopf „Mehr Infos" auf den vier Markenkacheln war unsichtbar:**
  `btn-outline` zeichnet mit der Tintenfarbe, die Kachel ist schwarz.
* **Die Cookie-Tabelle war eine nackte Browserliste.** Auf live liefert das
  Cookie-Werkzeug das Aussehen mit; ohne das Werkzeug stand hier ungesetzter
  Text. Jetzt Karten mit Rahmen und Aufklapppfeil. Kein Wort geaendert.
* Die Einwilligungsschalter der Cookie-Tabelle hatten `<label for>` ohne
  passendes Feld. Die `id` ist ergaenzt, die Schalter stehen auf `disabled`,
  weil ohne Cookie-Werkzeug nichts dahintersteckt (siehe OFFEN.md B-2).

---

# Runde 9 · Der Fehler mit den leeren Bildern, und mehr Bewegung

## Zuerst der Fehler

Auf der Vorschau fehlten Bilder — statt des Fotos stand der Alt-Text da.
Ursache war meine eigene Aenderung aus Runde 8: `werkzeuge/vorschau-bauen.py`
schreibt fuer die Vorschau alle wurzelrelativen Pfade (`/assets/…`) in
relative um, weil die Seite dort unter einem Unterpfad liegt. Das Werkzeug
kannte aber nur `src` und `href` — das neue `srcset` nicht. Der Browser
waehlte also einen Kandidaten mit `/assets/…`, der ins Leere lief.

Behoben: `vorschau-bauen.py` schreibt jeden einzelnen `srcset`-Kandidaten um
**und** prueft ihn beim Bauen mit. Zur Kontrolle wurde die fertige Vorschau
unter einem Unterpfad ausgeliefert und jede der 26 Seiten bei 390 und 1280 px
geladen: **kein leeres Bild, kein HTTP-Fehler.** Genau dieser Test hat
vorher gefehlt.

## Die Schmetterlinge sind jetzt gezeichnet, nicht fotografiert

An drei Stellen (`/`, `/coaching/`, `/aktuelle-kurse/`) stand ein gekauftes
Stockfoto: Baum im Topf, Kopfsilhouette, rote Schmetterlinge. Es sass als
rechteckiger Kasten im Text und bewegte sich nicht.

Stattdessen steht dort jetzt eine selbst gebaute Vektorszene mit demselben
Motiv. Erzeugt von `werkzeuge/szene-bauen.py` (feste Zufallsfolge, also bei
jedem Lauf dasselbe Bild):

| | Stockfoto | Szene |
|---|---|---|
| Dateigroesse | 43 KB WebP | ~9 KB im HTML, kein eigener Abruf |
| Schaerfe | fest 667 x 564 | beliebig, es ist Vektor |
| Farben | Rot, fremd zur Marke | Kupfer der Hausfarben |
| Bewegung | keine | Krone wiegt sich, Fluegel schlagen, Falter fliegen |
| Tiefe | flach | drei Ebenen folgen Zeiger und Scrollen verschieden stark |
| Bedienung | — | Knopf „Schmetterlinge auffliegen lassen" |

Aufbau: 62 Aeste, die gezielt auf Punkte **innerhalb** der Kopfsilhouette
wachsen (beim ersten Versuch streuten sie polar vom Stamm weg, da blieb die
Silhouette halb leer), 30 Blaetter, 9 Schmetterlinge in drei Tiefenstufen.
Der Topf ist mit drei Verlaeufen und einem Glanzstreifen modelliert.
Fuer Vorlesesoftware traegt die Szene `role="img"` mit Titel und
Beschreibung — denselben Inhalt wie der frueherere Alt-Text.
Bei „weniger Bewegung" steht alles still und der Knopf verschwindet.

## Das Hero-Foto reagiert auf die Leistungsliste

Zeigt man auf einen Eintrag in „Geschaeftskunden" oder „Privatkunden",
blendet hinter dem Text das passende Foto ueber das Hero-Bild: bei
„Deeskalation im Amt" die Stopp-Geste, bei „Wh2 next Level" der Seminarraum,
bei „Wh2 selfness" das Yoga-Bild. Zehn Eintraege, zehn Fotos — alle schon
auf der Seite vorhanden, **kein neues Bild, kein neues Wort.** Die Seite
zeigt damit im Vorbeigehen, was hinter den Namen steckt.

Technisch: die Fotos werden erst geladen, wenn man wirklich darauf zeigt.
Mit der Tastatur geht es genauso (`focus`). Auf Geraeten ohne Zeiger
passiert nichts.

Zur Lesbarkeit: die Fotos sind unterschiedlich hell, der weisse Text muss
auf jedem lesbar bleiben. `brightness(.38)` deckelt den hellsten moeglichen
Bildpunkt auf 97 von 255 — das sind **6,2:1 gegen Weiss**, unabhaengig vom
Motiv. Das ist gerechnet, nicht geschaetzt.

## Fotos neigen sich zum Zeiger

Personenfotos, Markenkacheln, Bilderbaender und Inhaltsbilder kippen bis zu
4 Grad in die Richtung, in die man zeigt, und heben sich dabei 8 px an.
Klein genug, dass es nicht auffaellt, gross genug, dass die Seite nicht mehr
wie ein Ausdruck wirkt. Nur mit Zeigegeraet, nicht bei „weniger Bewegung".

## Nachgemessen

| Pruefung | Ergebnis |
|---|---|
| Vorschau unter Unterpfad, 26 Seiten, 390 + 1280 px | keine leeren Bilder, keine HTTP-Fehler |
| html-validate, 26 Seiten | 0 Fehler |
| axe-core, 26 Seiten, 390 + 1280 px | 0 Verstoesse |
| JS-Fehler / JSON-LD | keine / alle gueltig |
| Lighthouse mobil (Start, Coaching, Kurse) | Leistung 94, Barrierefreiheit 100, Beste Praxis 100, SEO 100 |
| Layoutsprung (CLS) | 0 bis 0,001 |

Beim Einsetzen der Szene hat mein Suchmuster auf allen drei Seiten ein
schliessendes Tag mitgefressen (25 Fehler im Validator). Gefunden und
behoben, bevor etwas gepusht wurde.

---

# Runde 10 · Markenabschnitt wie live, Leerraum weg, Sicherheit

## Markenabschnitt: Aufbau von der Live-Seite uebernommen

Die vier Kacheln waren bei mir dunkel mit Foto. Auf der Live-Seite sind
es **vier weisse Karten** (6 px Radius, 35 px Innenabstand, Logo oben,
Text im Blocksatz, oranger Knopf „Mehr Infos") vor einem **grossen
Hintergrundbild**. Nachgemessen im Browser auf live, nicht geraten.

Jetzt genauso — mit einem Unterschied beim Hintergrund.

Das Hintergrundfoto der Live-Seite (`clipdealer_B7028112_mini.jpg`,
Motiv „new life", ein Keimling) liegt dort **nur in 340 x 227 px** vor
und wird mit `background-size:cover` auf volle Breite gezogen. Auf
einem 1440er Bildschirm ist das eine vierfache Vergroesserung — sichtbar
unscharf. Die Mediathek der Live-Seite kennt keine groessere Fassung
(geprueft ueber die WordPress-API).

Deshalb steht dort jetzt dasselbe Motiv als Vektorgrafik, gebaut von
`werkzeuge/marken-grund-bauen.py`: zwei Keimlinge an den Raendern,
grosse unscharfe Blattformen in den Ecken, Halme am unteren Rand,
Lichtkegel und Vignette. Vier Ebenen bewegen sich beim Scrollen
verschieden schnell — das ersetzt `background-attachment:fixed` der
Live-Seite, das auf iOS ohnehin nicht greift und auf dem Desktop
ruckelt.

Die Texte, Logos und Ziele der vier Karten sind unveraendert
uebernommen.

## Leerraum in „Über uns"

Die drei Spalten waren sehr ungleich lang: Qualifikationsliste 1215 px,
Fliesstext 841 px, Bild 414 px. Rechts standen dadurch rund 800 px
Nichts.

Zwei Eingriffe, keiner aendert die Reihenfolge der Bloecke:

1. Die Spaltenbreiten sind getauscht (`1.2fr 1fr 0.8fr` statt
   `1fr 1.15fr 0.85fr`). Die laengste Spalte bekommt mehr Breite und
   wird dadurch kuerzer, der Fliesstext laenger. Ergebnis: 1172 zu
   1005 px statt 1215 zu 841.
2. Die Szene bleibt beim Scrollen stehen (`position:sticky`), solange
   die Liste daneben weiterlaeuft. Die dritte Spalte ist damit nie leer.

## Sicherheit

Ausgangslage: die Seite ist statisch. Keine Datenbank, kein
Anmeldebereich, kein Server-Skript, keine gespeicherte Eingabe. Die
ueblichen Einfallstore (SQL-Injektion, Rechteausweitung, verwundbare
Plugins) gibt es schlicht nicht. Was bleibt, sind Angriffe ueber den
Browser des Besuchers.

**Content-Security-Policy, streng.** Damit sie ohne `'unsafe-inline'`
fuer Skripte auskommt, wurden die letzten beiden Inline-Skripte
ausgelagert (`js/ferienprogramm.js`, der Rest geloescht). Jetzt gilt:

    script-src 'self'

Kein fremdes Skript kann geladen werden, kein eingeschleuster
`<script>`-Block wird ausgefuehrt. Damit ist auch ein
Lieferketten-Angriff ueber ein fremdes CDN ausgeschlossen — es gibt
keins. `frame-src` laesst genau einen fremden Host zu:
`youtube-nocookie.com`, und das erst nach einem Klick.

Geprueft: alle 26 Seiten mit genau dieser CSP geladen **und bedient**
(Formular abschicken, Lupe oeffnen, Video starten, Trainingsplan
filtern, Menue oeffnen) — **kein einziger Verstoss**.

Dazu kommen: `X-Content-Type-Options`, `Referrer-Policy`,
`X-Frame-Options` + `frame-ancestors` (Clickjacking),
`Permissions-Policy` (Kamera, Mikrofon, Ort, Bezahlen, USB, Sensoren
und Googles Topics-API alle aus), `Strict-Transport-Security`
(zwei Jahre, inkl. Subdomains), `Cross-Origin-Opener-Policy` und
`Cross-Origin-Resource-Policy` (mit Ausnahme fuer die
Vorschaubilder, sonst zeigt das Teilen in sozialen Netzen nichts).

**Ein echter Fehler gefunden:** Auf `/kontakt/` lag noch ein
Skriptrest aus der formsubmit.co-Zeit. Er schickte das Formular per
`fetch` an `form.action` — seit Runde 8 ist das `mailto:`, was nie
funktionieren kann. Sichtbar war: Mailprogramm oeffnet sich **und**
darunter erscheint „Da ist etwas schiefgelaufen". Aufgefallen ist es
erst durch den CSP-Test (`connect-src` hat den Aufruf blockiert).
Beide Formulare laufen jetzt ueber **eine** Stelle (`js/formular.js`),
die auch das Erfolgsfeld schaltet. Dessen Text sagt jetzt die
Wahrheit: „Fast geschafft: Dein Mailprogramm ist geoeffnet …"

**Weitere Funde und Massnahmen:**

| Pruefung | Ergebnis |
|---|---|
| `target="_blank"` ohne `rel="noopener"` | 3 gefunden (Tabnabbing), alle korrigiert |
| Inline-Eventhandler (`onclick=` usw.) | keine |
| `eval`, `document.write` | keine |
| `innerHTML` mit Fremddaten | keine — nur feste Zeichenketten, Bilder ueber `createElement` |
| unverschluesselte Links (`http://`) | keine |
| offene Weiterleitungen | keine, alle Ziele zeigen auf die eigene Shop-Subdomain |
| Zugangsdaten im Projekt | keine |
| Dateien in `/public`, die nicht hingehoeren | keine |

## SEO

| Pruefung | Ergebnis |
|---|---|
| doppelte Seitentitel | keine |
| doppelte Beschreibungen | keine |
| Titel- und Beschreibungslaengen | alle im Rahmen (Titel ≤ 65, Beschreibung 50–165 Zeichen) |
| `canonical` und `og:image` | auf allen Seiten, nur die 404-Seite hat bewusst keins |
| strukturierte Daten | 25 × BreadcrumbList, 14 × LocalBusiness (eine davon zusaetzlich SportsActivityLocation), 3 × EventSeries, 2 × Event — alle gueltig, kein Pflichtfeld fehlt |
| Sitemap | 26 Eintraege, alle mit `lastmod`, keine Dubletten, alles HTTPS |
| 404-Seite | `noindex, follow` |
| Weiterleitungen | alle 58 Live-Adressen haben ein Ziel |
| Lighthouse SEO | 100 auf jeder geprueften Seite |

## Nachgemessen

html-validate 0 Fehler · axe-core 0 Verstoesse (26 Seiten, 390 + 1280 px)
· keine JS-Fehler · alle JSON-LD gueltig · Lighthouse Desktop 99–100 /
mobil 94–98, Barrierefreiheit, Beste Praxis und SEO durchgehend 100.

## Nachtrag Runde 10 · Pflanzen und Falter

* **Hintergrund heller.** Der Grund war ein kraeftiges Gruengrau, davor
  wirkten die weissen Karten wie Flicken. Jetzt ist der Grund ein
  helles, fast neutrales Grau (`#F3F4F1` nach `#D4D8CF`), die Pflanzen
  bleiben gruen. Dadurch steht das Gruen vor dem Grau statt darin.
* **Pflanzen sind gezeichnet statt ausgeschnitten.** Jedes Blatt hat
  jetzt einen Farbverlauf vom hellen Rand zum dunklen Ansatz, eine
  Lichtsichel auf der Oberseite, eine Mittelrippe und zehn Seitenadern.
* **Pflanzen bewegen sich.** Jedes Blatt und jeder Halm wiegt sich um
  seinen eigenen Ansatz, mit eigener Phase und eigenem Ausschlag
  (0,8 bis 3,4 Grad). Dadurch bewegt sich die Pflanze unregelmaessig wie
  im Luftzug statt im Gleichtakt.
* **Knopf an der Schmetterlingsszene entfernt.** Die Falter fliegen von
  selbst: drei flattern in der Krone, sechs steigen auf und ziehen aus
  dem Bild hinaus. Am Anfang und am Ende ihrer Bahn sind sie
  durchsichtig, deshalb gibt es keinen sichtbaren Sprung, wenn die Bahn
  von vorn beginnt. Der Bildrahmen schneidet sie nicht mehr ab.
  Geprueft: kein waagerechtes Scrollen bei 360 px, obwohl die Falter
  ueber den Rand hinausfliegen.

---

# Runde 11 · Ferienprogramm eingegliedert, Bilder, kuerzere Abschnitte

## Markenabschnitt kuerzer

| Breite | vorher | jetzt |
|---|---|---|
| 1440 px | 943 px | **700 px** (0,8 Bildschirme) |
| 768 px | 1366 px | 1028 px |
| 390 px | 2468 px (**2,7 Bildschirme**) | **636 px** (0,7 Bildschirme) |

Auf dem Handy liegen die vier Karten jetzt **nebeneinander und werden
gewischt** statt untereinander gestapelt. Jede Karte rastet ein, die
naechste schaut rechts hervor. Mit der Tastatur ist die Leiste
erreichbar (`tabindex` und Beschriftung werden nur auf schmalen
Bildschirmen gesetzt, sonst waere es eine Fokusstation ohne Zweck).
Kein Wort faellt weg. Am Schreibtisch sind Innenabstand, Schriftgroesse
und Zeilenabstand enger gesetzt.

Dabei ein alter Fehler gefunden: eine zweite `@media (max-width:720px)`
weiter unten im Stylesheet setzte `grid-template-columns:1fr` und hat
die neue Wischleiste ueberschrieben — die erste Karte war dadurch
140 px breit und 929 px hoch. Die veraltete Regel ist raus.

## Kopfbereiche: Bildausschnitte

Auf `/kontakt/` war vom Portraet nur noch der Mund zu sehen: ein
hochformatiges Foto in einem breiten, flachen Band wird von
`object-fit:cover` brutal beschnitten.

* Das Band ist hoeher (`min-height` bis 420 px statt reinem Innenabstand).
* Jedes Hero-Foto hat jetzt den Bildausschnitt, der zu seinem Motiv
  passt — zwoelf einzelne Werte, nach Sichtung der Bilder gesetzt.
* `/kontakt/` bekommt ein Querformat (die Trainingshalle) statt des
  Portraets. Ein Portraet funktioniert in einem 3:1-Band nicht, egal
  wie man es verschiebt.

## Ferienprogramm ist jetzt Teil der Website

Die Seite stand voellig allein: kein Logo, keine Navigation, kein Weg
zurueck. Wer dort landete, kam nur ueber den Zurueck-Knopf des Browsers
wieder heraus. Sie hat jetzt einen schlanken Kopf mit Logo, der
Hauptnavigation und dem Probetraining-Knopf — auf schmalen
Bildschirmen stattdessen „← Zur Website". Das eigene Aussehen der Seite
bleibt unangetastet.

## Vergangene Ferien entfernt

Heute ist der 02.12.2026, die Herbstferien (12.–23.10.2026) sind
vorbei. Entfernt wurden:

* der ganze Saisonblock „Herbstferien 2026" mit beiden Ferienwochen,
* die Saison-Kachel im Ueberblick,
* fuenf `EventSeries`/`Event`-Angaben in den strukturierten Daten, die
  auf die Oktobertermine zeigten,
* der Eintrag im Auswahlfeld des Anmeldeformulars,
* der Hinweis im Kopf („5 Angebote in der 2. Ferienwoche terminiert").

**Nicht** entfernt wurde der Angebotskatalog, der im Herbstblock
steckte: die acht Angebote (KiYo, Mitschnacken durch Fremde, Muay Thai,
Selbstschutz fuer Frauen & Maedchen, Klangschalen, Selbstschutz fuer
Senioren, Elternworkshops, Waldbaden) gelten weiter. Sie stehen jetzt
als eigener Abschnitt „Unsere Ferienangebote" unter den Ferienzeiten,
mit dem Hinweis, dass die Termine je Ferienzeit bekanntgegeben werden.
Die Osterferien 2027 sind aufgeklappt.

Titel und Beschreibung heissen jetzt „Ferienprogramm 2027".

## Bilder fuer die Angebote

Sechs der acht Angebote hatten kein Bild, sondern einen orangen Block
mit Symbol. Fuenf haben jetzt ein echtes Foto aus dem Bestand, das zum
Angebot passt:

| Angebot | Foto |
|---|---|
| KiYo: Kindertanz & Yoga | Kinder jubeln gemeinsam |
| Muay Thai | Training in der Halle |
| Selbstschutz fuer Frauen & Maedchen | Frau wehrt einen Angriff ab |
| Klangschalen | Klangschale auf dem Koerper |
| Elternworkshops | Beratungsgespraech |
| Waldbaden | Meditation draussen in der Natur |

Fuer **Selbstschutz fuer Senioren** gibt es kein passendes Foto. Dort
steht jetzt eine gezeichnete Szene im selben 16:9-Rahmen: eine offene
Hand, von Ringen umgeben, die langsam nach aussen wandern.

## Kindertanz & Kinderyoga

Beide Bilder der Seite zeigten dieselbe Portraitaufnahme der Trainerin.
Der Kopfbereich zeigt jetzt Kinder in Bewegung, das Inhaltsbild ein
Kind im Umhang — beides vorhandene Aufnahmen, beides naeher am Thema.

## Nachgemessen

html-validate 0 Fehler · axe-core 0 Verstoesse (26 Seiten, 390 + 1280 px)
· keine JS-Fehler · alle JSON-LD gueltig · kein waagerechtes Scrollen ·
kein leeres Bild.

## Nachtrag · Gestaltungsnachweis

Im Impressum und in den AGB stand unter „Design & Umsetzung" noch die
alte Agentur: Link auf `webdesigner-rendsburg.de` und das Logo von
NOK-Design. Beides ist raus.

Dort steht jetzt die Bildmarke von **Skalwerk** mit Namen, verlinkt auf
`skalwerk.de`. Die Marke stammt aus dem Skalwerk-Portal selbst
(`favicon.svg`, 258 Byte, Braun `#382A21` mit Creme `#F0E5D3`) und ist
als `assets/inhalt/logo-skalwerk.svg` abgelegt — Vektor, also scharf in
jeder Groesse. Das alte NOK-Logo wurde aus dem Projekt geloescht, es
war danach nirgends mehr in Gebrauch.

Der Nachweis ist ein Link mit 44 px Trefferflaeche und sichtbarem
Fokusrahmen, nicht nur ein Bild.

## Nachtrag · Hero passt jetzt auf den Bildschirm

Auf einem 1366 x 768-Laptop ragte der Hero 148 px ueber den unteren
Bildrand: die letzten Eintraege der Kundenlisten waren abgeschnitten.

Ursache: alle Abstaende und Schriftgroessen dort hingen nur an der
Fenster**breite** (`vw`). Auf einem breiten, aber flachen Bildschirm
wurde dadurch alles gross gerechnet, obwohl die Hoehe knapp war.

Jetzt haengen sie an der Fenster**hoehe** (`vh`):

| | vorher | jetzt |
|---|---|---|
| Ueberschrift | bis 96 px | bis 74 px, auf flachen Schirmen 69 px |
| Innenabstand oben | bis 80 px | bis 56 px |
| Kundenflaeche, Abstaende | 48 / 52 px | 34 / 40 px |
| Zeilenhoehe der Listen | fest 56 px | 44–54 px, nie unter 44 |

Ergebnis, gemessen am unteren Rand des letzten Listeneintrags:

| Bildschirm | vorher | jetzt |
|---|---|---|
| 1366 x 768 | **148 px abgeschnitten** | 92 px Luft |
| 1440 x 900 | 16 px abgeschnitten | 203 px Luft |
| 1920 x 1080 | 164 px Luft | 313 px Luft |

Die Trefferflaechen bleiben bei mindestens 44 px, auch auf dem
flachsten geprueften Bildschirm.

## Nachtrag · Bildwechsel, Hero, Ueberlappung

**Der Bildwechsel war zu hektisch.** Das Foto im Hero erschien schon,
wenn der Zeiger ueber einen Eintrag huschte — und vor allem beim
Scrollen: der Zeiger steht still, die Seite laeuft darunter durch, und
der Browser meldet fuer jeden Eintrag, der vorbeikommt, ein
`pointerenter`. Das Bild sprang dadurch mehrmals pro Sekunde um.

Jetzt gilt:

* Das Bild kommt erst, wenn der Zeiger **380 ms ruhig** auf einem
  Eintrag liegt.
* **Waehrend des Scrollens passiert gar nichts**, und auch 350 ms
  danach noch nicht.
* Mit der Tastatur erscheint es weiterhin sofort — dort ist der Fokus
  eine bewusste Entscheidung, kein Zufall.

Geprueft mit echten Zeigerbewegungen: kurzes Ueberfahren zeigt nichts,
Liegenbleiben zeigt das Bild, Scrollen mit stehendem Zeiger zeigt
nichts.

**Der Scroll-Hinweis lag auf dem Knopf.** Das „weiter ↓" am unteren
Hero-Rand war absolut positioniert und ueberdeckte den Knopf
„Aktuelle Seminare" — je nach Bildschirm um 23 bis 50 px. Der Hinweis
ist entfernt. Er stand nicht auf der Live-Seite, war reine Zugabe, und
der Knopf darunter sagt dasselbe deutlicher.

**Hero noch einmal kleiner.** Ueberschrift bis 4,1 rem statt 4,6,
engere Abstaende, kleinerer Knopf, kleinere Spaltenueberschriften.

| Bildschirm | Hero-Hoehe vorher | jetzt | Platz unter dem Hero |
|---|---|---|---|
| 1366 x 768 | 724 px (33 px Ueberstand) | **629 px** | 62 px sichtbar |
| 1600 x 900 | 750 px | **652 px** | 171 px |
| 1920 x 1080 | 824 px | **724 px** | 279 px |

Der Knopf „Aktuelle Seminare" ist auf allen drei Groessen vollstaendig
sichtbar, nichts liegt mehr uebereinander.

## Nachtrag · Der graue Text im Hero

Beim Zeigen auf einen Eintrag erschien oben im Hero grauer Text statt
des Bildes, zum Beispiel „Figuren einer systemischen Aufstellung".

Das war kein Textfehler, das war ein **fehlendes Bild**. Drei der zehn
Fotos wurden unter einer Adresse mit `-800` angefordert, die es nicht
gibt: die 800er-Fassungen werden nur fuer Bilder ueber 900 px Breite
erzeugt, und `defence-training-echt`, `systemische-arbeit-figuren` und
`fortbildung-wh2-weste` sind schmaler. Der Browser fand nichts und
zeigte stattdessen den Alternativtext an — das war der graue Text.

Zwei Korrekturen:

1. Die drei Eintraege zeigen jetzt auf die vorhandene Datei. Alle zehn
   Adressen wurden einzeln geprueft.
2. Die Wechselebene bekommt **keinen** Alternativtext mehr. Sie ist
   reine Kulisse, der Linktext daneben sagt schon, worum es geht. Damit
   kann dort auch kuenftig kein Text erscheinen, falls ein Bild fehlt.

Geprueft: alle zehn Eintraege einzeln angefahren — jedes Bild laedt,
erscheint, kein Alternativtext, keine HTTP-Fehler.

---

# Runde 12 · HRT-Seite, Startseiten-Teaser, Navigation

Grundlage ist Nils' Entwurf (`referenz/hrt/HRT-Landingpage.html`, eine
einzelne HTML-Datei mit eingebetteten Bildern) und sein Logo-Video.
Beides liegt unveraendert im Repo, wird aber nicht ausgeliefert.

## Die Seite /hrt/

Neu: `public/hrt/index.html`, gebaut von `werkzeuge/hrt-bauen.py`.
Rahmen (Kopf, Navigation, Fusszeile) kommt aus einer vorhandenen Seite,
damit nichts doppelt gepflegt wird.

Inhalt woertlich aus dem Entwurf: sechs Module, die fuenf
Selbstschutz-Distanzen, drei Wege (Videokurs, Tagesseminar,
Vertiefungsmodul), der Tagesablauf von 9 bis 16 Uhr, die
Vertiefungsmodule, „Gut zu wissen", das Zitat des Amts Mittelholstein,
der Absatz zu Nils Hadenfeld und sechs haeufige Fragen.

Nichts hinzuerfunden. Zwei Abweichungen, beide gewollt:

1. **Seitentitel** fuer Google um Ort ergaenzt: „HRT – Handlungs-
   orientiertes Ressourcentraining | Wachstum² Büdelsdorf".
2. **Termine.** Im Entwurf stehen drei Seminare mit dem Platzhalter
   `[DATUM]`. Du hast gesagt: Termine folgen. Also steht dort jetzt
   „Neue Termine folgen – jetzt unverbindlich vormerken" mit
   Mail-Knopf. Das Bauskript bricht ab, falls je ein `[DATUM]` in die
   fertige Seite geraet.

## Der Kopfbereich

Das Logo-Video ist **neu gerechnet**, nicht das aus dem Entwurf
uebernommen (`werkzeuge/hrt-intro-bauen.py`): Signet und Schriftzug
werden aus den extrahierten Bildern Einzelbild fuer Einzelbild
aufgebaut, 90 Bilder, 3 Sekunden, dann setzt ffmpeg MP4 und WebM
daraus zusammen. 25 KB statt 334 KB, und der Ausschnitt sitzt eng an
der Marke statt mit viel Leerraum drumherum.

Die Marke ist fuer helle Flaechen gezeichnet — das „HR" ist dunkles
Schiefergrau. Auf dem dunklen Petrol des Kopfbereichs waere es
unlesbar gewesen (Kontrast 1,3:1). Deshalb laeuft das Video auf
Papierweiss und sitzt als helle Karte im dunklen Kopf, wie die weissen
Karten im Rest der Seite. Die Marke bleibt unveraendert, nur ihr
Untergrund ist der richtige.

Bewegung: das Video laeuft **einmal**, wenn es in den Blick kommt
(kein `autoplay`, kein Ton). Beim Scrollen tritt die Karte zurueck —
das rechnet der Browser selbst ueber `animation-timeline: view()`,
ohne Scroll-Listener. Die Maus zieht die Karte um hoechstens 12 px
mit. Bei „Bewegung reduzieren" steht alles still.

## Navigation und Startseite

* HRT steht im Menue unter „Für Einrichtungen, Schule & Unternehmen",
  Ferienprogramm unter „Für Privatpersonen".
* Der auffaellige Ferienprogramm-Knopf in der Kopfzeile ist weg; er
  stand neben vier anderen Knoepfen und war einer zu viel.
* Auf der Startseite liegen drei Karten (HRT, Ferienprogramm, Shop)
  ueber „Ueber uns". Inhalt aus `data/teaser.json`, eine Karte laesst
  sich mit `"sichtbar": false` ausblenden.
* Querverweise von `/gewaltpraevention/`, `/deeskalation-amt/` und
  `/teamberatung/` auf die HRT-Seite.
* `/hrt/` steht in der Sitemap (jetzt 27 Adressen).

## Zwei Dinge aus dem Entwurf korrigiert

* Schlusszeichen beim Zitat des Amts war ein gerades `"` statt `“`.
* Ueber „Am Ende weiß Ihr Team, wo es weitergehen soll." fehlte die
  Zeile „Das Ergebnis" aus dem Entwurf — ergaenzt.

## Gemessen

| | Ergebnis |
|---|---|
| HTML-Validator, alle 27 Seiten | 0 Fehler |
| axe (Barrierefreiheit), 26 Seiten x 2 Breiten | 0 Verstoesse |
| Lighthouse mobil `/hrt/` | Leistung 98 · Barrierefreiheit 100 · Beste Praxis 100 · SEO 100 |
| Lighthouse PC `/hrt/` | 100 · 100 · 100 · 100 |
| Lighthouse mobil Startseite | 94 · 100 · 100 · 100 |
| Textabgleich gegen den Entwurf | 414 Zeilen, 17 nicht woertlich — davon 13 die `[DATUM]`-Termine, der Rest Zeilenumbrueche |
| Tastatur | Dialog mit Enter auf, Escape zu, Fokus kehrt zum Knopf zurueck; FAQ mit Enter |
| Bilder | alle 7 laden, alle mit Alternativtext und fester Groesse |
| Links auf der Seite | kein `href="#"`, kein totes Ziel, kein `pages.dev` |

Zwei Kontrastfehler unterwegs gefunden und behoben: die Kupferzeile
ueber den Ueberschriften kam auf dunklem Petrol nur auf 3,09:1, der
vom Skript gesetzte „kopieren"-Knopf sogar nur auf 1,12:1. Beide
nutzen auf dunklen Flaechen jetzt helle Toene (7,2:1 und 9,8:1).

## Pflege

`docs/HRT-PFLEGE.md` erklaert, wie Termine eingetragen werden und wie
die drei Karten auf der Startseite geaendert werden. Kurz: zwei
JSON-Dateien aendern, zwei Skripte laufen lassen.

## Nachtrag · Die Vorzeile ueber den Ueberschriften

Vorher standen ueber jeder Ueberschrift gesperrte Grossbuchstaben in
Kupfer, mit einem kurzen Strich davor: `— FÜR ALLE, DIE BERUFLICH MIT
MENSCHEN ARBEITEN`. 72 Stellen auf allen Seiten. Genau so sieht jede
zweite automatisch erzeugte Seite aus, und du hast es als „KI-Schrift"
benannt.

Jetzt ist es eine ruhige Vorzeile in normaler Schreibweise, 0,82 rem,
halbfett, kupferfarben, ohne Strich: `Für alle, die beruflich mit
Menschen arbeiten`.

Der Text selbst wurde nicht angefasst. Er stand in allen Seiten schon
richtig geschrieben da — es war allein `text-transform: uppercase` im
CSS, das ihn in Versalien verwandelt hat. Geaendert wurden drei Regeln
in `css/styles.css` und `css/bausteine.css`, keine einzige Seite.

Kontrast geprueft: Kupfer auf Papier 5,5:1, helles Kupfer auf Petrol
7,2:1, Weiss auf den Foto-Kopfbereichen unveraendert. axe meldet
weiterhin null Verstoesse, der Validator null Fehler.

## Runde 13 · HRT-Seite: Gestaltung ueberarbeitet

Du hast vier Bilder geschickt und gesagt, was nicht passt: das Hero
soll selbst gerendert sein und sich bewegen, die sechs Module sehen
nach Maschine aus, die Grafik soll aufgehen, die Preise sind
langweilig, und der Rest soll mit. Kein Text wurde dabei geaendert.

**Kopfbereich.** Das Video ist raus. An seiner Stelle zeichnet die
Seite die Marke selbst: fuenf Distanzringe als SVG, die beim Laden
nacheinander in den Kreis gezogen werden, ein Quadrat und ein Kranz
aus Teilstrichen, der sich in zwei Minuten einmal dreht, darueber das
Signet und der Schriftzug, der von links aufgedeckt wird. Das Ganze
atmet langsam und folgt dem Mauszeiger um wenige Pixel. Beim Scrollen
tritt es zurueck. Wer „weniger Bewegung" eingestellt hat, sieht alles
still und vollstaendig.

**Die sechs Module.** Statt sechs einzelner Karten jetzt ein Rahmen
mit sechs Feldern und Haarlinien dazwischen, wie in Nils' Entwurf. In
jedem Feld ein selbst gezeichnetes Zeichen (Herz, Wellen, Tausch,
Sprechblasen, Schild, Ziel), die Nummer oben rechts, die englische
Unterzeile und gross und blass dasselbe Zeichen im Hintergrund. Der
Knopf „Vertiefungsmodul" oeffnet die Beschreibung in einem Dialog.
Darunter der Dreischritt verstehen, ausprobieren, uebertragen.

**Die fuenf Distanzen.** Die Grafik reagiert jetzt. Zeigt man auf eine
Distanz oder springt mit der Tastatur darauf, tritt ihr Ring hervor,
die anderen treten zurueck, die Flaeche bis dorthin faerbt sich leicht
kupfern, und unter dem Bild steht ihr Name. Ein Klick haelt sie fest.
Die Ziffern sitzen nicht mehr uebereinander, sondern im Abstand von 72
Grad um die Mitte, jede mit einer Speiche zu ihrem Ring.

**Die Preise.** Nach Nils: die empfohlene Karte ist umgedreht, dunkel
statt hell, mit kupfernem Schild auf der Kante und kupfernem Knopf.
Preis gross, Zusatz daneben statt darunter, Haken im Kreis statt
Striche. Die anderen beiden bleiben ruhig und weiss.

**Der Rest.**
- Weg 1, 2 und 3 tragen dieselbe Pille mit Ziffer; das bindet sie an
  die drei Karten im Abschnitt „Angebot finden".
- Die Eckdaten stehen als Karte neben dem Text, nicht mehr als Reihe
  darunter.
- Die sechs Videomodule als Raster mit kupferner Oberlinie und dem
  Zeichen ihres Moduls.
- Der HRT-Kompass sieht aus wie das Blatt, das er beschreibt: Nummer,
  Thema, gepunktete Zeile zum Eintragen.
- Der Tagesablauf ist eine echte Zeitleiste mit Linie und Punkten;
  Pausen bekommen einen kleinen offenen Punkt und treten zurueck.
- Der Preiskasten darunter ist dunkel und schliesst den Abschnitt ab.
- Die Raumfotos haben jetzt Bildunterschriften und ein einheitliches
  Seitenverhaeltnis.
- Das Zitat steht mittig und allein auf der dunklen Flaeche.
- Der Abschluss ist zentriert, mit den Distanzringen als sehr leisem
  Muster im Hintergrund.

**Vier Fehler nebenbei behoben.**
1. `.hrt-weg` gab es zweimal: einmal als Dreischritt unter den Modulen
   (dreispaltiges Raster), einmal als Preiskarte. Das Raster zerlegte
   die Preiskarten, Titel und Preise waren unsichtbar. Der Dreischritt
   heisst jetzt `.hrt-dreischritt`.
2. Die globale Regel `footer{...}` traf jeden `<footer>`, auch den
   Quellenhinweis im Zitat — daraus wurde ein schwarzer Kasten. Die
   Regel gilt jetzt nur noch fuer `footer[aria-label="Seitenfuß"]`.
3. Die Vertiefungsmodule stylten `h4`, das Markup schreibt `h3`.
   Deshalb klebten Titel und Unterzeile aneinander
   („Körper & GesundheitPhysical Training"). Behoben.
4. `.nur-lesen` stand nur in `css/home.css`, wurde aber auf der
   HRT-Seite gebraucht — „im Bild zeigen" stand sichtbar in den
   Zonenknoepfen. Die Regel steht jetzt in `css/styles.css`.

**Kleinigkeiten.** Der Knopf „kopieren" erscheint nicht mehr neben
Handlungsknoepfen, nur noch neben nackten Kontaktangaben. Verweise auf
dunklen Flaechen sind unterstrichen und kupfern, also als Verweise zu
erkennen. Aufzaehlungen tragen durchgehend Punkte statt Striche.

**Geprueft.** html-validate 0 Fehler auf allen 26 Seiten, axe 0
Verstoesse bei 390 und 1280 px, Lighthouse PC 100/100/100/100 und
mobil 98/100/100/100 (LCP 1,8 s, CLS 0,008, TBT 0 ms). Tastatur:
Dialog auf mit Enter, zu mit Escape, Fokus kehrt zum Knopf zurueck;
die Distanzringe reagieren auf Fokus und Enter. Kein Konsolenfehler.

## Runde 14 · HRT-Seite: Kopfbereich mit Film, Gestaltung nachgezogen

Rueckmeldung: „hero ist zu gross und falsch zentriert ich will das das oben
gezeigt video im hintergrund der heros aufklappt und sich bewegt wenn man nach
unten scrollt … bei den preisen wie bei skalwerk arbeiten mit besserer schrift
und farben, allgemein ist auch der rest der seite lieblos."

**Kein Text wurde geaendert.** Alle Aenderungen betreffen Aufbau, Gestaltung
und Bewegung.

### Kopfbereich
| alt | neu | Grund |
|---|---|---|
| Signet und Schriftzug als Bilddateien, selbst gezeichnete Ringe darum, Hoehe ungedeckelt | Nils' Logo-Animation als Film (`assets/hrt/marke.mp4`, 848x480, ohne Ton, 40 KB) als eigene Ebene hinter dem Text, dahinter die Ringe; Hoehe auf `clamp(480px, 100svh − Kopfzeile, 760px)` gedeckelt | Der Kopfbereich war hoeher als das Fenster und verdeckte die Knoepfe |
| Text in zwei Spalten, Spalte 2 trug die Marke | Text eine Spalte, 34 rem breit, mittig in der Flaeche; der Film liegt rechts daneben auf derselben Achse | Der Textblock schrumpfte frueher auf seinen Inhalt zusammen (`margin-inline:auto` an einem Rasterelement) und sass dadurch in der Mitte statt links |
| Abschnitt „Bereits geschult" als eigener schwarzer Streifen darunter | im Kopfbereich unten, ueber einer Haarlinie | spart eine volle Bildschirmhoehe, wie in Nils' Entwurf |

Bewegung im Kopfbereich: Der Film klappt beim Laden aus der Mitte auf. Beim
Scrollen haengen Film, Ringe und Text an **einer** gemeinsamen Zeitachse
(`view-timeline` am Kopfbereich) und laufen mit drei Geschwindigkeiten nach
oben weg. Rechnet der Browser, kein Scroll-Listener.

Der Film traegt **kein** `autoplay`. `public/js/hrt.js` startet ihn nur, wenn
keine reduzierte Bewegung eingestellt ist; sonst bleibt das Standbild stehen,
und das zeigt bereits das fertige Logo. (Der HTML-Pruefer meldet `autoplay`
auf `<video>` zu Recht als Fehler.)

Damit der Film nicht als helles Rechteck auf der Flaeche steht — er ist auf
rgb(9,22,24) gerendert und hat innen einen Lichtschein bis rgb(15,28,30) —
liegt derselbe Schein als Verlauf dahinter und reicht weiter hinaus, und die
vier Raender des Films laufen weich aus.

Auf Bildschirmen unter 900 px steht der Film **im Fluss**, unter dem Text und
ueber der Kundenliste. Hinter dem Text waere er dort unleserlich geworden.

### Die fuenf Distanzen
| alt | neu | Grund |
|---|---|---|
| Die fuenf Marken im Abstand von 72 Grad um die Mitte verteilt, eine Speiche je Marke | alle fuenf Marken auf **einem** Strahl nach schraeg oben rechts, eine gestrichelte Achse | im Kreis verteilt las sich keine Reihenfolge; auf einem Strahl ist es eine Skala von innen nach aussen |
| Hervorhebung = der Ring selbst wird dicker | Hervorhebung = die **Flaeche** zwischen zwei Ringen faerbt sich | eine Distanz ist ein Raum, keine Linie |
| nur die Liste daneben war bedienbar | die Flaechen im Bild sind selbst Trefferflaechen fuer die Maus | die Grafik sollte interaktiv sein; mit der Tastatur fuehren weiter die Knoepfe |

### Angebot finden (die drei Preiskarten)
| alt | neu | Grund |
|---|---|---|
| „Empfohlen zum Einstieg" als Pille, die halb ueber den oberen Kartenrand ragte | als Band ueber die ganze Kartenbreite, innen oben; alle drei Karten haben oben denselben Streifen | die Pille ragte schief heraus und verschob den Karteninhalt gegen die Nachbarkarten |
| Karten als Flex-Spalte, Titel/Preis/Liste/Knopf auf unterschiedlicher Hoehe | `subgrid`: alle vier Zeilen liegen in allen drei Karten auf derselben Linie | das war die „schlechte Zentrierung"; Browser ohne subgrid bekommen den alten Aufbau |
| empfohlene Karte in Schwarz (`--ink`) | in Petrol (`#081517`), Preis in Kupferhell, Ziffern mit festen Ziffernbreiten | dieselbe Farbe wie der Kopfbereich, dadurch ein Haus statt zwei |
| Preis 2,1 rem | 2,35 rem, engere Laufweite | der Preis ist die Hauptzahl der Karte |

### Uebrige Abschnitte
| Abschnitt | alt | neu | Grund |
|---|---|---|---|
| Warum jetzt | drei Saetze untereinander mit Ziffern im Kreis | drei Spalten, darueber je eine Linie, die von links nach rechts kraeftiger wird | die drei Saetze sind eine Steigerung, das zeigt jetzt auch die Form |
| Warum jetzt | Schlusssatz wie normaler Fliesstext | mit kupferner Kante links abgesetzt | er ist die Antwort auf die drei Saetze |
| Fuer wen ist HRT | fuenf Kaesten mit Abstand | ein Register mit Haarlinien | ruhiger, dichter, naeher an Nils' Entwurf |
| Live vor Ort | Bildunterschriften waren unsichtbar | sichtbar | `.bilderband img{height:100%}` liess das Bild die ganze Figur fuellen, die Unterschrift fiel aus dem beschnittenen Kasten |
| Tagesseminar | Zeitleiste ueber die ganze Breite, Preiskasten darunter | Zeitleiste links, Preiskasten rechts und beim Scrollen stehenbleibend | die halbe Seite war leer, der Abschnitt 2160 px hoch — jetzt 1775 px |
| Vertiefungsmodule | sechs Karten mit unterschiedlich hohen Innenzeilen | `subgrid` ueber die Zeilen jeder Dreierreihe | Nummer, Titel, Liste und Ergebniszeile stehen auf einer Linie |
| Termine | „Neue Termine folgen" als Fliesstext mit Verweis | mittiger Kasten mit gestricheltem Kupferrand und Knopf | es ist ein Leerzustand, kein Fliesstext |
| Termine | „Gut zu wissen" ungestaltet (Regeln zielten auf `h4`, Markup schreibt `h3`) | Register mit Haarlinien, Ueberschriften in Kupfer | Tippfehler in den Selektoren |
| Ihr Dozent | kein Hinweis auf das fehlende Foto | sichtbarer Platzhalter im Hochformat, „Portraetfoto folgt"; Daten rechts daneben | fehlende Inhalte bekommen einen sichtbaren Platzhalter (OFFEN.md D-6) |
| Referenzen | Zitat `max-width:18em` — das rechnete gegen die Schriftgroesse des Elternteils, also 288 px, fuenf Zeilen Stapel | `36rem`, zwei Zeilen | Rechenfehler |
| Kompass-Block | Textspalte mittig gegen die hohe Karte | oben buendig | zwischen Ueberschrift und Text klaffte ein leeres Feld |
| Verweise im Fliesstext | nicht als Verweis erkennbar | kupfern und unterstrichen | sie waren nicht zu finden |
| „Seminar fuer Ihr Team", „Per Mail vormerken" | mit Kopieren-Knopf daneben | ohne (`data-kopieren="nein"`) | daneben steht eine Handlung, keine Kontaktangabe zum Abschreiben |

### Aufgeraeumt
Seit der Film laeuft, bindet keine Seite den HRT-Schriftzug mehr als Bild
ein. Entfernt: `hrt-schriftzug-hell-480/-800/-1200.webp` und
`signet-480.webp` (118 KB). Die helle Fassung `hrt-schriftzug-hell.webp`
bleibt, das Teilen-Bild `og/hrt-og.jpg` wird daraus gebaut. Der Vorlade-
Hinweis im Kopf der Seite zeigt jetzt auf das Standbild des Films.

### Geprueft
`html-validate` 0 Fehler · axe keine Verstoesse auf 26 Seiten bei 390 und
1280 px · Lighthouse PC 100/100/100/100 (LCP 0,6 s) · Lighthouse Handy
98/100/100/100 (LCP 2,0 s, CLS 0,007) · Dialog, Ankernavigation, Distanzzonen
mit Maus und Tastatur · kein waagerechter Ueberlauf bei 375 und 768 px ·
reduzierte Bewegung: Film steht, Standbild zeigt das fertige Logo.

---

# Runde 15 · Vom Nachbau zur eigenen Seite

Masterprompt vom 13.12.2026. Pakete P0 bis P11, jedes fuer sich
auslieferbar.

## P0 · Aufgeraeumt, was oeffentlich nicht hingehoert

### Interne Arbeitsnotizen entfernt

| Seite | vorher | nachher |
|---|---|---|
| `/ferienprogramm/` | „Das Programm fuer die Osterferien steht noch nicht fest. Wird nach Ruecksprache mit Nils ergaenzt, sobald Termine, Preise und Trainer feststehen." | „Die Termine fuer die Osterferien 2027 stehen bald fest. Trag dich ein, dann sagen wir dir zuerst Bescheid." + Vormerk-Link |
| `/ferienprogramm/` | dasselbe fuer die Sommerferien | dasselbe, mit „Sommerferien 2027" |
| `/ferienprogramm/` | „… praktisch fuer Social Media, Google oder den Newsletter." | Satz gestrichen, es bleibt „Nach Ferienzeit sortiert, einzeln aufklappbar." |
| `/ferienprogramm/` | 18 × „Termin folgt" / „Ort folgt" / „Dauer folgt" | Zeile faellt weg, statt „folgt" anzuzeigen |
| `/ferienprogramm/` | Abschnitt „Videos" mit 3 × „Video folgt · zum YouTube-Kanal" und der Notiz „Ein Video fuer YouTube, Homepage und Social Media gleichzeitig nutzbar." | Abschnitt ganz entfernt, bis echte Video-Kennungen vorliegen (OFFEN E-6) |
| `/ferienprogramm/` | „Ferientermin folgt (regulaere Termine: 24.04./22.05./09.10./20.11.)" | „Regulaere Termine: 24.04. · 22.05. · 09.10. · 20.11." |
| `/shop/` | „Die Pakete sind in Vorbereitung; Preise und Inhalte bestaetigen wir, sobald sie im Shop angelegt sind." | „Die Starterpakete stellen wir dir persoenlich zusammen. Schreib uns deine Groessen." |
| `/shop/` | 3 × Abzeichen „Preis vorlaeufig" | entfernt |
| `/shop/` | 3 × „Noch nicht in WooCommerce angelegt. Groessen werden bei der Bestellung angegeben." | „Groessen gibst du bei der Anfrage an." |
| `/shop/` | Tabellenzeile „Preis (vorlaeufig)" | „Preis" |
| `/shop/` | 2 × Kasten „Produktfoto folgt / Noch kein Foto vorhanden" | Karte ohne Bild, kein Platzhalterkasten |

### Gestaltung

| Was | Wo | Aenderung |
|---|---|---|
| Orange gestreifter Warnbalken | Startseite: Hero und unter drei Personen | 4 Vorkommen entfernt, CSS-Regeln `.hazard` und `.hazard-person` geloescht |
| Doppelte Pfeile | Startseite, beide Linklisten | 11 × das Text-„>" vor dem Pfeil-Icon entfernt |
| Gesperrte Versalien | 14 CSS-Regeln in 5 Dateien | `text-transform:uppercase` und die Sperrung raus, Schriftgroesse je Regel angehoben, damit der Kleintext in normaler Schreibweise nicht gedrueckt wirkt |
| Kontrast | `.schedule-tag` | Flaeche von `--copper` (weisse Schrift 3,08:1, faellt durch WCAG AA) auf `--copper-dim` (6,00:1) |

Betroffene Regeln: `.plan-neu`, `.hrt-hero-fuss .hrt-klein`,
`.legal-doc summary .cookie-art`, `.legal-doc details h4`,
`.badge-vorlaeufig` (entfallen), `.shop-teaser .tag`,
`.sub-menu-group .sub-menu-titel`, `.ferien-banner-tag`,
`.audience-toggle-label`, `.info-card h3`, `.team-card .role`,
`.footer-col h2`, `.schedule-tag`, `.contact-info-item h3`.

### Zwei echte Fehler, die dabei auffielen

1. **`#i-info` zeigte ins Leere.** Fuenf Seiten benutzten das
   Info-Symbol, ohne es im Symbolvorrat zu definieren — das Icon war
   unsichtbar. Definition auf `/aktuelle-kurse/`, `/coaching/`,
   `/deeskalation-amt/`, `/selfness/` und `/sozialkompetenz/` ergaenzt.
2. **23 tote Sprungmarken in der Datenschutzerklaerung.** Das
   Inhaltsverzeichnis verweist auf `#m14`, `#m3`, `#mOverview` und so
   weiter; auf der Live-Seite setzt ein Plugin diese Kennungen, hier
   fehlten sie. Jede Marke wurde der Ueberschrift zugeordnet, deren Text
   im Verzeichnis steht. Kein Wort des Rechtstextes geaendert.

### Tippfehler korrigiert (Masterprompt 1.5)

| vorher | nachher | Seite |
|---|---|---|
| Controllling | Controlling | `/` |
| Klangschlalen-Meditationen | Klangschalen-Meditationen | `/` |
| Lizensierter | Lizenzierter | `/` |
| Insititut | Institut | `/nextlevel/` |
| Differrenzierung | Differenzierung | `/nextlevel/` |
| traininert | trainiert | `/nextlevel/` |
| zum EInsatz | zum Einsatz | `/nextlevel/` |
| Koerperprache | Koerpersprache | `/nextlevel/` |

### Weitere Vereinheitlichungen

* `office@wachstum-h2.de` → `info@wachstum-h2.de` (OFFEN E-1)
* Fusslink „Ferienprogramm 2026" → „Ferienprogramm" auf 27 Seiten
* Seitentitel der Ferienseite: „Ferienprogramm 2027 · Power Kids ·
  Wachstum²" → „Ferienprogramm · Wachstum² Buedelsdorf" (OFFEN E-2)

### Neue Dateien

| Datei | Zweck |
|---|---|
| `data/kontakt.json` | zentrale Kontaktdaten, inklusive `formular_ziel` fuer P8 |
| `werkzeuge/kontakt-einsetzen.py` | traegt sie in die nicht erzeugten Seiten ein, Rechtstexte ausgenommen |
| `werkzeuge/text-waechter.py` | sucht Arbeitsnotizen, Platzhalter, gesperrte Versalien, doppelte Pfeile, lange Haekchenlisten |
| `werkzeuge/text-waechter-ausnahmen.json` | begruendete Ausnahmen, aktuell nur Rechtstexte |
| `werkzeuge/links-pruefen.py` | interne Links, Anker, Sitemap-Abgleich |
| `werkzeuge/fakten-pruefen.py` | jeder Preis auf einer Angebotsseite muss in einer Quelle stehen |
| `werkzeuge/htmlvalidate.json` | Konfiguration fuer html-validate, damit sie nicht im Scratchpad verlorengeht |
| `werkzeuge/pruefen.sh` | Schnelllauf nach jedem Paket |
| `referenz/nils/vermietung.html` | Nils' Raumvermietungs-Entwurf |
| `referenz/nils/shop-entwurf.html` | Nils' Shop-Entwurf |
| `referenz/nils/preisliste-2026-12-11.pdf` + `.txt` | Preisliste, Stand 11.12.2026 |

### Gemessen nach P0

| Pruefung | Ergebnis |
|---|---|
| html-validate, 28 Seiten | 0 Fehler |
| Interne Links, Anker, Sitemap | 0 Befunde (vorher 30) |
| axe-core, 26 Seiten bei 390 und 1280 px | keine Verstoesse |
| Text-Waechter | 7 Befunde, alle eingeplant: 6 lange Haekchenlisten (P6), 1 „Portraetfoto folgt" auf `/hrt/` (P5) |
| Faktenpruefung | 2 Ferienpreise ohne Quelldatei (werden in P3 mit `data/ferien.json` belegt) |

---

## R15 P1 · Startseite neu komponiert, Team auf eine eigene Seite

### Der Kopfbereich bleibt, wie er war

Masterprompt-Punkt P1.1 verlangt, die beiden Linklisten aus dem Hero zu
nehmen und ihn auf Titel, Unterzeile, einen Satz und zwei Knoepfe zu
reduzieren. Das war gebaut und ist auf ausdrueckliche Anweisung wieder
zurueckgenommen worden:

> „An dem Hero aber nichts ändern Startseite sollte dennoch von
> originalen übernommen werden Hero hat mit gefallen genau wie die
> Animationen etc."

Der Kopfbereich steht deshalb wortgleich wie vorher, samt Ken-Burns-
Fahrt, aufziehendem Titel, Claim-Animation und der Foto-Ueberblendung
beim Zeigen auf einen Listeneintrag. Damit kein spaeterer
Generatorlauf ihn versehentlich veraendert, liegt er als eigene Datei
`werkzeuge/start-hero.html` und wird unveraendert eingesetzt, nicht
erzeugt. Der Anker `/#leistungen` bleibt dadurch gueltig; die 28
Verweise darauf bleiben unberuehrt.

### Was sich geaendert hat

| Abschnitt | vorher | jetzt |
|---|---|---|
| Faktenleiste | fehlte | vier belegte Zahlen (seit 2001, ueber 20 Jahre, 2023, Schleswig-Holstein) |
| „Im Fokus" | drei gleich grosse Karten | HRT als Zweispalter 7/5, darunter eine Index-Liste mit Ferienprogramm und Shop |
| Stimmen | fehlte | dunkler Abschnitt mit dem IBAF-Zitat und „Bereits geschult" |
| Vier Bereiche | Kartenraster mit Zoom beim Zeigen | 2×2-Flaechen mit Haarlinien, Logo, Name, Satz, Pfeil |
| Team | zweimal auf der Startseite | einmal, auf `/ueber-uns/` |
| Schluss | gestreifter Warnbalken | ruhiger dunkler Abschnitt mit Telefonnummer |

Geloescht wurden damit die Regeln `.ueberuns-grid`, `.person-liste`,
`.person-block`, `.person`, `.marken`, `.marken-grund`, `.marken-grid`,
`.marke`, `.angebote-teaser`, `.angebot-karte`, `.hazard` und
`.hazard-person` aus `home.css`.

Die Baum-Illustration ist nach `werkzeuge/szene-wachstum.html`
ausgelagert und wird vom Generator eingesetzt. Sie steht jetzt im
Abschnitt „Ueber uns" statt im Hero.

### Neue Seite `/ueber-uns/`

Team, Netzwerk und Kundenstimmen stehen genau einmal, auf einer eigenen
Seite. Qualifikationen als mehrspaltige Liste; wo eine Person mehr als
sechs Punkte hat, in einem `<details>`. Drei echte Stimmen, keine
erfundene. JSON-LD: `AboutPage` mit `Organization` als `mainEntity`,
`@id` = `https://wachstum-hoch-zwei.de/#organisation` — darauf verweisen
spaeter die anderen Seiten (P9). Eintrag in `sitemap.xml`.

### Neues Baukastenteil

In `bausteine.css` kamen die Teile aus Masterprompt 3.2 dazu: `.index`
mit `.index-zeile`, `.kopf`, `.fakten`, `.stimme`, `.split` mit `--7-5`,
`--5-7`, `--8-4`, `.ringe`, `.serie`, `.preis`, `.leer`,
`.spaltenliste`.

Die **alte** `.preis`-Regel wurde geloescht. Sie hatte einen weissen
Kasten mit oranger Linkskante und sah dadurch aus wie ein Eingabefeld;
die Schmuckkante ist ausserdem nach Regel 1.3 nicht erlaubt. Das Markup
auf drei Seiten wurde auf die neue Fassung umgestellt.

Fuer schmale Spalten gibt es `.index--eng`: Titel, Nutzen und
Einordnung stehen untereinander, der Pfeil oben rechts. Ohne den
Modifikator ueberlappten die Zeilen in Spalten unter etwa 530 px.

### Korrekturen aus der Sichtpruefung

* `#i-info` war auf fuenf Seiten benutzt, aber in keiner Symboldatei
  definiert — das Icon blieb unsichtbar. Symbol ergaenzt auf
  `/aktuelle-kurse/`, `/coaching/`, `/deeskalation-amt/`, `/selfness/`,
  `/sozialkompetenz/`.
* „Videokurs ab590 €" — fehlendes Leerzeichen, im Generator behoben.
* Der Telefonlink im Schlussabschnitt enthielt den Text „oder anrufen:".
  html-validate liest jeden Text im `tel:`-Anchor als Nummer. Der Text
  steht jetzt ausserhalb des Links, die Nummer selbst mit `&nbsp;`.

### Neue Dateien

| Datei | Zweck |
|---|---|
| `werkzeuge/start-bauen.py` | erzeugt `public/index.html` |
| `werkzeuge/start-hero.html` | der unveraenderte Kopfbereich, wird nur eingesetzt |
| `werkzeuge/szene-wachstum.html` | die Baum-Illustration, ausgelagert |
| `werkzeuge/geruest.py` | Seitengeruest fuer neue Seiten (Titel, Canonical, og, JSON-LD, Brotkrumen) |
| `werkzeuge/ueber-uns-bauen.py` | erzeugt `/ueber-uns/` |
| `data/team.json` | Team, Netzwerk, Stimmen, „Bereits geschult" |
| `public/css/ueber-uns.css` | nur Seitenspezifisches |

### Gemessen nach P1

| Pruefung | Ergebnis |
|---|---|
| html-validate, 29 Seiten | 0 Fehler |
| Interne Links, Anker, Sitemap | 0 Befunde |
| axe-core bei 390 und 1280 px | keine Verstoesse |
| Text-Waechter | unveraendert 7 Befunde, beide Gruppen eingeplant (P5, P6) |
| Faktenpruefung | unveraendert 2 Ferienpreise ohne Quelldatei (P3) |
| Lighthouse mobil, Startseite | 96 / 100 / 100 / 100 — LCP 2,6 s, CLS 0, TBT 10 ms |
| Lighthouse mobil, `/ueber-uns/` | 100 / 100 / 100 / 100 — LCP 1,5 s, CLS 0, TBT 0 ms |
| Lighthouse Desktop, Startseite | 100 / 100 / 100 / 100 — LCP 0,8 s, CLS 0, TBT 0 ms |

Das Startseiten-Ziel aus Abschnitt 8 ist „mindestens 98". Mobil stehen
96. Gemessen, nicht geschaetzt: groesstes Element ist das Hero-Foto
`hero-startseite-1200.webp` (113 KB, mit `fetchpriority="high"` und
`srcset`), LCP 2,6 s bei FCP 1,8 s. Zwei Gruende, beide ausserhalb von
P1:

* Der Kopfbereich bleibt auf Anweisung unveraendert. Ein zusaetzliches
  AVIF waere ein `<picture>`-Element und damit eine Aenderung am
  Kopfbereich.
* Gemessen wird gegen `python3 -m http.server`, also HTTP/1.1 ohne
  Multiplexing. Die fuenf Stilvorlagen (81 KB, unkomprimiert) stehen
  dort in einer Reihe nacheinander; Cloudflare Pages liefert sie ueber
  HTTP/2 parallel und komprimiert. Der echte Wert liegt darum hoeher.
  Belastbar messbar wird das erst auf der Vorschauadresse, und die ist
  aus dieser Umgebung nicht erreichbar.

Die Stilvorlagen selbst werden in P10 entflochten (45 KB ungenutzte
Regeln laut Lighthouse). Als Eintrag in `OFFEN.md` E-13 vermerkt.

---

## R15 P2 · Neue Seite `/raeume/`

Die Raumvermietung hatte bisher keine Seite. Es gab nur Nils' Entwurf
als einzelne HTML-Datei mit eingebetteten Bildern. Daraus ist jetzt
eine Seite im Haussystem geworden.

### Woher die Inhalte kommen

| Quelle | liefert |
|---|---|
| `referenz/nils/vermietung.html` | Raumnamen, Beschreibungen, Ablauf, Formularfelder, fuenf echte Fotos |
| `referenz/nils/preisliste-2026-12-11.txt` | alle Preise |

Bei Abweichung gilt die Preisliste. Der einzige Streitfall ist der
grosse Kursraum: Entwurf 29 € pro Stunde, Preisliste 39 € je 60
Minuten. Auf der Seite stehen 39 € (OFFEN E-11).

Erfunden wurde nichts. Die Faktenpruefung `werkzeuge/fakten-pruefen.py`
liest jeden Preis mit €-Zeichen von der Seite und sucht ihn in den
Quellen — fuer `/raeume/` meldet sie null Treffer ohne Beleg.

### Die fuenf Fotos

Sie steckten als Base64 im Entwurf. `werkzeuge/raeume-fotos.py` loest
sie heraus und schreibt sie als **AVIF und WebP** in zwei Breiten nach
`public/assets/raeume/`. Alle fuenf sind nachgesehen und zeigen, was
ihre Alt-Texte sagen; die Alt-Texte stammen aus dem Entwurf und sind
unveraendert uebernommen.

| Datei | zeigt |
|---|---|
| `kursraum-leer` | der 66-m²-Raum ohne Moeblierung |
| `kursraum-bestuhlt` | bestuhlt mit Leinwand |
| `kursraum-stuhlreihen` | Stuhlreihen fuer Vortraege |
| `konferenzraum` | Konferenztisch im Obergeschoss |
| `akademie-aussen` | das Haus mit Parkplaetzen und Carport |

Kein JPG-Rueckfall: die Seite liefert ihre Bilder seit jeher als WebP,
und WebP versteht jeder Browser seit 2020. Ein drittes Format haette
Gewicht gekostet und keinen Leser gewonnen.

Wo der Entwurf `[FOTO: …]` schreibt — Kleiner Kursraum, Coachingraum,
Baumhaus, Lagerraum — steht die Zeile **ohne Bild**. Kein
Platzhalterkasten (OFFEN A).

### Aufbau

* Seitenkopf mit Brotkrumen, zwei Einstiegen und vier belegten Zahlen
* **Grosser Kurs- und Bewegungsraum** als Zweispalter 7/5, darunter die
  Bildserie mit den beiden weiteren Aufnahmen
* **Weitere Raeume** als Index-Liste, Preise rechts, Konferenzraumfoto
  als Aufmacher 5/7
* **Dazu buchbar** — Kueche, Event-Areal, Sonderveranstaltung; diese
  drei stehen nur in der Preisliste, nicht im Entwurf
* **Parken und Stellplaetze** mit dem Aussenfoto
* **So einfach geht's** — drei Schritte, Haarlinie statt Nummernkreisen
  (die Kreise im Entwurf stehen auf der Verbotsliste 1.3), Ringmotiv
  dahinter
* **Anfrage und Besichtigung** — Formular plus Kontaktspalte

Jede Zeile der Raumlisten springt ins Formular und waehlt den Raum
gleich aus. Dasselbe geht ueber `?raum=Konferenzraum` in der Adresse.

### Formular

Es ist das erste mit **Honigtopf**, **Datenschutz-Einwilligung** und
`autocomplete`. Weder das Fallenfeld noch die Einwilligung landen in
der Mail. Den Rest der Formulare ruestet P8 nach. Kein Hinweis
„Vorschau – hier wird nichts verschickt": der Knopf oeffnet wirklich
das Mailprogramm.

### Was sonst noch angefasst wurde

* `.hrt-hinweis-block` / `.hrt-querverweis` heissen jetzt
  `.querverweis-block` / `.querverweis`, weil sie nicht mehr nur auf
  HRT zeigen. Dabei ist der **Seitenstrich links** weggefallen —
  Schmucklinien stehen auf der Verbotsliste (1.3). An seiner Stelle
  eine Haarlinie oben.
* `.seiten-kopf`, `.brotkrumen`, `.seiten-kicker` und `.seiten-lead`
  sind von `ueber-uns.css` nach `bausteine.css` gewandert; sie gehoeren
  allen neuen Seiten, nicht einer.
* `.fakten dt` bekommt `hyphens:auto`. „Fussbodenheizung" lief sonst
  ueber die Zellkante.
* Menue und Fussbereich: „Ueber uns" zeigt nicht mehr auf den Anker
  `/#ueberuns`, sondern auf `/ueber-uns/`; „Raeume mieten" kommt
  dahinter. 87 Eintraege auf 29 Seiten
  (`werkzeuge/navigation-raeume.py`).
* Vierter Eintrag „Raeume mieten" im Abschnitt „Im Fokus" der
  Startseite, ueber `data/teaser.json`.
* Querverweise von `/nextlevel/` und `/hrt/` auf die Raeume.
* `sitemap.xml`: 29 Eintraege.

### Neue Dateien

| Datei | Zweck |
|---|---|
| `data/raeume.json` | alle Raeume, Preise, Fotos, Ablauf — eine Quelle |
| `werkzeuge/raeume-bauen.py` | erzeugt `/raeume/` |
| `werkzeuge/raeume-fotos.py` | loest die Fotos aus dem Entwurf |
| `werkzeuge/navigation-raeume.py` | traegt die neuen Seiten in Menue und Fuss ein |
| `public/css/raeume.css` | nur Seitenspezifisches |
| `public/assets/raeume/*` | 5 Fotos, je 2 Breiten, AVIF und WebP |

### Gemessen nach P2

| Pruefung | Ergebnis |
|---|---|
| html-validate, 30 Seiten | 0 Fehler |
| Interne Links, Anker, Sitemap | 0 Befunde |
| axe-core bei 390 und 1280 px | keine Verstoesse |
| Text-Waechter | unveraendert 7 Befunde (P5, P6) |
| Faktenpruefung | unveraendert 2 Ferienpreise (P3); `/raeume/` sauber |
| Lighthouse mobil, `/raeume/` | 99 / 100 / 100 / 100 — LCP 1,7 s, CLS 0, TBT 50 ms |
| Breite 390 und 1440 px | kein horizontales Scrollen, keine Konsolenfehler |

### Offene Punkte dazu

* **E-11** Grosser Kursraum: 29 € oder 39 €?
* **E-12** Raumnamen in Entwurf und Preisliste — Zuordnung ueber die
  Preise erschlossen, bitte bestaetigen. Die Groessen 28 m² und 19 m²
  stehen deshalb noch nicht auf der Seite.
* **E-14** Podcast-Studio steht nicht auf der Seite.
* **E-15** Zwei Tage Podcast-Studio: 110 € oder 140 €?

---

## R15 P3 · Ferienprogramm ins Haussystem geholt

Die Seite war ein Fremdkoerper: eigener Kopf, eigener Fussbereich,
41 KB Stile im Quelltext, eigener Bilderordner, relative Pfade, eigene
Farbwerte. Jetzt teilt sie alles mit dem Rest der Seite.

| | vorher | nachher |
|---|---|---|
| Dateigroesse | 87 110 B | 42 845 B |
| Stile im Quelltext | 41 266 Zeichen | 0 |
| eigenes Stilblatt | – | `ferien.css`, 5,4 KB |
| Kopf und Fuss | eigene | die des Hauses |
| Bilder | `ferienprogramm/fotos/`, relative Pfade | `/assets/ferien/`, wurzelrelativ |

### Eine Quelle fuer Angebote und Anmeldung

`data/ferien.json` traegt Saisons, Angebote, Preise, Leitungen, Fragen
und Antworten. `werkzeuge/ferien-bauen.py` erzeugt daraus **beides**:
die Angebotsliste und die Auswahl im Anmeldeformular. Vorher standen
die Preise an drei Stellen — im HTML, in einer Tabelle in
`ferienprogramm.js` und in den Knopfbeschriftungen — und waren bereits
auseinandergelaufen (das Skript kannte noch 34 €, die Seite zeigte
schon etwas anderes, und es fuehrte sieben Angebote, die es gar nicht
mehr gab).

### Aufbau

* Seitenkopf mit Brotkrumen und vier Zahlen
* **Ferienzeiten** als Index-Liste. Die Ferientermine stehen, das
  Programm darin nicht — das ist jetzt ein sauber gezeigter
  Leerzustand und kein „wird in Kürze final bestätigt"
* **Angebote** als Index-Liste je Zielgruppe, jeder Eintrag ein
  `<details>` mit Text, Leitung, Zeiten und dem Knopf „Platz sichern",
  der ins Formular springt und das Angebot vorwaehlt
* **Was erwartet dein Kind** auf dunklem Grund mit dem einen echten Foto
* Zitat von Nils Hadenfeld als `.stimme` mit Ringmotiv
* Fragen und Antworten im Hausakkordeon
* Anmeldung mit Honigtopf, Einwilligung und `autocomplete`

### Fotos: fuenf Stockbilder raus

Nachgesehen wurde jedes einzelne. Geloescht nach Masterprompt
Abschnitt 6:

| Datei | zeigt |
|---|---|
| `kind-thumbs-up` | Kinder in Superheldenkostuemen auf einer Wiese |
| `selbstschutz-training` | Maedchen mit blauer Maske und rotem Umhang |
| `kindertraining` | Stopp-Hand vor weissem Grund |
| `b2b-team` (als „Kinder jubeln") | Kinder vor tuerkisem Grund |
| `wh2-training-collage` | Collage, deren groesstes Bild eines davon ist |
| `ferienprogramm-og-image.jpg` | og-Bild auf demselben Stockfoto |

Geblieben ist `ringen-raufen`: ein Trainer im Wachstum²-defence-Shirt
mit Kindern in der Halle. Das og-Bild der Seite ist jetzt das des
Hauses.

Das alte og-Bild war ausserdem unter
`https://wachstum-hoch-zwei.de/ferienprogramm-og-image.jpg` verlinkt,
lag aber unter `/ferienprogramm/` — die Adresse war tot.

### Preise

`data/ferien.json` haelt zu jedem Preis fest, woher er kommt. Die
Faktenpruefung meldet jetzt **null Preise ohne Beleg** auf der ganzen
Seite (vorher zwei).

* **Kindertanz 34 € → 35 €** nach der Preisliste vom 11.12.2026
  (OFFEN E-16)
* Sechs Ferienpreise stehen in keiner Preisliste, bei dreien nennt sie
  etwas deutlich anderes. Sie bleiben stehen, weil eine
  Ferien-Einzelanmeldung etwas anderes ist als ein Gruppenauftrag, und
  sind in OFFEN **E-17** einzeln aufgelistet
* Die vier Klangschalen-Termine „24.04. · 22.05. · 09.10. · 20.11."
  hatten kein Jahr und sind raus

Die fuenf `KLAEREN`-Kommentare, die bisher im Quelltext der Seite
standen, sind dorthin gewandert, wo sie hingehoeren: nach
`data/ferien.json` und in `OFFEN.md`.

### Skript neu geschrieben

`public/js/ferienprogramm.js`: 170 → 68 Zeilen.

* **Tracking-Geruest raus.** Es rief bei jedem Seitenaufruf
  `console.log('[WH2 Tracking] page_view')` auf (Masterprompt
  Abschnitt 10: keine Tracking-Skripte)
* **Preistabelle raus.** Jede Option traegt ihren Preis als
  `data-preis`, erzeugt aus `data/ferien.json`
* **Einblenden beim Scrollen raus.** Das macht `js/bewegung.js` fuer
  die ganze Seite
* Geblieben: Filter nach Zielgruppe, Kinderfelder ein- und
  ausblenden, Bestaetigungszeile

Die Vorwahl im Formular ist aus `formular.js` verallgemeinert worden:
ein Link mit `data-vorwahl` und `data-vorwahl-feld` waehlt einen
Eintrag aus, `?raum=…` und `?angebot=…` tun dasselbe ueber die
Adresse. `/raeume/` benutzt jetzt dieselbe Weiche.

`.feldpaar`, `.feld-falle` und `.feld-einwilligung` sind von
`raeume.css` nach `bausteine.css` gewandert. Ohne das war der
Honigtopf auf der Ferienseite sichtbar.

### Gemessen nach P3

| Pruefung | Ergebnis |
|---|---|
| html-validate, 30 Seiten | 0 Fehler |
| Interne Links, Anker, Sitemap | 0 Befunde |
| axe-core bei 390 und 1280 px | keine Verstoesse |
| Text-Waechter | unveraendert 7 Befunde (P5, P6) |
| Faktenpruefung | **0 Preise ohne Beleg** (vorher 2), 95 bekannte Werte |
| Lighthouse mobil | 100 / 100 / 100 / 100 — LCP 1,5 s, CLS 0, TBT 30 ms |
| Filter, Aufklappen, Vorwahl, `?angebot=` | im Browser durchgespielt, keine Fehler |

---

## R15 P4 · Shop nach Nils' Entwurf

Die Seite zeigt jetzt alles, was es gibt: Bekleidung, Ausruestung,
Selbstschutz, Freizeitlinie. Vorher fehlten acht Artikel, die in Nils'
Entwurf stehen. Erzeugt wird sie aus Daten, nicht mehr von Hand.

### Drei Werkzeuge statt Handarbeit

| Werkzeug | Aufgabe |
|---|---|
| `werkzeuge/shop-fotos.py` | legt jedes Produktfoto als AVIF und WebP in mehreren Breiten ab |
| `werkzeuge/shop-daten-lesen.py` | fuehrt Live-Shop und Nils' Entwurf zu `data/shop.json` zusammen |
| `werkzeuge/shop-bauen.py` | baut daraus `public/shop/index.html` |

### Was neu auf der Seite steht

Acht Artikel aus Nils' Entwurf, die es im Live-Shop nicht gibt:
Schienbeinschoner 27,95 €, Safety-Stock 17,90 €, Gummimesser 11,90 €,
Security-Bundle 39,90 €, Kubotan 9,90 €, Taschenalarm 19,90 €,
Tactical Pen 14,90 €, Ballistol Pfeffer-KO JET 12,90 €.

Dazu die Tafel „Was brauche ich fuer meinen Schuelergrad?" aus dem
Entwurf (Grundausstattung und Zusatz je Grad) und die Waschtipps, die
vorher hinter einem Knopf in einem Dialogfenster lagen.

### Kein Kauf-Link kann ins Leere fuehren

Jeder Artikel in `data/shop.json` traegt seine Herkunft. `quelle: live`
heisst: Name, Groesse und Preis stammen von der Live-Produktseite, die
Seite ist erreichbar, der Knopf darf dorthin verlinken. `quelle:
entwurf` heisst: steht nur in Nils' Entwurf, in WooCommerce gibt es das
Produkt nicht.

Die acht angekuendigten Artikel stehen darum als **Index-Zeilen ohne
Link** in einem eigenen Block „Angekuendigt, noch nicht bestellbar",
mit ihrem geplanten Preis und einem Knopf zum Kontaktformular. Nils'
Entwurf verlinkt sie auf `/product/wh2-kubotan/` und sieben weitere
Adressen — jede davon waere heute ein toter Link.

### Abweichungen von Nils' Entwurf

| Angabe | Entwurf | uebernommen | Grund |
|---|---|---|---|
| Faustschoner | 12,00 € | **11,99 €** | der Live-Shop schlaegt den Entwurf (E-4) |
| Versand | 5,90 €, Deutschland | **6,90 €, Deutschland & Oesterreich** | Live-Angabe; der Kunde zahlt an der Kasse (A-13) |
| „ab 59 € versandkostenfrei" | ja | **nicht uebernommen** | auf der Live-Seite nicht belegt (A-13) |
| Sport Shorts, Produkt-Nr. | 1621 | 1570 | nur im Entwurf abweichend, der Slug ist derselbe |
| Abschnittsnummern 01–05 | ja | nein | Verbotsliste 1.3 |
| Probevideos der Onlineakademie | 3 Kacheln | **nicht uebernommen** | gehoert nach `/akademie/`, P8 |

Die Nummer 1621 und die Preisabweichung stehen als
`abweichung_entwurf` in `data/shop.json`, damit beides nachlesbar
bleibt.

### Gestaltung

* Produktfotos im Verhaeltnis **4:5** statt quadratisch
* Kicker in normaler Schreibweise, kein gesperrter Versalsatz
* Kupferbalken links am Schuelergrad-Kasten → Haarlinie oben
* `aria-label` auf `<span>` → Text fuer Vorlesewerkzeuge (`.vh`)
* Die beiden `<dialog>`-Fenster sind weg. Versand und Waschtipps stehen
  als Text auf der Seite, die Waschtipps in einem `<details>`
* `shop.js` ist von 79 auf 63 Zeilen geschrumpft: die Dialogsteuerung
  entfaellt, Filter, Schuelergrad-Hilfe und Bereichsleiste bleiben
* Die Chevron-Groesse im Brotkrumenpfad steht jetzt in `styles.css`
  statt als `style`-Attribut im Quelltext (Vorarbeit fuer P10)

### Bilder

Jedes Produktfoto liegt jetzt als AVIF und WebP vor, mit `srcset` und
nachgemessenen `sizes`. Die Breiten sind nachgemessen, nicht geschaetzt:
eine Produktkarte ist 161 px breit bei 390, 302 bei 1024, 264 bei 1440.
Die Starterpakete sind dichte Werbegrafiken im Hochformat und bekommen
eine eigene Staffel (360/560/720) mit staerkerer Kompression — sonst
kosten die drei Karten allein 174 kB.

### Gemessen mit Kompression

`python3 -m http.server` sendet HTML und CSS unkomprimiert. Lighthouse
sieht dann 61 kB HTML statt der 10 kB, die Cloudflare Pages ausliefert,
und rechnet daraus eine zu schlechte Ladezeit. `werkzeuge/mess-server.py`
packt Textantworten wie Cloudflare. Gemessen wurde auf beiden.

| Seite | ohne Kompression | mit Kompression | LCP mit |
|---|---|---|---|
| /shop/ | 94 | **99** / 100 / 100 / 100 | 2,0 s |
| / | 96 | **99** / 100 / 100 / 100 | 2,1 s |
| /raeume/ | 99 | **100** / 100 / 100 / 100 | 1,1 s |
| /ferienprogramm/ | 100 | **100** / 100 / 100 / 100 | 1,1 s |
| /ueber-uns/ | 100 | **100** / 100 / 100 / 100 | 1,1 s |
| /hrt/ | – | **100** / 100 / 100 / 100 | 1,2 s |

Die Werte in den Abschnitten P1 bis P3 sind ohne Kompression gemessen
und darum zu niedrig. CLS liegt ueberall bei 0, TBT bei 0 ms.

### Gemessen nach P4

| Pruefung | Ergebnis |
|---|---|
| html-validate, 30 Seiten | 0 Fehler |
| Interne Links, Anker, Sitemap | 0 Befunde |
| axe-core bei 390 und 1280 px, 5 Seiten | keine Verstoesse |
| Text-Waechter | 7 Befunde (unveraendert, P5 und P6) |
| Faktenpruefung | 0 Preise ohne Beleg, 95 bekannte Werte |
| Waagerechtes Scrollen bei 375–1440 px | keins |
| Filter, Schuelergrad, Waschtipps, Kauf-Links | im Browser durchgespielt, 14 von 14 bestanden |

Der Text-Waechter hat zwei neue Ausnahmen bekommen, beide begruendet:
„Produktfoto folgt" bei Becher und Schluesselband (A-5) und „Preis
vorlaeufig" bei den Starterpaketen (A-3). Beides sind Leerzustaende fuer
Angaben, die fehlen — genau das, was Abschnitt 1.4 verlangt.

## R16 A · Umbau auf Astro, ohne sichtbare Aenderung

Die Seite wird nicht mehr als Sammlung handgeschriebener HTML-Dateien in
`public/` ausgeliefert, sondern von **Astro** gebaut. Jede bisherige URL
hat jetzt eine Datei unter `src/pages/`, die Seitenhuelle (Kopf,
Navigation, mobiles Menue, Fuss, Meta-Angaben, Sprunglink) steht einmal
in `src/layouts/Grundlayout.astro`. Der Inhalt zwischen `<main>` und
`</main>` wurde Zeichen fuer Zeichen uebernommen.

Warum: Bisher musste jede Aenderung an Kopf oder Fuss in 30 Dateien
nachgezogen werden — genau daher stammen die beiden unten genannten
Fehler. Ab jetzt gibt es jede dieser Stellen nur noch einmal. Fuer die
Gestaltungspakete der Runde 16 braucht es ausserdem Komponenten, die zur
Bauzeit SVG aus `src/data/*.json` erzeugen; dafuer ist Astro der Unterbau.

**Zwei Abweichungen, beide Korrekturen alter Fehler:**

| Seite | alt | neu | Grund |
|---|---|---|---|
| /zahlungsweisen/ | Seitenfuss ohne „Widerruf", „Versand & Lieferung", „Zahlungsweisen" | Fuss wie auf allen anderen Seiten | Der Fuss kam auf 30 Seiten einzeln; auf dieser einen fehlten drei Links. Linkzahl 65 → 68. |
| /404.html | Knopf „Kostenloses Probetraining" ohne `data-track="cta_header_probetraining"` | mit Merkmal, wie auf allen anderen Seiten | gleicher Grund: Der Kopf kam bisher 30-mal einzeln |

Sonst ist nichts anders. Nachgewiesen mit:

| Pruefung | Ergebnis |
|---|---|
| `npm run build` | gruen, 30 Seiten |
| HTML Zeichen fuer Zeichen (Leerraum, selbstschliessende Tags und Kommentare vereinheitlicht) | 27 von 30 Seiten deckungsgleich, 3 mit den beiden Korrekturen oben |
| `werkzeuge/seo-erfassen.py --vergleich` | 1 Abweichung: die Linkzahl von /zahlungsweisen/ |
| Sitemap (29 Adressen, `lastmod`, `changefreq`, `priority`) | deckungsgleich mit der bisherigen `sitemap.xml` |
| html-validate, 30 Seiten | 0 Fehler |
| Interne Links, Anker, Sitemap | 0 Befunde, 30 Seiten |
| Text-Waechter | 7 Befunde, unveraendert gegenueber Runde 15 |
| Faktenpruefung | 0 Preise ohne Beleg, 95 bekannte Werte |
| Pixelvergleich 390 px und 1280 px, 30 Seiten | 60 von 60 unter 0,5 % abweichenden Pixeln; nur /zahlungsweisen/ weicht ueberhaupt ab (0,22 % und 0,33 %) — die drei nachgetragenen Links machen die Seite laenger |
| Konsolenfehler beim Fotografieren aller 30 Seiten | keine |
| Keine `<style>`- und keine `<script>`-Bloecke mit Code im HTML | bestaetigt, CSP bleibt wie sie ist |

Noch nicht aufgeraeumt: Die alten Seiten binden `bausteine.css` und
`bewegung.css` in unterschiedlicher Reihenfolge ein, auf `/kontakt/` und
den Rechtsseiten fehlt `bausteine.css` ganz, auf `/hrt/` steht das
Seitenskript zwischen den Grundskripten, und zwoelf Seiten tragen ihre
Strukturdaten am Ende des Rumpfes. Das Grundlayout gibt diese Listen
deshalb unveraendert je Seite aus, damit sich die Kaskade nicht
verschiebt. Zusammengefasst wird das in Paket B.

## R16 B · Raster, Typografie, Bewegung, Kopfzeile

Das Fundament, auf dem die Gestaltungspakete aufbauen. Die Seiten zeigen
denselben Inhalt wie vorher; anders sind Abstaende, Schriftgroessen,
Worttrennung, Kopfzeile und das Verhalten beim Scrollen.

**Alle Stile in einer Datei.** Die zehn Stylesheets aus `public/css/`
liegen jetzt unter `src/styles/` und werden von `global.css` in sechs
Schichten eingebunden: `reset, tokens, basis, komponenten, seiten,
hilfen`. Vorher band jede Seite ihre Stylesheets anders ein — mal
`bausteine.css` vor `bewegung.css`, mal dahinter, auf `/kontakt/` und
den Rechtsseiten gar nicht. Es war nie sicher, welche Regel gewinnt.

| Seite | alt | neu | Grund |
|---|---|---|---|
| alle | Fliesstext 15,5 px, Zeilenhoehe 1,7 | 1.0625rem (17 px), Zeilenhoehe 1,6 | Typo-Leiter aus Masterprompt B2 |
| alle | Seitenrand 32 px, unter 640 px 24 px | `clamp(20px, 5vw, 64px)` | eine Kante auf allen Seiten; behebt den eingerueckten Shop-Kopf |
| alle | lange Woerter brechen mitten im Wort | feste Trennstellen plus `hyphens:auto` | „Fussbodenhei/zung", „Schleswig-Hol/stein" |
| alle | Knopf „Kostenloses Probetraining" bricht bei 1280 px um | nie umbrechend, ab 1360 px nur „Probetraining" | Befund 2.1 |
| alle | Probetraining-Links auf `/kontakt/` | `/kontakt/?thema=probetraining` | der Betreff ist im Formular vorgewaehlt |
| alle | „Zurueck nach oben" 48 px, ab 1,5 Bildschirmhoehen, liegt ueber dem Fuss | 40 px, ab 2 Bildschirmhoehen, verschwindet am Fuss | Befund 2.1, Handy |
| alle | Einblendungen starten unsichtbar (`opacity:0` im CSS) | sichtbar; nur was unter dem Fenster steht, blendet ein | ohne JavaScript war die halbe Seite leer |
| alle | Einblendung 620 ms, 18 px, Staffel bis 10 Elemente | 320 ms, 12 px, hoechstens 4 x 60 ms | Befund 2.7 „zu spaet und zu langsam" |
| Startseite | Unterzeile Wort fuer Wort, jedes Wort anders hell | ganze Zeile in 400 ms | Befund 2.1 |
| /defence/ | Kennzahlen zaehlen von 0 hoch | stehen sofort da | Zaehlanimation verboten (3.8); ohne JavaScript fehlten die Zahlen ganz |
| alle | Karten heben sich beim Zeigen mit Schlagschatten | Rahmen faerbt sich, 2 px Versatz, 180 ms | Schatten unter Karten verboten (3.7) |
| alle | `scroll-behavior: smooth` | entfernt | kuenstlich weiches Scrollen verboten (3.13) |
| /kontakt/, Infokarten | Ueberschriften ohne eigene Groesse (CSS zielte auf `h3`, im Markup steht `h2`) | Regel gilt fuer beide | fiel erst mit der Typo-Leiter auf |
| /shop/ | scrollt bei 375 und 390 px waagerecht | Tabellenrahmen bekommt `contain: paint`, Wischstreifen den richtigen negativen Rand | Befund der Layoutpruefung |
| alle | 95 `style`-Attribute im Markup | Hilfsklassen und `data`-Attribute, Werte im Stylesheet | ein Inline-Stil gewinnt gegen jede Regel; `html-validate` meldete 87 Fehler |

Geprueft:

| Pruefung | Ergebnis |
|---|---|
| `npm run build` | gruen, 30 Seiten |
| html-validate, 30 Seiten | 0 Fehler |
| Interne Links, Anker, Sitemap | 0 Befunde |
| `werkzeuge/bewegung-pruefen.cjs` (Ankersprung auf jede Kennung, schnelles Scrollen hin und zurueck, reduzierte Bewegung, ohne JavaScript) | 29 Seiten, 0 Befunde |
| `werkzeuge/layout-pruefen.cjs` (29 Seiten x 6 Breiten) | 0 Befunde |
| Abstaende an allen 34 Stellen mit `.abstand-*` | gleich geblieben |
| Text-Waechter | 7 Befunde, unveraendert |
| Faktenpruefung | 0 Preise ohne Beleg |

## R16 C · Eigene Bausteine statt Kacheln

Sieben Bausteine, die in den naechsten Paketen die Muster ersetzen, an
denen man eine Vorlage erkennt. Auf den Seiten ist davon noch nichts zu
sehen — die kommen in P1 bis P7 dran.

| Baustein | Ersetzt |
|---|---|
| `Glyphe` | die Zeichen ✓ ✗ → » • im Text; fuenf Zeichen, mehr gibt es nicht |
| `Chronik` | das Vier-Kasten-Raster „seit 2001 / ueber 20 Jahre / 2023 / Schleswig-Holstein" |
| `Kennzeile` | die Vier-Kasten-Raster auf Raeume, Ferienprogramm, Shop |
| `Index` | Kartenraster mit drei und mehr gleichen Karten |
| `Bereiche` | die 2x2-Karten „Wofuer Wachstum² steht" |
| `Preisleiste` | die lange Preisliste |
| `Abschnittsnavigation` | die am Handy abgeschnittene Leiste |

Schon jetzt sichtbar geaendert:

| Seite | alt | neu | Grund |
|---|---|---|---|
| alle | Kopfzeile als Milchglas | deckend | Unschaerfe verboten (3.7), spart Rechenzeit beim Scrollen |
| /hrt/ | Ankerleiste als Milchglas, drei Karten mit Schlagschatten | deckend, Rahmen statt Schatten | 3.7 |
| /raeume/, /ferienprogramm/, /ueber-uns/ | Zeichen › im Brotkrumenpfad | gezeichneter Pfeil | 3.3 |

`src/data/fakten.json` ist neu: die eine Quelle fuer Zahlen, die auf
mehr als einer Seite vorkommen, mit der verworfenen Fassung jedes
strittigen Werts. Die neun Fragen dazu stehen in `OFFEN.md` als F-1 bis
F-9.

Die Waechter koennen mehr: `fakten-pruefen.py` findet zwei Angaben zum
selben Fakt, `text-waechter.py` die dreizehn Verbote aus Abschnitt 3 des
Masterprompts. In den Stilen finden sie nichts mehr; im Markup stehen
noch 35 Befunde, das ist die Arbeitsliste fuer P1 bis P7.
