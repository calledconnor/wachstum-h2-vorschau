# Nachtlauf 1. Januar 2027 — fünf Messläufe, acht Pakete

Auftrag: „Nehme dir die ganze Sache an die ganze Nacht mehrere Agenten und
mache alles sehr professionell. Schaue in mein Brain wie eine Website
aufgebaut werden muss und wie bauen wichtige Elemente etc."

Maßstab war also nicht mein Geschmack, sondern das, was im Brain steht.
Die Regeln, gegen die gemessen wurde, liegen in
`pruefung/r21/MASSSTAB-BRAIN.md`.

---

## Wie gemessen wurde

Kein PC-Zugriff, `C:\Brain\Vault` war nicht erreichbar — gelesen wurde das
Gehirn-Artefakt BRAIN (Stand des letzten Abgleichs: 15. Dezember 2026,
290 Notizen, Vault-Commit `18870eb`). Bindend waren vier Notizen:
Website-Workflow von Briefing bis Livegang, Build-Workflow und
Anti-Slop-Regeln, Agent-Setup und Parallelisierung, Rückwärts vom
Zielzustand.

Danach liefen **fünf Messagenten gleichzeitig**, jeder nur lesend, jeder auf
einem eigenen Port gegen eine eingefrorene Kopie des gebauten Standes:

| Agent | Gegenstand | Port |
|---|---|---|
| 1 | SEO-Checkliste, alle 30 Seiten | 8101 |
| 2 | Leistungstor (LCP, CLS, Bündel, Bilder, Schriften) | 8102 |
| 3 | Textqualität nach acht Schreibregeln | 8103 |
| 4 | Formulare und Handlungswege | 8104 |
| 5 | Senkrechter Rhythmus und Raster | 8105 |

Jeden Befund habe ich selbst nachgemessen, bevor ich etwas geändert habe.
**Drei Befunde haben die Nachprüfung nicht überstanden** und sind deshalb
nicht behoben worden — sie stehen unten unter „Was sich als falsch erwies".

---

## Was behoben ist

### 1. Sprachfehler, die belegbar sind

Rechtschreibung, Grammatik, Kommas — 30 Ersetzungen. Darunter „elemantare"
auf zwei Seiten, „der Fokus des liegt" im Kernabsatz von
`/sozialkompetenz/`, „Vermittlung sozialer Kompetenzen **stehen**" auf
`/defence/`, „in unser Wh2-Akademie", „im Anschluß" in der Schreibweise von
vor 1996, und der Passivbruch „wird aggressives Verhalten von Gewalt
abgrenzt und sich den Fragen gewidmet".

Die Schule heißt **Astrid-Lindgren-Schule**, nicht „Astrit-Lindgren Schule".
Der Fehler stand fünfmal im Trainingsplan und damit zehnmal auf der Seite,
weil `/defence/` und `/selfness/` denselben Plan zeigen.

Dreizehn fehlende Kommas vor „um … zu" und vor Nebensätzen; ein Satz auf
`/sozialkompetenz/` hatte allein drei.

### 2. Name, Adresse, Telefon überall gleich

Die SEO-Checkliste im Brain verlangt „NAP exakt gleich". Der Firmenname
stand in **drei** Schreibweisen: mit Mittelpunkt auf allen 30 Seiten (in
`og:site_name` und im Logo-Alternativtext), ganz ohne Trennzeichen auf
sieben Rechtstexten, in der Sollform auf 19 Seiten. Ursache der dritten
Variante: Vier Seiten setzten den Namen aus `firma_kurz` plus Text zusammen
und verloren dabei den Halbgeviertstrich.

Das **Impressum** schrieb die Telefonnummer ohne Schrägstrich, während alle
30 Seiten sie mit Schrägstrich schreiben — ausgerechnet die Seite, die
Google und Verzeichnisse zum Abgleich heranziehen.

`/ueber-uns/` definierte die Firma ein zweites Mal: als `Organization`
statt `LocalBusiness`, Telefon ohne Leerzeichen, Name und Anschrift von Hand
danebengeschrieben — **unter derselben `@id`** wie der gemeinsame Knoten.
Zwei Definitionen derselben Kennung mit verschiedenem Typ; Google muss
raten, welche gilt.

