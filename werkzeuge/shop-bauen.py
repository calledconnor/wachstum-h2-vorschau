#!/usr/bin/env python3
"""Baut public/shop/index.html aus src/data/shop.json.

Die Seite ist ein Schaufenster, kein Laden: Bestellung, Groessenwahl und
Bezahlung laufen in WooCommerce. Darum gibt es hier keinen Warenkorb,
keine Preisrechnung und keine Zahlungslogik.

Kauf-Links entstehen nur fuer Artikel mit `bestellbar: true`, also fuer
die, deren Produktseite nachweislich live ist. Alles, was nur in Nils'
Entwurf steht, erscheint als Ankuendigungszeile ohne Link. So kann
diese Seite keinen toten Kauf-Link erzeugen.

Reihenfolge:  shop-fotos.py  ->  shop-daten-lesen.py  ->  shop-bauen.py

Aufruf aus der Repo-Wurzel:  python3 werkzeuge/shop-bauen.py
"""
import glob
import importlib.util
import json
import os
import sys

WERKZEUGE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, WERKZEUGE)
os.chdir(os.path.dirname(WERKZEUGE))

# seite-bauen.py traegt einen Bindestrich im Namen und laesst sich darum
# nicht mit `import` holen. Der Masterprompt legt den Namen fest, also
# bleibt er, und das Modul wird von Hand geladen.
_spec = importlib.util.spec_from_file_location(
    'seite_bauen', os.path.join(WERKZEUGE, 'seite-bauen.py'))
_mod = importlib.util.module_from_spec(_spec)
_spec.loader.exec_module(_mod)
ersetze_main = _mod.ersetze_main

ZIEL = 'public/shop/index.html'
FOTOS = 'public/assets/shop-fotos'

# R15-ENTSCHEIDUNG: Die Online-Akademie bekommt in P8 eine eigene Seite
# unter /akademie/. Solange die nicht steht, zeigt die Zeile aufs
# Kontaktformular — ein Link auf eine Seite, die es noch nicht gibt,
# waere ein toter Link. In P8 wird hier auf '/akademie/' umgestellt.
AKADEMIE_ZIEL = '/kontakt/'

GRUPPEN = [
    ('schutz', 'Schutzausrüstung'),
    ('geraete', 'Trainingsgeräte'),
    ('selbstschutz', 'Selbstschutz für den Alltag'),
    ('zubehoer', 'Zubehör'),
]


def e(s):
    return (str(s).replace('&', '&amp;').replace('<', '&lt;')
            .replace('>', '&gt;').replace('"', '&quot;'))


def masse(name):
    from PIL import Image
    with Image.open(f'{FOTOS}/{name}.webp') as im:
        return im.size


def bild(name, alt, sizes):
    """Produktfoto als AVIF/WebP in zwei Breiten."""
    w, h = masse(name)
    stufen = sorted(int(p.rsplit('-', 1)[1].split('.')[0])
                    for p in glob.glob(f'{FOTOS}/{name}-*.webp'))
    if not stufen:
        return ''
    gross = stufen[-1]

    def srcset(endung):
        return ', '.join(f'/assets/shop-fotos/{name}-{b}.{endung} {b}w'
                         for b in stufen)
    return (
        '<picture>'
        f'<source type="image/avif" srcset="{srcset("avif")}" sizes="{sizes}">'
        f'<source type="image/webp" srcset="{srcset("webp")}" sizes="{sizes}">'
        f'<img src="/assets/shop-fotos/{name}-{gross}.webp" alt="{e(alt)}"'
        f' width="{w}" height="{h}" loading="lazy" decoding="async">'
        '</picture>')


def preis_text(a):
    """Bruttopreis, bei Groessenstaffel als Spanne."""
    if a.get('preis_bis'):
        return f'{a["preis"]} € – {a["preis_bis"]} €'
    return f'{a["preis"]} €'


