/**
 * Haus — das Gebaeudemodell als Echtzeitszene.
 *
 * Masterprompt Runde 16, P3. Diese Datei wird nur geladen, wenn sie
 * gebraucht wird: das Stueck Code in Haus.astro prueft vorher WebGL2,
 * Speicher, Datensparmodus und reduzierte Bewegung und laedt sie erst
 * nach dem ersten Bildaufbau nach. Bis dahin — und wenn eine der
 * Pruefungen anschlaegt — steht an derselben Stelle die isometrische
 * Zeichnung aus HausSchnitt.astro. Gleiche Groesse, kein Sprung.
 *
 * Die Szene baut sich aus denselben Zahlen wie die Zeichnung
 * (data-raeume am Behaelter, aus src/data/raeume.json). Kein Modell
 * wird geladen, alle Koerper sind Quader.
 *
 * Kunstrichtung: mattes Architekturmodell. Papierweisse Deckflaechen,
 * zwei Grauwerte, Kupfer fuer den gewaehlten Raum, Kanten als
 * Haarlinie. Ein Licht, flache Schattierung, keine Spiegelung.
 */
import type * as THREE_NS from 'three';

export interface RaumDaten {
  id: string;
  name: string;
  etage: string;
  flaeche_m2: number;
  lage: { x: number; y: number; b: number; t: number };
}

/* Farben als Zahlen, damit kein getComputedStyle noetig ist. Sie sind
   dieselben wie in grafik.css: --paper, zwei Grautoene, --copper. */
const FARBE = {
  deck: 0xfcfbf9,
  wand: 0xe2ded7,
  boden: 0xdcd7cd,
  bodenWand: 0xbfb9ad,
  kupfer: 0xa84413,
  kupferWand: 0x8f3a10,
  linie: 0x141414,
};

const ETAGEN = ['EG', 'OG', 'DG'];
const HOEHE = 9;      // Dicke einer Platte
/* Wie weit die Etagen auseinanderfahren. Der Wert ist nicht frei
   gewaehlt: in dieser Ansicht schiebt sich eine Geschossplatte beim
   Steigen um das 1,1-Fache ihrer Hoehe nach rechts oben. Erst wenn
   dieser Versatz groesser ist als die Grundflaeche breit ist, gibt
   die obere Platte die Raeume darunter ganz frei. */
const SPREIZUNG = 95;
/* Wie weit die Etagen schon im Ruhezustand auseinanderstehen.
   Abschlusspruefung, W-001: Vorher war der Ruhezustand ganz geschlossen.
   Die Etagen lagen dann HOEHE + 2 = 11 Einheiten auseinander, die Raeume
   sind HOEHE = 9 hoch - sie verschwanden also fast vollstaendig zwischen
   den Platten. Sichtbar war ein Stapel aus drei grauen Platten und genau
   ein Raum, Fuellgrad der Buehne 13,5 Prozent. Gleichzeitig wurde die
   isometrische Zeichnung ausgeblendet, die alle drei Etagen aufgefahren
   und beschriftet zeigt. Die Szene zeigte damit im ersten Bild weniger
   als die Grafik, die sie ersetzt. Jetzt beginnt sie teilweise
   aufgefahren: die Raeume sind vom ersten Bild an zu sehen, und das
   Scrollen faehrt sie vollends auseinander. */
const GRUNDSPREIZUNG = 0.35;

