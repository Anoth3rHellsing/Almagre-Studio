/* =====================================================================
   ESCENARIOS · BOCADILLOS CON CARÁCTER (el estándar de diálogo desde 2026)
   Sustituye a la caja de 16_dialogo.js en las películas nuevas; las antiguas siguen con dlgDraw y no cambian.
   Cada personaje habla en su propio material: una ficha mecanografiada, un papel timbrado, una pantalla LED, un pósit…
   Uso (igual que dlgDraw):
     FILM.bleeps = bocPrep(DLG)            · en vez de dlgPrep (lo llama por dentro: los mismos tiempos y bleeps,
                                             más el timbre propio del estilo, que suena en bleep() sin tocar nada más)
     bocDraw(DLG, t, { anchor: d => POS[d.who] ?? 0 })   · en vez de dlgDraw (mismas opciones: anchor, col)
     BOCADILLO.lang = 'en'                 · idioma de las pestañas con el nombre (BOCADILLO_NOMBRES)
   Piezas:
     BOCADILLO_NOMBRES[id] = { es, en }    · el nombre de la pestaña
     BOCADILLOS[id] = { fam, c, … }        · el estilo de cada personaje: su familia de material y su acento
     BOCADILLO_FAMILIAS[fam]               · cómo se pinta cada material (marco, retrato, entrada, reposo, letra, sonido)
     BOCADILLO_TIMBRES[nombre](at, b)      · el sonido extra de un estilo, encima del bleep de siempre
   Reglas: lo estático (marco, textura, pestaña) se pinta una vez en unidades de píxel de la fuente y se cachea por
   estilo, idioma y tamaño; cada cuadro solo compone, sin ctx.filter. Todo es función de t. La letra es FONT5.
   ===================================================================== */
const BOCADILLO = { lang: 'es', cache: new Map(), stats: null };
/* ---------- los nombres de las pestañas (es / en). Don y Doña se quedan; se traducen los nombres que son un juego de palabras ---------- */
const BOCADILLO_NOMBRES = {
  teo: { es: 'Teo Cazorla', en: 'Teo Cazorla' }, rosa: { es: 'Rosa Mijares', en: 'Rosa Mijares' }, valeria: { es: 'Valeria Ocampo', en: 'Valeria Ocampo' },
  ramiro: { es: 'Ramiro Lagos', en: 'Ramiro Lagos' }, pinguino: { es: 'Señor Pingüino', en: 'Mr. Penguin' }, patitoKF: { es: 'Patito', en: 'Duckling' },
  copia: { es: 'La Copia', en: 'The Copy' }, reserva: { es: 'Dirección de Reserva', en: 'Backup Management' },
  megafonia: { es: 'Megafonía', en: 'Loudspeaker' }, direccion: { es: 'Dirección', en: 'Management' }, gris: { es: 'Copia gris', en: 'Gray copy' },
  nadie: { es: 'Nadie', en: 'Nobody' }, narr: { es: 'Narrador', en: 'Narrator' },
  brote: { es: 'Brote', en: 'Sprout' }, tetera: { es: 'La Tetera', en: 'The Teapot' }, aguada: { es: 'Aguada', en: 'Aguada' },
  fermin: { es: 'Fermín Arrieta', en: 'Fermín Arrieta' }, severino: { es: 'Severino Mansilla', en: 'Severino Mansilla' },
  rosaura: { es: 'Doña Rosaura', en: 'Doña Rosaura' }, evaristo: { es: 'Don Evaristo', en: 'Don Evaristo' }, pituca: { es: 'Pituca Ulloa', en: 'Pituca Ulloa' },
  mateo: { es: 'Mateo Quiroga', en: 'Mateo Quiroga' }, ines: { es: 'Inés Barragán', en: 'Inés Barragán' }, lucia: { es: 'Lucía Benavente', en: 'Lucía Benavente' },
  anselmo: { es: 'Anselmo Requena', en: 'Anselmo Requena' }, carmen: { es: 'Carmen Olaizola', en: 'Carmen Olaizola' }, ivan: { es: 'Iván Salcedo', en: 'Iván Salcedo' },
  nora: { es: 'Nora Echeverría', en: 'Nora Echeverría' },
  beige: { es: 'Doctor Beige', en: 'Doctor Beige' }, junta: { es: 'La Junta', en: 'The Board' }, trizas: { es: 'Fiscal Trizas', en: 'Prosecutor Shreds' },
  becario: { es: 'Becario', en: 'Intern' }, becarioA: { es: 'Becario', en: 'Intern' }, blas: { es: 'Blas', en: 'Blas' }, lina: { es: 'Lina', en: 'Lina' }, b48: { es: 'Alba', en: 'Alba' },
  secamanos: { es: 'Barón Secamanos', en: 'Baron Handdryer' }, lola: { es: 'Lola Frecuencia', en: 'Lola Frequency' },
  paz: { es: 'Doña Paz', en: 'Doña Paz' }, pazNina: { es: 'Paz, 7 años', en: 'Paz, age 7' },
  prospero: { es: 'Don Próspero', en: 'Mayor Próspero' }, clemencia: { es: 'Doña Clemencia', en: 'Doña Clemencia' }, pipa: { es: 'Pipa Copete', en: 'Pipa Copete' },
  bruno: { es: 'Bruno Copete', en: 'Bruno Copete' }, hortensia: { es: 'Hortensia Verdejo', en: 'Hortensia Verdejo' }, tito: { es: 'Tito Mimbre', en: 'Tito Wicker' },
  tarifa: { es: 'Don Tarifa', en: 'Mr. Tariff' },
  candela: { es: 'Candela Rojas', en: 'Candela Rojas' }, lucio: { es: 'Lucio Velarde', en: 'Lucio Velarde' }, pabilo: { es: 'Pábilo', en: 'Wick' },
  ofelia: { es: 'Ofelia Lacre', en: 'Ofelia Lacre' }, cirila: { es: 'Doña Cirila', en: 'Doña Cirila' }, apagador: { es: 'Apagador', en: 'Snuffer' }, vela: { es: 'Alumno', en: 'Student' },
  duplex: { es: 'Madame Dúplex', en: 'Madame Duplex' }, tempano: { es: 'Profesor Témpano', en: 'Professor Floe' }, cubito: { es: 'Cubito', en: 'Cubito' },
  botones: { es: 'Monsieur Botones', en: 'Monsieur Buttons' }, teletienda: { es: 'Doña Teletienda', en: 'Mrs. Teleshop' },
  conde: { es: 'Conde Burbuja', en: 'Count Bubble' }, rey: { es: 'Rey Artabán', en: 'King Artaban' },
  gaviota: { es: 'La gaviota', en: 'The seagull' }, cangrejo: { es: 'El cangrejo', en: 'The crab' }, estrella: { es: 'La estrella de mar', en: 'The starfish' },
  capitan: { es: 'Capitán Niebla', en: 'Captain Fog' }, grifo: { es: 'El Gran Grifo', en: 'The Great Faucet' }, gota: { es: 'Gota', en: 'Drop' },
  cicero: { es: 'Don Cícero', en: 'Don Cicero' }, titular: { es: 'Titular', en: 'Headline' }, portada: { es: 'Portada', en: 'Cover' },
  fiel: { es: 'Su Señoría Fiel', en: 'Her Honor Fiel' }, caudal: { es: 'Don Caudal', en: 'Mr. Fortune' }, estatua: { es: 'El Pato de Oro', en: 'The Golden Duck' },
  octavo: { es: 'El Octavo', en: 'The Eighth' }, nack: { es: 'Don Nack', en: 'Don Nack' }, rulo: { es: 'Rulo', en: 'Curler' }, tortuga: { es: 'La Tortuga', en: 'The Tortoise' },
  perro: { es: 'Quiltro', en: 'Mutt' }, tequila: { es: 'Tequila', en: 'Tequila' }, clavija: { es: 'Doña Clavija', en: 'Mrs. Plug' }, linea: { es: 'La línea', en: 'The line' },
};
/* ---------- el estilo de cada personaje ----------
   fam: la familia de material (BOCADILLO_FAMILIAS). c: sus colores, como letra de la paleta de ELENCO[pal ?? id] ('G') o rgb ([r, g, b]).
   El resto lo lee su familia: sello (texto del sello), num (el número del pósit), casa (el lacre de las velas), variante… */
