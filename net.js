/* جاوب — طبقة الشبكة: باك-إند Apps Script (لا مفاتيح في الكود) */
'use strict';
const JAWAB_API = 'https://script.google.com/macros/s/AKfycbwZpcVmwVNyawXPQzJ88Oe2PVvSpPTUz6FAuV7QC2lCNFfvCzRrh6CK9c4RacLWN8Bs/exec';
const Net = (function () {
  let cache = {};
  async function call(payload) {
    const r = await fetch(JAWAB_API, { method: 'POST', headers: { 'Content-Type': 'text/plain;charset=utf-8' }, body: JSON.stringify(payload) });
    return r.json();
  }
  function pid() {
    let v = localStorage.getItem('jawab_pid');
    if (!v) { v = 'p' + Math.random().toString(36).slice(2, 10) + Date.now().toString(36).slice(-4); localStorage.setItem('jawab_pid', v); }
    return v;
  }
  function tok() { return localStorage.getItem('jawab_tok') || ''; }
  async function register(name, ref) {
    const r = await call({ action: 'register', pid: pid(), name, ref: ref || '' });
    if (r.ok) localStorage.setItem('jawab_tok', r.token);
    return r;
  }
  async function score(o) {
    if (!tok()) return { ok: false };
    return call(Object.assign({ action: 'score', pid: pid(), token: tok() }, o));
  }
  async function top(period) {
    const k = 'top_' + period + '_' + new Date().toISOString().slice(0, 10);
    if (cache[k]) return cache[k];
    const r = await call({ action: 'top', period });
    if (r.ok) cache[k] = r;
    return r;
  }
  async function stats() { const r = await call({ action: 'stats' }); return r; }
  async function questions() { const r = await call({ action: 'questions' }); return r; }
  async function roomCreate(o) { return call(Object.assign({ action: 'roomCreate', pid: pid(), token: tok() }, o)); }
  async function roomJoin(code) { return call({ action: 'roomJoin', code, pid: pid(), token: tok() }); }
  async function roomState(code) { return call({ action: 'roomState', code }); }
  async function roomStart(code) { return call({ action: 'roomStart', code, pid: pid() }); }
  async function roomAnswer(code, points, done) { return call({ action: 'roomAnswer', code, pid: pid(), points, done }); }
  async function addQuestion(q, key) { return call({ action: 'addQuestion', key, q }); }
  async function delQuestion(id, key) { return call({ action: 'delQuestion', key, id }); }
  return { call, pid, tok, register, score, top, stats, questions, roomCreate, roomJoin, roomState, roomStart, roomAnswer, addQuestion, delQuestion };
})();
