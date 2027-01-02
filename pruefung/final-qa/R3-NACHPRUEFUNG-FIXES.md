# Runde 3 · Nachprüfung der behaupteten Behebungen

Nachprüfer: unabhängige dritte Runde. Geprüft wurden die in
`pruefung/final-qa/FEHLER-UND-FIXES.md` als „BEHOBEN UND ERNEUT GETESTET"
gekennzeichneten Behebungen der Runden 1 und 2. Jeder ursprüngliche Fehler
wurde selbst nachgestellt; jede Zahl in diesem Bericht ist eine eigene Messung.
Kein Befund stammt aus einem fremden Bericht, kein Wert ist geschätzt.

**Prüfstand.** Commit `2550b3b` auf `claude/relaxed-euler-00lcsx`, gemessen am
28. Dezember zwischen 02:45 und 03:40 Uhr gegen das Verzeichnis `dist/` in dem
Stand, den ein fremder Neubau um 03:00:54 Uhr hinterlassen hat, ausgeliefert
über `werkzeuge/mess-server.py`. Während der Messungen haben andere Agenten 15
Seitendateien geändert; nachgesehen: ausschließlich `sizes`-Angaben an Bildern,
die keines der hier geprüften Merkmale berühren. Playwright 1.63 mit Chromium
158, Firefox 155 und WebKit 26.6. Breiten 320, 360, 390, 1120, 1200, 1280, 1312,
1440, 1680, 1920 und 2560 px, je nach Prüffeld. Keine Projektdatei wurde
geändert; einzige Ausnahme ist dieser Bericht.

**Keine echte Absendung.** Jeder Browser lief mit einer Weiche, die alles außer
`http://127.0.0.1` abbricht. Es wurde keine Nachricht, keine Bestellung und kein
Widerruf abgesendet. Firefox versuchte in einem Lauf ohne Weiche, eine
`mailto:`-Adresse an `mail.google.com` weiterzureichen; der Proxy wies das mit
403 ab. Nichts hat den Rechner verlassen.

## Übersicht

| Behauptete Behebung | Status | Begründung in einem Satz |
|---|---|---|
| **I-003** Doppelsendung, Sperre 2 s | **BESTÄTIGT** | 24 von 24 Kombinationen aus drei Engines, zwei Breiten und vier Formularseiten: fünf Klicks erzeugen genau eine Sendung, der Knopf ist sofort gesperrt und nach 2,2 s wieder frei. |
| **I-003** auch bei echten Mausklicks | **BESTÄTIGT** | Fünf echte Mausklicks binnen 22–209 ms: 24 von 24 Kombinationen genau eine Sendung. |
| **I-003** Sperre greift bei Enter | **BESTÄTIGT** | Fünfmal Enter im letzten Feld: 23 von 24 Kombinationen genau eine Sendung, eine Zelle durch Werkzeugzeitüberschreitung nicht gemessen. |
| **I-003** ungültiges Formular bleibt bedienbar | **BESTÄTIGT** | 23 von 24 Kombinationen: keine Sendung, Knopf **nicht** gesperrt. |
| **I-013** eine Brotkrumen-Komponente | **BESTÄTIGT** | 348 Seitenläufe, 670 Brotkrumen-Elemente, kleinste Trefferfläche exakt 44 × 44 px, zwei Klassennamen auf 28 Seiten, keine Altnamen, `aria-current` immer nur auf der letzten Station. |
| **I-013** Farbe wird geerbt, Kontrast trägt | **BESTÄTIGT** | Aus echten Bildpunkten gemessen: 6,06 : 1 bis 16,89 : 1, auf dem dunklen Kopf von `/hrt/` 7,11 : 1 bis 11,41 : 1. |
| **I-014** Inhaltsverzeichnis der Rechtstexte | **BESTÄTIGT** | `/datenschutz/` 23 Einträge mit 44 bis 62 px wirksamer Höhe, `/allgemeine_geschaeftsbedingungen/` 12 Einträge, `/widerruf/` 4 Einträge — alle mindestens 44 px. |
| **I-014** Kopieren-Knopf 46–48 px | **TEILWEISE** | 19 von 20 Knöpfen haben 46 px wirksame Höhe, einer auf `/cookie-richtlinie-eu/` nur 33 px, weil der nächste Kopierknopf von unten hineinreicht. |
| **I-014** Einwilligungshaken ≥ 44 px | **BESTÄTIGT** | Feld 20 × 20 px, zusammen mit seinem `label` 346 × 65,44 px (390 px) bzw. 587,73 × 44 px (1440 px), in allen drei Engines. |
| **I-014** Kontaktdaten „44 px Mindesthöhe" | **NICHT BESTÄTIGT** | Auf `/kontakt/` ja (44 px), auf `/raeume/` nein (27,19 px Kasten, 28 px getastet) und auf `/ferienprogramm/` nein (19 px Kasten, 20 px getastet); die Regel greift nur im Block `.contact-info-item`. |
| **I-007** Kopieren mit Fehlerbehandlung | **TEILWEISE** | Fehlende und ablehnende Zwischenablage sind sauber abgefangen; wirft `writeText` **synchron**, bleibt die Beschriftung auf „kopieren" und es entstehen 1–2 unbehandelte Seitenfehler je Klick, in allen drei Engines. |
| **I-010** Knopf „Nach oben" | **TEILWEISE** | Der Knopf selbst ist einwandfrei (44 × 44 px, 56 von 56 Messungen nichts verdeckt, Klick führt immer auf 0 px); auf 7 bis 8 von 29 Seiten gibt es ab 1120 px aber überhaupt keinen Weg zurück nach oben. |
| **HRT** Filmknopf | **BESTÄTIGT** | Im Markup vorhanden, Trefferfläche 122 × 44 px, Klick hält den Film an, zweiter Klick spielt weiter, mit der Tastatur erreichbar, 0 Seitenfehler. |
| **HRT** „CLS 0,0000" | **TEILWEISE** | Bei 1280 px bestätigt (0,0000 in drei Läufen); bei 390 px misst mein Beobachter 0,00006 in zwei von drei Läufen — verursacht vom Filmknopf selbst. |
| **Werkzeugsatz** „87 axe-Läufe, keine Verstöße" | **BESTÄTIGT** | Gegen eine eingefrorene Kopie von `dist/` nachgefahren: 87 Läufe, keine Verstöße. Zwei Verstöße aus früheren Läufen dieser Runde waren Fehlerseiten eines gleichzeitigen Neubaus — als Befund zurückgezogen. |
| **Werkzeugsatz** „alle Klickflächen mindestens 44 × 44 px" | **NICHT BESTÄTIGT** | Dieselbe Prüfung meldet das auch für die eingefrorene Kopie, in der meine eigene Messung sieben nicht ausgenommene Unterschreitungen außerhalb der geschützten Cookie-Tabelle findet. |

