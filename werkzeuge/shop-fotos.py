#!/usr/bin/env python3
"""Produktfotos in mehreren Breiten als AVIF und WebP ablegen.

Quelle sind die vorhandenen Dateien in `public/assets/shop-fotos/`
(800 x 800 fuer Produkte, 720 x 960 fuer die Starterpakete). Daraus
entsteht je Stufe ein `<name>-<breite>.avif` und ein `.webp`.

Warum so wenige Breiten: eine Produktkarte ist im vierspaltigen Raster
rund 280 px breit, auf dem Handy im zweispaltigen rund 170 px. 400 und
800 decken das ab. Mehr Stufen braechten nur Dateien, keine Schaerfe.
Die Starterpakete stehen auf dem Handy als Wischkarte und sind dort
dreimal so breit — sie bekommen eine eigene Staffel.

Die Originale bleiben liegen: sie sind die Quelle fuer einen erneuten
Lauf, und das alte `<name>.webp` dient weiter als Rueckfall im src.

Aufruf aus der Repo-Wurzel:  python3 werkzeuge/shop-fotos.py
"""
import os
import pathlib
import re
import sys

from PIL import Image

os.chdir(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))

ORDNER = pathlib.Path('public/assets/shop-fotos')

# Quadratische Produktfotos auf weissem Grund: zwei Stufen reichen.
BREITEN = (400, 800)
# Die Starterpakete liegen im Hochformat vor und sind dichte Werbegrafiken.
# Sie brauchen eine Zwischenstufe (eine Karte ist auf dem Handy rund 300 px
# breit, bei doppelter Pixeldichte also rund 560) und etwas staerkere
# Kompression, sonst kosten sie allein 170 kB auf dem ersten Bildschirm.
BREITEN_HOCH = (360, 560, 720)
GUETE = 58
GUETE_HOCH = 50


def main():
    # Quelle ist nur das Original ohne Breitenangabe im Namen.
    abgeleitet = re.compile(r'-\d{3,4}$')
    quellen = sorted(p for p in ORDNER.glob('*.webp')
                     if not abgeleitet.search(p.stem))
    if not quellen:
        sys.exit(f'Keine Quellbilder in {ORDNER}')

    gebaut = 0
    for q in quellen:
        with Image.open(q) as im:
            im = im.convert('RGB')
            # Nie hochrechnen: die groesste Stufe ist hoechstens so breit
            # wie die Quelle (Starterpakete liegen als 720 px vor).
            hoch = im.height > im.width
            stufen = BREITEN_HOCH if hoch else BREITEN
            guete = GUETE_HOCH if hoch else GUETE
            breiten = sorted({min(b, im.width) for b in stufen})
            for b in breiten:
                h = round(im.height * b / im.width)
                klein = im.resize((b, h), Image.LANCZOS)
                klein.save(ORDNER / f'{q.stem}-{b}.webp', 'WEBP',
                           quality=82, method=6)
                klein.save(ORDNER / f'{q.stem}-{b}.avif', 'AVIF',
                           quality=guete, speed=4)
                gebaut += 2

    gesamt = sum(p.stat().st_size for p in ORDNER.iterdir() if p.is_file())
    print(f'{len(quellen)} Fotos, {gebaut} Dateien erzeugt, '
          f'Ordner jetzt {gesamt / 1024:.0f} kB')


if __name__ == '__main__':
    main()
