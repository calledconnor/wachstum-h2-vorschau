# Bewegungs-Storyboards

**Stand:** Zweig `claude/relaxed-euler-00lcsx`
**Grundlage:** Masterprompt Runde 19 · ergänzt um §8 des Auftrags „Final
Quality Assurance"

Jede Bewegung dieser Seite steht hier mit Auslöser, Spanne, Verhalten bei
reduzierter Bewegung und dem, was gemessen wurde. Kein Eintrag beschreibt
eine Absicht — nur das, was der Browser tatsächlich tut.

---

## 1 · Das Inventar

**27 Keyframes im Projekt, 27 davon zugewiesen, 0 ohne Verwendung.**
(Ein 28. — `ringeDreht` — war tot und wurde entfernt, siehe Paket 33 in
`FEHLER-UND-FIXES.md`.)

| Name | Datei | Auslöser | bei reduzierter Bewegung |
|---|---|---|---|
| `heroTitel` | `home.css:80` | Seitenaufbau, einmal | angehalten |
| `claimZeile` | `home.css:91` | Seitenaufbau, einmal | angehalten |
| `kenBurns` | `hilfen.css:31` | Dauerschleife, 30 s | angehalten |
| `photoLoop` | `komponenten.css:369` | Dauerschleife, 16 s | angehalten |
| `photoLoopZwei` | `komponenten.css:375` | Dauerschleife, 16 s, versetzt | angehalten |
| `heranfahren` | `komponenten.css:394` | Sichtbarkeit | angehalten |
| `falterZug` | `komponenten.css:1144` | Dauerschleife, nur `.im-bild` | angehalten |
| `falterPendel` | `komponenten.css:1147` | Dauerschleife, nur `.im-bild` | angehalten |
| `falterSchlag` | `komponenten.css:1150` | Dauerschleife, nur `.im-bild` | angehalten |
| `chronikLinieQuer` | `grafik.css:309` | Sichtbarkeit | angehalten |
| `chronikLinieHoch` | `grafik.css:334` | **Scroll** `view()` | eigener Block, entfällt |
| `chronikRing` | `grafik.css:360` | **Scroll** `view()` | eigener Block, entfällt |
| `bandRand` | `grafik.css:477` | **Scroll** `scroll(self inline)` | bewegt nichts, nur Zustand |
| `eskalationSatz` | `grafik.css:606` | **Scroll** `view()` | eigener Block, entfällt |
| `eskalationNaeher` | `grafik.css:622` | **Scroll** `view()` | eigener Block, entfällt |
| `eskalationLinie` | `grafik.css:631` | **Scroll** `view()` | eigener Block, entfällt |
| `kompassFuellen` | `grafik.css:742` | **Scroll**, sechs eigene Zeitleisten `--kompass-0…5` | eigener Block, entfällt |
| `distanzRing` | `grafik.css:849` | **Scroll**, fünf Zeitleisten `--distanz-0…4` | eigener Block, entfällt |
| `distanzWeg` | `grafik.css:868` | **Scroll** `view()` | eigener Block, entfällt |
| `bandAuf` | `grafik.css:1073` | **Scroll** `view()` | eigener Block, entfällt |
| `bandAufHoch` | `grafik.css:1083` | **Scroll** | eigener Block, entfällt |
| `hrtFilmAuf` | `hrt.css:138` | Seitenaufbau | eigener Block, entfällt |
| `hrtRingZeichnen` | `hrt.css:145` | **Scroll** `view()` | eigener Block, entfällt |
| `hrtFilmWeg` | `hrt.css:170` | **Scroll** `exit` | eigener Block, entfällt |
| `hrtGrundWeg` | `hrt.css:175` | **Scroll** `exit`, ab 901 px | eigener Block, entfällt |
| `hrtGrundWegSchmal` | `hrt.css:553` | **Scroll** `exit`, bis 900 px | globale Regel hält sie an |
| `hrtTextWeg` | `hrt.css:192` | **Scroll** `exit 40 %` bis `exit 100 %` | eigener Block, entfällt |

**13 der 27 hängen an einer Scroll-Zeitleiste**, keine einzige an einem
Scroll-Zuhörer mit eigener Rechnung. Das ist der Grund, warum die
Bewegung beim Zurückscrollen exakt rückwärts läuft: Es gibt keinen
Zustand, der auseinanderlaufen könnte.

---

## 2 · Reduzierte Bewegung, gemessen statt behauptet

Die meisten Bewegungen stehen in einem eigenen
`@media (prefers-reduced-motion: no-preference)`-Block und entstehen bei
reduzierter Bewegung gar nicht erst. Für den Rest greift eine globale
Regel in `reset.css`:

```css
@media (prefers-reduced-motion:reduce){
  *{ animation-duration:.001ms !important; animation-iteration-count:1 !important; … }
}
```

**Gegenprobe** über sieben Routen (`/`, `/hrt/`, `/raeume/`, `/defence/`,
`/ueber-uns/`, `/selfness/`, `/nextlevel/`), jede einmal ganz
durchgescrollt, `reducedMotion: 'reduce'`:

| Engine | Elemente mit Animationsnamen | davon noch laufend |
|---|---|---|
| Chromium | 1 | **0** |
| Firefox | 0 | **0** |
| WebKit | 1 | **0** |

Laufend heißt hier: Dauer über 0,01 ms oder unendliche Wiederholung. Es
läuft nichts.

