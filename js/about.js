/* ============================================================
   02 · ABOUT — A Little About Me
   Story chapters, certifications and brand ticker from
   content.js → about. The counters now live in the hero.
   ============================================================ */
(function () {
  'use strict';

  var P = window.PH;
  var S = P.S, GS = P.GS, ST = P.ST, HAS_GSAP = P.HAS_GSAP;
  var REDUCED = P.REDUCED, FINE = P.FINE, ANIM = P.ANIM;
  var $ = P.$, $$ = P.$$, el = P.el, esc = P.esc, debounce = P.debounce;
  var imgPath = P.imgPath, lines = P.lines, byId = P.byId;

  /* ?preview on the address shows empty certification slots */
  /* ?preview shows drafts and empty slots: on this Mac (or the home
     Wi-Fi) only, never on the live website */
  var PREVIEW = /[?&]preview\b/.test(location.search) &&
    /^(localhost|127\.0\.0\.1|\[::1\]|192\.168\.\d+\.\d+)$/.test(location.hostname);

  /* ============================================================
     RENDER — ABOUT
     ============================================================ */
  function renderAbout() {
    var a = S.about || {};

    /* eyebrow and intro render only when filled in */
    var eb = $('[data-ab-eyebrow]');
    if (a.eyebrow && a.eyebrow.trim()) eb.textContent = a.eyebrow; else eb.remove();

    $('[data-ab-headline]').textContent = a.headline || '';

    var sub = $('[data-ab-sub]');
    if (a.subline && a.subline.trim()) sub.textContent = a.subline; else sub.remove();

    renderRoadmap(a.roadmap || {});

    var intro = $('[data-ab-intro]');
    var paras = Array.isArray(a.intro) ? a.intro : (a.intro ? [a.intro] : []);
    paras = paras.filter(function (p) { return p && p.trim(); });
    if (paras.length) intro.innerHTML = paras.map(function (p) { return '<p>' + esc(p) + '</p>'; }).join('');
    else intro.remove();

    renderCerts(a);
    /* with nothing left beside the story, the empty block goes too,
       so it leaves no gap above the ticker */
    var side = $('.about__side');
    if (side && !side.children.length) $('.about__grid').remove();
    renderTicker(a.ticker || {});
  }

  /* ---------- certifications ----------
     A filled entry shows to everyone. An empty one is a placeholder
     card, shown only in preview mode; with nothing to show, the block
     is removed. */
  function renderCerts(a) {
    var wrap = $('[data-ab-certs]');
    if (!wrap) return;
    var certs = (a.certifications || []).map(function (c, i) { return { c: c || {}, n: i + 1 }; })
      .filter(function (x) { return (x.c.name && x.c.name.trim()) || PREVIEW; });
    if (!certs.length) { wrap.remove(); return; }

    wrap.innerHTML = '<h3 class="certs__t">' + esc(a.certificationsTitle || 'Certifications') + '</h3>' +
      '<ul class="certs__list">' + certs.map(function (x) {
        var c = x.c;
        if (c.name && c.name.trim()) {
          var by = [c.issuer, c.kind, c.date].filter(function (t) { return t && t.trim(); }).map(esc).join(' \u00B7 ');
          /* verify: the issuer's own verification page, opened in a new tab */
          return '<li class="cert"><b>' + esc(c.name) + '</b>' + (by ? '<span>' + by + '</span>' : '') +
            (c.verify ? '<a class="cert__v" href="' + esc(c.verify) + '" target="_blank" rel="noopener">Verify <i aria-hidden="true">&nearr;</i></a>' : '') + '</li>';
        }
        return '<li class="cert cert--empty"><i>Certification ' + x.n + '</i><b>Name to be added</b><span>Issuer \u00B7 Date</span></li>';
      }).join('') + '</ul>';
  }

  /* ---------- career roadmap ----------
     Desktop: stops sit on a curving road, alternating below and above
     it, with each bridge line on the road between two stops. Every
     position is worked out from a 1000 × 560 drawing, so any number
     of stops spreads evenly. Narrow screens get the same content as a
     top-to-bottom list (switched in about.css). */
  /* RM_PAD 120 with stages 24% wide: chapter 01 starts at the left margin
     and the last chapter ends at the right one */
  var RM_W = 1000, RM_H = 560, RM_LOW = 350, RM_HIGH = 190, RM_PAD = 120;

  /* one short line per sentence, so a chapter reads as quick lines
     rather than a block; the wording itself is unchanged */
  function sentences(t) {
    return String(t || '').split(/(?<=[.!?])\s+(?=[A-Z0-9\u2018\u201C])/).map(function (x) {
      return '<span>' + esc(x) + '</span>';
    }).join(' ');
  }

  function renderRoadmap(r) {
    var wrap = $('[data-roadmap]');
    var stops = r.stops || [], bridges = r.bridges || [];
    if (!stops.length) { wrap.remove(); return; }

    var n = stops.length;
    var xs = stops.map(function (s, i) { return n === 1 ? RM_W / 2 : RM_PAD + i * (RM_W - 2 * RM_PAD) / (n - 1); });
    var ys = stops.map(function (s, i) { return i % 2 ? RM_HIGH : RM_LOW; });
    function at(x, y) { return 'left:' + (x / RM_W * 100) + '%;top:' + (y / RM_H * 100) + '%'; }

    var d = 'M' + xs[0] + ' ' + ys[0];
    for (var i = 1; i < n; i++) {
      var h = (xs[i] - xs[i - 1]) / 2;
      d += ' C' + (xs[i - 1] + h) + ' ' + ys[i - 1] + ',' + (xs[i] - h) + ' ' + ys[i] + ',' + xs[i] + ' ' + ys[i];
    }
    /* the road trails off past the last stop: the story isn't finished */
    var lx = xs[n - 1], ly = ys[n - 1], dir = ly === RM_HIGH ? 1 : -1;
    var tail = 'M' + lx + ' ' + ly + ' C' + (lx + 40) + ' ' + ly + ',' + (lx + 65) + ' ' + (ly + dir * 32) + ',' + (lx + 100) + ' ' + (ly + dir * 68);

    function marker(s) { return s.marker === 'pitch' ? ' rm-stop--pitch' : s.marker === 'now' ? ' rm-stop--now' : ''; }
    function eyebrow(s) {
      return '<span class="rm-eb">' + (s.emoji ? '<span class="rm-emo" aria-hidden="true">' + s.emoji + '</span>' : '') + esc(s.label) + '</span>';
    }

    var route = '<div class="rm-route" role="group" aria-label="Career roadmap">' +
      '<svg viewBox="0 0 ' + RM_W + ' ' + RM_H + '" preserveAspectRatio="none" aria-hidden="true">' +
        '<path class="rm-road" d="' + d + '"/><path class="rm-road-next" d="' + tail + '"/></svg>';
    stops.forEach(function (s, i) {
      route += '<button type="button" class="rm-stop' + marker(s) + '" style="' + at(xs[i], ys[i]) + '" data-i="' + i + '" aria-label="' + esc(s.label + ': ' + s.title) + '"></button>' +
        '<div class="rm-stage ' + (i % 2 ? 'up' : 'down') + '" style="' + at(xs[i], ys[i]) + '" data-i="' + i + '">' +
          eyebrow(s) + '<h3>' + esc(s.title) + '</h3><p>' + sentences(s.text) + '</p></div>';
      if (i < n - 1 && bridges[i]) {
        route += '<p class="rm-bridge" style="' + at((xs[i] + xs[i + 1]) / 2, (ys[i] + ys[i + 1]) / 2) + '">' + esc(bridges[i]) + '</p>';
      }
    });
    route += '</div>';

    var list = '<ol class="rm-list">' + stops.map(function (s, i) {
      var cls = s.marker === 'pitch' ? ' pitch' : s.marker === 'now' ? ' now' : '';
      return '<li class="rm-item' + cls + '">' + eyebrow(s) + '<h3>' + esc(s.title) + '</h3><p>' + sentences(s.text) + '</p></li>' +
        (i < n - 1 && bridges[i] ? '<li class="rm-vbridge" aria-hidden="true">' + esc(bridges[i]) + '</li>' : '');
    }).join('') + '</ol>';

    wrap.innerHTML = route + list;
    initRoadmapFocus($('.rm-route', wrap));
  }

  /* hover a stop or its text (or tab to it) to bring that stage forward */
  function initRoadmapFocus(route) {
    if (!route) return;
    var stops = $$('.rm-stop', route), stages = $$('.rm-stage', route);
    function on(i) {
      route.classList.add('is-focus');
      stages.forEach(function (e) { e.classList.toggle('on', +e.getAttribute('data-i') === i); });
      stops.forEach(function (e) { e.classList.toggle('on', +e.getAttribute('data-i') === i); });
    }
    function off() {
      route.classList.remove('is-focus');
      stages.concat(stops).forEach(function (e) { e.classList.remove('on'); });
    }
    stops.concat(stages).forEach(function (e) {
      var i = +e.getAttribute('data-i');
      e.addEventListener('mouseenter', function () { on(i); });
      e.addEventListener('mouseleave', off);
      e.addEventListener('focus', function () { on(i); });
      e.addEventListener('blur', off);
    });
  }

  /* ---------- brand ticker ----------
     Two identical sets sit side by side and the track slides exactly one
     set width, so the loop has no jump and no gap. The duration is
     derived from the measured width, which keeps the speed constant in
     px/sec no matter how long the brand list or how wide the screen. */
  function renderTicker(t) {
    var wrap = $('[data-ticker]');
    if (!wrap) return;
    var brands = t.brands || [];
    if (!brands.length) { wrap.closest('.ticker').remove(); return; }

    var set = brands.map(function (b) { return '<span>' + esc(b) + '</span>'; }).join('');
    wrap.innerHTML =
      '<div class="ticker__set">' + set + '</div>' +
      '<div class="ticker__set" aria-hidden="true">' + set + '</div>';

    var speed = t.speed || 45;
    function size() {
      var one = $('.ticker__set', wrap);
      if (!one) return;
      var w = one.offsetWidth;
      if (!w) return;
      wrap.style.setProperty('--tick-dur', (w / speed).toFixed(1) + 's');
    }
    size();
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(size);
    window.addEventListener('resize', debounce(size, 200));
  }

  P.about = { render: renderAbout };
})();
