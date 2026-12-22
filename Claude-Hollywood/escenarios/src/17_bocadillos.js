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
  becarioA: { fam: 'posit', c: { nota: [198, 238, 206] }, num: 'A' }, lina: { fam: 'posit', c: { nota: [255, 190, 214] }, num: '47' },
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
  grifo: { fam: 'azulejo', c: { acento: 'B' } }, grifoOxido: { fam: 'azulejo', pal: 'grifo', c: { acento: [150, 96, 60] } },
  caudal: { fam: 'laton', variante: 'caja', c: { metal: [140, 152, 160], acento: 'V' }, sello: '1962' },
  fiel: { fam: 'timbrado', variante: 'juzgado', c: { acento: 'Y', sello: 'R' }, sello: 'JUZGADO' }, estatua: { fam: 'laton', variante: 'placa', pal: 'ramiro', c: { metal: [236, 188, 70], acento: [150, 100, 30] } },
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
  try { bocPrecalienta(D); } catch (e) { }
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
  /* un aro (marco o anillo) se pinta aparte y se pega: recortar con destination-out en el lienzo agujerearía lo de debajo */
  function marco(u, x, y, w, h, r, g, c) { const tw = Math.ceil(x + w + 2), th = Math.ceil(y + h + 2), ox = Math.min(0, Math.floor(x)) - 1, oy = Math.min(0, Math.floor(y)) - 1, t = mk(tw - ox + 2, th - oy + 2), q = t.getContext('2d'); q.translate(-ox, -oy); caja(q, x, y, w, h, r, c); q.globalCompositeOperation = 'destination-out'; caja(q, x + g, y + g, w - 2 * g, h - 2 * g, Math.max(0, r - g), [0, 0, 0]); u.drawImage(t, ox, oy); }
  function ovalo(u, cx, cy, rx, ry, c) { u.fillStyle = css(c); for (let j = -ry; j < ry; j++) { const yy = (j + .5) / ry, hw = Math.round(rx * Math.sqrt(Math.max(0, 1 - yy * yy))); if (hw > 0) u.fillRect(cx - hw, cy + j, 2 * hw, 1); } }
  const disco = (u, cx, cy, r, c) => ovalo(u, cx, cy, r, r, c);
  function anillo(u, cx, cy, rx, ry, g, c) { const ox = Math.floor(cx - rx) - 2, oy = Math.floor(cy - ry) - 2, t = mk(Math.ceil(2 * rx) + 5, Math.ceil(2 * ry) + 5), q = t.getContext('2d'); q.translate(-ox, -oy); ovalo(q, cx, cy, rx, ry, c); q.globalCompositeOperation = 'destination-out'; ovalo(q, cx, cy, rx - g, ry - g, [0, 0, 0]); u.drawImage(t, ox, oy); }
  /* media elipse (la de arriba), para lo que asoma por encima del borde */
  function semi(u, cx, cy, rx, ry, c) { u.fillStyle = css(c); for (let j = -ry; j < 0; j++) { const yy = (j + .5) / ry, hw = Math.round(rx * Math.sqrt(Math.max(0, 1 - yy * yy))); if (hw > 0) u.fillRect(cx - hw, cy + j, 2 * hw, 1); } }
  /* la tinta se oscurece (o aclara) hasta leerse sobre su fondo: contraste WCAG ≥ min */
  function legible(tinta, fondo, min = 7) { let c = tinta.slice(), n = 0; const claro = lum(fondo) < .3; while (contraste(c, fondo) < min && n++ < 24) c = claro ? cla(c, .12) : osc(c, .12); return c; }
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
    aviva: (e, x) => ({ a: 1 - x, clipB: eoc(e * 1.3) }),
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
  return { css, cssa, mix, osc, cla, lum, contraste, hex, col, R, P, caja, marco, semi, legible, ovalo, disco, anillo, linea, ruido, tornillo, clip, cinta, encima, pixela, sombra, tinte, gidx, texto, ancho, partir, eoc, eob, ela, ANIM, RZ, capa, capaZ };
})();
/* =====================================================================
   LA COMPOSICIÓN
   Medidas en unidades (u = un píxel de la fuente = p px): el bocadillo mide wu × 50, como la caja de siempre.
   Retrato en un hueco de 36 × 36 a (7, 7); texto desde x = 49 (12 sin retrato), y = 7, tres líneas de 13.
   El lienzo cacheado lleva márgenes (M) para la pestaña, la sombra y lo que sobresale.
   ===================================================================== */
const BOCADILLO_M = { x: 8, t: 14, b: 8 };
/* el lienzo estático de un estilo (marco, textura, retrato vacío, pestaña): una vez por estilo, idioma y tamaño */
function bocLienzo(id, S, F, wu, p, conCara, lang, nom) {
  const key = id + '|' + lang + '|' + wu + '|' + p + '|' + (conCara ? 1 : 0) + (nom ? '|' + nom : ''), C0 = BOCADILLO.cache.get(key); if (C0) return C0;
  const K = BOCADILLO_KIT, M = BOCADILLO_M, hu = 50, cw = wu + 2 * M.x, ch = hu + M.t + M.b;
  const C = F.colores(S, id, K), L = F.medidas ? F.medidas(S, wu, conCara) : {}, nombre = nom !== undefined && nom !== null ? (F.mayus ? String(nom).toUpperCase() : String(nom)) : bocNombre(id, S, lang, F);
  C.fondo = C.fondo || C.papel || C.pantalla || C.carbon || C.chapa || C.pared || C.nota || C.loza || C.tela || C.pizarra || C.ecto || C.flan || C.carton || C.pano || C.panel || C.espejo || C.hielo || C.vidrio || C.carpeta || C.metal;
  if (C.fondo) C.tinta = K.legible(C.tinta, C.fondo, F.contraste || 7);
  const Z = { S, F, C, L, id, wu, hu, p, conCara, nombre, lang, tab: null };
  Z.slot = conCara ? (L.slot || { x: 7, y: 7, w: 36, h: 36 }) : null;
  Z.tx = L.tx ?? (conCara ? 49 : (L.tx0 ?? 12)); Z.ty = L.ty ?? 7; Z.tw = wu - Z.tx - (L.der ?? 9);
  const pt = Math.max(2, p - 1), tabW = Math.ceil((K.ancho(nombre) * pt) / p) + 2 * (L.tabPad ?? 4);
  Z.tab = nombre ? { x: L.tabX ?? 5, w: tabW, h: L.tabH ?? 10, y: -(L.tabSube ?? 7), pt } : null;
  const u0 = mk(cw, ch), u = u0.getContext('2d'); u.imageSmoothingEnabled = false; u.translate(M.x, M.t);
  F.pinta(u, Z, K);
  if (F.capas) Z.capas = Object.assign(Z.capas || {}, F.capas(Z, K));
  if (Z.slot && F.retrato) F.retrato(u, Z, K);
  if (Z.tab && F.pestana) F.pestana(u, Z, K);
  u.setTransform(1, 0, 0, 1, 0, 0);
  K.pixela(u0, F.alfa || 'duro');
  if (F.sombra !== false) K.sombra(u0, 1, 2, F.sombra ?? .32);
  const c = mk(cw * p, ch * p), g = c.getContext('2d'); g.imageSmoothingEnabled = false; g.drawImage(u0, 0, 0, cw * p, ch * p);
  /* lo fino, en px de dispositivo: el nombre de la pestaña y los rótulos pequeños */
  if (Z.tab) { const T = Z.tab, nx = (M.x + T.x) * p + Math.round((T.w * p - K.ancho(nombre) * pt) / 2), ny = (M.t + T.y) * p + Math.round((T.h * p - 9 * pt) / 2) - pt; K.texto(g, nombre, nx, ny, pt, C.tabTinta || C.tinta); }
  if (F.rotulos) { g.save(); g.translate(M.x * p, M.t * p); F.rotulos(g, Z, K, pt); g.restore(); }
  const out = { c, Z }; if (BOCADILLO.cache.size > 40) BOCADILLO.cache.delete(BOCADILLO.cache.keys().next().value);
  BOCADILLO.cache.set(key, out); return out;
}
/* el retrato del bocadillo: elencoFace sin los márgenes vacíos; si es un cuerpo entero mucho más alto que ancho
   (un archivador, un alcalde con chistera), se queda con la parte de arriba, donde está la cara. Una vez por cara. */
function bocCara(id, o) {
  const f = elencoFace(id, o); if (f._boc) return f._boc;
  const w = f.width, h = f.height, d = f.getContext('2d').getImageData(0, 0, w, h).data; let x0 = w, y0 = h, x1 = -1, y1 = -1;
  for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) if (d[(y * w + x) * 4 + 3] > 0) { if (x < x0) x0 = x; if (x > x1) x1 = x; if (y < y0) y0 = y; if (y > y1) y1 = y; }
  if (x1 < 0) return f._boc = f;
  let bw = x1 - x0 + 1, bh = y1 - y0 + 1; const E = ELENCO[id]; if (!(E && E.faceRect) && bh > bw * 1.3) bh = Math.round(bw * 1.15);
  const c = mk(bw, bh); c.getContext('2d').drawImage(f, x0, y0, bw, bh, 0, 0, bw, bh); return f._boc = c;
}
function bocNombre(id, S, lang, F) {
  if (S.nombre === false) return '';
  const m = /^([a-z]+?)(?:[A-Z].*|\d+)$/.exec(id || ''), N = BOCADILLO_NOMBRES[id] || BOCADILLO_NOMBRES[S._r.base] || (m && BOCADILLO_NOMBRES[m[1]]) || BOCADILLO_NOMBRES[S.pal]; let s = N ? (N[lang] || N.es) : (typeof ELENCO !== 'undefined' && ELENCO[id] ? ELENCO[id].nombre : id || '');
  s = s.replace(/[«»]/g, ''); if (F.mayus) s = s.toUpperCase(); return s;
}
/* el tamaño de la letra (p, px por píxel de la fuente) y el ancho del bocadillo en unidades: como la caja de siempre;
   en vertical (móvil) la letra se mide por el ancho */