---

## 3 · Die drei großen Bewegungsmomente

### 3a · Das Haus, das auseinanderfährt (`/raeume/`, ab 900 px)

Eine Three.js-Szene an einer GSAP-ScrollTrigger-Zeitleiste. Drei Etagen
fahren beim Scrollen auseinander, ein Raum lässt sich hervorheben.

**Geprüft:**

| | |
|---|---|
| Schwelle | **900 px auf den Pixel genau**: bei 390, 768 und 899 px werden `three`, `gsap` und `ScrollTrigger` **nicht geladen**, kein Canvas; bei 900 und 1440 px alle drei geladen |
| Bündelgröße | 132 248 B gzip (vorher 184 310 B, −28 %), nachdem der Import von 443 auf 18 Namen zusammengestrichen wurde — Szenenbild byteidentisch |
| läuft sie wirklich? | vier Bildschirmfotos über die Scrollstrecke, vier verschiedene Bilder: `82adbcb7dd88`, `27fe47a8946a`, `f99768358dd6`, `6668eb4851a6` |
| Leerlauf | außerhalb des Bildes 192 rAF/3 s bei **0 Zeichenaufrufen** — bekannter Rest, siehe Paket 34 |
| GL-Kontext | wird bei `pagehide` freigegeben (`isContextLost()` = true) |
| Rückfallebene | SVG-Zeichnung mit demselben Barrierebaum-Knoten und seit Paket 34 derselben Hervorhebung |

**Eine Messfalle, die hier eine Stunde gekostet hat:** `readPixels` auf
einem WebGL-Canvas gibt nach dem Compositing null, weil
`preserveDrawingBuffer` aus ist. Das sieht aus wie eine stehende Szene.
Gemessen wird deshalb über Bildschirmfotos.

### 3b · Die Schmetterlinge (`/ueber-uns/`, Startseite)

Drei verschränkte Dauerschleifen (`falterZug`, `falterPendel`,
`falterSchlag`), die nur laufen, solange `.im-bild` gesetzt ist. Ein
IntersectionObserver mit 48 px Vorlauf setzt und nimmt die Klasse.

**Geprüft:** Nach einem Tabwechsel blieb früher alles stehen — die Klasse
wurde beim Verstecken entfernt, aber beim Zurückkommen nicht neu gesetzt,
weil `observe()` auf ein bereits beobachtetes Element laut Spezifikation
nichts tut (*„If target is in this's internal [[ObservationTargets]]
slot, return."*). Jetzt wird beim Zurückkommen neu verbunden. Gemessen
vorher 0 von 1, nachher **1 von 1 in allen drei Engines**.

### 3c · Der Heldenbereich auf `/hrt/`

Film, Grund und Text verlassen das Bild beim Scrollen, jedes an einer
eigenen Spanne. Hier saßen drei Befunde:

| Befund | vorher | nachher |
|---|---|---|
| Der Kopftext war nie voll deckend | 0,937 bei scrollY 0, 0,736 bei 200, Ende 0,25 | **1,0 / 1,0 / Ende 0** |
| Der Filmknopf wurde beim Umschalten schmaler | 127 px → 121 px, CLS 0,00006 | **127 px durchgehend, CLS 0,00000** |
| Zwei gleichnamige `@keyframes hrtGrundWeg` | funktionierte nur, weil die schmale Fassung später im Dokument steht | eigener Name `hrtGrundWegSchmal`, eigene Zuweisung |

Zum letzten Punkt: Keyframes in einer nicht zutreffenden Medienabfrage
gelten nicht, deshalb stimmte das Ergebnis — bei 390 px `-50% -50%`
(passend zu `left:50%`), bei 1440 px `0 -49,76%` (passend zu `right`). Es
hing aber allein an der Reihenfolge im Dokument. Wer die Blöcke
vertauscht, verschiebt das Bild am Handy um die halbe eigene Breite, und
nichts warnt davor.

**Nach der Umbenennung gemessen**, Deckkraft und senkrechter Versatz über
die Scrollstrecke:

| | scrollY 0 | 300 | 700 | 1100 |
|---|---|---|---|---|
| 390 px | 0,80 / −50 % | 0,78 / −49,4 % | 0,31 / −36,7 % | **0,00 / −28 %** |
| 1440 px | 0,99 / −49,8 % | 0,56 / −39,3 % | **0,00 / −26 %** | 0,00 / −26 % |

Chromium und WebKit auf die zweite Nachkommastelle gleich. Firefox kennt
`animation-timeline: view()` nicht; dort steht das Bild in seiner Ruhelage
— vollständig, nur unbewegt.

---

## 4 · Was bewusst nicht animiert wird

Aus den 13 Verboten des Auftrags, hier als Positivliste dessen, was
geprüft wurde und **nicht** vorkommt:

- keine Zählanimationen
- kein Parallax auf Fotos, keine Partikel, keine Cursor-Effekte
- keine Ladeanimation vor dem Inhalt
- keine Scroll-Übernahme, kein künstlich weiches Scrollen
- keine Einblendung auf jedem Abschnitt — Bewegung gibt es nur dort, wo
  sie etwas erzählt

Geprüft wird das in Schritt 16 des Abnahmelaufs („Bewegung") und in
Schritt 6 („eingefrorene Zeitleisten"), beide bei jedem Lauf bestanden.
