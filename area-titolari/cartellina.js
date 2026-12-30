/* SCHEDA CARTELLINA: stile e adattamento dei testi, usati dal PDF del portale e dalla pagina del titolare (spostati qui da index.html il 2026-12-30). */
var SCC_CSS_MM = "*{margin:0;padding:0;box-sizing:border-box}"
  + "body{font-family:'Inter',sans-serif;background:#fff;color:#1a1a1a}"
  + ".page{width:210mm;height:297mm;background:#fff;padding:14mm 14mm 12mm;position:relative;overflow:hidden}"
  + ".header{display:flex;justify-content:space-between;align-items:flex-start;border-bottom:2.5px solid #08235b;padding-bottom:14px;margin-bottom:24px}"
  + ".header-left{display:flex;flex-direction:column;gap:2px;max-width:58%}"
  + ".header-right{display:flex;flex-direction:column;align-items:flex-end;gap:2px;max-width:40%;text-align:right}"
  + ".header-label{font-size:9px;font-weight:600;color:#b3458c;text-transform:uppercase;letter-spacing:0.08em}"
  + ".header-nome{font-size:18px;font-weight:700;color:#08235b;padding-bottom:2px;line-height:1.2}"
  + ".header-sub{font-size:11px;font-style:italic;color:#5a6478;margin-top:2px}"
  + ".logo-badge{background:#08235b;color:#fff;font-size:8px;font-weight:700;letter-spacing:0.1em;text-transform:uppercase;padding:4px 8px;border-radius:3px}"
  + ".logo-badge span{color:#e58cc4}"
  + ".section{margin-bottom:20px}"
  + ".section-title{font-size:10px;font-weight:700;color:#08235b;text-transform:uppercase;letter-spacing:0.1em;margin-bottom:9px;display:flex;align-items:center;gap:6px}"
  + ".section-title::after{content:'';flex:1 1 auto;min-width:16px;height:1px;background:#08235b22}"
  + ".accent-dot{width:6px;height:6px;background:#b3458c;border-radius:50%;flex-shrink:0}"
  + ".box{border:1px solid #d6deea;border-radius:6px;background:#fff;position:relative;padding:8px 10px}"
  + ".box .tag{position:absolute;top:5px;left:8px;font-size:7.5px;font-weight:700;color:#b3458c;text-transform:uppercase;letter-spacing:0.06em}"
  + ".box.vuoto{display:flex;align-items:center;justify-content:center;text-align:center;color:#9aa8bc;font-size:11px;font-style:italic;background:#fafcff;border-style:dashed}"
  + ".chart-large{height:262px}.chart-medium{height:218px}.box-text{height:168px;overflow:hidden}"
  + ".chart-large svg,.chart-medium svg{display:block;width:100%;height:100%}"
  + ".grid-2{display:grid;grid-template-columns:1fr 1fr;gap:16px;margin-bottom:20px}"
  + ".testo-voce{margin-bottom:7px}.testo-voce:last-child{margin-bottom:0}"
  + ".testo-nome{font-size:9px;font-weight:700;color:#b3458c;text-transform:uppercase;letter-spacing:0.05em;margin-bottom:2px}"
  + ".testo-riga{font-size:11px;line-height:1.38;color:#1a1a1a}.testo-riga .k{color:#6b7689}"
  + ".testo-ph{font-size:11px;color:#9aa8bc;font-style:italic}"
  + ".stat-item{padding:6px 0;border-bottom:1px solid #e6ebf2}.stat-item:first-of-type{padding-top:0}.stat-item:last-child{border-bottom:none;padding-bottom:0}"
  + ".stat-nome{font-size:11px;font-weight:700;color:#08235b;line-height:1.3;margin-bottom:3px;overflow-wrap:anywhere}"
  + ".stat-riga{display:flex;flex-wrap:wrap;align-items:baseline;column-gap:8px;row-gap:2px}"
  + ".stat-valore{font-size:17px;font-weight:800;color:#08235b;line-height:1.1;font-variant-numeric:tabular-nums}"
  + ".stat-quando{font-size:9.5px;color:#6b7689}"
  + ".stat-var{font-size:10px;font-weight:700}.su{color:#1f9a5c}.giu{color:#d33a3a}"
  + ".testo-nome,.testo-riga,.study-nome,.header-nome{overflow-wrap:anywhere}"
  + ".stat-altre{margin-top:8px;padding-top:6px;border-top:1px solid #e6ebf2;font-size:9.5px;color:#4a5568;line-height:1.45}"
  + ".page-footer{position:absolute;bottom:8mm;left:14mm;right:14mm;display:flex;justify-content:space-between;align-items:center;border-top:1px solid #e0e0e0;padding-top:4px}"
  + ".footer-text{font-size:7px;color:#9a9a9a;letter-spacing:0.05em}.footer-page{font-size:7px;color:#08235b;font-weight:600;opacity:0.6}"
  + ".study-box{border:1px solid #d6deea;border-radius:6px;background:#fafcff;padding:16px 18px;margin-bottom:20px}"
  + ".study-sintesi{font-size:10.5px;color:#4a5568;margin-bottom:14px}.study-sintesi b{color:#08235b}"
  + ".study-grid{display:grid;grid-template-columns:1fr 1fr;grid-auto-flow:column;column-gap:24px}"
  + ".study-row{display:flex;align-items:center;gap:12px}"
  + ".study-nome{flex:1;font-size:11px;font-weight:500;color:#1a1a1a;line-height:1.3}"
  + ".study-nome.fatto{color:#08235b;font-weight:600}"
  + ".study-ed{display:block;font-size:8.5px;color:#6b7689;font-weight:400}"
  + ".diploma-box{border:1px solid #d6deea;border-radius:6px;background:#fafcff;padding:16px 18px;margin-bottom:20px}"
  + ".dp-hint{font-size:9.5px;color:#8a97ab;font-style:italic;margin-bottom:14px}"
  + ".diploma-row{display:flex;align-items:flex-end;gap:12px;margin-bottom:13px}"
  + ".checkbox{width:16px;height:16px;border:1.5px solid #08235b;border-radius:2px;flex-shrink:0;opacity:0.55}"
  + ".diploma-line{flex:1;height:1px;border-bottom:1px solid #c5cfdd;margin-bottom:2px}"
  + ".note-box{border-top:1px solid #e8eef4;padding-top:10px}"
  + ".note-titolo{font-size:9px;font-weight:700;color:#08235b;text-transform:uppercase;letter-spacing:0.08em;margin-bottom:12px}"
  + ".note-line{height:1px;border-bottom:1px solid #dde5ee;margin-bottom:16px}"
  + ".diploma-box.veri{padding:12px 16px}.veri .diploma-row{align-items:flex-start;gap:10px;margin-bottom:7px}.veri .checkbox{width:13px;height:13px;margin-top:1px;opacity:1}.veri .checkbox.si{background:#1f9a5c;border-color:#1f9a5c;box-shadow:inset 0 0 0 2px #fff}.diploma-testo{font-size:9.5px;line-height:1.35;color:#1a1a1a}"
  + ".page *{letter-spacing:0.01px}";