## Wie gemessen wurde, und warum man den Zahlen trauen kann

Vor jeder Messreihe wurde das Messmittel selbst geprüft. In diesem Projekt hat
ein ungeprüftes Werkzeug schon einmal über Wochen das Falsche gemeldet (siehe
unten); dieser Bericht wiederholt den Fehler nicht.

**Trefferflächen.** Gemessen wird nicht der Kasten, sondern was an einem Punkt
wirklich antwortet. Von der Mitte des Elements aus tastet ein eigener Taster in
1-px-Schritten nach oben, unten, links und rechts und fragt
`document.elementFromPoint`. Als Treffer zählen nur das Element selbst, seine
Nachfahren und ein `label`, das zu ihm gehört — **ein Vorfahr zählt nie**.
Gegenprobe: ein künstlich eingesetzter Verweis von 20 × 20 px in einem Vorfahren
von 300 × 300 px wird als 20 × 20 gemeldet, nicht als 300 × 300. Genau diesen
Fehler hatte das Projektwerkzeug. Zweite Gegenprobe: die Sprungliste auf
`/defence/`, deren `::after` die Fläche dehnt, wird mit Kasten 304,63 × 22 px,
getastet aber 161 × 116 px gemeldet — die Rücknahme der 22-px-Meldung als
Falschmeldung ist damit unabhängig bestätigt.

**Kontrast.** Nicht aus CSS gerechnet, sondern aus echten Bildpunkten: ein
Ausschnitt des Elements wird aufgenommen, die häufigste Farbe gilt als Grund,
der extremste Bildpunkt als Schrift, daraus das WCAG-Verhältnis.

**Layoutverschiebung.** `PerformanceObserver` auf `layout-shift`, Einträge mit
`hadRecentInput` ausgeschlossen. Gegenprobe: derselbe Beobachter auf derselben
Seite, einmal unverändert und einmal mit einem nach 800 ms eingefügten Block von
60 px Höhe. Ohne Eingriff 0,0000 und kein Eintrag, mit Eingriff **0,06102 in
zwei Einträgen**. Der Beobachter misst also wirklich, was er messen soll; eine
gemessene Null ist eine Null.

**Doppelsendungen.** `page.route('mailto:**')` fängt in diesem Playwright
**nichts** ab — drei ausgelöste Navigationen, null abgefangene Anfragen. Gezählt
wurde deshalb doppelt: einmal über `page.on('request')` (Chromium und WebKit
melden `mailto:` als Anfrage, Firefox gar nicht) und einmal über ein Ereignis,
das der Seitencode unmittelbar nach `window.location.href = …` auslöst. Nur die
zweite Zählung trägt in allen drei Engines; beide stimmten überall überein.

**Eine Fehlerquelle der Umgebung, die jeden Messwert dieses Projekts
verfälschen kann.** Während meiner Läufe wurde `dist/` von anderer Seite neu
gebaut (nachgewiesen: Änderungszeit aller 29 Seiten `03:00:54`, mitten in einem
laufenden Durchgang). In dieser Zeitspanne liefert der Messserver statt der
Seite die Fehlerseite von Pythons `http.server` (`<html lang="en">`,
`<h1>Error response</h1>`). Mein Durchgang bekam dreimal ein Dokument ohne
Brotkrume, obwohl die Seite sie enthält; `werkzeuge/axe-pruefen.cjs` meldete in
zwei früheren Läufen je zwei „Verstöße", die in Wahrheit auf dieser Fehlerseite
gefunden wurden. **Kein Werkzeug dieses Projekts prüft, ob es überhaupt die
Seite gemessen hat.** Alle unten genannten Zahlen wurden deshalb zusätzlich
gegen eine **eingefrorene Kopie** von `dist/` (eigener Server auf Port 8099)
gemessen, deren Vollständigkeit vorher geprüft wurde. Gegen die eingefrorene
Kopie trat kein einziger Fehlschlag mehr auf.

## I-003 · Doppelsendung der Formulare — BESTÄTIGT

Ursprung: fünf Klicks binnen 300 ms erzeugten fünf `mailto:`-Navigationen.
Behauptet: Sperre von zwei Sekunden, nachgemessen in drei Engines.

