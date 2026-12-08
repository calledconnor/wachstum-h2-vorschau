#!/usr/bin/env python3
"""Baut das Logo-Video fuer den HRT-Kopfbereich.

Quelle sind die beiden Bilder, die hrt-medien.py aus Nils' Entwurf
herausgeloest hat: das Signet und der Schriftzug. Die Bewegung rechnet
dieses Skript selbst, Bild fuer Bild, und ffmpeg setzt daraus ein MP4
und ein WebM zusammen. Nichts wird erfunden, es ist dieselbe Marke,
nur aufgebaut statt fertig hingestellt.

Der Ausschnitt sitzt eng am Logo. Das alte Video hatte so viel Luft um
die Marke, dass sie im Kopfbereich wie ein Briefmarkenbild wirkte.

Aufruf:  python3 werkzeuge/hrt-intro-bauen.py
"""
import json, os, shutil, subprocess, tempfile

HIER = os.path.dirname(os.path.abspath(__file__))
WURZEL = os.path.dirname(HIER)
ZIEL = os.path.join(WURZEL, 'public/assets/hrt')

BREITE, HOEHE = 1200, 304      # beide Zahlen gerade, sonst mag h264 nicht
FPS = 30
DAUER = 3.0                    # Sekunden
# Die Marke ist fuer helle Flaechen gezeichnet: das "HR" ist ein dunkles
# Schiefergrau. Auf dem Petrol des Kopfbereichs waere es unlesbar. Also
# laeuft das Video auf Papierweiss, wie die weissen Karten im Rest der
# Seite, und sitzt als helle Flaeche im dunklen Kopf.
GRUND = '#F5F5F4'

# Das Signet ist 600x600, der Schriftzug 2154x600. Zusammen 2754x600.
# Auf 240 px Hoehe verkleinert passt die Sperrschrift mit Rand ins Bild.
MASS = 240 / 600
S_B = S_H = int(600 * MASS)
W_B, W_H = int(2154 * MASS), int(600 * MASS)
LINKS = (BREITE - (S_B + W_B)) // 2
OBEN = (HOEHE - S_H) // 2

SEITE = """<!doctype html><html><head><meta charset="utf-8"><style>
  html,body{{margin:0;padding:0;background:{grund};width:{b}px;height:{h}px;overflow:hidden}}
  #buehne{{position:relative;width:{b}px;height:{h}px}}
  img{{position:absolute;display:block;image-rendering:auto}}
  #signet{{left:{sl}px;top:{st}px;width:{sb}px;height:{sh}px;transform-origin:50% 50%}}
  #wort{{left:{wl}px;top:{wt}px;width:{wb}px;height:{wh}px}}
</style></head><body><div id="buehne">
  <img id="signet" src="signet.webp" alt="">
  <img id="wort" src="hrt-schriftzug.webp" alt="">
</div>
<script>
  function ausKubik(x){{ return 1 - Math.pow(1 - x, 3); }}
  function anteil(t, a, b){{ return Math.max(0, Math.min(1, (t - a) / (b - a))); }}
  window.setzeZeit = function (t) {{
    var s = document.getElementById('signet'), w = document.getElementById('wort');
    /* 1. Das Signet kommt heran. */
    var a = ausKubik(anteil(t, 0.00, 0.80));
    s.style.opacity = a.toFixed(4);
    s.style.transform = 'scale(' + (0.88 + 0.12 * a).toFixed(4) + ')';
    /* 2. Der Schriftzug wird von links aufgedeckt. */
    var c = ausKubik(anteil(t, 0.55, 1.60));
    w.style.clipPath = 'inset(0 ' + ((1 - c) * 100).toFixed(2) + '% 0 0)';
    w.style.opacity = c > 0 ? '1' : '0';
  }};
</script></body></html>"""

AUFNAHME = """
const { chromium } = require('playwright');
(async () => {
  const browser = await chromium.launch();
  const seite = await browser.newPage({
    viewport: { width: %(b)d, height: %(h)d }, deviceScaleFactor: 1 });
  await seite.goto('file://%(seite)s');
  await seite.waitForTimeout(600);
  for (let i = 0; i < %(n)d; i++) {
    await seite.evaluate((t) => window.setzeZeit(t), i / %(fps)d);
    await seite.screenshot({ path: '%(aus)s/f' + String(i).padStart(4, '0') + '.png' });
  }
  await browser.close();
})();
"""


def main():
    bau = tempfile.mkdtemp(prefix='hrt-intro-')
    try:
        for n in ('signet.webp', 'hrt-schriftzug.webp'):
            shutil.copy(os.path.join(ZIEL, n), os.path.join(bau, n))
        with open(os.path.join(bau, 'buehne.html'), 'w', encoding='utf-8') as f:
            f.write(SEITE.format(grund=GRUND, b=BREITE, h=HOEHE,
                                 sl=LINKS, st=OBEN, sb=S_B, sh=S_H,
                                 wl=LINKS + S_B, wt=OBEN, wb=W_B, wh=W_H))

        bilder = os.path.join(bau, 'bilder')
        os.makedirs(bilder)
        anzahl = int(DAUER * FPS)
        # Playwright liegt hier als Node-Paket, nicht als Python-Paket.
        aufnahme = os.path.join(bau, 'aufnahme.js')
        with open(aufnahme, 'w', encoding='utf-8') as f:
            f.write(AUFNAHME % {'b': BREITE, 'h': HOEHE, 'n': anzahl, 'fps': FPS,
                                'seite': os.path.join(bau, 'buehne.html'),
                                'aus': bilder})
        lauf(['node', aufnahme])
        print(f'{anzahl} Einzelbilder gezeichnet')

        muster = os.path.join(bilder, 'f%04d.png')
        mp4 = os.path.join(ZIEL, 'intro.mp4')
        webm = os.path.join(ZIEL, 'intro.webm')
        lauf(['ffmpeg', '-v', 'error', '-y', '-framerate', str(FPS), '-i', muster,
              '-c:v', 'libx264', '-preset', 'veryslow', '-crf', '27',
              '-pix_fmt', 'yuv420p', '-movflags', '+faststart', '-an', mp4])
        lauf(['ffmpeg', '-v', 'error', '-y', '-framerate', str(FPS), '-i', muster,
              '-c:v', 'libvpx-vp9', '-crf', '40', '-b:v', '0', '-an', webm])
        # Standbild: das letzte Bild, also die fertige Marke
        from PIL import Image
        letzt = Image.open(os.path.join(bilder, 'f%04d.png' % (anzahl - 1))).convert('RGB')
        letzt.save(os.path.join(ZIEL, 'intro-poster.webp'), quality=86, method=6)
        # Teilen-Bild 1200x630 mit der Marke mittig auf Petrol
        og = Image.new('RGB', (1200, 630), GRUND)
        og.paste(letzt, (0, (630 - HOEHE) // 2))
        os.makedirs(os.path.join(WURZEL, 'public/assets/og'), exist_ok=True)
        og.save(os.path.join(WURZEL, 'public/assets/og/hrt-og.jpg'), quality=86)

        for n in ('intro.mp4', 'intro.webm', 'intro-poster.webp'):
            p = os.path.join(ZIEL, n)
            print(f'  {n}: {os.path.getsize(p) / 1024:.1f} KB')
        print('og/hrt-og.jpg: %.1f KB' % (os.path.getsize(
            os.path.join(WURZEL, 'public/assets/og/hrt-og.jpg')) / 1024))
    finally:
        shutil.rmtree(bau, ignore_errors=True)


def lauf(befehl):
    subprocess.run(befehl, check=True)


if __name__ == '__main__':
    main()