const BOCADILLOS = {
  /* fichas de detective (A.G.U.A.) */
  ramiro: { fam: 'ficha', c: { acento: 'G' }, sello: 'A.G.U.A.' },
  ramiroSeco: { fam: 'ficha', pal: 'ramiro', c: { acento: 'G' }, sello: 'SECADO', pelusa: true },
  ramiroOro: { fam: 'ficha', pal: 'ramiro', c: { papel: [244, 220, 140], linea: [214, 176, 90], acento: [196, 140, 40] }, sello: 'DE ORO' },
  ramiroKF: { fam: 'ficha', pal: 'ramiro', c: { acento: [200, 40, 40] }, sello: 'CUAC-FU', cinturon: true },
  ramiroMQ: { fam: 'ficha', pal: 'ramiro', c: { acento: 'G' }, sello: 'A.G.U.A.' },
  pinguino: { fam: 'ficha', variante: 'gala', c: { acento: [200, 40, 50] }, sello: 'ANTÁRTIDA' },
  ramiroGala: { fam: 'ficha', variante: 'gala', pal: 'ramiro', c: { acento: [200, 40, 50] }, sello: 'DE GALA' },
  patitoKF: { fam: 'ficha', pal: 'ramiro', c: { papel: [252, 236, 150], linea: [230, 190, 80], acento: 'Y' }, sello: 'PÍO' },
  /* la Copia: plastificada y compulsada */
  copia: { fam: 'plastico', c: { acento: [120, 124, 132] }, sello: 'COMPULSADA' },
  /* pantallas LED de Rejilla (sin retrato) */
  megafonia: { fam: 'led', c: { led: [150, 226, 255] } }, direccion: { fam: 'led', c: { led: [190, 214, 255] } },
  reserva: { fam: 'led', c: { led: [214, 226, 236] }, sello: 'RESERVA' }, gris: { fam: 'led', c: { led: [178, 196, 178] } }, nadie: { fam: 'led', c: { led: [160, 170, 180] } },
  /* papel timbrado y sellos */
  severino: { fam: 'timbrado', c: { acento: 'G', sello: 'g' }, reloj: true, sello: 'NOTARÍA' },
  prospero: { fam: 'timbrado', variante: 'bando', c: { acento: 'R', sello: 'R', banda: 'Y' }, sello: 'ALMAGRE' },
  /* carpetas de archivo de Sinergia */
  beige: { fam: 'carpeta', c: { carpeta: 'B', acento: 'R' }, sello: 'CONFIDENCIAL' },
  junta: { fam: 'carpeta', variante: 'negra', c: { carpeta: [58, 56, 62], acento: [200, 60, 60] }, sello: 'JUNTA' },
  trizas: { fam: 'carpeta', variante: 'triturada', c: { carpeta: [196, 204, 214], acento: 'X' }, sello: 'FISCALÍA' },
  /* fuego, vidrio, hielo, aire */
  octavo: { fam: 'brasa', c: { acento: 'O' }, sello: '8' },
  conde: { fam: 'vidrio', c: { vidrio: [196, 232, 210], acento: 'V' }, sello: '1962' },
  gota: { fam: 'vidrio', variante: 'agua', c: { vidrio: [200, 230, 250], acento: 'a' } },
  tempano: { fam: 'hielo', c: { acento: 'b' }, sello: '1994' }, cubito: { fam: 'hielo', c: { acento: 'a' } },
  gotaHielo: { fam: 'hielo', c: { acento: 'd' } }, grifoHelado: { fam: 'hielo', c: { acento: 'y' } },
  secamanos: { fam: 'calor', c: { acento: 'R' } },
  capitan: { fam: 'bruma', c: { acento: 'G' }, sello: '1952' },
  duplex: { fam: 'duplex', c: { acento: 'R' }, sello: 'BANDEJA 1' },
  tequila: { fam: 'neon', c: { neon: [255, 96, 176], neon2: [110, 255, 180] }, sello: 'BAR' },
  /* pósits numerados de los becarios */
  blas: { fam: 'posit', c: { nota: [252, 232, 120] }, num: '?' }, becario: { fam: 'posit', c: { nota: [255, 196, 120] }, num: '12' },
  becarioA: { fam: 'posit', c: { nota: [255, 206, 214] }, num: 'A' }, lina: { fam: 'posit', c: { nota: [255, 190, 214] }, num: '47' },
  linaI: { fam: 'posit', c: { nota: [196, 226, 255] }, num: '47' }, b48: { fam: 'posit', c: { nota: [214, 200, 250] }, num: '48' },
  /* porcelana */
  tetera: { fam: 'porcelana', c: { dibujo: [40, 84, 176] } }, aguada: { fam: 'porcelana', c: { dibujo: 'B' } },
  /* cocina y papelería de Almagre */
  teo: { fam: 'cocina', variante: 'comanda', c: { acento: [204, 52, 46] }, num: '4' },
  teoHot: { fam: 'cocina', variante: 'comanda', pal: 'teo', c: { acento: [236, 84, 30] }, num: '4', quemada: true },
  rosa: { fam: 'cocina', variante: 'kraft', c: { acento: 'B' } },
  clemencia: { fam: 'cocina', variante: 'receta', c: { acento: 'R' } },
  /* periódicos */
  cicero: { fam: 'periodico', variante: 'pliego', c: { acento: 'V' }, sello: 'EL PLIEGO' },
  titular: { fam: 'periodico', variante: 'tabloide', c: { acento: [214, 40, 44], oro: 'Y' }, sello: 'EXCLUSIVA' },
  portada: { fam: 'periodico', variante: 'revista', c: { acento: 'P', luz: 'L' }, sello: 'PORTADA' },
  /* realeza y latón de hotel */
  rey: { fam: 'terciopelo', c: { tela: 'P', oro: [240, 196, 84] } },
  botones: { fam: 'laton', variante: 'ascensor', c: { acento: 'R' }, sello: '99' }, paz: { fam: 'laton', variante: 'hotel', c: { acento: 'L' }, sello: 'MEDIALUNA' },
  grifo: { fam: 'laton', variante: 'grifo', c: { acento: 'B' } }, grifoOxido: { fam: 'laton', variante: 'grifo', c: { metal: [156, 100, 62], acento: [90, 120, 100] } },
  caudal: { fam: 'laton', variante: 'caja', c: { metal: [140, 152, 160], acento: 'V' }, sello: '1962' },
  fiel: { fam: 'laton', variante: 'balanza', c: { acento: 'R' } }, estatua: { fam: 'laton', variante: 'placa', pal: 'ramiro', c: { metal: [236, 188, 70], acento: [150, 100, 30] } },
  /* pizarras, velas, fantasmas, flan, postales, mimbre */
  valeria: { fam: 'pizarra', c: { acento: 'P' }, sello: 'MOLIENDA' },
  candela: { fam: 'cera', casa: 'brasa' }, lucio: { fam: 'cera', casa: 'cobalto' }, pabilo: { fam: 'cera', casa: 'verdin' }, ofelia: { fam: 'cera', casa: 'verdin' },
  cirila: { fam: 'cera', casa: 'consejo' }, apagador: { fam: 'cera', casa: 'apagador' }, vela: { fam: 'cera' },
  rosaura: { fam: 'fantasma', c: { acento: 'V' } }, evaristo: { fam: 'fantasma', c: { acento: 'R' } }, pituca: { fam: 'fantasma', c: { acento: 'R' } },
  fermin: { fam: 'gelatina' }, ferminCrema: { fam: 'gelatina', pal: 'fermin' },
  pipa: { fam: 'postal', c: { sello: 'B', acento: 'R' } }, gaviota: { fam: 'postal', c: { sello: 'G', acento: 'Y' } }, cangrejo: { fam: 'postal', c: { sello: 'R', acento: 'R' } },
  estrella: { fam: 'postal', c: { sello: 'O', acento: 'O' } }, tortuga: { fam: 'postal', c: { sello: 'S', acento: 'S' } }, perro: { fam: 'postal', c: { sello: 'C', acento: 'R' } },
  pazNina: { fam: 'postal', variante: 'sepia', c: { sello: 'L', acento: 'R' }, sello: '1962' },
  tito: { fam: 'mimbre', c: { acento: 'R' } }, titoOro: { fam: 'mimbre', pal: 'tito', c: { acento: [224, 180, 60] } },
  /* aparatos */
  lola: { fam: 'aparato', variante: 'radio', c: { caja: 'P' }, sello: '88.8' }, teletienda: { fam: 'aparato', variante: 'tele', c: { caja: 'M' } },
  clavija: { fam: 'aparato', variante: 'centralita', c: { caja: 'O' } }, linea: { fam: 'aparato', variante: 'centralita', c: { caja: [110, 80, 60] } },
  tarifa: { fam: 'aparato', variante: 'expendedora', c: { caja: 'G' }, sello: '1,00' },
  /* espejo de peluquería y herbario */
  nack: { fam: 'espejo', c: { acento: 'G' } }, rulo: { fam: 'espejo', c: { acento: 'P' } },
  hortensia: { fam: 'herbario', c: { acento: 'G' } }, brote: { fam: 'herbario', variante: 'maceta', c: { acento: 'G' } },
  /* el resto de Almagre: papel de acuarela con su color */
  mateo: { fam: 'papel', c: { acento: 'B' } }, ines: { fam: 'papel', c: { acento: 'W' } }, lucia: { fam: 'papel', c: { acento: 'C' } }, anselmo: { fam: 'papel', c: { acento: 'R' } },
  carmen: { fam: 'papel', c: { acento: 'P' } }, ivan: { fam: 'papel', c: { acento: 'L' } }, nora: { fam: 'papel', c: { acento: 'R' } },
  bruno: { fam: 'papel', c: { acento: 'R' } }, narr: { fam: 'papel', retrato: false, c: { acento: [120, 100, 80] } },
};
const BOCADILLO_FAMILIAS = {};
const BOCADILLO_TIMBRES = {};
/* el estilo de un personaje: el suyo, el de su base (ramiroSeco → ramiro, vela3 → vela) o el de por defecto */
function bocEstilo(id) {
  let S = BOCADILLOS[id], base = id;
  if (!S) { const m = /^([a-z]+?)(?:[A-Z].*|\d+)$/.exec(id || ''); if (m && BOCADILLOS[m[1]]) { base = m[1]; S = BOCADILLOS[base]; } }
  if (!S) S = BOCADILLOS.__defecto || { fam: 'papel' };
  if (!S._r) { S._r = { base, fam: BOCADILLO_FAMILIAS[S.fam] ? S.fam : 'papel' }; }
  return S;
}
/* prepara la lista como dlgPrep (los mismos tiempos y bleeps) y añade a cada bleep su timbre y la marca de fin de línea */
function bocPrep(D) {
  const BL = [];
  for (const d of D) {
    const S = bocEstilo(d.who), F = BOCADILLO_FAMILIAS[S._r.fam], B = dlgPrep([d]), tim = S.sonido !== undefined ? S.sonido : F && F.sonido;
    if (B.length) B[B.length - 1].fin = true;
    for (const b of B) { b.who = d.who; if (tim) b.timbre = tim; BL.push(b); }
  }
  return BL;
}
/* =====================================================================
   EL KIT: color, pintura en unidades de píxel, letra, animaciones (lo usan las familias)
   ===================================================================== */
