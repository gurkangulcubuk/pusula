/* PUSULA 8.0 — beş sayfa, Hayatım (Ufuk içinde), projeler, beklediklerim, önemli tarihler, sabah ve akşam akışı, pazar değerlendirmesi */

Object.assign(ICONS, {
  me30: '<circle cx="12" cy="12" r="8.5"/><path d="M12 7.2v4.8l3.2 2"/><path d="M12 3.5v0M20.500 12v0"/>',
  life30: '<path d="M12 20s-7.500-4.600-7.500-10A4.300 4.300 0 0 1 12 7.300 4.300 4.300 0 0 1 19.500 10c0 5.400-7.500 10-7.500 10z"/><path d="M7.500 12.500h2.300l1.400-2.600 2 4.200 1.300-1.600h2"/>',
  dumb30: '<path d="M3.500 12h17M6.500 7.500v9M9 9.500v5M17.500 7.500v9M15 9.500v5"/>',
  purse30: '<path d="M4 7.500A2.500 2.500 0 0 1 6.500 5H17v3"/><rect x="4" y="8" width="16" height="11.500" rx="2.500"/><path d="M15.500 13.800h1.500"/>',
  sun30: '<circle cx="12" cy="12" r="3.800"/><path d="M12 3.500v2M12 18.500v2M3.500 12h2M18.500 12h2M6 6l1.400 1.400M16.600 16.600L18 18M6 18l1.400-1.400M16.600 7.400L18 6"/>',
  cake30: '<path d="M4.500 20h15v-7a2 2 0 0 0-2-2h-11a2 2 0 0 0-2 2zM12 11V7.500M12 4.500v0M4.500 15.500c2.500 1.600 5 1.600 7.500 0s5-1.600 7.500 0"/>',
  bed30: '<path d="M3.500 19V6M3.500 16h17v3M20.500 16v-3a3 3 0 0 0-3-3H11v6M7.300 12.500a1.700 1.700 0 1 0 0-3.400 1.700 1.700 0 0 0 0 3.400z"/>',
  scale30: '<rect x="4" y="4" width="16" height="16" rx="3.500"/><path d="M8 9.500a5.500 5.500 0 0 1 8 0l-2 2.500h-4zM12 11.800V9"/>'
});
NAV_IC.pencere = 'life30';

/* ===================== ortak: gün farkı, form ===================== */
const dl30 = d => daysBetween(today(), d);
const dt30 = d => { const n = dl30(d); return n === 0 ? Lx('bugün', 'today') : n === 1 ? Lx('yarın', 'tomorrow') : n > 1 ? Lx(n + ' gün', n + ' days') : Lx(-n + ' gün geçti', -n + ' days ago'); };
const fd30 = d => parseYmd(d).toLocaleDateString(TR, d.slice(0, 4) === today().slice(0, 4) ? { day: 'numeric', month: 'long', weekday: 'long' } : { day: 'numeric', month: 'long', year: 'numeric' });
const nm30 = s => String(s || '').trim();
let F30 = null;
/* alan: { k, l, t: text|num|date|time|area|seg|days|sw, o, ph, h } */
function form30(o) { F30 = o; form30Draw(); if (o.focus) setTimeout(() => { const i = $('#sheetRoot .fm30 [data-f30="' + o.focus + '"]'); if (i) i.focus(); }, 90); }
function form30Draw() {
  const o = F30, v = o.v, fld = f => {
    const id = 'f30_' + f.k, lb = '<label for="' + id + '">' + esc(f.l) + '</label>', at = ' id="' + id + '" data-f30="' + f.k + '"'; let b;
    if (f.t === 'seg') return '<div class="fm-f"><span class="fm-l">' + esc(f.l) + '</span><div class="fm-s' + (f.o.length > 6 ? ' nw' : f.o.length === 5 && f.o.reduce((a, x) => a + String(x[1]).length, 0) > 28 ? ' w3' : '') + '">' + f.o.map(x => '<button type="button" class="' + (String(v[f.k]) === String(x[0]) ? 'on' : '') + '" data-act="f30-s" data-k="' + f.k + '" data-v="' + esc(x[0]) + '">' + esc(x[1]) + '</button>').join('') + '</div>' + (f.h ? '<small>' + esc(f.h) + '</small>' : '') + '</div>';
    if (f.t === 'days') return '<div class="fm-f"><span class="fm-l">' + esc(f.l) + '</span><div class="fm-s d7">' + DAYS.map((x, i) => '<button type="button" class="' + ((v[f.k] || []).includes(i) ? 'on' : '') + '" data-act="f30-d" data-k="' + f.k + '" data-v="' + i + '">' + x + '</button>').join('') + '</div>' + (f.h ? '<small>' + esc(f.h) + '</small>' : '') + '</div>';
    if (f.t === 'sw') return '<div class="fm-f sw"><span class="fm-l">' + esc(f.l) + (f.h ? '<small>' + esc(f.h) + '</small>' : '') + '</span><button type="button" class="switch ' + (v[f.k] ? 'on' : '') + '" data-act="f30-w" data-k="' + f.k + '" aria-label="' + esc(f.l) + '"></button></div>';
    if (f.t === 'area') b = '<textarea class="input" rows="3"' + at + ' placeholder="' + esc(f.ph || '') + '">' + esc(v[f.k] || '') + '</textarea>';
    else b = '<input class="input" type="' + (f.t === 'date' ? 'date' : f.t === 'time' ? 'time' : f.t === 'month' ? 'month' : 'text') + '"' + (f.t === 'num' ? ' inputmode="decimal" data-num="1"' : '') + at + ' value="' + esc(f.t === 'num' ? (v[f.k] == null || v[f.k] === '' ? '' : numIn(v[f.k])) : v[f.k] || '') + '" placeholder="' + esc(f.ph || '') + '" autocomplete="off" enterkeyhint="done">';
    return '<div class="fm-f' + (f.half ? ' h' : '') + '">' + lb + b + (f.h ? '<small>' + esc(f.h) + '</small>' : '') + '</div>';
  };
  const sc = $('#sheetRoot.open .fm30'), y = sc ? sc.scrollTop : 0;
  openSheet(sheetHead(esc(o.title)) + '<div class="sheet-body fm30">' + (o.top || '') + o.fields(v).filter(Boolean).map(fld).join('') + (o.extra ? o.extra(v) : '') + '</div><div class="sheet-foot">' + (o.del ? '<button class="btn danger-ghost" data-act="f30-x">' + icon('trash') + ' ' + Lx('Sil', 'Delete') + '</button>' : '') + '<button class="btn primary" data-act="f30-ok">' + (o.ok || Lx('Kaydet', 'Save')) + '</button></div>');
  const n = $('#sheetRoot .fm30'); if (n && y) n.scrollTop = y;
}
document.addEventListener('input', e => { const k = e.target.dataset && e.target.dataset.f30; if (!k || !F30) return; F30.v[k] = e.target.dataset.num ? (nm30(e.target.value) === '' ? null : numTR(e.target.value)) : e.target.value; });
document.addEventListener('focusout', e => { if (e.target.dataset && e.target.dataset.f30 && e.target.dataset.num && F30) { const n = F30.v[e.target.dataset.f30]; if (n != null && !isNaN(n)) e.target.value = numIn(n); } });
document.addEventListener('keydown', e => { if (e.key === 'Enter' && e.target.dataset && e.target.dataset.f30 && e.target.tagName === 'INPUT') { e.preventDefault(); ACTIONS['f30-ok'](); } });
let f30Busy = 0;
Object.assign(ACTIONS, {
  'f30-s': el => { if (!F30) return; const x = el.dataset.v; F30.v[el.dataset.k] = /^-?\d+$/.test(x) ? +x : x; if (F30.on) F30.on(el.dataset.k, F30.v); form30Draw(); },
  'f30-d': el => { if (!F30) return; const k = el.dataset.k, i = +el.dataset.v, L = (F30.v[k] || []).slice(), j = L.indexOf(i); if (j >= 0) L.splice(j, 1); else L.push(i); F30.v[k] = L.sort(); form30Draw(); },
  'f30-w': el => { if (!F30) return; F30.v[el.dataset.k] = !F30.v[el.dataset.k]; form30Draw(); },
  'f30-ok': async () => { const o = F30; if (!o || f30Busy) return; const bad = o.check && o.check(o.v); if (bad) { toast(bad[1]); const i = $('#sheetRoot .fm30 [data-f30="' + bad[0] + '"]'); if (i) i.focus(); return; } f30Busy = 1; try { closeSheet(); await o.save(o.v); F30 = null; } catch (e) { toast(e.message); } finally { f30Busy = 0; } render(); },
  'f30-x': async () => { const o = F30; if (!o || !o.del) return; F30 = null; closeSheet(); await o.del(); render(); }
});
const put30 = async it => { await save(it, { silent: true }); return it; };
const del30 = async it => { it.deleted = true; await save(it, { silent: true }); toast(Lx('Silindi: ', 'Deleted: ') + (it.title || it.who || ''), { label: tr('Geri al'), fn: async () => { it.deleted = false; await save(it, { silent: true }); render(); } }); };
const tick30 = (act, at, on, lb) => '<button class="check ' + (on ? 'on' : '') + '" data-act="' + act + '" ' + at + ' aria-label="' + esc(lb) + '">' + icon('check') + '</button>';
const empty30 = (ic, t, s, act, b) => '<div class="em30">' + icon(ic) + '<b>' + esc(t) + '</b><p>' + esc(s) + '</p><button class="btn primary" data-act="' + act + '">' + esc(b) + '</button></div>';
const head30 = (t, act, b) => '<div class="hd30"><b>' + esc(t) + '</b>' + (act ? '<button class="link" data-act="' + act + '">' + esc(b) + '</button>' : '') + '</div>';

