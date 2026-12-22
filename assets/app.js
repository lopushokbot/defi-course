(function () {
  var $ = function (s, r) { return (r || document).querySelector(s); }, $$ = function (s, r) { return [].slice.call((r || document).querySelectorAll(s)); };
  var get = function (k, d) { try { return JSON.parse(localStorage.getItem('dc-' + k)) || d; } catch (e) { return d; } };
  var set = function (k, v) { try { localStorage.setItem('dc-' + k, JSON.stringify(v)); } catch (e) {} };
  var root = document.documentElement;

  $('.theme').addEventListener('click', function () {
    var now = root.getAttribute('data-theme') || (matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light');
    var next = now === 'dark' ? 'light' : 'dark';
    root.setAttribute('data-theme', next); set('theme', next);
  });

  /* progress */
  var done = get('done', {});
  function paint() {
    var n = 0;
    $$('[data-lesson]').forEach(function (el) { el.classList.toggle('done', !!done[el.dataset.lesson]); });
    $$('.lcard').forEach(function (el) {
      var d = !!done[el.dataset.lesson]; if (d) n++;
      var s = $('.state', el); if (s) s.textContent = d ? 'Done' : '';
    });
    var bar = $('[data-progress]');
    if (bar) {
      var total = $$('.lcard').length;
      bar.hidden = !n; $('i', bar).style.width = n / total * 100 + '%'; $('span', bar).textContent = n + ' of ' + total + ' lessons done';
      var next = $$('.lcard').filter(function (c) { return !done[c.dataset.lesson]; })[0], cta = $('[data-start]');
      if (n && next) { cta.href = next.getAttribute('href'); cta.textContent = 'Continue with lesson ' + (+next.dataset.n); }
      if (n && !next) { cta.href = '#lessons'; cta.textContent = 'Review the lessons'; }
    }
    var b = $('[data-done]');
    if (b) { var on = !!done[b.dataset.done]; b.textContent = on ? 'Completed. Undo?' : 'Mark lesson as done'; b.setAttribute('aria-pressed', on); }
  }
  var db = $('[data-done]');
  if (db) db.addEventListener('click', function () { done[db.dataset.done] = !done[db.dataset.done]; set('done', done); paint(); });

  /* quiz */
  var quiz = $('.quiz');
  if (quiz) {
    var qs = $$('.q', quiz), right = 0, answered = 0;
    qs.forEach(function (q) {
      var ok = +q.dataset.ok, btns = $$('button', q);
      btns.forEach(function (b, i) {
        b.addEventListener('click', function () {
          if (q.classList.contains('answered')) return;
          q.classList.add('answered'); answered++; if (i === ok) right++;
          btns.forEach(function (x, j) { x.setAttribute('aria-disabled', 'true'); if (j === ok) x.classList.add('ok'); else if (j === i) x.classList.add('no'); });
          $('.why b', q).textContent = i === ok ? 'Correct. ' : 'Not quite. ';
          if (answered === qs.length) {
            $('.score', quiz).textContent = right + ' of ' + qs.length + ' correct.' + (right === qs.length ? ' Well done.' : ' The answers above explain the rest.');
            if (db && !done[db.dataset.done]) { done[db.dataset.done] = true; set('done', done); paint(); }
          }
        });
      });
    });
  }
  paint();

  /* videos load only on click */
  $$('.play').forEach(function (b) {
    b.addEventListener('click', function () {
      var el;
      if (b.dataset.yt) { el = document.createElement('iframe'); el.src = 'https://www.youtube-nocookie.com/embed/' + b.dataset.yt + '?autoplay=1&rel=0'; el.allow = 'autoplay; encrypted-media; picture-in-picture; fullscreen'; el.referrerPolicy = 'strict-origin-when-cross-origin'; el.title = $('b', b).textContent; }
      else { el = document.createElement('video'); el.src = b.dataset.mp4; el.controls = true; el.autoplay = true; el.setAttribute('playsinline', ''); }
      el.className = 'player'; b.replaceWith(el);
    });
  });

  /* safety checklist */
  var ch = get('check', {});
  $$('[data-check]').forEach(function (c) { c.checked = !!ch[c.dataset.check]; c.addEventListener('change', function () { ch[c.dataset.check] = c.checked; set('check', ch); }); });
  var un = $('[data-uncheck]');
  if (un) un.addEventListener('click', function () { ch = {}; set('check', ch); $$('[data-check]').forEach(function (c) { c.checked = false; }); });

  /* glossary search */
  var gs = $('[data-search]');
  if (gs) gs.addEventListener('input', function () {
    var v = gs.value.trim().toLowerCase(), n = 0;
    $$('.terms > div').forEach(function (d) { var hit = d.textContent.toLowerCase().indexOf(v) > -1; d.hidden = !hit; if (hit) n++; });
    $('.none').hidden = n > 0;
  });

  /* calculators */
  var usd = function (v) { return (v < 0 ? '−' : '') + '$' + Math.abs(v).toLocaleString('en-US', { maximumFractionDigits: Math.abs(v) < 100 && v % 1 ? 2 : 0 }); };
  var pct = function (v) { return (v < 0 ? '−' : '') + Math.abs(v).toFixed(1) + '%'; };
  var il = function (r) { return (2 * Math.sqrt(r) / (1 + r) - 1) * 100; };
  function plot(box, cur) {
    var W = 560, H = 210, X = function (c) { return 44 + (c + 90) / 490 * 500; }, Y = function (v) { return 16 - v / 45 * 160; }, d = '', c;
    for (c = -90; c <= 400; c += 5) d += (d ? 'L' : 'M') + X(c).toFixed(1) + ' ' + Y(il(1 + c / 100)).toFixed(1);
    var s = '<svg viewBox="-14 0 ' + (W + 14) + ' ' + H + '" role="img" aria-label="Impermanent loss by price change">';
    [0, -20, -40].forEach(function (v) { s += '<line class="gl" x1="44" x2="544" y1="' + Y(v) + '" y2="' + Y(v) + '"/><text class="ax" x="36" y="' + (Y(v) + 4) + '" text-anchor="end">' + (v ? '−' + -v : 0) + '%</text>'; });
    [-90, 0, 100, 200, 400].forEach(function (v) { s += '<text class="ax" x="' + X(v) + '" y="196" text-anchor="' + (v === 400 ? 'end' : 'middle') + '">' + (v > 0 ? '+' : v < 0 ? '−' : '') + Math.abs(v) + '%</text>'; });
    box.innerHTML = s + '<path class="ln" d="' + d + '"/><line class="dash" x1="' + X(cur) + '" x2="' + X(cur) + '" y1="16" y2="176"/><circle class="dot" cx="' + X(cur) + '" cy="' + Y(il(1 + cur / 100)) + '" r="6"/></svg>';
    return function (px) { return Math.max(-90, Math.min(400, Math.round(((px * (W + 14) - 58) / 500 * 490 - 90) / 5) * 5)); };
  }
  $$('.calc').forEach(function (el) {
    var I = {}; $$('[data-i]', el).forEach(function (i) { I[i.dataset.i] = i; });
    var v = function (k) { return Math.max(+I[k].min || 0, +I[k].value || 0); }, o = function (k, t) { $('[data-o="' + k + '"]', el).textContent = t; };
    var inv;
    function run() {
      if (el.dataset.calc === 'il') {
        var c = +I.r.value, r = 1 + c / 100, hold = v('dep') / 2 * (1 + r), pool = v('dep') * Math.sqrt(r);
        o('chg', (c > 0 ? '+' : c < 0 ? '−' : '') + Math.abs(c) + '%'); o('hold', usd(hold)); o('pool', usd(pool));
        o('loss', c ? usd(pool - hold) + ' (' + pct(il(r)) + ')' : '$0');
        inv = plot($('[data-plot]', el), c);
      } else if (el.dataset.calc === 'liq') {
        var val = v('amt') * v('px'), t = Math.min(v('th'), 100) / 100, debt = v('debt');
        if (!val || !debt) { o('lp', '–'); o('drop', '–'); o('hf', '–'); o('ltv', 'Enter collateral, price and loan.'); return; }
        var lp = debt / (v('amt') * t), ltv = debt / val * 100, bad = lp >= v('px');
        o('lp', usd(Math.round(lp))); o('drop', bad ? 'Already over' : pct((1 - lp / v('px')) * 100)); o('hf', (val * t / debt).toFixed(2));
        el.classList.toggle('bad', bad);
        $('[data-bar]', el).style.width = Math.min(ltv, 100) + '%'; $('[data-mark]', el).style.left = t * 100 + '%';
        o('ltv', bad ? 'The debt is ' + ltv.toFixed(0) + '% of the collateral, above the ' + (t * 100).toFixed(0) + '% limit. This loan would be liquidated.' : 'The debt is ' + ltv.toFixed(0) + '% of the collateral. The limit is ' + (t * 100).toFixed(0) + '%.');
      } else {
        var dep = v('dep'), gross = dep * v('apr') / 100 * v('mo') / 12, net = gross - v('cost'), pm = dep * v('apr') / 1200;
        o('net', usd(net)); o('eff', dep && v('mo') ? pct(net / dep * 12 / v('mo') * 100) : '–');
        o('be', !v('cost') ? 'None' : pm ? (v('cost') / pm).toFixed(1) + ' months' : 'Never');
      }
    }
    $$('input', el).forEach(function (i) { i.addEventListener('input', run); });
    var pb = $('[data-plot]', el);
    if (pb) { var mv = function (e) { if (e.pointerType === 'mouse' ? e.buttons : true) { var b = pb.getBoundingClientRect(); I.r.value = inv((e.clientX - b.left) / b.width); run(); } }; pb.addEventListener('pointerdown', mv); pb.addEventListener('pointermove', mv); }
    run();
  });
})();
