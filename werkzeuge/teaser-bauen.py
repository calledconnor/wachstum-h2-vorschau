# -*- coding: utf-8 -*-
"""
Baut den Abschnitt mit den drei Angeboten auf der Startseite aus
src/data/teaser.json. Karten mit "sichtbar": false fallen weg — damit
laesst sich die Ferienkarte ausserhalb der Saison ausblenden, ohne
eine Zeile Code anzufassen.
"""
import json, os, re, html
from PIL import Image

START = 'public/index.html'
ANFANG = '<!-- TEASER ANFANG -->'
ENDE   = '<!-- TEASER ENDE -->'

def bild(pfad, alt):
    p = 'public' + pfad
    W, H = Image.open(p).size
    stamm, _ = os.path.splitext(pfad)
    teile = [f'{stamm}-{b}.webp {b}w' for b in (480, 800)
             if os.path.exists('public' + f'{stamm}-{b}.webp')]
    teile.append(f'{pfad} {W}w')
    return (f'<img src="{pfad}" alt="{html.escape(alt)}" width="{W}" height="{H}" '
            f'loading="lazy" decoding="async" srcset="{", ".join(teile)}" '
            f'sizes="(max-width: 820px) 100vw, 380px">')

def main():
    d = json.load(open('src/src/data/teaser.json', encoding='utf-8'))
    karten = [k for k in d['karten'] if k.get('sichtbar', True)]
    if not karten:
        block = ''
    else:
        teile = []
        for k in karten:
            teile.append(f'''        <article class="angebot-karte reveal">
          <div class="angebot-karte-bild">{bild(k["bild"], k["alt"])}</div>
          <div class="angebot-karte-text">
            <span class="eyebrow">{html.escape(k["eyebrow"])}</span>
            <h3>{html.escape(k["titel"])}</h3>
            <p>{html.escape(k["text"])}</p>
            <p class="angebot-karte-hinweis">{html.escape(k["hinweis"])}</p>
            <a class="btn btn-outline" href="{k["ziel"]}">{html.escape(k["knopf"])}
              <svg class="icon" aria-hidden="true"><use href="#i-arrow"/></svg></a>
          </div>
        </article>''')
        block = f'''  <section class="angebote-teaser">
    <div class="wrap">
      <span class="eyebrow">Gerade im Angebot</span>
      <h2>Drei Wege, bei uns anzufangen</h2>
      <div class="angebote-raster">
{chr(10).join(teile)}
      </div>
    </div>
  </section>
'''

    h = open(START, encoding='utf-8').read()
    neu = ANFANG + '\n' + block + ENDE
    if ANFANG in h:
        h = re.sub(re.escape(ANFANG) + r'.*?' + re.escape(ENDE), neu, h, flags=re.S)
    else:
        marke = '  <section id="ueberuns">'
        assert marke in h, 'Einfuegepunkt nicht gefunden'
        h = h.replace(marke, neu + '\n' + marke, 1)
    open(START, 'w', encoding='utf-8').write(h)
    print('Teaser gebaut:', len(karten), 'Karten')

if __name__ == '__main__':
    main()