/* ===================== Projeler ve başvurular ===================== */
const ST30 = { iyi: ['Yolunda', 'On track'], risk: ['Riskli', 'At risk'], dur: ['Beklemede', 'On hold'], bitti: ['Bitti', 'Done'] };
const KR30 = { gonder: ['Başvurdum', 'Applied'], on: ['Ön görüşme', 'Screening'], gorus: ['Görüşme', 'Interview'], teklif: ['Teklif', 'Offer'], bitti: ['Kapandı', 'Closed'] };
const projs30 = () => list('proj').sort((a, b) => (a.st === 'bitti') - (b.st === 'bitti') || (a.st === 'dur') - (b.st === 'dur') || String(a.due || '9999').localeCompare(b.due || '9999') || (a.created || 0) - (b.created || 0));
const pTasks34 = p => list('task').filter(t => t.proj === p.id && !t.cancelled).sort((a, b) => (a.done ? 1 : 0) - (b.done ? 1 : 0) || String(a.due || '9999').localeCompare(b.due || '9999') || (a.created || 0) - (b.created || 0)); // 8.2: projenin tarihli adımları, her biri bir iş
const pNext34 = p => nm30(p.next) || (pTasks34(p).find(t => !t.done) || {}).title || '';
const pOpen30 = () => projs30().filter(p => p.st !== 'bitti');
const pFix30 = p => p.st !== 'dur' && (p.st === 'risk' || (p.due && p.due < today()) || !pNext34(p)); // ilgilenmen gerekenler
let PF30 = 'all';
function viewProj30() {
  const A = projs30(), L = A.filter(p => PF30 === 'all' ? p.st !== 'bitti' : PF30 === 'done' ? p.st === 'bitti' : p.kind === PF30 && p.st !== 'bitti');
  if (!A.length) return '<div class="l30p">' + empty30('box26', Lx('İlk projeni ekle', 'Add your first project'), Lx('Her projede üç şey durur: durumu, sıradaki adım ve son tarih. İş başvurularını da buradan takip edersin.', 'Each project keeps its status, next step and deadline. Job applications live here too.'), 'pj30-new', Lx('Proje ekle', 'Add project')) + '</div>';
  const cnt = k => A.filter(p => k === 'done' ? p.st === 'bitti' : p.st !== 'bitti' && (k === 'all' || p.kind === k)).length;
  return '<div class="l30p"><div class="fl30s"><div class="fm-s">' + [['all', Lx('Açık', 'Open')], ['proje', Lx('Proje', 'Projects')], ['is', Lx('Başvuru', 'Jobs')], ['done', Lx('Biten', 'Done')]].filter(x => x[0] === 'all' || x[0] === PF30 || cnt(x[0])).map(x => '<button class="' + (PF30 === x[0] ? 'on' : '') + '" data-act="pj30-f" data-v="' + x[0] + '">' + x[1] + ' <em>' + cnt(x[0]) + '</em></button>').join('') + '</div><button class="btn sm-btn" data-act="pj30-new">' + icon('plus', 'sm') + ' ' + Lx('Ekle', 'Add') + '</button></div>' +
    (L.length ? L.map(p => { const s = (p.kind === 'is' ? KR30 : ST30)[p.st] || ST30.iyi, late = p.due && p.due < today() && p.st !== 'bitti', tk = pTasks34(p), dn = tk.filter(t => t.done).length, nx = pNext34(p);
      return '<section class="pj30 s-' + p.st + '"><button class="pj30-h" data-act="pj30" data-id="' + p.id + '"><b class="u">' + esc(p.title) + '</b><span class="pj30-s">' + Lx(s[0], s[1]) + '</span></button>' +
        (p.st === 'bitti' ? '' : nx ? '<div class="pj30-n">' + tick30('pj30-ok', 'data-id="' + p.id + '"', false, Lx('Adım bitti', 'Step done')) + '<span class="u">' + esc(nx) + '</span>' + (tk.some(t => !t.done && t.title === nx) ? '<small>' + ((t => t.due ? relDay(t.due) : Lx('listende', 'on your list'))(tk.find(t => !t.done && t.title === nx))) + '</small>' : '<button class="chip sm" data-act="pj30-t" data-id="' + p.id + '">' + Lx('Bugüne al', 'Do today') + '</button>') + '</div>'
          : '<div class="pj30-a"><input class="input" data-pj30="' + p.id + '" placeholder="' + esc(Lx('Sıradaki adım ne?', 'What’s next?')) + '" aria-label="' + esc(Lx('Sıradaki adım', 'Next step')) + '" autocomplete="off" enterkeyhint="done"><button class="btn sm-btn" data-act="pj30-in" data-id="' + p.id + '" aria-label="' + Lx('Kaydet', 'Save') + '">' + icon('check', 'sm') + '</button></div>') +
        ('<div class="pj30-m">' + (p.due ? '<span class="' + (late ? 'danger' : '') + '">' + fmtShort(p.due) + (p.st === 'bitti' ? '' : ', ' + dt30(p.due)) + '</span>' : '') + ((p.log || []).length ? '<span>' + Lx((p.log || []).length + ' adım bitti', (p.log || []).length + ' steps done') + '</span>' : '') + (p.st === 'bitti' && !tk.length ? '' : '<button class="link" data-act="st34" data-id="' + p.id + '">' + (tk.length ? Lx('Adımlar ', 'Steps ') + dn + '/' + tk.length : Lx('Adımlara böl', 'Break into steps')) + '</button>') + '</div>') + '</section>'; }).join('')
      : '<p class="em26">' + Lx('Burada proje yok', 'Nothing here') + '</p>') + '</div>';
}
function projEdit30(p, kind) {
  const nw = !p, v = p ? clone(p) : { id: uid(), type: 'proj', kind: kind || (PF30 === 'is' ? 'is' : 'proje'), title: '', st: '', next: '', due: '', notes: '', log: [] }; if (!v.st) v.st = v.kind === 'is' ? 'gonder' : 'iyi';
  form30({ title: nw ? (v.kind === 'is' ? Lx('Yeni başvuru', 'New application') : Lx('Yeni proje', 'New project')) : v.title, v, focus: nw ? 'title' : '',
    on: (k, x) => { if (k === 'kind') { x.st = x.kind === 'is' ? 'gonder' : 'iyi'; F30.title = nw ? (x.kind === 'is' ? Lx('Yeni başvuru', 'New application') : Lx('Yeni proje', 'New project')) : F30.title; } },
    fields: x => [nw ? { k: 'kind', l: Lx('Ne ekliyorsun?', 'What is it?'), t: 'seg', o: [['proje', Lx('Proje', 'Project')], ['is', Lx('İş başvurusu', 'Job application')]] } : null,
      { k: 'title', l: x.kind === 'is' ? Lx('Şirket ve görev', 'Company and role') : Lx('Adı', 'Name'), ph: x.kind === 'is' ? Lx('Ör. X Şirketi, Operasyon Müdürü', 'e.g. Company X, Ops Manager') : Lx('Ör. Ev taşıma', 'e.g. Moving house') },
      { k: 'st', l: x.kind === 'is' ? Lx('Aşama', 'Stage') : Lx('Durum', 'Status'), t: 'seg', o: Object.entries(x.kind === 'is' ? KR30 : ST30).map(e => [e[0], Lx(e[1][0], e[1][1])]) },
      { k: 'next', l: Lx('Sıradaki adım', 'Next step'), ph: x.kind === 'is' ? Lx('Ör. İK’yı ara', 'e.g. Call HR') : Lx('Ör. Teklifleri topla', 'e.g. Collect quotes') },
      { k: 'due', l: x.kind === 'is' ? Lx('Görüşme ya da son tarih', 'Interview or deadline') : Lx('Son tarih', 'Deadline'), t: 'date' }, { k: 'notes', l: Lx('Not', 'Notes'), t: 'area' }],
    extra: x => (x.log || []).length ? '<div class="fm-f"><span class="fm-l">' + Lx('Biten adımlar', 'Finished steps') + '</span><div class="lg30">' + x.log.slice(-8).reverse().map(l => '<div><span class="u">' + esc(l.t) + '</span><small>' + fmtShort(l.d) + '</small></div>').join('') + '</div></div>' : '',
    check: x => nm30(x.title) ? null : ['title', Lx('Bir ad yaz', 'Add a name')],
    save: async x => { x.title = nm30(x.title); x.next = nm30(x.next); await put30(x); toast(nw ? Lx('Eklendi', 'Added') : Lx('Kaydedildi', 'Saved')); }, del: nw ? null : () => del30(S.items.get(v.id)) });
}
async function projStep30(p, t) { p.log = (p.log || []).concat({ t: t || p.next, d: today() }).slice(-60); if (!t || t === p.next) p.next = ''; await put30(p); }
(function () { const tt = toggleTask; window.toggleTask = async function (id) { const r = await tt.apply(this, arguments), t = S.items.get(id), p = t && t.proj && S.items.get(t.proj); if (p && !p.deleted) { if (t.done && !(p.log || []).some(l => l.id === id)) { p.log = (p.log || []).concat({ t: t.title, d: today(), id }).slice(-60); if (p.next === t.title) p.next = ''; await put30(p); render(); } else if (!t.done && (p.log || []).some(l => l.id === id)) { p.log = p.log.filter(l => l.id !== id); if (!p.next) p.next = t.title; await put30(p); render(); } } return r; }; })();
async function pjNext30(id) { const i = $('[data-pj30="' + id + '"]'), p = S.items.get(id), v = nm30(i && i.value); if (!p) return; if (!v) { if (i) i.focus(); return; } if (i) { i.value = ''; i.blur(); } p.next = v; await put30(p); render(); toast(Lx('Sıradaki adım yazıldı', 'Next step saved')); }
document.addEventListener('keydown', e => { if (e.key === 'Enter' && e.target.dataset && e.target.dataset.pj30) { e.preventDefault(); pjNext30(e.target.dataset.pj30); } });
Object.assign(ACTIONS, {
  'pj30-new': () => projEdit30(null), 'pj30': el => { const p = S.items.get(el.dataset.id); if (p) projEdit30(p); }, 'pj30-f': el => { PF30 = el.dataset.v; render(); }, 'pj30-in': el => pjNext30(el.dataset.id),
  'pj30-ok': async el => { const p = S.items.get(el.dataset.id); if (!p) return; const o = { next: p.next, log: (p.log || []).slice() }, nx = pNext34(p), tk = list('task').find(t => t.proj === p.id && !t.done && t.title === nx); if (tk) await toggleTask(tk.id); else await projStep30(p); render(); toast(pNext34(p) ? Lx('Adım bitti. Sıradaki: ', 'Done. Next: ') + pNext34(p) : Lx('Adım bitti. Sıradakini yaz', 'Done. What’s next?'), { label: tr('Geri al'), fn: async () => { if (tk) await toggleTask(tk.id); Object.assign(p, o); await put30(p); render(); } }); },
  'pj30-t': async el => { const p = S.items.get(el.dataset.id); if (!p) return; const t = await newTask26(pNext34(p), today()); t.proj = p.id; await put30(t); render(); say26(Lx('Bugünün işlerine eklendi', 'Added to today'), gone26(t)); }
});