# ---------------------------------------------------------------- Bausteine
def hero():
    return '''<header class="hero hero-sub">
  <div class="photo-loop single" aria-hidden="true">
    <img src="/assets/bilder/defence-training-echt.webp" alt="" width="709" height="531" decoding="async" fetchpriority="high">
  </div>
  <div class="wrap hero-inner">
    <nav class="breadcrumb" aria-label="Sie sind hier">
      <a href="/">Start</a>
      <svg class="icon" aria-hidden="true"><use href="#i-chevron"/></svg>
      <span aria-current="page">Shop</span>
    </nav>
    <span class="eyebrow">Ausrüstung</span>
    <h1>Wh2-Shop</h1>
    <p class="slogan">Bekleidung, Ausrüstung und Starterpakete für dein Training –
      vom ersten Shirt bis zum Schutzzeug.</p>
  </div>
</header>'''


def ueberblick(d):
    anzahl = sum(1 for g in ('bekleidung', 'ausruestung')
                 for a in d[g] if a.get('bestellbar'))
    return f'''<section class="shop-ueberblick">
  <div class="wrap">
    <p class="shop-lead">Du bist hier im Schaufenster. Größe aussuchen, bestellen
      und bezahlen läuft danach in unserem Shop. Wenn du bei uns trainierst,
      bekommst du deine Sachen ohne Versandkosten im Training.</p>
    <dl class="fakten shop-fakten">
      <div><dt>{anzahl} Artikel</dt><dd>sind im Shop bestellbar</dd></div>
      <div><dt>{e(d["lieferzeit"])}</dt><dd>Lieferzeit, wenn am Artikel nichts anderes steht</dd></div>
      <div><dt>Kostenfrei</dt><dd>Übergabe im Training, für Mitglieder</dd></div>
      <div><dt>Eigenes Design</dt><dd>Defence-Motive, nirgendwo sonst zu haben</dd></div>
    </dl>
    <p class="shop-sprung"><a href="#lieferung">Versand, Übergabe und Waschtipps</a></p>
  </div>
</section>'''


def catnav():
    punkte = [('starterpakete', 'Starterpakete'), ('bekleidung', 'Bekleidung'),
              ('ausruestung', 'Ausrüstung'), ('freizeit', 'Freizeit'),
              ('lieferung', 'Versand')]
    li = '\n'.join(f'        <li><a href="#{k}">{v}</a></li>' for k, v in punkte)
    return f'''<nav class="shop-catnav" aria-label="Shop-Bereiche">
    <div class="wrap">
      <ul>
{li}
      </ul>
    </div>
  </nav>'''


def starter(d):
    # Nachgemessen (siehe CHANGELOG R15 P4): 283 px bei 390, 301 bei 412,
    # 217 bei 768, 302 bei 1024, 361 bei 1440.
    sizes = '(max-width:720px) 74vw, (max-width:1024px) 30vw, 370px'
    karten = []
    for p in d['starterpakete']:
        inhalt = ''.join(f'<li>{e(x)}</li>' for x in p['inhalt'])
        karten.append(f'''        <li>
          <article class="shop-card">
            <div class="thumb">{bild(p["bild"], p["name"], sizes)}</div>
            <div class="body">
              <h3>{e(p["name"])}</h3>
              <p class="preis preis--klein"><strong>{e(p["preis_vorlaeufig"])} €</strong>
                <span class="einheit">Preis vorläufig</span></p>
              <ul class="shop-inhalt">{inhalt}</ul>
              <a class="btn btn-outline btn-sm" href="/kontakt/?thema=starterpaket">Paket anfragen</a>
            </div>
          </article>
        </li>''')

    # Vergleichstabelle: Zeilen sind die Vereinigung aller Paketinhalte,
    # in der Reihenfolge des groessten Pakets.
    zeilen = d['starterpakete'][-1]['inhalt']
    kopf = ''.join(f'<th scope="col">{e(p["name"].split()[0])}</th>'
                   for p in d['starterpakete'])
    body = []
    for z in zeilen:
        zellen = ''.join(
            '<td><span class="vh">enthalten</span>'
            '<span class="yes" aria-hidden="true">✓</span></td>'
            if z in p['inhalt'] else
            '<td><span class="vh">nicht enthalten</span>'
            '<span class="no" aria-hidden="true">–</span></td>'
            for p in d['starterpakete'])
        body.append(f'<tr><th scope="row">{e(z)}</th>{zellen}</tr>')
    preise = ''.join(f'<td>{e(p["preis_vorlaeufig"])} €</td>'
                     for p in d['starterpakete'])
    body.append(f'<tr class="row-price"><th scope="row">Preis</th>{preise}</tr>')
    tab = '\n            '.join(body)

    return f'''<section id="starterpakete" class="shop-sec">
    <div class="wrap">
      <div class="kopf kopf--breit">
        <p class="kicker">Für den Anfang</p>
        <h2>Starterpakete</h2>
        <p>Du fängst neu an und willst nicht einzeln zusammensuchen?
          Wir stellen dir das Paket zusammen – sag uns deine Größen.</p>
      </div>
      <p class="shop-swipe-hint"><svg class="icon" aria-hidden="true"><use href="#i-arrow"/></svg> Zum Blättern wischen</p>
      <ul class="shop-products shop-starter">
{chr(10).join(karten)}
      </ul>
      <div class="shop-compare">
        <h3>Die Pakete im Vergleich</h3>
        <section class="scroll" tabindex="0" aria-label="Starterpakete im Vergleich, Tabelle waagerecht scrollen">
          <table>
            <thead><tr><th scope="col"><span class="vh">Inhalt</span></th>{kopf}</tr></thead>
            <tbody>
            {tab}
            </tbody>
          </table>
        </section>
      </div>
      <p class="shop-fussnote">Die Pakete stehen noch nicht im Shop. Preise und Inhalte
        stammen aus unserer Planung und können sich ändern – deshalb läuft die
        Bestellung bis auf Weiteres über das Kontaktformular.</p>
    </div>
  </section>'''


