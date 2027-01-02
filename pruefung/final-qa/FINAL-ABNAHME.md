# Abschließende Abnahme

**Stand:** Zweig `claude/relaxed-euler-00lcsx`, Commit `26fd2f3`
**Grundlage:** Abschnitt 22 und 24 des Auftrags „Final Quality Assurance &
Performance Engineering"

> „Keine Freigabe allein aufgrund eines erfolgreichen Builds." (§24)

Dieses Dokument sagt, was gemessen wurde, was dabei herauskam, was offen
ist und was ich **nicht** freigeben kann. Es enthält keinen Wert, der nicht
gemessen wurde. Wo eine Messung fehlt, steht das da — nicht ein
plausibler Wert.

---

## 1 · Was geprüft wurde

| | |
|---|---|
| Seiten | 29 Routen, alle statisch gebaut |
| Browser | Chromium 158, Firefox 155, WebKit 26.6 — jeder echt installiert |
| Breiten | 320, 360, 390, 414, 600, 768, 800, 820, 844, 899, 900, 1024, 1100, 1120, 1200, 1280, 1312, 1440, 1680, 1920, 2560 px |
| Prüfsuite | `werkzeuge/abnahme.sh`, **19 Schritte** |
| Pakete dieser Runde | **36 Commits**, jeder mit Befund, Ursache, Messung vorher/nachher |
| Prüfrunden | drei, die dritte unabhängig gegen eine eingefrorene Kopie von `dist/` |

Die 19 Schritte: html-validate · interne Links · Text-Wächter ·
Faktenprüfung · Vorlagenreste · eingefrorene Zeitleisten · axe-core
(WCAG 2.2 AA) · Layout und Überlauf · Abschneiden in drei Engines ·
Bildgrößen · Trefferflächen · Kontrast · Schriftgrößen · CSP · fremde
Server · Bewegung · Bedienung · Suchmaschinen · Browsermatrix.

**Letzter Lauf: alle 19 Schritte bestanden, Beendigungscode 0.**

---

## 2 · Die Kennwerte aus §9

Gemessen mit `werkzeuge/kennwerte.cjs` am oben genannten Commit, drei
Läufe je Route und Profil, Median. Handy heißt: 390 × 844, **vierfache
CPU-Drosselung**, langsames Mobilnetz (400 kbit/s hoch, 1,6 Mbit/s runter,
150 ms Latenz je Richtung).

### Schreibtisch, 1440 × 900, ungedrosselt

| Route | LCP | CLS | TBT | fps | Überlauf | JS-Fehler |
|---|---|---|---|---|---|---|
| `/` | 120 ms | 0 | 0 ms | 61 | 0 | 0 |
| `/raeume/` | 100 ms | 0 | 57 ms | 60 | 0 | 0 |
| `/shop/` | 124 ms | 0 | 0 ms | 61 | 0 | 0 |
| `/hrt/` | 132 ms | 0 | 0 ms | 60 | 0 | 0 |
| `/kontakt/` | 80 ms | 0 | 0 ms | 61 | 0 | 0 |
| `/datenschutz/` | 108 ms | 0 | 0 ms | 61 | 0 | 0 |
| `/ueber-uns/` | 80 ms | 0 | 0 ms | 61 | 0 | 0 |
| `/ferienprogramm/` | 100 ms | 0 | 0 ms | 61 | 0 | 0 |

### Handy, 390 × 844, 4× CPU, langsames Mobilnetz

| Route | LCP | CLS | TBT | fps | Überlauf | JS-Fehler |
|---|---|---|---|---|---|---|
| `/` | 1240 ms | 0 | 102 ms | 61 | 0 | 0 |
| `/raeume/` | 1312 ms | 0 | 164 ms | 61 | 0 | 0 |
| `/shop/` | 1480 ms | 0 | 213 ms | 61 | 0 | 0 |
| `/hrt/` | 1300 ms | **0,005** | 232 ms | 61 | 0 | 0 |
| `/kontakt/` | 1164 ms | 0 | 49 ms | 61 | 0 | 0 |
| `/datenschutz/` | 1444 ms | 0 | 299 ms | 61 | 0 | 0 |
| `/ueber-uns/` | 1144 ms | 0 | 74 ms | 61 | 0 | 0 |
| `/ferienprogramm/` | 1256 ms | 0 | 111 ms | 61 | 0 | 0 |

**Gegen die Marken aus §9:**

| Marke | gefordert | gemessen | |
|---|---|---|---|
| LCP | ≤ 2500 ms | **max 1480 ms** (Handy, gedrosselt) | erfüllt |
| CLS | ≤ 0,1 | **max 0,0096** (`/hrt/`, Handy) | erfüllt |
| JS-Fehler | 0 | **0** auf allen Routen, beiden Profilen | erfüllt |
| horizontale Überläufe | 0 | **0** | erfüllt |
| INP | ≤ 200 ms | **nicht gemessen** | siehe unten |

