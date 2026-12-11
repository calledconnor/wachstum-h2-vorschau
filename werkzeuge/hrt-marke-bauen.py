#!/usr/bin/env python3
"""Baut die helle Fassung der HRT-Wortmarke und das Teilen-Bild.

Nils' Logo-Datei ist fuer helle Flaechen gezeichnet: das "HR" ist ein
dunkles Schiefergrau (#2F3A3B). Im Kopfbereich steht die Marke auf
dunklem Petrol, dort waere sie unlesbar (Kontrast 1,3:1).

In seinem eigenen Logo-Video benutzt Nils dafuer eine helle Fassung:
Creme (#F7EDDB) fuer die grossen Buchstaben, ein helles Grau
(#C1CBCC) fuer die Unterzeile. Genau diese beiden Farben sind aus dem
letzten Bild seines Videos gemessen. Das Skript faerbt also nicht neu,
es stellt seine eigene Variante als Bilddatei her, die es bisher nur
im Video gab.

Die Trennung laeuft an der kupfernen Linie bei y=366: darueber die
grossen Buchstaben, darunter die Unterzeile.

Aufruf:  python3 werkzeuge/hrt-marke-bauen.py
"""
import os
from PIL import Image

HIER = os.path.dirname(os.path.abspath(__file__))
WURZEL = os.path.dirname(HIER)
ZIEL = os.path.join(WURZEL, 'public/assets/hrt')

SCHIEFER = (47, 58, 59)      # so, wie es in der Datei steht
CREME = (247, 237, 219)      # gemessen aus Nils' Video
HELLGRAU = (193, 203, 204)   # dito, Unterzeile
LINIE_Y = 366                # die kupferne Linie trennt oben von unten
TOLERANZ = 26
PETROL = (8, 21, 23)


def nah(a, b, t=TOLERANZ):
    return all(abs(a[i] - b[i]) <= t for i in range(3))


def hell_faerben(quelle, ziel):
    im = Image.open(quelle).convert('RGBA')
    b, h = im.size
    px = im.load()
    getauscht = 0
    for y in range(h):
        neu = CREME if y < LINIE_Y else HELLGRAU
        for x in range(b):
            r, g, bl, a = px[x, y]
            if a > 8 and nah((r, g, bl), SCHIEFER):
                px[x, y] = (neu[0], neu[1], neu[2], a)
                getauscht += 1
    im.save(ziel, quality=92, method=6)
    print(f'{os.path.basename(ziel)}: {getauscht} Punkte aufgehellt, '
          f'{os.path.getsize(ziel) / 1024:.1f} KB')
    return im


def varianten(im, grund, breiten):
    for w in breiten:
        if w >= im.size[0]:
            continue
        k = im.resize((w, round(im.size[1] * w / im.size[0])), Image.LANCZOS)
        p = os.path.join(ZIEL, f'{grund}-{w}.webp')
        k.save(p, quality=90, method=6)
        print(f'  {grund}-{w}.webp: {os.path.getsize(p) / 1024:.1f} KB')


def main():
    wort = hell_faerben(os.path.join(ZIEL, 'hrt-schriftzug.webp'),
                        os.path.join(ZIEL, 'hrt-schriftzug-hell.webp'))
    # Seit der Film im Kopfbereich laeuft, bindet keine Seite den
    # Schriftzug mehr als Bild ein. Die Groessenvarianten entfallen;
    # die helle Fassung bleibt, weil das Teilen-Bild sie braucht.

    # Teilen-Bild: Marke auf Petrol, 1200x630
    signet = Image.open(os.path.join(ZIEL, 'signet.webp')).convert('RGBA')
    og = Image.new('RGBA', (1200, 630), PETROL + (255,))
    hoehe = 150
    s = signet.resize((hoehe, hoehe), Image.LANCZOS)
    w = wort.resize((round(wort.size[0] * hoehe / wort.size[1]), hoehe), Image.LANCZOS)
    gesamt = s.size[0] + w.size[0]
    x = (1200 - gesamt) // 2
    y = (630 - hoehe) // 2
    og.alpha_composite(s, (x, y))
    og.alpha_composite(w, (x + s.size[0], y))
    p = os.path.join(WURZEL, 'public/assets/og/hrt-og.jpg')
    og.convert('RGB').save(p, quality=88)
    print(f'og/hrt-og.jpg: {os.path.getsize(p) / 1024:.1f} KB')


if __name__ == '__main__':
    main()
