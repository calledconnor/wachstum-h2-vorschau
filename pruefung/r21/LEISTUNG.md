# Was die Seite kostet

Gemessen am 2. Januar 2027 auf dem gebauten Stand, Chromium, alle 30
Seiten, je einmal bei 1440 × 900 und einmal bei 390 × 844 Bildpunkten.
Die Zahlen in Klammern sind der schlechteste Wert über alle Seiten.

## Datenmenge beim ersten Besuch

| Art | Handy | Schreibtisch |
|---|---|---|
| HTML | 6 kB (55) | 6 kB (55) |
| CSS | 27 kB | 27 kB |
| JavaScript | 10 kB (16) | 10 kB (16) |
| Schriften | 74 kB | 74 kB |
| Fotos | 29 kB (117) | 44 kB (618) |
| **zusammen** | **155 kB (236)** | **168 kB (737)** |

Der Maßstab aus dem Brain ist ein Bündel unter 300 kB. **Am Handy hält
das jede einzelne Seite**, die schwerste mit 236 kB.

CSS, JavaScript und Schriften sind auf jeder Seite gleich groß, zusammen
111 kB. Das ist der feste Sockel; alles darüber sind Fotos.

## Wie schnell das Hauptbild steht

Einmal ohne Drosselung (direkt vom Messserver) und einmal mit
gedrosseltem 4G, wie Lighthouse es für Handys ansetzt: 1,6 Mbit/s,
150 ms Latenz.

| Seite | Handy, gedrosselt | Schreibtisch, gedrosselt |
|---|---|---|
| `/defence/` | 1076 ms | 1144 ms |
| `/hrt/` | 1084 ms | 1136 ms |
| `/` | 1096 ms | 2224 ms |
| `/gewaltpraevention/` | 1084 ms | 2156 ms |
| `/aktuelle-kurse/` | 1116 ms | 2296 ms |
| `/nextlevel/` | 1116 ms | **3820 ms** |

Der Maßstab ist 2,5 Sekunden. **Am Handy hält das jede Seite mit großem
Abstand.** Am Schreibtisch hält es jede Seite außer `/nextlevel/`.

Verschieben des Layouts beim Laden (CLS): **0 Seiten über 0,02.** Jedes
Bild hat `width` und `height`, nichts springt.

## Warum `/nextlevel/` am Schreibtisch aus der Reihe fällt

Das Hauptbild ist das erste Foto im Kopfband, `fortbildung-seminarraum`.
Dieselbe Datei steht auf `/aktuelle-kurse/` nach 2065 ms — auf
`/nextlevel/` erst nach 3618 ms. Der Unterschied ist nicht die Datei,
sondern die Nachbarschaft: `/nextlevel/` hat vier Kopfbilder statt
einem, und die anderen drei laden gleichzeitig mit.

```
  spaeteste Dateien auf /nextlevel/, gedrosselt
     3618 ms  fortbildung-seminarraum.webp   <- das Hauptbild
     2869 ms  fortbildung-gruppe.webp
     2032 ms  team-besprechung.webp
      971 ms  bricolage-latin-wght-normal.woff2
```

`loading="lazy"` hilft dort nicht: die drei stehen im sichtbaren
Bereich, also lädt der Browser sie sofort. Die Schleife braucht sie aber
frühestens nach acht Sekunden (`photoLoop 32s`, vier Bilder mit −8 s
Versatz).

**Geändert:** Jedes Kopfbild außer dem ersten trägt jetzt
`fetchpriority="low"`. Nachgeprüft, der Browser stuft sie auch so ein:

```
  High     fortbildung-seminarraum.webp
  Low      fortbildung-wh2-weste.webp
  Low      fortbildung-gruppe.webp
  Low      team-besprechung.webp
```

**Am lokalen Messserver ändert das nichts an der Zeit** — 3832 ms
vorher, 3832 ms nachher. Der Messserver spricht HTTP/1.1 und öffnet
sechs Verbindungen nebeneinander; dort starten alle vier Bilder ohnehin
sofort, und eine Rangfolge hat keine Wirkung. Cloudflare Pages liefert
über HTTP/2 mit einer einzigen Verbindung und gewichteten Strömen, dort
ist die Rangfolge das, was zählt. **Gemessen ist der Gewinn also nicht,
nur die Voraussetzung dafür.**

## Was noch möglich wäre, hier aber nicht gemacht wurde

Die Kopfbänder zeigen einen breiten Ausschnitt (1440 × 507), die
Dateien sind aber hoch. Über alle 13 Kopfbilder landet rund die Hälfte
der geladenen Bildpunkte außerhalb des Bandes:

| Datei | Maße | kB | davon sichtbar |
|---|---|---|---|
| `fortbildung-seminarraum` | 1600 × 1163 | 238 | 48 % |
| `fortbildung-gruppe` | 1500 × 1000 | 211 | 53 % |
| `hero-startseite` | 1536 × 1024 | 209 | 53 % |
| `kinder-ausgrenzung` | 1600 × 1066 | 163 | 53 % |
| `kind-superheld` | 1600 × 1067 | 136 | 53 % |
| `team-besprechung` | 1181 × 788 | 110 | 53 % |

Zusammen rund **677 kB**, die sich durch passend zugeschnittene
Band-Fassungen einsparen ließen.

Nicht gemacht, und zwar aus einem Grund: Das Band hat am Handy ein
anderes Seitenverhältnis als am Schreibtisch. Ein `srcset` kann nur die
Größe wechseln, nicht den Zuschnitt — dafür müsste das Kopfband von
`<img>` auf `<picture>` mit `media`-Umschaltung umgebaut werden. Diese
Komponente trägt 13 Seiten. Der Umbau ist richtig, aber er gehört in
eine eigene Runde mit vollständiger Prüfung in allen drei Engines.

Solange das offen ist, betrifft es eine Seite am Schreibtisch. Am Handy,
wo die meisten Besucher herkommen, liegt jede Seite bei rund 1,1
Sekunden.