/* ===================== Beklediklerim ===================== */
const waits30 = () => list('wait').filter(w => !w.done).sort((a, b) => String(a.ask || '9999').localeCompare(b.ask || '9999') || String(a.since || '').localeCompare(b.since || ''));
function viewWait30() {
  const L = waits30(), D = list('wait').filter(w => w.done).sort((a, b) => (b.doneAt || 0) - (a.doneAt || 0)).slice(0, 5);
  if (!L.length && !D.length) return '<div class="l30p">' + empty30('later', Lx('Kimden ne bekliyorsun?', 'Waiting on someone?'), Lx('Cevap, belge, para, teklif… Yaz, aklından çıksın; sorma günü gelince Bugün’de karşına çıkar.', 'A reply, a document, money. Write it down and get reminded when it’s time to ask.'), 'wt30-new', Lx('Ekle', 'Add')) + '</div>';
  return '<div class="l30p">' + head30(L.length ? Lx(L.length + ' kişiden bekliyorsun', L.length + ' open') : Lx('Beklediğin yok', 'Nothing open'), 'wt30-new', '+ ' + Lx('Ekle', 'Add')) + '<div class="card rw30">' + L.map(w => { const n = daysBetween(w.since || today(), today()), due = w.ask && w.ask <= today();
    return '<div class="r30">' + tick30('wt30-ok', 'data-id="' + w.id + '"', false, Lx('Geldi', 'Received')) + '<button class="r30-m" data-act="wt30" data-id="' + w.id + '"><b class="u">' + esc(w.what) + '</b><small><span>' + esc(w.who || Lx('kişi yazılmadı', 'no name')) + '</span>, ' + (n > 0 ? Lx(n + ' gündür', n + ' days') : Lx('bugünden beri', 'since today')) + '</small></button><button class="chip sm' + (due ? ' on' : '') + '" data-act="wt30-ask" data-id="' + w.id + '">' + (due ? Lx('Sordum', 'I asked') : w.ask ? fmtShort(w.ask) : Lx('Hatırlat', 'Remind')) + '</button></div>'; }).join('') + '</div>' +
    (D.length ? head30(Lx('Gelenler', 'Received')) + '<div class="card rw30 dn">' + D.map(w => '<div class="r30">' + tick30('wt30-ok', 'data-id="' + w.id + '"', true, Lx('Geri al', 'Undo')) + '<button class="r30-m" data-act="wt30" data-id="' + w.id + '"><b class="u">' + esc(w.what) + '</b><small>' + esc(w.who || '') + '</small></button></div>').join('') + '</div>' : '') + '</div>';
}
function waitEdit30(w) {
  const nw = !w, v = w ? clone(w) : { id: uid(), type: 'wait', who: '', what: '', since: today(), ask: addDays(today(), 3), done: false };
  form30({ title: nw ? Lx('Ne bekliyorsun?', 'Waiting for?') : v.what, v, focus: nw ? 'what' : '', fields: () => [{ k: 'what', l: Lx('Beklediğin şey', 'What'), ph: Lx('Ör. Kira sözleşmesi', 'e.g. The contract') }, { k: 'who', l: Lx('Kimden', 'From'), ph: Lx('Ör. Emlakçı', 'e.g. Agent') }, { k: 'ask', l: Lx('Ne zaman sorayım?', 'Ask on'), t: 'date', h: Lx('O gün Bugün’de ve bildirimlerde çıkar. Boş bırakabilirsin.', 'Shows on Today that day. Optional.') }, { k: 'since', l: Lx('Ne zamandan beri', 'Since'), t: 'date' }],
    check: x => nm30(x.what) ? null : ['what', Lx('Ne beklediğini yaz', 'Write what you wait for')], save: async x => { x.what = nm30(x.what); x.who = nm30(x.who); x.title = x.what; await put30(x); toast(nw ? Lx('Eklendi', 'Added') : Lx('Kaydedildi', 'Saved')); }, del: nw ? null : () => del30(S.items.get(v.id)) });
}
async function waitDone30(w) { const o = { done: w.done, doneAt: w.doneAt }; w.done = !w.done; w.doneAt = w.done ? Date.now() : null; await put30(w); return async () => { Object.assign(w, o); await put30(w); }; }
async function waitAsk30(w, n) { const o = { ask: w.ask, asked: w.asked }; w.ask = addDays(today(), n || 3); w.asked = (w.asked || 0) + 1; await put30(w); return async () => { Object.assign(w, o); await put30(w); }; }
Object.assign(ACTIONS, {
  'wt30-new': () => waitEdit30(null), 'wt30': el => { const w = S.items.get(el.dataset.id); if (w) waitEdit30(w); },
  'wt30-ok': async el => { const w = S.items.get(el.dataset.id); if (!w) return; const u = await waitDone30(w); render(); say26(w.done ? Lx('Geldi: ', 'Received: ') + w.what : Lx('Yine bekleniyor', 'Open again'), u); },
  'wt30-ask': async el => { const w = S.items.get(el.dataset.id); if (!w) return; if (!(w.ask && w.ask <= today())) return waitEdit30(w); const u = await waitAsk30(w, 3); render(); say26(Lx('3 gün sonra yine hatırlatırım', 'I’ll remind you in 3 days'), u); }
});

