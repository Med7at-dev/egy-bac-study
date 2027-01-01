// © 2026 Medhat Saaed. All rights reserved.
'use strict';
// ===== اسأل في المنهج: بيسأل بوابة mozakarty ويجاوب من دروس التطبيق بس =====
// ثلاث خطوات بس: /v1/enroll مرة واحدة بالجهاز، /v1/token كل ١٥ دقيقة، /v1/ask لكل سؤال.
// مفيش أي مفتاح في التطبيق. الكريدنشال بيتحفظ على الجهاز، والتوكن في الذاكرة بس،
// والسؤال والمقاطع مش بتتحفظ في أي مكان.
(function () {
  var BASE = 'https://mozakarty-ai-gateway.mozakarty.workers.dev';
  var KEY = 'egy-bac-study.ai1';   // {device_id, credential, allowance, remaining} — على الجهاز بس
  var TOK = { v: '', exp: 0 };     // التوكن في الذاكرة، ما بيتحفظش
  var rec = null, panel = null, log = null, foot = null, busy = false, ctxLesson = '';
  var HELP = {};

  // ---------- تخزين الجهاز ----------
  function load() {
    if (rec) return rec;
    try { var raw = localStorage.getItem(KEY); if (raw) { var o = JSON.parse(raw); if (o && o.device_id && o.credential) rec = o; } } catch (e) {}
    return rec;
  }
  function store(o) {
    rec = o;
    try { localStorage.setItem(KEY, JSON.stringify(o)); } catch (e) {}
  }
  function forget() {
    rec = null; TOK = { v: '', exp: 0 };
    try { localStorage.removeItem(KEY); } catch (e) {}
  }
  function deviceId() {
    var a = new Uint8Array(16);
    try { (window.crypto || window.msCrypto).getRandomValues(a); }
    catch (e) { for (var i = 0; i < 16; i++) a[i] = Math.floor(Math.random() * 256); }
    var s = 'mzk-';
    for (var j = 0; j < a.length; j++) s += (a[j] < 16 ? '0' : '') + a[j].toString(16);
    return s;
  }

  // ---------- نداءات البوابة ----------
  function post(path, body, hdr) {
    var ms = 35000, ctl = null, timer = null;
    var opt = { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify(body || {}) };
    for (var k in (hdr || {})) opt.headers[k] = hdr[k];
    if (typeof AbortController !== 'undefined') { ctl = new AbortController(); opt.signal = ctl.signal; }
    var p = fetch(BASE + path, opt);
    if (ctl) p = p.catch(function (e) { throw e; });
    return new Promise(function (res) {
      timer = setTimeout(function () { if (ctl) { try { ctl.abort(); } catch (e) {} } }, ms);
      p.then(function (r) {
        return r.text().then(function (t) {
          var j = null; try { j = t ? JSON.parse(t) : null; } catch (e) {}
          res({ status: r.status, j: j });
        });
      }).catch(function () { res({ status: 0, j: null }); });
    }).then(function (out) { clearTimeout(timer); return out; });
  }
  function errType(r) { return (r && r.j && r.j.error && r.j.error.type) || ''; }
  function errMsg(r) { return (r && r.j && r.j.error && r.j.error.message) || ''; }

  function enroll(code) {
    var dev = deviceId();
    return post('/v1/enroll', { invite: String(code || '').trim(), device_id: dev }).then(function (r) {
      if (r.status === 200 && r.j && r.j.credential) {
        store({ device_id: dev, credential: r.j.credential, allowance: r.j.allowance || 0, remaining: r.j.allowance || 0 });
        return { ok: true };
      }
      if (r.status === 409 && errType(r) === 'already_enrolled') return { ok: false, msg: 'الجهاز ده اتفعّل قبل كده. اقفل وافتح التطبيق وجرّب تاني.' };
      if (r.status === 401) return { ok: false, msg: 'الكود غلط أو خلص وقته. اطلب كود جديد من اللي بعتلك التطبيق.' };
      if (r.status === 409) return { ok: false, msg: 'الكود ده اتستخدم قبل كده على جهاز تاني.' };
      if (r.status === 400) return { ok: false, msg: 'في مشكلة في البيانات. جرّب تكتب الكود تاني.' };
      if (r.status === 0) return { ok: false, msg: 'مفيش اتصال بالخدمة. اتأكد من النت وجرّب تاني.' };
      return { ok: false, msg: errMsg(r) || 'الخدمة مش متاحة دلوقتي. جرّب بعد شوية.' };
    });
  }

  function mint() {
    var c = load();
    if (!c) return Promise.resolve({ ok: false, need: true });
    if (TOK.v && TOK.exp - 30 > Date.now() / 1000) return Promise.resolve({ ok: true, token: TOK.v });
    return post('/v1/token', {}, { authorization: 'Bearer ' + c.credential }).then(function (r) {
      if (r.status === 200 && r.j && r.j.token) {
        TOK = { v: r.j.token, exp: r.j.expires_at || (Date.now() / 1000 + 900) };
        if (typeof r.j.remaining === 'number') { c.remaining = r.j.remaining; store(c); }
        return { ok: true, token: TOK.v };
      }
      if (r.status === 401) { forget(); return { ok: false, need: true, msg: 'الجهاز مش متفعّل. اكتب كود الدعوة تاني.' }; }
      if (r.status === 403) { forget(); return { ok: false, need: true, msg: 'الوصول اتقفل. اكتب كود دعوة جديد من اللي بعتلك التطبيق.' }; }
      if (r.status === 429) return { ok: false, msg: errMsg(r) || 'طلبات كتير على الشبكة دي. جرّب بعد شوية.' };
      if (r.status === 0) return { ok: false, msg: 'مفيش اتصال بالخدمة. اتأكد من النت وجرّب تاني.' };
      return { ok: false, msg: errMsg(r) || 'الخدمة مش متاحة دلوقتي. جرّب بعد شوية.' };
    });
  }

  // ---------- مقاطع الدروس ----------
  function plain(s) {
    return String(s == null ? '' : s).replace(/[\u200e\u200f\u202a-\u202e\u2066-\u2069]/g, '').replace(/<[^>]*>/g, ' ').replace(/&nbsp;/g, ' ').replace(/&amp;/g, '&')
      .replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&quot;/g, '"').replace(/\s+/g, ' ').trim();
  }
  function norm(s) {
    return String(s || '').replace(/[\u064B-\u0652\u0670\u0640\u200c\u200d]/g, '')
      .replace(/[\u060C\u061B\u061F\u066A-\u066D\u06D4\u2010-\u2015\u2018-\u201F\u00ab\u00bb\u2026]/g, ' ')
      .replace(/[أإآٱ]/g, 'ا').replace(/ى/g, 'ي').replace(/ة/g, 'ه').replace(/ؤ/g, 'و').replace(/ئ/g, 'ي')
      .replace(/[^\u0600-\u06FF0-9A-Za-z]+/g, ' ').toLowerCase().trim();
  }
  var STOP = {};
  (('من في على عن الى الي اللي ايه إيه هو هي هم ان أن إن ما لا مش ده دي كده ازاي إزاي ليه لماذا متى امتى وين فين كان كانت يكون ممكن عايز عاوز اشرح لي فيه فيها به بها كل بعض اي أي ' +
   'الدرس درس دروس الشرح اشرحلي اشرح وضح وضّح وضحلي فسر فسرلي بين الفرق احسب احسبلي عرف عرفني قولي قوللي احكي كام قد مثال امثله يعني تاني كمان بردو برضه').split(/\s+/))
    .forEach(function (w) { if (w) STOP[norm(w)] = 1; });

  var CORPUS = null, CORPUS_G = '';
  function corpus() {
    var g = (typeof S !== 'undefined' && S.profile && S.profile.grade) || '2';
    if (CORPUS && CORPUS_G === g) return CORPUS;
    var out = [], Q = (typeof QUIZ !== 'undefined' && QUIZ) || {}, b = Q[g] || {};
    for (var name in b) {
      var ls = (b[name] && b[name].lessons) || [];
      for (var i = 0; i < ls.length; i++) {
        var l = ls[i];
        if (!l || !l.sharh || !l.sharh.length) continue;
        var title = plain(name + ' — ' + (l.t || '')).slice(0, 120);
        for (var j = 0; j < l.sharh.length; j++) {
          var s2 = l.sharh[j] || {};
          var txt = (plain(s2.h) ? plain(s2.h) + '. ' : '') + plain(s2.body);
          if (txt.length < 40) continue;
          out.push({ id: String(l.id), title: title, subject: name, text: txt, n: norm(txt), nt: norm(title) });
        }
      }
    }
    CORPUS = out; CORPUS_G = g;
    return out;
  }

  function prep(q) {
    var C = corpus(), seen = {}, terms = norm(q).split(/\s+/).filter(function (w) { if (w.length < 3 || STOP[w] || seen[w]) return false; seen[w] = 1; return true; });
    var N = C.length, df = {}, total = 0;
    C.forEach(function (c) { terms.forEach(function (t) { if (c.n.indexOf(t) >= 0) df[t] = (df[t] || 0) + 1; }); });
    // كلمة السؤال اللي مش موجودة في أي درس بتاخد أقصى وزن، فأي تغطية ناقصة بترجّح الرفض
    terms.forEach(function (t) { total += df[t] ? Math.log(1 + N / df[t]) : Math.log(1 + N); });
    return { C: C, N: N, df: df, terms: terms, total: total };
  }
  function score(c, P) {
    var hit = 0, rare = false;
    P.terms.forEach(function (t) {
      var d = P.df[t] || 0; if (!d) return;
      if (c.n.indexOf(t) < 0) return;
      var w = Math.log(1 + P.N / d);
      hit += w;
      if (c.nt.indexOf(t) >= 0) hit += 0.8 * w;
      if (d / P.N <= 0.2) rare = true;
    });
    if (!hit) return { s: 0, cov: 0 };
    var cov = P.total ? Math.min(1, hit / P.total) : 0;
    return { s: hit * (0.4 + cov), cov: cov, rare: rare };
  }

  // أقل تغطية مقبولة: لو السؤال ملوش كلمة نادرة أو نص كلامه مش موجود، منبعتش مقاطع
  // والبوابة بترد «مش موجود في دروسك.» بدل ما نجاوب من درس مالوش علاقة.
  function pick(q, pinTitle) {
    var P = prep(q);
    if (!P.C.length) return [];
    var out = [], per = {};
    function take(c, s) {
      if (out.length >= 4 || (per[c.id] || 0) >= 2) return false;
      per[c.id] = (per[c.id] || 0) + 1;
      out.push({ c: c, s: s });
      return true;
    }
    var pin = pinTitle ? norm(pinTitle) : '';
    if (pin && pin.length >= 6) {
      P.C.filter(function (c) { return c.nt.indexOf(pin) >= 0 || (c.id && norm(c.id) === pin); })
        .map(function (c) { var r = score(c, P); return { c: c, s: r.s }; })
        .sort(function (a, b) { return b.s - a.s; })
        .slice(0, 2).forEach(function (x) { take(x.c, x.s); });
    }
    P.C.map(function (c) { var r = score(c, P); return { c: c, s: r.s, cov: r.cov, rare: r.rare }; })
      .filter(function (x) { return x.s > 0 && x.rare && x.cov >= 0.5; })
      .sort(function (a, b) { return b.s - a.s; })
      .forEach(function (x) { take(x.c, x.s); });
    return out.map(function (x) { return x.c; });
  }

  function excerpts(q, pinTitle) {
    var got = pick(q, pinTitle), out = [], total = 0;
    got.forEach(function (c) {
      var room = 3000 - total; if (room < 80) return;
      var t = c.text.slice(0, Math.min(900, room));
      out.push({ lesson_id: c.id, lesson_title: c.title, text: t });
      total += t.length;
    });
    return out;
  }

  // ---------- تنضيف شكل الرد ----------
  var GREEK = { Delta: 'Δ', delta: 'δ', alpha: 'α', beta: 'β', gamma: 'γ', theta: 'θ', lambda: 'λ', mu: 'μ', pi: 'π', rho: 'ρ', sigma: 'σ', tau: 'τ', phi: 'φ', omega: 'ω', Omega: 'Ω', Sigma: 'Σ' };
  function pretty(t) {
    return String(t || '')
      .replace(/\\\(|\\\)|\\\[|\\\]/g, '')
      .replace(/\\[dt]?frac\{([^{}]+)\}\{([^{}]+)\}/g, '$1/$2')
      .replace(/[{}]/g, '')
      .replace(/\\(Delta|delta|alpha|beta|gamma|theta|lambda|mu|pi|rho|sigma|tau|phi|omega|Omega|Sigma)\b/g, function (m, k) { return GREEK[k] || k; })
      .replace(/\\(?:left|right|mathbf|mathrm|mathit|text|operatorname)\b/g, '')
      .replace(/\\[,;:!]/g, ' ')
      .replace(/\\times/g, '×').replace(/\\cdot/g, '·').replace(/\\div/g, '÷').replace(/\\sqrt/g, '√')
      .replace(/\\approx/g, '≈').replace(/\\le/g, '≤').replace(/\\ge/g, '≥').replace(/\\to/g, '→')
      .replace(/\\([A-Za-z]+)/g, '$1')
      .replace(/\*\*([^*]+)\*\*/g, '$1')
      .replace(/\^\{?2\}?/g, '²').replace(/\^\{?3\}?/g, '³')
      .replace(/[ \t]+\n/g, '\n').trim();
  }

  // ---------- الواجهة ----------
  function el(tag, cls, text) { var e = document.createElement(tag); if (cls) e.className = cls; if (text !== undefined) e.textContent = text; return e; }
  function t9(s) { return (typeof i18nT === 'function') ? i18nT(s) : s; }
  function arNum(n) {
    if (typeof ar === 'function') return ar(n);
    return String(n).replace(/[0-9]/g, function (d) { return '٠١٢٣٤٥٦٧٨٩'[+d]; });
  }

  function say(who, text) {
    var m = el('div', 'mz-msg mz-' + who);
    m.appendChild(el('p', '', text));
    log.appendChild(m);
    log.scrollTop = log.scrollHeight;
    return m;
  }

  function footEnroll() {
    foot.innerHTML = '';
    var f = el('form', 'mz-form');
    var i = el('input'); i.type = 'text'; i.id = 'aiinv'; i.autocomplete = 'off'; i.maxLength = 300;
    i.placeholder = t9('اكتب كود الدعوة'); i.setAttribute('aria-label', t9('كود الدعوة'));
    var b = el('button', 'mz-send', t9('فعّل')); b.type = 'submit';
    f.appendChild(i); f.appendChild(b);
    f.addEventListener('submit', function (e) {
      e.preventDefault();
      var code = i.value.trim(); if (!code || busy) return;
      busy = true; b.disabled = true; b.textContent = t9('بيتفعّل…');
      enroll(code).then(function (r) {
        busy = false; b.disabled = false; b.textContent = t9('فعّل');
        if (!r.ok) { say('bot', r.msg); return; }
        say('bot', t9('اتفعّل. اكتب سؤالك من دروسك وأنا أجاوبك.'));
        footAsk();
      });
    });
    foot.appendChild(f);
    foot.appendChild(el('p', 'ai-note', t9('الكود بيتحفظ على جهازك بس، وبيتفعّل مرة واحدة.')));
  }

  function footAsk() {
    foot.innerHTML = '';
    var f = el('form', 'mz-form');
    var i = el('input'); i.type = 'text'; i.id = 'aiq'; i.autocomplete = 'off'; i.maxLength = 400;
    i.placeholder = t9('اكتب سؤالك في المنهج'); i.setAttribute('aria-label', t9('سؤالك'));
    var b = el('button', 'mz-send', t9('اسأل')); b.type = 'submit';
    f.appendChild(i); f.appendChild(b);
    f.addEventListener('submit', function (e) {
      e.preventDefault();
      var q = i.value.trim(); if (!q || busy) return;
      i.value = '';
      ask(q);
    });
    foot.appendChild(f);
    var c = load();
    var left = c && typeof c.remaining === 'number' ? t9('متبقي النهارده: ') + arNum(c.remaining) + t9(' سؤال') : '';
    var note = el('p', 'ai-note', (left ? left + ' · ' : '') + t9('الردود من دروسك، ومفيش بيانات شخصية بتتبعت.'));
    foot.appendChild(note);
  }

  function ask(q) {
    ctxLesson = ctxLesson || '';
    say('me', q);
    if (typeof navigator !== 'undefined' && navigator.onLine === false) {
      say('bot', t9('مفيش نت دلوقتي. المساعد اللي جوه التطبيق شغال من غير نت: دوس «المساعد».'));
      return;
    }
    var ex = excerpts(q, ctxLesson);
    var wait = say('bot', t9('بسأل…'));
    busy = true;
    function once(retried) {
      return mint().then(function (t) {
        if (!t.ok) return t;
        var body = { question: q.slice(0, 400), locale: (typeof LANG !== 'undefined' && LANG === 'en') ? 'en' : 'ar', excerpts: ex };
        return post('/v1/ask', body,
          { authorization: 'Bearer ' + t.token }).then(function (r) {
          if (r.status === 401 && !retried) { TOK = { v: '', exp: 0 }; return once(true); }
          if (r.status === 503 && !retried) return new Promise(function (res) { setTimeout(function () { res(once(true)); }, 1500); });
          if (r.status === 401 || r.status === 403) {
            forget();
            return { ok: false, need: true, msg: r.status === 403 ? 'الوصول اتقفل. اكتب كود دعوة جديد من اللي بعتلك التطبيق.' : 'التفعيل مش مقبول. اكتب كود الدعوة تاني.' };
          }
          return { ok: r.status === 200, r: r };
        });
      });
    }
    once(false).then(function (res) {
      busy = false;
      if (wait && wait.parentNode) wait.parentNode.removeChild(wait);
      if (!res.ok) {
        say('bot', res.msg ? t9(res.msg) : t9('الخدمة مش متاحة دلوقتي. جرّب بعد شوية.'));
        if (res.need) footEnroll();
        return;
      }
      var j = res.r.j || {}, txt = (j.choices && j.choices[0] && j.choices[0].message && j.choices[0].message.content) || '';
      say('bot', txt ? pretty(txt) : t9('مفيش رد.'));
      var c2 = load();
      if (c2) {
        if (typeof j.remaining === 'number') c2.remaining = j.remaining;
        else if (!j.answered_locally && typeof c2.remaining === 'number') c2.remaining = Math.max(0, c2.remaining - 1);
        store(c2); footAsk();
      }
    });
  }

  function open(lessonTitle) {
    ctxLesson = lessonTitle ? String(lessonTitle) : '';
    if (!panel) build();
    panel.hidden = false;
    try { document.body.setAttribute('data-ai', 'open'); } catch (e) {}
    if (!log.childNodes.length) {
      say('bot', t9('اسألني في أي حاجة من دروسك، وأنا أجاوب من الشرح اللي جوه التطبيق بس.'));
    }
    if (load()) footAsk(); else footEnroll();
    panel.focus();
  }
  function close() { if (panel) panel.hidden = true; try { document.body.removeAttribute('data-ai'); } catch (e) {} }

  function build() {
    panel = el('div', 'mz-panel ai-panel'); panel.hidden = true; panel.tabIndex = -1;
    panel.setAttribute('role', 'dialog'); panel.setAttribute('aria-label', t9('اسأل في المنهج'));
    var head = el('div', 'mz-head'), ti = el('div');
    ti.appendChild(el('b', '', t9('اسأل في المنهج')));
    ti.appendChild(el('small', '', t9('إجابة من دروسك اللي في التطبيق')));
    head.appendChild(ti);
    var x = el('button', 'mz-x', t9('اقفل')); x.type = 'button'; x.addEventListener('click', close);
    head.appendChild(x);
    log = el('div', 'mz-log'); log.setAttribute('aria-live', 'polite');
    foot = el('div', 'ai-foot');
    panel.appendChild(head); panel.appendChild(log); panel.appendChild(foot);
    document.body.appendChild(panel);
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && panel && !panel.hidden) close(); });
  }

  window.AIAsk = { open: open, close: close, excerpts: excerpts };
})();