export async function starteHaus(wurzel: HTMLElement, raeume: RaumDaten[]) {
  /* Nur die achtzehn gebrauchten Teile - siehe three-teile.ts. Spart
     gemessen rund 52 KB gzip bei byteidentischem Bild. */
  const THREE = await import('./three-teile');
  const { gsap } = await import('gsap');
  const { ScrollTrigger } = await import('gsap/ScrollTrigger');
  gsap.registerPlugin(ScrollTrigger);

  const buehne = wurzel.querySelector<HTMLElement>('[data-haus-buehne]');
  if (!buehne) return;

  const leinwand = document.createElement('canvas');
  leinwand.className = 'haus-leinwand';
  leinwand.setAttribute('aria-hidden', 'true');
  buehne.appendChild(leinwand);

  const renderer = new THREE.WebGLRenderer({
    canvas: leinwand,
    antialias: true,
    alpha: true,
    powerPreference: 'low-power',
  });
  const handy = window.matchMedia('(max-width: 899px)').matches;
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, handy ? 1.5 : 2));

  const szene = new THREE.Scene();

  /* Eine Kamera ohne Fluchtpunkt. Ein Architekturmodell wird nicht
     perspektivisch fotografiert, es wird betrachtet. */
  const kamera = new THREE.OrthographicCamera(-1, 1, 1, -1, 0.1, 2000);
  kamera.position.set(190, 170, 190);
  kamera.lookAt(0, 0, 0);

  /* Ein Licht von links oben, dazu etwas Grundhelligkeit, damit die
     abgewandten Seiten nicht schwarz absaufen. Mehr braucht ein
     mattes Modell nicht. */
  const licht = new THREE.DirectionalLight(0xffffff, 1.5);
  licht.position.set(-120, 220, 140);
  szene.add(licht);
  szene.add(new THREE.HemisphereLight(0xffffff, 0xb9b3a8, 1.1));

  const welt = new THREE.Group();
  szene.add(welt);

  const stoff = (farbe: number) =>
    new THREE.MeshLambertMaterial({ color: farbe, flatShading: true });

  const kantenStoff = new THREE.LineBasicMaterial({
    color: FARBE.linie,
    transparent: true,
    opacity: 0.32,
  });

  interface Stockwerk {
    gruppe: THREE_NS.Group;
    index: number;
  }
  const stockwerke: Stockwerk[] = [];
  const koerper: { id: string; mesh: THREE_NS.Mesh; stoffe: THREE_NS.Material[] }[] = [];

  ETAGEN.forEach((kuerzel, i) => {
    const gruppe = new THREE.Group();
    gruppe.position.y = i * (HOEHE + 2);
    welt.add(gruppe);
    stockwerke.push({ gruppe, index: i });

    /* Die Grundplatte des Geschosses. */
    const platte = new THREE.Mesh(
      new THREE.BoxGeometry(108, 3, 108),
      [
        stoff(FARBE.bodenWand), stoff(FARBE.bodenWand),
        stoff(FARBE.boden), stoff(FARBE.bodenWand),
        stoff(FARBE.bodenWand), stoff(FARBE.bodenWand),
      ],
    );
    platte.position.set(0, -HOEHE / 2 - 1.5, 0);
    gruppe.add(platte);
    gruppe.add(new THREE.LineSegments(new THREE.EdgesGeometry(platte.geometry), kantenStoff)
      .translateY(-HOEHE / 2 - 1.5));

    /* Etagenschild.
       Abschlusspruefung, W-002: Die isometrische Zeichnung beschriftet
       ihre drei Etagen mit EG, OG und DG; die Szene, die sie verdeckt,
       tat es nicht. Wer drei graue Platten sieht, weiss sonst nicht,
       welche das Erdgeschoss ist - besonders am Handy, wo das Haus
       von Anfang an offen steht. Ein Schild je Etage ist ein Sprite
       mit einer kleinen selbst gezeichneten Textur: keine Schriftdatei,
       kein weiteres Paket, drei zusaetzliche Draw Calls. Die
       Beschriftung steht auch im Text neben der Grafik, das Schild
       ist also kein Traeger von Information, die sonst fehlt. */
    const schild = document.createElement('canvas');
    schild.width = 128;
    schild.height = 64;
    const stift = schild.getContext('2d');
    if (stift) {
      stift.fillStyle = '#141414';
      stift.font = '600 44px Archivo, system-ui, sans-serif';
      stift.textAlign = 'center';
      stift.textBaseline = 'middle';
      stift.fillText(kuerzel, 64, 34);
      const textur = new THREE.CanvasTexture(schild);
      textur.anisotropy = 2;
      const marke = new THREE.Sprite(
        new THREE.SpriteMaterial({ map: textur, transparent: true, depthTest: false }),
      );
      marke.scale.set(26, 13, 1);
      marke.position.set(-74, -HOEHE / 2, 54);
      marke.renderOrder = 2;
      gruppe.add(marke);
    }

    for (const r of raeume) {
      if (r.etage !== kuerzel || !r.lage) continue;
      const { x, y, b, t } = r.lage;
      const stoffe = [
        stoff(FARBE.wand), stoff(FARBE.wand),
        stoff(FARBE.deck), stoff(FARBE.wand),
        stoff(FARBE.wand), stoff(FARBE.wand),
      ];
      const mesh = new THREE.Mesh(new THREE.BoxGeometry(b, HOEHE, t), stoffe);
      /* Der Grundriss laeuft von 0 bis 100; die Szene hat ihren
         Nullpunkt in der Mitte. */
      mesh.position.set(x + b / 2 - 50, 0, y + t / 2 - 50);
      mesh.userData.id = r.id;
      gruppe.add(mesh);

      const kanten = new THREE.LineSegments(new THREE.EdgesGeometry(mesh.geometry), kantenStoff);
      kanten.position.copy(mesh.position);
      gruppe.add(kanten);

      koerper.push({ id: r.id, mesh, stoffe });
    }
  });

  /* --- Groesse ------------------------------------------------------ */
  function messen() {
    const breite = buehne.clientWidth;
    const hoehe = buehne.clientHeight || Math.round(breite * 0.9);
    renderer.setSize(breite, hoehe, false);
    /* Der Ausschnitt haelt das Modell immer gleich gross im Bild,
       egal wie breit die Spalte ist. */
    const sicht = 242;
    const v = breite / hoehe;
    kamera.left = -sicht * Math.max(v, 1) * 0.5;
    kamera.right = sicht * Math.max(v, 1) * 0.5;
    kamera.top = (sicht * Math.max(1 / v, 1)) * 0.5;
    kamera.bottom = -(sicht * Math.max(1 / v, 1)) * 0.5;
    kamera.updateProjectionMatrix();
    zeichnen();
  }

  let angefordert = false;
  let imBild = true;
  function zeichnen() {
    if (angefordert || !imBild || document.hidden) return;
    angefordert = true;
    requestAnimationFrame(() => {
      angefordert = false;
      renderer.render(szene, kamera);
    });
  }

  /* --- Hervorheben --------------------------------------------------- */
  let gewaehlt = '';
  function hervorheben(id: string) {
    gewaehlt = id;
    for (const k of koerper) {
      const an = k.id === id;
      (k.stoffe[2] as THREE_NS.MeshLambertMaterial).color.setHex(an ? FARBE.kupfer : FARBE.deck);
      for (const n of [0, 1, 3, 4, 5]) {
        (k.stoffe[n] as THREE_NS.MeshLambertMaterial).color.setHex(an ? FARBE.kupferWand : FARBE.wand);
      }
    }
    wurzel.querySelectorAll<HTMLElement>('[data-raum-eintrag]').forEach((e) => {
      if (e.dataset.raumEintrag === id) e.setAttribute('data-aktiv', 'ja');
      else e.removeAttribute('data-aktiv');
    });
    zeichnen();
  }

  /* Wahr, solange die Liste fuehrt (Zeiger darueber oder Fokus darin). */
  let uebersteuert = false;

  /* --- Scroll-Zeitleiste --------------------------------------------
     Eine einzige Zeitleiste von 0 bis 1, an den Scrollfortschritt
     gebunden. Rueckwaerts laeuft sie genauso. Die Abschnitte stehen
     so im Masterprompt:
       0,00–0,25  Haus geschlossen, 15 Grad Drehung
       0,25–0,55  die Etagen heben sich auf das 1,5-Fache
       0,55–0,85  jeder vermietbare Raum leuchtet nacheinander
       0,85–1,00  die Etagen setzen sich wieder zusammen            */
  const zustand = { drehung: 0, spreizung: 0, schritt: -1 };

  function anwenden() {
    welt.rotation.y = THREE.MathUtils.degToRad(-18 + zustand.drehung);
    const offen = GRUNDSPREIZUNG + (1 - GRUNDSPREIZUNG) * zustand.spreizung;
    const stufe = HOEHE + 2 + SPREIZUNG * offen;
    stockwerke.forEach((s) => {
      s.gruppe.position.y = s.index * stufe;
    });
    /* Das Haus waechst nach oben und unten zugleich: so bleibt es
       beim Auffahren in der Mitte des Bildes stehen, statt aus dem
       oberen Rand zu laufen. */
    welt.position.y = -((ETAGEN.length - 1) * stufe) / 2;
    /* Solange jemand mit Maus oder Tastatur in der Liste ist, fuehrt
       die Liste. Sonst wuerde das Scrollen, das ein Fokuswechsel
       ausloest, die Hervorhebung sofort wieder wegnehmen. */
    if (!uebersteuert) {
      const nr = Math.floor(zustand.schritt);
      const id = nr >= 0 && nr < koerper.length ? koerper[nr].id : '';
      if (id !== gewaehlt) hervorheben(id);
    }
    zeichnen();
  }

  /* Am Handy klebt nichts (Masterprompt P3). Dort steht das Haus
     offen als Bild ueber der Liste, und nur das Antippen hebt hervor
     — keine Zeitleiste, kein Rechnen beim Scrollen. */
  if (handy) {
    zustand.spreizung = 1;
    zustand.drehung = 12;
    anwenden();
  }

  /* Die Zeitleiste laeuft genau so lange, wie die Buehne klebt:
     vom Beginn des Klebens bis zu dem Punkt, an dem die Liste
     abgelaufen ist. Sonst waere die Strecke mal zu kurz (kurze Liste)
     und mal laenger als das Modell zu sehen ist. */
  const klebstelle = () => parseFloat(getComputedStyle(buehne).top) || 120;
  const strecke = () =>
    Math.max(700, wurzel.offsetHeight - buehne.offsetHeight - 60);

  const zeitleiste = handy
    ? null
    : gsap.timeline({
        scrollTrigger: {
          trigger: wurzel,
          start: () => `top top+=${klebstelle()}`,
          end: () => `+=${strecke()}`,
          scrub: 0.4,
          invalidateOnRefresh: true,
        },
        onUpdate: anwenden,
      });
  zeitleiste
    ?.to(zustand, { drehung: 15, duration: 0.25, ease: 'none' }, 0)
    .to(zustand, { spreizung: 1, duration: 0.3, ease: 'none' }, 0.25)
    .to(zustand, { schritt: koerper.length, duration: 0.3, ease: 'none' }, 0.55)
    /* Abschlusspruefung R21, HAUS-01: Hier stand schritt: -1 im selben
       .to() wie die Spreizung. GSAP hat den Wert dann ueber die letzten
       15 Prozent von koerper.length auf -1 heruntergefahren, und weil
       anwenden() Math.floor(schritt) als Listenplatz nimmt, lief die
       Hervorhebung beim Schliessen rueckwaerts durch die Liste. Beim
       Scrollen nach unten gemessen, 1440 x 900:

         y=5875  Grosser Kurs- und Bewegungsraum
         y=5925  Lagerraum
         y=5950  Kleiner Kursraum
         y=5975  Konferenzraum
         y=6000  Kueche im Obergeschoss
         y=6025  Coachingraum
         y=6050  Das "Baumhaus" unterm Dach
         y=6100  Kueche im Obergeschoss     <- zurueck
         y=6125  Konferenzraum              <- zurueck
         y=6150  Lagerraum                  <- zurueck

       Im Masterprompt steht fuer 0,85 bis 1,00 nur, dass sich die
       Etagen wieder zusammensetzen - von einer zweiten Runde durch die
       Raeume steht dort nichts. Ein .set() schaltet die Hervorhebung an
       einer Stelle aus und stellt sie beim Zurueckscrollen wieder her,
       weil GSAP sich den Wert davor merkt. */
    .to(zustand, { spreizung: 0, duration: 0.15, ease: 'none' }, 0.85)
    .set(zustand, { schritt: -1 }, 0.85);

  /* --- Bedienung ----------------------------------------------------
     In der Liste steht neben jedem Raum ein Knopf. Zeigen, Antippen
     und Tastaturfokus heben denselben Raum hervor und drehen das
     Modell dorthin. Das Modell selbst ist nur eine Zugabe fuer die
     Maus — gefuehrt wird ueber die Liste.                             */
  wurzel.querySelectorAll<HTMLElement>('[data-raum-eintrag]').forEach((e) => {
    const id = e.dataset.raumEintrag!;
    const zeigen = () => {
      uebersteuert = true;
      const k = koerper.find((x) => x.id === id);
      if (k) {
        /* Die Drehung richtet den Raum nach vorn: aus seiner Lage im
           Grundriss ergibt sich der Winkel. */
        const winkel = Math.atan2(k.mesh.position.x, k.mesh.position.z);
        gsap.to(welt.rotation, {
          y: -winkel - Math.PI / 4,
          duration: 0.4,
          ease: 'power2.out',
          onUpdate: zeichnen,
        });
        stockwerke.forEach((s) => {
          gsap.to(s.gruppe.position, {
            y: s.index * (HOEHE + 2) + s.index * SPREIZUNG,
            duration: 0.4, ease: 'power2.out', onUpdate: zeichnen,
          });
        });
        /* Abschlusspruefung, W-003: Die Etagen fuhren auseinander, der
           Schwerpunkt blieb aber auf dem Wert des geschlossenen Hauses
           stehen. Das Modell wuchs dadurch nur nach oben und wurde am
           oberen Buehnenrand abgeschnitten, waehrend unten die halbe
           Flaeche leer blieb - gemessen 633 Modellbildpunkte in den
           obersten drei Zeilen, vorher 0. anwenden() haelt das Haus mit
           genau dieser Rechnung in der Mitte; zeigen() hat sie nur nicht
           mitgezogen. Dieselbe Stufe wie dort bei voller Spreizung. */
        gsap.to(welt.position, {
          y: -((ETAGEN.length - 1) * (HOEHE + 2 + SPREIZUNG)) / 2,
          duration: 0.4, ease: 'power2.out', onUpdate: zeichnen,
        });
      }
      hervorheben(id);
    };
    e.addEventListener('mouseenter', zeigen);
    e.addEventListener('focusin', zeigen);
    /* Zurueck an die Zeitleiste, sobald die Liste wieder losgelassen
       wird. Der naechste Scrollschritt setzt die Hervorhebung dann
       selbst. */
    const loslassen = () => { uebersteuert = false; };
    e.addEventListener('mouseleave', loslassen);
    e.addEventListener('focusout', loslassen);
    /* Am Handy hebt der erste Tipp den Raum hervor; nach 400 ms geht
       es zum Eintrag weiter. So sieht man, wo der Raum liegt, bevor
       die Seite springt. */
    let gesprungen = false;
    e.addEventListener('click', (ev) => {
      zeigen();
      if (!handy || gesprungen) return;
      const ziel = (e.querySelector('a') as HTMLAnchorElement | null)?.getAttribute('href');
      if (!ziel || !ziel.startsWith('#')) return;
      ev.preventDefault();
      gesprungen = true;
      window.setTimeout(() => {
        window.location.hash = ziel;
        gesprungen = false;
      }, 400);
    });
  });

  /* Klick im Modell springt zum Eintrag in der Liste. */
  const strahl = new THREE.Raycaster();
  const zeiger = new THREE.Vector2();
  leinwand.addEventListener('click', (ev) => {
    const r = leinwand.getBoundingClientRect();
    zeiger.x = ((ev.clientX - r.left) / r.width) * 2 - 1;
    zeiger.y = -((ev.clientY - r.top) / r.height) * 2 + 1;
    strahl.setFromCamera(zeiger, kamera);
    const treffer = strahl.intersectObjects(koerper.map((k) => k.mesh), false)[0];
    const id = treffer?.object.userData.id as string | undefined;
    if (!id) return;
    /* Der Sprung zum Eintrag scrollt — und Scrollen wuerde die
       Hervorhebung sofort wieder an die Zeitleiste zurueckgeben. */
    uebersteuert = true;
    const eintrag = wurzel.querySelector<HTMLElement>(`[data-raum-eintrag="${id}"] a, [data-raum-eintrag="${id}"]`);
    eintrag?.scrollIntoView({ block: 'center' });
    (eintrag as HTMLElement | null)?.focus?.();
    hervorheben(id);
  });

  /* --- Rendern anhalten, wenn niemand hinsieht ----------------------- */

  /* Abschlusspruefung, R3-08: Gemeldet war "die Bildschleife laeuft leer
     weiter", mit `zeichnen()` als Ursache. Das stimmt nicht: `zeichnen()`
     ist keine Dauerschleife, sondern ein einzelner requestAnimationFrame
     mit Sperre. Ich habe requestAnimationFrame umhuellt und die Aufrufe
     nach Herkunft gezaehlt - in drei Sekunden bei stehendem Bild:

         181x  ScrollTrigger
          47x  gsap
           0x  zeichnen()

     Es ist der Taktgeber von GSAP. Ausserhalb des Sichtbereichs lief er
     genauso weiter (239 Aufrufe in drei Sekunden), obwohl es dort nichts
     zu tun gibt.

     Drei Anlaeufe, jeder gemessen, Aufrufe in drei Sekunden ausserhalb
     des Sichtbereichs und verschiedene Bilder ueber die Scrollstrecke:

       disable() am einzelnen Ausloeser          240   4 Bilder
       ScrollTrigger.disable() + ticker.sleep()    0   2 Bilder
       gsap.ticker.sleep()                       192   4 Bilder   <- das

     Der Taktgeber von gsap ist global, nicht an den Ausloeser gebunden,
     deshalb bringt der erste Weg nichts. Der zweite nimmt auch die
     eigene Schleife von ScrollTrigger und damit alles - aber er kostet
     die Szene: ueber die Scrollstrecke kamen nur noch zwei verschiedene
     Bilder statt vier, auch mit ScrollTrigger.refresh() beim Wecken. Die
     Scroll-Animation der Szene ist eine zugesagte Gestaltung; ein
     Leerlauf von 192 Aufrufen ohne jede Zeichenarbeit ist sie nicht
     wert. Bleibt der Taktgeber, der ein Fuenftel spart und nichts
     kostet.

     Das ist hier gefahrlos, weil GSAP auf dieser Seite nur diese Szene
     bedient - bewegung.ts kommt ohne aus. Geweckt wird, bevor die Buehne
     ins Bild kommt: der Beobachter hat 200 px Vorlauf. */
  const takt = (an: boolean) => {
    if (an) gsap.ticker.wake();
    else gsap.ticker.sleep();
  };

  const waechter = new IntersectionObserver((e) => {
    imBild = e[0]?.isIntersecting ?? false;
    takt(imBild);
    if (imBild) zeichnen();
  }, { rootMargin: '200px' });
  waechter.observe(buehne);

  document.addEventListener('visibilitychange', () => {
    takt(!document.hidden && imBild);
    if (!document.hidden) zeichnen();
  });

  let messTimer = 0;
  /* Benannt, damit aufraeumen() den Zuhoerer wieder loesen kann. */
  const nachmessen = () => {
    window.clearTimeout(messTimer);
    messTimer = window.setTimeout(messen, 150);
  };
  window.addEventListener('resize', nachmessen);

  /* --- Kontextverlust ------------------------------------------------
     Abschlusspruefung, W-005: Zieht der Browser die Grafikressourcen ein
     - auf Mobilgeraeten keine Seltenheit, etwa bei Speicherdruck oder
     nach laengerer Zeit im Hintergrund -, blieb an der Stelle des Hauses
     ein leerer Kasten von 420 x 525 px stehen. Grund war nicht der
     Verlust selbst, sondern dass niemand ihn bemerkte: data-haus-bereit
     blieb auf "ja", und die isometrische Zeichnung darunter blieb
     deshalb auf visibility:hidden. Gemessen liefen danach noch 13
     render()-Aufrufe ins Leere, ohne einen einzigen Konsolenfehler.
     Jetzt nimmt der Verlust das Attribut weg: die Zeichnung kommt
     zurueck, und sie zeigt ohnehin mehr als die Szene (W-001, W-002).
     Kommt der Kontext zurueck, uebernimmt wieder die Szene. */
  leinwand.addEventListener('webglcontextlost', (ev) => {
    ev.preventDefault();          /* ohne dies gibt es kein restored */
    imBild = false;               /* haelt zeichnen() an */
    wurzel.removeAttribute('data-haus-bereit');
  });
  leinwand.addEventListener('webglcontextrestored', () => {
    imBild = true;
    messen();
    anwenden();
    wurzel.setAttribute('data-haus-bereit', 'ja');
  });

  /* --- Aufraeumen -----------------------------------------------------
     Abschlusspruefung, W-015: Beim Seitenwechsel blieben Geometrien,
     Materialien, der WebGL-Kontext, drei Zuhoerer und der
     IntersectionObserver stehen. Bei aktivierten View Transitions wird
     dieselbe Seite nicht neu geladen, also raeumt niemand hinterher.    */
  const aufraeumen = () => {
    waechter.disconnect();
    window.removeEventListener('resize', nachmessen);
    window.clearTimeout(messTimer);
    zeitleiste?.scrollTrigger?.kill();
    zeitleiste?.kill();
    szene.traverse((o: THREE_NS.Object3D) => {
      const m = o as THREE_NS.Mesh;
      m.geometry?.dispose?.();
      const stoff = m.material as THREE_NS.Material | THREE_NS.Material[] | undefined;
      if (Array.isArray(stoff)) stoff.forEach((x) => x.dispose());
      else stoff?.dispose?.();
    });
    renderer.dispose();
    /* Abschlusspruefung, R3-09: dispose() entsorgt die Puffer, gibt aber
       den GL-Kontext nicht frei - nach pagehide meldete isContextLost()
       auf beiden Kontexten weiterhin false. Browser halten nur acht bis
       sechzehn WebGL-Kontexte gleichzeitig; auf Geraeten mit knappem
       Grafikspeicher kann das nach vielen Besuchen aeltere Kontexte
       kosten. forceContextLoss() ist der dafuer vorgesehene Weg. */
    renderer.forceContextLoss();
  };
  window.addEventListener('pagehide', aufraeumen, { once: true });
  document.addEventListener('astro:before-swap', aufraeumen, { once: true });

  messen();
  anwenden();
  wurzel.setAttribute('data-haus-bereit', 'ja');
}