/* ===================== Önemli tarihler ===================== */
const IK30 = { dogum: ['Doğum günü', 'Birthday', 'cake30', 3], arac: ['Araç', 'Car', 'tools', 30], belge: ['Belge', 'Document', 'paper', 60], diger: ['Diğer', 'Other', 'flag', 7] };
function impNext30(x) { // yıllıksa sıradaki tekrarı
  if (!x.date) return ''; if (!x.yr) return x.date; const t0 = today(), md = x.date.slice(5), f = y => { const d = y + '-' + md; return md === '02-29' && new Date(y, 1, 29).getMonth() !== 1 ? y + '-02-28' : d; }; let y = +t0.slice(0, 4); if (x.ok && f(y) <= x.ok) y++; else if (f(y) < t0) y++; return f(y);
}
const imps30 = () => list('imp').map(x => ({ x, d: impNext30(x) })).sort((a, b) => a.d.localeCompare(b.d));
const impSoon30 = () => imps30().filter(o => dl30(o.d) <= (o.x.lead == null ? 7 : o.x.lead));
function viewImp30() {
  const L = imps30(); if (!L.length) return empty30('flag', Lx('Unutmaman gereken tarihler', 'Dates to remember'), Lx('Araç muayenesi, sigorta, pasaport, doğum günleri. Günü yaklaşınca Bugün’de çıkar.', 'Car inspection, insurance, passport, birthdays.'), 'im30-new', Lx('Tarih ekle', 'Add a date'));
  return head30(Lx('Önemli tarihler', 'Important dates'), 'im30-new', '+ ' + Lx('Ekle', 'Add')) + '<div class="card rw30">' + L.map(o => { const k = IK30[o.x.kind] || IK30.diger, n = dl30(o.d), age = o.x.kind === 'dogum' && +o.x.date.slice(0, 4) > 1900 && o.x.date.slice(0, 4) !== o.d.slice(0, 4) ? +o.d.slice(0, 4) - +o.x.date.slice(0, 4) : 0;
    return '<div class="r30"><i class="r30-i">' + icon(k[2], 'sm') + '</i><button class="r30-m" data-act="im30" data-id="' + o.x.id + '"><b class="u">' + esc(o.x.title) + '</b><small>' + fd30(o.d) + (age ? ', ' + Lx(age + ' yaşına giriyor', 'turns ' + age) : '') + '</small></button><span class="r30-v' + (n < 0 ? ' danger' : n <= (o.x.lead == null ? 7 : o.x.lead) ? ' hot' : '') + '">' + dt30(o.d) + '</span></div>'; }).join('') + '</div>';
}
function impEdit30(x) {
  const nw = !x, v = x ? clone(x) : { id: uid(), type: 'imp', kind: 'arac', title: '', date: '', yr: true, lead: 30 };
  form30({ title: nw ? Lx('Önemli tarih', 'Important date') : v.title, v, on: (k, q) => { if (k === 'kind') { q.lead = IK30[q.kind][3]; q.yr = q.kind !== 'belge'; } },
    fields: q => [{ k: 'kind', l: Lx('Türü', 'Type'), t: 'seg', o: Object.entries(IK30).map(e => [e[0], Lx(e[1][0], e[1][1])]) }, { k: 'title', l: q.kind === 'dogum' ? Lx('Kimin', 'Whose') : Lx('Adı', 'Name'), ph: { dogum: Lx('Ör. Annem', 'e.g. Mum'), arac: Lx('Ör. Trafik sigortası', 'e.g. Insurance'), belge: Lx('Ör. Pasaport', 'e.g. Passport'), diger: Lx('Ör. Kontrat bitişi', 'e.g. Lease ends') }[q.kind] }, { k: 'date', l: q.kind === 'dogum' ? Lx('Doğum tarihi', 'Date of birth') : Lx('Tarihi', 'Date'), t: 'date' }, { k: 'yr', l: Lx('Her yıl tekrarlansın', 'Repeats yearly'), t: 'sw' }, { k: 'lead', l: Lx('Kaç gün önceden göreyim?', 'Show this early'), t: 'seg', o: [[0, Lx('O gün', 'That day')], [3, '3'], [7, '7'], [30, '30'], [60, '60']] }],
    check: q => !nm30(q.title) ? ['title', Lx('Bir ad yaz', 'Add a name')] : !q.date ? ['date', Lx('Tarihini seç', 'Pick a date')] : null, save: async q => { q.title = nm30(q.title); await put30(q); toast(Lx('Kaydedildi, ', 'Saved, ') + dt30(impNext30(q)) + (dl30(impNext30(q)) > 1 ? Lx(' kaldı', ' left') : '')); }, del: nw ? null : () => del30(S.items.get(v.id)) });
}
async function impOk30(x) { const o = { ok: x.ok, deleted: x.deleted }; if (x.yr) x.ok = impNext30(x); else x.deleted = true; await put30(x); return async () => { Object.assign(x, o); await put30(x); }; }
Object.assign(ACTIONS, { 'im30-new': () => impEdit30(null), 'im30': el => { const x = S.items.get(el.dataset.id); if (x) impEdit30(x); } });