### 3. Ort in die Titel, Descriptions gekürzt, Waise verlinkt

**9 der 15 Leistungsseiten** nannten den Ort nicht im Titel. Jetzt überall
Büdelsdorf, alle neun Titel zwischen 41 und 59 Zeichen.

Bei `/hrt/` habe ich den kürzeren Entwurf verworfen: Er hätte
„Handlungsorientiertes Ressourcentraining" gestrichen, und die Description
dieser Seite enthält die Auflösung nicht — das Wort wäre aus Titel und
Snippet zugleich verschwunden.

Vier Descriptions über 155 Zeichen gekürzt (160/158/156/156 → 144/133/155/147).

`/wh2-selfness-b2b/` war eine **Waise**: null eingehende interne Links,
während die anderen 14 Leistungsseiten je 29 haben. Die Seite stand in der
Sitemap, war über die Seite selbst aber nicht erreichbar.

### 4. Formulare — der schwerste Befund der Nacht

Die Brain-Notiz nennt stille Formulare den häufigsten Fehler nach dem
Livegang. Genau der lag vor.

**Der Schalter `formular_ziel` war nie angeschlossen.** Er stand in
`kontakt.json` und kam **in keiner Zeile Code vor**. Die Notiz daneben
behauptete, bei eingetragenem Endpunkt „verschicken alle Formulare per
fetch dorthin" — die Datei enthielt kein `fetch`, kein `XMLHttpRequest`,
kein `sendBeacon`, und die ganze Seite stellte keine einzige eigene
Netzanfrage. Wer den Schlüssel gefüllt hätte, hätte nichts bewirkt und es
nicht gemerkt.

Jetzt angeschlossen und mit abgefangenem Dienst dreimal gemessen:

| Weg | Anfragen | mailto | Meldung | Felder danach |
|---|---|---|---|---|
| ohne Endpunkt | 0 | 1 | „vorbereitet" | bleiben gefüllt |
| Endpunkt, Antwort 200 | 1 | 0 | „abgeschickt" | geleert |
| Endpunkt, Antwort 500 | 1 | 0 | **Fehlerkasten** mit Mailweg | bleiben gefüllt |

Nichts hat dabei die Maschine verlassen.

`/vertrag-widerrufen/` hatte als einziges Formular **kein `action` und kein
`method`**. Ohne JavaScript schickte der Knopf ein GET auf die eigene
Adresse: Bestellnummer, Name und E-Mail standen danach in der Adresszeile,
also im Serverprotokoll, im Verlauf und im Referrer — und niemand bekam den
Widerruf. Das ist ein gesetzlich vorgesehener Weg. Nach der Änderung
gemessen: POST an mailto, Adresszeile sauber.

Der **Fehlerkasten** auf `/kontakt/` lag fertig formuliert und verlinkt im
HTML, mit `role="alert"` — und wurde von keiner Zeile Code angesprochen.

Der **Absendeknopf** sperrte zwei Sekunden, sah dabei aber genauso aus wie
vorher: gleicher Hintergrund, gleiche Deckkraft, gleicher Zeiger. In keiner
Stilvorlage stand eine Regel für `:disabled`.

### 5. Bilder

Das Leistungstor hält die Seite in allen Punkten ein — bis auf einen: Bilder
wurden größer ausgeliefert als dargestellt.

Die **beiden Logos** lagen als PNG und waren die einzigen Bilder ohne
`loading`-Attribut, also eager auf allen 29 Seiten. Verlustfreies WebP bei
unveränderten Pixelmaßen: 20 476 → 9 110 B und 11 931 → 7 310 B, beide
nachgeprüft **pixelgenau identisch**.

Der Vorschlag des Agenten, sie auf DPR2-Maß zu verkleinern, wäre falsch
gewesen: Gemessen wird die Datei beim Verkleinern **größer** — 943 px
verlustfrei sind 9 110 B, dieselbe Grafik auf 354 px gebracht 12 474 B, auf
531 px 20 198 B. Eine Flächengrafik mit 82 Farben komprimiert sich groß
besser als klein, weil das Umrechnen Tausende Zwischenfarben erzeugt.