def karte(a, d, sizes):
    """Produktkarte für einen bestellbaren Artikel."""
    url = f'{d["shop_basis"]}/product/{a["slug"]}/'
    knopf = 'Größe wählen' if a['groessen'] else 'Im Shop ansehen'
    if a.get('bild'):
        thumb = f'<div class="thumb">{bild(a["bild"], a["name"], sizes)}</div>'
    else:
        thumb = '<div class="thumb thumb--leer"><span>Produktfoto folgt</span></div>'
    groessen = (f'<p class="sizes">Größen: {e(", ".join(a["groessen"]))}</p>'
                if a['groessen'] else '')
    daten = ''
    if a.get('filter'):
        daten += f' data-filter="{e(" ".join(a["filter"]))}"'
    if a.get('grad'):
        daten += f' data-grad="{e(a["grad"])}"'
    return f'''        <li{daten}>
          <article class="shop-card">
            {thumb}
            <div class="body">
              <h3><a href="{e(url)}">{e(a["name"])}</a></h3>
              <p class="preis preis--klein"><strong>{preis_text(a)}</strong>
                <span class="ust">inkl. MwSt., zzgl. <a href="/versand__lieferung/">Versand</a></span></p>
              {groessen}
              <a class="btn btn-outline btn-sm" href="{e(url)}">{knopf}</a>
            </div>
          </article>
        </li>'''


def bekleidung(d):
    sizes = '(max-width:720px) 44vw, (max-width:1024px) 30vw, 280px'
    karten = [karte(a, d, sizes) for a in d['bekleidung']]
    return f'''<section id="bekleidung" class="shop-sec auf-soft">
    <div class="wrap">
      <div class="kopf kopf--breit">
        <p class="kicker">Für das Training</p>
        <h2>Bekleidung</h2>
        <p>Shirts nach Schülergrad, Trainingshosen, Hoodies und Westen –
          alles mit dem Defence-Motiv.</p>
      </div>
      <div class="shop-filter" role="group" aria-label="Produkte filtern">
        <button type="button" data-filter="alle" aria-pressed="true">Alle</button>
        <button type="button" data-filter="tshirts" aria-pressed="false">T-Shirts</button>
        <button type="button" data-filter="hoodies" aria-pressed="false">Hoodies &amp; Westen</button>
        <button type="button" data-filter="hosen" aria-pressed="false">Hosen &amp; Shorts</button>
        <button type="button" data-filter="kids" aria-pressed="false">Kids</button>
      </div>
      <div class="shop-grade" role="group" aria-label="Kids-Shirt nach Schülergrad finden">
        <p>Welches Kids-Shirt gehört zu welchem Schülergrad?</p>
        <div class="shop-filter shop-filter--eng">
          <button type="button" data-grad="1-4" aria-pressed="false">Grad 1–4</button>
          <button type="button" data-grad="5-8" aria-pressed="false">Grad 5–8</button>
          <button type="button" data-grad="9-10" aria-pressed="false">Grad 9–10</button>
        </div>
      </div>
      <ul class="shop-products" id="grid-bekleidung">
{chr(10).join(karten)}
      </ul>
      <p class="shop-fussnote" data-empty hidden>Zu dieser Auswahl haben wir nichts.
        <button type="button" class="btn btn-ghost btn-sm" data-filter-reset>Filter zurücksetzen</button></p>
    </div>
  </section>'''