Geprüft auf `/raeume/`, `/kontakt/`, `/ferienprogramm/` und
`/vertrag-widerrufen/`, je 390 und 1440 px, in Chromium, Firefox und WebKit.
Jedes Formular wurde vorher vollständig ausgefüllt (4 Felder auf `/kontakt/`,
5 auf `/vertrag-widerrufen/`, 8 auf `/ferienprogramm/`, 12 auf `/raeume/`,
Auswahlfelder und Einwilligungshaken eingeschlossen) und `checkValidity()`
bestätigt — sonst misst man nur die Browserprüfung.

| Prüfung | Ergebnis |
|---|---|
| Fünf Klicks nacheinander → Sendungen | **1** in 24 von 24 Kombinationen |
| Knopf unmittelbar danach gesperrt | **ja** in 24 von 24 |
| Nach 2,2 s wieder frei, zweite Absendung möglich | **ja** in 24 von 24 (Summe 2) |
| Fünf echte Mausklicks (22–209 ms Abstand) → Sendungen | **1** in 24 von 24 |
| Fünfmal Enter im letzten Feld → Sendungen | **1** in 23 von 24 |
| Ungültiges Formular → Sendungen | **0** in 23 von 24, Knopf **nicht** gesperrt |

Der Verlauf der Sperre wurde zusätzlich direkt abgefragt: vor dem Absenden
`false`, unmittelbar danach `true`, nach 1,5 s noch `true`, nach 2,4 s wieder
`false` — in allen 24 Kombinationen gleich.

Nicht gemessen: Enter und ungültiges Formular auf `/vertrag-widerrufen/` bei
1440 px in Chromium. Dort lief `locator.focus` in eine Zeitüberschreitung von
30 s; das ist ein Fehler meines Prüfaufbaus, kein Seitenfehler — dieselbe Seite
bestand beide Prüfungen bei 390 px und in den beiden anderen Engines.

Nebenbefund (P3, kein Rückschritt): `/vertrag-widerrufen/` ist das einzige der
vier Formulare **ohne** `action="mailto:…"`. Fällt JavaScript aus, führen die
anderen drei die Absendung noch über das Formular aus, dieses nicht.