Beide **Negativlogos** waren eager, sind beim ersten Anstrich aber
unsichtbar — eines im geschlossenen Mobilmenü, eines 5 309 bis 6 994 px
unter der Falz. Jetzt lazy: weitere 7 310 Byte verlassen den kritischen Pfad.

Die **vier Markenbilder** kamen in 726 px, dargestellt werden sie in 123 px.
Keine Flächengrafiken, sondern rund 5 500 Farben — hier hilft nur `srcset`.
Drei Stufen; gemessen holt DPR1 jetzt 1 996 B statt 11 496 B. Ersparnis auf
der Startseite 40 kB (DPR1), 31 kB (DPR2), 22 kB (DPR3).

### 6. Drei Sackgassen

`/zahlungsweisen/` und `/versand__lieferung/` hatten zusammen **null Links**,
keine anklickbare Mailadresse, keine Telefonnummer, kein Formular — und das
sind die beiden Seiten, die ein Besucher unmittelbar vor dem Kauf
aufschlägt. `/shop/` verlinkt auf beide, der Rückweg fehlte.

`/wh2-selfness-b2b/` hatte kein `mailto`, kein `tel` und keinen
Kontaktlink; der einzige Ausgang war ein Dropbox-PDF.

Die neuen Sätze sind bewusst **ohne Anrede** formuliert, weil die Du/Sie-Frage
noch offen ist (siehe unten).

### 7. Senkrechter Rhythmus — zwei Systemfehler

`.seiten-kopf` rechnete in **`vh` statt `vw`**. Folge, gemessen auf drei
Seiten: bei 390×844 polsterte der Kopf 42/34 px, bei 1440×900 nur 45/36 px,
bei 1440×1200 dann 60/48 px — er hing an der **Fensterhöhe**, während jeder
Abschnitt darunter mit der Breite wächst und bei 1440 px auf 79 px kommt.
Dieselbe Seite sah bei gleicher Breite verschieden aus, je nachdem wie hoch
das Fenster war, und am Handy hatte der Kopf mehr Luft als am Schreibtisch.
Geändert ist nur die Einheit; nachher 36/28 bei 390 px und 72/52 bei
1440 px — höhenunabhängig.

`.querverweis-block` benutzte `--s4`, eine feste Stufe: 32 px bei jeder
Breite, während seine Nachbarn bei 1440 px 79 px polstern. Jetzt wächst er
mit, bleibt aber halb so weit — optisch weiter eine Fußnote.

### 8. Fragenblatt, Teil 5

Sieben Punkte, die **keine Fehler** sind, sondern Entscheidungen. Sie liegen
jetzt beieinander in `FRAGEN-AN-NILS.md` statt verstreut in Befundlisten.

---

## Was sich als falsch erwies

Drei Agentenbefunde haben die Nachprüfung nicht überstanden:

1. **„HRT hat sechs Animationen, die Brain-Regel verlangt eine Idee pro
   Seite."** `src/styles/seiten/hrt.css` zeigt drei Ebenen an **einer**
   gemeinsamen `view-timeline-name` — kommentiert als „Drei
   Geschwindigkeiten, eine Bewegung". Die Regel ist erfüllt, nicht verletzt.

2. **„`/wh2-selfness-b2b/` nennt keine Dauer."** Die Seite schreibt
   „5 Module zu je 90 Minuten als Basiskurs und weitere 5 Module als
   optionaler Aufbaukurs". Der Agent hat nur nach „Std." und „Tage" gesucht.

3. **„Die Bilder müssen auf DPR2-Maß verkleinert werden, das spart
   47,6 kB."** Gemessen stimmt das nur, wenn man knapp für DPR2
   dimensioniert und DPR3-Geräte in Kauf nimmt. Beim Hauptlogo wird die
   Datei beim Verkleinern sogar größer.

