/* PUSULA 5.8 — oyun verisi silinince ya da istenince günün bulmacaları değişir; her sayfaya iki yenilik; yeni renkler */

/* ===================== günün bulmacaları: yenile ===================== */
/* Günlük kelime, Wordle, BKBİ ve günün görevi tarihe göre tohumlanıyor. 5.5'ten beri sıfırlama tuzu değiştiriyordu;
   ama oyun ekranındaki “istatistikleri sıfırla” bulmacaya dokunmuyordu ve aynı gün yeniden oynamanın yolu yoktu.
   Artık her oyun için o güne ait bir “yenileme sayacı” tohuma karışır (g2.rr, eşitlenir). */
const g17RR = () => { const x = tdGet(G_NS + 'rr', null); return x && x.d === today() && x.n ? x : { d: today(), n: {} }; };
function g17Bump(key) { const x = g17RR(), n = Object.assign({}, x.n); n[key] = (n[key] || 0) + 1; tdSet(G_NS + 'rr', { d: today(), n }); }
const g17Hash = s => { let h = 0; s = String(s || ''); for (let i = 0; i < s.length; i++) h = (h * 31 + s.charCodeAt(i)) | 0; return Math.abs(h); };
function chalShift() { return g17Hash(settings().gSalt) % 997 + 82 + (g17RR().n.chal || 0); }
(function () {
  const so = seedOf;
  window.seedOf = function (s) {
    const p = String(s).split('|'); let key = '';
    if (p[0] === 'w') key = p.slice(0, 3).join('|'); else if (p[0] === 'bkbi') key = 'bkbi|' + (p.length >= 4 ? p[2] : 'normal');
    const n = key ? (g17RR().n[key] || 0) : 0;
    return so(n ? s + '#' + n : s);
  };
})();
function g17NewWord(silent) {
  const lang = WG.lang, lv = (WG.s && WG.s.lv) || gLv('word' + lang);
  g17Bump('w|' + lang + '|' + lv); tdSet(w6Key(lang, 'daily', lv), null);
  if ($('#wdWrap') && WG.mode === 'daily') { WG.s = wState(lang, 'daily'); wordRender(); }
  if (!silent) toast('🔄 ' + Lx('Yeni günlük kelime hazır', 'New daily word ready'));
}
function g17NewBk() {
  if (!BK) return; g17Bump('bkbi|' + BK.lv); tdSet(G_NS + 'bkbi.day.' + BK.lv, null);
  BK.day = bkDay(); BK.view = 'home'; bkRender(); toast('🔄 ' + Lx('Bugünün turları yenilendi', 'Today’s rounds refreshed'));
}
Object.assign(ACTIONS, {
  'g17-rr-word': () => { const s = WG.s; if (!s || WG.mode !== 'daily') return; if (s.guesses.length && !s.done && !ask(Lx('Bugünkü kelime yarım kalacak. Yeni bir günlük kelimeye geçilsin mi?', 'Leave today’s word unfinished and get a new one?'))) return; g17NewWord(); },
  'g17-rr-bk': () => { const d = BK && BK.day; if (!d) return; if (d.rounds.some(r => r.k || r.i) && !d.rec && !ask(Lx('Bugün oynadığın turlar silinecek. Yeni turlara geçilsin mi?', 'Today’s rounds will be cleared. Continue?'))) return; g17NewBk(); },
  'g17-rr-chal': () => { g17Bump('chal'); render(); toast('🏅 ' + Lx('Yeni görev: ', 'New challenge: ') + Lx(chalToday()[1], chalToday()[2])); }
});
(function () {
  const wr = wordRender;
  window.wordRender = function () {
    const r = wr.apply(this, arguments), w = $('#wdWrap');
    if (w && WG.mode === 'daily' && WG.s && !w.querySelector('.g17-rr')) { const a = w.querySelector('.w-acts'), b = '<button class="link sm g17-rr" data-act="g17-rr-word" title="' + esc(Lx('Başka bir günlük kelime', 'Another daily word')) + '">🔄 ' + Lx(WG.s.done ? 'Yeni kelime' : 'Başka kelime', WG.s.done ? 'New word' : 'Another') + '</button>'; if (a) a.insertAdjacentHTML('beforeend', b); else { const st = w.querySelector('.g-stats'); st ? st.insertAdjacentHTML('beforebegin', '<div class="g17-rrw">' + b + '</div>') : w.insertAdjacentHTML('beforeend', b); } }
    return r;
  };
  const br = bkRender;
  window.bkRender = function () {
    const r = br.apply(this, arguments), w = $('#bkWrap');
    if (w && BK && BK.view === 'home' && !w.querySelector('.g17-rr')) { const st = w.querySelector('.g-stats'), b = '<div class="g17-rr"><button class="link sm" data-act="g17-rr-bk">🔄 ' + Lx('Bugünün turlarını yenile', 'New rounds for today') + '</button></div>'; st ? st.insertAdjacentHTML('beforebegin', b) : w.insertAdjacentHTML('beforeend', b); }
    return r;
  };
  // oyun ekranındaki “istatistikleri sıfırla” da o oyunun günün bulmacasını yeniler
  const gc = ACTIONS['g-clear'];
  ACTIONS['g-clear'] = async el => {
    const g = el.dataset.g, cnt = () => [...S.items.values()].filter(i => !i.deleted && String(i.key || '').startsWith(G_NS + 'st.' + g)).length, n0 = cnt();
    await Promise.resolve(gc(el));
    if (cnt() >= n0) return;
    if (/^word(tr|en)$/.test(g)) { const lang = g.slice(4), lv = el.dataset.lv || gLv(g); g17Bump('w|' + lang + '|' + lv); tdSet(w6Key(lang, 'daily', lv), null); if ($('#wdWrap') && WG.lang === lang && WG.mode === 'daily') { WG.s = wState(lang, 'daily'); wordRender(); } toast(Lx('İstatistikler sıfırlandı; günün kelimesi de yenilendi', 'Stats reset; daily word refreshed')); }
    else if (g === 'bkbi') { const lv = el.dataset.lv || gLv('bkbi'); g17Bump('bkbi|' + lv); tdSet(G_NS + 'bkbi.day.' + lv, null); if (BK && $('#bkWrap')) { BK.day = bkDay(); BK.view = 'home'; bkRender(); } toast(Lx('İstatistikler sıfırlandı; bugünün turları da yenilendi', 'Stats reset; today’s rounds refreshed')); }
  };
})();