const BOCADILLO_KIT = (() => {
  const css = c => typeof c === 'string' ? c : `rgb(${c[0] | 0},${c[1] | 0},${c[2] | 0})`;
  const cssa = (c, a) => `rgba(${c[0] | 0},${c[1] | 0},${c[2] | 0},${a})`;
  const mix = (a, b, k) => [a[0] + (b[0] - a[0]) * k, a[1] + (b[1] - a[1]) * k, a[2] + (b[2] - a[2]) * k];
  const osc = (c, k) => mix(c, [0, 0, 0], k), cla = (c, k) => mix(c, [255, 255, 255], k);
  const lum = c => { const f = v => { v /= 255; return v <= .03928 ? v / 12.92 : Math.pow((v + .055) / 1.055, 2.4); }; return .2126 * f(c[0]) + .7152 * f(c[1]) + .0722 * f(c[2]); };
  const contraste = (a, b) => { const x = lum(a), y = lum(b); return (Math.max(x, y) + .05) / (Math.min(x, y) + .05); };
  const hex = s => [parseInt(s.slice(1, 3), 16), parseInt(s.slice(3, 5), 16), parseInt(s.slice(5, 7), 16)];
  /* un color del estilo: letra de la paleta del personaje, rgb o #hex; si no hay, el de la familia */
  function col(S, id, k, def) {
    const v = S.c && S.c[k] !== undefined ? S.c[k] : def; if (v === undefined || v === null) return def;
    if (Array.isArray(v)) return v.slice(0, 3); if (typeof v === 'string' && v[0] === '#') return hex(v);
    const E = typeof ELENCO !== 'undefined' && (ELENCO[S.pal || id] || ELENCO[S._r.base]); const pc = E && E.pal && E.pal[v];
    return pc ? pc.slice(0, 3) : Array.isArray(def) ? def : [128, 128, 128];
  }
  /* ---- pintura en unidades (1 = un píxel de la fuente) ---- */
  const R = (u, x, y, w, h, c) => { u.fillStyle = css(c); u.fillRect(x, y, w, h); };
  const P = (u, x, y, c) => R(u, x, y, 1, 1, c);
  function caja(u, x, y, w, h, r, c) { u.fillStyle = css(c); for (let j = 0; j < h; j++) { let cut = 0; const dy = j < r ? r - j - .5 : j >= h - r ? j - (h - r) + .5 : -1; if (dy >= 0) cut = Math.round(r - Math.sqrt(Math.max(0, r * r - dy * dy))); if (w - 2 * cut > 0) u.fillRect(x + cut, y + j, w - 2 * cut, 1); } }
  function marco(u, x, y, w, h, r, g, c) { caja(u, x, y, w, h, r, c); u.save(); u.globalCompositeOperation = 'destination-out'; caja(u, x + g, y + g, w - 2 * g, h - 2 * g, Math.max(0, r - g), [0, 0, 0]); u.restore(); }
  function ovalo(u, cx, cy, rx, ry, c) { u.fillStyle = css(c); for (let j = -ry; j < ry; j++) { const yy = (j + .5) / ry, hw = Math.round(rx * Math.sqrt(Math.max(0, 1 - yy * yy))); if (hw > 0) u.fillRect(cx - hw, cy + j, 2 * hw, 1); } }
  const disco = (u, cx, cy, r, c) => ovalo(u, cx, cy, r, r, c);
  function anillo(u, cx, cy, rx, ry, g, c) { ovalo(u, cx, cy, rx, ry, c); u.save(); u.globalCompositeOperation = 'destination-out'; ovalo(u, cx, cy, rx - g, ry - g, [0, 0, 0]); u.restore(); }
  function linea(u, x0, y0, x1, y1, c) { x0 |= 0; y0 |= 0; x1 |= 0; y1 |= 0; u.fillStyle = css(c); const dx = Math.abs(x1 - x0), dy = -Math.abs(y1 - y0), sx = x0 < x1 ? 1 : -1, sy = y0 < y1 ? 1 : -1; let e = dx + dy; for (let n = 0; n < 4000; n++) { u.fillRect(x0, y0, 1, 1); if (x0 === x1 && y0 === y1) break; const e2 = 2 * e; if (e2 >= dy) { e += dy; x0 += sx; } if (e2 <= dx) { e += dx; y0 += sy; } } }
  function ruido(u, x, y, w, h, c, dens, seed = 0, a = 1) { u.fillStyle = cssa(c, a); for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) if (hsh(i * 1.37 + seed, j * .91 + seed * .3) < dens) u.fillRect(x + i, y + j, 1, 1); }
  /* tornillo de 3×3 con su ranura */
  function tornillo(u, x, y, c) { R(u, x, y, 3, 3, osc(c, .45)); R(u, x, y, 2, 2, cla(c, .3)); R(u, x + 1, y + 1, 1, 1, osc(c, .6)); P(u, x, y + 1, osc(c, .55)); }
  /* clip de papel (vertical, alto h) */
  function clip(u, x, y, h, c) { const o = osc(c, .35); R(u, x, y + 1, 1, h - 2, c); R(u, x + 4, y + 1, 1, h - 4, c); R(u, x + 1, y, 3, 1, c); R(u, x + 2, y + 2, 1, h - 6, o); R(u, x + 1, y + h - 1, 3, 1, c); R(u, x, y + h - 2, 1, 1, c); R(u, x + 4, y + h - 3, 1, 1, c); R(u, x + 1, y + h - 4, 1, 1, o); R(u, x + 3, y + h - 4, 1, 1, o); }
  /* cinta adhesiva translúcida */
  function cinta(u, x, y, w, h, c = [250, 246, 226], a = .7) { u.fillStyle = cssa(c, a); u.fillRect(x, y, w, h); u.fillStyle = cssa([255, 255, 255], .5); u.fillRect(x, y, w, 1); for (let j = 0; j < h; j++) { if (hsh(j, x) < .5) u.clearRect(x, y + j, 1, 1); if (hsh(j, x + w) < .5) u.clearRect(x + w - 1, y + j, 1, 1); } }
  /* textura: guarda el estado, pinta solo encima de lo ya pintado */
  const encima = (u, f) => { u.save(); u.globalCompositeOperation = 'source-atop'; f(); u.restore(); };
  /* ---- el alfa a pixel: duro (0 o 255) o suave (cuatro niveles) ---- */
  function pixela(c, modo) {
    const g = c.getContext('2d'), im = g.getImageData(0, 0, c.width, c.height), d = im.data;
    for (let k = 3; k < d.length; k += 4) d[k] = modo === 'suave' ? Math.round(d[k] / 64) * 64 > 255 ? 255 : Math.round(d[k] / 64) * 64 : d[k] >= 120 ? 255 : 0;
    g.putImageData(im, 0, 0);
  }
  function sombra(c, dx, dy, a, colr = [16, 10, 8]) { const s = mk(c.width, c.height), g = s.getContext('2d'); g.drawImage(c, 0, 0); g.globalCompositeOperation = 'source-in'; g.fillStyle = cssa(colr, a); g.fillRect(0, 0, s.width, s.height); const h = c.getContext('2d'); h.save(); h.globalCompositeOperation = 'destination-over'; h.drawImage(s, dx, dy); h.restore(); }
  /* ---- la letra: FONT5 teñida (la misma caché que pxText) ---- */
  function tinte(col) { const F = FONT5, k = typeof col === 'string' ? col : css(col); let tc = F.tint && F.tint[k]; if (!tc) { tc = mk(F.c.width, F.c.height); const tg = tc.getContext('2d'); tg.drawImage(F.c, 0, 0); tg.globalCompositeOperation = 'source-in'; tg.fillStyle = k; tg.fillRect(0, 0, tc.width, tc.height); F.tint = F.tint || {}; F.tint[k] = tc; } return tc; }
  const gidx = ch => FONT5.idx[ch] ?? FONT5.idx[ch.toLowerCase()] ?? FONT5.idx['?'];
  /* texto plano en px de dispositivo (para pestañas y sellos); adv = avance en píxeles de la fuente */
  function texto(g, s, x, y, p, colr, adv = 6) { const tc = tinte(colr); for (let i = 0; i < s.length; i++) { if (s[i] === ' ') continue; g.drawImage(tc, gidx(s[i]) * 6, 0, 5, 11, Math.round(x + i * adv * p), Math.round(y), 5 * p, 11 * p); } }
  const ancho = (s, adv = 6) => Math.max(0, s.length * adv - (adv - 5));
  /* parte en líneas por ancho medido (n letras caben); el inglés y el castellano se miden igual */
  function partir(s, n) { const w = s.split(' '), L = []; let cur = ''; for (const x of w) { if (!x) continue; if (cur && (cur + ' ' + x).length > n) { L.push(cur); cur = x; } else cur = cur ? cur + ' ' + x : x; while (cur.length > n) { L.push(cur.slice(0, n)); cur = cur.slice(n); } } if (cur) L.push(cur); return L; }
  /* ---- curvas ---- */
  const eoc = x => { x = clamp(x); return 1 - Math.pow(1 - x, 3); };
  const eob = x => { x = clamp(x); const c1 = 1.9, c3 = c1 + 1; return 1 + c3 * Math.pow(x - 1, 3) + c1 * Math.pow(x - 1, 2); };
  const ela = x => { x = clamp(x); return x === 0 || x === 1 ? x : Math.pow(2, -9 * x) * Math.sin((x * 7 - .75) * TAU / 3) + 1; };
  /* ---- entradas y salidas: e (0→1, entra), x (0→1, sale) → transformación en unidades ----
     Al llegar d.t (e ≈ 0,46) el bocadillo ya se lee; lo que queda es el rebote. */
  const ANIM = {
    desliza: (e, x) => ({ a: Math.min(clamp(e * 3), 1 - x), dy: (1 - eoc(e)) * 10 + x * 6 }),
    cae: (e, x) => ({ a: Math.min(clamp(e * 3), 1 - x), dy: -(1 - eob(e)) * 12, dx: -x * 16 }),
    sello: (e, x) => { const s = e < .42 ? lerp(1.22, .96, e / .42) : lerp(.96, 1, eoc((e - .42) / .58)); return { a: Math.min(clamp(e * 4), 1 - x), sx: s, sy: s, dy: -x * 5 }; },
    abre: (e, x) => ({ a: Math.min(clamp(e * 3), 1 - x), sx: Math.max(.05, lerp(.12, 1, eob(e)) - x * .8), px: 0 }),
    enciende: (e, x) => { const ui = e < .28 ? .05 : lerp(.05, 1, eoc((e - .28) / .3)), uo = x < .5 ? lerp(1, .05, x * 2) : .05; const fl = (e < .6 && Math.floor(e * 40) % 3 === 0) || (x > 0 && Math.floor(x * 30) % 2) ? .45 : 1; return { a: (x > .85 ? 0 : 1) * fl * clamp(e * 6), sx: e < .28 ? eoc(e / .28) : x > .5 ? lerp(1, 0, (x - .5) * 2) : 1, sy: Math.min(ui, uo) }; },
    aviva: (e, x) => ({ a: 1 - x, clipB: eoc(e * 1.3), gris: x }),
    pop: (e, x) => { const s = e < 1 ? lerp(.55, 1, ela(e)) : 1; return { a: Math.min(clamp(e * 4), 1 - x), sx: s * (1 - x * .25), sy: s * (1 - x * .25) }; },
    gira: (e, x) => ({ a: Math.min(clamp(e * 3), 1 - x), sx: Math.max(.04, eob(e) - x * .96) }),
    imprime: (e, x) => ({ a: 1 - x, clipT: eoc(e * 1.2), dy: -x * 4 }),
    sopla: (e, x) => ({ a: Math.min(clamp(e * 3), 1 - x), sy: lerp(.35, 1, eob(e)) + x * .25, py: 1, dy: -x * 12 }),
    niebla: (e, x) => ({ a: Math.min(eoc(e * 1.2), 1 - x), dx: -(1 - eoc(e)) * 14 + x * 14 }),
    pega: (e, x) => { const s = lerp(1.14, 1, eob(e)); return { a: Math.min(clamp(e * 5), 1 - x), sx: s, sy: s, dy: -x * 10 }; },
    crece: (e, x) => { const s = lerp(.86, 1, eoc(e)); return { a: Math.min(clamp(e * 3), 1 - x), sx: s, sy: s * (1 - x * .25), py: 1, dy: x * 6 }; },
    despliega: (e, x) => ({ a: Math.min(clamp(e * 4), 1 - x), sy: Math.max(.05, lerp(.1, 1, eob(e)) - x * .7) }),
    telon: (e, x) => ({ a: 1 - x * .5, clipT: Math.min(eoc(e * 1.25), 1 - x) }),
    boing: (e, x) => { const w = e < 1 ? Math.sin(e * PI * 3.2) * (1 - e) * .32 : 0, s0 = clamp(e * 3.5); return { a: Math.min(s0, 1 - x), sy: (1 + w) * lerp(.5, 1, s0) * (1 - x * .4), sx: (1 - w * .6) * lerp(.5, 1, s0) * (1 + x * .2), py: 1 }; },
    aparece: (e, x) => ({ a: Math.min(eoc(e), 1 - x), dy: (1 - eoc(e)) * 8 - x * 10 }),
  };
  /* ---- en cada cuadro, en unidades sobre el bocadillo (Z.x, Z.y = su esquina en px) ---- */
  const RZ = (Z, x, y, w, h, c, a) => { Z.g.fillStyle = a === undefined ? css(c) : cssa(c, a); Z.g.fillRect(Z.x + Math.round(x * Z.p), Z.y + Math.round(y * Z.p), Math.round(w * Z.p), Math.round(h * Z.p)); };
  /* una capa más del lienzo estático (lo que parpadea o respira entero): se pinta en unidades y se cachea igual */
  function capa(Z, fn, modo) {
    const M = BOCADILLO_M, cw = Z.wu + 2 * M.x, ch = Z.hu + M.t + M.b, u0 = mk(cw, ch), u = u0.getContext('2d'); u.translate(M.x, M.t); fn(u); u.setTransform(1, 0, 0, 1, 0, 0); pixela(u0, modo || 'duro');
    const c = mk(cw * Z.p, ch * Z.p), g = c.getContext('2d'); g.imageSmoothingEnabled = false; g.drawImage(u0, 0, 0, c.width, c.height); return c;
  }
  const capaZ = (Z, c, a = 1) => { if (a <= .01) return; const g = Z.g, ga = g.globalAlpha; g.globalAlpha = ga * a; g.drawImage(c, Z.x - BOCADILLO_M.x * Z.p, Z.y - BOCADILLO_M.t * Z.p); g.globalAlpha = ga; };
  return { css, cssa, mix, osc, cla, lum, contraste, hex, col, R, P, caja, marco, ovalo, disco, anillo, linea, ruido, tornillo, clip, cinta, encima, pixela, sombra, tinte, gidx, texto, ancho, partir, eoc, eob, ela, ANIM, RZ, capa, capaZ };
})();
/* =====================================================================
   LA COMPOSICIÓN
   Medidas en unidades (u = un píxel de la fuente = p px): el bocadillo mide wu × 50, como la caja de siempre.
   Retrato en un hueco de 36 × 36 a (7, 7); texto desde x = 49 (12 sin retrato), y = 7, tres líneas de 13.
   El lienzo cacheado lleva márgenes (M) para la pestaña, la sombra y lo que sobresale.
   ===================================================================== */
