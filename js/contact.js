/* ============================================================
   05 · CONTACT — Let’s talk
   The closing call to action, from content.js → cta + meta.
   ============================================================ */
(function () {
  'use strict';

  var P = window.PH;
  var S = P.S, GS = P.GS, ST = P.ST, HAS_GSAP = P.HAS_GSAP;
  var REDUCED = P.REDUCED, FINE = P.FINE, ANIM = P.ANIM;
  var $ = P.$, $$ = P.$$, el = P.el, esc = P.esc, debounce = P.debounce;
  var imgPath = P.imgPath, lines = P.lines, byId = P.byId;

  /* ============================================================
     RENDER — CTA + FOOTER
     ============================================================ */
  function renderCTA() {
    var c = S.cta || {}, m = S.meta || {}, l = c.links || {};
    $('[data-cta-eyebrow]').textContent = c.eyebrow || '';
    $('[data-cta-h2]').innerHTML = lines(c.headline);
    /* email and phone, large; LinkedIn and the resume as written links */
    $('[data-cta-reach]').innerHTML =
      '<a class="cta__big" href="mailto:' + esc(m.email) + '?subject=Hello%20Priya" data-cursor="link">' + esc(m.email) + '</a>' +
      (m.phone ? '<a class="cta__big" href="tel:' + esc(m.phoneRaw) + '" data-cursor="link">' + esc(m.phone) + '</a>' : '');
    $('[data-cta-links]').innerHTML =
      '<a href="' + esc(m.linkedin) + '" target="_blank" rel="noopener" data-cursor="link">' + esc(l.linkedin || 'LinkedIn') + ' <i aria-hidden="true">&nearr;</i></a>' +
      '<a href="' + esc(m.resume) + '" target="_blank" rel="noopener" data-cursor="link">' + esc(l.resume || 'Download Resume') + ' <i aria-hidden="true">&darr;</i></a>';
    $('[data-cta-quirk]').textContent = c.quirkyLine || '';
  }

  function animSection() {
    if (!ANIM) return;

    GS.from($$('.line', $('[data-cta-h2]')), {
      opacity: 0, y: 24, duration: .9, ease: 'expo.out', stagger: .1,
      scrollTrigger: { trigger: '[data-cta-h2]', start: 'top 82%' }
    });
    GS.from('.cta__bloom', { scale: .9, opacity: .4, duration: 1.2, ease: 'expo.out',
      scrollTrigger: { trigger: '.cta', start: 'top 80%' } });
  }

  P.contact = { render: renderCTA, anim: animSection };
})();
