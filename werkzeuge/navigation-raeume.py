#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""
Traegt /ueber-uns/ und /raeume/ in Menue und Fussbereich ein.

Vorher zeigte "Ueber uns" auf den Anker /#ueberuns. Seit P1 steht das
Team auf einer eigenen Seite, also zeigt der Eintrag jetzt dorthin.
"Raeume mieten" kommt als neuer Eintrag dahinter.

Die vollstaendige Neuordnung der Navigation nach Masterprompt Abschnitt
4 macht P9. Hier wird nur ergaenzt, damit die neuen Seiten ueber die
ganze Seite erreichbar sind.

Aufruf aus der Repo-Wurzel:  python3 werkzeuge/navigation-raeume.py
"""
import glob
import os
import re

os.chdir(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))

ALT = '<li><a href="/#ueberuns">Über uns</a></li>'
NEU = '<li><a href="/ueber-uns/">Über uns</a></li>'
RAEUME = '<li><a href="/raeume/">Räume mieten</a></li>'


def main():
    geaendert = 0
    eintraege = 0
    for datei in sorted(glob.glob('public/**/*.html', recursive=True)):
        quelle = open(datei, encoding='utf-8').read()
        text = quelle

        # Jeden Vorkommen einzeln, damit die Einrueckung erhalten bleibt.
        def ersetzen(treffer):
            einzug = treffer.group(1)
            return einzug + NEU + '\n' + einzug + RAEUME

        text, n = re.subn(r'([ \t]*)' + re.escape(ALT), ersetzen, text)
        eintraege += n

        if text != quelle:
            open(datei, 'w', encoding='utf-8').write(text)
            geaendert += 1

    print(f'{eintraege} Menue- und Fusseintraege auf {geaendert} Seiten umgestellt.')
    if not eintraege:
        print('Nichts zu tun — die Eintraege stehen schon.')


if __name__ == '__main__':
    main()
