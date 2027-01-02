/* Suchmaschinen-Pruefung auf dem gebauten Stand.
 *
 * Liest dist/ direkt, ohne Browser: Titel, Beschreibung, kanonische
 * Adresse, Ueberschriftenhierarchie, Alternativtexte, strukturierte
 * Daten, Sitemap. Meldet Doppelungen und Luecken.
 *
 * Aufruf: node werkzeuge/seo-pruefen.cjs
 */
const fs = require('fs');
const path = require('path');

function seiten(wurzel) {
  const raus = [];
  for (const e of fs.readdirSync(wurzel, { withFileTypes: true })) {
    const p = path.join(wurzel, e.name);
    if (e.isDirectory()) raus.push(...seiten(p));
    else if (e.name === 'index.html' || e.name === '404.html') raus.push(p);
  }
  return raus;
}

const holen = (html, re) => { const m = re.exec(html); return m ? m[1].trim() : null; };

const befunde = [];
const titel = new Map();
const beschreibungen = new Map();
const daten = [];

for (const datei of seiten('dist')) {
  const html = fs.readFileSync(datei, 'utf8');
  const ordner = path.relative('dist', path.dirname(datei)).replace(/\\/g, '/');
  const adresse = path.basename(datei) === '404.html'
    ? '/404.html'
    : '/' + (ordner ? ordner + '/' : '');
  const d = {
    adresse,
    titel: holen(html, /<title>([\s\S]*?)<\/title>/),
    beschreibung: holen(html, /<meta\s+name="description"\s+content="([^"]*)"/),
    kanonisch: holen(html, /<link\s+rel="canonical"\s+href="([^"]*)"/),
    robots: holen(html, /<meta\s+name="robots"\s+content="([^"]*)"/),
    og: holen(html, /<meta\s+property="og:title"\s+content="([^"]*)"/),
    h1: (html.match(/<h1[\s>]/g) || []).length,
    bilderOhneAlt: (html.match(/<img(?![^>]*\salt=)[^>]*>/g) || []).length,
    ld: (html.match(/application\/ld\+json/g) || []).length,
    laenge: html.length,
  };
  daten.push(d);
  if (d.titel) titel.set(d.titel, [...(titel.get(d.titel) || []), d.adresse]);
  if (d.beschreibung) beschreibungen.set(d.beschreibung, [...(beschreibungen.get(d.beschreibung) || []), d.adresse]);

  if (!d.titel) befunde.push(`${d.adresse}: kein Titel`);
  else if (d.titel.length > 65) befunde.push(`${d.adresse}: Titel ${d.titel.length} Zeichen (ueber 65): ${d.titel}`);
  if (!d.beschreibung) befunde.push(`${d.adresse}: keine Beschreibung`);
  else if (d.beschreibung.length < 70 || d.beschreibung.length > 165)
    befunde.push(`${d.adresse}: Beschreibung ${d.beschreibung.length} Zeichen (gut sind 70-165)`);
  // Die 404-Seite hat bewusst keine kanonische Adresse: sie steht unter
  // jeder falsch getippten Adresse und soll keine davon beanspruchen.
  if (!d.kanonisch && d.adresse !== '/404.html') befunde.push(`${d.adresse}: keine kanonische Adresse`);
  if (d.h1 !== 1) befunde.push(`${d.adresse}: ${d.h1} h1-Ueberschriften (genau eine erwartet)`);
  if (d.bilderOhneAlt) befunde.push(`${d.adresse}: ${d.bilderOhneAlt} Bild(er) ohne alt`);
  if (!d.og) befunde.push(`${d.adresse}: kein og:title`);
}

for (const [t, wo] of titel) if (wo.length > 1) befunde.push(`Titel doppelt auf ${wo.join(', ')}: "${t}"`);
for (const [b, wo] of beschreibungen) if (wo.length > 1) befunde.push(`Beschreibung doppelt auf ${wo.join(', ')}`);

// Sitemap gegen die vorhandenen Seiten
const sm = fs.readFileSync('dist/sitemap-0.xml', 'utf8');
const inSitemap = new Set([...sm.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1].replace(/https?:\/\/[^/]+/, '')));
for (const d of daten) {
  if (d.adresse === '/404.html') continue;
  const drin = inSitemap.has(d.adresse);
  const gesperrt = (d.robots || '').includes('noindex');
  if (!drin && !gesperrt) befunde.push(`${d.adresse}: fehlt in der Sitemap und ist nicht auf noindex`);
  if (drin && gesperrt) befunde.push(`${d.adresse}: steht in der Sitemap, ist aber auf noindex`);
}

console.log(`SEO-Pruefung: ${daten.length} Seiten, ${inSitemap.size} Adressen in der Sitemap.`);
if (!befunde.length) console.log('Befunde: keine.');
else { console.log(`Befunde: ${befunde.length}`); befunde.forEach((b) => console.log('  ' + b)); process.exitCode = 1; }