Dazu eine eigene Falschmeldung, die ich im Gespräch richtiggestellt habe:
Ich hatte den Titel von `/defence/` mit 61 Zeichen gemeldet — roh gezählt,
mit `&amp;` als fünf Zeichen. Entschlüsselt sind es 57.

---

## Was offen bleibt

**Entscheidungen von Nils** (Teil 5 im Fragenblatt): Du oder Sie — heute
siezen 12 Seiten, duzen 10, und 5 wechseln innerhalb derselben Seite. Sechs
B2B-Seiten ohne Preis, Dauer und Gruppengröße. „Kleine Gruppen" ohne Zahl.
Sechs Referenzen auf `/hrt/`, nur zwei auf der Startseite. Die WHO-Aussage
ohne Fundstelle. Die Garantieformel auf `/nextlevel/`.

**Entscheidung von Connor**: Wie viel Luft zwischen den Abschnitten? Heute
72 px am Handy und 158 px am Schreibtisch, während das Projekt in zwei
eigenen Dateien eine Decke von 64 bzw. 112 px hinschreibt. Eins von beidem
muss weg. Acht Abstände sind mit Absicht groß und bleiben es in jedem Fall.

**Nicht angefasst, weil geschützt**: das Startbild der Startseite. Gemessen
ist es am Handy **1 118 px hoch, also 132 % des Sichtfensters** — man
scrollt 1,3 Bildschirme, bevor Inhalt kommt. Seine Schlagzeile fällt
außerdem aus der Typoskala: 35,2 px statt 42 px am Handy, Gewicht 800 statt
600. Beides bleibt, bis Connor etwas anderes sagt.

**Gemessen, aber bewusst nicht geändert**: Die Überschriften stehen auf acht
Leistungsseiten bei 42 px am Handy und 88 px am Schreibtisch. Zwölf Seiten
liegen bei 28 und 40 px — alle Rechtstexte, die Kaufstrecke und
`/kontakt/`. Sie teilen sich die ruhige Kopffassung ohne Bild, und deren
Regel rechnet als einzige mit einem eigenen `clamp` statt mit dem Token
`--h1`; die Typoskala aus Runde 20 hat sie nicht erreicht. Bei den
Rechtstexten ist das laut Kommentar im Code Absicht. Bei `/kontakt/` fällt
es auf: eine der wichtigsten Seiten trägt am Schreibtisch eine Überschrift
von 40 statt 88 px. Das Umstellen wäre kein Einheitenfehler wie bei der
Kopfzone, sondern ein sichtbarer Eingriff in zwölf Seiten — deshalb steht es
hier und nicht im Code. `/hrt/` liegt mit 30,4 und 45 px dazwischen, weil
sein Startbild ebenfalls in `vh` rechnet.

**Nicht messbar ohne Netz oder Livegang**: Lighthouse (nicht installiert,
Nachinstallieren bräuchte Netz), ob eine Formularnachricht wirklich im
Postfach ankommt, die 95 Links auf `shop.wachstum-hoch-zwei.de`, der
Abgleich mit dem Google-Unternehmensprofil.

---

## Prüfstand am Ende

`werkzeuge/abnahme.sh --schnell` über alle 30 Seiten: html-validate, interne
Links, Text-Wächter, Faktenprüfung (82 bekannte Preiswerte, 4 geduldete
Widersprüche mit ausstehender Antwort), Vorlagenreste, eingefrorene
Zeitleisten, **axe-core WCAG 2.2 AA über 87 Läufe ohne Verstoß**, Layout
über 6 Breiten, Textabschneiden über 3 Engines, Bildgrößen über 7 Breiten,
Trefferflächen, fremde Server, Bewegung, Bedienung, Suchmaschinen.

Das Brain sagt: „Kontaktformular nach dem Livegang mit echter Adresse
testen, stille Formulare sind der häufigste Fehler." Das bleibt der erste
Schritt nach dem Livegang — und solange `formular_ziel` leer ist, hängt
alles am Mailprogramm des Besuchers, das auf Behörden- und Firmenrechnern
oft nicht eingerichtet ist. Genau dort sitzen HRT, Teamberatung und
Raumanmietung.
