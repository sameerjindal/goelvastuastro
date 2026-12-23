// Copy buttons, gallery arrows and the footer year. The page works without JavaScript:
// without it the gallery still scrolls sideways with touch, trackpad or the keyboard.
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

  var track = document.getElementById('carousel');
  var btns = document.getElementById('car-btns');
  if (track && btns) {
    btns.hidden = false;
    var step = function (dir) {
      var slide = track.querySelector('.slide');
      var w = slide ? slide.getBoundingClientRect().width + 16 : track.clientWidth * 0.8;
      track.scrollBy({ left: dir * w, behavior: 'smooth' });
    };
    document.getElementById('car-prev').addEventListener('click', function () { step(-1); });
    document.getElementById('car-next').addEventListener('click', function () { step(1); });
  }

  var year = document.getElementById('year');
  if (year) year.textContent = new Date().getFullYear();
})();