// Fa stare tutto il testo nei riquadri "Obiettivo personale" e "Statistica di miglioramento":
// 1) i due riquadri si allungano (alla pari) usando lo spazio libero in fondo alla pagina;
// 2) se non basta, il testo si rimpicciolisce (fino al 75%);
// 3) se ancora non basta, il grafico "Andamento" si accorcia per fare posto.
function sccAdattaTesti(doc, win) {
  function eccesso(boxes) { return boxes.reduce(function(m, b) { return Math.max(m, b.scrollHeight - b.clientHeight); }, 0); }
  Array.prototype.forEach.call(doc.querySelectorAll('.page'), function(pagina) {
    var boxes = Array.prototype.slice.call(pagina.querySelectorAll('.box-text'));
    if (!boxes.length || eccesso(boxes) <= 1) return;
    var h0 = boxes[0].offsetHeight;
    function altezza(h) { boxes.forEach(function(b) { b.style.height = h + 'px'; }); }
    // spazio libero tra l'ultimo contenuto e il piè di pagina
    var piede = pagina.querySelector('.page-footer');
    var fondo = 0;
    Array.prototype.forEach.call(pagina.children, function(el) { if (el !== piede) fondo = Math.max(fondo, el.getBoundingClientRect().bottom); });
    var libero = piede ? Math.max(0, piede.getBoundingClientRect().top - 14 - fondo) : 0;
    altezza(h0 + Math.min(eccesso(boxes) + 2, libero));
    if (eccesso(boxes) > 1) {
      boxes.forEach(function(box) {
        var els = [box].concat(Array.prototype.slice.call(box.querySelectorAll('*')));
        var orig = els.map(function(el) { return parseFloat(win.getComputedStyle(el).fontSize) || 11; });
        for (var f = 0.95; f >= 0.749 && box.scrollHeight > box.clientHeight + 1; f -= 0.05) {
          els.forEach(function(el, i) { el.style.fontSize = (orig[i] * f).toFixed(2) + 'px'; });
        }
      });
    }
    var resto = eccesso(boxes);
    var grafico = pagina.querySelector('.chart-medium');
    if (resto > 1 && grafico) {
      var g = Math.min(resto + 2, Math.max(0, grafico.offsetHeight - 130));
      grafico.style.height = (grafico.offsetHeight - g) + 'px';
      altezza(boxes[0].offsetHeight + g);
    }
  });
}

