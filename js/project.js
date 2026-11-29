/* ============================================================
   04 · MEDIA VIEWER
   Opens one gallery item full size: images, Meta ads and
   screenshots at full resolution, videos and Reels with
   controls, documents as a link. ← → move through the
   gallery, Esc closes.
   ============================================================ */
(function () {
  'use strict';

  var P = window.PH;
  var REDUCED = P.REDUCED;
  var $ = P.$, esc = P.esc;

  var lb, stageEl, capEl, posEl, prevBtn, nextBtn, zoomBtn;
  var items = [], idx = 0, openNow = false, opener = null;
  /* documents open with the whole page in view; "View larger" zooms in,
     and that choice carries from page to page */
  var docZoom = false;

  var LABEL = { image: 'Image', 'meta-ad': 'Meta ad', dashboard: 'Analytics', video: 'Video',
                'case-study': 'Case study', reel: 'Reel', document: 'Document' };

  function isVideo(m) { return /^(video|reel|case-study)$/.test(m.type) && !/\.pdf$/i.test(m.src); }
  function isDoc(m) { return m.type === 'document' || /\.pdf$/i.test(m.src); }

  function show() {
    var m = items[idx];
    stopVideo();
    var body;
    if (isVideo(m)) {
      body = '<video class="lb__media' + (m.type === 'reel' ? ' is-tall' : '') + '" controls playsinline autoplay' +
        (m.poster ? ' poster="' + esc(m.poster) + '"' : '') + '><source src="' + esc(m.src) + '" type="video/mp4"></video>';
    } else if (isDoc(m)) {
      body = '<a class="lb__doc" href="' + esc(m.src) + '" target="_blank" rel="noopener">Open ' + esc(m.title || 'document') + ' <i>&nearr;</i></a>';
    } else {
      body = '<img class="lb__media" src="' + esc(m.src) + '" alt="' + esc(m.alt || m.title || '') + '">';
    }
    stageEl.innerHTML = body;
    lb.classList.toggle('is-doc', !!m.doc);
    setZoom(!!m.doc && docZoom);
    zoomBtn.hidden = isVideo(m) || isDoc(m);
    /* only offer "View larger" when the post is actually shown smaller than it is */
    var img = stageEl.querySelector('img.lb__media');
    if (img) {
      /* larger = the full stage width (up to 1080px or the file's own width).
         If that is no bigger than the fitted post, there is nothing to offer. */
      var check = function () {
        var cs = getComputedStyle(stageEl);
        var room = stageEl.clientWidth - parseFloat(cs.paddingLeft) - parseFloat(cs.paddingRight);
        var larger = Math.min(room, 1080, img.naturalWidth);
        /* phones: a document page reads at twice the screen width, scrolled both ways */
        if (m.doc && window.innerWidth < 768) larger = Math.min(room * 2, img.naturalWidth);
        /* a document may already be open full width, so compare with its fitted width */
        var fitted = m.doc ? Math.min(room, stageEl.clientHeight * img.naturalWidth / img.naturalHeight) : img.clientWidth;
        zoomBtn.hidden = larger <= fitted + 1;
        if (zoomBtn.hidden && m.doc) setZoom(false);
      };
      if (img.complete) check(); else img.addEventListener('load', check);
    }
    capEl.innerHTML = '<span>' + esc(m.kind || LABEL[m.type] || 'Image') + '</span>' +
      (m.title ? ' ' + esc(m.title) : '') + (m.desc ? '<small>' + esc(m.desc) + '</small>' : '');
    capEl.hidden = false;
    posEl.textContent = (idx + 1) + ' / ' + items.length;
    prevBtn.hidden = idx === 0;
    nextBtn.hidden = idx === items.length - 1;
  }

  function stopVideo() {
    var v = stageEl && stageEl.querySelector('video');
    if (v) { try { v.pause(); } catch (e) {} }
  }

  function open(list, i, from) {
    if (!list || !list.length) return;
    items = list; idx = Math.max(0, Math.min(i || 0, list.length - 1)); opener = from || null; docZoom = false;
    lb.hidden = false;
    /* reflow so the fade has a start frame */
    void lb.offsetHeight;
    lb.classList.add('is-open');
    document.body.classList.add('is-locked');
    if (P.lenis) P.lenis.stop();
    openNow = true;
    show();
    $('[data-lb-close]', lb).focus();
  }

  function close() {
    if (!openNow) return;
    stopVideo();
    openNow = false;
    lb.classList.remove('is-open');
    document.body.classList.remove('is-locked');
    if (P.lenis) P.lenis.start();
    setTimeout(function () { if (!openNow) { lb.hidden = true; stageEl.innerHTML = ''; } }, REDUCED ? 0 : 300);
    if (opener) opener.focus({ preventScroll: true });
  }

  function setZoom(on) {
    lb.classList.toggle('is-zoom', on);
    zoomBtn.setAttribute('aria-pressed', on ? 'true' : 'false');
    zoomBtn.textContent = on ? 'Fit to screen' : 'View larger';
    stageEl.scrollTop = 0;
    stageEl.scrollLeft = 0;
  }

  function step(d) {
    var n = idx + d;
    if (n < 0 || n >= items.length) return;
    idx = n; show();
  }

  function initViewer() {
    lb = $('#lb');
    if (!lb) return;
    stageEl = $('[data-lb-stage]', lb); capEl = $('[data-lb-cap]', lb); posEl = $('[data-lb-pos]', lb);
    prevBtn = $('[data-lb-prev]', lb); nextBtn = $('[data-lb-next]', lb); zoomBtn = $('[data-lb-zoom]', lb);

    zoomBtn.addEventListener('click', function () { setZoom(!lb.classList.contains('is-zoom')); docZoom = lb.classList.contains('is-zoom'); });
    /* clicking the image itself also switches between fit and larger */
    stageEl.addEventListener('click', function (e) {
      if (e.target.matches('img.lb__media') && !zoomBtn.hidden) { e.stopPropagation(); setZoom(!lb.classList.contains('is-zoom')); docZoom = lb.classList.contains('is-zoom'); }
    });

    $('[data-lb-close]', lb).addEventListener('click', close);
    prevBtn.addEventListener('click', function () { step(-1); });
    nextBtn.addEventListener('click', function () { step(1); });
    /* a click on the dark backdrop, not on the media, closes */
    lb.addEventListener('click', function (e) { if (e.target === lb || e.target === stageEl) close(); });
    document.addEventListener('keydown', function (e) {
      if (!openNow) return;
      if (e.key === 'Escape') { e.preventDefault(); close(); }
      if (e.key === 'ArrowLeft') step(-1);
      if (e.key === 'ArrowRight') step(1);
    });
  }

  P.project = {
    init: initViewer,
    open: open,
    close: close,
    isOpen: function () { return openNow; },
    setVisible: function () {}
  };
})();
