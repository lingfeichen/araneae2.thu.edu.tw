// Behavioral Ecology Lab - small enhancements. The site works without this file.
(function () {
  var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // 1. Reveal sections and start icon animations when they come on screen.
  var watched = document.querySelectorAll('.reveal, .ico');
  if ('IntersectionObserver' in window && !reduce) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); }
      });
    }, { rootMargin: '0px 0px -8% 0px' });
    watched.forEach(function (el) { io.observe(el); });
  } else {
    watched.forEach(function (el) { el.classList.add('in'); });
  }

  // 2. Count-up numbers.
  document.querySelectorAll('[data-count]').forEach(function (el) {
    var end = parseInt(el.getAttribute('data-count'), 10);
    if (reduce || !('IntersectionObserver' in window)) { el.textContent = end; return; }
    el.textContent = '0';
    var o = new IntersectionObserver(function (es) {
      if (!es[0].isIntersecting) return;
      o.disconnect();
      var t0 = null;
      function step(t) {
        if (!t0) t0 = t;
        var p = Math.min(1, (t - t0) / 1200);
        el.textContent = Math.round(end * (1 - Math.pow(1 - p, 3)));
        if (p < 1) requestAnimationFrame(step);
      }
      requestAnimationFrame(step);
    });
    o.observe(el);
  });

  // 3. Member profiles open as overlays (#p-...). Close with Esc, lock page scroll.
  function syncProfile() {
    var el = null;
    try { el = location.hash ? document.getElementById(decodeURIComponent(location.hash.slice(1))) : null; } catch (e) { el = null; }
    var isProfile = el && el.classList.contains('profile');
    document.body.classList.toggle('modal-open', !!isProfile);
    if (isProfile) { var c = el.querySelector('.close'); if (c) c.focus({ preventScroll: true }); }
  }
  if (document.querySelector('.profile')) {
    window.addEventListener('hashchange', syncProfile);
    syncProfile();
    document.addEventListener('keydown', function (e) {
      if (e.key !== 'Escape') return;
      var el = location.hash ? document.getElementById(decodeURIComponent(location.hash.slice(1))) : null;
      if (el && el.classList.contains('profile')) { var c = el.querySelector('.close'); if (c) location.hash = c.getAttribute('href'); }
    });
    document.querySelectorAll('.profile').forEach(function (p) {
      p.addEventListener('click', function (e) { if (e.target === p) { var c = p.querySelector('.close'); if (c) location.hash = c.getAttribute('href'); } });
    });
  }

  // 4. Publication search.
  var box = document.getElementById('pub-search');
  if (box) {
    var items = Array.prototype.slice.call(document.querySelectorAll('.pub'));
    var years = Array.prototype.slice.call(document.querySelectorAll('.pub-year'));
    var count = document.getElementById('pub-count');
    var tmpl = count ? count.getAttribute('data-template') : '';
    items.forEach(function (li) { li._t = li.textContent.toLowerCase(); });
    box.addEventListener('input', function () {
      var q = box.value.trim().toLowerCase().split(/\s+/).filter(Boolean);
      var n = 0;
      items.forEach(function (li) {
        var ok = q.every(function (w) { return li._t.indexOf(w) !== -1; });
        li.classList.toggle('hidden', !ok);
        if (ok) n++;
      });
      years.forEach(function (y) { y.classList.toggle('hidden', !y.querySelector('.pub:not(.hidden)')); });
      if (count) count.textContent = tmpl.replace('{n}', n);
    });
  }
})();

// Site search: send the query to Google limited to wherever the site is hosted.
document.querySelectorAll('form.site-search').forEach(function (form) {
  form.addEventListener('submit', function () {
    var box = form.querySelector('input[name="q"]');
    var path = location.pathname.replace(/\/(zh|en)\/[^\/]*$/, '');
    if (box && box.value && box.value.indexOf('site:') === -1) box.value += ' site:' + location.hostname + path;
  });
});