// Mostra le due pagine dentro la pagina del titolare, isolate dal resto. pagine = HTML preparato dal portale
var CartellinaMM = (function () {
  var TAG = /^(div|span|b|svg|g|defs|lineargradient|stop|line|text|circle|path|rect)$/i;
  function pulisci(html) { // solo i disegni e i testi della cartellina: niente script, collegamenti o altri elementi
    var t = document.createElement('template'); t.innerHTML = html;
    Array.prototype.slice.call(t.content.querySelectorAll('*')).forEach(function (e) { if (!TAG.test(e.tagName)) return e.remove(); Array.prototype.slice.call(e.attributes).forEach(function (a) { if (/^on|href|src$/i.test(a.name) || /url\((?!#)/i.test(a.value)) e.removeAttribute(a.name); }); });
    return t.content;
  }
  function mostra(host, pagine) {
    var r = host.shadowRoot || host.attachShadow({ mode: 'open' }), st = document.createElement('style'), box = document.createElement('div');
    st.textContent = SCC_CSS_MM + ':host{display:block}.fogli{display:flex;flex-wrap:wrap;gap:24px;font-family:Hanken,Arial,sans-serif;visibility:hidden}.fogli.ok{visibility:visible}.page{flex:none;box-shadow:0 0 0 1px #dfe4ef,0 14px 34px #05184218;border-radius:4px}.page text{font-family:Hanken,Arial,sans-serif}@media print{.fogli{display:block}.page{zoom:.84!important;margin:0 auto;box-shadow:none;break-inside:avoid;break-after:page;-webkit-print-color-adjust:exact;print-color-adjust:exact}.page:last-child{break-after:auto}}';
    box.className = 'fogli'; pagine.forEach(function (p) { box.appendChild(pulisci(p)); }); r.replaceChildren(st, box);
    var misura = function () { var w = host.clientWidth; if (!w) return; var z = w >= 900 ? (w - 26) / 2 / 794 : Math.min(1, (w - 2) / 794); r.querySelectorAll('.page').forEach(function (p) { p.style.zoom = Math.floor(z * 1000) / 1000; }); box.classList.add('ok'); };
    var pronta = function () { try { sccAdattaTesti(r, window); } catch (e) {} misura(); };
    (document.fonts && document.fonts.load ? Promise.race([Promise.all([document.fonts.load('400 11px Hanken'), document.fonts.load('700 11px Hanken')]), new Promise(function (ok) { setTimeout(ok, 1500); })]) : Promise.resolve()).then(pronta, pronta);
    host._misura = misura;
  }
  return { mostra: mostra };
})();