Nebenbefund (P3): Nach einer Absendung blendet `/kontakt/` die Erfolgsmeldung
ein und holt sie mit `scrollIntoView()` ins Bild. Die Seite springt dabei auf
`scrollY 894`; der Absendeknopf steht danach bei `top: −75`, also außerhalb des
Fensters. Wer gleich noch einmal absenden will, muss zurückscrollen. (Eine
eigene Fehlmessung dieser Runde ging darauf zurück: fünf Klicks auf die alten
Koordinaten trafen nichts und wurden zunächst als „0 Sendungen" notiert.)

## I-013 · Brotkrume als eine Komponente — BESTÄTIGT

Ursprung: dieselbe Brotkrume unter drei Klassennamen mit drei Bemaßungen,
27 von 28 unter 44 px. Behauptet: 28 Seiten, zwei Klassennamen, 0 unter 44 × 44,
Farbe wird geerbt.

Statisch im gebauten HTML: `brotkrume brotkrume-leiste` auf 24 Seiten,
`brotkrume brotkrume-inhalt` auf 4 Seiten, zusammen **28 Seiten, zwei
Klassennamen**. `pfadleiste`, `brotkrumen` und `breadcrumb` kommen in keinem
Dokument mehr vor. Die Startseite und `404.html` haben keine Brotkrume, was
richtig ist.

Gemessen über alle 29 Routen × 3 Engines × 320/390/1440 px (261 Seitenläufe)
und zusätzlich 87 Seitenläufe gegen die eingefrorene Kopie:

| Größe | Messwert |
|---|---|
| Brotkrumen-Elemente insgesamt getastet | 670 |
| Kleinste wirksame Trefferfläche | **44 × 44 px** (kein einziges Element darunter) |
| `nav.brotkrume` je Unterseite | genau 1 (keine doppelte Brotkrume) |
| Alte Klassennamen | 0 |
| `aria-current="page"` | nur auf der letzten Station, auf allen 28 Seiten |
| Kontrast aus Bildpunkten | 6,06 : 1 bis 16,89 : 1 |
| Kontrast auf dem dunklen Kopf `/hrt/` | 7,11 : 1 bis 11,41 : 1 gegen `rgb(8,21,23)` |
| Als verdeckt getastet | 0 |
| Waagerechter Überlauf bei 320 und 360 px | 0 von 29 Seiten |

Die Farbe wird wirklich geerbt: gemessen `rgb(245,245,244)` auf `/hrt/` und
`rgb(20,20,20)` auf `/ueber-uns/`, `/raeume/` und `/ferienprogramm/`. Die
behauptete Ursache der beiden selbst erzeugten Fehler ist damit beseitigt.

Mein Suchmuster für doppelte Brotkrumen meldete je Seite zwei „verdächtige"
Listen. Von Hand nachgesehen: das sind die Hauptnavigation und das mobile Menü,
keine zweite Brotkrume. Der im Bericht genannte CMS-Block auf
`/wh2-selfness-b2b/` ist im HTML nicht mehr vorhanden.

**Nebenbefund (P3), nicht vom Umbau verursacht:** Auf `/hrt/` nennt die
`BreadcrumbList` in den strukturierten Daten drei Stufen (Start > Leistungen >
HRT, mit `item` = `https://wachstum-hoch-zwei.de/#leistungen`), die sichtbare
Brotkrume nur zwei (Start > HRT). Alle 28 anderen Seiten stimmen überein. Im
Git-Verlauf zeigte `/hrt/` auch vor dem Umbau schon „Start > HRT"; der
Unterschied ist also älter als I-013. Vorschlag: entweder die Zwischenstufe
sichtbar ergänzen oder sie aus den strukturierten Daten entfernen.

**Toter Code aus dem Umbau (P3).** `src/components/SeitenKopf.astro` importiert
`Glyphe` und berechnet `const letzte = pfad.length - 1;`, beides wird seit dem
Umbau nicht mehr benutzt. In `src/styles/komponenten.css` (Zeilen ~269–271,
625–626, 665–667, 1309–1311) und `src/styles/hilfen.css` (137–148) stehen noch
Regeln für `.breadcrumb` und `.brotkrumen`, zu denen es kein Markup mehr gibt.
Das ist kein Fehler für Besucher, aber es ist genau der Nährboden, aus dem die
dreifache Brotkrume entstanden ist.

## I-014 · Die übrigen Trefferflächen — TEILWEISE

Gemessen wurden **4580 Elemente in 87 Seitenläufen** (alle 29 Routen × 320, 390
und 1440 px, Chromium, gegen die eingefrorene Kopie), dazu Einzelmessungen der
strittigen Stellen in allen drei Engines. Von der Prüfung ausgenommen wurden nur
Verweise, die wirklich in einem Satz stehen (337 Fälle) — die
Inline-Ausnahme von WCAG 2.5.8.

### Kopieren-Knopf: 19 von 20 bestätigt, einer nicht

Behauptet waren 46–48 px wirksame Höhe durch ein `::after` mit ±10 px.

Nachgemessen: Kasten 66,16 × 26,42 px (auf `/ferienprogramm/` 27,56 px),
getastet **67 × 46 px** bzw. 68 × 46 px — in Chromium, Firefox und WebKit
gleich, bei 390 und 1440 px. Von 20 sichtbaren Kopierknöpfen auf 29 Seiten
haben **19 die vollen 46 px**.

**Befund (P3).** `/cookie-richtlinie-eu/`, 390 und 1440 px, Chromium: der
Kopierknopf neben der Mailadresse hat nur **33 px** wirksame Höhe. Nach oben
begrenzt ihn der Verweis selbst, nach unten der **zweite Kopierknopf**, dessen
unsichtbare Fläche von oben hereinreicht. Beide Knöpfe liegen so dicht, dass
sich ihre ±10 px überlappen; wer knapp unter den ersten Knopf tippt, kopiert die
Telefonnummer statt der Mailadresse. Bei 320 px tritt das nicht auf, weil die
Zeilen dort anders umbrechen (dann 46 px). Ursache: `.kopieren::after` dehnt die
Fläche über die Zeilenhöhe hinaus, ohne den Abstand zum nächsten Knopf zu
sichern. Vorschlag: statt `top/bottom: -10px` den Zeilen in diesem Block eine
Mindesthöhe geben, wie `src/styles/seiten/raeume.css` es mit 48 px bereits tut.

### Inhaltsverzeichnis der Rechtstexte: bestätigt

Behauptet: Die Liste trägt jetzt `.legal-inhalt`, und eine Regel bemaßt die
Verzeichnisse von Datenschutz, AGB und Widerrufsseite zugleich.

Nachgemessen, streng getastet: `/datenschutz/` 23 Einträge, wirksame Höhe
**44 bis 62 px** bei 390 px und **44 px** bei 1440 px;
`/allgemeine_geschaeftsbedingungen/` 12 Einträge, ebenso 44 bis 62 px;
`/widerruf/` 4 Einträge, 62 bis 81 px. Der kleinste Abstand zwischen zwei
Einträgen beträgt 6 px (`/datenschutz/`) — das war der zweite Teil des
ursprünglichen Befundes und ist mit 44 px Höhe nicht mehr kritisch, weil die
Ziele selbst groß genug sind. `/agb/` und `/widerruf_fuer_digitale_inhalte/`
haben gar kein solches Verzeichnis; dort gibt es nichts zu bemaßen.

### Einwilligungshaken: bestätigt

`/raeume/` und `/ferienprogramm/`, alle drei Engines: das Feld selbst misst
20 × 20 px, zusammen mit dem zugehörigen `label` **346 × 65,44 px** bei 390 px
und **587,73 × 44 px** bei 1440 px. Das `label` gehört zum Feld (`for`/`id`
geprüft), also zählt seine Fläche. Die Behauptung „`min-height:44px`" trägt.

### Kontaktdaten: nicht bestätigt

Behauptet: „`a[href^="tel:"]` und `a[href^="mailto:"]` im Kontaktblock haben
jetzt 44 px Mindesthöhe", ausdrücklich für `/kontakt/` **und** `/raeume/`.

| Seite | Element | Kasten | streng getastet | Urteil |
|---|---|---|---|---|
| `/kontakt/` | `info@wachstum-h2.de` | 154,56 × **44** | 156 × 44 | erfüllt |
| `/kontakt/` | `04331 / 13 400 64` | 120,55 × **44** | 122 × 44 | erfüllt |
| `/raeume/` | `info@wachstum-h2.de` | 171,06 × **27,19** | 161 × 28 | **nicht erfüllt** |
| `/raeume/` | `04331 / 13 400 64` | 133,42 × **27,19** | 134 × 28 | **nicht erfüllt** |
| `/raeume/` | `0173 88 58 415` | 115,39 × **27,19** | 116 × 28 | **nicht erfüllt** |
| `/ferienprogramm/` | `04331 / 13 400 64` („Lieber kurz anrufen?") | 133,42 × **19** | 134 × 20 | **nicht erfüllt** |

Auf `/kontakt/` wurde zusätzlich abgetastet: 21 px über und unter der Mitte
antwortet immer noch der Verweis. Auf `/raeume/` antwortet schon 16 px über der
Mitte das `LI`, auf `/ferienprogramm/` 10 px unter der Mitte das `P`.

**Ursache, im Quelltext nachgesehen.** Die Regel in
`src/styles/komponenten.css:564` lautet
`.contact-info-item a[href^="tel:"], .contact-info-item a[href^="mailto:"]` —
sie greift nur im Kontaktblock von `/kontakt/`. Auf `/raeume/` steht das Maß an
der falschen Stelle: `src/styles/seiten/raeume.css:160` setzt
`min-height:48px` auf das `li`, also auf den **Vorfahren** des Verweises. Der
Kommentar daneben begründet die 48 px mit der Fläche des Kopierknopfes — die
Zeile ist damit hoch genug, der Verweis darin aber nicht. Auf
`/ferienprogramm/` steht der Verweis in
`.ferien-neben > p` und hat überhaupt keine Regel.

**Einordnung, damit die Priorität stimmt.** Nach WCAG 2.5.5 (44 × 44, Stufe AAA)
und nach dem selbst gesetzten Maß dieses Projekts sind alle vier Fälle zu klein.
Nach WCAG 2.5.8 (24 × 24, Stufe AA) sind die drei Zeilen auf `/raeume/` mit
28 px **erfüllt**. Für `/ferienprogramm/` mit 20 px trägt die Ausnahme über den
Abstand: zum nächsten Ziel sind es von Mitte zu Mitte 107,8 px, der nächste
Kopierknopf steht 8 px daneben, aber seine Fläche reicht waagerecht nicht in den
Verweis hinein (`::after` mit `left:0; right:0`). Damit ist auch dort 2.5.8
erfüllt. **Priorität P2** für `/ferienprogramm/` (20 px an der Stelle, an der ein
Elternteil anruft), **P3** für `/raeume/`.

**Widerruf eines eigenen früheren Befundes dieser Runde:** Ich hatte notiert,
auf `/ferienprogramm/` scheitere wegen der 8 px zum Kopierknopf auch die
Abstandsausnahme von WCAG 2.5.8. Das ist falsch. 2.5.8 misst den Abstand von
Mitte zu Mitte zweier Ziele; der beträgt hier 107,8 px. Der Befund bleibt, seine
Begründung ist korrigiert.

### Weitere Unterschreitungen außerhalb des behaupteten Umfangs

Eigene Messung, nicht ausgenommen, in allen drei Breiten reproduziert:

| Seite | Element | wirksame Fläche | 2.5.8 (24 px) |
|---|---|---|---|
| `/datenschutz/` | `wachstum-hoch-zwei.de/impressum/` | 278,53 × 34 | erfüllt |
| `/shop/` | Produkttitel, z. B. „Hoodie ‚DEFENCE' Grau" | 39,39 bis 41 px hoch, wo der Titel umbricht; einzeilig bei 1440 px nur **20 px** (177,86 × 20) | erfüllt (nächstes Ziel 61,7 px entfernt) |
| `/shop/` | `Versand, Übergabe und Waschtipps` | 241,95 × **17** (1440 px), 279,45 × 20 (320 px) | erfüllt (102 px) |
| `/wh2-selfness-b2b/` | `Download Konzept` | 142,2 × 31,19 | erfüllt |
| `/cookie-richtlinie-eu/` | 6–7 Haken `cmplz_service_*` | 24 × 24 | erfüllt |

Die Cookie-Tabelle ist eine geschützte Entscheidung (bewusst 24 px) und wird
hier nur der Vollständigkeit halber genannt — **kein Befund**. Die übrigen
Zeilen dieser Tabelle sind Unterschreitungen des 44-px-Maßes, aber keine
Verstöße gegen die Stufe AA; Priorität P3.

### Drei eigene Fehlmessungen, offengelegt

Damit niemand diese Zahlen falsch weiterträgt:

1. **„Verdeckt" ist in 39 Fällen ein Artefakt meines Tasters.** Nachgesehen:
   bei mehrzeilig umbrochenen Verweisen (z. B. `/nextlevel/`
   „Seminar- und Kursräume …", Kasten 270 × 47,05) liegt der geometrische
   Mittelpunkt **zwischen** den beiden Zeilenkästen, dort antwortet der Absatz.
   Beide Zeilen selbst sind anklickbar. Bei `/hrt/` und `/deeskalation-amt/`
   traf mein Textabgleich den gleichnamigen Verweis im **mobilen Menü**
   (`visibility:hidden`, Kasten 0 × 0). Und `input#kontakt-ort`, `#f-ort`,
   `#raum-ort`, `#w-ort` stehen bei `left:-9999px`: das sind die
   Spam-Honigtöpfe der Formulare, deren Verstecken richtig ist. **Keiner dieser
   39 Fälle ist ein Fehler der Seite.**
2. Der Sprunglink `a.skip-link` wird auf allen 87 Seitenläufen als verdeckt
   gemeldet. Auch das ist richtig so: er steht bis zum Fokus außerhalb des
   Fensters.
3. Acht Knöpfe „Platz sichern" auf `/ferienprogramm/` galten mir zunächst als
   verdeckt. Sie stehen in geschlossenen `<details>`; in Chromium behalten
   solche Kinder einen Kasten, lassen sich aber nicht ins Bild holen. Der Taster
   überspringt geschlossene `<details>` jetzt.

## I-007 · Kopieren mit Fehlerbehandlung — TEILWEISE

Geprüft auf `/kontakt/` und `/raeume/`, in allen drei Engines, mit vier im
Browser erzeugten Lagen. Ergebnis in allen drei Engines gleich:

| Lage der Zwischenablage | Beschriftung nach dem Klick | Adresse markiert | Seitenfehler | nach 2,6 s | zweiter Klick |
|---|---|---|---|---|---|
| `navigator.clipboard` entfernt | „bitte selbst kopieren" | ja | **0** | „kopieren" | wirkt |
| `writeText` lehnt ab (Promise) | „bitte selbst kopieren" | ja | **0** | „kopieren" | wirkt |
| `writeText` **wirft synchron** | **„kopieren"** (unverändert) | nein | **1–2** | „kopieren" | wirkt nicht anders |
| alles in Ordnung | „kopiert" | nein | 0 | „kopieren" | wirkt |

Die behauptete Behebung — „bitte selbst kopieren", 0 `pageerror` — ist für die
beiden Lagen bestätigt, die im Alltag vorkommen (fehlende Zwischenablage in
unsicherem Kontext, Ablehnung durch die Rechteabfrage).

**Befund (P3), offen.** `public/js/interaktiv.js` fängt nur den abgelehnten
Promise ab (`writeText(wert).then(ok, vonHand)`), nicht den synchronen Wurf. Es
gibt Umgebungen, in denen `writeText` synchron wirft (strenge Richtlinien,
Erweiterungen, die die Zwischenablage ersetzen). Dann bleibt „kopieren" stehen
— genau der Zustand, den I-007 beseitigen sollte —, der Benutzer bekommt keinen
Hinweis, und in der Konsole liegen unbehandelte Fehler. Vorschlag: ein `try`
um den Aufruf, mit demselben `vonHand()` im `catch`; das sind zwei Zeilen.

## I-010 · Schwebender Knopf „Nach oben" — TEILWEISE

Geprüft bei **1120, 1200, 1280, 1312, 1440, 1680, 1920 und 2560 px** auf `/`,
`/defence/`, `/datenschutz/`, `/raeume/`, `/hrt/`, `/shop/`, `/aktuelle-kurse/`
und `/kontakt/`.

Der Knopf selbst ist einwandfrei:

- Am Seitenende vorhanden, sichtbar, Deckkraft 1, Kasten **44 × 44 px** in allen
  56 Messungen mit Knopf (z. B. `[1060, 840, 44, 44]` bei 1120 px,
  `[1892, 840, 44, 44]` bei 2560 px).
- Er bleibt am Seitenende stehen und wandert nicht in den Inhalt.
- Klick führt zuverlässig nach oben: `scrollY` 4461 → 0, 7770 → 0, 39562 → 0,
  8898 → 0, 15708 → 0, 8933 → 0, 6043 → 0.
- **Er verdeckt nichts.** Jede Seite wurde zweimal gemessen, einmal mit und
  einmal ohne Knopf, und die Trefferflächen aller Ziele am Seitenende
  verglichen: **0 Verdeckungen in 56 von 56 Kombinationen**. (Ein früherer
  gegenteiliger Eindruck dieser Runde war ein Fehler meines Vergleichs, der
  gleichnamige Verweise aus Kontaktblock und Fußzeile verwechselte; der
  Vergleich läuft jetzt über die Position in der Liste.)

**Befund (P3).** Die Behebung war mit „von keinem Seitenende führte ein Weg
zurück nach oben" begründet. Geprüft, ob dieser Satz jetzt für **jede** Seite
widerlegt ist — er ist es nicht. Der schwebende Knopf entsteht nur, wenn die
Seite höher als das Dreifache des Fensters ist (`interaktiv.js`), und der
Textlink in der Fußzeile ist ab 1120 px ausgeblendet. Dazwischen klafft eine
Lücke:

| Breite | Seiten ohne jeden Weg nach oben |
|---|---|
| 390 px | **0** von 29 |
| 1120 px | **8** von 29: `/bestellung_bestaetigen__absenden/` (1,2 Fensterhöhen), `/kontakt/` (1,8), `/versand__lieferung/` (1,8), `/vertrag-widerrufen/` (1,8), `/zahlungsweisen/` (2,5), `/impressum/` (2,6), `/kindertanz-yoga/` (2,6), `/teamberatung/` (3,0) |
| 1440 px | **7** von 29 (dieselben ohne `/teamberatung/`) |

Bei 1,2 bis 1,8 Fensterhöhen ist das kaum spürbar. Bei `/teamberatung/` mit
2686 px Seitenhöhe auf 900 px Fenster liegt die Seite 14 px unter der Schwelle
von drei Fensterhöhen — so knapp entscheidet sich dort, ob es den Knopf gibt.
Vorschlag: entweder die Schwelle auf das Zweifache senken oder den Textlink in
der Fußzeile auch auf breiten Fenstern stehen lassen. Kein Rückschritt gegenüber
dem Zustand vor der Behebung — nur keine vollständige Einlösung.

## HRT · Filmknopf und Layoutverschiebung

**Filmknopf — BESTÄTIGT.** Gemessen auf `/hrt/`, 390 px, gegen die eingefrorene
Kopie: Der Knopf `button.film-halt` steht im Markup, ist nach dem Laden
`visibility: visible`, liegt in keinem `aria-hidden`-Bereich, hat eine
Trefferfläche von **122 × 44 px** (Kasten 120,53 × 44), ist mit der Tastatur
erreichbar und erzeugt **0 Seitenfehler**. Erster Klick: Beschriftung wechselt
auf „Film abspielen", `paused = true`, Zeit bleibt bei 2,70 s stehen (nach
700 ms Wartezeit immer noch 2,70). Zweiter Klick: „Film anhalten",
`paused = false`, Zeit läuft weiter auf 3,41 s. Die frühere Lage, in der der
Knopf gar nicht erst verdrahtet wurde, ist nicht reproduzierbar.

**Layoutverschiebung — TEILWEISE.** Je drei Läufe, Medianwert, Beobachter vorher
gegengeprüft (siehe oben):

| Breite | Lauf 1 | Lauf 2 | Lauf 3 | **Median** |
|---|---|---|---|---|
| 390 px | 0,0000 | 0,00006 | 0,00006 | **0,00006** |
| 1280 px | 0,0000 | 0,0000 | 0,0000 | **0,0000** |

Die Behauptung „CLS 0,0000" trifft bei 1280 px zu. Bei 390 px ist der Wert nicht
null. Die Quelle ist eindeutig und ausgerechnet der Filmknopf selbst: der
einzige protokollierte Eintrag lautet
`BUTTON.film-halt von [131,124,127,44] nach [135,124,121,44]` nach 253 bzw.
537 ms — der Knopf wird 6 px schmaler und rückt 4 px nach rechts, wenn das
Skript die Beschriftung setzt. In einem von drei Läufen geschieht das noch vor
dem ersten Bild, dann bleibt der Wert null.

Nachgesehen, woher die Breitenänderung kommt: Im Markup trägt der Knopf
„Film anhalten". Solange der Film noch nicht läuft, setzt `stand()` in
`public/js/hrt.js:97` ihn auf das längere „Film abspielen" und beim
`play`-Ereignis wieder zurück. Die Beschriftung wechselt also zweimal, und mit
ihr die Breite (127 → 121 px).

0,00006 ist für Besucher nicht wahrnehmbar und liegt weit unter der Schwelle von
0,1. Es ist trotzdem keine Null, und die Zahl 0,0000 im Bericht ist so nicht
belegt. **Priorität P3.** Vorschlag: dem Knopf die Breite der längeren
Beschriftung fest zuweisen (`min-width` in `ch` oder ein verstecktes
Platzhalterwort), dann bleibt die Breite bei jedem Zustandswechsel gleich.

## Das Prüfwerkzeug des Projekts, gegengeprüft

`werkzeuge/axe-pruefen.cjs` wurde in Runde 2 als Ursache der jahrelangen
Falschmeldung erkannt und geschärft. Ich habe es gegen die **eingefrorene
Kopie** von `dist/` laufen lassen, damit kein gleichzeitiger Neubau die
Ergebnisse verfälscht:

```
axe-core: 87 Laeufe.
Verstoesse: keine.
Klickflaechen: alle mindestens 44 x 44 px.
```

**Erste Hälfte bestätigt.** 87 Läufe, keine axe-Verstöße — reproduziert.
**Hiermit ziehe ich einen eigenen Befund dieser Runde zurück:** Ich hatte in
zwei früheren Läufen je zwei Verstöße gesehen (`html-has-lang`,
`page-has-heading-one` auf `/deeskalation-amt/` bzw.
`/bestellung_bestaetigen__absenden/`). Diese Seiten waren die Fehlerseiten des
Messservers während eines gleichzeitigen Neubaus von `dist/`, nicht die Seiten
des Projekts. Der Befund gegen die Seiten ist falsch und zurückgezogen.

**Zweite Hälfte nicht bestätigt.** Dieselbe eingefrorene Kopie, in der das
Werkzeug „alle mindestens 44 × 44 px" meldet, enthält nach meiner eigenen
Messung sieben nicht ausgenommene Unterschreitungen außerhalb der geschützten
Cookie-Tabelle (drei auf `/raeume/`, zwei auf `/ferienprogramm/`, eine auf
`/datenschutz/`, eine auf `/wh2-selfness-b2b/`, dazu die `/shop/`-Titel). Die
Ursache steht weiterhin im Werkzeug:

```js
if (el.tagName === 'A' && !el.closest('nav') &&
    el.closest('p, li, figcaption, dd, dt, blockquote, td, th')) return false;
```

Die Ausnahme soll Verweise im Fließtext freistellen. Sie stellt aber **jeden**
Verweis frei, der irgendwo in einem `p` oder `li` außerhalb eines `nav` steht —
auch einen, der allein in seinem Absatz steht und das einzige Ziel seines Blocks
ist. Genau so entkommen die Kontaktzeilen auf `/raeume/` (`li > a`) und
`/ferienprogramm/` (`p > a`) der Prüfung. Vorschlag: die Ausnahme nur gelten
lassen, wenn der Absatz neben dem Verweis noch mindestens, sagen wir, 40 Zeichen
anderen Text enthält; das unterscheidet „Verweis im Satz" von „Verweis als
Zeile".

**Zweiter Mangel, der beide Hälften betrifft:** Das Werkzeug prüft nicht, ob es
überhaupt die Seite gemessen hat. Eine Fehlerseite des Messservers wird als
Messergebnis gezählt. Vorschlag: nach jedem Laden prüfen, ob `<html lang="de">`
und ein bekanntes Element der Seite vorhanden sind, und sonst abbrechen statt
melden.

## Geprüft und bestanden

- **I-003**, alle fünf Teilprüfungen, 24 Kombinationen aus Engine, Breite und
  Seite, zusätzlich mit echten Mausklicks und mit Enter.
- **I-013**, 348 Seitenläufe über alle Routen, drei Engines, 320/390/1440 px:
  Trefferfläche, Kontrast aus Bildpunkten, `aria-current`, Pfadrichtigkeit,
  doppelte Brotkrumen, Überlauf bei 320 und 360 px.
- **I-014**, Kopieren-Knopf (19 von 20) und Einwilligungshaken, in drei Engines.
- **I-014**, Kontaktdaten auf `/kontakt/` — dort trägt die Regel.
- **I-007**, fehlende und ablehnende Zwischenablage, in drei Engines, auf zwei
  Seiten, mit Rücksetzung nach 2,6 s und funktionierendem zweiten Klick.
- **I-010**, der Knopf selbst: Maß, Lage, Deckkraft, Klickwirkung und die Frage,
  ob er etwas verdeckt, bei acht Breiten von 1120 bis 2560 px.
- **HRT-Filmknopf**: Trefferfläche, Beschriftungswechsel, Anhalten und
  Weiterspielen, Tastaturzugang, Seitenfehler.
- **Keine echte Absendung** in 95 ausgelösten Absendevorgängen: jeder fremde
  Host wurde abgebrochen.
- Die axe-Prüfung des Projekts über 87 Läufe gegen eine eingefrorene Kopie:
  keine Verstöße.

## Nicht getestet, mit Grund

- **Enter und ungültiges Formular auf `/vertrag-widerrufen/` bei 1440 px in
  Chromium.** `locator.focus` lief in eine Zeitüberschreitung; Fehler meines
  Aufbaus. Dieselbe Seite bestand beide Prüfungen bei 390 px und in Firefox und
  WebKit.
- **I-013 auf `/ferienprogramm/` bei 320 px in einem Durchgang.** Drei Ladeversuche
  lieferten ein Dokument ohne Brotkrume, weil `dist/` in dieser Minute neu
  gebaut wurde. Gegen die eingefrorene Kopie bestand die Seite.
- **I-010 in Firefox und WebKit.** Der Knopf wurde nur in Chromium über acht
  Breiten gemessen. Grund: Zeit. Die betreffende CSS-Regel
  (`position:fixed`, `inset-inline-end: max(16px, …)`) enthält nichts, was
  engine-abhängig wäre, aber geprüft ist das nicht.
- **Layoutverschiebung in Firefox und WebKit.** `layout-shift` gibt es dort
  nicht; mit `PerformanceObserver` nicht messbar.
- **Echte Geräte, echte Finger, Bildschirmleser.** Alles hier ist mit
  `elementFromPoint` und echten Mausereignissen gemessen, nicht mit Berührung
  und nicht mit Hilfsmitteln.
- **Die Prüfung anderer Pakete** (Rechtstexte, `_headers`,
  `Permissions-Policy`, entfernte `products.json`). Nicht mein Auftrag; ich habe
  nur festgestellt, dass seit `113e12b` keine der von mir geprüften Dateien
  geändert wurde.

## Was ich dem Auftraggeber raten würde

Von den nachgeprüften Behebungen halten fünf vollständig (I-003, I-013, das
Inhaltsverzeichnis der Rechtstexte, der Einwilligungshaken und der
HRT-Filmknopf), vier zum Teil (I-007, I-010, der Kopieren-Knopf und das CLS von
`/hrt/`), und eine hält nicht: die Kontaktdaten außerhalb von `/kontakt/`. Dazu
ist eine Angabe über die Prüfwerkzeuge weiterhin unzutreffend.

Keine der Lücken ist ein Rückschritt: Nichts, was vorher ging, geht jetzt nicht
mehr. Die Lücken sind unvollständige Einlösungen. In der Reihenfolge, in der ich
sie schließen würde:

1. **P2** — `/ferienprogramm/`, Telefonnummer unter „Lieber kurz anrufen?":
   20 px Trefferhöhe an der Stelle, an der ein Elternteil anruft.
2. **P3** — `/raeume/`, drei Kontaktzeilen mit 28 px: die `min-height` vom `li`
   auf den Verweis verlegen.
3. **P3** — `interaktiv.js`: `try` um `writeText`, damit der synchrone Wurf
   dieselbe Rückfallebene bekommt wie der abgelehnte Promise.
4. **P3** — `axe-pruefen.cjs`: die Fließtext-Ausnahme einengen und prüfen, ob
   überhaupt die Seite geladen wurde.
5. **P3** — Weg nach oben auf den sieben kurzen Seiten ab 1120 px.
6. **P3** — Kopierknopf auf `/cookie-richtlinie-eu/`: 33 px, weil der nächste
   Knopf hereinreicht.
7. **P3** — `/hrt/`: strukturierte Daten und sichtbare Brotkrume in Einklang
   bringen; Breite des Filmknopfes festlegen; toten Brotkrumen-Code entfernen.

Eine letzte Anmerkung zur Arbeitsweise dieses Projekts, die mehr wiegt als jeder
einzelne Befund oben: Drei der Zahlen in diesem Bericht musste ich korrigieren,
nachdem ich sie zuerst falsch gemessen hatte, und zwei Verstöße, die ein Werkzeug
meldete, stammten von einer Fehlerseite statt von der Website. Solange `dist/`
während laufender Messungen neu gebaut wird und kein Werkzeug prüft, ob es die
richtige Seite vor sich hat, ist jede Zahl aus diesem Verzeichnis vorläufig. Wer
hier freigibt, sollte vorher einmal gegen eine eingefrorene Kopie messen.
