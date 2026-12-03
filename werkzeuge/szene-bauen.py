# -*- coding: utf-8 -*-
"""
Baut die Wachstums-Szene als Inline-SVG.

Warum selbst gezeichnet: Auf der Live-Seite steht an dieser Stelle ein
gekauftes Stockfoto (Baum im Topf, Schmetterlinge, Kopfsilhouette). Es
sitzt als rechteckiger Kasten im Text und bewegt sich nicht. Die Szene
hier nimmt dasselbe Motiv, aber als Vektorgrafik: dadurch skaliert sie
scharf, wiegt 1/20 des Fotos, traegt die Hausfarben statt Rot und kann
sich bewegen. Keine Bibliothek, kein externer Aufruf.
"""
import math, random

random.seed(7)   # feste Zahlenfolge: gleiche Szene bei jedem Lauf

B, H = 667, 564
KOPF_X, KOPF_Y = 330, 215      # Mittelpunkt der Krone
STAMM_X, STAMM_Y = 318, 392    # wo der Stamm aus der Erde kommt

# Kopfprofil nach rechts schauend, als geschlossener Pfad.
KOPF = ("M318 352 C300 348 284 336 276 318 C266 296 262 270 264 246 "
        "C266 212 280 180 306 160 C334 138 372 132 404 146 "
        "C436 160 456 190 460 224 C463 248 458 268 448 282 "
        "C442 290 440 294 444 300 C448 306 452 310 447 316 "
        "C443 320 436 320 432 322 C428 324 428 332 430 340 "
        "C432 350 426 356 414 358 C404 360 392 358 384 354 "
        "C378 374 372 386 360 394 C348 402 332 400 324 392 "
        "C318 386 317 368 318 352 Z")

def zweige():
    """Feine Aeste, die vom Stamm in die Krone wachsen.

    Die Enden werden nicht polar gestreut, sondern auf Punkte im
    Kopfbereich gezielt. Sonst bleibt die Silhouette halb leer."""
    out = []
    # Ellipse, die den Schaedelteil des Profils ausfuellt
    cx, cy, rx, ry = 360, 236, 94, 98
    for i in range(62):
        w = random.uniform(0, math.tau)
        r = math.sqrt(random.uniform(.05, 1))          # gleichmaessig in der Flaeche
        x2 = cx + math.cos(w) * rx * r
        y2 = cy + math.sin(w) * ry * r
        x1, y1 = STAMM_X + random.uniform(-4, 4), STAMM_Y - random.uniform(0, 26)
        # Kontrollpunkt zur Seite versetzt: die Aeste biegen sich
        mx, my = (x1 + x2) / 2, (y1 + y2) / 2
        kx = mx + random.uniform(-34, 34)
        ky = my + random.uniform(-24, 14)
        br = round(random.uniform(1.1, 3.4), 2)
        op = round(random.uniform(0.5, 1.0), 2)
        out.append(f'<path d="M{x1:.0f} {y1:.0f} Q{kx:.0f} {ky:.0f} {x2:.0f} {y2:.0f}" '
                   f'stroke-width="{br}" opacity="{op}"/>')
    return '\n      '.join(out)

def blaetter():
    """Kleine Blattformen in der Krone, in zwei Kupfertoenen."""
    out = []
    cx, cy, rx, ry = 360, 236, 94, 98
    for i in range(30):
        w = random.uniform(0, math.tau)
        r = math.sqrt(random.uniform(.18, 1))
        x = cx + math.cos(w) * rx * r
        y = cy + math.sin(w) * ry * r
        s_ = random.uniform(.9, 1.8)
        dreh = random.uniform(0, 360)
        farbe = 'var(--szene-blatt)' if i % 3 else 'var(--szene-blatt-hell)'
        out.append(f'<path d="M0 0 C6 -7 16 -7 20 0 C16 7 6 7 0 0 Z" fill="{farbe}" '
                   f'transform="translate({x:.0f} {y:.0f}) rotate({dreh:.0f}) scale({s_:.2f})" '
                   f'opacity="{random.uniform(.7,1):.2f}"/>')
    return '\n      '.join(out)

def falter(nr, x, y, s, dreh, dauer, verzug, weite, hoehe, tiefe):
    """Ein Schmetterling. Die Fluegel schlagen, der Koerper fliegt eine Bahn."""
    return f'''<g class="falter falter--{tiefe}" style="--x:{x}px; --y:{y}px; --s:{s};
        --dreh:{dreh}deg; --dauer:{dauer}s; --verzug:{verzug}s; --weite:{weite}px; --hoehe:{hoehe}px;">
        <g class="falter-flug">
          <g class="falter-koerper">
            <path class="fluegel fluegel--l" d="M0 0 C-13 -16 -26 -15 -28 -4 C-30 7 -18 14 0 6 Z"/>
            <path class="fluegel fluegel--r" d="M0 0 C13 -16 26 -15 28 -4 C30 7 18 14 0 6 Z"/>
            <path class="falter-leib" d="M0 -5 L0 8"/>
          </g>
        </g>
      </g>'''

# Fuenf sitzen in der Krone, sechs fliegen nach rechts oben weg.
sitzend = [
    falter(1, 300, 150, 1.05, -18, 5.2, .0,  14,  -10, 'nah'),
    falter(2, 372, 128, .88,  12, 6.1, .7,  10,   -8, 'nah'),
]
fliegend = [
    falter(4, 430, 196, 1.20,  -8, 13.0, .0,  360, -300, 'nah'),
    falter(5, 452, 150, .92, -22, 16.0, 2.6, 330, -270, 'mittel'),
    falter(6, 408, 112, .76, -14, 18.5, 5.2, 300, -250, 'fern'),
]

