/* AREA TITOLARI, parte interna al portale MBS Manager (2026-12-30).
   Prepara la scheda di un'azienda con i soli dati da mostrare, la fa vedere in anteprima e la pubblica
   in mbsm-titolari/{idAzienda}. Gli accessi stanno in mbsm-titolari-accessi/{email}.
   NON usare accessoOsmCreaAccount per i titolari: abiliterebbe la persona a TUTTI i portali OSM. */
(function () {
  var nav = document.getElementById('nav-statistiche'), pag = document.getElementById('page-statistiche');
  if (!nav || !pag) return;
  var b = document.createElement('button'); b.className = 'nav-btn'; b.id = 'nav-titolari'; b.textContent = 'Area titolari'; b.addEventListener('click', function () { window.showPage('titolari'); }); nav.insertAdjacentElement('afterend', b);
  var pg = document.createElement('div'); pg.className = 'page'; pg.id = 'page-titolari';
  pg.innerHTML = '<div class="section-wrap"><div class="section-header"><div><div class="section-title">Area <span>titolari</span></div><div class="section-subtitle">Scegli che cosa vede il titolare, controlla l\'anteprima e pubblica. Finché non pubblichi, il titolare vede la versione precedente.</div></div></div><div id="tit-corpo"></div></div>';
  pag.insertAdjacentElement('afterend', pg);
  var st = document.createElement('style');
  st.textContent = '#page-titolari{--cf-top:66px}.modo-consulente #page-titolari{--cf-top:8px}.tit-riga{display:flex;flex-wrap:wrap;gap:12px;align-items:center}.tit-box{border:1px solid var(--accento-border);border-radius:12px;padding:20px;margin-top:18px}.tit-box h3{font-size:1.05rem;margin-bottom:12px;color:var(--testo-chiaro)}.tit-box label{display:flex;gap:10px;align-items:center;min-height:36px;color:var(--testo-chiaro);font-size:.92rem}.tit-box input[type=checkbox]{width:18px;height:18px;accent-color:var(--accento);flex:none}.tit-box textarea,.tit-box input[type=text],.tit-box input[type=email]{width:100%;font:inherit;padding:10px 12px;border-radius:8px;border:1px solid var(--accento-border);background:transparent;color:var(--testo-chiaro)}.tit-box p,.tit-stato{color:var(--testo-muted);font-size:.88rem;line-height:1.5}.tit-due{display:grid;grid-template-columns:1fr 1fr;gap:0 28px}.tit-acc{display:flex;flex-wrap:wrap;gap:8px 14px;align-items:center;padding:10px 0;border-bottom:1px solid var(--accento-border)}.tit-acc div{flex:1 1 220px;color:var(--testo-chiaro);overflow-wrap:anywhere}.tit-ant{position:fixed;inset:0;z-index:9990;background:#051842;display:grid;grid-template-rows:auto 1fr}.tit-ant>div{display:flex;flex-wrap:wrap;gap:12px;align-items:center;justify-content:space-between;padding:10px 18px;color:#fff}.tit-ant iframe{width:100%;height:100%;border:0;background:#fff}.tit-box h4{font-size:.95rem;margin:22px 0 8px;color:var(--testo-chiaro)}.tit-box input[type=number],.tit-box input[type=month],.tit-box input[type=date],.tit-box select{font:inherit;padding:10px 12px;border-radius:8px;border:1px solid var(--accento-border);background:var(--ip-fondo,transparent);color:var(--testo-chiaro);min-height:44px;max-width:100%}.tit-box .ip-c{display:grid;grid-template-columns:minmax(0,1fr);min-width:0;gap:4px;font-size:.85rem;align-items:end;min-height:0}.ip-val{display:grid;grid-template-columns:repeat(auto-fill,minmax(128px,1fr));gap:12px;margin-top:12px;align-items:end}.ip-val input{width:100%}.ip-val input.ip-no{border-color:#c0264b}.ip-riga{display:grid;grid-template-columns:minmax(180px,1.2fr) minmax(180px,1.6fr) 160px auto;gap:10px;align-items:center;padding:10px 0;border-bottom:1px solid var(--accento-border)}.ip-riga input,.ip-riga select{width:100%!important}.tit-box .ip-riga input[type=checkbox]{width:18px!important}.tit-box .ip-rif{grid-column:1/-1;flex-wrap:wrap;align-items:center;gap:8px;font-size:.9rem;color:var(--testo-muted)}.ip-rif .btn{padding:4px 12px;min-height:36px!important}.tit-box .ip-rif select{width:auto!important;min-height:40px}.man-riga{display:grid;grid-template-columns:60px minmax(180px,1fr) minmax(200px,1.6fr);gap:18px;align-items:center;padding:12px 0;border-bottom:1px solid var(--accento-border)}.man-riga b{display:block;margin-bottom:6px;color:var(--testo-chiaro);overflow-wrap:anywhere}.man-cop img{display:block;border-radius:3px;box-shadow:0 0 0 1px var(--accento-border)}.man-cop span{font-size:.75rem;color:var(--testo-muted)}.tit-box .man-riga select{width:100%}@media(max-width:700px){.man-riga{grid-template-columns:60px 1fr}.man-riga textarea{grid-column:1/-1}}.ip-svil:empty{display:none}.ip-svil{--riga:#dfe4ef;--blu:#08235b;--fuc:#b3458c;--fuc2:#93316f;--grigio:#8793ad;background:#fff;color:#2a3654;border:1px solid var(--accento-border);border-radius:12px;padding:22px;margin-top:18px}.tit-box .ip-svil p{color:#3d4966;font-size:.95rem;margin-top:6px}.ip-svil h2,.ip-svil h3,.tit-box .ip-svil h3{color:var(--blu);margin:0 0 6px;font-size:1.15rem}.tit-box .ip-svil h3{font-size:1rem;margin-top:18px}.ip-svil .avanza{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,240px),1fr));gap:12px 36px;align-items:center;background:#f1f3f9;border-radius:10px;padding:16px 20px;margin-top:12px}.ip-svil .avanza div>div{display:grid;grid-template-columns:1fr auto;gap:4px 12px;margin:6px 0}.ip-svil .esito-p{font-size:1.3rem;color:#17784f}.ip-svil .esito-p.tardi{color:#a8481a}.ip-svil .barra{grid-column:1/-1;height:8px;border-radius:4px;background:#dbe1ee;overflow:hidden}.ip-svil .barra i{display:block;height:100%;border-radius:4px;background:var(--fuc)}.ip-svil .attese .barra i{background:var(--grigio)}.ip-svil .graf{margin-top:12px}.ip-svil .graf svg{display:block;width:100%;height:auto;overflow:visible}.ip-svil .graf text{font-size:13px;fill:#5a6784}.ip-svil .leg{display:flex;flex-wrap:wrap;gap:4px 22px;font-size:.9rem}.ip-svil .leg span{display:inline-flex;align-items:center;gap:8px}.ip-svil .leg i{width:22px;border-top:3px solid}.ip-svil .leg i.t{border-top-style:dashed}.ip-svil summary{cursor:pointer;color:var(--fuc2);font-weight:600;min-height:44px;display:inline-flex;align-items:center}.ip-svil .tab{overflow-x:auto}.ip-svil table{border-collapse:collapse;min-width:100%;font-size:.9rem;background:none}.ip-svil th,.ip-svil td{padding:8px 10px!important;text-align:right;border-bottom:1px solid var(--riga)!important;white-space:nowrap;color:#2a3654!important;background:none!important}.ip-svil th:first-child{text-align:left}.ip-pers{display:flex;flex-wrap:wrap;gap:10px;margin:12px 0 16px}.ip-pers button{flex:0 1 250px;text-align:left;display:grid;gap:2px;padding:12px 16px;min-height:44px;border-radius:10px;border:1px solid var(--accento-border);background:transparent;color:var(--testo-chiaro);font:inherit;cursor:pointer;overflow-wrap:anywhere}.ip-pers button:hover{border-color:var(--accento)}.ip-pers button[aria-pressed=true]{border-color:var(--accento);box-shadow:inset 0 0 0 1px var(--accento)}.ip-pers span{font-size:.85rem;color:var(--testo-muted)}.ip-pers .si{color:#17784f;font-weight:600}html:not(.tema-chiaro) .ip-pers .si{color:#8fe0b4}.ip-riga.ip-altri{grid-template-columns:minmax(180px,1fr) 170px auto}.ip-riga>div{display:flex;gap:6px}.ip-riga .btn{min-width:44px;min-height:44px;justify-content:center}.tit-box .ipro{display:grid;grid-template-columns:minmax(0,1fr) 290px;gap:18px;align-items:center;background:#f0f0f0;border-radius:12px;padding:18px 16px;max-width:1180px}.tit-box .ipro.senza{grid-template-columns:1fr}.tit-box .ipg svg{display:block;width:100%;height:auto}.ipg text{font-size:12px;fill:#333}.ipg .nm{font-size:16px;font-weight:600;fill:#1c1c1c}.ipg .pa{font-size:11px}.ipg .vl{font-size:13px;font-weight:700;fill:#1c1c1c}.tit-box .ip-ins{list-style:none;padding:0;margin:14px 0;display:grid;gap:8px;font-size:.9rem;color:var(--testo-chiaro)}.ip-ins b{display:block}.tit-box .ip-leg{font-size:.9rem;color:var(--testo-chiaro)}.ip-leg{display:flex;flex-wrap:wrap;gap:4px 24px;margin:10px 0}.ip-leg span{display:inline-flex;align-items:center;gap:8px;font-weight:600}.ip-leg i{width:18px;height:12px;border-radius:2px;background:linear-gradient(90deg,#f0038c,#26001a)}.ip-leg .tt{background:linear-gradient(90deg,#3f6fd8,#08235b)}.duo{border-collapse:collapse;width:100%;min-width:0!important;font-size:.9rem;color:#2b2b2b}.duo th,.duo td{padding:7px 3px!important;border-bottom:1px solid #8d8d8d!important;white-space:normal!important;color:#2b2b2b!important;text-align:right;line-height:1.25;background:none!important}.duo tr th:first-child{text-align:left}.duo th{text-transform:none!important;letter-spacing:0!important}.duo td{font-weight:700}@media(max-width:900px){.tit-box .ipro{grid-template-columns:1fr}}.su-riga{display:grid;grid-template-columns:minmax(150px,1fr) minmax(200px,1.6fr) 190px;gap:10px 16px;align-items:center;padding:10px 0;border-bottom:1px solid var(--accento-border);color:var(--testo-chiaro);font-size:.92rem}@media(max-width:760px){.su-riga{grid-template-columns:1fr}}.ip-foto{margin-top:12px}.ip-foto summary{cursor:pointer;min-height:44px;display:flex;align-items:center;color:var(--testo-chiaro);font-size:.9rem}.ip-foto img{display:block;width:100%;max-width:980px;height:auto;border-radius:8px;background:#fff}.dip-riga{display:grid;grid-template-columns:minmax(220px,1.6fr) 160px minmax(180px,1.4fr);gap:10px;align-items:center;padding:8px 0;border-bottom:1px solid var(--accento-border)}.dip-riga input:not([type=checkbox]){width:100%}.dip-punto{display:flex;gap:8px;margin-top:8px}.dip-punto .btn{min-width:44px;justify-content:center}.ip-let{margin:14px 0 0;padding-left:20px;font-size:.9rem;line-height:1.6;color:var(--testo-chiaro)}@media(max-width:760px){.tit-due,.ip-riga,.ip-riga.ip-altri,.dip-riga{grid-template-columns:1fr}}';
  document.head.appendChild(st);

  var scelta = '', pubblicata = null, accessi = [], problema = '', giro = 0;
  var esc = function (s) { return escHtml(s == null ? '' : String(s)); };
  function sess() { return getAuthSession() || {}; }
  function opz(id) { return (state.areaTitolari || {})[id] || {}; }
  function salvaOpz(id, k, v) { if (!state.areaTitolari) state.areaTitolari = {}; state.areaTitolari[id] = Object.assign({}, state.areaTitolari[id] || {}); state.areaTitolari[id][k] = v; save(); }
  function numero(v) { var s = String(v == null ? '' : v).replace(/[%€\s]/g, ''); if (!s) return null; if (/^-?\d{1,3}(\.\d{3})+(,\d+)?$/.test(s)) s = s.replace(/\./g, ''); s = s.replace(',', '.'); return /^-?\d+(\.\d+)?$/.test(s) ? parseFloat(s) : null; }
  function indice(ed) { var p = String(ed || '').trim().toLowerCase().split(/\s+/); return (parseInt(p[1], 10) || 0) * 12 + _MESI_LUNGHI_MM.indexOf(p[0]); }
  function partnerDi(id) { var r = ''; (state.partners || []).forEach(function (p) { (p.consulenti || []).forEach(function (c) { (c.aziende || []).forEach(function (a) { if (a.id === id) r = p.name || ''; }); }); }); return r; }
  function conDate(id) { var o = opz(id); return o.date !== undefined ? o.date : !/mc\s*2|mc²|triveneto|padova|veneto/i.test(partnerDi(id)); }

  function personeDi(az) {
    var n = _statNormAz(az.name), viste = {}, out = [];
    var metti = function (x, azienda) { var nome = (x.nome || '').trim(), cog = (x.cognome || '').trim(); if (!nome && !cog) return; var k = _chiaveMM(nome, cog, az.name); if (viste[k]) return; viste[k] = 1; out.push({ nome: nome, cognome: cog, azienda: azienda, chiave: k }); };
    (state.iscritti || []).concat(state.debriefing || [], state.statisticheObiettivi || []).forEach(function (x) { if (_statNormAz(x.azienda) === n) metti(x, x.azienda); });
    (state.partners || []).forEach(function (p) { (p.consulenti || []).forEach(function (c) { (c.aziende || []).forEach(function (a) { if (a.id === az.id) (a.persone || []).forEach(function (x) { metti(x, a.name); }); }); }); });
    return out.sort(function (a, b) { return (a.cognome + a.nome).localeCompare(b.cognome + b.nome, 'it'); });
  }
  function schedaPersona(p) {
    var av = _avanzamentoCorsiMM(p.nome, p.cognome, p.azienda), key = _chiaveMM(p.nome, p.cognome, p.azienda), ora = new Date(), oggi = ora.getFullYear() * 12 + ora.getMonth();
    var isc = (state.iscritti || []).filter(function (i) { return _iscKeyMM(i) === key; }).sort(function (a, b) { return indice(_edMM(a)) - indice(_edMM(b)); });
    var d = (state.debriefing || []).find(function (x) { return _iscKeyMM(x) === key; }) || {}, conCorso = isc.filter(function (i) { return i.corso; });
    var attuale = conCorso.length ? conCorso[conCorso.length - 1].corso : (d.manualeInStudio && d.manualeInStudio.nome) || '';
    var nomi = _corsiCartellinaMM().slice();
    Object.keys(av.corsi).forEach(function (c) { if (_inCartellinaMM(c) && av.corsi[c].pct > 0 && !nomi.some(function (n) { return _normMM(n) === _normMM(c); })) nomi.push(c); });
    // Altri manuali: quelli aggiunti a mano per questa persona e quelli registrati ma tolti dalla cartellina
    var aggiunti = {}; ((ip(p.idAz || scelta).manager[p.chiave] || {}).altri || []).forEach(function (o) { var n = (o.nome || '').trim(); if (n) aggiunti[_normMM(n)] = { nome: n, mese: o.mese || '' }; });
    var info = function (o) { var m = state.manuali || {}, k = Object.keys(m).find(function (x) { return _normMM(x) === _normMM(o.nome); }), x = m[k] || {}; if (x.copertina) o.cop = x.copertina; if ((x.descrizione || '').trim()) o.descr = x.descrizione.trim(); return o; };
    var altri = Object.keys(aggiunti).filter(function (k) { return !nomi.some(function (n) { return _normMM(n) === k; }); }).map(function (k) { return { nome: aggiunti[k].nome, pct: 100, quando: aggiunti[k].mese }; });
    Object.keys(av.corsi).forEach(function (c) { if (_inCartellinaMM(c) || !(av.corsi[c].pct > 0) || /open.?day/i.test(c) || aggiunti[_normMM(c)]) return; altri.push({ nome: c, pct: Math.round(av.corsi[c].pct), testo: av.corsi[c].pct < 100 && av.corsi[c].esercizio !== null && _infoManualeMM(c).tot > 0 ? _testoEsercizioMM(c, av.corsi[c].esercizio, 'Esercizio') : '' }); });
    var manuali = nomi.map(function (c) {
      var fatto = aggiunti[_normMM(c)]; if (fatto) return { nome: c, pct: 100, attuale: false, testo: '', quando: fatto.mese };
      var v = _voceAvMM(av, c), pct = v ? Math.round(v.pct) : 0, t = [];
      if (v && pct > 0 && pct < 100 && v.esercizio !== null && _infoManualeMM(c).tot > 0) t.push(_testoEsercizioMM(c, v.esercizio, 'Esercizio'));
      if (v && pct < 100 && v.pct > v.prima) t.push('+' + Math.round(v.pct - v.prima) + '% nell\'ultimo mese registrato');
      return { nome: c, pct: pct, attuale: !!attuale && _normMM(c) === _normMM(attuale), testo: t.join(', ') };
    });
    manuali.forEach(info); altri.forEach(info);
    // evoluzione: media di tutti i manuali alla fine di ogni mese registrato
    var tr = (d.corsiTracciati || []).filter(function (c) { return c && c.nomeCorso && _inCartellinaMM(c.nomeCorso); }), mesi = {};
    tr.forEach(function (c) { (c.storico || []).forEach(function (v) { if (v && v.mese) mesi[v.mese] = 1; }); });
    var evo = Object.keys(mesi).sort().map(function (m) {
      var per = {}; tr.forEach(function (c) { var u = (c.storico || []).filter(function (v) { return v && (!v.mese || v.mese <= m); }).pop(); if (u) { var k = _normMM(c.nomeCorso); per[k] = Math.max(per[k] || 0, _pctVoceMM(u, c.nomeCorso)); } });
      var s = 0; nomi.forEach(function (n) { s += aggiunti[_normMM(n)] && (!aggiunti[_normMM(n)].mese || aggiunti[_normMM(n)].mese <= m) ? 100 : per[_normMM(n)] || 0; }); return { mese: m, pct: nomi.length ? Math.round(s / nomi.length) : 0 };
    });
    var pres = {}; isc.forEach(function (i) { var e = _edMM(i), k = indice(e); if (!e) return; var s = _presenteMM(i) ? 'presente' : k >= oggi ? 'iscritto' : 'assente'; if (pres[e] !== 'presente') pres[e] = s; });
    var ps = _personaStatMM(p.nome, p.cognome, p.azienda);
    var stat = ((ps && ps.statistiche) || []).filter(function (s) { return (s.nome || '').trim(); }).map(function (s) {
      var val = _valoriStatMM(s);
      (s.periodi || []).forEach(function (x) { var q = String(x.label || '').trim().toLowerCase().match(/^([a-z]{3})[a-z]*\s+(\d{4})$/), v = numero(x.valore); if (!q || v === null) return; var m = _MESI_LUNGHI_MM.findIndex(function (z) { return z.slice(0, 3) === q[1]; }); if (m < 0) return; if (!val[q[2]]) val[q[2]] = Array(12).fill(null); if (val[q[2]][m] === null) val[q[2]][m] = v; });
      return { nome: s.nome.trim(), tipo: s.tipo === 'percentuale' ? 'percentuale' : 'numero', obPersonale: numero(s.obiettivoPersonale), obTitolare: numero(s.obiettivoTitolare), valori: val };
    });
    return { nome: (p.nome + ' ' + p.cognome).trim(), id: p.chiave, primo: p.nome || p.cognome, ruolo: _ruoloMM(p.nome, p.cognome, p.azienda) || '', media: nomi.length ? Math.round(manuali.reduce(function (s, m) { return s + m.pct; }, 0) / nomi.length) : 0, manuali: manuali, altri: altri, evoluzione: evo, progetto: progetto(p.idAz, p), diploma: diploma(p.chiave, isc), startup: StartUpMM.scheda(p.chiave), descrizione: descrDi(p.idAz, p.chiave).trim(),
      presenze: Object.keys(pres).sort(function (a, b) { return indice(a) - indice(b); }).map(function (e) { return { edizione: e, stato: pres[e] }; }), statistiche: stat };
  }
  /* ---- Diploma ---- state.diplomaMM = { punti:[{id,testo}], persone:{ chiave:{ idPunto:{fatto,data,prova} } } }. "prova" resta interna. */
  function tuttiDip() { return (state.diplomaMM || {}).punti || IPROFILE.DIPLOMA; } // finché non li modifichi valgono i 12 requisiti del foglio
  function puntiDip() { return tuttiDip().filter(function (x) { return (x.testo || '').trim(); }); }
  function diploma(k, isc) {
    var fatti = ((state.diplomaMM || {}).persone || {})[k] || {}, preso = isc.some(function (i) { return String(i.tipo || '').toLowerCase() === 'diplomato'; }), pt = puntiDip();
    return pt.length || preso ? { preso: preso, punti: pt.map(function (x) { var f = fatti[x.id] || {}; return { testo: x.testo.trim(), fatto: !!f.fatto, data: f.fatto ? f.data || '' : '' }; }) } : null;
  }
  function descrDi(id, k) { return (opz(id).descrizioni || {})[k] || ''; }
  function perAnno(dati) { var o = {}; Object.keys(dati || {}).forEach(function (k) { var q = k.match(/^(\d{4})-(\d{1,2})$/), v = parseFloat(dati[k]); if (!q || isNaN(v) || q[2] < 1 || q[2] > 12) return; if (!o[q[1]]) o[q[1]] = Array(12).fill(null); o[q[1]][q[2] - 1] = v; }); return o; }
  // Le stesse due pagine del PDF "Scheda cartellina", con i punti veri del Diploma. Senza la spunta "Fatturato e utili" il grafico del fatturato resta vuoto
  function cartellina(p, x, conti) { try { var d = sccDatiCartellina(p.nome, p.cognome, p.azienda); if (!conti) d.fatturato = {}; d.diploma = x.diploma; return sccCostruisciPagine(d).pagine; } catch (e) { console.error('Cartellina', e); return []; } }
  function prepara(az) {
    var o = opz(az.id), nasc = o.nascoste || [], s = (state.statistiche || {})[az.id] || {};
    var d = { azienda: az.name, messaggio: (o.messaggio || '').trim(), date: conDate(az.id), persone: personeDi(az).filter(function (p) { return nasc.indexOf(p.chiave) < 0; }).map(function (p) { p.idAz = az.id; var x = schedaPersona(p); x.cartellina = cartellina(p, x, o.conti !== false); return x; }) };
    if (o.conti !== false) d.conti = { fatturato: perAnno(s.fatturato), utili: perAnno(s.utili) };
    return d;
  }
  function azienda() { return getAziendeList().find(function (a) { return a.id === scelta; }); }
  function spiega(e) { return e && e.code === 'permission-denied' ? 'Il database non lo permette: le nuove regole di accesso non sono ancora state inserite, oppure il tuo utente non è abilitato.' : 'Operazione non riuscita. Controlla la connessione e riprova.'; }

  /* ---- I-Profile, obiettivi e programma ----
     Nel portale (tutto lo staff): state.iprofile[idAzienda].manager[chiave] = { obiettivi, programma, mostra }
     Riservati a Lorenzo e ai Project Manager scelti: mbsm-iprofile/{idAzienda}/persone/{t | s_id | m_chiave}, un documento per persona con tipo, k e i suoi dati.
     Il consulente dell'azienda legge solo quelli con consCons = true: lo impongono le regole del database, non questa pagina.
     In memoria restano come test = { titolare:{nome,data,v}, soci:{ id:{nome,data,v,accesso,ord} }, manager:{ chiave:{data,profilo,tratti,v,consenso} } }
     Copia per il titolare: mbsm-titolari-test/{idAzienda}. Con più soci lì ci sono solo i manager: il test di ogni socio sta in
     mbsm-titolari-test/{idAzienda}/soci/{email} e lo legge solo lui. Mai mettere il test di un socio nel documento comune. Chi può vederli: mbsm-iprofile-accessi/elenco, modificabile solo da Lorenzo.
     Mai salvare punteggi in state o in mbsm-titolari: li leggerebbero tutti gli abilitati ai portali OSM. */
  var chi = '', SUPER = 'l.gorgo@osmpartnerbologna.it', vede = false, test = {}, testPub = null, ammessi = {}, avvisoTest = '';
  // Più soci: il primo resta in "titolare", gli altri in "soci". soc = scheda aperta, con = test scelto per il confronto ('' = il primo)
  var avvisoSoci = '', accessiOk = false; // accessiOk: finché l'elenco degli accessi non è caricato non si pubblica nessun test dei titolari
  var sociPub = {}, regoleSoci = false, soc = '', con = '', SOCIO = '@socio:';
  var foto = {}; // immagini dei grafici caricati: restano solo in questa finestra, mai salvate
  var RISERVATI = ['v', 'data', 'att', 'profilo', 'tratti', 'consenso'];
  // CONS: il consulente dell'azienda, che usa questa pagina solo per i suoi clienti (vedi consulenti.js)
  var CONS = /[?&]consulente\b/.test(location.search), cA = '', cB = '', cPer = '', dichiarati = {}, vecchio = false; // vecchio: finché nel database mancano le regole del 31/12 per i consulenti, i test restano nel documento unico
  function pid(k) { return !k ? 't' : k.indexOf(SOCIO) === 0 ? 's_' + k.slice(SOCIO.length) : 'm_' + encodeURIComponent(k); }
  function testoCons(n) { return n + ' sa e accetta che anche il consulente dell\'azienda veda il suo I-Profile'; }
  function noTest(e) { return CONS && e && e.code === 'permission-denied' ? 'Per questa persona c\'è già un test, ma manca il consenso a mostrarlo al consulente: chiedi al Project Manager.' : spiega(e); }
  function superAdmin() { return (sess().email || '').toLowerCase() === SUPER; }
  function ip(id) {
    var a = ((state.iprofile || {})[id] || {}).manager || {}, t = id === scelta ? test : {}, b = t.manager || {}, m = {};
    Object.keys(a).concat(Object.keys(b)).forEach(function (k) { m[k] = Object.assign({}, a[k], b[k]); }); return { titolare: t.titolare || {}, manager: m };
  }
  function soci(id) { var s = (id === scelta && test.soci) || {}; return [Object.assign({}, ip(id).titolare, { id: '' })].concat(Object.keys(s).map(function (k) { return Object.assign({}, s[k], { id: k }); }).sort(function (a, b) { return (a.ord || 0) - (b.ord || 0); })); }
  function nomeSocio(o, i) { return (o.nome || '').trim() || (i ? 'Socio ' + (i + 1) : 'Titolare'); }
  function socioAperto(id) { var l = soci(id); return l.find(function (o) { return o.id === soc; }) || l[0]; }
  function socioConfronto(id) { var l = soci(id), c = l.filter(IPROFILE.completo); return c.find(function (o) { return o.id === con; }) || c[0] || l[0]; }
  // Più soci o più accessi: ognuno riceve solo il proprio test, collegato alla sua email. Un solo titolare con un solo accesso: niente da collegare
  function separati(id) { var l = soci(id); return CONS || !accessiOk || l.length > 1 || accessi.length > 1 || (!!l[0].accesso && !haAccesso(l[0].accesso)); }
  function haAccesso(e) { return !!e && accessi.some(function (a) { return a.email === e; }); }
  function sociVisibili(id) { var sep = separati(id); return soci(id).filter(function (o) { return IPROFILE.completo(o) && (!sep || haAccesso(o.accesso)); }); }
  function chiaveT() { return soc ? SOCIO + soc : ''; }
  function chiaveFoto(di, id) { return di + '|' + id + '|' + (di === 't' ? soc : chi); }
  function scriviTest(id, k, dati) {
    if (!vede) return false;
    var esiste = !k ? test.titolare : k.indexOf(SOCIO) === 0 ? (test.soci || {})[k.slice(SOCIO.length)] : (test.manager || {})[k];
    if (CONS && !esiste && !dichiarati[k]) { // il consulente inserisce una persona nuova: prima il consenso
      if (!confirm('La persona sa e accetta che tu, come consulente dell\'azienda, veda il suo I-Profile?')) { toast('Senza consenso non si può inserire'); setTimeout(disegna, 0); return false; } dichiarati[k] = true;
    }
    if (CONS && !esiste) dati = Object.assign({ consCons: true }, dati);
    if (!k) { test.titolare = Object.assign({}, test.titolare, dati); }
    else if (k.indexOf(SOCIO) === 0) { var s = k.slice(SOCIO.length); if (!test.soci) test.soci = {}; test.soci[s] = Object.assign({}, test.soci[s], dati); }
    else { if (!test.manager) test.manager = {}; test.manager[k] = Object.assign({}, test.manager[k], dati); }
    var doc = Object.assign({ tipo: pid(k).charAt(0), k: !k ? '' : k.indexOf(SOCIO) === 0 ? k.slice(SOCIO.length) : k, mod: new Date().toISOString() }, dati);
    if (CONS && !test.mod) test.mod = {}; if (CONS) test.mod[pid(k)] = doc.mod;
    if (vecchio) { var d = {}, sk = k.slice(SOCIO.length); if (!k) d.titolare = dati; else if (k.indexOf(SOCIO) === 0) { d.soci = {}; d.soci[sk] = dati; } else { d.manager = {}; d.manager[k] = dati; }
      db.collection('mbsm-iprofile').doc(id).set(d, { merge: true }).catch(function (e) { toast('Test NON salvato. ' + spiega(e)); }); return true; }
    db.collection('mbsm-iprofile').doc(id).collection('persone').doc(pid(k)).set(doc, { merge: true }).catch(function (e) { toast('Test NON salvato. ' + noTest(e)); if (CONS && !esiste) apri(id); });
    return true;
  }
  function scrivi(id, k, dati) { // k vuoto = primo titolare, @socio:id = altro socio
    if (!k || k.indexOf(SOCIO) === 0 || Object.keys(dati).some(function (x) { return RISERVATI.indexOf(x) >= 0; })) return scriviTest(id, k, dati);
    if (!state.iprofile) state.iprofile = {}; if (!state.iprofile[id]) state.iprofile[id] = {}; var a = state.iprofile[id];
    if (!a.manager) a.manager = {}; a.manager[k] = Object.assign({}, a.manager[k], dati);
    save();
  }
  // Avanzamento di una voce del programma alla fine di ogni mese registrato: [['AAAA-MM' oppure '' se senza data, percentuale]]
  function storiaVoce(o, p, m) {
    var n = _normMM(o.nome || ''), a = (m.altri || []).find(function (x) { return _normMM(x.nome || '') === n; }); if (a) return [[a.mese || '', 100]];
    var key = _chiaveMM(p.nome, p.cognome, p.azienda), d = (state.debriefing || []).find(function (x) { return _iscKeyMM(x) === key; }) || {}, per = {}, su = 0;
    (d.corsiTracciati || []).forEach(function (c) { if (c && c.nomeCorso && _normMM(c.nomeCorso) === n) (c.storico || []).forEach(function (v) { if (v) per[v.mese || ''] = Math.max(per[v.mese || ''] || 0, Math.round(_pctVoceMM(v, c.nomeCorso))); }); });
    var l = Object.keys(per).sort().map(function (k) { su = Math.max(su, per[k]); return [k, su]; });
    return l.length ? l : o.fatto && o.fattoMese ? [[o.fattoMese, 100]] : [];
  }
  // Manuali di riferimento di un obiettivo: quelli scelti, altrimenti quelli della sua area
  function rifDi(o) { return o.manuali || IPROFILE.perArea(o.area, _corsiCartellinaMM()); }
  function motivo(o) { var t = (o.testo || '').trim().replace(/[.\s]+$/, ''); return t ? 'Serve per l\'obiettivo «' + t + '».' : 'Serve per lavorare su: ' + o.area + '.'; }
  // Aggiunge al programma i manuali di riferimento non ancora terminati e non ancora presenti
  function conRif(prog, o, reg) { var l = prog.slice(), nuovi = []; rifDi(o).forEach(function (n) { var c = reg.manuali.concat(reg.altri).find(function (x) { return _normMM(x.nome) === _normMM(n); }); if ((c && c.pct >= 100) || l.some(function (v) { return _normMM(v.nome || '') === _normMM(n); })) return; l.push({ id: uid(), nome: n, perche: motivo(o), mese: o.mese || '' }); nuovi.push(n); }); return { l: l, nuovi: nuovi }; }
  function programmaDi(m, p) { return (m.programma || []).filter(function (o) { return (o.nome || '').trim(); }).map(function (o) { return { nome: o.nome.trim(), perche: (o.perche || '').trim(), entro: o.mese || '', fatto: !!o.fatto, storia: storiaVoce(o, p, m) }; }); }
  function progetto(id, p) {
    var x = ip(id), m = x.manager[p.chiave], r = {}; if (!m) return null;
    if (m.mostra) {
      r.obiettivi = (m.obiettivi || []).filter(function (o) { return (o.testo || '').trim(); }).map(function (o) { return { testo: o.testo.trim(), area: o.area || '', entro: o.mese || '', manuali: rifDi(o) }; });
      r.programma = programmaDi(m, p);
    }
    if (vede && m.consenso && IPROFILE.completo(m)) { // solo il test del manager: quello del titolare serve qui per il programma
      var v = {}, c = IPROFILE.confronta(null, m); IPROFILE.TRATTI.concat(IPROFILE.INDICI).forEach(function (t) { if (IPROFILE.n(m.v[t.k]) !== null) v[t.k] = +m.v[t.k]; });
      r.test = { data: m.data || '', att: m.att || '', v: v, lettura: { forza: c.forza, aree: c.aree } };
      var tt = sociVisibili(id); // solo con la spunta: i test dei titolari, da affiancare uno per volta a quello del manager
      if (m.confronto && (tt.length || separati(id))) { tt = tt.map(function (o) { var vt = {}; IPROFILE.TRATTI.concat(IPROFILE.INDICI).forEach(function (t) { if (IPROFILE.n(o.v[t.k]) !== null) vt[t.k] = +o.v[t.k]; }); var y = { nome: (o.nome || '').trim(), att: o.att || '', v: vt }; if (separati(id)) y.accesso = o.accesso; return y; }); if (separati(id)) { r.test.confronto = true; r.test.titolari = tt; } else r.test.titolare = tt[0]; // "titolari" non si pubblica mai così: vedi dividi()
        r.test.profilo = m.profilo || 'altro'; r.test.tratti = m.tratti || []; }
    }
    return r.test || (r.obiettivi && (r.obiettivi.length || r.programma.length)) ? r : null;
  }
  function caselle(di, v, indici) { return '<div class="ip-val">' + IPROFILE.TRATTI.concat(indici ? IPROFILE.INDICI : []).map(function (t) { var x = (v || {})[t.k]; return '<label class="ip-c">' + t.nome + '<input type="number" min="-100" max="100" step="1" data-di="' + di + '" data-v="' + t.k + '" value="' + (x == null ? '' : +x) + '"></label>'; }).join('') + '</div>'; }
  function campoAtt(di, v) { return '<label class="ip-c">Attendibilità<select data-di="' + di + '" data-f="att"><option value="">Da indicare</option>' + ['Yes', 'No', 'Zero', 'Forced'].map(function (a) { return '<option' + (a === v ? ' selected' : '') + '>' + a + '</option>'; }).join('') + '</select></label>'; }
  function avvisoAtt(chi, a) { return a === 'No' || a === 'Zero' ? '<li><strong>Il test del ' + chi + ' non risulta attendibile (' + a + '): prima di usarlo, di norma va fatto ricompilare.</strong></li>' : a === 'Forced' ? '<li><strong>Il test del ' + chi + ' è stato ricalibrato (Forced): va letto con riserva.</strong></li>' : ''; }
  function haTest(o) { var v = (o || {}).v || {}; return Object.keys(v).some(function (k) { return IPROFILE.n(v[k]) !== null; }); }
  // Toglie punteggi, indici, data e attendibilità. Restano nome, ruolo, obiettivi, programma e manuali
  function rimuoviTest(di, az, per) {
    var t = di === 't', x = ip(az.id), o = t ? socioAperto(az.id) : x.manager[chi] || {}, n = t ? o.nome || 'titolare' : (per.nome + ' ' + per.cognome).trim();
    if (!confirm('Rimuovere il test di ' + n + (o.data ? ' del ' + o.data.split('-').reverse().join('/') : '') + '? I punteggi vengono cancellati e non si possono recuperare.' + (t ? '' : ' Restano ruolo, obiettivi, programma e manuali.') + ' Per il nuovo test andranno rimesse le spunte del consenso.')) return;
    var v = {}; IPROFILE.TRATTI.concat(IPROFILE.INDICI).forEach(function (r) { v[r.k] = null; });
    delete foto[chiaveFoto(di, az.id)]; scriviTest(az.id, t ? chiaveT() : chi, t ? CONS ? { v: v, att: '', data: '' } : { v: v, att: '', data: '', consCons: false } : CONS ? { v: v, att: '', data: '', consenso: false } : { v: v, att: '', data: '', consenso: false, consCons: false }); if (CONS && t) togliPubblicato(az.id, o.accesso); disegnaIP(az);
    var s = document.getElementById('tit-stato'); if (s) s.textContent = testoStato(az);
    toast(testPub ? 'Test rimosso. Premi Pubblica per aggiornare anche la pagina del titolare' : 'Test rimosso: puoi caricare quello nuovo');
  }
  // Il consulente non può leggere quali test dei soci sono pubblicati: quando ne toglie uno, sparisce subito anche dall'Area clienti
  function togliPubblicato(id, email) { if (email) db.collection('mbsm-titolari-test').doc(id).collection('soci').doc(email).delete().catch(function (e) { toast('Il test è ancora visibile al socio. ' + spiega(e)); }); }
  function eliminaSocio(az) {
    var l = soci(az.id), o = socioAperto(az.id), i = l.findIndex(function (s) { return s.id === o.id; }), k = o.id; if (!k) return;
    if (!confirm('Eliminare ' + nomeSocio(o, i) + ' dai titolari di questa azienda?' + (haTest(o) ? ' Il suo test viene cancellato e non si può recuperare.' : ''))) return;
    delete test.soci[k]; delete foto[chiaveFoto('t', az.id)]; soc = ''; if (con === k) con = '';
    var dv = { soci: {} }; dv.soci[k] = firebase.firestore.FieldValue.delete(); var rif = db.collection('mbsm-iprofile').doc(az.id);
    (vecchio ? rif.set(dv, { merge: true }) : rif.collection('persone').doc(pid(SOCIO + k)).delete()).catch(function (e) { toast('Socio NON eliminato. ' + spiega(e)); }); if (CONS) togliPubblicato(az.id, o.accesso); disegnaIP(az);
    var s = document.getElementById('tit-stato'); if (s) s.textContent = testoStato(az); toast(testPub ? 'Socio eliminato. Premi Pubblica per aggiornare anche l\'Area clienti' : 'Socio eliminato');
  }
  function carica(di, az) { var y = ip(az.id), pieno = haTest(di === 't' ? socioAperto(az.id) : y.manager[chi]), f = foto[chiaveFoto(di, az.id)]; return '<div class="tit-riga" style="margin:10px 0 14px"><button type="button" class="btn btn-primary" data-carica="' + di + '">Carica I-Profile (PDF)</button><input type="file" accept="application/pdf,.pdf" data-file="' + di + '" hidden>' + (pieno ? '<button type="button" class="btn btn-outline" data-rimuovi="' + di + '">Rimuovi test</button>' : '') + '</div>' + (f ? '<details class="ip-foto" open><summary>Controlla i valori con il grafico caricato</summary><img alt="Grafico I-Profile caricato" src="' + f + '"></details>' : ''); }
  async function leggiPdf(file, di, az, per) {
    var qui = chi, quale = soc, r = await LeggiIProfile.leggi(file); if (scelta !== az.id || (di === 't' ? soc !== quale : chi !== qui)) { toast('Hai cambiato persona durante la lettura: ricarica il PDF.'); return; }
    var x = ip(az.id), ora = di === 't' ? socioAperto(az.id) : x.manager[chi] || {}, parole = function (s) { return String(s || '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().split(/[^a-z]+/).filter(Boolean).sort().join(' '); };
    var atteso = di === 't' ? ora.nome || '' : (per.nome + ' ' + per.cognome).trim();
    if (atteso && parole(atteso) !== parole(r.nome) && !confirm('Il test è di "' + (r.nome || 'nome non leggibile') + '", ma lo stai caricando per "' + atteso + '". Lo carico lo stesso?')) return;
    if (IPROFILE.completo(ora) && JSON.stringify(ora.v) !== JSON.stringify(r.v) && !confirm('C\'è già un test' + (ora.data ? ' del ' + ora.data.split('-').reverse().join('/') : '') + '. Vuoi sostituirlo con quello del ' + (r.data ? r.data.split('-').reverse().join('/') : 'PDF') + '?')) return;
    var v = {}; IPROFILE.TRATTI.concat(IPROFILE.INDICI).forEach(function (t) { v[t.k] = r.v[t.k] == null ? null : r.v[t.k]; });
    var d = { v: v, att: r.att, data: r.data }; if (di === 't' && r.nome) d.nome = r.nome;
    if (di === 'm' && !ora.profilo) { var q = /project|produzion/i.test(r.mansione) ? 'produzione' : /vendit|commercial/i.test(r.mansione) ? 'vendite' : /amministra/i.test(r.mansione) ? 'amministrazione' : ''; if (q) d.profilo = q; }
    foto[chiaveFoto(di, az.id)] = r.tela.toDataURL(); if (!scriviTest(az.id, di === 't' ? chiaveT() : chi, d)) { delete foto[chiaveFoto(di, az.id)]; return; } disegnaIP(az);
    var s = document.getElementById('tit-stato'); if (s) s.textContent = testoStato(az);
    toast(r.dubbi.length ? 'Test caricato, ma non ho letto: ' + r.dubbi.join(', ') + '. Inserisci questi valori a mano.' : 'Test caricato: controlla i valori con il grafico');
  }
  // Chi si può confrontare: tutte le persone dell'azienda con il test completo
  function libero() { return superAdmin() || CONS; }
  function confrontabili(az) { var L = soci(az.id), M = ip(az.id).manager; return L.map(function (o, i) { return { k: 't:' + o.id, nome: nomeSocio(o, i), t: o, tit: true }; }).concat(personeDi(az).map(function (p) { return { k: 'm:' + p.chiave, nome: (p.nome + ' ' + p.cognome).trim(), t: M[p.chiave] || {} }; })).filter(function (x) { return IPROFILE.completo(x.t); }); }
  function lettura(id) {
    var x = ip(id), tit = socioConfronto(id), m = x.manager[chi] || {}, h = '<ul class="ip-let">' + avvisoAtt('titolare', tit.att) + avvisoAtt('manager', m.att), nomi = function (l) { return l.map(function (k) { return IPROFILE.tratto(k).nome; }).join(', '); };
    if (!IPROFILE.completo(m)) return '<p style="margin-top:14px">Inserisci tutti e dieci i tratti del manager: qui compare la lettura dei due test insieme.</p>';
    IPROFILE.sotto(m).forEach(function (s) { h += '<li>' + IPROFILE.tratto(s.k).nome + ' è a ' + m.v[s.k] + ': ' + ((m.profilo || 'altro') === 'altro' ? 'sotto +30' : 'per questo ruolo serve almeno ' + s.min) + '.</li>'; });
    var c = IPROFILE.confronta(tit, m); h += '<li>Punti di forza: ' + nomi(c.forza) + '.</li><li>Aree su cui lavorare: ' + nomi(c.aree) + '.</li>';
    if (c.insieme) { if (c.daTitolare.length) h += '<li>Il titolare è forte dove il manager deve crescere: ' + nomi(c.daTitolare) + '.</li>'; if (c.daManager.length) h += '<li>Il manager copre il titolare in: ' + nomi(c.daManager) + '.</li>'; if (c.insieme.length) h += '<li>Attenzione, area scoperta per entrambi: ' + nomi(c.insieme) + '.</li>'; }
    else h += '<li>Manca il test del titolare: il confronto non è ancora possibile.</li>';
    return h + '</ul>';
  }
  function pctVoce(o, reg) { var c = reg.manuali.concat(reg.altri).find(function (x) { return _normMM(x.nome) === _normMM(o.nome || ''); }); return c ? c.pct : null; }
  function segnaVoce(o, reg) { var p = pctVoce(o, reg); return p === null ? '<label title="Attività completata"><input type="checkbox" data-fatto' + (o.fatto ? ' checked' : '') + '>Fatta</label>' : '<span style="align-self:center;min-width:44px;font-weight:600;color:var(--testo-chiaro)">' + p + '%</span>'; }
  function daFare(per, m) {
    var gia = (m.programma || []).map(function (o) { return _normMM(o.nome || ''); }), l = schedaPersona(per).manuali.filter(function (c) { return c.pct < 100 && gia.indexOf(_normMM(c.nome)) < 0; });
    return l.length ? '<select id="ip-dafare" aria-label="Aggiungi un manuale non ancora fatto"><option value="">Aggiungi un manuale non ancora fatto (' + l.length + ')</option>' + l.map(function (c) { return '<option value="' + esc(c.nome) + '">' + esc(c.nome) + (c.pct > 0 ? ' (' + c.pct + '%)' : '') + '</option>'; }).join('') + '</select>' : '';
  }
  function disegnaDip(az) {
    var box = document.getElementById('tit-dip'); if (!box) return;
    var pers = personeDi(az), per = pers.find(function (p) { return p.chiave === chi; }), pt = puntiDip(), admin = sess().ruolo === 'admin', tutti = tuttiDip(), h = '<h3>Diploma MBS Manager</h3>';
    var fatti = function (k) { return ((state.diplomaMM || {}).persone || {})[k] || {}; }, f = per ? fatti(chi) : {}, isc = per ? (state.iscritti || []).filter(function (i) { return _iscKeyMM(i) === chi; }) : [], d = per ? diploma(chi, isc) : null;
    if (!pt.length) h += '<p>L\'elenco dei punti è vuoto: finché non lo compili, il titolare non vede questa sezione' + (admin ? '.' : '. Lo compila l\'amministratore.') + '</p>';
    if (per) {
      h += '<label class="ip-c" style="max-width:340px;margin-top:10px">Persona<select id="dip-chi">' + pers.map(function (p) { return '<option value="' + esc(p.chiave) + '"' + (p.chiave === chi ? ' selected' : '') + '>' + esc((p.nome + ' ' + p.cognome).trim()) + '</option>'; }).join('') + '</select></label>';
      if (d && d.preso) h += '<p style="margin-top:10px"><strong>Diploma già conseguito</strong> (risulta Diplomato negli Iscritti).</p>';
      if (pt.length) h += '<p style="margin-top:10px">' + pt.filter(function (x) { return (f[x.id] || {}).fatto; }).length + ' punti superati su ' + pt.length + '. Il titolare vede i punti e le date, non le prove.</p>' + pt.map(function (x) { var y = f[x.id] || {}; return '<div class="dip-riga" data-punto="' + esc(x.id) + '"><label><input type="checkbox" data-d="fatto"' + (y.fatto ? ' checked' : '') + '>' + esc(x.testo) + '</label><input type="date" data-d="data" aria-label="Superato il" value="' + esc(y.data) + '"' + (y.fatto ? '' : ' disabled') + '><input type="text" data-d="prova" maxlength="300" aria-label="Prova o nota interna" placeholder="Prova o nota interna" value="' + esc(y.prova) + '"></div>'; }).join('');
    } else h += '<p>Collega almeno una persona a questa azienda.</p>';
    if (admin) h += '<details class="ip-foto"' + (pt.length ? '' : ' open') + '><summary>Punti del Diploma (uguali per tutte le aziende)</summary>' + tutti.map(function (x) { return '<div class="dip-punto" data-testo="' + esc(x.id) + '"><input type="text" maxlength="300" aria-label="Punto del Diploma" value="' + esc(x.testo) + '"><button class="btn btn-ghost" aria-label="Elimina punto">×</button></div>'; }).join('') + '<label class="ip-c" style="margin-top:12px">Aggiungi punti, uno per riga<textarea id="dip-nuovi" rows="4"></textarea></label><button class="btn btn-outline" id="dip-agg" style="margin-top:10px">Aggiungi i punti</button></details>';
    box.innerHTML = h;
    var q = function (s) { return box.querySelector(s); }, dopo = function (tutto) { save(); if (tutto) disegnaDip(az); var s = document.getElementById('tit-stato'); if (s) s.textContent = testoStato(az); };
    var D = function () { if (!state.diplomaMM) state.diplomaMM = {};  if (!state.diplomaMM.persone) state.diplomaMM.persone = {}; return state.diplomaMM; };
    if (q('#dip-chi')) q('#dip-chi').onchange = function () { chi = this.value; disegnaIP(az); };
    box.querySelectorAll('[data-d]').forEach(function (i) { i.onchange = function () {
      var id = i.closest('[data-punto]').dataset.punto, P = D().persone; if (!P[chi]) P[chi] = {}; var y = P[chi][id] = Object.assign({}, P[chi][id]);
      if (i.dataset.d === 'fatto') { y.fatto = i.checked; if (i.checked && !y.data) { var o = new Date(); y.data = o.getFullYear() + '-' + ('0' + (o.getMonth() + 1)).slice(-2) + '-' + ('0' + o.getDate()).slice(-2); } } else y[i.dataset.d] = i.value;
      dopo(i.dataset.d === 'fatto'); if (i.dataset.d === 'fatto') { var r = Array.from(box.querySelectorAll('[data-punto]')).find(function (z) { return z.dataset.punto === id; }); if (r) r.querySelector('input').focus(); }
    }; });
    if (!admin) return;
    q('#dip-agg').onclick = function () { var l = q('#dip-nuovi').value.split(/\n/).map(function (s) { return s.trim(); }).filter(Boolean); if (!l.length) { toast('Scrivi almeno un punto'); return; } D().punti = tuttiDip().concat(l.map(function (s) { return { id: uid(), testo: s }; })); dopo(true); toast(l.length === 1 ? 'Punto aggiunto' : l.length + ' punti aggiunti'); };
    box.querySelectorAll('[data-testo]').forEach(function (r) {
      var id = r.dataset.testo, i = r.querySelector('input');
      i.onchange = function () { var t = i.value.trim(); if (!t) { i.value = (tuttiDip().find(function (x) { return x.id === id; }) || {}).testo || ''; toast('Per togliere un punto usa la ×'); return; } D().punti = tuttiDip().map(function (x) { return x.id === id ? Object.assign({}, x, { testo: t }) : x; }); dopo(true); };
      r.querySelector('button').onclick = function () { var n = Object.keys(D().persone).filter(function (k) { return (D().persone[k][id] || {}).fatto; }).length; if (!confirm('Eliminare questo punto per tutte le aziende?' + (n ? ' Risulta superato da ' + (n === 1 ? 'una persona' : n + ' persone') + '.' : ''))) return; D().punti = tuttiDip().filter(function (x) { return x.id !== id; }); dopo(true); };
    });
  }
  function disegnaIP(az) {
    var box = document.getElementById('tit-ip'); if (!box) return;
    var pers = personeDi(az), x = ip(az.id), S = soci(az.id), t = socioAperto(az.id), piu = S.length > 1; soc = t.id; if (!pers.some(function (p) { return p.chiave === chi; })) chi = pers.length ? pers[0].chiave : '';
    disegnaDip(az);
    var m = x.manager[chi] || {}, per = pers.find(function (p) { return p.chiave === chi; }), prof = m.profilo || 'altro', nome = per ? (per.nome + ' ' + per.cognome).trim() : '';
    var opt = function (v, n, s) { return '<option value="' + esc(v) + '"' + (v === s ? ' selected' : '') + '>' + esc(n) + '</option>'; };
    var h = '<h3>I-Profile, obiettivi e programma</h3>' + (vede ? '<p>Carica il PDF del test: punteggi, indici, attendibilità e data si compilano da soli. Il PDF non viene salvato. Puoi anche correggere o scrivere i valori a mano, da -100 a +100. Li deve leggere chi è formato sull\'I-Profile.</p>'
      + '<h4>' + (piu ? 'Titolari' : 'Titolare') + '</h4><p>' + (piu ? 'Ogni socio ha il suo test: scegli la persona e carica il suo PDF. Più sotto decidi chi confrontare. Nell\'Area clienti ogni socio entra con la sua email e vede il proprio test e quelli dei manager, mai quello degli altri soci.' : 'Il suo test serve per costruire il programma. Compare nell\'Area clienti solo se scegli di mostrare il confronto. Se l\'azienda ha più soci, aggiungili qui.') + '</p>'
      + (piu ? '<div class="ip-pers" role="group" aria-label="Scegli il titolare">' + S.map(function (o, i) { var c = IPROFILE.completo(o); return '<button type="button" data-socio="' + esc(o.id) + '" aria-pressed="' + (o.id === soc) + '"><b>' + esc(nomeSocio(o, i)) + '</b><span' + (c ? ' class="si"' : '') + '>' + (c ? 'Test inserito' + (o.data ? ' (' + esc(o.data.split('-').reverse().join('/')) + ')' : '') : 'Test da inserire') + '</span></button>'; }).join('') + '</div>' : '')
      + '<div class="tit-riga"><button type="button" class="btn btn-outline" id="ip-socio">Aggiungi socio</button>' + (soc ? '<button type="button" class="btn btn-ghost" id="ip-socio-via">Elimina socio</button>' : '') + '</div>' + carica('t', az) + '<div class="tit-riga"><label class="ip-c" style="flex:1 1 240px">Nome e cognome<input type="text" data-di="t" data-f="nome" value="' + esc(t.nome) + '"></label><label class="ip-c">Data del test<input type="date" data-di="t" data-f="data" value="' + esc(t.data) + '"></label>' + campoAtt('t', t.att) + '</div>' + caselle('t', t.v, true) + (CONS || vecchio ? '' : '<label style="margin-top:12px"><input type="checkbox" data-cc="t"' + (t.consCons ? ' checked' : '') + '>' + esc(testoCons(nomeSocio(t, S.findIndex(function (o) { return o.id === soc; })))) + '</label>') + (separati(az.id) ? '<label class="ip-c" style="max-width:460px;margin-top:14px">Con quale email entra<select id="ip-acc"><option value="">Da collegare</option>' + accessi.filter(function (a) { return a.email === t.accesso || !S.some(function (o) { return o.accesso === a.email; }); }).map(function (a) { return opt(a.email, (a.nome ? a.nome + ', ' : '') + a.email, t.accesso); }).join('') + '</select></label><p style="margin-top:6px">' + (haAccesso(t.accesso) ? 'Solo chi entra con questa email vede questo test.' : 'Finché non colleghi la sua email, questo test resta solo nel portale. Se l\'email non c\'è, aggiungila più sotto in «Chi può entrare».') + '</p>' + (regoleSoci ? '' : '<p><strong>' + esc(avvisoSoci) + '</strong></p>') : '') : '<p>' + esc(avvisoTest) + '</p>');
    if (!per) h += '<p style="margin-top:16px">Collega almeno una persona a questa azienda per inserire il test del manager.</p>';
    else {
      h += '<h4>Manager</h4>' + (pers.length > 1 ? (vede ? '<p>Ogni manager ha il suo test: scegli la persona e carica il suo PDF. ' + (libero() ? 'Più sotto puoi confrontare due persone qualsiasi, anche due manager. Il titolare vede solo il confronto tra il suo test e quello del singolo manager.' : 'Il confronto è sempre tra un titolare e il singolo manager, mai tra i manager.') + '</p>' : '') + '<div class="ip-pers" role="group" aria-label="Scegli il manager">' + pers.map(function (p, i) { var y = x.manager[p.chiave] || {}, c = IPROFILE.completo(y); return '<button type="button" data-mgr="' + i + '" aria-pressed="' + (p.chiave === chi) + '"><b>' + esc((p.nome + ' ' + p.cognome).trim()) + '</b>' + (vede ? '<span' + (c ? ' class="si"' : '') + '>' + (c ? 'Test inserito' + (y.data ? ' (' + esc(y.data.split('-').reverse().join('/')) + ')' : '') : 'Test da inserire') + '</span>' : '') + '</button>'; }).join('') + '</div>' : '') + '<div class="tit-riga"><label class="ip-c" style="flex:1 1 200px' + (pers.length > 1 ? ';display:none' : '') + '">Persona<select id="ip-chi">' + pers.map(function (p) { return opt(p.chiave, (p.nome + ' ' + p.cognome).trim(), chi); }).join('') + '</select></label>' + (vede ? '<label class="ip-c" style="flex:1 1 240px">Ruolo<select id="ip-prof">' + Object.keys(IPROFILE.RUOLI).map(function (k) { return opt(k, IPROFILE.RUOLI[k].nome, prof); }).join('') + '</select></label><label class="ip-c">Data del test<input type="date" data-di="m" data-f="data" value="' + esc(m.data) + '"></label>' + campoAtt('m', m.att) : '') + '</div>';
      if (vede) h += carica('m', az);
      if (vede && prof === 'altro') h += '<p style="margin-top:12px">Quali tratti sono necessari per le mansioni di questo ruolo?</p><div style="display:flex;flex-wrap:wrap;gap:0 20px">' + IPROFILE.TRATTI.map(function (r) { return '<label><input type="checkbox" data-tratto="' + r.k + '"' + ((m.tratti || []).indexOf(r.k) >= 0 ? ' checked' : '') + '>' + r.nome + '</label>'; }).join('') + '</div>';
      if (vede) h += caselle('m', m.v, true) + '<div id="ip-conf"></div><div id="ip-let">' + lettura(az.id) + '</div>' + (CONS || vecchio ? '' : '<label style="margin-top:12px"><input type="checkbox" data-cc="m"' + (m.consCons ? ' checked' : '') + '>' + esc(testoCons(nome)) + '</label>') + '<label style="margin-top:12px"><input type="checkbox" id="ip-cons"' + (m.consenso ? ' checked' : '') + '>' + esc(nome) + ' sa e accetta che il titolare veda il suo I-Profile</label><p>Senza questa spunta il titolare non vede il test. Con la spunta lo vede completo, come nel grafico originale, compresi gli indici e l\'attendibilità.</p><label><input type="checkbox" id="ip-confr"' + (m.confronto ? ' checked' : '') + '>' + (piu ? 'Mostra a ogni socio anche il confronto con il proprio test' : 'Mostra al titolare anche il confronto con il suo test') + '</label>';
      var reg = schedaPersona(per), gia = reg.manuali.concat(reg.altri).filter(function (c) { return c.pct >= 100 && !(m.altri || []).some(function (o) { return _normMM(o.nome || '') === _normMM(c.nome); }); }).map(function (c) { return c.nome; });
      h += '<h4>Manuali fatti da ' + esc(nome) + '</h4><p>' + (gia.length ? 'Già registrati nel portale: ' + esc(gia.join(', ')) + '.' : 'Nel portale non risultano ancora manuali terminati.') + ' Aggiungi qui gli altri, per esempio quelli fatti prima di MBS Manager o in un\'altra scuola: compaiono tra i terminati nella pagina del titolare.</p>'
        + (m.altri || []).map(function (o) { return '<div class="ip-riga ip-altri" data-lista="altri" data-id="' + esc(o.id) + '"><input type="text" list="ip-tutti" data-c="nome" maxlength="120" aria-label="Manuale fatto" placeholder="Manuale fatto" value="' + esc(o.nome) + '"><input type="month" data-c="mese" aria-label="Terminato nel mese di (facoltativo)" value="' + esc(o.mese) + '"><div><button class="btn btn-ghost" data-fai="via" aria-label="Elimina manuale fatto">×</button></div></div>'; }).join('')
        + '<datalist id="ip-tutti">' + (state.corsi || []).filter(function (c) { return !/open.?day/i.test(c); }).map(function (c) { return '<option value="' + esc(c) + '">'; }).join('') + '</datalist><button class="btn btn-outline" id="ip-altro" style="margin-top:12px">Aggiungi manuale fatto</button>';
      h += '<h4>Obiettivi decisi insieme</h4><p>Scegli su che cosa lavora: i manuali di riferimento compaiono sotto l\'obiettivo ed entrano da soli nel programma, se non sono già terminati. Il titolare li vede con la copertina.</p>' + (m.obiettivi || []).map(function (o) { return '<div class="ip-riga" data-lista="obiettivi" data-id="' + esc(o.id) + '"><input type="text" data-c="testo" maxlength="200" aria-label="Obiettivo" placeholder="Obiettivo" value="' + esc(o.testo) + '"><select data-c="area" aria-label="Area"><option value="">Su che cosa lavora</option>' + IPROFILE.AREE.map(function (a) { return opt(a[0], a[0], o.area); }).join('') + '</select><input type="month" data-c="mese" aria-label="Entro" value="' + esc(o.mese) + '"><div><button class="btn btn-ghost" data-fai="via" aria-label="Elimina obiettivo">×</button></div>' + (o.area || o.manuali ? '<div class="ip-rif"><span>Manuali di riferimento:</span>' + (rifDi(o).map(function (n) { return '<button type="button" class="btn btn-ghost" data-rif-via="' + esc(n) + '" aria-label="Togli ' + esc(n) + '">' + esc(n) + ' ×</button>'; }).join('') || '<em>nessuno trovato per quest\'area, sceglilo qui</em>') + '<select data-rif aria-label="Aggiungi un manuale di riferimento"><option value="">Aggiungi un manuale</option>' + (state.corsi || []).filter(function (c) { return !/open.?day/i.test(c) && rifDi(o).indexOf(c) < 0; }).map(function (c) { return '<option value="' + esc(c) + '">' + esc(c) + '</option>'; }).join('') + '</select></div>' : '') + '</div>'; }).join('')
        + '<button class="btn btn-outline" id="ip-ob" style="margin-top:12px">Aggiungi obiettivo</button>'
        + '<h4>Programma del manager</h4><p>La proposta mette insieme ruolo, test e obiettivi e pesca dall\'elenco Manuali, saltando quelli già terminati. Puoi cambiare tutto: decidi tu.</p>'
        + (m.programma || []).map(function (o, i, l) { return '<div class="ip-riga" data-lista="programma" data-id="' + esc(o.id) + '"><input type="text" list="ip-corsi" data-c="nome" maxlength="120" aria-label="Manuale o attività" placeholder="Manuale o attività" value="' + esc(o.nome) + '"><input type="text" data-c="perche" maxlength="300" aria-label="A che cosa serve" placeholder="A che cosa serve" value="' + esc(o.perche) + '"><input type="month" data-c="mese" aria-label="Entro" value="' + esc(o.mese) + '"><div>' + segnaVoce(o, reg) + '<button class="btn btn-ghost" data-fai="su" aria-label="Sposta in alto"' + (i ? '' : ' disabled') + '>↑</button><button class="btn btn-ghost" data-fai="giu" aria-label="Sposta in basso"' + (i < l.length - 1 ? '' : ' disabled') + '>↓</button><button class="btn btn-ghost" data-fai="via" aria-label="Elimina voce">×</button></div></div>'; }).join('')
        + '<datalist id="ip-corsi">' + _corsiCartellinaMM().map(function (c) { return '<option value="' + esc(c) + '">'; }).join('') + '</datalist><div class="tit-riga" style="margin-top:12px"><button class="btn btn-primary" id="ip-prop">Proponi il programma</button><button class="btn btn-outline" id="ip-voce">Aggiungi voce</button>' + daFare(per, m) + '</div><div id="ip-avanza" class="ip-svil"></div>'
        + '<label style="margin-top:14px"><input type="checkbox" id="ip-mostra"' + (m.mostra ? ' checked' : '') + '>Obiettivi e programma controllati: mostrali al titolare</label>';
    }
    if (superAdmin()) {
      var pm = _authUsers.filter(function (u) { return u.ruolo === 'pm' && u.email; });
      h += '<h4>Chi può vedere gli I-Profile</h4><p>Tu li vedi sempre. Scegli quali Project Manager possono leggerli e inserirli, per tutte le aziende. Gli altri dello staff non li vedono.</p>' + (pm.length ? pm.map(function (u) { var e = u.email.toLowerCase(); return '<label><input type="checkbox" data-vede="' + esc(e) + '"' + (ammessi[e] === true ? ' checked' : '') + '>' + esc((u.nome || '') + ' ' + (u.cognome || '')) + ', ' + esc(e) + '</label>'; }).join('') : '<p>Non ci sono ancora account Project Manager.</p>');
    }
    box.innerHTML = h;
    box.querySelectorAll('[data-vede]').forEach(function (i) { i.onchange = async function () { var d = { persone: {} }, si = i.checked; d.persone[i.dataset.vede] = si; i.disabled = true; try { await db.collection('mbsm-iprofile-accessi').doc('elenco').set(d, { merge: true }); ammessi[i.dataset.vede] = si; toast(si ? 'Ora può vedere gli I-Profile' : 'Non può più vedere gli I-Profile'); } catch (e) { i.checked = !si; toast(spiega(e)); } i.disabled = false; }; });
    box.querySelectorAll('[data-rimuovi]').forEach(function (b) { b.onclick = function () { rimuoviTest(b.dataset.rimuovi, az, per); }; });
    box.querySelectorAll('[data-carica]').forEach(function (b) {
      var f = box.querySelector('[data-file="' + b.dataset.carica + '"]'); b.onclick = function () { f.click(); };
      f.onchange = async function () { if (!f.files[0]) return; b.disabled = true; b.textContent = 'Lettura in corso'; try { await leggiPdf(f.files[0], b.dataset.carica, az, per); } catch (e) { toast(e.chiaro ? e.message : 'Non riesco a leggere questo PDF: inserisci i valori a mano.'); } b.disabled = false; b.textContent = 'Carica I-Profile (PDF)'; f.value = ''; };
    });
    var q = function (s) { return box.querySelector(s); }, stato = function () { var s = document.getElementById('tit-stato'); if (s) s.textContent = testoStato(az); };
    var ora = function (di) { var y = ip(az.id); return di === 't' ? socioAperto(az.id) : y.manager[chi] || {}; }, k = function (di) { return di === 't' ? chiaveT() : chi; };
    box.querySelectorAll('[data-f]').forEach(function (i) { i.onchange = function () { var d = {}; d[i.dataset.f] = i.value; scrivi(az.id, k(i.dataset.di), d); if (i.dataset.di === 't' && i.dataset.f === 'nome') { var L = soci(az.id), z = L.findIndex(function (o) { return o.id === soc; }), sc = box.querySelector('[data-socio][aria-pressed=true] b'); if (sc) sc.textContent = nomeSocio(L[z], z); var cc = q('[data-cc=t]'); if (cc) cc.nextSibling.nodeValue = testoCons(nomeSocio(L[z], z)); } rileggi(); }; });
    var valore = function (i) { var v = i.value.trim(), num = IPROFILE.n(v), ok = !i.validity.badInput && (v === '' || (num >= -100 && num <= 100 && Math.round(num) === num)); i.classList.toggle('ip-no', !ok); i.setAttribute('aria-invalid', !ok); if (!ok) return false; var o = Object.assign({}, ora(i.dataset.di).v); o[i.dataset.v] = num; scrivi(az.id, k(i.dataset.di), { v: o }); return true; };
    var confr = function () {
      var e = q('#ip-conf'); if (!e) return; var L = confrontabili(az), lib = libero(), tr = function (k) { return L.find(function (x) { return x.k === k; }); }, io = tr('m:' + chi);
      if (cPer !== chi) { cPer = chi; cB = ''; }
      var A = tr(cA) || tr('t:' + socioConfronto(az.id).id) || (lib ? L.find(function (x) { return x !== io; }) : null), B = lib ? tr(cB) || io : io; if (A && !A.tit && !lib) A = tr('t:' + socioConfronto(az.id).id);
      if (lib && (!B || B === A)) B = (io !== A && io) || L.find(function (x) { return x !== A; });
      if (!A || !B || A === B) { e.innerHTML = '<p style="margin-top:14px">' + (lib ? 'Il confronto compare quando ci sono almeno due test completi.' : 'Il confronto compare quando ci sono sia il test del titolare sia quello del manager.') + '</p>'; return; }
      var tit = L.filter(function (x) { return x.tit; }), scelte = function (id, l, s, n) { return '<label class="ip-c" style="flex:1 1 240px;max-width:360px">' + n + '<select id="' + id + '">' + l.map(function (x) { return opt(x.k, x.nome + (lib ? x.tit ? ' (titolare)' : ' (manager)' : ''), s.k); }).join('') + '</select></label>'; };
      e.innerHTML = '<h4>Test a confronto</h4>' + (lib ? '<div class="tit-riga" style="margin-bottom:14px">' + scelte('ip-con', L, A, 'Confronta') + scelte('ip-con2', L, B, 'con') + '</div>' : tit.length > 1 ? '<div class="tit-riga" style="margin-bottom:14px">' + scelte('ip-con', tit, A, 'Confronta ' + esc(nome) + ' con') + '</div>' : '') + '<div id="ip-due"></div>';
      ConfrontoMM.mostra(q('#ip-due'), Object.assign({}, A.t, { nome: A.nome }), Object.assign({}, B.t, { nome: B.nome }), A.tit && !B.tit);
      var cambia = function (id) { return function () { var v = this.value; if (id === 'ip-con') { if (v === B.k) cB = A.k; cA = v; } else { if (v === A.k) cA = B.k; cB = v; } var x = tr(cA); if (x && x.tit) con = x.k.slice(2); confr(); q('#ip-let').innerHTML = lettura(az.id); q('#' + id).focus({ preventScroll: true }); }; };
      ['ip-con', 'ip-con2'].forEach(function (id) { if (q('#' + id)) q('#' + id).onchange = cambia(id); });
    }; confr();
    box.querySelectorAll('[data-cc]').forEach(function (i) { i.onchange = function () { scriviTest(az.id, i.dataset.cc === 't' ? chiaveT() : chi, { consCons: i.checked }); toast(i.checked ? 'Ora il consulente dell\'azienda può vedere questo test' : 'Il consulente non vede più questo test'); }; });
    box.querySelectorAll('[data-socio]').forEach(function (b) { b.onclick = function () { soc = b.dataset.socio; disegnaIP(az); var n = box.querySelector('[data-socio][aria-pressed=true]'); if (n) n.focus({ preventScroll: true }); }; });
    if (q('#ip-socio')) q('#ip-socio').onclick = function () { var id = uid(); if (!vede) return; if (!scriviTest(az.id, SOCIO + id, { nome: '', ord: Date.now() })) return; soc = id; disegnaIP(az); stato(); box.querySelector('[data-di=t][data-f=nome]').focus(); toast('Socio aggiunto: scrivi il nome o carica il suo PDF'); };
    if (q('#ip-socio-via')) q('#ip-socio-via').onclick = function () { eliminaSocio(az); };
    if (q('#ip-acc')) q('#ip-acc').onchange = function () { if (CONS) togliPubblicato(az.id, socioAperto(az.id).accesso); scriviTest(az.id, chiaveT(), { accesso: this.value }); disegnaIP(az); stato(); q('#ip-acc').focus({ preventScroll: true }); if (testPub) toast('Premi Pubblica per aggiornare anche l\'Area clienti'); };
    var rileggi = function () { confr(); if (q('#ip-let')) q('#ip-let').innerHTML = lettura(az.id); stato(); };
    box.querySelectorAll('[data-v]').forEach(function (i) {
      i.onchange = function () { if (!valore(i)) toast('Il punteggio va da -100 a +100, senza decimali: non è stato salvato'); rileggi(); };
      i.onpaste = function (e) { var l = (e.clipboardData.getData('text').replace(/[−–]/g, '-').match(/-?\d+/g) || []); if (l.length < 2) return; e.preventDefault(); var c = Array.from(box.querySelectorAll('[data-v][data-di="' + i.dataset.di + '"]')), da = c.indexOf(i), male = 0; l.slice(0, c.length - da).forEach(function (v, j) { c[da + j].value = v; if (!valore(c[da + j])) male++; }); rileggi(); toast(male ? 'Alcuni valori non vanno bene: controlla le caselle rosse' : 'Valori inseriti: controllali con il grafico'); };
    });
    if (!per) return;
    var sm = function (d, tutto) { scrivi(az.id, chi, d); if (tutto) disegnaIP(az); stato(); }, lista = function (n) { return (ora('m')[n] || []).slice(); };
    var avanza = function () {
      var e = q('#ip-avanza'), mm = ora('m'), l = programmaDi(mm, per), r = schedaPersona(per); if (!e) return; if (!l.length) { e.innerHTML = ''; return; }
      AreaTitolari.sviluppoIn(e, { manuali: r.manuali, altri: r.altri, progetto: { programma: l } }, per.nome || nome);
      var senza = l.filter(function (o) { return !o.entro; }).length, n = (senza ? '<p>' + (senza === l.length ? 'Per vedere anche il previsto scrivi, accanto a ogni voce, il mese entro cui va completata.' : (senza === 1 ? 'Una voce è' : senza + ' voci sono') + ' senza mese di scadenza: nel previsto non ' + (senza === 1 ? 'conta.' : 'contano.')) + '</p>' : '') + '<p><b>' + (mm.mostra ? 'Il titolare vede questa sezione dopo che premi Pubblica.' : 'Il titolare non vede ancora questa sezione: metti la spunta qui sotto e premi Pubblica.') + '</b></p>';
      e.insertAdjacentHTML('beforeend', n);
    }; avanza();
    q('#ip-chi').onchange = function () { chi = this.value; disegnaIP(az); };
    box.querySelectorAll('[data-mgr]').forEach(function (b) { b.onclick = function () { chi = pers[+b.dataset.mgr].chiave; disegnaIP(az); var n = document.querySelector('#tit-ip [data-mgr="' + b.dataset.mgr + '"]'); if (n) n.focus({ preventScroll: true }); }; });
    if (vede) q('#ip-prof').onchange = function () { sm({ profilo: this.value }, true); };
    box.querySelectorAll('[data-tratto]').forEach(function (i) { i.onchange = function () { sm({ tratti: Array.from(box.querySelectorAll('[data-tratto]:checked')).map(function (z) { return z.dataset.tratto; }) }); rileggi(); }; });
    if (vede) q('#ip-confr').onchange = function () { sm({ confronto: this.checked }); if (this.checked && !sociVisibili(az.id).length) toast(soci(az.id).some(IPROFILE.completo) ? 'Collega l\'email di ogni socio: senza, non vede il confronto' : 'Carica anche il test del titolare: senza, il confronto non compare'); };
    if (vede) q('#ip-cons').onchange = function () { sm({ consenso: this.checked }); if (!this.checked && testPub) toast('Premi Pubblica per togliere il test anche dalla pagina del titolare'); }; q('#ip-mostra').onchange = function () { sm({ mostra: this.checked }); avanza(); };
    var agg = function (n, v) { var l = lista(n); l.push(Object.assign({ id: uid() }, v)); var d = {}; d[n] = l; sm(d, true); var u = box.querySelectorAll('[data-lista="' + n + '"]'); u[u.length - 1].querySelector('input').focus(); };
    q('#ip-altro').onclick = function () { agg('altri', { nome: '', mese: '' }); };
    q('#ip-ob').onclick = function () { agg('obiettivi', { testo: '', area: '', mese: '' }); }; q('#ip-voce').onclick = function () { agg('programma', { nome: '', perche: '', mese: '' }); };
    if (q('#ip-dafare')) q('#ip-dafare').onchange = function () { if (this.value) agg('programma', { nome: this.value, perche: '', mese: '' }); };
    box.querySelectorAll('.ip-riga').forEach(function (r) {
      var n = r.dataset.lista, id = r.dataset.id;
      if (n === 'obiettivi') {
        // cambia l'obiettivo e tiene allineato il programma
        var cambia = function (f, area) {
          var mm = ora('m'), prima, dopo, ob = lista(n).map(function (o) { if (o.id !== id) return o; prima = o; dopo = f(Object.assign({}, o)); return dopo; }), prog = mm.programma || [], a = motivo(prima), b = motivo(dopo);
          if (area) prog = prog.filter(function (v) { return v.perche !== a || v.fatto || rifDi(dopo).some(function (x) { return _normMM(x) === _normMM(v.nome || ''); }); });
          prog = prog.map(function (v) { return v.perche === a ? Object.assign({}, v, { perche: b }) : v; }); var z = conRif(prog, dopo, schedaPersona(per));
          sm({ obiettivi: ob, programma: z.l }, true); if (z.nuovi.length) toast('Aggiunti al programma: ' + z.nuovi.join(', '));
        };
        r.querySelector('[data-c=area]').onchange = function () { var v = this.value; cambia(function (o) { o.area = v; o.manuali = IPROFILE.perArea(v, _corsiCartellinaMM()); return o; }, true); };
        r.querySelector('[data-c=testo]').onchange = function () { var v = this.value, mm = ora('m'), o = lista(n).find(function (x) { return x.id === id; }), a = motivo(o), b = motivo(Object.assign({}, o, { testo: v })); sm({ obiettivi: lista(n).map(function (x) { return x.id === id ? Object.assign({}, x, { testo: v }) : x; }), programma: (mm.programma || []).map(function (x) { return x.perche === a ? Object.assign({}, x, { perche: b }) : x; }) }); box.querySelectorAll('[data-lista=programma] [data-c=perche]').forEach(function (e) { if (e.value === a) e.value = b; }); };
        if (r.querySelector('[data-rif]')) r.querySelector('[data-rif]').onchange = function () { var v = this.value; if (v) cambia(function (o) { o.manuali = rifDi(o).concat(v); return o; }); };
        r.querySelectorAll('[data-rif-via]').forEach(function (b) { b.onclick = function () { var v = b.dataset.rifVia; cambia(function (o) { o.manuali = rifDi(o).filter(function (x) { return x !== v; }); return o; }); }; });
      }
      r.querySelectorAll(n === 'obiettivi' ? '[data-c=mese]' : '[data-c]').forEach(function (i) { i.onchange = function () { var d = {}; d[n] = lista(n).map(function (o) { if (o.id !== id) return o; o = Object.assign({}, o); o[i.dataset.c] = i.value; return o; }); sm(d); avanza(); }; });
      var ft = r.querySelector('[data-fatto]'); if (ft) ft.onchange = function () { var d = {}; d[n] = lista(n).map(function (o) { return o.id === id ? Object.assign({}, o, { fatto: ft.checked, fattoMese: ft.checked ? new Date().getFullYear() + '-' + ('0' + (new Date().getMonth() + 1)).slice(-2) : '' }) : o; }); sm(d, true); };
      r.querySelectorAll('[data-fai]').forEach(function (b) { b.onclick = function () {
        var l = lista(n), j = l.findIndex(function (o) { return o.id === id; }), d = {}, f = b.dataset.fai; if (j < 0) return;
        if (f === 'via') { if (((l[j].testo || l[j].nome || '').trim()) && !confirm('Eliminare questa voce?')) return; l.splice(j, 1); } else { var z = f === 'su' ? j - 1 : j + 1; if (z < 0 || z >= l.length) return; l.splice(z, 0, l.splice(j, 1)[0]); }
        d[n] = l; sm(d, true);
      }; });
    });
    q('#ip-prop').onclick = function () {
      var y = ip(az.id), mm = y.manager[chi] || {}, fin = schedaPersona(per).manuali.filter(function (c) { return c.pct >= 100; }).map(function (c) { return c.nome; });
      var l = IPROFILE.proponi(socioConfronto(az.id), mm, _corsiCartellinaMM(), fin);
      if (!l.length) { toast(IPROFILE.completo(mm) || (mm.obiettivi || []).some(function (o) { return o.area; }) ? 'Nessun manuale dell\'elenco corrisponde: aggiungi le voci a mano' : 'Inserisci prima il test del manager oppure un obiettivo con la sua area'); return; }
      if ((mm.programma || []).length && !confirm('C\'è già un programma. Vuoi sostituirlo con la nuova proposta?')) return;
      var pr = l.map(function (o) { return Object.assign({ id: uid() }, o); }), rg = schedaPersona(per); (mm.obiettivi || []).forEach(function (o) { pr = conRif(pr, o, rg).l; });
      sm({ programma: pr, mostra: false }, true); toast('Proposta pronta: controllala prima di mostrarla');
    };
  }

  // Prima del 31/12/2026 i test di un'azienda stavano tutti in un documento: qui ognuno passa nel suo, in un'unica operazione
  async function separaTest(id) {
    var v = db.collection('mbsm-iprofile').doc(id), s = await v.get(), x = s.exists ? s.data() : {}, l = [], b = db.batch();
    if (x.titolare) l.push(['', '', x.titolare]); Object.keys(x.soci || {}).forEach(function (k) { l.push([SOCIO + k, k, x.soci[k]]); }); Object.keys(x.manager || {}).forEach(function (k) { l.push([k, k, x.manager[k]]); }); if (!l.length) return;
    l.forEach(function (o) { b.set(v.collection('persone').doc(pid(o[0])), Object.assign({}, o[2], { tipo: pid(o[0]).charAt(0), k: o[1] }), { merge: true }); }); b.set(v, { separato: new Date().toISOString() }); await b.commit();
  }
  // Test pubblicati per manager: persone[pid] = JSON ('' = tolto). "dati" è il formato di prima
  function pubblicati(p) { var t = p && p.dati ? JSON.parse(p.dati) : {}; Object.keys((p || {}).persone || {}).forEach(function (k) { var c = decodeURIComponent(k.slice(2)); if (p.persone[k]) t[c] = JSON.parse(p.persone[k]); else delete t[c]; }); return t; }
  function perPersona(t) { var o = {}; Object.keys(t).forEach(function (k) { o[pid(k)] = JSON.stringify(t[k]); }); return o; }
  function uguali(a, b) { var f = function (o) { return JSON.stringify(Object.keys(o).sort().map(function (k) { return [k, o[k]]; })); }; return f(a) === f(b); }
  async function apri(id) {
    scelta = id; soc = ''; con = ''; cA = ''; cB = ''; dichiarati = {}; sociPub = {}; regoleSoci = false; avvisoSoci = ''; accessiOk = false; pubblicata = null; testPub = null; test = {}; vede = false; avvisoTest = 'Caricamento dei test in corso.'; accessi = []; problema = ''; var g = ++giro; disegna(); if (!id) return;
    try {
      if (CONS) { accessi = ((window.GestioneMM.accessi || {})[id] || []).slice(); accessiOk = true; }
      var r = await Promise.all([db.collection('mbsm-titolari').doc(id).get(), CONS ? [] : db.collection('mbsm-titolari-accessi').where('aziende', 'array-contains', id).get()]);
      if (g !== giro) return; pubblicata = r[0].exists ? r[0].data() : null; r[1].forEach(function (d) { accessi.push(Object.assign({}, d.data(), { email: d.id })); }); accessiOk = true;
    } catch (e) { if (g !== giro) return; problema = spiega(e); }
    try {
      vecchio = false; if (!CONS) { try { await db.collection('mbsm-iprofile').doc(id).collection('persone').limit(1).get(); } catch (e) { if (e.code !== 'permission-denied') throw e; vecchio = true; } if (!vecchio) await separaTest(id); }
      var pr = db.collection('mbsm-iprofile').doc(id).collection('persone');
      var y = await Promise.all([CONS ? pr.where('consCons', '==', true).get() : vecchio ? db.collection('mbsm-iprofile').doc(id).get() : pr.get(), CONS ? { exists: false } : db.collection('mbsm-titolari-test').doc(id).get()].concat(superAdmin() ? [db.collection('mbsm-iprofile-accessi').doc('elenco').get()] : []));
      if (g !== giro) return; test = { soci: {}, manager: {}, mod: {} }; if (vecchio) test = y[0].exists ? y[0].data() : {}; else y[0].forEach(function (d) { var x = d.data(); test.mod[d.id] = x.mod || ''; if (x.tipo === 't') test.titolare = x; else if (x.tipo === 's') test.soci[x.k] = x; else test.manager[x.k] = x; }); testPub = y[1].exists ? y[1].data() : null; ammessi = y[2] && y[2].exists ? y[2].data().persone || {} : {}; vede = true;
    } catch (e) { if (g !== giro) return; avvisoTest = e.code !== 'permission-denied' ? 'I test non sono stati caricati: controlla la connessione e riapri l\'azienda.' : superAdmin() ? 'I test si attivano dopo aver inserito le nuove regole di accesso nel database.' : 'I punteggi degli I-Profile sono riservati. Per vederli chiedi a Lorenzo. Obiettivi e programma puoi compilarli.'; }
    if (vede && CONS) regoleSoci = true; else if (vede) try { var z = await db.collection('mbsm-titolari-test').doc(id).collection('soci').get(); if (g !== giro) return; z.forEach(function (d) { sociPub[d.id] = d.data().dati; }); regoleSoci = true; }
    catch (e) { if (g !== giro) return; avvisoSoci = e.code === 'permission-denied' ? 'I soci vedranno il proprio test dopo aver inserito le nuove regole di accesso nel database.' : 'I test pubblicati dei soci non sono stati caricati: controlla la connessione e riapri l\'azienda.'; }
    disegna();
  }
  // Divide la scheda: i test vanno in un documento a parte, il resto in quello leggibile dallo staff
  function dividi(az) {
    var d = prepara(az), t = {}, s = {};
    d.persone.forEach(function (p) { var g = p.progetto; if (!g) return; if (g.test) { (g.test.titolari || []).forEach(function (o) { s[o.accesso] = JSON.stringify({ nome: o.nome, att: o.att, v: o.v }); }); delete g.test.titolari; t[p.id] = g.test; delete g.test; } if (!g.obiettivi && !g.programma) p.progetto = null; });
    return { scheda: JSON.stringify(d), test: t, soci: s };
  }
  function aggiornata(az) {
    var x = dividi(az); if (pubblicata.dati !== x.scheda) return false; if (!vede) return true;
    if (CONS) return Object.keys(test.mod || {}).every(function (k) { return !test.mod[k] || test.mod[k] <= pubblicata.pubblicato; }); // i test pubblicati non li può leggere: conta quando li ha cambiati
    return uguali(perPersona(pubblicati(testPub)), perPersona(x.test)) && (!regoleSoci || uguali(sociPub, x.soci));
  }
  function testoStato(az) {
    if (problema) return problema; if (!pubblicata) return 'Mai pubblicata: il titolare non vede ancora nulla.';
    return 'Pubblicata il ' + new Date(pubblicata.pubblicato).toLocaleString('it-IT', { day: 'numeric', month: 'long', year: 'numeric', hour: '2-digit', minute: '2-digit' }) + (pubblicata.da ? ' da ' + pubblicata.da : '') + '. ' + (aggiornata(az) ? 'È aggiornata.' : 'Ci sono novità non ancora pubblicate.');
  }
  /* ---- Copertine e descrizioni dei manuali ---- in state.manuali[nome]: copertina (chiave o 'no'), descrizione */
  function miniCop(n) { var k = ManualiMM.copertina(n, ((state.manuali || {})[n] || {}).copertina); return k ? '<img src="area-titolari/copertine/' + k + '.webp" alt="" width="60" loading="lazy">' : '<span>Disegnata</span>'; }
  function scaffaleMM() {
    var l = (state.corsi || []).filter(function (c) { return !/open.?day/i.test(c); }); if (!l.length) return '';
    return '<div class="tit-box"><h3>Manuali: copertine e descrizioni</h3><p>La copertina si abbina da sola dal nome. Se non è quella giusta, cambiala. La descrizione è facoltativa e la legge il titolare, sotto il nome del manuale.</p>' + l.map(function (n) { var m = (state.manuali || {})[n] || {}, a = ManualiMM.copertina(n), t = ManualiMM.COPERTINE.find(function (c) { return c[0] === a; });
      return '<div class="man-riga" data-man="' + esc(n) + '"><div class="man-cop">' + miniCop(n) + '</div><div><b>' + esc(n) + '</b><select aria-label="Copertina di ' + esc(n) + '"><option value="">Automatica' + (t ? ': ' + esc(t[1]) : ': nessuna copertina vera trovata') + '</option>' + ManualiMM.COPERTINE.map(function (c) { return '<option value="' + c[0] + '"' + (m.copertina === c[0] ? ' selected' : '') + '>' + esc(c[1]) + '</option>'; }).join('') + '<option value="no"' + (m.copertina === 'no' ? ' selected' : '') + '>Copertina disegnata</option></select></div><textarea rows="3" maxlength="300" aria-label="Descrizione di ' + esc(n) + '" placeholder="Descrizione per il titolare (facoltativa)">' + esc(m.descrizione || '') + '</textarea></div>'; }).join('') + '</div>';
  }
  function disegna() {
    var c = document.getElementById('tit-corpo'), lista = getAziendeList(), az = azienda(), h = '<div class="tit-riga"><select class="stat-az-select" id="tit-az" aria-label="Azienda"><option value="">Scegli l\'azienda</option>' + lista.map(function (a) { return '<option value="' + esc(a.id) + '"' + (a.id === scelta ? ' selected' : '') + '>' + esc(a.name) + '</option>'; }).join('') + '</select>';
    if (az) {
      var o = opz(az.id), nasc = o.nascoste || [], pers = personeDi(az), admin = sess().ruolo === 'admin';
      h += '<button class="btn btn-ghost" id="tit-elenco">' + (CONS ? 'I tuoi clienti' : 'Tutte le aziende') + '</button><button class="btn btn-outline" id="tit-ant">' + (CONS ? 'Guarda la pagina completa' : 'Anteprima') + '</button><button class="btn btn-primary" id="tit-pub">Pubblica</button></div><p class="tit-stato" id="tit-stato" role="status" style="margin-top:12px">' + esc(testoStato(az)) + '</p>'
        + '<div class="tit-box"><h3>Che cosa vede</h3><div class="tit-due"><div>' + (pers.length ? pers.map(function (p) { return '<label><input type="checkbox" data-persona="' + esc(p.chiave) + '"' + (nasc.indexOf(p.chiave) < 0 ? ' checked' : '') + '>' + esc((p.nome + ' ' + p.cognome).trim()) + '</label>'; }).join('') : '<p>Nessuna persona collegata a questa azienda.</p>') + '</div><div>'
        + '<label><input type="checkbox" id="tit-conti"' + (o.conti !== false ? ' checked' : '') + '>Fatturato e utili dell\'azienda</label><label><input type="checkbox" id="tit-date"' + (conDate(az.id) ? ' checked' : '') + '>Prossima giornata dell\'Area Emilia</label></div></div>'
        + (pers.length ? '<h4>Il team, in breve</h4><p>Due righe per persona: chi è, di che cosa si occupa, da quanto è in azienda. Le legge il titolare.</p>' + pers.map(function (p) { return '<label class="ip-c" style="margin-top:10px">' + esc((p.nome + ' ' + p.cognome).trim()) + '<textarea rows="2" maxlength="300" data-descr="' + esc(p.chiave) + '">' + esc(descrDi(az.id, p.chiave)) + '</textarea></label>'; }).join('') : '')
        + '<label for="tit-msg" style="margin-top:12px">Messaggio al titolare (facoltativo)</label><textarea id="tit-msg" rows="4" maxlength="1500">' + esc(o.messaggio || '') + '</textarea><p>Si salva da solo quando esci dalla casella. Le note del Debriefing e la fatturazione non compaiono mai.</p><button class="btn btn-outline" id="tit-msg-via" style="margin-top:10px"' + ((o.messaggio || '').trim() ? '' : ' hidden') + '>Cancella messaggio</button></div>'
        + '<div class="tit-box" id="tit-su"><h3>Start-Up</h3><p>Il primo passo per un nuovo manager. ' + (CONS ? 'Scegli a quale partecipa ogni manager.' : 'Date, iscritti e presenze si gestiscono nella pagina Start-Up.') + '</p>' + (pers.length ? pers.map(function (p) { var x = StartUpMM.persona(p.chiave); return '<div class="su-riga"><strong>' + esc((p.nome + ' ' + p.cognome).trim()) + '</strong><select data-su="' + esc(p.chiave) + '" aria-label="Start-Up di ' + esc((p.nome + ' ' + p.cognome).trim()) + '">' + StartUpMM.opzioni(x.ed) + '</select><span>' + StartUpMM.stato(x) + '</span></div>'; }).join('') : '<p>Nessuna persona collegata a questa azienda.</p>') + '' + (CONS ? '' : '<button class="btn btn-outline" id="tit-su-apri" style="margin-top:12px">Apri la pagina Start-Up</button>') + '</div><div class="tit-box" id="tit-ip"></div><div class="tit-box" id="tit-dip"></div><div class="tit-box"><h3>Chi può entrare</h3>' + (accessi.length ? accessi.map(function (a) { return '<div class="tit-acc"><div><strong>' + esc(a.nome) + '</strong><br>' + esc(a.email) + '</div>' + (admin ? '<button class="btn btn-ghost" data-invia="' + esc(a.email) + '">Rimanda l\'email</button><button class="btn btn-danger" data-togli="' + esc(a.email) + '">Togli accesso</button>' : '') + '</div>'; }).join('') : '<p>Nessun titolare ha ancora un accesso.</p>')
        + (admin ? '<form id="tit-nuovo" class="tit-riga" style="margin-top:16px"><input type="text" id="tit-nome" placeholder="Nome e cognome" aria-label="Nome e cognome del titolare" required style="flex:1 1 200px;width:auto"><input type="email" id="tit-email" placeholder="Email" aria-label="Email del titolare" required style="flex:1 1 220px;width:auto"><button class="btn btn-primary">Dai accesso</button></form><p style="margin-top:10px">Riceve un\'email per scegliere la password: tu non la vedi mai. Potrà vedere solo ' + esc(az.name) + '. Se ci sono più soci, dai un accesso a ognuno e collegalo al suo test.</p>' : '<p style="margin-top:10px">Gli accessi li gestisce l\'amministratore.</p>') + '</div>';
    } else h += '<a class="btn btn-outline" href="area-titolari/index.html">Apri l\'Area clienti</a></div><p class="tit-stato" style="margin-top:14px">Dopo la scelta trovi l\'anteprima, il pulsante Pubblica e gli accessi.</p>' + (sess().ruolo === 'admin' ? '<div class="tit-box" id="tit-cons"></div>' : '') + scaffaleMM();
    if (CONS && !az) h = lista.length ? '<div class="cons-az">' + lista.map(function (a) { var n = personeDi(a).length; return '<button type="button" data-az="' + esc(a.id) + '">' + esc(a.name) + '<small>' + (n === 1 ? 'Un manager' : n ? n + ' manager' : 'Nessun manager') + '</small></button>'; }).join('') + '</div>' : '<p class="tit-stato">Non ci sono ancora clienti pronti per te. Scrivi al tuo Project Manager.</p>';
    c.innerHTML = h;
    var q = function (i) { return document.getElementById(i); }, stato = function () { var s = q('tit-stato'); if (s) s.textContent = testoStato(az); };
    c.querySelectorAll('[data-az]').forEach(function (b) { b.onclick = function () { apri(b.dataset.az); scrollTo(0, 0); }; });
    if (q('tit-az')) q('tit-az').onchange = function () { apri(this.value); }; if (q('tit-cons')) ConsulentiMM.box();
    c.querySelectorAll('[data-man]').forEach(function (r) {
      var nome = r.dataset.man, scrivi = function (d) { if (!state.manuali) state.manuali = {}; state.manuali[nome] = Object.assign({}, state.manuali[nome] || {}, d); save(); };
      r.querySelector('select').onchange = function () { scrivi({ copertina: this.value }); r.querySelector('.man-cop').innerHTML = miniCop(nome); toast('Copertina salvata'); };
      r.querySelector('textarea').onchange = function () { scrivi({ descrizione: this.value }); toast('Descrizione salvata'); };
    });
    if (!az) return; disegnaIP(az);
    q('tit-ant').onclick = function () { anteprima(az); }; q('tit-pub').onclick = function () { pubblica(az, this); };
    q('tit-conti').onchange = function () { salvaOpz(az.id, 'conti', this.checked); stato(); }; q('tit-date').onchange = function () { salvaOpz(az.id, 'date', this.checked); stato(); };
    c.querySelectorAll('[data-descr]').forEach(function (i) { i.onchange = function () { var d = Object.assign({}, opz(az.id).descrizioni); d[i.dataset.descr] = i.value; salvaOpz(az.id, 'descrizioni', d); stato(); }; });
    if (q('tit-su-apri')) q('tit-su-apri').onclick = function () { window.showPage('startup'); };
    c.querySelectorAll('[data-su]').forEach(function (i) { i.onchange = function () { var p = pers.find(function (x) { return x.chiave === i.dataset.su; }); StartUpMM.scrivi(p.chiave, { ed: i.value, nome: (p.cognome + ' ' + p.nome).trim(), azienda: az.name }); i.parentNode.querySelector('span').textContent = StartUpMM.stato(StartUpMM.persona(p.chiave)); stato(); }; });
    q('tit-elenco').onclick = function () { apri(''); if (q('tit-az')) q('tit-az').focus(); };
    q('tit-msg').onchange = function () { salvaOpz(az.id, 'messaggio', this.value); q('tit-msg-via').hidden = !this.value.trim(); stato(); };
    q('tit-msg-via').onclick = function () { if (!confirm('Cancellare il messaggio al titolare?')) return; q('tit-msg').value = ''; salvaOpz(az.id, 'messaggio', ''); this.hidden = true; stato(); q('tit-msg').focus(); toast(pubblicata ? 'Messaggio cancellato. Premi Pubblica per toglierlo anche dalla pagina del titolare' : 'Messaggio cancellato'); };
    c.querySelectorAll('[data-persona]').forEach(function (i) { i.onchange = function () { var l = (opz(az.id).nascoste || []).filter(function (k) { return k !== i.dataset.persona; }); if (!i.checked) l.push(i.dataset.persona); salvaOpz(az.id, 'nascoste', l); stato(); }; });
    c.querySelectorAll('[data-invia]').forEach(function (x) { x.onclick = async function () { x.disabled = true; try { await invia(x.dataset.invia); toast('Email inviata a ' + x.dataset.invia); } catch (e) { toast('Email non inviata: ' + messaggioErroreAccesso(e)); } x.disabled = false; }; });
    c.querySelectorAll('[data-togli]').forEach(function (x) { x.onclick = async function () { if (!confirm('Togliere l\'accesso a ' + x.dataset.togli + '? Non potrà più vedere ' + az.name + '.')) return; try { await db.collection('mbsm-titolari-accessi').doc(x.dataset.togli).update({ aziende: firebase.firestore.FieldValue.arrayRemove(az.id) }); toast('Accesso tolto'); ConsulentiMM.accessiCambiati(); await apri(az.id); } catch (e) { toast(spiega(e)); } }; });
    if (q('tit-nuovo')) q('tit-nuovo').onsubmit = function (e) { e.preventDefault(); nuovo(az, q('tit-nome').value.trim(), q('tit-email').value.trim().toLowerCase(), this.querySelector('button')); };
  }
  function anteprima(az) {
    var box = document.createElement('div'); box.className = 'tit-ant'; box.setAttribute('role', 'dialog'); box.setAttribute('aria-label', 'Anteprima');
    box.innerHTML = '<div><span>Anteprima: così la vede il titolare di ' + esc(az.name) + '</span><button class="btn btn-primary">Chiudi</button></div><iframe title="Anteprima area titolare" src="area-titolari/index.html?anteprima"></iframe>';
    var f = box.querySelector('iframe'), scheda = { pubblicato: new Date().toISOString(), dati: prepara(az) };
    var ascolta = function (e) { if (e.source === f.contentWindow && e.data && e.data.anteprimaPronta) f.contentWindow.postMessage({ scheda: scheda }, location.protocol === 'file:' ? '*' : location.origin); };
    var tasto = function (e) { if (e.key === 'Escape') chiudi(); }, chiudi = function () { removeEventListener('message', ascolta); removeEventListener('keydown', tasto); box.remove(); var t = document.getElementById('tit-ant'); if (t) t.focus(); };
    addEventListener('message', ascolta); addEventListener('keydown', tasto); box.querySelector('button').onclick = chiudi; document.body.appendChild(box); box.querySelector('button').focus();
  }
  async function pubblica(az, btn) {
    if (!_datiCaricati) { toast('I dati del portale non sono stati caricati: ricarica la pagina.'); return; }
    btn.disabled = true; var s = sess(), x = dividi(az), doc = { azienda: az.name, pubblicato: new Date().toISOString(), da: ((s.nome || '') + ' ' + (s.cognome || '')).trim(), dati: x.scheda }, dt = { pubblicato: doc.pubblicato, da: doc.da, persone: perPersona(x.test) };
    try { // chi non può vedere i test pubblica solo il resto: i test già pubblicati restano
      var lotto = db.batch(); lotto.set(db.collection('mbsm-titolari').doc(az.id), doc); if (vede && CONS) { // aggiorna solo le persone che può vedere: le altre restano come sono
        Object.keys(test.manager || {}).forEach(function (k) { var j = pid(k); if (!dt.persone[j]) dt.persone[j] = ''; }); lotto.set(db.collection('mbsm-titolari-test').doc(az.id), dt, { merge: true });
        var cc = db.collection('mbsm-titolari-test').doc(az.id).collection('soci'); Object.keys(x.soci).forEach(function (k) { lotto.set(cc.doc(k), { pubblicato: doc.pubblicato, dati: x.soci[k] }); });
      } else if (vede) lotto.set(db.collection('mbsm-titolari-test').doc(az.id), dt);
      if (vede && regoleSoci && !CONS) { var cs = db.collection('mbsm-titolari-test').doc(az.id).collection('soci'); Object.keys(x.soci).forEach(function (k) { lotto.set(cs.doc(k), { pubblicato: doc.pubblicato, dati: x.soci[k] }); }); Object.keys(sociPub).forEach(function (k) { if (!x.soci[k]) lotto.delete(cs.doc(k)); }); }
      await lotto.commit(); if (vede && !CONS) testPub = dt; if (vede && regoleSoci && !CONS) sociPub = x.soci; pubblicata = doc; problema = ''; toast(vede && !regoleSoci && Object.keys(x.soci).length ? 'Pubblicata, ma senza i test dei soci. ' + avvisoSoci : 'Pubblicata: ora il titolare vede i dati aggiornati'); }
    catch (e) { problema = 'NON pubblicata. ' + spiega(e); toast(problema); }
    disegna();
  }
  async function invia(email) {
    _fbAuth.languageCode = 'it';
    var url = location.protocol === 'https:' ? new URL('area-titolari/', location.href.split(/[?#]/)[0].replace(/[^/]*$/, '')).href : null;
    try { await _fbAuth.sendPasswordResetEmail(email, url ? { url: url } : undefined); }
    catch (e) { if (url && /continue-uri|continue-url/.test(e.code || '')) await _fbAuth.sendPasswordResetEmail(email); else throw e; }
  }
  async function nuovo(az, nome, email, btn) {
    if (!nome || !email) return;
    if ((_authAdmin && (_authAdmin.email || '').toLowerCase() === email) || _authUsers.some(function (u) { return (u.email || '').toLowerCase() === email; })) { toast('Questa email è già dello staff del portale: vede già tutte le aziende.'); return; }
    btn.disabled = true;
    try {
      var el = await db.collection('accesso-osm').doc('elenco').get();
      if (el.exists && (el.data().utenti || {})[email]) { toast('Questa email è abilitata ai portali OSM interni e vede già tutto: per il titolare usa un\'altra email.'); btn.disabled = false; return; }
      // Secondo accesso: prima tolgo dal documento comune il test del titolare, che altrimenti vedrebbe anche la nuova persona
      if (accessi.some(function (a) { return a.email !== email; })) {
        if (!vede) { toast('Per aggiungere un altro accesso a questa azienda serve chi può vedere gli I-Profile: chiedi a Lorenzo.'); btn.disabled = false; return; }
        var tp = pubblicati(testPub), tolto = false; Object.keys(tp).forEach(function (k) { if (tp[k].titolare) { delete tp[k].titolare; tolto = true; } });
        if (tolto) { var nt = { pubblicato: testPub.pubblicato, da: testPub.da || '', persone: perPersona(tp) }; await db.collection('mbsm-titolari-test').doc(az.id).set(nt); testPub = nt; }
      }
      await db.collection('mbsm-titolari-accessi').doc(email).set({ nome: nome, aziende: firebase.firestore.FieldValue.arrayUnion(az.id), aggiornato: new Date().toISOString() }, { merge: true });
      // password casuale che nessuno conosce: il titolare sceglie la sua dall'email
      try { await _authSecondaria().createUserWithEmailAndPassword(email, Array.from(crypto.getRandomValues(new Uint32Array(6))).join('-') + 'Aa!'); await _authSecondaria().signOut(); } catch (e) { if (e.code !== 'auth/email-already-in-use') throw e; }
      ConsulentiMM.accessiCambiati(); await invia(email); toast('Accesso creato: ' + email + ' riceve l\'email per scegliere la password' + (accessi.length && !haAccesso(email) ? '. Ora collega ogni titolare alla sua email e premi Pubblica' : ''));
    } catch (e) { toast(e.code === 'permission-denied' ? spiega(e) : 'Accesso non completato: ' + messaggioErroreAccesso(e)); }
    await apri(az.id);
  }
  window.GestioneMM = { apri: apri, disegna: disegna, scelta: function () { return scelta; }, spiega: spiega, invia: invia, personeDi: personeDi, accessi: {} };
  // Dall'Area clienti: index.html#area=idAzienda apre subito quell'azienda, #vedi=idAzienda anche la vista del titolare
  var dritto = (location.hash.match(/^#(?:area|vedi)=(.+)$/) || [])[1], vedi = /^#vedi=/.test(location.hash);
  if (dritto) { var giri = 0, att = setInterval(function () {
    if (++giri > 1200) return clearInterval(att);
    if (!_datiCaricati || !/^(admin|pm)$/.test(sess().ruolo || '') || !document.querySelector('.page.active')) return;
    clearInterval(att); history.replaceState(null, '', location.pathname + location.search); var id = decodeURIComponent(dritto);
    setTimeout(function () { if (getAziendeList().some(function (a) { return a.id === id; })) scelta = id; window.showPage('titolari'); if (vedi && scelta === id) apri(id).then(function () { var az = azienda(); if (az && !document.querySelector('.tit-ant')) anteprima(az); }); }, 300);
  }, 250); }
  var prima = window.showPage;
  window.showPage = function (n) { var r = prima.apply(this, arguments); if (n === 'titolari' && pg.classList.contains('active')) { if (scelta) apri(scelta); else disegna(); } return r; };
})();
