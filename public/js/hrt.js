/* ------------------------------------------------------------------
   HRT-Seite. Die Marke im Kopfbereich und die Ringe zeichnet CSS,
   hier steht nur, was ohne Skript nicht geht:
   1. Der Kopfbereich folgt dem Zeiger.
   2. Das Vertiefungsmodul klappt in der Karte auf.
   3. Die Distanzringe reagieren auf Zeigen und Tastatur.
   4. Der aktive Punkt in der Ankernavigation.
   ------------------------------------------------------------------ */
(function () {
  var ruhig = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* --- 0b. Der Kopfbereich folgt dem Zeiger ---
     Eine einzige Bewegung, auf ein Element begrenzt und auf 6 Pixel
     gedeckelt. Kein Handler pro Karte, kein Scroll-Listener. */
  var kopf = document.querySelector('.hrt-hero');
  var marke = document.querySelector('.hrt-hero-marke');
  if (kopf && marke && !ruhig && !window.matchMedia('(hover: none)').matches) {
    var laeuft = false, zx = 0, zy = 0;
    kopf.addEventListener('pointermove', function (e) {
      if (e.pointerType !== 'mouse' || laeuft) return;
      laeuft = true;
      requestAnimationFrame(function () {
        laeuft = false;
        var r = kopf.getBoundingClientRect();
        zx = ((e.clientX - r.left) / r.width - .5) * 14;
        zy = ((e.clientY - r.top) / r.height - .5) * 10;
        marke.style.setProperty('--zx', zx.toFixed(1) + 'px');
        marke.style.setProperty('--zy', zy.toFixed(1) + 'px');
      });
    });
    kopf.addEventListener('pointerleave', function () {
      marke.style.setProperty('--zx', '0px');
      marke.style.setProperty('--zy', '0px');
    });
  }

  /* --- 1. Vertiefungsmodul --- */
  var dialog = document.getElementById('hrt-vertiefung-dialog');
  if (dialog) {
    var titelFeld = dialog.querySelector('[data-modul-titel]');
    var zuletzt = null;
    document.querySelectorAll('.hrt-vertiefen').forEach(function (knopf) {
      knopf.addEventListener('click', function () {
        var karte = knopf.closest('.hrt-modul');
        var name = karte ? karte.querySelector('h3').childNodes[0].textContent.trim() : 'Modul';
        if (titelFeld) titelFeld.textContent = name;
        zuletzt = knopf;
        if (dialog.showModal) dialog.showModal(); else dialog.setAttribute('open', '');
      });
    });
    dialog.querySelectorAll('[data-schliessen]').forEach(function (b) {
      b.addEventListener('click', function () { dialog.close(); });
    });
    dialog.addEventListener('close', function () { if (zuletzt) zuletzt.focus(); });
    /* Klick auf die Flaeche daneben schliesst */
    dialog.addEventListener('click', function (e) {
      if (e.target === dialog) dialog.close();
    });
  }

  /* --- 1a. Die Logo-Animation im Kopfbereich ---
     Der Film traegt kein autoplay-Attribut. Wer reduzierte Bewegung
     eingestellt hat, sieht nur das Standbild - und das zeigt bereits
     das fertige Logo. Alle anderen bekommen den Film, sobald er
     abspielbar ist. */
  var film = document.querySelector('[data-film]');
  if (film && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    var ab = function () {
      var v = film.play();
      if (v && typeof v.then === 'function') v.then(stand, function () { stand(); });
    };

    /* Abschlusspruefung, B-002: Der Film laeuft 6,4 Sekunden und startete
       ohne Zutun, ohne jede Steuerung. WCAG 2.2.2 ist Stufe A und
       verlangt bei bewegtem Inhalt, der von selbst anlaeuft und laenger
       als fuenf Sekunden dauert, einen Weg ihn anzuhalten. Dass er
       tonlos ist, einmalig laeuft und bei reduzierter Bewegung stehen
       bleibt, ist sauber gebaut - die Ausnahme "reduzierte Bewegung
       eingestellt" kennt 2.2.2 aber nicht, und die Mehrheit der
       Besucher hat sie nicht gesetzt.

       Der Knopf entsteht erst hier, nicht im Markup: ohne JavaScript
       laeuft der Film gar nicht, dann waere er ein Knopf ohne Aufgabe.
       Schlicht und eckig, Text statt Sinnbild - wie die uebrigen
       Schaltflaechen der Seite. */
    /* Abschlusspruefung: Hier wurde der Knopf erzeugt und nach dem
       Laden eingehaengt. Das war die einzige Layoutverschiebung der
       ganzen Website - gemessen sprang das Heldenraster bei 118 ms um
       56 px nach unten, CLS 0,0223 am Schreibtisch und 0,067 am Handy;
       ohne diese Datei 0,0000. Der Knopf steht jetzt im Markup und
       belegt seinen Platz von Anfang an. Hier wird er nur noch
       gefunden, verdrahtet und sichtbar gemacht. */
    var halt = document.querySelector('.film-halt');
    if (!halt) return;
    var stand = function () {
      var laeuft = !film.paused && !film.ended;
      /* Nachpruefung: Frueher wurde hier textContent gesetzt. Die beiden
         Beschriftungen sind verschieden breit, der Knopf sprang also bei
         jedem Umschalten - die einzige Layoutverschiebung der Seite.
         Jetzt stehen beide im Markup und nur das Merkmal wechselt. */
      halt.setAttribute('data-laeuft', laeuft ? 'ja' : 'nein');
    };
    halt.addEventListener('click', function () {
      if (film.paused || film.ended) ab(); else film.pause();
      stand();
    });
    film.addEventListener('play', stand);
    film.addEventListener('pause', stand);
    film.addEventListener('ended', stand);
    halt.classList.remove('noch-nicht');


    /* Erst jetzt starten, wenn Knopf und Zuhoerer stehen. Vorher lief
       ab() noch vor ihnen, das play-Ereignis kam also an keinem Ohr an
       und der Knopf trug "Film abspielen", waehrend der Film lief
       (gemessen in der Abschlusspruefung). */
    if (film.readyState >= 2) ab(); else film.addEventListener('loadeddata', ab, { once: true });
    stand();
  }

  /* --- 1b. Die fuenf Distanzen ---
     Zeigen, Tippen oder Tastatur hebt einen Ring hervor. Ohne Skript
     bleibt die Liste vollstaendig lesbar, nur die Hervorhebung fehlt. */
  var ringbild = document.querySelector('[data-ringbild]');
  var zonen = document.querySelectorAll('.hrt-zone');
  if (ringbild && zonen.length) {
    var name = ringbild.querySelector('[data-zonenname]');
    var ruhe = name ? name.textContent : '';
    var setzen = function (nr) {
      zonen.forEach(function (z) {
        var an = z.dataset.zone === nr;
        if (an) z.setAttribute('aria-current', 'true'); else z.removeAttribute('aria-current');
      });
      ringbild.querySelectorAll('[data-zone]').forEach(function (e) {
        e.classList.toggle('ist-aktiv', e.dataset.zone === nr);
      });
      if (nr) ringbild.setAttribute('data-aktiv', nr); else ringbild.removeAttribute('data-aktiv');
      if (name) {
        var treffer = document.querySelector('.hrt-zone[data-zone="' + nr + '"] strong');
        name.textContent = nr && treffer ? treffer.textContent : ruhe;
      }
    };
    /* "fest" merkt sich die angeklickte Zone. Zeigen blendet nur
       vorübergehend eine andere ein; danach kehrt die feste zurück. */
    var fest = '';
    zonen.forEach(function (z) {
      z.addEventListener('mouseenter', function () { setzen(z.dataset.zone); });
      z.addEventListener('focus', function () { setzen(z.dataset.zone); });
      z.addEventListener('click', function () {
        fest = fest === z.dataset.zone ? '' : z.dataset.zone;
        setzen(fest || z.dataset.zone);
      });
    });
    /* Auch im Bild selbst laesst sich zeigen und klicken: jede Zone
       hat dort eine breite Trefferflaeche. Das ist eine Zugabe fuer
       die Maus - mit der Tastatur fuehren die Knoepfe daneben. */
    ringbild.querySelectorAll('.hrt-band').forEach(function (b) {
      b.addEventListener('mouseenter', function () { setzen(b.dataset.zone); });
      b.addEventListener('click', function () {
        fest = fest === b.dataset.zone ? '' : b.dataset.zone;
        setzen(fest || b.dataset.zone);
      });
    });
    ringbild.addEventListener('mouseleave', function () { setzen(fest); });

    var liste = zonen[0].closest('ol');
    liste.addEventListener('mouseleave', function () { setzen(fest); });
    liste.addEventListener('focusout', function (e) {
      if (!liste.contains(e.relatedTarget)) setzen(fest);
    });
  }

  /* --- 2. Aktiver Punkt in der Ankernavigation --- */
  var punkte = document.querySelectorAll('.hrt-anker a[href^="#"]');
  if (!punkte.length || !('IntersectionObserver' in window)) return;
  var zuId = {};
  punkte.forEach(function (a) { zuId[a.getAttribute('href').slice(1)] = a; });
  var beobachter = new IntersectionObserver(function (eintraege) {
    eintraege.forEach(function (e) {
      var a = zuId[e.target.id];
      if (!a) return;
      if (e.isIntersecting) {
        punkte.forEach(function (x) { x.classList.remove('aktiv'); });
        a.classList.add('aktiv');
      }
    });
  }, { rootMargin: '-45% 0px -50% 0px' });
  Object.keys(zuId).forEach(function (id) {
    var el = document.getElementById(id);
    if (el) beobachter.observe(el);
  });
})();