SVG = f'''<div class="szene-wachstum" data-szene>
  <svg viewBox="150 70 390 480" role="img" aria-labelledby="szene-titel szene-text" class="szene-svg">
    <title id="szene-titel">Wachstum als Bild</title>
    <desc id="szene-text">Ein Baum in einem Topf, dessen Krone die Form eines Kopfes hat.
      Aus der Krone steigen Schmetterlinge auf und fliegen nach rechts oben davon.</desc>
    <defs>
      <radialGradient id="szene-grund" cx="42%" cy="34%" r="78%">
        <stop offset="0" stop-color="var(--szene-hell)"/>
        <stop offset="1" stop-color="var(--szene-dunkel)"/>
      </radialGradient>
      <linearGradient id="szene-topf" x1="0" y1="0" x2="1" y2="0.3">
        <stop offset="0"   stop-color="var(--szene-topf-hell)"/>
        <stop offset=".45" stop-color="var(--szene-topf-mitte)"/>
        <stop offset="1"   stop-color="var(--szene-topf-tief)"/>
      </linearGradient>
      <linearGradient id="szene-stamm" x1="0" y1="0" x2="1" y2="0">
        <stop offset="0"   stop-color="var(--szene-stamm-hell)"/>
        <stop offset=".55" stop-color="var(--szene-stamm)"/>
        <stop offset="1"   stop-color="var(--szene-stamm-tief)"/>
      </linearGradient>
      <clipPath id="szene-kopf"><path d="{KOPF}"/></clipPath>
      <radialGradient id="szene-bodenschatten" cx="50%" cy="50%" r="50%">
        <stop offset="0"   stop-color="var(--szene-schatten)" stop-opacity=".34"/>
        <stop offset="1"   stop-color="var(--szene-schatten)" stop-opacity="0"/>
      </radialGradient>
      <!-- Frueher stand hier ein feGaussianBlur. SVG-Filter rechnet iOS auf
           der CPU, bei jedem Bildaufbau. Derselbe weiche Eindruck entsteht
           mit einem Verlauf, der nichts kostet. -->
      <radialGradient id="szene-dunstlauf" cx="50%" cy="50%" r="50%">
        <stop offset="0"   stop-color="var(--szene-dunst)" stop-opacity=".75"/>
        <stop offset=".62" stop-color="var(--szene-dunst)" stop-opacity=".35"/>
        <stop offset="1"   stop-color="var(--szene-dunst)" stop-opacity="0"/>
      </radialGradient>
    </defs>

    <rect x="150" y="70" width="390" height="480" fill="url(#szene-grund)"/>

    <!-- Ebene 1: weit hinten, bewegt sich am wenigsten -->
    <g class="ebene ebene--fern" data-tiefe="0.25">
      <ellipse cx="{KOPF_X}" cy="{KOPF_Y+6}" rx="210" ry="190"
               fill="url(#szene-dunstlauf)"/>
    </g>

    <!-- Ebene 2: der Baum -->
    <g class="ebene ebene--mitte" data-tiefe="0.6">
      <g class="krone">
        <g clip-path="url(#szene-kopf)">
          <path d="{KOPF}" fill="var(--szene-kopf)" opacity=".30"/>
          <g class="zweige" fill="none" stroke="var(--szene-ast)" stroke-linecap="round">
      {zweige()}
          </g>
      {blaetter()}
        </g>
        <path d="{KOPF}" fill="none" stroke="var(--szene-kante)" stroke-width="2" opacity=".75"/>
      </g>
      <path class="stamm" d="M{STAMM_X-13} 392 C{STAMM_X-7} 368 {STAMM_X-5} 350 {STAMM_X-3} 330
                              L{STAMM_X+6} 330 C{STAMM_X+8} 352 {STAMM_X+11} 370 {STAMM_X+16} 392 Z"
            fill="url(#szene-stamm)"/>
    </g>

    <!-- Ebene 3: Topf, ganz vorn -->
    <g class="ebene ebene--nah" data-tiefe="1">
      <ellipse cx="{STAMM_X+2}" cy="516" rx="124" ry="17"
               fill="url(#szene-bodenschatten)"/>
      <path d="M{STAMM_X-78} 398 L{STAMM_X+82} 398 L{STAMM_X+60} 508
               C{STAMM_X+58} 514 {STAMM_X+40} 518 {STAMM_X+2} 518
               C{STAMM_X-36} 518 {STAMM_X-54} 514 {STAMM_X-56} 508 Z"
            fill="url(#szene-topf)"/>
      <ellipse cx="{STAMM_X+2}" cy="396" rx="84" ry="17" fill="var(--szene-topf-rand)"/>
      <ellipse cx="{STAMM_X+2}" cy="396" rx="69" ry="12" fill="var(--szene-erde)"/>
      <path d="M{STAMM_X-74} 418 L{STAMM_X+78} 418" stroke="var(--szene-topf-linie)"
            stroke-width="3" opacity=".45"/>
      <path d="M{STAMM_X-60} 430 C{STAMM_X-52} 470 {STAMM_X-50} 492 {STAMM_X-48} 506"
            stroke="var(--szene-topf-glanz)" stroke-width="9" stroke-linecap="round"
            fill="none" opacity=".35"/>
    </g>

    <!-- Schmetterlinge -->
    <g class="falter-gruppe falter-gruppe--sitzend">
      {''.join(sitzend)}
    </g>
    <g class="falter-gruppe falter-gruppe--fliegend">
      {''.join(fliegend)}
    </g>
  </svg>
</div>'''

if __name__ == '__main__':
    open('werkzeuge/szene.html', 'w', encoding='utf-8').write(SVG)
    print('werkzeuge/szene.html geschrieben:', len(SVG), 'Zeichen')
