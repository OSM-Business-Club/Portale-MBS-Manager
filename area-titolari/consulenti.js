/* ACCESSO DEI CONSULENTI (2026-12-31). Il consulente ha, SOLO per i suoi clienti, gli stessi strumenti del Super Admin.
   Il portale tiene tutte le aziende in un documento unico, che il consulente non può leggere. Per ogni azienda collegata si usano quindi:
   - mbsm-consulenti/{email}          { nome, consId, aziende:[id] }  chi è e quali aziende vede (lo scrive solo l'amministratore)
   - mbsm-consulente-dati/{azienda}   copia di sola lettura dei dati del portale, scritta dallo staff
   - mbsm-consulente-lavoro/{azienda} parte modificabile da entrambi: scelte, messaggio, obiettivi, programma, Diploma, Start-Up
   Le modifiche fatte insieme si uniscono con unisciTreVersioni (osm-comune.js).
   I punteggi NON passano mai da qui: stanno in mbsm-iprofile/{azienda}/persone, e il consulente legge solo quelli con consCons = true. */
var ConsulentiMM = (function () {
  var CONS = /[?&]consulente\b/.test(location.search), G = window.GestioneMM, base = {}, versione = {}, inviati = {}, ascolti = {}, inCorso = {}, sospesi = {}, elenco = null, accessi = null, errore = '', salvaPortale = window.save, tempo = null;
  var esc = function (s) { return escHtml(s == null ? '' : String(s)); }, copia = function (x) { return JSON.parse(JSON.stringify(x === undefined ? null : x)); };
  function lavoroRef(id) { return db.collection('mbsm-consulente-lavoro').doc(id); }
  function aziendaDi(id) { return getAziendeList().find(function (a) { return a.id === id; }); }

  // Ogni salvataggio aumenta "ver": così l'eco in ritardo di una propria modifica non viene scambiato per il lavoro di un collega
  function senzaVer(r) { var x = copia(r); delete x.ver; return x; }
  function segnaBase(id, r) { base[id] = senzaVer(r); versione[id] = r.ver || 0; }
  /* ---- La parte modificabile di un'azienda, presa da state e rimessa in state ---- */
  function estrai(az) {
    var d = {}, s = {}, D = (state.diplomaMM || {}).persone || {}, S = (state.startupMM || {}).persone || {};
    G.personeDi(az).forEach(function (p) { if (D[p.chiave]) d[p.chiave] = D[p.chiave]; if (S[p.chiave]) s[p.chiave] = S[p.chiave]; });
    return copia({ areaTitolari: (state.areaTitolari || {})[az.id] || {}, iprofile: (state.iprofile || {})[az.id] || {}, diploma: d, startup: s });
  }
  function inserisci(az, l) {
    l = copia(l); ['areaTitolari', 'iprofile'].forEach(function (k) { if (!state[k]) state[k] = {}; if (l[k]) state[k][az.id] = l[k]; });
    if (!state.diplomaMM) state.diplomaMM = {}; state.diplomaMM.persone = Object.assign({}, state.diplomaMM.persone, l.diploma);
    if (!state.startupMM) state.startupMM = {}; state.startupMM.persone = Object.assign({}, state.startupMM.persone, l.startup);
  }
  function ridisegna(id) {
    if (G.scelta() !== id || !document.querySelector('#page-titolari.active')) return;
    if (_stoScrivendo()) _mostraAvvisoColleghi(G.disegna); else { var y = scrollY; G.disegna(); scrollTo(0, y); }
  }
  async function salvaLavoro(az) {
    if (inCorso[az.id]) { inCorso[az.id] = 2; return; }
    try {
      do {
        inCorso[az.id] = 1; var mio = estrai(az), unito = mio, ver = 0;
        await db.runTransaction(async function (tx) {
          var s = await tx.get(lavoroRef(az.id)), r = s.exists ? senzaVer(s.data()) : null; ver = s.exists ? s.data().ver || 0 : 0;
          unito = r && base[az.id] && !_uguali(r, base[az.id]) ? unisciTreVersioni(base[az.id], mio, r) : mio;
          if (!r || !_uguali(unito, r)) { ver++; tx.set(lavoroRef(az.id), Object.assign({}, unito, { ver: ver })); }
        });
        base[az.id] = copia(unito); versione[az.id] = ver;
        if (!_uguali(unito, mio)) { inserisci(az, unisciTreVersioni(mio, estrai(az), copia(unito))); if (!CONS) salvaPortale(); ridisegna(az.id); }
      } while (inCorso[az.id] === 2);
    } finally { inCorso[az.id] = 0; var x = sospesi[az.id]; delete sospesi[az.id]; if (x) ricevi(az, x); }
  }
  function ricevi(az, r) {
    if (inCorso[az.id]) { sospesi[az.id] = r; return; }
    if (!base[az.id] || (r.ver || 0) <= versione[az.id]) return; versione[az.id] = r.ver; r = senzaVer(r);
    var mio = estrai(az), unito = unisciTreVersioni(base[az.id], mio, r); base[az.id] = copia(r);
    if (_uguali(unito, mio)) return; inserisci(az, unito); if (!CONS) salvaPortale(); ridisegna(az.id);
  }
  function ascolta(az) { if (ascolti[az.id]) return; ascolti[az.id] = lavoroRef(az.id).onSnapshot(function (s) { if (s.exists && !s.metadata.hasPendingWrites) ricevi(az, s.data()); }, function (e) { console.warn('Lavoro consulente', e.code); delete ascolti[az.id]; }); }

  /* ================= LATO CONSULENTE ================= */
  async function avviaConsulente() {
    document.documentElement.classList.add('modo-consulente'); var cur = document.createElement('link'); cur.rel = 'stylesheet'; cur.href = 'area-titolari/cursore.css?v=20270101a'; document.head.appendChild(cur);
    var via = function () { location.replace('area-titolari/index.html'); }, u = await accessoOsmUtenteCorrente(); if (!u) return via();
    var io, email = u.email.toLowerCase(); try { var d = await db.collection('mbsm-consulenti').doc(email).get(); if (!d.exists) return via(); io = d.data(); } catch (e) { return via(); }
    window.getAuthSession = function () { return { ruolo: 'consulente', email: email, nome: io.nome || '', cognome: '' }; };
    window.save = async function () { var az = aziendaDi(G.scelta()); if (!az) return false; return salvataggioSicuro(function () { return salvaLavoro(az); }, null, window.save); };
    // Un'azienda senza dati pronti non blocca le altre
    var id = io.aziende || [], l = await Promise.all(id.map(function (a) { return Promise.all([db.collection('mbsm-consulente-dati').doc(a).get(), lavoroRef(a).get()]).catch(function () { return null; }); })), mancano = 0;
    state.partners = []; state.iscritti = []; state.debriefing = []; state.statisticheObiettivi = []; state.statistiche = {}; G.accessi = {};
    l.forEach(function (r, i) {
      if (!r || !r[0].exists) { mancano++; return; } var x = JSON.parse(r[0].data().dati);
      ['partners', 'iscritti', 'debriefing', 'statisticheObiettivi'].forEach(function (k) { state[k] = state[k].concat(x[k] || []); });
      Object.assign(state.statistiche, x.statistiche); ['corsi', 'manuali', 'sussidiario'].forEach(function (k) { if (x[k]) state[k] = x[k]; });
      state.startupMM = Object.assign({}, state.startupMM, x.startup); if (x.diplomaPunti) state.diplomaMM = Object.assign({}, state.diplomaMM, { punti: x.diplomaPunti }); G.accessi[id[i]] = x.accessi || [];
      var az = aziendaDi(id[i]); if (az && r[1].exists) { segnaBase(az.id, r[1].data()); inserisci(az, base[az.id]); }
    });
    _datiCaricati = true;
    var testa = document.createElement('header'); testa.className = 'testa-cons'; testa.innerHTML = '<img src="area-titolari/logo-chiaro.webp" alt="MBS Manager" width="140"><span>' + esc(io.nome) + '<small>I tuoi clienti</small></span><button type="button">Esci</button>';
    document.body.prepend(testa); testa.querySelector('button').onclick = async function () { await accessoOsmLogout(); via(); };
    document.querySelectorAll('.page').forEach(function (p) { p.classList.remove('active'); }); document.getElementById('page-titolari').classList.add('active');
    document.querySelector('#page-titolari .section-title').innerHTML = 'I tuoi <span>clienti</span>'; document.querySelector('#page-titolari .section-subtitle').textContent = 'Scegli l\'azienda: puoi vedere e aggiornare tutto quello che la riguarda. Il titolare vede le novità dopo che premi Pubblica.';
    G.disegna(); if (mancano) toast(mancano === 1 ? 'Un\'azienda non è ancora pronta: chiedi al Project Manager di aprire il portale' : mancano + ' aziende non sono ancora pronte: chiedi al Project Manager di aprire il portale');
    getAziendeList().forEach(ascolta);
  }

  /* ================= LATO STAFF ================= */
  function gestisce() { return /^(admin|pm)$/.test((getAuthSession() || {}).ruolo || ''); }
  function consulenti() { var v = {}, o = []; (state.partners || []).forEach(function (p) { (p.consulenti || []).forEach(function (c) { if (!c.id || !(c.name || '').trim()) return; var k = _statNormAz(c.name); if (!v[k]) { v[k] = { id: c.id, nome: c.name.trim(), partner: p.name || '', aziende: [] }; o.push(v[k]); } (c.aziende || []).forEach(function (a) { if (a.id && a.name) v[k].aziende.push(a.id); }); v[k].ids = (v[k].ids || []).concat(c.id); }); }); return o.sort(function (a, b) { return a.nome.localeCompare(b.nome, 'it'); }); }
  function datiDi(az, accessi) {
    var n = _statNormAz(az.name), suoi = function (l) { return (l || []).filter(function (x) { return _statNormAz(x.azienda) === n; }); }, P = [];
    (state.partners || []).forEach(function (p) { (p.consulenti || []).forEach(function (c) { (c.aziende || []).forEach(function (a) { if (a.id === az.id) P.push({ id: p.id, name: p.name, consulenti: [{ id: c.id, name: c.name, aziende: [a] }] }); }); }); });
    var s = {}; if ((state.statistiche || {})[az.id]) s[az.id] = state.statistiche[az.id]; var su = state.startupMM || {};
    return JSON.stringify({ partners: P, iscritti: suoi(state.iscritti), debriefing: suoi(state.debriefing), statisticheObiettivi: suoi(state.statisticheObiettivi), statistiche: s, corsi: state.corsi || [], manuali: state.manuali || {}, sussidiario: state.sussidiario || null, startup: { edizioni: su.edizioni || {}, sedi: su.sedi || {} }, diplomaPunti: (state.diplomaMM || {}).punti || null, accessi: accessi });
  }
  async function leggiElenco() { var r = await db.collection('mbsm-consulenti').get(), l = []; r.forEach(function (d) { l.push(Object.assign({}, d.data(), { email: d.id })); }); elenco = l; errore = ''; return l; }
  async function sincronizza() {
    if (!elenco || !elenco.length || !_datiCaricati || !gestisce()) return;
    var C = consulenti(), tutte = {};
    if (getAuthSession().ruolo === 'admin') for (var i = 0; i < elenco.length; i++) { // un cliente che cambia consulente cambia anche accesso
      var e = elenco[i], c = C.find(function (x) { return x.ids.indexOf(e.consId) >= 0; }), a = c ? c.aziende.slice().sort() : [];
      if (JSON.stringify(a) !== JSON.stringify((e.aziende || []).slice().sort())) { await db.collection('mbsm-consulenti').doc(e.email).update({ aziende: a }); e.aziende = a; }
    }
    elenco.forEach(function (e) { (e.aziende || []).forEach(function (a) { tutte[a] = 1; }); });
    var id = Object.keys(tutte);
    for (var j = 0; j < id.length; j++) {
      var az = aziendaDi(id[j]); if (!az) continue;
      if (!base[az.id]) { // prima volta in questa sessione: quello che c'è già nella parte condivisa vale più della copia del portale
        var s = await lavoroRef(az.id).get(); if (s.exists) { var r = s.data(), prima = estrai(az); segnaBase(az.id, r); inserisci(az, base[az.id]); if (!_uguali(prima, estrai(az))) { salvaPortale(); ridisegna(az.id); } }
      }
      if (!base[az.id] || !_uguali(base[az.id], estrai(az))) await salvaLavoro(az);
      ascolta(az);
      if (!accessi) { var acc = []; (await db.collection('mbsm-titolari-accessi').get()).forEach(function (d) { acc.push(Object.assign({ email: d.id }, d.data())); }); accessi = acc; }
      var t = datiDi(az, accessi.filter(function (x) { return (x.aziende || []).indexOf(az.id) >= 0; }).map(function (x) { return { email: x.email, nome: x.nome || '' }; }));
      if (inviati[az.id] !== t) { if (new Blob([t]).size > 1000000) { console.error('Dati troppo grandi per il consulente', az.name); continue; } await db.collection('mbsm-consulente-dati').doc(az.id).set({ dati: t, quando: new Date().toISOString() }); inviati[az.id] = t; }
    }
  }
  var gira = null;
  function programma(ms) { clearTimeout(tempo); tempo = setTimeout(function () { gira = (gira || Promise.resolve()).then(sincronizza).then(function () { errore = ''; }, function (e) { errore = G.spiega(e); console.error('Consulenti', e); _mostraBannerSalvataggio('errore', 'Le ultime modifiche non sono arrivate ai consulenti. Controlla la connessione.', false); }); }, ms); }
  function avviaStaff() {
    window.save = function () { var r = salvaPortale.apply(this, arguments); if (elenco && elenco.length) programma(1500); return r; };
    var giri = 0, att = setInterval(async function () { if (++giri > 2400) return clearInterval(att); if (!_datiCaricati || !gestisce() || !_fbAuth.currentUser) return; clearInterval(att); try { await leggiElenco(); programma(0); } catch (e) { errore = e.code === 'permission-denied' ? 'Questa parte si attiva dopo aver inserito le nuove regole di accesso nel database.' : G.spiega(e); } box(); }, 500);
  }
  // Riquadro nella pagina Area titolari, senza azienda scelta. Lo usa solo l'amministratore
  function box() {
    var b = document.getElementById('tit-cons'); if (!b) return; var C = consulenti(), usati = (elenco || []).map(function (e) { return e.consId; });
    b.innerHTML = '<h3>Accesso dei consulenti</h3><p>Ogni consulente entra dall\'Area clienti con la sua email e, solo per i suoi clienti, vede e modifica quello che vedi tu. Gli I-Profile li vede solo se la persona ha accettato: la spunta è nella scheda di ognuno.</p>'
      + (errore ? '<p><strong>' + esc(errore) + '</strong></p>' : '') + (elenco || []).map(function (e) { var n = (e.aziende || []).length; return '<div class="tit-acc"><div><strong>' + esc(e.nome) + '</strong><br>' + esc(e.email) + '<br>' + (n === 1 ? 'Un cliente' : n + ' clienti') + '</div><button class="btn btn-ghost" data-ci="' + esc(e.email) + '">Rimanda l\'email</button><button class="btn btn-danger" data-ct="' + esc(e.email) + '">Togli accesso</button></div>'; }).join('')
      + (elenco ? '<form id="cons-nuovo" class="tit-riga" style="margin-top:16px"><select id="cons-chi" aria-label="Consulente" required style="flex:1 1 240px"><option value="">Scegli il consulente</option>' + C.filter(function (c) { return !c.ids.some(function (i) { return usati.indexOf(i) >= 0; }); }).map(function (c) { return '<option value="' + esc(c.id) + '">' + esc(c.nome) + ' (' + (c.aziende.length === 1 ? 'un cliente' : c.aziende.length + ' clienti') + ')</option>'; }).join('') + '</select><input type="email" id="cons-email" placeholder="Email" aria-label="Email del consulente" required style="flex:1 1 220px;width:auto"><button class="btn btn-primary">Dai accesso</button></form><p style="margin-top:10px">Riceve un\'email per scegliere la password. I suoi clienti sono quelli assegnati a lui nella pagina Clienti: se cambiano, l\'accesso si aggiorna quando apri il portale.</p>' : '');
    b.querySelectorAll('[data-ci]').forEach(function (x) { x.onclick = async function () { x.disabled = true; try { await G.invia(x.dataset.ci); toast('Email inviata a ' + x.dataset.ci); } catch (e) { toast('Email non inviata: ' + messaggioErroreAccesso(e)); } x.disabled = false; }; });
    b.querySelectorAll('[data-ct]').forEach(function (x) { x.onclick = async function () { if (!confirm('Togliere l\'accesso a ' + x.dataset.ct + '? Non potrà più vedere i suoi clienti. Il lavoro già fatto resta.')) return; try { await db.collection('mbsm-consulenti').doc(x.dataset.ct).delete(); await leggiElenco(); toast('Accesso tolto'); } catch (e) { toast(G.spiega(e)); } box(); }; });
    var f = document.getElementById('cons-nuovo'); if (f) f.onsubmit = function (e) { e.preventDefault(); nuovo(C.find(function (c) { return c.id === document.getElementById('cons-chi').value; }), document.getElementById('cons-email').value.trim().toLowerCase(), f.querySelector('button')); };
  }
  async function nuovo(c, email, btn) {
    if (!c || !email) return; if (elenco.some(function (e) { return e.email === email; })) { toast('Questa email è già collegata a un consulente'); return; }
    if (_authAdmin && (_authAdmin.email || '').toLowerCase() === email) { toast('Questa è l\'email dell\'amministratore'); return; }
    btn.disabled = true;
    try {
      var t = await db.collection('mbsm-titolari-accessi').doc(email).get(); if (t.exists && (t.data().aziende || []).length) { toast('Questa email è già di un titolare: per il consulente usane un\'altra'); btn.disabled = false; return; }
      var el = await db.collection('accesso-osm').doc('elenco').get();
      if (el.exists && (el.data().utenti || {})[email] && !confirm(email + ' è già abilitata ai portali OSM: nell\'Area clienti vedrà solo i suoi clienti, ma dagli altri portali può ancora leggere i dati generali di tutte le aziende. Continuo?')) { btn.disabled = false; return; }
      await db.collection('mbsm-consulenti').doc(email).set({ nome: c.nome, consId: c.id, aziende: c.aziende, creato: new Date().toISOString() });
      try { await _authSecondaria().createUserWithEmailAndPassword(email, Array.from(crypto.getRandomValues(new Uint32Array(6))).join('-') + 'Aa!'); await _authSecondaria().signOut(); } catch (e) { if (e.code !== 'auth/email-already-in-use') throw e; }
      await leggiElenco(); programma(0); await G.invia(email); toast('Accesso creato: ' + email + ' riceve l\'email per scegliere la password');
    } catch (e) { toast(e.code === 'permission-denied' ? G.spiega(e) : 'Accesso non completato: ' + messaggioErroreAccesso(e)); }
    box();
  }
  var st = document.createElement('style');
  st.textContent = '.testa-cons{display:none}.modo-consulente .navbar,.modo-consulente #view-login,.modo-consulente .ux-destra{display:none!important}.modo-consulente .testa-cons{display:flex;align-items:center;gap:18px;padding:12px clamp(16px,3vw,32px);background:#051842;color:#fff}.testa-cons img{height:auto}.testa-cons span{flex:1;font-weight:600;overflow-wrap:anywhere}.testa-cons small{display:block;font-weight:400;font-size:.85rem;color:#cdd6ea}.testa-cons button{background:none;border:1px solid currentColor;border-radius:10px;color:#fff;min-height:44px;padding:0 18px;font:inherit;font-weight:600;cursor:pointer}.testa-cons button:hover{background:#ffffff1f}.modo-consulente body{padding-top:0!important}.modo-consulente #page-titolari{padding-top:0;margin-top:0}.cons-az{display:grid;grid-template-columns:repeat(auto-fill,minmax(min(100%,260px),1fr));gap:14px;margin-top:18px}.cons-az button{text-align:left;padding:18px;border-radius:12px;border:1px solid var(--accento-border);background:transparent;color:var(--testo-chiaro);font:inherit;font-weight:600;font-size:1.05rem;cursor:pointer;overflow-wrap:anywhere}.cons-az button:hover{border-color:var(--accento)}.cons-az small{display:block;margin-top:4px;font-weight:400;color:var(--testo-muted)}';
  document.head.appendChild(st);
  if (CONS) document.addEventListener('DOMContentLoaded', avviaConsulente); else avviaStaff();
  return { box: box, accessiCambiati: function () { accessi = null; if (elenco && elenco.length) programma(500); } };
})();
