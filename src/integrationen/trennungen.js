/* Weiche Trennstriche nach dem Bauen einsetzen. Runde 16, Paket B2.
 *
 * Deutsche Komposita wie "Fußbodenheizung" brechen sonst mitten im Wort
 * um. hyphens:auto allein reicht nicht, weil nicht jeder Browser ein
 * deutsches Trennwoerterbuch mitbringt. Deshalb setzt dieser Schritt
 * die Trennstellen der bekannten Woerter fest ins HTML.
 *
 * Angefasst wird nur Text zwischen den Tags. Attribute, <script>,
 * <style> und <title> bleiben unberuehrt: In einem Seitentitel haette
 * ein Trennstrich nichts zu suchen, und in einem Attribut wuerde <wbr>
 * als Text erscheinen.
 */
import { readFile, writeFile } from 'node:fs/promises';
import { readdir } from 'node:fs/promises';
import { join } from 'node:path';

import liste from '../data/trennungen.json' with { type: 'json' };

const REGELN = liste.woerter.map(({ wort, ersatz }) => ({
  suche: new RegExp(wort.replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + '(?![a-zà-ÿ])', 'g'),
  ersatz,
}));

/** Alle HTML-Dateien unterhalb von `wurzel`. */
async function htmlDateien(wurzel) {
  const gefunden = [];
  for (const eintrag of await readdir(wurzel, { withFileTypes: true })) {
    const pfad = join(wurzel, eintrag.name);
    if (eintrag.isDirectory()) gefunden.push(...(await htmlDateien(pfad)));
    else if (eintrag.name.endsWith('.html')) gefunden.push(pfad);
  }
  return gefunden;
}

/** Ersetzt nur in den Textstuecken zwischen den Tags. */
export function trenne(html) {
  const tabu = /^(script|style|title)$/i;
  let heraus = '';
  let stelle = 0;
  let offen = null;

  while (stelle < html.length) {
    const auf = html.indexOf('<', stelle);
    if (auf === -1) {
      heraus += offen ? html.slice(stelle) : ersetze(html.slice(stelle));
      break;
    }
    const text = html.slice(stelle, auf);
    heraus += offen ? text : ersetze(text);

    const zu = html.indexOf('>', auf);
    if (zu === -1) {
      heraus += html.slice(auf);
      break;
    }
    const tag = html.slice(auf, zu + 1);
    heraus += tag;

    const name = /^<\/?\s*([a-zA-Z][\w-]*)/.exec(tag);
    if (name) {
      if (tag.startsWith('</')) {
        if (offen === name[1].toLowerCase()) offen = null;
      } else if (tabu.test(name[1])) {
        offen = name[1].toLowerCase();
      }
    }
    stelle = zu + 1;
  }
  return heraus;
}

function ersetze(text) {
  let neu = text;
  for (const regel of REGELN) neu = neu.replace(regel.suche, regel.ersatz);
  return neu;
}

export default function trennungen() {
  return {
    name: 'wh2-trennungen',
    hooks: {
      'astro:build:done': async ({ dir, logger }) => {
        const wurzel = dir.pathname;
        let geaendert = 0;
        for (const datei of await htmlDateien(wurzel)) {
          const alt = await readFile(datei, 'utf8');
          const neu = trenne(alt);
          if (neu !== alt) {
            await writeFile(datei, neu, 'utf8');
            geaendert += 1;
          }
        }
        logger.info(`Trennstellen gesetzt in ${geaendert} Seiten`);
      },
    },
  };
}
