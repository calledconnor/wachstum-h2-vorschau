# -*- coding: utf-8 -*-
"""
Traegt HRT in die Navigation ein und nimmt die Ferienprogramm-Plakette
aus der oberen Leiste. Die Ferienseite bleibt erreichbar und steht
stattdessen im Menue unter "Fuer Privatpersonen", im Fussbereich und
auf der Startseite.
"""
import glob, re

HRT_DESKTOP = '                <li><a href="/hrt/">HRT – Handlungsorientiertes Ressourcentraining</a></li>\n'
HRT_MOBIL   = '            <li><a href="/hrt/">HRT – Handlungsorientiertes Ressourcentraining</a></li>\n'
FERIEN_DESKTOP = '                <li><a href="/ferienprogramm/">Ferienprogramm</a></li>\n'
FERIEN_MOBIL   = '            <li><a href="/ferienprogramm/">Ferienprogramm</a></li>\n'

def main():
    n = {'hrt': 0, 'ferien': 0, 'plakette': 0}
    for f in sorted(glob.glob('public/**/*.html', recursive=True)):
        h = open(f, encoding='utf-8').read()
        o = h

        # 1. HRT hinter "Systemische Teamberatung" in die Einrichtungen-Gruppe
        ziel = '<li><a href="/teamberatung/">Systemische Teamberatung</a></li>\n'
        if ziel in h and '/hrt/' not in h:
            # Desktop-Menue (tiefer eingerueckt) und Mobilmenue getrennt behandeln
            h = h.replace('                ' + ziel, '                ' + ziel + HRT_DESKTOP)
            h = h.replace('            ' + ziel, '            ' + ziel + HRT_MOBIL)
            n['hrt'] += 1

        # 2. Ferienprogramm in die Privatpersonen-Gruppe
        ziel2 = '<li><a href="/coaching/">Wh2-coaching &amp; Beratung</a></li>\n'
        if ziel2 in h and 'ferienprogramm/">Ferienprogramm<' not in h:
            h = h.replace('                ' + ziel2, '                ' + ziel2 + FERIEN_DESKTOP)
            h = h.replace('            ' + ziel2, '            ' + ziel2 + FERIEN_MOBIL)
            n['ferien'] += 1

        # 3. Plakette aus der oberen Leiste
        vorher = h
        h = re.sub(r'\s*<li><a href="/ferienprogramm/" class="nav-pill">.*?</a></li>', '', h, flags=re.S)
        if h != vorher:
            n['plakette'] += 1

        if h != o:
            open(f, 'w', encoding='utf-8').write(h)
    print('HRT eingetragen auf', n['hrt'], 'Seiten')
    print('Ferienprogramm ins Menue auf', n['ferien'], 'Seiten')
    print('Plakette entfernt auf', n['plakette'], 'Seiten')

if __name__ == '__main__':
    main()
