# Gestalterische Richtung, Runde 19

Stand: 23.12.2026 · Zweig `claude/relaxed-euler-00lcsx`

Dieses Dokument beschreibt, was in Runde 19 gestalterisch entschieden
wurde, woran die Entscheidung gemessen wurde und was verworfen ist. Es
ist kein Stimmungsbild, sondern eine Begründung: zu jeder Festlegung
steht, welches Problem sie löst.

---

## 1. Die Diagnose

Der Auftrag lautete, auf das Niveau einer individuell entwickelten
Agentur-Website zu kommen. Vorher sah die Seite nach Baukasten aus. Die
Ursachen waren nicht fünfzig Kleinigkeiten, sondern vier Dinge.

### 1.1 Eine Filterschicht über allen Fotos

```css
.photo-loop img   { filter: grayscale(1) contrast(1.15) brightness(.8); }
.photo-frame::after { background: var(--copper); mix-blend-mode: color; }
```

Jedes Foto der Seite lief durch dieselbe Entfärbung und bekam dieselbe
Kupferschicht darüber. Das Ergebnis war auf allen Seiten dasselbe braune
Bild. Auf `/defence/` war im Kopfbereich nichts mehr zu erkennen: der
Trainer, die Kinder, die roten Matten, das eigene Logo auf dem Shirt —
alles verschwand in einer Fläche.

Eine Filterschicht über allem sieht immer nach Filterschicht aus, nie
nach Fotografie. Und sie nimmt genau das weg, was ein Betrachter sucht:
Ist das eine echte Halle? Sind das echte Kinder? Sieht das nach einem
Ort aus, an den ich mein Kind bringe?

Dazu kam, dass alle Menschen denselben Hautton bekamen. Der Masterprompt
verlangt in 4.2 ausdrücklich natürliche Hauttöne.

**Entschieden:** `saturate(.94) contrast(1.06)`. Eine Abstimmung, keine
Verkleidung. Lesbarkeit macht nicht mehr der Filter, sondern ein Verlauf
genau dort, wo Text steht.

### 1.2 Gleiche Blöcke statt Abschnitte

`/defence/` bestand aus fünf `article.angebot` hintereinander. Jeder:
Text links, Bild rechts, gleiche Größe, gleicher Abstand. Jeder Block
sah gleich wichtig aus, also war keiner wichtig. Wer ein neunjähriges
Kind hat, musste fünf lange Texte lesen, um zu erfahren, dass vier davon
nicht gemeint sind.

**Entschieden:** die vier Abschnittstypen aus Masterprompt 4.1 als echte
Komponenten. Siehe Abschnitt 3.

### 1.3 Text vor Fotos, ohne dass es jemand geprüft hatte

axe-core meldet Text vor einem Foto nicht als Verstoß, sondern als
„nicht prüfbar" — das Werkzeug kann den Hintergrund nicht lesen. Dadurch
war nie aufgefallen, dass der Startseiten-Claim bei 2,28:1 lag und die
Dachzeile der Privatkunden-Spalte bei 1,61:1. Nötig sind 4,5:1.

**Entschieden:** ein eigenes Werkzeug, das die echten Bildpunkte unter
jeder Textzeile ausliest (`werkzeuge/kontrast-foto.cjs`). Gestaltung vor
Fotos wird ab jetzt gemessen, nicht geschätzt.

### 1.4 Überschriften, die mitten im Wort brachen

`hyphens:manual` auf h1 bis h4 sollte Trennstriche in Schlagzeilen
verhindern. Zusammen mit dem vom Fließtext geerbten
`overflow-wrap:break-word` entstand das Gegenteil:
„Selbstverteidigun / g" — auf drei Seiten bei fünf Bildschirmbreiten.

**Entschieden:** trennen ja, aber nur mit Strich und erst ab vierzehn
Zeichen. Brüche ohne Trennstrich: von 19 auf 0.

---

## 2. Die Mittel

### 2.1 Fotografie

| | vorher | jetzt |
|---|---|---|
| Behandlung | `grayscale(1) contrast(1.15) brightness(.8)` | `saturate(.94) contrast(1.06)` |
| Duoton | Kupferfläche mit `mix-blend-mode:color` | entfällt |
| Lesbarkeit | Vollflächiger Verlauf über dem ganzen Bild | Verlauf nur über der Textseite |
| Bewegung | `kenBurns 26s infinite` | `heranfahren 3s`, einmal |

Ausnahme Startseite: Dort trägt der Kopfbereich Text über der ganzen
Fläche — Titel, Claim und zwei Spalten. Das ist der einzige Ort, an dem
ein Schleier über dem ganzen Bild berechtigt ist.

Zweite Ausnahme: `brightness(.38)` auf dem Startseiten-Bild bleibt, weil
der Kontrastnachweis daran hängt. Die Entfärbung ist auch dort weg.

