/* CONFRONTO TRA DUE I-PROFILE (2026-12-31): i due test uno accanto all'altro, ognuno con il suo grafico.
   Passando su un tratto (o toccandolo) si evidenzia lo stesso tratto anche nell'altro test. Usato dal portale e dall'Area clienti. */
var ConfrontoMM = (function () {
  var st = document.createElement('style');
  st.textContent = '.cf{display:grid;grid-template-columns:1fr 1fr;gap:16px}.cf-t{min-width:0;background:#f0f0f0;border-radius:14px;padding:16px 12px;color:#1c1c1c}.cf-t h4{margin:0 4px 2px!important;font-size:1.05rem!important;color:#1c1c1c!important;overflow-wrap:anywhere}.cf-t small{display:block;margin:0 4px 6px;min-height:1.4em;line-height:1.4;font-size:.85rem;color:#4a4a4a}.cf .ipg svg{display:block;width:100%;height:auto}.cf-col{fill:transparent;cursor:pointer}.cf-col.si{fill:#08235b1c;stroke:#08235b;stroke-width:1.5}.cf .asta,.cf .nm{transition:opacity .15s}.cf svg.on .asta:not(.si){opacity:.28!important}.cf svg.on .nm:not(.si){opacity:.4}.cf .nm.si{font-weight:700}.cf ul.cf-ind{list-style:none;margin:10px 4px 0;padding:0}.cf-ind li{display:flex;justify-content:space-between;gap:12px;padding:6px 6px;border-bottom:1px solid #a9a9a9;font-size:.9rem;line-height:1.3;color:#2b2b2b;cursor:default}.cf-ind li.si{background:#08235b1c}.cf-ind b{font-weight:700;color:#1c1c1c}.cf-dice{position:sticky;top:var(--cf-top,8px);z-index:3;margin:0 0 12px;padding:10px 16px;min-height:66px;box-sizing:border-box;border-radius:10px;background:rgb(9,34,88);color:rgb(255,255,255);font-size:.95rem;line-height:1.45;display:flex;flex-wrap:wrap;gap:2px 22px;align-items:center}.cf-dice b{color:rgb(255,255,255);font-weight:700}.cf-dice span{flex:1 1 100%;color:rgb(223,229,243)}.cf-dice .cf-n{flex:0 1 auto;color:rgb(255,255,255)}@media(max-width:900px){.cf{grid-template-columns:1fr}.cf-dice{top:auto;bottom:8px;margin:12px 0 0}.cf-tutto{display:flex;flex-direction:column}.cf-tutto .cf-dice{order:2}.cf-tutto .ip-ins{order:3}}@media print{.cf{grid-template-columns:1fr 1fr!important;gap:8px}.cf-t{break-inside:avoid;padding:8px 4px}.cf-dice{display:none}}';
  document.head.appendChild(st);
  function p(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return '&#' + c.charCodeAt(0) + ';'; }); }
  function num(x) { return IPROFILE.n(x) === null ? '—' : String(+x).replace('-', '−'); }
  function nomi(l) { return l.map(function (k) { return IPROFILE.tratto(k).nome; }).join(', '); }
  function voce(a, l) { return l && l.length ? '<li><b>' + p(a) + '</b>' + nomi(l) + '</li>' : ''; }
  // Lettura: titolare e manager come prima; per ogni altra coppia vale in tutti e due i versi
  function lettura(a, b, tm) {
    if (tm) { var c = IPROFILE.confronta(a, b); return voce('Il titolare è forte dove il manager deve crescere', c.daTitolare) + voce('Il manager è forte dove il titolare lo è meno', c.daManager) + voce('Da curare insieme', c.insieme); }
    var K = IPROFILE.TRATTI.map(function (t) { return t.k; }), piu = function (x, y) { return K.filter(function (k) { return x.v[k] >= 30 && y.v[k] < 30; }).sort(function (i, j) { return (x.v[j] - y.v[j]) - (x.v[i] - y.v[i]); }).slice(0, 3); };
    return voce(a.nome + ' è forte dove ' + b.nome + ' lo è meno', piu(a, b)) + voce(b.nome + ' è forte dove ' + a.nome + ' lo è meno', piu(b, a)) + voce('Punti di forza comuni', K.filter(function (k) { return a.v[k] >= 30 && b.v[k] >= 30; }).slice(0, 4)) + voce('Da curare per entrambi', K.filter(function (k) { return a.v[k] < 30 && b.v[k] < 30; }).sort(function (i, j) { return a.v[i] + b.v[i] - a.v[j] - b.v[j]; }).slice(0, 3));
  }
  // a, b: { nome, v, att, data, profilo, tratti }. tm = a è un titolare e b un manager
  function mostra(el, a, b, tm) {
    var due = [a, b], ind = IPROFILE.INDICI.filter(function (x) { return due.some(function (t) { return IPROFILE.n(t.v[x.k]) !== null; }); });
    var invito = '<span>Passa sopra un tratto, oppure toccalo: si evidenzia in tutti e due i test.</span>';
    el.innerHTML = '<div class="cf-tutto"><div class="cf-dice">' + invito + '</div><div class="cf">' + due.map(function (t) {
      var s = [t.data ? 'Test del ' + t.data.split('-').reverse().join('/') : '', t.att ? 'Attendibilità: ' + t.att : ''].filter(Boolean).join('. ');
      return '<div class="cf-t" data-mo><h4>' + p(t.nome) + '</h4><small>' + p(s) + '</small><div class="ipg"></div>' + (ind.length ? '<ul class="cf-ind">' + ind.map(function (x) { return '<li data-k="' + x.k + '"><span>' + x.nome + '</span><b>' + num(t.v[x.k]) + '</b></li>'; }).join('') + '</ul>' : '') + '</div>';
    }).join('') + '</div><ul class="ip-ins">' + lettura(a, b, tm) + '</ul></div>';
    var dice = el.querySelector('.cf-dice'), ora = '';
    var accendi = function (k) {
      if (k === ora) return; ora = k;
      el.querySelectorAll('[data-k]').forEach(function (x) { x.classList.toggle('si', !!k && x.getAttribute('data-k') === k); });
      var t = k && IPROFILE.tratto(k), suGraf = !!t && IPROFILE.TRATTI.indexOf(t) >= 0; el.querySelectorAll('.ipg svg').forEach(function (s) { s.classList.toggle('on', suGraf); });
      dice.innerHTML = t ? '<b>' + t.nome + '</b>' + due.map(function (x) { return '<span class="cf-n">' + p(x.nome) + ' <b>' + num(x.v[k]) + '</b></span>'; }).join('') + (t.dice ? '<span>' + t.dice + '</span>' : '') : invito;
    };
    var disegna = function () {
      var k = ora; ora = null;
      el.querySelectorAll('.ipg').forEach(function (g, i) {
        IPROFILE.grafico(g, due[i].v); var s = g.querySelector('svg'), vb = s.viewBox.baseVal, S0 = vb.width >= 700 ? 34 : 32, c = (vb.width - S0 - 2) / 10;
        if (!i) s.querySelectorAll('.asta').forEach(function (r) { r.setAttribute('fill', 'url(#ipt)'); }); // il primo in blu, il secondo in fucsia
        ['.asta', '.nm', '.vl'].forEach(function (q) { s.querySelectorAll(q).forEach(function (r, j) { r.setAttribute('data-k', IPROFILE.TRATTI[j].k); }); });
        IPROFILE.TRATTI.forEach(function (t, j) { var r = document.createElementNS('http://www.w3.org/2000/svg', 'rect'); r.setAttribute('class', 'cf-col'); r.setAttribute('data-k', t.k); r.setAttribute('x', S0 + c * j + 1); r.setAttribute('width', c - 2); r.setAttribute('y', 1); r.setAttribute('height', vb.height - 2); r.setAttribute('rx', 4); s.appendChild(r); });
      });
      accendi(k || '');
    };
    var su = function (e) { var x = e.target.closest && e.target.closest('.cf [data-k]'); accendi(x ? x.getAttribute('data-k') : ''); };
    el.onpointerover = el.onpointerdown = su; el.onpointerleave = function (e) { if (e.pointerType === 'mouse') accendi(''); };
    el._ridisegna = disegna; disegna();
  }
  return { mostra: mostra };
})();
