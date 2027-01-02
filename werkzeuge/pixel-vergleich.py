#!/usr/bin/env python3
"""Vergleicht zwei Ordner mit Bildschirmfotos Pixel fuer Pixel.

Runde 16, Paket A. Erlaubt sind laut Masterprompt unter 0,5 Prozent
abweichende Pixel je Seite und Breite.

Aufruf:  python3 werkzeuge/pixel-vergleich.py pruefung/vorher pruefung/nachher-a
"""
from __future__ import annotations

import sys
from pathlib import Path

from PIL import Image, ImageChops

GRENZE = 0.5          # Prozent abweichender Pixel
TOLERANZ = 8          # Farbabstand je Kanal, der noch als gleich gilt
ZIEL = Path('pruefung/unterschiede')


def vergleiche(a: Path, b: Path) -> tuple[float, str]:
    ba, bb = Image.open(a).convert('RGB'), Image.open(b).convert('RGB')
    hinweis = ''
    if ba.size != bb.size:
        hinweis = f'Groesse {ba.size[0]}x{ba.size[1]} gegen {bb.size[0]}x{bb.size[1]}'
        hoehe = min(ba.size[1], bb.size[1])
        breite = min(ba.size[0], bb.size[0])
        ba = ba.crop((0, 0, breite, hoehe))
        bb = bb.crop((0, 0, breite, hoehe))
    diff = ImageChops.difference(ba, bb).convert('L').point(lambda w: 255 if w > TOLERANZ else 0)
    anders = sum(diff.histogram()[1:])
    anteil = 100.0 * anders / (ba.size[0] * ba.size[1])
    if anteil >= GRENZE:
        ZIEL.mkdir(parents=True, exist_ok=True)
        diff.save(ZIEL / a.name)
    return anteil, hinweis


def main() -> None:
    vorher, nachher = Path(sys.argv[1]), Path(sys.argv[2])
    dateien = sorted(vorher.glob('*.png'))
    if not dateien:
        print(f'Keine Bilder in {vorher}')
        sys.exit(1)
    schlecht = 0
    fehlend = 0
    for a in dateien:
        b = nachher / a.name
        if not b.exists():
            print(f'FEHLT   {a.name}')
            fehlend += 1
            continue
        anteil, hinweis = vergleiche(a, b)
        marke = 'OK  ' if anteil < GRENZE else 'FEHL'
        if anteil >= GRENZE:
            schlecht += 1
        if anteil > 0 or hinweis:
            print(f'{marke}  {a.name:<42} {anteil:6.3f} %  {hinweis}')
    zusatz = sorted(p.name for p in nachher.glob('*.png') if not (vorher / p.name).exists())
    for name in zusatz:
        print(f'NEU     {name}')
    print(f'\n{len(dateien)} Bilder geprueft, {schlecht} ueber {GRENZE} %, {fehlend} fehlen, {len(zusatz)} neu.')
    sys.exit(1 if schlecht or fehlend else 0)


if __name__ == '__main__':
    main()
