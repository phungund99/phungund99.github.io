/* HOME PAGE (index.html): builds the page from content.js, so every word,
   number, image and link is edited there. Project tiles open the project
   pages in work.html. */
(function () {
  'use strict';
  var S = window.SITE, m = S.meta, h = S.hero, A = S.about;
  var REDUCED = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function slug(s) { return String(s || '').toLowerCase().replace(/&/g, 'and').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, ''); }
  function img(n) { return 'assets/img/work/' + n + '.jpg'; }
  function lines(t) { return String(t).split(/(?<=[.!?])\s+(?=[A-Z0-9‘“])/).map(function (x) { return '<span>' + esc(x) + '</span>'; }).join(''); }
  function plural(n, a, b) { return n + ' ' + (n === 1 ? a : b); }

  /* ---------- the introduction, one span per word, highlights kept ---------- */
  function wordsHTML(text, marks) {
    var segs = [{ t: text, mk: false }];
    (marks || []).forEach(function (p) {
      var out = [];
      segs.forEach(function (s) {
        var i = s.mk ? -1 : s.t.indexOf(p);
        if (i < 0) { out.push(s); return; }
        out.push({ t: s.t.slice(0, i), mk: false }, { t: p, mk: true }, { t: s.t.slice(i + p.length), mk: false });
      });
      segs = out;
    });
    return segs.map(function (s) {
      var w = s.t.split(/(\s+)/).map(function (x) { return /^\s+$/.test(x) || !x ? x : '<span class="w">' + esc(x) + '</span>'; }).join('');
      return s.mk ? '<mark>' + w + '</mark>' : w;
    }).join('');
  }

  /* ---------- work: the same groups as the real site ---------- */
  var cats = S.showcase.categories;

  /* ---------- certificates: the fifth Explore My Work section ----------
     From content.js → showcase.certificates. An empty field shows as a
     clearly labelled placeholder until it is filled in. */
  function certCardsHTML(list) {
    return '<div class="certgrid">' + (list || []).map(function (c, i) {
      /* text-only card: the certificate title only ('Tool - what it
         covers'). Issuer, date and verification link stay in content.js.
         Clicking the card opens the certificate, enlarged, on the same page. */
      var name = c.title || c.name || 'Certificate ' + (i + 1) + ': name to be added';
      return '<article class="certc certc--text' + (c.title || c.name ? '' : ' is-ph') + '"' + (c.image ? ' data-cert="' + i + '" role="button" tabindex="0" aria-label="View the certificate: ' + esc(c.name || name) + '"' : '') + '>' +
        '<strong class="certc__name">' + esc(name) + '</strong>' +
        '</article>';
    }).join('') + '</div>';
  }
  /* Research Work (direct): the study's overview, shown as soon as the
     row opens. Drawn from the project's story in content.js. */
  function overviewHTML(p) {
    var st = p.story || {}, tags = function (l, cls) { return '<p class="ov__tags' + (cls ? ' ' + cls : '') + '">' + (l || []).map(function (t) { return '<span>' + esc(t) + '</span>'; }).join('') + '</p>'; };
    var role = (st.brief || []).filter(function (b) { return /role/i.test(b.label); })[0];
    return '<div class="ov"><div class="ov__main">' +
      '<h3 class="ov__title">' + esc(p.title) + '</h3>' +
      (role ? '<p class="ov__role">' + esc(role.text) + '</p>' : '') +
      (st.lead ? '<p class="ov__lead">' + esc(st.lead) + '</p>' : '') +
      ((st.did || []).length ? '<h4 class="ov__h">' + esc(st.didLabel || 'My contribution') + '</h4><ul class="ov__list">' + st.did.map(function (t) { return '<li>' + esc(t) + '</li>'; }).join('') + '</ul>' : '') +
      '<div class="ov__kit">' +
        ((st.tools || []).length ? '<div><h4 class="ov__h">Tools</h4>' + tags(st.tools, 'is-tools') + '</div>' : '') +
        ((st.methods || []).length ? '<div><h4 class="ov__h">Expertise</h4>' + tags(st.methods) + '</div>' : '') +
      '</div></div></div>';
  }
  function itemsFor(c) {
    if (c.direct) { var dp = S.work.filter(function (p) { return p.category === c.id && !p.draft; }); return { total: dp.length, overview: dp[0], items: [] }; }
    if (c.type === 'certificates') { var cl = S.showcase.certificates || []; return { total: cl.length, certs: cl, items: [] }; }
    var ps = S.work.filter(function (p) { return p.category === c.id && !p.draft; });
    if (c.groupBy === 'brand') {
      var by = {}, out = [];
      ps.forEach(function (p) {
        var k = slug(p.brand || p.client || p.title);
        if (!by[k]) { by[k] = { name: p.brand || p.client, sub: p.industry || '', agency: p.agency || '', n: 0, cover: null, href: 'work.html#work/client/' + k }; out.push(by[k]); }
        by[k].n++;
        if (!by[k].cover && p.images && p.images.length) by[k].cover = img(p.images[0]);
      });
      out.forEach(function (g) { if (!g.cover && /solgrid/i.test(g.name)) g.cover = 'assets/work/solgrid/01-why-choose-solgrid.webp'; });
      return { total: ps.length, items: out.map(function (g) {
        return { name: g.name, sub: g.sub + (g.agency ? ' · via ' + g.agency : ''), cover: g.cover, foot: plural(g.n, 'project', 'projects'), href: g.href };
      }) };
    }
    return { total: ps.length, items: ps.map(function (p) {
      var sub = String(p.client || '').replace(/\s*—\s*spec$/i, '');
      var bare = c.id === 'analytics';
      return { name: (bare && p.tileTitle) || p.title, sub: bare ? '' : /^spec$/i.test(sub) || !sub ? (p.industry || '') : sub,
        cover: p.images && p.images.length ? img(p.images[0]) : null,
        foot: bare ? '' : p.descriptor || p.context || '', bare: bare, href: 'work.html#work/' + c.id + '/' + p.id };
    }) };
  }

  var stops = A.roadmap.stops, bridges = A.roadmap.bridges || [];
  var brands = A.ticker.brands;
  /* every other name in the accent colour (solid, never outlined) */
  var tickHTML = brands.map(function (b, i) { return '<span' + (i % 2 ? ' class="o"' : '') + '>' + esc(b) + '</span><span class="dot">✦</span>'; }).join('');

  var html =
  /* 1 · landing */
  '<section class="hero" id="home"><div class="hero__panel"><div class="hero__glow"></div>' +
    '<div class="hero__l"><div class="rv">' +
      '<h1 class="hero__name">Priya<span>Hungund</span></h1>' +
      '<div class="hero__btns"><a class="btn btn--accent" href="#contact">' + esc(h.ctaPrimary.label) + ' <i>→</i></a>' +
      '<a class="btn btn--line" href="#work">' + esc(h.ctaSecondary.label) + ' <i>→</i></a></div>' +
      '</div>' +
      /* the four areas: a band of their own, spread across the width */
      '<ul class="hero__tags rv">' + h.roleLine.split(' · ').map(function (t, i) { return (i ? '<li class="dot" aria-hidden="true"></li>' : '') + '<li>' + esc(t) + '</li>'; }).join('') + '</ul>' +
      '<div class="stats">' + h.counters.map(function (c) {
        var v = c.countCertificates && (S.showcase.certificates || []).length ? S.showcase.certificates.length : c.value;
        return '<div class="stat"><strong>' + v + esc(c.suffix) + '</strong><small>' + esc(c.label) + '</small></div>';
      }).join('') + '</div></div>' +
    '<div class="hero__r rv"><div class="hero__ph"><img src="' + esc(h.photo) + '" alt="' + esc(h.photoAlt) + '">' +
      '<div class="hero__badge"><b>Now</b>MS Business Analytics, WPI</div></div></div>' +
  '</div></section>' +

  /* 2 · introduction, lighting up word by word */
  '<section class="say" id="intro"><div class="say__in">' +
    ((h.principles || []).length ? '<aside class="tenets" aria-label="' + esc(h.principlesLabel || 'How I work') + '"><p class="tenets__k">' + esc(h.principlesLabel || 'How I work') + '</p><ol>' +
      h.principles.map(function (t, i) {
        return '<li class="tenet" data-tenet><span class="tenet__n">0' + (i + 1) + '</span><b>' + esc(t.title) + '</b><span class="tenet__l">' + esc(t.line) + '</span></li>'; }).join('') +
    '</ol></aside>' : '') +
    '<div class="say__text">' +
    '<p data-words>' + wordsHTML(h.sub, h.highlight) + '</p></div>' +
    /* the nudge onward comes last: after the three tenets, before About */
    '<p class="say__line">' + esc(h.bottomLine) + '</p></div></section>' +

  /* 3 · a little about me: the road */
  '<section class="about" id="about"><div class="about__head rv"><h2 class="h2">' + esc(A.headline) + '</h2><p>' + esc(A.subline) + '</p></div>' +
    '<div class="roadmap" data-roadmap></div></section>' +

  /* 4 · my expertise: number, then title, then list */
  '<section class="exp" id="expertise"><div class="exp__stick"><div class="rv"><h2 class="h2">' + esc(S.capabilities.headline) + '</h2></div>' +
    '<div class="exp__grid">' + S.capabilities.groups.map(function (g, i) {
      return '<div class="slot"><article class="card"><span class="card__no">0' + (i + 1) + '</span>' +
        '<h3>' + (g.icon ? '<span aria-hidden="true">' + g.icon + '</span>' : '') + esc(g.title) + '</h3>' +
        /* tools and skills together, one box per line, shortest first */
        '<ul class="card__list">' + (g.tools || []).concat(g.items || []).sort(function (a, b) { return a.length - b.length || a.localeCompare(b); })
          .map(function (t) { return '<li>' + esc(t) + '</li>'; }).join('') + '</ul></article></div>';
    }).join('') + '</div></div></section>' +

  /* 5 · brand ticker */
  '<div class="band" aria-label="Brands and organisations I have worked with"><div class="band__track">' + tickHTML + tickHTML + '</div></div>' +

  /* 6 · explore my work */
  '<section class="work" id="work"><div class="work__head rv"><div><h2 class="h2">' + esc(S.showcase.headline) + '</h2></div>' +
    '</div>' +
    '<div class="acc">' + cats.map(function (c, i) {
      var d = itemsFor(c);
      return '<div class="row" data-c="' + c.id + '"><button class="row__btn" type="button" aria-expanded="false" aria-controls="p-' + c.id + '">' +
        '<span class="row__no">0' + (i + 1) + '</span><span class="row__name">' + esc(c.label) + '<small>' + esc(c.desc) + '</small></span>' +
        '<span class="row__count">' + (d.total ? (d.certs ? plural(d.total, 'certificate', 'certificates') : plural(d.total, 'project', 'projects')) : 'Coming soon') + '</span><span class="row__ico" aria-hidden="true"></span></button>' +
        '<div class="row__panel" id="p-' + c.id + '" role="region">' + (d.certs ? certCardsHTML(d.certs) : d.overview ? overviewHTML(d.overview) : d.items.length ? '<div class="tiles">' + d.items.map(function (x) {
          return '<a class="tile" href="' + esc(x.href) + '"><div class="tile__img">' +
            (x.cover ? '<img src="' + esc(x.cover) + '" alt="" loading="lazy">' : '<b>' + esc(x.name) + '</b>') +
            (x.bare ? '' : '<span class="tile__pill">' + esc(c.label) + '</span>') + '</div>' +
            /* Analytics & Projects: the name alone (it already fills the card) */
            (x.bare && !x.cover ? '' : '<div class="tile__body"><strong>' + esc(x.name) + '</strong>' +
            (x.bare ? '' : '<span>' + esc(x.sub) + '</span><i>' + esc(x.foot) + ' ↗</i>') + '</div>') + '</a>';
        }).join('') + '</div>' : '<p class="empty">New work is on its way.</p>') + '</div></div>';
    }).join('') + '</div></section>' +

  /* 7 · contact */
  '<section class="cta" id="contact"><div class="cta__panel rv">' +
    '<h2>' + esc(S.cta.headline[0]) + '<span>' + esc(S.cta.headline[1].replace(/[{}]/g, '')) + '</span></h2>' +
    '<a class="cta__mail" href="mailto:' + esc(m.email) + '">' + esc(m.email) + '</a>' +
    '<div class="cta__links">' + (m.phone ? '<a href="tel:' + esc(m.phoneRaw) + '">' + esc(m.phone) + '</a>' : '') + '<a href="' + esc(m.linkedin) + '" target="_blank" rel="noopener">LinkedIn ↗</a>' +
      '<a href="' + esc(m.resume) + '" target="_blank" rel="noopener">Download Resume ↓</a></div>' +
    '<p class="cta__quip">' + esc(S.cta.quirkyLine) + '</p></div></section>' +

  /* 8 · footer */
  '<footer class="foot"><div><b>' + esc(m.name) + '</b></div>' +
    '<nav>' + S.footer.nav.map(function (l) { return '<a href="' + ({ '#hero': '#home', '#connect': '#contact' }[l.href] || l.href) + '">' + esc(l.label) + '</a>'; }).join('') + '</nav>' +
    '<address><a href="mailto:' + esc(m.email) + '">' + esc(m.email) + '</a>' + (m.phone ? '<a href="tel:' + esc(m.phoneRaw) + '">' + esc(m.phone) + '</a>' : '') +
      '<a href="' + esc(m.linkedin) + '" target="_blank" rel="noopener">LinkedIn</a><a href="' + esc(m.resume) + '" target="_blank" rel="noopener">Resume</a></address>' +
    '<div class="foot__fine"><span>' + esc(S.footer.legal) + ' · ' + esc(S.footer.note) + '</span><a href="#home">Back to top ↑</a></div></footer>';

  document.getElementById('app').innerHTML = html;

  /* ---------- the road (the live site's drawing code) ---------- */
  (function () {
    var RM_W = 1000, RM_H = 560, RM_LOW = 350, RM_HIGH = 190, RM_PAD = 120;
    var wrap = document.querySelector('[data-roadmap]'), n = stops.length;
    var xs = stops.map(function (s, i) { return RM_PAD + i * (RM_W - 2 * RM_PAD) / (n - 1); });
    var ys = stops.map(function (s, i) { return i % 2 ? RM_HIGH : RM_LOW; });
    function at(x, y) { return 'left:' + (x / RM_W * 100) + '%;top:' + (y / RM_H * 100) + '%'; }
    var d = 'M' + xs[0] + ' ' + ys[0];
    for (var i = 1; i < n; i++) { var hh = (xs[i] - xs[i - 1]) / 2; d += ' C' + (xs[i - 1] + hh) + ' ' + ys[i - 1] + ',' + (xs[i] - hh) + ' ' + ys[i] + ',' + xs[i] + ' ' + ys[i]; }
    var lx = xs[n - 1], ly = ys[n - 1], dir = ly === RM_HIGH ? 1 : -1;
    var tail = 'M' + lx + ' ' + ly + ' C' + (lx + 40) + ' ' + ly + ',' + (lx + 65) + ' ' + (ly + dir * 32) + ',' + (lx + 100) + ' ' + (ly + dir * 68);
    function marker(s) { return s.marker === 'pitch' ? ' rm-stop--pitch' : s.marker === 'now' ? ' rm-stop--now' : ''; }
    function eyebrow(s) { return '<span class="rm-eb">' + (s.emoji ? '<span class="rm-emo" aria-hidden="true">' + s.emoji + '</span>' : '') + esc(s.label) + '</span>'; }
    var route = '<div class="rm-route" role="group" aria-label="Career roadmap"><svg viewBox="0 0 ' + RM_W + ' ' + RM_H + '" preserveAspectRatio="none" aria-hidden="true">' +
      '<path class="rm-road" d="' + d + '"/><path class="rm-road-next" d="' + tail + '"/></svg>';
    stops.forEach(function (s, i) {
      route += '<button type="button" class="rm-stop' + marker(s) + '" style="' + at(xs[i], ys[i]) + '" data-i="' + i + '" aria-label="' + esc(s.label + ': ' + s.title) + '"></button>' +
        '<div class="rm-stage ' + (i % 2 ? 'up' : 'down') + '" style="' + at(xs[i], ys[i]) + '" data-i="' + i + '">' + eyebrow(s) + '<h3>' + esc(s.title) + '</h3><p>' + (s.flow ? esc(s.text) : lines(s.text)) + '</p></div>';
      if (i < n - 1 && bridges[i]) route += '<p class="rm-bridge" style="' + at((xs[i] + xs[i + 1]) / 2, (ys[i] + ys[i + 1]) / 2) + '">' + esc(bridges[i]) + '</p>';
    });
    route += '</div>';
    var list = '<ol class="rm-list">' + stops.map(function (s, i) {
      var cls = s.marker === 'pitch' ? ' pitch' : s.marker === 'now' ? ' now' : '';
      return '<li class="rm-item' + cls + '">' + eyebrow(s) + '<h3>' + esc(s.title) + '</h3><p>' + (s.flow ? esc(s.text) : lines(s.text)) + '</p></li>' +
        (i < n - 1 && bridges[i] ? '<li class="rm-vbridge" aria-hidden="true">' + esc(bridges[i]) + '</li>' : '');
    }).join('') + '</ol>';
    wrap.innerHTML = route + list;
    /* hover or focus a chapter to bring it forward */
    var r = wrap.querySelector('.rm-route'), st = [].slice.call(r.querySelectorAll('.rm-stop')), sg = [].slice.call(r.querySelectorAll('.rm-stage'));
    function on(k) { r.classList.add('is-focus'); sg.concat(st).forEach(function (e) { e.classList.toggle('on', +e.getAttribute('data-i') === k); }); }
    function off() { r.classList.remove('is-focus'); sg.concat(st).forEach(function (e) { e.classList.remove('on'); }); }
    st.concat(sg).forEach(function (e) { var k = +e.getAttribute('data-i'); e.addEventListener('mouseenter', function () { on(k); }); e.addEventListener('mouseleave', off); e.addEventListener('focus', function () { on(k); }); e.addEventListener('blur', off); });
  })();

  /* ---------- explore my work: one row open at a time ---------- */
  function setRow(row, open) {
    var panel = row.querySelector('.row__panel'), btn = row.querySelector('.row__btn');
    row.classList.toggle('open', open);
    btn.setAttribute('aria-expanded', open ? 'true' : 'false');
    var tiles = [].slice.call(row.querySelectorAll('.tile'));
    if (open) {
      panel.style.height = panel.scrollHeight + 'px';
      tiles.forEach(function (t, i) { setTimeout(function () { t.classList.add('in'); }, REDUCED ? 0 : 90 + i * 45); });
      setTimeout(function () { if (row.classList.contains('open')) panel.style.height = 'auto'; }, REDUCED ? 0 : 420);
    } else {
      panel.style.height = panel.scrollHeight + 'px'; void panel.offsetHeight;
      panel.style.height = '0px';
      tiles.forEach(function (t) { t.classList.remove('in'); });
    }
  }
  document.querySelector('.acc').addEventListener('click', function (e) {
    var b = e.target.closest('.row__btn'); if (!b) return;
    var row = b.closest('.row'), was = row.classList.contains('open');
    [].forEach.call(document.querySelectorAll('.row.open'), function (r) { setRow(r, false); });
    if (!was) setRow(row, true);
  });
  /* expertise cards: equal list heights, so the four titles line up */
  function eqCards() {
    ['.card__list'].forEach(function (sel) {
      var els = [].slice.call(document.querySelectorAll('.exp ' + sel));
      els.forEach(function (e) { e.style.minHeight = ''; });
      var max = Math.max.apply(null, els.map(function (e) { return e.offsetHeight; }).concat(0));
      if (window.innerWidth > 767) els.forEach(function (e) { e.style.minHeight = max + 'px'; });
    });
  }
  eqCards();
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(eqCards);
  var eqT; window.addEventListener('resize', function () { clearTimeout(eqT); eqT = setTimeout(eqCards, 150); });


  /* ---------- reveal on scroll ---------- */
  var io = new IntersectionObserver(function (es) {
    es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } });
  }, { threshold: .15 });
  [].forEach.call(document.querySelectorAll('.rv, .stats'), function (el) { io.observe(el); });

  /* ---------- scroll-linked: words light up, the journey slides ---------- */
  var words = [].slice.call(document.querySelectorAll('[data-words] .w'));
  var tenets = [].slice.call(document.querySelectorAll('[data-tenet]'));
  var say = document.querySelector('.say'), exp = document.querySelector('.exp'), slots = [].slice.call(document.querySelectorAll('.exp .slot'));
  /* the expertise sequence holds on larger screens only (as on the live site) */
  var SEQ = !REDUCED && window.matchMedia('(min-width:768px) and (min-height:600px)').matches && slots.length > 1;
  if (SEQ) { exp.classList.add('is-seq'); exp.style.height = 'calc(100vh + ' + (slots.length - 1) * 60 + 'vh)'; }
  function clamp(x) { return Math.max(0, Math.min(1, x)); }
  function onScroll() {
    var vh = window.innerHeight;
    if (REDUCED) { words.concat(tenets).forEach(function (w) { w.classList.add('on'); }); return; }
    var r = say.getBoundingClientRect();
    var p = clamp((vh * .8 - r.top) / (r.height * .9));
    var n = Math.round(p * words.length);
    words.forEach(function (w, i) { w.classList.toggle('on', i < n); });
    /* the three tenets light up as the reading gets a third, two thirds and all the way through */
    tenets.forEach(function (t, k) { t.classList.toggle('on', p >= (k + 1) / (tenets.length + .4)); });
    if (SEQ) {
      /* card 1 is in place; each next card climbs in a little behind the one
         before (start 0.7 apart, 1 long, then a short hold), like a staircase */
      var e = exp.getBoundingClientRect();
      var q = clamp(-e.top / (e.height - vh)) * ((slots.length - 2) * .7 + 1 + .35);
      slots.forEach(function (s, k) {
        if (!k) return;
        var x = clamp(q - (k - 1) * .7), ease = 1 - (1 - x) * (1 - x);
        s.style.transform = 'translateY(' + ((1 - ease) * vh * .6) + 'px)';
      });
    }
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  window.addEventListener('resize', onScroll);
  onScroll();

  /* ---------- certificate preview: a same-page modal ----------
     Click a certificate to see it large. Close with the button, a click
     outside the certificate, or Escape. Page scrolling is restored on close. */
  (function () {
    var list = S.showcase.certificates || [];
    var modal = document.createElement('div');
    modal.className = 'cmodal'; modal.hidden = true;
    modal.setAttribute('role', 'dialog'); modal.setAttribute('aria-modal', 'true'); modal.setAttribute('aria-label', 'Certificate preview');
    modal.innerHTML = '<button type="button" class="cmodal__close">Close <span aria-hidden="true">&times;</span></button>' +
      '<figure class="cmodal__fig"><img class="cmodal__img" alt=""><figcaption class="cmodal__cap"></figcaption></figure>';
    document.body.appendChild(modal);
    var imgEl = modal.querySelector('.cmodal__img'), capEl = modal.querySelector('.cmodal__cap'), closeBtn = modal.querySelector('.cmodal__close'), opener = null;
    function open(i, from) {
      var c = list[i]; if (!c || !c.image) return;
      opener = from || null;
      imgEl.src = c.image; imgEl.alt = c.name || c.title || 'Certificate';
      capEl.textContent = c.title || c.name || '';
      modal.hidden = false;
      document.documentElement.classList.add('is-modal');
      closeBtn.focus();
    }
    function close() {
      if (modal.hidden) return;
      modal.hidden = true;
      document.documentElement.classList.remove('is-modal');
      if (opener) opener.focus({ preventScroll: true });
    }
    document.addEventListener('click', function (e) {
      if (e.target.closest('a')) return;
      var b = e.target.closest('[data-cert]');
      if (b) { e.preventDefault(); open(+b.getAttribute('data-cert'), b); }
    });
    closeBtn.addEventListener('click', close);
    /* a click anywhere but the certificate itself closes it */
    modal.addEventListener('click', function (e) { if (e.target !== imgEl) close(); });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') close();
      var b = (e.key === 'Enter' || e.key === ' ') && e.target.closest && e.target.closest('[data-cert]');
      if (b) { e.preventDefault(); open(+b.getAttribute('data-cert'), b); }
    });
  })();

  /* ---------- coming back from a project page ----------
     The row that was open when a project was chosen opens again, in view,
     so Back returns to the same selection instead of a closed list. */
  (function () {
    var KEY = 'ph-open-row';
    document.querySelector('.acc').addEventListener('click', function (e) {
      var t = e.target.closest('.tile'); if (!t) return;
      var row = t.closest('.row');
      try { sessionStorage.setItem(KEY, row ? row.getAttribute('data-c') : ''); } catch (x) {}
    });
    var nav = (performance.getEntriesByType && performance.getEntriesByType('navigation')[0]) || {};
    var id = null;
    try { id = sessionStorage.getItem(KEY); sessionStorage.removeItem(KEY); } catch (x) {}
    var closed = false;
    try { closed = sessionStorage.getItem('ph-closed') === '1'; sessionStorage.removeItem('ph-closed'); } catch (x) {}
    if (!id || (nav.type !== 'back_forward' && !closed)) return;
    var row = document.querySelector('.row[data-c="' + id + '"]');
    if (!row) return;
    if ('scrollRestoration' in history) history.scrollRestoration = 'manual';
    var panel = row.querySelector('.row__panel');
    row.classList.add('open'); row.querySelector('.row__btn').setAttribute('aria-expanded', 'true');
    panel.style.height = 'auto';
    [].forEach.call(row.querySelectorAll('.tile'), function (t) { t.classList.add('in'); });
    window.scrollTo({ top: row.getBoundingClientRect().top + window.pageYOffset - 90, behavior: 'instant' });
  })();
})();