/* ===================== Hayat işleri Bugün'de, Ajanda'da, hızlı alanda ve bildirimlerde ===================== */
function lifeDay30(d) { // d günü görünecekler
  const t0 = today(), out = [], add = o => out.push(Object.assign({ t: 'life', k: 'life', time: '', d, min: 3 }, o));
  try {
    if (typeof sp30Day === 'function') sp30Day(d).forEach(add); if (typeof wal30Day === 'function') wal30Day(d).forEach(add);
    waits30().forEach(w => { if (w.ask === d) add({ lk: 'wait', id: w.id, title: (w.who ? w.who + ': ' : '') + w.what, sub: Lx('Sor, bekliyorsun', 'Follow up') }); });
    imps30().forEach(o => { const l = o.x.lead == null ? 7 : o.x.lead; if (o.d === d) add({ lk: 'imp', id: o.x.id, title: o.x.title, sub: Lx((IK30[o.x.kind] || IK30.diger)[0], (IK30[o.x.kind] || IK30.diger)[1]) }); else if (d === t0 && o.d > t0 && dl30(o.d) <= l) add({ lk: 'imp', id: o.x.id, title: o.x.title, sub: dt30(o.d) + Lx(' kaldı', ' left'), soft: 1 }); });
  } catch (e) { console.warn('life30', e); }
  return out;
}
function lifeLate30() {
  const t0 = today(), out = [], add = o => out.push(Object.assign({ t: 'life', k: 'life', time: '', min: 3, late: o.d }, o));
  try { if (typeof wal30Late === 'function') wal30Late().forEach(add); waits30().forEach(w => { if (w.ask && w.ask < t0) add({ lk: 'wait', id: w.id, d: w.ask, title: (w.who ? w.who + ': ' : '') + w.what, sub: Lx('Sor, bekliyorsun', 'Follow up') }); }); imps30().forEach(o => { if (!o.x.yr && o.d < t0) add({ lk: 'imp', id: o.x.id, d: o.d, title: o.x.title, sub: Lx('Tarihi geçti', 'Overdue') }); }); } catch (e) { console.warn('late30', e); }
  return out;
}
(function () {
  const ad = agDay; window.agDay = function (d) { const L = ad.apply(this, arguments), X = lifeDay30(d); return X.length ? L.concat(X).sort((a, b) => (a.time ? 1 : 0) - (b.time ? 1 : 0) || (a.time || '').localeCompare(b.time || '')) : L; };
  const ao = agOverdue; window.agOverdue = function () { return ao.apply(this, arguments).concat(lifeLate30()); };
  const ar = agRow; window.agRow = function (x) {
    if (!x || x.t !== 'life') return ar.apply(this, arguments); const at = 'data-lk="' + x.lk + '" data-id="' + esc(x.id || '') + '" data-d="' + x.d + '"';
    return '<div class="ag-row t-life' + (x.done ? ' done' : '') + '" data-act="l30-open" ' + at + '>' + (x.soft ? '<span class="ag-nochk"></span>' : tick30('l30-ok', at, x.done, Lx('Tamam', 'Done'))) + '<span class="ag-time">' + (x.time || '') + '</span><span class="ag-bar"></span><span class="ag-main"><span class="ag-title u">' + esc(x.title) + '</span><span class="ag-meta">' + (x.late ? '<span class="danger">' + esc(relDay(x.late)) + '</span> · ' : '') + esc(x.sub || '') + '</span></span>' + (x.amt ? '<b class="ag-amt">' + esc(x.amt) + '</b>' : '') + '</div>';
  };
})();
async function lifeOk30(x) { // tamamla; geri alma işlevi döndürür
  const it = S.items.get(x.id); if (x.lk === 'wait') return waitDone30(it); if (x.lk === 'imp') return impOk30(it); if (x.lk === 'wal') return walPay30(it, x.d.slice(0, 7)); if (x.lk === 'sp') return sp30Mark(x.d);
}
const lifeOpen30 = x => { const it = S.items.get(x.id); if (x.lk === 'wait') return waitEdit30(it); if (x.lk === 'imp') return impEdit30(it); if (x.lk === 'wal') return walOpen34(it, x.d.slice(0, 7)); if (x.lk === 'sp') return sp30Open(); };
const LL30 = { wait: ['Bekliyorsun', 'Waiting'], imp: ['Önemli tarih', 'Important date'], wal: ['Ödeme', 'Payment'], sp: ['Antrenman', 'Workout'] };
function card30(x) {
  const c = { id: 'L' + x.lk + x.id + x.d, k: (x.late ? Lx('Gecikmiş, ', 'Late, ') : '') + Lx(LL30[x.lk][0], LL30[x.lk][1]) + (x.amt ? ', ' + x.amt : ''), late: !!x.late, t: x.title, s: x.sub || '', open: () => lifeOpen30(x), acts: [], main: ['check', x.lk === 'wait' ? Lx('Geldi', 'Got it') : x.lk === 'wal' ? Lx('Ödedim', 'Paid') : Lx('Tamam', 'Done'), () => lifeOk30(x)] };
  if (x.lk === 'sp') { c.go = 1; c.main = ['p_play', Lx('Başla', 'Start'), async () => { sp30Open(); }]; }
  if (x.lk === 'wait') c.acts = [['later', Lx('Sordum', 'Asked'), () => waitAsk30(S.items.get(x.id), 3)]];
  return c;
}
Object.assign(ACTIONS, {
  'l30-open': el => lifeOpen30({ lk: el.dataset.lk, id: el.dataset.id, d: el.dataset.d }),
  'l30-ok': async el => { const x = { lk: el.dataset.lk, id: el.dataset.id, d: el.dataset.d }; if (x.lk === 'wal' && walAsk30(x)) return; const it = S.items.get(x.id), u = await lifeOk30(x); render(); if (typeof u === 'function') say26({ wait: Lx('Geldi', 'Received'), imp: Lx('Tamam', 'Done'), wal: Lx('Ödeme işaretlendi', 'Marked as paid'), sp: Lx('Antrenman işaretlendi', 'Workout logged') }[x.lk] + (it && it.title ? ': ' + it.title : ''), u); }
});
function lifeRem30() { // hatırlatmalar: bugün ve önümüzdeki 7 gün
  const out = [], t0 = today(); for (let i = 0; i <= 7; i++) { const d = addDays(t0, i); lifeDay30(d).forEach(x => { if (x.done || x.soft) return; const hm = x.time || (x.lk === 'wal' ? '10:00' : x.lk === 'imp' ? '09:00' : x.lk === 'wait' ? '09:30' : ''); if (hm) out.push({ id: 'L' + x.lk + (x.id || ''), title: x.title + (x.amt ? ', ' + x.amt : ''), d, hm }); }); }
  imps30().forEach(o => { const l = o.x.lead == null ? 7 : o.x.lead, d = l ? addDays(o.d, -l) : ''; if (d >= t0 && d <= addDays(t0, 7)) out.push({ id: 'Lonce' + o.x.id, title: o.x.title + ', ' + l + Lx(' gün kaldı', ' days left'), d, hm: '09:00' }); });
  return out;
}
const at30 = (d, hm) => { const p = parseYmd(d); p.setHours(+hm.slice(0, 2), +hm.slice(3, 5), 0, 0); return p.getTime(); };
(function () {
  const rd = remDue; window.remDue = function () { const L = rd.apply(this, arguments), now = Date.now(), fired = remFired(); try { lifeRem30().forEach(r => { const s = at30(r.d, r.hm), key = r.id + '|' + r.d + '|' + r.hm + '|0'; if (s <= now && now - s < 9e5 && !fired[key]) L.push({ key, title: r.title, d: r.d, hm: r.hm, m: 0, start: s, kind: 'life' }); }); } catch (e) { console.warn(e); } return L; };
  document.addEventListener('DOMContentLoaded', () => { if (typeof Bridge === 'undefined') return; const up = Bridge.upcoming; Bridge.upcoming = function () { const now = Date.now(); let X = []; try { X = lifeRem30().map(r => { const s = at30(r.d, r.hm), key = r.id + '|' + r.d + '|' + r.hm + '|0', q = { key, title: r.title, d: r.d, hm: r.hm, m: 0, start: s, kind: 'life' }; return { at: s, tag: key, title: 'PUSULA · ' + r.title, body: r.hm, data: { rem: q }, actions: remActions(q) }; }).filter(x => x.at > now + 60000 && x.at < now + 7 * 86400000); } catch (e) { console.warn(e); } return up.call(this).concat(X).sort((a, b) => a.at - b.at); }; });
  const gs = gsearchResults; window.gsearchResults = function (q) {
    const h = gs.apply(this, arguments), k = lower(nm30(q)); if (k.length < 2) return h; const has = (...a) => a.some(x => lower(String(x || '')).includes(k)), row = (act, id, ic, t, s) => '<div class="row gs-row" data-act="' + act + '" data-id="' + id + '">' + icon(ic, 'sm') + '<div class="row-main"><div class="row-title">' + esc(t) + '</div>' + (s ? '<div class="row-meta u">' + esc(s) + '</div>' : '') + '</div></div>';
    const R = list('proj').filter(p => has(p.title, p.next, p.notes)).map(p => row('pj30', p.id, 'box26', p.title, p.next)).concat(list('wait').filter(w => has(w.what, w.who)).map(w => row('wt30', w.id, 'later', w.what, w.who)), imps30().filter(o => has(o.x.title)).map(o => row('im30', o.x.id, 'flag', o.x.title, fd30(o.d))), list('wal').filter(w => has(w.title)).map(w => row('wa30', w.id, 'purse30', w.title, '')));
    if (!R.length) return h; const b = '<div class="section-title"><span>' + Lx('Projeler, tarihler, ödemeler', 'Projects, dates, payments') + '<span class="count">' + R.length + '</span></span></div><div class="card">' + R.join('') + '</div>'; return /^<div class="empty">/.test(h) ? b : b + h;
  };
})();