function bocMedida() { const vt = portrait(), p = Math.max(2, Math.round(vt ? Math.min(H / 240, W / 200) : H / 240)); return { vt, p, wu: Math.floor(Math.min(W - 2 * Math.round(W * .05), 205 * p) / p) }; }
const bocConCara = (d, S, F) => d.face !== false && S.retrato !== false && F.sinRetrato !== true && typeof ELENCO !== 'undefined' && !!ELENCO[d.who];
/* deja hechos los lienzos y los retratos de toda la lista, para que la primera aparición de cada uno no cueste un cuadro */
function bocPrecalienta(D, lang) {
  if (!(W > 0 && H > 0)) return; const { p, wu } = bocMedida(), L = lang || BOCADILLO.lang || 'es', hecho = new Set();
  for (const d of D) { const S = bocEstilo(d.who), F = BOCADILLO_FAMILIAS[S._r.fam], cc = bocConCara(d, S, F), nom = d.nombre && typeof d.nombre === 'object' ? (d.nombre[d.lang || L] ?? d.nombre.es) : d.nombre, k = d.who + '|' + cc + '|' + (d.lang || L) + '|' + nom;
    if (!hecho.has(k)) { hecho.add(k); bocLienzo(d.who, S, F, wu, p, cc, d.lang || L, nom); }
    if (cc) bocCara(d.who, d.face || {}); }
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
  const K = BOCADILLO_KIT, S = bocEstilo(d.who), F = BOCADILLO_FAMILIAS[S._r.fam], lang = o.lang || d.lang || BOCADILLO.lang || 'es';
  const { vt, p, wu } = bocMedida(), hu = 50, bw = wu * p, bh = hu * p, conCara = bocConCara(d, S, F);
  const nom = d.nombre && typeof d.nombre === 'object' ? (d.nombre[lang] ?? d.nombre.es) : d.nombre;
  const { c, Z: L } = bocLienzo(d.who, S, F, wu, p, conCara, lang, nom), M = BOCADILLO_M;
  const low = o.anchor ? o.anchor(d) > H * .5 : false;
  const bx = Math.round((W - bw) / 2), by = vt ? Math.round(H * .1) : low ? Math.round(H * .045) + 8 * p : Math.round(H - bh - H * .045);
  /* entrada (de d.t − 0,12 a d.t + 0,14) y salida (de end a end + 0,15); entre líneas enlazadas, ni una ni otra */
  const e = d._bp ? 1 : clamp((t - (d.t - .12)) / .26), x = d._bn ? 0 : clamp((t - d.end) / .15);
  const A = (K.ANIM[S.entrada || F.entrada] || K.ANIM.desliza)(e, x);
  const Z = { g: ctx, S, F, C: L.C, L, d, D, t, p, wu, hu, x: bx, y: by, e, xo: x, low, vt };
  const g = ctx; g.save(); g.setTransform(1, 0, 0, 1, 0, 0); g.imageSmoothingEnabled = false;
  try {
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
    const f = bocCara(d.who, d.face || {}), s = L.slot, k = Math.max(1, Math.min(Math.round(p * 1.7), Math.floor(Math.min(s.w * p / f.width, s.h * p / f.height))));
    const fx = bx + Math.round((s.x + s.w / 2) * p - f.width * k / 2), fy = by + Math.round((s.y + s.h / 2) * p - f.height * k / 2);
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
  } catch (er) { if (!BOCADILLO.aviso) { BOCADILLO.aviso = 1; console.warn('bocDraw', d.who, er); } }
  finally { g.restore(); T0(); }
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
    neon: { letra(Z, K, n, x, y, age, gi) { const p = Z.p, on = age > .14 || Math.floor(age * 60) % 2 === 0, gl = hot(Z, 'halo', [255, 90, 170]); if (!on) { G(Z, n, x, y, gl, .3); return; } G(Z, n, x - p, y, gl, .3); G(Z, n, x + p, y, gl, .3); G(Z, n, x, y + p, gl, .22); G(Z, n, x, y, Z.tinta); } },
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
  T.gota = (at, b) => { if (h(b) < .3 || b.fin) tone(1300 + h(b) * 500, at, .07, .02, 'sine', 600, V()); };
  T.mimbre = (at, b) => { if (h(b) < .3) noiseHit(at, .02, { type: 'bandpass', f: 1800, q: 3, vol: .025, dest: V() }); };
}
const bocBleepH = bleep;
bleep = function (at, b) { bocBleepH(at, b); if (b && b.timbre) { const f = BOCADILLO_TIMBRES[b.timbre]; if (f) try { f(at, b); } catch (e) { } } };
/* =====================================================================
   LAS FAMILIAS DE MATERIAL
   Cada una: colores(S, id, K) → C (papel, tinta…); medidas → L (hueco del retrato, pestaña…); pinta (el marco, una vez);
   retrato (el marco del retrato, una vez); pestana; rotulos (texto fino, una vez); y en cada cuadro vivoBajo / vivoAlto /
   vivoMarco / mueve (el reposo, función de t), caraClip / caraFondo / caraEncima (el retrato). entrada, letra y sonido por nombre.
   ===================================================================== */
{
  const F = BOCADILLO_FAMILIAS, K = BOCADILLO_KIT, E = BOCADILLO_EFECTOS, { R, P, caja, marco, ovalo, disco, anillo, linea, ruido, encima, mix, osc, cla, css, cssa, RZ, capa, capaZ } = K;
  const G = (Z, n, x, y, colr, a) => { const g = Z.g, p = Z.p, ga = g.globalAlpha; if (a !== undefined) g.globalAlpha = ga * a; g.drawImage(K.tinte(colr), n * 6, 0, 5, 11, Math.round(x), Math.round(y), 5 * p, 11 * p); g.globalAlpha = ga; };
  /* letra clara u oscura, la que más contraste dé sobre el fondo */
  const sobre = (fondo, a = [250, 246, 236], b = [30, 26, 24]) => K.contraste(a, fondo) >= K.contraste(b, fondo) ? a : b;
  const tabSimple = (u, Z, fondo, borde, r = 1) => { const T = Z.tab; caja(u, T.x, T.y, T.w, T.h, r, borde); caja(u, T.x + 1, T.y + 1, T.w - 2, T.h - 2, Math.max(0, r - 1), fondo); };
  const hueco = (Z, g) => { const s = Z.L.slot, p = Z.p; g.rect(Z.x + s.x * p, Z.y + s.y * p, s.w * p, s.h * p); };
  const elipse = (Z, g, dr = 0) => { const s = Z.L.slot, p = Z.p; g.ellipse(Z.x + (s.x + s.w / 2) * p, Z.y + (s.y + s.h / 2) * p, (s.w / 2 + dr) * p, (s.h / 2 + dr) * p, 0, 0, TAU); };
  E.vaho = { letra(Z, K, n, x, y, age) { if (age < .16) { G(Z, n, x, y + Z.p, Z.tinta, .35); G(Z, n, x, y, Z.tinta, .55 * age / .16 + .2); } else G(Z, n, x, y, Z.tinta); } };
  E.congela = { letra(Z, K, n, x, y, age) { G(Z, n, x, y, age < .14 ? [190, 226, 250] : Z.tinta); if (age > .05 && age < .3) { const p = Z.p, a = 1 - (age - .05) / .25; Z.g.fillStyle = `rgba(255,255,255,${a})`; Z.g.fillRect(x + 5 * p, y + p, p, 3 * p); Z.g.fillRect(x + 4 * p, y + 2 * p, 3 * p, p); } } };

  /* ---------- PAPEL (por defecto): tarjeta de acuarela con una franja de su color ---------- */
  F.papel = { entrada: 'desliza', letra: 'sube', sonido: null,
    colores(S, id, K) { const acento = K.col(S, id, 'acento', [150, 110, 80]); return { papel: [246, 238, 222], tinta: [44, 36, 30], acento, borde: [92, 72, 58], tabTinta: sobre(acento) }; },
    pinta(u, Z) { const { wu: w, hu: h, C } = Z; caja(u, 0, 0, w, h, 3, C.borde); caja(u, 1, 1, w - 2, h - 2, 2, C.papel); encima(u, () => { ruido(u, 0, 0, w, h, [150, 120, 80], .05, 3, .35); ruido(u, 2, 2, 30, h - 4, C.acento, .04, 8, .3); R(u, 1, 4, 2, h - 8, C.acento); R(u, 1, 4, 1, h - 8, cla(C.acento, .3)); }); },
    retrato(u, Z) { const s = Z.slot; R(u, s.x - 1, s.y - 1, s.w + 2, s.h + 2, Z.C.borde); R(u, s.x, s.y, s.w, s.h, mix(Z.C.acento, Z.C.papel, .78)); },
    pestana(u, Z) { tabSimple(u, Z, Z.C.acento, osc(Z.C.acento, .45), 2); },
    vivoAlto(Z) { const k = (Z.t * .35) % 1, y = 4 + k * (Z.hu - 10); RZ(Z, 1, y, 2, 2, [255, 255, 255], .45 * Math.sin(k * PI)); } };

  /* ---------- FICHA de detective: cartulina rayada, foto de archivo con clip, etiqueta mecanografiada y sello ---------- */
  F.ficha = { entrada: 'cae', letra: 'tecla', sonido: 'tecla', mayus: true,
    colores(S, id, K) { const gala = S.variante === 'gala', papel = K.col(S, id, 'papel', gala ? [36, 36, 44] : [247, 241, 224]);
      return { papel, gala, linea: K.col(S, id, 'linea', gala ? [70, 72, 90] : [170, 198, 222]), rojo: gala ? K.col(S, id, 'acento', [200, 40, 50]) : [212, 78, 74], acento: K.col(S, id, 'acento', [44, 118, 76]),
        tinta: gala ? [240, 238, 230] : [34, 38, 72], tintaNueva: gala ? [255, 255, 255] : [8, 10, 34], tabTinta: [34, 38, 72], marca: gala ? [200, 40, 50] : [212, 78, 74] }; },
    medidas: () => ({ slot: { x: 6, y: 8, w: 36, h: 34 }, tx: 50, tabX: 48, tabSube: 6 }),
    pinta(u, Z) { const { wu: w, hu: h, C, S } = Z;
      R(u, 0, 0, w, h, osc(C.papel, .2)); R(u, 1, 1, w - 2, h - 2, C.papel);
      encima(u, () => { ruido(u, 0, 0, w, h, C.gala ? [255, 255, 255] : [140, 120, 90], .05, 11, .18); for (const y of [17, 30, 43]) R(u, 2, y, w - 4, 1, C.linea); R(u, 2, 4, w - 4, 1, C.rojo); R(u, 45, 1, 1, h - 2, mix(C.rojo, C.papel, .35)); if (S.cinturon) R(u, 1, h - 4, w - 2, 2, C.acento); });
      /* la esquina doblada abajo a la derecha */
      for (let j = 0; j < 7; j++) { u.clearRect(w - 7 + j + 1, h - 1 - j, 7 - j, 1); R(u, w - 7, h - 7 + j, j + 1, 1, osc(C.papel, .1 + j * .015)); } linea(u, w - 7, h - 1, w - 1, h - 7, osc(C.papel, .35));
      if (S.pelusa) for (let k = 0; k < 140; k++) { const a = hsh(k, 2), side = k % 4, x = side < 2 ? Math.floor(a * w) : side === 2 ? -1 - Math.floor(hsh(k, 5) * 2) : w + Math.floor(hsh(k, 5) * 2), y = side === 0 ? -1 - Math.floor(hsh(k, 5) * 2) : side === 1 ? h + Math.floor(hsh(k, 5) * 2) : Math.floor(a * h); P(u, x, y, C.papel); }
      /* el sello de goma, medio fuera del borde de arriba */
      const sw = Math.max(18, Math.ceil(K.ancho(S.sello || '') * Math.max(2, Z.p - 1) / Z.p) + 6); Z.sello = { x: w - sw - 6, y: -4, w: sw, h: 9 };
      if (Z.tab && Z.tab.x + Z.tab.w + 2 > Z.sello.x) Z.sello = null;
      if (S.sello && Z.sello) { const s = Z.sello; marco(u, s.x, s.y, s.w, s.h, 1, 1, C.rojo); for (let k = 0; k < 18; k++) u.clearRect(s.x + Math.floor(hsh(k, 7) * s.w), s.y + (k % 2 ? 0 : s.h - 1), 1, 1); } },
    retrato(u, Z) { const s = Z.slot, C = Z.C; R(u, s.x - 2, s.y - 2, s.w + 4, s.h + 6, [250, 250, 244]); R(u, s.x - 2, s.y + s.h + 3, s.w + 4, 1, [214, 210, 200]); R(u, s.x, s.y, s.w, s.h, C.gala ? [70, 74, 86] : [188, 198, 204]);
      for (let y = s.y + 4; y < s.y + s.h; y += 6) R(u, s.x, y, s.w, 1, C.gala ? [86, 90, 104] : [170, 180, 188]); R(u, s.x, s.y + s.h - 6, s.w, 6, C.gala ? [56, 58, 68] : [168, 178, 186]);
      K.clip(u, s.x + 5, s.y - 7, 15, [150, 158, 168]); },
    pestana(u, Z) { const T = Z.tab; R(u, T.x, T.y + 1, T.w, T.h - 1, [214, 212, 204]); R(u, T.x, T.y, T.w, T.h - 1, [252, 252, 246]); R(u, T.x, T.y, T.w, 1, [255, 255, 255]); },
    rotulos(g, Z, K, pt) { const s = Z.sello; if (!s || !Z.S.sello) return; const p = Z.p, txt = Z.S.sello, x = s.x * p + Math.round((s.w * p - K.ancho(txt) * pt) / 2), y = s.y * p + Math.round((s.h * p - 9 * pt) / 2) - pt; K.texto(g, txt, x, y, pt, Z.C.rojo); } };

  /* ---------- PLÁSTICO: la tarjeta plastificada de la Copia, con holograma y un brillo que pasa ---------- */
  F.plastico = { entrada: 'gira', letra: 'escaner', sonido: 'escaner', alfa: 'suave', mayus: true,
    colores(S, id, K) { const a = K.col(S, id, 'acento', [120, 124, 132]); return { funda: [226, 232, 238], carton: [210, 212, 216], tinta: [26, 28, 32], acento: a, tabTinta: [244, 244, 246] }; },
    medidas: () => ({ slot: { x: 7, y: 8, w: 34, h: 34 }, tabX: 7 }),
    pinta(u, Z) { const { wu: w, hu: h, C } = Z; u.fillStyle = cssa(C.funda, .55); caja(u, 0, 0, w, h, 6, cssa(C.funda, .55)); caja(u, 3, 3, w - 6, h - 6, 3, C.carton);
      encima(u, () => { ruido(u, 3, 3, 44, h - 6, [90, 92, 98], .07, 4, .35); ruido(u, 47, 3, w - 50, h - 6, [90, 92, 98], .025, 5, .3); for (let k = 0; k < 5; k++) R(u, 3, 6 + Math.floor(hsh(k, 9) * (h - 12)), w - 6, 1, cssa([150, 152, 158], .5)); R(u, 3, 3, w - 6, 1, cla(C.carton, .3)); });
      for (let x = w - 30; x < w - 8; x++) if (hsh(x, 3) < .6) R(u, x, h - 6, 1, 2, [40, 40, 44]);
      caja(u, 0, 0, w, 2, 2, cssa([255, 255, 255], .5)); },
    retrato(u, Z) { const s = Z.slot; caja(u, s.x - 1, s.y - 1, s.w + 2, s.h + 2, 3, [150, 152, 158]); caja(u, s.x, s.y, s.w, s.h, 2, [232, 234, 236]); },
    pestana(u, Z) { tabSimple(u, Z, Z.C.acento, osc(Z.C.acento, .4), 2); },
    caraEncima(Z) { const s = Z.L.slot, t = Z.t; for (let j = 0; j < 7; j++) for (let i = 0; i < 7; i++) { const hh = ((i + j) * .12 + t * .4) % 1, c = hh < .33 ? [255, 160, 200] : hh < .66 ? [150, 230, 255] : [220, 255, 160]; RZ(Z, s.x + s.w - 8 + i, s.y + s.h - 8 + j, 1, 1, c, .55); } },
    vivoAlto(Z) { const per = 3.4, k = (Z.t % per) / .9; if (k > 1) return; const w = Z.wu, h = Z.hu, x0 = -10 + k * (w + 30); for (let j = 3; j < h - 3; j++) { const x = Math.max(3, x0 - j * .45), x1 = Math.min(w - 3, x0 - j * .45 + 7); if (x1 > x) RZ(Z, Math.round(x), j, Math.round(x1 - x), 1, [255, 255, 255], .28); } } };

  /* ---------- LED: la pantalla fría de Rejilla; sin retrato, con su altavoz ---------- */
  F.led = { entrada: 'enciende', letra: 'matriz', sonido: 'clic', sinRetrato: true, mayus: true,
    colores(S, id, K) { const led = K.col(S, id, 'led', [150, 226, 255]); return { carcasa: [34, 38, 44], pantalla: [8, 12, 15], led, tinta: led, apagado: mix([8, 12, 15], led, .1), tabTinta: [196, 204, 214], marca: led }; },
    medidas: () => ({ tx0: 30, tabX: 6 }),
    pinta(u, Z) { const { wu: w, hu: h, C } = Z; caja(u, 0, 0, w, h, 2, osc(C.carcasa, .4)); caja(u, 1, 1, w - 2, h - 2, 1, C.carcasa); R(u, 1, 1, w - 2, 1, cla(C.carcasa, .18)); R(u, 4, 4, w - 8, h - 8, C.pantalla);
      for (const [x, y] of [[1, 1], [w - 4, 1], [1, h - 4], [w - 4, h - 4]]) K.tornillo(u, x, y, [120, 126, 136]);
      for (let y = 5; y < h - 5; y++) for (let x = 5; x < w - 5; x++) if ((x + y) % 2 === 0) P(u, x, y, C.apagado); },
    pestana(u, Z) { tabSimple(u, Z, [54, 58, 66], [20, 22, 26], 1); },
    capas(Z) { const p = Z.p, w = Z.wu, h = Z.hu, M = BOCADILLO_M, c = mk((w + 2 * M.x) * p, (h + M.t + M.b) * p), g = c.getContext('2d'); g.fillStyle = 'rgba(0,0,0,.55)'; const x0 = (M.x + 4) * p, y0 = (M.t + 4) * p, x1 = (M.x + w - 4) * p, y1 = (M.t + h - 4) * p; for (let x = x0; x < x1; x += p) g.fillRect(x, y0, 1, y1 - y0); for (let y = y0; y < y1; y += p) g.fillRect(x0, y, x1 - x0, 1); return { rejilla: c }; },
    icono(Z) { const C = Z.C, t = Z.t, on = Z.shown < Z.d.txt.length ? Math.floor(t * 6) % 2 : 0; const A = ['....XX', '...XXX', 'XXXXXX', 'XXXXXX', 'XXXXXX', 'XXXXXX', '...XXX', '....XX'];
      A.forEach((r, j) => [...r].forEach((c, i) => { if (c === 'X') RZ(Z, 9 + i, 16 + j, 1, 1, C.led); }));
      for (let k = 0; k < 3; k++) if (k <= on + 1) { RZ(Z, 17 + k * 2, 17 - k, 1, 6 + 2 * k, C.led, k <= on ? 1 : .3); } },
    vivoAlto(Z) { const C = Z.C, t = Z.t, h = Z.hu, w = Z.wu, y = 4 + ((t * 9) % (h - 8)); RZ(Z, 4, y, w - 8, 2, C.led, .07); capaZ(Z, Z.L.capas.rejilla, 1);
      if (hsh(Math.floor(t * 12), 3) < .05) RZ(Z, 4, 4, w - 8, h - 8, [0, 0, 0], .35); } };

  /* ---------- TIMBRADO: papel oficial con guilloché, retrato en camafeo y el sello que cuelga (el de Severino es un reloj) ---------- */
  F.timbrado = { entrada: 'sello', letra: 'pluma', sonido: 'papel',
    colores(S, id, K) { const ac = K.col(S, id, 'acento', [190, 150, 70]), papel = [249, 243, 226]; return { papel, acento: ac, guil: mix(ac, papel, .45), tinta: [52, 36, 28], humeda: [26, 34, 96], sello: K.col(S, id, 'sello', osc(ac, .2)), banda: K.col(S, id, 'banda', ac), tabTinta: sobre(ac) }; },
    medidas: () => ({ slot: { x: 7, y: 7, w: 34, h: 36 }, tabX: 50, tabSube: 6 }),
    pinta(u, Z) { const { wu: w, hu: h, C, S } = Z; R(u, 0, 0, w, h, osc(C.papel, .16)); R(u, 1, 1, w - 2, h - 2, C.papel);
      encima(u, () => { ruido(u, 0, 0, w, h, [170, 140, 90], .04, 21, .25);
        for (let x = 2; x < w - 2; x++) { for (const yb of [3, h - 4]) { P(u, x, yb + Math.round(Math.sin(x * .7)), C.guil); P(u, x, yb + Math.round(Math.cos(x * .7)), mix(C.guil, C.papel, .4)); } }
        for (let y = 2; y < h - 2; y++) for (const xb of [3, w - 4]) { P(u, xb + Math.round(Math.sin(y * .7)), y, C.guil); P(u, xb + Math.round(Math.cos(y * .7)), y, mix(C.guil, C.papel, .4)); }
        if (S.variante === 'bando') { R(u, 1, 1, w - 2, 1, C.acento); R(u, 1, 2, w - 2, 1, C.banda); R(u, 1, h - 2, w - 2, 1, C.acento); }
        anillo(u, w - 46, 25, 15, 15, 2, mix(C.papel, C.guil, .22)); anillo(u, w - 46, 25, 11, 11, 1, mix(C.papel, C.guil, .18)); });
      /* el sello, colgado del borde de abajo, con sus cintas */
      const cx = w - 13, cy = h + 1; R(u, cx - 4, cy, 3, 8, osc(C.sello, .1)); R(u, cx + 1, cy, 3, 7, C.sello); disco(u, cx, cy, 7, osc(C.sello, .25)); disco(u, cx, cy, 6, C.sello); anillo(u, cx, cy, 5, 5, 1, cla(C.sello, .35));
      for (let k = 0; k < 12; k++) { const a = k / 12 * TAU; P(u, Math.round(cx + Math.cos(a) * 6.4 - .5), Math.round(cy + Math.sin(a) * 6.4 - .5), osc(C.sello, .4)); }
      Z.reloj = { cx, cy }; },
    retrato(u, Z) { const s = Z.slot, C = Z.C, cx = s.x + s.w / 2, cy = s.y + s.h / 2; anillo(u, cx, cy, s.w / 2 + 2, s.h / 2 + 2, 2, osc(C.acento, .25)); anillo(u, cx, cy, s.w / 2 - .5, s.h / 2 - .5, 1, C.guil); ovalo(u, cx, cy, s.w / 2 - 1, s.h / 2 - 1, mix(C.papel, C.guil, .25)); },
    pestana(u, Z) { const T = Z.tab, C = Z.C; R(u, T.x + 2, T.y, T.w - 4, T.h, C.acento); R(u, T.x + 2, T.y + T.h - 1, T.w - 4, 1, osc(C.acento, .3)); for (let j = 0; j < T.h; j++) { const k = Math.abs(j - T.h / 2 + .5) < 1.5 ? 0 : 1; R(u, T.x + k, T.y + j, 2 - k, 1, osc(C.acento, .2)); R(u, T.x + T.w - 2, T.y + j, 2 - k, 1, osc(C.acento, .2)); } },
    caraClip(Z, g) { elipse(Z, g, -1); },
    vivoAlto(Z) { const R0 = Z.L.reloj, C = Z.C, t = Z.t; if (!R0) return;
      if (Z.S.reloj) { RZ(Z, R0.cx - 4, R0.cy - 4, 8, 8, [252, 246, 228]); for (const [a, l] of [[Math.floor(t) * TAU / 60 - PI / 2, 3.6], [t * TAU / 3600 - PI / 2, 2.4]]) for (let r = 0; r <= l; r += .5) RZ(Z, Math.round(R0.cx - .5 + Math.cos(a) * r), Math.round(R0.cy - .5 + Math.sin(a) * r), 1, 1, [40, 30, 24]); RZ(Z, R0.cx - 1, R0.cy - 1, 1, 1, C.sello); }
      else if (Z.S.variante === 'juzgado') { const a = Math.sin(t * 1.3) * .2; for (let i = -4; i <= 4; i++) RZ(Z, R0.cx + i, Math.round(R0.cy - 2 + i * a), 1, 1, [252, 240, 210]); for (const q of [-1, 1]) RZ(Z, R0.cx + q * 4 - 1, Math.round(R0.cy - 1 + q * 4 * a) + 1, 3, 1, [252, 240, 210]); RZ(Z, R0.cx, R0.cy - 3, 1, 5, [252, 240, 210]); }
      else { const k = Math.round(Math.sin(t * 2.2)); RZ(Z, R0.cx - 5 + k, R0.cy + 6, 3, 2, C.sello); RZ(Z, R0.cx + 2 - k, R0.cy + 6, 3, 2, osc(C.sello, .1)); RZ(Z, R0.cx - 2, R0.cy - 3, 4, 1, C.banda); RZ(Z, R0.cx - 2, R0.cy - 4, 1, 1, C.banda); RZ(Z, R0.cx + 1, R0.cy - 4, 1, 1, C.banda); RZ(Z, R0.cx - 1, R0.cy - 5, 2, 1, C.banda); } } };

  /* ---------- CARPETA de archivo de Sinergia: pestaña, hoja que asoma, sello CONFIDENCIAL y la palabra tachada ---------- */
  F.carpeta = { entrada: 'abre', letra: 'censura', sonido: 'grapa', mayus: true,
    colores(S, id, K) { const c = K.col(S, id, 'carpeta', [214, 200, 170]), neg = S.variante === 'negra'; return { carpeta: c, tinta: neg ? [236, 230, 218] : [42, 30, 22], acento: K.col(S, id, 'acento', [180, 40, 40]), barra: neg ? [10, 10, 12] : [24, 18, 14], tabTinta: neg ? [236, 230, 218] : [42, 30, 22], marca: K.col(S, id, 'acento', [180, 40, 40]) }; },
    medidas: () => ({ slot: { x: 7, y: 8, w: 34, h: 34 }, tabX: 4, tabSube: 8, tabH: 11 }),
    pinta(u, Z) { const { wu: w, hu: h, C, S, tab: T } = Z, c = C.carpeta, o = osc(c, .25);
      R(u, w - 64, -5, 54, 8, [250, 250, 244]); R(u, w - 64, -5, 54, 1, [255, 255, 255]); for (let x = w - 60; x < w - 14; x += 4) R(u, x, -3, 2, 1, [180, 180, 186]);
      if (T) { caja(u, T.x, T.y, T.w, T.h + 3, 2, o); caja(u, T.x + 1, T.y + 1, T.w - 2, T.h + 2, 1, cla(c, .08)); }
      caja(u, 0, 0, w, h, 2, o); caja(u, 1, 1, w - 2, h - 2, 1, c); if (T) R(u, T.x + 1, 0, T.w - 2, 2, cla(c, .08));
      encima(u, () => { ruido(u, 0, 0, w, h, osc(c, .4), .05, 31, .3); R(u, 1, h - 4, w - 2, 3, osc(c, .1)); R(u, 1, h - 4, w - 2, 1, osc(c, .2)); });
      if (S.variante === 'triturada') { for (let x = 0; x < w; x += 3) { const l = 2 + Math.floor(hsh(x, 4) * 6); u.clearRect(x + 2, h - 3, 1, 3); R(u, x, h, 2, l, x % 2 ? c : osc(c, .12)); } }
      const sw = Math.ceil(K.ancho(S.sello || '') * Math.max(2, Z.p - 1) / Z.p) + 6; Z.sello = { x: w - sw - 8, y: -4, w: sw, h: 9 }; if (S.sello) { const s = Z.sello; marco(u, s.x, s.y, s.w, s.h, 0, 1, C.acento); marco(u, s.x + 1, s.y + 1, s.w - 2, s.h - 2, 0, 1, cssa(C.acento, .35)); } },
    retrato(u, Z) { const s = Z.slot, C = Z.C, neg = Z.S.variante === 'negra'; R(u, s.x, s.y, s.w, s.h, neg ? [92, 90, 98] : [204, 202, 196]); for (const [x, y, dx, dy] of [[s.x - 1, s.y - 1, 1, 1], [s.x + s.w, s.y - 1, -1, 1], [s.x - 1, s.y + s.h, 1, -1], [s.x + s.w, s.y + s.h, -1, -1]]) for (let j = 0; j < 5; j++) for (let i = 0; i < 5 - j; i++) P(u, x + i * dx, y + j * dy, [24, 20, 18]); },
    rotulos(g, Z, K, pt) { const s = Z.sello; if (!s || !Z.S.sello) return; const p = Z.p, txt = Z.S.sello; K.texto(g, txt, s.x * p + Math.round((s.w * p - K.ancho(txt) * pt) / 2), s.y * p + Math.round((s.h * p - 9 * pt) / 2) - pt, pt, Z.C.acento); },
    vivoAlto(Z) { const t = Z.t, w = Z.wu, h = Z.hu; for (let k = 0; k < 5; k++) { const ph = (t * .05 + hsh(k, 1)) % 1, x = 2 + ((hsh(k, 2) * w + ph * 30) % (w - 4)), y = 2 + ((hsh(k, 3) * h + Math.sin(t * .7 + k) * 3 + ph * 8) % (h - 4)); RZ(Z, Math.round(x), Math.round(y), 1, 1, [255, 250, 230], .5 * Math.sin(ph * PI)); } } };

  /* ---------- BRASA: plancha de carbón con borde de ascuas que respira y chispas (el Octavo) ---------- */
  F.brasa = { entrada: 'aviva', letra: 'ascua', sonido: 'chispa', sombra: .45, mayus: true,
    colores(S, id, K) { return { carbon: [38, 30, 28], tinta: [252, 238, 212], rojo: [178, 40, 22], naranja: [255, 120, 40], amarillo: [255, 206, 90], tabTinta: [252, 238, 212], marca: [255, 150, 60] }; },
    medidas: () => ({ slot: { x: 7, y: 7, w: 36, h: 36 } }),
    pinta(u, Z) { const { wu: w, hu: h, C } = Z; caja(u, 0, 0, w, h, 3, [22, 16, 16]); caja(u, 1, 1, w - 2, h - 2, 2, C.carbon);
      encima(u, () => { ruido(u, 0, 0, w, h, [70, 56, 50], .12, 41, .5); ruido(u, 0, 0, w, h, [14, 10, 10], .1, 42, .6); for (let x = 0; x < w; x++) for (let y = 0; y < h; y++) { const d = Math.min(x, y, w - 1 - x, h - 1 - y); if (d < 3 && hsh(x * .7, y * 1.3 + 5) < .55 - d * .16) P(u, x, y, d === 0 ? C.rojo : hsh(x, y) < .5 ? C.rojo : osc(C.naranja, .2)); } });
      for (let k = 0; k < 40; k++) { const side = k % 4, a = hsh(k, 9); u.clearRect(side < 2 ? Math.floor(a * w) : side === 2 ? 0 : w - 1, side === 0 ? 0 : side === 1 ? h - 1 : Math.floor(a * h), 1, 1); }
      Z.capas = { brasas: capa(Z, v => { for (let x = 0; x < w; x++) for (let y = 0; y < h; y++) { const d = Math.min(x, y, w - 1 - x, h - 1 - y); if (d < 3 && hsh(x * 1.1 + 3, y * .9) < .4 - d * .13) P(v, x, y, hsh(x + 1, y) < .4 ? C.amarillo : C.naranja); } }) }; },
    retrato(u, Z) { const s = Z.slot, C = Z.C, cx = s.x + s.w / 2, cy = s.y + s.h / 2; disco(u, cx, cy, s.w / 2 + 1, [24, 16, 14]); for (let k = 0; k < 90; k++) { const a = k / 90 * TAU, r = s.w / 2 + .5 - hsh(k, 3) * 1.5; P(u, Math.round(cx + Math.cos(a) * r - .5), Math.round(cy + Math.sin(a) * r - .5), hsh(k, 4) < .5 ? C.rojo : C.naranja); } disco(u, cx, cy, s.w / 2 - 2, [64, 40, 32]); },
    pestana(u, Z) { const T = Z.tab; caja(u, T.x, T.y, T.w, T.h, 1, [70, 34, 22]); encima(u, () => ruido(u, T.x, T.y, T.w, T.h, [140, 80, 50], .35, 7, .9)); R(u, T.x + 1, T.y + 1, T.w - 2, 1, [150, 70, 40]); },
    caraClip(Z, g) { elipse(Z, g, -2); },
    vivoBajo(Z) { const b = .35 + .3 * Math.sin(Z.t * 2.1) + .1 * Math.sin(Z.t * 5.3); capaZ(Z, Z.L.capas.brasas, clamp(b)); },
    vivoAlto(Z) { const t = Z.t, w = Z.wu; for (let k = 0; k < 6; k++) { const ph = (t * (.5 + hsh(k, 2) * .4) + hsh(k, 1)) % 1, x = 6 + hsh(k, 3) * (w - 12) + Math.sin(t * 3 + k) * 2; RZ(Z, Math.round(x), Math.round(-ph * 13), 1, 1, ph < .5 ? [255, 214, 110] : [255, 130, 50], 1 - ph); } } };

  /* ---------- VIDRIO: el sifón del Conde (o el agua de Gota): cristal tintado, cabeza de cromo y burbujas que suben ---------- */
  F.vidrio = { entrada: 'pop', letra: 'burbujea', sonido: 'burbuja', alfa: 'suave',
    colores(S, id, K) { const v = K.col(S, id, 'vidrio', [196, 232, 210]), a = K.col(S, id, 'acento', [44, 112, 72]); return { vidrio: v, acento: a, tinta: osc(a, .62), cromo: [212, 218, 226], tabTinta: [30, 34, 40], marca: osc(a, .3) }; },
    medidas: (S) => ({ slot: { x: 7, y: 7, w: 36, h: 36 }, tabX: S.variante === 'agua' ? 8 : 10 }),
    pinta(u, Z) { const { wu: w, hu: h, C, S } = Z, r = S.variante === 'agua' ? 12 : 7; caja(u, 0, 0, w, h, r, osc(C.vidrio, .35)); caja(u, 1, 1, w - 2, h - 2, r - 1, cssa(C.vidrio, .9));
      encima(u, () => { R(u, 3, 6, 2, h - 12, cssa([255, 255, 255], .75)); R(u, 6, 8, 1, h - 20, cssa([255, 255, 255], .5)); R(u, 0, h - 5, w, 5, cssa(osc(C.vidrio, .15), .6)); R(u, 0, 1, w, 2, cssa([255, 255, 255], .55)); R(u, w - 4, 8, 1, h - 16, cssa([255, 255, 255], .4)); }); },
    retrato(u, Z) { const s = Z.slot, C = Z.C, cx = s.x + s.w / 2, cy = s.y + s.h / 2; disco(u, cx, cy, s.w / 2 + 1, osc(C.vidrio, .3)); disco(u, cx, cy, s.w / 2, cla(C.vidrio, .45)); },
    pestana(u, Z) { const T = Z.tab, C = Z.C; caja(u, T.x, T.y, T.w, T.h, 2, [120, 128, 140]); caja(u, T.x + 1, T.y + 1, T.w - 2, T.h - 2, 1, C.cromo); R(u, T.x + 2, T.y + 1, T.w - 4, 1, [255, 255, 255]); R(u, T.x + 1, T.y + T.h - 2, T.w - 2, 1, [170, 178, 190]); },
    caraClip(Z, g) { elipse(Z, g, 0); },
    caraEncima(Z) { const s = Z.L.slot, cx = s.x + s.w / 2, cy = s.y + s.h / 2, r = s.w / 2 - 2; for (let k = 0; k < 14; k++) { const a = PI * 1.05 + k / 14 * PI * .45; RZ(Z, Math.round(cx + Math.cos(a) * r), Math.round(cy + Math.sin(a) * r), 1, 1, [255, 255, 255], .85); } },
    vivoBajo(Z) { const t = Z.t, h = Z.hu, w = Z.wu, X = [3, 4, 45, 46, w - 7, w - 6, 20, 30]; for (let k = 0; k < X.length; k++) { const sp = .25 + hsh(k, 5) * .25, ph = (t * sp + hsh(k, 2)) % 1, x = X[k] + Math.round(Math.sin(t * 2 + k) * .7), y = h - 4 - ph * (h - 6), r = k > 5 ? 1 : 1 + (k % 2); if (k > 5 && y > 6 && y < h - 6) continue; RZ(Z, x, Math.round(y), r, r, [255, 255, 255], .7 * Math.sin(ph * PI)); } } };

  /* ---------- HIELO: bloque escarchado con carámbanos, destellos y una gota que cae ---------- */
  F.hielo = { entrada: 'crece', letra: 'congela', sonido: 'cristal', alfa: 'suave',
    colores(S, id, K) { const a = K.col(S, id, 'acento', [60, 140, 210]); return { hielo: [224, 240, 250], borde: mix(a, [200, 230, 250], .45), acento: a, tinta: [18, 44, 92], tabTinta: [18, 44, 92], marca: a }; },
    medidas: () => ({ slot: { x: 7, y: 7, w: 36, h: 36 } }),
    pinta(u, Z) { const { wu: w, hu: h, C } = Z; caja(u, 0, 0, w, h, 2, C.borde); caja(u, 2, 2, w - 4, h - 4, 1, C.hielo);
      for (let x = 0; x < w; x++) for (const [y, dy] of [[0, -1], [h - 1, 1]]) { const l = Math.floor(hsh(x, y) * 3); for (let j = 1; j <= l; j++) P(u, x, y + dy * j, j === l ? [255, 255, 255] : C.borde); }
      for (let y = 0; y < h; y++) for (const [x, dx] of [[0, -1], [w - 1, 1]]) { const l = Math.floor(hsh(y, x + 3) * 3); for (let j = 1; j <= l; j++) P(u, x + dx * j, y, j === l ? [255, 255, 255] : C.borde); }
      encima(u, () => { R(u, 2, 2, w - 4, 1, [255, 255, 255]); for (let x = 2; x < w - 2; x++) if (hsh(x, 31) < .4) P(u, x, 3, [244, 250, 255]); for (let k = 0; k < 6; k++) { const x0 = Math.floor(hsh(k, 3) * w); linea(u, x0, 1, x0 + 12, 13, cssa([255, 255, 255], .5)); }
        for (const [cx, cy] of [[0, 0], [w, 0], [0, h], [w, h]]) for (let j = 0; j < 160; j++) { const a = hsh(j, cx + cy) * TAU, r = Math.pow(hsh(j, 7), 1.6) * 9; P(u, Math.round(cx + Math.cos(a) * r), Math.round(cy + Math.sin(a) * r), [255, 255, 255]); }
        R(u, 1, 1, w - 2, 1, [255, 255, 255]); });
      Z.caramb = []; for (let x = 8; x < w - 6; x += 9 + Math.floor(hsh(x, 2) * 5)) { const l = 2 + Math.floor(hsh(x, 6) * 5); for (let j = 0; j < l; j++) R(u, x + Math.floor(j / 2), h + j, Math.max(1, 3 - j), 1, j < 2 ? C.borde : cssa(C.borde, .8)); Z.caramb.push([x + 1, h + l]); } },
    retrato(u, Z) { const s = Z.slot, C = Z.C; R(u, s.x - 1, s.y - 1, s.w + 2, s.h + 2, C.borde); R(u, s.x, s.y, s.w, s.h, [200, 226, 244]); encima(u, () => ruido(u, s.x, s.y, s.w, s.h, [255, 255, 255], .12, 17, .9)); R(u, s.x + 3, s.y + 3, s.w - 6, s.h - 6, [190, 220, 242]); },
    pestana(u, Z) { tabSimple(u, Z, [236, 248, 255], Z.C.borde, 2); R(u, Z.tab.x + 2, Z.tab.y + 1, Z.tab.w - 4, 1, [255, 255, 255]); },
    vivoAlto(Z) { const t = Z.t, w = Z.wu, h = Z.hu; for (let k = 0; k < 7; k++) { const ph = (t * .6 + hsh(k, 4)) % 1; if (ph > .25) continue; const a = Math.sin(ph / .25 * PI), x = Math.round(hsh(k, 8) < .5 ? 2 + hsh(k, 9) * 8 : w - 3 - hsh(k, 9) * 8), y = Math.round(2 + hsh(k, 10) * (h - 4)); RZ(Z, x, y - 1, 1, 3, [255, 255, 255], a); RZ(Z, x - 1, y, 3, 1, [255, 255, 255], a); }
      const Cb = Z.L.caramb; if (Cb && Cb.length) { const [x, y] = Cb[Math.floor(t / 2.6) % Cb.length], ph = (t % 2.6) / 2.6; if (ph < .4) RZ(Z, x, y + Math.floor(ph * ph * 60), 1, 1, Z.C.borde, 1 - ph * 2); } } };

  /* ---------- DÚPLEX: dos hojas (dos caras), letra impresa dos veces y la luz de la fotocopiadora que pasa ---------- */
  F.duplex = { entrada: 'imprime', letra: 'doble', sonido: 'doble', mayus: true,
    colores(S, id, K) { const a = K.col(S, id, 'acento', [210, 40, 64]); return { papel: [250, 250, 247], hoja2: [222, 222, 218], tinta: [22, 22, 26], fantasma: mix(a, [255, 255, 255], .45), acento: a, tabTinta: [22, 22, 26], marca: a }; },
    medidas: () => ({ slot: { x: 7, y: 7, w: 34, h: 36 } }),
    pinta(u, Z) { const { wu: w, hu: h, C } = Z; R(u, 3, 3, w, h, osc(C.hoja2, .2)); R(u, 4, 4, w - 2, h - 2, C.hoja2); R(u, 0, 0, w, h, [196, 196, 192]); R(u, 1, 1, w - 2, h - 2, C.papel);
      encima(u, () => { for (const x0 of [1, w - 4]) ruido(u, x0, 1, 3, h - 2, [130, 130, 136], .25, x0, .5); R(u, 2, h - 3, w - 4, 1, cssa([160, 160, 166], .6)); ruido(u, 0, 0, w, h, [120, 120, 126], .015, 51, .6); }); },
    retrato(u, Z) { const s = Z.slot; R(u, s.x - 1, s.y - 1, s.w + 2, s.h + 2, [40, 40, 46]); R(u, s.x, s.y, s.w, s.h, [236, 236, 234]); },
    pestana(u, Z) { const T = Z.tab; caja(u, T.x, T.y, T.w, T.h, 1, [150, 154, 160]); caja(u, T.x + 1, T.y + 1, T.w - 2, T.h - 2, 0, [226, 228, 232]); R(u, T.x + 1, T.y + T.h - 3, T.w - 2, 1, Z.C.acento); },
    caraFondo(Z, K, f, fx, fy, k) { const ga = Z.g.globalAlpha; Z.g.globalAlpha = ga * .35; Z.g.drawImage(f, fx + 2 * Z.p, fy + Z.p, f.width * k, f.height * k); Z.g.globalAlpha = ga; },
    vivoAlto(Z) { const per = 4.2, k = (Z.t % per) / 1.1; if (k > 1) return; const x = Math.round(1 + k * (Z.wu - 5)); RZ(Z, x, 1, 3, Z.hu - 2, [170, 255, 200], .22); RZ(Z, x + 1, 1, 1, Z.hu - 2, [230, 255, 240], .35); } };

  /* ---------- CALOR: el secamanos cromado, con rejillas, botón rojo y aire caliente que ondula ---------- */
  F.calor = { entrada: 'sopla', letra: 'onda', sonido: 'soplo',
    colores(S, id, K) { return { metal: [200, 205, 212], metalO: [112, 120, 132], tinta: [24, 26, 32], rojo: K.col(S, id, 'acento', [214, 40, 40]), calor: [255, 140, 50], tabTinta: [24, 26, 32] }; },
    medidas: () => ({ slot: { x: 7, y: 7, w: 36, h: 36 }, tabX: 10 }),
    pinta(u, Z) { const { wu: w, hu: h, C } = Z; caja(u, 0, 0, w, h, 7, C.metalO); caja(u, 1, 1, w - 2, h - 2, 6, C.metal);
      encima(u, () => { for (let k = 0; k < 26; k++) R(u, 0, Math.floor(hsh(k, 2) * h), w, 1, hsh(k, 3) < .5 ? cssa([255, 255, 255], .35) : cssa([140, 146, 156], .3)); R(u, 0, 2, w, 1, [240, 244, 248]); R(u, 0, h - 3, w, 2, osc(C.metal, .18));
        for (let x = 52; x < w - 10; x += 9) R(u, x, h - 2, 6, 1, [50, 54, 62]); });
      disco(u, w - 9, -1, 4, osc(C.rojo, .35)); disco(u, w - 9, -1, 3, C.rojo); R(u, w - 11, -3, 2, 1, cla(C.rojo, .5)); },
    retrato(u, Z) { const s = Z.slot, C = Z.C, cx = s.x + s.w / 2, cy = s.y + s.h / 2; disco(u, cx, cy, s.w / 2 + 1, C.metalO); disco(u, cx, cy, s.w / 2, [70, 74, 84]); for (let r = 6; r < s.w / 2; r += 4) anillo(u, cx, cy, r, r, 1, [96, 102, 114]); },
    pestana(u, Z) { tabSimple(u, Z, [228, 232, 238], Z.C.metalO, 3); },
    caraClip(Z, g) { elipse(Z, g, -1); },
    vivoMarco(Z, K, c) { const g = Z.g, p = Z.p, M = BOCADILLO_M, x0 = Z.x - M.x * p, y0 = Z.y - M.t * p, n = Math.ceil(c.height / (4 * p)); for (let j = 0; j < n; j++) { const sy = j * 4 * p, sh = Math.min(4 * p, c.height - sy), dx = Math.round(Math.sin(Z.t * 7 + j * .9) * 1.2); g.drawImage(c, 0, sy, c.width, sh, x0 + dx, y0 + sy, c.width, sh); } },
    vivoAlto(Z) { const t = Z.t, h = Z.hu; for (let k = 0; k < 7; k++) { const ph = (t * .9 + hsh(k, 6)) % 1, x = 54 + (k * 9 + 2) % (Z.wu - 64) + Math.round(Math.sin(t * 5 + k) * 1); RZ(Z, x, h - 1 + Math.round(ph * 10), 1, 1, k % 2 ? [255, 170, 80] : [255, 230, 190], .7 * (1 - ph)); } } };

  /* ---------- BRUMA: chapa azul de puerto, ojo de buey de latón y niebla que entra por los bordes ---------- */
  F.bruma = { entrada: 'niebla', letra: 'disipa', sonido: 'bruma', alfa: 'suave', mayus: true,
    colores(S, id, K) { return { chapa: [42, 62, 80], chapaO: [26, 40, 54], tinta: [244, 238, 222], niebla: [214, 222, 230], laton: [206, 162, 74], tabTinta: [40, 30, 20], marca: [206, 162, 74] }; },
    medidas: () => ({ slot: { x: 7, y: 7, w: 36, h: 36 }, tabX: 48 }),
    pinta(u, Z) { const { wu: w, hu: h, C } = Z; caja(u, 0, 0, w, h, 4, C.chapaO); caja(u, 1, 1, w - 2, h - 2, 3, C.chapa);
      encima(u, () => { ruido(u, 0, 0, w, h, [70, 92, 112], .08, 61, .5); for (let x = 50; x < w - 4; x += 12) { P(u, x, 2, [90, 112, 132]); P(u, x, h - 3, [90, 112, 132]); } });
      for (let k = 0; k < 1400; k++) { const side = k % 4, a = hsh(k, 3), d = Math.pow(hsh(k, 4), 2.2) * 7 - 2; const x = side < 2 ? a * w : side === 2 ? d : w - 1 - d, y = side === 0 ? d : side === 1 ? h - 1 - d : a * h; u.fillStyle = cssa(C.niebla, Math.max(.2, .8 - (d + 2) * .1)); u.fillRect(Math.round(x), Math.round(y), 3, 1); }
      Z.capas = { niebla: capa(Z, v => { for (let k = 0; k < 7; k++) { const cx = hsh(k, 1) * w, cy = k % 2 ? -1 : h + 1; for (let j = 0; j < 90; j++) { const a = hsh(j, k) * TAU, r = Math.pow(hsh(j, k + 5), .8) * 8; v.fillStyle = cssa(C.niebla, .5); v.fillRect(Math.round(cx + Math.cos(a) * r * 1.8), Math.round(cy + Math.sin(a) * r * .6), 2, 1); } } }, 'suave') }; },
    retrato(u, Z) { const s = Z.slot, C = Z.C, cx = s.x + s.w / 2, cy = s.y + s.h / 2, r = s.w / 2 + 1; disco(u, cx, cy, r + 1, osc(C.laton, .4)); disco(u, cx, cy, r, C.laton); anillo(u, cx, cy, r - 1, r - 1, 1, cla(C.laton, .35)); disco(u, cx, cy, r - 3, osc(C.laton, .3));
      for (let k = 0; k < 8; k++) { const a = k / 8 * TAU + .4; P(u, Math.round(cx + Math.cos(a) * (r - 1.5) - .5), Math.round(cy + Math.sin(a) * (r - 1.5) - .5), osc(C.laton, .55)); } disco(u, cx, cy, r - 4, [150, 168, 182]); },
    pestana(u, Z) { tabSimple(u, Z, Z.C.laton, osc(Z.C.laton, .45), 1); R(u, Z.tab.x + 1, Z.tab.y + 1, Z.tab.w - 2, 1, cla(Z.C.laton, .4)); },
    caraClip(Z, g) { elipse(Z, g, -3); },
    vivoAlto(Z) { const t = Z.t; for (let k = 0; k < 2; k++) { const dx = Math.round(Math.sin(t * .35 + k * 2.1) * 8 + (k ? -4 : 4)); const g = Z.g, ga = g.globalAlpha; g.globalAlpha = ga * (.55 + .25 * Math.sin(t * .8 + k)); g.drawImage(Z.L.capas.niebla, Z.x - BOCADILLO_M.x * Z.p + dx * Z.p, Z.y - BOCADILLO_M.t * Z.p + (k ? 1 : 0) * Z.p); g.globalAlpha = ga; } } };

  /* ---------- NEÓN: pared de ladrillo del bar de Tequila con tubos rosa y verde que zumban ---------- */
  F.neon = { entrada: 'enciende', letra: 'neon', sonido: 'zumbido', sombra: false, alfa: 'suave',
    colores(S, id, K) { const n = K.col(S, id, 'neon', [255, 96, 176]), n2 = K.col(S, id, 'neon2', [110, 255, 180]); return { pared: [44, 26, 34], neon: n, neon2: n2, halo: n, tinta: [255, 244, 250], tabTinta: n2, marca: n2 }; },
    medidas: () => ({ slot: { x: 8, y: 8, w: 34, h: 34 } }),
    pinta(u, Z) { const { wu: w, hu: h, C } = Z; caja(u, 0, 0, w, h, 3, [24, 14, 20]); caja(u, 1, 1, w - 2, h - 2, 2, C.pared);
      encima(u, () => { for (let y = 1; y < h; y += 5) { R(u, 0, y, w, 1, [30, 18, 24]); for (let x = ((y / 5) % 2) * 6; x < w; x += 12) R(u, x, y, 1, 5, [30, 18, 24]); } ruido(u, 0, 0, w, h, [70, 40, 54], .06, 71, .6); });
      marco(u, 3, 3, w - 6, h - 6, 4, 1, osc(C.neon, .55)); const s = Z.slot; if (s) marco(u, s.x - 2, s.y - 2, s.w + 4, s.h + 4, 3, 1, osc(C.neon2, .55));
      Z.capas = { tubo: capa(Z, v => { marco(v, 2, 2, w - 4, h - 4, 5, 3, cssa(C.neon, .3)); marco(v, 3, 3, w - 6, h - 6, 4, 1, C.neon); marco(v, 4, 4, w - 8, h - 8, 3, 1, cssa(C.neon, .35)); if (s) { marco(v, s.x - 3, s.y - 3, s.w + 6, s.h + 6, 4, 3, cssa(C.neon2, .3)); marco(v, s.x - 2, s.y - 2, s.w + 4, s.h + 4, 3, 1, C.neon2); } if (Z.tab) { const T = Z.tab; marco(v, T.x - 1, T.y - 1, T.w + 2, T.h + 2, 3, 1, cssa(C.neon2, .35)); marco(v, T.x, T.y, T.w, T.h, 2, 1, C.neon2); } }, 'suave') }; },
    pestana(u, Z) { const T = Z.tab; caja(u, T.x, T.y, T.w, T.h, 2, [30, 16, 24]); marco(u, T.x, T.y, T.w, T.h, 2, 1, osc(Z.C.neon2, .55)); },
    vivoBajo(Z) { const t = Z.t, f = hsh(Math.floor(t * 14), 5) < .07 ? .25 : hsh(Math.floor(t * 30), 9) < .1 ? .7 : 1; capaZ(Z, Z.L.capas.tubo, f * (.9 + .1 * Math.sin(t * 50))); } };

  /* ---------- PÓSIT numerado (Blas y los becarios): nota adhesiva, foto con celo, número en otro pósit y la esquina que se levanta ---------- */
  F.posit = { entrada: 'pega', letra: 'rotulador', sonido: 'papel', sombra: .25,
    colores(S, id, K) { const n = K.col(S, id, 'nota', [252, 232, 120]); return { nota: n, tinta: [28, 30, 58], marcador: [200, 40, 60], tabTinta: [28, 30, 58], marca: [200, 40, 60] }; },
    medidas: () => ({ slot: { x: 7, y: 9, w: 34, h: 33 }, tabX: 4, tabSube: 8 }),
    pinta(u, Z) { const { wu: w, hu: h, C, S } = Z; R(u, 0, 0, w, h, C.nota); encima(u, () => { R(u, 0, 0, w, 6, osc(C.nota, .05)); R(u, 0, 6, w, 1, osc(C.nota, .09)); ruido(u, 0, 0, w, h, osc(C.nota, .15), .03, 81, .5); });
      for (let j = 0; j < 9; j++) u.clearRect(w - 9 + (9 - j), h - 9 + j, j, 1);
      if (S.num) { const n2 = mix(C.nota, [255, 255, 255], .25), nw = Math.ceil(K.ancho(S.num) * Math.max(2, Z.p - 1) / Z.p) + 8; Z.num = { x: w - nw - 6, y: -8, w: nw, h: 11 }; R(u, Z.num.x + 1, Z.num.y + 1, nw, 11, osc(C.nota, .3)); R(u, Z.num.x, Z.num.y, nw, 11, n2); R(u, Z.num.x, Z.num.y, nw, 3, osc(n2, .05)); } },
    retrato(u, Z) { const s = Z.slot, C = Z.C; R(u, s.x, s.y, s.w, s.h, mix(C.nota, [255, 255, 255], .5)); for (let x = s.x - 1; x <= s.x + s.w; x++) { P(u, x, s.y - 1 + (hsh(x, 1) < .2 ? 1 : 0), C.tinta); P(u, x, s.y + s.h + (hsh(x, 2) < .2 ? -1 : 0), C.tinta); } for (let y = s.y; y < s.y + s.h; y++) { P(u, s.x - 1 + (hsh(y, 3) < .2 ? 1 : 0), y, C.tinta); P(u, s.x + s.w + (hsh(y, 4) < .2 ? -1 : 0), y, C.tinta); }
      K.cinta(u, s.x + s.w - 12, s.y - 3, 14, 5); K.cinta(u, s.x - 2, s.y + s.h - 3, 12, 5); },
    pestana(u, Z) { const T = Z.tab, n = mix(Z.C.nota, [255, 255, 255], .25); R(u, T.x + 1, T.y + 1, T.w, T.h, osc(Z.C.nota, .3)); R(u, T.x, T.y, T.w, T.h, n); R(u, T.x, T.y, T.w, 3, osc(n, .05)); },
    rotulos(g, Z, K, pt) { const s = Z.num; if (!s) return; const p = Z.p, txt = Z.S.num, x = s.x * p + Math.round((s.w * p - K.ancho(txt) * pt) / 2), y = s.y * p + Math.round((s.h * p - 9 * pt) / 2) - pt; K.texto(g, txt, x, y, pt, Z.C.marcador); const cx = s.x + s.w / 2, cy = s.y + s.h / 2; g.fillStyle = css(Z.C.marcador); for (let k = 0; k < 40; k++) { const a = k / 40 * TAU; g.fillRect(Math.round((cx + Math.cos(a) * (s.w / 2 - 1)) * p), Math.round((cy + Math.sin(a) * (s.h / 2 - 1)) * p), Math.max(1, p - 1), Math.max(1, p - 1)); } },
    /* la esquina de abajo se levanta y baja: se rellena lo que el lienzo dejó cortado y se pinta la solapa (su reflejo sobre el pliegue) */
    vivoAlto(Z) { const w = Z.wu, h = Z.hu, C = Z.C, s = 6 + Math.round(1.5 + 1.5 * Math.sin(Z.t * 1.6));
      for (let j = 0; j < 9; j++) { const quiere = Math.max(0, j - (9 - s)), relleno = j - quiere; if (relleno > 0) RZ(Z, w - j, h - 9 + j, relleno, 1, C.nota); }
      for (let r = 0; r < s; r++) RZ(Z, w - s, h - s + r, s - r, 1, r === 0 ? mix(C.nota, [255, 255, 255], .2) : mix(C.nota, [255, 255, 255], .45));
      for (let r = 0; r < s; r++) RZ(Z, w - s + (s - 1 - r), h - s + r, 1, 1, osc(C.nota, .3)); } };

  /* ---------- PORCELANA: la Tetera y Aguada: loza blanca con orla azul, filo de oro, vapor que sube ---------- */
  F.porcelana = { entrada: 'pop', letra: 'vaho', sonido: 'tintineo',
    colores(S, id, K) { const d = K.col(S, id, 'dibujo', [40, 84, 176]); return { loza: [250, 250, 252], dibujo: d, oro: [214, 176, 90], tinta: osc(d, .35), tabTinta: osc(d, .35), marca: d }; },
    medidas: () => ({ slot: { x: 7, y: 7, w: 36, h: 36 }, tabX: 12 }),
    pinta(u, Z) { const { wu: w, hu: h, C } = Z; caja(u, 0, 0, w, h, 9, osc(C.loza, .14)); caja(u, 1, 1, w - 2, h - 2, 8, C.loza); marco(u, 2, 2, w - 4, h - 4, 7, 1, C.oro);
      for (let x = 10; x < w - 10; x++) { P(u, x, 4 + Math.round(Math.abs(Math.sin(x * .45)) * 1.5), C.dibujo); P(u, x, h - 5 - Math.round(Math.abs(Math.sin(x * .45)) * 1.5), C.dibujo); }
      const flor = (x, y) => { for (const [i, j] of [[1, 0], [0, 1], [2, 1], [1, 2]]) P(u, x + i, y + j, C.dibujo); P(u, x + 1, y + 1, C.oro); }; flor(4, 4); flor(w - 7, 4); flor(4, h - 7); flor(w - 7, h - 7);
      linea(u, 6, 12, 10, 6, [255, 255, 255]); R(u, 7, 14, 1, 6, cssa([230, 234, 246], 1)); },
    retrato(u, Z) { const s = Z.slot, C = Z.C, cx = s.x + s.w / 2, cy = s.y + s.h / 2; disco(u, cx, cy, s.w / 2 + 1, osc(C.loza, .2)); disco(u, cx, cy, s.w / 2, C.dibujo); anillo(u, cx, cy, s.w / 2 - 2, s.w / 2 - 2, 1, C.oro); disco(u, cx, cy, s.w / 2 - 3, [244, 246, 252]); for (let k = 0; k < 16; k++) { const a = k / 16 * TAU; P(u, Math.round(cx + Math.cos(a) * (s.w / 2 - 1) - .5), Math.round(cy + Math.sin(a) * (s.w / 2 - 1) - .5), [250, 250, 252]); } },
    pestana(u, Z) { const T = Z.tab; caja(u, T.x, T.y, T.w, T.h, 4, Z.C.dibujo); caja(u, T.x + 1, T.y + 1, T.w - 2, T.h - 2, 3, Z.C.loza); },
    caraClip(Z, g) { elipse(Z, g, -3); },
    vivoAlto(Z) { const t = Z.t, w = Z.wu; for (let k = 0; k < 2; k++) for (let j = 0; j < 12; j++) { const ph = ((t * .5 + k * .5) % 1), y = -2 - j - ph * 6, x = w - 22 + k * 8 + Math.round(Math.sin(j * .5 + t * 2 + k) * 2); RZ(Z, x, Math.round(y), 1, 1, [255, 255, 255], .5 * (1 - j / 12) * Math.sin(ph * PI)); } } };

  /* ---------- COCINA: la comanda de Teo (en el riel), la bolsa de papel de Rosa y la ficha de receta de Clemencia ---------- */
  F.cocina = { entrada: 'cae', letra: 'termica', sonido: 'campana', mayus: false,
    colores(S, id, K) { const a = K.col(S, id, 'acento', [204, 52, 46]), v = S.variante;
      if (v === 'kraft') return { papel: [206, 164, 112], tinta: [48, 28, 14], acento: a, fibra: [172, 128, 82], harina: [252, 248, 238], tabTinta: [48, 28, 14], marca: [120, 60, 30] };
      if (v === 'receta') return { papel: [252, 248, 236], tinta: [62, 32, 30], acento: a, tabTinta: sobre(a), marca: a };
      return { papel: [252, 252, 248], tinta: [20, 20, 24], acento: a, riel: [150, 156, 166], tabTinta: [255, 255, 255], marca: a }; },
    medidas(S) { return S.variante === 'comanda' ? { slot: { x: 7, y: 9, w: 34, h: 33 }, tabX: 1, tabSube: 0, tabH: 7, tabPad: 3 } : S.variante === 'kraft' ? { slot: { x: 7, y: 8, w: 34, h: 34 }, tabX: 52, tabSube: 8 } : { slot: { x: 7, y: 9, w: 34, h: 33 }, tabX: 6, tabSube: 7 }; },
    pinta(u, Z) { const { wu: w, hu: h, C, S } = Z, v = S.variante;
      if (v === 'kraft') { R(u, 0, 2, w, h - 2, C.papel); for (let x = 0; x < w; x++) R(u, x, 2 - (x % 4 < 2 ? x % 4 : 4 - x % 4), 1, 2, C.papel); encima(u, () => { for (let k = 0; k < 120; k++) R(u, Math.floor(hsh(k, 1) * w), Math.floor(hsh(k, 2) * h), 2 + Math.floor(hsh(k, 3) * 4), 1, cssa(C.fibra, .7)); ruido(u, 0, h - 6, w, 6, C.harina, .08, 91, .6); ruido(u, 0, 0, 46, h, C.harina, .02, 92, .7); R(u, 0, h - 2, w, 2, osc(C.papel, .12)); });
        R(u, 45, -6, 1, h + 10, [236, 222, 184]); R(u, 46, -6, 1, h + 10, [200, 182, 140]); return; }
      if (v === 'receta') { caja(u, 0, 0, w, h, 2, osc(C.papel, .2)); caja(u, 1, 1, w - 2, h - 2, 1, C.papel); encima(u, () => { for (let y = 1; y < 6; y++) for (let x = 0; x < w; x++) { const a = (Math.floor(x / 2) + Math.floor(y / 2)) % 2; P(u, x, y, a ? mix(C.acento, C.papel, .2) : (x % 2 ? mix(C.acento, C.papel, .65) : C.papel)); } for (const y of [17, 30, 43]) R(u, 47, y, w - 50, 1, mix(C.acento, C.papel, .78)); }); return; }
      R(u, -8, -6, w + 16, 3, C.riel); R(u, -8, -6, w + 16, 1, cla(C.riel, .4)); R(u, -8, -4, w + 16, 1, osc(C.riel, .3));
      R(u, 0, 0, w, h - 2, C.papel); for (let x = 0; x < w; x++) R(u, x, h - 2, 1, 1 + (x % 4 < 2 ? x % 4 : 4 - x % 4), C.papel);
      encima(u, () => { R(u, 0, 0, w, 7, C.acento); R(u, 0, 7, w, 1, osc(C.acento, .3)); ruido(u, 0, 8, w, h, [180, 180, 186], .02, 93, .6);
        if (S.quemada) { for (let k = 0; k < 220; k++) { const side = k % 4, a = hsh(k, 1), d = Math.pow(hsh(k, 2), 2) * 4; P(u, Math.round(side < 2 ? a * w : side === 2 ? d : w - 1 - d), Math.round(side === 0 ? 8 + d : side === 1 ? h - 1 - d : 8 + a * (h - 8)), d < 1 ? [40, 24, 16] : [150, 96, 50]); } } });
      for (const x of [10, w - 18]) { R(u, x, -7, 8, 2, [96, 100, 110]); R(u, x + 1, -5, 6, 6, [176, 182, 192]); R(u, x + 1, -5, 6, 1, [220, 224, 230]); } },
    retrato(u, Z) { const s = Z.slot, C = Z.C, v = Z.S.variante;
      if (v === 'kraft') { const cx = s.x + s.w / 2, cy = s.y + s.h / 2, ink = [140, 54, 40]; anillo(u, cx, cy, s.w / 2 + 1, s.h / 2 + 1, 2, ink); anillo(u, cx, cy, s.w / 2 - 2, s.h / 2 - 2, 1, ink); for (let k = 0; k < 40; k++) u.clearRect(Math.round(cx + (hsh(k, 1) - .5) * s.w), Math.round(cy + (hsh(k, 2) - .5) * s.h), 1, 1); ovalo(u, cx, cy, s.w / 2 - 3, s.h / 2 - 3, mix(C.papel, [255, 240, 210], .35)); return; }
      if (v === 'receta') { for (let y = s.y - 2; y < s.y + s.h + 2; y++) for (let x = s.x - 2; x < s.x + s.w + 2; x++) { if (x >= s.x && x < s.x + s.w && y >= s.y && y < s.y + s.h) continue; P(u, x, y, (Math.floor(x / 2) + Math.floor(y / 2)) % 2 ? C.acento : [255, 255, 255]); } R(u, s.x, s.y, s.w, s.h, [248, 240, 226]); return; }
      for (let x = s.x - 1; x <= s.x + s.w; x++) if (x % 2) { P(u, x, s.y - 1, C.tinta); P(u, x, s.y + s.h, C.tinta); } for (let y = s.y; y < s.y + s.h; y++) if (y % 2) { P(u, s.x - 1, y, C.tinta); P(u, s.x + s.w, y, C.tinta); } R(u, s.x, s.y, s.w, s.h, [240, 240, 236]); },
    pestana(u, Z) { const T = Z.tab, C = Z.C, v = Z.S.variante; if (v === 'comanda') return;
      if (v === 'kraft') { R(u, T.x, T.y, T.w, T.h, [246, 236, 210]); R(u, T.x, T.y + T.h - 1, T.w, 1, [214, 196, 160]); disco(u, T.x + 3, T.y + 5, 1, [120, 90, 60]); linea(u, T.x + 3, T.y + 5, 46, T.y + 9, [236, 222, 184]); return; }
      tabSimple(u, Z, C.acento, osc(C.acento, .35), 2); },
    rotulos(g, Z, K, pt) { if (Z.S.variante !== 'comanda') return; const p = Z.p, s = 'MESA ' + (Z.S.num || '1'); K.texto(g, s, (Z.wu - 4) * p - K.ancho(s) * pt, Math.round((7 * p - 9 * pt) / 2) - pt, pt, [255, 255, 255]); },
    vivoAlto(Z) { const t = Z.t, v = Z.S.variante, C = Z.C;
      if (v === 'kraft') { for (let k = 0; k < 6; k++) { const ph = (t * .18 + hsh(k, 3)) % 1, x = 3 + Math.round(hsh(k, 4) * (Z.wu - 6) + Math.sin(t + k) * 1.5); RZ(Z, x, Math.round(2 + ph * (Z.hu - 4)), 1, 1, C.harina, .8 * Math.sin(ph * PI)); } return; }
      if (v === 'receta') { const ph = (t % 4) / 1.2; if (ph < 1.6) { const n = Math.min(6, Math.floor(ph * 6)); const pts = [[0, 2], [1, 3], [2, 4], [3, 3], [4, 2], [5, 1], [6, 0]]; for (let k = 0; k <= n; k++) RZ(Z, Z.wu - 14 + pts[k][0], Z.hu - 7 + pts[k][1], 1, 1, C.acento); } return; }
      const s = Math.max(0, Math.floor(t - Z.d.t)), mm = String(Math.floor(s / 60)).padStart(2, '0') + ':' + String(s % 60).padStart(2, '0'), p = Z.p, pt = Math.max(2, p - 1), sm = 'MESA ' + (Z.S.num || '1');
      K.texto(Z.g, mm, Z.x + (Z.wu - 7) * p - (K.ancho(sm) + K.ancho(mm) + 6) * pt, Z.y + Math.round((7 * p - 9 * pt) / 2) - pt, pt, cla(C.acento, .6)); } };

  /* ---------- PERIÓDICO: el pliego de Cícero, el tabloide de Titular y la revista de Portada ---------- */
  F.periodico = { entrada: 'despliega', letra: 'imprenta', sonido: 'papel', mayus: true,
    colores(S, id, K) { const v = S.variante, a = K.col(S, id, 'acento', [40, 40, 40]);
      if (v === 'revista') return { papel: [252, 250, 252], tinta: [26, 20, 34], acento: a, luz: K.col(S, id, 'luz', [255, 236, 150]), tabTinta: [255, 255, 255], marca: a };
      if (v === 'tabloide') return { papel: [244, 242, 236], tinta: [18, 18, 20], acento: a, oro: K.col(S, id, 'oro', [236, 196, 84]), tabTinta: [255, 255, 255], marca: a };
      return { papel: [234, 228, 210], tinta: [22, 20, 18], acento: a, tabTinta: [234, 228, 210], marca: [22, 20, 18] }; },
    medidas: () => ({ slot: { x: 6, y: 6, w: 36, h: 29 }, tabX: 4, tabSube: 8, tabH: 11 }),
    pinta(u, Z) { const { wu: w, hu: h, C, S } = Z, v = S.variante; R(u, 0, 0, w, h, osc(C.papel, .18)); R(u, 1, 1, w - 2, h - 2, C.papel);
      encima(u, () => { if (v !== 'revista') for (let y = 2; y < h; y += 3) for (let x = (y % 2) * 1.5 + 1; x < w; x += 3) P(u, Math.round(x), y, cssa([120, 116, 108], .16)); R(u, 1, 2, w - 2, 1, C.tinta); R(u, 1, 4, w - 2, 1, cssa(C.tinta, .5)); R(u, 45, 6, 1, h - 9, cssa(C.tinta, .4));
        if (v === 'tabloide') { R(u, 1, 1, w - 2, 1, C.acento); R(u, 1, h - 3, w - 2, 2, C.acento); }
        if (v === 'revista') { R(u, 1, 1, 3, h - 2, C.acento); R(u, 1, h - 3, w - 2, 2, C.acento); } });
      if (v === 'tabloide' && S.sello) { const sw = Math.ceil(K.ancho(S.sello) * Math.max(2, Z.p - 1) / Z.p) + 8, cx = w - sw / 2 - 6; Z.sello = { x: cx - sw / 2, y: -6, w: sw, h: 11 }; for (let k = 0; k < 24; k++) { const a = k / 24 * TAU, r = k % 2 ? 1 : 3; linea(u, cx, -1, Math.round(cx + Math.cos(a) * (sw / 2 + r)), Math.round(-1 + Math.sin(a) * (6.5 + r)), C.oro); } ovalo(u, cx, -1, sw / 2, 6, C.oro); } },
    retrato(u, Z) { const s = Z.slot, C = Z.C, v = Z.S.variante; R(u, s.x - 1, s.y - 1, s.w + 2, s.h + 2, C.tinta);
      if (v === 'revista') { const cx = s.x + s.w / 2, cy = s.y + s.h / 2; R(u, s.x, s.y, s.w, s.h, mix(C.acento, [255, 255, 255], .7)); anillo(u, cx, cy, s.w / 2 - 1, s.h / 2 - 1, 2, C.luz); }
      else { R(u, s.x, s.y, s.w, s.h, [214, 210, 200]); for (let y = s.y; y < s.y + s.h; y += 2) for (let x = s.x + (y % 4 ? 1 : 0); x < s.x + s.w; x += 2) P(u, x, y, [176, 172, 162]); }
      R(u, s.x, s.y + s.h + 3, s.w, 1, cssa(C.tinta, .55)); R(u, s.x, s.y + s.h + 5, s.w - 10, 1, cssa(C.tinta, .55)); R(u, s.x, s.y + s.h + 7, s.w - 4, 1, cssa(C.tinta, .4)); },
    pestana(u, Z) { const T = Z.tab, C = Z.C, v = Z.S.variante; caja(u, T.x, T.y, T.w, T.h, v === 'revista' ? 3 : 0, v === 'pliego' ? C.tinta : C.acento); if (v === 'pliego') R(u, T.x + 1, T.y + T.h - 2, T.w - 2, 1, C.papel); },
    rotulos(g, Z, K, pt) { const s = Z.sello; if (!s || Z.S.variante !== 'tabloide') return; const p = Z.p, txt = Z.S.sello; K.texto(g, txt, Math.round((s.x + s.w / 2) * p - K.ancho(txt) * pt / 2), Math.round((s.y + s.h / 2) * p - 6.5 * pt), pt, Z.C.acento); },
    vivoAlto(Z) { const w = Z.wu, C = Z.C, k = Math.max(0, Math.sin(Z.t * 1.1)) * 4, n = Math.round(k); if (Z.S.variante === 'revista') { const per = 3.6, q = (Z.t % per) / .8; if (q < 1) for (let j = 1; j < Z.hu - 1; j++) RZ(Z, Math.round(-8 + q * (w + 16) - j * .4), j, 3, 1, [255, 255, 255], .35); }
      for (let j = 0; j < n; j++) { RZ(Z, w - n + j, j, n - j, 1, osc(C.papel, .22)); RZ(Z, w - n + j - 1, j, 1, 1, osc(C.papel, .45)); } } };

  /* ---------- TERCIOPELO: el Rey Artabán: terciopelo morado, cordón de oro, borlas y marco con corona ---------- */
  F.terciopelo = { entrada: 'telon', letra: 'destello', sonido: 'cascabel',
    colores(S, id, K) { const t = K.col(S, id, 'tela', [96, 40, 130]), o = K.col(S, id, 'oro', [240, 196, 84]); return { tela: t, oro: o, tinta: [252, 226, 140], tabTinta: osc(t, .45), marca: o }; },
    medidas: () => ({ slot: { x: 8, y: 9, w: 33, h: 33 }, tabX: 48, tabSube: 8 }),
    pinta(u, Z) { const { wu: w, hu: h, C } = Z, t = C.tela, o = C.oro; caja(u, 0, 0, w, h, 3, osc(t, .45)); caja(u, 1, 1, w - 2, h - 2, 2, t);
      encima(u, () => { ruido(u, 0, 0, w, h, cla(t, .14), .07, 101, .5); ruido(u, 0, 0, w, h, osc(t, .25), .06, 102, .5); for (let x = 0; x < w; x++) { const k = Math.sin(x / w * PI); R(u, x, 0, 1, h, cssa(cla(t, .15), .25 * k)); } });
      for (let x = 2; x < w - 2; x++) { const a = (x % 3) === 0 ? osc(o, .35) : o; P(u, x, 2, a); P(u, x, 3, (x + 1) % 3 === 0 ? osc(o, .35) : cla(o, .2)); P(u, x, h - 3, a); P(u, x, h - 4, (x + 1) % 3 === 0 ? osc(o, .35) : cla(o, .2)); }
      for (let y = 2; y < h - 2; y++) { const a = (y % 3) === 0 ? osc(o, .35) : o; P(u, 2, y, a); P(u, 3, y, (y + 1) % 3 === 0 ? osc(o, .35) : cla(o, .2)); P(u, w - 3, y, a); P(u, w - 4, y, (y + 1) % 3 === 0 ? osc(o, .35) : cla(o, .2)); }
      for (const x of [3, w - 6]) { R(u, x, h - 2, 3, 2, o); for (let i = 0; i < 3; i++) R(u, x + i, h, 1, 4 + (i % 2), i === 1 ? cla(o, .2) : o); } },
    retrato(u, Z) { const s = Z.slot, C = Z.C, cx = s.x + s.w / 2, cy = s.y + s.h / 2, o = C.oro; anillo(u, cx, cy, s.w / 2 + 3, s.h / 2 + 3, 3, o); anillo(u, cx, cy, s.w / 2 + 3, s.h / 2 + 3, 1, osc(o, .4)); anillo(u, cx, cy, s.w / 2, s.h / 2, 1, osc(o, .45)); ovalo(u, cx, cy, s.w / 2, s.h / 2, osc(C.tela, .35));
      for (let k = 0; k < 16; k++) { const a = k / 16 * TAU; P(u, Math.round(cx + Math.cos(a) * (s.w / 2 + 1.6) - .5), Math.round(cy + Math.sin(a) * (s.h / 2 + 1.6) - .5), cla(o, .55)); }
      const kx = Math.round(cx - 6), ky = s.y - 9; R(u, kx, ky + 5, 13, 3, o); R(u, kx, ky + 7, 13, 1, osc(o, .35)); for (const [i, hh] of [[0, 4], [3, 2], [6, 5], [9, 2], [12, 4]]) R(u, kx + i, ky + 5 - hh, 1, hh, o); P(u, kx + 6, ky - 1, [230, 40, 60]); P(u, kx + 3, ky + 6, [60, 120, 230]); P(u, kx + 9, ky + 6, [60, 200, 120]); P(u, kx + 6, ky + 6, [230, 40, 60]); },
    pestana(u, Z) { const T = Z.tab; caja(u, T.x, T.y, T.w, T.h, 4, osc(Z.C.oro, .4)); caja(u, T.x + 1, T.y + 1, T.w - 2, T.h - 2, 3, Z.C.oro); R(u, T.x + 3, T.y + 1, T.w - 6, 1, cla(Z.C.oro, .45)); },
    caraClip(Z, g) { elipse(Z, g, 0); },
    vivoAlto(Z) { const t = Z.t, w = Z.wu, h = Z.hu, per = 2 * (w + h) - 8, k = (t * 40) % per; let x, y; if (k < w - 4) { x = 2 + k; y = 2; } else if (k < w - 4 + h - 4) { x = w - 3; y = 2 + k - (w - 4); } else if (k < 2 * (w - 4) + h - 4) { x = w - 3 - (k - (w - 4 + h - 4)); y = h - 3; } else { x = 2; y = h - 3 - (k - (2 * (w - 4) + h - 4)); }
      RZ(Z, Math.round(x) - 1, Math.round(y), 3, 1, [255, 255, 240], .9); RZ(Z, Math.round(x), Math.round(y) - 1, 1, 3, [255, 255, 240], .9);
      const s = Z.L.slot; if (s && Math.floor(t * 2.3) % 5 === 0) RZ(Z, Math.round(s.x + s.w / 2 - 6) + 6, s.y - 10, 1, 1, [255, 255, 255]); } };

  /* ---------- LATÓN de hotel (Botones, Doña Paz; la caja fuerte de Don Caudal en acero; la placa del Pato de Oro): placa pulida con tornillos y letra grabada ---------- */
  F.laton = { entrada: 'gira', letra: 'grabado', sonido: 'metal', mayus: true,
    colores(S, id, K) { const m = K.col(S, id, 'metal', [214, 168, 72]); return { metal: m, luz: cla(m, .5), sombra: osc(m, .38), tinta: osc(m, .78), acento: K.col(S, id, 'acento', [200, 40, 50]), tabTinta: osc(m, .78), marca: osc(m, .6) }; },
    medidas: () => ({ slot: { x: 8, y: 8, w: 34, h: 34 } }),
    pinta(u, Z) { const { wu: w, hu: h, C, S } = Z, v = S.variante; caja(u, 0, 0, w, h, 3, C.sombra); caja(u, 1, 1, w - 2, h - 2, 2, C.metal);
      encima(u, () => { /* pulido: un brillo ancho en diagonal y pocas vetas finas */ for (let x = -h; x < w; x++) { const k = Math.abs(((x + 40) % 120) - 60) / 60; if (k > .7) for (let j = 0; j < h; j++) P(u, x + j, j, cssa(C.luz, (k - .7) * 1.4)); }
        for (let k = 0; k < 10; k++) R(u, 2 + Math.floor(hsh(k, 7) * 20), Math.floor(hsh(k, 5) * h), 20 + Math.floor(hsh(k, 8) * 60), 1, cssa(C.luz, .22));
        R(u, 1, 1, w - 2, 1, C.luz); R(u, 1, 1, 1, h - 2, C.luz); R(u, 1, h - 2, w - 2, 1, C.sombra); R(u, w - 2, 1, 1, h - 2, C.sombra);
        if (v === 'placa' || v === 'caja') marco(u, 3, 3, w - 6, h - 6, 1, 1, C.sombra);
        if (v === 'caja') for (let x = 6; x < w - 4; x += 8) { P(u, x, 5, C.luz); P(u, x, h - 6, C.luz); } });
      for (const [x, y] of [[2, 2], [w - 5, 2], [2, h - 5], [w - 5, h - 5]]) K.tornillo(u, x, y, C.metal);
      if (v === 'ascensor') { const cx = w - 26; K.semi(u, cx, 0, 14, 10, C.sombra); K.semi(u, cx, 0, 13, 9, C.metal); K.semi(u, cx, 0, 11, 7, [252, 238, 196]); for (let k = 0; k <= 6; k++) { const a = PI + k / 6 * PI; P(u, Math.round(cx + Math.cos(a) * 9.5 - .5), Math.round(Math.sin(a) * 6.5 - .5), C.sombra); } Z.dial = { x: cx, y: 0 }; }
      if (v === 'hotel') { const cx = w - 20; R(u, cx - 8, -2, 16, 2, [120, 120, 130]); K.semi(u, cx, -2, 7, 7, [176, 180, 192]); K.semi(u, cx, -2, 6, 6, [214, 218, 228]); R(u, cx - 3, -7, 2, 2, [255, 255, 255]); R(u, cx - 1, -11, 2, 3, [110, 110, 120]); Z.timbre = { x: cx }; }
      if (v === 'caja') { const cx = w - 18; K.semi(u, cx, 1, 8, 8, C.sombra); K.semi(u, cx, 1, 7, 7, [70, 74, 80]); K.semi(u, cx, 1, 5, 5, C.luz); Z.dial = { x: cx, y: 1 }; } },
    retrato(u, Z) { const s = Z.slot, C = Z.C; caja(u, s.x - 2, s.y - 2, s.w + 4, s.h + 4, 3, C.sombra); caja(u, s.x - 1, s.y - 1, s.w + 2, s.h + 2, 2, C.luz); caja(u, s.x, s.y, s.w, s.h, 2, osc(C.metal, .62)); },
    pestana(u, Z) { const T = Z.tab; caja(u, T.x, T.y, T.w, T.h, 2, Z.C.sombra); caja(u, T.x + 1, T.y + 1, T.w - 2, T.h - 2, 1, Z.C.metal); R(u, T.x + 2, T.y + 1, T.w - 4, 1, Z.C.luz); },
    vivoAlto(Z) { const t = Z.t, w = Z.wu, h = Z.hu, C = Z.C, v = Z.S.variante, L = Z.L;
      const k = (t % 4.4) / 1; if (k < 1) for (let j = 1; j < h - 1; j++) RZ(Z, Math.round(-6 + k * (w + 12) - j * .35), j, 2, 1, [255, 250, 220], .45);
      if (v === 'ascensor' && L.dial) { const a = PI + (.5 + .45 * Math.sin(t * .6)) * PI; for (let r = 0; r < 8; r++) RZ(Z, Math.round(L.dial.x + Math.cos(a) * r - .5), Math.round(L.dial.y + Math.sin(a) * r * .75 - .5), 1, 1, C.acento); RZ(Z, L.dial.x - 1, L.dial.y - 1, 2, 1, C.sombra); }
      if (v === 'caja' && L.dial) { const a = PI + (t * .7) % PI; RZ(Z, Math.round(L.dial.x - .5 + Math.cos(a) * 4), Math.round(L.dial.y - .5 + Math.sin(a) * 4), 1, 1, [40, 40, 44]); }
      if (v === 'hotel' && L.timbre) { const fin = Z.shown >= Z.d.txt.length && t - Z.d.t - Z.d.tw < .5; RZ(Z, L.timbre.x - 1, fin ? -10 : -11, 2, fin ? 2 : 3, [110, 110, 120]); if (fin) { RZ(Z, L.timbre.x - 9, -10, 2, 1, [255, 255, 255], .8); RZ(Z, L.timbre.x + 8, -10, 2, 1, [255, 255, 255], .8); } } } };

  /* ---------- AZULEJO del Gran Grifo: el baño de A.G.U.A.: azulejo blanco con cenefa azul, grifo de latón y gotas que resbalan ---------- */
  E.chorro = { letra(Z, K, n, x, y, age, gi) { if (age < .12) { G(Z, n, x, y - Math.round((1 - age / .12) * 3) * Z.p, Z.tinta, .5 + age * 4); } else G(Z, n, x, y, Z.tinta); if (age > .1 && age < .3) { const p = Z.p, a = 1 - (age - .1) / .2; Z.g.fillStyle = `rgba(90,160,230,${a})`; Z.g.fillRect(x - p, y + 10 * p, p, p); Z.g.fillRect(x + 5 * p, y + 10 * p, p, p); } } };
  F.azulejo = { entrada: 'cae', letra: 'chorro', sonido: 'gota', mayus: true,
    colores(S, id, K) { const a = K.col(S, id, 'acento', [50, 110, 200]); return { loza: [246, 248, 250], junta: [208, 214, 220], azul: a, laton: [214, 170, 74], tinta: [20, 36, 70], tabTinta: [255, 255, 255], marca: a }; },
    medidas: () => ({ slot: { x: 7, y: 8, w: 34, h: 34 }, tabX: 6 }),
    pinta(u, Z) { const { wu: w, hu: h, C } = Z; R(u, 0, 0, w, h, osc(C.junta, .2)); R(u, 1, 1, w - 2, h - 2, C.loza);
      encima(u, () => { for (let x = 1; x < w; x += 16) R(u, x, 1, 1, h - 2, C.junta); for (let y = 1; y < h; y += 16) R(u, 1, y, w - 2, 1, C.junta);
        for (let x = 1; x < w - 1; x++) { const k = (x >> 2) % 2; R(u, x, 1, 1, 3, k ? C.azul : mix(C.azul, C.loza, .5)); R(u, x, h - 4, 1, 3, k ? C.azul : mix(C.azul, C.loza, .5)); }
        for (let x = 6; x < w; x += 16) for (let y = 6; y < h - 4; y += 16) P(u, x, y, cssa([255, 255, 255], .9)); });
      const cx = w - 22; R(u, cx - 8, -5, 16, 5, osc(C.laton, .35)); R(u, cx - 7, -4, 14, 3, C.laton); R(u, cx - 7, -4, 14, 1, cla(C.laton, .4)); R(u, cx + 5, -1, 3, 4, C.laton); R(u, cx - 1, -9, 2, 4, osc(C.laton, .3)); R(u, cx - 5, -10, 10, 2, [200, 50, 50]); Z.cano = { x: cx + 6, y: 3 }; },
    retrato(u, Z) { const s = Z.slot, C = Z.C; R(u, s.x - 2, s.y - 2, s.w + 4, s.h + 4, C.azul); R(u, s.x - 1, s.y - 1, s.w + 2, s.h + 2, [255, 255, 255]); R(u, s.x, s.y, s.w, s.h, mix(C.azul, [255, 255, 255], .78)); },
    pestana(u, Z) { tabSimple(u, Z, Z.C.azul, osc(Z.C.azul, .4), 1); },
    vivoAlto(Z) { const t = Z.t, C = Z.C, c = Z.L.cano; if (c) { const ph = (t % 1.6) / 1.6; RZ(Z, c.x, c.y + Math.floor(ph * ph * 10), 1, 2, [110, 170, 235], 1 - ph * .8); }
      for (let k = 0; k < 2; k++) { const ph = (t * .12 + k * .5) % 1, x = k ? 3 : Z.wu - 4; RZ(Z, x, Math.round(5 + ph * (Z.hu - 12)), 1, 2, [150, 196, 240], .8 * Math.sin(ph * PI)); } } };

  /* ---------- PIZARRA de Molienda (Valeria): marco de madera, tiza con su polvo y la repisa con la tiza ---------- */
  F.pizarra = { entrada: 'cae', letra: 'tiza', sonido: 'tiza',
    colores(S, id, K) { return { pizarra: [36, 54, 46], madera: [146, 100, 58], tinta: [238, 238, 226], acento: K.col(S, id, 'acento', [236, 92, 124]), tabTinta: [238, 238, 226], marca: [238, 238, 226] }; },
    medidas: () => ({ slot: { x: 7, y: 7, w: 35, h: 36 }, tabX: 50, tabSube: 9 }),
    pinta(u, Z) { const { wu: w, hu: h, C } = Z; caja(u, 0, 0, w, h, 1, osc(C.madera, .35)); caja(u, 1, 1, w - 2, h - 2, 0, C.madera);
      encima(u, () => { for (let k = 0; k < 40; k++) R(u, Math.floor(hsh(k, 1) * w), [0, 1, h - 3, h - 2][k % 4], 3 + Math.floor(hsh(k, 2) * 8), 1, osc(C.madera, .2)); });
      R(u, 3, 3, w - 6, h - 6, C.pizarra); encima(u, () => { for (let k = 0; k < 10; k++) { const cx = hsh(k, 3) * w, cy = hsh(k, 4) * h; ovalo(u, Math.round(cx), Math.round(cy), 8 + Math.floor(hsh(k, 5) * 10), 3 + Math.floor(hsh(k, 6) * 3), cssa([255, 255, 255], .05)); } ruido(u, 3, 3, w - 6, h - 6, [255, 255, 255], .025, 111, .25); });
      R(u, 2, h - 2, w - 4, 3, osc(C.madera, .2)); R(u, 2, h - 2, w - 4, 1, cla(C.madera, .2)); R(u, w - 30, h - 3, 7, 1, [250, 250, 240]); R(u, w - 20, h - 4, 8, 2, [90, 70, 60]); R(u, w - 20, h - 4, 8, 1, [200, 200, 196]);
      const s = Z.slot; if (s) { for (let x = s.x - 1; x <= s.x + s.w; x += 2) { P(u, x, s.y - 1, C.tinta); P(u, x, s.y + s.h, C.tinta); } for (let y = s.y - 1; y <= s.y + s.h; y += 2) { P(u, s.x - 1, y, C.tinta); P(u, s.x + s.w, y, C.tinta); } for (const [i, j] of [[0, 1], [1, 0], [2, 1], [3, 0], [4, 1], [2, 2], [2, 3]]) P(u, s.x + s.w - 4 + i, s.y + s.h - 5 + j, C.acento); }
      const p = Z.p, M = BOCADILLO_M, c = mk((w + 2 * M.x) * p, (h + M.t + M.b) * p), g = c.getContext('2d'); g.fillStyle = css(C.pizarra); for (let k = 0; k < (w * h * p * p) * .05; k++) g.fillRect(Math.floor((M.x + 40 + hsh(k, 7) * (w - 44)) * p), Math.floor((M.t + 4 + hsh(k, 8) * (h - 8)) * p), 1, 1); Z.capas = { polvo: c }; },
    pestana(u, Z) { const T = Z.tab; R(u, T.x + 4, T.y - 2, 1, 3, [90, 70, 50]); R(u, T.x + T.w - 5, T.y - 2, 1, 3, [90, 70, 50]); caja(u, T.x, T.y, T.w, T.h, 1, osc(Z.C.madera, .35)); caja(u, T.x + 1, T.y + 1, T.w - 2, T.h - 2, 0, Z.C.pizarra); },
    polvoTexto(Z) { capaZ(Z, Z.L.capas.polvo, .8); },
    vivoAlto(Z) { const t = Z.t; for (let k = 0; k < 4; k++) { const ph = (t * .22 + hsh(k, 2)) % 1, x = 50 + Math.round(hsh(k, 3) * (Z.wu - 58) + Math.sin(t * 1.5 + k) * 2); RZ(Z, x, Math.round(4 + ph * (Z.hu - 8)), 1, 1, [255, 255, 255], .4 * Math.sin(ph * PI)); } } };

  /* ---------- CERA: las velas de la Academia: pergamino quemado, gotas del lacre de su casa y una llamita en la cinta ---------- */
  const CASAS = { brasa: [204, 54, 40], cobalto: [48, 88, 214], verdin: [36, 142, 78], ambar: [228, 156, 36], consejo: [212, 176, 88], apagador: [58, 56, 64] };
  F.cera = { entrada: 'despliega', letra: 'gotea', sonido: 'chispa',
    colores(S, id, K) { const E = typeof ELENCO !== 'undefined' && ELENCO[id], casa = S.casa || (E && E.house) || 'consejo', cera = CASAS[casa] || CASAS.consejo; return { papel: [238, 224, 186], tinta: [58, 38, 24], cera, tabTinta: sobre(cera), marca: cera }; },
    medidas: () => ({ slot: { x: 7, y: 7, w: 36, h: 36 } }),
    pinta(u, Z) { const { wu: w, hu: h, C } = Z; R(u, 0, 0, w, h, C.papel);
      encima(u, () => { ruido(u, 0, 0, w, h, [200, 170, 120], .06, 121, .5); for (let x = 0; x < w; x++) for (let y = 0; y < h; y++) { const d = Math.min(x, y, w - 1 - x, h - 1 - y); if (d < 3 && hsh(x * .8, y * 1.2 + 3) < .7 - d * .25) P(u, x, y, d === 0 ? [120, 80, 44] : [178, 136, 84]); } });
      for (let k = 0; k < 30; k++) { const side = k % 4, a = hsh(k, 5); u.clearRect(side < 2 ? Math.floor(a * w) : side === 2 ? 0 : w - 1, side === 0 ? 0 : side === 1 ? h - 1 : Math.floor(a * h), 1, 1); }
      R(u, 0, 0, w, 1, C.cera); for (let x = 3; x < w - 3; x += 7 + Math.floor(hsh(x, 3) * 9)) { const l = 1 + Math.floor(hsh(x, 4) * 5); R(u, x, 0, 2, l, C.cera); P(u, x + (hsh(x, 6) < .5 ? 0 : 1), l, osc(C.cera, .2)); P(u, x, 1, cla(C.cera, .4)); }
      const cx = w - 1, cy = 25; ovalo(u, cx, cy, 6, 7, osc(C.cera, .3)); ovalo(u, cx, cy, 5, 6, C.cera); anillo(u, cx, cy, 4, 5, 1, osc(C.cera, .22)); R(u, cx - 1, cy - 2, 2, 4, cla(C.cera, .35)); P(u, cx - 2, cy, cla(C.cera, .35)); P(u, cx + 1, cy - 3, cla(C.cera, .35)); },
    retrato(u, Z) { const s = Z.slot, C = Z.C, cx = s.x + s.w / 2, cy = s.y + s.h / 2; disco(u, cx, cy, s.w / 2, cssa(C.cera, 1)); for (let r = s.w / 2 - 1; r > 2; r--) disco(u, cx, cy, r, mix([255, 236, 180], [120, 70, 40], r / (s.w / 2) * .7)); },
    pestana(u, Z) { const T = Z.tab, c = Z.C.cera; R(u, T.x, T.y, T.w, T.h, c); R(u, T.x, T.y + T.h - 1, T.w, 1, osc(c, .3)); for (let j = 0; j < T.h; j++) { const k = Math.abs(j - (T.h - 1) / 2); u.clearRect(T.x, T.y + j, Math.max(0, 3 - Math.round(k)), 1); } R(u, T.x + T.w, T.y + 2, 1, T.h - 3, [240, 230, 200]); },
    caraClip(Z, g) { elipse(Z, g, -1); },
    vivoAlto(Z) { const T = Z.L.tab, t = Z.t; if (T) { const x = T.x + T.w, y = T.y + 1, f = Math.floor(t * 12), hh = 3 + (hsh(f, 1) < .5 ? 1 : 0); RZ(Z, x, y - hh, 1, hh, [255, 170, 60]); RZ(Z, x + (hsh(f, 2) < .5 ? 0 : -1), y - hh - 1, 1, 1, [255, 230, 120]); RZ(Z, x, y - 1, 1, 1, [255, 250, 210]); }
      const ph = (t % 5) / 5, dx = Math.round(20 + hsh(Math.floor(t / 5), 3) * (Z.wu - 40)); RZ(Z, dx, 0, 2, 1 + Math.floor(ph * 6), Z.C.cera, 1 - ph * .6); } };

  /* ---------- FANTASMA: la sábana de los Ulloa, translúcida, con el bajo que ondula y un eco en la letra ---------- */
  F.fantasma = { entrada: 'aparece', letra: 'eco', sonido: 'eco', alfa: 'suave', sombra: .14,
    colores(S, id, K) { const a = K.col(S, id, 'acento', [150, 120, 200]); return { ecto: [228, 238, 255], ectoO: [172, 192, 236], tinta: [34, 42, 96], eco: mix(a, [200, 214, 250], .5), acento: a, tabTinta: sobre(a), marca: a }; },
    medidas: () => ({ slot: { x: 7, y: 7, w: 36, h: 36 } }),
    pinta(u, Z) { const { wu: w, hu: h, C } = Z; caja(u, -1, -1, w + 2, h - 1, 10, cssa(C.ectoO, .5)); caja(u, 0, 0, w, h - 3, 9, cssa(C.ecto, .94));
      encima(u, () => { ruido(u, 0, 0, w, h, [255, 255, 255], .05, 131, .6); R(u, 6, 2, w - 12, 1, cssa([255, 255, 255], .8)); });
      Z.capas = { bajo: [0, 1, 2, 3].map(f => capa(Z, v => { for (let x = 0; x < w; x++) { const e = Math.round(2 + 2 * Math.sin(x * .32 + f * PI / 2)); v.fillStyle = cssa(C.ecto, .94); v.fillRect(x, h - 4, 1, e + 1); v.fillStyle = cssa(C.ectoO, .5); v.fillRect(x, h - 3 + e, 1, 1); } }, 'suave')) };
      if (Z.S._r.base === 'rosaura') for (let x = 10; x < w - 10; x += 4) disco(u, x, 0, 1, [255, 255, 250]); },
    retrato(u, Z) { const s = Z.slot, C = Z.C, cx = s.x + s.w / 2, cy = s.y + s.h / 2; disco(u, cx, cy, s.w / 2 + 1, cssa(C.ectoO, .55)); disco(u, cx, cy, s.w / 2 - 2, cssa([255, 255, 255], .6)); },
    pestana(u, Z) { const T = Z.tab, a = Z.C.acento; caja(u, T.x, T.y, T.w, T.h, 3, cssa(a, .95)); for (let x = T.x + 1; x < T.x + T.w - 1; x += 2) P(u, x, T.y + T.h, cssa([255, 255, 255], .8)); },
    mueve(Z) { return { dy: Math.sin(Z.t * 1.7) * .9 }; },
    vivoBajo(Z) { capaZ(Z, Z.L.capas.bajo[Math.floor(Z.t * 5) % 4], 1); } };

  /* ---------- GELATINA: el flan de Fermín: caramelo que gotea, plato, y todo tiembla un poco ---------- */
  F.gelatina = { entrada: 'boing', letra: 'tiembla', sonido: 'boing',
    colores(S, id, K) { return { flan: [250, 216, 124], caramelo: [148, 72, 22], carameloC: [204, 116, 44], plato: [244, 244, 240], tinta: [68, 34, 10], tabTinta: [255, 236, 200], marca: [148, 72, 22] }; },
    medidas: () => ({ slot: { x: 7, y: 9, w: 35, h: 34 }, tabX: 50 }),
    pinta(u, Z) { const { wu: w, hu: h, C } = Z; R(u, -5, h - 3, w + 10, 4, [210, 210, 204]); R(u, -5, h - 3, w + 10, 1, C.plato); R(u, -3, h, w + 6, 1, [180, 180, 176]);
      caja(u, 0, 0, w, h - 2, 7, osc(C.flan, .18)); caja(u, 1, 1, w - 2, h - 4, 6, C.flan);
      encima(u, () => { R(u, 0, 0, w, 6, C.caramelo); for (let x = 0; x < w; x++) { const l = x < 46 ? Math.floor(hsh(x * .3 | 0, 4) * 4) : Math.floor(hsh((x / 3) | 0, 5) * 3); R(u, x, 6, 1, l, C.caramelo); } R(u, 4, 1, w - 8, 1, C.carameloC); for (let k = 0; k < 10; k++) P(u, 6 + Math.floor(hsh(k, 2) * (w - 12)), 2 + (k % 2), [255, 230, 190]); R(u, 3, 12, 1, h - 20, cla(C.flan, .5)); ruido(u, 0, 8, w, h, osc(C.flan, .1), .04, 141, .6); }); },
    retrato(u, Z) { const s = Z.slot, cx = s.x + s.w / 2, cy = s.y + s.h / 2; disco(u, cx, cy, s.w / 2 + 1, [222, 222, 216]); disco(u, cx, cy, s.w / 2, [250, 250, 246]); anillo(u, cx, cy, s.w / 2 - 3, s.w / 2 - 3, 1, [226, 226, 220]); },
    pestana(u, Z) { const T = Z.tab; caja(u, T.x, T.y, T.w, T.h, 3, Z.C.caramelo); R(u, T.x + 2, T.y + 1, T.w - 4, 1, Z.C.carameloC); R(u, T.x + 4, T.y + T.h, 2, 2, Z.C.caramelo); R(u, T.x + T.w - 7, T.y + T.h, 2, 3, Z.C.caramelo); },
    caraClip(Z, g) { elipse(Z, g, -2); },
    mueve(Z) { const w = Math.sin(Z.t * 5.2) * .012; return { sy: 1 + w, sx: 1 - w * .6 }; } };

  /* ---------- POSTAL: borde de correo aéreo, el retrato es el sello (con su valor) y un matasellos de olas ---------- */
  F.postal = { entrada: 'cae', letra: 'trazo', sonido: 'papel',
    colores(S, id, K) { const sep = S.variante === 'sepia', sello = K.col(S, id, 'sello', [80, 140, 200]); return { carton: sep ? [234, 216, 182] : [248, 243, 228], tinta: sep ? [72, 46, 26] : [28, 40, 88], rojo: sep ? [168, 96, 70] : [204, 52, 52], azul: sep ? [120, 100, 80] : [42, 72, 164], sello: sep ? mix(sello, [200, 170, 130], .6) : sello, tabTinta: sep ? [72, 46, 26] : [28, 40, 88], marca: sep ? [168, 96, 70] : [204, 52, 52], sep }; },
    medidas: () => ({ slot: { x: 8, y: 9, w: 32, h: 32 }, tabX: 50, tabSube: 8 }),
    pinta(u, Z) { const { wu: w, hu: h, C } = Z; R(u, 0, 0, w, h, C.carton); for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) { const d = Math.min(x, y, w - 1 - x, h - 1 - y); if (d < 3) { const k = ((x + y) >> 2) % 4; P(u, x, y, k === 0 ? C.rojo : k === 2 ? C.azul : [252, 250, 244]); } }
      if (C.sep) { for (let x = 0; x < w; x += 2) { u.clearRect(x, 0, 1, 1); u.clearRect(x, h - 1, 1, 1); } for (let y = 0; y < h; y += 2) { u.clearRect(0, y, 1, 1); u.clearRect(w - 1, y, 1, 1); } }
      encima(u, () => ruido(u, 3, 3, w - 6, h - 6, [170, 150, 120], .03, 151, .4));
      const ox = Math.min(w - 40, (Z.tab ? Z.tab.x + Z.tab.w : 50) + 11); Z.olas = ox; anillo(u, ox - 4, 5, 4, 4, 1, cssa(C.tinta, .6)); },
    retrato(u, Z) { const s = Z.slot, C = Z.C; R(u, s.x - 3, s.y - 3, s.w + 6, s.h + 6, [252, 252, 248]); for (let x = s.x - 3; x < s.x + s.w + 3; x += 2) { u.clearRect(x, s.y - 3, 1, 1); u.clearRect(x, s.y + s.h + 2, 1, 1); } for (let y = s.y - 3; y < s.y + s.h + 3; y += 2) { u.clearRect(s.x - 3, y, 1, 1); u.clearRect(s.x + s.w + 2, y, 1, 1); }
      R(u, s.x, s.y, s.w, s.h, mix(C.sello, [255, 255, 255], .45)); R(u, s.x, s.y + s.h - 8, s.w, 8, mix(C.sello, [255, 255, 255], .2)); anillo(u, s.x + s.w + 1, s.y + s.h - 2, 7, 7, 1, cssa(C.tinta, .55)); },
    pestana(u, Z) { const T = Z.tab; R(u, T.x, T.y, T.w, T.h, [252, 250, 244]); for (let x = T.x; x < T.x + T.w; x++) { const k = (x >> 1) % 4; P(u, x, T.y, k === 0 ? Z.C.rojo : k === 2 ? Z.C.azul : [252, 250, 244]); P(u, x, T.y + T.h - 1, k === 0 ? Z.C.rojo : k === 2 ? Z.C.azul : [252, 250, 244]); } },
    rotulos(g, Z, K, pt) { const s = Z.slot; if (!s) return; const p = Z.p, txt = Z.C.sep ? '1962' : '2C'; K.texto(g, txt, (s.x + 1) * p, (s.y) * p - pt, pt, osc(Z.C.sello, .45)); },
    vivoBajo(Z) { const ox = Z.L.olas, f = Math.floor(Z.t * 3) % 4; if (ox === undefined) return; Z.g.fillStyle = cssa(Z.C.tinta, .6); for (let x = ox; x < ox + 34; x++) for (const y0 of [4, 6]) Z.g.fillRect(Z.x + x * Z.p, Z.y + (y0 + Math.round(Math.sin(x * .55 + f * PI / 2) * .9)) * Z.p, Z.p, Z.p); } };

  /* ---------- MIMBRE: el cesto de Tito, trenzado, con su paño y lo que lleva asomando por arriba ---------- */
  F.mimbre = { entrada: 'cae', letra: 'salta', sonido: 'mimbre',
    colores(S, id, K) { return { mimbre: [222, 180, 118], mimbreO: [168, 120, 70], mimbreC: [246, 214, 160], pano: [252, 244, 228], acento: K.col(S, id, 'acento', [200, 60, 60]), tinta: [62, 38, 20], tabTinta: [62, 38, 20], marca: [168, 120, 70] }; },
    medidas: () => ({ slot: { x: 8, y: 8, w: 34, h: 34 }, tabX: 6 }),
    pinta(u, Z) { const { wu: w, hu: h, C } = Z; caja(u, 0, 0, w, h, 4, C.mimbreO);
      for (let y = 1; y < h - 1; y++) for (let x = 1; x < w - 1; x++) { const d = Math.min(x, y, w - 1 - x, h - 1 - y); if (d > 5) continue; const cx = Math.floor(x / 3), cy = Math.floor(y / 3), hor = (cx + cy) % 2, ix = x % 3, iy = y % 3; P(u, x, y, hor ? (iy === 1 ? C.mimbreC : iy === 0 ? C.mimbre : C.mimbreO) : (ix === 1 ? C.mimbreC : ix === 0 ? C.mimbre : C.mimbreO)); }
      caja(u, 6, 6, w - 12, h - 12, 2, osc(C.mimbreO, .3)); caja(u, 6, 7, w - 12, h - 13, 2, C.pano); encima(u, () => { for (let x = 6; x < w - 6; x++) { if ((x >> 1) % 2) { P(u, x, 7, C.acento); P(u, x, h - 7, C.acento); } } for (let y = 7; y < h - 6; y++) if ((y >> 1) % 2) { P(u, 6, y, C.acento); P(u, w - 7, y, C.acento); } }); },
    retrato(u, Z) { const s = Z.slot, C = Z.C, cx = s.x + s.w / 2, cy = s.y + s.h / 2; disco(u, cx, cy, s.w / 2 + 1, C.mimbreO); for (let k = 0; k < 60; k++) { const a = k / 60 * TAU; P(u, Math.round(cx + Math.cos(a) * (s.w / 2) - .5), Math.round(cy + Math.sin(a) * (s.w / 2) - .5), k % 2 ? C.mimbreC : C.mimbre); } disco(u, cx, cy, s.w / 2 - 2, [252, 236, 210]); },
    pestana(u, Z) { const T = Z.tab; caja(u, T.x, T.y, T.w, T.h, 1, [120, 80, 44]); caja(u, T.x + 1, T.y + 1, T.w - 2, T.h - 2, 0, [214, 170, 116]); disco(u, T.x + 3, T.y + 5, 1, [90, 60, 30]); },
    vivoAlto(Z) { const t = Z.t, w = Z.wu; const cosas = [[w - 40, [130, 60, 140]], [w - 33, [150, 70, 160]], [w - 26, [214, 150, 80]], [w - 18, [130, 60, 140]]];
      cosas.forEach(([x, c], k) => { const dy = Math.round(Math.sin(t * 2.4 + k * 1.3) * .8), r = k === 2 ? 4 : 3; for (let j = -r; j < r; j++) { const hw = Math.round(Math.sqrt(Math.max(0, r * r - (j + .5) * (j + .5)))) + (k === 2 ? 2 : 0); RZ(Z, x - hw, -1 + j + dy, 2 * hw, 1, j < -r + 2 ? cla(c, .25) : c); } RZ(Z, x - 1, -1 - r + dy, 1, 1, [255, 255, 255], .8); }); } };

  /* ---------- APARATO: la radio de Lola, la tele de Doña Teletienda, la centralita de Doña Clavija y la expendedora de Don Tarifa ---------- */
  F.aparato = { entrada: 'pop', letra: 'senal', sonido: 'estatica',
    colores(S, id, K) { const v = S.variante, caja = K.col(S, id, 'caja', [200, 120, 160]);
      if (v === 'tele') return { caja, panel: [36, 48, 56], tinta: [232, 244, 248], estatica: [160, 200, 220], tabTinta: [250, 240, 220], marca: [232, 244, 248] };
      return { caja, panel: v === 'expendedora' ? [240, 244, 248] : [252, 238, 216], tinta: [40, 26, 34], estatica: [130, 120, 120], tabTinta: sobre(caja), marca: osc(caja, .3) }; },
    medidas: (S) => ({ slot: { x: 7, y: 7, w: 35, h: 36 }, tx: 51, der: 10, tabX: S.variante === 'radio' ? 8 : 6 }),
    pinta(u, Z) { const { wu: w, hu: h, C, S } = Z, v = S.variante, c = C.caja;
      const r = v === 'radio' ? 8 : v === 'tele' ? 4 : 2; caja(u, 0, 0, w, h, r, osc(c, .35)); caja(u, 1, 1, w - 2, h - 2, r - 1, c); encima(u, () => { R(u, 0, 1, w, 1, cla(c, .3)); ruido(u, 0, 0, w, h, osc(c, .2), .05, 161, .5); if (v === 'centralita') for (let k = 0; k < 30; k++) R(u, Math.floor(hsh(k, 1) * w), Math.floor(hsh(k, 2) * h), 6, 1, osc(c, .18)); });
      if (v === 'tele') { caja(u, 46, 3, w - 52, h - 6, 5, [20, 24, 28]); caja(u, 47, 4, w - 54, h - 8, 4, C.panel); R(u, 50, 5, w - 60, 1, cssa([255, 255, 255], .2)); for (const y of [12, 22]) { disco(u, w - 3, y, 1, osc(c, .5)); } }
      else caja(u, 46, 4, w - 51, h - 8, 2, C.panel);
      if (v === 'radio') { const cx = w - 26; R(u, cx - 16, -6, 32, 7, [250, 240, 214]); marco(u, cx - 17, -7, 34, 9, 2, 1, osc(c, .35)); for (let k = 0; k < 15; k++) R(u, cx - 14 + k * 2, -5 + (k % 5 ? 2 : 0), 1, k % 5 ? 2 : 4, [100, 80, 80]); Z.dial = { x: cx }; }
      if (v === 'centralita') { for (let x = 50; x < w - 6; x += 7) { disco(u, x, -2, 2, [196, 160, 80]); P(u, x - 1, -3, [20, 16, 14]); P(u, x, -3, [20, 16, 14]); P(u, x - 1, -2, [20, 16, 14]); P(u, x, -2, [20, 16, 14]); } R(u, 46, -5, w - 50, 1, osc(c, .3)); for (let y = 0; y < h + 6; y++) { const x = w + Math.round(Math.sin(y * .22) * 2); P(u, x, -2 + y, [200, 50, 50]); } Z.lamp = true; }
      if (v === 'expendedora') { R(u, w - 34, -7, 26, 9, [20, 10, 10]); marco(u, w - 35, -8, 28, 11, 1, 1, osc(c, .4)); R(u, w - 5, 18, 2, 10, [40, 44, 52]); R(u, w - 5, 18, 2, 1, [200, 206, 214]); Z.precio = { x: w - 34 }; } },
    retrato(u, Z) { const s = Z.slot, C = Z.C, v = Z.S.variante, cx = s.x + s.w / 2, cy = s.y + s.h / 2;
      if (v === 'radio') { disco(u, cx, cy, s.w / 2 + 1, [220, 220, 226]); disco(u, cx, cy, s.w / 2 - 1, [176, 150, 120]); for (let y = -16; y < 17; y += 3) R(u, cx - 15, cy + y, 30, 1, [150, 124, 96]); disco(u, cx, cy, s.w / 2 - 5, [244, 226, 200]); return; }
      if (v === 'tele') { caja(u, s.x - 1, s.y - 1, s.w + 2, s.h + 2, 5, [20, 24, 28]); caja(u, s.x, s.y, s.w, s.h, 4, [70, 96, 110]); return; }
      R(u, s.x - 1, s.y - 1, s.w + 2, s.h + 2, osc(C.caja, .45)); R(u, s.x, s.y, s.w, s.h, v === 'expendedora' ? [210, 230, 240] : [236, 222, 196]); },
    pestana(u, Z) { const T = Z.tab, c = Z.C.caja; caja(u, T.x, T.y, T.w, T.h, 2, osc(c, .4)); caja(u, T.x + 1, T.y + 1, T.w - 2, T.h - 2, 1, c); },
    caraClip(Z, g) { if (Z.S.variante === 'radio') elipse(Z, g, -5); else hueco(Z, g); },
    vivoAlto(Z) { const t = Z.t, v = Z.S.variante, L = Z.L, C = Z.C, p = Z.p;
      if (v === 'radio' && L.dial) { const x = Math.round(L.dial.x + Math.sin(t * .45) * 6 + 4); RZ(Z, x, -6, 1, 7, [220, 30, 40]); }
      if (v === 'tele') { const y = 4 + ((t * 14) % (Z.hu - 8)); RZ(Z, 47, y, Z.wu - 54, 1, [255, 255, 255], .07); if (!L.capas) L.capas = {}; if (!L.capas.lineas) { const M = BOCADILLO_M, c = mk((Z.wu + 2 * M.x) * p, (Z.hu + M.t + M.b) * p), g = c.getContext('2d'); g.fillStyle = 'rgba(0,0,0,.22)'; for (let y2 = (M.t + 4) * p; y2 < (M.t + Z.hu - 4) * p; y2 += 2) g.fillRect((M.x + 47) * p, y2, (Z.wu - 54) * p, 1); L.capas.lineas = c; } capaZ(Z, L.capas.lineas, 1); }
      if (v === 'centralita') for (let k = 0; k < 6; k++) { const on = hsh(k, Math.floor(t * 2.5)) < .35; RZ(Z, 49 + k * 7, -6, 1, 1, on ? [255, 220, 90] : [120, 100, 60]); }
      if (v === 'expendedora' && L.precio) { const s = Z.S.sello || '1,00', pt = Math.max(2, p - 1); if (Math.floor(t * 2) % 4) K.texto(Z.g, s, Z.x + (L.precio.x + 2) * p, Z.y - 7 * p - pt, pt, [255, 60, 50]); } } };

  /* ---------- ESPEJO de peluquería (Don Nack y Rulo): marco con bombillas que se encienden en cadena y letras que llegan del revés ---------- */
  F.espejo = { entrada: 'gira', letra: 'espejo', sonido: 'tijera',
    colores(S, id, K) { const a = K.col(S, id, 'acento', [226, 184, 78]); return { espejo: [210, 218, 228], marco: a, bombilla: [255, 236, 180], tinta: [24, 26, 36], tabTinta: [24, 26, 36], marca: osc(a, .3) }; },
    medidas: () => ({ slot: { x: 8, y: 8, w: 33, h: 34 }, tabX: 8 }),
    pinta(u, Z) { const { wu: w, hu: h, C } = Z; caja(u, 0, 0, w, h, 3, osc(C.marco, .4)); caja(u, 1, 1, w - 2, h - 2, 2, C.marco); R(u, 1, 1, w - 2, 1, cla(C.marco, .4)); caja(u, 4, 4, w - 8, h - 8, 2, C.espejo);
      encima(u, () => { for (const x0 of [w - 9, 44]) { linea(u, x0, h - 5, x0 + 6, 5, cssa([255, 255, 255], .75)); linea(u, x0 + 2, h - 5, x0 + 8, 5, cssa([255, 255, 255], .4)); } R(u, 4, 4, w - 8, 1, cssa([255, 255, 255], .5)); });
      Z.bombs = []; for (let x = 8; x < w - 6; x += 12) { Z.bombs.push([x, 1]); Z.bombs.push([x, h - 3]); } for (const [x, y] of Z.bombs) { disco(u, x + 1, y + 1, 2, [150, 130, 96]); R(u, x, y, 2, 2, [214, 200, 160]); } },
    retrato(u, Z) { const s = Z.slot, C = Z.C, cx = s.x + s.w / 2, cy = s.y + s.h / 2; anillo(u, cx, cy, s.w / 2 + 1, s.h / 2 + 1, 2, C.marco); ovalo(u, cx, cy, s.w / 2 - 1, s.h / 2 - 1, cla(C.espejo, .3)); },
    pestana(u, Z) { const T = Z.tab; caja(u, T.x, T.y, T.w + 4, T.h, 1, [60, 60, 70]); caja(u, T.x + 1, T.y + 1, T.w - 2, T.h - 2, 0, [252, 252, 252]); for (let j = 1; j < T.h - 1; j++) for (let i = 0; i < 3; i++) { const k = (i + j) % 3; P(u, T.x + T.w + i, T.y + j, k === 0 ? [214, 40, 50] : k === 1 ? [255, 255, 255] : [40, 70, 180]); } },
    caraClip(Z, g) { elipse(Z, g, -1); },
    vivoAlto(Z) { const t = Z.t, B = Z.L.bombs || [], f = Math.floor(t * 5); B.forEach(([x, y], k) => { if (((k >> 1) + f) % 3 !== 0) { RZ(Z, x - 2, y - 2, 6, 6, [255, 236, 170], .3); RZ(Z, x - 1, y - 1, 4, 4, [255, 240, 190], .5); RZ(Z, x, y, 2, 2, [255, 255, 236]); } }); } };

  /* ---------- HERBARIO: el pliego de Hortensia con su helecho prensado (y la maceta lofi de Brote) ---------- */
  F.herbario = { entrada: 'cae', letra: 'brota', sonido: 'hoja',
    colores(S, id, K) { const a = K.col(S, id, 'acento', [80, 150, 80]); return { papel: [244, 240, 226], verde: a, verdeO: osc(a, .35), tinta: [30, 52, 34], barro: [204, 112, 70], tabTinta: [30, 52, 34], marca: a }; },
    medidas: () => ({ slot: { x: 7, y: 8, w: 34, h: 34 }, tabX: 6, der: 11 }),
    pinta(u, Z) { const { wu: w, hu: h, C, S } = Z; R(u, 0, 0, w, h, osc(C.papel, .14)); R(u, 1, 1, w - 2, h - 2, C.papel); encima(u, () => { ruido(u, 0, 0, w, h, [170, 160, 120], .04, 171, .4); if (S.variante === 'maceta') { R(u, 1, h - 5, w - 2, 4, C.barro); R(u, 1, h - 5, w - 2, 1, cla(C.barro, .3)); } });
      K.cinta(u, w - 9, h - 14, 7, 4); K.cinta(u, w - 10, 12, 7, 4);
      if (S.variante === 'maceta') for (const [x, y] of [[w - 30, -4], [w - 46, -2]]) { R(u, x, y, 1, 5, C.tinta); R(u, x - 2, y + 4, 2, 2, C.tinta); R(u, x, y, 3, 1, C.tinta); } },
    retrato(u, Z) { const s = Z.slot, C = Z.C, cx = s.x + s.w / 2, cy = s.y + s.h / 2; disco(u, cx, cy, s.w / 2, mix(C.verde, C.papel, .75)); for (let k = 0; k < 28; k++) { const a = k / 28 * TAU, r = s.w / 2 - .5; P(u, Math.round(cx + Math.cos(a) * r - .5), Math.round(cy + Math.sin(a) * r - .5), k % 2 ? C.verde : C.verdeO); P(u, Math.round(cx + Math.cos(a + .1) * (r + 1) - .5), Math.round(cy + Math.sin(a + .1) * (r + 1) - .5), C.verde); } },
    pestana(u, Z) { tabSimple(u, Z, [252, 250, 240], Z.C.verdeO, 0); R(u, Z.tab.x + 1, Z.tab.y + Z.tab.h - 2, Z.tab.w - 2, 1, Z.C.verde); },
    vivoAlto(Z) { const t = Z.t, w = Z.wu, h = Z.hu, C = Z.C; for (let y = h + 2; y > -9; y--) { const k = clamp((h - y) / (h + 9)), sw = Math.round(Math.sin(t * 1.1 + y * .08) * 1.4 * k), x = w - 5 + sw; RZ(Z, x, y, 1, 1, C.verdeO);
        if (y % 3 === 0 && y < h - 1) { const l = Math.max(1, Math.round(3.5 * Math.sin(PI * (1 - k) * .9 + .2))); for (let i = 1; i <= l; i++) { RZ(Z, x + i, y - Math.floor(i / 2), 1, 1, i === l ? C.verde : C.verdeO); RZ(Z, x - i, y - Math.floor(i / 2), 1, 1, i === l ? C.verde : C.verdeO); } } } } };
}
