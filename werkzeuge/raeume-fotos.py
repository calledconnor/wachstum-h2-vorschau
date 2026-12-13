#!/usr/bin/env python3
"""Loest die echten Fotos aus Nils' Raumvermietungs-Entwurf heraus.

Der Entwurf `referenz/nils/vermietung.html` traegt fuenf Fotos als
Base64 im Quelltext. Dieses Skript schreibt sie als AVIF und WebP in
drei Breiten nach `public/assets/raeume/`.

Warum kein JPG-Rueckfall: die ganze Seite liefert ihre Bilder als WebP
aus (83 Dateien, Stand Runde 15). WebP versteht jeder Browser seit
2020. Ein drittes Format haette nur Gewicht gebracht, keinen Leser.

Aufruf aus der Repo-Wurzel:  python3 werkzeuge/raeume-fotos.py
"""
import base64
import hashlib
import io
import os
import pathlib
import re
import sys

from PIL import Image

os.chdir(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))

QUELLE = 'referenz/nils/vermietung.html'
ZIEL = pathlib.Path('public/assets/raeume')
BREITEN = (480, 800, 1200)

# md5 der Rohdaten -> Dateiname. So bleibt die Zuordnung stabil, auch
# wenn Nils den Entwurf einmal umsortiert.
NAMEN = {
    '75ff81b5': 'kursraum-leer',
    '3eadf331': 'kursraum-bestuhlt',
    'db62efa8': 'kursraum-stuhlreihen',
    '9e6f3de0': 'konferenzraum',
    '769a6b95': 'akademie-aussen',
}


def main():
    src = pathlib.Path(QUELLE).read_text(encoding='utf-8', errors='replace')
    ZIEL.mkdir(parents=True, exist_ok=True)
    gefunden = set()

    muster = r'<img[^>]*?src="data:image/\w+;base64,([A-Za-z0-9+/=]+)"[^>]*>'
    for treffer in re.finditer(muster, src):
        roh = base64.b64decode(treffer.group(1))
        kennung = hashlib.md5(roh).hexdigest()[:8]
        name = NAMEN.get(kennung)
        if not name:
            print(f'  unbekanntes Bild {kennung} ({len(roh)} B) — uebersprungen')
            continue
        gefunden.add(kennung)

        bild = Image.open(io.BytesIO(roh)).convert('RGB')
        for breite in BREITEN:
            if breite > bild.width:
                continue
            hoehe = round(bild.height * breite / bild.width)
            klein = bild.resize((breite, hoehe), Image.LANCZOS)
            for endung, kwargs in (('avif', {'quality': 55}),
                                   ('webp', {'quality': 78, 'method': 6})):
                pfad = ZIEL / f'{name}-{breite}.{endung}'
                klein.save(pfad, **kwargs)
                print(f'  {pfad}  {breite}×{hoehe}  {pfad.stat().st_size:>7d} B')
        print(f'{name}: Original {bild.width}×{bild.height}')

    fehlt = set(NAMEN) - gefunden
    if fehlt:
        namen = ', '.join(sorted(NAMEN[k] for k in fehlt))
        sys.exit(f'FEHLER: im Entwurf nicht gefunden: {namen}')
    print(f'\n{len(gefunden)} Fotos in zwei Formaten; Breiten bis zur Originalbreite.')


if __name__ == '__main__':
    main()
