/* ============================================================
   PRIYA HUNGUND — SHARED SCRIPT
   Vanilla JS. GSAP + ScrollTrigger + Lenis via CDN.
   All content comes from content.js (window.SITE).
   Helpers every section uses. Each section has its own file
   beside this one; main.js starts them in order.
   ============================================================ */
(function () {
  'use strict';

  var S = window.SITE || {};
  var GS = window.gsap;
  var ST = window.ScrollTrigger;
  var HAS_GSAP = !!(GS && ST);
  if (HAS_GSAP) GS.registerPlugin(ST);

  var REDUCED = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var FINE = window.matchMedia('(hover:hover) and (pointer:fine)').matches;
  var ANIM = HAS_GSAP && !REDUCED;

  /* ---------- utils ---------- */
  function $(s, c) { return (c || document).querySelector(s); }
  function $$(s, c) { return Array.prototype.slice.call((c || document).querySelectorAll(s)); }
  function el(tag, cls, html) {
    var n = document.createElement(tag);
    if (cls) n.className = cls;
    if (html != null) n.innerHTML = html;
    return n;
  }
  function esc(s) {
    return String(s == null ? '' : s).replace(/[&<>"]/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c];
    });
  }
  /* {braces} become the italic accent */
  function accent(s) {
    return esc(s).replace(/\{([^}]+)\}/g, '<em class="em">$1</em>');
  }
  function debounce(fn, ms) {
    var t; return function () { clearTimeout(t); var a = arguments, x = this; t = setTimeout(function () { fn.apply(x, a); }, ms); };
  }
  function imgPath(name, thumb) {
    return 'assets/img/work/' + (thumb ? 'thumb/' : '') + name + '.jpg';
  }
  function lines(arr) {
    return (arr || []).map(function (l) {
      return '<span class="line"><i>' + accent(l) + '</i></span>';
    }).join('');
  }
  function byId(id) {
    return (S.work || []).filter(function (p) { return p.id === id; })[0];
  }

  /* ============================================================
     SMOOTH SCROLL
     ============================================================ */
  function initScroll() {
    if (REDUCED || !window.Lenis || !HAS_GSAP) return;
    var lenis = P.lenis = new window.Lenis({
      duration: 1.15,
      easing: function (t) { return Math.min(1, 1.001 - Math.pow(2, -10 * t)); },
      smoothWheel: true,
      syncTouch: false,
      touchMultiplier: 1.6,
      autoRaf: false
    });
    GS.ticker.add(function (time) { lenis.raf(time * 1000); });
    /* NOT lagSmoothing(0), which is the usual Lenis pairing. Disabling it
       lets GSAP apply the full elapsed time on the first frame after a
       stall or a throttled tab, so any tween started then completes
       instantly. The defaults clamp a frame longer than 500ms to 33ms. */
    GS.ticker.lagSmoothing(500, 33);
    lenis.on('scroll', ST.update);
  }
  function goTo(target, offset) {
    if (P.lenis) P.lenis.scrollTo(target, { offset: offset || -70, duration: 1.4 });
    else {
      var n = typeof target === 'string' ? $(target) : target;
      if (n) window.scrollTo({ top: n.getBoundingClientRect().top + window.pageYOffset + (offset || -70), behavior: REDUCED ? 'auto' : 'smooth' });
      else window.scrollTo({ top: 0, behavior: REDUCED ? 'auto' : 'smooth' });
    }
  }

  function toast(msg) {
    var t = $('#toast');
    t.textContent = msg; t.classList.add('is-on');
    clearTimeout(t._t); t._t = setTimeout(function () { t.classList.remove('is-on'); }, 1800);
  }

  /* one shared object; each section file adds itself to it */
  var P = window.PH = {
    S: S, GS: GS, ST: ST, HAS_GSAP: HAS_GSAP,
    REDUCED: REDUCED, FINE: FINE, ANIM: ANIM,
    $: $, $$: $$, el: el, esc: esc, accent: accent, debounce: debounce,
    imgPath: imgPath, lines: lines, byId: byId,
    goTo: goTo, toast: toast,
    lenis: null,
    core: { initScroll: initScroll }
  };
})();
