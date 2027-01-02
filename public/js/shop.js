/* Wh2-Shop – Schaufenster. Nur Filter, Schuelergrad-Hilfe und die
   Markierung des aktiven Bereichs in der Bereichsleiste.
   Versand und Waschtipps stehen seit Runde 15 als Text auf der Seite,
   nicht mehr in <dialog>-Fenstern — dafuer braucht es kein Skript.
   Kein Warenkorb, keine Preisberechnung, keine Zahlungslogik: das macht WooCommerce. */
(function () {
  'use strict';

  /* ---- Filter + Schuelergrad ---------------------------------------- */
  var grid = document.getElementById('grid-bekleidung');
  if (grid) {
    var items = Array.prototype.slice.call(grid.children);
    var sec = grid.closest('.shop-sec');
    var fBtns = Array.prototype.slice.call(sec.querySelectorAll('[data-filter]:not([data-filter-reset])'));
    var gBtns = Array.prototype.slice.call(sec.querySelectorAll('[data-grad]'));
    var empty = sec.querySelector('[data-empty]');
    var state = { filter: 'alle', grad: null };

    function apply() {
      var shown = 0;
      items.forEach(function (li) {
        var f = (li.dataset.filter || '').split(/\s+/);
        var okF = state.filter === 'alle' || f.indexOf(state.filter) > -1;
        var okG = !state.grad || li.dataset.grad === state.grad;
        var ok = okF && okG;
        li.classList.toggle('is-hidden', !ok);
        if (ok) shown++;
      });
      fBtns.forEach(function (b) { b.setAttribute('aria-pressed', String(b.dataset.filter === state.filter)); });
      gBtns.forEach(function (b) { b.setAttribute('aria-pressed', String(b.dataset.grad === state.grad)); });
      if (empty) empty.hidden = shown !== 0;
    }
    fBtns.forEach(function (b) {
      b.addEventListener('click', function () { state.filter = b.dataset.filter; state.grad = null; apply(); });
    });
    gBtns.forEach(function (b) {
      b.addEventListener('click', function () {
        var on = state.grad === b.dataset.grad;
        state.grad = on ? null : b.dataset.grad;
        state.filter = on ? state.filter : 'kids';
        apply();
      });
    });
    var reset = sec.querySelector('[data-filter-reset]');
    if (reset) reset.addEventListener('click', function () { state.filter = 'alle'; state.grad = null; apply(); });
  }

  /* ---- Aktiver Bereich in der Bereichsleiste ------------------------- */
  var navLinks = Array.prototype.slice.call(document.querySelectorAll('.shop-catnav a'));
  if (navLinks.length && 'IntersectionObserver' in window) {
    var secs = navLinks.map(function (a) { return document.querySelector(a.hash); }).filter(Boolean);
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (!en.isIntersecting) return;
        navLinks.forEach(function (a) {
          if (a.hash === '#' + en.target.id) { a.setAttribute('aria-current', 'true'); }
          else { a.removeAttribute('aria-current'); }
        });
      });
    }, { rootMargin: '-45% 0px -50% 0px' });
    secs.forEach(function (s) { io.observe(s); });
  }
})();
