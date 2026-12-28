// Gallery filter tabs, "Show more", photo viewer and the footer year. The page works without JavaScript:
// without it, selecting a gallery photo opens the full-size image in a new tab.
(function () {
  var PAGE = 8;
  var grid = document.getElementById('gal-grid');
  var figs = Array.prototype.slice.call(grid.children);
  var bar = document.getElementById('filters');
  var chips = Array.prototype.slice.call(bar.querySelectorAll('.chip-btn'));
  var more = document.getElementById('more');
  var status = document.getElementById('gal-status');
  var valid = chips.map(function (c) { return c.getAttribute('data-cat'); });
  var cat = 'all', shown = PAGE, visible = figs.slice();

  function render() {
    var m = figs.filter(function (f) { return cat === 'all' || f.getAttribute('data-cat') === cat; });
    figs.forEach(function (f) { f.hidden = true; });
    visible = m.slice(0, shown);
    visible.forEach(function (f) { f.hidden = false; });
    status.textContent = 'Showing ' + visible.length + ' of ' + m.length + ' photos';
    var left = m.length - visible.length;
    more.hidden = left <= 0;
    more.textContent = 'Show ' + Math.min(PAGE, left) + ' more photo' + (Math.min(PAGE, left) === 1 ? '' : 's');
    chips.forEach(function (c) { c.setAttribute('aria-pressed', c.getAttribute('data-cat') === cat ? 'true' : 'false'); });
  }
  function fromHash() {
    var h = (location.hash || '').replace('#gallery-', '');
    return valid.indexOf(h) >= 0 && location.hash.indexOf('#gallery-') === 0 ? h : null;
  }
  bar.hidden = false;
  chips.forEach(function (c) {
    c.addEventListener('click', function () {
      cat = c.getAttribute('data-cat'); shown = PAGE; render();
      try { history.replaceState(null, '', '#gallery-' + cat); } catch (e) {}
    });
  });
  more.addEventListener('click', function () { shown += PAGE; render(); });
  window.addEventListener('hashchange', function () { var h = fromHash(); if (h && h !== cat) { cat = h; shown = PAGE; render(); } });
  var start = fromHash(); if (start) cat = start;
  render();

  // Photo viewer: moves through the photos currently shown
  var dlg = document.getElementById('lightbox');
  if (dlg && typeof dlg.showModal === 'function') {
    var img = document.getElementById('lb-img'), cap = document.getElementById('lb-cap'), meta = document.getElementById('lb-meta');
    var list = [], idx = 0;
    var show = function (i) {
      idx = (i + list.length) % list.length;
      var a = list[idx];
      img.src = a.getAttribute('href');
      img.alt = a.querySelector('img').alt;
      cap.textContent = a.getAttribute('data-caption') || '';
      meta.textContent = a.getAttribute('data-cat-label') + ' · ' + (idx + 1) + ' of ' + list.length;
    };
    grid.addEventListener('click', function (e) {
      var a = e.target.closest('a.ph'); if (!a) return;
      e.preventDefault();
      list = visible.map(function (f) { return f.querySelector('a.ph'); });
      show(list.indexOf(a)); dlg.showModal();
    });
    document.getElementById('lb-prev').addEventListener('click', function () { show(idx - 1); });
    document.getElementById('lb-next').addEventListener('click', function () { show(idx + 1); });
    document.getElementById('lb-close').addEventListener('click', function () { dlg.close(); });
    dlg.addEventListener('click', function (e) { if (e.target === dlg) dlg.close(); });
    dlg.addEventListener('keydown', function (e) { if (e.key === 'ArrowLeft') show(idx - 1); if (e.key === 'ArrowRight') show(idx + 1); });
  }

  var year = document.getElementById('year');
  if (year) year.textContent = new Date().getFullYear();
})();
