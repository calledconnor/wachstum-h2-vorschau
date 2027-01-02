#!/usr/bin/env python3
"""Steht noch Text auf der Seite, der nie fuer den Leser gedacht war?

Die Rechtsseiten stammen aus einem WordPress-Shop. Deren Textgeneratoren
schreiben Anweisungen an den Betreiber mitten in den Fliesstext und lassen
Werte in eckigen Klammern stehen. Gefunden wurden dabei unter anderem:

  * ein erfundenes Bankkonto (Demoshop GmbH & Co.KG, Bank Demostadt)
  * eine erfundene Abholadresse samt Oeffnungszeiten
  * 23-mal "Noch anzupassen" auf /datenschutz/
  * "[Hinweis an Haendler: ...]" mitten im Versandtext
  * "Wenn Sie nur in bestimmte Laender liefern, muessen Sie dies den
    Kunden mitteilen. Zudem sollten Sie in den Einstellungen von
    WooCommerce ..." - als fetter Fliesstext, gleich zu Beginn der Seite

Deshalb laeuft diese Pruefung jetzt bei jeder Abnahme mit.

Was offen BLEIBEN darf, steht in OFFEN.md und ist hier namentlich geduldet:
Es sind geschaeftliche Angaben, die nur der Kunde beantworten kann. Sie
werden gezaehlt und gemeldet, lassen die Pruefung aber nicht scheitern.

Aufruf: python3 werkzeuge/vorlagenreste-pruefen.py [verzeichnis]
"""
import glob
import html
import pathlib
import re
import sys

VERZ = sys.argv[1] if len(sys.argv) > 1 else 'dist'

# Eng gefasst: "Bitte beachten Sie, dass ..." ist echter Rechtstext und steht
# zu Recht auf /coaching/ und /datenschutz/. Gesucht sind nur Saetze, die sich
# an den BETREIBER richten.
MUSTER = {
    'Anweisung an den Betreiber': (
        r'(?:Bitte (?:streichen|geben) Sie|Entfernen Sie (?:den|die)|'
        r'Passen Sie (?:die|diese|ansonsten)|Sofern noch nicht geschehen|'
        r'Hinweis an H\w+ndler|in den Einstellungen von WooCommerce|'
        r'Noch anzupassen)'
    ),
    'unausgefuellter Platzhalter': r'\[[^\]]{4,120}\]',
    'Pseudo-Tag des Baukastens': r'\[/?(?:Link|Shortcode|shortcode)\]',
    'Feldname der Vorlage': (
        r'(?:Ihre E-Mailadresse|Ihre Telefonnumer|URL Ihres Impressums|'
        r'Vorname, Name / Firma|XX\.XX\.20XX)'
    ),
    'erfundene Angabe': r'(?:Demoshop|Musterstadt|Demostadt|Demostra\w+e|DE12345678910111213)',
}

# Geduldet, weil in OFFEN.md als Frage an den Kunden vermerkt (H-5 bis H-7).
GEDULDET = {
    '/versand__lieferung/': ['[2,- Euro]', '[Weitere Steuern oder Kosten fallen nicht an.]'],
    '/zahlungsweisen/': ['[6,50 EUR Nachnahmegebühren]', '[Plus 2 Euro Gebühr]'],
}


def text(pfad):
    s = pathlib.Path(pfad).read_text(encoding='utf-8')
    s = re.sub(r'<script.*?</script>|<style.*?</style>', '', s, flags=re.S)
    return html.unescape(re.sub(r'<[^>]+>', ' ', s))


def main():
    befunde, geduldet, seiten = [], 0, 0
    dateien = sorted(glob.glob(f'{VERZ}/**/index.html', recursive=True))
    dateien += [f for f in [f'{VERZ}/404.html'] if pathlib.Path(f).exists()]
    for f in dateien:
        seiten += 1
        weg = f.replace(VERZ, '').replace('index.html', '')
        t = text(f)
        for name, m in MUSTER.items():
            for tr in re.findall(m, t):
                wert = ' '.join(str(tr).split())
                if any(wert == g for g in GEDULDET.get(weg, [])):
                    geduldet += 1
                    continue
                befunde.append(f'{weg}: {name} - "{wert[:90]}"')

    print(f'Vorlagenreste: {seiten} Seiten geprueft.')
    if geduldet:
        print(f'  geduldet: {geduldet} Angaben, die nur der Kunde beantworten kann (OFFEN.md H-5 bis H-7).')
    if befunde:
        for b in sorted(set(befunde)):
            print(f'  {b}')
        print(f'Befunde: {len(set(befunde))}')
        return 1
    print('Befunde: keine.')
    return 0


if __name__ == '__main__':
    sys.exit(main())