/* ===================== Hayatım: Genel, Alışkanlık, Spor, Cüzdan, Tarihler, Ufuk ===================== */
function top30(id) { // çekmecede açılan çekmece görünür yere gelsin, diğerlerinde sayfa başı
  window.scrollTo(0, 0); if (ui21Cur() !== 'cekmece') return; const h = $('#view .dr-h.on'); if (h) window.scrollTo(0, Math.max(0, h.getBoundingClientRect().top + window.scrollY - 64));
}
function life30(sec) { if (S.tab !== 'pencere') navTo('pencere'); open26(sec); render(); top30(); }
function ag30(sub) { S.agSub = sub; lsSet('pusula.agSub', sub); if (S.tab !== 'agenda') navTo('agenda'); open26(sub); render(); top30(); }
function pv30(id) { // kapalı çekmecenin altındaki tek satır
  const t0 = today(), sp = sp30Week(), w = wal30Sum(t0.slice(0, 7)), i = imps30()[0], m = mood30(t0), P = pOpen30(), f = P.filter(pFix30).length, W = waits30().length, hb = list('habit').filter(h => habitScheduled(h, t0)), hd = hb.filter(h => (h.log || {})[t0]).length;
  return ({ genel: m == null ? Lx('Bugünkü ruh hâlin işaretli değil', 'Mood not set today') : Lx('Bugün ', 'Today ') + MOODS[m], alis: hb.length ? Lx('Bugün ' + hd + '/' + hb.length, 'Today ' + hd + '/' + hb.length) : Lx('Alışkanlık yok', 'No habits'), spor: sp.pre ? fmtShort(sp.start) + Lx(' başlıyor', ' start') : Lx('Bu hafta ' + sp.n + '/' + sp.goal, 'This week ' + sp.n + '/' + sp.goal), cuzdan: w.any ? tl30(w.left) + Lx(' harcamaya kaldı', ' left') : Lx('Boş', 'Empty'), tarih: i ? i.x.title + ', ' + dt30(i.d) : Lx('Tarih yok', 'No dates'), ufuk: Lx('Dünya, günlük, gökyüzü', 'World, journal, sky'), proj: P.length ? P.length + Lx(' açık', ' open') + (f ? Lx(', ' + f + ' tanesi ilgi istiyor', ', ' + f + ' need attention') : '') : Lx('Proje yok', 'None'), wait: W ? W + Lx(' kişiden bekliyorsun', ' open') : Lx('Beklediğin yok', 'None') })[id] || '';
}
const mood30 = d => { const y = dayGet(d); return y && y.mood != null ? y.mood : null; };
const moodSet30 = (d, v) => { const x = Object.assign({}, dayGet(d) || {}), o = x.mood; x.mood = v; tdSet('day.' + d, x); return async () => tdSet('day.' + d, Object.assign({}, x, { mood: o == null ? null : o })); };
function genel30() {
  const t0 = today(), D = Array.from({ length: 7 }, (_, i) => addDays(t0, i - 6)), md = mood30(t0), hb = list('habit').filter(h => habitScheduled(h, t0)), hd = hb.filter(h => (h.log || {})[t0]).length, P = pOpen30(), pf = P.filter(pFix30).length, W = waits30(), wd = W.filter(w => w.ask && w.ask <= t0).length, im = imps30()[0], g = wgGet().items, sp = sp30Week(), wl = wal30Sum(t0.slice(0, 7)), sl = sl30Avg();
  const tile = (ic, t, v, s, k, hot) => '<button class="lt30' + (hot ? ' hot' : '') + '" data-act="lt30" data-k="' + k + '"><span>' + icon(ic, 'sm') + esc(t) + '</span><b class="u">' + esc(v) + '</b><small>' + esc(s) + '</small></button>';
  const act = aksLogSafe30(), soz0 = (() => { try { return soz(sozOff)[0]; } catch (e) { return ''; } })();
  return '<div class="gn30"><section class="md30"><div class="md30-h"><b>' + Lx('Ruh hâlin', 'Your mood') + '</b><button class="link" data-act="pn23" data-k="mood19">' + Lx('Takvimi', 'Calendar') + '</button></div><div class="md30-w">' + D.map(d => { const m = mood30(d); return '<span class="' + (d === t0 ? 't' : '') + '"><i>' + (m == null ? '' : MOODS[m]) + '</i><small>' + DAYS[dow(d)] + '</small></span>'; }).join('') + '</div><div class="md30-p" role="group" aria-label="' + Lx('Bugün nasılsın?', 'How are you today?') + '">' + MOODS.map((m, i) => '<button class="' + (md === i ? 'on' : '') + '" data-act="md30" data-v="' + i + '" aria-label="' + Lx('Ruh hâli ' + (i + 1) + '/5', 'Mood ' + (i + 1) + '/5') + '">' + m + '</button>').join('') + '</div></section><div class="lg30t">' +
    tile('dumb30', Lx('Spor', 'Workout'), sp.pre ? fmtShort(sp.start) : sp.n + '/' + sp.goal, sp.pre ? Lx('başlıyor', 'starts') : Lx('bu hafta', 'this week'), 'spor', sp.today) +
    tile('habit', Lx('Alışkanlık', 'Habits'), hb.length ? hd + '/' + hb.length : '-', hb.length ? Lx('bugün', 'today') : Lx('ekle, başla', 'add one'), 'alis') +
    tile('purse30', Lx('Cüzdan', 'Wallet'), wl.any ? tl30(wl.left) : '-', wl.any ? (wl.late ? Lx(wl.late + ' ödeme gecikti', wl.late + ' late') : Lx('harcamaya kalan', 'left to spend')) : Lx('maaşını ekle', 'add your salary'), 'cuzdan', wl.late) +
    tile('bed30', Lx('Uyku', 'Sleep'), sl ? n30(sl) + Lx(' sa', ' h') : '-', sl ? Lx('son 7 gün ortalaman', '7-day average') : Lx('bu sabahı yaz', 'log this morning'), 'spor') +
    tile('box26', Lx('Projeler', 'Projects'), String(P.length), pf ? Lx(pf + ' tanesi ilgi istiyor', pf + ' need attention') : P.length ? Lx('hepsi yolunda', 'all on track') : Lx('ekle, takip et', 'add one'), 'proj', pf) +
    tile('later', Lx('Beklenen', 'Waiting'), String(W.length), wd ? Lx(wd + ' kişiye sor', 'ask ' + wd) : W.length ? Lx('sırası gelmedi', 'not yet') : Lx('kimseden yok', 'none'), 'wait', wd) +
    tile('flag', Lx('Sıradaki tarih', 'Next date'), im ? dt30(im.d) : '-', im ? im.x.title : Lx('muayene, doğum günü', 'add dates'), 'tarih', im && dl30(im.d) <= (im.x.lead == null ? 7 : im.x.lead)) +
    tile('goal', Lx('Haftanın hedefi', 'Weekly goals'), g.length ? g.filter(x => x.done).length + '/' + g.length : '-', g.length ? (g.find(x => !x.done) || { t: Lx('hepsi tamam', 'all done') }).t : Lx('3 hedef yaz', 'set 3 goals'), 'goals') + '</div>' +
    '<button class="uf30" data-act="lt30" data-k="ufuk">' + icon('globe26') + '<span><b>' + Lx('Ufuk', 'Horizon') + '</b><small class="u">' + esc(act || soz0 || Lx('Dünya, günlük, gökyüzü', 'World, journal, sky')) + '</small></span>' + icon('chevr24', 'sm') + '</button></div>';
}
function aksLogSafe30() { try { const c = APO.data(), x = c && c.items && c.items[0]; return x ? 'Aposto: ' + (x.subject || x.s || '') : ''; } catch (e) { return ''; } }
Object.assign(ACTIONS, {
  'lt30': el => { const k = el.dataset.k; if (k === 'proj' || k === 'wait') return ag30(k); if (k === 'goals') return wgEdit(); life30(k); },
  'md30': el => { const t0 = today(), v = +el.dataset.v, same = mood30(t0) === v, u = moodSet30(t0, same ? null : v); render(); say26(same ? Lx('Ruh hâlin silindi', 'Mood cleared') : Lx('Ruh hâlin işaretlendi', 'Mood saved'), u); }
});
(function () {
  const vp = viewPencere; window.viewPencere = function () { const s = (k, h) => '<div class="l30s" data-s="' + k + '">' + h + '</div>'; return s('genel', genel30()) + s('alis', viewHabits()) + s('spor', viewSp30()) + s('cuzdan', viewWal30()) + s('tarih', viewImp30()) + s('ufuk', vp.apply(this, arguments)); };
  SEC26.pencere = function (c) {
    const g = k => [...c.children].find(e => e.dataset && e.dataset.s === k), t0 = today(), u = g('ufuk');
    if (u) { const t = document.createElement('template'); t.innerHTML = '<button class="tc27" data-act="tc27" aria-label="' + Lx('Ufuk izin, son 7 gün', 'Last 7 days') + '">' + trace27(7) + '</button>'; u.append(t.content.firstChild); }
    const hb = list('habit').filter(h => habitScheduled(h, t0) && !(h.log || {})[t0]).length, wl = wal30Sum(t0.slice(0, 7));
    return [['genel', Lx('Genel', 'Overview'), 'grid', 0], ['alis', Lx('Alışkanlık', 'Habits'), 'habit', hb], ['spor', Lx('Spor', 'Fitness'), 'dumb30', sp30Week().today ? 1 : 0], ['cuzdan', Lx('Cüzdan', 'Wallet'), 'purse30', wl.due], ['tarih', Lx('Tarihler', 'Dates'), 'flag', impSoon30().length], ['ufuk', Lx('Ufuk', 'Horizon'), 'globe26', 0]].map(x => ({ id: x[0], name: x[1], ic: x[2], n: x[3], els: [g(x[0])].filter(Boolean) }));
  };
  C21_LIM.pencere = 99;
})();

