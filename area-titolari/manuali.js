/* Copertine vere dei manuali (2026-12-30). File in copertine/, presi dalla prima pagina dei manuali di Lorenzo.
   Abbinamento automatico dal nome; dal portale si può cambiare: state.manuali[nome].copertina = chiave oppure 'no' (copertina disegnata). */
var ManualiMM = (function () {
  // [chiave = nome del file, titolo, come riconoscerlo]: conta l'ordine, dal più preciso al più generico
  var COPERTINE = [
    ['rete-vendite', 'Costruire una rete vendite', /rete.*vendit|direzion.*vendit|direttore.*vendit/], ['franchising', 'Costruire una rete in franchising', /franchis/],
    ['principi-del-comando', 'I principi del comando', /comando/], ['delega', 'Delega efficace (vecchio manuale)', /^$/], ['selezione', 'Selezionare con successo', /selezion/],
    ['responsabile-hr', 'Manuale del responsabile HR', /\bhr\b|risorse umane/], ['mestiere-responsabile', 'Il mestiere del responsabile', /mestiere/],
    ['sussidiario', 'Sussidiario del manager di successo', /sussidiario|deleg|basi.*organizz|organizzazione di base|comunicazion|mini ?isp|responsabile di settore|responsabile intermedio/], ['basi-organizzazione', 'Le basi dell\'organizzazione (vecchio manuale)', /^$/],
    ['etica', 'Etica', /\betica/], ['aree-critiche', 'Gestione aree critiche', /aree critiche/], ['cfo', 'Gestire le finanze di una PMI (CFO)', /\bcfo\b|finanz/], ['pressioni', 'Gestione pressioni', /pression/],
    ['potenziale-emozionale', 'Potenziale emozionale', /emozional/], ['leadership', 'Leadership', /leadership/], ['supervisore', 'Supervisore', /supervis/], ['management', 'Management d\'impresa', /management d|management$/],
    ['comunicazione', 'Comunicare da leader (vecchio manuale)', /comunicare/], ['marketing', 'Marketing PMI', /marketing/], ['amministrazione', 'Il ruolo dell\'amministrazione', /amministrazion/], ['vendite', 'Manuale vendite', /vendit|vendere/]];
  function copertina(nome, scelta) {
    if (scelta === 'no') return ''; if (scelta && COPERTINE.some(function (c) { return c[0] === scelta; })) return scelta;
    var n = String(nome || '').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[’`]/g, '\'').trim(), t = COPERTINE.find(function (c) { return c[2].test(n); }); return t ? t[0] : '';
  }
  // Sezioni del Sussidiario (le stesse di SUSSIDIARIO_MM nel portale): il titolare legge il nome del manuale vero. I nomi salvati nei dati non cambiano.
  var SEZIONI = [[/^(le )?basi dell.? ?organizzazione$/, 'Basi dell\'organizzazione'], [/^(il )?responsabile di settore$/, 'Responsabile di settore'], [/^mini ?isp$/, 'Mini ISP'], [/^(della )?delega( efficace)?$/, 'Delega'], [/^(la )?comunicazione$/, 'Comunicazione']];
  function titolo(nome) {
    var s = String(nome == null ? '' : nome), n = s.toLowerCase().replace(/[’`]/g, '\'').replace(/\s+/g, ' ').trim().replace(/^manuale /, ''), z = SEZIONI.find(function (x) { return x[0].test(n); });
    return z ? 'Sussidiario: ' + z[1] : s;
  }
  return { titolo: titolo, COPERTINE: COPERTINE, copertina: copertina, base: 'copertine/' };
})();
