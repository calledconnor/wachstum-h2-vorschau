# Lighthouse Mobile — vorher und nachher

Gemessen in dieser Umgebung: Chrome ohne Erweiterungen, Lighthouse im
Mobil-Profil (gedrosseltes Netz und CPU), gegen einen lokalen
Testserver. Der liefert **ohne Komprimierung und ueber HTTP/1.1** —
Cloudflare Pages liefert Brotli ueber HTTP/3. Die Ladezeiten sind hier
also eher zu hoch als zu niedrig; die CPU-Werte stimmen.

## Startseite

| | vorher | nachher |
|---|---|---|
| Leistung | **68** | **94** |
| Blockierter Hauptthread (TBT) | **1450 ms** | **20 ms** |
| Groesstes Element (LCP) | 3,0 s | 2,9 s |
| Layoutsprung (CLS) | 0 | 0 |
| Barrierefreiheit | 100 | 100 |
| Beste Praxis | 100 | 100 |
| SEO | 100 | 100 |

## /defence/

| | vorher | nachher |
|---|---|---|
| Leistung | 86 | **97** |
| TBT | 440 ms | **30 ms** |
| LCP | 2,5 s | 2,5 s |

## /shop/

| | vorher | nachher |
|---|---|---|
| Leistung | 94 | 94 |
| TBT | 60 ms | 70 ms |
| LCP | 3,0 s | 2,9 s |

## Woher die 1450 ms kamen

Aus dem Quelltext gezaehlt, alles auf der Startseite gleichzeitig:

* **3 Gauss-Weichzeichner im SVG** (`stdDeviation` 34, 13, 9) ueber
  grossen Formen. iOS rechnet SVG-Filter auf der CPU, bei jedem Bild.
* **18 Blaetter + 22 Halme + 9 Schmetterlinge** mit je eigener
  Dauerschleife — 49 gleichzeitig laufende Animationen.
* **4 Ebenen mit Scroll-Parallaxe** im Markenabschnitt, nachgerechnet
  bei jedem Scroll-Ereignis.
* **Neigung unter dem Zeiger** mit `pointermove` auf jeder Karte und
  jedem Foto.

## Was dagegen gemacht wurde

| Massnahme | Wirkung |
|---|---|
| SVG-Hintergrund → vorab weichgezeichnetes WebP (**8,4 KB**) | 3 Filter und 40 Animationen weg |
| Scroll-Parallaxe des Hintergrunds entfernt | kein Rechnen beim Scrollen |
| Zeiger-Neigung entfernt | keine `pointermove`-Handler mehr |
| Hero-Parallaxe entfernt | kein Rechnen beim Scrollen |
| Schmetterlinge 9 → 5, Weichzeichner → Farbverlauf | letzter SVG-Filter weg |
| Hero-Bild wird vorgeladen | LCP wird frueher entdeckt |

## Was offen bleibt

**LCP 2,9 s statt unter 2,5 s.** Lighthouse nennt als groessten Posten
„render-blocking requests, 880 ms" fuer die fuenf Stylesheets. Dieser
Wert stammt vom lokalen Server ohne Komprimierung: 91 KB CSS roh,
mit Brotli etwa 15 KB. Auf Cloudflare faellt der Posten weitgehend weg.
Nachmessen laesst sich das nur an der echten Auslieferung
(`*.pages.dev`), die aus dieser Umgebung nicht erreichbar ist.

Ich habe **kein CSS entfernt**, obwohl Lighthouse 52 KB als ungenutzt
meldet: die Abdeckungsmessung ueber mehrere Seiten ist unzuverlaessig
(sie meldet `bausteine.css` mit 0 Prozent, obwohl die Datei auf jeder
Unterseite sichtbar wirkt). Auf so eine Messung hin Regeln zu loeschen,
wuerde Seiten zerlegen.

## /hrt/ (neu in Runde 12)

| | mobil | PC |
|---|---|---|
| Leistung | **98** | **100** |
| TBT | 30 ms | 0 ms |
| LCP | 1,8 s | 0,4 s |
| CLS | 0,018 | 0,001 |
| Barrierefreiheit | 100 | 100 |
| Beste Praxis | 100 | 100 |
| SEO | 100 | 100 |

Die drei verbleibenden Hinweise (CSS nicht minimiert, JS nicht
minimiert, ungenutztes CSS) sind dieselben wie auf allen anderen
Seiten und haengen am Testserver: er liefert unkomprimiert, Cloudflare
liefert Brotli. Minimiert wird bewusst nicht — die Seite hat keinen
Bauschritt, die Dateien sollen lesbar bleiben.
