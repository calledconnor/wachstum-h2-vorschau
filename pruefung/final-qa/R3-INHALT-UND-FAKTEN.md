# Runde 3 · Inhalt und Fakten

Unabhängige Nachprüfung, 27.12.2026. Geprüft wurde nicht, wie die Seite
aussieht, sondern ob stimmt, was draufsteht.

**Prüfgegenstand.** Die 30 gebauten Seiten in `dist/` (29 × `index.html`
plus `404.html`), ausgeliefert vom Messserver auf `http://127.0.0.1:8097`.

**Wichtiger Hinweis zum Stand.** Während dieser Prüfung wurde `dist/`
von einer anderen Sitzung neu gebaut (Zeitstempel 27.12.2026 17:16:38,
vorher 16:53). Ich habe nach dem Neubau alles noch einmal gemessen. Der
**sichtbare Text ist in beiden Builds zeichengleich** — das habe ich
geprüft, indem ich den Textauszug beider Builds verglichen habe (0 von
30 Seiten verändert). Nur die strukturierten Daten haben sich geändert;
zwei meiner Befunde aus Teil D waren damit schon behoben, bevor ich sie
aufschreiben konnte. Beide stehen unten trotzdem drin, mit Messung
vorher und nachher.

**Methode.** Eigene Werkzeuge im Prüfordner, keine Projektdatei
verändert:

| Skript | Was es tut |
|---|---|
| `text.py` | zieht den sichtbaren Text aller 30 Seiten (ohne `<head>`, Skript, Stil, Kommentare; weiche Trennstriche entfernt) |
| `zahlen.py` | findet jede bedeutungstragende Zahl mit 100 Zeichen Umfeld, in zehn Klassen |
| `beleg.py` | sucht jede Zahl in allen Quellen (`src/data/*.json`, `referenz/nils/*`, `referenz/hrt/*`, `_quelle/*`, `public/assets/shop/*.json`) |
| `doppelt3.py` | alle gemeinsamen Wortblöcke zweier Seiten, nach Abzug von Kopf, Navigation und Fuß |
| `platzhalter.py`, `platzhalter2.py` | 21 Suchmuster für Redaktionsanweisungen, Klammerplatzhalter und Feldbeschriftungen-als-Wert |
| `sichtbar.cjs`, `sicht2.cjs` | Chromium: ist ein Fund für den Leser wirklich sichtbar (Rechteck, `display`, `visibility`, `opacity`, Farbe, Schriftgröße)? |
| `netz.cjs` | welche Hosts die Seite wirklich anfragt, welche Cookies und welcher Speicher wirklich gesetzt werden |
| `seo.cjs` | Titel, Beschreibung, H1, Überschriften, JSON-LD, Anker, interne Links je Seite |

Alle Skripte liegen unter
`/tmp/claude-0/-home-user-wachstum-h2-vorschau/b119f435-1a56-521d-95ba-73cd5a16c167/scratchpad/r3/`.

---

# Teil A · Jede Zahl muss belegt sein

## A-000 · Was `werkzeuge/fakten-pruefen.py` wirklich prüft

Das Werkzeug meldet gegen den aktuellen Build:

```
Faktenpruefung: alle Preise belegt (95 bekannte Werte),
keine neuen Widersprueche (4 geduldet).   EXIT=0
```

Ich habe gelesen, was dahintersteht, und es an einem Beispiel
nachgestellt. **Das grüne Ergebnis trägt weniger, als es aussieht.**

**Lücke 1 — es prüft nur Preise, nicht die übrigen Zahlen.**
`PREIS = re.compile(r'(\d{1,3}(?:\.\d{3})*(?:,\d{1,2})?)\s*€')` findet
nur Zahlen vor einem Euro-Zeichen. Gemessen auf den 30 Seiten: 445
bedeutungstragende Zahlen, davon 98 Preise. **347 Zahlen** — Dauern,
Uhrzeiten, Daten, Altersangaben, Flächen, Stückzahlen, Prozentsätze —
sieht das Werkzeug nie an.

