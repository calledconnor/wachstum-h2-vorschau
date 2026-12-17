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

/* ---------- Wachstums-Szene: Ersatzweg fuer aeltere Browser --------
   Die Falter steigen per `animation-timeline: view()` aus der Krone
   auf. Das koennen Safari erst ab Version 26 und Firefox erst ab
   Version 159 (Oktober 2026). Aeltere Browser zeigen die Zeichnung
   zwar vollstaendig, aber reglos.

   Deshalb hier derselbe Ablauf von Hand: Fortschritt aus der Lage der
   Szene im Bild rechnen und auf die Falter schreiben. Gerechnet wird
   genau wie die CSS-Bereiche `entry --ab` bis `cover --bis`, damit
   beide Wege gleich aussehen:

     entry   0 %  -> Oberkante der Szene am unteren Bildrand (top = V)
     entry 100 %  -> Szene vollstaendig eingetreten  (top = V - H)
     cover   0 %  -> wie entry 0 %
     cover 100 %  -> Szene vollstaendig heraus       (top = -H)

   Laeuft nur, wenn der Browser die CSS-Zeitleiste *nicht* kann, nur
   solange die Szene im Bild ist, und nie bei reduzierter Bewegung:
   der Aufruf steht unten im selben Zweig wie die uebrige Bewegung. */
function szenenErsatz(): void {
  if (CSS.supports('animation-timeline', 'view()')) return;

  const szenen = Array.from(document.querySelectorAll<HTMLElement>('.szene-wachstum'));
  if (!szenen.length) return;

  const zahl = (el: Element, name: string): number =>
    parseFloat(getComputedStyle(el).getPropertyValue(name)) || 0;

  // `view()` misst jeden Falter fuer sich, nicht die ganze Szene: die
  // Zeitleiste gehoert dem Element, das die Animation traegt. Ein
  // Falter ist rund 25 px hoch und sitzt oben in der Krone, tritt also
  // viel frueher ins Bild als der 517 px hohe Behaelter. Mit dem
  // Behaelter als Bezug lief der Ersatzweg sichtbar hinterher.
  //
  // Die Lage wird einmal im Ruhezustand gemessen und als Abstand zur
  // Szene gemerkt. Jede Bildfolge rechnet daraus die aktuelle Hoehe.
  // Direkt messen ginge nicht: die Verschiebung, die wir schreiben,
  // wandert sonst in die naechste Messung zurueck.
  type Falter = {
    flug: HTMLElement; ab: number; bis: number; x: number; y: number;
    abstand: number; hoehe: number;
  };

  const gebunden = szenen.map((szene) => {
    const szeneOben = szene.getBoundingClientRect().top;
    const falter = Array.from(szene.querySelectorAll<HTMLElement>('.falter'))
      .map((f): Falter | null => {
        const flug = f.querySelector<HTMLElement>('.falter-flug');
        if (!flug) return null;
        const r = flug.getBoundingClientRect();
        return {
          flug,
          ab: zahl(f, '--ab'), bis: zahl(f, '--bis'),
          x: zahl(f, '--von-x'), y: zahl(f, '--von-y'),
          abstand: r.top - szeneOben, hoehe: r.height,
        };
      })
      .filter((f): f is Falter => f !== null);
    return { szene, falter };
  }).filter((s) => s.falter.length > 0);
  if (!gebunden.length) return;

  const sichtbar = new Set<HTMLElement>();
  let geplant = false;

  function zeichne(): void {
    geplant = false;
    const V = window.innerHeight;
    for (const { szene, falter } of gebunden) {
      const oben = szene.getBoundingClientRect().top;
      for (const f of falter) {
        const H = f.hoehe;
        const top = oben + f.abstand;
        const start = V - H * (f.ab / 100);
        const ende = V - (V + H) * (f.bis / 100);
        const spanne = start - ende;
        const roh = spanne === 0 ? 1 : (start - top) / spanne;
        const p = Math.min(1, Math.max(0, roh));
        f.flug.style.transform =
          `translate(${(f.x * (1 - p)).toFixed(2)}px, ${(f.y * (1 - p)).toFixed(2)}px)`;
        f.flug.style.opacity = (0.55 + 0.45 * p).toFixed(3);
      }
    }
  }

  function anfordern(): void {
    if (geplant) return;
    geplant = true;
    requestAnimationFrame(zeichne);
  }

  // Der Beobachter spart nur Arbeit: steht keine Szene im Bild, wird
  // beim Scrollen gar nicht erst gerechnet.
  const beobachter = new IntersectionObserver((eintraege) => {
    for (const e of eintraege) {
      if (e.isIntersecting) sichtbar.add(e.target as HTMLElement);
      else sichtbar.delete(e.target as HTMLElement);
    }
    anfordern();
  }, { rootMargin: '200px' });
  for (const { szene } of gebunden) beobachter.observe(szene);

  addEventListener('scroll', () => { if (sichtbar.size) anfordern(); }, { passive: true });
  addEventListener('resize', anfordern, { passive: true });
  // Einmal sofort, damit der Anfangszustand stimmt, bevor gescrollt wird.
  anfordern();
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
  szenenErsatz();
}
