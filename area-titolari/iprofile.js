/* I-PROFILE (2026-12-30): tratti, requisiti dei ruoli, confronto tra titolare e manager, proposta di programma.
   Usato sia dal portale (gestione.js) sia dalla pagina del titolare (vista.js).
   Fonte: manuale interno di valutazione I-Profile. I punteggi li calcola solo il software OSM: qui si riportano.
   Le letture riservate agli specialisti (comportamenti speciali) NON vanno mai mostrate qui. */
var IPROFILE = (function () {
  // k, nome, che cosa guarda, a che cosa serve lavorarci, manuali collegati (cercati nell'elenco Manuali del portale)
  var TRATTI = [
    { k: 'org', nome: 'Organizzazione', dice: 'Ordine, chiarezza di idee e capacità di programmare il lavoro.', per: 'Programmare il lavoro e dare a ognuno compiti chiari', studio: ['deleg', 'basi.*organizz|organizzazione di base', 'programmazione|gestione del tempo|time manag'] },
    { k: 'aut', nome: 'Automotivazione', dice: 'Ambizione, fiducia in sé e sguardo sul futuro.', per: 'Darsi mete chiare e trasmettere entusiasmo al gruppo', studio: ['leadership'] },
    { k: 'pre', nome: 'Gestione pressioni', dice: 'Calma e lucidità quando la situazione si complica.', per: 'Restare lucidi quando arrivano problemi e tensioni', studio: ['isp|pressioni'] },
    { k: 'dis', nome: 'Autodisciplina', dice: 'Costanza, affidabilità e rispetto degli impegni.', per: 'Portare a termine gli impegni presi, anche quelli scomodi', studio: ['autodisciplina', 'programmazione|gestione del tempo|time manag'] },
    { k: 'det', nome: 'Determinazione', dice: 'Decisione e schiettezza nel fare richieste.', per: 'Fare richieste dirette e dire quello che non va', studio: ['comando', 'comunica'] },
    { k: 'ven', nome: 'Attitudine alla vendita', dice: 'Capacità di convincere e di coinvolgere.', per: 'Presentare le proprie idee in modo convincente', studio: ['^(?!.*rete).*vendit|vendere', 'comunica'] },
    { k: 'lea', nome: 'HR Management', dice: 'Capacità di coinvolgere e far crescere i collaboratori.', per: 'Motivare le persone e farle crescere', studio: ['leadership'] },
    { k: 'pro', nome: 'Proattività', dice: 'Prendere in mano le situazioni e smussare gli attriti.', per: 'Partire dalla soluzione quando qualcosa non va', studio: ['comunica', 'leadership'] },
    { k: 'com', nome: 'Comprensione', dice: 'Ascolto, tolleranza e attenzione agli altri.', per: 'Ascoltare e capire il punto di vista dei collaboratori', studio: ['leadership', 'comunica'] },
    { k: 'esp', nome: 'Espansività', dice: 'Disinvoltura nel primo contatto con le persone.', per: 'Fare il primo passo con persone nuove', studio: ['comunica'] }
  ];
  // Parole del grafico originale: sopra il tratto alto, sotto il tratto basso
  var PAROLE = {"org":[["Ordine","Chiarezza","di idee","Modello","organizzativo"],["Confusione","Disordine","Compromessi"]],"aut":[["Ambizione","Fiducia in sé","Futuro"],["Non crede","nelle","opportunità","Spinta esterna","Presente"]],"pre":[["Serenità","Armonia","Assenza","di conflitti"],["Preoccupazioni","Conflitti","Relazioni","tossiche"]],"dis":[["Responsabilità","Affidabilità","Rigore","Costanza"],["Zona","di comfort","Tampona","Incostanza"]],"det":[["Diretto","Deciso","Incisivo"],["Inibito","Non fa","richieste","Gira intorno","alle cose"]],"ven":[["Persuasivo","Influenzatore","Emozioni"],["Non convince","e spiega","Logica"]],"lea":[["Sviluppo"],["Scarsa","predisposizione","a coinvolgere"]],"pro":[["Proattività","Stempera","gli attriti"],["Permaloso","Effetto","Irritabile","Reattivo"]],"com":[["Empatia","Tolleranza","Lati positivi","altrui"],["Criticismo","Distacco","Non ascolta"]],"esp":[["Spigliatezza","Qualità","del primo","approccio"],["Timidezza","Chiuso"]]};
  // Tabella a lato del grafico, nello stesso ordine (i dati sull'attendibilità si inseriscono a parte)
  var INDICI = [{ k: 'res', nome: 'Resistenza al cambiamento' }, { k: 'fin', nome: 'Finanze' }, { k: 'suc', nome: 'Successo' }, { k: 'pri', nome: 'Principi' }, { k: 'lin', nome: 'Leadership indice naturale' }, { k: 'vas', nome: 'Vendita assistita' }, { k: 'wor', nome: 'Worker index' }];
  // Le soglie per ruolo sono riservate e non stanno nella copia pubblica: valgono i due tratti più bassi.
  var RUOLI = {
    amministrazione: { nome: 'Responsabile amministrativo', min: {} },
    vendite: { nome: 'Responsabile vendite, direttore commerciale o generale', min: {} },
    produzione: { nome: 'Responsabile di produzione, capo commessa', min: {} },
    altro: { nome: 'Altro ruolo: scelgo io i tratti', min: {} }
  };
  var AREE = [['Organizzazione', ['basi.*organizz|organizzazione di base', 'responsabile di settore']], ['Gestione del tempo', ['programmazione|gestione del tempo|time manag']], ['Delega', ['deleg']], ['Relazioni con il team', ['leadership', 'comunica']], ['HR e selezione', ['selezion|risorse umane|\\bhr\\b', 'leadership']], ['Comunicazione', ['comunica']], ['Vendite', ['^(?!.*rete).*vendit|vendere', 'rete.*vendit']], ['Marketing', ['marketing']], ['Controllo di gestione', ['statistic', 'finanz|\\bcfo\\b|controllo di gestione']]];

  function n(v) { return v === '' || v == null || isNaN(v) ? null : +v; }
  function tratto(k) { return TRATTI.concat(INDICI).find(function (t) { return t.k === k; }); }
  function completo(t) { return !!t && !!t.v && TRATTI.every(function (x) { return n(t.v[x.k]) !== null; }); }
  // valori minimi richiesti al manager; per "altro ruolo" valgono i tratti scelti dal Project Manager, da +30 in su
  function minimi(m) { if ((m.profilo || 'altro') !== 'altro') return RUOLI[m.profilo].min; var r = {}; (m.tratti || []).forEach(function (k) { r[k] = 30; }); return r; }
  function sotto(m) {
    var r = [], min = minimi(m), v = m.v || {}, o = (RUOLI[m.profilo] || {}).o;
    Object.keys(min).forEach(function (k) { if (n(v[k]) !== null && +v[k] < min[k]) r.push({ k: k, manca: min[k] - v[k], min: min[k] }); });
    if (o) { var ks = Object.keys(o), dati = ks.every(function (k) { return n(v[k]) !== null; }); if (dati && !ks.some(function (k) { return +v[k] >= o[k]; })) { var k = ks.sort(function (a, b) { return (o[a] - v[a]) - (o[b] - v[b]); })[0]; r.push({ k: k, manca: o[k] - v[k], min: o[k] }); } }
    return r.sort(function (a, b) { return b.manca - a.manca; });
  }
  // Il tratto si legge rispetto agli altri: il più alto è una forza e il più basso un'area di crescita, qualunque sia il valore.
  function ordinati(v) { return TRATTI.map(function (t) { return t.k; }).sort(function (a, b) { return v[b] - v[a]; }); }
  function confronta(tit, m) {
    if (!completo(m)) return null;
    var su = ordinati(m.v), aree = sotto(m).filter(function (x) { return TRATTI.some(function (t) { return t.k === x.k; }); }).map(function (x) { return x.k; }), r;
    if (!aree.length) aree = su.slice(-2).reverse();
    r = { forza: su.filter(function (k) { return aree.indexOf(k) < 0; }).slice(0, 3), aree: aree.slice(0, 4) };
    if (completo(tit)) {
      r.daTitolare = aree.filter(function (k) { return tit.v[k] >= 30 && tit.v[k] > m.v[k]; }).slice(0, 3);
      r.insieme = aree.filter(function (k) { return r.daTitolare.indexOf(k) < 0 && tit.v[k] < 30; }).slice(0, 3);
      r.daManager = su.filter(function (k) { return m.v[k] >= 30 && tit.v[k] < 30; }).slice(0, 3);
    }
    return r;
  }
  // Proposta: ruolo + due test + obiettivi. Restituisce i manuali in ordine; decide sempre il Project Manager.
  // Manuali di riferimento per un'area di lavoro, presi dall'elenco del portale
  function perArea(area, corsi) { var a = AREE.find(function (x) { return x[0] === area; }), l = []; if (a) a[1].forEach(function (re) { var x = new RegExp(re, 'i'), c = corsi.find(function (n) { return x.test(n); }); if (c && l.indexOf(c) < 0) l.push(c); }); return l; }
  function proponi(tit, m, corsi, finiti) {
    var P = {}, liberi = corsi.filter(function (c) { return finiti.indexOf(c) < 0; });
    var trova = function (re) { var x = new RegExp(re, 'i'); return liberi.find(function (c) { return x.test(c); }); };
    var metti = function (studio, punti, perche) { studio.forEach(function (re, i) { var c = trova(re); if (!c) return; if (!P[c]) P[c] = { nome: c, punti: 0, perche: [] }; P[c].punti += punti / (i + 1); if (P[c].perche.indexOf(perche) < 0) P[c].perche.push(perche); }); };
    (m.obiettivi || []).forEach(function (o) { var a = AREE.find(function (x) { return x[0] === o.area; }); if (a && (o.testo || '').trim()) metti(a[1], 60, 'Serve per l\'obiettivo «' + o.testo.trim().replace(/[.\s]+$/, '') + '»'); });
    var c = confronta(tit, m);
    if (c) c.aree.forEach(function (k) { var s = sotto(m).find(function (x) { return x.k === k; }), t = tratto(k);
      metti(t.studio, 40 + Math.min(40, s ? s.manca : 0) + ((c.insieme || []).indexOf(k) >= 0 ? 20 : 0) + (k === 'pre' && m.v.pre < 21 ? 40 : 0), t.per); });
    return Object.keys(P).map(function (k) { return P[k]; }).sort(function (a, b) { return b.punti - a.punti; }).slice(0, 6).map(function (x) { return { nome: x.nome, perche: x.perche.slice(0, 2).join('. ') + '.', mese: '' }; });
  }
  function num(x) { return String(x).replace('-', '−'); }
  function pulisci(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return '&#' + c.charCodeAt(0) + ';'; }); }
  // Stessa forma del grafico I-Profile originale. w (facoltativo): secondo test da affiancare, barre blu
  function grafico(box, v, w) {
    var W = Math.max(280, box.clientWidth || 800), largo = W >= 700, S = largo ? 34 : 32, D = 2, c = (W - S - D) / 10, nomiH = 172, su = largo ? 78 : 8, top = nomiH + su, H = largo ? 400 : 330, y = function (n) { return top + 12 + (100 - n) / 200 * (H - 24); }, tot = top + H + (largo ? 88 : 8), s = '';
    s += '<svg viewBox="0 0 ' + W + ' ' + tot + '" role="img" aria-label="' + ('I-Profile. ' + IPROFILE.TRATTI.map(function (t) { return t.nome + ' ' + num(v[t.k]) + (w ? ' e ' + num(w[t.k]) : ''); }).join(', ')) + '"><defs><linearGradient id="ipb" x1="0" x2="1" y1="0" y2="0"><stop offset="0" stop-color="#f0038c"/><stop offset="1" stop-color="#26001a"/></linearGradient><linearGradient id="ipt" x1="0" x2="1" y1="0" y2="0"><stop offset="0" stop-color="#3f6fd8"/><stop offset="1" stop-color="#08235b"/></linearGradient></defs>';
    s += '<rect x="' + S + '" y="' + top + '" width="' + (W - S - D) + '" height="' + H + '" fill="#fff" stroke="#a5a5a5"/>';
    for (var n = 100; n >= -100; n -= 10) { if (n && n !== 30 && n !== -10) s += '<line x1="' + S + '" x2="' + (W - D) + '" y1="' + y(n) + '" y2="' + y(n) + '" stroke="#dedede" stroke-dasharray="2 2"/>'; if (largo || n % 20 === 0) s += '<text class="as" x="' + (S - 6) + '" y="' + (y(n) + 4) + '" text-anchor="end">' + num(n) + '</text>'; }
    [30, -10].forEach(function (n) { s += '<line x1="' + S + '" x2="' + (W - D) + '" y1="' + y(n) + '" y2="' + y(n) + '" stroke="#6e6e6e" stroke-width="1.3" stroke-dasharray="9 6"/>'; });
    IPROFILE.TRATTI.forEach(function (t, i) {
      var x = S + c * (i + .5), serie = w ? [[w[t.k], 'ipt'], [v[t.k], 'ipb']] : [[v[t.k], 'ipb']], b = w ? Math.min(30, c * .42) : Math.min(48, c * .56);
      s += '<text class="nm" transform="translate(' + (x + 5) + ' ' + (nomiH - 8) + ') rotate(-90)">' + t.nome + '</text>';
      if (largo) IPROFILE.PAROLE[t.k].forEach(function (l, j) { l.forEach(function (z, q) { s += '<text class="pa" x="' + x + '" y="' + ((j ? top + H + 20 : nomiH + 10) + q * 14) + '" text-anchor="middle">' + z + '</text>'; }); });
      serie.forEach(function (z, q) {
        var a = +z[0], xx = w ? x + (q - .5) * b : x, giu = a < 0, Y = giu ? y(0) : y(a), h = Math.abs(y(a) - y(0));
        s += '<rect class="asta' + (giu ? ' giu' : '') + '" style="--k:' + i + '" x="' + (xx - b / 2) + '" y="' + Y + '" width="' + (w ? b - 1 : b) + '" height="' + h + '" fill="url(#' + z[1] + ')"/>'
          + '<text class="vl' + (w ? ' due' : '') + '" style="--k:' + i + (w ? ';font-size:' + (largo ? 12 : 9) + 'px' : '') + '" x="' + xx + '" y="' + (giu ? Y + h + 14 : Y - 6) + '" text-anchor="middle">' + num(a) + '</text>';
      });
    });
    box.innerHTML = s + '<line x1="' + S + '" x2="' + (W - D) + '" y1="' + y(0) + '" y2="' + y(0) + '" stroke="#7a1450" stroke-width="2"/></svg>';
  }
  // Titolare e manager affiancati: grafico con due barre per tratto, tabella degli indici, lettura
  function affianca(t, m, chiT, chiM) {
    var att = !!(t.att || m.att), righe = '', c = confronta(t, m), nomi = function (l) { return l.map(function (k) { return tratto(k).nome; }).join(', '); }, val = function (x, k) { return n((x.v || {})[k]) === null ? '—' : num(x.v[k]); };
    INDICI.forEach(function (x) { if (n(t.v[x.k]) !== null || n(m.v[x.k]) !== null) righe += '<tr><th scope="row">' + x.nome + '</th><td>' + val(t, x.k) + '</td><td>' + val(m, x.k) + '</td></tr>'; if (x.k === 'pri' && att) righe += '<tr><th scope="row">Dati sull\'attendibilità</th><td>' + pulisci(t.att || '—') + '</td><td>' + pulisci(m.att || '—') + '</td></tr>'; });
    var voce = function (a, l) { return l && l.length ? '<li><b>' + a + '</b>' + nomi(l) + '</li>' : ''; };
    return '<div class="ip-leg"><span><i class="tt"></i>' + pulisci(chiT) + '</span><span><i></i>' + pulisci(chiM) + '</span></div><div class="ipro' + (righe ? '' : ' senza') + '" data-mo><div class="ipg"></div>' + (righe ? '<table class="duo"><thead><tr><th scope="col">Indice</th><th scope="col">Titolare</th><th scope="col">Manager</th></tr></thead><tbody>' + righe + '</tbody></table>' : '') + '</div>'
      + '<ul class="ip-ins">' + voce('Il titolare è forte dove il manager deve crescere', c.daTitolare) + voce('Il manager è forte dove il titolare lo è meno', c.daManager) + voce('Da curare insieme', c.insieme) + '</ul>';
  }
  // Avanzamento rispetto al programma concordato. voci: [{pct, entro:'AAAA-MM'}], mese di riferimento 'AAAA-MM'
  function avanzamento(voci, mese) {
    var tot = voci.length, r = { tot: tot, fatte: 0, previste: 0, ritardo: 0, date: 0, pct: 0 };
    voci.forEach(function (o) { var p = Math.max(0, Math.min(100, +o.pct || 0)), d = /^\d{4}-\d{2}$/.test(o.entro || ''), scaduta = d && o.entro < mese; r.pct += p; if (p >= 100) r.fatte++; if (d) r.date++; if (scaduta) { r.previste++; if (p < 100) r.ritardo++; } });
    r.pct = tot ? Math.round(r.pct / tot) : 0; r.attese = tot ? Math.round(r.previste / tot * 100) : 0;
    r.stato = !tot ? '' : r.fatte === tot ? 'Programma completato' : r.ritardo ? 'In ritardo' : !r.date ? 'Senza scadenze' : r.fatte > r.previste ? 'In anticipo' : 'In linea'; return r;
  }
  function statoVoce(o, mese) { return o.pct >= 100 ? 'Completato' : /^\d{4}-\d{2}$/.test(o.entro || '') && o.entro < mese ? 'In ritardo' : o.pct > 0 ? 'In corso' : 'Da iniziare'; }
  // Requisiti per il certificato di Executive Manager (foglio MBS Manager consegnato da Lorenzo il 2026-12-30)
  var DIPLOMA = ['Deve guadagnare di più di quanto guadagnava quando ha iniziato.', '3 mesi di statistiche personali in crescita.', 'Aver completato il percorso di studi base: corso test, corso leadership, responsabile intermedio, mini ISP, comunicazione, basi organizzazione.', 'Saper tenere riunioni motivanti.', 'Avere il 30% del tempo in Q2 su almeno 3 mesi.', 'Sta di fronte a problemi e responsabilità.', 'Deve saper leggere le statistiche sue e delle persone da lui gestite.', 'Deve saper scrivere un mansionario e farlo utilizzare.', 'Deve aver portato una persona al successo da una statistica bassa.', 'Deve aver dato prova di aver gestito uno scollaboratore (mantenuto e migliorato o fatto uscire).', 'Saper fare un colloquio con un candidato e utilizzare lo strumento I-Profile come supporto (fargli studiare l\'istruzione su misura).', 'Deve aver portato un grande risultato per l\'imprenditore, firmato dall\'imprenditore stesso.'].map(function (t, i) { return { id: 'd' + (i + 1), testo: t }; });
  return { grafico: grafico, affianca: affianca, avanzamento: avanzamento, statoVoce: statoVoce, DIPLOMA: DIPLOMA, TRATTI: TRATTI, INDICI: INDICI, PAROLE: PAROLE, RUOLI: RUOLI, AREE: AREE, n: n, tratto: tratto, completo: completo, sotto: sotto, confronta: confronta, proponi: proponi, perArea: perArea };
})();
