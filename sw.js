// بيخزّن ملفات التطبيق عشان يشتغل من غير نت، وبيبعت التنبيهات
const CACHE = 'egy-bac-study-v143';
const FILES = [
  './', './index.html', './style.css', './core.js', './i18n.js', './en.js', './library.js', './quiz.js', './packs/register.js', './packs/manifest.js', './packs/all.js', './app.js', './assistant.js', './manifest.webmanifest', './icons/icon.svg', './icons/icon-192.png', './icons/icon-512.png', './icons/icon-maskable-512.png', './minlib/q/arab-hw2-q1-labid.png', './minlib/q/arab-hw2-q12-imruqays.png', './minlib/q/arab-hw2-q19-aqlpar.png', './minlib/q/arab-hw2-q23-tarafa.png', './minlib/q/arab-hw2-q30-antara.png', './minlib/q/arab-hw2-q37-amr.png', './minlib/q/arab-hw2-q5-table.png', './minlib/q/arab-hw2-q8-alipar.png', './minlib/q/arab-hw3-q1-dhulisba.png', './minlib/q/arab-hw3-q11-duwayd.png', './minlib/q/arab-hw3-q17-story2.png', './minlib/q/arab-hw3-q21-zuhayr.png', './minlib/q/arab-hw3-q27-story3.png', './minlib/q/arab-hw3-q32-amr1.png', './minlib/q/arab-hw3-q38-story4.png', './minlib/q/arab-hw3-q41-amr2.png', './minlib/q/arab-hw3-q47-story5.png', './minlib/q/arab-hw3-q7-story1.png', './minlib/q/arab-hw4-q1-sudud.png', './minlib/q/arab-hw4-q11-aql.png', './minlib/q/arab-hw4-q17-saaliq.png', './minlib/q/arab-hw4-q20-damra.png', './minlib/q/arab-hw4-q26-antara.png', './minlib/q/arab-hw4-q32-amrw.png', './minlib/q/arab-hw4-q37-amir.png', './minlib/q/arab-hw4-q7-marua.png', './minlib/q/arab-hw5-q1-hassan.png', './minlib/q/arab-hw5-q17-husayn.png', './minlib/q/arab-hw5-q22-hassan2.png', './minlib/q/arab-hw5-q28-kab.png', './minlib/q/arab-hw5-q8-mahjan.png', './minlib/q/geo-g11-cw1-drip.png', './minlib/q/geo-g11-cw3-treat.png', './minlib/q/geo-g11-hw1-flood.png', './minlib/q/geo-g11-hw2-plane.png', './minlib/q/geo-g11-hw4-dam.png', './minlib/q/geo-g12-cw1-map.png', './minlib/q/geo-g12-hw1-well.png', './minlib/q/geo-g12-hw2-lakes.png', './minlib/q/geo-g13-cars.png', './minlib/q/geo-g13-metals-map.png', './minlib/q/geo-hw1-c1-env.png', './minlib/q/geo-hw1-h3-bio.png', './minlib/q/geo-hw10-c1-pie.png', './minlib/q/geo-hw10-c3-desal.png', './minlib/q/geo-hw10-h1-fish.png', './minlib/q/geo-hw10-h3-tanker.png', './minlib/q/geo-hw2-c3-100m.png', './minlib/q/geo-hw2-h3-radar.png', './minlib/q/geo-hw3-c1-solar.png', './minlib/q/geo-hw3-c3-zewail.png', './minlib/q/geo-hw3-h1-potato.png', './minlib/q/geo-hw3-h3-butterfly.png', './minlib/q/geo-hw4-c3-sat.png', './minlib/q/geo-hw5-c2-tanta.png', './minlib/q/geo-hw5-c3-capital.png', './minlib/q/geo-hw5-h1-landcover.png', './minlib/q/geo-hw5-h3-industry.png', './minlib/q/geo-hw6-c1-ashwai.png', './minlib/q/geo-hw6-c3-accident.png', './minlib/q/geo-hw6-h1-shebin.png', './minlib/q/geo-hw6-h2-dekernis.png', './minlib/q/geo-hw7-c1-village.png', './minlib/q/geo-hw7-c2-chernobyl.png', './minlib/q/geo-hw7-c3-hunting.png', './minlib/q/geo-hw7-h1-train.png', './minlib/q/geo-hw7-h3-dam.png', './minlib/q/geo-hw8-c2-pond.png', './minlib/q/geo-hw8-c3-photosynth.png', './minlib/q/geo-hw8-h1-nocut.png', './minlib/q/geo-hw8-h3-mahalla.png', './minlib/q/geo-hw9-c1-map.png', './minlib/q/geo-hw9-c3-diamond.png', './minlib/q/geo-hw9-h1-iron.png', './minlib/q/geo-hw9-h2-map.png', './minlib/q/geo-hw9-h3-ruthenium.png', './minlib/q/mathp-hw1-q14-graph.png', './minlib/q/mathp-hw1-q23-graphs.png', './minlib/q/mathp-hw1-q28-graphs.png', './minlib/q/mathp-hw1-q33-graphs.png', './minlib/q/mathp-hw1-q4-graph.png', './minlib/q/mathp-hw2-q10-graph.png', './minlib/q/mathp-hw2-q17-graph.png', './minlib/q/mathp-hw2-q18-graph.png', './minlib/q/mathp-hw2-q19-graph.png', './minlib/q/mathp-hw2-q20-graph.png', './minlib/q/mathp-hw2-q25-graph.png', './minlib/q/mathp-hw2-q30-graph.png', './minlib/q/mathp-hw2-q35-graph.png', './minlib/q/mathp-hw2-q7-graph.png', './minlib/q/mathp-hw2-q8-graph.png', './minlib/q/mathp-hw2-q9-graph.png', './minlib/q/mathp-hw3-q14-graphs.png', './minlib/q/mathp-hw3-q16-graphs.png', './minlib/q/mathp-hw3-q25-graph.png', './minlib/q/mathp-hw3-q30-graph.png', './minlib/q/mathp-hw3-q35-graph.png', './minlib/q/mathp-hw3-q4-graphs.png', './minlib/q/mathp-hw3-q6-graphs.png', './minlib/q/mathp-hw4-q1-graphs.png', './minlib/q/mathp-hw4-q11-graphs.png', './minlib/q/mathp-hw4-q13-graph.png', './minlib/q/mathp-hw4-q14-graph.png', './minlib/q/mathp-hw4-q15-graph.png', './minlib/q/mathp-hw4-q22-graph.png', './minlib/q/mathp-hw4-q27-graph.png', './minlib/q/mathp-hw4-q3-graph.png', './minlib/q/mathp-hw4-q32-graph.png', './minlib/q/mathp-hw4-q4-graph.png', './minlib/q/mathp-hw4-q5-graph.png', './minlib/q/mathp-hw5-q10-figure.png', './minlib/q/mathp-hw5-q12-grid.png', './minlib/q/mathp-hw5-q13-grid.png', './minlib/q/mathp-hw5-q14-grid.png', './minlib/q/mathp-hw5-q2-grid.png', './minlib/q/mathp-hw5-q20-figure.png', './minlib/q/mathp-hw5-q21-grid.png', './minlib/q/mathp-hw5-q22-graph.png', './minlib/q/mathp-hw5-q26-grid.png', './minlib/q/mathp-hw5-q27-graph.png', './minlib/q/mathp-hw5-q3-grid.png', './minlib/q/mathp-hw5-q31-grid.png', './minlib/q/mathp-hw5-q32-graph.png', './minlib/q/mathp-hw5-q4-grid.png', './minlib/q/phys-hw1-q6-vernier.png', './minlib/q/phys-hw1-q8-table-fill.png', './minlib/q/phys-hw1-q9-table-compare.png', './minlib/q/phys-hw2-q2-kt-formula.png', './minlib/q/phys-hw2-q5-relations.png', './minlib/q/phys-hw5-q11-fa-graph.png', './minlib/q/phys-hw5-q16-pt-graph.png', './minlib/q/phys-hw5-q19-vt-graph.png', './minlib/q/phys-hw5-q2-table.png', './minlib/q/phys-hw5-q26-four-graphs.png', './minlib/q/phys-hw5-q27-m-1v.png', './minlib/q/phys-hw5-q28-two-graphs.png', './minlib/q/phys-hw5-q29-pm-two-bodies.png', './minlib/q/phys-hw5-q31-fa-two-bodies.png', './minlib/q/phys-hw5-q6-pm-graph.png', './minlib/q/w1p5-balloons.png', './minlib/q/w2p6-balloons.png', './minlib/q/w5p5-alpha.png', './minlib/q/w7-p3axes.png', './minlib/q/w7-p3orbitaltable.png', './minlib/q/w7-p5boxes.png', './minlib/q/w7-p6ab.png', './minlib/q/w8-p2-graphs.png', './minlib/q/w8-p5-oxygen.png', './minlib/q/w8-p6-figure.png', './minlib/q/w9-q1-graphs.png', './minlib/q/w9-q10-table.png', './minlib/q/w9-q6-table.png', './minlib/q/w9-q7-table.png'];
