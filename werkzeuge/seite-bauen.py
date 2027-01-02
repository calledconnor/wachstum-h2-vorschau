#!/usr/bin/env python3
"""Hilfsfunktionen: Geruest einer bestehenden Seite uebernehmen, <main> ersetzen."""
import re, os, json
from PIL import Image

def wh(name):
    with Image.open(f'public/assets/bilder/{name}.webp') as im: return im.size

def bild(name, alt, cls='', lazy=True, cap=None):
    w,h = wh(name)
    l = ' loading="lazy"' if lazy else ' fetchpriority="high"'
    img = (f'<img src="/assets/bilder/{name}.webp" alt="{alt}" width="{w}" height="{h}"'
           f'{l} decoding="async">')
    if cap: return f'<figure class="{cls}">{img}<figcaption>{cap}</figcaption></figure>'
    return f'<div class="{cls}">{img}</div>' if cls else img

def plan_html(path='_quelle/trainingsplan.json'):
    d = json.load(open(path, encoding='utf-8'))
    out = ['<div class="plan">']
    for t in d['tage']:
        out.append(f'  <div class="plan-tag reveal">\n    <h3>{t["tag"]}</h3>\n    <ul class="plan-liste">')
        for e in t['eintraege']:
            neu = '<span class="plan-neu">Neu</span>' if e.get('neu') else ''
            out.append(f'      <li><span class="plan-kurs">{neu}{e["kurs"]}'
                       f'<span class="plan-ort">{e["ort"]}</span></span>'
                       f'<span class="plan-zeit">{e["zeit"]}</span></li>')
        out.append('    </ul>\n  </div>')
    out.append('</div>')
    return '\n'.join(out)

def ersetze_main(datei, neues_main, extra_css=()):
    s = open(datei, encoding='utf-8').read()
    for css in extra_css:
        tag = f'<link rel="stylesheet" href="/css/{css}">'
        if tag not in s:
            s = s.replace('<link rel="stylesheet" href="/css/styles.css">',
                          f'<link rel="stylesheet" href="/css/styles.css">\n{tag}')
    s = re.sub(r'<main[^>]*>.*?</main>',
               lambda m: '<main id="inhalt" tabindex="-1">\n' + neues_main + '\n</main>',
               s, flags=re.S)
    open(datei, 'w', encoding='utf-8').write(s)
    return len(neues_main)