/* ===================== Sabah ve akşam: iki dakikalık akış ===================== */
const d3Get = d => ((tdGet('day3.' + d, null) || {}).ids || []).map(i => S.items.get(i)).filter(t => t && !t.deleted && (t.done || t.due === d || !t.due || t.due < d));
const d3Put = (d, ids) => tdSet('day3.' + d, { ids: ids.slice(0, 3) });
const fl30Get = d => tdGet('flow30.' + d, null) || {};
let FL30 = null;
const pmDay30 = () => new Date().getHours() < 4 ? addDays(today(), -1) : today(); // gece yarısından sonra hâlâ dün kapatılır
const left30 = d => list('task').filter(t => !t.done && t.due && t.due <= d).sort(taskSort);
function flow30(k) {
  const am = k === 'am', D = am ? today() : pmDay30(), late = am ? left30(addDays(D, -1)) : left30(D), y = dayGet(D) || {};
  FL30 = { k, D, i: 0, mood: y.mood == null ? null : y.mood, note: y.note || lineGet(D) || '', S: am ? [late.length ? 'late' : null, 'three', 'day'].filter(Boolean) : [late.length ? 'late' : null, 'how', 'three'].filter(Boolean) }; flow30Draw();
}
function flow30Draw() {
  const F = FL30; if (!F) return; const am = F.k === 'am', st = F.S[F.i], last = F.i === F.S.length - 1, T = am ? F.D : addDays(F.D, 1); let h = '', t = '';
  if (st === 'late') { const L = am ? left30(addDays(F.D, -1)) : left30(F.D); t = am ? Lx('Dünden kalanlar', 'Left from before') : Lx('Bugün bitmeyenler', 'Not finished today');
    h = L.length ? '<div class="card rw30">' + L.slice(0, 12).map(x => '<div class="fl30-r"><b class="u">' + esc(x.title) + '</b><div>' + (am ? [['t', Lx('Bugün', 'Today')], ['m', Lx('Yarın', 'Tomorrow')]] : [['ok', Lx('Bitti', 'Done')], ['m', am ? '' : (F.D === today() ? Lx('Yarın', 'Tomorrow') : Lx('Bugün', 'Today'))]]).concat([['w', Lx('Haftaya', 'Next week')], ['x', Lx('Tarihsiz', 'No date')]]).map(b => '<button class="chip sm" data-act="fl30-t" data-id="' + x.id + '" data-v="' + b[0] + '">' + b[1] + '</button>').join('') + '</div></div>').join('') + '</div>' + (L.length > 1 ? '<button class="btn block" data-act="fl30-all">' + (am ? Lx('Hepsini bugüne al', 'Move all to today') : F.D === today() ? Lx('Hepsini yarına al', 'Move all to tomorrow') : Lx('Hepsini bugüne al', 'Move all to today')) + '</button>' : '') : '<p class="fl30-ok">' + icon('check') + Lx('Kalan iş yok', 'All clear') + '</p>'; }
  if (st === 'three') { const P = d3Get(T).filter(x => !x.done || x.due === T), ids = P.map(x => x.id), pool = list('task').filter(x => !x.done && !ids.includes(x.id) && (x.due === T || !x.due || (am && x.due < T))).sort((a, b) => (b.due === T) - (a.due === T) || taskSort(a, b)).slice(0, 12); t = T === today() ? Lx('Bugünün 3 işi', 'Today’s three') : Lx('Yarının 3 işi', 'Tomorrow’s three');
    h = '<p class="fl30-p">' + Lx('Yalnız bunlar bitse gün iyi geçmiş sayılsın.', 'If only these get done, it was a good day.') + '</p><div class="fl30-3">' + [0, 1, 2].map(i => P[i] ? '<button class="on" data-act="fl30-3" data-id="' + P[i].id + '"><i>' + (i + 1) + '</i><b class="u">' + esc(P[i].title) + '</b>' + icon('x', 'sm') + '</button>' : '<div><i>' + (i + 1) + '</i><span>' + Lx('boş', 'empty') + '</span></div>').join('') + '</div>' +
      (P.length < 3 ? '<div class="fl30-n"><input class="input" id="fl30I" placeholder="' + esc(Lx('Yeni iş yaz', 'Type a new task')) + '" aria-label="' + esc(Lx('Yeni iş', 'New task')) + '" autocomplete="off" enterkeyhint="done"><button class="btn primary" data-act="fl30-add" aria-label="' + Lx('Ekle', 'Add') + '">' + icon('plus', 'sm') + '</button></div>' + (pool.length ? '<div class="set-sub">' + Lx('Listenden seç', 'Pick from your list') + '</div><div class="card rw30">' + pool.map(x => '<button class="fl30-o" data-act="fl30-3" data-id="' + x.id + '"><span class="u">' + esc(x.title) + '</span>' + icon('plus', 'sm') + '</button>').join('') + '</div>' : '') : ''); }
  if (st === 'how') { t = F.D === today() ? Lx('Bugün nasıldı?', 'How was today?') : Lx('Dün nasıldı?', 'How was yesterday?'); h = '<div class="md30-p big">' + MOODS.map((m, i) => '<button class="' + (F.mood === i ? 'on' : '') + '" data-act="fl30-m" data-v="' + i + '" aria-label="' + Lx('Ruh hâli ' + (i + 1) + '/5', 'Mood ' + (i + 1)) + '">' + m + '</button>').join('') + '</div><textarea class="input" id="fl30N" rows="3" maxlength="280" placeholder="' + esc(Lx('Bugünden bir cümle (istersen)', 'One sentence, if you like')) + '">' + esc(F.note) + '</textarea>'; }
  if (st === 'day') { t = Lx('Günün', 'Your day'); const sl = sg30(F.D).u, E = agDay(F.D, agCfg()).filter(x => !x.done && (x.t === 'event' || x.t === 'life' || x.t === 'routine' || x.time)); h = '<div class="set-sub">' + Lx('Dün gece kaç saat uyudun?', 'Hours slept last night?') + '</div>' + slChips30(sl, F.D) + '<div class="set-sub">' + Lx('Takvimin', 'On your calendar') + '</div>' + (E.length ? '<div class="card rw30">' + E.slice(0, 10).map(x => '<div class="fl30-e"><b>' + (x.time || '•') + '</b><span class="u">' + esc(x.title) + '</span></div>').join('') + '</div>' : '<p class="fl30-ok">' + icon('check') + Lx('Saatli bir şey yok, gün senin', 'Nothing scheduled') + '</p>'); }
  const sc = $('#sheetRoot.open .fl30'), y = sc && sc.dataset.s === st ? sc.scrollTop : 0; S.sheetClose = null;
  openSheet(sheetHead(am ? Lx('Güne başla', 'Start the day') : Lx('Günü kapat', 'Close the day')) + '<div class="sheet-body fl30" data-s="' + st + '"><div class="fl30-b" aria-hidden="true">' + F.S.map((_, i) => '<i class="' + (i <= F.i ? 'on' : '') + '"></i>').join('') + '</div><h3>' + t + '</h3>' + h + '</div><div class="sheet-foot">' + (F.i ? '<button class="btn" data-act="fl30-go" data-n="-1">' + Lx('Geri', 'Back') + '</button>' : '') + '<button class="btn primary" data-act="fl30-go" data-n="1">' + (last ? (am ? Lx('Hazırım', 'Ready') : Lx('Günü kapat', 'Close the day')) : Lx('Devam', 'Next')) + '</button></div>', { onClose: () => { if (FL30 === F) { FL30 = null; render(); } } });
  const n = $('#sheetRoot .fl30'); if (n && y) n.scrollTop = y;
}
const flNote30 = () => { const n = $('#fl30N'); if (n && FL30) FL30.note = n.value; };
async function flAdd30() { const i = $('#fl30I'), v = nm30(i && i.value); if (!FL30) return; if (!v) { if (i) i.focus(); return; } i.value = ''; const T = FL30.k === 'am' ? FL30.D : addDays(FL30.D, 1), t = await newTask26(v, T); d3Put(T, d3Get(T).map(x => x.id).concat(t.id)); flow30Draw(); }
document.addEventListener('keydown', e => { if (e.key === 'Enter' && e.target.id === 'fl30I') { e.preventDefault(); flAdd30(); } });
Object.assign(ACTIONS, {
  'fl30': el => flow30(el.dataset.k), 'fl30-hide': el => { lsSet('pusula.fl30x', el.dataset.k + today()); render(); },
  'fl30-t': async el => { const t = S.items.get(el.dataset.id), v = el.dataset.v, F = FL30; if (!t || !F) return; if (v === 'ok') await toggleTask(t.id); else { t.due = v === 't' ? F.D : v === 'm' ? addDays(F.D, 1) : v === 'w' ? addDays(F.D, 7) : null; if (v !== 't') t.post = (t.post || 0) + 1; await save(t, { silent: true }); Cal.upsertTask(t); } flow30Draw(); },
  'fl30-all': async () => { const F = FL30; if (!F) return; const am = F.k === 'am', L = left30(am ? addDays(F.D, -1) : F.D), T = am ? F.D : addDays(F.D, 1); for (const t of L) { t.due = T; await save(t, { silent: true }); Cal.upsertTask(t); } flow30Draw(); },
  'fl30-3': async el => { const F = FL30; if (!F) return; const T = F.k === 'am' ? F.D : addDays(F.D, 1), id = el.dataset.id, L = d3Get(T).map(x => x.id), i = L.indexOf(id), t = S.items.get(id); if (i >= 0) L.splice(i, 1); else if (L.length < 3) { L.push(id); if (t && t.due !== T) { t.due = T; await save(t, { silent: true }); Cal.upsertTask(t); } } d3Put(T, L); flow30Draw(); },
  'fl30-add': () => flAdd30(), 'fl30-m': el => { if (!FL30) return; flNote30(); FL30.mood = +el.dataset.v; flow30Draw(); },
  'fl30-go': async el => {
    const F = FL30; if (!F) return; flNote30(); const n = +el.dataset.n, i = $('#fl30I'); if (n > 0 && i && nm30(i.value)) await flAdd30(); if (F.i + n < F.S.length) { F.i = Math.max(0, F.i + n); return flow30Draw(); }
    FL30 = null; if (F.k === 'am') { tdSet('flow30.' + F.D, { am: Date.now() }); closeSheet(); render(); return toast(Lx('Hadi bakalım, gün senin', 'Have a good one')); }
    const y = Object.assign({}, dayGet(F.D) || {}, { closed: Date.now(), mood: F.mood, note: nm30(F.note) }); tdSet('day.' + F.D, y); if (nm30(F.note)) tdSet(lineKey(F.D), nm30(F.note).slice(0, 280)); closeSheet(); render(); toast(tr('İyi geceler 🌙 Gün kapandı')); badgeCheck();
  }
});
window.openDayClose = () => flow30('pm');