### 2.2 Farbe

Kupfer hat zwei Rollen, und sie sind nicht dieselbe Farbe:

| Rolle | Wert | Kontrast |
|---|---|---|
| Fläche (Knöpfe, Striche) | `--copper` `#E8631F` | — |
| Text auf hellem Grund | `--copper-dim` `#A84413` | 5,50:1 auf `--paper` |
| Text auf dunklem Grund | `--copper-light` `#F0854A` | 7,69:1 auf `--ink-deep` |

**Kupfer ist keine Textfarbe vor Fotos.** `--copper-light` hat eine
Helligkeit von 0,30. Damit es vor einem Foto 4,5:1 erreicht, müsste der
Grund unter 45 von 255 liegen — der Schleier müsste auf 82 Prozent. Dann
sieht man vom Foto nichts mehr. Der Startseiten-Claim steht deshalb in
Papierweiß; Kupfer bleibt dort, wo der Grund gesetzt ist statt
fotografiert.

### 2.3 Typografie

Schriften bleiben Bricolage Grotesque (Anzeige) und Archivo (Text) —
vom Kunden freigegeben, kein Grund zur Änderung.

Größen nach Masterprompt 4.2, gemessen am Handy bei 390 px:

| | Vorgabe | gesetzt |
|---|---|---|
| H1 | 36–44 px | `clamp(2.25rem, …, 3.75rem)` |
| H2 | 28–34 px | `clamp(1.75rem, 1.35rem + 1.7vw, 2.15rem)` |
| H3 | 20–24 px | `clamp(1.15rem, 1.05rem + .45vw, 1.35rem)` |
| Fließtext | 16–18 px | 16 px, geprüft: 687 Elemente, 0 darunter |
| Zeilenhöhe | 1.5–1.65 | 1.6 im Fließtext |
| Lesespalte | 55–72 Zeichen | `--mass: 68ch` |

### 2.4 Abstände

Vier Stufen statt frei gewählter Werte:

```
--luft-eng    clamp(24px,  4vw,  40px)   innerhalb eines Abschnitts
--luft        clamp(40px,  6vw,  72px)   zwischen Abschnitten
--luft-weit   clamp(56px,  8vw, 104px)   vor und nach einer Zäsur
--luft-zaesur clamp(72px, 11vw, 152px)   zwischen Kapiteln
```

Stoßen zwei Abschnitte aneinander, verzichtet der zweite auf seine obere
Luft. Sonst wären es bis zu 144 px — mehr als 4.2 erlaubt.

---

## 3. Die vier Abschnittstypen

Neue Komponenten unter `src/components/abschnitt/`, Stile in
`src/styles/abschnitte.css`. Keiner von ihnen ist eine Karte: kein
Rahmen, kein Schatten, keine getönte Fläche. Was sie trennt, ist Luft
und höchstens eine Haarlinie.

### Reportage — `Reportage.astro`

Zeigt eine Sache dort, wo sie stattfindet. Großes echtes Foto, daneben
der Text, darunter eine Bildunterschrift, die sagt, was zu sehen ist.

Steuerung: `seite="links|rechts"` wechselt die Bildseite von Abschnitt
zu Abschnitt — daraus entsteht der Rhythmus, den fünf gleiche Blöcke
nicht haben. `gross={true}` gibt es genau einmal pro Seite, für das
Angebot, das die Seite trägt.

Am Handy läuft das Foto bis an den Bildschirmrand. Ein Foto mit 16 px
Luft ringsum sieht aus wie ein Bild in einem Dokument; eines, das den
Rand berührt, sieht aus wie eine gestaltete Seite.

In der großen Fassung bleibt das Foto ab 1060 px in seiner Spalte
stehen, während der Text daran vorbeiläuft. Ohne das stünden rechts
neben den unteren zwei Dritteln des Textes rund 450 leere Bildpunkte.
Das ist keine Scroll-Übernahme: die Seite scrollt normal, nur dieses
eine Element hält.

### Entscheidung — `Entscheidung.astro`

Beantwortet die Frage, die ein Besucher wirklich hat: Welches davon ist
meins? Eine Beschreibungsliste, kein Raster: links die Wahl, in der
Mitte für wen, rechts Zeit und Preis untereinander, damit man die Preise
vergleichen kann.

Die ganze Zeile ist der Link, nicht nur die Überschrift. Wer auf dem
Handy den Preis antippt, meint den Eintrag. Nebenbei ist die
Trefferfläche damit immer groß genug.

Ohne Grundstrich unter den Überschriften. Fünf unterstrichene Zeilen
untereinander sehen aus wie eine Linkliste von 2003; hier ist ohnehin
jede Zeile ein Weg. Beim Zeigen und beim Tastaturfokus kommt der Strich
zurück.

### Beleg — `Beleg.astro`