self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES)).then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(k => k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET' || new URL(e.request.url).origin !== self.location.origin) return;
  e.respondWith(caches.match(e.request, { ignoreSearch: true }).then(hit => hit || fetch(e.request).catch(() => caches.match('./index.html'))));
});

// ===== التنبيهات =====
function idb() { return new Promise((res, rej) => { const r = indexedDB.open('mz-notif', 1); r.onupgradeneeded = () => r.result.createObjectStore('kv'); r.onsuccess = () => res(r.result); r.onerror = () => rej(r.error); }); }
async function kvGet(k) { const db = await idb(); return new Promise(res => { const q = db.transaction('kv').objectStore('kv').get(k); q.onsuccess = () => res(q.result); q.onerror = () => res(undefined); }); }
async function kvSet(k, v) { const db = await idb(); return new Promise(res => { const t = db.transaction('kv', 'readwrite'); t.objectStore('kv').put(v, k); t.oncomplete = () => res(); t.onerror = () => res(); }); }
function ymd(d) { return d.getFullYear() + '-' + (d.getMonth() + 1) + '-' + d.getDate(); }
function show(title, body, tag) {
  return self.registration.showNotification(title, { body, tag, lang: 'ar', dir: 'rtl', vibrate: [200, 100, 200], data: { url: './' } });
}
async function runCheck() {
  if (self.Notification && Notification.permission !== 'granted') return;
  const cfg = await kvGet('cfg'); if (!cfg || !cfg.settings) return;
  const shown = (await kvGet('shown')) || {}; const now = new Date(); const st = cfg.settings; let changed = false;
  const mark = k => { shown[k] = Date.now(); changed = true; };
  if (st.study && st.study.on) {
    const p = String(st.study.t || '17:00').split(':'); const at = new Date(now.getFullYear(), now.getMonth(), now.getDate(), +p[0] || 17, +p[1] || 0);
    const k = 'study-' + ymd(now);
    if (now >= at && now - at < 6 * 36e5 && !shown[k]) { await show('وقت المذاكرة', 'افتح مذاكرتي وابدأ جلسة تركيز. خطوة صغيرة النهارده تفرق.', 'study'); mark(k); }
  }
  if (st.exam && st.exam.on) {
    for (const e of (cfg.exams || [])) {
      const d = String(e.date).split('-').map(Number); if (d.length !== 3) continue;
      for (const off of [3, 1, 0]) {
        const trig = new Date(d[0], d[1] - 1, d[2] - off, 8, 0); const end = new Date(d[0], d[1] - 1, d[2] - off + 1, 0, 0);
        const k = 'exam-' + e.id + '-' + off;
        if (now >= trig && now < end && !shown[k]) {
          await show('تذكير بالامتحان', e.subject + ': ' + (off === 0 ? 'النهارده' : off === 1 ? 'بكرة' : 'بعد ٣ أيام') + '. راجع كويس وربنا يوفقك.', 'exam-' + e.id + '-' + off); mark(k);
        }
      }
    }
  }
  for (const ev of (cfg.rem || [])) {
    const nowMs = now.getTime(); if (nowMs < ev.at) continue;
    const day = new Date(ev.at), dk = day.getFullYear() + '-' + String(day.getMonth() + 1).padStart(2, '0') + '-' + String(day.getDate()).padStart(2, '0');
    if (cfg.stop && cfg.stop[ev.subject] === dk) continue;
    const rep = (ev.rep || 0) * 60000; let t = ev.at;
    if (rep > 0) { if (nowMs > ev.until) continue; t = ev.at + Math.floor((nowMs - ev.at) / rep) * rep; } else if (nowMs - ev.at > 6 * 36e5) continue;
    const k = 'rem-' + ev.subject + '-' + t;
    if (!shown[k]) { await show(ev.title, ev.text, 'rem-' + ev.subject); mark(k); }
  }
  for (const k in shown) if (Date.now() - shown[k] > 30 * 864e5) { delete shown[k]; changed = true; }
  if (changed) await kvSet('shown', shown);
}
self.addEventListener('message', e => {
  const m = e.data || {};
  if (m.type === 'cfg') e.waitUntil(kvSet('cfg', m.cfg).then(runCheck));
  else if (m.type === 'check') e.waitUntil(runCheck());
});
self.addEventListener('periodicsync', e => { if (e.tag === 'mz-check') e.waitUntil(runCheck()); });
self.addEventListener('notificationclick', e => {
  e.notification.close();
  e.waitUntil(self.clients.matchAll({ type: 'window', includeUncontrolled: true }).then(list => {
    for (const c of list) if ('focus' in c) return c.focus();
    return self.clients.openWindow('./');
  }));
});
