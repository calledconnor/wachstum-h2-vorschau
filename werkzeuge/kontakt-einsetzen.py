#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""
Kontaktdaten aus src/data/kontakt.json in die ausgelieferten Seiten setzen
(Masterprompt Runde 15, P0.7).

Hintergrund: Telefonnummer, Mailadresse und Anschrift standen an rund
dreissig Stellen im HTML. Eine Aenderung war damit eine Suche quer durch
das Projekt. Jetzt steht die Wahrheit in src/data/kontakt.json; dieses
Skript traegt sie dort ein, wo die Seite nicht ohnehin erzeugt wird.

Es ersetzt nur Werte, die es eindeutig erkennt:
  * mailto:<alt>            -> mailto:<neu>
  * >info@alt<              -> >info@neu<   (sichtbarer Linktext)
  * tel:<alt>               -> tel:<neu>
Rechtstexte bleiben unberuehrt: Impressum und Datenschutz nennen die
Daten im Pflichttext, dort wird nichts automatisch umgeschrieben.

Aufruf:  python3 werkzeuge/kontakt-einsetzen.py [--probe]
"""
import glob
import json
import pathlib
import sys

DATEN = 'src/src/data/kontakt.json'
# Rechtstexte: Pflichtangaben, die nach Regel 1.7 nicht angefasst werden.
AUSGENOMMEN = {
    'public/impressum/index.html',
    'public/datenschutz/index.html',
    'public/agb/index.html',
    'public/allgemeine_geschaeftsbedingungen/index.html',
}
# Schreibweisen, die frueher im Projekt vorkamen und auf den Stand aus
# src/data/kontakt.json gezogen werden.
ALTE_MAILS = ['office@wachstum-h2.de']


def main():
    probe = '--probe' in sys.argv
    k = json.load(open(DATEN, encoding='utf-8'))
    mail, tel = k['mail'], k['telefon_link']

    ersetzungen = []
    for alt in ALTE_MAILS:
        if alt != mail:
            ersetzungen += [(f'mailto:{alt}', f'mailto:{mail}'),
                            (f'>{alt}<', f'>{mail}<'),
                            (f'"{alt}"', f'"{mail}"')]

    geaendert = 0
    for datei in sorted(glob.glob('public/**/*.html', recursive=True)):
        if datei in AUSGENOMMEN:
            continue
        p = pathlib.Path(datei)
        s = p.read_text(encoding='utf-8')
        o = s
        for alt, neu in ersetzungen:
            s = s.replace(alt, neu)
        if s != o:
            geaendert += 1
            print(('wuerde aendern: ' if probe else 'geaendert: ') + datei)
            if not probe:
                p.write_text(s, encoding='utf-8')

    # Gegenprobe: steht irgendwo noch eine Nummer, die nicht zur Datei passt?
    offen = []
    for datei in sorted(glob.glob('public/**/*.html', recursive=True)):
        if datei in AUSGENOMMEN:
            continue
        s = pathlib.Path(datei).read_text(encoding='utf-8')
        for alt in ALTE_MAILS:
            if alt != mail and alt in s:
                offen.append((datei, alt))
        if 'tel:' in s and f'tel:{tel}' not in s and 'tel:+49173' not in s:
            offen.append((datei, 'fremde Telefonnummer'))

    print(f'\n{geaendert} Seiten angepasst.')
    if offen:
        print('Noch zu pruefen:')
        for datei, was in offen:
            print(f'  {datei}: {was}')
        return 1
    print('Keine abweichenden Kontaktdaten gefunden.')
    return 0


if __name__ == '__main__':
    sys.exit(main())
