# -*- coding: utf-8 -*-
"""
Holt die Bilder aus Nils' Entwurf und legt sie als WebP in mehreren
Groessen ab. Im Entwurf stecken sie als Base64 im HTML — das blaeht die
Seite auf und laesst sich nicht zwischenspeichern.
"""
import re, base64, os, io
from PIL import Image

QUELLE = 'referenz/hrt/HRT-Landingpage.html'
ZIEL   = 'public/assets/hrt'

# Reihenfolge wie im Entwurf, Namen nach Motiv
NAMEN = ['raum-leer', 'hrt-logo', 'raum-bestuhlt', 'gebaeude', 'signet', 'wachstum-logo']
BREITEN = [480, 800, 1200]

def main():
    os.makedirs(ZIEL, exist_ok=True)
    h = open(QUELLE, encoding='utf-8', errors='replace').read()
    treffer = list(re.finditer(r'data:image/(png|jpeg|jpg|webp);base64,([A-Za-z0-9+/=\s]{200,})', h))
    assert len(treffer) == len(NAMEN), f'{len(treffer)} Bilder, {len(NAMEN)} Namen'
    for name, m in zip(NAMEN, treffer):
        roh = base64.b64decode(re.sub(r'\s', '', m.group(2)))
        im = Image.open(io.BytesIO(roh))
        durchsichtig = im.mode in ('RGBA', 'LA') and im.getchannel('A').getextrema()[0] < 255
        im = im.convert('RGBA' if durchsichtig else 'RGB')
        W, H = im.size
        im.save(f'{ZIEL}/{name}.webp', 'WEBP', quality=84, method=6)
        gr = [f'{name}.webp {W}w']
        for b in BREITEN:
            if b >= W: continue
            k = im.resize((b, round(H * b / W)), Image.LANCZOS)
            k.save(f'{ZIEL}/{name}-{b}.webp', 'WEBP', quality=84, method=6)
            gr.append(f'{name}-{b}.webp {b}w')
        kb = os.path.getsize(f'{ZIEL}/{name}.webp') / 1024
        print(f'  {name:16} {W}x{H}  {kb:6.1f} KB  Fassungen: {len(gr)}')

if __name__ == '__main__':
    main()