def ausruestung(d):
    sizes = '(max-width:720px) 44vw, (max-width:1024px) 30vw, 280px'
    live = [a for a in d['ausruestung'] if a.get('bestellbar')]
    offen = [a for a in d['ausruestung'] if not a.get('bestellbar')]
    karten = [karte(a, d, sizes) for a in live]

    # Angekuendigte Artikel: Index-Zeilen nach Gruppe, ohne Link.
    # Nils' Entwurf fuehrt sie mit Preis, in WooCommerce gibt es sie
    # nicht — ein Kauf-Link ginge ins Leere.
    bloecke = []
    for key, titel in GRUPPEN:
        teil = [a for a in offen if a['gruppe'] == key]
        if not teil:
            continue
        zeilen = []
        for a in teil:
            # Nur was belegt ist: der Hinweis steht so in Nils' Entwurf.
            hinweis = ('<p class="index-nutzen">nur persönlich im Training, kein Versand</p>'
                       if any(x.lower() in a['name'].lower()
                              for x in d['versand']['nur_uebergabe']) else '')
            zeilen.append(
                f'''          <li><div class="index-zeile">
            <p class="index-titel">{e(a["name"])}</p>
            {hinweis}<span class="index-rechts"><strong>{e(a["preis_entwurf"])}</strong></span>
          </div></li>''')
        zeilen = '\n'.join(zeilen)
        bloecke.append(f'''        <h4>{e(titel)}</h4>
        <ul class="index index--eng">
{zeilen}
        </ul>''')

    angekuendigt = ''
    if bloecke:
        angekuendigt = f'''      <div class="shop-angekuendigt">
        <h3>Angekündigt, noch nicht bestellbar</h3>
        <p>Diese Sachen nutzen wir im Training. Im Shop liegen sie noch nicht –
          die Preise stammen aus unserer Planung. Frag uns danach, wir sagen dir,
          was gerade da ist.</p>
{chr(10).join(bloecke)}
        <a class="btn btn-outline btn-sm" href="/kontakt/?thema=ausruestung">Nach einem Artikel fragen</a>
      </div>'''

    grade = '\n'.join(
        f'''          <tr><th scope="row">Grad {e(g["grad"])}</th>'''
        f'''<td>{e(", ".join(g["grund"]))}</td>'''
        f'''<td>{e(", ".join(g["zusatz"])) if g["zusatz"] else "–"}</td></tr>'''
        for g in d['schuelergrade'])

    return f'''<section id="ausruestung" class="shop-sec">
    <div class="wrap">
      <div class="kopf kopf--breit">
        <p class="kicker">Für die Hände, die Schienbeine, den Alltag</p>
        <h2>Ausrüstung und Selbstschutz</h2>
        <p>Schutzausrüstung, Trainingsgeräte und Dinge für den Alltag –
          so, wie wir sie im Training benutzen.</p>
      </div>
      <ul class="shop-products">
{chr(10).join(karten)}
      </ul>
{angekuendigt}
      <div class="shop-compare shop-grade-tabelle">
        <h3>Was brauche ich für meinen Schülergrad?</h3>
        <section class="scroll" tabindex="0" aria-label="Ausstattung nach Schülergrad, Tabelle waagerecht scrollen">
          <table>
            <thead><tr><th scope="col">Schülergrad</th><th scope="col">Grundausstattung</th><th scope="col">Dazu</th></tr></thead>
            <tbody>
{grade}
            </tbody>
          </table>
        </section>
      </div>
    </div>
  </section>'''


