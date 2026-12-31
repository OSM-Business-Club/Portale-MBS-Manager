/* Area titolari MBS Manager: accesso e lettura.
   La protezione vera è nelle regole del database: ogni titolare può leggere solo le schede delle aziende
   associate alla sua email (mbsm-titolari-accessi/{email}). Questa pagina non può scrivere nulla. */
(function () {
  var $ = function (id) { return document.getElementById(id); }, auth, db;
  function esito(t, err) { var e = $('esito'); e.hidden = !t; e.textContent = t || ''; e.className = 'esito' + (err ? ' err' : ''); }
  function mostra(cosa) { $('accesso').hidden = cosa !== 'accesso'; $('area').hidden = cosa !== 'area'; }
  function carica(src) { return new Promise(function (ok, no) { var s = document.createElement('script'); s.src = src; s.onload = ok; s.onerror = no; document.head.appendChild(s); }); }
  $('stampa').onclick = $('stampa2').onclick = function () { print(); };
  // Home: sempre raggiungibile dal logo e dal pulsante
  function home(f) { $('tutte').onclick = $('logo').onclick = function () { f(); scrollTo(0, 0); var t = $('vista').querySelector('h1'); if (t) { t.tabIndex = -1; t.focus({ preventScroll: true }); } }; }
  function pagina(s) { AreaTitolari.disegna($('vista'), s); home(function () { AreaTitolari.disegna($('vista'), s); }); }

  // Anteprima dentro il portale: i dati arrivano dalla finestra che la contiene, stesso sito
  if (/[?&]anteprima\b/.test(location.search) && parent !== window) {
    addEventListener('message', function (e) {
      if (e.source !== parent || (location.protocol !== 'file:' && e.origin !== location.origin) || !e.data || !e.data.scheda) return;
      mostra('area'); $('esci').hidden = true; pagina(e.data.scheda);
    });
    parent.postMessage({ anteprimaPronta: true }, location.protocol === 'file:' ? '*' : location.origin);
    return;
  }
  if (/[?&]bozza\b/.test(location.search)) {
    carica('dati-inventati.js').then(function () { mostra('area'); $('esci').onclick = function () { location.href = location.pathname; }; pagina(DATI_INVENTATI); });
    return;
  }
  if (location.protocol === 'file:') $('bozza').hidden = false;

  var ERR = { 'auth/invalid-email': 'Controlla l\'indirizzo email.', 'auth/too-many-requests': 'Troppi tentativi. Aspetta qualche minuto e riprova.', 'auth/network-request-failed': 'Connessione assente. Controlla la rete e riprova.', 'auth/user-disabled': 'Questo accesso è stato disattivato.' };
  function errore(e) { return ERR[e && e.code] || (/^auth\/(invalid|wrong|user-not)/.test((e && e.code) || '') ? 'Email o password non corretti.' : 'Qualcosa non ha funzionato. Riprova tra poco.'); }

  // I test stanno in un documento separato, leggibile solo dal titolare dell'azienda e da chi è autorizzato
  // Con più soci il test di ognuno è in un documento suo, che le regole fanno leggere solo alla sua email
  async function leggiMio(id, email) { try { var s = await db.collection('mbsm-titolari-test').doc(id).collection('soci').doc(email).get(); return s.exists ? JSON.parse(s.data().dati) : null; } catch (e) { if (e.code === 'permission-denied') return null; throw e; } }
  function testDi(d) { var t = d && d.dati ? JSON.parse(d.dati) : {}; Object.keys((d || {}).persone || {}).forEach(function (k) { var c = decodeURIComponent(k.slice(2)); if (d.persone[k]) t[c] = JSON.parse(d.persone[k]); else delete t[c]; }); return t; } // un campo per manager; "dati" è il formato di prima
  function unisci(dati, test, mio) { var t = testDi(test); (dati.persone || []).forEach(function (p) { if (t[p.id]) { p.progetto = p.progetto || {}; p.progetto.test = t[p.id]; if (mio && t[p.id].confronto) t[p.id].titolare = mio; } }); return dati; }
  async function leggiTest(id) { try { var s = await db.collection('mbsm-titolari-test').doc(id).get(); return s.exists ? s.data() : null; } catch (e) { if (e.code === 'permission-denied') return null; throw e; } }
  async function apri(utente) {
    var email = (utente.email || '').toLowerCase(), schede = [];
    // Consulente: lavora sui suoi clienti dentro il portale, che per lui carica solo quelli
    if (utente.emailVerified) { try { await utente.getIdToken(true); var co = await db.collection('mbsm-consulenti').doc(email).get(); if (co.exists) { location.href = '../index.html?consulente'; return new Promise(function () {}); } } catch (e) { if (e.code !== 'permission-denied') return fuori('Connessione assente. Riprova tra poco.'); } }
    var info = {}, aziende = null, attivo = true, nome = '';
    try { // staff: solo chi è abilitato al portale può leggerne i dati, e vede TUTTE le aziende, anche quelle non pubblicate
      var portale = await db.collection('portali').doc('mbs-manager').get(); aziende = {};
      ((portale.exists && portale.data().partners) || []).forEach(function (p) { (p.consulenti || []).forEach(function (c) { (c.aziende || []).forEach(function (x) { if (x.id && x.name) { aziende[x.id] = x.name; info[x.id] = { cons: c.name || p.name || '', pers: (x.persone || []).length }; } }); }); });
    } catch (e) { if (e.code !== 'permission-denied') return fuori('Connessione assente. Riprova tra poco.'); }
    if (aziende) {
      try { var ac = (await db.collection('portali').doc('mbs-manager-auth').get()).data() || {}, io = [ac.admin].concat(ac.users || []).find(function (u) { return u && (u.email || '').toLowerCase() === email; }); nome = (io && io.nome) || ''; } catch (e) { nome = ''; }
      try {
        var tutte = await db.collection('mbsm-titolari').get(); tutte.forEach(function (d) { schede.push({ id: d.id, d: d.data() }); });
        try { var tt = await db.collection('mbsm-titolari-test').get(), per = {}; tt.forEach(function (d) { per[d.id] = d.data(); }); schede.forEach(function (s) { s.t = per[s.id]; }); } catch (e) { if (e.code !== 'permission-denied') throw e; }
      } catch (e) { if (e.code !== 'permission-denied') return fuori('Connessione assente. Riprova tra poco.'); attivo = false; }
      Object.keys(aziende).forEach(function (id) { if (!schede.some(function (s) { return s.id === id && s.d.dati; })) schede.push({ id: id, nome: aziende[id] }); });
      if (!schede.length) return fuori('Nel portale non ci sono ancora aziende.');
    } else {
      if (!utente.emailVerified) {
        await utente.sendEmailVerification().catch(function () {});
        return fuori('Prima dobbiamo confermare che questa email è tua: ti abbiamo inviato un messaggio. Apri il link e poi accedi di nuovo.');
      }
      await utente.getIdToken(true);
      try {
        var acc = await db.collection('mbsm-titolari-accessi').doc(email).get(), ids = acc.exists ? acc.data().aziende || [] : [];
        for (var i = 0; i < ids.length; i++) { var s = await db.collection('mbsm-titolari').doc(ids[i]).get(); if (s.exists) schede.push({ id: s.id, d: s.data(), t: await leggiTest(s.id), mio: await leggiMio(s.id, email) }); }
        if (!ids.length) return fuori('Questo accesso non è attivo. Scrivi al tuo Project Manager.');
        if (!schede.length) return fuori('Il tuo accesso è attivo, ma i dati non sono ancora stati pubblicati.');
      } catch (e2) { return fuori(e2.code === 'permission-denied' ? 'Questo accesso non è attivo. Scrivi al tuo Project Manager.' : 'Connessione assente. Riprova tra poco.'); }
    }
    schede = schede.filter(function (s) { return s.nome || s.d.dati; }).map(function (s) { return s.nome ? { id: s.id, vuota: true, scheda: { dati: { azienda: s.nome } } } : { id: s.id, scheda: { pubblicato: s.d.pubblicato, dati: unisci(JSON.parse(s.d.dati), s.t, s.mio) } }; })
      .sort(function (a, b) { return a.scheda.dati.azienda.localeCompare(b.scheda.dati.azienda, 'it'); });
    if (!schede.length) return fuori('I dati non sono ancora stati pubblicati.');
    var sel = $('azienda'); sel.replaceChildren.apply(sel, schede.map(function (s, i) { return new Option(s.scheda.dati.azienda + (s.vuota ? ' (non pubblicata)' : ''), i); }));
    schede.forEach(function (s) { s.info = info[s.id]; }); $('portale').hidden = !aziende;
    var piu = !!aziende || schede.length > 1, aperta = null;
    var mostraScheda = function (n) {
      var s = schede[n], l = '../index.html#'; aperta = s; sel.value = n; $('scegli').hidden = schede.length < 2; scrollTo(0, 0);
      $('striscia').hidden = !aziende || s.vuota; $('novita').href = l + 'vedi=' + encodeURIComponent(s.id);
      if (!s.vuota) { AreaTitolari.disegna($('vista'), s.scheda); if (aziende) tuttiISoci(s, function () { return aperta === s; }); return; }
      $('vista')._ridisegna = null;
      $('vista').innerHTML = '<section class="capo"><div class="wrap"><h1>' + AreaTitolari.esc(s.scheda.dati.azienda) + '</h1><p>' + (s.info && s.info.cons ? 'Consulente: ' + AreaTitolari.esc(s.info.cons) : '') + '</p></div></section><section class="wrap ferma"><h2>' + (attivo ? 'Pagina da pubblicare' : 'Area clienti non ancora attiva') + '</h2><p style="margin-top:8px;max-width:44em">' + (attivo ? 'Il titolare non vede ancora nulla. Tu puoi già guardare la sua pagina con i dati veri del portale e pubblicarla quando è pronta.' : 'Nel database mancano le nuove regole di accesso.') + '</p><p class="due-btn"><a class="btn" href="' + l + 'vedi=' + encodeURIComponent(s.id) + '">Guarda come la vede il titolare</a><a class="btn chiaro" href="' + l + 'area=' + encodeURIComponent(s.id) + '">Prepara e pubblica</a></p></section>';
    };
    sel.onchange = function () { mostraScheda(+sel.value); };
    home(function () { if (!piu) return mostraScheda(0); aperta = null; elenco(schede, nome, attivo, !!aziende, mostraScheda); $('scegli').hidden = $('striscia').hidden = true; });
    mostra('area'); $('tutte').onclick();
  }

  // Staff autorizzato agli I-Profile: carica i test dei soci, per guardare la pagina come la vede ognuno
  async function tuttiISoci(s, ancora) {
    var l = (s.scheda.dati.persone || []).map(function (p) { return p.progetto && p.progetto.test; }).filter(function (t) { return t && t.confronto && !t.titolari; }); if (!l.length) return;
    try { var r = await db.collection('mbsm-titolari-test').doc(s.id).collection('soci').get(), v = []; r.forEach(function (d) { v.push(JSON.parse(d.data().dati)); }); if (!v.length) return; l.forEach(function (t) { t.titolari = v; }); if (ancora()) AreaTitolari.disegna($('vista'), s.scheda); } catch (e) { console.warn('Test dei soci non disponibili', e.code); }
  }

  /* ---- Elenco delle aziende: per lo staff, e per i titolari con più aziende ---- */
  function elenco(schede, nome, attivo, staff, apri) {
    var esc = AreaTitolari.esc, t = schede.length, n = schede.filter(function (s) { return !s.vuota; }).length, o = new Date().getHours(), v = $('vista'), filtro = '';
    var sigla = function (a) { var p = a.replace(/[^\p{L}\p{N}\s'’]/gu, ' ').split(/[\s'’]+/).filter(function (x) { return x.length > 1 && !/^(srl|spa|sas|snc|di|de|del|della|dei|e|la|il)$/i.test(x); }); return ((p[0] || a)[0] + (p[1] ? p[1][0] : (p[0] || a)[1] || '')).toUpperCase(); };
    var sotto = function (s) { var i = s.info, m = s.vuota ? (i ? i.pers : 0) : (s.scheda.dati.persone || []).length, q = m === 1 ? 'Un manager' : m ? m + ' manager' : s.vuota ? '' : 'Nessun manager'; return (staff && i && i.cons ? 'Consulente: ' + esc(i.cons) + '<br>' : '') + q; };
    var fondo = function (s) {
      if (s.vuota) return '<span><span class="stato">Da pubblicare</span></span>';
      var P = s.scheda.dati.persone || [], m = P.length ? Math.round(P.reduce(function (a, x) { return a + (x.media || 0); }, 0) / P.length) : null, d = new Date(s.scheda.pubblicato);
      return '<span><span class="stato ok">' + (staff ? 'Pubblicata' : 'Aggiornata') + '</span><span>' + d.toLocaleDateString('it-IT', { day: 'numeric', month: 'short', year: 'numeric' }) + '</span></span>' + (m === null ? '' : '<span><span>Percorso di studio</span><b>' + m + '%</b></span><span class="barra"><i style="width:' + m + '%"></i></span>');
    };
    v._ridisegna = null; v.classList.remove('anima');
    v.innerHTML = '<section class="capo"><div class="wrap"><h1 tabindex="-1">' + (staff ? 'Area clienti' : 'Le tue aziende') + '</h1><p>' + (o < 5 || o >= 18 ? 'Buonasera' : o < 13 ? 'Buongiorno' : 'Buon pomeriggio') + (nome ? ' ' + esc(nome) : '') + '. ' + (!attivo ? 'L\'Area clienti non è ancora attiva: nel database mancano le nuove regole di accesso.' : staff ? 'Scegli un\'azienda per vedere la pagina del suo titolare.' : 'Scegli quale vuoi vedere.') + '</p></div></section><div class="wrap">'
      + (staff ? '<div class="comandi"><input type="search" id="cerca" aria-label="Cerca azienda o consulente" placeholder="Cerca azienda o consulente" autocomplete="off"><div class="filtri" role="group" aria-label="Mostra">' + [['', 'Tutte', t], ['si', 'Pubblicate', n], ['no', 'Da pubblicare', t - n]].map(function (f) { return '<button type="button" data-filtro="' + f[0] + '" aria-pressed="' + !f[0] + '">' + f[1] + ' ' + f[2] + '</button>'; }).join('') + '</div></div>' : '<div style="height:28px"></div>')
      + '<ul class="aziende">' + schede.map(function (s, i) { var a = s.scheda.dati.azienda; return '<li style="--k:' + Math.min(i, 12) + '" data-stato="' + (s.vuota ? 'no' : 'si') + '" data-nome="' + esc((a + ' ' + ((s.info || {}).cons || '')).toLowerCase()) + '"><button type="button" data-apri="' + i + '"><span class="sigla" aria-hidden="true">' + esc(sigla(a)) + '</span><b>' + esc(a) + '</b><span class="sotto-n">' + sotto(s) + '</span><span class="fondo">' + fondo(s) + '</span></button></li>'; }).join('') + '</ul><p class="nessuna" role="status" hidden>Nessuna azienda corrisponde alla ricerca.</p></div>';
    v.querySelectorAll('[data-apri]').forEach(function (b) { b.onclick = function () { apri(+b.dataset.apri); }; });
    var c = $('cerca'); if (!c) return;
    var filtra = function () { var q = c.value.trim().toLowerCase().replace(/’/g, "'"), z = 0; v.querySelectorAll('.aziende li').forEach(function (l) { l.hidden = l.dataset.nome.replace(/’/g, "'").indexOf(q) < 0 || !!filtro && l.dataset.stato !== filtro; if (!l.hidden) z++; }); v.querySelector('.nessuna').hidden = z > 0; };
    c.oninput = filtra; v.querySelectorAll('[data-filtro]').forEach(function (b) { b.onclick = function () { filtro = b.dataset.filtro; v.querySelectorAll('[data-filtro]').forEach(function (x) { x.setAttribute('aria-pressed', x === b); }); filtra(); }; });
  }
  async function fuori(testo) { await auth.signOut().catch(function () {}); mostra('accesso'); esito(testo, true); }

  var B = 'https://www.gstatic.com/firebasejs/11.8.1/firebase-';
  carica(B + 'app-compat.js').then(function () { return Promise.all([carica(B + 'firestore-compat.js'), carica(B + 'auth-compat.js')]); }).then(async function () {
    firebase.initializeApp({ apiKey: 'AIzaSyDMwBTaewsaXajevMR3rpaKGKvAJ51iAfk', authDomain: 'academy-beauty-f05ae.firebaseapp.com', projectId: 'academy-beauty-f05ae', appId: '1:112109525390:web:58338eea91923b9e8c2cdf' });
    auth = firebase.auth(); db = firebase.firestore(); auth.languageCode = 'it';
    await auth.setPersistence(firebase.auth.Auth.Persistence.SESSION);
    var primo = await new Promise(function (r) { var stop = auth.onAuthStateChanged(function (u) { setTimeout(function () { stop(); }, 0); r(u); }); });
    if (primo) await apri(primo); else mostra('accesso');
    $('modulo').onsubmit = async function (e) {
      e.preventDefault(); esito(''); $('entra').disabled = true;
      try { var c = await auth.signInWithEmailAndPassword($('email').value.trim().toLowerCase(), $('password').value); $('password').value = ''; await apri(c.user); }
      catch (x) { esito(errore(x), true); }
      $('entra').disabled = false;
    };
    $('reset').onclick = async function () {
      var em = $('email').value.trim().toLowerCase(); if (!em) { esito('Scrivi prima la tua email qui sopra.', true); $('email').focus(); return; }
      try { await auth.sendPasswordResetEmail(em); } catch (x) { if (x.code !== 'auth/user-not-found') { esito(errore(x), true); return; } }
      esito('Se ' + em + ' è abilitata, tra poco ricevi un\'email con il link per scegliere la password. Controlla anche lo spam.');
    };
    $('esci').onclick = async function () { await auth.signOut(); location.reload(); };
  }).catch(function () { mostra('accesso'); esito('Non riesco a collegarmi. Controlla la connessione e ricarica la pagina.', true); });
})();
