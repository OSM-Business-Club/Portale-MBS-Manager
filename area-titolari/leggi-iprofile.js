/* Legge il PDF dell'I-Profile (CoverReport) e restituisce punteggi, indici, attendibilità, nome e data.
   Tutto avviene nel browser: il file non viene inviato né salvato da nessuna parte.
   Nel PDF il grafico è un'immagine 1400x820: le barre si misurano al pixel, la tabella si legge cifra per cifra. */
var LeggiIProfile = (function () {
  var base = (document.currentScript && document.currentScript.src || '').replace(/[^/]*$/, ''), lib = null;
  var CIFRE = {
    0: '..###..|.##.##.|##...##|##...##|##...##|##...##|##...##|.##.##.|..###..', 1: '#####..|...##..|...##..|...##..|...##..|...##..|...##..|...##..|#######',
    2: '.#####.|#....##|.....##|.....##|....##.|...##..|..##...|.##....|#######', 3: '.#####.|#....##|.....##|.....##|..####.|.....##|.....##|#....##|.#####.',
    4: '...###..|..####..|.##.##..|##..##..|#...##..|########|....##..|....##..|....##..', 5: '######.|##.....|##.....|######.|....###|.....##|.....##|....###|######.',
    6: '..####.|.##....|##.....|######.|##...##|##...##|##...##|.#...##|..####.', 7: '#######|.....##|....##.|....##.|...##..|...##..|..##...|..##...|.##....',
    8: '.#####.|##...##|##...##|##...##|.#####.|##...##|##...##|##...##|.#####.', 9: '.####..|##...#.|##...##|##...##|##...##|.######|.....##|....##.|.####..'
  };
  function errore(t) { var e = new Error(t); e.chiaro = true; return e; }
  function carica() {
    if (!lib) lib = new Promise(function (ok, no) {
      var s = document.createElement('script'); s.src = base + 'pdfjs/pdf.min.js'; s.onload = function () { window.pdfjsLib.GlobalWorkerOptions.workerSrc = base + 'pdfjs/pdf.worker.min.js'; ok(window.pdfjsLib); };
      s.onerror = function () { lib = null; no(errore('Il lettore dei PDF non si è caricato. Controlla la connessione e riprova.')); }; document.head.appendChild(s);
    });
    return lib;
  }
  function suTela(im) { // sfondo bianco sotto le parti trasparenti
    var c = document.createElement('canvas'), t = document.createElement('canvas'); c.width = t.width = im.width; c.height = t.height = im.height; var k = c.getContext('2d', { willReadFrequently: true }), q = t.getContext('2d');
    if (im.bitmap) q.drawImage(im.bitmap, 0, 0);
    else { var d = q.createImageData(im.width, im.height), n = im.width * im.height, p = im.data.length / n; if (p !== 3 && p !== 4) return null; for (var i = 0; i < n; i++) { d.data[i * 4] = im.data[i * p]; d.data[i * 4 + 1] = im.data[i * p + 1]; d.data[i * 4 + 2] = im.data[i * p + 2]; d.data[i * 4 + 3] = p === 4 ? im.data[i * 4 + 3] : 255; } q.putImageData(d, 0, 0); }
    k.fillStyle = '#fff'; k.fillRect(0, 0, c.width, c.height); k.drawImage(t, 0, 0); return c;
  }
  function segni(buio, W, H) { // separa i caratteri di una riga
    var out = [], on = -1, x, y;
    for (x = 0; x <= W; x++) { var n = 0; if (x < W) for (y = 0; y < H; y++) n += buio(x, y); if (n && on < 0) on = x; if (!n && on >= 0) { out.push([on, x - 1]); on = -1; } }
    return out.map(function (s) { var a = H, b = 0, r = []; for (y = 0; y < H; y++) for (x = s[0]; x <= s[1]; x++) if (buio(x, y)) { a = Math.min(a, y); b = Math.max(b, y); } for (y = a; y <= b; y++) { var z = ''; for (x = s[0]; x <= s[1]; x++) z += buio(x, y) ? '#' : '.'; r.push(z); } return { da: s[0], a: s[1], r: r }; });
  }
  function cifra(g) {
    if (g.r.length <= 3) return g.r[0].length >= 3 ? '-' : null; if (g.r.length < 8) return null;
    var best = null, min = 99, sec = 99;
    Object.keys(CIFRE).forEach(function (c) { var t = CIFRE[c].split('|'), d = 0; for (var y = 0; y < 10; y++) for (var x = 0; x < 11; x++) if (((t[y] || '')[x] === '#') !== ((g.r[y] || '')[x] === '#')) d++; if (d < min) { sec = min; min = d; best = c; } else if (d < sec) sec = d; });
    return min <= 12 && sec - min >= 3 ? best : null;
  }
  function misura(c) {
    var W = 1400, d = c.getContext('2d').getImageData(0, 0, W, 820).data, p = function (x, y) { var i = (y * W + x) * 4; return [d[i], d[i + 1], d[i + 2]]; }, v = {}, dubbi = [];
    var z = p(80, 510); if (!(z[0] > 80 && z[0] < 170 && z[1] < 90)) throw errore('Non trovo il grafico nella posizione prevista. Inserisci i punteggi a mano.');
    IPROFILE.TRATTI.forEach(function (t, i) {
      var su = 511, giu = 510; // la barra parte dalla riga dello zero, larga 2 pixel (510 e 511)
      for (var y = 285; y < 738; y++) { if (y === 510 || y === 511) continue; var n = 0; for (var x = 0; x < 12; x++) { var q = p(Math.round(107 + 99.1 * i) + x, y); if (q[0] > 130 && q[1] < 60 && q[2] > 60) n++; } if (n >= 8) { su = Math.min(su, y); giu = Math.max(giu, y); } }
      // il valore vero sta a metà del bordo grigio, che può occupare una o due righe
      var bordo = function (y, d) { var k = 0; while (k < 2) { var q = p(Math.round(107 + 99.1 * i) + 4, y + d * (k + 1)); if (q[0] > 205 || Math.abs(q[0] - q[1]) > 6) break; k++; } return (k || 1) / 2; };
      v[t.k] = su < 510 ? Math.round((511 - su + bordo(su, -1)) / 2.11) : giu > 511 ? -Math.round((giu + 1 + bordo(giu, 1) - 511) / 2.11) : 0;
      v[t.k] = Math.max(-100, Math.min(100, v[t.k]));
    });
    var righe = IPROFILE.INDICI.map(function (x) { return x.k; }), att = ''; righe.splice(4, 0, 'att');
    righe.forEach(function (k, i) {
      var g = segni(function (x, y) { var q = p(1324 + x, 375 + 26 * i + y); return q[0] < 130 ? 1 : 0; }, 74, 17);
      if (k === 'att') { var l = g.length ? g[g.length - 1].a - g[0].da + 1 : 0; att = !l ? '' : l < 23 ? 'No' : l < 31 ? 'Yes' : l < 45 ? 'Zero' : 'Forced'; if (!att) dubbi.push('Attendibilità'); return; }
      var s = g.map(cifra); if (!s.length || s.indexOf(null) >= 0 || !/^-?\d{1,3}$/.test(s.join('')) || Math.abs(+s.join('')) > 100) { dubbi.push(IPROFILE.tratto(k).nome); return; } v[k] = +s.join('');
    });
    return { v: v, att: att, dubbi: dubbi };
  }
  async function leggi(file) {
    if (!/\.pdf$/i.test(file.name)) throw errore('Serve il PDF dell\'I-Profile.'); if (file.size > 15e6) throw errore('Il file è troppo grande per essere un I-Profile.');
    var L = await carica(), doc; try { doc = await L.getDocument({ data: await file.arrayBuffer(), isEvalSupported: false }).promise; } catch (e) { throw errore('Non riesco ad aprire questo PDF.'); }
    var testo = {}, tela = null;
    for (var n = 1; n <= Math.min(doc.numPages, 8); n++) {
      var pg = await doc.getPage(n);
      if (n === 1) { var righe = {}; (await pg.getTextContent()).items.forEach(function (i) { var y = Math.round(i.transform[5] / 4); (righe[y] = righe[y] || []).push(i); }); Object.keys(righe).forEach(function (y) { var r = righe[y].sort(function (a, b) { return a.transform[4] - b.transform[4]; }).map(function (i) { return i.str; }).join(' ').replace(/\s+/g, ' ').trim(), m = r.match(/^(Candidato|Data|Mansione) (.+)$/); if (m) testo[m[1]] = m[2]; }); }
      if (!tela) {
        var ops = await pg.getOperatorList(), nomi = []; ops.fnArray.forEach(function (f, i) { if (f === L.OPS.paintImageXObject) nomi.push(ops.argsArray[i][0]); });
        for (var j = 0; j < nomi.length && !tela; j++) { var im = await new Promise(function (ok) { (/^g_/.test(nomi[j]) ? pg.commonObjs : pg.objs).get(nomi[j], ok); }); if (im && im.width === 1400 && im.height === 820) tela = suTela(im); }
      }
    }
    doc.destroy(); if (!tela) throw errore('In questo PDF non trovo il grafico dell\'I-Profile nel formato attuale. Inserisci i punteggi a mano.');
    var r = misura(tela), q = (testo.Data || '').match(/^(\d{2})-(\d{2})-(\d{4})$/); r.nome = testo.Candidato || ''; r.mansione = testo.Mansione || ''; r.data = q ? q[3] + '-' + q[2] + '-' + q[1] : ''; r.tela = tela; return r;
  }
  return { leggi: leggi, _misura: misura };
})();
