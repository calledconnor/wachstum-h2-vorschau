#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""
Interne Linkpruefung (Masterprompt Runde 15, Abschnitt 9.2).

Prueft fuer jede Seite im Build (dist/):
  * jeder wurzelrelative Link zeigt auf eine Datei, die es gibt
  * jeder Anker (#ziel) hat ein Ziel auf derselben Seite
  * kein href="#" als Platzhalter
  * keine *.pages.dev-Adresse im Quelltext
  * jede Seite steht in der sitemap.xml (ausser 404)

Aufruf:  python3 werkzeuge/links-pruefen.py
Rueckgabe: 0 = sauber, 1 = Befunde
"""
import glob
import os
import re
import sys

WURZEL = 'dist'  # seit Runde 16 Paket A liegt das Ergebnis des Builds in dist/


def zieldatei(pfad):
    """Wurzelrelativen Pfad auf eine Datei im Ausgabeverzeichnis abbilden."""
    p = pfad.split('#')[0].split('?')[0]
    if p.endswith('/'):
        return os.path.join(WURZEL, p.lstrip('/'), 'index.html')
    return os.path.join(WURZEL, p.lstrip('/'))


def main():
    befunde = []
    seiten = sorted(glob.glob(f'{WURZEL}/**/*.html', recursive=True))

    for datei in seiten:
        s = open(datei, encoding='utf-8').read()
        # Nur echte Verweise, keine Kommentare
        roh = re.sub(r'<!--.*?-->', ' ', s, flags=re.S)
        ids = set(re.findall(r'\bid="([^"]+)"', roh))
        ids |= set(re.findall(r"\bid='([^']+)'", roh))

        for href in re.findall(r'href="([^"]*)"', roh):
            if href.startswith(('http://', 'https://', 'mailto:', 'tel:', 'data:')):
                continue
            if href == '#':
                befunde.append((datei, 'href="#" als Platzhalter'))
            elif href.startswith('#'):
                if href[1:] not in ids:
                    befunde.append((datei, f'Anker ohne Ziel: {href}'))
            elif href.startswith('/'):
                ziel = zieldatei(href)
                if not os.path.exists(ziel):
                    befunde.append((datei, f'Ziel fehlt: {href} -> {ziel}'))
                elif '#' in href:
                    marke = href.split('#', 1)[1]
                    z = open(ziel, encoding='utf-8').read()
                    if f'id="{marke}"' not in z:
                        befunde.append((datei, f'Anker ohne Ziel: {href}'))
            else:
                # relativer Pfad - nur erlaubt, wenn die Datei daneben liegt
                ziel = os.path.join(os.path.dirname(datei), href.split('#')[0])
                if not os.path.exists(ziel):
                    befunde.append((datei, f'relatives Ziel fehlt: {href}'))

        for m in re.finditer(r'[\'"(]([^\'"()\s]*\.pages\.dev[^\'"()\s]*)', roh):
            befunde.append((datei, f'Vorschau-Adresse im Quelltext: {m.group(1)}'))

    # sitemap – Astro legt sie als sitemap-index.xml plus sitemap-0.xml ab
    sm = ''
    for name in ('sitemap.xml', 'sitemap-index.xml', 'sitemap-0.xml'):
        pfad = os.path.join(WURZEL, name)
        if os.path.exists(pfad):
            sm += open(pfad, encoding='utf-8').read()
    gelistet = {eintrag for eintrag in
                re.findall(r'<loc>https://wachstum-hoch-zwei\.de(/[^<]*)</loc>', sm)
                if not eintrag.endswith('.xml')}  # der Index verweist auf sich selbst
    oeffentlich = set()
    for datei in seiten:
        if datei.endswith('404.html') or datei.endswith('404/index.html'):
            continue
        rel = datei[len(WURZEL):]
        oeffentlich.add(rel[:-len('index.html')] if rel.endswith('index.html') else rel)
    for fehlt in sorted(oeffentlich - gelistet):
        befunde.append(('sitemap.xml', f'Seite fehlt: {fehlt}'))
    for zuviel in sorted(gelistet - oeffentlich):
        befunde.append(('sitemap.xml', f'Eintrag ohne Seite: {zuviel}'))

    # Fixrunde B-008: Jeder Knopf mit /kontakt/?thema=... muss einen
    # Punkt im Auswahlfeld treffen. Sonst landet ein Besucher mit einer
    # Paketanfrage bei einem anderen Anliegen.
    kontakt = os.path.join(WURZEL, 'kontakt', 'index.html')
    if os.path.exists(kontakt):
        roh = open(kontakt, encoding='utf-8').read()
        auswahl = re.search(r'<select[^>]*id="betreff".*?</select>', roh, re.S)
        kennungen = set(re.findall(r'data-slug="([^"]*)"', auswahl.group(0))) if auswahl else set()
        kennungen.discard('')
        for datei in seiten:
            for thema in re.findall(r'/kontakt/\?thema=([a-z0-9_-]+)',
                                    open(datei, encoding='utf-8').read()):
                if thema not in kennungen:
                    befunde.append((datei, f'thema={thema} hat keinen Punkt im Auswahlfeld'))

    for datei, was in befunde:
        print(f'  {datei}: {was}')
    if befunde:
        print(f'Linkpruefung: {len(befunde)} Befunde.')
        return 1
    print(f'Linkpruefung: {len(seiten)} Seiten, keine Befunde.')
    return 0


if __name__ == '__main__':
    sys.exit(main())
