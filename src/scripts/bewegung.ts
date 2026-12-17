/* Bewegung. Runde 16, Paket B3.
 *
 * Eine Datei fuer alles, was sich beim Scrollen bewegt. Die Regeln:
 *
 *  - Der Ausgangszustand im CSS ist sichtbar. Erst dieses Skript
 *    markiert Elemente mit data-aus, und nur solche, die beim Laden
 *    unterhalb des sichtbaren Bereichs liegen. Wer kein JavaScript hat,
 *    wer reduzierte Bewegung eingestellt hat oder wer die Seite druckt,
 *    sieht alles sofort.
 *  - Ein Ankersprung beendet jede Einblendung oberhalb und im Ziel
 *    sofort. Es darf nie eine Sekunde lang leere Seite zu sehen sein.
 *  - 320 ms, hoechstens 12 px Weg, hoechstens vier Elemente gestaffelt
 *    zu je 60 ms. Nur opacity und transform.
 *  - Ausserhalb des Bildes und in einem Hintergrund-Tab wird nicht
 *    beobachtet.
 */

const wurzel = document.documentElement;

const ruhig = () =>
  window.matchMedia('(prefers-reduced-motion: reduce)').matches;

type Sparsam = { saveData?: boolean };
const sparsam = () =>
  Boolean((navigator as Navigator & { connection?: Sparsam }).connection?.saveData);

/** Elemente, die einblenden koennen. */
const AUSWAHL = '.reveal, .staffel';

/** Hoechstens vier Kinder einer Staffel bekommen eine Verzoegerung. */
const STAFFEL_MAX = 4;

function fertig(el: Element): void {
  el.removeAttribute('data-aus');
}

/** Sofort fertig: ohne Uebergang, das Element steht einfach da. */
function sofortFertig(el: HTMLElement): void {
  // Bei einer Staffel laeuft der Uebergang nicht am Behaelter, sondern
  // an seinen Kindern (.staffel > *). transition:none nur am Behaelter
  // half dort nichts: die Zeilen blendeten nach einem Ankersprung noch
  // einmal einzeln herein, obwohl sie schon im Bild standen.
  const betroffen: HTMLElement[] = el.classList.contains('staffel')
    ? [el, ...(Array.from(el.children) as HTMLElement[])]
    : [el];
  for (const e of betroffen) e.style.transition = 'none';
  el.removeAttribute('data-aus');
  // Einmal messen erzwingt, dass der Browser den neuen Zustand
  // uebernimmt, bevor der Uebergang wieder erlaubt wird.
  void el.offsetHeight;
  for (const e of betroffen) e.style.transition = '';
}

/**
 * Alles sofort fertig stellen, was oberhalb der Grenze liegt, im Ziel
 * steckt oder gerade im Bild ist. Nach einem Ankersprung darf nichts
 * Sichtbares erst noch hereinblenden - genau das liess /hrt/#modell
 * eine Sekunde lang leer aussehen.
 */
function bisHierSofort(ziel: Element | null): void {
  const unterkante = window.scrollY + window.innerHeight;
  const grenze = ziel
    ? Math.max(ziel.getBoundingClientRect().bottom + window.scrollY, unterkante)
    : unterkante;
  for (const el of document.querySelectorAll<HTMLElement>('[data-aus]')) {
    const oben = el.getBoundingClientRect().top + window.scrollY;
    if (oben <= grenze || (ziel && ziel.contains(el))) sofortFertig(el);
  }
}

function anker(): void {
  const id = location.hash.slice(1);
  if (!id) return;
  const ziel = document.getElementById(id);
  // Erst springen, dann aufdecken: Einblendungen aendern nur opacity
  // und transform, verschieben also nichts. So steht die Grenze fest.
  if (ziel) ziel.scrollIntoView();
  bisHierSofort(ziel);
}

function starte(): void {
  wurzel.classList.add('bewegt');

  const kandidaten = Array.from(document.querySelectorAll(AUSWAHL));
  const unterkante = window.innerHeight;
  const wartend: Element[] = [];

  for (const el of kandidaten) {
    // Nur was beim Laden unter dem Fenster steht, blendet ein. Was man
    // schon sieht, bleibt stehen - sonst flackert die halbe Seite.
    if (el.getBoundingClientRect().top > unterkante) {
      el.setAttribute('data-aus', '');
      wartend.push(el);
    }
    if (el.classList.contains('staffel')) {
      Array.from(el.children).forEach((kind, i) => {
        (kind as HTMLElement).style.setProperty('--n', String(Math.min(i, STAFFEL_MAX - 1)));
      });
    }
  }

  if (!wartend.length) return;

  const beobachter = new IntersectionObserver(
    (eintraege) => {
      for (const eintrag of eintraege) {
        if (!eintrag.isIntersecting) continue;
        fertig(eintrag.target);
        beobachter.unobserve(eintrag.target);
      }
    },
    // Start, sobald zehn Prozent im Bild sind.
    { threshold: 0.1, rootMargin: '0px 0px -5% 0px' },
  );

  for (const el of wartend) beobachter.observe(el);

  // Im Hintergrund-Tab wird nicht beobachtet.
  document.addEventListener('visibilitychange', () => {
    if (document.hidden) {
      beobachter.disconnect();
    } else {
      for (const el of document.querySelectorAll('[data-aus]')) beobachter.observe(el);
    }
  });

  // Sicherung: Was nach dem Laden immer noch wartet, obwohl es im Bild
  // steht, wird sichtbar gemacht. Schnelles Scrollen hin und zurueck
  // darf nichts halb durchsichtig stehen lassen.
  window.addEventListener('pageshow', () => bisHierSofort(null), { once: true });
  // Nach dem vollstaendigen Laden koennen Bilder die Hoehen verschoben
  // haben. Was dann im Bild steht, wird sofort fertig.
  window.addEventListener('load', () => bisHierSofort(null), { once: true });
  window.addEventListener('hashchange', anker);
  anker();
}