**Lücke 2 — es prüft nur 6 der 30 Seiten.** Die Liste `SEITEN` enthält
`/raeume/`, `/shop/`, `/hrt/`, `/ferienprogramm/`, `/aktuelle-kurse/`
und die Startseite. Die übrigen 24 Seiten kommen in Teil 1 nicht vor.
Gemessen: **16 Preise stehen auf ungeprüften Seiten** — 11 auf
`/defence/`, 3 auf `/zahlungsweisen/`, je 1 auf `/kindertanz-yoga/` und
`/versand__lieferung/`. Der Ausschluss der Rechtsseiten ist im Kopf des
Skripts begründet („dort stehen Beispielbetraege aus Mustertexten") —
genau dort stehen aber die Befunde C-001 und C-004 dieser Runde.

**Lücke 3 — ein Preis gilt als belegt, wenn die Ziffernfolge irgendwo
in irgendeiner Quelle vorkommt.** Die Zahl wird nicht an ihren
Gegenstand gebunden. Ich habe das nachgestellt: in einer Kopie von
`dist/raeume/index.html` habe ich den Stundenpreis des großen
Kursraums von `39 €` auf `1.250 €` gesetzt (Nils' Dozenten-Tagessatz)
und den Tagespreis von `212 €` auf `3.000 €` (der Zielpreis für das
HRT-Unternehmenstraining). Ergebnis des Werkzeugs gegen diese Seite:

```
Faktenpruefung: alle Preise belegt (95 bekannte Werte), ...  EXIT=0
```

Eine Stunde Kursraum für 1.250 € passiert diese Prüfung geräuschlos.

**Lücke 4 — Teil 2 kann nur finden, was schon bekannt ist.** Er sucht
ausschließlich die Zeichenketten, die in `fakten.json` unter
`widerspruch` eingetragen sind. Ein *neuer* Widerspruch ist für ihn
unsichtbar. Alle Widersprüche, die ich unten melde, stehen dort nicht
und wurden darum nicht gefunden.

Die 95 „bekannten Werte" sind deshalb kein Beleg, sondern eine
Zahlenmenge. Ich habe die Preise selbst nachgeschlagen, Zahl für Zahl,
gegen den Gegenstand, zu dem sie gehört.

---

## A-001 · Drei verschiedene Altersangaben für Kindertanz & Kinderyoga

| | |
|---|---|
| Priorität | **P1** |
| Seiten | `/kindertanz-yoga/`, `/ferienprogramm/`, `dist/llms.txt` |
| Browser | Chromium 1280 × 900; der Text ist breitenunabhängig |
| Status | FEHLGESCHLAGEN |

**Nachstellen.** `/kindertanz-yoga/` öffnen, Block „Wann?" lesen. Dann
`/ferienprogramm/`, Angebot „KiYo: Kindertanz und Yoga". Dann
`dist/llms.txt`, Abschnitt „Für Privatpersonen".

**Erwartet** Eine Altersangabe, überall dieselbe.

**Tatsächlich** Drei:

| Fundstelle | Angabe |
|---|---|
| `src/data/ferien.json` (`kiyo.zielgruppe`) | „Kinder von 4 bis 8 Jahren" |
| `/ferienprogramm/` | „Kinder von 4 bis 8 Jahren"; „14:15–15:15 Uhr (4 bis 6 Jahre), 15:30–16:30 Uhr (6 bis 8 Jahre)" |
| `/kindertanz-yoga/` | „Montags (4–6 Jahre) 14:15 & 15:30 Uhr · Mittwochs (6–10 Jahre) 14:15 & 15:30 Uhr" |
| `dist/llms.txt` | „Kreative Bewegung für Kinder von 4 bis 10 Jahren" |

Dazu widersprechen sich die beiden Seiten nicht nur in der Obergrenze
(8 gegen 10), sondern auch darin, **wonach** die Gruppen getrennt sind.
`/ferienprogramm/` trennt nach Uhrzeit: die frühe Stunde für 4 bis 6,
die späte für 6 bis 8 — an beiden Tagen. `/kindertanz-yoga/` trennt
nach Wochentag: montags 4–6, mittwochs 6–10, beide Tage zu beiden
Uhrzeiten. Ein Elternteil mit einem siebenjährigen Kind liest auf der
einen Seite „mittwochs", auf der anderen „15:30 Uhr an beiden Tagen".

**Beleg geprüft.** „Mittwochs (6–10 Jahre)" steht in keiner Quelle:
nicht in `src/data/ferien.json`, nicht in `_quelle/live-texte/`, nicht
in `referenz/nils/`. Volltextsuche über alle Quelldateien: der einzige
Treffer ist die erzeugte Seite selbst
(`src/pages/kindertanz-yoga/index.astro:46`) und ein älterer Build in
`_vorschau/`. Der Trainingsplan in `src/data/trainingsplan.json` nennt
für montags und mittwochs jeweils 14:15 und 15:30 Uhr, ohne Alter.

**Vermutete Ursache** Die Seite wurde von Hand getextet, ohne
`ferien.json` zu lesen; `llms.txt` hat die Obergrenze der Seite (10)
mit der Untergrenze der Daten (4) zusammengezogen.

**Vorschlag** Eine Angabe festlegen und aus `ferien.json` beziehen,
wie es `/ferienprogramm/` schon tut. Welche richtig ist, weiß nur Nils
beziehungsweise Tina Witt. → **braucht Nils**

---

## A-002 · „Gruppengröße max. 10–12 Kinder" ist durch nichts belegt

| | |
|---|---|
| Priorität | **P2** |
| Seite | `/kindertanz-yoga/` |
| Status | FEHLGESCHLAGEN |

**Erwartet** Eine Teilnehmerzahl stammt aus `src/data/`, aus Nils'
Texten oder aus dem Auftrag.

**Tatsächlich** `grep -rn "10–12"` über `src/`, `_quelle/`, `referenz/`
und `public/` findet die Angabe ausschließlich in der erzeugten Seite
(`src/pages/kindertanz-yoga/index.astro:47`) und im alten Build unter
`_vorschau/`. `fakten.json` kennt zum Ferienprogramm nur „kleine
Gruppen, damit jedes Kind drankommt" — ohne Zahl. Die Preisliste nennt
für Kindertanz keine Gruppengröße.

Es ist eine Zusage an Eltern („höchstens 12"), für die es keine Quelle
gibt. Da die Prüfung von Teil A nur Preise kennt (A-000, Lücke 1), ist
sie nie aufgefallen.

**Vorschlag** Bestätigen lassen oder durch „kleine Gruppen" ersetzen,
die Formulierung, die `fakten.json` schon trägt. → **braucht Nils**

---

## A-003 · Das Probetraining ist einmal kostenlos und viermal kostenlos

| | |
|---|---|
| Priorität | **P1** |
| Seiten | `/` und `/defence/` (innerhalb derselben Seite), `/kindertanz-yoga/` |
| Status | FEHLGESCHLAGEN |

**Nachstellen.** Startseite bis zum Abschluss scrollen, dann
`/defence/` ganz lesen.

**Erwartet** Das Angebot lautet überall gleich.

**Tatsächlich**

| Seite | Wortlaut |
|---|---|
| `/` | „Das Probetraining ist kostenlos. Komm vorbei, **schau dir eine Stunde an** und entscheide danach." |
| `/defence/`, Fließtext | „Zum Kennenlernen könnt ihr **viermal kostenlos** mittrainieren." |
| `/defence/`, Kindergruppen | „Kommt gerne **4 ×** zum kostenlosen Probetraining vorbei!" |
| `/defence/`, Erwachsene | „Kommt gerne **4x** zum kostenlosen Probetraining vorbei" |
| `/defence/`, Kennzeile | „**4 × kostenlos** zum Probetraining" |
| `/defence/`, Abschluss-Überschrift | „**Erstes Training** kostenlos testen" — direkt darüber steht „Kommt gerne 4 × …" |
| `/kindertanz-yoga/` | „**Erste Stunde** kostenlos testen" |
| `/shop/` | „Das Probetraining ist kostenlos." (ohne Zahl) |

Auf `/defence/` stehen die Überschrift „Erstes Training kostenlos
testen" und der Satz „Kommt gerne 4 × zum kostenlosen Probetraining
vorbei" **im selben Abschnitt, zwei Zeilen auseinander**.

**Beleg geprüft.** Die „4 ×" stammen wörtlich von Nils:
`_quelle/live-texte/defence.txt:6` („Kommt gerne 4 x zum kostenlosen
Probetraining vorbei!") und `:33`. Die Fassungen „eine Stunde",
„Erstes Training", „Erste Stunde" stehen in **keiner** Quelldatei —
sie sind beim Neubau entstanden und verkleinern Nils' eigenes Angebot
von vier Terminen auf einen.

**Vorschlag** Die neuen Überschriften an Nils' Zahl angleichen. Dass
für Kindertanz eine andere Regel gilt, ist möglich — das muss Nils
sagen. → **braucht Nils** (nur für Kindertanz; der Rest ist belegt)

---

## A-004 · „Konferenzraum 20 m²" — die Preisliste sagt 19 qm, Nils' Entwurf sagt nichts

| | |
|---|---|
| Priorität | **P2** |
| Seite | `/raeume/`, Abschnitt „Wo welcher Raum liegt" |
| Status | FEHLGESCHLAGEN |

**Nachstellen.** `/raeume/` öffnen, zum Hausmodell scrollen, Zeile
„Obergeschoss · Konferenzraum" lesen. Gemessen über die DOM-Zeilen des
Abschnitts (Chromium 1280 × 900): „Obergeschoss Konferenzraum 20 m²
ab 45 €".

**Erwartet** Die Fläche stammt aus einer Quelle.

**Tatsächlich** Drei Angaben, keine davon deckt die Seite:

| Quelle | Fläche Konferenzraum |
|---|---|
| `src/data/raeume.json` (`flaeche_m2`) | 20.0 |
| `referenz/nils/preisliste-2026-12-11.txt` | „Konferenzraum OG / **19qm**" |
| `referenz/nils/vermietung.html` (Nils' Entwurf) | keine Flächenangabe für diesen Raum |

`raeume.json` sagt selbst: „Groessenangaben stehen nur dort, wo der
Entwurf sie selbst nennt (OFFEN E-12)" — der Entwurf nennt sie hier
nicht. Die 20,0 sind also im Datensatz gesetzt worden, ohne Quelle, und
stehen gegen die 19 qm der Preisliste, für die `raeume.json` zugleich
die Regel „Bei Abweichung gilt die Preisliste (OFFEN E-11)" notiert.

Zum Vergleich: alle anderen Flächen auf der Seite sind sauber belegt —
66 m² (Entwurf **und** Preisliste), 28 m² (Preisliste „Seminarraum OG /
28qm"), 14 m² Coachingraum (Entwurf „ca. 14 m²", Preisliste „Podcast
Studio OG 14qm"), 14 m² Lagerraum (Entwurf), 16 m² Küche (Preisliste),
22,45 m² Baumhaus (Entwurf).

**Vermutete Ursache** Die Fläche wurde für das Gebäudemodell gebraucht
und auf einen runden Wert gesetzt, als die Preisliste noch nicht vorlag.

**Vorschlag** Entweder 19 m² gemäß Preisliste oder die Fläche für
diesen einen Raum weglassen, wie es bei den Räumen ohne Angabe schon
geschieht. → **braucht Nils**

---

## A-005 · „6 Räume auf drei Etagen" steht neben einem Haus mit sieben Räumen

| | |
|---|---|
| Priorität | **P2** |
| Seite | `/raeume/` |
| Browser | Chromium 1280 × 900 |
| Status | FEHLGESCHLAGEN |

**Nachstellen.** `/raeume/` öffnen. Die Kennzeile unter dem Hausmodell
lesen, dann die Liste „Wo welcher Raum liegt" durchzählen.

**Erwartet** Die Zahl in der Kennzeile stimmt mit dem, was daneben zu
sehen ist.

**Tatsächlich** Gemessen über die DOM-Zeilen des Abschnitts:

```
Kennzeile:  "6 Räume"  (ein Treffer)
Liste:      7 Zeilen
  Erdgeschoss  Großer Kurs- und Bewegungsraum   66 m²     ab 39 €
  Erdgeschoss  Lagerraum                        14 m²     auf Anfrage
  Obergeschoss Kleiner Kursraum                 28 m²     ab 25 €
  Obergeschoss Konferenzraum                    20 m²     ab 45 €
  Obergeschoss Küche im Obergeschoss            16 m²     ab 50 €
  Obergeschoss Coachingraum                     14 m²     ab 50 €
  Dachgeschoss Das „Baumhaus" unterm Dach       22,45 m²  auf Anfrage
```

Auch die Bildbeschreibung des Hausmodells zählt sieben: „Im Erdgeschoss
der große Kurs- und Bewegungsraum … und der Lagerraum. Im Obergeschoss
der kleine Kursraum, der Konferenzraum, **die Küche** und der
Coachingraum. Im Dachgeschoss das Baumhaus."

**Vermutete Ursache** In `raeume.json` steht die Küche unter `dazu`,
nicht unter `raeume`; die Kennzeile zählt `hauptraum` + `raeume` = 6,
das Hausmodell zeichnet alles, was eine `lage` hat, also 7. Die Küche
ist laut eigener Beschreibung „einzeln buchbar" — für den Leser also
ein Raum.

**Vorschlag** Entweder „7 Räume" oder „6 Räume plus Küche". Beides ist
eine Entscheidung über die Darstellung, keine Rechen­frage. → behebbar
ohne Nils, sobald jemand entscheidet, was gezählt wird.

---

## A-006 · „Wir melden uns in der Regel innerhalb von 1–2 Werktagen"

| | |
|---|---|
| Priorität | **P2** |
| Seite | `/kontakt/` (zweimal: Infoblock und Formular-Rückmeldung) |
| Status | FEHLGESCHLAGEN |

**Erwartet** Eine Reaktionszusage stammt aus einer Quelle.

**Tatsächlich** Die Angabe steht ausschließlich in
`src/pages/kontakt/index.astro:72` und `:153`. Keine Fundstelle in
`src/data/`, `_quelle/live-texte/kontakt.txt`, `referenz/nils/` oder im
Auftrag. Es ist eine Zusage an jeden, der das Formular absendet.

**Vorschlag** Bestätigen lassen oder auf „wir melden uns" kürzen.
→ **braucht Nils**

---

## A-007 · Coaching kostet 70 €, in Präsenz aber 90 €

| | |
|---|---|
| Priorität | **P1** |
| Seite | `/coaching/` |
| Status | WIDERSPRÜCHLICH |

**Tatsächlich** Die Seite sagt: „70,– € je Sitzung, in der Regel
45 Minuten", ohne Unterscheidung.

| Quelle | Angabe |
|---|---|
| `_quelle/live-texte/coaching.txt:10` | „Eine Sitzung dauert i.d.R. 45 Minuten und kostet 70,- €." |
| `referenz/nils/preisliste-2026-12-11.txt` | „Coaching Eltern / Kind · Privatpersonen · **Telefon** · 45 Minuten **70,00 €**" |
| dieselbe Preisliste | „Coaching Eltern / Kind · Privatpersonen · **Präsenz** · 45 Minuten **90,00 €**" |

Die 70 € sind durch den Live-Text belegt, aber die neuere Preisliste
(Stand 11.12.2026) kennt sie nur für das Telefonat. Wer nach dem Lesen
der Seite einen Präsenztermin bucht, erwartet 70 € und zahlt 90 €.
`fakten-pruefen.py` sieht `/coaching/` nicht an (A-000, Lücke 2), und
selbst wenn, wäre 70,00 „belegt", weil die Ziffernfolge in der
Preisliste steht (Lücke 3).

**Vorschlag** Beide Sätze nennen, wie es `/raeume/` bei den Räumen tut.
→ **braucht Nils**

---

## A-008 · Der HRT-Tagessatz steht in drei Höhen in Nils' eigenen Unterlagen

| | |
|---|---|
| Priorität | **P2** |
| Seite | `/hrt/` |
| Status | WIDERSPRÜCHLICH — zwischen zwei Quellen, nicht auf der Seite |

**Tatsächlich** Die Seite nennt „1.800 € pro Seminartag, zzgl. USt."
Das ist durch `referenz/hrt/HRT-Landingpage.html` wörtlich belegt
(„1.800 € pro Seminartag, zzgl. USt., falls anfallend"). Die Preisliste
vom 11.12.2026 kennt diesen Satz nicht und nennt stattdessen:

| Posten der Preisliste | Betrag |
|---|---|
| Dozent Mindestsatz · Firmen/Behörden · **Tagessatz** | 1.250,00 € |
| HRT Unternehmenstraining · ganztägig · 8 Std. | 3.000,00 € („Zielpreis; Standardtagessatz bisher 1.250 €") |
| Seite `/hrt/` | **1.800 €** pro Seminartag |

Dasselbe gilt für die übrigen HRT-Preise der Seite: 590 € Teamlizenz,
225 € und 125 € pro Person, 990 € je Vertiefungsmodul, 12 Plätze,
„ab 8 Anmeldungen" — alle stehen wörtlich in der HRT-Landingpage, aber
**keiner** steht in der Preisliste, die ihrerseits ein ganz anderes
HRT-Preissystem führt (120 / 180 / 550 / 825 / 660 / 990 / 349 € je
Person und Modulzahl).

Eine Falle für das vorhandene Werkzeug: Die Seite verwendet 990 € für
„ein Vertiefungsmodul, 3 Stunden, Team". Die Preisliste führt 990,00 €
für „HRT Complete Intensiv (einzeln), 1 Person, 6 Module, 90 Minuten".
Dieselbe Ziffernfolge, völlig anderer Gegenstand — und darum von
`fakten-pruefen.py` als „belegt" verbucht.

**Vorschlag** Klären, ob die HRT-Landingpage oder die Preisliste gilt.
Solange das offen ist, steht auf der Seite ein Tagessatz, den die
jüngere Preisliste nicht kennt. → **braucht Nils**

---

## A-009 · HRT heißt auf der Seite anders als in der Preisliste

| | |
|---|---|
| Priorität | **P3** |
| Seiten | alle 30 (Navigation), besonders `/hrt/` |
| Status | WIDERSPRÜCHLICH — zwischen zwei Quellen |

Die Seite löst HRT durchgängig als **„Handlungsorientiertes
Ressourcentraining"** auf — in der Navigation jeder Seite, im Titel von
`/hrt/`, in den HRT-Anrissen auf `/gewaltpraevention/`,
`/deeskalation-amt/` und `/teamberatung/`. Das ist durch
`referenz/hrt/HRT-Landingpage.html` belegt.

`referenz/nils/preisliste-2026-12-11.txt` überschreibt denselben
Abschnitt mit **„HRT – Human Resource Training"**.

Kein Fehler der Seite, aber eine Stelle, an der zwei Unterlagen von
Nils auseinandergehen, und der Name steht auf jeder Seite.
→ **braucht Nils**

---

## A-010 · Der Erwachsenenbeitrag steigt laut Preisliste 2027

| | |
|---|---|
| Priorität | **P2** |
| Seite | `/defence/` |
| Status | braucht Nils |

Die Seite nennt zweimal „49 € / Monat zzgl. 25 € Jahresbeitrag". Beides
ist durch die Preisliste belegt („Defence Erwachsene · 49,00 € ·
Jahresbeitrag 25,00 €"). Dieselbe Zeile trägt aber den Zusatz
**„ab 2027 : 69-79€"**.

Die Seite geht Ende Dezember 2026 live. Wenn der neue Beitrag zum
1.1.2027 gilt, steht der alte Preis ab dem ersten Tag falsch da — bei
einem Mitgliedsbeitrag, der monatlich abgebucht wird.
`/raeume/` und `/shop/` haben dieses Problem nicht; nur hier steht eine
Preisänderung mit Datum in der Quelle.

**Vorschlag** Vor der Freigabe klären, ab wann 69–79 € gelten.
→ **braucht Nils**

---

## A-011 · Sechs Ferienpreise, die die Daten selbst „nirgends belegt" nennen, werden als maschinenlesbares Angebot veröffentlicht

| | |
|---|---|
| Priorität | **P1** |
| Seite | `/ferienprogramm/` |
| Status | FEHLGESCHLAGEN |

**Nachstellen.** `/ferienprogramm/` laden, die `application/ld+json`-
Blöcke auslesen (`seo.cjs`).

**Tatsächlich** Die Seite trägt eine `ItemList` mit acht `Course`-
Einträgen. Jeder hat ein `Offer` mit Preis und
`availability: https://schema.org/InStock`:

| Angebot | Preis im Angebot | Was `src/data/ferien.json` dazu sagt |
|---|---|---|
| KiYo: Kindertanz und Yoga | 35 € pro Monat | belegt (Preisliste: Kindertanz 35,00 €) |
| Mitschnacken durch Fremde | 9 € pro Person | „sind aber nirgends belegt (OFFEN E-17)" |
| Muay Thai | 10 € je Termin | „Die 10 € je Termin sind nicht belegt (OFFEN E-17)" |
| Selbstschutz für Frauen und Mädchen | 49 € pro Teilnehmerin | belegt (Preisliste: Frauen-SV 49,00 € pro TN) |
| Klangschalen | 15 € pro Teilnehmer | „15 € als Einzelpreis ist plausibel, steht aber nirgends (OFFEN E-17)" |
| Selbstschutz für Senioren | 49 € pro Person | Preisliste: „Noch in Planung" ohne Preis (OFFEN E-17) |
| Elternworkshops | 25 € pro Person | „passt rechnerisch dazu, steht so aber nirgends (OFFEN E-17)" |
| Waldbaden | 49 € pro Person | „Waldbaden steht in keiner Preisliste" (OFFEN E-17) |

**Sechs von acht Preisen** sind nach dem Urteil der Projektdaten selbst
unbelegt. Im sichtbaren Text stehen sie als Preis; in den
strukturierten Daten stehen sie zusätzlich als `Offer` mit
`InStock` — also als buchbares Angebot zu diesem Preis, auslesbar von
Suchmaschinen.

Dazu kommt ein Widerspruch innerhalb derselben Seite: Zu beiden
Ferienzeiten steht im Fließtext „Welche Angebote in dieser Zeit laufen,
legen wir fest, **sobald die Trainerplanung steht**." Die
strukturierten Daten derselben Seite melden für alle acht Angebote
`InStock`.

**Vorschlag** Solange E-17 offen ist, entweder die `Offer`-Blöcke für
die sechs unbelegten Angebote weglassen oder `availability` auf
`PreOrder`/`LimitedAvailability` setzen — und den Vorbehalt aus dem
Fließtext auch in die Daten tragen. Die Preise selbst:
→ **braucht Nils** (OFFEN E-17, steht dort schon)

---

## Tabelle · Zahlen, die ich nicht belegen konnte

Nur Zahlen, für die ich in `src/data/*.json`, `referenz/nils/*`,
`referenz/hrt/*`, `_quelle/*` und `public/assets/shop/*` **keine**
gegenstandsgebundene Quelle gefunden habe. Preise der Rechtsseiten
stehen in Teil C.

| # | Seite | Fundstelle (Umfeld) | Angabe | Befund |
|---|---|---|---|---|
| 1 | `/kindertanz-yoga/` | „Wann? Mittwochs (…)" | **6–10 Jahre** | unbelegt **und** widersprüchlich: `ferien.json` sagt 4–8 Jahre (A-001) |
| 2 | `/kindertanz-yoga/` | „Wann? Montags (…)" | Trennung **nach Wochentag** | widersprüchlich: `ferien.json` trennt nach Uhrzeit (A-001) |
| 3 | `dist/llms.txt` | „Kindertanz & Kinderyoga" | **4 bis 10 Jahren** | unbelegt, dritte Fassung (A-001) |
| 4 | `/kindertanz-yoga/` | „Gruppengröße" | **max. 10–12 Kinder** | unbelegt (A-002) |
| 5 | `/` | „Das Probetraining ist kostenlos" | **eine Stunde** | unbelegt, widerspricht Nils' „4 ×" (A-003) |
| 6 | `/defence/` | Abschluss-Überschrift | **Erstes Training** | unbelegt, widerspricht dem Absatz darunter (A-003) |
| 7 | `/kindertanz-yoga/` | Abschluss | **Erste Stunde** | unbelegt (A-003) |
| 8 | `/raeume/` | „Wo welcher Raum liegt" | Konferenzraum **20 m²** | unbelegt; Preisliste sagt 19 qm (A-004) |
| 9 | `/raeume/` | Kennzeile am Hausmodell | **6 Räume** | widerspricht den 7 Räumen daneben (A-005) |
| 10 | `/kontakt/` | Infoblock und Formular | **1–2 Werktagen** | unbelegt, zweimal (A-006) |
| 11 | `/coaching/` | Preiszeile | **70,– €** ohne Zusatz | belegt (Live-Text), aber Preisliste: 70 € nur Telefon, 90 € Präsenz (A-007) |
| 12 | `/hrt/` | Vergleichstabelle und Tagesseminar | **1.800 € pro Tag** | belegt durch HRT-Landingpage, nicht durch die Preisliste (1.250 € / 3.000 €) (A-008) |
| 13 | `/hrt/` | Vertiefungsmodul | **990 €** | Ziffernfolge in der Preisliste, aber zu einem anderen Produkt (A-008) |
| 14 | `/defence/` | Erwachsene, zweimal | **49 € / Monat** | belegt für 2026; Preisliste: „ab 2027 : 69-79€" (A-010) |
| 15 | `/ferienprogramm/` | 6 Angebote, Text **und** `Offer` | **9 / 10 / 15 / 49 / 25 / 49 €** | von `ferien.json` selbst als unbelegt markiert (A-011) |
| 16 | `/selfness/` | Einstieg und Fließtext | „**Die WHO hat Stress im Beruf zu einer der größten Gefahren des 21. Jahrhunderts erklärt**" | wörtlich aus `_quelle/live-texte/selfness.txt:7`, also Nils' Text — aber ohne Fundstelle bei der WHO. Keine Zahl, aber eine überprüfbare Zuschreibung an Dritte. **braucht Nils** |

### Belegt und nachgerechnet (Auswahl)

Diese Zahlen habe ich gegen ihren Gegenstand geprüft und bestätigt:

- **Raumpreise `/raeume/`** — alle 18 Beträge gegen die Preisliste
  11.12.2026 und `referenz/nils/vermietung.html`: 39 / 60 / 85 / 212 €
  (großer Kursraum), 25 / 80 / 100 € (kleiner Kursraum), 45 / 65 / 120 €
  und „zwei Tage 180 €" (Konferenzraum), 50 / 80 € (Coachingraum),
  50 / 100 / 25 € (Küche), 390 € (Event-Areal), 100 € (Sonder­ver­an­stal­tung),
  20 € Reinigung, 70 / 19 / 35 / 25 € (Stellplätze). **Kein Abweichler.**
- **Shoppreise `/shop/`** — alle 18 bestellbaren Artikel gegen
  `src/data/shop.json`; die Starterpakete 29,00 / 41,00 / 72,99 € gegen
  `referenz/nils/shop-entwurf.html`. Der Faustschoner steht mit 11,99 €
  (Live) statt 12,00 € (Entwurf) da — das ist die in `shop.json`
  dokumentierte Entscheidung, nicht ein Fehler.
- **„18 Artikel sind im Shop bestellbar"** — im DOM nachgezählt:
  34 Produktlinks auf `shop.wachstum-hoch-zwei.de`, **18 verschiedene
  Produkte**. Stimmt genau, auch gegen `numberOfItems: 18` in den
  strukturierten Daten.
- **Versand 6,90 €** — `shop.json`, und auf `/shop/` und
  `/versand__lieferung/` gleich hoch (die Darstellung dort ist ein
  eigener Befund, C-004).
- **„ca. 10 Werktage" Lieferzeit** — `shop.json` und Nils' Shop-Entwurf.
- **Defence-Beiträge** — 32 € (1. Kind), 25 € Jahresbeitrag, 49 €
  (Erwachsene), 38 € (Frauen Punch & Kick), 35 € (Muay Thai Kids):
  alle in der Preisliste, jeweils zum richtigen Angebot.
- **„8 Trainingsorte rund um Büdelsdorf"** — aus
  `trainingsplan.json` nachgezählt: Büdelsdorf, Fockbek, Westerrönfeld,
  Osterrönfeld, Schacht-Audorf, Selk, Rendsburg, Owschlag = 8. Stimmt.
- **„26 Trainingszeiten pro Woche"** — nachgezählt: Mo 6, Di 5, Mi 4,
  Do 7, Fr 4 = 26. Stimmt.
- **„An acht Orten" / „Fünf Gruppen, acht Orte"** (`/defence/`) —
  stimmt; die „drei Defence-Gruppen" weiter unten sind Minis, Maxis und
  Erwachsene, also etwas anderes als die fünf Angebotsgruppen. Kein
  Widerspruch, nur dicht beieinander.
- **„8 Angebote" Ferienprogramm** — `ferien.json` hat acht; die Seite
  zählt „3 Angebote" (Kinder) + „5 Angebote" (Erwachsene) = 8. Stimmt.
- **„Unsere vier Bereiche"** (`/`) — vier aufgeführt (defence, selfness,
  next level, coaching), belegt durch `_quelle/live-texte/home.txt:66`.
  Die in `fakten.json` als F-2 notierte Fassung „fünf Bereiche" steht
  auf keiner gebauten Seite mehr.
- **Chronik 2001 / 2023 / heute** (`/`, `/ueber-uns/`) — `fakten.json`.
- **Lebensläufe `/ueber-uns/`** — 25 Jahre, 2001, über 10 Jahre, 2015,
  2022, über 20 Jahre, 2009: wörtlich aus `src/data/team.json`, das
  seinerseits die Live-Startseite zitiert.
- **HRT-Modulzahlen und -dauern** — sechs Module à rund 20 Minuten,
  Vertiefung 3 Stunden/180 Minuten, Tagesseminar 9 bis 16 Uhr, bis rund
  20 Personen, höchstens 12 Plätze, ab 8 Anmeldungen: alle wörtlich in
  `referenz/hrt/HRT-Landingpage.html`.
- **Ferientermine** 30.03.–09.04.2027 und 03.07.–14.08.2027 —
  `ferien.json`, und auf `/ferienprogramm/` dreimal gleich (Zeitband,
  Übersicht, Saisonblock).
- **Trainingszeiten auf `/defence/` und `/selfness/`** — alle 26
  Einträge Zeile für Zeile gegen `trainingsplan.json`: identisch.
- **`/aktuelle-kurse/`** „4 Module zu je 2,5 Tagen / 80
  Unterrichtseinheiten" — `_quelle/live-texte/aktuelle-kurse.txt:22`.
  „15 € / Teilnehmende, 15:00–16:30 Uhr" — `ferien.json`, Klangschalen.
- **`/nextlevel/`** „Kinder ab sechs Jahren" —
  `_quelle/live-texte/nextlevel.txt:31`.
- **`/sozialkompetenz/` und `/wh2-selfness-b2b/`** „5 Module zu je
  90 Minuten … weitere 5 Module" — Live-Text, auf beiden Seiten gleich
  (zur Dopplung siehe B-001).
- **Anschrift, Telefon, Mobil, E-Mail** — auf allen 30 Seiten gleich
  und gleich `src/data/kontakt.json`. Einzige Ausnahme:
  `/cookie-richtlinie-eu/`, siehe C-006.
- **Die vier geduldeten Stellen** aus `fakten.json` („über 20 Jahre",
  „25 Jahren Berufserfahrung", „seit über 25 Jahren") stehen
  unverändert auf `/`, `/ueber-uns/` (zweimal) und `/hrt/`. Das ist der
  dokumentierte Stand zu OFFEN F-1, kein neuer Befund.

---

# Teil B · Dieselbe Sache, zweimal gesagt

Gemessen auf dem **Inhaltsbereich** jeder Seite: Kopf, Navigation und
Fuß sind abgeschnitten (Schnitt an der Brotkrume „Start …" und am
ersten Satz der Fußzeile). Ohne diesen Schnitt misst man vor allem die
892 Zeichen Navigation, die auf allen 30 Seiten gleich sind — das ist
kein Befund, sondern eine Navigation.

| Zeichen doppelt | Anteil der kürzeren Seite | Seitenpaar | Blöcke ≥ 10 Wörter |
|---|---|---|---|
| 2811 | 67,1 % | `/widerruf/` ↔ `/widerruf_fuer_digitale_inhalte/` | 4 |
| **1932** | **52,6 %** | `/defence/` ↔ `/selfness/` | 1 |
| 933 | 18,1 % | `/nextlevel/` ↔ `/ueber-uns/` | 1 |
| **672** | **49,4 %** | `/sozialkompetenz/` ↔ `/wh2-selfness-b2b/` | 3 |
| 364 | 7,5 % | `/` ↔ `/nextlevel/` | 1 |
| 275 | 25,0 % | `/coaching/` ↔ `/teamberatung/` | 3 |
| 257 | 28,2 % | `/allgemeine_geschaeftsbedingungen/` ↔ `/impressum/` | 1 |
| 191 | 11,0 % | `/deeskalation-amt/` ↔ `/gewaltpraevention/` | 1 |
| 182 | 16,5 % | `/gewaltpraevention/` ↔ `/teamberatung/` | 1 |
| 182 | 16,5 % | `/deeskalation-amt/` ↔ `/teamberatung/` | 1 |
| 162 | 42,6 % | `/kontakt/` ↔ `/vertrag-widerrufen/` | 1 |
| 160 | 11,4 % | drei Paare um `/kontakt/`, `/raeume/`, `/ferienprogramm/` | 1 |
| 158 | 6,4 % | drei Paare um `/`, `/coaching/`, `/aktuelle-kurse/` | 1 |

## B-001 · `/wh2-selfness-b2b/` ↔ `/sozialkompetenz/` — der Befund aus Runde 1 **bestätigt sich**

| | |
|---|---|
| Priorität | **P2** |
| Status | BESTÄTIGT, mein Wert liegt etwas höher |

Runde 1 (`DESKTOP-AUDIT.md`, D-002) meldete „53,2 % Übereinstimmung"
und „ein 365 Zeichen langer identischer Block". **Beides trifft zu**,
auch wenn ich mit meinem Verfahren leicht andere Zahlen bekomme:

| Maß | Runde 1 | meine Messung |
|---|---|---|
| Übereinstimmung | 53,2 % | 48,2 % (Überdeckung der 8-Wort-Folgen, bezogen auf die kürzere Seite) bzw. 49,4 % der Zeichen der kürzeren Seite |
| längster identischer Block | 365 Zeichen | **415 Zeichen** (57 Wörter) |

Der längste Block, wörtlich:

> „Die Sozialen Kompetenz-Trainings beinhalten jeweils 5 Module zu je
> 90 Minuten als Basiskurs und weitere 5 Module als optionaler
> Aufbaukurs. Das jeweilige Konzept für Ihren Fachbereich erhalten Sie
> auf Anfrage unter info@wachstum-h2.de „Henrik hat eine inklusive und
> unterstützende Lernumgebung erzeugt. Vielen Dank für dein Engagement
> und die Flexibilität dich an die Bedürfnisse der TN anzupassen."
> Sabine Bsdurrek"

Bis zur E-Mail-Adresse sind es 234 Zeichen; die 365 aus Runde 1 liegen
dazwischen, 415 misst der volle Block samt Zitat. Der Befund ist also
eher größer als gemeldet, nicht kleiner.

Dazu kommen zwei weitere zusammenhängende Blöcke, die Runde 1 nicht
beziffert hat:

- 141 Zeichen: „Die Frage wie die Teilnehmenden ihre Wut ausleben
  können ohne anderen oder sich selbst zu schaden steht in den
  AGT-Kursen besonders im Fokus."
- 116 Zeichen: „In den Selbstbehauptungskursen liegt der Fokus auf
  Übungen um eigene Grenzen zu setzen und dies in Rollenspielen und …"

sowie fünf kürzere Übereinstimmungen, darunter beide Male derselbe
Tippfehler „elemantare Säule".

Die kürzere Seite hat 1360 Zeichen Inhalt. Rund die Hälfte davon steht
wörtlich auf `/sozialkompetenz/`. **Verschärfend:** `/wh2-selfness-b2b/`
ist von keiner anderen Seite verlinkt (D-001), steht aber in der
Sitemap. Damit wird derselbe Text zweimal zur Indexierung angeboten,
und eine der beiden Fassungen kann niemand finden, der nicht die
Sitemap liest.

**Vorschlag** Die Entscheidung aus Runde 1 steht weiter an:
verschmelzen, weiterleiten oder entfernen. → **braucht Nils**

## B-002 · Der ganze Wochenplan steht zweimal

| | |
|---|---|
| Priorität | **P2** |
| Seiten | `/defence/` und `/selfness/` |
| Status | FEHLGESCHLAGEN |

**Gemessen** Ein einziger zusammenhängender Block von **1932 Zeichen**
(281 Wörter) steht auf beiden Seiten wörtlich: der komplette
Trainingsplan, von „Montag Neu Kreativer Kindertanz …" bis
„… Dorfgemeinschaftshaus 17:00 – 18:00 Uhr". Das sind **52,6 % des
Inhalts von `/selfness/`** (3671 Zeichen).

Beide Seiten tragen dazu dieselbe Überschrift „Wann und wo trainieren
wir?" — die zugleich die H1 von `/aktuelle-kurse/` ist (siehe D-004).

Inhaltlich passt der Plan auf `/selfness/` nur zum kleinsten Teil:
von 26 Einträgen gehören **vier** zu selfness (Kindertanz & Kinderyoga),
die übrigen 22 sind Defence- und Muay-Thai-Zeiten.

**Beleg** Der doppelte Plan spiegelt die Live-Seite:
`_quelle/live-texte/defence.txt` und `_quelle/live-texte/selfness.txt`
enthalten beide den vollen Plan. Es ist also kein neuer Fehler, aber
ein übernommener.

**Vorschlag** Auf `/selfness/` nur die vier selfness-Zeiten zeigen und
für den Rest auf `/defence/` verweisen; oder den Plan an einer Stelle
führen und von beiden Seiten dorthin verlinken.

## B-003 · Die beiden Einrichtungs-Stimmen stehen auf drei Seiten

| | |
|---|---|
| Priorität | **P3** |
| Seiten | `/`, `/nextlevel/`, `/ueber-uns/` |

Das IBAF-Zitat (364 Zeichen samt Namen und Einrichtung) steht auf allen
drei Seiten wörtlich. Auf `/nextlevel/` und `/ueber-uns/` folgt
zusätzlich das Brücke-Flensburg-Zitat; zusammen 933 Zeichen
identischer Block. Das ist **18,1 % des Inhalts von `/ueber-uns/`**.

Quelle ist `src/data/team.json` — die Zitate sind also einmal gepflegt
und dreimal ausgegeben, was technisch sauber ist. Für eine Suchmaschine
bleibt es derselbe Absatz an drei Adressen.

**Vorschlag** Auf zwei Seiten kürzen oder je Seite ein anderes Zitat
zeigen; `team.json` hat drei.

## B-004 · Der HRT-Anriss steht wortgleich auf drei Seiten

| | |
|---|---|
| Priorität | **P3** |
| Seiten | `/gewaltpraevention/`, `/deeskalation-amt/`, `/teamberatung/` |

182 bis 191 Zeichen, wörtlich: „Neu: HRT – Handlungsorientiertes
Ressourcentraining . Sechs Module für sichere Gespräche, als Videokurs
für Ihr Team, als Tagesseminar vor Ort oder als offenes Seminar in
Büdelsdorf."

Das ist ein bewusster Querverweis und darum der harmloseste Fall in
dieser Liste. Auf `/teamberatung/` macht er aber **16,5 %** des
Inhalts aus, weil die Seite nur 1100 Zeichen hat.

## B-005 · `/widerruf_fuer_digitale_inhalte/` besteht zu zwei Dritteln aus `/widerruf/`

| | |
|---|---|
| Priorität | **P3** (inhaltlich), siehe aber C-003 |

2811 von 4188 Zeichen (**67,1 %**) stehen wörtlich auch auf
`/widerruf/`, darunter ein Block von 1458 Zeichen („Um Ihr
Widerrufsrecht auszuüben …" bis „… keine Entgelte berechnet") und das
Muster-Widerrufsformular mit 742 Zeichen.

Dass eine Widerrufsbelehrung je Vertragsart ausgegeben wird, ist
normal — `RECHTSSEITEN.md` hat das für die vier Varianten **innerhalb**
von `/widerruf/` schon richtig eingeordnet. Hier geht es um die
Dopplung zwischen zwei Seiten, von denen eine (`.../digitale_inhalte/`)
von nirgends verlinkt ist (D-001). Ein Rechtstext muss vollständig
dastehen; das ist keine Nachlässigkeit. Ich melde es nur der
Vollständigkeit halber und schlage **keine** Kürzung vor.

## B-006 · Weitere Dopplungen, der Reihe nach

| Zeichen | Seiten | Text |
|---|---|---|
| 138 | `/nextlevel/`, `/teamberatung/` | „Mit unseren systemischen Teamberatungen, als Alternative zur klassischen Supervision, suchen wir gemeinsam nach lösungsorientierten Ideen." |
| 275 (3 Blöcke) | `/coaching/`, `/teamberatung/` | der komplette Teamberatungs-Absatz steht auf `/coaching/` ein zweites Mal — 25 % des Inhalts von `/teamberatung/` |
| 162 | `/kontakt/`, `/vertrag-widerrufen/` | „Öffnet sich nichts, schreib direkt an … Wie wir mit deinen Angaben umgehen, steht in der Datenschutzerklärung." — 42,6 % des Inhalts von `/vertrag-widerrufen/`, das nur 380 Zeichen hat |
| 160 | `/kontakt/`, `/raeume/`, `/ferienprogramm/` | „Der Knopf öffnet dein Mailprogramm mit der fertigen Nachricht. …" |
| 158 | `/`, `/coaching/`, `/aktuelle-kurse/` | dieselbe Bildbeschreibung dreimal: „Ein Baum in einem Topf, dessen Krone die Form eines Kopfes hat. Aus der Krone steigen Schmetterlinge auf …" — dreimal dasselbe Bild mit demselben Alternativtext |
| 131 | `/gewaltpraevention/`, `/ueber-uns/` | „… und bieten unsere Präsenzangebote in ganz Schleswig-Holstein und auch über die Landesgrenze hinaus an." |
| 127 | `/deeskalation-amt/`, `/hrt/` | das Zitat des Amtes Mittelholstein |
| 257 | `/impressum/`, `/allgemeine_geschaeftsbedingungen/` | der Absatz zur Universalschlichtungsstelle. Hier ist die Dopplung **richtig**: beide Texte brauchen ihn. Kein Befund. |

Die Formular-Hinweise (160 und 162 Zeichen) sind Bedienhinweise an
gleichartigen Formularen; ich halte sie für vertretbar und nenne sie
nur, weil sie auf den kurzen Seiten einen großen Anteil ausmachen.

---

# Teil C · Die Rechtstexte

Ich bin kein Jurist. Ich habe nichts formuliert und nichts ergänzt. Was
folgt, ist eine Liste von Stellen, die fehlen, sich widersprechen oder
sichtbar aus einer Vorlage stammen — zum Vorlegen beim Anwalt.

Jeder Fund unten ist im Browser auf **Sichtbarkeit** geprüft: Rechteck,
`display`, `visibility`, `opacity`, Farbe und Schriftgröße. Keiner ist
versteckt; alle stehen in der Textfarbe `rgb(20, 20, 20)` bei 17 px —
also genauso wie der Rechtstext selbst.

## C-001 · `/zahlungsweisen/` nennt die Bankverbindung eines Demoshops

| | |
|---|---|
| Priorität | **P0** |
| Seite | `/zahlungsweisen/` |
| Browser | Chromium 1280 × 900 |
| Status | FEHLGESCHLAGEN — **neu, in Runde 1 nicht erfasst** |

**Nachstellen.** `/zahlungsweisen/` öffnen, bis „Vorkasse" scrollen
(gemessen: y = 1347 px).

**Erwartet** Wenn eine Seite zur Vorkasse auffordert, steht dort das
Konto des Unternehmens.

**Tatsächlich**, wörtlich und sichtbar:

> **Vorkasse** Kostenloser Versand innerhalb Deutschlands (Außer
> Express-Versand) Bitte überweisen Sie den Gesamtbetrag Ihrer
> Bestellung auf unser Konto:
> Kontoinhaber: **Demoshop GmbH & Co.KG**
> Kontonummer: **10000000**
> BLZ: **222 22 222**
> Kreditinstitut: **Bank Demostadt**
> SWIFT: **DELE944834**
> IBAN: **DE12345678910111213**

und darunter (y = 1626 px):

> **Barzahlung** Bestellen Sie online und holen Sie Ihre Bestellung bei
> uns im Laden einfach ab: **Demoshop, Demostraße 13, 12345
> Musterstadt, Deutschland** Mo – Fr 8:30 – 13:00, 14:30 – 18:00 ·
> Sa 9:00 – 13:00

Das ist nicht nur ein Platzhalter. Es ist eine **Zahlungsaufforderung
auf ein Konto, das es nicht gibt**, und eine Abholadresse in einer
Stadt, die es nicht gibt, mit Öffnungszeiten, die nirgends sonst auf
der Seite stehen (die Akademie nennt keine Öffnungszeiten). Wer dem
folgt, überweist ins Leere oder fährt irgendwohin.

Die IBAN `DE12345678910111213` hat 21 Zeichen; eine deutsche IBAN hat
22. Sie ist also nicht einmal formal gültig — was den Schaden
begrenzt, aber nichts daran ändert, dass die Seite zur Vorkasse auf sie
auffordert.

**Vermutete Ursache** Der Seiteninhalt stammt unverändert aus der
Beispielseite eines Shop-Systems.

**Vorschlag** Abschnitte „Vorkasse" und „Barzahlung" entfernen oder
mit den echten Angaben füllen. Zugleich klären, welche der sieben
genannten Zahlungsarten (Nachnahme, Lastschrift, Rechnung,
Kreditkarte, PayPal, Vorkasse, Barzahlung) der Shop wirklich anbietet.
→ **braucht Nils**, und zwar vor jeder Freigabe.

## C-002 · Die Datenschutzerklärung nennt keinen Verantwortlichen

| | |
|---|---|
| Priorität | **P0** |
| Seite | `/datenschutz/` |
| Browser | Chromium 1280 × 900 |
| Status | FEHLGESCHLAGEN — **neu; R1-003 hat die Notizen gemeldet, nicht dies** |

**Nachstellen.** `/datenschutz/` öffnen, Sprunglink „Verantwortlicher"
in der Inhaltsübersicht anklicken (gemessen: y = 2101 px).

**Erwartet** Name und Kontaktdaten des Verantwortlichen.

**Tatsächlich** steht dort die Feldliste der Vorlage, unverändert:

> **Verantwortlicher**
> Vorname, Name / Firma
> Straße, Hausnr.
> PLZ, Ort
> Land
> E-Mail-Adresse: **Ihre E-Mailadresse**
> Telefon: **Ihre Telefonnumer** (optional)
> Impressum: **URL Ihres Impressums** (optional, aber empfohlen)

Gemessen: `display: block`, `visibility: visible`, `opacity: 1`,
`color: rgb(20,20,20)`, `font-size: 17px`, Höhe 116 px. Für den Leser
nicht von Rechtstext zu unterscheiden. Auch der Tippfehler
„Telefonnumer" ist der Vorlage entnommen.

Direkt darunter dasselbe ein zweites Mal:

> **Kontakt Datenschutzbeauftragter**
> Vorname, Name / Firma · Straße, Hausnr. · PLZ, Ort · Land

mit der zugehörigen Anweisung „Noch anzupassen: Hinweis: Verpflichtend
ist nur die Angabe der E-Mailadresse … Datenschutzbeauftragte müssen
nur angegeben werden, sofern sie bestellt sind."

Die Datenschutzerklärung benennt damit **niemanden**. Dass im Impressum
alles steht, hilft hier nicht: Art. 13 Abs. 1 lit. a DSGVO verlangt die
Angabe in der Information selbst. Die Beurteilung überlasse ich dem
Anwalt; die Messung ist eindeutig.

**Vorschlag** Beide Blöcke mit den Angaben aus
`src/data/kontakt.json` füllen beziehungsweise, beim
Datenschutzbeauftragten, entfernen. Ich habe es nicht getan: es ist
Rechtstext. → **braucht Nils / Anwalt**

## C-003 · R1-001 gilt unverändert

| | |
|---|---|
| Priorität | **P0** |
| Seiten | `/widerruf/`, `/widerruf_fuer_digitale_inhalte/` |
| Status | **FEHLGESCHLAGEN — Befund aus Runde 1 bestätigt, nichts behoben** |

Nachgemessen gegen den Build vom 27.12.2026 17:16:

| Fundstelle | Anzahl |
|---|---|
| `/widerruf/`, Klammer in der Belehrung „([Einsetzen: Namen/Firma, Anschrift, Telefonnummer und E-Mailadresse. Sie können auch den Shortcode … dafür verwenden, und die Adresse in den Einstellungen hinterlegen.])" | **4 ×** (eine je Liefervariante) |
| `/widerruf/`, Klammer im Muster-Widerrufsformular „[Einsetzen: Namen/Firma, Anschrift, E-Mailadresse und, sofern vorhanden, die Telefaxnummer]" | **4 ×** |
| `/widerruf_fuer_digitale_inhalte/`, dieselben beiden Klammern | je **1 ×** |
| Wort „Shortcode" im Fließtext | **5 ×** auf beiden Seiten zusammen |

Sichtbarkeit geprüft (`/widerruf/`, y = 1120 px): sichtbar, volle
Deckkraft, Textfarbe, 17 px.

**Pflichtangaben, die dadurch fehlen** — das, was der Auftrag mich
ausdrücklich prüfen hieß:

| Angabe | Widerrufsbelehrung | Muster-Widerrufsformular |
|---|---|---|
| Name / Firma | steht da, aber **innerhalb** des Anweisungstextes | fehlt |
| Anschrift | ebenso | fehlt |
| **Telefonnummer** | **fehlt** | fehlt |
| **E-Mail-Adresse** | **fehlt** | fehlt |

Beide Angaben sind im Projekt vorhanden und bestätigt
(`src/data/kontakt.json`: `04331 / 13 400 64`, `info@wachstum-h2.de`)
— sie stehen nur nicht dort, wo sie hingehören.

Runde 1 hat diesen Punkt als „den dringendsten Punkt dieser ganzen
Prüfrunde" bezeichnet und auf Nils' Freigabe gewartet. Die Freigabe
steht weiter aus. Ich bestätige den Befund in vollem Umfang und
ergänze nur die Zählung: es sind **zehn** Klammerstellen, nicht zwei.

## C-004 · R1-002 gilt unverändert, und `/versand__lieferung/` ist schlimmer als gemeldet

| | |
|---|---|
| Priorität | **P0** |
| Seiten | `/zahlungsweisen/`, `/versand__lieferung/` |
| Status | **FEHLGESCHLAGEN — bestätigt und erweitert** |

### Die Klammerpreise, alle noch da

| Seite | Stelle | y (1280 × 900) |
|---|---|---|
| `/zahlungsweisen/` | „Bei Nachnahme fallen zusätzlich **[6,50 EUR Nachnahmegebühren]** an" | 738 px |
| `/zahlungsweisen/` | Lastschrift: „**[Plus 2 Euro Gebühr]**" | — |
| `/zahlungsweisen/` | Auf Rechnung: „**[Plus 2 Euro Gebühr]**" | — |
| `/versand__lieferung/` | „pauschal **[6,90 Euro pro Bestellung]**" | — |
| `/versand__lieferung/` | „Gebühr in Höhe von **[2,- Euro]** … die der Zusteller vor Ort erhebt" | — |
| `/versand__lieferung/` | „**[Weitere Steuern oder Kosten fallen nicht an.]**" | — |
| `/versand__lieferung/` | „Die Versandkostenpauschale beträgt **[Wert Versandkostenpauschale angeben]** Euro." | 1036 px |

### Der Widerspruch bei der Nachnahmegebühr — bestätigt

**6,50 EUR** auf `/zahlungsweisen/` gegen **2,- Euro** auf
`/versand__lieferung/`, für dieselbe Sache. Genau wie Runde 1 es
gemeldet hat. Eine der beiden ist falsch; welche, kann ich nicht
wissen. Beide stehen in Klammern, also beide wie Platzhalter.

### Neu: die Seite widerspricht sich bei der Versandpauschale selbst

Auf `/versand__lieferung/` stehen **in zwei aufeinanderfolgenden
Absätzen**:

> Zusätzlich zu den angegebenen Preisen berechnen wir … pauschal
> **[6,90 Euro pro Bestellung]**.

und

> Die Versandkostenpauschale beträgt **[Wert Versandkostenpauschale
> angeben]** Euro.

Erst ein Betrag, dann eine Lücke — für dieselbe Zahl, auf derselben
Seite, 70 px auseinander.

### Neu: der erste Absatz der Seite ist eine Anweisung an den Händler

`/versand__lieferung/` **beginnt** so, als erster Satz unter der
Überschrift:

> Bitte beachten Sie, dass die Versandkosten oder zumindest die
> Berechnungsmethoden (z.B. nach Gewicht) für alle belieferten Länder
> angegeben werden sollen. Wenn Sie nur in bestimmte Länder liefern,
> müssen Sie dies den Kunden mitteilen. Zudem sollten Sie in den
> Einstellungen von **WooCommerce** nur diese Länder als „Erlaubte
> Länder" auswählen. Klauseln wie „Versandkosten in andere Länder nur
> auf Anfrage" sollten Sie nicht verwenden.

Dazu, mitten im Text, in eckigen Klammern (gemessen y = 966 px,
sichtbar):

> **[Hinweis an Händler: Der folgende Passus ist notwendig, wenn Sie
> eine Versandkostenpauschale angeben. Ansonsten können sie den Passus
> entfernen]**

Ein Kunde, der wissen will, was der Versand kostet, liest als Erstes
eine Arbeitsanweisung an den Shop-Betreiber. Runde 1 hat die
Klammerstelle genannt, den einleitenden Absatz nicht.

### Neu: „Kostenloser Versand" widerspricht den 6,90 €

`/zahlungsweisen/` schreibt bei Vorkasse „Kostenloser Versand
innerhalb Deutschlands (Außer Express-Versand)". `/shop/` und
`/versand__lieferung/` nennen 6,90 € pauschal nach Deutschland und
Österreich; `src/data/shop.json` kennt keine Ausnahme nach Zahlungsart
und keinen Express-Versand.

**Vorschlag** Vier Zahlen von Nils einholen (Versandpauschale,
Nachnahmegebühr, Gebühr Lastschrift, Gebühr Rechnung), die Klammern
entfernen, den Händler-Absatz und die Händler-Klammer streichen und
klären, ob es einen kostenlosen Versand bei Vorkasse gibt.
→ **braucht Nils**

## C-005 · R1-003 gilt unverändert: 23 sichtbare Bauanleitungen

| | |
|---|---|
| Priorität | **P1** |
| Seite | `/datenschutz/` |
| Status | **FEHLGESCHLAGEN — bestätigt, mit Zählung** |

Gemessen im Browser: `document.querySelectorAll('[role="note"]')`
liefert **23** Elemente, davon **23 sichtbar**. Jedes beginnt mit
„**Noch anzupassen:**" und enthält eine Anweisung des Vorlagenautors an
den Betreiber. Keine CSS-Regel im Projekt spricht `[role="note"]` an —
sie erben die Textfarbe (`rgb(20,20,20)`) und die Textgröße (17 px).

Darunter, als erste Angabe der Seite:

> Stand: **Noch anzupassen: XX.XX.20XX** Noch anzupassen: Bitte geben
> Sie den Stand der Datenschutzerklärung an.

(gemessen y = 655 px). Die Datenschutzerklärung trägt damit kein Datum.

Weitere Beispiele aus den 23, wörtlich:

- „Noch anzupassen: Bitte streichen Sie den Passus **Newsletter**, wenn
  Sie keine Newsletter versenden"
- „Noch anzupassen: Bitte streichen Sie den Passus **Webanalyse,
  Monitoring und Optimierung** …"
- „Noch anzupassen: Bitte streichen Sie den Passus **Onlinemarketing**,
  wenn Sie keine Onlinemarketing …"
- „Noch anzupassen: Hinweis: Entfernen Sie die Passage zur
  **Bonitätsprüfung**, falls Sie ke…"
- „Noch anzupassen: … auch von dem Autor dieses **Musters**."
- „Noch anzupassen: Falls Sie ein Cookie-Einwilligung-Banner nutzen …
  (z.B. Link oder ein sog. **[Shortcode]**, …)"

Dazu zwei unaufgelöste Vorlagenmarken im Fließtext: „`[Shortcode]`" und
„`[Link]`Datenschutzerklärung`[/Link]`".

## C-006 · Die E-Mail-Adresse in der Cookie-Richtlinie ist unbrauchbar

| | |
|---|---|
| Priorität | **P1** |
| Seite | `/cookie-richtlinie-eu/`, Abschnitt 10 „Kontaktdaten" |
| Browser | Chromium 1280 × 900, y = 3874 px |
| Status | FEHLGESCHLAGEN — **neu** |

**Nachstellen.** `/cookie-richtlinie-eu/` ganz nach unten scrollen,
Abschnitt 10 lesen.

**Erwartet** `info@wachstum-h2.de`, wie auf allen anderen 29 Seiten.

**Tatsächlich** gemessen, `innerText` des Absatzes:

```
E-Mail: info@ex.comwachstum-hoch-zwei.de
```

Das Markup dahinter:

```html
E-Mail: <span>info@<span>ex.com</span>wachstum-hoch-zwei.de</span>
```

Das ist der Spam-Schutz eines WordPress-Themes: der innere `<span>`
mit `ex.com` sollte per CSS ausgeblendet werden, damit ein
Adress-Sammler Unsinn liest und der Mensch die richtige Adresse sieht.
Die zugehörige CSS-Regel ist beim Umzug nicht mitgekommen. Also sieht
der Mensch den Unsinn.

**Zwei Fehler in einem.** Selbst ohne `ex.com` stünde dort
`info@wachstum-hoch-zwei.de` — eine andere Domain als die
`info@wachstum-h2.de`, die `src/data/kontakt.json` führt und die in
Impressum, Fuß und allen Formularen steht. Dazu die Telefonnummer als
`04331-1340064` statt `04331 / 13 400 64`.

Abschnitt 10 ist die einzige Kontaktstelle, die die Cookie-Richtlinie
für die Ausübung der Betroffenenrechte nennt („Um diese Rechte
auszuüben kontaktiere uns bitte. Bitte beziehe dich auf die
Kontaktdaten am Ende dieser Cookie-Erklärung.").

**Vorschlag** Adresse und Nummer aus `kontakt.json` setzen, den
Spam-Schutz-`<span>` entfernen. Technisch, kein Rechtstext — aber die
Entscheidung, welche Domain gilt, ist eine für Nils.

## C-007 · Die Cookie-Richtlinie beschreibt eine andere Website

| | |
|---|---|
| Priorität | **P1** |
| Seite | `/cookie-richtlinie-eu/`, mittelbar `/datenschutz/` |
| Browser | Chromium 1280 × 900 |
| Status | FEHLGESCHLAGEN — **neu** |

**Nachstellen.** Frischer Browser-Kontext, dann acht Seiten nacheinander
laden (`/`, `/shop/`, `/kontakt/`, `/cookie-richtlinie-eu/`, `/hrt/`,
`/defence/`, `/raeume/`, `/ferienprogramm/`), ohne einen einzigen Klick.
Danach `context.cookies()`, `localStorage` und `sessionStorage` auslesen.
Dann auf `/shop/` die ersten 25 Knöpfe, Reiter, Akkordeons und
Auswahlfelder anklicken und noch einmal auslesen.

**Gemessen**

| | ohne Klick | nach 25 Klicks im Shop |
|---|---|---|
| Cookies | **0** | **0** |
| `localStorage` | **0 Einträge** | **0 Einträge** |
| `sessionStorage` | **0 Einträge** | **0 Einträge** |

Dazu, über 13 Seiten gemessen, die Liste aller angefragten Hosts:

```
["127.0.0.1:8097"]
```

Also **ein** Host, der eigene. Keine Google Fonts, kein Analytics, kein
Pixel, kein CDN.

**Was die Cookie-Richtlinie dagegen auflistet** (Abschnitt 6
„Platzierte Cookies"): rund **60** benannte Cookies aus acht
Herkünften — WordPress (`wpEmojiSettingsSupports`, `wp-settings-*`,
`wordpress_logged_in_*`, `wordpress_test_cookie`, …), WooCommerce
(`wc_cart_hash_*`, `woocommerce_items_in_cart`,
`wp_woocommerce_session_*`), Elementor, Sourcebuster JS (`sbjs_*`,
sieben Stück), Automattic (`tk_qs`), dazu unter „Sonstiges" PayPal
(`__paypal_storage__`, `__ppcpBlocksPaypalExpressButtons_storage__`),
Stripe (`__stripe_mid`, `__stripe_sid`), Mixpanel (vier
`mp_…`/`__mpq_…`), reCAPTCHA (`_grecaptcha`) und Complianz
(`cmplz_functional`, `cmplz_preferences`, `cmplz_marketing`,
`cmplz_consented_services`).

**Keines davon wird gesetzt.** Die Seite ist statisch und setzt nichts.

**Weiter in derselben Richtung, Abschnitt 7:**

> Wenn du unsere Website das erste Mal besuchst, zeigen wir dir ein
> **Pop-Up** mit einer Erklärung über Cookies. Sobald du auf
> **„Einstellungen speichern"** klickst, gibst du uns deine
> Einwilligung …

Ein solches Pop-Up gibt es nicht und kann es nicht geben — es wird
nichts gesetzt, wofür eine Einwilligung nötig wäre. Gemessen: kein
Element mit „cookie", „consent" oder „cmplz" im Dokument, kein solches
Skript in `dist/js/`.

**Und Abschnitt 7.1, wörtlich auf der Seite:**

> **Du hast die Cookie-Richtlinie ohne Javascript-Unterstützung
> geladen. Unter AMP kannst du den Button zum Zustimmen der
> Einwilligung unten auf der Seite verwenden.**

Das ist die Ausweichmeldung des alten Einwilligungs-Plugins für den
Fall ohne JavaScript, fest in den Text geschrieben. Es gibt weder AMP
noch einen solchen Knopf. Gemessen bei eingeschaltetem JavaScript:
steht trotzdem da.

**Dazu Vorlagenreste**, sichtbar: dreimal „**Zweck wird noch
ermittelt**" und einmal „Die Weitergabe von Daten **wird noch
untersucht**", dazu rund 25 Cookies, deren Spalten „Ablaufdatum" und
„Funktion" leer sind.

**Und das Datum:** „zuletzt am **24. September 2025** aktualisiert",
„mit cookiedatabase.org am **27. September 2025** synchronisiert" —
über fünfzehn Monate alt, aus der Zeit vor dem Umbau.

**Dieselbe Übererklärung in `/datenschutz/`.** Gezählt, wie oft ein
Dienst dort genannt wird, der nach meiner Messung nicht eingesetzt
wird: Facebook 27 ×, LinkedIn 12 ×, Matomo 8 ×, Google Fonts 8 ×,
Google Analytics 7 ×, PayPal 4 ×, Creditreform 2 × (Bonitätsprüfung),
Help Scout 2 ×, Mailchimp 2 ×, Vimeo 2 ×, Google Maps 2 ×, Google Ads
1 ×, XING 1 ×. Die Erklärung beschreibt Newsletterversand,
Webanalyse, Onlinemarketing, ein Kundenkonto, ein CRM und eine
Bonitätsprüfung — und trägt zu jedem dieser Abschnitte die Anweisung
„Noch anzupassen: Bitte streichen Sie den Passus …" (C-005).

**Vorschlag** Die Cookie-Richtlinie und die Dienste-Abschnitte der
Datenschutzerklärung auf das zurückschneiden, was die Seite wirklich
tut: eigener Host, keine Cookies, kein Speicher, Schriften selbst
ausgeliefert, YouTube erst nach ausdrücklichem Klick. Das ist
Rechtstext. → **braucht Nils / Anwalt**

*Einschränkung:* Ob ein Klick auf „Video abspielen" Cookies bei
YouTube setzt, konnte ich nicht prüfen — `youtube-nocookie.com` ist in
dieser Umgebung gesperrt, und das ist laut Auftrag so gewollt. Der
Hinweistext auf `/gewaltpraevention/` sagt zu, dass „vorher keine
Daten an YouTube übertragen" werden; die Messung „ein Host" bis zum
Klick stützt das, der Klick selbst ist **nicht getestet**.

## C-008 · In den AGB überlappen sich zwei Stornofristen

| | |
|---|---|
| Priorität | **P2** |
| Seite | `/agb/` |
| Status | FEHLGESCHLAGEN — **neu** |

**Nachstellen.** `/agb/` öffnen, Abschnitt „Stornierung von gebuchten
Räumen oder Einzelnutzung" lesen.

**Tatsächlich**, wörtlich:

> Bis 7 Tage vor Termin: Kostenfrei stornierbar.
> **6 bis 2 Tage vor Termin: 50 % des Mietpreises** werden berechnet.
> **Ab 48 Stunden vor Termin: 100 % des Mietpreises** sind fällig.

48 Stunden sind 2 Tage. Genau beim Stichtag „2 Tage / 48 Stunden vor
dem Termin" greifen **beide** Stufen: 50 % nach der einen, 100 % nach
der anderen. Welche gilt, sagt der Text nicht.

Zum Vergleich die Seminarleiter im selben Dokument, die sauber ist:
„Bis 14 Tage: kostenfrei · 13 bis 7 Tage: 50 % · weniger als 7 Tage:
100 %" — lückenlos und überschneidungsfrei.

**Zweite Beobachtung im selben Abschnitt.** Die Zahlung ist „nach
Erhalt der Rechnung und spätestens 14 Tage vor Veranstaltungsbeginn
fällig", kostenfreie Stornierung ist „bis 14 Tage vor Beginn" möglich.
Beide Fristen enden am selben Tag. Was mit einer bereits gezahlten
Teilnahmegebühr bei kostenfreier Stornierung geschieht, steht nicht da;
eine Erstattung ist nur für den Fall geregelt, dass **der Anbieter**
absagt. Das ist eine Frage an den Anwalt, keine Messung.

**Vorschlag** „Ab 48 Stunden" in „weniger als 2 Tage" ändern oder
„6 bis 2 Tage" in „6 bis 3 Tage". Eine der beiden Grenzen muss weichen.
→ **braucht Nils / Anwalt** (Fristenänderung in einem Vertragstext)

## C-009 · Zwei AGB, und die für den Shop ist nicht erreichbar

| | |
|---|---|
| Priorität | **P2** |
| Seiten | `/agb/`, `/allgemeine_geschaeftsbedingungen/` |
| Status | FEHLGESCHLAGEN — **neu** |

Die Seite hat zwei Dokumente, die beide „AGB" heißen:

| Seite | Überschrift | Inhalt | Umfang | Eingehende Links |
|---|---|---|---|---|
| `/agb/` | „AGB" | „Allgemeine Geschäftsbedingungen (AGB) für Dienstleister im Rahmen von Veranstaltungen" — Seminare, Fortbildungen, Raumanmietung | 3684 Zeichen | **29** (Fußzeile jeder Seite) |
| `/allgemeine_geschaeftsbedingungen/` | „Allgemeine Geschäftsbedingungen" | „mit Kundeninformationen" — zwölf Abschnitte zum Warenkauf im Online-Shop | 19 863 Zeichen | **0** |

**Gemessen.** Die Fußzeile verlinkt unter „Rechtliches" genau sieben
Ziele: Impressum, Datenschutz, **AGB → `/agb/`**, Cookie-Richtlinie,
Widerruf, Versand & Lieferung, Zahlungsweisen. Eine Volltextsuche über
alle 30 gebauten Dateien nach `href="…allgemeine_geschaeftsbedingungen…"`
liefert genau **einen** Treffer: die Seite selbst.

Die AGB, die den Warenkauf regeln — Vertragsschluss, Fristen von 2, 7,
10 und 30 Tagen, Eigentumsvorbehalt, Gewährleistung, Haftung —, sind
also von keiner Seite aus anklickbar, obwohl `/shop/` 18 Kaufknöpfe
hat. Sie stehen dafür in der Sitemap.

Die beiden Dokumente widersprechen sich inhaltlich nicht; sie regeln
Verschiedenes (Veranstaltungen gegen Warenkauf). Dass beide „AGB"
heißen und nur eins verlinkt ist, ist das Problem.

*Nebenbei:* Die Überschrift „AGB **für Dienstleister** im Rahmen von
Veranstaltungen" liest sich, als richte sich der Text an
Dienstleister. Geregelt wird darin aber das Verhältnis zwischen „dem
Dienstleister" (Wachstum²) und „den Kunden". Eine Formulierung für
Nils.

**Vorschlag** Die Shop-AGB in die Fußzeile aufnehmen oder von `/shop/`
aus verlinken, und die beiden Titel unterscheidbar machen.

## C-010 · Die Umsatzsteuer-Identifikationsnummer hat nicht das Format einer solchen

| | |
|---|---|
| Priorität | **P2** |
| Seite | `/impressum/` |
| Status | braucht Nils |

**Tatsächlich** Das Impressum sagt:

> Umsatzsteuer-ID — Umsatzsteuer-Identifikationsnummer gemäß § 27 a
> Umsatzsteuergesetz: **48 034 729 156**

Eine deutsche Umsatzsteuer-Identifikationsnummer hat die Form `DE` plus
neun Ziffern. Hier stehen elf Ziffern ohne Länderkürzel. Das sieht nach
einer Steuernummer aus, nicht nach einer USt-IdNr.

Ich beurteile nicht, welche Nummer dort stehen muss — das ist die
Frage, ob überhaupt eine USt-IdNr. vorliegt. Ich stelle nur fest, dass
die angegebene Nummer das Format der bezeichneten Nummernart nicht
hat. → **braucht Nils**

### Was im Impressum vorhanden ist

Geprüft gegen § 5 DDG, Stand der Angaben auf der Seite:

| Angabe | Status |
|---|---|
| Name (Nils Hadenfeld) und Firmierung | vorhanden |
| Anschrift (Fehmarnstraße 16, 24782 Büdelsdorf) | vorhanden, gleich `kontakt.json` |
| Telefon | vorhanden |
| E-Mail | vorhanden, `info@wachstum-h2.de` |
| Umsatzsteuer-Identifikationsnummer | vorhanden, Format fraglich (siehe oben) |
| Berufshaftpflichtversicherung (Generali, Adenauerring 7, 81737 München, Geltungsraum Deutschland) | vorhanden |
| Redaktionell verantwortlich (§ 18 Abs. 2 MStV) mit Anschrift | vorhanden |
| Verbraucherschlichtung mit Stelle und Adresse | vorhanden |
| Hinweis auf die EU-Plattform zur Online-Streitbeilegung | nicht vorhanden — die Plattform wurde zum 20.07.2025 eingestellt, das Fehlen ist also richtig |
| Handelsregister, Aufsichtsbehörde, Kammer | fehlen; nach meinem Verständnis bei einem Einzelunternehmen ohne erlaubnispflichtige Tätigkeit auch nicht gefordert. **Zu bestätigen vom Anwalt.** |

## C-011 · Status der Befunde R1-001 bis R1-007

Jeden einzeln gegen den Build vom 27.12.2026 17:16 nachgeprüft.

| Befund | Was Runde 1 sagte | Mein Nachweis | Gilt noch? |
|---|---|---|---|
| **R1-001** Widerrufsbelehrung trägt die Händleranweisung | P0, blockiert | 10 Klammerstellen gezählt, im Browser als sichtbar gemessen (y = 1120 px, `opacity 1`, 17 px). Telefon und E-Mail fehlen in Belehrung **und** Formular | **JA, unverändert.** Zählung nach oben korrigiert: 10 statt 2 Stellen |
| **R1-002** Preise in Klammern | P0, blockiert | alle sieben Klammerstellen nachgewiesen; Nachnahme 6,50 € gegen 2,- € bestätigt | **JA, unverändert.** Dazu drei neue Teilbefunde (C-004): die Seite widerspricht sich bei der Pauschale selbst, der erste Absatz ist eine WooCommerce-Anweisung, und „Kostenloser Versand" steht gegen 6,90 € |
| **R1-003** Datenschutz trägt die eigene Bauanleitung | P1, blockiert | 23 `[role="note"]`-Elemente, 23 davon sichtbar gemessen; Datum fehlt weiterhin | **JA, unverändert.** Und zu klein gefasst: der ganze Block „Verantwortlicher" ist unausgefüllt (C-002), das hat Runde 1 nicht gesehen |
| **R1-004** „Page URI" als Pflichtfeld | behoben | `/vertrag-widerrufen/` enthält die Felder Bestellnummer, E-Mail, Vorname, Nachname, Kommentare und ein Honigtopf-Feld „Ort (bitte frei lassen)". Kein „Page URI", kein `_wp_http_referer`, kein Nonce, kein Zeitstempel | **NEIN, behoben.** Bestätigt. **Aber:** die Seite ist von keiner anderen Seite aus erreichbar (D-001) — ein gesetzlich vorgesehener Widerrufsweg, den niemand findet |
| **R1-005** AGB ohne Überschriften | behoben | `/allgemeine_geschaeftsbedingungen/`: 1 H1, 12 H2, 1 H3 im `<main>`; 12 Ankerlinks, **0 tote Anker** gemessen | **NEIN, behoben.** Bestätigt |
| **R1-006** dieselbe Lücke auf vier weiteren Seiten | behoben | `/widerruf/`: 1 H1, 5 H2, 20 H3. `/widerruf_fuer_digitale_inhalte/`: 1 H1, 5 H2. `/versand__lieferung/`, `/zahlungsweisen/`, `/agb/`, `/cookie-richtlinie-eu/`, `/impressum/`: je genau 1 H1 und mindestens 1 H2. Über alle 30 Seiten: **0 tote Anker** | **NEIN, behoben.** Bestätigt |
| **R1-007** Datenschutz 82 938 px hoch | Fehlbefund, zurückgezogen | nachgeprüft: `/datenschutz/` trägt eine Inhaltsübersicht mit 23 Sprunglinks, alle treffen ein vorhandenes `id`. 0 tote Anker | **Rücknahme war richtig.** Kein Befund |

**Zusammenfassung Teil C:** Von den sieben Befunden aus Runde 1 sind
vier behoben, einer war keiner, und **die drei, die auf Nils warten
(R1-001, R1-002, R1-003), stehen unverändert**. Dazu kommen aus dieser
Runde fünf neue: C-001 (Demoshop-Bankverbindung, **P0**), C-002
(Datenschutz ohne Verantwortlichen, **P0**), C-006 (unbrauchbare
E-Mail), C-007 (Cookie-Richtlinie beschreibt eine andere Website),
C-008 (überlappende Stornofristen), C-009 (nicht erreichbare Shop-AGB)
und C-010 (USt-IdNr.-Format).

---

# Teil D · Suchmaschinen

## Was bestanden hat

Gemessen über alle 30 Seiten mit `seo.cjs` (Chromium, 1280 × 900):

| Prüfung | Ergebnis |
|---|---|
| Titel je Seite vorhanden | 30 von 30 |
| Titel einmalig | **30 verschiedene**, 0 Dopplungen |
| Titellänge | 15 bis 59 Zeichen; **keiner über 60** — keiner wird in der Trefferliste abgeschnitten |
| `meta description` vorhanden | 30 von 30 |
| Beschreibung einmalig | **30 verschiedene**, 0 Dopplungen |
| Beschreibungslänge | 113 bis 160 Zeichen; keine unter 70, keine über 160 |
| H1 | genau **eine** je Seite, auf allen 30 |
| H1 einmalig | 30 verschiedene, 0 Dopplungen |
| `lang="de"` | 30 von 30 |
| `canonical` | auf 29 von 30; `/404.html` hat keinen, trägt dafür `robots: noindex, follow` — richtig so |
| `noindex` | nur auf `/404.html` |
| Tote Sprunganker (`href="#…"` ohne Ziel) | **0** über alle 30 Seiten |
| JSON-LD syntaktisch gültig | alle Blöcke auf allen 30 Seiten lassen sich fehlerfrei parsen |
| Sitemap vollständig | 29 Adressen, genau die 29 Seiten mit `index.html`; `/404.html` korrekt nicht enthalten; keine Adresse ohne Seite |
| `robots.txt` | `Allow: /`, verweist auf `/sitemap.xml` |

Zur Sitemap-Adresse: `/sitemap.xml` gibt auf dem Messserver 404, weil
Astro die Datei als `/sitemap-index.xml` ablegt. **Das ist kein
Befund.** `dist/_redirects` hat dafür eine Regel
(`/sitemap.xml  /sitemap-index.xml  200`), und der Messserver
(`werkzeuge/mess-server.py`) liest `_redirects` nicht. Ob Cloudflare
Pages die Regel wie vorgesehen umsetzt, ist **nicht getestet** — das
geht nur in der Produktionsumgebung.

Die strukturierten Daten sind inhaltlich plausibel, soweit ich sie
gegen die Seite prüfen konnte: `Course` „HRT-Videokurs" mit
`courseWorkload: PT2H` entspricht den sechs Modulen à 20 Minuten;
`numberOfItems: 18` in der Shop-`ItemList` entspricht den 18 im DOM
gezählten Produkten; die sechs `FAQPage`-Fragen auf `/ferienprogramm/`
stehen wörtlich so auf der Seite und in `ferien.json`.

## D-001 · Fünf Seiten stehen in der Sitemap, aber kein Link führt hin

| | |
|---|---|
| Priorität | **P1** |
| Status | FEHLGESCHLAGEN |

**Nachstellen.** Alle `<a href>` aller 30 Seiten einsammeln, auf interne
Ziele filtern, Fragment und Abfrage abschneiden, je Zielseite zählen.
Gegenprobe von Hand: `grep -l 'href="[^"]*ZIEL' dist/*/index.html
dist/index.html dist/404.html`.

**Gemessen** Jede Seite bekommt 29 eingehende Links (Navigation und
Fuß stehen überall) — **außer diesen fünf, die 0 bekommen**:

| Seite | Inhalt | Umfang | Steht in der Sitemap |
|---|---|---|---|
| `/allgemeine_geschaeftsbedingungen/` | die AGB für den Warenkauf | 19 863 Zeichen | ja |
| `/widerruf_fuer_digitale_inhalte/` | Widerrufsbelehrung für digitale Inhalte | 4188 Zeichen | ja |
| `/vertrag-widerrufen/` | das Formular, mit dem man widerruft | 380 Zeichen | ja |
| `/bestellung_bestaetigen__absenden/` | Bestellbestätigung | 171 Zeichen | ja |
| `/wh2-selfness-b2b/` | Leistungsseite, halb doppelt zu `/sozialkompetenz/` (B-001) | 1360 Zeichen | ja |

Die Gegenprobe bestätigt es: für jede der fünf ist der einzige Treffer
die Seite selbst.

**Warum das mehr ist als ein SEO-Punkt.** Drei der fünf sind
Verbraucherseiten:

- `/vertrag-widerrufen/` ist der Weg, einen Vertrag zu widerrufen.
  Runde 1 hat das Formular repariert (R1-004) — aber niemand findet
  es. `/widerruf/` verweist nicht darauf, die Fußzeile nicht, `/shop/`
  nicht.
- `/allgemeine_geschaeftsbedingungen/` regelt den Warenkauf. `/shop/`
  hat 18 Kaufknöpfe und verlinkt sie nicht; die Fußzeile verlinkt unter
  „AGB" die andere Seite (C-009).
- `/widerruf_fuer_digitale_inhalte/` gilt für den HRT-Videokurs und
  den Selbstschutz-Kurs. Die Fußzeile verlinkt nur `/widerruf/`.

Für Suchmaschinen kommt hinzu: fünf Adressen werden zur Indexierung
angemeldet, auf die kein einziger interner Link zeigt. Bei
`/wh2-selfness-b2b/` ist es doppelter Text ohne Zugang (B-001).

**Ebenfalls gemessen, als Nebenbefund:** Zehn Seiten werden von keinem
**Inhaltsbereich** aus verlinkt, nur aus Navigation und Fuß —
zusätzlich zu den fünf oben noch `/agb/`, `/cookie-richtlinie-eu/`,
`/impressum/`, `/widerruf/`, `/zahlungsweisen/`. Bei Rechtsseiten ist
das üblich und kein Mangel.

Am anderen Ende: `/kontakt/` bekommt 15 Links aus Inhaltsbereichen,
`/datenschutz/` 4 (aus den Formularseiten), `/hrt/`, `/defence/` und
`/raeume/` je 4.

**Vorschlag** Die drei Verbraucherseiten in die Fußzeile oder in den
Shop-Bereich aufnehmen. Für `/wh2-selfness-b2b/` und
`/bestellung_bestaetigen__absenden/` entscheiden, ob sie bleiben; wenn
ja, verlinken, wenn nein, aus der Sitemap nehmen und weiterleiten.

## D-002 · Die Brotkrumen-Auszeichnung nannte drei verschiedene Namen — **während dieser Prüfung behoben**

| | |
|---|---|
| Priorität | P2 |
| Status | **BEHOBEN, von mir vorher und nachher gemessen** |

**Gemessen am Build 27.12.2026 16:53**, Position 1 der
`BreadcrumbList` auf 28 Seiten:

```
{'Home': 24, 'Start': 3, 'Startseite': 1}
```

Sichtbar steht in der Brotkrume jeder Seite „Start". Google verlangt
für die Brotkrumen-Auszeichnung, dass sie der sichtbaren Navigation
entspricht; 25 von 28 Seiten wichen ab. Ursache: 24 Seiten holen die
Brotkrume aus `src/data/strukturdaten.ts` (dort stand `'Home'`),
`/ferienprogramm/`, `/raeume/` und `/ueber-uns/` schrieben `'Start'`
selbst hin, `/hrt/` `'Startseite'`.

**Gemessen am Build 27.12.2026 17:16** (eine andere Sitzung hat
`strukturdaten.ts` und die vier Seiten geändert, während ich maß):

```
{'Start': 28}
```

**Behoben, nachgemessen, bestätigt.** Ich führe es auf, weil es sonst
in keinem Bericht stünde und weil der Weg dahin zeigt, warum das
Problem entstand: dieselbe Angabe wurde an fünf Stellen gepflegt.

## D-003 · Ein `@id` in den strukturierten Daten zeigte ins Leere — **während dieser Prüfung behoben**

| | |
|---|---|
| Priorität | P2 |
| Status | **BEHOBEN, von mir vorher und nachher gemessen** |

**Gemessen am Build 16:53.** Die acht `Course`-Einträge auf
`/ferienprogramm/` trugen

```json
"provider": { "@type": "Organization",
              "@id": "https://wachstum-hoch-zwei.de/#organisation" }
```

Ich habe alle `@id`-Werte aller JSON-LD-Blöcke aller 30 Seiten
eingesammelt und in „definiert" (Knoten mit Eigenschaften) und „nur
referenziert" getrennt. Ergebnis: `#organisation` wurde **10 ×
referenziert** (`/ferienprogramm/`, `/raeume/`, `/ueber-uns/`) und
**nirgends definiert** — definiert ist nur `#business`, auf 13 Seiten.
Jedes dieser zehn Angebote nannte damit einen Anbieter, den es im
Datengraphen nicht gibt.

**Gemessen am Build 17:16:** `#organisation` kommt auf keiner Seite
mehr vor; die `provider`-Verweise zeigen auf
`https://wachstum-hoch-zwei.de/#business`, und dieser Knoten ist
definiert. **Behoben, nachgemessen, bestätigt.**

## D-004 · Drei Seiten konkurrieren um „Wann und wo trainieren wir?", und die mit dem passenden Titel hat keinen Plan

| | |
|---|---|
| Priorität | **P2** |
| Seiten | `/aktuelle-kurse/`, `/defence/`, `/selfness/`, dazu `/404.html` und `dist/llms.txt` |
| Status | FEHLGESCHLAGEN |

**Nachstellen.** `/404.html` öffnen, unter „Vielleicht suchst du das
hier" auf „Aktuelle Seminare" klicken.

**Erwartet** Was der Link verspricht: „Der komplette
Wochen-Trainingsplan".

**Tatsächlich** landet man auf `/aktuelle-kurse/`. Gemessen, die
Überschriftenstruktur dieser Seite:

```
H1: Wann und wo trainieren wir?
H2: Aktuelle Seminare
H2: Fachkraft für systemische Gewaltprävention
H2: Fort- und Weiterbildungsprogramm 2026
H2: Körpereinklang 2027 – neue Termine in Planung
H2: Laufendes Training
```

Unter „Laufendes Training" steht, vollständig:

> Die wöchentlichen Defence-, Muay-Thai- und Kindertanz-Zeiten stehen
> auf den jeweiligen Seiten. [Trainingsplan defence] [Trainingsplan
> selfness]

Die Seite trägt **keine einzige Trainingszeit** — gemessen: 0 Treffer
für Uhrzeiten im Muster `\d{1,2}:\d{2}` außer dem Klangschalen-Termin
15:00–16:30.

Dieselbe Zusage steht an drei Stellen:

| Ort | Wortlaut |
|---|---|
| `/404.html` | „Aktuelle Seminare — **Der komplette Wochen-Trainingsplan**" |
| `dist/llms.txt` | „Aktuelle Kurse: **Wöchentlicher Trainingsplan** und aktuelle Fortbildungen." |
| `<title>` von `/aktuelle-kurse/` | „**Trainingsplan** und aktuelle Seminare · Wachstum² Büdelsdorf" |

Der Plan selbst steht auf `/defence/` und `/selfness/`, dort jeweils
unter der H2 „Wann und wo trainieren wir?" — demselben Satz, der die
H1 von `/aktuelle-kurse/` ist.

Für eine Suchmaschine heißt das: drei Seiten bewerben dieselbe Frage,
die Seite mit dem passenden Titel und der passenden H1 beantwortet sie
nicht, und die beiden, die sie beantworten, tun es mit identischem
Text (B-002).

**Vorschlag** Entweder den Plan auf `/aktuelle-kurse/` zeigen und von
`/defence/` und `/selfness/` dorthin verweisen, oder H1 und Titel von
`/aktuelle-kurse/` auf das ändern, was die Seite wirklich enthält —
und dann auch den 404-Text und `llms.txt` nachziehen.

## D-005 · `llms.txt` lässt vier Seiten aus, darunter `/hrt/`

| | |
|---|---|
| Priorität | **P3** |
| Status | Hinweis |

`dist/llms.txt` nennt 13 Seiten. Nicht genannt: die Startseite,
**`/hrt/`** (mit 14 677 Zeichen die umfangreichste Inhaltsseite und
laut Startseite „womit die meisten bei uns anfangen"), `/raeume/`,
`/ueber-uns/` und `/wh2-selfness-b2b/`.

`llms.txt` ist eine Konvention, keine Norm; Priorität entsprechend
niedrig. Die fehlende HRT-Seite fällt trotzdem auf, weil HRT in der
Navigation jeder Seite steht.

Dazu die Altersangabe „4 bis 10 Jahren" in derselben Datei, siehe
A-001.

## D-006 · `lastmod` der Sitemap ist zwei Wochen älter als der Build

| | |
|---|---|
| Priorität | **P3** |

`dist/sitemap-index.xml` trägt
`<lastmod>2026-12-13T00:00:00.000Z</lastmod>`, der Build stammt vom
27.12.2026. Seither haben sich Inhalte geändert. Kosmetisch;
Suchmaschinen behandeln `lastmod` als Hinweis.

---

# Was ich geprüft und bestanden habe

- **Preise, gegenstandsgebunden.** Alle 18 Raumpreise, alle 18
  Shoppreise, alle Starterpaketpreise, alle Defence-Beiträge, die
  Versandkosten und die Lieferzeit — jeweils gegen die Preisliste
  11.12.2026, `referenz/nils/vermietung.html`,
  `referenz/nils/shop-entwurf.html` oder `src/data/shop.json`. Kein
  Abweichler außer den in Teil A genannten.
- **Trainingszeiten.** Alle 26 Einträge auf `/defence/` und
  `/selfness/` Zeile für Zeile gegen `src/data/trainingsplan.json`:
  identisch, auch die Hallenbezeichnungen und die „Neu"-Markierungen.
- **Abgeleitete Zahlen nachgerechnet.** 18 Artikel (im DOM gezählt),
  26 Trainingszeiten, 8 Trainingsorte, 8 Ferienangebote (3 + 5), 4
  Bereiche, 6 HRT-Module — alle stimmen.
- **Ferientermine** auf `/ferienprogramm/` dreimal gleich und gleich
  `ferien.json`.
- **Kontaktdaten** auf 29 von 30 Seiten gleich und gleich
  `src/data/kontakt.json` (Ausnahme C-006).
- **Anschrift** in Impressum, Fußzeile, AGB, Widerruf, Cookie-Richtlinie
  und den strukturierten Daten: überall „Fehmarnstraße 16, 24782
  Büdelsdorf".
- **Schreibweise „Hadenfeld"** — keine Fundstelle für „Hadenfeldt" auf
  irgendeiner der 30 Seiten.
- **Überschriftenstruktur der Rechtsseiten** (R1-005, R1-006):
  nachgemessen, behoben.
- **Sprunganker:** 0 tote über alle 30 Seiten, einschließlich der 23
  der Datenschutz-Inhaltsübersicht, der 12 der AGB und der 4 auf
  `/widerruf/` („Welche Belehrung gilt für mich?").
- **Titel, Beschreibungen, H1:** je 30 verschiedene, alle in
  brauchbarer Länge, genau eine H1 je Seite.
- **Strukturierte Daten:** parsen auf allen 30 Seiten fehlerfrei; nach
  dem Build 17:16 kein `@id` mehr ins Leere.
- **Sitemap:** vollständig, 29 Adressen, keine ohne Seite.
- **Cookies und Speicher:** 0 Cookies, 0 `localStorage`-Einträge, 0
  `sessionStorage`-Einträge — vor und nach 25 Klicks. Genau ein
  angefragter Host über 13 Seiten.
- **Das Formular auf `/vertrag-widerrufen/`:** keine
  WordPress-Rückstände mehr, kein „Page URI" (R1-004 bestätigt).

---

# Nicht getestet, mit Grund

| Was | Grund |
|---|---|
| Ob ein Klick auf „Video abspielen" Cookies bei YouTube setzt | `youtube-nocookie.com` ist in dieser Umgebung gesperrt, laut Auftrag absichtlich. Bis zum Klick ist messbar, dass nichts hinausgeht; der Klick selbst nicht |
| Ob Cloudflare Pages `/sitemap.xml` wie in `_redirects` vorgesehen mit Status 200 ausliefert | geht nur in der Produktionsumgebung; der Messserver liest `_redirects` nicht |
| Welche Zahlungsarten `shop.wachstum-hoch-zwei.de` wirklich anbietet und welche Cookies der Shop setzt | fremder Host, keine Anfragen dorthin (C-001 bleibt dadurch eine offene Frage an Nils, keine Messung) |
| Ob die Angaben, die `fakten.json` als „Live-Seite" belegt, dort heute noch so stehen | die Live-Seite wurde nicht aufgerufen |
| Ob die Rechtstexte inhaltlich richtig, vollständig und aktuell sind | ich bin kein Jurist. Ich sammle, was fehlt oder sich widerspricht. Die Bewertung gehört zum Anwalt |
| Ob die Umsatzsteuer-Identifikationsnummer im Impressum die richtige Nummer ist | nur das Format geprüft, nicht die Nummer selbst (C-010) |
| Der PDF-Stand der Preisliste | gelesen wurde `referenz/nils/preisliste-2026-12-11.txt`; die PDF-Fassung habe ich nicht gegengelesen |
| Ob die Flächen im Gebäudemodell maßstäblich gezeichnet sind | Teil A fragt nach Belegen für Zahlen, nicht nach Geometrie. `raeume.json` sagt selbst, die Anordnung sei geschätzt (`lage_geprueft: false` bei allen Räumen) |

---

# Was zuerst entschieden werden muss

Nach Dringlichkeit, nicht nach Nummer:

1. **C-001** — die Demoshop-Bankverbindung auf `/zahlungsweisen/`. Eine
   Zahlungsaufforderung auf ein Konto, das es nicht gibt. Keine Freigabe,
   solange das dasteht.
2. **C-002** — die Datenschutzerklärung nennt keinen Verantwortlichen.
3. **C-003** (= R1-001) — Telefonnummer und E-Mail fehlen in der
   Widerrufsbelehrung, dafür steht dort die Anweisung des Plugins.
   Wartet seit Runde 1 auf Nils.
4. **C-004** (= R1-002) — vier Zahlen von Nils, dann sind es kleine
   Änderungen. Dazu der Händler-Absatz, der weg muss.
5. **C-007** — die Cookie-Richtlinie beschreibt eine Website mit 60
   Cookies; die echte setzt keines.
6. **D-001** — drei Verbraucherseiten, darunter das Widerrufsformular,
   sind von nirgends verlinkt.
7. **A-001 / A-003 / A-007 / A-011** — die vier inhaltlichen
   Widersprüche, die einem Kunden auffallen können: das Alter beim
   Kindertanz, ein gegen vier Probetrainings, 70 gegen 90 € im
   Coaching, und sechs Ferienpreise, die das Projekt selbst für
   unbelegt hält und trotzdem als buchbares Angebot auszeichnet.

Die Punkte 1 bis 5 und 7 brauchen eine Antwort von Nils oder seinem
Anwalt. Punkt 6 und die Befunde A-005, D-004, D-005 und D-006 sind ohne
Rückfrage behebbar.
