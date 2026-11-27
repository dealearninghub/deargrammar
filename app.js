'use strict';
(function () {
  const app = document.getElementById('app'), who = document.getElementById('who'), side = document.getElementById('side');
  const URL_ = (window.GF_CONFIG && window.GF_CONFIG.SHEET_URL || '').trim();
  const COLS = ['yel', 'lil', 'blue', 'mint', 'pink', 'peach'];
  const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const memory = {};
  const store = {
    get(k, d) { try { const v = localStorage.getItem(k); return v === null ? (k in memory ? memory[k] : d) : JSON.parse(v); } catch (e) { return k in memory ? memory[k] : d; } },
    set(k, v) { memory[k] = v; try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) { /* mode privat: simpan di memori saja */ } }
  };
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
  const ICONS = {
    home: '<rect x="3" y="3" width="7" height="7" rx="2"/><rect x="14" y="3" width="7" height="7" rx="2"/><rect x="3" y="14" width="7" height="7" rx="2"/><rect x="14" y="14" width="7" height="7" rx="2"/>',
    star: '<path d="M12 3l2.7 5.6 6.1.8-4.5 4.2 1.1 6-5.4-3-5.4 3 1.1-6-4.5-4.2 6.1-.8z"/>',
    book: '<path d="M4 5c3-1.5 6-1.2 8 .8 2-2 5-2.3 8-.8v13c-3-1.5-6-1.2-8 .8-2-2-5-2.3-8-.8z"/><path d="M12 6v13"/>',
    user: '<circle cx="12" cy="8" r="4"/><path d="M4 21c1-4.5 4.5-6 8-6s7 1.5 8 6"/>',
    find: '<circle cx="11" cy="11" r="6.5"/><path d="M16 16l4.5 4.5"/>'
  };
  const icon = n => '<svg class="ic" viewBox="0 0 24 24" aria-hidden="true">' + ICONS[n] + '</svg>';
  const progress = () => store.get(starKey(), {});
  const doneIn = (got, l) => l.chapters.filter((t, i) => (l.n + '.' + (i + 1)) in got).length;
  const starsIn = (got, l) => l.chapters.reduce((a, t, i) => a + (got[l.n + '.' + (i + 1)] || 0), 0);
  const nextIn = (got, l) => { const i = l.chapters.findIndex((t, k) => !((l.n + '.' + (k + 1)) in got)); return i < 0 ? 0 : i + 1; };
  const meter = (a, b) => '<div class="pline"><span>Progress</span><span>' + a + '/' + b + ' lessons</span></div><div class="meter"><i style="width:' + (a / b * 100) + '%"></i></div>';
  const row = (l, n, got) => '<a href="#/lesson/' + l.n + '/' + n + '"><span><b>' + l.n + '.' + n + ' ' + esc(l.chapters[n - 1]) + '</b><span class="small">Level ' + l.n + ': ' + esc(l.name) + '</span></span><span class="tag lv">' + esc(l.cefr) + '</span>' + stars(got[l.n + '.' + n] || 0) + '</a>';
  const strip = document.createElement('nav');
  strip.className = 'strip'; strip.setAttribute('aria-label', 'Levels');
  document.querySelector('.topbar').after(strip);
  const levelLinks = now => GF.index.levels.map((l, i) => '<a class="lv' + (l.n === now ? ' on" aria-current="page' : '') + '" href="#/level/' + l.n + '" title="Level ' + l.n + ': ' + esc(l.name) + '"><span class="code ' + COLS[i % 6] + '">' + esc(l.cefr) + '</span><span class="name">' + esc(l.name) + '</span></a>').join('');

  function header(page, num) {
    const s = student();
    who.innerHTML = s ? '<div class="avatar" aria-hidden="true">' + esc(s.name.charAt(0)) + '</div><span><b>' + esc(s.name) + '</b><small>' + esc(s.cls) + '</small></span>' : '';
    const now = ['level', 'lesson', 'practice', 'review'].includes(page) ? +num : 0;
    const on = now ? -1 : page === 'progress' ? 1 : page === 'book' || page === 'ref' ? 2 : 0;
    side.innerHTML = [['#/', 'home', 'Home'], ['#/progress', 'star', 'My stars'], ['#/book', 'book', 'Library']].map((m, i) => '<a href="' + m[0] + '"' + (i === on ? ' class="on" aria-current="page"' : '') + '>' + icon(m[1]) + '<span>' + m[2] + '</span></a>').join('') +
      '<p class="heading">Levels</p>' + levelLinks(now) + (s ? '<button type="button" class="end">' + icon('user') + '<span>Change</span></button>' : '');
    strip.innerHTML = levelLinks(now);
    const cur = strip.querySelector('.on'); if (cur) strip.scrollLeft = cur.offsetLeft - strip.offsetLeft - 8;
    const b = side.querySelector('button');
    if (b) b.onclick = () => { store.set('gf-student', null); if (location.hash === '#/' || !location.hash) route(); else location.hash = '#/'; };
  }
  function home(msg) {
    const s = student(), got = progress(), all = GF.index.levels;
    const form = s ? '' : '<form class="panel yel" id="f"><h2>Who is learning today?</h2>' + (msg ? '<p><b>' + esc(msg) + '</b></p>' : '') +
      '<div class="row" style="margin-top:12px;align-items:flex-end"><label>Nickname<input name="name" maxlength="30" required autocomplete="off"></label>' +
      '<label>Class<input name="cls" maxlength="30" required autocomplete="off" placeholder="e.g. Monday A"></label><button class="big primary" type="submit">Start</button></div>' +
      '<p class="small" style="margin-top:10px;color:#161616">Use a nickname only. Your teacher can see your practice scores.</p></form>';
    const cards = all.map(l => {
      const k = l.n, d = doneIn(got, l), nx = nextIn(got, l);
      return '<article class="course ' + COLS[(k - 1) % 6] + '"><div class="row between"><span class="tag black">' + esc(l.cefr) + '</span><b>★ ' + starsIn(got, l) + '</b></div>' +
        '<h3><a href="#/level/' + k + '">Level ' + k + ': ' + esc(l.name) + '</a></h3>' + meter(d, l.chapters.length) +
        '<div class="row between"><a class="btn" href="#/level/' + k + '">All lessons</a><a class="btn primary" href="' + (nx ? '#/lesson/' + k + '/' + nx : '#/level/' + k) + '">' + (!nx ? 'Review' : d ? 'Continue' : 'Start') + '</a></div></article>';
    }).join('');
    const last = store.get(starKey() + ':last', 1), upcoming = [];
    for (let step = 0; step < 7 && upcoming.length < 5; step++) {
      const l = all[(last - 1 + step) % 7];
      for (let n = 1; n <= l.chapters.length && upcoming.length < 5; n++) if (!((l.n + '.' + n) in got)) upcoming.push(row(l, n, got));
    }
    app.innerHTML = form + '<h1>My courses</h1>' +
      '<div class="courses">' + cards + '</div><div class="split"><section class="panel"><div class="row between"><h2>My next lessons</h2><a class="small" style="color:#c33610" href="#/level/' + last + '">View all lessons</a></div><div class="lessons">' + (upcoming.join('') || '<p>You practised every lesson. Amazing!</p>') + '</div></section>' +
      '<aside class="panel dark"><p class="small">A good place to start</p><span class="tag sun">Foundation</span><h2>Parts of Speech</h2><p>Nouns, pronouns, verbs, adjectives and more. Learn what job each word does.</p><a class="btn primary big" href="#/ref/p0">Open the lesson</a></aside></div>';
    const f = document.getElementById('f');
    if (f) f.onsubmit = e => {
      e.preventDefault();
      const name = f.elements.name.value.trim(), cls = f.elements.cls.value.trim();
      if (!name || !cls) return;
      store.set('gf-student', { name, cls }); header(''); home();
    };
  }
  function level(l) {
    const got = progress(), d = doneIn(got, l), nx = nextIn(got, l);
    app.innerHTML = '<p class="crumb"><a href="#/">Home</a> / Level ' + l.n + '</p><section class="hero ' + COLS[(l.n - 1) % 6] + '"><span class="tag black">' + esc(l.cefr) + '</span><h1>Level ' + l.n + ': ' + esc(l.name) + '</h1><p>' + esc(l.can) + '</p>' + meter(d, l.chapters.length) +
      '<div class="row">' + (nx ? '<a class="btn primary big" href="#/lesson/' + l.n + '/' + nx + '">' + (d ? 'Continue' : 'Start') + '</a>' : '') + '<a class="btn big" href="#/review/' + l.n + '">Level review</a></div></section>' +
      '<section class="panel"><h2>Lessons</h2><div class="lessons">' + l.chapters.map((t, i) => row(l, i + 1, got)).join('') + '</div></section>';
  }
  function myStars() {
    const got = progress();
    app.innerHTML = '<h1>My stars</h1><p>' + (student() ? 'Finish a practice to colour the stars.' : 'Write your name on the Home page to keep your stars.') + '</p>' + GF.index.levels.map(l =>
      '<section class="panel"><div class="row between"><h2>Level ' + l.n + ': ' + esc(l.name) + '</h2><b>★ ' + starsIn(got, l) + ' / ' + l.chapters.length * 3 + '</b></div><div class="map">' +
      l.chapters.map((t, i) => '<a href="#/lesson/' + l.n + '/' + (i + 1) + '" title="' + esc(t) + '">' + l.n + '.' + (i + 1) + stars(got[l.n + '.' + (i + 1)] || 0) + '</a>').join('') + '</div></section>').join('');
  }
  const wrapTables = () => app.querySelectorAll('.lesson table').forEach(t => { const d = document.createElement('div'); d.className = 'scroll'; t.before(d); d.appendChild(t); if (t.rows[0] && t.rows[0].cells.length > 2) t.classList.add('wide'); });
  function reading(crumb, list, html, top, bottom) {
    app.innerHTML = '<p class="crumb">' + crumb + '</p><div class="study"><nav class="panel toc" aria-label="Lessons">' + list + '</nav><div class="reading">' + (top || '') + '<div class="lesson">' + html + '</div>' + (bottom || '') + '</div></div>';
    wrapTables();
    const t = app.querySelector('.toc'), on = t.querySelector('.on'); if (on) t.scrollTop = on.offsetTop - t.offsetTop - t.clientHeight / 2;
  }
  const levelList = (l, n) => l.chapters.map((t, i) => '<a href="#/lesson/' + l.n + '/' + (i + 1) + '"' + (i + 1 === n ? ' class="on" aria-current="page"' : '') + '><b>' + l.n + '.' + (i + 1) + '</b><span>' + esc(t) + '</span></a>').join('') + '<a href="#/review/' + l.n + '"' + (n === 0 ? ' class="on"' : '') + '><b>★</b><span>Level review</span></a>';
  const refList = id => GF.index.ref.map(r => '<a href="#/ref/' + r[0] + '"' + (r[0] === id ? ' class="on" aria-current="page"' : '') + '><b>' + esc(r[1]) + '</b><span>' + esc(r[2]) + '</span></a>').join('');
  function library() {
    app.innerHTML = '<h1>Library</h1><p>Parts of Speech and reference lists for every level.</p><div class="courses">' +
      GF.index.ref.map((r, i) => '<a class="course ' + COLS[i % 6] + '" style="text-decoration:none" href="#/ref/' + r[0] + '"><span class="tag black">' + esc(r[1]) + '</span><b>' + esc(r[2]) + '</b></a>').join('') + '</div>';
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
        body = '<form autocomplete="off"><p class="prompt">' + esc(q.p).replace(/___/g, () => '<input aria-label="gap ' + (++g) + '" required autocapitalize="off" autocorrect="off" spellcheck="false">') + '</p><p style="margin-top:14px"><button class="big primary" type="submit">Check</button></p></form>';
      }
      app.innerHTML = '<div class="narrow">' + top() + '<div class="bar" aria-label="Question ' + (i + 1) + ' of ' + qs.length + '"><i style="width:' + (i / qs.length * 100) + '%"></i></div><div class="panel quiz"><p class="small">Question ' + (i + 1) + ' of ' + qs.length + '</p><p class="head">' + esc(q.h) + '</p>' + pics + body + '<div id="fb" aria-live="polite"></div><button type="button" id="hear">🔊 Listen</button></div></div>';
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
      fb.innerHTML = '<p class="say ' + (good ? 'mint' : 'pink') + '">' + (good ? 'Great! That is correct.' : 'Not yet. Answer: ' + esc(answer)) + '</p><p style="margin-top:14px"><button type="button" class="big primary">' + (i + 1 < qs.length ? 'Next' : 'See my score') + '</button></p>';
      const next = fb.querySelector('button'); next.focus({ preventScroll: true });
      next.onclick = () => { i++; if (i < qs.length) { show(); window.scrollTo(0, 0); } else finish(); };
    }
    function finish() {
      const right = results.filter(r => r.good).length, pct = Math.round(right / qs.length * 100);
      const won = pct >= 90 ? 3 : pct >= 70 ? 2 : pct >= 40 ? 1 : 0;
      const got = progress(); got[id] = Math.max(got[id] || 0, won); store.set(starKey(), got); store.set(starKey() + ':last', l.n);
      const s = student(), wrong = results.filter(r => !r.good);
      const item = { id: Date.now().toString(36) + Math.random().toString(36).slice(2, 9), name: s.name, cls: s.cls, level: l.n, chapter: id, title, correct: right, total: qs.length, score: pct,
        wrong: wrong.map(r => r.prompt + ' [answered: ' + r.given + ']').join(' | ').slice(0, 1500) };
      const b = ch.bonus;
      const bonus = b ? '<div class="panel quiz lil"><h2>Bonus time</h2><p>This part has no score. Read, think, then check.</p><div class="list"><div>' + esc(b.story) + '</div>' +
        b.qa.map(p => '<div><b>' + esc(p[0]) + '</b><details><summary>Show answer</summary>' + esc(p[1]) + '</details></div>').join('') +
        (b.d.length ? '<h3>' + esc(b.di || 'Change the sentence') + '</h3>' + b.d.map(p => '<div>' + esc(p[0]) + '<details><summary>Show answer</summary>' + esc(p[1]) + '</details></div>').join('') : '') +
        '<h3>Talk or write</h3><div>' + esc(b.talk) + '</div></div></div>' : '';
      const nxt = n < l.chapters.length ? '<a class="btn primary" href="#/lesson/' + l.n + '/' + (n + 1) + '">Next chapter</a>' : '<a class="btn primary" href="#/level/' + l.n + '">Back to the level</a>';
      app.innerHTML = '<div class="narrow">' + top() + '<div class="panel quiz yel"><h1>' + (won === 3 ? 'Amazing!' : won === 2 ? 'Well done!' : 'Keep going!') + '</h1>' + stars(won) + '<p class="score">' + right + ' / ' + qs.length + '</p><p id="sent" aria-live="polite">Sending your score ...</p><div class="row"><button type="button" id="again">Try again</button>' + nxt + '</div>' +
        (wrong.length ? '<div class="list"><h3>Look again</h3>' + wrong.map(r => '<div>' + esc(r.prompt) + '<br><span class="x">✗ ' + esc(r.given) + '</span><br><span class="v">✓ ' + esc(r.answer) + '</span></div>').join('') + '</div>' : '') + '</div>' + bonus + '</div>';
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
    header(p[0], p[1]); closeSearch(); window.scrollTo(0, 0);
    if ('speechSynthesis' in window) speechSynthesis.cancel();
    const l = GF.index.levels[+p[1] - 1], n = +p[2];
    const start_ = '<a href="#/">Home</a> / ';
    try {
      if (p[0] === 'level' && l) return level(l);
      if (p[0] === 'progress') return myStars();
      if (p[0] === 'book') return library();
      if (p[0] === 'ref') {
        await load('ref'); if (mine !== turn) return;
        const at = GF.index.ref.findIndex(r => r[0] === p[1]); if (at < 0) return library();
        const nx = GF.index.ref[at + 1];
        return reading(start_ + '<a href="#/book">Library</a>', refList(p[1]), GF.ref[p[1]], '', nx ? '<div class="row"><a class="btn primary big" href="#/ref/' + nx[0] + '">Next: ' + esc(nx[2]) + '</a></div>' : '');
      }
      if ((p[0] === 'lesson' || p[0] === 'practice' || p[0] === 'review') && l) {
        await load('l' + l.n); if (mine !== turn) return;
        const data = GF.levels[l.n], back = start_ + '<a href="#/level/' + l.n + '">Level ' + l.n + '</a>';
        if (p[0] === 'review') return reading(back, levelList(l, 0), data.review);
        const ch = data.chapters[n]; if (!ch) return level(l);
        if (p[0] === 'practice') { if (!student()) return home('Write your name first, then open the practice again.'); return practice(l, n, ch, data.art || {}); }
        const start = '<a class="btn primary big" href="#/practice/' + l.n + '/' + n + '">Start practice (' + ch.q.length + ' questions)</a>';
        return reading(back, levelList(l, n), ch.html, '<div class="row">' + start + '</div>',
          '<div class="row between">' + (n > 1 ? '<a class="btn" href="#/lesson/' + l.n + '/' + (n - 1) + '">Previous lesson</a>' : '<span></span>') + start + (n < l.chapters.length ? '<a class="btn" href="#/lesson/' + l.n + '/' + (n + 1) + '">Next lesson</a>' : '<span></span>') + '</div>');
      }
      home();
    } catch (e) {
      app.innerHTML = '<div class="panel pink"><h2>This page did not load.</h2><p>Check the internet connection, then try again.</p><p style="margin-top:12px"><button type="button">Try again</button></p></div>';
      app.querySelector('button').onclick = route;
    }
  }

  // ---------- pencarian ----------
  const form = document.getElementById('search'), box = document.getElementById('q'), found = document.getElementById('found');
  function matches(text) {
    const t = text.trim().toLowerCase(); if (!t) return [];
    const out = [];
    GF.index.levels.forEach(l => l.chapters.forEach((c, i) => { const label = l.n + '.' + (i + 1) + ' ' + c; if (label.toLowerCase().includes(t)) out.push(['#/lesson/' + l.n + '/' + (i + 1), label]); }));
    GF.index.ref.forEach(r => { const label = r[1] + ' ' + r[2]; if (label.toLowerCase().includes(t)) out.push(['#/ref/' + r[0], label]); });
    return out;
  }
  function closeSearch() { found.hidden = true; box.value = ''; }
  box.oninput = () => {
    const m = matches(box.value);
    found.hidden = !box.value.trim();
    found.innerHTML = m.length ? m.slice(0, 8).map(x => '<a href="' + x[0] + '">' + esc(x[1]) + '</a>').join('') + (m.length > 8 ? '<p>' + (m.length - 8) + ' more. Type more letters.</p>' : '') : '<p>No lesson found.</p>';
  };
  form.onsubmit = e => { e.preventDefault(); const m = matches(box.value); if (m.length) { if (location.hash === m[0][0]) closeSearch(); else location.hash = m[0][0]; } };
  found.onclick = e => { if (e.target.closest('a')) setTimeout(closeSearch, 0); };
  document.addEventListener('click', e => { if (!form.contains(e.target)) found.hidden = true; });
  document.addEventListener('keydown', e => { if (e.key === 'Escape') found.hidden = true; });
  form.querySelector('button').innerHTML = icon('find');
  window.addEventListener('hashchange', route);
  route(); flush();
})();
