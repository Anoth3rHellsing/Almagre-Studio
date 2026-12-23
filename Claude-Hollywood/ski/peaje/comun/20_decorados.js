/* PEAJE · los tres decorados, iguales en los dos cortos. Tarde dorada; el puente cruza un barranco con río */
/* 1 · la entrada: el camino llega por la izquierda, tuerce ante la garita y el puente se va hacia el fondo */
function montaEntrada(p) {
  const ces = M.cesped({ c: CESPED }), roc = rocaMat(), tab = M.tablones({ c: [164, 116, 76] });
  p.suelo({ x: [-3600, 3600], z: [-700, 360], mat: ces }).suelo({ x: [-3600, 80], z: [150, 300], y: .4, mat: M.arena({ c: CAMINO }) }).suelo({ x: [-80, 80], z: [150, 360], y: .5, mat: M.arena({ c: CAMINO }) });
  if (K.hondo2D) p.suelo({ x: [-3600, 3600], z: [360, 540], y: -K.hondo, mat: M.arena({ c: [122, 96, 74] }) });   /* en 2D el agua se pinta después de TODOS los suelos: si empieza pegada a la orilla, la tapa. Se separa con una franja de barro */
  p.suelo({ x: [-3600, 3600], z: [K.hondo2D ? 530 : 360, 1060], y: -K.hondo, mat: M.agua() }).en({ en: [0, -K.hondo, 0] }, q => q.muro({ de: [-3600, 1060], a: [3600, 1060], alto: K.hondo, mat: roc }));   /* K.hondo: en 2D todos los suelos van detrás de todos los muros, y un muro más hondo de lo que se ve taparía la hierba de delante · el muro, dentro de un grupo bajado: en 2.5D la base de p.muro es «y0» y «y» se ignora */
  p.suelo({ x: [-3600, 3600], z: [1060, 3000], mat: M.cesped({ c: [140, 148, 82] }) }).suelo({ x: [-80, 80], z: [1060, 2600], y: .5, mat: M.arena({ c: CAMINO }) });
  p.fondo('montes', { z: 4300, alto: 1250, ancho: 9000, color: [104, 96, 158], nieve: true }).fondo('bosque', { z: 2950, alto: 430, ancho: 6000, color: [112, 118, 96] });
  p.caja({ x: [-78, 78], y: [-16, 5], z: [352, 1066], mat: M.madera({ c: [120, 82, 58] }), caras: { arriba: tab }, id: 'puente' });
  for (let i = 0; i < 6; i++) for (const s of [-1, 1]) p.caja({ x: [s * 74 - 5, s * 74 + 5], y: [0, 92], z: [372 + i * 132, 382 + i * 132], mat: M.madera({ c: [116, 78, 56] }) }); for (const s of [-1, 1]) p.caja({ x: [s * 74 - 3, s * 74 + 3], y: [78, 86], z: [372, 1040], mat: M.madera({ c: [170, 124, 84] }) });
  p.cosa(garita(), { en: [205, 318], id: 'garita' }).cosa(posteB(), { en: [104, 338], id: 'poste' }).cosa('cartel', { en: [-440, 322], txt: 'PEAJE\nSE COBRA\nPOR EL ANCHO', alto: 176, id: 'letrero' });
  p.cosa('barril', { en: [300, 312] }).cosa('cajon', { en: [345, 326], alto: 50 }).cosa('farol', { en: [118, 1100] });
  [['arbol', -640, 345, 390, 2], ['pino', -860, 330, 360, 1], ['arbol', 560, 330, 350, 3], ['pino', 720, 345, 420, 2], ['pino', 930, 330, 330, 4], ['arbol', -1050, 320, 420, 5]].forEach(([n, x, z, h, s]) => p.cosa(n, { en: [x, z], alto: h, sem: s, mece: .6, color: n === 'arbol' ? [186, 130, 62] : [84, 110, 84] }));
  const r = mulberry32(7); for (let i = 0; i < 30; i++) { const x = (r() - .5) * 5200, z = 1200 + r() * 1500; if (Math.abs(x) > 170) p.cosa(r() < .5 ? 'pino' : 'arbol', { en: [x, z], alto: 300 + (i % 4) * 45, sem: i % 4 + 1, color: i % 2 ? [174, 126, 66] : [92, 114, 84] }); }
  for (let i = 0; i < 26; i++) { const x = -1500 + i * 118; if (Math.abs(x) > 130) p.cosa(i % 5 ? 'hierba' : 'mata', { en: [x, 338 + i % 3 * 6], sem: i % 4 + 1, mece: 1, color: [158, 150, 76] }); } for (let i = 0; i < 12; i++) p.cosa('hierba', { en: [-1200 + i * 215, 92 - i % 3 * 16], sem: i % 4 + 1, mece: 1, color: [150, 146, 70] });
  p.cosa('roca', { en: [-560, 336], ancho: 110 }).cosa('roca', { en: [430, 338], ancho: 70, sem: 3 });
}
const luzTarde = (h = 17.4, o = {}) => horaLuz(h, { az: 215, el: 30, k: 1.08, niebla: { k: .11, col: K.niebla }, ...o });
/* 2 · el contraplano: lo que ve el peajero al mirar por donde ha venido SKI */
function montaCamino(p) {
  p.suelo({ x: [-3600, 3600], z: [-700, 3400], mat: M.cesped({ c: CESPED }) }).suelo({ x: [-60, 110], z: [-700, 3390], y: .4, mat: M.arena({ c: CAMINO }) });
  p.fondo('montes', { z: 4400, alto: 1000, ancho: 9000, color: [112, 96, 156], nieve: true }).fondo('bosque', { z: 3350, alto: 330, ancho: 6200, color: [140, 118, 88] });
  p.caja({ x: [-156, -54], y: [0, 46], z: [96, 176], mat: M.tablones({ c: [150, 104, 68] }), id: 'tarima' });
  const r = mulberry32(21); for (let i = 0; i < 34; i++) { const z = 620 + r() * 2300, x = (r() < .5 ? -1 : 1) * (330 + r() * (400 + z * .6)); p.cosa(r() < .42 ? 'pino' : 'arbol', { en: [x, z], alto: 300 + (i % 4) * 42, sem: i % 4 + 1, mece: .5, color: i % 3 ? [184, 130, 62] : [92, 114, 80] }); }
  for (let i = 0; i < 40; i++) { const x = (r() - .5) * 2600, z = 200 + r() * 1500; if (x < -90 || x > 140) p.cosa(i % 6 ? 'hierba' : 'mata', { en: [x, z], sem: i % 4 + 1, mece: 1, color: [160, 150, 74] }); } p.cosa('valla', { en: [420, 420], ancho: 420 }).cosa('valla', { en: [-520, 430], ancho: 420 }).cosa('roca', { en: [240, 330] });
}
/* 3 · el puente de lado, sobre el río, y la otra orilla (x > 760) */
function montaPuente(p) {
  const ces = M.cesped({ c: CESPED }), roc = rocaMat(), tab = M.tablones({ c: [168, 118, 76] }), W1 = 760;
  p.suelo({ x: [-W1, W1], z: [-900, 3400], y: -330, mat: M.agua() });
  p.en({ en: [0, -330, 0] }, q => q.muro({ de: [-W1, -900], a: [-W1, 3400], alto: 330, mat: roc }).muro({ de: [W1, 3400], a: [W1, -900], alto: 330, mat: roc }).muro({ de: [-W1, 3398], a: [W1, 3398], alto: 330, mat: roc }));
  p.suelo({ x: [-4200, -W1], z: [-900, 3400], mat: ces }).suelo({ x: [W1, 5200], z: [-900, 3400], mat: ces }).suelo({ x: [-4200, -W1], z: [190, 350], y: .4, mat: M.arena({ c: CAMINO }) }).suelo({ x: [W1, 5200], z: [190, 350], y: .4, mat: M.arena({ c: CAMINO }) });
  p.fondo('montes', { z: 4600, alto: 1350, ancho: 9600, color: [104, 84, 150], nieve: true }).fondo('bosque', { z: 3380, alto: 360, ancho: 7000, color: [128, 106, 92] });
  p.caja({ x: [-W1 - 20, W1 + 20], y: [-14, 5], z: [200, 340], mat: M.madera({ c: [122, 82, 58] }), caras: { arriba: tab }, id: 'puente' });
  for (const x of [-400, 0, 400]) p.cosa(caballete(), { en: [x, -14, 268], sombra: false }); if (!K.hondo2D) for (let i = 0; i < 8; i++) p.cosa(cuerda(), { en: [-W1 + i * 190, 5, 334], sombra: false });
  const r = mulberry32(5); for (let i = 0; i < 30; i++) { const s = i % 2 ? 1 : -1, z = 430 + r() * 2200, x = s * (W1 + 90 + r() * 1700); p.cosa(r() < .45 ? 'pino' : 'arbol', { en: [x, z], alto: 300 + (i % 4) * 45, sem: i % 4 + 1, mece: .5, color: i % 3 ? [190, 122, 60] : [96, 104, 84] }); }
  for (let i = 0; i < 22; i++) p.cosa(i % 5 ? 'hierba' : 'mata', { en: [W1 + 60 + i * 74, i % 2 ? 372 : 384], sem: i % 4 + 1, mece: 1, color: [164, 142, 74] }).cosa('hierba', { en: [-W1 - 60 - i * 90, 380], sem: i % 3 + 1, mece: 1, color: [164, 142, 74] }); for (let i = 0; i < 9; i++) p.cosa('hierba', { en: [W1 + 90 + i * 190, 150 - i % 2 * 18], sem: i % 4 + 1, mece: 1, color: [150, 132, 68] });
  p.cosa('cartel', { en: [850, 366], txt: 'SALIDA\nSE COBRA\nPOR EL ALTO', alto: 186, id: 'letrero2' }).cosa('farol', { en: [1010, 372] }).cosa('roca', { en: [1420, 380], ancho: 120 }).cosa('banco', { en: [1560, 372] });
}
