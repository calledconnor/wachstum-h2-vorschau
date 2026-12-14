#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""
Faktenpruefung (Masterprompt Runde 15, Abschnitt 9.6).

Jeder Preis, der auf einer Angebotsseite steht, muss in einer Quelle
belegt sein. Quellen sind:
  * src/data/*.json            - die gepflegten Daten des Projekts
  * referenz/nils/*        - Nils' Entwuerfe und die Preisliste
  * public/shop/...json    - der Stand des Live-Shops

Gefunden wird jede Zahl vor einem Euro-Zeichen. Zum Vergleich wird auf
zwei Nachkommastellen normalisiert, damit "29 €", "29,- €" und
"29,00 €" als derselbe Wert gelten.

Aufruf:  python3 werkzeuge/fakten-pruefen.py
Rueckgabe: 0 = jeder Preis belegt, 1 = Befunde
"""
import glob
import html
import os
import re
import sys

SEITEN = [
    'public/raeume/index.html',
    'public/shop/index.html',
    'public/hrt/index.html',
    'public/ferienprogramm/index.html',
]
QUELLEN = ['src/data/*.json', 'referenz/nils/*.txt', 'referenz/nils/*.html',
           'referenz/hrt/*.html', 'public/assets/shop/*.json']

PREIS = re.compile(r'(\d{1,3}(?:\.\d{3})*(?:,\d{1,2})?)\s*€')


def normal(roh):
    """'1.250,00' -> '1250.00';  '29' -> '29.00'"""
    z = roh.replace('.', '').replace(',', '.')
    return f'{float(z):.2f}'


def quelltext():
    stuecke = []
    for muster in QUELLEN:
        for datei in sorted(glob.glob(muster)):
            roh = open(datei, encoding='utf-8', errors='replace').read()
            if datei.endswith('.html'):
                roh = re.sub(r'data:image/[a-z+]+;base64,[A-Za-z0-9+/=\s]+', ' ', roh)
            stuecke.append(roh)
    return '\n'.join(stuecke)


def main():
    quelle = quelltext()
    belegt = {normal(m.group(1)) for m in PREIS.finditer(quelle)}
    # Preise, die in den Quellen ohne Euro-Zeichen stehen (JSON-Zahlenfelder)
    for m in re.finditer(r'"preis[^"]*"\s*:\s*"?([\d.,]+)"?', quelle):
        try:
            belegt.add(normal(m.group(1)))
        except ValueError:
            pass

    befunde = []
    for datei in SEITEN:
        if not os.path.exists(datei):
            continue
        s = open(datei, encoding='utf-8').read()
        s = re.sub(r'<!--.*?-->', ' ', s, flags=re.S)
        s = re.sub(r'<(script|style)\b[^>]*>.*?</\1>', ' ', s, flags=re.S | re.I)
        text = html.unescape(re.sub(r'<[^>]+>', ' ', s))
        gesehen = set()
        for m in PREIS.finditer(text):
            wert = normal(m.group(1))
            if wert in belegt or wert in gesehen:
                continue
            gesehen.add(wert)
            umfeld = ' '.join(text[max(0, m.start() - 70):m.end() + 20].split())
            befunde.append((datei, m.group(0), umfeld))

    for datei, preis, umfeld in befunde:
        print(f'  {datei}: {preis} nicht in den Quellen — …{umfeld}…')
    if befunde:
        print(f'Faktenpruefung: {len(befunde)} Preise ohne Beleg.')
        return 1
    print(f'Faktenpruefung: alle Preise belegt ({len(belegt)} bekannte Werte).')
    return 0


if __name__ == '__main__':
    sys.exit(main())
