/* ============================================================
   02b · MY EXPERTISE
   Four tall cards from content.js → capabilities, one per category.
   Sits inside About, after the story chapters.
   ============================================================ */
(function () {
  'use strict';

  var P = window.PH;
  var S = P.S, GS = P.GS, ANIM = P.ANIM;
  var $ = P.$, $$ = P.$$, esc = P.esc;

  /* ============================================================
     RENDER
     ============================================================ */
  function renderCaps() {
    var c = S.capabilities || {}, wrap = $('[data-cap]');
    if (!wrap) return;
    var groups = c.groups || [];
    if (!groups.length) { wrap.remove(); return; }

    $('[data-cap-h]').textContent = c.headline || '';
    $('[data-cap-list]').innerHTML = groups.map(function (g, i) {
      /* big number, then title, then list: three rows shared by all four cards */
      return '<li class="cap__card">' +
        '<span class="cap__n" aria-hidden="true">' + (i < 9 ? '0' : '') + (i + 1) + '</span>' +
        '<h3 class="cap__t">' + (g.icon ? '<span class="cap__ico" aria-hidden="true">' + esc(g.icon) + '</span>' : '') + esc(g.title) + '</h3>' +
        /* tools as small tags, then the skills one per line */
        '<div class="cap__body">' + ((g.tools || []).length ? '<p class="cap__tools" aria-label="Tools">' + g.tools.map(function (t) { return '<span>' + esc(t) + '</span>'; }).join('') + '</p>' : '') +
        '<ul class="cap__items">' + (g.items || []).map(function (t) { return '<li>' + esc(t) + '</li>'; }).join('') + '</ul></div>' +
      '</li>';
    }).join('');
  }

  /* ---------- scroll sequence ----------
     The block holds still in the middle of the screen while the visitor
     scrolls. The first card is in place; each card after it rises from
     below into the row, a little behind the one before, so they climb
     in like a staircase until all four line up. Scrubbed, so they move
     only as the page scrolls and reverse on the way back up. Phones,
     short screens and reduced motion get the cards already in place. */
  function animCaps() {
    if (!ANIM || !GS.matchMedia) return;
    var wrap = $('[data-cap]'), cards = $$('.cap__card');
    if (!wrap || cards.length < 2) return;

    GS.matchMedia().add('(min-width:768px) and (min-height:600px)', function () {
      var tl = GS.timeline({
        scrollTrigger: {
          trigger: wrap, start: 'center center', pin: true, scrub: .6,
          end: function () { return '+=' + Math.round((cards.length - 1) * window.innerHeight * .6); },
          invalidateOnRefresh: true, refreshPriority: 1
        }
      });
      /* fromTo, not from: a resize re-measures the start, and each end
         must stay "in its place in the row" whatever state it was in */
      cards.slice(1).forEach(function (card, i) {
        tl.fromTo(card,
          { y: function () { return window.innerHeight * .6; } },
          { y: 0, duration: 1, ease: 'power2.out' }, i * .7);
      });
      /* a short hold with all four lined up before the page moves on */
      tl.to({}, { duration: .35 });
    });
  }

  P.capabilities = { render: renderCaps, anim: animCaps };
})();
