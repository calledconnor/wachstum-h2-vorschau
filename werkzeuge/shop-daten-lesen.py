#!/usr/bin/env python3
"""Shop-Datenquelle zusammenfuehren -> src/data/shop.json

Zwei Quellen, klar getrennt:

  1. public/assets/shop/products.json
     Namen, Groessen und Preise 1:1 von den Live-Produktseiten
     (Stand 2026-11-30). Das ist die *belegte* Quelle. Was hier steht,
     ist in WooCommerce bestellbar.

  2. referenz/nils/shop-entwurf.html
     Nils' Entwurf. Enthaelt acht Ausruestungsartikel und ein Polo-Shirt,
     die es auf der Live-Seite (noch) nicht gibt, dazu Waschtipps und
     Versandtexte. Diese Artikel bekommen quelle = "entwurf" und
     bestellbar = false.

Jeder Artikel traegt seine Herkunft mit. shop-bauen.py entscheidet
daran, ob ein Kauf-Link gesetzt wird. So kann kein toter Link entstehen.

Das Skript schreibt nur src/data/shop.json und veraendert sonst nichts.
Aufruf aus der Repo-Wurzel oder aus werkzeuge/ heraus.
"""
import json, os, re, sys

os.chdir(os.path.join(os.path.dirname(os.path.abspath(__file__)), '..'))

LIVE = 'public/assets/shop/products.json'
ENTWURF = 'referenz/nils/shop-entwurf.html'
ZIEL = 'src/src/data/shop.json'

# Filtergruppen der Ausruestung, uebernommen aus Nils' Entwurf
# (data-wh2-filter). Zuordnung ueber den Slug.
FILTERGRUPPEN = [
    ('schutz',       r'faustschoner|schienbein'),
    ('geraete',      r'stock|messer'),
    ('selbstschutz', r'bundle|kubotan|alarm|pen|pfeffer|spray'),
]


def filtergruppe(slug):
    for name, muster in FILTERGRUPPEN:
        if re.search(muster, slug):
            return name
    return 'zubehoer'


def text(s):
    """HTML-Entities aufloesen, Leerraum zusammenziehen."""
    s = re.sub(r'<[^>]+>', '', s)
    s = (s.replace('&amp;', '&').replace('&nbsp;', ' ')
          .replace('&quot;', '"').replace('&#039;', "'")
          .replace('&lt;', '<').replace('&gt;', '>'))
    return re.sub(r'\s+', ' ', s).strip()


# ---------------------------------------------------------------- Entwurf
def lies_entwurf():
    roh = open(ENTWURF, encoding='utf-8', errors='replace').read()
    artikel = []
    # Nur die statischen Listen (wh2-static) enthalten echte Artikeldaten;
    # die anderen Raster fuellt im Entwurf ein Skript aus WooCommerce.
    for li in re.findall(r'<li class="product[^"]*">(.*?)</li>', roh, re.S):
        titel = re.search(r'loop-product__title">(.*?)</h2>', li, re.S)
        preis = re.search(r'class="price">(.*?)</span>', li, re.S)
        if not titel or not preis:
            continue
        pid = re.search(r'data-product_id="([^"]+)"', li)
        slug = re.search(r'/product/([^/"]+)/', li)
        knopf = re.search(r'add_to_cart_button[^>]*>(.*?)</a>|class="button"[^>]*>(.*?)</a>', li, re.S)
        artikel.append({
            'name': text(titel.group(1)),
            'preis_entwurf': text(preis.group(1)),
            'id_entwurf': pid.group(1) if pid else None,
            'slug': slug.group(1) if slug else None,
            'knopf': text(next(g for g in (knopf.groups() if knopf else ('',)) if g)) if knopf else '',
        })

    def block(id_):
        i = roh.find(f'id="{id_}"')
        j = roh.find('</section>', i)
        return roh[i:j] if i >= 0 else ''

    def titel_in(id_):
        return {text(t) for t in re.findall(r'loop-product__title">(.*?)</h2>',
                                            block(id_), re.S)}

    aus_namen = titel_in('trainingsausruestung')
    w2_namen = titel_in('w2')

    # Waschtipps woertlich
    wasch = roh[roh.find('class="wh2-wash"'):]
    wasch = wasch[:wasch.find('</dialog>')]
    liste = wasch[wasch.find('wh2-wash__list'):]
    liste = liste[:liste.find('</ol>')]
    punkte = []
    for li in re.findall(r'<li>(.*?)</li>', liste, re.S):
        a = re.search(r'<strong>(.*?)</strong>', li, re.S)
        b = re.search(r'<p>(.*?)</p>', li, re.S)
        if a and b:
            punkte.append({'titel': text(a.group(1)), 'text': text(b.group(1))})
    intro = re.search(r'wh2-wash__intro">(.*?)</p>', wasch, re.S)
    outro = re.search(r'wh2-wash__outro">(.*?)</p>', wasch, re.S)

    # Schuelergrad-Empfehlung
    grade = []
    for g, extra in re.findall(r'data-wh2-grade="([^"]*)"\s+data-wh2-extra="([^"]*)"', roh):
        teile = g.split('|')
        grade.append({
            'grad': teile[0].replace('Schülergrad ', '').replace('-', '–'),
            'grund': teile[1:],
            'zusatz': [x for x in extra.split('|') if x],
        })

    return {
        'artikel': artikel,
        'ausruestung_namen': aus_namen,
        'freizeit_namen': w2_namen,
        'waschtipps': {
            'intro': text(intro.group(1)) if intro else '',
            'punkte': punkte,
            'schluss': text(outro.group(1)) if outro else '',
        },
        'schuelergrade': grade,
    }


