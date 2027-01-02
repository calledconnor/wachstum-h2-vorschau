#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""
Geruest fuer neue Seiten (Masterprompt Runde 15).

Nimmt eine bestehende Seite als Vorlage, tauscht Kopfdaten, Canonical,
Open Graph und JSON-LD aus und setzt den neuen Inhalt in <main>. So
teilt jede neue Seite Kopf, Fuss, Symbolvorrat und Tokens mit dem Rest
der Seite — ohne Bauschritt im Ergebnis.

Wird von ueber-uns-bauen.py, raeume-bauen.py, akademie-bauen.py und
probetraining-bauen.py benutzt.
"""
import html
import json
import os
import re

VORLAGE = 'public/teamberatung/index.html'
DOMAIN = 'https://wachstum-hoch-zwei.de'


def kontakt():
    return json.load(open('src/src/data/kontakt.json', encoding='utf-8'))


def seite(pfad, titel, beschreibung, inhalt, css=(), js=(),
          jsonld=(), og_bild='/assets/og/og-image.jpg'):
    """pfad z. B. '/raeume/' -> schreibt public/raeume/index.html"""
    s = open(VORLAGE, encoding='utf-8').read()

    # --- Kopfdaten
    s = re.sub(r'<title>.*?</title>', f'<title>{html.escape(titel)}</title>', s, flags=re.S)
    s = re.sub(r'<meta name="description" content="[^"]*">',
               f'<meta name="description" content="{html.escape(beschreibung, quote=True)}">', s)
    s = re.sub(r'<link rel="canonical" href="[^"]*">',
               f'<link rel="canonical" href="{DOMAIN}{pfad}">', s)
    s = re.sub(r'<meta property="og:url" content="[^"]*">',
               f'<meta property="og:url" content="{DOMAIN}{pfad}">', s)
    for feld in ('og:title', 'twitter:title'):
        marke = 'property' if feld.startswith('og') else 'name'
        s = re.sub(rf'<meta {marke}="{feld}" content="[^"]*">',
                   f'<meta {marke}="{feld}" content="{html.escape(titel, quote=True)}">', s)
    for feld in ('og:description', 'twitter:description'):
        marke = 'property' if feld.startswith('og') else 'name'
        s = re.sub(rf'<meta {marke}="{feld}" content="[^"]*">',
                   f'<meta {marke}="{feld}" content="{html.escape(beschreibung, quote=True)}">', s)
    for feld in ('og:image', 'twitter:image'):
        marke = 'property' if feld.startswith('og') else 'name'
        s = re.sub(rf'<meta {marke}="{feld}" content="[^"]*">',
                   f'<meta {marke}="{feld}" content="{DOMAIN}{og_bild}">', s)

    # --- Stylesheets und Skripte der Seite
    for datei in css:
        tag = f'<link rel="stylesheet" href="/css/{datei}">'
        if tag not in s:
            s = s.replace('<link rel="stylesheet" href="/css/styles.css">',
                          f'<link rel="stylesheet" href="/css/styles.css">\n{tag}')
    for datei in js:
        tag = f'<script src="/js/{datei}" defer></script>'
        if tag not in s:
            s = s.replace('</body>', f'{tag}\n</body>')

    # --- JSON-LD: alte Bloecke raus, neue rein
    s = re.sub(r'\s*<script type="application/ld\+json">.*?</script>', '', s, flags=re.S)
    if jsonld:
        bloecke = '\n'.join(
            '<script type="application/ld+json">\n'
            + json.dumps(b, ensure_ascii=False, indent=2) + '\n</script>'
            for b in jsonld)
        s = s.replace('</head>', bloecke + '\n</head>')

    # --- Inhalt
    s = re.sub(r'<main[^>]*>.*?</main>',
               lambda _: '<main id="inhalt" tabindex="-1">\n' + inhalt + '</main>',
               s, flags=re.S)

    ziel = 'public' + pfad + 'index.html'
    os.makedirs(os.path.dirname(ziel), exist_ok=True)
    assert '[DATUM]' not in s and 'Lorem' not in s
    open(ziel, 'w', encoding='utf-8').write(s)
    return ziel


def breadcrumb(pfad, name):
    return {
        "@context": "https://schema.org", "@type": "BreadcrumbList",
        "itemListElement": [
            {"@type": "ListItem", "position": 1, "name": "Start", "item": DOMAIN + "/"},
            {"@type": "ListItem", "position": 2, "name": name, "item": DOMAIN + pfad},
        ],
    }


def organisation_id():
    """Alle Seiten verweisen auf dieselbe Firmenangabe (Masterprompt P9.4)."""
    return {"@id": DOMAIN + "/#organisation"}
