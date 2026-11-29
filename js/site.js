/* ============================================================
   SITE-WIDE — nav, mobile menu, cursor, scroll progress
   Pieces that sit above every section.
   ============================================================ */
(function () {
  'use strict';

  var P = window.PH;
  var S = P.S, GS = P.GS, ST = P.ST, HAS_GSAP = P.HAS_GSAP;
  var REDUCED = P.REDUCED, FINE = P.FINE, ANIM = P.ANIM;
  var $ = P.$, $$ = P.$$, el = P.el, esc = P.esc, debounce = P.debounce;
  var imgPath = P.imgPath, lines = P.lines, byId = P.byId;

  /* ============================================================
     BEHAVIOUR
     ============================================================ */
  function initNav() {
    var nav = $('#nav'), menu = $('#menu'), burger = $('#burger');

    function onScroll() {
      var y = window.pageYOffset;
      nav.classList.toggle('is-stuck', y > 80);
      $('.progress').classList.toggle('is-on', y > window.innerHeight * .6);
    }
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();

    burger.addEventListener('click', function () {
      var open = menu.classList.toggle('is-open');
      burger.classList.toggle('is-open', open);
      burger.setAttribute('aria-expanded', open ? 'true' : 'false');
      menu.setAttribute('aria-hidden', open ? 'false' : 'true');
      document.body.classList.toggle('is-locked', open);
      burger.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
    });
    function closeMenu() {
      menu.classList.remove('is-open'); burger.classList.remove('is-open');
      burger.setAttribute('aria-expanded', 'false'); menu.setAttribute('aria-hidden', 'true');
      document.body.classList.remove('is-locked');
    }

    document.addEventListener('click', function (e) {
      var a = e.target.closest('a[href^="#"]');
      if (!a || a.closest('.idx')) return;
      var id = a.getAttribute('href');
      if (id === '#' || id.indexOf('#project/') === 0 || !$(id)) return;
      e.preventDefault();
      closeMenu();
      if (P.project && P.project.isOpen()) P.project.close();
      P.goTo(id, -70);
    });

    document.addEventListener('click', function (e) {
      var b = e.target.closest('[data-copy]');
      if (!b) return;
      var v = b.getAttribute('data-copy');
      if (navigator.clipboard) navigator.clipboard.writeText(v).then(function () { P.toast('copied ✓'); });
      else P.toast(v);
    });

    $('[data-top]').addEventListener('click', function () { P.goTo(0, 0); });

    if (HAS_GSAP) {
      $$('[data-theme="deep"]').forEach(function (sec) {
        ST.create({
          trigger: sec, start: 'top 60px', end: 'bottom 60px',
          onToggle: function (self) { nav.classList.toggle('on-deep', self.isActive); }
        });
      });
    }
  }

  function initCursor() {
    if (!FINE || REDUCED) return;
    var c = $('.cursor'), label = $('.cursor__label');
    var x = innerWidth / 2, y = innerHeight / 2, cx = x, cy = y;
    document.addEventListener('mousemove', function (e) { x = e.clientX; y = e.clientY; c.style.opacity = 1; });
    (function loop() {
      cx += (x - cx) * .18; cy += (y - cy) * .18;
      c.style.transform = 'translate(' + cx + 'px,' + cy + 'px)';
      requestAnimationFrame(loop);
    })();
    document.addEventListener('mouseover', function (e) {
      var v = e.target.closest('[data-cursor="view"]');
      var l = e.target.closest('a,button,[data-cursor="link"]');
      c.classList.toggle('is-view', !!v);
      c.classList.toggle('is-link', !!l && !v);
      if (v) label.textContent = 'VIEW';
    });
  }

  function animProgress() {
    if (!ANIM) return;
    GS.to('.progress__bar', { scaleX: 1, ease: 'none',
      scrollTrigger: { start: 0, end: 'max', scrub: true } });
  }

  P.site = { initNav: initNav, initCursor: initCursor, animProgress: animProgress };
})();
