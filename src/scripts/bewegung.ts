/* Bewegung. Runde 19.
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
 *
 * Runde 19, Befunde E06 bis E12: das Fangnetz fragte bei jedem
 * Scrollschritt das ganze Dokument ab und erzwang pro Element einen
 * Layoutdurchlauf. Jetzt fuehrt das Skript eine Merkliste, raeumt sie
 * leer und haengt sich danach selbst aus. Eine Seite, die fertig
 * eingeblendet ist, hat keinen Scroll-Zuhoerer mehr.
 */

const wurzel = document.documentElement;

const ruhigFrage = window.matchMedia('(prefers-reduced-motion: reduce)');

type Sparsam = { saveData?: boolean };
const sparsam = () =>
  Boolean((navigator as Navigator & { connection?: Sparsam }).connection?.saveData);

/** Elemente, die einblenden koennen. */
const AUSWAHL = '.reveal, .staffel';

/** Hoechstens vier Kinder einer Staffel bekommen eine Verzoegerung. */
const STAFFEL_MAX = 4;

/**
 * Die Merkliste. Nur was hier steht, wartet noch auf seine Einblendung.
 * Ein leeres Set heisst: die Seite ist fertig, es gibt nichts mehr zu
 * tun. Frueher stand diese Information nur im DOM und musste bei jedem
 * Scrollschritt mit querySelectorAll('[data-aus]') neu erhoben werden.
 */
const wartend = new Set<HTMLElement>();

/** Den Anker-Sprung gibt es auch ohne Bewegung. */
function springeZumAnker(): HTMLElement | null {
  if (!location.hash || location.hash.length < 2) return null;
  // decodeURIComponent: ein Anker mit Umlaut steht in location.hash
  // prozentkodiert (#f%C3%BCr-teams). Ohne Dekodierung findet
  // getElementById ihn nicht. Ein kaputt kodierter Hash wirft, deshalb
  // der Rueckfall auf die rohe Zeichenkette.
  const roh = location.hash.slice(1);
  let id = roh;
  try {
    id = decodeURIComponent(roh);
  } catch {
    /* bleibt roh */
  }
  return document.getElementById(id) ?? document.getElementById(roh);
}

/**
 * Sofort fertig: ohne Uebergang, das Element steht einfach da.
 *
 * Runde 19, E06: Die Fassung davor schrieb pro Element `transition:none`,
 * las dann `offsetHeight` und schrieb wieder zurueck. Jedes Lesen
 * zwischen zwei Schreibvorgaengen zwingt den Browser zu einem
 * Layoutdurchlauf; bei zwanzig Elementen in einem Bild waren das zwanzig.
 * Jetzt laeuft es in drei Phasen: erst alle Stile setzen, dann *einmal*
 * messen, dann alle zuruecksetzen.
 */
function sofortFertig(elemente: Iterable<HTMLElement>): void {
  const betroffen: HTMLElement[] = [];
  let etwas = false;

  for (const el of elemente) {
    if (!el.hasAttribute('data-aus')) continue;
    etwas = true;
    betroffen.push(el);
    // Bei einer Staffel laeuft der Uebergang nicht am Behaelter, sondern
    // an seinen Kindern (.staffel > *). transition:none nur am Behaelter
    // half dort nichts: die Zeilen blendeten nach einem Ankersprung noch
    // einmal einzeln herein, obwohl sie schon im Bild standen.
    if (el.classList.contains('staffel')) {
      for (const kind of Array.from(el.children)) betroffen.push(kind as HTMLElement);
    }
  }
  if (!etwas) return;

  for (const e of betroffen) e.style.transition = 'none';
  for (const el of betroffen) {
    el.removeAttribute('data-aus');
    wartend.delete(el);
  }
  // Einmal messen fuer alle erzwingt, dass der Browser den neuen Zustand
  // uebernimmt, bevor der Uebergang wieder erlaubt wird.
  void wurzel.offsetHeight;
  for (const e of betroffen) e.style.transition = '';
}

/** Ein einzelnes Element, fertig mit Uebergang. */
function fertig(el: Element): void {
  el.removeAttribute('data-aus');
  wartend.delete(el as HTMLElement);
}

/**
 * Alles sofort fertig stellen, was oberhalb der Grenze liegt, im Ziel
 * steckt oder gerade im Bild ist. Nach einem Ankersprung darf nichts
 * Sichtbares erst noch hereinblenden - genau das liess /hrt/#modell
 * eine Sekunde lang leer aussehen.
 */
