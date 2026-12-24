// Two small offline games for the popular-science page. No network, no heavy work.
(function () {
  var el = document.getElementById('game-data');
  if (!el) return;
  var D = JSON.parse(el.textContent), T = D.t;
  function fmt(s, o) { return s.replace(/\{(\w+)\}/g, function (_, k) { return o[k]; }); }
  function shuffle(a) { a = a.slice(); for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)); var t = a[i]; a[i] = a[j]; a[j] = t; } return a; }
  function h(tag, cls, text) { var e = document.createElement(tag); if (cls) e.className = cls; if (text != null) e.textContent = text; return e; }

  // ---------- quiz ----------
  var qBox = document.querySelector('#quiz .game-body');
  function quizStart() {
    var qs = shuffle(D.quiz), i = 0, score = 0;
    function show() {
      qBox.innerHTML = '';
      if (i >= qs.length) {
        qBox.appendChild(h('p', 'score', fmt(T.score, { s: score, n: qs.length })));
        var again = h('button', 'btn btn-primary', T.again); again.type = 'button';
        again.onclick = quizStart; qBox.appendChild(again); again.focus(); return;
      }
      var q = qs[i];
      qBox.appendChild(h('p', 'progress-t', (i + 1) + ' / ' + qs.length));
      qBox.appendChild(h('p', 'q', q[0]));
      var opts = shuffle(q[1].map(function (t, k) { return { t: t, ok: k === q[2] }; }));
      var list = h('div', 'opts');
      opts.forEach(function (o) {
        var b = h('button', 'opt', o.t); b.type = 'button';
        b.onclick = function () {
          Array.prototype.forEach.call(list.children, function (c) { c.disabled = true; });
          if (o.ok) { score++; b.classList.add('ok'); } else {
            b.classList.add('no');
            Array.prototype.forEach.call(list.children, function (c, idx) { if (opts[idx].ok) c.classList.add('ok'); });
          }
          var fb = h('div', 'feedback');
          fb.appendChild(h('p', o.ok ? 'good' : 'bad', o.ok ? T.right : fmt(T.wrong, { a: q[1][q[2]] })));
          fb.appendChild(h('p', null, q[3]));
          var src = h('p', 'src', q[4] + ' ');
          if (q[5]) { var a = h('a', null, T.paper); a.href = q[5]; src.appendChild(a); }
          fb.appendChild(src);
          var nx = h('button', 'btn btn-primary', T.next); nx.type = 'button';
          nx.onclick = function () { i++; show(); };
          fb.appendChild(nx); qBox.appendChild(fb); nx.focus();
        };
        list.appendChild(b);
      });
      qBox.appendChild(list);
    }
    show();
  }
  if (qBox) quizStart();

  // ---------- find the real spider ----------
  var sBox = document.querySelector('#spot .game-body');
  var ROUNDS = 5;
  function spotStart() {
    var r = 0, score = 0;
    function round() {
      sBox.innerHTML = '';
      if (r >= ROUNDS) {
        sBox.appendChild(h('p', 'score', fmt(T.spot_done, { s: score, n: ROUNDS })));
        var again = h('button', 'btn btn-primary', T.again); again.type = 'button';
        again.onclick = spotStart; sBox.appendChild(again); again.focus(); return;
      }
      sBox.appendChild(h('p', 'progress-t', fmt(T.round, { r: r + 1, n: ROUNDS })));
      var n = 6 + r;                       // a few more decoys each round
      var items = [{ real: true }];
      for (var k = 1; k < n; k++) items.push({ real: false, d: D.decoys[k % D.decoys.length], rot: Math.floor(Math.random() * 40) - 20 });
      items = shuffle(items);
      var thread = h('div', 'thread');
      var msg = h('p', 'feedback-line');
      items.forEach(function (it, idx) {
        var b = h('button', 'target'); b.type = 'button';
        b.setAttribute('aria-label', fmt(T.item, { i: idx + 1 }));
        b.innerHTML = it.real ? D.real : it.d;
        b.style.transform = 'rotate(' + (it.real ? (Math.floor(Math.random() * 40) - 20) : it.rot) + 'deg)';
        b.onclick = function () {
          Array.prototype.forEach.call(thread.children, function (c) { c.disabled = true; });
          if (it.real) { score++; b.classList.add('ok'); msg.textContent = T.found; }
          else {
            b.classList.add('no'); msg.textContent = T.missed;
            Array.prototype.forEach.call(thread.children, function (c, j) { if (items[j].real) c.classList.add('ok'); });
          }
          var nx = h('button', 'btn btn-primary', T.next); nx.type = 'button';
          nx.onclick = function () { r++; round(); };
          sBox.appendChild(nx); nx.focus();
        };
        thread.appendChild(b);
      });
      sBox.appendChild(thread); sBox.appendChild(msg);
    }
    round();
  }
  if (sBox) spotStart();
})();