/* ===================== Pazar değerlendirmesi ===================== */
const rvKey30 = () => { const t0 = today(); return isoWeek(dow(t0) === 6 ? t0 : dow(t0) === 0 ? addDays(t0, -1) : t0); };
const rvDue30 = () => { const t0 = today(), w = dow(t0); return ((w === 6 && new Date().getHours() >= 12) || w === 0) && !(tdGet('rv30.' + rvKey30(), null) || {}).at; };
let RV30 = null;
function rvWeek30() { const t0 = today(), w = dow(t0), s = w === 0 ? addDays(t0, -7) : addDays(t0, -w); return { s, D: Array.from({ length: 7 }, (_, i) => addDays(s, i)) }; }
function rev30() {
  const { s, D } = rvWeek30(), nx = addDays(s, 7), mon = dow(today()) === 0, cur = mon ? wgGet().items.map(x => x.t) : ((tdGet('rv30.' + isoWeek(s), null) || {}).next || []);
  RV30 = { s, D, nx, mon, key: isoWeek(s), g: [cur[0] || '', cur[1] || '', cur[2] || ''] }; rev30Draw();
}
function rev30Draw() {
  const R = RV30; if (!R) return; const inW = t => { const d = ymd(new Date(t)); return d >= R.s && d <= R.D[6]; }, dn = list('task').filter(t => t.done && t.doneAt && !t.cancelled && inW(t.doneAt)).length, hb = list('habit'); let hs = 0, hd = 0; R.D.forEach(d => { if (d > today()) return; hb.forEach(h => { if (habitScheduled(h, d) && d >= ymd(new Date(h.created || 0))) { hs++; if ((h.log || {})[d]) hd++; } }); });
  const md = R.D.map(mood30).filter(x => x != null), sp = sp30Count(R.s), late = left30(today()).filter(t => t.due < today() || (t.post || 0) > 1), P = pOpen30().filter(p => p.st !== 'dur' && !nm30(p.next)), g = wgGet().items, num = (v, t) => '<div><b>' + v + '</b><span>' + t + '</span></div>';
  openSheet(sheetHead(Lx('Haftanın değerlendirmesi', 'Weekly review')) + '<div class="sheet-body rv30"><p class="fl30-p">' + fmtShort(R.s) + ' – ' + fmtShort(R.D[6]) + '</p><div class="rv30-n">' + num(dn, Lx('iş bitti', 'done')) + num(sp.n + '/' + sp.goal, Lx('antrenman', 'workouts')) + (hs ? num('%' + Math.round(hd / hs * 100), Lx('alışkanlık', 'habits')) : '') + num(md.length ? MOODS[Math.round(md.reduce((a, b) => a + b, 0) / md.length)] : '-', Lx('ruh hâli', 'mood')) + (!R.mon && g.length ? num(g.filter(x => x.done).length + '/' + g.length, Lx('hedef', 'goals')) : '') + '</div>' +
    '<div class="set-sub">' + Lx('Sarkanlar', 'Slipped') + '</div>' + (late.length ? '<div class="card rw30">' + late.slice(0, 8).map(t => '<div class="fl30-r"><b class="u">' + esc(t.title) + '</b><div>' + [['d', Lx('Bitti', 'Done')], ['w', Lx('Bu haftaya', 'This week')], ['x', Lx('Tarihsiz', 'No date')], ['del', Lx('Sil', 'Delete')]].map(b => '<button class="chip sm" data-act="rv30-t" data-id="' + t.id + '" data-v="' + b[0] + '">' + b[1] + '</button>').join('') + '</div></div>').join('') + '</div>' : '<p class="fl30-ok">' + icon('check') + Lx('Sarkan iş yok', 'Nothing slipped') + '</p>') +
    (P.length ? '<div class="set-sub">' + Lx('Sıradaki adımı olmayan projeler', 'Projects without a next step') + '</div>' + P.slice(0, 5).map(p => '<div class="fm-f"><label for="rvp' + p.id + '">' + esc(p.title) + '</label><input class="input" id="rvp' + p.id + '" data-rvp="' + p.id + '" placeholder="' + esc(Lx('Sıradaki adım', 'Next step')) + '" autocomplete="off"></div>').join('') : '') +
    '<div class="set-sub">' + (R.mon ? Lx('Bu haftanın 3 hedefi', 'This week’s three goals') : Lx('Gelecek haftanın 3 hedefi', 'Next week’s three goals')) + '</div>' + R.g.map((x, i) => '<input class="input rv30-g" data-rvg="' + i + '" value="' + esc(x) + '" placeholder="' + (i + 1) + '. ' + Lx('hedef', 'goal') + '" aria-label="' + (i + 1) + '. ' + Lx('hedef', 'goal') + '" maxlength="80" autocomplete="off">').join('') + '</div><div class="sheet-foot"><button class="btn primary" data-act="rv30-ok">' + Lx('Haftayı kapat', 'Close the week') + '</button></div>', { onClose: () => { RV30 = null; render(); } });
}
const rvRead30 = () => { if (RV30) $$('#sheetRoot [data-rvg]').forEach(i => { RV30.g[+i.dataset.rvg] = i.value; }); };
Object.assign(ACTIONS, {
  'rv30': () => rev30(), 'rv30-hide': () => { lsSet('pusula.rv30x', rvKey30()); render(); },
  'rv30-t': async el => { const t = S.items.get(el.dataset.id), v = el.dataset.v; if (!t) return; rvRead30(); const K = RV30; if (v === 'd') await toggleTask(t.id); else { if (v === 'del') t.deleted = true; else { t.due = v === 'x' ? null : dow(today()) === 6 ? addDays(today(), 1) : today(); t.post = 0; } await save(t, { silent: true }); Cal.upsertTask(t); } S.sheetClose = null; RV30 = K; rev30Draw(); if (v === 'del') toast(Lx('Silindi', 'Deleted'), { label: tr('Geri al'), fn: async () => { t.deleted = false; await save(t, { silent: true }); Cal.upsertTask(t); if (RV30) { rvRead30(); S.sheetClose = null; const q = RV30; rev30Draw(); RV30 = q; } } }); },
  'rv30-ok': async () => { const R = RV30; if (!R) return; rvRead30(); for (const i of $$('#sheetRoot [data-rvp]')) { const p = S.items.get(i.dataset.rvp), v = nm30(i.value); if (p && v) { p.next = v; await put30(p); } } const G = R.g.map(nm30).filter(Boolean); tdSet('rv30.' + R.key, { at: Date.now(), next: G }); if (R.mon) { const x = wgGet(), old = x.items; x.items = G.map(t => old.find(o => o.t === t) || { id: uid(), t, done: false }); wgPut(x); } closeSheet(); render(); toast(R.mon ? Lx('Hedeflerin hazır', 'Goals are set') : Lx('Pazartesi hedeflerin hazır olacak', 'Your goals will be ready on Monday')); }
});
function seedWk30() { // pazar yazılan hedefler pazartesi kendiliğinden gelir
  if (!dataReady()) return; const t0 = today(), k = isoWeek(t0), p = tdGet('rv30.' + isoWeek(addDays(t0, -7)), null), x = tdGet('weekGoals', null); if (!p || !(p.next || []).length || p.used === k || (x && x.w === k)) return; wgPut({ w: k, items: p.next.map(t => ({ id: uid(), t, done: false })) }); tdSet('rv30.' + isoWeek(addDays(t0, -7)), Object.assign({}, p, { used: k })); render();
}
setInterval(seedWk30, 20000); setTimeout(seedWk30, 6000);

/* Bugün: ilk üç iş başta, uygun saatte akış kartı */
(function () {
  const pt = PAGE24.today; PAGE24.today = function (c) {
    const L = c.querySelector('.t4-list'), T = d3Get(today()); if (L && T.length) T.slice().reverse().forEach((t, i) => { const r = [...L.querySelectorAll('.ag-row')].find(e => e.dataset.id === t.id); if (r) { r.classList.add('d3'); r.dataset.n = T.length - i; L.prepend(r); } });
    c.querySelectorAll('.t4-close').forEach(e => e.remove()); pt.call(this, c);
    const h = new Date().getHours(), x = lsGet('pusula.fl30x', ''), box = c.querySelector('.p26') || c, pd = pmDay30(), k = h >= 5 && h < 12 && !fl30Get(today()).am ? 'am' : (h >= 19 || h < 4) && !dayDone(pd) ? 'pm' : '', hd = box.querySelector('.h26'), C = (act, ic, t, s, hide, kk) => el26('<div class="fc30"><button data-act="' + act + '"' + (kk ? ' data-k="' + kk + '"' : '') + '>' + icon(ic) + '<span><b>' + t + '</b><small>' + s + '</small></span></button><button class="icon-btn" data-act="' + hide + '" data-k="' + (kk || '') + '" aria-label="' + Lx('Bugünlük gizle', 'Hide for today') + '">' + icon('x', 'sm') + '</button></div>');
    const put = e => hd ? hd.after(e) : box.prepend(e);
    const fk = k && x !== k + today(); if (fk) put(C('fl30', k === 'am' ? 'sun30' : 'moon', k === 'am' ? Lx('Güne başla', 'Start the day') : Lx('Günü kapat', 'Close the day'), k === 'am' ? Lx('2 dakika: kalanlar, 3 iş, uyku', '2 min: leftovers, three tasks, sleep') : Lx('2 dakika: kalanlar, ruh hâli, yarının 3 işi', '2 min: leftovers, mood, tomorrow'), 'fl30-hide', k));
    if (!fk && rvDue30() && lsGet('pusula.rv30x', '') !== rvKey30()) put(C('rv30', 'chart25', Lx('Haftayı değerlendir', 'Review your week'), Lx('Ne bitti, ne sarktı, sıradaki 3 hedef', 'Done, slipped, next three goals'), 'rv30-hide'));
  };
})();

/* Ekran arayüzünde seçili bölümün simgesi görünür kalsın */
(function () { const rn = render; window.render = function () { const r = rn.apply(this, arguments), n = $('#view .sb27 nav'), o = n && n.querySelector('.on'); if (o && n.scrollWidth > n.clientWidth) n.scrollLeft = o.offsetLeft - n.offsetLeft - n.clientWidth / 2 + 17; return r; }; })();
