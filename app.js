(function () {
'use strict';
/* جاوب لو تقدر v3 — ٦ فئات، أوضاع لعب، تحدي يومي، غرف، متصدرين، شارات، تصدير نتيجة */
const KEY = 'jawab-game-v2';           /* نفس المفتاح: تقدّم اللاعب القديم محفوظ */
const PER = 10, PASS = 6, QLEN = 15;
const $ = s => document.querySelector(s);
const app = $('#app');
const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
function rng(seed) { return function () { seed |= 0; seed = seed + 0x6D2B79F5 | 0; let t = Math.imul(seed ^ seed >>> 15, 1 | seed); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296 } }
function shuffle(a, r) { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(r() * (i + 1));[a[i], a[j]] = [a[j], a[i]] } return a }
function today(d) { d = d || new Date(); return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0') }
function hash(s) { let h = 2166136261; for (let i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619) } return h >>> 0 }

/* ---------- ضم الدفعات الإضافية للبنك ---------- */
(function () {
  var extra = [];
  [typeof BANK_D2 !== 'undefined' ? BANK_D2 : null, typeof BANK_M2 !== 'undefined' ? BANK_M2 : null, typeof BANK_T2 !== 'undefined' ? BANK_T2 : null, typeof BANK_G2 !== 'undefined' ? BANK_G2 : null, typeof BANK_R2 !== 'undefined' ? BANK_R2 : null, typeof BANK_I2 !== 'undefined' ? BANK_I2 : null, typeof BANK_SC !== 'undefined' ? BANK_SC : null, typeof BANK_AR !== 'undefined' ? BANK_AR : null, typeof BANK_TC !== 'undefined' ? BANK_TC : null, typeof BANK_PZ !== 'undefined' ? BANK_PZ : null, typeof BANK_AN !== 'undefined' ? BANK_AN : null, typeof BANK_SC2 !== 'undefined' ? BANK_SC2 : null, typeof BANK_TC2 !== 'undefined' ? BANK_TC2 : null, typeof BANK_AR2 !== 'undefined' ? BANK_AR2 : null, typeof BANK_PZ2 !== 'undefined' ? BANK_PZ2 : null, typeof BANK_AN2 !== 'undefined' ? BANK_AN2 : null, typeof BANK_SC3 !== 'undefined' ? BANK_SC3 : null, typeof BANK_TC3 !== 'undefined' ? BANK_TC3 : null, typeof BANK_AR3 !== 'undefined' ? BANK_AR3 : null, typeof BANK_PZ3 !== 'undefined' ? BANK_PZ3 : null, typeof BANK_AN3 !== 'undefined' ? BANK_AN3 : null, typeof BANK_R3 !== 'undefined' ? BANK_R3 : null, typeof BANK_I3 !== 'undefined' ? BANK_I3 : null, typeof BANK_T3 !== 'undefined' ? BANK_T3 : null, typeof BANK_G3 !== 'undefined' ? BANK_G3 : null, typeof BANK_M3 !== 'undefined' ? BANK_M3 : null, typeof BANK_D3 !== 'undefined' ? BANK_D3 : null, typeof BANK_R4 !== 'undefined' ? BANK_R4 : null, typeof BANK_I4 !== 'undefined' ? BANK_I4 : null, typeof BANK_T4 !== 'undefined' ? BANK_T4 : null, typeof BANK_G4 !== 'undefined' ? BANK_G4 : null, typeof BANK_M4 !== 'undefined' ? BANK_M4 : null, typeof BANK_D4 !== 'undefined' ? BANK_D4 : null, typeof BANK_R5 !== 'undefined' ? BANK_R5 : null, typeof BANK_I5 !== 'undefined' ? BANK_I5 : null, typeof BANK_D5 !== 'undefined' ? BANK_D5 : null, typeof BANK_T5 !== 'undefined' ? BANK_T5 : null, typeof BANK_G5 !== 'undefined' ? BANK_G5 : null, typeof BANK_M5 !== 'undefined' ? BANK_M5 : null, typeof BANK_R6 !== 'undefined' ? BANK_R6 : null, typeof BANK_I6 !== 'undefined' ? BANK_I6 : null, typeof BANK_D6 !== 'undefined' ? BANK_D6 : null, typeof BANK_T6 !== 'undefined' ? BANK_T6 : null, typeof BANK_G6 !== 'undefined' ? BANK_G6 : null, typeof BANK_M6 !== 'undefined' ? BANK_M6 : null, typeof BANK_EN !== 'undefined' ? BANK_EN : null, typeof BANK_EN2 !== 'undefined' ? BANK_EN2 : null, typeof BANK_EN3 !== 'undefined' ? BANK_EN3 : null].forEach(function (a) {
    if (a) extra = extra.concat(a);
  });
  extra.forEach(function (x) {
    if (BANK.some(function (y) { return y[1] === x[1] })) return;
    BANK.push(x);
    (BANK_BY_CAT[x[0]] = BANK_BY_CAT[x[0]] || []).push(x);
  });
})();

/* ---------- الترجمة ---------- */
const TX = {
  ar: { play: 'كمّل المستوى', daily: 'تحدي اليوم', cats: 'الفئات', room: 'غرفة الأصحاب', top: 'المتصدرين', stats: 'إحصائياتي', badges: 'الشارات', settings: 'إعدادات', back: 'رجوع', next: 'التالي', finish: 'خلصنا', score: 'نقطة', correct: 'صح', of: 'من', again: 'إعادة', home: 'الرئيسية', share: 'شارك نتيجتك', retry: 'حاول تاني', you: 'أنت', invite: 'ادعو صاحبك', save: 'حفظ', name: 'اسمك', minutes: 'دقايق', secs: 'ثانية', skip: 'تخطي', hint: 'تلميح', half: 'حذف إجابتين', time: 'وقت إضافي', source: 'المصدر', explanation: 'الشرح' },
  en: { play: 'Continue level', daily: 'Daily challenge', cats: 'Categories', room: 'Friend room', top: 'Leaderboard', stats: 'My stats', badges: 'Badges', settings: 'Settings', back: 'Back', next: 'Next', finish: 'Finish', score: 'pts', correct: 'correct', of: 'of', again: 'Play again', home: 'Home', share: 'Share result', retry: 'Try again', you: 'You', invite: 'Invite a friend', save: 'Save', name: 'Your name', minutes: 'min', secs: 'sec', skip: 'Skip', hint: 'Hint', half: 'Remove 2', time: 'Extra time', source: 'Source', explanation: 'Why' }
};
const T = k => (TX[S.lang] || TX.ar)[k] || k;

/* ---------- الحالة ---------- */
let S;
try { S = JSON.parse(localStorage.getItem(KEY) || 'null') } catch (e) { S = null }
S = Object.assign({
  score: 0, best: 0, stars: {}, help: { f: 3, s: 3, h: 3, t: 2 }, hday: '', sound: true,
  lang: 'ar', name: '', pid: '', ref: '', badges: {}, history: [], streak: 0, lastDaily: '', dailyStreak: 0,
  seen: {}, kids: false, games: 0, correctAll: 0, qAll: 0
}, S || {});
/* دمج المساعدات (بيانات الإصدار القديم مفيهاش t) */
S.help = Object.assign({ f: 3, s: 3, h: 3, t: 2 }, S.help || {});
['f','s','h','t'].forEach(function(k){ if (typeof S.help[k] !== 'number') S.help[k] = k === 't' ? 2 : 3 });
function save() { try { localStorage.setItem(KEY, JSON.stringify(S)) } catch (e) { } }
if (S.hday !== today()) { S.hday = today(); S.help.f++; S.help.s++; S.help.h++; S.help.t++; save() }
function setLang(l) { S.lang = l; save(); document.documentElement.lang = l; document.documentElement.dir = l === 'ar' ? 'rtl' : 'ltr'; }

/* ---------- المستويات (زي ما هي) ---------- */
const LV = (function () {
  const r = rng(7); let ids = [];
  for (const d of [1, 2, 3]) { const b = []; RIDDLES.forEach((x, i) => { if (x[1] === d) b.push(i) }); ids = ids.concat(shuffle(b, r)) }
  const out = [];
  for (let i = 0; i < 10; i++) { const l = ids.slice(i * PER, i * PER + PER); const avg = l.reduce((s, x) => s + RIDDLES[x][1], 0) / l.length; out.push({ ids: l, name: avg < 1.4 ? 'مبتدئ' : avg < 1.9 ? 'متوسط' : avg < 2.4 ? 'صعب' : 'خبير' }) }
  return out
})();
function unlocked() { let n = 0; while (n < LV.length && (S.stars[n] || 0) > 0) n++; return n }
function lvlOptions(qi, r) {
  const rd = RIDDLES[qi], cat = rd[0], correct = rd[3][0];
  const numeric = /^[0-9٠-٩]+$/.test(correct);
  let pool = [];
  if (numeric) {
    const n = parseInt(correct.replace(/[٠-٩]/g, d => '٠١٢٣٤٥٦٧٨٩'.indexOf(d)));
    [n - 2, n - 1, n + 1, n + 2, n + 3, n - 3].filter(x => x > 0 && x !== n).forEach(x => pool.push(String(x)));
    pool = shuffle(pool, r).slice(0, 3);
  } else {
    const cands = [];
    RIDDLES.forEach((x, i) => { if (i !== qi && x[0] === cat) { const a = x[3][0]; if (a !== correct && a.length <= 22 && !/^[0-9٠-٩]+$/.test(a) && !cands.includes(a)) cands.push(a) } });
    pool = shuffle(cands, r).slice(0, 3);
  }
  const opts = shuffle([correct].concat(pool), r);
  return { opts: opts, ci: opts.indexOf(correct) };
}
function levelQuestions(li) {
  return LV[li].ids.map((qi, k) => {
    const rd = RIDDLES[qi], o = lvlOptions(qi, rng(qi * 31 + li));
    return { q: rd[2], opts: o.opts, ci: o.ci, cat: rd[0], diff: rd[1], e: '', src: '' }
  });
}
function bankQuestions(cat, n, seed) {
  let pool = (cat && BANK_BY_CAT[cat]) ? BANK_BY_CAT[cat] : BANK;
  if (S.diff && S.diff !== 'all') {
    const f = pool.filter(function (x) {
      if (S.diff === 'غير مصنّف') return !x[8];
      return (x[8] || 'متوسط') === S.diff;
    });
    if (f.length >= Math.min(n, 5)) pool = f;
  }
  const r = rng(seed || Date.now());
  return shuffle(pool, r).slice(0, n).map(x => {
    const opts = shuffle([x[2], x[3], x[4], x[5]], rng(hash(x[1]) + 11));
    return { q: x[1], opts: opts, ci: opts.indexOf(x[2]), cat: x[0], e: x[6] || '', src: x[7] || '', diffTxt: x[8] || '', ref: x[1] };
  });
}

/* ---------- صوت ---------- */
function beep(ok) {
  if (!S.sound) return;
  try {
    const AC = window.AudioContext || window.webkitAudioContext, ctx = beep._c || (beep._c = new AC());
    const o = ctx.createOscillator(), g = ctx.createGain(); o.type = 'sine'; o.frequency.value = ok ? 880 : 220;
    g.gain.setValueAtTime(.001, ctx.currentTime); g.gain.exponentialRampToValueAtTime(.25, ctx.currentTime + .04); g.gain.exponentialRampToValueAtTime(.001, ctx.currentTime + .3);
    o.connect(g); g.connect(ctx.destination); o.start(); o.stop(ctx.currentTime + .32)
  } catch (e) { }
}
function toast(m) { const fx = $('#fx'); fx.innerHTML = '<div class="tst">' + esc(m) + '</div>'; clearTimeout(toast._t); toast._t = setTimeout(() => fx.innerHTML = '', 1900) }

/* ---------- الشارات ---------- */
const BADGES = [
  { id: 'first', ar: 'أول خطوة', en: 'First step', ic: '🎯', d: 'العب أول مستوى', chk: s => (s.games || 0) >= 1 },
  { id: 'lvl5', ar: 'نص الطريق', en: 'Halfway', ic: '🚀', d: 'خلّص ٥ مستويات', chk: s => Object.keys(s.stars || {}).filter(k => s.stars[k] > 0).length >= 5 },
  { id: 'all', ar: 'الأسطورة', en: 'Legend', ic: '🏆', d: 'خلّص كل المستويات', chk: s => Object.keys(s.stars || {}).filter(k => s.stars[k] > 0).length >= 10 },
  { id: 'daily3', ar: 'مداوم', en: 'Consistent', ic: '🔥', d: 'تحدي اليوم ٣ أيام ورا بعض', chk: s => (s.dailyStreak || 0) >= 3 },
  { id: 'daily7', ar: 'ما بيغيبش', en: 'Unstoppable', ic: '⚡', d: 'تحدي اليوم ٧ أيام', chk: s => (s.dailyStreak || 0) >= 7 },
  { id: 'perfect', ar: '١٠/١٠', en: 'Perfect 10', ic: '💯', d: 'جاوب ١٠ من ١٠ في جولة', chk: s => (s.perfect || 0) >= 1 },
  { id: 'streak10', ar: 'سلسلة نار', en: 'On fire', ic: '🌋', d: 'سلسلة ١٠ إجابات صح ورا بعض', chk: s => (s.maxStreak || 0) >= 10 },
  { id: 'cats', ar: 'موسوعة', en: 'Encyclopedic', ic: '📚', d: 'العب في كل الفئات', chk: s => Object.keys(s.catsPlayed || {}).length >= 6 },
  { id: 'social', ar: 'لعيب اجتماعي', en: 'Social', ic: '👥', d: 'العب غرفة مع صاحبك', chk: s => (s.rooms || 0) >= 1 },
  { id: 'invite', ar: 'داعي الأصحاب', en: 'Recruiter', ic: '📨', d: 'ادعو صاحبك باللينك', chk: s => (s.invites || 0) >= 1 }
];
function checkBadges() {
  const gained = [];
  BADGES.forEach(b => { if (!S.badges[b.id] && b.chk(S)) { S.badges[b.id] = today(); gained.push(b) } });
  if (gained.length) save();
  return gained;
}

/* ---------- محرك اللعب ---------- */
let TM = null;
function isLatin(s){ return !/[\u0600-\u06FF]/.test(String(s||'')); }
function ltrAttr(s){ return isLatin(s) ? ' dir="ltr" style="text-align:left"' : ''; }
function quiz(o) {
  const qs = o.qs, secs = o.secs || QLEN, kids = !!o.kids;
  let idx = 0, correct = 0, points = 0, streak = 0, maxStreak = 0, answers = [], t0 = Date.now();
  const helps = Object.assign({}, S.help);
  function head() {
    return '<div class="top"><button class="back" id="bk">→</button><span class="pill">' + esc(o.title) + '</span><span class="pill gold">' + points + '</span></div>' +
      '<div class="dots">' + qs.map((_, i) => '<b class="' + (i < idx ? (answers[i] ? 'ok' : 'no') : i === idx ? 'cur' : '') + '"></b>').join('') + '</div>';
  }
  function question() {
    const q = qs[idx], r = rng(hash(q.q) + idx);
    let removed = new Set(), done = false, tleft = secs;
    app.innerHTML = '<div class="screen">' + head() +
      '<div class="bar"><i id="tbar" style="width:100%"></i></div>' +
      '<div class="card"><div class="chips"><span class="chip">' + (CATS[q.cat] ? CATS[q.cat].icon + ' ' + CATS[q.cat].ar : '❓') + '</span>' + (q.diff ? '<span class="chip d">' + '★'.repeat(q.diff) + '</span>' : '') + '</div>' +
      '<div class="q"' + ltrAttr(q.q) + '>' + esc(q.q) + '</div>' + (q.img ? '<img class="qimg" src="' + esc(q.img) + '" alt="">' : '') + (q.audio ? '<audio class="qaudio" controls src="' + esc(q.audio) + '"></audio>' : '') +
      '<div id="opts"></div><div id="exp"></div>' +
      (o.helps === false ? '' : '<div class="row hrow"><button class="btn sm ghost hb" id="h50">' + T('half') + ' ×' + helps.f + '</button><button class="btn sm ghost hb" id="hhint">' + T('hint') + ' ×' + helps.h + '</button><button class="btn sm ghost hb" id="hskip">' + T('skip') + ' ×' + helps.s + '</button><button class="btn sm ghost hb" id="htime">' + T('time') + ' ×' + helps.t + '</button></div>') +
      '</div></div>';
    $('#bk').onclick = () => { clearInterval(TM); saveHelp(helps); go('home') };
    const ow = $('#opts');
    q.opts.forEach((v, i) => { const b = document.createElement('button'); b.className = 'opt'; b.textContent = v; b.dir = isLatin(v) ? 'ltr' : 'rtl'; b.onclick = () => answer(i); ow.append(b) });
    function lock() { [...ow.children].forEach((b, j) => { if (j === q.ci) b.classList.add('right'); b.disabled = true }) }
    function showExp(ok, chosen) {
      const e = $('#exp'); if (!e) return;
      let h = '<div class="exp ' + (ok ? 'good' : 'bad') + '"><b>' + (ok ? '✅ صح' : '❌ الصح: ' + esc(q.opts[q.ci])) + '</b>';
      if (q.e) h += '<div class="exptxt">' + esc(q.e) + '</div>';
      if (q.src) h += '<div class="expsrc">📖 ' + T('source') + ': ' + esc(q.src) + '</div>';
      h += '</div><button class="btn" id="nxt">' + (idx + 1 < qs.length ? T('next') + ' ▶' : T('finish') + ' 🏁') + '</button>';
      e.innerHTML = h;
      $('#nxt').onclick = () => next();
    }
    function answer(i) {
      if (done || removed.has(i)) return; done = true; clearInterval(TM);
      const ok = i === q.ci; answers.push(ok);
      if (ok) { correct++; streak++; maxStreak = Math.max(maxStreak, streak); const sp = kids ? 0 : Math.round(60 * tleft / secs); const pts = 100 + sp + streak * 10; points += pts; beep(true); toast('+' + pts + (streak >= 3 ? ' 🔥 ' + streak : '')) }
      else { streak = 0; beep(false); const c = $('.card'); if (c) c.classList.add('shake') }
      lock();
      if (ok) ow.children[i].classList.add('right'); else ow.children[i].classList.add('wrong');
      showExp(ok, i);
    }
    function next() { idx++; if (idx < qs.length) question(); else finish() }
    if (kids) { $('#tbar').style.width = '100%' } else {
      TM = setInterval(() => {
        tleft -= .1; const tb = $('#tbar'); if (tb) tb.style.width = Math.max(0, tleft / secs * 100) + '%';
        if (tleft <= 0) {
          clearInterval(TM);
          if (!done) { done = true; answers.push(false); streak = 0; beep(false); lock(); showExp(false, -1) }
        }
      }, 100);
    }
    function hb(id, fn) { const b = $(id); if (b) b.onclick = fn }
    hb('#h50', () => {
      if (done || helps.f <= 0) return toast('مفيش مساعدات فاضية');
      helps.f--; S.help.f--; save();
      const w = [0, 1, 2, 3].filter(i => i !== q.ci && !removed.has(i));
      shuffle(w, r).slice(0, 2).forEach(i => { removed.add(i); ow.children[i].classList.add('gone') });
      $('#h50').textContent = T('half') + ' ×' + helps.f;
    });
    hb('#hhint', () => {
      if (done || helps.h <= 0) return toast('مفيش تلميحات');
      helps.h--; S.help.h--; save();
      const w = [0, 1, 2, 3].filter(i => i !== q.ci && !removed.has(i));
      if (w.length) { const i = shuffle(w, r)[0]; removed.add(i); ow.children[i].classList.add('gone') }
      $('#hhint').textContent = T('hint') + ' ×' + helps.h;
    });
    hb('#hskip', () => {
      if (done || helps.s <= 0) return toast('مفيش تخطي');
      helps.s--; S.help.s--; save(); done = true; clearInterval(TM);
      answers.push(true); correct++; points += 50; toast('اتخطّى ✓'); setTimeout(next, 350);
    });
    hb('#htime', () => {
      if (done || helps.t <= 0) return toast('مفيش وقت إضافي');
      helps.t--; S.help.t--; save(); tleft = Math.min(secs, tleft + 15);
      $('#htime').textContent = T('time') + ' ×' + helps.t; toast('+١٥ ثانية ⏱️');
    });
  }
  function finish() {
    clearInterval(TM);
    const res = { correct: correct, points: points, total: qs.length, maxStreak: maxStreak, secs: Math.round((Date.now() - t0) / 1000), qs: qs };
    S.games = (S.games || 0) + 1; S.qAll = (S.qAll || 0) + qs.length; S.correctAll = (S.correctAll || 0) + correct;
    S.maxStreak = Math.max(S.maxStreak || 0, maxStreak);
    if (correct === qs.length && qs.length >= 10) S.perfect = (S.perfect || 0) + 1;
    if (o.cat) { S.catsPlayed = S.catsPlayed || {}; S.catsPlayed[o.cat] = (S.catsPlayed[o.cat] || 0) + 1 }
    S.score += points; if (S.score > S.best) S.best = S.score;
    S.history = (S.history || []).concat([{ d: today(), g: o.mode || 'quiz', c: correct, t: qs.length, p: points, cat: o.cat || '' }]).slice(-60);
    save();
    if (o.onDone) o.onDone(res); else resultScreen(res, o);
  }
  question();
}
function saveHelp(h) { S.help = { f: h.f, s: h.s, h: h.h, t: h.t }; save() }

/* ---------- صورة النتيجة ---------- */
function resultCard(res, o) {
  const W = 1080, H = 1080, c = document.createElement('canvas'); c.width = W; c.height = H;
  const x = c.getContext('2d');
  const g = x.createLinearGradient(0, 0, W, H); g.addColorStop(0, '#7c3aed'); g.addColorStop(.5, '#4c1d95'); g.addColorStop(1, '#2e1065');
  x.fillStyle = g; x.fillRect(0, 0, W, H);
  x.fillStyle = '#fbbf24'; x.beginPath(); x.arc(W / 2, 250, 96, 0, 7); x.fill();
  x.fillStyle = '#2e1065'; x.font = 'bold 92px system-ui,sans-serif'; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillText('جاوب', W / 2, 250);
  x.fillStyle = '#fff'; x.font = 'bold 62px system-ui,sans-serif'; x.fillText('جاوب لو تقدر', W / 2, 400);
  const pct = Math.round(res.correct / res.total * 100);
  x.fillStyle = '#fbbf24'; x.font = 'bold 200px system-ui,sans-serif'; x.fillText(String(res.points), W / 2, 590);
  x.fillStyle = '#fff'; x.font = '44px system-ui,sans-serif'; x.fillText('نقطة', W / 2, 700);
  x.font = 'bold 56px system-ui,sans-serif'; x.fillText(res.correct + ' من ' + res.total + ' صح — ' + pct + '%', W / 2, 790);
  if (o.cat && CATS[o.cat]) { x.fillStyle = '#2dd4bf'; x.font = 'bold 46px system-ui,sans-serif'; x.fillText(CATS[o.cat].icon + ' ' + CATS[o.cat].ar, W / 2, 860) }
  x.fillStyle = '#ffffffcc'; x.font = '36px system-ui,sans-serif'; x.fillText('jawab.itqan-ifrs.com', W / 2, 950);
  x.fillStyle = '#ffffff88'; x.font = '30px system-ui,sans-serif'; x.fillText('تقدر تغلبني؟', W / 2, 1000);
  return c;
}
function shareResult(res, o) {
  try {
    const c = resultCard(res, o);
    c.toBlob(function (blob) {
      if (!blob) { toast('مش قادر أعمل الصورة'); return }
      const file = new File([blob], 'jawab.png', { type: 'image/png' });
      if (navigator.canShare && navigator.canShare({ files: [file] })) {
        navigator.share({ files: [file], text: 'جبت ' + res.points + ' نقطة في جاوب لو تقدر — تقدر تغلبني؟', url: 'https://jawab.itqan-ifrs.com/' }).catch(function () { });
      } else {
        const a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = 'jawab-' + res.points + '.png'; a.click();
        setTimeout(function () { URL.revokeObjectURL(a.href) }, 4000);
        toast('نزلت الصورة — ابعتها لصحابك');
      }
    }, 'image/png');
  } catch (e) { toast('مش قادر أعمل الصورة') }
}
function printResult(res, o) {
  const rows = res.qs.map((q, i) => '<tr><td>' + (i + 1) + '</td><td>' + esc(q.q) + '</td><td>' + esc(q.opts[q.ci]) + '</td><td>' + esc(q.e || '') + '</td></tr>').join('');
  const d = document.createElement('div'); d.className = 'printonly';
  d.innerHTML = '<h1>جاوب لو تقدر — نتيجة</h1><p>' + esc(o.title) + ' · ' + today() + '</p><p>النقاط: ' + res.points + ' · صح: ' + res.correct + ' من ' + res.total + ' · الوقت: ' + res.secs + ' ثانية</p>' +
    '<table><thead><tr><th>#</th><th>السؤال</th><th>الإجابة</th><th>الشرح</th></tr></thead><tbody>' + rows + '</tbody></table>';
  document.body.append(d); window.print(); setTimeout(function () { d.remove() }, 1200);
}

/* ---------- شاشة النتيجة ---------- */
function resultScreen(res, o) {
  const stars = res.total ? (res.correct >= 9 ? 3 : res.correct >= 7 ? 2 : res.correct >= PASS ? 1 : 0) : 0;
  const gained = checkBadges();
  const lvlMode = o.mode === 'level', li = o.li || 0;
  if (lvlMode) { const prev = S.stars[li] || 0; if (stars > prev) S.stars[li] = stars; save() }
  const showStars = lvlMode ? stars : 0;
  app.innerHTML = '<div class="screen"><div class="card" style="text-align:center">' +
    '<div style="font-size:54px">' + (res.correct >= PASS ? '🏆' : '😅') + '</div>' +
    '<h2>' + (res.correct === res.total ? 'كامل العدد!' : res.correct >= PASS ? 'كويس جدًا!' : 'لسه — جرب تاني') + '</h2>' +
    (lvlMode ? '<div class="stars">' + '★'.repeat(showStars) + '☆'.repeat(3 - showStars) + '</div>' : '') +
    '<div class="sub" style="color:#5b21b6">' + res.correct + ' من ' + res.total + ' صح · ' + res.points + ' نقطة · ' + res.secs + ' ثانية</div>' +
    (gained.length ? '<div class="gained">' + gained.map(b => '<span>' + b.ic + ' ' + b.ar + '</span>').join('') + '</div>' : '') +
    '<div class="row wrap" style="justify-content:center;gap:8px;margin-top:10px">' +
    '<button class="btn sm teal" id="again">' + T('again') + ' 🔄</button>' +
    (lvlMode && res.correct >= PASS && li + 1 < LV.length ? '<button class="btn sm" id="next">' + (li + 2) + ' ▶</button>' : '') +
    '<button class="btn sm ghost" id="hm" style="background:#ede9fe;color:#5b21b6">' + T('home') + ' 🏠</button></div>' +
    '<div class="row wrap" style="justify-content:center;gap:8px;margin-top:6px">' +
    '<button class="btn sm ghost" id="share" style="background:#25d366;color:#fff">📲 ' + T('share') + '</button>' +
    '<button class="btn sm ghost" id="pdf" style="background:#1e1b4b;color:#fff">🧾 PDF</button>' +
    '<button class="btn sm ghost" id="inv" style="background:#0d9488;color:#fff">' + T('invite') + '</button></div></div></div>';
  $('#again').onclick = () => o.again ? o.again() : go('home');
  const nx = $('#next'); if (nx) nx.onclick = () => startLevel(li + 1);
  $('#hm').onclick = () => go('home');
  $('#share').onclick = () => shareResult(res, o);
  $('#pdf').onclick = () => printResult(res, o);
  $('#inv').onclick = () => inviteScreen(res);
  if (Net.tok()) Net.score({ game: o.mode || 'quiz', cat: o.cat || '', points: res.points, correct: res.correct, total: res.total }).catch(function () { });
}

/* ---------- الراوتر ---------- */
function go(name, arg) { clearInterval(TM); const f = SCR[name] || SCR.home; app.innerHTML = ''; f(arg) }
function backBtn() { return '<button class="back" id="bk">→</button>' }
function wireBack(to) { const b = $('#bk'); if (b) b.onclick = () => go(to || 'home') }

/* ---------- الرئيسية ---------- */
const SCR = {};
SCR.home = function () {
  const un = unlocked(), totStars = Object.values(S.stars).reduce((a, b) => a + b, 0);
  const playedDaily = S.lastDaily === today();
  app.innerHTML = '<div class="screen">' +
    '<div class="top"><div class="brand"><img src="logo-256.png" alt=""><div><b>جاوب لو تقدر</b><small>' + (S.name ? 'أهلًا ' + esc(S.name) : 'اختبر نفسك في ' + Object.keys(CATS).length + ' فئات') + '</small></div></div>' +
    '<button class="pill gold" id="pts">' + S.score + ' ' + T('score') + '</button></div>' +
    '<div class="stats"><div class="stat"><b>' + S.score + '</b><span>' + T('score') + '</span></div><div class="stat"><b>' + totStars + '★</b><span>من ٣٠</span></div><div class="stat"><b>' + (S.dailyStreak || 0) + '🔥</b><span>تحدي اليوم</span></div></div>' +
    '<button class="btn" id="play">' + (un >= LV.length ? 'العب تاني 🔄' : T('play') + ' ' + (un + 1) + ' ▶') + '</button>' +
    '<button class="btn teal' + (playedDaily ? ' done' : ' pulse') + '" id="daily">' + T('daily') + (playedDaily ? ' ✓ (خلصت النهاردة)' : ' 📅') + '</button>' +
    '<div class="quad">' +
    '<button class="qbtn" id="cats"><span>🗂️</span>' + T('cats') + '</button>' +
    '<button class="qbtn" id="room"><span>👥</span>' + T('room') + '</button>' +
    '<button class="qbtn" id="top"><span>🥇</span>' + T('top') + '</button>' +
    '<button class="qbtn" id="mystats"><span>📊</span>' + T('stats') + '</button>' +
    '<button class="qbtn" id="bgs"><span>🎖️</span>' + T('badges') + '</button>' +
    '<button class="qbtn" id="set"><span>⚙️</span>' + T('settings') + '</button>' +
    '</div>' +
    '<div class="sub" style="margin-top:16px;font-size:13px">المستويات</div><div class="grid" id="lvs"></div>' +
    '<div class="sub" style="font-size:12px;opacity:.7;margin-top:14px">' + BANK.length + ' سؤال في ٦ فئات · مستوى تاني لكل فئة</div></div>';
  $('#play').onclick = () => startLevel(Math.min(un, LV.length - 1));
  $('#daily').onclick = () => dailyChallenge();
  $('#cats').onclick = () => go('cats');
  $('#room').onclick = () => go('room');
  $('#top').onclick = () => go('top');
  $('#mystats').onclick = () => go('mystats');
  $('#bgs').onclick = () => go('badges');
  $('#set').onclick = () => go('settings');
  const g = $('#lvs');
  LV.forEach((l, i) => {
    const b = document.createElement('button'), st = S.stars[i] || 0;
    b.className = 'lv ' + (i < un ? 'open' : i === un ? 'cur' : 'lock');
    b.innerHTML = (i < un ? '<small>' + '★'.repeat(st) + '</small>' : i === un ? '<small>▶</small>' : '<small>🔒</small>') + (i + 1) + '<small>' + l.name + '</small>';
    if (i <= un) b.onclick = () => startLevel(i);
    g.append(b)
  });
};
function startLevel(li) {
  quiz({ title: 'المستوى ' + (li + 1) + ' — ' + LV[li].name, qs: levelQuestions(li), secs: QLEN, mode: 'level', li: li, again: () => startLevel(li) });
}

/* ---------- الفئات ---------- */
SCR.cats = function () {
  const keys = Object.keys(CATS);
  app.innerHTML = '<div class="screen"><div class="top">' + backBtn() + '<span class="pill">' + T('cats') + '</span><span class="pill gold">' + S.score + '</span></div>' +
    '<div class="catgrid">' + keys.map(k => '<button class="catc" data-c="' + k + '"><span>' + CATS[k].icon + '</span><b>' + CATS[k].ar + '</b><small>' + (BANK_BY_CAT[k] || []).length + ' سؤال</small></button>').join('') + '</div>' +
    '<div class="row wrap" style="gap:8px;margin-top:14px;justify-content:center">' +
    '<button class="btn sm ghost" id="mar">🏃 ماراثون ٣٠ سؤال</button>' +
    '<button class="btn sm ghost" id="kid">🧒 وضع الأطفال</button>' +
    '<button class="btn sm ghost" id="pass">🤝 اتنين على نفس الموبايل</button></div></div>';
  wireBack();
  [...document.querySelectorAll('.catc')].forEach(b => b.onclick = () => catModes(b.dataset.c));
  $('#mar').onclick = () => marathon();
  $('#kid').onclick = () => kidsMode();
  $('#pass').onclick = () => passPlay();
};
function marathon() {
  const order = { 'سهل': 1, 'متوسط': 2, 'صعب': 3 };
  const qs = bankQuestions(null, 30).slice().sort(function (a, b) { return (order[a.diffTxt] || 2) - (order[b.diffTxt] || 2) });
  quiz({ title: 'ماراثون ٣٠ سؤال', qs: qs, secs: 12, mode: 'marathon', again: marathon });
}
function catModes(cat) {
  const c = CATS[cat];
  app.innerHTML = '<div class="screen"><div class="top">' + backBtn() + '<span class="pill">' + c.icon + ' ' + c.ar + '</span><span class="pill gold">' + S.score + '</span></div>' +
    '<button class="btn" id="normal">عادي · ١٠ أسئلة · ١٥ ثانية</button>' +
    '<button class="btn teal" id="quick">سريع · ١٠ أسئلة · ١٠ ثواني ⚡</button>' +
    '<button class="btn ghost" id="mar">ماراثون · ٣٠ سؤال 🏃</button>' +
    '<div class="sub" style="font-size:13px;margin-top:16px">' + (BANK_BY_CAT[cat] || []).length + ' سؤال في الفئة دي، وكل جولة بتجيلك أسئلة مختلفة.</div></div>';
  $('#bk').onclick = () => go('cats');
  $('#normal').onclick = () => startCat(cat, 10, 15);
  $('#quick').onclick = () => startCat(cat, 10, 10, 'quick');
  $('#mar').onclick = () => startCat(cat, 30, 12, 'marathon');
}
function startCat(cat, n, secs, mode) {
  const qs = bankQuestions(cat, n);
  quiz({ title: CATS[cat].icon + ' ' + CATS[cat].ar + (mode === 'quick' ? ' ⚡' : ''), qs: qs, secs: secs, cat: cat, mode: mode || 'cat', again: () => startCat(cat, n, secs, mode) });
}

/* ---------- تحدي اليوم ---------- */
function dailyChallenge() {
  const d = today();
  const qs = bankQuestions(null, 10, hash('daily' + d));
  quiz({
    title: 'تحدي اليوم ' + d, qs: qs, secs: 15, mode: 'daily', again: () => dailyChallenge(),
    onDone: function (res) {
      if (S.lastDaily !== d) {
        const y = new Date(); y.setDate(y.getDate() - 1);
        S.dailyStreak = (S.lastDaily === today(y)) ? (S.dailyStreak || 0) + 1 : 1;
        S.lastDaily = d; save();
      }
      resultScreen(res, { mode: 'daily', title: 'تحدي اليوم', again: () => dailyChallenge(), qs: qs, correct: res.correct, total: res.total, points: res.points, secs: res.secs });
    }
  });
}
/* ---------- وضع الأطفال ---------- */
function kidsMode() {
  const easy = BANK.filter(x => x[2].length <= 18 && x[1].length <= 70);
  const r = rng(Date.now());
  const qs = shuffle(easy, r).slice(0, 10).map(x => { const opts = shuffle([x[2], x[3], x[4], x[5]], rng(hash(x[1]))); return { q: x[1], opts: opts, ci: opts.indexOf(x[2]), cat: x[0], e: x[6], src: x[7] } });
  document.body.classList.add('kids');
  quiz({ title: '🧒 وضع الأطفال', qs: qs, secs: 0, kids: true, mode: 'kids', helps: false, onDone: function (res) { document.body.classList.remove('kids'); resultScreen(res, { mode: 'kids', title: 'وضع الأطفال', qs: qs, correct: res.correct, total: res.total, points: res.points, secs: res.secs, again: kidsMode }) } });
}
/* ---------- اتنين على نفس الموبايل ---------- */
function passPlay() {
  const seed = Date.now(), qsA = bankQuestions(null, 5, seed), qsB = bankQuestions(null, 5, seed + 7);
  quiz({ title: 'اللاعب ١ — ٥ أسئلة', qs: qsA, secs: 15, mode: 'pass', onDone: function (r1) {
    quiz({ title: 'اللاعب ٢ — ٥ أسئلة', qs: qsB, secs: 15, mode: 'pass', onDone: function (r2) {
      const win = r1.points === r2.points ? 'تعادل!' : (r1.points > r2.points ? 'اللاعب ١ كسب 🎉' : 'اللاعب ٢ كسب 🎉');
      app.innerHTML = '<div class="screen"><div class="card" style="text-align:center"><h2>' + win + '</h2><p class="sub" style="color:#5b21b6">اللاعب ١: ' + r1.points + ' نقطة · اللاعب ٢: ' + r2.points + ' نقطة</p><button class="btn" id="hm">الرئيسية</button></div></div>';
      $('#hm').onclick = () => go('home');
      S.games = (S.games || 0) + 1; save(); checkBadges();
    } });
  } });
}

/* ---------- المتصدرين ---------- */
SCR.top = function () {
  app.innerHTML = '<div class="screen"><div class="top">' + backBtn() + '<span class="pill">' + T('top') + '</span><span></span></div>' +
    '<div class="row" style="gap:8px;margin-bottom:8px"><button class="btn sm teal" id="w">الأسبوع</button><button class="btn sm ghost" id="m">الشهر</button></div>' +
    '<div id="list"><div class="sub">بيحمّل…</div></div></div>';
  wireBack();
  function load(p) {
    $('#list').innerHTML = '<div class="sub">بيحمّل…</div>';
    Net.top(p).then(function (r) {
      if (!r || !r.ok) { $('#list').innerHTML = '<div class="card"><div class="sub" style="color:#5b21b6">مش قادر أجيب المتصدرين دلوقتي — جرّب بعد شوية.</div></div>'; return }
      const list = r.list || [];
      if (!list.length) { $('#list').innerHTML = '<div class="card"><div class="sub" style="color:#5b21b6">لسه مفيش نتايج في الفترة دي. كن أول واحد 💪</div></div>'; return }
      $('#list').innerHTML = '<div class="card"><ol class="board">' + list.map(function (x, i) {
        return '<li><b>' + (i + 1) + '</b><span>' + esc(x.name) + '</span><i>' + x.points + '</i></li>';
      }).join('') + '</ol></div>';
    }).catch(function () { $('#list').innerHTML = '<div class="card"><div class="sub" style="color:#5b21b6">مفيش نت</div></div>' });
  }
  $('#w').onclick = () => { $('#w').className = 'btn sm teal'; $('#m').className = 'btn sm ghost'; load('week') };
  $('#m').onclick = () => { $('#m').className = 'btn sm teal'; $('#w').className = 'btn sm ghost'; load('month') };
  load('week');
};

/* ---------- غرفة الأصحاب ---------- */
let roomPoll = null;
SCR.room = function () {
  if (!Net.tok()) { registerScreen(function () { go('room') }); return }
  app.innerHTML = '<div class="screen"><div class="top">' + backBtn() + '<span class="pill">' + T('room') + '</span><span class="pill gold">' + (S.name || '') + '</span></div>' +
    '<div class="card"><h2 style="color:#4c1d95">العب مع صاحبك</h2><p class="sub" style="color:#5b21b6;margin-top:0">واحد يعمل غرفة ويبعت الكود، والتاني يدخل. نفس الأسئلة ونفس الوقت، والنتيجة تظهر للكل.</p>' +
    '<button class="btn" id="cr">إنشاء غرفة 🎮</button>' +
    '<div class="joinrow"><input id="code" maxlength="6" placeholder="كود الغرفة" inputmode="latin"><button class="btn sm teal" id="jn">دخول</button></div></div>' +
    '<div id="lobby"></div></div>';
  wireBack();
  $('#cr').onclick = function () {
    const ids = shuffle(BANK.map((_, i) => i), rng(Date.now())).slice(0, 10).map(String);
    Net.roomCreate({ mode: 'normal', n: 10, ids: ids }).then(function (r) {
      if (!r || !r.ok) return toast('مش قادر أعمل غرفة');
      S.rooms = (S.rooms || 0) + 1; save(); checkBadges(); lobby(r.code, true);
    }).catch(function () { toast('مفيش نت') });
  };
  $('#jn').onclick = function () {
    const c = ($('#code').value || '').toUpperCase().trim();
    if (c.length < 4) return toast('اكتب الكود صح');
    Net.roomJoin(c).then(function (r) {
      if (!r || !r.ok) return toast(r && r.error === 'room_not_found' ? 'الغرفة مش موجودة' : 'مش قادر أدخل');
      S.rooms = (S.rooms || 0) + 1; save(); checkBadges(); lobby(c, false);
    }).catch(function () { toast('مفيش نت') });
  };
};
function lobby(code, isHost) {
  clearInterval(roomPoll);
  function render(room) {
    const members = Object.keys(room.members || {}).map(function (k) { return room.members[k] });
    $('#lobby').innerHTML = '<div class="card"><div class="codebox">' + code + '</div>' +
      '<div class="sub" style="color:#5b21b6">ابعت الكود لصاحبك · ' + members.length + ' لاعب</div>' +
      '<ul class="members">' + members.map(function (m) { return '<li><span>' + esc(m.name) + '</span><i>' + (m.score || 0) + '</i></li>' }).join('') + '</ul>' +
      (isHost ? '<button class="btn" id="st">ابدأ اللعب ▶</button>' : '<div class="sub" style="color:#5b21b6">مستنيين صاحب الغرفة يبدأ…</div>') + '</div>';
    const st = $('#st'); if (st) st.onclick = function () { Net.roomStart(code).catch(function () { }) };
  }
  let lastSig = '';
  function tick() {
    Net.roomState(code).then(function (r) {
      if (!r || !r.ok) return;
      const sig = JSON.stringify(r.room);
      if (sig !== lastSig) { lastSig = sig; render(r.room) }
      if (r.room.started && !lobby._done) {
        clearInterval(roomPoll); lobby._done = true;
        const qs = (r.room.ids || []).map(function (id) { return BANK[Number(id)] }).filter(Boolean).map(function (x) {
          const opts = shuffle([x[2], x[3], x[4], x[5]], rng(hash(x[1])));
          return { q: x[1], opts: opts, ci: opts.indexOf(x[2]), cat: x[0], e: x[6], src: x[7] };
        });
        quiz({ title: 'غرفة ' + code, qs: qs, secs: 15, mode: 'room', onDone: function (res) {
          Net.roomAnswer(code, res.points, 1).catch(function () { });
          lobby._done = false;
          resultScreen(res, { mode: 'room', title: 'غرفة ' + code, qs: qs, correct: res.correct, total: res.total, points: res.points, secs: res.secs, again: function () { lobby._done = false; lobby(code, isHost) } });
        } });
      }
    }).catch(function () { });
  }
  lobby._done = false;
  tick(); roomPoll = setInterval(tick, 3000);
}

/* ---------- إحصائياتي ---------- */
SCR.mystats = function () {
  const hist = S.history || [];
  const acc = S.qAll ? Math.round(S.correctAll / S.qAll * 100) : 0;
  const byCat = {}; hist.forEach(function (h) { if (h.cat) { byCat[h.cat] = byCat[h.cat] || { n: 0, c: 0, t: 0 }; byCat[h.cat].n++; byCat[h.cat].c += h.c; byCat[h.cat].t += h.t } });
  app.innerHTML = '<div class="screen"><div class="top">' + backBtn() + '<span class="pill">' + T('stats') + '</span><span></span></div>' +
    '<div class="stats"><div class="stat"><b>' + S.score + '</b><span>نقطة</span></div><div class="stat"><b>' + S.games + '</b><span>جولة</span></div><div class="stat"><b>' + acc + '%</b><span>دقة</span></div></div>' +
    '<div class="card"><h2 style="color:#4c1d95">آخر الجولات</h2>' + (hist.length ? '<ul class="hist">' + hist.slice(-12).reverse().map(function (h) {
      return '<li><span>' + (h.cat && CATS[h.cat] ? CATS[h.cat].icon + ' ' + CATS[h.cat].ar : (h.g === 'daily' ? '📅 تحدي اليوم' : '🎮 مستوى')) + '</span><i>' + h.c + '/' + h.t + '</i><em>' + h.p + '</em></li>';
    }).join('') + '</ul>' : '<div class="sub" style="color:#5b21b6">لسه مفيش جولات</div>') + '</div>' +
    '<div class="card"><h2 style="color:#4c1d95">بالفئة</h2>' + (Object.keys(byCat).length ? '<ul class="hist">' + Object.keys(byCat).map(function (k) {
      const v = byCat[k]; return '<li><span>' + CATS[k].icon + ' ' + CATS[k].ar + '</span><i>' + v.c + '/' + v.t + '</i><em>' + Math.round(v.c / v.t * 100) + '%</em></li>';
    }).join('') + '</ul>' : '<div class="sub" style="color:#5b21b6">العب في الفئات عشان تشوف تحليلك</div>') + '</div>' +
    '<div id="global"></div></div>';
  wireBack();
  Net.stats().then(function (r) {
    if (!r || !r.ok) return;
    $('#global').innerHTML = '<div class="card"><h2 style="color:#4c1d95">اللاعبين كلهم</h2><ul class="hist">' +
      '<li><span>لاعبين مسجلين</span><i>' + (r.players || 0) + '</i></li>' +
      '<li><span>جولات مسجلة</span><i>' + (r.games || 0) + '</i></li>' +
      '<li><span>متوسط النقاط</span><i>' + (r.avg || 0) + '</i></li>' +
      (r.hardest ? '<li><span>أصعب فئة</span><i>' + esc(r.hardest) + '</i></li>' : '') + '</ul></div>';
  }).catch(function () { });
};

/* ---------- الشارات ---------- */
SCR.badges = function () {
  app.innerHTML = '<div class="screen"><div class="top">' + backBtn() + '<span class="pill">' + T('badges') + '</span><span class="pill gold">' + Object.keys(S.badges).length + '/' + BADGES.length + '</span></div>' +
    '<div class="bgrid">' + BADGES.map(function (b) {
      const got = !!S.badges[b.id];
      return '<div class="bg ' + (got ? 'got' : '') + '"><span>' + b.ic + '</span><b>' + b.ar + '</b><small>' + b.d + '</small></div>';
    }).join('') + '</div></div>';
  wireBack();
};

/* ---------- التسجيل ---------- */
function registerScreen(after) {
  app.innerHTML = '<div class="screen"><div class="card"><h2 style="color:#4c1d95">اسمك إيه؟</h2><p class="sub" style="color:#5b21b6;margin-top:0">الاسم بيظهر في المتصدرين وفي غرف الأصحاب بس. مفيش إيميل ولا رقم.</p>' +
    '<input id="nm" class="inp" maxlength="24" placeholder="اكتب اسمك" value="' + esc(S.name || '') + '">' +
    '<button class="btn" id="ok">' + T('save') + '</button></div></div>';
  $('#ok').onclick = function () {
    const n = ($('#nm').value || '').trim();
    if (n.length < 2) return toast('اكتب اسم على الأقل حرفين');
    Net.register(n, S.ref).then(function (r) {
      if (r && r.ok) { S.name = r.name || n; S.pid = Net.pid(); save(); toast('تم ✓'); after ? after() : go('home') }
      else { S.name = n; save(); toast('اتحفظ محليًا — هيتزامن لما النت يرجع'); after ? after() : go('home') }
    }).catch(function () { S.name = n; save(); toast('اتحفظ محليًا'); after ? after() : go('home') });
  };
}

/* ---------- الدعوة ---------- */
function inviteScreen(res) {
  const pid = Net.pid();
  const link = 'https://jawab.itqan-ifrs.com/?ref=' + encodeURIComponent(pid);
  const txt = 'أنا بجرب «جاوب لو تقدر» — أسئلة في الدين والتاريخ والجغرافيا والمحاسبة والرياضة. ادخل من اللينك ده: ' + link;
  app.innerHTML = '<div class="screen"><div class="top">' + backBtn() + '<span class="pill">' + T('invite') + '</span><span></span></div>' +
    '<div class="card"><h2 style="color:#4c1d95">ادعو صاحبك</h2><p class="sub" style="color:#5b21b6;margin-top:0">لما صاحبك يسجّل من لينكك بتاخد ٥٠ نقطة هدية.</p>' +
    '<div class="linkbox" id="lb">' + link + '</div>' +
    '<button class="btn" id="cp">انسخ اللينك</button>' +
    '<button class="btn teal" id="sh">ابعتها واتساب</button></div></div>';
  $('#bk').onclick = () => res ? resultScreen(res, { mode: 'quiz' }) : go('home');
  $('#cp').onclick = function () { try { navigator.clipboard.writeText(link); S.invites = (S.invites || 0) + 1; save(); checkBadges(); toast('اتنسخ ✓') } catch (e) { toast('انسخه من فوق') } };
  $('#sh').onclick = function () {
    S.invites = (S.invites || 0) + 1; save(); checkBadges();
    if (navigator.share) navigator.share({ text: txt, url: link }).catch(function () { });
    else window.open('https://wa.me/?text=' + encodeURIComponent(txt), '_blank');
  };
}

/* ---------- الإعدادات ---------- */
SCR.settings = function () {
  app.innerHTML = '<div class="screen"><div class="top">' + backBtn() + '<span class="pill">' + T('settings') + '</span><span></span></div>' +
    '<div class="card">' +
    '<div class="setrow"><span>الاسم</span><button class="btn sm ghost" id="nm" style="background:#ede9fe;color:#5b21b6">' + esc(S.name || 'مش مسجل') + '</button></div>' +
    '<div class="setrow"><span>اللغة</span><button class="btn sm ghost" id="lg" style="background:#ede9fe;color:#5b21b6">' + (S.lang === 'ar' ? 'العربية' : 'English') + '</button></div>' +
    '<div class="setrow"><span>الصوت</span><button class="btn sm ghost" id="sn" style="background:#ede9fe;color:#5b21b6">' + (S.sound ? '🔊 شغال' : '🔇 مقفول') + '</button></div>' +
    '<div class="setrow"><span>الصعوبة</span><button class="btn sm ghost" id="df" style="background:#ede9fe;color:#5b21b6">' + (S.diff === 'all' || !S.diff ? 'الكل' : S.diff) + '</button></div>' +
    '<div class="setrow"><span>المساعدات</span><span class="sub" style="color:#5b21b6;margin:0;font-size:14px">حذف ٢ ×' + S.help.f + ' · تلميح ×' + S.help.h + ' · تخطي ×' + S.help.s + ' · وقت ×' + S.help.t + '</span></div>' +
    '<div class="setrow"><span>النسخة</span><span class="sub" id="ver" style="color:#5b21b6;margin:0;font-size:14px">3.0.0</span></div>' +
    '</div>' +
    '<button class="btn ghost" id="rs" style="background:#ef4444;color:#fff">امسح تقدّمي (مش بيرجع)</button></div>';
  wireBack();
  $('#nm').onclick = () => registerScreen(() => go('settings'));
  $('#lg').onclick = function () { setLang(S.lang === 'ar' ? 'en' : 'ar'); go('settings') };
  const dfb = $('#df'); if (dfb) dfb.onclick = function () {
    const seq = ['all', 'سهل', 'متوسط', 'صعب', 'غير مصنّف'];
    S.diff = seq[(seq.indexOf(S.diff || 'all') + 1) % seq.length]; save(); go('settings');
  };
  $('#sn').onclick = function () { S.sound = !S.sound; save(); go('settings') };
  $('#rs').onclick = function () {
    if (!confirm('متأكد؟ هتمسح النقاط والنجوم والشارات كلها.')) return;
    S.score = 0; S.best = 0; S.stars = {}; S.badges = {}; S.history = []; S.games = 0; S.qAll = 0; S.correctAll = 0; S.dailyStreak = 0; S.lastDaily = '';
    save(); toast('اتمسح'); go('home');
  };
  let taps = 0;
  $('#ver').onclick = function () { if (++taps >= 5) { taps = 0; go('admin') } };
};

/* ---------- لوحة الإدارة ---------- */
SCR.admin = function () {
  app.innerHTML = '<div class="screen"><div class="top">' + backBtn() + '<span class="pill">إدارة الأسئلة</span><span></span></div>' +
    '<div class="card"><h2 style="color:#4c1d95">إضافة سؤال</h2>' +
    '<input id="key" class="inp" placeholder="ADMIN KEY">' +
    '<select id="cat" class="inp">' + Object.keys(CATS).map(k => '<option value="' + k + '">' + CATS[k].ar + '</option>').join('') + '</select>' +
    '<input id="q" class="inp" placeholder="السؤال">' +
    '<input id="a1" class="inp" placeholder="الإجابة الصح">' +
    '<input id="a2" class="inp" placeholder="غلط ١"><input id="a3" class="inp" placeholder="غلط ٢"><input id="a4" class="inp" placeholder="غلط ٣">' +
    '<input id="ex" class="inp" placeholder="الشرح">' +
    '<input id="sr" class="inp" placeholder="المصدر (اختياري)">' +
    '<button class="btn" id="add">أضف</button></div>' +
    '<div id="mine"></div></div>';
  wireBack();
  function loadMine() {
    Net.questions().then(function (r) {
      if (!r || !r.ok || !(r.custom || []).length) return;
      $('#mine').innerHTML = '<div class="card"><h2 style="color:#4c1d95">أسئلتي المضافة</h2><ul class="hist">' + r.custom.map(function (q) {
        return '<li><span>' + esc(q.q || q[1] || '') + '</span><button class="btn sm ghost" data-del="' + (q.id || '') + '" style="background:#fee2e2;color:#b91c1c;padding:4px 10px;font-size:13px">حذف</button></li>';
      }).join('') + '</ul></div>';
      [...document.querySelectorAll('[data-del]')].forEach(function (b) { b.onclick = function () { Net.delQuestion(b.dataset.del, $('#key').value).then(function () { loadMine() }) } });
    }).catch(function () { });
  }
  $('#add').onclick = function () {
    const q = { cat: $('#cat').value, q: $('#q').value.trim(), a: [$('#a1').value.trim(), $('#a2').value.trim(), $('#a3').value.trim(), $('#a4').value.trim()], e: $('#ex').value.trim(), s: $('#sr').value.trim() };
    if (q.q.length < 5 || q.a.some(x => !x)) return toast('كمّل السؤال والإجابات الأربعة');
    Net.addQuestion(q, $('#key').value).then(function (r) {
      if (r && r.ok) { toast('اتضاف ✓'); $('#q').value = $('#a1').value = $('#a2').value = $('#a3').value = $('#a4').value = $('#ex').value = $('#sr').value = ''; loadMine() }
      else toast('المفتاح غلط أو حصل خطأ');
    }).catch(function () { toast('مفيش نت') });
  };
  loadMine();
};

/* ---------- الإقلاع ---------- */
(function boot() {
  try {
    const p = new URLSearchParams(location.search);
    if (p.get('ref')) { S.ref = String(p.get('ref')).toUpperCase().slice(0, 8); save() }
    if (p.get('admin') === '1') { setLang(S.lang); go('admin'); return }
  } catch (e) { }
  setLang(S.lang);
  checkBadges();
  go('home');
  if ('serviceWorker' in navigator) navigator.serviceWorker.register('sw.js').catch(function () { });
})();
})();
