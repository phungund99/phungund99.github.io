/* ============================================================
   START-UP FOR work.html (the project pages)
   Only the pieces this page has: Explore My Work, the project
   write-ups and the media viewer. The home page (index.html)
   is built by js/home.js.
   ============================================================ */
(function () {
  'use strict';

  var P = window.PH;
  var $ = P.$, $$ = P.$$, debounce = P.debounce, HAS_GSAP = P.HAS_GSAP, ST = P.ST;

  /* no smooth-scroll script here: the browser's own scrolling, so the
     page can always be scrolled to the end, however its height changes
     as categories open and images load */
  var steps = [['work', 'render'], ['project', 'init'], ['work', 'anim']];

  function run(step) {
    var name = step.join('.');
    var m = P[step[0]], fn = m && m[step[1]];
    if (typeof fn !== 'function') { console.warn('[' + name + '] missing'); return; }
    try { fn(); } catch (e) { console.warn('[' + name + ']', e); }
  }

  function boot() {
    steps.forEach(run);
    /* the plum nav: mark it once the page scrolls */
    var nav = $('.snav');
    if (nav) {
      var onScroll = function () { nav.classList.toggle('is-stuck', window.pageYOffset > 40); };
      window.addEventListener('scroll', onScroll, { passive: true }); onScroll();
    }
    var top = $('[data-top]');
    if (top) top.addEventListener('click', function () {
      if (P.lenis) P.lenis.scrollTo(0); else window.scrollTo({ top: 0, behavior: 'smooth' });
    });
    /* Close: back to the home page, where the same category reopens */
    $$('[data-close-work]').forEach(function (b) {
      b.addEventListener('click', function () {
        var m = location.hash.match(/^#work\/([^\/]+)/);
        try {
          sessionStorage.setItem('ph-open-row', m ? m[1] : '');
          sessionStorage.setItem('ph-closed', '1');
        } catch (x) {}
        /* with a category to reopen, the home page scrolls to that row itself */
        location.href = m ? 'index.html' : 'index.html#work';
      });
    });
    /* arriving from a project tile, work.js scrolls to the project itself */
    if (HAS_GSAP) window.addEventListener('resize', debounce(function () { ST.refresh(); }, 160));
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
  else boot();
})();