def freizeit(d):
    if not d['freizeit']:
        return ''
    p = d['freizeit'][0]
    sizes = '(max-width:860px) 92vw, 460px'
    return f'''<section id="freizeit" class="shop-sec auf-soft">
    <div class="wrap">
      <div class="kopf kopf--breit">
        <p class="kicker">Für draußen</p>
        <h2>W²-Freizeitlinie</h2>
        <p>Unsere Linie für den Alltag: ruhig, zeitlos, ohne großes Motiv.</p>
      </div>
      <div class="split split--5-7">
        <figure class="shop-freizeit-bild">{bild("w2-polo-model", "Polo-Shirt W² in Schwarz, getragen", sizes)}</figure>
        <div>
          <h3>{e(p["name"])}</h3>
          <p class="shop-status">{e(p["preis_entwurf"])}</p>
          <p>Das Polo ist entworfen, aber noch nicht produziert. Es gibt weder
            Preis noch Liefertermin. Wenn du es haben willst, schreib uns –
            wir melden uns, sobald es da ist.</p>
          <a class="btn btn-outline btn-sm" href="/kontakt/?thema=polo">Vormerken lassen</a>
        </div>
      </div>
      <ul class="index index--eng shop-akademie">
        <li><a class="index-zeile" href="{AKADEMIE_ZIEL}?thema=akademie">
          <p class="index-titel">Online-Akademie – im Aufbau</p>
          <p class="index-nutzen">Kurse zum Nachlernen zwischen den Trainings. Sag uns Bescheid, wenn du dabei sein willst.</p>
          <span class="index-pfeil" aria-hidden="true">→</span>
        </a></li>
      </ul>
    </div>
  </section>'''


def lieferung(d):
    v = d['versand']
    tipps = '\n'.join(
        f'''          <li><strong>{e(t["titel"])}</strong><p>{e(t["text"])}</p></li>'''
        for t in d['waschtipps']['punkte'])
    nur = ' und '.join(v['nur_uebergabe'])
    return f'''<section id="lieferung" class="shop-sec">
    <div class="wrap">
      <div class="kopf kopf--breit">
        <p class="kicker">Bevor du bestellst</p>
        <h2>Versand, Übergabe und Pflege</h2>
      </div>
      <dl class="fakten shop-versand">
        <div><dt>{e(v["betrag"])}</dt><dd>Versandkosten {e(v["gebiet"])}</dd></div>
        <div><dt>Kostenfrei</dt><dd>{e(v["uebergabe"])}</dd></div>
        <div><dt>Nur persönlich</dt><dd>{e(nur)} geben wir ausschließlich im Training heraus, nicht per Versand</dd></div>
      </dl>
      <p class="shop-sprung"><a href="/versand__lieferung/">Alle Angaben zu Versand und Lieferung</a></p>
      <details class="shop-wasch">
        <summary>Waschtipps für bedruckte Kleidung</summary>
        <div class="shop-wasch-inhalt">
          <p>{e(d["waschtipps"]["intro"])}</p>
          <ul class="wash-list">
{tipps}
          </ul>
          <p class="shop-wasch-schluss">{e(d["waschtipps"]["schluss"])}</p>
        </div>
      </details>
    </div>
  </section>'''


def schluss():
    return '''<section class="cta-band">
    <div class="wrap">
      <h2>Erst trainieren, dann einkleiden</h2>
      <p>Das Probetraining ist kostenlos. Danach weißt du, welche Größe du brauchst.</p>
      <a class="btn btn-primary" href="/kontakt/?thema=probetraining">Probetraining anfragen <svg class="icon" aria-hidden="true"><use href="#i-arrow"/></svg></a>
    </div>
  </section>'''