const BOCADILLO_M = { x: 8, t: 14, b: 8 };
/* el lienzo estático de un estilo (marco, textura, retrato vacío, pestaña): una vez por estilo, idioma y tamaño */
function bocLienzo(id, S, F, wu, p, conCara, lang) {
  const key = id + '|' + lang + '|' + wu + '|' + p + '|' + (conCara ? 1 : 0), C0 = BOCADILLO.cache.get(key); if (C0) return C0;
  const K = BOCADILLO_KIT, M = BOCADILLO_M, hu = 50, cw = wu + 2 * M.x, ch = hu + M.t + M.b;
  const C = F.colores(S, id, K), L = F.medidas ? F.medidas(S, wu, conCara) : {}, nombre = bocNombre(id, S, lang, F);
  const Z = { S, F, C, L, id, wu, hu, p, conCara, nombre, lang, tab: null };
  Z.slot = conCara ? (L.slot || { x: 7, y: 7, w: 36, h: 36 }) : null;
  Z.tx = L.tx ?? (conCara ? 49 : (L.tx0 ?? 12)); Z.ty = L.ty ?? 7; Z.tw = wu - Z.tx - (L.der ?? 9);
  const pt = Math.max(2, p - 1), tabW = Math.ceil((K.ancho(nombre) * pt) / p) + 2 * (L.tabPad ?? 4);
  Z.tab = nombre ? { x: L.tabX ?? 5, w: tabW, h: L.tabH ?? 10, y: -(L.tabSube ?? 7), pt } : null;
  const u0 = mk(cw, ch), u = u0.getContext('2d'); u.imageSmoothingEnabled = false; u.translate(M.x, M.t);
  F.pinta(u, Z, K);
  if (Z.slot && F.retrato) F.retrato(u, Z, K);
  if (Z.tab && F.pestana) F.pestana(u, Z, K);
  u.setTransform(1, 0, 0, 1, 0, 0);
  K.pixela(u0, F.alfa || 'duro');
  if (F.sombra !== false) K.sombra(u0, 1, 2, F.sombra ?? .32);
  const c = mk(cw * p, ch * p), g = c.getContext('2d'); g.imageSmoothingEnabled = false; g.drawImage(u0, 0, 0, cw * p, ch * p);
  /* lo fino, en px de dispositivo: el nombre de la pestaña y los rótulos pequeños */
  if (Z.tab) { const T = Z.tab, nx = (M.x + T.x) * p + Math.round((T.w * p - K.ancho(nombre) * pt) / 2), ny = (M.t + T.y) * p + Math.round((T.h * p - 9 * pt) / 2) - pt; K.texto(g, nombre, nx, ny, pt, C.tabTinta || C.tinta); }
  if (F.rotulos) { g.save(); g.translate(M.x * p, M.t * p); F.rotulos(g, Z, K, pt); g.restore(); }
  const out = { c, Z }; if (BOCADILLO.cache.size > 80) BOCADILLO.cache.delete(BOCADILLO.cache.keys().next().value);
  BOCADILLO.cache.set(key, out); return out;
}
function bocNombre(id, S, lang, F) {
  if (S.nombre === false) return '';
  const N = BOCADILLO_NOMBRES[id] || BOCADILLO_NOMBRES[S._r.base]; let s = N ? (N[lang] || N.es) : (typeof ELENCO !== 'undefined' && ELENCO[id] ? ELENCO[id].nombre : id || '');
  s = s.replace(/[«»]/g, ''); if (F.mayus) s = s.toUpperCase(); return s;
}
/* une líneas seguidas del mismo personaje: el bocadillo se queda y solo cambia el texto */
function bocEnlaza(D) {
  if (D._bocN === D.length) return; D._bocN = D.length;
  for (let i = 0; i < D.length; i++) { const d = D[i], n = D[i + 1]; d._bn = !!(n && n.who === d.who && n.t - d.end < .8 && n.face !== false === (d.face !== false)); if (n) n._bp = d._bn; }
  if (D.length) D[0]._bp = false;
}
function bocDraw(D, t, o = {}) {
  if (typeof VERT !== 'undefined' && VERT) VERT.D = D;
  bocEnlaza(D);
  let i = -1; for (let k = 0; k < D.length; k++) { const q = D[k]; if (t >= q.t - .12 && t < (q._bn ? D[k + 1].t - .12 : q.end + .15)) { i = k; break; } }
  if (i < 0) return; const d = D[i]; if (!d.rev) return;
  const t0 = BOCADILLO.stats ? performance.now() : 0;
  const K = BOCADILLO_KIT, S = bocEstilo(d.who), F = BOCADILLO_FAMILIAS[S._r.fam], lang = o.lang || BOCADILLO.lang || 'es';
  const vt = portrait(), p = Math.max(2, Math.round(vt ? Math.min(H / 240, W / 200) : H / 240));
  const wu = Math.floor(Math.min(W - 2 * Math.round(W * .05), 205 * p) / p), hu = 50, bw = wu * p, bh = hu * p;
  const conCara = d.face !== false && S.retrato !== false && F.sinRetrato !== true && typeof ELENCO !== 'undefined' && !!ELENCO[d.who];
  const { c, Z: L } = bocLienzo(d.who, S, F, wu, p, conCara, lang), M = BOCADILLO_M;
  const low = o.anchor ? o.anchor(d) > H * .5 : false;
  const bx = Math.round((W - bw) / 2), by = vt ? Math.round(H * .1) : low ? Math.round(H * .045) + 8 * p : Math.round(H - bh - H * .045);
  /* entrada (de d.t − 0,12 a d.t + 0,14) y salida (de end a end + 0,15); entre líneas enlazadas, ni una ni otra */
  const e = d._bp ? 1 : clamp((t - (d.t - .12)) / .26), x = d._bn ? 0 : clamp((t - d.end) / .15);
  const A = (K.ANIM[S.entrada || F.entrada] || K.ANIM.desliza)(e, x);
  const Z = { g: ctx, S, F, C: L.C, L, d, D, t, p, wu, hu, x: bx, y: by, e, xo: x, low, vt, k: { dx: 0, dy: 0, sx: 1, sy: 1 } };
  const g = ctx; g.save(); g.setTransform(1, 0, 0, 1, 0, 0); g.imageSmoothingEnabled = false;
  const V = F.mueve ? F.mueve(Z, K) : null;   /* reposo que mueve todo el bocadillo (flotar, temblar) */
  const sx = (A.sx ?? 1) * (V && V.sx || 1), sy = (A.sy ?? 1) * (V && V.sy || 1), dx = ((A.dx || 0) + (V && V.dx || 0)) * p, dy = ((A.dy || 0) + (V && V.dy || 0)) * p;
  const pxv = bx + (A.px !== undefined ? A.px * bw : bw / 2), pyv = by + (A.py !== undefined ? A.py * bh : bh / 2);
  g.setTransform(sx, 0, 0, sy, Math.round(pxv - pxv * sx + dx), Math.round(pyv - pyv * sy + dy));
  g.globalAlpha = clamp(A.a ?? 1);
  if (A.clipT !== undefined || A.clipB !== undefined) { g.beginPath(); if (A.clipT !== undefined) g.rect(bx - M.x * p, by - M.t * p, bw + 2 * M.x * p, (bh + M.t * p) * clamp(A.clipT) + 1); else { const hh = (bh + (M.t + M.b) * p) * clamp(A.clipB); g.rect(bx - M.x * p, by + bh + M.b * p - hh, bw + 2 * M.x * p, hh); } g.clip(); }
  if (F.vivoMarco) F.vivoMarco(Z, K, c); else g.drawImage(c, bx - M.x * p, by - M.t * p);
  if (F.vivoBajo) F.vivoBajo(Z, K);
  /* el retrato, enmarcado a su manera */
  if (conCara && L.slot) {
    const f = elencoFace(d.who, d.face || {}), s = L.slot, k = Math.max(1, Math.min(Math.round(p * 1.7), Math.floor(Math.min(s.w * p / f.width, s.h * p / f.height))));
    const fx = bx + Math.round((s.x + s.w / 2) * p - f.width * k / 2), fy = by + Math.round((s.y + s.h / 2) * p - f.height * k / 2) + (F.caraDy ? F.caraDy(Z) * p : 0);
    if (F.caraClip) { g.save(); g.beginPath(); F.caraClip(Z, g); g.clip(); }
    if (F.caraFondo) F.caraFondo(Z, K, f, fx, fy, k);
    g.drawImage(f, fx, fy, f.width * k, f.height * k);
    if (F.caraClip) g.restore();
    if (F.caraEncima) F.caraEncima(Z, K, f, fx, fy, k);
  } else if (F.icono) F.icono(Z, K);
  /* el texto: tres líneas como la caja de siempre; si es más largo, sube */
  const adv = L.L.adv || 6, n = Math.max(4, Math.floor((L.tw + adv - 5) / adv));
  let W0 = d._bocW; if (!W0 || W0.n !== n || W0.s !== d.txt) { const lines = K.partir(d.txt, n), off = []; let q = 0; for (const l of lines) { off.push(q); q += l.length + 1; } W0 = d._bocW = { n, s: d.txt, lines, off }; }
  const shown = d.rev.filter(r => t - d.t >= r).length, Mo = MOODS[d.mood || 'normal'] || MOODS.normal;
  const parts = []; let left = shown; for (const l of W0.lines) { if (left <= 0) break; parts.push(l.slice(0, left)); left -= l.length + 1; }
  const first = Math.max(0, parts.length - 3), shake = Mo.shake && shown < d.txt.length + 8 ? Math.floor(t * 14) : 0;
  const fadeTxt = d._bn && t > d.end ? 1 - clamp((t - d.end) / .15) : 1;
  Z.tinta = o.col ? (typeof o.col === 'string' && o.col[0] === '#' ? K.hex(o.col) : o.col) : L.C.tinta; Z.shown = shown; Z.parts = parts; Z.first = first; Z.lines = W0;
  if (fadeTxt > 0) {
    const ga = g.globalAlpha; g.globalAlpha = ga * fadeTxt;
    const efx = BOCADILLO_EFECTOS[S.letra || F.letra] || BOCADILLO_EFECTOS.sube, tx0 = bx + L.tx * p, ty0 = by + L.ty * p, lh = (L.L.lh || 13) * p;
    if (efx.linea0) efx.linea0(Z, K);
    for (let li = first; li < parts.length; li++) {
      const s = parts[li], y = ty0 + (li - first) * lh, o0 = W0.off[li], ldx = efx.lineaDx ? efx.lineaDx(Z, li) : 0;
      for (let j = 0; j < s.length; j++) {
        const ch = s[j]; if (ch === ' ') continue;
        const gi = o0 + j, age = (t - d.t) - (d.rev[gi] ?? 0); let ddx = 0, ddy = 0;
        if (shake) { ddx = Math.round((hsh(j, shake) - .5) * 1.4) * p; ddy = Math.round((hsh(j + 9, shake) - .5) * 1.4) * p; }
        efx.letra(Z, K, K.gidx(ch), tx0 + j * adv * p + ddx + ldx, y + ddy, age, gi, li);
      }
    }
    if (first > 0) { const m = L.C.marca || Z.tinta; g.fillStyle = K.css(m); g.fillRect(bx + (wu - 6) * p, ty0 + p, p, p); g.fillRect(bx + (wu - 7) * p, ty0 + 2 * p, 3 * p, p); }
    if (efx.fin) efx.fin(Z, K);
    g.globalAlpha = ga;
  }
  if (F.vivoAlto) F.vivoAlto(Z, K);
  g.restore(); T0();
  if (BOCADILLO.stats) BOCADILLO.stats.push(performance.now() - t0);
}
/* =====================================================================
   EFECTOS DE LETRA: cómo aparece cada letra (age = segundos desde que le toca). Todos acaban en la letra quieta
   y en su color de tinta, así se lee siempre igual; lo que cambia es el instante de llegar (y algún adorno).
   ===================================================================== */
