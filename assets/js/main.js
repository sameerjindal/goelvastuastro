// Copy buttons, carousel arrows and the footer year. The page works without JavaScript:
// without it both carousels still scroll sideways with touch, trackpad or the keyboard.
(function () {
  document.querySelectorAll('.copy').forEach(function (btn) {
    btn.addEventListener('click', function () {
      var text = btn.getAttribute('data-copy');
      var label = btn.textContent;
      var done = function () {
        btn.textContent = 'Copied';
        setTimeout(function () { btn.textContent = label; }, 1600);
      };
      var select = function () {
        var target = btn.parentElement.querySelector('.val');
        if (!target) return;
        var range = document.createRange();
        range.selectNodeContents(target);
        var sel = window.getSelection();
        sel.removeAllRanges();
        sel.addRange(range);
      };
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(text).then(done, select);
      } else {
        select();
      }
    });
  });

  var setupCarousel = function (trackId, controlsId, itemSelector, previousId, nextId) {
    var track = document.getElementById(trackId);
    var controls = document.getElementById(controlsId);
    var previous = document.getElementById(previousId);
    var next = document.getElementById(nextId);
    if (!track || !controls || !previous || !next) return;

    controls.hidden = false;
    var step = function (dir) {
      var item = track.querySelector(itemSelector);
      var gap = parseFloat(window.getComputedStyle(track).columnGap) || 0;
      var width = item ? item.getBoundingClientRect().width + gap : track.clientWidth * 0.8;
      track.scrollBy({ left: dir * width, behavior: 'smooth' });
    };
    previous.addEventListener('click', function () { step(-1); });
    next.addEventListener('click', function () { step(1); });
  }
  setupCarousel('carousel', 'car-btns', '.slide', 'car-prev', 'car-next');
  setupCarousel('projects-track', 'project-btns', '.project', 'project-prev', 'project-next');

  var year = document.getElementById('year');
  if (year) year.textContent = new Date().getFullYear();
})();