/* ---------- Lesefortschritt --------------------------------------
   Ein Haarstrich oben, der zeigt, wie weit man ist. Nur auf langen
   Seiten, nur wenn Bewegung erlaubt ist. */
function lesefortschritt(): void {
  if (document.body.scrollHeight <= window.innerHeight * 2.2) return;
  const strich = document.createElement('div');
  strich.className = 'fortschritt';
  strich.setAttribute('aria-hidden', 'true');
  document.body.appendChild(strich);
  let geplant = false;
  const mal = () => {
    const max = document.documentElement.scrollHeight - window.innerHeight;
    strich.style.transform = `scaleX(${max > 0 ? window.scrollY / max : 0})`;
    geplant = false;
  };
  window.addEventListener(
    'scroll',
    () => {
      if (document.hidden || geplant) return;
      geplant = true;
      requestAnimationFrame(mal);
    },
    { passive: true },
  );
  mal();
}

/* ---------- Mitlaufende Abschnittsleiste --------------------------
   Markiert den Eintrag, dessen Abschnitt gerade im Bild steht, und
   schiebt ihn auf schmalen Bildschirmen ins Sichtfeld. */
function abschnittsleiste(): void {
  const leiste = document.querySelector('.abschnitte');
  if (!leiste) return;
  const links = Array.from(leiste.querySelectorAll<HTMLAnchorElement>('a'));
  const abschnitte = links
    .map((a) => (a.hash ? document.querySelector(a.hash) : null))
    .filter((el): el is Element => Boolean(el));
  if (!abschnitte.length) return;

  const beobachter = new IntersectionObserver(
    (eintraege) => {
      for (const eintrag of eintraege) {
        if (!eintrag.isIntersecting) continue;
        for (const a of links) {
          const aktiv = a.hash === '#' + eintrag.target.id;
          if (aktiv) {
            a.setAttribute('aria-current', 'true');
            a.scrollIntoView({ inline: 'nearest', block: 'nearest' });
          } else {
            a.removeAttribute('aria-current');
          }
        }
      }
    },
    { rootMargin: '-40% 0px -55% 0px' },
  );
  for (const abschnitt of abschnitte) beobachter.observe(abschnitt);
}

/* ---------- Wachstums-Szene: nur im Bild fliegen ------------------
   Die Falter fliegen in Dauerschleife (CSS, siehe komponenten.css).
   Damit das keine Rechenzeit kostet, waehrend die Szene weit oben oder
   unten ausserhalb des Fensters steht, haengt die ganze Animation an
   der Klasse `.im-bild`. Dieser Beobachter setzt sie, solange die
   Szene zu sehen ist, und nimmt sie sonst weg.

   Der Aufruf steht unten im selben Zweig wie die uebrige Bewegung:
   bei reduzierter Bewegung oder Sparmodus wird er nie erreicht, und
   ohne JavaScript gibt es weder `.bewegt` noch `.im-bild`. Dann sitzen
   die Falter still an ihrem Platz und die Zeichnung ist vollstaendig. */
function szenenSichtbarkeit(): void {
  const szenen = Array.from(document.querySelectorAll<HTMLElement>('.szene-wachstum'));
  if (!szenen.length) return;

  const beobachter = new IntersectionObserver(
    (eintraege) => {
      for (const e of eintraege) e.target.classList.toggle('im-bild', e.isIntersecting);
    },
    // Etwas Vorlauf, damit die Falter schon unterwegs sind, wenn die
    // Szene den Bildrand erreicht.
    { rootMargin: '150px' },
  );
  for (const szene of szenen) beobachter.observe(szene);
}

abschnittsleiste();

if (ruhig() || sparsam()) {
  // Nichts tun. Der Inhalt steht bereits vollstaendig da.
  if (location.hash) {
    const ziel = document.getElementById(location.hash.slice(1));
    if (ziel) ziel.scrollIntoView();
  }
} else {
  starte();
  lesefortschritt();
  szenenSichtbarkeit();
}