Zahlen und Aussagen, die nachprüfbar sind. **Regel: jede Zahl muss aus
`data/*.json` oder aus einem von Nils freigegebenen Text stammen.** Gibt
es keine Quelle, kommt der Abschnitt nicht auf die Seite. Keine
Zählanimation (Verbot 8) — eine Zahl, die hochzählt, sagt nichts über
die Zahl, nur etwas über die Webseite.

`dunkel={true}` macht aus ihm eine Zäsur zwischen zwei hellen
Abschnitten.

### Erklärbild — `Erklaerbild.astro`

Eine selbst gezeichnete Grafik, die etwas zeigt, das in Worten
umständlich wäre — und daneben derselbe Inhalt als Text, damit die
Grafik nirgends die einzige Quelle ist.

Regeln: Es muss etwas erklären, das ohne Bild schlechter zu verstehen
ist; jede Angabe stammt aus den Daten der Seite; die Grafik trägt
`aria-hidden`, weil ihr Inhalt daneben als Satz steht; keine Zeichen aus
einer Schriftart als Symbol.

---

## 4. Das erste Erklärbild: die Altersleiter

Auf `/defence/`, zur Frage, die jeder Elternteil zuerst hat: In welche
Gruppe gehört mein Kind?

Eine Achse von 6 bis 20 Jahren, darauf drei Spannen: Minis ab 6, Maxis
ab 10 und Jugendliche, Erwachsene mit offenem Ende nach rechts. Alle
drei Angaben stehen wörtlich im freigegebenen Text der Seite.

**Warum kein SVG.** Eine Zeichnung mit Beschriftung skaliert mit ihrer
Breite: bei 720 Einheiten viewBox und 320 px Bildschirm wird aus 14 px
Schrift 6 px. Ein zweites SVG nur fürs Handy wäre dieselbe Grafik
zweimal gepflegt. Hier tragen Position und Länge die Aussage, nicht die
Form — das kann CSS genauso, und die Schrift bleibt echte Schrift in
echter Größe.

Am Handy kippt die Leiter in die Senkrechte. Waagerecht hätte jede Bahn
bei 390 px einen Zentimeter Platz.

---

## 5. Verworfene Entwürfe

**Karte als Entscheidungshilfe.** Die acht Trainingsorte auf einer Karte
rund um Büdelsdorf zu zeigen, wäre das stärkste Bild dieser Seite
gewesen — und genau das, was eine Konkurrenzseite nicht hat. Verworfen,
weil ich keine belastbaren Koordinaten habe. Positionen nach Gefühl zu
setzen hieße, Fakten zu erfinden; das verbietet der Auftrag. Steht in
`RESTPUNKTE.md` als Vorschlag für Nils, falls er die Lagen bestätigen
mag.

**Eskalationsleiter als Erklärbild.** „Vorbeugen → Erkennen → Ansprechen
→ Verteidigen" wäre eine schöne Grafik zum pädagogischen Ansatz. Im
freigegebenen Text steht nur, dass „die Eskalation eines Konfliktes
verhindert" werden soll und es „taktische und vorbeugende Techniken"
gibt. Die vier Stufen wären meine Erfindung. Verworfen.

**Angebot „Muay Thai für Kinder" streichen.** Der Abschnitt hat zwei
Sätze und trägt eine Seite nicht. Ihn ganz in die Entscheidungsliste zu
verlegen wäre gestalterisch sauberer gewesen. Verworfen, weil das eine
Geschäftsentscheidung über ein bezahltes Angebot ist und mir nicht
zusteht. Er bleibt als eigener Abschnitt, mit dem Hallenfoto.

**Weißer Kasten hinter dem HRT-Logo**, **Kachelung von „Wer
dahintersteht"**, **runde Knöpfe**, **KI-Schrift** — vom Kunden in
früheren Runden abgelehnt, nicht wieder aufgegriffen.

**Rückkehr zu Literata.** Nicht ohne Freigabe.

---

## 6. Gemessen, nicht behauptet

Alle Zahlen in diesem Dokument stammen aus Läufen am gebauten Stand,
nicht aus Schätzungen. Die Werkzeuge liegen unter `werkzeuge/`:

| Werkzeug | was es misst |
|---|---|
| `kontrast-foto.cjs` | echte Bildpunkte unter jeder Textzeile |
| `kontrast-pruefen.cjs` | Hintergründe von der Wurzel nach unten zusammengerechnet |
| `wortbruch.cjs` | Überschriften, die ohne Trennstrich brechen |
| `axe-pruefen.cjs` | WCAG-Verstöße und Klickflächen |
| `layout-pruefen.cjs` | Überläufe bei sechs Breiten |
| `css-tot.cjs` | Selektoren, die auf keiner Route greifen |

Die Ergebnisse stehen in `TESTMATRIX.md`.
