# -*- coding: utf-8 -*-
"""
Baut den Hintergrund des Markenabschnitts als Inline-SVG.

Die Live-Seite legt dort ein Foto („new life", ein Keimling) mit
background-attachment:fixed hinter vier weisse Karten. Das Foto liegt
aber nur in 340 x 227 px vor und wird auf volle Breite hochgezogen —
auf einem grossen Bildschirm ist es sichtbar matschig.

Hier steht stattdessen dasselbe Motiv als Vektorgrafik: ein Keimling
mit grossen, unscharfen Blattformen dahinter. Scharf in jeder Groesse,
ein Bruchteil der Datenmenge, und in drei Ebenen, die sich beim
Scrollen verschieden schnell bewegen — das ersetzt den Parallax-Trick
der Live-Seite, der auf iOS ohnehin nicht funktioniert.
"""
import math, random
random.seed(19)

def blatt(cx, cy, laenge, breite, dreh, farbe, opak, filt=''):
    """Eine Blattform als zwei Bezierbaeuche, mit Mittelrippe."""
    l, b = laenge, breite
    d = (f'M0 0 C{l*.18:.0f} {-b:.0f} {l*.72:.0f} {-b*.9:.0f} {l:.0f} 0 '
         f'C{l*.72:.0f} {b*.9:.0f} {l*.18:.0f} {b:.0f} 0 0 Z')
    rippe = f'M4 0 L{l-6:.0f} 0'
    return (f'<g transform="translate({cx:.0f} {cy:.0f}) rotate({dreh:.0f})" '
            f'opacity="{opak}"{filt}>'
            f'<path d="{d}" fill="{farbe}"/>'
            f'<path d="{rippe}" stroke="var(--grund-rippe)" stroke-width="{max(1,b*0.045):.1f}" '
            f'opacity=".45" fill="none"/>'
            f'</g>')

# --- Ebene 1: weit hinten, grosse, stark unscharfe Blaetter -------------
fern = []
for cx, cy, l, b, dr in [(-230, 300, 880, 340, -8), (1180, 120, 900, 360, 22),
                         (-180, 760, 820, 320, -34), (1240, 820, 780, 300, 26),
                         (380, -60, 700, 280, 52),   (1020, 980, 760, 300, -140)]:
    fern.append(blatt(cx, cy, l, b, dr, 'var(--grund-blatt-fern)', '.9', ' filter="url(#grund-weit)"'))

# --- Ebene 2: mittlere Blaetter, leicht unscharf ------------------------
mitte = []
for cx, cy, l, b, dr in [(-90, 540, 560, 200, -22), (1340, 430, 520, 185, 18),
                         (90, 150, 470, 165, 34),   (1420, 760, 500, 180, -24),
                         (560, 40, 420, 150, 8),    (900, 900, 460, 165, -168)]:
    mitte.append(blatt(cx, cy, l, b, dr, 'var(--grund-blatt-mitte)', '.85', ' filter="url(#grund-mittel)"'))

# --- Ebene 3: der Keimling, scharf --------------------------------------
keim = []
keim.append('<path d="M120 900 C116 790 118 720 126 660" stroke="var(--grund-stiel)" '
            'stroke-width="9" stroke-linecap="round" fill="none"/>')
keim.append(blatt(126, 660, 230, 94, -38, 'var(--grund-blatt-nah)', '1'))
keim.append(blatt(124, 664, 212, 86, 206, 'var(--grund-blatt-nah)', '1'))
keim.append(blatt(128, 706, 140, 56, -10, 'var(--grund-blatt-nah2)', '.92'))
keim.append(blatt(122, 716, 128, 52, 178, 'var(--grund-blatt-nah2)', '.92'))

keim.append('<path d="M1470 910 C1476 820 1474 770 1466 724" stroke="var(--grund-stiel)" '
            'stroke-width="7" stroke-linecap="round" fill="none"/>')
keim.append(blatt(1466, 724, 180, 72, -146, 'var(--grund-blatt-nah)', '.95'))
keim.append(blatt(1468, 728, 166, 68, -34, 'var(--grund-blatt-nah)', '.95'))

# --- Ebene 4: Halme am unteren Rand, ganz vorn --------------------------
halme = []
for i in range(22):
    x = random.uniform(-40, 1660)
    h = random.uniform(110, 290)
    k = random.uniform(-70, 70)
    w = random.uniform(3, 8)
    halme.append(f'<path d="M{x:.0f} 920 Q{x+k*.4:.0f} {920-h*.6:.0f} {x+k:.0f} {920-h:.0f}" '
                 f'stroke="var(--grund-halm)" stroke-width="{w:.1f}" stroke-linecap="round" '
                 f'fill="none" opacity="{random.uniform(.25,.6):.2f}"/>')

SVG = f'''<div class="marken-grund" aria-hidden="true">
  <svg viewBox="0 0 1600 920" preserveAspectRatio="xMidYMid slice" class="marken-grund-svg">
    <defs>
      <linearGradient id="grund-himmel" x1="0" y1="0" x2=".3" y2="1">
        <stop offset="0"   stop-color="var(--grund-oben)"/>
        <stop offset=".55" stop-color="var(--grund-mitte)"/>
        <stop offset="1"   stop-color="var(--grund-unten)"/>
      </linearGradient>
      <radialGradient id="grund-licht" cx="52%" cy="28%" r="62%">
        <stop offset="0" stop-color="var(--grund-licht)" stop-opacity=".9"/>
        <stop offset="1" stop-color="var(--grund-licht)" stop-opacity="0"/>
      </radialGradient>
      <radialGradient id="grund-rand" cx="50%" cy="50%" r="72%">
        <stop offset=".55" stop-color="#000" stop-opacity="0"/>
        <stop offset="1"   stop-color="#000" stop-opacity=".34"/>
      </radialGradient>
      <filter id="grund-weit"   x="-25%" y="-25%" width="150%" height="150%">
        <feGaussianBlur stdDeviation="34"/></filter>
      <filter id="grund-mittel" x="-25%" y="-25%" width="150%" height="150%">
        <feGaussianBlur stdDeviation="13"/></filter>
    </defs>

    <rect width="1600" height="920" fill="url(#grund-himmel)"/>
    <rect width="1600" height="920" fill="url(#grund-licht)"/>

    <g class="grund-ebene grund-ebene--fern">
      {''.join(fern)}
    </g>
    <g class="grund-ebene grund-ebene--mitte">
      {''.join(mitte)}
    </g>
    <g class="grund-ebene grund-ebene--keim">
      {''.join(keim)}
    </g>
    <g class="grund-ebene grund-ebene--halme">
      {''.join(halme)}
    </g>

    <rect width="1600" height="920" fill="url(#grund-rand)"/>
  </svg>
</div>'''

if __name__ == '__main__':
    open('werkzeuge/marken-grund.html', 'w', encoding='utf-8').write(SVG)
    print('werkzeuge/marken-grund.html:', len(SVG), 'Zeichen')
