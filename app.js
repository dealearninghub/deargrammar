'use strict';
(function () {
  const app = document.getElementById('app'), who = document.getElementById('who');
  const URL_ = (window.GF_CONFIG && window.GF_CONFIG.SHEET_URL || '').trim();
  const COLS = ['pink', 'mint', 'blue', 'yel', 'lil', 'peach'];
  const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const memory = {};
  const store = {
    get(k, d) { try { const v = localStorage.getItem(k); return v === null ? (k in memory ? memory[k] : d) : JSON.parse(v); } catch (e) { return k in memory ? memory[k] : d; } },
    set(k, v) { memory[k] = v; try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) { /* mode privat: simpan di memori saja */ } }
  };
  const rain = t => '<span class="rain">' + [...t].map(c => '<span>' + esc(c) + '</span>').join('') + '</span>';
  const student = () => store.get('gf-student', null);
  const starKey = () => { const s = student(); return 'gf-stars:' + (s ? (s.name + '|' + s.cls).toLowerCase() : ''); };
  const stars = n => '<span class="stars" aria-label="' + n + ' of 3 stars">' + '★'.repeat(n) + '<i>' + '★'.repeat(3 - n) + '</i></span>';
  const loading = {};
  function load(name) {
    if (!loading[name]) loading[name] = new Promise((ok, no) => {
      const s = document.createElement('script'); s.src = 'data/' + name + '.js';
      s.onload = ok; s.onerror = () => { delete loading[name]; s.remove(); no(new Error(name)); };
      document.body.appendChild(s);
    });
    return loading[name];
  }

  // ---------- pengiriman nilai ----------
  let flushing = null;
  function flush() {
    if (!URL_ || flushing) return flushing || Promise.resolve();
    flushing = (async () => {
      let q = store.get('gf-queue', []);
      while (q.length) {
        const item = q[0];
        try {
          const r = await fetch(URL_, { method: 'POST', headers: { 'Content-Type': 'text/plain;charset=utf-8' }, body: JSON.stringify(item) });
          const j = await r.json();
          if (!j.ok && !j.drop) break;
        } catch (e) { break; }
        q = store.get('gf-queue', []).filter(x => x.id !== item.id); store.set('gf-queue', q);
      }
    })().finally(() => { flushing = null; });
    return flushing;
  }
  async function send(item) {
    store.set('gf-queue', store.get('gf-queue', []).concat(item));
    if (!URL_) return 'off';
    await flush(); await flush();
    return store.get('gf-queue', []).some(x => x.id === item.id) ? 'wait' : 'sent';
  }
  window.addEventListener('online', flush);

  // ---------- halaman ----------
  function header() {
    const s = student();
    who.innerHTML = s ? '<span>Hi, <b>' + esc(s.name) + '</b> (' + esc(s.cls) + ')</span><button type="button">Change</button>' : '';
    if (s) who.querySelector('button').onclick = () => { store.set('gf-student', null); location.hash = '#/'; route(); };
  }
  function home(msg) {
    const s = student(), got = store.get(starKey(), {});
    const form = s ? '' : '<form class="card yel" id="f"><h2>Who is learning today?</h2>' + (msg ? '<p><b>' + esc(msg) + '</b></p>' : '') +
      '<div class="row" style="margin-top:12px;align-items:flex-end"><label>Nickname<input name="name" maxlength="30" required autocomplete="off"></label>' +
      '<label>Class<input name="cls" maxlength="30" required autocomplete="off" placeholder="e.g. Monday A"></label><button class="big mint" type="submit">Start</button></div>' +
      '<p class="note" style="margin-top:10px">Use a nickname only. Your teacher can see your practice scores.</p></form>';
    app.innerHTML = form + '<h2>Choose your level</h2><div class="grid">' + GF.index.levels.map((l, i) => {
      const n = Object.keys(got).filter(k => k.startsWith(l.n + '.')).reduce((a, k) => a + got[k], 0);
      return '<a class="card tile ' + COLS[i % 6] + '" href="#/level/' + l.n + '"><span class="num">' + esc(l.cefr) + '</span><h3>Level ' + l.n + ': ' + esc(l.name) + '</h3><span class="note">' + l.chapters.length + ' chapters</span><b>★ ' + n + ' / ' + l.chapters.length * 3 + '</b></a>';
    }).join('') + '<a class="card tile white" href="#/book"><span class="num">Library</span><h3>Parts of Speech and Appendices</h3><span class="note">Lists and charts</span></a></div>';
    const f = document.getElementById('f');
    if (f) f.onsubmit = e => {
      e.preventDefault();
      const name = f.elements.name.value.trim(), cls = f.elements.cls.value.trim();
      if (!name || !cls) return;
      store.set('gf-student', { name, cls }); header(); home();
    };
  }
  function level(l) {
    const got = store.get(starKey(), {});
    app.innerHTML = '<p class="crumb"><a href="#/">Home</a></p><h1>' + rain('Level ' + l.n) + '</h1><p>' + esc(l.can) + '</p><div class="grid">' +
      l.chapters.map((t, i) => '<a class="card tile ' + COLS[i % 6] + '" href="#/lesson/' + l.n + '/' + (i + 1) + '"><span class="num">' + l.n + '.' + (i + 1) + '</span><b>' + esc(t) + '</b>' + stars(got[l.n + '.' + (i + 1)] || 0) + '</a>').join('') +
      '<a class="card tile white" href="#/review/' + l.n + '"><span class="num">Review</span><b>Level ' + l.n + ' Review</b></a></div>';
  }
  const wrapTables = () => app.querySelectorAll('.lesson table').forEach(t => { const d = document.createElement('div'); d.className = 'scroll'; t.before(d); d.appendChild(t); if (t.rows[0] && t.rows[0].cells.length > 2) t.classList.add('wide'); });
  function reading(crumb, html, extra) {
    app.innerHTML = '<p class="crumb">' + crumb + '</p>' + (extra || '') + '<div class="lesson">' + html + '</div>' + (extra || ''); wrapTables();
  }
  function library() {
    app.innerHTML = '<p class="crumb"><a href="#/">Home</a></p><h1>' + rain('Library') + '</h1><div class="grid">' +
      GF.index.ref.map((r, i) => '<a class="card tile ' + COLS[i % 6] + '" href="#/ref/' + r[0] + '"><span class="num">' + esc(r[1]) + '</span><b>' + esc(r[2]) + '</b></a>').join('') + '</div>';
  }

  // ---------- latihan ----------
  const shuffle = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  // Huruf besar dan tanda baca hanya diabaikan bila jawabannya tidak bergantung pada itu.
  function same(typed, answer, strict) {
    const base = s => s.replace(/[‘’`´]/g, "'").replace(/\s+/g, ' ').trim();
    let a = base(typed), b = base(answer);
    if (!strict) { a = a.toLowerCase(); b = b.toLowerCase(); }
    if (/[A-Za-z0-9]$/.test(b)) a = a.replace(/\s*[.!?,;:]+$/, '');
    return a === b;
  }
  GF.same = same;
  const speak = t => { if (!('speechSynthesis' in window)) return; speechSynthesis.cancel(); const u = new SpeechSynthesisUtterance(t.replace(/_{2,}/g, ' blank ')); u.lang = 'en-GB'; u.rate = .85; speechSynthesis.speak(u); };
  const gapText = (p, words) => { let i = 0; return p.replace(/___/g, () => words[i++]); };

  function practice(l, n, ch, art) {
    const title = l.chapters[n - 1], id = l.n + '.' + n, qs = ch.q, results = [];
    let i = 0;
    const top = () => '<p class="crumb"><a href="#/level/' + l.n + '">Level ' + l.n + '</a> / <a href="#/lesson/' + l.n + '/' + n + '">' + id + ' ' + esc(title) + '</a></p>';
    function show() {
      const q = qs[i];
      const pics = q.pic ? '<div class="pics">' + q.pic.map(x => art[x]).join('') + '</div>' : '';
      let body;
      if (q.k === 'pick') body = (q.p ? '<p class="prompt">' + esc(q.p) + '</p>' : '') + '<div class="opts">' + shuffle(q.o).map(o => '<button type="button" data-o="' + esc(o) + '">' + esc(o) + '</button>').join('') + '</div>';
      else {
        let g = 0;
        body = '<form autocomplete="off"><p class="prompt">' + esc(q.p).replace(/___/g, () => '<input aria-label="gap ' + (++g) + '" required autocapitalize="off" autocorrect="off" spellcheck="false">') + '</p><p style="margin-top:14px"><button class="big yel" type="submit">Check</button></p></form>';
      }
      app.innerHTML = top() + '<div class="bar" aria-label="Question ' + (i + 1) + ' of ' + qs.length + '"><i style="width:' + (i / qs.length * 100) + '%"></i></div><div class="card quiz"><p class="note">Question ' + (i + 1) + ' of ' + qs.length + '</p><p class="head">' + esc(q.h) + '</p>' + pics + body + '<div id="fb" aria-live="polite"></div><button type="button" id="hear">🔊 Listen</button></div>';
      document.getElementById('hear').onclick = () => speak(q.k === 'pick' ? (q.p || q.h) : q.p);
      if (q.k === 'pick') {
        const btns = [...app.querySelectorAll('.opts button')];
        btns.forEach(b => b.onclick = () => {
          const good = b.dataset.o === q.a;
          btns.forEach(x => { x.disabled = true; if (x.dataset.o === q.a) x.classList.add('right'); });
          if (!good) b.classList.add('wrong');
          done(good, q.p || q.o.join(' / '), b.dataset.o, q.a);
        });
      } else {
        const f = app.querySelector('form'), inputs = [...f.querySelectorAll('input')];
        inputs[0].focus();
        f.onsubmit = e => {
          e.preventDefault();
          if (f.dataset.done) return;
          if (inputs.some(x => !x.value.trim())) { inputs.find(x => !x.value.trim()).focus(); return; }
          f.dataset.done = '1';
          const strict = /punctuation|capital/i.test(title);
          const marks = inputs.map((x, k) => q.g[k].some(a => same(x.value, a, strict)));
          inputs.forEach((x, k) => { x.readOnly = true; x.classList.add(marks[k] ? 'right' : 'wrong'); });
          f.querySelector('button').remove();
          done(marks.every(Boolean), q.p, inputs.map(x => x.value.trim()).join(', '), gapText(q.p, q.g.map(a => a[0])));
        };
      }
    }
    function done(good, prompt, given, answer) {
      results.push({ good, prompt, given, answer });
      const fb = document.getElementById('fb');
      fb.innerHTML = '<p class="say ' + (good ? 'mint' : 'pink') + '">' + (good ? 'Great! That is correct.' : 'Not yet. Answer: ' + esc(answer)) + '</p><p style="margin-top:14px"><button type="button" class="big blue">' + (i + 1 < qs.length ? 'Next' : 'See my score') + '</button></p>';
      const next = fb.querySelector('button'); next.focus({ preventScroll: true });
      next.onclick = () => { i++; if (i < qs.length) { show(); window.scrollTo(0, 0); } else finish(); };
    }
    function finish() {
      const right = results.filter(r => r.good).length, pct = Math.round(right / qs.length * 100);
      const won = pct >= 90 ? 3 : pct >= 70 ? 2 : pct >= 40 ? 1 : 0;
      const got = store.get(starKey(), {}); got[id] = Math.max(got[id] || 0, won); store.set(starKey(), got);
      const s = student(), wrong = results.filter(r => !r.good);
      const item = { id: Date.now().toString(36) + Math.random().toString(36).slice(2, 9), name: s.name, cls: s.cls, level: l.n, chapter: id, title, correct: right, total: qs.length, score: pct,
        wrong: wrong.map(r => r.prompt + ' [answered: ' + r.given + ']').join(' | ').slice(0, 1500) };
      const b = ch.bonus;
      const bonus = b ? '<div class="card quiz lil"><h2>Bonus time</h2><p class="note">This part has no score. Read, think, then check.</p><div class="list"><div>' + esc(b.story) + '</div>' +
        b.qa.map(p => '<div><b>' + esc(p[0]) + '</b><details><summary>Show answer</summary>' + esc(p[1]) + '</details></div>').join('') +
        (b.d.length ? '<h3>' + esc(b.di || 'Change the sentence') + '</h3>' + b.d.map(p => '<div>' + esc(p[0]) + '<details><summary>Show answer</summary>' + esc(p[1]) + '</details></div>').join('') : '') +
        '<h3>Talk or write</h3><div>' + esc(b.talk) + '</div></div></div>' : '';
      const nxt = n < l.chapters.length ? '<a class="btn mint" href="#/lesson/' + l.n + '/' + (n + 1) + '">Next chapter</a>' : '<a class="btn mint" href="#/level/' + l.n + '">Back to the level</a>';
      app.innerHTML = top() + '<div class="card quiz yel"><h1>' + rain(won === 3 ? 'Amazing!' : won === 2 ? 'Well done!' : 'Keep going!') + '</h1>' + stars(won) + '<p class="score">' + right + ' / ' + qs.length + '</p><p id="sent" aria-live="polite">Sending your score ...</p><div class="row"><button type="button" class="blue" id="again">Try again</button>' + nxt + '</div>' +
        (wrong.length ? '<div class="list"><h3>Look again</h3>' + wrong.map(r => '<div>' + esc(r.prompt) + '<br><span class="x">✗ ' + esc(r.given) + '</span><br><span class="v">✓ ' + esc(r.answer) + '</span></div>').join('') + '</div>' : '') + '</div>' + bonus;
      window.scrollTo(0, 0);
      document.getElementById('again').onclick = () => practice(l, n, ch, art);
      if (won >= 2) for (let k = 0; k < 40; k++) { const c = document.createElement('i'); c.className = 'confetti ' + COLS[k % 6]; c.style.left = Math.random() * 98 + 'vw'; c.style.animationDelay = Math.random() * .9 + 's'; document.body.appendChild(c); setTimeout(() => c.remove(), 4000); }
      const label = document.getElementById('sent');
      send(item).then(state => { label.textContent = state === 'sent' ? 'Your score is sent to your teacher.' : state === 'wait' ? 'Score saved on this device. It will be sent when the connection works.' : 'Score saved on this device only. (Teacher: the score sheet is not set up yet.)'; });
    }
    show();
  }

  // ---------- rute ----------
  let turn = 0;
  async function route() {
    const mine = ++turn, p = location.hash.replace(/^#\/?/, '').split('/');
    header(); window.scrollTo(0, 0);
    if ('speechSynthesis' in window) speechSynthesis.cancel();
    const l = GF.index.levels[+p[1] - 1], n = +p[2];
    try {
      if (p[0] === 'level' && l) return level(l);
      if (p[0] === 'book') return library();
      if (p[0] === 'ref') {
        await load('ref'); if (mine !== turn) return;
        const at = GF.index.ref.findIndex(r => r[0] === p[1]); if (at < 0) return library();
        const nx = GF.index.ref[at + 1];
        return reading('<a href="#/">Home</a> / <a href="#/book">Library</a>', GF.ref[p[1]], nx ? '<p><a class="btn mint" href="#/ref/' + nx[0] + '">Next: ' + esc(nx[2]) + '</a></p>' : '');
      }
      if ((p[0] === 'lesson' || p[0] === 'practice' || p[0] === 'review') && l) {
        await load('l' + l.n); if (mine !== turn) return;
        const data = GF.levels[l.n];
        if (p[0] === 'review') return reading('<a href="#/">Home</a> / <a href="#/level/' + l.n + '">Level ' + l.n + '</a>', data.review);
        const ch = data.chapters[n]; if (!ch) return level(l);
        if (p[0] === 'practice') { if (!student()) return home('Write your name first, then open the practice again.'); return practice(l, n, ch, data.art || {}); }
        return reading('<a href="#/">Home</a> / <a href="#/level/' + l.n + '">Level ' + l.n + '</a>', ch.html,
          '<div class="tabs"><a class="btn big yel" href="#/practice/' + l.n + '/' + n + '">Start practice (' + ch.q.length + ' questions)</a></div>');
      }
      home();
    } catch (e) {
      app.innerHTML = '<div class="card pink"><h2>This page did not load.</h2><p>Check the internet connection, then try again.</p><p style="margin-top:12px"><button type="button">Try again</button></p></div>';
      app.querySelector('button').onclick = route;
    }
  }
  document.querySelector('.logo').innerHTML = rain('GRAMMAR FUN');
  window.addEventListener('hashchange', route);
  route(); flush();
})();
