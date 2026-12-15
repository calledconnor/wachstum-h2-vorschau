#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""
Text-Waechter (Masterprompt Runde 15, Abschnitt 9.5)

Sucht in den ausgelieferten Seiten nach Woertern und Mustern, die dort
nicht stehen duerfen: interne Arbeitsnotizen, Platzhalter, gesperrte
Versalien, alte Mailadresse, Jahreszahl im Ferienlink, lange
Haekchenlisten, doppelte Pfeile.

Geprueft wird nur der SICHTBARE Text: Skripte, Stile, Kommentare und
Attribute bleiben aussen vor. Ein Kommentar <!-- ... --> ist fuer den
Besucher unsichtbar und darf eine Notiz enthalten.

Ausnahmen stehen in werkzeuge/text-waechter-ausnahmen.json, jede mit
Begruendung. Rechtstexte werden nicht umgeschrieben (Regel 1.7), ihre
Treffer sind dort eingetragen.

Aufruf:  python3 werkzeuge/text-waechter.py
Rueckgabe: 0 = sauber, 1 = Befunde
"""
import glob
import html
import json
import os
import re
import sys

WURZEL = 'dist'  # seit Runde 16 Paket A liegt das Ergebnis des Builds in dist/
AUSNAHMEN = 'werkzeuge/text-waechter-ausnahmen.json'

# Woerter, die im sichtbaren Text nichts zu suchen haben.
WOERTER = [
    # "folgt" nur als Platzhalter, nicht in Saetzen wie "Jedes Modul folgt dem Aufbau".
    # "folgt" nur als Platzhalter. "Termine folgen" ist der in Abschnitt 1.4
    # ausdruecklich erlaubte Leerzustand und bleibt.
    (r'(?:Termin|Ort|Dauer|Foto|Porträtfoto|Produktfoto|Bild|Video|Preis|Datum|Text|Inhalt|Beschreibung)e?n?\s+folgt\b',
     'Platzhalter "… folgt"'),
    (r'folgen in Kürze|folgt in Kürze|wird ergänzt|wird nachgereicht', 'Platzhalter "folgt noch"'),
    (r'vorläufig', 'vorlaeufig'),
    (r'Rücksprache', 'Ruecksprache'),
    (r'\bPlatzhalter\b', 'Platzhalter'),
    (r'\bTODO\b', 'TODO'),
    (r'\bLorem\b', 'Lorem'),
    (r'\[DATUM\]', '[DATUM]'),
    (r'Vorschau\s*[–\-:]|hier wird (?:noch )?nichts verschickt', 'Vorschau-Hinweis'),
    (r'office@', 'office@'),
    (r'Ferienprogramm\s*20\d\d', 'Ferienprogramm mit Jahreszahl'),
    (r'noch nicht in WooCommerce', 'interne Shop-Notiz'),
    (r'Social Media, Google oder den Newsletter', 'interne Marketing-Notiz'),
]


def lade_ausnahmen():
    if not os.path.exists(AUSNAHMEN):
        return {}
    with open(AUSNAHMEN, encoding='utf-8') as f:
        roh = json.load(f)
    # {datei: {muster: begruendung}}
    return {e['datei']: e['muster'] for e in roh['ausnahmen']}


def sichtbarer_text(quelle):
    """HTML auf das reduzieren, was der Besucher liest."""
    t = re.sub(r'<!--.*?-->', ' ', quelle, flags=re.S)
    t = re.sub(r'<(script|style|template)\b[^>]*>.*?</\1>', ' ', t, flags=re.S | re.I)
    t = re.sub(r'<[^>]+>', ' ', t)
    return html.unescape(t)


def pruefe_html(datei, ausnahmen):
    befunde = []
    quelle = open(datei, encoding='utf-8').read()
    text = sichtbarer_text(quelle)
    frei = ausnahmen.get(datei, {})

    for muster, name in WOERTER:
        if name in frei:
            continue
        for m in re.finditer(muster, text, re.I):
            schnipsel = ' '.join(text[max(0, m.start() - 60):m.end() + 60].split())
            befunde.append((name, schnipsel))

    # Doppelte Pfeile: Textpfeil direkt vor oder nach einem Pfeil-Icon,
    # oder zwei Pfeilzeichen hintereinander.
    if 'doppelte Pfeile' not in frei:
        for m in re.finditer(r'[›»→]\s*(?:</[a-z]+>\s*)*<svg', quelle, re.I):
            befunde.append(('doppelte Pfeile', ' '.join(m.group(0).split())))
        for m in re.finditer(r'[›»→]\s*[›»→]', text):
            befunde.append(('doppelte Pfeile', m.group(0)))

    # Haekchenlisten mit mehr als 5 Punkten: <ul> mit i-check je Punkt.
    if 'lange Haekchenliste' not in frei:
        for m in re.finditer(r'<ul\b[^>]*>(.*?)</ul>', quelle, re.S | re.I):
            n = len(re.findall(r'#i-check', m.group(1)))
            if n > 5:
                kopf = ' '.join(sichtbarer_text(m.group(1)).split())[:70]
                befunde.append(('lange Haekchenliste', f'{n} Punkte: {kopf}…'))
    return befunde


def pruefe_css(datei):
    """Gesperrte Versalien: uppercase zusammen mit letter-spacing > .04em."""
    befunde = []
    quelle = open(datei, encoding='utf-8').read()
    quelle = re.sub(r'/\*.*?\*/', ' ', quelle, flags=re.S)
    for m in re.finditer(r'([^{}]+)\{([^{}]*)\}', quelle):
        wahl, leib = m.group(1).strip(), m.group(2)
        if not re.search(r'text-transform\s*:\s*uppercase', leib, re.I):
            continue
        sperre = re.search(r'letter-spacing\s*:\s*\.?(\d*\.?\d+)em', leib, re.I)
        if sperre and float(sperre.group(1)) > 0.04:
            befunde.append(('gesperrte Versalien',
                            f'{" ".join(wahl.split())[:60]} → {sperre.group(0)}'))
        elif not sperre:
            befunde.append(('Versalien ohne Sperrung',
                            ' '.join(wahl.split())[:60]))
    return befunde


def main():
    ausnahmen = lade_ausnahmen()
    gesamt = 0

    for datei in sorted(glob.glob(f'{WURZEL}/**/*.html', recursive=True)):
        befunde = pruefe_html(datei, ausnahmen)
        if befunde:
            gesamt += len(befunde)
            print(f'\n{datei}')
            for name, stelle in befunde:
                print(f'  [{name}] {stelle}')

    for datei in sorted(glob.glob(f'{WURZEL}/css/*.css') + glob.glob(f'{WURZEL}/gebaut/*.css')):
        befunde = pruefe_css(datei)
        if befunde:
            gesamt += len(befunde)
            print(f'\n{datei}')
            for name, stelle in befunde:
                print(f'  [{name}] {stelle}')

    print()
    if gesamt:
        print(f'Text-Waechter: {gesamt} Befunde.')
        return 1
    print('Text-Waechter: keine Befunde.')
    return 0


if __name__ == '__main__':
    sys.exit(main())
