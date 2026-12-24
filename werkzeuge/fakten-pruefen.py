#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""
Faktenpruefung (Masterprompt Runde 15, Abschnitt 9.6 und Runde 16,
Abschnitt 2.8).

Teil 1 - jeder Preis muss belegt sein.
Jeder Preis, der auf einer gebauten Seite steht, muss in einer Quelle
vorkommen. Quellen sind:
  * src/data/*.json        - die gepflegten Daten des Projekts
  * referenz/nils/*        - Nils' Entwuerfe und die Preisliste
  * public/assets/shop/*   - der Stand des Live-Shops

Gefunden wird jede Zahl vor einem Euro-Zeichen. Zum Vergleich wird auf
zwei Nachkommastellen normalisiert, damit "29 €", "29,- €" und
"29,00 €" als derselbe Wert gelten.

Teil 2 - zwei Angaben zum selben Fakt.
src/data/fakten.json ist seit Runde 16 die einzige Quelle fuer Zahlen,
die auf mehr als einer Seite vorkommen. Zu jedem strittigen Fakt steht
dort unter "widerspruch", wie die verworfene Fassung lautet. Dieser Teil
sucht sie auf den gebauten Seiten. Jeder Treffer heisst: hier steht noch
die alte Angabe, obwohl eine andere entschieden ist.

Aufruf:  python3 werkzeuge/fakten-pruefen.py
Rueckgabe: 0 = sauber, 1 = Befunde
"""
import glob
import html
import json
import os
import re
import sys

# Preise werden nur auf den Angebotsseiten geprueft - auf den
# Rechtsseiten stehen Beispielbetraege aus Mustertexten.
SEITEN = [
    'dist/raeume/index.html',
    'dist/shop/index.html',
    'dist/hrt/index.html',
    'dist/ferienprogramm/index.html',
    'dist/aktuelle-kurse/index.html',
    'dist/index.html',
]
# Teil 2 laeuft ueber alle gebauten Seiten.
ALLE_SEITEN = 'dist/**/index.html'
FAKTEN = 'src/data/fakten.json'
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


def nur_text(roh):
    """HTML ohne Kommentare, Skripte, Stile und Marken."""
    roh = re.sub(r'<!--.*?-->', ' ', roh, flags=re.S)
    roh = re.sub(r'<(script|style)\b[^>]*>.*?</\1>', ' ', roh, flags=re.S | re.I)
    return html.unescape(re.sub(r'<[^>]+>', ' ', roh))


def widersprueche():
    """Teil 2: sucht die verworfene Fassung jedes strittigen Fakts.

    Zurueck kommen zwei Listen: echte Befunde und geduldete Stellen.
    Geduldet ist, was in fakten.json unter "_geduldet" steht - das sind
    Saetze von Nils, deren Widerspruch noch bei ihm liegt (OFFEN F-1).
    Jede neue Stelle ist ein Fehler, auch bei einem geduldeten Fakt.
    """
    if not os.path.exists(FAKTEN):
        print(f'  {FAKTEN} fehlt — Teil 2 uebersprungen.')
        return [], []
    daten = json.load(open(FAKTEN, encoding='utf-8'))
    gesucht = []
    for schluessel, fakt in daten.get('werte', {}).items():
        for falsch in fakt.get('widerspruch', []):
            gesucht.append((schluessel, fakt.get('anzeige', ''), falsch))
    # Lange Fassungen zuerst, sonst meldet "25 Jahre" dieselbe Stelle noch
    # einmal, an der schon "seit ueber 25 Jahren" gefunden wurde.
    gesucht.sort(key=lambda e: -len(e[2]))
    if not gesucht:
        return [], []

    geduldet = {(e['datei'], e['falsch']) for e in daten.get('_geduldet', [])}
    befunde, bekannt = [], []
    for datei in sorted(glob.glob(ALLE_SEITEN, recursive=True)):
        text = ' '.join(nur_text(open(datei, encoding='utf-8').read()).split())
        # Weiche Trennstellen zaehlen nicht als Buchstabe.
        text = text.replace('\u00ad', '').replace('\u200b', '')
        rest = text
        for schluessel, richtig, falsch in gesucht:
            stelle = rest.find(falsch)
            while stelle >= 0:
                umfeld = ' '.join(text[max(0, stelle - 60):stelle + len(falsch) + 40].split())
                eintrag = (datei, schluessel, falsch, richtig, umfeld)
                if (datei, falsch) in geduldet:
                    bekannt.append(eintrag)
                else:
                    befunde.append(eintrag)
                # Treffer ausblenden, damit kuerzere Fassungen ihn nicht
                # noch einmal finden.
                rest = rest[:stelle] + ' ' * len(falsch) + rest[stelle + len(falsch):]
                stelle = rest.find(falsch, stelle + len(falsch))
    return befunde, bekannt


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
        text = nur_text(open(datei, encoding='utf-8').read())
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

    zwei, bekannt = widersprueche()
    for datei, schluessel, falsch, richtig, umfeld in zwei:
        print(f'  {datei}: „{falsch}“ steht noch da, entschieden ist '
              f'„{richtig}“ ({schluessel}) — …{umfeld}…')
    for datei, schluessel, falsch, richtig, _ in bekannt:
        print(f'  geduldet: {datei}: „{falsch}“ ({schluessel}), '
              f'Antwort steht aus')

    if befunde or zwei:
        print(f'Faktenpruefung: {len(befunde)} Preise ohne Beleg, '
              f'{len(zwei)} Stellen mit zwei Angaben zum selben Fakt, '
              f'{len(bekannt)} geduldet.')
        return 1
    print(f'Faktenpruefung: alle Preise belegt ({len(belegt)} bekannte Werte), '
          f'keine neuen Widersprueche ({len(bekannt)} geduldet).')
    return 0


if __name__ == '__main__':
    sys.exit(main())
