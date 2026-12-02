/* ==================================================================
   Bewegung. Laeuft nur, wenn der Besucher keine reduzierte Bewegung
   eingestellt hat; sonst ist sofort alles sichtbar und nichts animiert.
   ================================================================== */
(function () {
  'use strict';
  var ruhig = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------- Einblenden beim Scrollen, gestaffelt ---------- */
  var ziele = document.querySelectorAll('.reveal, .staffel, .bild-auf');
  if (ruhig || !('IntersectionObserver' in window)) {
    ziele.forEach(function (el) { el.classList.add('in'); });
  } else {
    var io = new IntersectionObserver(function (eintraege) {
      eintraege.forEach(function (e) {
        if (!e.isIntersecting) return;
        e.target.classList.add('in');
        io.unobserve(e.target);
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -8% 0px' });

    ziele.forEach(function (el) {
      // Verzoegerung nach Position unter den Geschwistern: Karten einer
      // Gruppe kommen nacheinander statt als ein Block.
      var geschwister = Array.prototype.filter.call(el.parentElement.children, function (c) {
        return c.classList.contains('reveal') || c.classList.contains('bild-auf');
      });
      var i = geschwister.indexOf(el);
      if (i > 0) el.style.transitionDelay = Math.min(i, 6) * 70 + 'ms';
      io.observe(el);
    });

    // Kinder einer .staffel nacheinander
    document.querySelectorAll('.staffel').forEach(function (g) {
      Array.prototype.forEach.call(g.children, function (k, i) {
        k.style.transitionDelay = Math.min(i, 10) * 55 + 'ms';
      });
    });
  }

  /* ---------- Zaehlwerk fuer echte Zahlen ---------- */
  var zahlen = document.querySelectorAll('[data-zaehl]');
  if (zahlen.length) {
    if (ruhig || !('IntersectionObserver' in window)) {
      zahlen.forEach(function (el) { el.textContent = el.getAttribute('data-zaehl'); });
    } else {
      var zio = new IntersectionObserver(function (es) {
        es.forEach(function (e) {
          if (!e.isIntersecting) return;
          zio.unobserve(e.target);
          var ziel = parseInt(e.target.getAttribute('data-zaehl'), 10);
          var suffix = e.target.getAttribute('data-suffix') || '';
          var start = null, dauer = 900;
          function schritt(t) {
            if (start === null) start = t;
            var p = Math.min((t - start) / dauer, 1);
            p = 1 - Math.pow(1 - p, 3);                 // sanft auslaufend
            e.target.textContent = Math.round(ziel * p) + suffix;
            if (p < 1) requestAnimationFrame(schritt);
          }
          requestAnimationFrame(schritt);
        });
      }, { threshold: 0.5 });
      zahlen.forEach(function (el) { el.textContent = '0'; zio.observe(el); });
    }
  }

  /* ---------- Lesefortschritt ---------- */
  if (!ruhig && document.body.scrollHeight > window.innerHeight * 2.2) {
    var bar = document.createElement('div');
    bar.className = 'fortschritt';
    bar.setAttribute('aria-hidden', 'true');
    document.body.appendChild(bar);
    var laeuft = false;
    function mal() {
      var max = document.documentElement.scrollHeight - window.innerHeight;
      bar.style.transform = 'scaleX(' + (max > 0 ? window.scrollY / max : 0) + ')';
      laeuft = false;
    }
    window.addEventListener('scroll', function () {
      if (!laeuft) { laeuft = true; requestAnimationFrame(mal); }
    }, { passive: true });
    mal();
  }

  /* ---------- Mitlaufende Abschnittsleiste ---------- */
  var leiste = document.querySelector('.abschnitte');
  if (leiste && 'IntersectionObserver' in window) {
    var links = Array.prototype.slice.call(leiste.querySelectorAll('a'));
    var absch = links.map(function (a) { return document.querySelector(a.hash); }).filter(Boolean);
    var aio = new IntersectionObserver(function (es) {
      es.forEach(function (e) {
        if (!e.isIntersecting) return;
        links.forEach(function (a) {
          if (a.hash === '#' + e.target.id) a.setAttribute('aria-current', 'true');
          else a.removeAttribute('aria-current');
        });
      });
    }, { rootMargin: '-40% 0px -55% 0px' });
    absch.forEach(function (s) { aio.observe(s); });
  }
})();

/* ==================================================================
   Hero-Foto bewegt sich beim Scrollen langsamer als die Seite.
   Nur auf grossen Flaechen und nur, wenn Bewegung erwuenscht ist.
   ================================================================== */
(function () {
  'use strict';
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  var hero = document.querySelector('.hero-home .photo-loop');
  if (!hero) return;
  var laeuft = false;
  function mal() {
    var y = window.scrollY;
    if (y < window.innerHeight * 1.2) {
      hero.style.transform = 'translate3d(0,' + (y * 0.18).toFixed(1) + 'px,0)';
    }
    laeuft = false;
  }
  window.addEventListener('scroll', function () {
    if (!laeuft) { laeuft = true; requestAnimationFrame(mal); }
  }, { passive: true });
  mal();
})();
