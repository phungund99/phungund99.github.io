/* ============================================================
   START-UP
   Runs each section in turn. If one fails, the rest still
   render — an error in About can never blank out the Work grid.
   ============================================================ */
(function () {
  'use strict';

  var P = window.PH;
  var $ = P.$, debounce = P.debounce, REDUCED = P.REDUCED, HAS_GSAP = P.HAS_GSAP, ST = P.ST;

  /* same order as before the split */
  var steps = [
    ['hero', 'render'], ['about', 'render'], ['capabilities', 'render'], ['work', 'render'],
    ['contact', 'render'], ['footer', 'render'],
    ['core', 'initScroll'], ['site', 'initNav'], ['site', 'initCursor'],
    ['hero', 'initCounters'], ['project', 'init'],
    /* the capabilities pin comes first after the hero, so every
       trigger further down is measured with its scroll space in place */
    ['hero', 'anim'], ['capabilities', 'anim'], ['contact', 'anim'],
    ['site', 'animProgress'], ['work', 'anim']
  ];

  function run(step) {
    var name = step.join('.');
    var m = P[step[0]], fn = m && m[step[1]];
    if (typeof fn !== 'function') { console.warn('[' + name + '] missing'); return; }
    try { fn(); } catch (e) { console.warn('[' + name + ']', e); }
  }

  function boot() {
    steps.forEach(run);

    var pre = $('#preloader');
    setTimeout(function () {
      pre.classList.add('is-out');
      setTimeout(function () { pre.style.display = 'none'; }, 600);
    }, REDUCED ? 0 : 750);

    if (HAS_GSAP) {
      window.addEventListener('resize', debounce(function () { ST.refresh(); }, 160));
      window.addEventListener('load', function () { ST.refresh(); });
    }
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
  else boot();
})();