/* ===================== Oyunlar: başka görev, bugünkü oyun süresi ===================== */
let g17PlayMs = 0;
setInterval(() => {
  const w = $('#toolBody > [id$=Wrap]'); if (document.hidden || !w || !G15_GAMEW.includes(w.id)) return;
  g17PlayMs += 30000; if (g17PlayMs < 120000) return;
  const T = Object.assign({}, tdGet(G_NS + 'time', {}) || {}), d = today(); T[d] = (T[d] || 0) + Math.round(g17PlayMs / 60000); g17PlayMs = 0;
  Object.keys(T).sort().slice(0, -60).forEach(k => delete T[k]); tdSet(G_NS + 'time', T);
}, 30000);
function g17Time() { const T = tdGet(G_NS + 'time', {}) || {}, d = today(); let w = 0; for (let i = 0; i < 7; i++) w += T[addDays(d, -i)] || 0; return [(T[d] || 0) + Math.round(g17PlayMs / 60000), w + Math.round(g17PlayMs / 60000)]; }
const fmtM = m => m < 60 ? m + Lx(' dk', ' min') : Math.floor(m / 60) + Lx(' sa ', ' h ') + (m % 60 ? m % 60 + Lx(' dk', ' min') : '');
(function () {
  const vt = viewTools;
  window.viewTools = function () {
    let h = vt.apply(this, arguments); if (S.toolsSub !== 'games') return h;
    const [td, wk] = g17Time();
    if (h.indexOf('<div class="g15-gw">') >= 0) h = h.replace('<div class="g15-gw">', '<div class="g17-time">⏱ ' + Lx('Bugün ' + fmtM(td) + ' oynadın · son 7 gün ' + fmtM(wk), 'Today ' + fmtM(td) + ' · last 7 days ' + fmtM(wk)) + '</div><div class="g15-gw">');
    return h.replace(/(<div class="card g13-chal(?! done)[\s\S]*?data-act="game-open" data-k="\w+">[^<]*<\/button>)(<\/div>)/, '$1<button class="link sm g17-chal" data-act="g17-rr-chal">' + Lx('Başka görev', 'Another') + '</button>$2');
  };
})();

/* ===================== Bugün: yarınki kendine not, günün zaman çizgisi ===================== */
const tnGet = () => tdGet('tmrNote', null);
function tnEdit() {
  const x = tnGet(), t1 = addDays(today(), 1), v = x && x.d === t1 ? x.t : '';
  openSheet(sheetHead(Lx('Yarınki kendine not', 'Note to tomorrow’s you')) + '<div class="sheet-body"><p class="muted sm" style="margin-top:0">' + Lx('Yarın sabah Bugün’ün en üstünde karşına çıkar.', 'Shows at the top of Today tomorrow morning.') + '</p><textarea class="input" id="tn17In" rows="3" maxlength="280" placeholder="' + esc(Lx('Ör. önce faturayı öde, sonra spor', 'e.g. pay the bill first')) + '">' + esc(v) + '</textarea></div><div class="sheet-foot"><button class="btn primary" data-act="tn17-save">' + tr('Kaydet') + '</button></div>');
  setTimeout(() => { const i = $('#tn17In'); if (i) i.focus(); }, 80);
}
Object.assign(ACTIONS, {
  'tn17-edit': () => tnEdit(),
  'tn17-save': () => { const t = (($('#tn17In') || {}).value || '').trim(); tdSet('tmrNote', t ? { d: addDays(today(), 1), t, from: today() } : null); closeSheet(); render(); if (t) toast('💌 ' + Lx('Yarın sabah görürsün', 'You’ll see it tomorrow')); },
  'tn17-ok': () => { const x = tnGet(); if (x) tdSet('tmrNote', Object.assign({}, x, { seen: 1 })); render(); }
});
function tlHtml() {
  const its = agDay(today(), agCfg()).filter(x => x.time); if (!its.length) return '';
  const S0 = 7 * 60, S1 = 23 * 60, pc = m => Math.max(0, Math.min(100, (m - S0) / (S1 - S0) * 100)), n = new Date(), now = n.getHours() * 60 + n.getMinutes();
  const blk = its.map(x => { const s = fzM(x.time), e = x.end ? Math.max(s + 15, fzM(x.end)) : s + (x.t === 'task' ? 30 : 60); return '<i class="tl17-b t-' + x.t + (x.done ? ' done' : '') + (e < now ? ' past' : '') + '" style="left:' + pc(s) + '%;width:' + Math.max(1.6, pc(e) - pc(s)) + '%" title="' + esc(x.time + ' ' + x.title) + '"></i>'; }).join('');
  const nx = its.find(x => fzM(x.time) >= now && !x.done);
  return '<div class="tl17"><div class="tl17-bar">' + blk + (now > S0 && now < S1 ? '<b class="tl17-now" style="left:' + pc(now) + '%"></b>' : '') + '</div><div class="tl17-l"><span>07</span><span>11</span><span>15</span><span>19</span><span>23</span></div>' + (nx ? '<div class="tl17-n">' + Lx('Sıradaki: ', 'Next: ') + '<b>' + esc(nx.time) + '</b> <span class="u">' + esc(nx.title) + '</span></div>' : '') + '</div>';
}
(function () {
  const vt = viewToday;
  window.viewToday = function () {
    let h = vt.apply(this, arguments); const x = tnGet(), hr = new Date().getHours();
    const note = x && x.d === today() && !x.seen ? '<section class="tn17"><span>💌</span><div><small>' + Lx('Dünkü notun', 'From yesterday') + '</small><p class="u">' + esc(x.t) + '</p></div><button class="btn sm-btn" data-act="tn17-ok">' + Lx('Tamam', 'OK') + '</button></section>' : '';
    const ask18 = hr >= 18 && !(x && x.d === addDays(today(), 1)) ? '<button class="link sm tn17-ask" data-act="tn17-edit">💌 ' + Lx('Yarınki kendine not bırak', 'Leave a note for tomorrow') + '</button>' : '';
    const k = h.indexOf('<div class="t4-head"'); if (k < 0) return note + h + ask18;
    h = h.slice(0, k) + tlHtml() + h.slice(k);
    const w = h.indexOf('<section class="wg16') >= 0 ? h.indexOf('<section class="wg16') : h.indexOf('<button class="wg16-empty'); if (note) h = w >= 0 ? h.slice(0, w) + note + h.slice(w) : note + h;
    return h + ask18;
  };
})();
QA16.today.splice(2, 0, ['tmr', '💌', 'Yarına not', () => tnEdit()]);

/* ===================== Ajanda: çakışma uyarısı, kopyasını yarına ekle ===================== */
let ov17 = { k: '', m: {} };
function ov17Day(d) {
  const key = d + '|' + S.items.size + '|' + Math.floor(Date.now() / 3000); if (ov17.k === key) return ov17.m;
  const its = agDay(d, agCfg()).filter(x => x.time && !x.done).map(x => { const s = fzM(x.time); return { id: x.id || x.gid, s, e: x.end ? Math.max(s + 15, fzM(x.end)) : s + (x.t === 'task' ? 30 : 60) }; }), m = {};
  its.forEach(a => its.forEach(b => { if (a !== b && a.s < b.e && b.s < a.e) m[a.id] = 1; }));
  ov17 = { k: key, m }; return m;
}
(function () {
  const ar = agRow;
  window.agRow = function (x) { let h = ar.apply(this, arguments); if (x && x.time && !x.done && x.d && ov17Day(x.d)[x.id || x.gid]) h = h.replace('<span class="ag-meta">', '<span class="ag-meta"><span class="ov17" title="' + esc(Lx('Aynı saatte başka bir şey var', 'Overlaps with another item')) + '">⚠ ' + Lx('çakışıyor', 'overlap') + '</span> '); return h; };
  const gm = g9Menu;
  window.g9Menu = function () {
    const r = gm.apply(this, arguments), p = $('#g9Pop'), m = p && p.querySelector('[data-act="g9-more"]'), it = ACT && ACT.t === 'task' ? S.items.get(ACT.id) : null;
    if (m && it) { m.insertAdjacentHTML('beforebegin', '<button class="g9-pb" data-act="cp17-task">' + icon('plus', 'sm') + '<span>' + Lx('Kopyasını yarına ekle', 'Copy to tomorrow') + '</span></button>'); const b = p.getBoundingClientRect(); if (b.bottom > innerHeight - 12) p.style.top = Math.max(12, innerHeight - b.height - 12) + 'px'; }
    return r;
  };
})();
ACTIONS['cp17-task'] = async () => {
  const a = ACT, it = a && S.items.get(a.id); g9Close(); if (!it) return;
  const c = { id: uid(), type: 'task', title: it.title, notes: it.notes || '', due: addDays(today(), 1), time: it.time || null, priority: it.priority || 0, repeat: 'none', rec: null, tags: (it.tags || []).slice(), remind: (it.remind || []).slice(), done: false };
  await save(c); Cal.upsertTask(c); toast(Lx('Kopyası yarına eklendi', 'Copied to tomorrow'), { label: tr('Geri al'), fn: async () => { c.deleted = true; await save(c); Cal.upsertTask(c); } });
};

/* ===================== Ufuk: günün 3 güzel şeyi, bir dakikalık nefes ===================== */
PEN_SEC.good = ['Günün 3 güzel şeyi', '3 good things']; PEN_SEC.breath = ['Bir dakika nefes', 'One-minute breath'];
PEN_DEF.splice(Math.max(0, PEN_DEF.indexOf('mine') + 1), 0, 'good'); PEN_DEF.splice(Math.max(0, PEN_DEF.indexOf('act') + 1), 0, 'breath');
(function () { const po = penOrder; window.penOrder = function () { let o = po.apply(this, arguments); const saved = penCfg().order || []; [['good', 'mine'], ['breath', 'act']].forEach(([k, after]) => { if (saved.includes(k) || !o.includes(after)) return; o = o.filter(x => x !== k); o.splice(o.indexOf(after) + 1, 0, k); }); return o; }; })();
const goodGet = d => { const v = tdGet('pen.good.' + d, null); return Array.isArray(v) ? v : ['', '', '']; };
PEN_VIEW.good = function () {
  const g = goodGet(today()); let st = 0, d = today(); if (!goodGet(d).some(Boolean)) d = addDays(d, -1); while (goodGet(d).some(Boolean) && st < 400) { st++; d = addDays(d, -1); }
  return '<section class="card pen-c good">' + penHead('good', st ? '<span class="muted sm">🔥 ' + Lx(st + ' gün', st + ' days') + '</span>' : '') + '<p class="muted sm" style="margin:0 0 6px">' + Lx('Bugün iyi giden, küçük de olsa üç şey.', 'Three things that went well today, however small.') + '</p>' +
    [0, 1, 2].map(i => '<input class="input gd17" data-i="' + i + '" maxlength="120" placeholder="' + (i + 1) + '." value="' + esc(g[i] || '') + '" autocomplete="off" enterkeyhint="next">').join('') + '</section>';
};
document.addEventListener('change', e => { if (!e.target.classList || !e.target.classList.contains('gd17')) return; const g = goodGet(today()).slice(); g[+e.target.dataset.i] = e.target.value.trim(); tdSet('pen.good.' + today(), g); });
let br17 = null;
PEN_VIEW.breath = function () {
  return '<section class="card pen-c breath">' + penHead('breath') + '<div class="br17"><div class="br17-c' + (br17 ? ' on' : '') + '" id="br17C"><span id="br17T">' + (br17 ? '' : Lx('Hazır', 'Ready')) + '</span></div><div><p class="muted sm" style="margin:0 0 8px">' + Lx('Kutu nefesi: 4 saniye al, 4 tut, 4 ver, 4 bekle. Dört tur, bir dakika.', 'Box breathing: in 4, hold 4, out 4, hold 4. Four rounds.') + '</p><button class="btn sm-btn" data-act="br17-go">' + (br17 ? Lx('Durdur', 'Stop') : Lx('Başla', 'Start')) + '</button></div></div></section>';
};
function br17Stop() { if (br17) clearInterval(br17.iv); br17 = null; const c = $('#br17C'), t = $('#br17T'); if (c) { c.className = 'br17-c'; } if (t) t.textContent = Lx('Hazır', 'Ready'); const b = $('[data-act="br17-go"]'); if (b) b.textContent = Lx('Başla', 'Start'); }
ACTIONS['br17-go'] = el => {
  if (br17) return br17Stop();
  const PH = [[Lx('Al', 'In'), 'in'], [Lx('Tut', 'Hold'), 'hold'], [Lx('Ver', 'Out'), 'out'], [Lx('Bekle', 'Wait'), 'wait']]; let s = 0;
  const step = () => { const c = $('#br17C'), t = $('#br17T'); if (!c || s >= 64) { br17Stop(); if (s >= 64) toast('🌿 ' + Lx('Bir dakika tamam', 'One minute done')); return; } const ph = PH[Math.floor(s / 4) % 4]; c.className = 'br17-c on ' + ph[1]; t.textContent = ph[0] + ' ' + (4 - s % 4); s++; };
  br17 = { iv: setInterval(step, 1000) }; el.textContent = Lx('Durdur', 'Stop'); step();
};

/* ===================== Bilgi: notu çoğalt, liste maddelerini göreve çevir ===================== */
(function () {
  const on = openNote;
  window.openNote = function (n) {
    const r = on.apply(this, arguments), m = $('#noteMore'), E = S.noteEd;
    if (m && E && !m.querySelector('[data-act="nd17-dup"]')) {
      let h = '<button class="btn sm-btn" data-act="nd17-dup">⧉ <span>' + Lx('Çoğalt', 'Duplicate') + '</span></button>';
      if (E.d.kind === 'list' && (E.d.items || []).some(i => !i.done && (i.t || '').trim())) h += '<button class="btn sm-btn" data-act="nd17-tasks">☑️ <span>' + Lx('Maddeleri göreve çevir', 'Items to tasks') + '</span></button>';
      m.insertAdjacentHTML('beforeend', h);
    }
    return r;
  };
})();
Object.assign(ACTIONS, {
  'nd17-dup': async () => {
    const E = S.noteEd; if (!E) return; const d = E.d; if (typeof noteSave === 'function') await noteSave();
    const c = JSON.parse(JSON.stringify(strip(d))); Object.assign(c, { id: uid(), title: (d.title || noteTitle(d)) + Lx(' (kopya)', ' (copy)'), pinned: false, archived: false, created: 0, updated: 0 }); delete c.created;
    if (Array.isArray(c.items)) c.items = c.items.map(i => Object.assign({}, i, { id: uid() }));
    await save(c, { silent: true }); closeSheet(); setTimeout(() => openNote(S.items.get(c.id)), 120); toast(Lx('Not çoğaltıldı', 'Note duplicated'));
  },
  'nd17-tasks': async () => {
    const E = S.noteEd; if (!E) return; const its = (E.d.items || []).filter(i => !i.done && (i.t || '').trim()); if (!its.length) return;
    if (!ask(Lx(its.length + ' madde tarihsiz görev olarak eklensin mi? Not olduğu gibi kalır.', 'Add ' + its.length + ' items as tasks?'))) return;
    const made = []; for (const i of its) { const t = { id: uid(), type: 'task', title: i.t.trim(), notes: '📝 ' + noteTitle(E.d), due: null, time: null, priority: 0, repeat: 'none', tags: [], done: false }; await save(t, { silent: true }); made.push(t); }
    render(); toast(Lx(made.length + ' görev eklendi', made.length + ' tasks added'), { label: tr('Geri al'), fn: async () => { for (const t of made) { t.deleted = true; await save(t, { silent: true }); } render(); } });
  }
});

/* ===================== Posta: önemli gönderenler, sessize al ===================== */
const gm17 = () => Object.assign({ vip: [], mute: [] }, settings().gm17 || {});
const gm17Addr = m => lower(((m && m.from) || {}).email || '');
async function gm17Tg(kind, addr) { const st = settings(), g = gm17(); const L = g[kind].includes(addr) ? g[kind].filter(x => x !== addr) : g[kind].concat(addr); st.gm17 = Object.assign({}, g, { [kind]: L }); if (kind === 'vip' && L.includes(addr)) st.gm17.mute = st.gm17.mute.filter(x => x !== addr); if (kind === 'mute' && L.includes(addr)) st.gm17.vip = st.gm17.vip.filter(x => x !== addr); await save(st, { silent: true }); return L.includes(addr); }
(function () {
  if (typeof viewInbox !== 'function') return;
  const vi = viewInbox;
  window.viewInbox = function () {
    const all = Mail.msgs || []; if (!Mail.on() || !all.length) return vi.apply(this, arguments);
    const g = gm17(), muted = all.filter(m => g.mute.includes(gm17Addr(m))), vip = all.filter(m => g.vip.includes(gm17Addr(m))), fv = S.gm16f === 'vip';
    let list0 = S.gm17show ? all : all.filter(m => !g.mute.includes(gm17Addr(m))); if (fv) list0 = vip;
    let h; const f0 = S.gm16f; if (fv) S.gm16f = ''; Mail.msgs = list0;
    try { h = vi.apply(this, arguments); } finally { Mail.msgs = all; S.gm16f = f0; }
    if (g.vip.length) { const chip = '<button class="chip sm ' + (fv ? 'on' : '') + '" data-act="gm16-f" data-k="vip">⭐ ' + Lx('Önemliler', 'VIP') + ' · ' + vip.length + '</button>'; h = h.replace('<div class="chips gm16f">', '<div class="chips gm16f">' + chip); if (fv) h = h.replace(/class="chip sm on" data-act="gm16-f" data-k=""/, 'class="chip sm" data-act="gm16-f" data-k=""'); }
    if (muted.length && !fv) h += '<button class="link sm gm17-m" data-act="gm17-show">🔕 ' + (S.gm17show ? Lx('Sessizdekileri gizle', 'Hide muted') : Lx(muted.length + ' sessize alınmış mail gizlendi · göster', muted.length + ' muted hidden · show')) + '</button>';
    return h;
  };
  const om = openMail;
  window.openMail = async function (id) {
    const r = om.apply(this, arguments), box = $('#sheetRoot .mail-acts'), m = gmFind(id), a = gm17Addr(m);
    if (box && a && !box.querySelector('[data-act="gm17-vip"]')) { const g = gm17(); box.insertAdjacentHTML('beforeend', '<button class="mact" data-act="gm17-vip" data-a="' + esc(a) + '">' + (g.vip.includes(a) ? '★' : '☆') + '<span>' + Lx('Önemli', 'VIP') + '</span></button><button class="mact" data-act="gm17-mute" data-a="' + esc(a) + '">' + (g.mute.includes(a) ? '🔔' : '🔕') + '<span>' + (g.mute.includes(a) ? Lx('Sesi aç', 'Unmute') : Lx('Sessize al', 'Mute')) + '</span></button>'); }
    return r;
  };
})();
Object.assign(ACTIONS, {
  'gm17-vip': async el => { const on = await gm17Tg('vip', el.dataset.a); el.firstChild.textContent = on ? '★' : '☆'; toast(on ? Lx('Önemli gönderenlere eklendi: ', 'Added to VIP: ') + el.dataset.a : Lx('Önemlilerden çıkarıldı', 'Removed from VIP')); },
  'gm17-mute': async el => { const on = await gm17Tg('mute', el.dataset.a); toast(on ? Lx('Sessize alındı; bu gönderenin mailleri listede gizlenir', 'Muted: hidden from the list') : Lx('Sesi açıldı', 'Unmuted')); closeSheet(); },
  'gm17-show': () => { S.gm17show = !S.gm17show; render(); }
});
QA16.mail.splice(2, 0, ['vip', '⭐', 'Önemliler', () => { S.gm16f = S.gm16f === 'vip' ? '' : 'vip'; S.mailSub = 'inbox'; render(); }, () => gm17().vip.length > 0]);

/* ===================== Araçlar: hızlı hesap geçmişi, sonucu nota ekle ===================== */
const qcH = () => tdGet('qcHist', []) || [];
function qcHPush(q, r) { const L = qcH().filter(x => x.q !== q); L.unshift({ q, r }); tdSet('qcHist', L.slice(0, 8)); qcHDraw(); }
function qcHDraw() { const b = $('#qc17H'); if (!b) return; const L = qcH(); b.innerHTML = L.map((x, i) => '<button class="chip sm" data-act="qc17-use" data-i="' + i + '"><span class="u">' + esc(x.q) + '</span> = <b>' + esc(x.r) + '</b></button>').join('') + (L.length ? '<button class="link sm" data-act="qc17-clear">' + Lx('Temizle', 'Clear') + '</button>' : ''); b.hidden = !L.length; }
(function () {
  const vt = viewTools;
  window.viewTools = function () { const h = vt.apply(this, arguments); if (S.toolsSub === 'games' || h.indexOf('<div class="qc16">') < 0) return h; setTimeout(qcHDraw, 0); return h.replace(/(<div class="qc16">[\s\S]*?<div id="qc16Out" class="qc16-o" hidden><\/div>)/, '$1<div id="qc17H" class="chips qc17-h" hidden></div>'); };
})();
let qc17T = 0;
document.addEventListener('input', e => {
  if (e.target.id !== 'qc16In') return; const o = $('#qc16Out'), q = e.target.value.trim(), r = qc16Calc(q);
  if (o && r) o.insertAdjacentHTML('beforeend', '<button class="link sm" data-act="qc17-note">📝 ' + Lx('Nota ekle', 'To note') + '</button>');
  clearTimeout(qc17T); if (r) qc17T = setTimeout(() => qcHPush(q, r), 2500);
});
Object.assign(ACTIONS, {
  'qc17-use': el => { const x = qcH()[+el.dataset.i], i = $('#qc16In'); if (!x || !i) return; i.value = x.q; i.dispatchEvent(new Event('input', { bubbles: true })); i.focus(); },
  'qc17-clear': () => { tdSet('qcHist', []); qcHDraw(); },
  'qc17-note': async () => {
    const q = (($('#qc16In') || {}).value || '').trim(), r = qc16Calc(q); if (!r) return; qcHPush(q, r);
    const title = Lx('Hesaplar', 'Calculations'); let n = list('note').find(x => x.kind !== 'ink' && x.kind !== 'list' && x.title === title);
    const line = fmtShort(today()) + ' · ' + q + ' = ' + r;
    if (n) { n.body = (n.body ? n.body.replace(/\s+$/, '') + '\n' : '') + line; await save(n, { silent: true }); } else { n = { id: uid(), type: 'note', kind: 'text', title, body: line, tags: [], pinned: false }; await save(n, { silent: true }); }
    toast('📝 ' + Lx('“' + title + '” notuna eklendi', 'Added to “' + title + '”'), { label: Lx('Aç', 'Open'), fn: () => openNote(S.items.get(n.id)) });
  }
});

/* ===================== Menü: son baktıkların, yaklaşan hatırlatmalar ===================== */
const rc17 = () => tdGet('recent', []) || [];
function rc17Push(t, id) { if (!id) return; const L = rc17().filter(x => x.id !== id); L.unshift({ t, id, at: Date.now() }); tdSet('recent', L.slice(0, 8)); }
(function () {
  const on = openNote; window.openNote = function (n) { const r = on.apply(this, arguments); if (n && n.id) rc17Push('note', n.id); return r; };
  const oa = openAct; window.openAct = function (t, id) { const r = oa.apply(this, arguments); if ((t === 'task' || t === 'routine' || t === 'event') && id) rc17Push(t, id); return r; };
  const vm = viewMenu;
  window.viewMenu = function () {
    const h = vm.apply(this, arguments), ic = { note: '📝', task: '☑️', routine: '🔁', event: '📅' };
    const rec = rc17().map(x => ({ x, it: S.items.get(x.id) })).filter(o => o.it && !o.it.deleted).slice(0, 5);
    const rcH = rec.length ? '<div class="set-sub">' + Lx('Son baktıkların', 'Recently viewed') + '</div><div class="card rc17">' + rec.map(o => '<button class="rc17-r" data-act="rc17-open" data-t="' + o.x.t + '" data-id="' + o.x.id + '"><i>' + ic[o.x.t] + '</i><span class="u">' + esc(o.x.t === 'note' ? noteTitle(o.it) : o.it.title || '') + '</span><small>' + esc(relDay(ymd(new Date(o.x.at)))) + '</small></button>').join('') + '</div>' : '';
    const now = Date.now(), lim = now + 36 * 3600000, rem = [];
    for (let i = 0; i < 2; i++) { const d = addDays(today(), i); agDay(d, agCfg()).forEach(x => { if (!x.time || x.done) return; const it = x.id ? S.items.get(x.id) : null, R = it && Array.isArray(it.remind) ? it.remind : []; const at = parseYmd(d); at.setHours(+x.time.slice(0, 2), +x.time.slice(3, 5), 0, 0); R.forEach(m => { const t = at.getTime() - m * 60000; if (t > now && t < lim) rem.push({ t, x, m }); }); }); }
    rem.sort((a, b) => a.t - b.t);
    const rmH = rem.length ? '<div class="set-sub">' + Lx('Yaklaşan hatırlatmalar', 'Upcoming reminders') + '</div><div class="card rm17">' + rem.slice(0, 5).map(o => { const d = new Date(o.t); return '<div class="rm17-r"><b>' + pad(d.getHours()) + ':' + pad(d.getMinutes()) + '</b><span class="u">' + esc(o.x.title) + '</span><small>' + esc((ymd(d) === today() ? Lx('bugün', 'today') : Lx('yarın', 'tomorrow')) + (o.m ? ' · ' + remText(o.m) + Lx(' önce', ' before') : '')) + '</small></div>'; }).join('') + '</div>' : '';
    if (!rcH && !rmH) return h;
    const k = h.indexOf('<div class="card mn15-tip"'); return k < 0 ? h + rcH + rmH : h.slice(0, k) + rcH + rmH + h.slice(k);
  };
})();
ACTIONS['rc17-open'] = el => { const it = S.items.get(el.dataset.id); if (!it) return; if (el.dataset.t === 'note') openNote(it); else openAct(el.dataset.t, it.id, '', ''); };

/* ===================== Ayarlar: bildirim testi, sessiz mod ===================== */
async function nt17Test() {
  if (!('Notification' in window)) return toast(Lx('Bu tarayıcı bildirim desteklemiyor', 'Notifications not supported'));
  let p = Notification.permission; if (p === 'default') p = await Notification.requestPermission();
  if (p !== 'granted') return toast(Lx('Bildirim izni kapalı. Telefonun ayarlarından PUSULA’ya bildirim izni ver.', 'Notification permission is off.'), null, 7000);
  const o = { body: Lx('Bildirimler çalışıyor ✓ ', 'Notifications work ✓ ') + new Date().toLocaleTimeString(TR, { hour: '2-digit', minute: '2-digit' }), icon: 'icons/icon-192.png', badge: 'icons/icon-192.png', tag: 'pusula-test' };
  try { const reg = navigator.serviceWorker && await navigator.serviceWorker.getRegistration(); if (reg) await reg.showNotification('PUSULA', o); else new Notification('PUSULA', o); toast(Lx('Test bildirimi gönderildi', 'Test notification sent')); }
  catch (e) { toast(Lx('Bildirim gösterilemedi: ', 'Could not show: ') + (e.message || e)); }
}
(function () {
  const b = beep; window.beep = function () { if (settings().mute) return; return b.apply(this, arguments); };
  if (navigator.vibrate) { const v = navigator.vibrate.bind(navigator); try { navigator.vibrate = p => settings().mute ? false : v(p); } catch (e) { /* salt okunur */ } }
  const vs = viewSettings;
  window.viewSettings = function () {
    const h = vs.apply(this, arguments); if (S.tab !== 'settings' || (S.setQ || '').trim().length >= 2 || lsGet('pusula.setSub', 'look') !== 'use') return h;
    const st = settings(), perm = 'Notification' in window ? Notification.permission : 'none';
    const row = '<div class="set-sub">' + Lx('Bildirim ve ses', 'Notifications & sound') + '</div>' +
      '<div class="set-row click" data-act="nt17-test">' + icon('bell') + '<div class="grow"><div>' + Lx('Bildirimi dene', 'Test a notification') + '</div><div class="sub">' + (perm === 'granted' ? Lx('İzin var', 'Allowed') : perm === 'denied' ? Lx('İzin kapalı: telefonun ayarlarından açılmalı', 'Blocked in phone settings') : Lx('Henüz izin istenmedi', 'Not asked yet')) + '</div></div></div>' +
      '<div class="set-row"><div class="grow"><div>' + Lx('Sessiz mod', 'Silent mode') + '</div><div class="sub">' + Lx('Oyun ve sayaç sesleri ile titreşim kapanır; bildirimler gelmeye devam eder', 'Game and timer sounds and vibration off; notifications still come') + '</div></div><button class="switch ' + (st.mute ? 'on' : '') + '" data-act="st17-mute" aria-label="Aç/kapat"></button></div>';
    const k = h.lastIndexOf('</div>'); return h.slice(0, k) + row + h.slice(k);
  };
})();
Object.assign(ACTIONS, {
  'nt17-test': () => nt17Test(),
  'st17-mute': async el => { const st = settings(); st.mute = !st.mute; await save(st, { silent: true }); el.classList.toggle('on', st.mute); toast(st.mute ? Lx('Sessiz mod açık', 'Silent mode on') : Lx('Sesler açık', 'Sounds on')); }
});
QA16.settings.splice(2, 0, ['ntest', '🔔', 'Bildirimi dene', () => nt17Test()]);

/* ===================== yeni renkler ===================== */
const P17 = (tr, en, d, da, l, la) => ({ tr, en, dark: [d, da], light: [l, la] });
Object.assign(PAL5, {
  cini: P17('Çini', 'Iznik', ['#0A1020', '#111A2E', '#18233C', '#EAF0FB', '#9DAAC6', '#66728E', '#22304D'], ['#5B9BFF', '#06112A'], ['#F2F6FC', '#FFFFFF', '#E6EEF8', '#0E1A2E', '#4F5D78', '#8592AA', '#D5E0EF'], ['#1F5BD8', '#FFFFFF']),
  adacayi: P17('Adaçayı', 'Sage', ['#0E1210', '#151B17', '#1C241F', '#EAF1EC', '#A1B2A7', '#6C7D72', '#26312A'], ['#8FD3A1', '#0B1A10'], ['#F3F6F2', '#FFFFFF', '#E8EEE7', '#141B16', '#55645A', '#8A988E', '#D6E0D6'], ['#3E7D53', '#FFFFFF']),
  gulkurusu: P17('Gül kurusu', 'Dusty rose', ['#151012', '#1E1719', '#281F22', '#F6ECEE', '#BFA9AE', '#88747A', '#34292D'], ['#F08BA0', '#2A0C14'], ['#FAF4F5', '#FFFFFF', '#F2E8EA', '#20161A', '#6B575D', '#9C878D', '#E8D9DC'], ['#B4475F', '#FFFFFF']),
  safran: P17('Safran', 'Saffron', ['#14110A', '#1C1810', '#252017', '#F5EFE2', '#B8AD96', '#837962', '#312A1E'], ['#F2B33D', '#221603'], ['#FAF6EC', '#FFFFFF', '#F1EBDD', '#1E190F', '#675D48', '#988E78', '#E4DBC6'], ['#A86A0A', '#FFFFFF']),
  buz: P17('Buz', 'Ice', ['#0B1114', '#11191D', '#172227', '#E8F3F6', '#9BB2BA', '#667C84', '#1F2D33'], ['#67D4EE', '#04191F'], ['#F1F7F9', '#FFFFFF', '#E5EFF3', '#0F1C21', '#4E6369', '#8399A0', '#D3E2E7'], ['#0E7490', '#FFFFFF']),
  kiremit: P17('Kiremit', 'Terracotta', ['#140E0B', '#1D1511', '#271D18', '#F6ECE6', '#BCA79C', '#86726A', '#342721'], ['#E8835A', '#220C04'], ['#FAF3EF', '#FFFFFF', '#F2E7E0', '#1F1611', '#6B5850', '#9C8880', '#E7D7CD'], ['#B4512A', '#FFFFFF']),
  murdum: P17('Mürdüm', 'Plum', ['#120E16', '#1A1520', '#231C2B', '#F1EBF6', '#AFA3BE', '#7A6F89', '#2E2638'], ['#C49BFF', '#170A2A'], ['#F7F4FA', '#FFFFFF', '#EEE8F4', '#1A1421', '#5F5470', '#928AA2', '#E0D8EA'], ['#7442C8', '#FFFFFF'])
});
const NEW57 = ['cini', 'adacayi', 'gulkurusu', 'safran', 'buz', 'kiremit', 'murdum'];
NEW57.forEach(id => { THEMES[id] = { tr: PAL5[id].tr, en: PAL5[id].en, light: { a: PAL5[id].light[1] }, dark: { a: PAL5[id].dark[1] } }; });
PAL5_ORDER.splice(PAL5_ORDER.indexOf('acilis') + 1, 0, ...NEW57);
ACILIS_POOL.splice(0, ACILIS_POOL.length, ...NEW57, 'gece', 'okyanus', 'mercan', 'ametist', 'zumrut');
Object.assign(G14_COL, { mines: '#FF6B6B', sudoku: '#5B9BFF', wordtr: '#3DD68C', worden: '#22C3B5', bkbi: '#F2B33D', nono: '#B08CFF', hunt: '#FF8F5A', code: '#F06BB5' });
if (!NEW57.includes(ACILIS)) acilisPick(); // açılış rengi yeni paletlerden gelsin

/* ===================== Bu sürümde yeni ===================== */
HIST.unshift(['5.8', 'Günün bulmacaları sıfırlamada ve istenince yenileniyor (Başka günlük kelime, BKBİ turlarını yenile, Başka görev); oyun süresi; yarınki kendine not, günün zaman çizgisi; çakışma uyarısı, kopyasını yarına ekle; günün 3 güzel şeyi, bir dakika nefes; notu çoğalt, maddeleri göreve çevir; önemli gönderenler, sessize al; hızlı hesap geçmişi, nota ekle; son baktıkların, yaklaşan hatırlatmalar; bildirimi dene, sessiz mod; 7 yeni renk.']);
NEW54.splice(0, NEW54.length,
  ['🔄', 'Oyunlar', 'Günlük kelimede “Başka bir günlük kelime”, BKBİ’de “Bugünün turlarını yenile”, salonda “Başka görev”. İstatistikleri sıfırlayınca da o oyunun bulmacası değişiyor. Salonda bugünkü oyun süren yazıyor.'],
  ['🎨', 'Yeni renkler', 'Çini, Adaçayı, Gül kurusu, Safran, Buz, Kiremit, Mürdüm. “Her açılışta yeni” artık bunlardan seçiyor.'],
  ['🌅', 'Bugün', 'Akşam “Yarınki kendine not”, sabah en üstte. Saatli işlerin için günün zaman çizgisi.'],
  ['📅', 'Ajanda', 'Aynı saate denk gelen işlerde ⚠ çakışıyor uyarısı. Uzun bas › “Kopyasını yarına ekle”.'],
  ['🔭', 'Ufuk', 'Günün 3 güzel şeyi (seriyle) ve bir dakikalık kutu nefesi.'],
  ['📝', 'Bilgi', 'Not menüsünde “Çoğalt” ve liste notlarında “Maddeleri göreve çevir”.'],
  ['✉️', 'Posta', 'Maili okurken ☆ Önemli ve 🔕 Sessize al. Önemliler süzgeci; sessizdekiler listede gizli.'],
  ['🧮', 'Araçlar', 'Hızlı hesap geçmişi ve sonucu “Hesaplar” notuna ekleme.'],
  ['☰', 'Menü', 'Son baktıkların ve 36 saat içindeki hatırlatmalar.'],
  ['⚙️', 'Ayarlar', 'Kullanım › Bildirimi dene ve Sessiz mod.']);
