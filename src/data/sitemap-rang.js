/**
 * Rang und Stand jeder Adresse in der Sitemap.
 *
 * Die Werte stammen 1:1 aus der bisherigen `public/sitemap.xml`, damit
 * sich am Signal fuer Suchmaschinen beim Umbau nichts aendert. Neue
 * Seiten bekommen hier eine Zeile; ohne Eintrag gilt der Rueckfall
 * unten (monatlich, 0.5, heutiges Datum).
 */
const RANG = {
  '/': { lastmod: '2026-12-02', changefreq: 'weekly', priority: 1.0 },
  '/ferienprogramm/': { lastmod: '2026-12-02', changefreq: 'weekly', priority: 0.9 },
  '/defence/': { lastmod: '2026-12-02', changefreq: 'monthly', priority: 0.8 },
  '/selfness/': { lastmod: '2026-12-02', changefreq: 'monthly', priority: 0.8 },
  '/kindertanz-yoga/': { lastmod: '2026-12-02', changefreq: 'monthly', priority: 0.8 },
  '/coaching/': { lastmod: '2026-12-02', changefreq: 'monthly', priority: 0.8 },
  '/nextlevel/': { lastmod: '2026-12-02', changefreq: 'monthly', priority: 0.8 },
  '/gewaltpraevention/': { lastmod: '2026-12-02', changefreq: 'monthly', priority: 0.8 },
  '/sozialkompetenz/': { lastmod: '2026-12-02', changefreq: 'monthly', priority: 0.8 },
  '/deeskalation-amt/': { lastmod: '2026-12-02', changefreq: 'monthly', priority: 0.8 },
  '/teamberatung/': { lastmod: '2026-12-02', changefreq: 'monthly', priority: 0.8 },
  '/wh2-selfness-b2b/': { lastmod: '2026-12-02', changefreq: 'monthly', priority: 0.6 },
  '/aktuelle-kurse/': { lastmod: '2026-12-02', changefreq: 'weekly', priority: 0.7 },
  '/shop/': { lastmod: '2026-12-02', changefreq: 'weekly', priority: 0.7 },
  '/kontakt/': { lastmod: '2026-12-02', changefreq: 'yearly', priority: 0.5 },
  '/versand__lieferung/': { lastmod: '2026-12-02', changefreq: 'yearly', priority: 0.4 },
  '/zahlungsweisen/': { lastmod: '2026-12-02', changefreq: 'yearly', priority: 0.4 },
  '/bestellung_bestaetigen__absenden/': { lastmod: '2026-12-02', changefreq: 'yearly', priority: 0.2 },
  '/impressum/': { lastmod: '2026-12-02', changefreq: 'yearly', priority: 0.3 },
  '/datenschutz/': { lastmod: '2026-12-02', changefreq: 'yearly', priority: 0.3 },
  '/agb/': { lastmod: '2026-12-02', changefreq: 'yearly', priority: 0.3 },
  '/allgemeine_geschaeftsbedingungen/': { lastmod: '2026-12-02', changefreq: 'yearly', priority: 0.3 },
  '/widerruf/': { lastmod: '2026-12-02', changefreq: 'yearly', priority: 0.3 },
  '/widerruf_fuer_digitale_inhalte/': { lastmod: '2026-12-02', changefreq: 'yearly', priority: 0.2 },
  '/vertrag-widerrufen/': { lastmod: '2026-12-02', changefreq: 'yearly', priority: 0.2 },
  '/cookie-richtlinie-eu/': { lastmod: '2026-12-02', changefreq: 'yearly', priority: 0.3 },
  '/hrt/': { lastmod: '2026-12-08', changefreq: 'monthly', priority: 0.8 },
  '/ueber-uns/': { lastmod: '2026-12-13', changefreq: 'monthly', priority: 0.8 },
  '/raeume/': { lastmod: '2026-12-13', changefreq: 'monthly', priority: 0.8 },
};

const HEUTE = new Date().toISOString().slice(0, 10);

/** @param {{url: string}} eintrag */
export function sitemapEintraege(eintrag) {
  const pfad = new URL(eintrag.url).pathname;
  const r = RANG[pfad];
  return {
    ...eintrag,
    lastmod: new Date(r ? r.lastmod : HEUTE),
    changefreq: r ? r.changefreq : 'monthly',
    priority: r ? r.priority : 0.5,
  };
}
