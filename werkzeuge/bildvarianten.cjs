/**
 * Kleinere Fassungen fuer Fotos, die noch keine haben.
 *
 * Abschlusspruefung, D-003/M-009: Fuenf Fotos wurden in voller Groesse
 * auch ans Handy geliefert, weil ihnen die -480/-800/-1200-Fassungen
 * fehlten. Vorbild ist kinder-ausgrenzung.webp, das sie hat.
 *
 * Erzeugt werden nur Fassungen, die KLEINER sind als die Vorlage.
 * Hochrechnen bringt nichts ausser Dateigroesse: Aus 631 px werden keine
 * 1200 px, die mehr zeigen.
 *
 * Laeuft nur hier beim Entwickeln, nichts davon wird ausgeliefert.
 * sharp liegt ohnehin im Baum (Astro bringt es mit).
 *
 * Aufruf: node werkzeuge/bildvarianten.cjs [datei ...]
 *         ohne Argumente: alle Fotos ohne Fassungen
 */
const fs = require('fs');
const path = require('path');
const sharp = require('sharp');

const ORDNER = 'public/assets/bilder';
const STUFEN = [480, 800, 1200];

async function machen(datei) {
  const voll = path.join(ORDNER, datei);
  const stamm = datei.replace(/\.webp$/, '');
  const bild = sharp(voll);
  const { width, height } = await bild.metadata();
  const gemacht = [];
  for (const s of STUFEN) {
    /* Nur verkleinern. Eine Fassung, die so breit ist wie die Vorlage
       oder breiter, waere dieselbe Datei unter neuem Namen. */
    if (s >= width) continue;
    const ziel = path.join(ORDNER, `${stamm}-${s}.webp`);
    await sharp(voll).resize({ width: s }).webp({ quality: 82 }).toFile(ziel);
    gemacht.push(`${s} (${Math.round(fs.statSync(ziel).size / 1024)} KB)`);
  }
  const teile = gemacht.length
    ? STUFEN.filter((s) => s < width).map((s) => `/assets/bilder/${stamm}-${s}.webp ${s}w`)
    : [];
  teile.push(`/assets/bilder/${datei} ${width}w`);
  console.log(`${datei}  Vorlage ${width}x${height}, ${Math.round(fs.statSync(voll).size / 1024)} KB`);
  console.log(`   erzeugt: ${gemacht.join(', ') || 'nichts (Vorlage zu klein)'}`);
  console.log(`   srcset="${teile.join(', ')}"`);
  console.log(`   width="${width}" height="${height}"`);
}

(async () => {
  let dateien = process.argv.slice(2);
  if (!dateien.length) {
    dateien = fs.readdirSync(ORDNER)
      .filter((f) => f.endsWith('.webp') && !/-(480|800|1200|1600)\.webp$/.test(f))
      .filter((f) => !fs.existsSync(path.join(ORDNER, f.replace(/\.webp$/, '-480.webp'))));
  }
  for (const d of dateien) await machen(d);
})();
