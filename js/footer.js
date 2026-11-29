/* ============================================================
   06 · FOOTER
   Footer links and contact details, from content.js → footer + meta.
   ============================================================ */
(function () {
  'use strict';

  var P = window.PH;
  var S = P.S, GS = P.GS, ST = P.ST, HAS_GSAP = P.HAS_GSAP;
  var REDUCED = P.REDUCED, FINE = P.FINE, ANIM = P.ANIM;
  var $ = P.$, $$ = P.$$, el = P.el, esc = P.esc, debounce = P.debounce;
  var imgPath = P.imgPath, lines = P.lines, byId = P.byId;

  function renderFooter() {
    var f = S.footer || {}, m = S.meta || {};
    $('[data-foot-nav]').innerHTML = (f.nav || []).map(function (l) {
      return '<a href="' + esc(l.href) + '">' + esc(l.label) + '</a>';
    }).join('');
    $('[data-foot-contact]').innerHTML =
      '<a href="mailto:' + esc(m.email) + '">' + esc(m.email) + '</a>' +
      (m.phone ? '<a href="tel:' + esc(m.phoneRaw) + '">' + esc(m.phone) + '</a>' : '') +
      '<a href="' + esc(m.linkedin) + '" target="_blank" rel="noopener">LinkedIn</a>' +
      '<a href="' + esc(m.resume) + '" target="_blank" rel="noopener">Resume</a>';
    $('[data-foot-legal]').textContent = f.legal || '';
    $('[data-foot-note]').textContent = f.note || '';
  }

  P.footer = { render: renderFooter };
})();
