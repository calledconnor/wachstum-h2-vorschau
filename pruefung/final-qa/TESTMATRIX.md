# Testmatrix: welche Prüfung lief womit, wie oft

**Stand:** Zweig `claude/relaxed-euler-00lcsx`
**Grundlage:** Masterprompt Runde 19 · §5, §21 und §23 des Auftrags
„Final Quality Assurance"

Dieses Blatt ist die Querverbindung: **Prüfung × Engine × Breite × Umfang.**
`BROWSER-MATRIX.md` beschreibt die Engines, `TESTABDECKUNG.md` beschreibt
die Interaktionen — hier steht, was beides zusammen abdeckt und was nicht.

---

## 1 · Die Prüfsuite

Ein Befehl, 19 Schritte, Beendigungscode 0 oder Abbruch:

```bash
bash werkzeuge/abnahme.sh --schnell
```

| # | Schritt | Engines | Breiten | Umfang |
|---|---|---|---|---|
| 0 | bauen | — | — | 29 Routen, Server wird neu gestartet |
| 1 | html-validate | — | — | alle gebauten Seiten |
| 2 | interne Links | — | — | jeder Verweis und Anker |
| 3 | Text-Wächter | — | — | verbotene Zeichen, Emojis als Grafik |
| 4 | Faktenprüfung | — | — | jeder Preis gegen `src/data/*.json`, Nils' Entwürfe, Shop-Stand |
| 5 | Vorlagenreste | — | — | unausgefüllte Mustertexte |
| 6 | eingefrorene Zeitleisten | Chromium | 1440 | Animationen, die hängenbleiben |
| 7 | axe-core (WCAG 2.2 AA) | Chromium | 320, 390, 1440 | **87 Läufe** |
| 8 | Layout und Überlauf | Chromium | 320–2560 | waagerechter Überlauf je Route |
| 9 | Abschneiden | **alle drei** | 320, 390, 1440 | abgeschnittener Text je Element |
| 10 | Bildgrößen | Chromium | 7 Breiten | **420 Einbindungen** |
| 11 | Trefferflächen | Chromium | 320, 390, 1440 | **4580 Elemente**, getastet |
| 12 | Kontrast | Chromium | 390, 1440 | aus echten Bildpunkten, auch über Fotos |
| 13 | Schriftgrößen | Chromium | 320, 390 | kleinste wirksame Größe je Route |
| 14 | CSP | — | — | Inline-Stile, Inline-Skripte, `style`-Attribute |
| 15 | fremde Server | **alle drei** | 390, 1440 | jede Anfrage im Netzprotokoll |
| 16 | Bewegung | **alle drei** | 390, 1440 | Animationen, reduzierte Bewegung |
| 17 | Bedienung | **alle drei** | 390, 1440 | Tastatur, Fokus, Mobilmenü |
| 18 | Suchmaschinen | — | — | Titel, Beschreibungen, strukturierte Daten, Sitemap |
| 19 | Browsermatrix | **alle drei** | je Breite | gleiche Seite, drei Engines |

**Letzter Lauf: 19 von 19 bestanden.** In dieser Runde lief die Suite
**zehnmal**; ein Lauf schlug an Schritt 7 fehl, weil eine npm-Installation
`axe-core` aus `node_modules` gerissen hatte — wieder hergestellt, danach
bestanden. Dieser Fehlschlag steht in `FEHLER-UND-FIXES.md`, weil ein
Prüflauf, der nicht lief, nicht als bestanden gilt.

---

## 2 · Engines und Breiten

| | Chromium 158 | Firefox 155 | WebKit 26.6 |
|---|---|---|---|
| Darstellung, Abschneiden | ja | ja | ja |
| Trefferflächen | ja | gezielt | gezielt |
| Bewegung, reduzierte Bewegung | ja | ja | ja |
| Scroll-Zeitleisten (`animation-timeline`) | **ja** | **nein** | **ja** |
| WebGL2 / 3D-Szene | ja | kopfloser Lauf ohne | ja |
| Kennwerte (LCP, CLS, TBT) | ja | — | — |
| axe-core | ja | — | — |

**21 Breiten:** 320, 360, 390, 414, 600, 768, 800, 820, 844, 899, 900,
1024, 1100, 1120, 1200, 1280, 1312, 1440, 1680, 1920, 2560 px.

Die krummen Werte sind keine Zierde. 899/900 ist die Schwelle der
3D-Szene, 1100 der Umschaltpunkt der Navigation, 1120 der des
Nach-oben-Knopfs, 1312 eine Breite, bei der ein Raster früher umbrach.
Jede wurde wegen eines Befundes aufgenommen.

---

## 3 · Was nur eine Engine kann — und was das bedeutet

`animation-timeline` fehlt in Firefox 155. Dreizehn der 27 Animationen
hängen daran. In Firefox stehen die betroffenen Elemente deshalb in ihrer
Ruhelage: **vollständig sichtbar, nur unbewegt.** Das ist geprüft, nicht
angenommen — jeder Endzustand wurde als Grundzustand gesetzt, damit dort
nichts halbdurchsichtig oder halb gezeichnet stehen bleibt. Die Befunde
R3-03 (Distanzringe bei 0,28 statt 1) und R3-04 (Kopftext bei 0,937 statt
1) kamen genau daher.

Eine Ausnahme brauchte eine eigene Lösung: Der Verlauf am Ende der
Wischleiste verschwand in Firefox nie, weil er an
`scroll(self inline)` hängt. Dort setzt jetzt ein Scroll-Zuhörer eine
Klasse — **nur** wenn es die Zeitleiste nicht gibt.

---

## 4 · Was diese Matrix nicht abdeckt

Ehrlichkeitshalber, weil eine Matrix ohne diesen Abschnitt mehr verspricht,
als sie hält:

| | warum nicht |
|---|---|
| **Echte Geräte** | Alles lief in kopflosen Engines auf Linux. Ein echtes iPhone kann anders umbrechen, und eine echte Grafikeinheit hat andere Grenzen. |
| **Safari auf macOS/iOS** | Geprüft wurde WebKit 26.6, nicht Safari. Die Engine ist dieselbe Grundlage, die Umgebung nicht. |
| **INP** | Braucht echte Eingaben echter Besucher. Ersatzweise steht TBT in `FINAL-ABNAHME.md`. |
| **Formularabsendung** | Nach §15 ausdrücklich nicht ausgelöst. Geprüft wurde bis zum abgefangenen Request, nie darüber hinaus. |
| **Live-Shop und Zahlungsabwicklung** | Nicht Teil dieses Projekts; nur lesend und höchstens einmal je Sekunde berührt. |
| **Dauerlast** | Kein Test über Stunden. Die Haldenmessung ging über fünf Seitenwechsel, nicht über fünfhundert. |