function bisHierSofort(ziel: Element | null): void {
  if (!wartend.size) return;
  const unterkante = window.scrollY + window.innerHeight;
  const grenze = ziel
    ? Math.max(ziel.getBoundingClientRect().bottom + window.scrollY, unterkante)
    : unterkante;
  const treffer: HTMLElement[] = [];
  for (const el of wartend) {
    const oben = el.getBoundingClientRect().top + window.scrollY;
    if (oben <= grenze || (ziel && ziel.contains(el))) treffer.push(el);
  }
  sofortFertig(treffer);
}

function anker(): void {
  const ziel = springeZumAnker();
  // Erst springen, dann aufdecken: Einblendungen aendern nur opacity
  // und transform, verschieben also nichts. So steht die Grenze fest.
  if (ziel) ziel.scrollIntoView();
  bisHierSofort(ziel);
}

function starte(): void {
  wurzel.classList.add('bewegt');

  const kandidaten = Array.from(document.querySelectorAll<HTMLElement>(AUSWAHL));
  const unterkante = window.innerHeight;

  for (const el of kandidaten) {
    // Nur was beim Laden unter dem Fenster steht, blendet ein. Was man
    // schon sieht, bleibt stehen - sonst flackert die halbe Seite.
    if (el.getBoundingClientRect().top > unterkante) {
      el.setAttribute('data-aus', '');
      wartend.add(el);
    }
    if (el.classList.contains('staffel')) {
      Array.from(el.children).forEach((kind, i) => {
        (kind as HTMLElement).style.setProperty('--n', String(Math.min(i, STAFFEL_MAX - 1)));
      });
    }
  }

  if (!wartend.size) return;

  const beobachter = new IntersectionObserver(
    (eintraege) => {
      for (const eintrag of eintraege) {
        if (!eintrag.isIntersecting) continue;
        fertig(eintrag.target);
        beobachter.unobserve(eintrag.target);
      }
      if (!wartend.size) aufraeumen();
    },
    // Runde 18: Start, sobald die Oberkante hereinkommt. Vorher stand
    // hier threshold 0.1 - zehn Prozent der *eigenen* Hoehe. Bei einem
    // hohen Block kam der Rueckruf dadurch spaet, und auf einem
    // langsamen Geraet bei schnellem Wischen oft erst, nachdem man
    // schon hingesehen hatte. Gemessen mit vierfach gedrosselter
    // Rechenleistung: Listenpunkte und Fussspalten standen bei
    // opacity 0 im Bild.
    { threshold: 0, rootMargin: '0px 0px -6% 0px' },
  );

  for (const el of wartend) beobachter.observe(el);

  /* Fangnetz. Der Beobachter liefert seine Rueckrufe nur, wenn der
     Hauptfaden Zeit hat. Auf einem beschaeftigten Handy kann das eine
     halbe Sekunde dauern, und so lange stuende sichtbarer Text auf
     opacity 0. Dieses Netz laeuft bei jedem Scrollen einmal pro Bild
     und stellt alles sofort fertig, was tatsaechlich im Fenster steht.
     Im Normalfall kommt der Beobachter zuerst und man sieht die
     Einblendung; nur wenn er hinterherhinkt, schaltet das Netz hart.

     Runde 19, E07: Es laeuft ueber die Merkliste statt ueber das
     Dokument, und wenn die Liste leer ist, haengt sich alles aus. Auf
     einer durchgescrollten Seite kostet das Scrollen danach nichts. */
  let geplantesNetz = false;
  const netz = () => {
    geplantesNetz = false;
    if (!wartend.size) return aufraeumen();
    const unten = window.innerHeight - 8;
    const treffer: HTMLElement[] = [];
    for (const el of wartend) {
      const r = el.getBoundingClientRect();
      if (r.height > 0 && r.top < unten && r.bottom > 0) treffer.push(el);
    }
    sofortFertig(treffer);
    if (!wartend.size) aufraeumen();
  };
  const beiScroll = () => {
    if (document.hidden || geplantesNetz) return;
    geplantesNetz = true;
    requestAnimationFrame(netz);
  };

  /* Eine Klappe, die aufgeht, zeigt ihren Inhalt sofort. Der Inhalt
     stand vorher auf display:none, hat also nie im Bild gestanden und
     traegt deshalb noch data-aus. Ohne diese Zeile sieht man nach dem
     Antippen fuer einen Moment ein leeres Feld. */
  const beiKlappe = (e: Event) => {
    const ziel = e.target as HTMLElement;
    if (!(ziel instanceof HTMLDetailsElement) || !ziel.open) return;
    sofortFertig(Array.from(ziel.querySelectorAll<HTMLElement>('[data-aus]')));
  };

  // Im Hintergrund-Tab wird nicht beobachtet.
  const beiSichtbarkeit = () => {
    if (document.hidden) {
      beobachter.disconnect();
    } else {
      for (const el of wartend) beobachter.observe(el);
    }
  };

  /* Runde 19, E11: `pageshow` lief einmal. Wer zweimal zurueckgeht,
     bekam beim zweiten Mal nichts. Der Zuhoerer bleibt jetzt, solange
     die Merkliste nicht leer ist, und prueft nur bei einer echten
     Wiederherstellung aus dem BFCache. */
  const beiZurueck = (e: PageTransitionEvent) => {
    if (e.persisted) bisHierSofort(null);
  };
  const beiLaden = () => bisHierSofort(null);

  /* Runde 19, E10: Schaltet jemand mitten im Betrieb auf reduzierte
     Bewegung, hoert die Seite sofort auf zu animieren. */
  const beiRuhig = () => {
    if (!ruhigFrage.matches) return;
    sofortFertig(Array.from(wartend));
    aufraeumen();
  };

  function aufraeumen(): void {
    window.removeEventListener('scroll', beiScroll);
    document.removeEventListener('toggle', beiKlappe, true);
    document.removeEventListener('visibilitychange', beiSichtbarkeit);
    window.removeEventListener('pageshow', beiZurueck);
    window.removeEventListener('load', beiLaden);
    ruhigFrage.removeEventListener('change', beiRuhig);
    beobachter.disconnect();
  }

  window.addEventListener('scroll', beiScroll, { passive: true });
  document.addEventListener('toggle', beiKlappe, true);
  document.addEventListener('visibilitychange', beiSichtbarkeit);
  window.addEventListener('pageshow', beiZurueck);
  // Nach dem vollstaendigen Laden koennen Bilder die Hoehen verschoben
  // haben. Was dann im Bild steht, wird sofort fertig.
  window.addEventListener('load', beiLaden, { once: true });
  ruhigFrage.addEventListener('change', beiRuhig);
  window.addEventListener('hashchange', anker);
  anker();
}

