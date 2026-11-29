/* ============================================================
   03 · WORK — Explore My Work
   Category cards → brand or project tiles → media gallery,
   all built from content.js → showcase + work. Every count is
   worked out from the project list, so adding a project or a
   media item never needs a code change.
   ============================================================ */
(function () {
  'use strict';

  var P = window.PH;
  var S = P.S, REDUCED = P.REDUCED;
  var $ = P.$, $$ = P.$$, esc = P.esc, imgPath = P.imgPath;

  /* ?preview on the address shows drafts and empty media slots */
  /* ?preview shows drafts and empty slots: on this Mac (or the home
     Wi-Fi) only, never on the live website */
  var PREVIEW = /[?&]preview\b/.test(location.search) &&
    /^(localhost|127\.0\.0\.1|\[::1\]|192\.168\.\d+\.\d+)$/.test(location.hostname);

  var TYPE = {
    image:        { label: 'Image',      shape: 'wide' },
    'meta-ad':    { label: 'Meta ad',    shape: 'wide' },
    dashboard:    { label: 'Analytics',  shape: 'wide' },
    video:        { label: 'Video',      shape: 'wide', video: true },
    'case-study': { label: 'Case study', shape: 'wide', video: true },
    reel:         { label: 'Reel',       shape: 'tall', video: true },
    carousel:     { label: 'Carousel',   shape: 'wide' },
    videopost:    { label: 'Reel',       shape: 'tall' },
    document:     { label: 'Document',   shape: 'doc' }
  };
  var ICON = {
    image: '<rect x="3" y="4" width="18" height="16" rx="3"/><circle cx="9" cy="10" r="2"/><path d="M4.5 18.5 9 14l3.5 3L16 13.5l3.5 3.5"/>',
    video: '<rect x="3" y="5" width="18" height="14" rx="3"/><path d="M10 9.5v5l4.5-2.5z"/>',
    reel: '<rect x="7" y="2.5" width="10" height="19" rx="2.5"/><path d="M11 10v4l3-2z"/>',
    'meta-ad': '<rect x="3" y="4" width="18" height="16" rx="3"/><path d="M7 15l2.5-6L12 15M7.8 13h3.4M15 9v6M15 9h1.5a3 3 0 0 1 0 6H15"/>',
    dashboard: '<path d="M4 19h16M7 16v-5M12 16V7M17 16v-8"/>',
    document: '<path d="M7 3h7l4 4v14H7z"/><path d="M14 3v4h4M10 12h5M10 16h5"/>'
  };
  ICON['case-study'] = ICON.video;

  /* ---------- data ---------- */
  function slug(s) {
    return String(s || '').toLowerCase().replace(/&/g, 'and').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
  }
  function cats() { return (S.showcase && S.showcase.categories) || []; }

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
  function catById(id) { return cats().filter(function (c) { return c.id === id; })[0]; }
  function inCat(id) {
    return (S.work || []).filter(function (p) { return p.category === id && (!p.draft || PREVIEW); });
  }
  function plural(n, one, many) { return n + ' ' + (n === 1 ? one : many); }
  function brandOf(p) { return p.brand || p.client || p.title; }
  function keyOf(c, p) { return c.groupBy === 'brand' ? slug(brandOf(p)) : p.id; }
  /* "Adidas — spec" reads as "Adidas" on a tile; a bare "Spec" falls back to the industry */
  function subOf(p) {
    var c = String(p.client || '').replace(/\s*—\s*spec$/i, '');
    return /^spec$/i.test(c) || !c ? (p.industry || '') : c;
  }

  function groups(c) {
    var out = [], by = {};
    inCat(c.id).forEach(function (p) {
      var k = keyOf(c, p);
      if (!by[k]) {
        by[k] = { key: k, name: c.groupBy === 'brand' ? brandOf(p) : p.title,
                  sub: c.groupBy === 'brand' ? (p.industry || '') : subOf(p),
                  agency: p.agency || '', projects: [], draft: true };
        out.push(by[k]);
      }
      by[k].projects.push(p);
      if (!p.draft) by[k].draft = false;
    });
    return out;
  }

  /* images already on the site come first, then the media list.
     An item with no src is a placeholder: preview only. */
  function mediaOf(p) {
    var list = (p.images || []).map(function (name) {
      return { type: 'image', src: imgPath(name), thumb: imgPath(name, true), alt: p.alt || p.title, title: '' };
    });
    /* each video is one card; its poster is the cover */
    (p.videos || []).forEach(function (v) {
      if (!v.src || (v.draft && !PREVIEW)) return;
      list.push({ type: 'videopost', post: v, src: v.poster || '', ratio: v.ratio || '9/16', title: v.title || '',
                  desc: v.desc || '', alt: v.title || p.title, tag: '', draft: !!v.draft });
    });
    /* each Instagram carousel is ONE item: its cover is the first slide */
    (p.posts || []).forEach(function (post) {
      var first = (post.slides || [])[0];
      if (!first) return;
      list.push({ type: 'carousel', post: post, src: post.cover || first.src, ratio: first.ratio || '', title: post.title || '',
                  desc: post.desc || '', alt: post.title || p.title, tag: '' });
    });
    (p.media || []).forEach(function (m) {
      var t = m.type || 'image';
      if (!m.src && !PREVIEW) return;
      list.push({ type: TYPE[t] ? t : 'image', src: m.src || '', thumb: m.thumb || '', poster: m.poster || '',
                  title: m.title || m.caption || '', desc: m.desc || '', alt: m.alt || m.title || p.title,
                  ratio: m.ratio || '', tag: m.tag || '' });
    });
    return list;
  }
  function ratioOf(r) {
    var m = String(r || '').split('/');
    return m.length === 2 && +m[1] ? +m[0] / +m[1] : 0;
  }
  function coverOf(g) {
    for (var i = 0; i < g.projects.length; i++) {
      var p = g.projects[i];
      if (p.cover) return { src: p.cover, portrait: ratioOf(p.coverRatio) > 0 && ratioOf(p.coverRatio) < 1 };
      if (p.images && p.images.length) return { src: imgPath(p.images[0], true), portrait: false };
      var m = (p.media || []).filter(function (x) { return x.src && /^(image|meta-ad|dashboard)$/.test(x.type || 'image'); })[0];
      if (m) { var r = ratioOf(m.ratio); return { src: m.thumb || m.src, portrait: r > 0 && r < 1 }; }
      var v = (p.media || []).filter(function (x) { return x.poster; })[0];
      if (v) return { src: v.poster, portrait: v.type === 'reel' };
    }
    return null;
  }

  /* ---------- state + links ----------
     #work/client            a category
     #work/client/solgrid-solar a brand or project gallery
     Old #project/<id> links still land on the right gallery. */
  var state = { cat: null, key: null, post: null };
  var catsEl, stage;

  function hashFor(st) {
    return '#work' + (st.cat ? '/' + st.cat + (st.key ? '/' + encodeURIComponent(st.key) + (st.post ? '/' + encodeURIComponent(st.post) : '') : '') : '');
  }
  function parse(h) {
    var m = h.match(/^#work\/([^\/]+)(?:\/(.+))?$/);
    if (m && catById(m[1])) {
      var rest = m[2] ? m[2].split('/') : [];
      return { cat: m[1], key: rest[0] ? decodeURIComponent(rest[0]) : null, post: rest[1] ? decodeURIComponent(rest[1]) : null };
    }
    m = h.match(/^#project\/(.+)$/);
    if (m) {
      var p = (S.work || []).filter(function (x) { return x.id === m[1] && (!x.draft || PREVIEW); })[0], c = p && catById(p.category);
      if (c) return { cat: c.id, key: keyOf(c, p) };
    }
    return null;
  }
  var returnY = null;
  function go(st, push) {
    var leavingVideo = !!(state.post && $('.post--video, .post--doc', stage));
    state = { cat: st.cat || null, key: st.key || null, post: st.post || null };
    draw();
    /* back from a video (close button or browser Back): same place as before */
    if (leavingVideo && !state.post && state.key && returnY !== null) {
      var y = returnY; returnY = null;
      if (P.lenis) { P.lenis.resize(); P.lenis.scrollTo(y, { immediate: true, force: true }); } else window.scrollTo(0, y);
    }
    if (push === 'replace') history.replaceState({ work: 1 }, '', hashFor(state));
    else if (push) history.pushState({ work: 1 }, '', hashFor(state));
  }

  /* ---------- Previous / Next, reused on every viewing page ----------
     list : the items of the current subsection, in gallery order
     id   : the one being shown
     noun : 'post', 'video', 'project' or 'brand'
     attr : the data attribute the click handler reads
     middle: optional markup between the two buttons (e.g. the counter) */
  function siblings(list, id) {
    var i = -1;
    list.forEach(function (x, k) { if (x.id === id) i = k; });
    return { prev: i > 0 ? list[i - 1] : null, next: i > -1 && i < list.length - 1 ? list[i + 1] : null };
  }
  function pnavHTML(list, id, noun, attr, middle) {
    var sb = siblings(list, id);
    function btn(item, dir) {
      if (!item) return '<span class="pnav__gap" aria-hidden="true"></span>';
      var label = (dir < 0 ? 'Previous ' : 'Next ') + noun;
      return '<button type="button" class="pnav__btn pnav__btn--' + (dir < 0 ? 'prev' : 'next') + '" ' + attr + '="' + esc(item.id) + '" aria-label="' + esc(label + ': ' + (item.title || '')) + '">' +
        (dir < 0 ? '<i aria-hidden="true">&larr;</i>' : '') +
        '<span><small>' + label + '</small><b>' + esc(item.title || '') + '</b></span>' +
        (dir > 0 ? '<i aria-hidden="true">&rarr;</i>' : '') + '</button>';
    }
    return '<nav class="pnav" aria-label="' + esc(noun.charAt(0).toUpperCase() + noun.slice(1)) + ' navigation">' +
      btn(sb.prev, -1) + (middle || '') + btn(sb.next, 1) + '</nav>';
  }
  /* plain round arrows beside the media: previous / next item, greyed out at the ends */
  function arrowsHTML(list, id, noun) {
    var sb = siblings(list, id);
    function btn(item, dir) {
      var cls = 'post__nav post__nav--' + (dir < 0 ? 'prev' : 'next');
      var label = (dir < 0 ? 'Previous ' : 'Next ') + noun;
      if (!item) return '<button type="button" class="' + cls + '" disabled aria-label="' + label + '">' + (dir < 0 ? '&larr;' : '&rarr;') + '</button>';
      return '<button type="button" class="' + cls + '" data-nav-post="' + esc(item.id) + '" aria-label="' + esc(label + ': ' + (item.title || '')) + '">' +
        (dir < 0 ? '&larr;' : '&rarr;') + '</button>';
    }
    return btn(sb.prev, -1) + btn(sb.next, 1);
  }
  /* the posts / videos of a section, in the order the gallery shows them */
  function postList(proj) {
    if (proj.videos && proj.videos.length) return proj.videos.filter(function (v) { return v.src && (!v.draft || PREVIEW); });
    return (proj.posts || []).filter(function (x) { return (x.slides || []).length; });
  }

  /* ---------- drawing ---------- */
  function renderWork() {
    var SC = S.showcase || {};
    $('[data-sc-headline]').textContent = SC.headline || '';
    catsEl = $('[data-cats]'); stage = $('[data-stage]');
    if (PREVIEW) $('[data-preview]').hidden = false;

    /* one row per category: number, name, line, count and a plus that
       turns into a minus while the row is open */
    catsEl.innerHTML = cats().map(function (c, i) {
      var n = c.type === 'certificates' ? (SC.certificates || []).length : inCat(c.id).length;
      return '<div class="acc__row" data-c="' + esc(c.id) + '"><h3 class="acc__h">' +
        '<button type="button" class="acc__btn" id="acc-' + esc(c.id) + '" aria-expanded="false" aria-controls="work-panel" data-cursor="link">' +
        '<span class="acc__no">' + (i < 9 ? '0' : '') + (i + 1) + '</span>' +
        '<span class="acc__label">' + esc(c.label) + '</span>' +
        '<span class="acc__desc">' + esc(c.desc || '') + '</span>' +
        '<span class="acc__count">' + (n ? (c.type === 'certificates' ? plural(n, 'certificate', 'certificates') : plural(n, 'project', 'projects')) : 'Coming soon') + '</span>' +
        '<span class="acc__icon" aria-hidden="true"></span></button></h3></div>';
    }).join('');

    /* the project area travels into the open row, inside a panel that
       grows and shrinks; it is the same area every view draws into */
    panel = document.createElement('div');
    panel.className = 'acc__panel'; panel.id = 'work-panel';
    panel.setAttribute('role', 'region'); panel.hidden = true;
    stage.parentNode.insertBefore(panel, stage);
    panel.appendChild(stage);
    stage.removeAttribute('aria-live');

    catsEl.addEventListener('click', function (e) {
      var b = e.target.closest('.acc__btn'); if (!b) return;
      var id = b.closest('.acc__row').getAttribute('data-c'), opening = state.cat !== id;
      animNext = true;
      go(opening ? { cat: id } : { cat: null }, true);
      var asked = Date.now();
      if (opening) setTimeout(function () { keepRowInView(id, asked); }, REDUCED ? 0 : ACC_MS + 40);
    });
    stage.addEventListener('click', onStageClick);
    window.addEventListener('resize', P.debounce(function () { balanceTiles(); layoutRows(); }, 150));
    /* An image added without a ratio gets its real shape from the file
       once it loads, so no post is ever forced into the wrong shape. */
    var relayout = P.debounce(layoutRows, 60);
    stage.addEventListener('load', function (e) {
      var img = e.target;
      if (img.tagName !== 'IMG' || !img.naturalWidth) return;
      var item = img.closest('.m');
      if (!item || item.hasAttribute('data-r') || !item.closest('.media--masonry')) return;
      var r = img.naturalWidth / img.naturalHeight;
      item.setAttribute('data-r', r);
      item.classList.add('has-ratio');
      img.closest('.m__box').style.aspectRatio = img.naturalWidth + '/' + img.naturalHeight;
      relayout();
    }, true);
    window.addEventListener('popstate', function () {
      if (P.project && P.project.isOpen()) P.project.close();
      go(parse(location.hash) || { cat: SC.openFirst || null }, false);
    });

    var start = parse(location.hash);
    go(start || { cat: SC.openFirst || null }, false);
    var landed = Date.now();
    if (start) setTimeout(function () { if (!untouched(landed)) return; if (state.post) scrollToPost(); else if (state.key && $('.gal', stage)) scrollToEl($('.gal', stage), -96); else scrollToEl($('#work'), -70); }, REDUCED ? 0 : 900);
  }

  function crumbs(c, g) {
    return '<p class="crumbs"><button type="button" data-go="home">' + esc((S.showcase && S.showcase.headline) || 'Explore My Work') + '</button>' +
      '<i aria-hidden="true">/</i>' + (g ? '<button type="button" data-go="cat">' + esc(c.label) + '</button><i aria-hidden="true">/</i><span>' + esc(g.name) + '</span>' : '<span>' + esc(c.label) + '</span>') + '</p>';
  }

  /* ---------- the accordion ----------
     Nothing is open when the page loads. Clicking a category opens its
     row (closing any other); clicking it again closes it. Rows grow and
     shrink over about 350ms, and a newly opened category's tiles fade up
     in turn. Deep links and the browser's Back button open the right row
     straight away, without animating. */
  var panel = null, openCat = null, animNext = false, ACC_MS = 350;
  function rowOf(id) { return id ? $('.acc__row[data-c="' + id + '"]', catsEl) : null; }
  function setExpanded() {
    $$('.acc__row', catsEl).forEach(function (r) {
      var on = r.getAttribute('data-c') === state.cat;
      r.classList.toggle('is-open', on);
      $('.acc__btn', r).setAttribute('aria-expanded', on ? 'true' : 'false');
    });
  }
  /* animate an element's height to a value, then call done */
  function slide(el, to, done) {
    el.style.height = el.getBoundingClientRect().height + 'px';
    void el.offsetHeight;
    el.style.height = to + 'px';
    var t, end = function (e) {
      if (e && (e.target !== el || e.propertyName !== 'height')) return;
      el.removeEventListener('transitionend', end); clearTimeout(t);
      if (done) done();
    };
    el.addEventListener('transitionend', end);
    t = setTimeout(end, ACC_MS + 120);
  }
  function openPanel(id, animate) {
    var row = rowOf(id);
    row.appendChild(panel);
    panel.hidden = false;
    panel.setAttribute('aria-labelledby', 'acc-' + id);
    if (!animate) { panel.style.height = ''; return; }
    panel.style.height = '0px';
    slide(panel, panel.scrollHeight, function () { if (openCat === id) panel.style.height = ''; });
    /* the tiles fade up one after another */
    $$('.tile', stage).forEach(function (t, i) { t.style.setProperty('--i', i); });
    stage.classList.add('is-revealing');
    setTimeout(function () { stage.classList.remove('is-revealing'); }, 1400);
  }
  /* the category being left closes on its own copy, while the new one opens */
  function ghostClose(id) {
    var ghost = panel.cloneNode(true);
    ghost.removeAttribute('id'); ghost.removeAttribute('role');
    $$('[id]', ghost).forEach(function (n) { n.removeAttribute('id'); });
    $$('[data-stage]', ghost).forEach(function (n) { n.removeAttribute('data-stage'); });
    $$('video', ghost).forEach(function (v) { try { v.pause(); } catch (e) {} });
    ghost.setAttribute('aria-hidden', 'true');
    ghost.style.height = panel.getBoundingClientRect().height + 'px';
    rowOf(id).appendChild(ghost);
    slide(ghost, 0, function () { ghost.remove(); });
  }
  /* The visitor's own scrolling always wins: an automatic jump (to a row
     that just opened, or to a project on arrival) is skipped once they have
     scrolled, swiped or pressed a key since asking for it. */
  var userAt = 0;
  ['wheel', 'touchmove', 'keydown', 'mousedown'].forEach(function (ev) {
    window.addEventListener(ev, function (e) {
      if (ev === 'mousedown' && !(e.target === document.documentElement || e.target === document.body)) return;
      userAt = Date.now();
    }, { passive: true });
  });
  function untouched(since) { return userAt <= since; }
  function keepRowInView(id, since) {
    var row = rowOf(id); if (!row || !untouched(since)) return;
    var top = row.getBoundingClientRect().top;
    if (top < 70 || top > window.innerHeight * 0.45) scrollToEl(row, -90);
  }

  function draw() {
    var animate = animNext && !REDUCED, prev = openCat;
    animNext = false;
    setExpanded();
    var c = catById(state.cat);
    $$('video', stage).forEach(function (v) { try { v.pause(); } catch (e) {} });
    if (!c) {
      openCat = null;
      if (animate && prev) slide(panel, 0, function () { if (!openCat) { panel.hidden = true; panel.style.height = ''; stage.innerHTML = ''; } });
      else { panel.hidden = true; panel.style.height = ''; stage.innerHTML = ''; }
      return;
    }
    if (animate && prev && prev !== c.id) ghostClose(prev);
    var g = state.key ? groups(c).filter(function (x) { return x.key === state.key; })[0] : null;
    if (!g && c.direct) g = groups(c)[0] || null;
    var found = g && state.post ? findPost(g, state.post) : null;
    cur = null;
    stage.innerHTML = !found ? (g ? galleryHTML(c, g) : tilesHTML(c))
      : found.kind === 'video' ? videoHTML(c, g, found.project, found.post) : postHTML(c, g, found.project, found.post);
    if (found && found.kind === 'carousel') initPost(found.post);
    if (!found && g) wireCaptions(stage);
    openCat = c.id;
    if (prev !== c.id || panel.hidden) openPanel(c.id, animate);
    balanceTiles();
    layoutRows();
  }

  /* Rows that keep the original order left to right. Every post in a
     row shares one height and keeps its true shape, and each row fills
     the full width, so mixed 4:5 and 9:16 posts leave no gaps. The row
     count is the one whose height lands closest to the target. */
  /* Desktop and tablet: every card in a gallery shares one height, so a
     wide lawn sign and a tall Reel read as the same size. Rows keep the
     original order; a full row is nudged a little taller or shorter (at
     most 15%) so it ends flush with the right edge, and the last row stays
     at the usual height. Phones: up to two cards per row, filling the width. */
  function layoutRows() {
    $$('.media--masonry', stage).forEach(function (box) {
      var items = $$('.m', box).filter(function (m) { return !m.hidden; });
      $$('.m', box).forEach(function (m) { m.style.width = ''; });
      if (!items.length) return;
      /* whole pixels, so a row that ends exactly at the edge never wraps */
      var W = Math.floor(box.getBoundingClientRect().width);
      if (W <= 560) phoneRows(box, items, W); else evenRows(items, W);
    });
  }
  function evenRows(items, W) {
      var GAP = 12, H = W > 900 ? 300 : 250;
      var rs = items.map(function (m) { return +m.getAttribute('data-r') || 1; });
      function place(row, h) {
        var used = 0;
        row.forEach(function (i, j) {
          var w = Math.floor(h * rs[i]);
          if (j === row.length - 1 && h !== H) w = W - GAP * (row.length - 1) - used;   // flush right edge
          w = Math.min(w, W);
          used += w;
          items[i].style.width = w + 'px';
        });
      }
      var row = [], sum = 0;
      rs.forEach(function (r, i) {
        var next = sum + r;
        var fits = next * H + GAP * row.length <= W;
        if (fits || !row.length) { row.push(i); sum = next; return; }
        /* row is full: stretch it to the edge, or squeeze this card in,
           whichever stays closer to the usual height (within 15%) */
        var up = (W - GAP * (row.length - 1)) / sum, down = (W - GAP * row.length) / next;
        var canDown = down >= H * 0.85;
        if (canDown && Math.abs(down - H) < Math.abs(up - H)) { row.push(i); place(row, down); row = []; sum = 0; return; }
        place(row, up <= H * 1.15 ? up : H);
        row = [i]; sum = r;
      });
      if (row.length) {
        var h = (W - GAP * (row.length - 1)) / sum;
        /* a last row that nearly fills the width closes the gap; otherwise usual height */
        place(row, h >= H * 0.85 && h <= H * 1.15 ? h : Math.min(H, h));
      }
  }
  function phoneRows(box, items, W) {
    /* up to two side by side, each row filling the width; a card left on its
       own is kept to a sensible height instead of filling the screen */
    var GAP = 12, T = 230, MAX = T * 1.3;
    var rs = items.map(function (m) { return +m.getAttribute('data-r') || 1; });
    function place(row, sum) {
      var h = (W - GAP * (row.length - 1)) / sum, full = row.length > 1 || h <= MAX, used = 0;
      if (!full) h = T;
      row.forEach(function (i, j) {
        var w = j === row.length - 1 && full ? W - GAP * (row.length - 1) - used : Math.floor(h * rs[i]);
        used += w;
        items[i].style.width = Math.min(w, W) + 'px';
      });
    }
    var row = [], sum = 0;
    rs.forEach(function (r, i) {
      if (row.length === 1) {
        var alone = W / sum, paired = (W - GAP) / (sum + r);
        if (Math.abs(paired - T) <= Math.abs(alone - T)) { row.push(i); sum += r; place(row, sum); row = []; sum = 0; return; }
      }
      if (row.length) place(row, sum);
      row = [i]; sum = r;
    });
    if (row.length) place(row, sum);
  }

  /* Pick the column count that leaves the fewest empty slots in the
     last row (7 tiles sit 4 + 3, not 5 + 2), within what the width
     allows: up to 5 on desktop, 2 on phones. */
  var TILE_MIN = 210, TILE_GAP = 16;
  function balanceTiles() {
    var grid = $('.tiles', stage);
    if (!grid) return;
    var phone = window.innerWidth <= 767, gapPx = phone ? 12 : TILE_GAP;
    var n = grid.children.length, w = grid.clientWidth;
    var max = Math.max(1, Math.min(phone ? 2 : 5, Math.floor((w + gapPx) / ((phone ? 140 : TILE_MIN) + gapPx))));
    var best = max, bestGap = Infinity;
    for (var c = max; c >= Math.min(2, max); c--) {
      var gap = n % c ? c - (n % c) : 0;
      if (n <= c) gap = c - n;
      if (gap < bestGap) { best = c; bestGap = gap; }
    }
    if (n < best) best = n;
    grid.style.gridTemplateColumns = 'repeat(' + best + ',minmax(0,1fr))';
    /* phones: an odd last tile takes the full row instead of leaving a hole */
    $$('.tile', grid).forEach(function (t, i) { t.style.gridColumn = phone && best === 2 && n % 2 && i === n - 1 ? 'span 2' : ''; });
  }

  function tilesHTML(c) {
    if (c.type === 'certificates') return '<div class="view">' + crumbs(c) + '<div class="view__h"><h3>' + esc(c.label) + '</h3></div>' + certCardsHTML((S.showcase || {}).certificates) + '</div>';
    var gs = groups(c), n = inCat(c.id).length;
    if (!gs.length) return '<div class="view">' + crumbs(c) + '<p class="view__empty">New work is on its way.</p></div>';
    return '<div class="view">' + crumbs(c) +
      '<div class="view__h"><h3>' + esc(c.label) + '</h3><p>' + plural(n, 'project', 'projects') +
        (c.groupBy === 'brand' ? ' across ' + plural(gs.length, 'brand', 'brands') : '') + '</p></div>' +
      '<div class="tiles">' + gs.map(function (g) {
        /* Analytics & Projects: every tile shows just the project name, no picture */
        var cov = c.id === 'analytics' ? null : coverOf(g);
        return '<button type="button" class="tile' + (g.draft ? ' is-draft' : '') + '" data-k="' + esc(g.key) + '" data-cursor="view">' +
          '<span class="tile__cover' + (cov && cov.portrait ? ' is-portrait' : '') + '">' + (cov
            ? '<img src="' + esc(cov.src) + '" alt="" loading="lazy" decoding="async">'
            : '<b>' + esc(c.id === 'analytics' && g.projects[0].tileTitle || g.name) + '</b>') +
            (g.draft ? '<em class="tile__draft">Draft</em>' : '') + '</span>' +
          (c.id === 'analytics' ? '' : '<span class="tile__body"><span class="tile__name">' + esc(g.name) + '</span>' +
            (c.id === 'analytics' ? '' : '<span class="tile__meta">' + esc(g.sub) + (g.agency ? (g.sub ? ' · ' : '') + 'via ' + esc(g.agency) : '') + '</span>') +
            (c.groupBy === 'brand' ? '<span class="tile__count">' + plural(g.projects.length, 'project', 'projects') + '</span>' : '') +
          '</span>') + '</button>';
      }).join('') + '</div></div>';
  }

  var openable = [], curSec = null;
  function galleryHTML(c, g) {
    openable = [];
    var sections = g.projects.map(function (p) { return { p: p, items: mediaOf(p) }; });
    var total = 0, types = [];
    sections.forEach(function (s) { if (s.p.story && s.p.story.video && s.p.story.video.src) total++; s.items.forEach(function (m) { if (m.src) total++; if (m.type !== 'carousel' && m.type !== 'videopost' && types.indexOf(m.type) < 0) types.push(m.type); }); });
    var single = g.projects.length === 1;

    var html = '<div class="gal">' + crumbs(c, g) +
      '<div class="view__h"><h3>' + esc(g.name) + '</h3><p>' +
        (g.agency ? 'via ' + esc(g.agency) + ' · ' : '') +
        [single ? '' : plural(g.projects.length, 'project', 'projects'),
         total ? plural(total, 'item', 'items') : ''].filter(Boolean).join(' · ') + '</p></div>' +
      /* a project with a write-up opens with its own description instead */
      (single && g.projects[0].context && !g.projects[0].story ? '<p class="gal__ctx">' + esc(g.projects[0].context) + '</p>' : '') +
      /* an optional note about my part, set as brandNote on any of the brand's projects */
      (function () { var p = g.projects.filter(function (x) { return x.brandNote; })[0]; return p ? '<p class="gal__note">' + esc(p.brandNote) + '</p>' : ''; })();

    /* (projects with a write-up show their visuals together, unfiltered) */
    if (types.length > 1 && !(single && g.projects[0].story)) {
      html += '<div class="gal__filters" role="group" aria-label="Filter by type"><button type="button" data-t="" aria-pressed="true">All</button>' +
        types.map(function (t) { return '<button type="button" data-t="' + t + '" aria-pressed="false">' + esc(TYPE[t].label) + '</button>'; }).join('') + '</div>';
    }

    sections.forEach(function (s) {
      curSec = s.p.id;
      /* story sections draw themselves: before/after rows, or an analytics summary */
      if (s.p.layout === 'beforeafter' || s.p.layout === 'analytics') {
        html += s.p.layout === 'beforeafter' ? baHTML(s.p) : igHTML(s.p);
        return;
      }
      html += '<section class="proj" id="proj-' + esc(s.p.id) + '">' +
        (single && !s.p.showTitle ? '' : '<div class="proj__h"><h4>' + esc(s.p.title) + (s.p.draft ? ' <em class="tile__draft">Draft</em>' : '') + '</h4>' +
          (s.p.context ? '<p>' + esc(s.p.context) + '</p>' : '') + '</div>');
      if (s.p.story) html += storyHTML(s.p);
      (s.p.notes || []).forEach(function (nt) { html += noteHTML(nt); });
      var items = s.items.slice(), sv = s.p.story && s.p.story.video && s.p.story.video.src ? s.p.story.video : null;
      var nOut = items.filter(function (m) { return m.src; }).length + (sv ? 1 : 0);
      if (s.p.story && nOut) html += '<h5 class="proj__sub">' + esc(s.p.mediaTitle || 'Project output') + '<span>' + nOut + '</span></h5>';
      var pair = sv && sv.pair;
      if (sv && !pair) html += storyVideoHTML(sv);
      if (pair) { html += '<div class="media media--pair">' + storyVideoHTML(sv) + items.map(mediaItem).join('') + '</div>'; items = []; }
      if (PREVIEW && !pair) items.push({ type: 'image', src: '', title: 'Your next image or video', add: true });
      /* documents: a row of a few tall pages stays at the usual height instead of stretching */
      var docs = (s.p.posts || []).some(function (x) { return x.kind; });
      var uniform = s.p.layout === 'uniform';
      var box = function (list) { return '<div class="media' + (uniform ? ' media--uniform' : s.p.layout === 'masonry' ? ' media--masonry' : s.p.layout === 'charts' ? ' media--charts' : s.p.layout === 'compact' ? ' media--charts media--compact' : '') + (docs && !uniform ? ' media--docs' : '') + '">' + list.map(mediaItem).join('') + '</div>'; };
      /* posts with a group sit under a small heading (Lawn signs, Door hangers…), in the order first listed */
      var named = [], byGroup = {};
      items.forEach(function (m) {
        var gname = (m.post && m.post.group) || '';
        if (!byGroup[gname]) { byGroup[gname] = []; named.push(gname); }
        byGroup[gname].push(m);
      });
      /* a uniform grid runs as one even feed, so no group headings break it up */
      if (!uniform && (named.length > 1 || named[0])) {
        named.forEach(function (gname) {
          if (gname) html += '<h5 class="proj__sub">' + esc(gname) + '<span>' + byGroup[gname].length + '</span></h5>';
          html += box(byGroup[gname]);
        });
      } else if (items.length) html += box(items);
      /* supporting blocks marked after: true sit below the project's own visuals */
      var after = s.p.story ? (s.p.story.blocks || []).filter(function (b) { return b.after; }) : [];
      if (after.length) html += '<div class="story__blocks story__after">' + after.map(blockHTML).join('') + '</div>';
      html += '</section>';
    });

    var tiles = groups(c).map(function (x) { return { id: x.key, title: (c.id === 'analytics' && x.projects[0].tileTitle) || x.name }; });
    html += '<div class="gal__foot">' + (c.direct ? '<span></span>' : '<button type="button" class="back" data-go="cat"><i>&larr;</i> Back to ' + esc(c.label) + '</button>') +
      (tiles.length > 1 ? pnavHTML(tiles, g.key, c.groupBy === 'brand' ? 'brand' : 'project', 'data-nav-key') : '') + '</div></div>';
    return html;
  }

  /* ---------- Before & After (layout: 'beforeafter') ----------
     Numbered rows: what changed, then the old and new screens. Each
     screen opens full size in the viewer, stepping through all of them. */
  var TASK_ICON = {
    copy: '<path d="M4 20h4L19 9l-4-4L4 16z"/><path d="m13.5 6.5 4 4"/>',
    image: '<rect x="3" y="5" width="18" height="14" rx="2.5"/><circle cx="9" cy="10.5" r="1.8"/><path d="m21 16-5-5-8.5 8"/>',
    nav: '<path d="M4 6h16M4 12h10M4 18h7"/>',
    pages: '<rect x="3" y="4" width="18" height="16" rx="2.5"/><path d="M3 9.5h18M9 9.5V20"/>',
    brand: '<circle cx="12" cy="12" r="8.5"/><circle cx="12" cy="7.5" r="1.4"/><circle cx="8" cy="13" r="1.4"/><circle cx="16" cy="13" r="1.4"/>',
    research: '<circle cx="11" cy="11" r="6.5"/><path d="m20 20-4.2-4.2"/>'
  };
  function baHTML(p) {
    var pic = function (x, k, kind) {
      return '<button type="button" class="wi-pic" data-ba="' + esc(p.id) + '" data-k="' + k + '" aria-label="Open the ' + kind + ' screen full size">' +
        '<img src="' + esc(x.src) + '" alt="' + (kind === 'before' ? 'Previous website' : 'Updated website') + '" loading="lazy" decoding="async"' +
        (ratioOf(x.ratio) ? ' style="aspect-ratio:' + esc(x.ratio) + '"' : '') + '>' +
        '<span class="wi-tag ' + (kind === 'before' ? 'b">Before' : 'a">After') + '</span></button>';
    };
    return '<section class="proj wi" id="proj-' + esc(p.id) + '">' +
      '<div class="proj__h"><h4>' + esc(p.title) + '</h4>' +
        (p.link ? '<a class="wi-visit" href="' + esc(p.link.href) + '" target="_blank" rel="noopener">' + esc(p.link.label) + ' <span aria-hidden="true">\u2197</span></a>' : '') +
        (p.context ? '<p>' + esc(p.context) + '</p>' : '') +
        (p.role ? '<span class="wi-role"><svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="9" cy="8" r="3.2"/><circle cx="17" cy="9" r="2.6"/><path d="M3 20c.6-3.4 3-5.4 6-5.4s5.4 2 6 5.4M14.5 15.2c2.6-.5 5.6.9 6.5 4.8"/></svg>' + esc(p.role) + '</span>' : '') + '</div>' +
      '<div class="wi-rows">' + (p.pairs || []).map(function (r, i) {
        return '<div class="wi-row"><div class="wi-note"><span class="wi-n">' + (i + 1) + '</span><b>' + esc(r.title) + '</b><p>' + esc(r.text) + '</p></div>' +
          pic(r.before, i * 2, 'before') + pic(r.after, i * 2 + 1, 'after') + '</div>';
      }).join('') + '</div>' +
      (p.goal || (p.tasks && p.tasks.length) ? '<div class="wi-more"><span class="wi-lbl">What I worked on</span>' +
        (p.goal ? '<p class="wi-goal"><b>The goal:</b> ' + esc(p.goal) + '</p>' : '') +
        '<ul class="wi-tasks">' + (p.tasks || []).map(function (t) {
          return '<li><span class="wi-ic"><svg viewBox="0 0 24 24" aria-hidden="true">' + (TASK_ICON[t.icon] || TASK_ICON.research) + '</svg></span><b>' + esc(t.label) + '</b></li>';
        }).join('') + '</ul>' +
        (p.fullLink ? '<a class="wi-full" href="' + esc(p.fullLink.href) + '" target="_blank" rel="noopener">' + esc(p.fullLink.label) + ' <span aria-hidden="true">\u2197</span></a>' : '') +
      '</div>' : '') +
    '</section>';
  }
  function baList(id) {
    var p = (S.work || []).filter(function (x) { return x.id === id; })[0], list = [];
    (p && p.pairs || []).forEach(function (r) {
      list.push({ type: 'image', src: r.before.src, title: r.title + ' \u00B7 before' });
      list.push({ type: 'image', src: r.after.src, title: r.title + ' \u00B7 after' });
    });
    return list;
  }

  /* ---------- Analytics summary (layout: 'analytics') ----------
     Published pieces with their numbers, then one panel that reads the
     data in four findings. Aggregated numbers only, never personal details. */
  function igHTML(p) {
    return '<section class="proj ig" id="proj-' + esc(p.id) + '">' +
      '<div class="proj__h"><h4>' + esc(p.title) + '</h4>' + (p.context ? '<p>' + esc(p.context) + '</p>' : '') + '</div>' +
      '<div class="ig-cards">' + (p.cards || []).map(function (c) {
        return '<div class="ig-card"><div class="ig-pic"><img src="' + esc(c.src) + '" alt="' + esc(c.title) + '" loading="lazy" decoding="async"><span class="ig-kind">' + esc(c.kind) + '</span></div>' +
          '<div class="ig-body"><h5>' + esc(c.title) + '</h5><span class="ig-big">' + esc(c.views) + '<small>views</small></span>' +
          '<div class="ig-mini">' + (c.stats || []).map(function (m) { return '<span>' + esc(m) + '</span>'; }).join('') + '</div>' +
          (c.note ? '<span class="ig-note">' + esc(c.note) + '</span>' : '') + '</div></div>';
      }).join('') + '</div>' +
      ((p.findings || []).length ? '<div class="ig-read"><div class="ig-read-h"><span>What the numbers show</span><em>From Solgrid\u2019s Instagram insights</em></div>' +
        '<ul class="ig-finds' + (p.findings.some(function (f) { return f.period; }) ? ' has-period' : '') + '">' + p.findings.map(function (f) {
          return '<li>' + (f.period ? '<span class="ig-period">' + esc(f.period) + '</span>' : '') + '<span class="n">' + esc(f.big) + (f.small ? '<small>' + esc(f.small) + '</small>' : '') + '</span><b>' + esc(f.title) + '</b><p>' + esc(f.text) + '</p>' +
            (f.source ? '<i>' + esc(f.source) + '</i>' : '') + '</li>';
        }).join('') + '</ul>' +
        ((p.totals || []).length ? '<div class="ig-month">' + (p.totalsLabel ? '<span class="ig-period">' + esc(p.totalsLabel) + '</span>' : '') + p.totals.map(function (t) { return '<span><b>' + esc(t.big) + '</b>' + esc(t.label) + '</span>'; }).join('') + '</div>' : '') +
      '</div>' : '') +
      ((p.tasks || []).length ? '<div class="ig-mine"><span class="lbl">My part</span>' + p.tasks.map(function (t) { return '<span>' + esc(t) + '</span>'; }).join('') + '</div>' : '') +
      (p.fine ? '<p class="ig-fine">' + esc(p.fine) + '</p>' : '') +
    '</section>';
  }

  /* a text-only entry: what the work was, when the files stay private.
     Each point can be a plain line, or { icon, h, t } for a heading and icon. */
  var NOTE_ICON = {
    research: '<circle cx="11" cy="11" r="6.5"/><path d="m20 20-4.2-4.2"/>',
    training: '<rect x="3" y="4" width="18" height="12" rx="2"/><path d="M8 20h8M12 16v4M7.5 9.5l2.5 2 4-4.5"/>',
    analysis: '<path d="M4 20V10M10 20V4M16 20v-7M22 20H2"/>',
    calendar: '<rect x="3" y="5" width="18" height="16" rx="2.5"/><path d="M3 10h18M8 3v4M16 3v4"/>',
    brand:    '<path d="M3 13l1.6-4.8A2 2 0 0 1 6.5 7h11a2 2 0 0 1 1.9 1.2L21 13v4a1 1 0 0 1-1 1h-1.5M3 13v4a1 1 0 0 0 1 1h1.5M3 13h18"/><circle cx="7.5" cy="18" r="1.8"/><circle cx="16.5" cy="18" r="1.8"/>',
    dot:      '<circle cx="12" cy="12" r="3"/>'
  };
  /* ---------- project story (story: { … } in content.js) ----------
     The written case for analytics and research projects: a few facts,
     the lead paragraph, headline numbers, then labelled blocks (lists,
     cards, tags, bars or small stat cards), an optional inline video
     and a closing note. Every part is optional. */
  /* The project write-up (story in content.js). One structure for every
     project, scannable in seconds:
       kind / status chips · the one-line description · my contribution as
       bullets straight beneath it (no heading) · results (stats, then key
       findings) · Tools and Expertise · any extra blocks · link · note.
     The visuals follow under "Project output" (galleryHTML). Older stories
     with facts and blocks still render as before. */
  function storyHTML(p) {
    var st = p.story, fig = st.figure && st.figure.src;
    var std = !fig && !(st.facts || []).length && (st.tools || st.methods);
    var h = '<div class="story' + (fig ? ' story--fig' : '') + (std ? ' story--std' : '') + '">';
    var arr = function (x) { return x ? (Array.isArray(x) ? x : [x]) : []; };
    var tags = function (list, cls) { return '<p class="stags' + (cls ? ' ' + cls : '') + '">' + list.map(function (t) { return '<span>' + esc(t) + '</span>'; }).join('') + '</p>'; };
    if (fig) h += '<div class="story__fig">' + mediaItem({ type: 'image', src: st.figure.src, thumb: '', poster: '',
      title: st.figure.title || '', desc: st.figure.desc || '', alt: st.figure.alt || st.figure.title || p.title,
      ratio: st.figure.ratio || '', tag: st.figure.tag || '' }) + '</div><div class="story__top">';
    var chips = arr(st.kind).map(function (k) { return '<span>' + esc(k) + '</span>'; });
    if (st.status) chips.push('<span class="is-status"><i aria-hidden="true"></i>' + esc(st.status) + '</span>');
    if (chips.length) h += '<p class="story__chips">' + chips.join('') + '</p>';
    if ((st.facts || []).length) h += '<dl class="story__facts">' + st.facts.map(function (f) {
      return '<div><dt>' + esc(f[0]) + '</dt><dd>' + esc(f[1]) + '</dd></div>'; }).join('') + '</dl>';
    /* the description (or labelled lines: Dataset, Business problem…),
       then my contribution right beneath it */
    var lead = arr(st.lead), did = st.did || [], brief = st.brief || [];
    if (lead.length || did.length || brief.length) {
      h += '<div class="story__intro">';
      if (brief.length) h += '<dl class="story__brief">' + brief.map(function (b) {
        return '<div' + (String(b.text).length > 70 ? ' class="is-long"' : '') + '><dt>' + esc(b.label) + '</dt><dd>' + esc(b.text) + '</dd></div>'; }).join('') + '</dl>';
      lead.forEach(function (t) { h += '<p class="story__lead">' + esc(t) + '</p>'; });
      /* a live project link sits right under the description, opening in a new tab */
      if (p.link && p.link.href) h += '<p class="story__link"><a href="' + esc(p.link.href) + '" target="_blank" rel="noopener">' + esc(p.link.label || 'Open the project') + ' <i>&nearr;</i></a></p>';
      if (did.length) h += '<div class="story__did-wrap">' + (st.didLabel ? '<h5 class="sblock__h">' + esc(st.didLabel) + '</h5>' : '') +
        '<ul class="sblock__list story__did">' + did.map(function (t) { return '<li>' + esc(t) + '</li>'; }).join('') + '</ul></div>';
      h += '</div>';
    }
    /* tools and expertise: beside the description on wide screens */
    if ((st.tools || []).length || (st.methods || []).length) {
      h += '<section class="sblock sblock--kit">';
      if ((st.tools || []).length) h += '<div><h5 class="sblock__h">Tools</h5>' + tags(st.tools, 'stags--tools') + '</div>';
      if ((st.methods || []).length) h += '<div><h5 class="sblock__h">Expertise</h5>' + tags(st.methods) + '</div>';
      h += '</section>';
    }
    /* results: the headline numbers, then a few key findings */
    var res = st.results || {};
    if ((res.stats || []).length || (res.items || []).length) {
      h += '<section class="story__res">' + (res.label !== '' ? '<h5 class="sblock__h">' + esc(res.label || 'Results') + '</h5>' : '');
      if ((res.stats || []).length) h += statsHTML(res.stats);
      if (res.note) h += '<p class="story__res-note">' + esc(res.note) + '</p>';
      if ((res.items || []).length) h += (res.itemsLabel ? '<p class="story__res-h">' + esc(res.itemsLabel) + '</p>' : '') +
        '<ul class="sblock__list">' + res.items.map(function (t) { return '<li>' + esc(t) + '</li>'; }).join('') + '</ul>';
      h += '</section>';
    }
    if ((st.stats || []).length) h += statsHTML(st.stats);
    if (fig) h += '</div>';
    var main = (st.blocks || []).filter(function (b) { return !b.after; });
    if (main.length) h += '<div class="story__blocks">' + main.map(blockHTML).join('') + '</div>';
    if (p.link && !p.link.href && PREVIEW) h += '<p class="story__link is-ph">' + esc(p.link.label || 'Project link') + ' · link to be added (preview only)</p>';
    if (st.note) h += '<p class="story__note">' + esc(st.note) + '</p>';
    return h + '</div>';
  }
  /* a video played on the page. With captions, the words run in a bar
     under the picture, so they never cover the interface in the video. */
  function storyVideoHTML(v) {
    var cc = v.captions;
    return '<figure class="story__video' + (cc ? ' has-cc' : '') + '">' +
      '<video controls playsinline preload="metadata"' + (v.poster ? ' poster="' + esc(v.poster) + '"' : '') + (v.ratio ? ' style="aspect-ratio:' + esc(v.ratio) + '"' : '') + '>' +
        '<source src="' + esc(v.src) + '" type="video/mp4">' +
        (cc ? '<track kind="captions" src="' + esc(cc) + '" srclang="en" label="English" default>' : '') + '</video>' +
      (cc ? '<div class="story__cc"><button type="button" class="story__cc-btn" aria-pressed="true" title="Turn captions on or off">CC</button><p class="story__cc-t"></p></div>' : '') +
      (v.title || v.desc ? '<figcaption>' + (v.title ? '<b>' + esc(v.title) + '</b> ' : '') + esc(v.desc || '') + '</figcaption>' : '') + '</figure>';
  }
  /* wire the caption bars once the page is drawn */
  function wireCaptions(root) {
    $$('.story__video.has-cc', root).forEach(function (fig) {
      var vid = $('video', fig), out = $('.story__cc-t', fig), btn = $('.story__cc-btn', fig), on = true;
      var tr = vid.textTracks && vid.textTracks[0];
      if (!tr) return;
      tr.mode = 'hidden';
      function show() {
        var c = tr.activeCues && tr.activeCues[0];
        out.textContent = on && c ? c.text : '';
        btn.setAttribute('aria-pressed', on ? 'true' : 'false');
        fig.classList.toggle('cc-off', !on);
      }
      tr.addEventListener('cuechange', show);
      /* the player's own captions menu switches the bar instead of drawing over the video */
      if (vid.textTracks.addEventListener) vid.textTracks.addEventListener('change', function () {
        if (tr.mode === 'showing') { tr.mode = 'hidden'; on = true; }
        else if (tr.mode === 'disabled') { tr.mode = 'hidden'; on = false; }
        show();
      });
      btn.addEventListener('click', function () { on = !on; show(); });
    });
  }
  function statsHTML(list) {
    return '<ul class="story__stats">' + list.map(function (x) {
      return '<li><b>' + esc(x.big) + '</b><span>' + esc(x.label) + '</span>' + (x.sub ? '<small>' + esc(x.sub) + '</small>' : '') + '</li>'; }).join('') + '</ul>';
  }
  function blockHTML(b) {
    var h = '<section class="sblock' + (b.mine ? ' sblock--mine' : '') + (b.wide || b.cards || b.bars ? ' sblock--wide' : '') + '">' +
      '<h5 class="sblock__h">' + esc(b.label) + '</h5>';
    if (b.text) h += (Array.isArray(b.text) ? b.text : [b.text]).map(function (t) { return '<p class="sblock__p">' + esc(t) + '</p>'; }).join('');
    if ((b.items || []).length) h += '<ul class="sblock__list">' + b.items.map(function (t) { return '<li>' + esc(t) + '</li>'; }).join('') + '</ul>';
    if ((b.stats || []).length) h += statsHTML(b.stats);
    if ((b.cards || []).length) h += '<div class="scards">' + b.cards.map(function (c) {
      return '<article class="scard">' + (c.sub ? '<span class="scard__sub">' + esc(c.sub) + '</span>' : '') +
        '<h6 class="scard__h">' + esc(c.h) + '</h6><p class="scard__t">' + esc(c.t) + '</p>' +
        ((c.tags || []).length ? '<p class="stags">' + c.tags.map(function (t) { return '<span>' + esc(t) + '</span>'; }).join('') + '</p>' : '') + '</article>';
    }).join('') + '</div>';
    if (b.bars && (b.bars.rows || []).length) {
      /* max: a fixed scale (e.g. 1,500 or 100); mark: a labelled line on it */
      var max = b.bars.max || Math.max.apply(null, b.bars.rows.map(function (r) { return r.value; }));
      var mk = b.bars.mark, fmt = function (v) { return (b.bars.prefix || '') + Number(v).toLocaleString('en-US') + (b.bars.suffix || ''); };
      h += '<ul class="sbars' + (mk ? ' sbars--mark' : '') + '">' + b.bars.rows.map(function (r) {
        return '<li><span class="sbars__l">' + esc(r.label) + (r.note ? '<small>' + esc(r.note) + '</small>' : '') + '</span>' +
          '<span class="sbars__track"><i style="width:' + Math.max(1, Math.min(100, r.value / max * 100)).toFixed(1) + '%"></i>' +
          (mk ? '<em style="left:' + (mk.value / max * 100).toFixed(1) + '%"></em>' : '') + '</span>' +
          '<b class="sbars__v">' + esc(fmt(r.value)) + '</b></li>'; }).join('') + '</ul>' +
        (mk ? '<p class="sbars__key"><em></em>' + esc(mk.label) + '</p>' : '') +
        (b.bars.caption ? '<p class="sbars__cap">' + esc(b.bars.caption) + '</p>' : '');
    }
    if ((b.tags || []).length) h += '<p class="stags">' + b.tags.map(function (t) { return '<span>' + esc(t) + '</span>'; }).join('') + '</p>';
    return h + '</section>';
  }

  function noteHTML(nt) {
    var pts = (nt.points || []).map(function (x) { return typeof x === 'string' ? { t: x } : x; });
    return '<article class="note">' +
      '<header class="note__top"><div>' +
        (nt.label ? '<span class="note__label">' + esc(nt.label) + '</span>' : '') +
        '<h5 class="note__h">' + esc(nt.title || '') + '</h5></div>' +
        (nt.note ? '<p class="note__foot"><svg viewBox="0 0 24 24" aria-hidden="true"><rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/></svg>' + esc(nt.note) + '</p>' : '') +
      '</header>' +
      (pts.length ? '<ul class="note__grid">' + pts.map(function (x) {
        return '<li class="note__item"><span class="note__icon"><svg viewBox="0 0 24 24" aria-hidden="true">' + (NOTE_ICON[x.icon] || NOTE_ICON.dot) + '</svg></span>' +
          (x.h ? '<b>' + esc(x.h) + '</b>' : '') + '<span class="note__t">' + esc(x.t || '') + '</span></li>';
      }).join('') + '</ul>' : '') +
    '</article>';
  }

  function mediaItem(m) {
    var t = TYPE[m.type] || TYPE.image;
    var cap = '<span class="m__cap"><span class="m__type">' + esc(m.tag || t.label) + '</span>' +
      (m.title ? '<span class="m__title">' + esc(m.title) + '</span>' : '') +
      (m.desc ? '<span class="m__desc">' + esc(m.desc) + '</span>' : '') + '</span>';
    var cls = 'm m--' + t.shape + (m.src ? '' : ' is-ph');

    if (!m.src) {
      return '<div class="' + cls + '" data-type="' + m.type + '"><span class="m__box">' +
        '<svg viewBox="0 0 24 24" aria-hidden="true">' + (ICON[m.type] || ICON.image) + '</svg>' +
        '<small>' + (m.add ? '+ Add media' : 'Placeholder · preview only') + '</small></span>' + cap + '</div>';
    }

    if (m.type === 'videopost') {
      var vr = ratioOf(m.ratio), len = clock(m.post.duration), kind = vr && vr < 1 ? 'Reel' : 'Video';
      return '<button type="button" class="m m--video has-ratio' + (m.draft ? ' is-draft' : '') + '"' + (vr ? ' data-r="' + vr + '"' : '') + ' data-type="videopost" data-post="' + esc(m.post.id) + '" data-cursor="view" aria-label="Play ' + esc(kind.toLowerCase()) + ': ' + esc(m.title) + (len ? ', ' + len : '') + '">' +
        '<span class="m__box"' + (vr ? ' style="aspect-ratio:' + esc(m.ratio) + '"' : '') + '>' +
          (m.src ? '<img src="' + esc(m.src) + '" alt="" loading="lazy" decoding="async">' : '') +
          '<b class="m__play" aria-hidden="true">&#9654;</b>' +
          (len ? '<span class="m__len">' + len + '</span>' : '') +
          (m.draft ? '<em class="tile__draft">Draft</em>' : '') + '</span>' +
        '<span class="m__cap"><span class="m__type">' + kind + (len ? ' \u00B7 ' + len : '') + '</span>' +
        '<span class="m__title">' + esc(m.title) + '</span>' + (m.desc ? '<span class="m__desc">' + esc(m.desc) + '</span>' : '') + '</span></button>';
    }

    if (m.type === 'carousel') {
      var n = (m.post.slides || []).length, cr = ratioOf(m.ratio), w = words(m.post);
      var icon = w.doc ? ICON.document : '<rect x="7" y="3" width="14" height="14" rx="2.5"/><path d="M4 7v11a3 3 0 0 0 3 3h11"/>';
      return '<button type="button" class="m m--carousel' + (w.doc ? ' m--doc' : '') + (n === 1 ? ' m--single' : '') + ' has-ratio"' + (cr ? ' data-r="' + cr + '"' : '') + ' data-type="carousel"' + (w.doc ? ' data-doc="1"' : '') + ' data-post="' + esc(m.post.id) + '" data-cursor="view" aria-label="Open ' + esc(w.kind.toLowerCase()) + ': ' + esc(m.title) + (n > 1 ? ', ' + n + ' ' + w.many : '') + '">' +
        '<span class="m__box"' + (cr ? ' style="aspect-ratio:' + esc(m.ratio) + '"' : '') + '><img src="' + esc(m.src) + '" alt="' + esc(m.alt) + '" loading="lazy" decoding="async"></span>' +
        '<span class="m__cap"><span class="m__type"><svg viewBox="0 0 24 24" aria-hidden="true">' + icon + '</svg>' + esc(w.label) + '</span>' +
        '<span class="m__title">' + esc(m.title) + '</span>' + (m.desc ? '<span class="m__desc">' + esc(m.desc) + '</span>' : '') + '</span></button>';
    }

    m.sec = curSec;
    var i = openable.push(m) - 1, box;
    if (t.video && !/\.pdf$/i.test(m.src)) {
      box = (m.poster ? '<img src="' + esc(m.poster) + '" alt="" loading="lazy" decoding="async">'
                      : '<video src="' + esc(m.src) + '#t=0.1" preload="metadata" muted playsinline aria-hidden="true"></video>') +
        '<b class="m__play" aria-hidden="true">&#9654;</b>';
    } else if (t.shape === 'doc' || /\.pdf$/i.test(m.src)) {
      box = '<svg viewBox="0 0 24 24" aria-hidden="true">' + ICON.document + '</svg><small>Open document</small>';
    } else {
      box = '<img src="' + esc(m.thumb || m.src) + '" alt="' + esc(m.alt) + '" loading="lazy" decoding="async">';
    }
    /* a known ratio shows the piece at its true shape, uncropped */
    var r = ratioOf(m.ratio), shape = r ? ' style="aspect-ratio:' + esc(m.ratio) + '"' : '';
    return '<button type="button" class="' + cls + (shape ? ' has-ratio' : '') + '"' + (r ? ' data-r="' + r + '"' : '') + ' data-type="' + m.type + '" data-i="' + i + '" data-cursor="view" aria-label="Open ' + esc(m.title || t.label) + '">' +
      '<span class="m__box"' + shape + '>' + box + '</span>' + cap + '</button>';
  }

  /* a carousel, or a document / presentation read page by page (it has a kind) */
  function words(post) {
    var one = post.kind ? (post.unit || 'page') : 'slide', n = (post.slides || []).length, sides = post.sides;
    var w = { kind: post.kind || 'Carousel', one: one, One: one.charAt(0).toUpperCase() + one.slice(1), many: one + 's', doc: !!post.kind };
    /* the label: "Carousel · 6 slides", "Newsletter · 8 pages", "Door hanger · Front & back", "Lawn sign" */
    w.label = sides && sides.length === n ? w.kind + ' \u00B7 ' + sides[0] + ' & ' + sides.slice(1).join(' & ').toLowerCase()
      : n === 1 && w.doc ? w.kind : w.kind + ' \u00B7 ' + n + ' ' + w.many;
    /* where you are: "Slide 2 of 6", "Back", or nothing for a single design */
    w.at = function (i) {
      return sides && sides[i] ? sides[i] : n === 1 && w.doc ? '' : w.One + ' ' + (i + 1) + ' of ' + n;
    };
    w.line = function (i) { var a = w.at(i); return post.title + (a ? ' \u00B7 ' + a : ''); };
    return w;
  }

  /* ---------- one carousel post, Instagram-style ---------- */
  function findPost(g, id) {
    for (var i = 0; i < g.projects.length; i++) {
      var hit = (g.projects[i].posts || []).filter(function (x) { return x.id === id; })[0];
      if (hit) return { project: g.projects[i], post: hit, kind: 'carousel' };
      var vid = (g.projects[i].videos || []).filter(function (x) { return x.id === id && (!x.draft || PREVIEW); })[0];
      if (vid) return { project: g.projects[i], post: vid, kind: 'video' };
    }
    return null;
  }

  function clock(sec) {
    if (!sec) return '';
    sec = Math.round(+sec);
    return Math.floor(sec / 60) + ':' + ('0' + (sec % 60)).slice(-2);
  }

  /* ---------- one video, on its own page ---------- */
  function videoHTML(c, g, proj, v) {
    var r = ratioOf(v.ratio) || 0.5625, len = clock(v.duration), kind = r < 1 ? 'Reel' : 'Video';
    var home = esc((S.showcase && S.showcase.headline) || 'Explore My Work');
    return '<div class="gal post post--video">' +
      '<p class="crumbs"><button type="button" data-go="home">' + home + '</button><i aria-hidden="true">/</i>' +
        '<button type="button" data-go="cat">' + esc(c.label) + '</button><i aria-hidden="true">/</i>' +
        '<button type="button" data-go="brand">' + esc(g.name) + '</button><i aria-hidden="true">/</i>' +
        '<button type="button" data-go="return" data-sec="' + esc(proj.id) + '">' + esc(proj.title) + '</button><i aria-hidden="true">/</i>' +
        '<span>' + esc(v.title) + '</span></p>' +
      '<div class="post__head"><span class="post__kind">' + kind + (len ? ' \u00B7 ' + len : '') + '</span>' +
        '<h3>' + esc(v.title) + '</h3>' + (v.desc ? '<p>' + esc(v.desc) + '</p>' : '') + '</div>' +
      '<div class="post__viewer post__viewer--video" style="--r:' + r + '">' +
        '<button type="button" class="post__close" data-go="return" data-sec="' + esc(proj.id) + '" aria-label="Close and return to ' + esc(proj.title) + '"><span aria-hidden="true">&times;</span></button>' +
        '<figure class="post__frame post__frame--video">' +
          '<video class="post__video" controls playsinline preload="metadata"' + (v.poster ? ' poster="' + esc(v.poster) + '"' : '') + ' aria-label="' + esc(v.title) + '">' +
            '<source src="' + esc(v.src) + '" type="video/mp4"></video></figure>' +
        arrowsHTML(postList(proj), v.id, 'video') +
        '<p class="post__count">' + esc(v.title) + (len ? ' \u00B7 ' + len : '') + '</p>' +
      '</div>' +
      '<button type="button" class="back" data-go="return" data-sec="' + esc(proj.id) + '"><i>&larr;</i> Back to ' + esc(proj.title) + '</button></div>';
  }

  function postHTML(c, g, proj, post) {
    var n = post.slides.length, home = esc((S.showcase && S.showcase.headline) || 'Explore My Work');
    var r0 = ratioOf(post.slides[0].ratio) || 0.8;
    var sb = siblings(postList(proj), post.id), w = words(post);
    /* documents: back to the exact spot in the gallery, like videos */
    var back = w.doc ? 'return' : 'section';
    return '<div class="gal post' + (w.doc ? ' post--doc' : '') + '">' +
      '<p class="crumbs"><button type="button" data-go="home">' + home + '</button><i aria-hidden="true">/</i>' +
        '<button type="button" data-go="cat">' + esc(c.label) + '</button><i aria-hidden="true">/</i>' +
        '<button type="button" data-go="brand">' + esc(g.name) + '</button><i aria-hidden="true">/</i>' +
        '<button type="button" data-go="section" data-sec="' + esc(proj.id) + '">' + esc(proj.title) + '</button><i aria-hidden="true">/</i>' +
        '<span>' + esc(post.title) + '</span></p>' +
      '<div class="post__head"><span class="post__kind">' + esc(w.label) + '</span>' +
        '<h3>' + esc(post.title) + '</h3>' + (post.desc ? '<p>' + esc(post.desc) + '</p>' : '') + '</div>' +
      '<div class="post__viewer" style="--r:' + r0 + '"' +
        (sb.prev ? ' data-prev-post="' + esc(sb.prev.id) + '" data-prev-title="' + esc(sb.prev.title || '') + '"' : '') +
        (sb.next ? ' data-next-post="' + esc(sb.next.id) + '" data-next-title="' + esc(sb.next.title || '') + '"' : '') +
        ' role="region" aria-roledescription="' + (w.doc ? 'document' : 'carousel') + '" aria-label="' + esc(post.title) + '">' +
        '<button type="button" class="post__close" data-go="' + back + '" data-sec="' + esc(proj.id) + '" aria-label="Close and return to ' + esc(proj.title) + '"><span aria-hidden="true">&times;</span></button>' +
        '<button type="button" class="post__nav post__nav--prev" data-step="-1" aria-label="Previous ' + w.one + '">&larr;</button>' +
        '<figure class="post__frame"><img class="post__img" src="' + esc(post.slides[0].src) + '" alt="' + esc(w.line(0).replace(' \u00B7 ', ', ')) + '" decoding="async"></figure>' +
        '<button type="button" class="post__nav post__nav--next" data-step="1" aria-label="Next ' + w.one + '">&rarr;</button>' +
        /* past 10 pages the dots get too small to tap; the count says where you are */
        (n > 10 || n === 1 ? '' : '<div class="post__dots">' + post.slides.map(function (x, i) {
          return '<button type="button" class="post__dot" data-to="' + i + '" aria-label="' + esc(post.sides && post.sides[i] ? post.sides[i] : w.One + ' ' + (i + 1)) + '"' + (i ? '' : ' aria-current="true"') + '></button>';
        }).join('') + '</div>') +
        (w.doc ? '<div class="post__meta">' : '') +
        '<p class="post__count" aria-live="polite">' + esc(w.line(0)) + '</p>' +
        /* documents: the whole page on a full-screen viewer */
        (w.doc ? '<button type="button" class="post__read" data-read><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M14 4h6v6M10 20H4v-6M20 4l-7 7M4 20l7-7"/></svg>Full screen</button></div>' : '') +
      '</div>' +
      '<button type="button" class="back" data-go="' + back + '" data-sec="' + esc(proj.id) + '"><i>&larr;</i> Back to ' + esc(proj.title) + '</button></div>';
  }

  var cur = null;
  function initPost(post) {
    var view = $('.post__viewer', stage), img = $('.post__img', view), n = post.slides.length, w = words(post);
    cur = { post: post, i: 0, go: go };
    var prevPost = view.getAttribute('data-prev-post'), nextPost = view.getAttribute('data-next-post');
    function go(i) {
      if (!img) return;
      if (i < 0) { if (prevPost) openSibling(prevPost); return; }
      if (i >= n) { if (nextPost) openSibling(nextPost); return; }
      cur.i = i;
      var sl = post.slides[i];
      view.style.setProperty('--r', ratioOf(sl.ratio) || 0.8);
      img.style.opacity = '0';
      var done = function () { img.style.opacity = '1'; };
      img.onload = done;
      img.src = sl.src;
      img.alt = w.line(i).replace(' \u00B7 ', ', ');
      if (img.complete) done();
      $('.post__count', view).textContent = w.line(i);
      $$('.post__dot', view).forEach(function (d, j) { if (j === i) d.setAttribute('aria-current', 'true'); else d.removeAttribute('aria-current'); });
      /* the arrows carry on into the previous / next carousel; they only grey out at the very ends */
      var pb = $('.post__nav--prev', view), nb = $('.post__nav--next', view);
      pb.disabled = i === 0 && !prevPost;
      nb.disabled = i === n - 1 && !nextPost;
      pb.setAttribute('aria-label', i === 0 && prevPost ? 'Previous post: ' + view.getAttribute('data-prev-title') : 'Previous ' + w.one);
      nb.setAttribute('aria-label', i === n - 1 && nextPost ? 'Next post: ' + view.getAttribute('data-next-title') : 'Next ' + w.one);
      /* load the neighbours early so the next tap is instant */
      [i - 1, i + 1].forEach(function (k) { if (post.slides[k]) { var pre = new Image(); pre.src = post.slides[k].src; } });
    }
    cur.go = go;
    go(0);

    view.addEventListener('click', function (e) {
      var st = e.target.closest('[data-step]'), dot = e.target.closest('[data-to]');
      if (st) go(cur.i + (+st.getAttribute('data-step')));
      else if (dot) go(+dot.getAttribute('data-to'));
      else if ((e.target === img || e.target.closest('[data-read]')) && P.project) {
        /* the full-size viewer, stepping through the same slides */
        P.project.open(post.slides.map(function (x, k) {
          return { type: 'image', src: x.src, ratio: x.ratio || '', title: post.title + (w.at(k) ? ' \u00B7 ' + w.at(k).charAt(0).toLowerCase() + w.at(k).slice(1) : ''), alt: post.title,
                   doc: w.doc, kind: w.doc ? w.kind : '' };
        }), cur.i, img);
      }
    });
    /* swipe on touch screens */
    var x0 = null;
    img.addEventListener('pointerdown', function (e) { x0 = e.clientX; });
    img.addEventListener('pointerup', function (e) {
      if (x0 === null) return;
      var dx = e.clientX - x0; x0 = null;
      if (Math.abs(dx) > 40) { e.preventDefault(); go(cur.i + (dx < 0 ? 1 : -1)); img.dataset.swiped = '1'; setTimeout(function () { delete img.dataset.swiped; }, 50); }
    });
    img.addEventListener('click', function (e) { if (img.dataset.swiped) e.stopImmediatePropagation(); }, true);
  }

  /* arrow keys move through the carousel when no viewer is open */
  document.addEventListener('keydown', function (e) {
    if (!state.post || !cur || (P.project && P.project.isOpen())) return;
    if (e.target.closest && e.target.closest('input,textarea')) return;
    if (e.key === 'ArrowLeft') cur.go(cur.i - 1);
    if (e.key === 'ArrowRight') cur.go(cur.i + 1);
    if (e.key === 'Escape') { var x = $('.post__close', stage); if (x) { e.preventDefault(); x.click(); } }
  });

  /* Explore My Work changes height as views change, so the smooth-scroll
     library's cached page height goes stale and caps the scroll. Measure
     the exact position, refresh the library, then jump there. */
  function scrollToEl(el, off) {
    if (!el) return;
    var y = Math.max(0, Math.round(el.getBoundingClientRect().top + window.pageYOffset + (off || 0)));
    if (P.lenis) {
      P.lenis.resize();
      /* a jump, not an animation: the content was just swapped, and an
         in-flight smooth scroll would otherwise swallow the request */
      P.lenis.scrollTo(y, { immediate: true, force: true });
    } else {
      window.scrollTo(0, y);
    }
  }

  /* Open a post with the whole slide, the close button and the controls
     in view: the viewer lines up just under the nav bar. (If the title
     above fits on screen too, the page shows that as well.) */
  function scrollToPost() {
    var post = $('.post', stage), view = $('.post__viewer', stage);
    if (!post || !view) return;
    /* the whole post (title to the title line under the slide) 90px under the top
       when it fits; otherwise scroll just enough to keep the controls on screen, never
       letting the slide itself slip under the nav */
    var nav = document.querySelector('.nav__in');
    var navB = nav ? nav.getBoundingClientRect().bottom : 70;
    var pt = post.getBoundingClientRect().top, vr = view.getBoundingClientRect();
    var top = Math.max(window.innerHeight - 12 - (vr.bottom - pt), navB + 10 - (vr.top - pt));
    scrollToEl(post, -Math.min(top, 90));
  }

  /* open the previous / next post or video of the same section, in place */
  function openSibling(id) {
    var wasVid = !!$('.post--video', stage);
    go({ cat: state.cat, key: state.key, post: id }, 'replace');
    scrollToPost();
    var nv = wasVid && $('.post__video', stage);
    if (nv) { var pp = nv.play(); if (pp && pp.catch) pp.catch(function () {}); }
  }

  function onStageClick(e) {
    var nav = e.target.closest('[data-go]');
    if (nav) {
      var to = nav.getAttribute('data-go');
      if (to === 'return' && returnY !== null) { go({ cat: state.cat, key: state.key }, true); return; }
      if (to === 'home') { animNext = true; go({ cat: null }, true); return; }
      else if (to === 'cat') go({ cat: state.cat }, true);
      else {
        /* back to the brand gallery, landing on the section the post came from */
        go({ cat: state.cat, key: state.key }, true);
        var sec = (to === 'section' || to === 'return') && document.getElementById('proj-' + nav.getAttribute('data-sec'));
        if (sec) { scrollToEl(sec, -100); return; }
      }
      keepInView(); return;
    }

    var ba = e.target.closest('[data-ba]');
    if (ba && P.project) { P.project.open(baList(ba.getAttribute('data-ba')), +ba.getAttribute('data-k'), ba); return; }

    var np = e.target.closest('[data-nav-post]');
    if (np) { openSibling(np.getAttribute('data-nav-post')); return; }
    var nk = e.target.closest('[data-nav-key]');
    if (nk) { go({ cat: state.cat, key: nk.getAttribute('data-nav-key') }, 'replace'); scrollToEl(stage, -110); return; }

    var card = e.target.closest('.m[data-post]');
    if (card) {
      var isVid = card.getAttribute('data-type') === 'videopost';
      if (isVid || card.hasAttribute('data-doc')) returnY = window.pageYOffset;
      go({ cat: state.cat, key: state.key, post: card.getAttribute('data-post') }, true);
      scrollToPost();
      /* the click counts as permission to play with sound */
      var vEl = isVid && $('.post__video', stage);
      if (vEl) { var pr = vEl.play(); if (pr && pr.catch) pr.catch(function () {}); }
      return;
    }

    var tile = e.target.closest('.tile');
    if (tile) { go({ cat: state.cat, key: tile.getAttribute('data-k') }, true); keepInView(); return; }

    var f = e.target.closest('.gal__filters button');
    if (f) {
      var t = f.getAttribute('data-t');
      $$('.gal__filters button', stage).forEach(function (b) { b.setAttribute('aria-pressed', b === f ? 'true' : 'false'); });
      $$('.m', stage).forEach(function (m) { m.hidden = !!t && m.getAttribute('data-type') !== t; });
      $$('.proj', stage).forEach(function (s) { s.hidden = !!t && !$$('.m', s).some(function (m) { return !m.hidden; }); });
      layoutRows();
      return;
    }

    var cb = !e.target.closest('a') && e.target.closest('[data-cert]');
    if (cb && P.project) {
      var cl = ((S.showcase || {}).certificates || []).filter(function (c) { return c.image; }).map(function (c) {
        return { type: 'image', src: c.image, title: c.title || c.name, alt: c.name || c.title, kind: 'Certificate',
                 desc: '' };
      });
      var ci = ((S.showcase || {}).certificates || [])[+cb.getAttribute('data-cert')];
      P.project.open(cl, Math.max(0, cl.map(function (x) { return x.src; }).indexOf(ci && ci.image)), cb);
      return;
    }
    var item = e.target.closest('.m[data-i]');
    if (item && P.project) {
      var picked = openable[+item.getAttribute('data-i')];
      var same = openable.filter(function (x) { return x.sec === picked.sec; });
      P.project.open(same, same.indexOf(picked), item);
    }
  }

  /* after a view change, bring the top of the new view into sight */
  function keepInView() {
    var top = stage.getBoundingClientRect().top;
    if (top < 60 || top > window.innerHeight * 0.6) scrollToEl(stage, -110);
  }

  /* no entrance animation: the cards are visible at rest */
  function animIndex() {}

  P.work = { render: renderWork, anim: animIndex };
})();