const BOCADILLO_EFECTOS = (() => {
  const K = BOCADILLO_KIT;
  const G = (Z, n, x, y, colr, a) => { const g = Z.g, p = Z.p; if (a !== undefined) { const ga = g.globalAlpha; g.globalAlpha = ga * a; g.drawImage(K.tinte(colr), n * 6, 0, 5, 11, Math.round(x), Math.round(y), 5 * p, 11 * p); g.globalAlpha = ga; } else g.drawImage(K.tinte(colr), n * 6, 0, 5, 11, Math.round(x), Math.round(y), 5 * p, 11 * p); };
  const hot = (Z, k, def) => Z.C[k] || def;
  const cursor = (Z, on) => { if (!on || !Z.parts.length) return; const li = Z.parts.length - 1, s = Z.parts[li], p = Z.p, L = Z.L, x = Z.x + (L.tx + s.length * (L.L.adv || 6)) * p, y = Z.y + (L.ty + (li - Z.first) * (L.L.lh || 13) + 2) * p; Z.g.fillStyle = K.css(Z.tinta); Z.g.fillRect(x, y + 6 * p, 4 * p, p); };
  return {
    /* por defecto: la letra sube una unidad al llegar */
    sube: { letra(Z, K, n, x, y, age) { G(Z, n, x, y + (age < .07 ? -Z.p : 0), Z.tinta); } },
    /* máquina de escribir: golpe (sube y entra con doble impresión) y carro con guion que parpadea */
    tecla: { letra(Z, K, n, x, y, age, gi) { const p = Z.p, j = hsh(gi, 3) < .18 ? 1 : 0; if (age < .05) { G(Z, n, x, y - p, Z.tinta); G(Z, n, x + 1, y - p, Z.tinta); } else G(Z, n, x, y + j, age < .16 ? hot(Z, 'tintaNueva', Z.tinta) : Z.tinta); },
      fin(Z) { cursor(Z, Z.shown < Z.d.txt.length || Math.floor(Z.t * 2.4) % 2 === 0); } },
    /* escáner: la letra nace en la luz verde del cristal y se queda en tóner */
    escaner: { letra(Z, K, n, x, y, age) { if (age < .08) { Z.g.fillStyle = 'rgba(170,255,200,.55)'; Z.g.fillRect(x - Z.p, y + Z.p, 7 * Z.p, 9 * Z.p); G(Z, n, x, y, [40, 120, 70]); } else G(Z, n, x, y, Z.tinta); } },
    /* pluma: tinta mojada (azul negra con brillo) que se seca */
    pluma: { letra(Z, K, n, x, y, age) { const w = hot(Z, 'humeda', [30, 40, 110]); G(Z, n, x, y, age < .18 ? w : age < .45 ? K.mix(w, Z.tinta, .55) : Z.tinta); } },
    /* censura: la palabra va tachada con una barra negra hasta que se completa */
    censura: { letra(Z, K, n, x, y, age, gi) { const s = Z.d.txt; let e = gi; while (e < s.length && s[e] !== ' ') e++; if (Z.shown < e && Z.shown < s.length) { Z.g.fillStyle = K.css(hot(Z, 'barra', [20, 16, 14])); Z.g.fillRect(x - Z.p, y + 2 * Z.p, 6 * Z.p, 8 * Z.p); } else G(Z, n, x, y, Z.tinta); } },
    /* matriz de LED: la recién llegada, más blanca; los puntos los hace la rejilla del marco */
    matriz: { letra(Z, K, n, x, y, age) { G(Z, n, x, y, age < .1 ? K.cla(Z.tinta, .7) : Z.tinta); } },
    /* ascua: llega amarilla, se pone naranja y se enfría a crema */
    ascua: { letra(Z, K, n, x, y, age) { G(Z, n, x, y, age < .1 ? [255, 236, 120] : age < .32 ? [255, 150, 60] : Z.tinta); } },
    /* burbujea: sube desde abajo, como una burbuja */
    burbujea: { letra(Z, K, n, x, y, age) { const k = clamp(age / .22); G(Z, n, x, y + Math.round((1 - K.eoc(k)) * 3) * Z.p, Z.tinta, .35 + .65 * k); } },
    /* doble impresión: otra copia, en el color de la bandeja 2, que se mueve de registro */
    doble: { letra(Z, K, n, x, y, age, gi) { const p = Z.p, t = Z.t, ox = Math.round(.6 + .6 * Math.sin(t * 1.3 + gi * .05)) * p, oy = Math.round(.5 + .5 * Math.sin(t * .9 + 1)) * p, nueva = age < .12 ? 2 * p : 0; G(Z, n, x + ox + nueva, y + oy, hot(Z, 'fantasma', [236, 120, 140]), .75); G(Z, n, x, y, Z.tinta); } },
    /* aire caliente: la línea ondula un píxel y la letra llega derritiéndose */
    onda: { lineaDx(Z, li) { return Math.round(Math.sin(Z.t * 7 + li * 1.7) * 1.2); }, letra(Z, K, n, x, y, age, gi) { G(Z, n, x, y + Math.round(Math.sin(Z.t * 6 + gi * .6) * 1.1) + (age < .08 ? Z.p : 0), Z.tinta); } },
    /* bruma: la letra sale de la niebla */
    disipa: { letra(Z, K, n, x, y, age) { G(Z, n, x, y, Z.tinta, .15 + .85 * K.eoc(age / .3)); } },
    /* neón: halo de su color y la letra se enciende con un parpadeo */
    neon: { letra(Z, K, n, x, y, age, gi) { const p = Z.p, on = age > .14 || Math.floor(age * 60) % 2 === 0, gl = hot(Z, 'halo', [255, 90, 170]); if (!on) { G(Z, n, x, y, gl, .3); return; } G(Z, n, x - p, y, gl, .5); G(Z, n, x + p, y, gl, .5); G(Z, n, x, y - p, gl, .35); G(Z, n, x, y + p, gl, .35); G(Z, n, x, y, Z.tinta); } },
    /* rotulador: a mano, cada letra un poco fuera de la línea; salta al llegar */
    rotulador: { letra(Z, K, n, x, y, age, gi) { const h = hsh(gi, 11), j = h < .3 ? -1 : h > .72 ? 1 : 0; G(Z, n, x, y + j * Math.max(1, Math.round(Z.p / 2)) + (age < .06 ? -Z.p : 0), Z.tinta); } },
    /* esmalte: la letra brilla azul claro al llegar */
    esmalte: { letra(Z, K, n, x, y, age) { G(Z, n, x, y, age < .12 ? K.cla(Z.tinta, .55) : Z.tinta); if (age > .12 && age < .2) { Z.g.fillStyle = 'rgba(255,255,255,.9)'; Z.g.fillRect(x + 3 * Z.p, y + 2 * Z.p, Z.p, Z.p); } } },
    /* papel térmico: aparece gris claro y se oscurece */
    termica: { letra(Z, K, n, x, y, age) { G(Z, n, x, y, age < .08 ? K.cla(Z.tinta, .7) : age < .22 ? K.cla(Z.tinta, .35) : Z.tinta); } },
    /* harina: al llegar suelta tres motas blancas */
    harina: { letra(Z, K, n, x, y, age, gi) { G(Z, n, x, y, Z.tinta); if (age < .35) { const p = Z.p, k = age / .35; Z.g.fillStyle = `rgba(255,252,240,${.9 * (1 - k)})`; for (let m = 0; m < 3; m++) { const a = hsh(gi, m) * TAU, r = (2 + 4 * k) * p; Z.g.fillRect(Math.round(x + 2 * p + Math.cos(a) * r), Math.round(y + 5 * p + Math.sin(a) * r - k * 3 * p), p, p); } } } },
    /* imprenta: el tipo de plomo cae en negativo y se imprime */
    imprenta: { letra(Z, K, n, x, y, age) { if (age < .07) { Z.g.fillStyle = K.css(Z.tinta); Z.g.fillRect(x - Z.p, y + Z.p, 7 * Z.p, 10 * Z.p); G(Z, n, x, y, Z.C.papel); } else G(Z, n, x, y, Z.tinta); } },
    /* oro: un destello recorre las letras; la nueva llega blanca */
    destello: { letra(Z, K, n, x, y, age, gi) { const s = Z.d.txt.length + 14, f = Math.floor(Z.t * 11) % s; G(Z, n, x, y, age < .1 || gi === f ? [255, 252, 230] : Z.tinta); if (gi === f) { Z.g.fillStyle = '#fff'; Z.g.fillRect(x + 5 * Z.p, y + Z.p, Z.p, Z.p); } } },
    /* grabado: primero el bisel de luz, luego el surco */
    grabado: { letra(Z, K, n, x, y, age) { G(Z, n, x, y + Z.p, hot(Z, 'luz', [255, 236, 170])); if (age >= .06) G(Z, n, x, y, Z.tinta); } },
    /* tiza: llega a medio trazar; la textura la pone una capa de polvo encima */
    tiza: { letra(Z, K, n, x, y, age) { G(Z, n, x, y, Z.tinta, age < .08 ? .5 : 1); }, fin(Z) { const P = BOCADILLO_FAMILIAS.pizarra; if (P && P.polvoTexto) P.polvoTexto(Z); } },
    /* cera: la letra gotea un poco al llegar */
    gotea: { letra(Z, K, n, x, y, age, gi) { G(Z, n, x, y, Z.tinta); if (age < .4 && hsh(gi, 5) < .55) { const p = Z.p; Z.g.fillStyle = K.css(Z.C.cera || Z.tinta); Z.g.fillRect(x + (1 + Math.floor(hsh(gi, 2) * 3)) * p, y + (9 + Math.floor(age * 8)) * p, p, p); } } },
    /* eco: un fantasma de la letra, arriba a la derecha, que va y viene */
    eco: { letra(Z, K, n, x, y, age, gi) { const p = Z.p; G(Z, n, x + p, y - p - (Math.sin(Z.t * 2 + gi * .3) > .3 ? p : 0), hot(Z, 'eco', [150, 170, 230]), .45); G(Z, n, x, y, Z.tinta, clamp(age / .2) * .7 + .3); } },
    /* gelatina: la letra tiembla al llegar y se calma */
    tiembla: { letra(Z, K, n, x, y, age, gi) { const k = Math.max(0, 1 - age / .5); G(Z, n, x + Math.round(Math.sin(Z.t * 28 + gi) * 2 * k), y + Math.round(Math.cos(Z.t * 23 + gi) * 1.5 * k), Z.tinta); } },
    /* pluma de postal: el plumín va delante, una gota que parpadea */
    trazo: { letra(Z, K, n, x, y, age) { G(Z, n, x, y, Z.tinta, age < .06 ? .6 : 1); }, fin(Z) { if (Z.shown < Z.d.txt.length && Z.parts.length) { const li = Z.parts.length - 1, s = Z.parts[li], p = Z.p, L = Z.L; Z.g.fillStyle = K.css(Z.tinta); Z.g.fillRect(Z.x + (L.tx + s.length * 6) * p, Z.y + (L.ty + (li - Z.first) * 13 + 8) * p, p, p); } } },
    /* salta: la letra brinca al cesto */
    salta: { letra(Z, K, n, x, y, age) { G(Z, n, x, y - (age < .12 ? Math.round(Math.sin(age / .12 * PI) * 2) * Z.p : 0), Z.tinta); } },
    /* señal: estática en la recién llegada y, de vez en cuando, una línea que se corre */
    senal: { lineaDx(Z, li) { return hsh(Math.floor(Z.t * 9), li * 7) > .94 ? Z.p * 2 : 0; }, letra(Z, K, n, x, y, age, gi) { G(Z, n, x, y, Z.tinta); if (age < .12) { const p = Z.p; Z.g.fillStyle = K.css(Z.C.estatica || [255, 255, 255]); for (let m = 0; m < 4; m++) Z.g.fillRect(x + Math.floor(hsh(gi * 3 + m, Math.floor(Z.t * 30)) * 5) * p, y + (2 + Math.floor(hsh(m, gi + Math.floor(Z.t * 30)) * 8)) * p, p, p); } } },
    /* espejo: la letra llega del revés y se da la vuelta */
    espejo: { letra(Z, K, n, x, y, age) { if (age < .08) { const g = Z.g, p = Z.p; g.save(); g.translate(Math.round(x) + 5 * p, 0); g.scale(-1, 1); g.drawImage(K.tinte(Z.tinta), n * 6, 0, 5, 11, 0, Math.round(y), 5 * p, 11 * p); g.restore(); } else G(Z, n, x, y, Z.tinta); } },
    /* brota: la letra crece desde el suelo de la línea */
    brota: { letra(Z, K, n, x, y, age) { if (age < .14) { const r = Math.max(1, Math.ceil(11 * age / .14)), p = Z.p; Z.g.drawImage(K.tinte(Z.tinta), n * 6, 11 - r, 5, r, Math.round(x), Math.round(y + (11 - r) * p), 5 * p, r * p); } else G(Z, n, x, y, Z.tinta); } },
  };
})();
/* =====================================================================
   SONIDO: el timbre propio de cada estilo, encima del bleep (que sigue saliendo de ELENCO[id].voz y del ánimo).
   bleep() se envuelve una vez: si el bleep trae b.timbre, suena también su timbre. Las películas viejas no traen ninguno.
   ===================================================================== */
{
  const T = BOCADILLO_TIMBRES, V = () => AU.bV, h = b => hsh(b.t * 13.7, b.f * .01);
  T.tecla = (at, b) => { noiseHit(at, .018, { type: 'highpass', f: 3400, vol: .05, dest: V() }); tone(1500, at, .012, .012, 'square', null, V()); if (b.fin) { tone(2637, at + .14, .55, .03, 'sine', null, V()); tone(3951, at + .14, .35, .012, 'sine', null, V()); } };
  T.tic = (at, b) => { if (h(b) < .5) noiseHit(at, .008, { type: 'bandpass', f: 5200, q: 6, vol: .05, dest: V() }); };
  T.escaner = (at, b) => tone(b.f * 2, at, b.dur, b.vol * .14, 'triangle', b.f * 2.03, V());
  T.grapa = (at, b) => { if (b.fin) { noiseHit(at + .16, .05, { type: 'bandpass', f: 900, q: 1.5, vol: .1, dest: V() }); noiseHit(at + .2, .02, { type: 'highpass', f: 3000, vol: .06, dest: V() }); } };
  T.clic = (at, b) => tone(2200, at, .006, .016, 'square', null, V());
  T.chispa = (at, b) => { if (h(b) < .45) noiseHit(at + h(b) * .03, .012, { type: 'highpass', f: 2600 + h(b) * 3000, vol: .045, dest: V() }); };
  T.burbuja = (at, b) => { if (h(b) < .4) { const f = 500 + h(b) * 500; tone(f, at, .05, .018, 'sine', f * 2.2, V()); } };
  T.cristal = (at, b) => { if (h(b) < .3) tone(3200 + h(b) * 900, at, .12, .012, 'sine', null, V()); };
  T.doble = (at, b) => bocBleepH(at + .032, { ...b, vol: b.vol * .35 });
  T.soplo = (at, b) => noiseHit(at, b.dur * 1.4, { type: 'bandpass', f: 1400, q: .8, vol: .022, dest: V(), atk: .01 });
  T.bruma = (at, b) => { if (b.fin) tone(110, at + .1, .7, .05, 'sawtooth', 98, V(), .12); };
  T.zumbido = (at, b) => tone(120, at, b.dur, .01, 'sawtooth', null, V());
  T.papel = (at, b) => { if (h(b) < .35) noiseHit(at, .03, { type: 'bandpass', f: 2600, q: 1.4, vol: .022, dest: V() }); };
  T.tintineo = (at, b) => { if (h(b) < .22 || b.fin) tone(2400 + h(b) * 300, at, .18, .014, 'sine', null, V()); };
  T.campana = (at, b) => { if (b.fin) { tone(1760, at + .12, .9, .04, 'sine', null, V()); tone(2640, at + .12, .6, .016, 'sine', null, V()); } };
  T.cascabel = (at, b) => { if (b.fin) [2093, 2637, 3136, 4186].forEach((f, i) => tone(f, at + .1 + i * .06, .3, .014, 'sine', null, V())); };
  T.metal = (at, b) => { if (h(b) < .3) tone(1900 + h(b) * 400, at, .09, .01, 'triangle', null, V()); if (b.fin) tone(1320, at + .1, .7, .03, 'sine', null, V()); };
  T.tiza = (at, b) => { if (h(b) < .5) noiseHit(at, .025, { type: 'bandpass', f: 3600, q: 3, vol: .02, dest: V() }); };
  T.eco = (at, b) => bocBleepH(at + .11, { ...b, vol: b.vol * .3, f: b.f * 1.005 });
  T.boing = (at, b) => { if (b.fin) tone(260, at + .1, .3, .04, 'sine', 520, V()); };
  T.estatica = (at, b) => noiseHit(at, b.dur, { type: 'bandpass', f: 4200, q: .7, vol: .01, dest: V() });
  T.moneda = (at, b) => { if (b.fin) { tone(3520, at + .12, .25, .02, 'sine', null, V()); tone(4690, at + .16, .3, .014, 'sine', null, V()); } };
  T.tijera = (at, b) => { if (b.fin) { noiseHit(at + .1, .015, { type: 'highpass', f: 4500, vol: .06, dest: V() }); noiseHit(at + .18, .015, { type: 'highpass', f: 4000, vol: .06, dest: V() }); } };
  T.hoja = (at, b) => { if (h(b) < .3) noiseHit(at, .05, { type: 'highpass', f: 5000, vol: .012, dest: V() }); };
  T.mimbre = (at, b) => { if (h(b) < .3) noiseHit(at, .02, { type: 'bandpass', f: 1800, q: 3, vol: .025, dest: V() }); };
}
const bocBleepH = bleep;
bleep = function (at, b) { bocBleepH(at, b); if (b && b.timbre) { const f = BOCADILLO_TIMBRES[b.timbre]; if (f) try { f(at, b); } catch (e) { } } };
