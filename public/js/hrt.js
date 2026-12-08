/* ------------------------------------------------------------------
   HRT-Seite: zwei kleine Dinge, mehr braucht die Seite nicht.
   1. Das Vertiefungsmodul-Fenster (ein echtes <dialog>, deshalb
      bedient der Browser Escape, Fokusfalle und Hintergrund selbst).
   2. Der aktive Punkt in der Ankernavigation.
   ------------------------------------------------------------------ */
(function () {
  var ruhig = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* --- 0. Das Logo-Video laeuft genau einmal, wenn es zu sehen ist ---
     Kein autoplay-Attribut: das startet auf manchen Geraeten schon beim
     Laden und gilt als unerwuenschte Bewegung. Hier startet es erst,
     wenn der Kopfbereich wirklich im Bild ist, und haelt danach auf dem
     letzten Bild. Wer weniger Bewegung eingestellt hat, sieht nur das
     Standbild. */
  var film = document.querySelector('video[data-einmal]');
  if (film && !ruhig && 'IntersectionObserver' in window) {
    var gestartet = false;
    new IntersectionObserver(function (e, beob) {
      if (!e[0].isIntersecting || gestartet) return;
      gestartet = true;
      var v = film.play();
      if (v && v.catch) v.catch(function () {});   /* Browser darf ablehnen */
      beob.disconnect();
    }, { threshold: 0.35 }).observe(film);
  }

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
        zx = ((e.clientX - r.left) / r.width - .5) * 12;
        zy = ((e.clientY - r.top) / r.height - .5) * 8;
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
