#!/usr/bin/env python3
"""Fasst die bisherigen Stylesheets zu src/styles/ zusammen.

Runde 16, Paket B. Aus public/css/*.css werden Dateien mit einer klaren
Schichtung: @layer reset, tokens, basis, komponenten, seiten, hilfen.

Der Inhalt wird unveraendert uebernommen; nur die Schicht kommt dazu.
Wer spaeter etwas aendert, aendert src/styles/, nicht public/css/.
Dieses Skript ist die Umzugshilfe und laeuft nur einmal.

Aufruf:  python3 werkzeuge/css-zusammenfassen.py
"""
from __future__ import annotations

from pathlib import Path

QUELLE = Path('public/css')
ZIEL = Path('src/styles')

# styles.css teilt sich auf drei Schichten auf. Die Zeilennummern stammen
# aus der Datei, wie sie Runde 15 hinterlassen hat.
STYLES_TOKENS = (1, 32)      # Kopfkommentar und :root
STYLES_RESET = (34, 36)      # box-sizing, scroll-behavior, reduzierte Bewegung
STYLES_BASIS = (38, 90)      # body, Ueberschriften, .wrap, .icon, .eyebrow
STYLES_KOMPONENTEN = (92, None)

SEITEN = ['home', 'raeume', 'ferien', 'shop', 'hrt', 'ueber-uns', 'legal']


def schichte(text: str, schicht: str, kopf: str) -> str:
    rumpf = '\n'.join('  ' + z if z.strip() else z for z in text.splitlines())
    return f'/* {kopf} */\n@layer {schicht} {{\n{rumpf}\n}}\n'


def teil(datei: Path, von: int, bis: int | None) -> str:
    zeilen = datei.read_text(encoding='utf-8').splitlines()
    return '\n'.join(zeilen[von - 1:bis]).strip('\n')


def main() -> None:
    ZIEL.mkdir(parents=True, exist_ok=True)
    (ZIEL / 'seiten').mkdir(exist_ok=True)
    styles = QUELLE / 'styles.css'

    (ZIEL / 'tokens.css').write_text(
        schichte(teil(styles, *STYLES_TOKENS), 'tokens',
                 'Farben, Abstandsleiter, Schrift. Aus public/css/styles.css.'),
        encoding='utf-8')
    (ZIEL / 'reset.css').write_text(
        schichte(teil(styles, *STYLES_RESET), 'reset',
                 'Grundeinstellungen des Browsers. Aus public/css/styles.css.'),
        encoding='utf-8')
    (ZIEL / 'basis.css').write_text(
        schichte(teil(styles, *STYLES_BASIS), 'basis',
                 'Elemente ohne Klasse plus .wrap, .icon, .eyebrow.'),
        encoding='utf-8')

    komponenten = [
        ('aus public/css/styles.css', teil(styles, *STYLES_KOMPONENTEN)),
        ('aus public/css/bausteine.css', (QUELLE / 'bausteine.css').read_text(encoding='utf-8').strip('\n')),
        ('aus public/css/bewegung.css', (QUELLE / 'bewegung.css').read_text(encoding='utf-8').strip('\n')),
    ]
    stuecke = [schichte(t, 'komponenten', f'Bausteine, {q}') for q, t in komponenten]
    (ZIEL / 'komponenten.css').write_text('\n'.join(stuecke), encoding='utf-8')

    for name in SEITEN:
        quelle = QUELLE / f'{name}.css'
        (ZIEL / 'seiten' / f'{name}.css').write_text(
            schichte(quelle.read_text(encoding='utf-8').strip('\n'), 'seiten',
                     f'Nur fuer eine Seite. Aus public/css/{name}.css.'),
            encoding='utf-8')
        print(f'{quelle} -> {ZIEL}/seiten/{name}.css')

    print('tokens.css, reset.css, basis.css, komponenten.css geschrieben.')


if __name__ == '__main__':
    main()
