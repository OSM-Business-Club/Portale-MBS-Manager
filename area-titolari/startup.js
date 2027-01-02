/* START-UP MBS MANAGER (2026-12-30): ingresso nel percorso per i nuovi manager.
   Una Start-Up = Momento 1 (2 giorni) + Momento 2 (3 giorni). Ogni trimestre una nella sede di OSM Partner Bologna e una in quella di OSM Partner MC2.
   Dati: state.startupMM = { edizioni:{ '2027-1-bo':{ g1..g5:'AAAA-MM-GG' } }, sedi:{ bo:{indirizzo} }, persone:{ chiave:{ ed, nome, azienda, p1..p5:true } } }
   ed = '' non prevista, 'scegli' da iscrivere, oppure l'edizione. */
var StartUpMM = (function () {
  var SEDI = { bo: { citta: 'Bologna', nome: 'Sede OSM Partner Bologna', indirizzo: 'Via Persicetana Vecchia 24, Bologna' }, pd: { citta: 'Martellago', nome: 'Sede OSM Partner MC2', indirizzo: 'Via Castellana 94/B, Martellago (VE)' } };
  var MOMENTI = [{ n: 1, giorni: [1, 2] }, { n: 2, giorni: [3, 4, 5] }];
  function S() { return state.startupMM || {}; }
  function M() { var s = state.startupMM = state.startupMM || {}; ['edizioni', 'sedi', 'persone'].forEach(function (k) { if (!s[k]) s[k] = {}; }); return s; }
  function indirizzo(k) { var x = (S().sedi || {})[k]; return x && x.indirizzo !== undefined ? x.indirizzo : SEDI[k].indirizzo; }
  function ed(id) { var p = String(id || '').split('-'); if (!SEDI[p[2]]) return null; var d = (S().edizioni || {})[id] || {}; return { id: id, anno: p[0], trim: +p[1], k: p[2], sede: SEDI[p[2]].nome, citta: SEDI[p[2]].citta, indirizzo: indirizzo(p[2]), giorni: [1, 2, 3, 4, 5].map(function (n) { return d['g' + n] || ''; }) }; }
  function anni() { var y = new Date().getFullYear(), da = 2027, a = Math.max(da, y + 1), r = []; for (; da <= a; da++) r.push(String(da)); return r; }
  function elenco(anno) { var r = []; [1, 2, 3, 4].forEach(function (t) { ['bo', 'pd'].forEach(function (k) { r.push(anno + '-' + t + '-' + k); }); }); return r; }
  function nomeEd(e) { return e.trim + '° trimestre ' + e.anno + ', ' + e.citta; }
  function persona(k) { return (S().persone || {})[k] || {}; }
  function fatto(p, m) { return m.giorni.every(function (g) { return p['p' + g]; }); }
  function stato(p) { return p.ed === 'scegli' ? 'Da iscrivere' : !ed(p.ed) ? '' : MOMENTI.every(function (m) { return fatto(p, m); }) ? 'Completata' : fatto(p, MOMENTI[0]) ? 'Momento 1 completato' : 'Iscritto'; }
  function oggi() { var d = new Date(); return d.getFullYear() + '-' + ('0' + (d.getMonth() + 1)).slice(-2) + '-' + ('0' + d.getDate()).slice(-2); }
  function date(e) { return MOMENTI.map(function (m) { return m.giorni.map(function (g) { return e.giorni[g - 1]; }).filter(Boolean); }); }
  // Quello che vede il titolare
  function scheda(k) {
    var p = persona(k), e = ed(p.ed); if (!p.ed) return null;
    if (e) return { stato: stato(p), quando: nomeEd(e), sede: e.sede, indirizzo: e.indirizzo, momenti: MOMENTI.map(function (m, i) { return { giorni: date(e)[i], fatto: fatto(p, m), presenze: m.giorni.map(function (g) { return !!p['p' + g]; }) }; }) };
    var t = oggi(), pros = []; anni().forEach(function (a) { elenco(a).forEach(function (id) { var x = ed(id); if (x.giorni[0] && x.giorni[0] > t) pros.push({ quando: nomeEd(x), sede: x.sede, indirizzo: x.indirizzo, momenti: date(x) }); }); });
    return { stato: 'Da iscrivere', prossime: pros.sort(function (a, b) { return a.momenti[0][0] < b.momenti[0][0] ? -1 : 1; }).slice(0, 4) };
  }
  function scrivi(k, d) { var P = M().persone; P[k] = Object.assign({}, P[k], d); save(); }
  function opzioni(scelta) { var esc = function (s) { return escHtml(String(s)); }; return '<option value="">Non prevista</option><option value="scegli"' + (scelta === 'scegli' ? ' selected' : '') + '>Da iscrivere: mostra le prossime date</option>' + anni().map(function (a) { return '<optgroup label="' + a + '">' + elenco(a).map(function (id) { return '<option value="' + id + '"' + (id === scelta ? ' selected' : '') + '>' + esc(nomeEd(ed(id))) + '</option>'; }).join('') + '</optgroup>'; }).join(''); }

  /* ---- Pagina Start-Up del portale ---- */
  var nav = document.getElementById('nav-iscritti'), pag = document.getElementById('page-iscritti'), pg = null, anno = '';
  if (nav && pag) {
    var b = document.createElement('button'); b.className = 'nav-btn'; b.id = 'nav-startup'; b.textContent = 'Start-Up'; b.addEventListener('click', function () { window.showPage('startup'); }); nav.insertAdjacentElement('afterend', b);
    pg = document.createElement('div'); pg.className = 'page'; pg.id = 'page-startup';
    pg.innerHTML = '<div class="section-wrap"><div class="section-header"><div><div class="section-title"><span>Start-Up</span></div><div class="section-subtitle">L\'ingresso dei nuovi manager: i fondamenti per capire il nostro metodo di studio e la tecnologia. Una Start-Up è fatta di due momenti, il primo di 2 giorni e il secondo di 3. Ce n\'è una a trimestre in ogni sede.</div></div></div><div id="su-corpo"></div></div>';
    pag.insertAdjacentElement('afterend', pg);
    var st = document.createElement('style');
    st.textContent = '#su-corpo label{color:var(--testo-chiaro);font-size:.88rem}#su-corpo input:not([type=checkbox]),#su-corpo select{font:inherit;min-height:44px;padding:8px 10px;border-radius:8px;border:1px solid var(--accento-border);background:transparent;color:var(--testo-chiaro);max-width:100%;width:100%}#su-corpo select option,#su-corpo select optgroup{color:#1c1c1c}#su-corpo p{color:var(--testo-muted);font-size:.9rem;line-height:1.5}#su-corpo h3{color:var(--testo-chiaro);font-size:1.15rem;margin:30px 0 12px}#su-corpo h4{color:var(--testo-chiaro);font-size:1.02rem}#su-corpo h5{color:var(--testo-chiaro);font-size:.92rem;margin:16px 0 6px}.su-barra{display:grid;grid-template-columns:110px minmax(200px,1.5fr) minmax(200px,1.2fr) auto;gap:12px;align-items:end}.su-barra label{display:grid;gap:4px}.su-due{display:grid;grid-template-columns:1fr 1fr;gap:18px}.su-ed{border:1px solid var(--accento-border);border-radius:12px;padding:18px;min-width:0}.su-date{display:grid;grid-template-columns:repeat(auto-fill,minmax(140px,1fr));gap:8px}.su-p{display:grid;grid-template-columns:minmax(0,1fr) auto auto;gap:6px 14px;align-items:center;padding:10px 0;border-top:1px solid var(--accento-border);color:var(--testo-chiaro);font-size:.92rem}.su-p>div:first-child{overflow-wrap:anywhere}.su-p small{color:var(--testo-muted)}.su-g{display:flex;gap:4px}.su-g label{display:grid;justify-items:center;gap:2px;font-size:.78rem!important;min-width:28px;min-height:44px;align-content:center;cursor:pointer}.su-g label:nth-child(3){border-left:1px solid var(--accento-border);padding-left:6px}.su-g input{width:20px;height:20px;accent-color:var(--accento)}.su-p .btn{min-width:44px;min-height:44px;justify-content:center}.su-sedi{display:grid;grid-template-columns:1fr 1fr;gap:18px;margin-top:10px}.su-sedi label{display:grid;gap:4px}@media(max-width:900px){.su-barra,.su-due,.su-sedi{grid-template-columns:1fr}}@media(max-width:480px){.su-p{grid-template-columns:minmax(0,1fr) auto}.su-p>div:first-child{grid-column:1/-1}}';
    document.head.appendChild(st);
    var prima = window.showPage;
    window.showPage = function (n) { var r = prima.apply(this, arguments); if (n === 'startup' && pg.classList.contains('active')) disegna(); return r; };
  }
  function tutti() { // ogni persona del portale, una volta sola
    var v = {}, metti = function (x, az) { var n = (x.nome || '').trim(), c = (x.cognome || '').trim(); if (!n && !c) return; var k = _chiaveMM(n, c, az); if (!v[k]) v[k] = { k: k, nome: (c + ' ' + n).trim(), azienda: az || '' }; };
    (state.partners || []).forEach(function (p) { (p.consulenti || []).forEach(function (c) { (c.aziende || []).forEach(function (a) { (a.persone || []).forEach(function (x) { metti(x, a.name); }); }); }); });
    (state.iscritti || []).forEach(function (x) { metti(x, x.azienda); });
    return Object.keys(v).map(function (k) { return v[k]; }).sort(function (a, b) { return a.nome.localeCompare(b.nome, 'it'); });
  }
  function disegna() {
    var box = document.getElementById('su-corpo'), esc = function (s) { return escHtml(String(s == null ? '' : s)); }, gente = tutti(), P = S().persone || {}; if (!anno) anno = anni().find(function (a) { return a >= String(new Date().getFullYear()); });
    var perK = {}; gente.forEach(function (x) { perK[x.k] = x; }); var dati = function (k) { return perK[k] || { k: k, nome: P[k].nome || k, azienda: P[k].azienda || '' }; };
    var dentro = function (id) { return Object.keys(P).filter(function (k) { return P[k].ed === id; }).map(dati).sort(function (a, b) { return a.nome.localeCompare(b.nome, 'it'); }); };
    var liberi = gente.filter(function (x) { return !ed(persona(x.k).ed); }), attesa = liberi.filter(function (x) { return persona(x.k).ed === 'scegli'; });
    var h = '<div class="su-barra"><label>Anno<select id="su-anno">' + anni().map(function (a) { return '<option' + (a === anno ? ' selected' : '') + '>' + a + '</option>'; }).join('') + '</select></label><label>Manager da iscrivere<select id="su-chi"><option value="">Scegli il manager</option>' + (attesa.length ? '<optgroup label="Da iscrivere">' + attesa.map(opt).join('') + '</optgroup>' : '') + '<optgroup label="Tutti gli altri">' + liberi.filter(function (x) { return attesa.indexOf(x) < 0; }).map(opt).join('') + '</optgroup></select></label><label>Start-Up<select id="su-dove">' + elenco(anno).map(function (id) { return '<option value="' + id + '">' + esc(nomeEd(ed(id))) + '</option>'; }).join('') + '</select></label><button class="btn btn-primary" id="su-ok" style="min-height:44px;justify-content:center">Iscrivi</button></div>';
    if (attesa.length) h += '<p style="margin-top:12px"><strong>Ancora da iscrivere:</strong> ' + esc(attesa.map(function (x) { return x.nome; }).join(', ')) + '.</p>';
    function opt(x) { return '<option value="' + esc(x.k) + '">' + esc(x.nome + (x.azienda ? ' (' + x.azienda + ')' : '')) + '</option>'; }
    [1, 2, 3, 4].forEach(function (t) {
      h += '<h3>' + t + '° trimestre ' + anno + '</h3><div class="su-due">' + ['bo', 'pd'].map(function (k) {
        var e = ed(anno + '-' + t + '-' + k), l = dentro(e.id);
        return '<section class="su-ed" data-ed="' + e.id + '"><h4>' + e.citta + '</h4><p>' + e.sede + '</p>' + MOMENTI.map(function (m) { return '<h5>Momento ' + m.n + ', ' + m.giorni.length + ' giorni</h5><div class="su-date">' + m.giorni.map(function (g, i) { return '<label>Giorno ' + (i + 1) + '<input type="date" data-g="' + g + '" value="' + esc(e.giorni[g - 1]) + '"></label>'; }).join('') + '</div>'; }).join('')
          + '<h5>' + (l.length ? 'Iscritti: ' + l.length : 'Nessun iscritto') + '</h5>' + (l.length ? '<p>Spunta i giorni in cui era presente: 1 e 2 sono il Momento 1, da 3 a 5 il Momento 2.</p>' : '') + l.map(function (x) { var p = P[x.k]; return '<div class="su-p" data-k="' + esc(x.k) + '"><div><strong>' + esc(x.nome) + '</strong><br><small>' + esc(x.azienda) + (x.azienda ? ', ' : '') + stato(p).toLowerCase() + '</small></div><div class="su-g">' + [1, 2, 3, 4, 5].map(function (g) { return '<label>' + g + '<input type="checkbox" data-p="' + g + '" aria-label="Presente il giorno ' + g + '"' + (p['p' + g] ? ' checked' : '') + '></label>'; }).join('') + '</div><button class="btn btn-ghost" aria-label="Togli ' + esc(x.nome) + ' da questa Start-Up">×</button></div>'; }).join('') + '</section>';
      }).join('') + '</div>';
    });
    h += '<h3>Indirizzi delle sedi</h3><div class="su-sedi">' + Object.keys(SEDI).map(function (k) { return '<label>' + SEDI[k].nome + '<input type="text" maxlength="160" data-sede="' + k + '" placeholder="Via, numero, città" value="' + esc(indirizzo(k)) + '"></label>'; }).join('') + '</div>';
    box.innerHTML = h; var q = function (s) { return box.querySelector(s); };
    q('#su-anno').onchange = function () { anno = this.value; disegna(); };
    q('#su-ok').onclick = function () { var k = q('#su-chi').value, d = q('#su-dove').value; if (!k) { toast('Scegli prima il manager'); return; } scrivi(k, { ed: d, nome: perK[k].nome, azienda: perK[k].azienda }); disegna(); toast('Iscrizione fatta: ' + perK[k].nome + ', ' + nomeEd(ed(d))); };
    box.querySelectorAll('[data-sede]').forEach(function (i) { i.onchange = function () { M().sedi[i.dataset.sede] = { indirizzo: i.value.trim() }; save(); }; });
    box.querySelectorAll('[data-ed]').forEach(function (s) {
      var id = s.dataset.ed;
      s.querySelectorAll('[data-g]').forEach(function (i) { i.onchange = function () {
        var g = +i.dataset.g, E = M().edizioni, d = E[id] = Object.assign({}, E[id]); d['g' + g] = i.value;
        var m = MOMENTI.find(function (x) { return x.giorni.indexOf(g) >= 0; });
        if (i.value && g === m.giorni[0]) m.giorni.slice(1).forEach(function (n, j) { if (d['g' + n]) return; var x = new Date(i.value + 'T12:00'); x.setDate(x.getDate() + j + 1); d['g' + n] = x.getFullYear() + '-' + ('0' + (x.getMonth() + 1)).slice(-2) + '-' + ('0' + x.getDate()).slice(-2); });
        save(); var tr = id.split('-'), l = [1, 2, 3, 4, 5].map(function (n) { return d['g' + n]; }).filter(Boolean);
        s.querySelectorAll('[data-g]').forEach(function (z) { z.value = d['g' + z.dataset.g] || ''; });
        if (l.some(function (x, j) { return j && x <= l[j - 1]; })) toast('Controlla le date: non sono in ordine'); else if (i.value && (i.value.slice(0, 4) !== tr[0] || Math.ceil(+i.value.slice(5, 7) / 3) !== +tr[1])) toast('Data salvata, ma è fuori dal ' + tr[1] + '° trimestre ' + tr[0]);
      }; });
      s.querySelectorAll('.su-p').forEach(function (r) {
        var k = r.dataset.k;
        r.querySelectorAll('[data-p]').forEach(function (c) { c.onchange = function () { var d = {}; d['p' + c.dataset.p] = c.checked; scrivi(k, d); r.querySelector('small').textContent = (dati(k).azienda ? dati(k).azienda + ', ' : '') + stato(persona(k)).toLowerCase(); }; });
        r.querySelector('button').onclick = function () { var n = dati(k).nome; if (!confirm('Togliere ' + n + ' da questa Start-Up? Le presenze restano salvate e tornano se lo iscrivi di nuovo.')) return; scrivi(k, { ed: 'scegli' }); disegna(); };
      });
    });
  }
  return { scheda: scheda, persona: persona, stato: stato, opzioni: opzioni, scrivi: scrivi };
})();