**INP steht hier bewusst ohne Wert.** INP braucht echte Eingaben echter
Besucher über eine Sitzung hinweg; im Labor lässt sich nur die
Verarbeitungszeit einzelner synthetischer Klicks messen, und das ist nicht
dasselbe. Ersatzweise steht oben TBT: 0 ms am Schreibtisch, 49 bis 299 ms
am gedrosselten Handy. Einen INP-Wert zu erfinden wäre genau das, was §9
verbietet.

### Die letzte verbliebene Layoutverschiebung, auf den Grund gegangen

`/hrt/` hat als einzige Route am Handy eine Verschiebung ungleich null.
Zehn Läufe unter Drosselung, neun davon mit demselben Ergebnis:

```
0,0048  [20,278,350,70] -> [20,278,350,70]   Textknoten "auch wenn es schwierig wird."
0,0048  [248,542,15,15] -> [238,542,15,15]   svg.icon in a.btn in p.hrt-hero-aktion
```

Das Symbol im Heldenknopf rutscht **10 px nach links**, der Text daneben
fließt um. Gegenprobe mit blockierten Schriftdateien: **0,00000 in vier von
vier Läufen.** Es ist also der Schriftwechsel — die Ersatzschrift ist
breiter als Archivo, und wenn die echte Schrift ankommt, wird der Text
schmaler.

Die Einrichtung ist schon so gut, wie sie ohne Eingriff ins Satzbild sein
kann: beide Schriften werden **lokal ausgeliefert**, **vorgeladen**
(`rel="preload"`) und tragen `font-display:swap`. Was bliebe, wäre
`size-adjust` auf den `@font-face`-Regeln. Das verschiebt das Satzbild
**jeder** Seite, und die Schriftwahl ist eine zugesagte
Gestaltungsentscheidung. Für 0,0096 von erlaubten 0,1 — ein Zehntel des
Spielraums — ist das der falsche Tausch. **Bewusst nicht behoben, mit
Messung belegt.**

---

## 3 · Barrierefreiheit (§19)

> „Automatisierte axe-Tests allein gelten nicht als vollständiger
> Nachweis."

**Automatisiert:** 87 axe-Läufe (29 Routen × 320, 390, 1440 px),
WCAG 2.2 AA — **keine Verstöße**.

**Von Hand, über die automatische Prüfung hinaus:**

- **Trefferflächen getastet statt gerechnet.** Nicht der Kasten zählt,
  sondern was an einem Punkt wirklich antwortet. 4580 Elemente in 87
  Seitenläufen. So kam heraus, dass ein Kopierknopf in den Rechtstexten
  zwar groß genug war, aber die **falsche** Fläche belegte — wer knapp
  darunter tippte, kopierte die Telefonnummer statt der Mailadresse. Eine
  Größenprüfung allein sieht so etwas nie.
- **Barrierebaum über CDP** statt über die Playwright-Hilfsfunktion, die es
  nicht mehr gibt. Damit geprüft: Die 3D-Szene auf `/raeume/` trägt
  denselben Knoten wie die Zeichnung, und der Filmknopf auf `/hrt/` heißt
  in jedem Zustand genau eines von zwei Dingen.
- **Tastatur** durch alle acht Nutzerreisen, Fokusfalle im Mobilmenü,
  Escape, inerter Hintergrund.
- **200 % Zoom** und **reduzierte Bewegung** auf jeder Route.
- **Kontrast aus echten Bildpunkten** gemessen, nicht aus CSS-Werten —
  auch über Fotos.
- **Weg zurück nach oben** auf allen 29 Seiten bei 390, 1120, 1440 und
  2560 px: **0 Seiten ohne Weg**.

**Dokumentierte Ausnahme:** In den Rechtstexten gilt für Verweise in
Fließtext und für die Cookie-Tabelle die Schwelle von 24 px aus
WCAG 2.5.8 (AA), nicht 44 px. Das ist eine Entscheidung des Auftraggebers
aus Runde 17, begründet mit über sechzig Zeilen in der Cookie-Tabelle. 23
solche Verweise sind namentlich benannt.

---

## 4 · Was diese Runde gefunden und behoben hat

36 Pakete. Die Befunde, die nicht in einem Bericht standen, sondern mir
beim Nachgehen auffielen:

| Fund | Wirkung |
|---|---|
| Das Logo war auf **jeder** Seite gestaucht | Seitenverhältnis 3,26 statt 5,21 (−37 %) |
| Die **Abschnittsleiste lief nie mit** | `scrollLeft` blieb auf 0; am Handy sah man im letzten Drittel nicht mehr, wo man ist |
| `three` lieferte 443 Namen, gebraucht wurden 18 | −28 % gzip (184 310 → 132 248 B) |
| Vier Fotos ohne kleinere Fassungen | −66 KB am Handy |
| Nach einem Tabwechsel blieb alles stehen | Schmetterlinge und Bildschleife kamen nicht zurück |

Und die Stellen, an denen **ich selbst** falsch gemessen habe und es
gemerkt habe, bevor es in einen Befund wurde — sie stehen alle in
`FEHLER-UND-FIXES.md`:

- `getBoundingClientRect()` gibt den geklemmten Kasten, nicht die
  Textbreite. Meine erste Gegenmessung hätte einen echten Befund
  fälschlich entkräftet.
- `readPixels` gibt nach dem Compositing null — das sah aus, als stünde
  die 3D-Szene still. Sie lief.
- Die Zeilennummern aus einem Agentenbericht waren veraltet, weil meine
  eigenen Änderungen sie verschoben hatten. Statt zu raten ein Skript, das
  die Stellen findet.
- `text-align:right` verschiebt eine überlaufende `nowrap`-Zeile nicht.
  Meine erste Behebung wirkte nur scheinbar; die Verbesserung kam von
  etwas anderem.

---

## 5 · Was offen ist

### 5a · Fragen an Nils — ich kann sie nicht selbst beantworten (§25)

> „Bei fehlenden geschäftlichen Fakten, rechtlichen Freigaben, externen
> Kosten oder produktiven Domainänderungen ist eine Rückfrage
> erforderlich."

Diese Punkte stehen ausführlich in `OFFEN.md`. Kurz:

| | Frage | warum sie blockiert |
|---|---|---|
| **H-5** | Welche Zahlarten gelten wirklich? `/zahlungsweisen/` nennt sieben, die Gebühren widersprechen sich (6,50 € gegen 2,- €), und „Kostenloser Versand innerhalb Deutschlands" steht neben 6,90 € | Preisangaben sind rechtlich bindend |
| **H-6** | Ist ein Datenschutzbeauftragter bestellt (§ 38 BDSG)? | muss im Impressum stehen, wenn ja |
| **H-7** | Bleibt „Weitere Steuern oder Kosten fallen nicht an." stehen? Welches Datum trägt die Datenschutzerklärung? | |
| **H-8** | Welche Passagen der Datenschutzerklärung treffen überhaupt zu? Gemessen setzt die Seite **0 Cookies** und ruft **keinen fremden Server** auf — die Erklärung spricht aber von Bonitätsprüfung, Newsletter, Webanalyse, Kundenkonto, sozialen Netzwerken | eine Erklärung, die mehr behauptet als geschieht, ist auch falsch |
| **H-9** | Gibt es die Kamera-Originale der 15 zu kleinen Fotos? | ohne sie bleiben sie hochgerechnet (bis 533 %) |

Dazu die unbelegten Zahlen aus `R3-INHALT-UND-FAKTEN.md`: drei
verschiedene Altersangaben für Kindertanz, Probetraining 1× gegen 4×,
Coaching 70 € gegen 90 €, HRT-Tagessatz 1.800 € gegen 1.250/3.000 €,
„6 Räume" neben sieben gezählten, sechs Ferienpreise als `Offer` mit
`availability: InStock`, eine USt-IdNr. mit 11 Ziffern ohne `DE`, und zwei
verschiedene Dokumente namens „AGB".

### 5b · Technische Restpunkte, bewusst zurückgestellt

Jeder ist gemessen, keiner ist ein Fehler für Besucher:

| | Befund | warum zurückgestellt |
|---|---|---|
| Schriftmaß-Versatz | CLS 0,0096 auf `/hrt/` | `size-adjust` verschiebt das Satzbild jeder Seite |
| Leerlauf des GSAP-Taktgebers | 192 rAF/3 s außerhalb des Bildes, 0 Zeichenaufrufe | ihn ganz anzuhalten kostete die Szenenanimation (4 Bilder → 2) |
| C-011, C-012, C-018, C-026, C-029 | doppelte Selektoren, drei `!important`, 10 ungenutzte Sprite-Symbole, Stylesheet-Zuschnitt, Schrift-Subsetting | Aufräumarbeit ohne sichtbare Wirkung |

---

## 6 · Was ich freigebe und was nicht

**Freigegeben, weil gemessen:** Technik, Darstellung, Bewegung,
Barrierefreiheit und Kennwerte auf allen 29 Routen, in drei Engines, über
21 Breiten. Die Marken aus §9 sind eingehalten, INP ausgenommen und
begründet.

**Nicht freigegeben:**

1. **Die Inhalte mit Rechtsfolge** — Preise, Zahlarten, Versandkosten,
   Datenschutzerklärung, Impressum. Solange H-5 bis H-8 offen sind, kann
   ich nicht bestätigen, dass auf der Seite steht, was gilt. Das ist keine
   technische Frage, und ich darf sie nicht selbst entscheiden.
2. **Der produktive Livegang.** Cloudflares Production-Branch dieses
   Vorschau-Projekts ist `claude/relaxed-euler-00lcsx`. Für die echte
   Kundendomain braucht es Nils' ausdrückliche Freigabe — und sinnvoll
   erst, wenn Punkt 1 geklärt ist.

**Pull Request:**
[calledconnor/wachstum-h2-vorschau#1](https://github.com/calledconnor/wachstum-h2-vorschau/pull/1)
