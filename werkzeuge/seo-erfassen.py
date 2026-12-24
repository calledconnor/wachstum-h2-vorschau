#!/usr/bin/env python3
"""Nimmt den SEO-Bestand einer gebauten Seitensammlung auf.

Vor dem Umbau auf Astro laeuft das Skript ueber `public/`, danach ueber
`dist/`. Der Vergleich der beiden Dateien zeigt jede Abweichung in
Titel, Beschreibung, Canonical, H1, strukturierten Daten, Anzahl der
Links und Anzahl der Bilder.

Aufruf:
    python3 werkzeuge/seo-erfassen.py public  werkzeuge/seo-vorher.json
    python3 werkzeuge/seo-erfassen.py dist    werkzeuge/seo-nachher.json
    python3 werkzeuge/seo-erfassen.py --vergleich
"""
import json
import os
import re
import sys

os.chdir(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))

VORHER = 'werkzeuge/seo-vorher.json'
NACHHER = 'werkzeuge/seo-nachher.json'


def text(s):
    s = re.sub(r'<[^>]+>', '', s)
    s = (s.replace('&amp;', '&').replace('&nbsp;', ' ').replace('&quot;', '"')
          .replace('&#039;', "'").replace('&lt;', '<').replace('&gt;', '>')
          .replace('&shy;', ''))
    return re.sub(r'\s+', ' ', s).strip()


def eins(muster, s, gruppe=1):
    m = re.search(muster, s, re.S | re.I)
    return text(m.group(gruppe)) if m else None


def seite(roh):
    jsonld = []
    for m in re.finditer(r'<script type="application/ld\+json"[^>]*>(.*?)</script>',
                         roh, re.S):
        try:
            d = json.loads(m.group(1))
        except json.JSONDecodeError:
            jsonld.append('UNGUELTIG')
            continue
        for e in (d if isinstance(d, list) else [d]):
            jsonld.append(e.get('@type', '?'))
    koerper = re.search(r'<body.*?</body>', roh, re.S)
    koerper = koerper.group(0) if koerper else roh
    return {
        'titel': eins(r'<title>(.*?)</title>', roh),
        'beschreibung': eins(r'<meta name="description" content="(.*?)"', roh),
        'canonical': eins(r'<link rel="canonical" href="(.*?)"', roh),
        'og_url': eins(r'<meta property="og:url" content="(.*?)"', roh),
        'og_titel': eins(r'<meta property="og:title" content="(.*?)"', roh),
        'og_bild': eins(r'<meta property="og:image" content="(.*?)"', roh),
        'h1': [text(x) for x in re.findall(r'<h1[^>]*>(.*?)</h1>', roh, re.S)],
        'h2': [text(x) for x in re.findall(r'<h2[^>]*>(.*?)</h2>', roh, re.S)],
        'jsonld': sorted(jsonld),
        'lang': eins(r'<html[^>]*lang="([^"]*)"', roh),
        'links': len(re.findall(r'<a\s[^>]*href=', koerper)),
        'bilder': len(re.findall(r'<img\s', koerper)),
        'robots': eins(r'<meta name="robots" content="(.*?)"', roh),
    }


def erfassen(wurzel, ziel):
    daten = {}
    for ordner, _, dateien in os.walk(wurzel):
        for d in sorted(dateien):
            if not d.endswith('.html'):
                continue
            pfad = os.path.join(ordner, d)
            rel = os.path.relpath(pfad, wurzel).replace(os.sep, '/')
            url = '/' if rel == 'index.html' else (
                '/' + rel[:-len('index.html')] if rel.endswith('/index.html')
                else '/' + rel)
            daten[url] = seite(open(pfad, encoding='utf-8').read())
    with open(ziel, 'w', encoding='utf-8') as f:
        json.dump(daten, f, ensure_ascii=False, indent=1, sort_keys=True)
        f.write('\n')
    print(f'{ziel}: {len(daten)} Seiten erfasst')


def vergleich():
    a = json.load(open(VORHER, encoding='utf-8'))
    b = json.load(open(NACHHER, encoding='utf-8'))
    befunde = []
    for url in sorted(set(a) | set(b)):
        if url not in b:
            befunde.append(f'{url}: fehlt nach dem Umbau')
            continue
        if url not in a:
            befunde.append(f'{url}: ist neu')
            continue
        for feld in sorted(a[url]):
            v, n = a[url][feld], b[url].get(feld)
            if v != n:
                befunde.append(f'{url} · {feld}\n    vorher:  {v}\n    nachher: {n}')
    if befunde:
        print(f'SEO-Vergleich: {len(befunde)} Abweichungen\n')
        print('\n'.join(befunde))
        return 1
    print(f'SEO-Vergleich: keine Abweichung auf {len(a)} Seiten')
    return 0


if __name__ == '__main__':
    if sys.argv[1:2] == ['--vergleich']:
        sys.exit(vergleich())
    erfassen(sys.argv[1], sys.argv[2])
