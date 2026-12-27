/* Strukturierte Daten (schema.org) an einer Stelle.
 *
 * Runde 19, E17: Bis hierher stand auf jeder der 29 Seiten ein Array mit
 * von Hand escapten JSON-Zeichenketten:
 *
 *   const strukturdaten = ["{\n  \"@context\": \"https://schema.org\", ..."];
 *
 * Das war an 29 Stellen dieselbe Firmenanschrift, jedes Anfuehrungszeichen
 * per Hand verdoppelt. Ein Tippfehler darin faellt niemandem auf: das
 * Markup bleibt gueltig, nur die Suchmaschine liest Unsinn. Jetzt sind es
 * Objekte, die der Build serialisiert - ein Syntaxfehler bricht dann den
 * Build, statt still falsche Daten auszuliefern.
 *
 * Die Firmenangaben stammen aus kontakt.json, nicht aus diesem Code.
 */
import kontakt from './kontakt.json';

const domain = kontakt.domain;

/** Nur fuer die Lesbarkeit: ein lockeres JSON-LD-Objekt. */
export type Daten = Record<string, unknown>;

export const ORT = {
  '@type': 'PostalAddress',
  streetAddress: kontakt.strasse,
  postalCode: kontakt.plz,
  addressLocality: kontakt.ort,
  addressRegion: 'Schleswig-Holstein',
  addressCountry: kontakt.land,
} as const;

/** Telefonnummer in der Form, die schema.org erwartet (E.164 mit Leerzeichen). */
const telefon = '+49 4331 1340064';

/**
 * Der Betrieb. Steht auf allen Seiten, die ein Angebot beschreiben.
 * Auf reinen Rechtstexten steht er nicht - dort gibt es nichts zu kaufen.
 */
export const GESCHAEFT: Daten = {
  '@context': 'https://schema.org',
  '@type': 'LocalBusiness',
  '@id': `${domain}/#business`,
  name: kontakt.firma,
  image: `${domain}/assets/og/og-image.jpg`,
  logo: `${domain}/assets/logo/logo-wachstum-h2.png`,
  url: `${domain}/`,
  telephone: telefon,
  email: kontakt.mail,
  address: ORT,
  sameAs: [kontakt.social.facebook, kontakt.social.instagram, kontakt.social.youtube],
  foundingDate: '2023',
  description:
    'Akademie für Selbstbehauptung: Kampfkunst & Selbstverteidigung, Gewaltprävention, ' +
    'Coaching und Fortbildungen für Kinder, Jugendliche, Familien und Fachkräfte in ' +
    'Büdelsdorf und Umgebung.',
};

/**
 * Brotkrumenpfad. `pfad` enthaelt nur die Stationen nach der Startseite,
 * jeweils Name und Adresse ohne Domain:
 *
 *   brotkrumen([['Kontakt', '/kontakt/']])
 */
export function brotkrumen(pfad: [name: string, weg: string][]): Daten {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      /* Abschlusspruefung, C-022: Hier stand 'Home', sichtbar steht aber
         auf allen 28 Seiten 'Start'. Googles Regel fuer die
         Brotkrumen-Auszeichnung verlangt, dass die Auszeichnung der
         sichtbaren Navigation entspricht. Es gab drei Schreibweisen in
         den Daten gegen eine im Markup. */
      { '@type': 'ListItem', position: 1, name: 'Start', item: `${domain}/` },
      ...pfad.map(([name, weg], i) => ({
        '@type': 'ListItem',
        position: i + 2,
        name,
        item: `${domain}${weg}`,
      })),
    ],
  };
}

/** Eine absolute Adresse auf dieser Seite. */
export function hier(weg: string): string {
  return `${domain}${weg}`;
}
