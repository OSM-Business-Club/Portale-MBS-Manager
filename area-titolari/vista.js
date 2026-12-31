/* Area titolari MBS Manager: disegna la pagina che vede il titolare.
   Riceve solo i dati pubblicati per quella azienda. Ogni testo passa da esc(). */
var AreaTitolari = (function () {
  var MESI = ['gennaio', 'febbraio', 'marzo', 'aprile', 'maggio', 'giugno', 'luglio', 'agosto', 'settembre', 'ottobre', 'novembre', 'dicembre'];
  var CORTI = ['Gen', 'Feb', 'Mar', 'Apr', 'Mag', 'Giu', 'Lug', 'Ago', 'Set', 'Ott', 'Nov', 'Dic'];
  // Giornate 2027 dell'Area Emilia (le stesse del sito MBS Manager)
  var GIORNATE = [['2027-01-26', 'Da collega a capo'], ['2027-02-23'], ['2027-03-23', 'I numeri del manager'], ['2027-04-27'], ['2027-05-25'], ['2027-06-22'], ['2027-07-27'], ['2027-09-28'], ['2027-10-19'], ['2027-11-23'], ['2027-12-14']];
  var COL = ['#b3458c', '#08235b', '#8793ad', '#c9a24a'];

  var FORMA = 'M48 552 302 98C322 62 345 53 356 53 395 53 412 100 402 222 410 218 417 217 422 217 447 219 461 250 461 300 461 385 440 465 399 552H324L443 325C461 290 447 238 432 238 427 238 421 243 416 252L256 552H186L392 172C410 130 392 79 377 79 371 79 366 84 361 92L112 552Z';

  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function num(v, tipo) {
    if (v == null || isNaN(v)) return '—';
    var a = Math.abs(v), dec = Math.round(a) === a ? 0 : (a < 10 ? 2 : 1), p = a.toFixed(dec).split('.');
    var s = p[0].replace(/\B(?=(\d{3})+(?!\d))/g, '.') + (p[1] ? ',' + p[1] : '');
    return (v < 0 ? '−' : '') + s + (tipo === 'percentuale' ? '%' : tipo === 'euro' ? ' €' : '');
  }
  function giorno(iso) { var d = new Date(iso); return d.getDate() + ' ' + MESI[d.getMonth()] + ' ' + d.getFullYear(); }
  function meseEsteso(m) { var p = m.split('-'); return MESI[+p[1] - 1] + ' ' + p[0]; }

  /* ---- Grafico a linee curve, senza oltrepassare i valori veri (curva monotona) ---- */
  function curva(pt) {
    var n = pt.length; if (n < 2) return '';
    var d = [], m = [], i;
    for (i = 0; i < n - 1; i++) d.push((pt[i + 1][1] - pt[i][1]) / (pt[i + 1][0] - pt[i][0]));
    m[0] = d[0]; m[n - 1] = d[n - 2];
    for (i = 1; i < n - 1; i++) m[i] = d[i - 1] * d[i] <= 0 ? 0 : 2 * d[i - 1] * d[i] / (d[i - 1] + d[i]);
    var s = 'M' + pt[0][0].toFixed(1) + ' ' + pt[0][1].toFixed(1);
    for (i = 0; i < n - 1; i++) { var h = (pt[i + 1][0] - pt[i][0]) / 3; s += 'C' + [pt[i][0] + h, pt[i][1] + m[i] * h, pt[i + 1][0] - h, pt[i + 1][1] - m[i + 1] * h, pt[i + 1][0], pt[i + 1][1]].map(function (x) { return x.toFixed(1); }).join(' '); }
    return s;
  }
  function passo(ampiezza) { var g = ampiezza / 4 || 1, e = Math.pow(10, Math.floor(Math.log(g) / Math.LN10)), f = g / e; return (f <= 1 ? 1 : f <= 2 ? 2 : f <= 5 ? 5 : 10) * e; }
  // o: { et:[etichette], serie:[{nome,valori,col}], linee:[{nome,val,col}], tipo, max, descr }
  function grafico(box, o) {
    var W = Math.max(300, box.clientWidth || 700), H = W < 520 ? 230 : 270, tutti = [];
    o.serie.forEach(function (s) { s.valori.forEach(function (v) { if (v != null) tutti.push(v); }); });
    (o.linee || []).forEach(function (l) { tutti.push(l.val); });
    var min = Math.min(0, Math.min.apply(null, tutti)), max = o.max || Math.max.apply(null, tutti);
    if (max === min) max = min + 1;
    var ps = o.max ? o.max / 4 : passo(max - min), lo = Math.floor(min / ps) * ps, hi = Math.ceil(max / ps - 1e-9) * ps, tk = [];
    for (var t = lo; t <= hi + ps / 100; t += ps) tk.push(Math.round(t * 1e6) / 1e6);
    var larg = Math.max.apply(null, tk.map(function (v) { return num(v, o.tipo).length; })) * 7.4 + 12;
    var L = larg, R = 16, T = 14, B = 30, n = o.et.length;
    var x = function (i) { return n < 2 ? (L + W - R) / 2 : L + 8 + i * (W - L - R - 8) / (n - 1); }, y = function (v) { return T + (hi - v) / (hi - lo) * (H - T - B); };
    var s = '<svg viewBox="0 0 ' + W + ' ' + H + '" role="img" aria-label="' + esc(o.descr) + '">';
    tk.forEach(function (v) { s += '<line x1="' + L + '" x2="' + (W - R) + '" y1="' + y(v) + '" y2="' + y(v) + '" stroke="' + (v === 0 ? '#aab4ca' : '#e4e8f2') + '"/><text x="' + (L - 8) + '" y="' + (y(v) + 4) + '" text-anchor="end">' + esc(num(v, o.tipo)) + '</text>'; });
    var ogni = Math.ceil(n / Math.max(1, Math.floor((W - L - R) / 44)));
    o.et.forEach(function (e, i) { if (i % ogni === 0) s += '<text x="' + x(i) + '" y="' + (H - 8) + '" text-anchor="middle">' + esc(e) + '</text>'; });
    (o.linee || []).forEach(function (l) { s += '<line x1="' + L + '" x2="' + (W - R) + '" y1="' + y(l.val) + '" y2="' + y(l.val) + '" stroke="' + l.col + '" stroke-width="2" stroke-dasharray="7 6"/>'; });
    o.serie.slice().reverse().forEach(function (r) {
      var pt = []; r.valori.forEach(function (v, i) { if (v != null) pt.push([x(i), y(v), v, i]); });
      if (r.tratto) { if (pt.length > 1) s += '<path d="' + curva(pt) + '" fill="none" stroke="' + r.col + '" stroke-width="2.5" stroke-dasharray="7 6"/>'; return; }
      if (pt.length > 1) s += '<path d="' + curva(pt) + '" class="linea" pathLength="1" fill="none" stroke="' + r.col + '" stroke-width="3" stroke-linecap="round"/>';
      pt.forEach(function (p) { s += '<circle class="pt" style="--k:' + (p[3] / Math.max(1, n - 1)).toFixed(2) + '" cx="' + p[0].toFixed(1) + '" cy="' + p[1].toFixed(1) + '" r="4.5" fill="' + r.col + '" stroke="#fff" stroke-width="1.5"><title>' + esc(o.et[p[3]] + (r.nome ? ' ' + r.nome : '') + ': ' + num(p[2], o.tipo)) + '</title></circle>'; });
    });
    box.innerHTML = s + '</svg>';
  }
  function legenda(serie, linee) {
    return '<div class="leg">' + serie.map(function (s) { return '<span><i' + (s.tratto ? ' class="t"' : '') + ' style="border-color:' + s.col + '"></i>' + esc(s.nome) + '</span>'; }).join('')
      + (linee || []).map(function (l) { return '<span><i class="t" style="border-color:' + l.col + '"></i>' + esc(l.nome) + '</span>'; }).join('') + '</div>';
  }
  function tabella(valori, tipo) {
    var anni = Object.keys(valori).sort().reverse();
    return '<details><summary>Vedi i numeri</summary><div class="tab"><table><thead><tr><th scope="col">Anno</th>' + CORTI.map(function (m) { return '<th scope="col">' + m + '</th>'; }).join('') + '</tr></thead><tbody>'
      + anni.map(function (a) { return '<tr><th scope="row">' + esc(a) + '</th>' + valori[a].map(function (v) { return '<td>' + num(v, tipo) + '</td>'; }).join('') + '</tr>'; }).join('') + '</tbody></table></div></details>';
  }
  function ultimo(valori) {
    var l = []; Object.keys(valori).sort().forEach(function (a) { valori[a].forEach(function (v, m) { if (v != null) l.push({ a: a, m: m, v: v }); }); });
    return l.length ? { ora: l[l.length - 1], prima: l[l.length - 2] || null } : null;
  }
  function serieAnni(valori) { return Object.keys(valori).sort().reverse().slice(0, 3).map(function (a, i) { return { nome: a, valori: valori[a], col: COL[i] }; }); }
  // Copertina disegnata: il titolo è quello del manuale, il segno è la M del logo
  function libro(m, i, finito) {
    var cop = ManualiMM.copertina(m.nome, m.cop); if (cop) return '<div class="libro vera' + (finito ? ' finito' : '') + '"><img src="' + ManualiMM.base + cop + '.webp" alt="Copertina: ' + esc(ManualiMM.titolo(m.nome)) + '" loading="lazy"></div>' + (finito === undefined ? '' : '<span class="nome-m">' + esc(ManualiMM.titolo(m.nome)) + '</span>');
    var lungo = String(m.nome).split(/[\s'’]+/).some(function (x) { return x.length > 11; }); return '<div class="libro c' + i % 3 + (lungo ? ' lungo' : '') + (finito ? ' finito' : '') + '"><svg viewBox="40 45 430 507" aria-hidden="true"><path d="' + FORMA + '"/></svg><b>' + esc(m.nome).replace(/(&#39;|’)/g, '$1<wbr>') + '</b></div>'; }
  function manuali(p) {
    var M = p.manuali || [], A = p.altri || [], norm = function (x) { return String(x).trim().toLowerCase().replace(/\s+/g, ' '); }, prog = ((p.progetto && p.progetto.programma) || []).map(function (o) { return norm(o.nome); });
    var fatti = M.filter(function (m) { return m.pct >= 100; }), corso = M.filter(function (m) { return m.pct < 100 && (m.pct > 0 || m.attuale); }).sort(function (a, b) { return !!b.attuale - !!a.attuale || b.pct - a.pct; }), dopo = M.filter(function (m) { return fatti.indexOf(m) < 0 && corso.indexOf(m) < 0; }), h = '', oltre = A.filter(function (m) { return m.pct >= 100; });
    corso = corso.concat(A.filter(function (m) { return m.pct < 100; }));
    var scaffale = function (t, l) { return l.length ? '<div class="sotto"><h3>' + t + '</h3><ul class="scaffale" data-mo>' + l.map(function (m, i) { return '<li style="--k:' + Math.min(i, 12) + '">' + libro(m, i, true) + (/^\d{4}-\d{2}$/.test(m.quando || '') ? '<small>' + meseEsteso(m.quando) + '</small>' : '') + '</li>'; }).join('') + '</ul></div>' : ''; };
    if (corso.length) h += '<div class="sotto"><h3>In studio adesso</h3><ul class="leggio">' + corso.map(function (m, i) { return '<li data-mo>' + libro(m, i) + '<div class="quanto"><strong class="nome-m">' + esc(ManualiMM.titolo(m.nome)) + '</strong>' + (m.descr ? '<span>' + esc(m.descr) + '</span>' : '') + '<b class="grande" data-num="' + m.pct + '">' + num(m.pct, 'percentuale') + '</b><span class="barra"><i style="width:' + Math.max(0, Math.min(100, +m.pct || 0)) + '%"></i></span>' + (m.testo ? '<span>' + esc(m.testo) + '</span>' : '') + '</div></li>'; }).join('') + '</ul></div>';
    h += scaffale('Terminati', fatti) + scaffale('Altri manuali fatti', oltre);
    if (dopo.length) h += '<details class="tendina"><summary><span>Manuali ancora da fare</span><b>' + dopo.length + '</b></summary><ul>' + dopo.map(function (m) { return '<li>' + libro(m, 0) + '<span><strong>' + esc(ManualiMM.titolo(m.nome)) + '</strong>' + (m.descr ? '<small>' + esc(m.descr) + '</small>' : '') + '</span>' + (prog.indexOf(norm(m.nome)) >= 0 ? '<em>Nel programma</em>' : '') + '</li>'; }).join('') + '</ul></details>';
    return h;
  }
  // Più giorni in italiano: "14 e 15 gennaio 2027", oppure completi se cambiano mese
  function giorni(l) {
    if (!l || !l.length) return ''; var uguali = l.every(function (x) { return x.slice(0, 7) === l[0].slice(0, 7); }), t = l.map(function (x) { return uguali ? String(+x.slice(8)) : +x.slice(8) + ' ' + MESI[+x.slice(5, 7) - 1]; }), a = l[l.length - 1];
    return (t.length > 1 ? t.slice(0, -1).join(', ') + ' e ' + t[t.length - 1] : t[0]) + (uguali ? ' ' + MESI[+a.slice(5, 7) - 1] : '') + ' ' + a.slice(0, 4);
  }
  // Cinque barre, una per giorno, inclinate come i tratti del logo. Piene = momento completato
  function rampa(M) {
    return '<svg class="rampa" viewBox="0 0 750 452" aria-hidden="true">' + [[4, 150], [104, 205], [238, 262], [338, 330], [438, 408]].map(function (q, i) {
      var x = q[0], h = q[1], B = 440, w = 78, m = i < 2 ? 0 : 1, d = 'M' + x + ' ' + B + 'L' + (x + h * .56).toFixed(1) + ' ' + (B - h) + 'h' + w + 'L' + (x + w) + ' ' + B + 'Z';
      return '<g class="g' + (m + 1) + (M[m].fatto ? ' si' : '') + '" style="--k:' + i + '"><clipPath id="su' + i + '"><path d="' + d + '"/></clipPath><g clip-path="url(#su' + i + ')"><path class="pieno" style="--dx:' + (-h * .56).toFixed(0) + 'px;--dy:' + h + 'px" d="' + d + '"/></g><path class="bordo" pathLength="1" d="' + d + '"/><text x="' + (x + w / 2 + 12) + '" y="' + (B - 22) + '" text-anchor="middle">' + (i + 1) + '</text></g>';
    }).join('') + '<path class="terra" pathLength="1" d="M0 446H750"/></svg>';
  }
  function startup(s, lei) {
    if (!s) return ''; var fine = s.stato === 'Completata', M = s.momenti || [{ giorni: [] }, { giorni: [] }];
    var h = '<section class="blocco"><div class="startup"><div class="su-dire"><h2>La Start-Up di ' + esc(lei) + '</h2><p class="intro">' + (fine ? 'Completata: ' + esc(lei) + ' ha i fondamenti del nostro metodo di studio e della tecnologia.' : 'È il primo passo del percorso: i fondamenti per capire il nostro metodo di studio e la tecnologia. Una sola <span class="nb">Start-Up</span>, divisa in due momenti.') + '</p>' + (s.sede ? '<p class="dove"><b>' + esc(s.sede) + '</b>' + (s.indirizzo ? esc(s.indirizzo) : '') + '</p>' : '') + '</div><div class="salita" data-mo>' + rampa(M) + '<ol class="momenti">'
      + M.map(function (m, i) { return '<li class="' + (m.fatto ? 'si' : '') + '"><h3>Momento ' + (i + 1) + '</h3><p>' + (i ? '3 giorni' : '2 giorni') + '</p><b>' + (m.fatto ? 'Completato' : m.giorni.length ? giorni(m.giorni) : s.prossime ? 'Data da scegliere' : 'Date in arrivo') + '</b></li>'; }).join('') + '</ol></div></div>';
    if (s.sede) h += '';
    else if (s.prossime && s.prossime.length) h += '<h3 class="pross-t">Le prossime Start-Up</h3><ul class="pross">' + s.prossime.map(function (x) { return '<li><b>' + esc(x.sede) + '</b><span>Momento 1: ' + (giorni(x.momenti[0]) || 'date in arrivo') + '</span><span>Momento 2: ' + (giorni(x.momenti[1]) || 'date in arrivo') + '</span></li>'; }).join('') + '</ul><p class="vuoto-t">Per scegliere la data scrivi al tuo Project Manager.</p>';
    else h += '<p class="vuoto-t">Ogni trimestre c\'è una Start-Up nella sede di OSM Partner Bologna e una nella sede di OSM Partner MC2. Le prossime date arrivano a breve.</p>';
    return h + '</section>';
  }
  function diploma(d, lei) {
    if (!d || !(d.preso || (d.punti || []).length)) return '';
    var P = d.punti || [], n = P.filter(function (x) { return x.fatto; }).length, tot = P.length, q = d.preso ? 1 : tot ? n / tot : 0, t = d.preso ? 'Diploma conseguito' : n === tot ? 'Tutti i punti sono superati' : n ? (n === 1 ? 'Superato 1 punto' : 'Superati ' + n + ' punti') + ' su ' + tot : 'Il percorso verso il Diploma è iniziato';
    return '<section class="blocco"><h2>Il Diploma MBS Manager</h2><p class="intro">Requisiti per il certificato di Executive Manager.</p><div class="diploma' + (tot ? '' : ' solo') + '"><div class="attesta' + (q === 1 ? ' preso' : '') + '" data-mo><svg viewBox="0 0 160 160" aria-hidden="true"><circle cx="80" cy="80" r="70"/><circle class="giro" cx="80" cy="80" r="70" pathLength="1" style="--q:' + (1 - q) + '"' + (q ? '' : ' visibility="hidden"') + '/><path transform="translate(44 40) scale(.158)" d="' + FORMA + '"/></svg><div><b>' + t + '</b><span>' + esc(lei) + '</span></div></div>'
      + (tot ? '<ol class="punti">' + P.map(function (x) { return '<li class="' + (x.fatto ? 'si' : '') + '"><span>' + esc(x.testo) + '</span><small>' + (x.fatto ? 'Superato' + (x.data ? ' il ' + giorno(x.data + 'T12:00') : '') : 'Da superare') + '</small></li>'; }).join('') + '</ol>' : '') + '</div></section>';
  }

  /* ---- Obiettivi, I-Profile e programma ---- */
  function entro(m) { return /^\d{4}-\d{2}$/.test(m || '') ? '<span class="entro">Entro ' + meseEsteso(m) + '</span>' : ''; }
  // Ogni titolare riceve solo il proprio test (t.titolare). t.titolari esiste solo per lo staff, che sceglie di quale socio guardare la vista
  function titolariDi(t) { return t.titolari && t.titolari.length ? t.titolari : (t.titolare ? [t.titolare] : []); }
  function nomeTit(o, i, l) { return o.nome || (l.length > 1 ? 'Socio ' + (i + 1) : 'Titolare'); }
  function affiancaCon(el, t, i, lei) { var l = titolariDi(t); ConfrontoMM.mostra(el, Object.assign({}, l[i], { nome: nomeTit(l[i], i, l) }), { nome: lei, v: t.v, att: t.att, data: t.data, profilo: t.profilo, tratti: t.tratti }, true); }
  function confronto(t, lei) {
    var l = titolariDi(t); if (!l.length) return '';
    return '<div class="confronto" data-con="0"><h3>' + 'Il tuo test e quello di ' + esc(lei) + '</h3>'
      + (l.length > 1 ? '<div class="con-chi"><span>Solo per lo staff: guarda come lo vede</span><div class="filtri" role="group" aria-label="Scegli il socio">' + l.map(function (o, i) { return '<button type="button" data-tit="' + i + '" aria-pressed="' + !i + '">' + esc(nomeTit(o, i, l)) + '</button>'; }).join('') + '</div></div>' : '')
      + '<div class="con-esito"></div></div>';
  }
  function profilo(t, lei) {
    var nomi = function (l) { return '<ul>' + l.map(function (k) { var x = IPROFILE.tratto(k); return '<li><b>' + x.nome + '</b>' + x.dice + '</li>'; }).join('') + '</ul>'; };
    var riga = function (n, v) { return '<div><dt>' + n + '</dt><dd>' + esc(v) + '</dd></div>'; }, lato = '';
    IPROFILE.INDICI.forEach(function (x) { if (t.v[x.k] != null) lato += riga(x.nome, num(t.v[x.k])); if (x.k === 'pri' && t.att) lato += riga('Dati sull\'attendibilità', t.att); });
    return '<section class="blocco"><h2>L\'I-Profile di ' + esc(lei) + '</h2>' + (t.data ? '<p class="intro">Test del ' + giorno(t.data + 'T12:00') + '.</p>' : '')
      + '<div class="ipro' + (lato ? '' : ' senza') + '" data-mo><div class="ipg"></div>' + (lato ? '<dl>' + lato + '</dl>' : '') + '</div>'
      + '<details class="parole"><summary>Che cosa indicano i tratti</summary><ul>' + IPROFILE.TRATTI.map(function (x) { return '<li><b>' + x.nome + '</b>' + x.dice + '</li>'; }).join('') + '</ul></details>'
      + '<div class="unione"><div><h3>I punti di forza</h3>' + nomi(t.lettura.forza) + '</div><div><h3>Su che cosa lavora ' + esc(lei) + '</h3>' + nomi(t.lettura.aree) + '</div></div>'
      + confronto(t, lei)
      + '<p class="vuoto-t">Il test fotografa un momento e non va usato da solo per valutare una persona. Per leggerlo bene, parliamone insieme.</p></section>';
  }
  // Riepilogo: quanto è stato fatto e quanto era previsto alla data dei dati
  function avanza(voci, mese, q) {
    var a = IPROFILE.avanzamento(voci, mese), tardi = a.stato === 'In ritardo', riga = function (n, v, c) { return '<div class="' + c + '"><span>' + n + '</span><b>' + v + '%</b><span class="barra"><i style="width:' + v + '%"></i></span></div>'; };
    return '<div class="avanza" data-mo><div><b class="esito-p' + (tardi ? ' tardi' : '') + '">' + a.stato + '</b><p>' + (a.fatte === 1 ? 'Una voce completata' : a.fatte ? a.fatte + ' voci completate' : 'Nessuna voce ancora completata') + ' su ' + a.tot + '.' + (a.ritardo ? ' ' + (a.ritardo === 1 ? 'Una ha superato' : a.ritardo + ' hanno superato') + ' la scadenza.' : '') + '</p></div><div>' + riga('Fatto finora', a.pct, '') + (a.date ? riga('Previsto entro ' + (q.getMonth() ? MESI[q.getMonth() - 1] : MESI[11] + ' ' + (q.getFullYear() - 1)), a.attese, 'attese') : '') + '</div></div>';
  }
  function vociDi(p) {
    var norm = function (x) { return String(x).trim().toLowerCase().replace(/\s+/g, ' '); };
    return ((p.progetto && p.progetto.programma) || []).map(function (o) { var m = (p.manuali || []).concat(p.altri || []).find(function (x) { return norm(x.nome) === norm(o.nome); }); return { nome: o.nome, cop: m && m.cop, descr: m && m.descr, perche: o.perche, entro: o.entro, storia: o.storia || [], pct: Math.max(0, Math.min(100, m ? m.pct || 0 : o.fatto ? 100 : 0)), attuale: !!(m && m.attuale) }; });
  }
  function meseDi(q) { return q.getFullYear() + '-' + ('0' + (q.getMonth() + 1)).slice(-2); }
  // Sviluppo rispetto al programma pattuito: riepilogo a oggi, grafico fatto/previsto e dettaglio di ogni voce mese per mese
  function sviluppo(p, lei, quando, graf) {
    var voci = vociDi(p); if (!voci.length) return '<section class="blocco sviluppo"><h2>A che punto è ' + esc(lei) + ' rispetto al programma</h2><p class="vuoto-t">Il programma di studio è in preparazione. Qui vedrai i progressi mese per mese.</p></section>';
    var q = new Date(quando || Date.now()), mese = meseDi(q), data = /^\d{4}-\d{2}$/, n = function (m) { return +m.slice(0, 4) * 12 + +m.slice(5) - 1; }, t = function (i) { return Math.floor(i / 12) + '-' + ('0' + (i % 12 + 1)).slice(-2); };
    var h = '<section class="blocco sviluppo"><h2>A che punto è ' + esc(lei) + ' rispetto al programma</h2><p class="intro">Il confronto tra quello che ha studiato e il programma pattuito insieme.</p>' + avanza(voci, mese, q);
    var oggi = n(mese), scad = voci.filter(function (o) { return data.test(o.entro || ''); }).map(function (o) { return n(o.entro); }), reg = []; voci.forEach(function (o) { o.storia.forEach(function (x) { if (data.test(x[0]) && n(x[0]) <= oggi) reg.push(n(x[0])); }); });
    var da = Math.max(oggi - 11, Math.min.apply(null, reg.concat(oggi, scad.length ? Math.min.apply(null, scad) - 1 : oggi))), a = Math.min(da + 23, Math.max.apply(null, scad.concat(oggi))), mesi = []; for (var i = da; i <= a; i++) mesi.push(i);
    // al mese dei dati vale la percentuale attuale, prima l'ultimo valore registrato
    var val = function (o, k) { if (k === oggi) return o.pct; var u = o.storia.filter(function (x) { return !x[0] || n(x[0]) <= k; }).pop(); return u ? Math.min(100, u[1]) : 0; };
    var fatto = mesi.map(function (k) { return k > oggi ? null : Math.round(voci.reduce(function (s, o) { return s + val(o, k); }, 0) / voci.length); }), prev = mesi.map(function (k) { return Math.round(scad.filter(function (x) { return x <= k; }).length / voci.length * 100); });
    if (mesi.length > 1) {
      var se = [{ nome: 'Fatto', valori: fatto, col: COL[0] }]; if (scad.length) se.push({ nome: 'Previsto dal programma', valori: prev, col: COL[1], tratto: true });
      var anni = t(da).slice(0, 4) !== t(a).slice(0, 4), adesso = fatto[oggi - da], prima = oggi > da ? fatto[oggi - da - 1] : null;
      h += '<h3>Lo sviluppo mese per mese</h3>' + (prima !== null ? '<p>' + (adesso > prima ? 'A ' + MESI[oggi % 12] + ' è passato dal ' + prima + '% al ' + adesso + '% del programma.' : 'A ' + MESI[oggi % 12] + ' non ci sono passi avanti rispetto a ' + MESI[(oggi - 1) % 12] + '.') + '</p>' : '') + '<div class="graf" data-g="' + graf.length + '"></div>' + legenda(se);
      graf.push({ et: mesi.map(function (k) { return CORTI[k % 12] + (anni ? ' ' + t(k).slice(2, 4) : ''); }), serie: se, tipo: 'percentuale', max: 100, descr: 'Programma: fatto ' + adesso + '% a ' + meseEsteso(mese) + (scad.length ? ', previsto ' + prev[oggi - da] + '% a fine mese' : '') });
      var fin = mesi.filter(function (k) { return k <= oggi; });
      if (fin.length > 1) h += '<details><summary>Vedi ogni voce mese per mese</summary><div class="tab"><table><thead><tr><th scope="col">Programma</th>' + fin.map(function (k) { return '<th scope="col">' + CORTI[k % 12] + ' ' + t(k).slice(2, 4) + '</th>'; }).join('') + '</tr></thead><tbody>' + voci.map(function (o) { return '<tr><th scope="row">' + esc(ManualiMM.titolo(o.nome)) + '</th>' + fin.map(function (k) { return '<td>' + val(o, k) + '%</td>'; }).join('') + '</tr>'; }).join('') + '</tbody></table></div></details>';
    }
    else h += '<p class="vuoto-t">Il grafico mese per mese compare dal secondo mese di dati.</p>';
    return h + '</section>';
  }
  // La stessa sezione dentro il portale, per lo staff
  function sviluppoIn(el, p, lei) { var g = []; el.innerHTML = sviluppo(p, lei, null, g); el.querySelectorAll('.graf').forEach(function (b) { grafico(b, g[+b.dataset.g]); }); }
  function programma(p, lei, quando) {
    var g = p.progetto, h = '', norm = function (x) { return String(x).trim().toLowerCase().replace(/\s+/g, ' '); };
    var rif = function (o) { return (o.manuali || []).length ? '<div class="rif"><h3>' + (o.manuali.length === 1 ? 'Manuale di riferimento' : 'Manuali di riferimento') + '</h3><ul>' + o.manuali.map(function (n, i) { var m = (p.manuali || []).concat(p.altri || []).find(function (x) { return norm(x.nome) === norm(n); }), pc = m ? Math.round(m.pct || 0) : null; return '<li>' + libro(m || { nome: n }, i) + '<span><b>' + esc(ManualiMM.titolo(n)) + '</b>' + (pc === null ? '' : '<small>' + (pc >= 100 ? 'Completato' : pc > 0 ? 'Al ' + pc + '%' : 'Da iniziare') + '</small>') + '</span></li>'; }).join('') + '</ul></div>' : ''; };
    if (g.obiettivi && g.obiettivi.length) h += '<section class="blocco"><h2>Gli obiettivi decisi insieme</h2><ul class="obiettivi">' + g.obiettivi.map(function (o) { return '<li><b>' + esc(o.testo) + '</b><span>' + (o.area ? esc(o.area) : '') + '</span>' + entro(o.entro) + rif(o) + '</li>'; }).join('') + '</ul></section>';
    if (g.test) h += profilo(g.test, lei);
    var voci = vociDi(p), mese = meseDi(new Date(quando || Date.now()));
    if (voci.length) h += '<section class="blocco"><h2>Il programma di ' + esc(lei) + '</h2><p class="intro">' + (g.test && g.obiettivi && g.obiettivi.length ? 'Nasce dall\'I-Profile e dagli obiettivi decisi insieme. ' : '') + 'I manuali si studiano in quest\'ordine.</p>' + '<ol class="passi">' + voci.map(function (o) {
      var pc = o.pct, st = IPROFILE.statoVoce(o, mese);
      return '<li class="' + (pc >= 100 ? 'fatto' : pc > 0 || o.attuale ? 'ora' : '') + '" data-mo><div class="voce">' + (ManualiMM.copertina(o.nome, o.cop) ? libro(o, 0) : '') + '<div><h3>' + esc(ManualiMM.titolo(o.nome)) + '</h3>' + (o.descr ? '<p>' + esc(o.descr) + '</p>' : '') + (o.perche ? '<p>' + esc(o.perche) + '</p>' : '') + entro(o.entro) + '</div></div><div class="quanto"><b><span data-num="' + pc + '">' + num(pc, 'percentuale') + '</span></b><span class="barra"><i style="width:' + pc + '%"></i></span><span class="segnala' + (st === 'In ritardo' ? ' tardi' : '') + '">' + st + '</span></div></li>';
    }).join('') + '</ol></section>';
    return h;
  }

  /* ---- Animazioni: i contenuti ci sono sempre, si muovono solo linee, barre e cifre ---- */
  var fermo = matchMedia('(prefers-reduced-motion:reduce)'), oss = null;
  function sali(e) {
    var fin = e.innerHTML, v = +e.dataset.num, t0 = performance.now(); if (!v) return;
    var giro = function (t) { var q = Math.min(1, (t - t0) / 1100); if (q >= 1 || !document.body.contains(e)) { e.innerHTML = fin; return; } e.firstChild.nodeValue = num(Math.round(v * (1 - Math.pow(1 - q, 3)))) + (/%$/.test(fin) ? '%' : ''); requestAnimationFrame(giro); };
    requestAnimationFrame(giro); setTimeout(function () { e.innerHTML = fin; }, 1500);
  }
  function anima(el) {
    if (oss) oss.disconnect(); el.classList.remove('anima');
    if (fermo.matches || !('IntersectionObserver' in window)) return;
    el.classList.add('anima');
    oss = new IntersectionObserver(function (l) { l.forEach(function (x) { if (!x.isIntersecting) return; oss.unobserve(x.target); x.target.classList.add('vai'); (x.target.matches('[data-num]') ? [x.target] : Array.from(x.target.querySelectorAll('[data-num]'))).forEach(sali); }); }, { rootMargin: '0px 0px -8% 0px', threshold: 0 });
    el.querySelectorAll('[data-mo],.graf,.presenze').forEach(function (x) { oss.observe(x); });
  }
  addEventListener('beforeprint', function () { document.querySelectorAll('.tendina').forEach(function (e) { e.open = true; }); document.querySelectorAll('.anima').forEach(function (e) { e.classList.remove('anima'); }); });

  function iniziali(n) { var q = String(n || '').trim().split(/\s+/); return ((q[0] || '')[0] || '') + (q.length > 1 ? q[q.length - 1][0] : ''); }
  function disegna(el, scheda, scelta) {
    var d = scheda.dati, persone = d.persone || [], p = persone[scelta || 0], graf = [];
    var h = '<section class="apre">' + (scelta == null ? '<svg class="segno" viewBox="40 45 430 507" aria-hidden="true"><path pathLength="1" d="' + FORMA + '"/></svg>' : '') + '<div class="wrap"><div><h1>' + esc(d.azienda) + '</h1><p>' + (persone.length > 1 ? 'Il percorso dei tuoi manager in MBS Manager.' : 'Il percorso del tuo manager in MBS Manager.') + (scheda.pubblicato ? ' Dati aggiornati il ' + giorno(scheda.pubblicato) + '.' : '') + '</p></div>';
    if (d.date) {
      var ora = new Date(), oggi = ora.getFullYear() + '-' + ('0' + (ora.getMonth() + 1)).slice(-2) + '-' + ('0' + ora.getDate()).slice(-2), g = GIORNATE.find(function (x) { return x[0] >= oggi; });
      var tra = g ? Math.round((new Date(g[0] + 'T12:00') - new Date(oggi + 'T12:00')) / 864e5) : 0;
      if (g) h += '<p class="prossima">Prossima giornata in aula' + (tra === 0 ? ', oggi' : tra === 1 ? ', domani' : ', tra ' + tra + ' giorni') + '<strong>Martedì ' + giorno(g[0] + 'T12:00') + '</strong>' + (g[1] ? 'Tema: ' + esc(g[1]) + '. ' : '') + 'Dalle 10:00 alle 18:30, Zanhotel Centergross, Bentivoglio.</p>';
    }
    h += '</div></section><div class="wrap">';
    if (d.messaggio) h += '<section class="nota"><h2>Un messaggio dallo staff</h2>' + esc(d.messaggio) + '</section>';
    if (persone.length > 1) h += '<section class="team"><h2>Il team</h2><p class="intro">Scegli una persona per vedere il suo percorso.</p><div class="persone" role="group" aria-label="Scegli la persona">' + persone.map(function (x, i) { return '<button type="button" data-persona="' + i + '" aria-pressed="' + (x === p) + '"><span class="tondo" aria-hidden="true">' + esc(iniziali(x.nome)) + '</span><span><b>' + esc(x.nome) + '</b>' + (x.ruolo ? '<small>' + esc(x.ruolo) + '</small>' : '') + (x.descrizione ? '<span class="descr">' + esc(x.descrizione) + '</span>' : '') + '</span></button>'; }).join('') + '</div></section>';
    if (!p) h += '<section class="blocco"><p>I dati del percorso saranno disponibili a breve.</p></section>';
    else {
      if (persone.length === 1) h += '<header class="chi"><h2>' + esc(p.nome) + '</h2>' + (p.ruolo ? '<p>' + esc(p.ruolo) + '</p>' : '') + (p.descrizione ? '<p class="descr">' + esc(p.descrizione) + '</p>' : '') + '</header>';
      var su = startup(p.startup, p.primo || p.nome), suFine = p.startup && p.startup.stato === 'Completata'; if (!suFine) h += su;
      h += sviluppo(p, p.primo || p.nome, scheda.pubblicato, graf); if (p.progetto) h += programma(p, p.primo || p.nome, scheda.pubblicato);
      var M = p.manuali || [], fatti = M.filter(function (m) { return m.pct >= 100; }), oltre = (p.altri || []).filter(function (m) { return m.pct >= 100; }).length;
      if (suFine) h += su;
      h += '<section class="blocco"><h2>Percorso di studio</h2><div class="studio"><div><div class="cifra" data-mo data-num="' + Math.round(p.media || 0) + '">' + Math.round(p.media || 0) + '<small>%</small></div><p>del percorso di studio completato. ' + (fatti.length === 1 ? 'Un manuale terminato' : fatti.length ? fatti.length + ' manuali terminati' : 'Nessun manuale ancora terminato') + ' su ' + M.length + '.' + (oltre ? (oltre === 1 ? ' In più ha fatto un altro manuale.' : ' In più ha fatto altri ' + oltre + ' manuali.') : '') + '</p></div>';
      var ev = p.evoluzione || [];
      if (ev.length > 1) { h += '<div><div class="graf" data-g="' + graf.length + '"></div></div>'; graf.push({ et: ev.map(function (e) { return CORTI[+e.mese.split('-')[1] - 1] + (ev.length > 12 || e.mese.slice(0, 4) !== ev[ev.length - 1].mese.slice(0, 4) ? ' ' + e.mese.slice(2, 4) : ''); }), serie: [{ nome: '', valori: ev.map(function (e) { return e.pct; }), col: COL[0] }], tipo: 'percentuale', max: 100, descr: 'Percorso completato: da ' + num(ev[0].pct, 'percentuale') + ' a ' + meseEsteso(ev[0].mese) + ' a ' + num(ev[ev.length - 1].pct, 'percentuale') + ' a ' + meseEsteso(ev[ev.length - 1].mese) }); }
      else h += '<p class="vuoto-t">Il grafico dell\'evoluzione compare dal secondo mese di dati.</p>';
      h += '</div>';
      h += manuali(p) + '</section>' + diploma(p.diploma, p.nome);

      h += '<section class="blocco"><h2>Statistiche di ' + esc(p.nome) + '</h2>';
      var S = p.statistiche || [];
      if (!S.length) h += '<p class="vuoto-t">Non ci sono ancora statistiche inserite.</p>';
      S.forEach(function (s) {
        var u = ultimo(s.valori || {}), lin = [];
        if (s.obPersonale != null) lin.push({ nome: 'Obiettivo personale', val: s.obPersonale, col: '#c9a24a' });
        if (s.obTitolare != null) lin.push({ nome: 'Obiettivo del titolare', val: s.obTitolare, col: '#17784f' });
        h += '<article class="stat"><h3>' + esc(s.nome) + '</h3><dl class="riepilogo">';
        if (u) { h += '<div class="ora"><dt>' + CORTI_ESTESO(u.ora) + '</dt><dd>' + num(u.ora.v, s.tipo) + '</dd></div>'; if (u.prima) { var df = Math.round((u.ora.v - u.prima.v) * 100) / 100; h += '<div><dt>rispetto a ' + MESI[u.prima.m] + '</dt><dd>' + (df > 0 ? '+' : '') + num(df, s.tipo) + '</dd></div>'; } }
        lin.forEach(function (l) { h += '<div><dt>' + l.nome + '</dt><dd>' + num(l.val, s.tipo) + '</dd></div>'; });
        h += '</dl>';
        if (u) { var se = serieAnni(s.valori); h += '<div class="graf" data-g="' + graf.length + '"></div>' + legenda(se, lin) + tabella(s.valori, s.tipo); graf.push({ et: CORTI, serie: se, linee: lin, tipo: s.tipo, descr: s.nome + ': ultimo valore ' + num(u.ora.v, s.tipo) }); }
        else h += '<p class="vuoto-t">I valori mensili non sono ancora stati inseriti.</p>';
        h += '</article>';
      });
      h += '</section>';

      var P = p.presenze || [];
      if (P.length) h += '<section class="blocco"><h2>Presenze in aula</h2><ul class="presenze">' + P.map(function (x) { return '<li class="' + (x.stato === 'presente' ? 'si' : x.stato === 'assente' ? 'no' : '') + '"><b>' + esc(x.edizione) + '</b>' + (x.stato === 'presente' ? 'Presente' : x.stato === 'assente' ? 'Assente' : 'Iscritto') + '</li>'; }).join('') + '</ul></section>';
    }
    if (p && (p.cartellina || []).length) h += '<section class="blocco cartellina"><div class="cart-t"><div><h2>La scheda cartellina di ' + esc(p.primo || p.nome) + '</h2><p class="intro">La scheda di monitoraggio in due pagine: numeri dell\'azienda, obiettivi, statistiche, piano di studio e Diploma.</p></div><button type="button" class="btn" id="cart-stampa">Stampa o salva la scheda</button></div><div class="cart-pagine"></div></section>';
    if (d.conti) ['fatturato', 'utili'].forEach(function (k) {
      var v = d.conti[k]; if (!v || !Object.keys(v).length) return;
      var se = serieAnni(v); h += '<section class="blocco"><h2>' + (k === 'utili' ? 'Utili' : 'Fatturato') + ' dell\'azienda</h2><div class="graf" data-g="' + graf.length + '"></div>' + legenda(se) + tabella(v, 'euro') + '</section>';
      graf.push({ et: CORTI, serie: se, tipo: 'euro', descr: (k === 'utili' ? 'Utili' : 'Fatturato') + ' mensili per anno' });
    });
    el.innerHTML = h + '</div>';
    var fai = function () { el.querySelectorAll('.graf').forEach(function (b) { grafico(b, graf[+b.dataset.g]); }); el.querySelectorAll('.ipg').forEach(function (b) { if (!b.closest('.confronto')) IPROFILE.grafico(b, p.progetto.test.v); }); el.querySelectorAll('.con-esito').forEach(function (b) { if (b._ridisegna) b._ridisegna(); else affiancaCon(b, p.progetto.test, 0, p.primo || p.nome); }); };
    el.querySelectorAll('[data-tit]').forEach(function (b) { b.addEventListener('click', function () {
      var c = b.closest('.confronto'), x = p.progetto.test, i = +b.dataset.tit; c.dataset.con = i; c.querySelectorAll('[data-tit]').forEach(function (z) { z.setAttribute('aria-pressed', z === b); });
      affiancaCon(c.querySelector('.con-esito'), x, i, p.primo || p.nome); c.querySelectorAll('[data-mo]').forEach(function (z) { z.classList.add('vai'); });
    }); });
    var cart = el.querySelector('.cart-pagine'); if (cart) { CartellinaMM.mostra(cart, p.cartellina); var fai0 = fai; fai = function () { fai0(); if (cart._misura) cart._misura(); };
      el.querySelector('#cart-stampa').onclick = function () { var t = document.title, r = document.documentElement; r.classList.add('solo-cartellina'); document.title = 'Scheda cartellina ' + p.nome; addEventListener('afterprint', function () { r.classList.remove('solo-cartellina'); document.title = t; }, { once: true }); print(); }; }
    fai(); el._ridisegna = fai; anima(el);
    el.querySelectorAll('[data-persona]').forEach(function (b) { b.addEventListener('click', function () { var i = +b.dataset.persona, y = scrollY; disegna(el, scheda, i); scrollTo(0, y); el.querySelector('[data-persona="' + i + '"]').focus({ preventScroll: true }); }); });
  }
  function CORTI_ESTESO(o) { return MESI[o.m] + ' ' + o.a; }
  var tr; addEventListener('resize', function () { clearTimeout(tr); tr = setTimeout(function () { document.querySelectorAll('#vista').forEach(function (e) { if (e._ridisegna) e._ridisegna(); }); }, 150); });
  return { disegna: disegna, esc: esc, sviluppoIn: sviluppoIn };
})();