TITEL = 'Shop · Wachstum²'
BESCHREIBUNG = ('Bekleidung, Schutzausrüstung und Starterpakete von Wachstum² '
                'aus Büdelsdorf: Hoodies, Shirts nach Schülergrad, '
                'Trainingshosen und Zubehör im Defence-Design.')

MARKE_AUF = '<!-- shop-liste: von werkzeuge/shop-bauen.py erzeugt -->'
MARKE_ZU = '<!-- /shop-liste -->'


def kopf_und_liste(d):
    """Titel, Beschreibung und die ItemList im Quelltext nachziehen.

    ersetze_main fasst nur <main> an. Titel und Beschreibung muessen aber
    mitwandern, seit auf der Seite nicht mehr nur Kleidung steht.

    Die ItemList nennt bewusst nur Name und Adresse der bestellbaren
    Artikel, keine Preise: Preise gehoeren in den Shop, der sie fuehrt.
    Eine Offer hier koennte veralten, ohne dass es jemand merkt.
    """
    s = open(ZIEL, encoding='utf-8').read()

    paare = [
        (r'<title>.*?</title>', f'<title>{e(TITEL)}</title>'),
        (r'<meta name="description" content=".*?">',
         f'<meta name="description" content="{e(BESCHREIBUNG)}">'),
        (r'<meta property="og:title" content=".*?">',
         f'<meta property="og:title" content="{e(TITEL)}">'),
        (r'<meta property="og:description" content=".*?">',
         f'<meta property="og:description" content="{e(BESCHREIBUNG)}">'),
        (r'<meta name="twitter:title" content=".*?">',
         f'<meta name="twitter:title" content="{e(TITEL)}">'),
        (r'<meta name="twitter:description" content=".*?">',
         f'<meta name="twitter:description" content="{e(BESCHREIBUNG)}">'),
    ]
    import re as _re
    for muster, neu in paare:
        s = _re.sub(muster, lambda _m, n=neu: n, s, count=1, flags=_re.S)

    # Die beiden alten Info-Dialoge standen ausserhalb von <main> und
    # bleiben darum beim Austausch liegen. Ihr Inhalt steht jetzt als
    # Text auf der Seite; die Huelsen muessen weg.
    s = _re.sub(r'\n*<dialog class="shop-modal".*?</dialog>\n*', '\n',
                s, flags=_re.S)

    artikel = [a for g in ('bekleidung', 'ausruestung') for a in d[g]
               if a.get('bestellbar')]
    liste = {
        '@context': 'https://schema.org',
        '@type': 'ItemList',
        'name': 'Artikel im Wh2-Shop',
        'itemListOrder': 'https://schema.org/ItemListUnordered',
        'numberOfItems': len(artikel),
        'itemListElement': [
            {'@type': 'ListItem', 'position': i + 1, 'name': a['name'],
             'url': f'{d["shop_basis"]}/product/{a["slug"]}/'}
            for i, a in enumerate(artikel)
        ],
    }
    block = (MARKE_AUF + '\n<script type="application/ld+json">\n'
             + json.dumps(liste, ensure_ascii=False, indent=2)
             + '\n</script>\n' + MARKE_ZU)

    if MARKE_AUF in s:
        s = _re.sub(_re.escape(MARKE_AUF) + r'.*?' + _re.escape(MARKE_ZU),
                    lambda _m: block, s, flags=_re.S)
    else:
        s = s.replace('</body>', block + '\n</body>', 1)

    open(ZIEL, 'w', encoding='utf-8').write(s)
    return len(artikel)


def main():
    d = json.load(open('src/src/data/shop.json', encoding='utf-8'))
    teile = [hero(), ueberblick(d), catnav(), starter(d), bekleidung(d),
             ausruestung(d), freizeit(d), lieferung(d), schluss()]
    n = ersetze_main(ZIEL, '\n'.join(t for t in teile if t),
                     extra_css=('bausteine.css', 'shop.css'))
    k = kopf_und_liste(d)
    print(f'{ZIEL}: {n} Zeichen <main>, ItemList mit {k} Artikeln')


if __name__ == '__main__':
    main()