/* ---------- Lesefortschritt --------------------------------------
   Ein Haarstrich oben, der zeigt, wie weit man ist. Nur auf langen
   Seiten, nur wenn Bewegung erlaubt ist. */
function lesefortschritt(): void {
  const langGenug = () => document.documentElement.scrollHeight > window.innerHeight * 2.2;
  if (!langGenug()) return;
  const strich = document.createElement('div');
  strich.className = 'fortschritt';
  strich.setAttribute('aria-hidden', 'true');
  document.body.appendChild(strich);
  let geplant = false;
  const mal = () => {
    geplant = false;
    const max = document.documentElement.scrollHeight - window.innerHeight;
    // Runde 19, E12: begrenzt auf 0 bis 1. Beim Ueberziehen am oberen
    // oder unteren Rand (iOS, Android) wird scrollY negativ oder
    // groesser als max; der Strich schoss dann ueber die Fensterbreite
    // hinaus oder spiegelte sich.
    const anteil = max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0;
    strich.style.transform = `scaleX(${anteil})`;
    // Auf einer Seite, die durch eine zugeklappte Klappe kurz wird,
    // verschwindet der Strich wieder.
    strich.hidden = !langGenug();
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
  const leiste = document.querySelector<HTMLElement>('.abschnitte');
  if (!leiste) return;
  /* Abschlusspruefung: Gerollt wird das BAND, nicht die Leiste. `.abschnitte`
     ist der klebende Rahmen und hat overflow-x:visible; scrollLeft darauf tut
     nichts. Gemessen in allen drei Engines blieb scrollLeft ueber den ganzen
     Seitenlauf auf 0, und der letzte Eintrag ("Angebot finden") stand bei
     390 px Breite ausserhalb des sichtbaren Bandes - man sah also nicht, in
     welchem Abschnitt man ist. */
  const band = leiste.querySelector<HTMLElement>('.abschnitte-band') ?? leiste;
  const links = Array.from(leiste.querySelectorAll<HTMLAnchorElement>('a'));

  /* Runde 19, E09: `document.querySelector(a.hash)` wirft bei einem
     Anker, der kein gueltiger Selektor ist (`#2024`, `#für-teams`).
     Ein einziger solcher Link legte die ganze Leiste lahm. */
  const paare: { a: HTMLAnchorElement; el: Element }[] = [];
  for (const a of links) {
    if (!a.hash || a.hash.length < 2) continue;
    let id = a.hash.slice(1);
    try {
      id = decodeURIComponent(id);
    } catch {
      /* bleibt roh */
    }
    const el = document.getElementById(id);
    if (el) paare.push({ a, el });
  }
  if (!paare.length) return;

  /* Runde 19, E09: Vorher gewann der zuletzt gemeldete Abschnitt. Welcher
     das war, haengt von der Reihenfolge der Eintraege im Rueckruf ab -
     beim Hochscrollen also oft der untere. Jetzt entscheidet die
     Position: der oberste Abschnitt, der im Band steht, gewinnt. */
  const sichtbar = new Set<Element>();
  let letzter: HTMLAnchorElement | null = null;

  const waehle = () => {
    let beste: { a: HTMLAnchorElement; oben: number } | null = null;
    for (const { a, el } of paare) {
      if (!sichtbar.has(el)) continue;
      const oben = el.getBoundingClientRect().top;
      if (!beste || oben < beste.oben) beste = { a, oben };
    }
    for (const { a } of paare) {
      if (beste && a === beste.a) a.setAttribute('aria-current', 'true');
      else a.removeAttribute('aria-current');
    }
    /* Runde 19, E09: Nur die Leiste selbst wird gescrollt, nicht die
       Seite. `a.scrollIntoView({block:'nearest'})` zog auf manchen
       Geraeten die ganze Seite ein paar Pixel mit, mitten im Lesen. */
    if (beste && beste.a !== letzter) {
      letzter = beste.a;
      /* Aus den Umrissen gerechnet, nicht aus offsetLeft: Der uebergeordnete
         Kasten von offsetLeft ist die klebende `.abschnitte`, das Band hat
         aber negative Aussen- und gleich grosse Innenabstaende. Ueber die
         Umrisse stimmt die Rechnung unabhaengig davon. */
      const bandKasten = band.getBoundingClientRect();
      const aKasten = beste.a.getBoundingClientRect();
      const ziel =
        band.scrollLeft + (aKasten.left - bandKasten.left) - (band.clientWidth - aKasten.width) / 2;
      const weit = Math.abs(band.scrollLeft - ziel) > band.clientWidth;
      band.scrollTo({
        left: Math.max(0, ziel),
        behavior: weit || ruhigFrage.matches ? 'auto' : 'smooth',
      });
    }
  };

  /* Abschlusspruefung, R3-06: Der Verlauf am rechten Ende des Bandes
     verschwindet ueber `animation-timeline: scroll(self inline)`, sobald man
     ganz nach rechts gewischt hat. Firefox 155 kennt das nicht (gemessen:
     CSS.supports sagt nein, animation-name bleibt "none"), dort blieb die
     Maske auch am Ende bei calc(100% - 44px) stehen - die Leiste sah immer
     so aus, als ginge es weiter.

     Nur fuer diesen Fall eine Ausweichloesung. Wo die Zeitleiste da ist,
     laeuft gar nichts zusaetzlich. */
  if (!CSS.supports('animation-timeline', 'scroll(self inline)')) {
    const randPruefen = () => {
      band.classList.toggle(
        'band--ende',
        band.scrollLeft >= band.scrollWidth - band.clientWidth - 1,
      );
    };
    band.addEventListener('scroll', randPruefen, { passive: true });
    window.addEventListener('resize', randPruefen, { passive: true });
    randPruefen();
  }

  const beobachter = new IntersectionObserver(
    (eintraege) => {
      for (const e of eintraege) {
        if (e.isIntersecting) sichtbar.add(e.target);
        else sichtbar.delete(e.target);
      }
      waehle();
    },
    { rootMargin: '-40% 0px -55% 0px' },
  );
  for (const { el } of paare) beobachter.observe(el);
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
  /* Abschlusspruefung, A-005 und A-009: Beobachtet wird jetzt auch die
     Fotoschleife. Der Zoom des Startbilds (kenBurns, 30 s, unendlich)
     lief gemessen weiter, wenn die Seite ganz nach unten gescrollt war
     und sogar im versteckten Tab - animationPlayState blieb beide Male
     "running". Ein bildschirmfuellendes Foto, das dauernd
     weitertransformiert wird, haelt die Grafikeinheit beschaeftigt,
     und niemand sieht ihm zu. Passend dazu fiel die Startseite bei
     1440 px unter vierfacher CPU-Drosselung auf ein 5-%-Perzentil von
     30 fps, waehrend /ueber-uns/ und /kontakt/ ohne Dauerschleife bei
     60 blieben.

     Wie das Startbild aussieht, solange man es sieht, bleibt
     unveraendert - es ist eine geschuetzte Gestaltungsentscheidung.
     Angehalten wird nur, was gerade niemand sieht. */
  const szenen = Array.from(
    document.querySelectorAll<HTMLElement>('.szene-wachstum, .photo-loop'),
  );
  if (!szenen.length) return;

  const beobachter = new IntersectionObserver(
    (eintraege) => {
      for (const e of eintraege) e.target.classList.toggle('im-bild', e.isIntersecting);
    },
    // Runde 19, E13: 150 px Vorlauf hiess, dass die Falter schon flogen,
    // waehrend die Szene noch anderthalb Fingerbreit ausserhalb stand.
    // 48 px reichen, damit sie beim Hereinscrollen schon unterwegs sind.
    { rootMargin: '48px' },
  );
  for (const szene of szenen) beobachter.observe(szene);

  /* Im Hintergrund-Tab fliegt nichts.

     Abschlusspruefung, A-006: Hier stand nur die Haelfte. Beim Verstecken
     fiel `.im-bild` weg, beim Zurueckkommen setzte es niemand wieder - und
     der IntersectionObserver meldete sich nicht, weil sich am
     Schnittzustand nichts geaendert hatte. Also standen die zwanzig Falter
     der Wachstums-Szene nach einem Tabwechsel dauerhaft still und flogen
     erst wieder, wenn man die Szene einmal ganz aus dem Bild und zurueck
     scrollte. In allen drei Engines, fuenf von fuenf Laeufen.

     NACHTRAG, Abschlusspruefung R3-01: Die Behebung oben war nur zur
     Haelfte richtig, und meine Begruendung dafuer war falsch. Ich hatte
     geschrieben, `observe` auf ein bereits beobachtetes Element liefere
     dessen Schnittzustand erneut aus. Das tut es nicht. Die Spezifikation
     sagt zu `IntersectionObserver.observe(target)`: "If target is in
     this's internal [[ObservationTargets]] slot, return." Also kein
     neuer Eintrag, kein Rueckruf, kein `.im-bild`.

     Ich hatte mich ausserdem auf `beiSichtbarkeit` weiter oben berufen.
     Das ist ein anderes Mittel: dort steht beim Verstecken
     `beobachter.disconnect()`, und GENAU DESHALB ist das spaetere
     `observe()` dort eine neue Beobachtung, die einen Eintrag zustellt.

     Gemessen in allen drei Engines: Nach dem Zurueckkommen blieb
     `.im-bild` auf /coaching/ bei 0 von 1, und die Fotoschleife stand auf
     /coaching/ und /selfness/ bei 0 von 1 beziehungsweise 0 von 2
     laufenden Animationen. Sie kam erst wieder, wenn das Element die
     Beobachtungsgrenze einmal wirklich verliess und wieder betrat - bei
     einer Fotoschleife im ersten Bildschirm also erst nach einer
     Bildschirmhoehe scrollen und zurueck.

     Jetzt wird wie in `beiSichtbarkeit` erst getrennt, dann neu
     beobachtet. Das stellt fuer jedes Element einen Eintrag zu. */
  document.addEventListener('visibilitychange', () => {
    if (document.hidden) {
      for (const szene of szenen) szene.classList.remove('im-bild');
      return;
    }
    beobachter.disconnect();
    for (const szene of szenen) beobachter.observe(szene);
  });
}

abschnittsleiste();

if (ruhigFrage.matches || sparsam()) {
  // Nichts tun. Der Inhalt steht bereits vollstaendig da.
  const ziel = springeZumAnker();
  if (ziel) ziel.scrollIntoView();
} else {
  starte();
  lesefortschritt();
  szenenSichtbarkeit();
}
