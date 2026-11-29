/* ============================================================
   01 · HERO — My ABC of Marketing
   Fills in the landing page from content.js → hero.
   ============================================================ */
(function () {
  'use strict';

  var P = window.PH;
  var S = P.S, GS = P.GS, ST = P.ST, HAS_GSAP = P.HAS_GSAP;
  var REDUCED = P.REDUCED, FINE = P.FINE, ANIM = P.ANIM;
  var $ = P.$, $$ = P.$$, el = P.el, esc = P.esc, debounce = P.debounce;
  var imgPath = P.imgPath, lines = P.lines, byId = P.byId;

  /* ============================================================
     RENDER — HERO
     ============================================================ */
  function renderHero() {
    var h = S.hero || {};
    $('[data-hero-name]').textContent = h.name || '';
    $('[data-hero-role]').textContent = h.roleLine || '';
    /* the headline renders only when filled in */
    var h1 = $('[data-hero-h1]');
    if ((h.headline || []).length) h1.innerHTML = lines(h.headline); else h1.remove();
    /* the phrases listed in `highlight` get a soft marker stroke */
    var subHTML = esc(h.sub || '');
    (h.highlight || []).forEach(function (w) {
      if (w) subHTML = subHTML.replace(esc(w), '<mark>' + esc(w) + '</mark>');
    });
    $('[data-hero-sub]').innerHTML = subHTML;

    /* label on top, number underneath: counts up from 0 once in view */
    var ctr = $('[data-hero-counters]');
    if ((h.counters || []).length) ctr.innerHTML = h.counters.map(function (c) {
      return '<li class="counter">' +
        '<div class="counter__l">' + esc(c.label) + '</div>' +
        '<div class="counter__v" data-v="' + c.value + '" data-suf="' + esc(c.suffix || '') + '">' +
          (REDUCED ? c.value + esc(c.suffix || '') : '0' + esc(c.suffix || '')) +
        '</div>' +
      '</li>';
    }).join('');
    else ctr.remove();
    $('[data-hero-bottom]').textContent = h.bottomLine || '';
    $('[data-hero-ctas]').innerHTML =
      '<a class="btn btn--primary" href="' + esc(h.ctaPrimary.href) + '" data-cursor="link"><span>' + esc(h.ctaPrimary.label) + '</span><i>&rarr;</i></a>' +
      '<a class="btn btn--ghost" href="' + esc(h.ctaSecondary.href) + '" data-cursor="link"><span>' + esc(h.ctaSecondary.label) + '</span><i>&rarr;</i></a>';

    var cap = $('[data-hero-caption]');
    if (h.photoCaption && h.photoCaption.trim()) cap.textContent = h.photoCaption; else cap.remove();

    /* photo, or a placeholder until one is supplied */
    var frame = $('.hero__frame');
    if (h.photo && h.photo.trim()) {
      var img = $('[data-hero-photo]');
      img.src = h.photo;
      img.alt = h.photoAlt || '';
    } else {
      frame.classList.add('is-empty');
      frame.innerHTML =
        '<div class="hero__ph">' +
          '<svg viewBox="0 0 24 24" fill="none" aria-hidden="true">' +
            '<rect x="3" y="4" width="18" height="16" rx="3" stroke="currentColor" stroke-width="1.4"/>' +
            '<circle cx="9" cy="10" r="2" stroke="currentColor" stroke-width="1.4"/>' +
            '<path d="M4.5 18.5 9 14l3.5 3L16 13.5l3.5 3.5" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round"/>' +
          '</svg>' +
          '<span>// add your photo</span>' +
          '<small>Drop a JPG or PNG into assets/img/ and set <b>hero.photo</b> in content.js</small>' +
        '</div>';
    }
  }

  /* Counts up on its own rAF loop rather than through GSAP, so the
     numbers animate regardless of ticker state. Driven by
     IntersectionObserver so it also works if GSAP never loads. */
  function countUp(node, target, suffix, duration, delay) {
    var began = null;
    function step(ts) {
      if (began === null) began = ts;
      var t = (ts - began - delay) / duration;
      if (t < 0) { requestAnimationFrame(step); return; }
      if (t > 1) t = 1;
      var eased = 1 - Math.pow(1 - t, 3);
      node.textContent = Math.round(target * eased) + suffix;
      if (t < 1) requestAnimationFrame(step);
    }
    requestAnimationFrame(step);
  }

  function initCounters() {
    var nodes = $$('[data-hero-counters] .counter__v');
    if (!nodes.length) return;
    if (REDUCED || !('IntersectionObserver' in window)) {
      nodes.forEach(function (n) {
        n.textContent = (n.getAttribute('data-v') || '') + (n.getAttribute('data-suf') || '');
      });
      return;
    }
    var t0 = performance.now();
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (!en.isIntersecting) return;
        var n = en.target, i = nodes.indexOf(n);
        io.unobserve(n);
        /* on first load, wait for the preloader and the intro to settle */
        var wait = Math.max(0, 1300 - (performance.now() - t0));
        countUp(n, parseFloat(n.getAttribute('data-v')) || 0,
                n.getAttribute('data-suf') || '', 900, wait + i * 60);
      });
      /* fires as the number crosses into view rather than when it is
         already well up the screen, so the whole count is still running
         while the visitor is looking at it */
    }, { threshold: 0, rootMargin: '0px 0px -12% 0px' });
    nodes.forEach(function (n) { io.observe(n); });
  }

  function animHero() {
    if (!ANIM) return;
    var h1 = $('[data-hero-h1]');
    /* Opacity + a small offset, not a clip mask. A mask needs
       overflow:hidden, which permanently crops descenders. */
    var tl = GS.timeline({ delay: .15 });
    tl.from(['[data-hero-name]', '[data-hero-role]'], { opacity: 0, y: 14, duration: .7, ease: 'power3.out', stagger: .07 });
    if (h1) tl.from($$('.line', h1), { opacity: 0, y: 26, duration: 1, ease: 'expo.out', stagger: .12 }, '-=.35');
    tl
      .from(['[data-hero-sub]', '[data-hero-counters]', '[data-hero-ctas]', '[data-hero-bottom]'],
            { opacity: 0, y: 18, duration: .8, ease: 'power3.out', stagger: .08 }, '-=.7');
    tl.from('.hero__frame', { opacity: 0, y: 34, duration: 1, ease: 'expo.out' }, .35);

    GS.to('.hero__in', {
      y: -70, opacity: 0, ease: 'none',
      scrollTrigger: { trigger: '.hero', start: 'top top', end: '60% top', scrub: true }
    });
    GS.to('.hero__bloom', { scale: 1.04, duration: 8, ease: 'sine.inOut', repeat: -1, yoyo: true });
  }

  P.hero = { render: renderHero, initCounters: initCounters, anim: animHero };
})();