# ---------------------------------------------------------------- Zusammenbau
def main():
    live = json.load(open(LIVE, encoding='utf-8'))
    ent = lies_entwurf()
    nach_name = {a['name']: a for a in ent['artikel']}

    def live_artikel(p):
        a = {
            'slug': p['slug'],
            'name': p['name'],
            'preis': p['preis'],
            'bild': p.get('bild'),
            'groessen': p.get('groessen', []),
            'quelle': 'live',
            'bestellbar': True,
        }
        if p.get('preis_bis'):
            a['preis_bis'] = p['preis_bis']
        if p.get('grad'):
            a['grad'] = p['grad']
        if p.get('filter'):
            a['filter'] = p['filter']
        if p.get('bild_fehlt'):
            a['bild_fehlt'] = True
        # Preisabgleich mit Nils' Entwurf dokumentieren (Entscheidung E-4:
        # bei Abweichung gilt der Live-Shop).
        e = nach_name.get(p['name'])
        if e and e['preis_entwurf']:
            evergleich = e['preis_entwurf'].replace('–', '–')
            lvergleich = p['preis'] + ' €'
            if p.get('preis_bis'):
                lvergleich = f"{p['preis']} € – {p['preis_bis']} €"
            if evergleich.replace(' ', '') != lvergleich.replace(' ', ''):
                a['abweichung_entwurf'] = e['preis_entwurf']
        return a

    bekleidung = [live_artikel(p) for p in live['produkte']
                  if p['kategorie'] == 'bekleidung']
    ausruestung = [live_artikel(p) for p in live['produkte']
                   if p['kategorie'] == 'ausruestung']
    for a in ausruestung:
        a['gruppe'] = filtergruppe(a['slug'])

    # Artikel, die nur im Entwurf stehen: nicht bestellbar, kein Link.
    live_namen = {p['name'] for p in live['produkte']}
    neu = []
    for a in ent['artikel']:
        if a['name'] in live_namen or a['name'] not in ent['ausruestung_namen']:
            continue
        neu.append({
            'slug': a['slug'],
            'name': a['name'],
            'preis_entwurf': a['preis_entwurf'],
            'id_entwurf': a['id_entwurf'],
            'gruppe': filtergruppe(a['slug'] or a['name'].lower()),
            'quelle': 'entwurf',
            'bestellbar': False,
        })

    freizeit = []
    for a in ent['artikel']:
        if a['name'] in ent['freizeit_namen']:
            freizeit.append({
                'name': a['name'],
                'preis_entwurf': a['preis_entwurf'],
                'bild': 'w2-polo',
                'quelle': 'entwurf',
                'bestellbar': False,
            })

    daten = {
        '_hinweis': (
            'Erzeugt von werkzeuge/shop-daten-lesen.py. Nicht von Hand aendern. '
            'quelle=live: Name, Groesse und Preis von der Live-Produktseite, '
            'in WooCommerce bestellbar, Kauf-Link erlaubt. '
            'quelle=entwurf: steht nur in referenz/nils/shop-entwurf.html, '
            'in WooCommerce nicht vorhanden, daher kein Kauf-Link.'),
        'shop_basis': live['shop_basis'],
        'lieferzeit': live['lieferzeit'],
        'versand': {
            # Die Live-Angabe ist ein ganzer Satz. Fuer die Faktenleiste
            # braucht es den Betrag allein, sonst wird aus dem <dt> ein Absatz.
            'betrag': re.search(r'[\d.,]+\s*€', live['versand']).group(0),
            'gebiet': re.sub(r'^[\d.,]+\s*€\s*', '', live['versand']),
            'preis': live['versand'],
            'uebergabe': ('Als Mitglied bekommst du deine Bestellung kostenfrei '
                          'im Unterricht – wähle dazu im Bestellvorgang '
                          '„Übergabe im Training“.'),
            'nur_uebergabe': ['Tierabwehrspray', 'Security-Bundle'],
            '_abweichung_entwurf': ('Nils\' Entwurf nennt 5,90 € innerhalb '
                                    'Deutschlands und „ab 59 € versandkostenfrei". '
                                    'Die Live-Seite nennt 6,90 € nach Deutschland '
                                    'und Oesterreich und keine Freigrenze. '
                                    'Auf der Seite steht der Live-Wert (OFFEN A-13).'),
        },
        'waschtipps': ent['waschtipps'],
        'schuelergrade': ent['schuelergrade'],
        'starterpakete': [dict(p, quelle='entwurf', bestellbar=False)
                          for p in live['starterpakete']],
        'bekleidung': bekleidung,
        'ausruestung': ausruestung + neu,
        'freizeit': freizeit,
    }

    os.makedirs('data', exist_ok=True)
    with open(ZIEL, 'w', encoding='utf-8') as f:
        json.dump(daten, f, ensure_ascii=False, indent=2)
        f.write('\n')

    print(f'{ZIEL}: {len(bekleidung)} Bekleidung, '
          f'{len(ausruestung)} Ausruestung live, {len(neu)} aus dem Entwurf, '
          f'{len(freizeit)} Freizeit, {len(daten["starterpakete"])} Starterpakete, '
          f'{len(ent["waschtipps"]["punkte"])} Waschtipps, '
          f'{len(ent["schuelergrade"])} Schuelergrade')
    fehlt = [a['name'] for a in neu if not a['slug']]
    if fehlt:
        print('  ohne Slug:', ', '.join(fehlt), file=sys.stderr)


if __name__ == '__main__':
    main()
