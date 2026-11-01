/* =====================================================================
   ¿TRUCO O PATO? · ACTO III · LA NOCHE: EL DESFILE EN LA PLAZA (un primer plano por personaje, cada uno con su tema)
   Y EL PASAJE DEL TERROR EN LA MANSIÓN ULLOA (Fermín de guía, Botones y su Ascensor del Miedo, el «¡Buu!» de Pituca que no funciona)
   ===================================================================== */
/* los primeros planos del desfile: [id, línea, ánimo, cara] · cada uno dura DES.CUD segundos (la lista manda en la música: 65_musica.js) */
const CUS_TP = [
  ['beige', '¡Helados de calabaza! ¡En fila, por favor!', null, { party: true, happy: true }],
  ['tempano', 'Granizado de calabaza. A cuatro grados.', null, { happy: true }],
  ['secamanos', '¡Castañas calentitas! ¡Fuuu!', null, { happy: true, blow: true }],
  ['tarifa', '¿Truco o tarifa? Hoy... gratis.', null, { laugh: true }],
  ['duplex', '¡Un disfraz para ti! ¡Y otro! ¡Y otro!', 'prisa', { happy: true, print: true }],
  ['caudal', 'Su abrigo, caballero. Custodiado.', 'lento', { happy: true }],
  ['lola', '¡Almagre! ¡Feliz Noche de Ánimas desde el quiosco!', 'prisa', { happy: true, phones: true, sing: true }],
  ['valeria', '¡Buñuelos recién hechos! ¡Con masa de la jaula!', null, { happy: true }],
  ['tetera', 'Linternas-calabaza, cielo. Hechas en casa.', null, { happy: true }],
  ['prospero', '¡Feliz Noche de Ánimas, vecinos!', 'prisa', { happy: true }],
  ['rosaura', 'Una noche preciosa para estar muerta, naturalmente.', 'fantasma', { laugh: true }],
  ['lina', '¡Lagos! ¡Lina Lagos!', 'prisa', { happy: true }],
  ['fermin', '¡Pasaje del Terror a las diez! ¡Ya sé hacerlo!', null, { sheet: true }],
  ['pipaOro', '¡Truco o trato!', 'prisa', { happy: true }],
  ['severino', 'Doy fe: es la mejor Noche de Ánimas.', null, { happy: true, lantern: true }],
];
CUS_TP.forEach(([id, txt, mood, face], i) => DLG.push({ t: DES.CU + i * DES.CUD + .5, who: id === 'pipaOro' ? 'pipa' : id, mood: mood ?? undefined, txt, face, hold: .2 }));
DLG.push({ t: 390.6, who: 'lina', txt: 'Jefe, ¿no se disfraza?', face: { happy: true }, hold: .2 }, { t: 393.4, who: 'ramiro', mood: 'tecnico', txt: 'Voy de pato.', face: {}, hold: .3 },
  { t: 395.8, who: 'lina', txt: 'Ya. Como siempre.', face: {}, hold: .4 });
LABELS.push({ t0: 304.8, t1: 308.6, big: '21:00', small: 'NOCHE DE ÁNIMAS', col: '#ffa860' });
/* dónde está cada uno en la plaza de noche (el vendedor, al lado de su puesto, hacia el centro) */
const vendTP = P => [P.x + (P.x < 0 ? 1 : -1) * ((P.w ?? 180) / 2 + 46), P.z - 40];
const NOCHE_TP = (() => { const M = {}; for (const P of PUESTOS_TP) M[P.id] = vendTP(P);
  Object.assign(M, { lola: [PZ.KI.x, PZ.KI.z - 60, 70], valeria: [330, 700], teo: [430, 690], tetera: [-330, 760], prospero: [-150, 660], clemencia: [-60, 680], rosaura: [560, 960, 30], evaristo: [660, 1020, 30], pituca: [470, 1000, 30],
    lina: [-60, 520], fermin: [-520, 560], pipaOro: [140, 500], titoOro: [220, 520], severino: [-640, 470], ramiro: [960, 440], bruno: [40, 820], hortensia: [-260, 980] }); return M; })();
/* toda la gente de la fiesta (f: caras por id) */
function genteNocheTP(put_, t, f = {}, o = {}) { const N = { ...NOCHE_TP, ...(o.pos || {}) }, F = id => ({ ...(f[id] || {}) });
  for (const id of ['beige', 'tempano', 'tarifa', 'duplex', 'caudal']) vecTP(put_, t, id, { happy: true, ...(id === 'beige' ? { party: true } : {}), ...(id === 'caudal' ? { spin: Math.floor(t) } : {}), ...(id === 'duplex' ? { print: Math.floor(t * 2) % 2 === 0 } : {}), ...F(id) }, N[id][0], N[id][1], { flip: N[id][0] > 0 });
  put_(N.secamanos[1], () => baronDraw(t, N.secamanos[0], 50, N.secamanos[1], { blink: blinkAt(t, 31), talk: hablaTP('secamanos', t), happy: true, ...F('secamanos') }, { flip: true }));
  vecTP(put_, t, 'lola', { happy: true, phones: true, sing: Math.floor(t * 2) % 2 === 0, ...F('lola') }, N.lola[0], N.lola[1], { y: N.lola[2] });
  vecTP(put_, t, 'valeria', { happy: true, ...F('valeria') }, N.valeria[0], N.valeria[1], { flip: false, after: () => gorroTP('brujaV', 'valeria', {}, N.valeria[0], 0, N.valeria[1]) });
  vecTP(put_, t, 'teo', { happy: true, ...F('teo') }, N.teo[0], N.teo[1], { flip: true, after: () => { gorroTP('cuernos', 'teo', {}, N.teo[0], 0, N.teo[1], { dy: 2, flip: true }); bandejaTP(N.teo[0] - 30, 36, N.teo[1] - 2, 1, o.buñuelos ?? 12, t, { steam: true }); } });
  vecTP(put_, t, 'tetera', { ...F('tetera') }, N.tetera[0], N.tetera[1], { after: () => { gorroTP('bruja', 'tetera', {}, N.tetera[0], 0, N.tetera[1]); for (let i = 0; i < 3; i++) calabazaTP(t, N.tetera[0] + 50 + i * 26, 0, N.tetera[1] - 6, .55, 1, i + 4); } });
  vecTP(put_, t, 'prospero', { happy: true, ...F('prospero') }, N.prospero[0], N.prospero[1], {}); vecTP(put_, t, 'clemencia', { happy: true, ...F('clemencia') }, N.clemencia[0], N.clemencia[1], { flip: true, after: () => gorroTP('cuernos', 'clemencia', {}, N.clemencia[0], 0, N.clemencia[1], { dy: 2 }) });
  for (const id of ['rosaura', 'evaristo', 'pituca']) if (!(o.sin || []).includes(id)) vecTP(put_, t, id, { laugh: Math.floor(t / 3 + N[id][0]) % 3 === 0, ...F(id) }, N[id][0], N[id][1], { y: N[id][2], a: .85, shadow: false, flip: true });
  if (!(o.sin || []).includes('lina')) { const Li = o.linaAt || N.lina; vecTP(put_, t, 'lina', { happy: true, ...F('lina') }, Li[0], Li[1], { flip: o.linaFlip, after: () => gorroTP('fedora', 'lina', {}, Li[0], 0, Li[1], { dy: 2, flip: o.linaFlip }) }); }
  vecTP(put_, t, 'fermin', { sheet: true, legL: Math.floor(t * 3) % 2, ...F('fermin') }, N.fermin[0] + trem(t, .6), N.fermin[1], { after: () => { const p = PJ(N.fermin[0] + 50, -70, N.fermin[1] - 4), s = PS(N.fermin[1]); ctx.fillStyle = 'rgb(90,60,40)'; ctx.fillRect(p[0] - 1 * s, p[1], 2 * s, 70 * s); ctx.fillStyle = 'rgb(250,236,210)'; ctx.fillRect(p[0] - 26 * s, p[1] - 16 * s, 52 * s, 20 * s); ctx.fillStyle = 'rgb(140,30,40)'; ctx.font = `${Math.max(2, 9 * s)}px "Creepster", "Bebas Neue", sans-serif`; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText('PASAJE DEL TERROR →', p[0], p[1] - 6 * s); } });
  { const Pp = o.pipaAt || N.pipaOro; vecTP(put_, t, 'pipaOro', { happy: true, talk: hablaTP('pipa', t), ...F('pipaOro') }, Pp[0], Pp[1], { who: 'pipa', flip: o.pipaFlip ?? false, after: () => { if (o.pipaCorazon) corazonTP(Pp[0] - 14, 22, Pp[1] - 1.2, 1.3, t); } }); } vecTP(put_, t, 'titoOro', { happy: true, ...F('titoOro') }, N.titoOro[0], N.titoOro[1], { who: 'tito', flip: true });
  for (let i = 0; i < 3; i++) { const x = N.pipaOro[0] - 70 - i * 30, z = N.pipaOro[1] + 10 + (i % 2) * 14, ff = { chick: true, feet: true, blink: blinkAt(t, 60 + i) }; actor(put_, 'ramiro', ff, x, Math.abs(Math.sin(t * 4 + i)) * 4, z, { k: .55, after: () => sabanaTP('ramiro', ff, x, 0, z, t + i, { k: .55 }) }); }
  vecTP(put_, t, 'severino', { happy: true, lantern: true, ...F('severino') }, N.severino[0], N.severino[1], {}); vecTP(put_, t, 'bruno', { happy: true, ...F('bruno') }, N.bruno[0], N.bruno[1], { after: () => gorroTP('calabaza', 'bruno', {}, N.bruno[0], 0, N.bruno[1], { dy: 2 }) }); vecTP(put_, t, 'hortensia', { happy: true, ...F('hortensia') }, N.hortensia[0], N.hortensia[1], { after: () => gorroTP('bruja', 'hortensia', {}, N.hortensia[0], 0, N.hortensia[1]) });
  if (!(o.sin || []).includes('ramiro')) { const R = o.ram || N.ramiro; const ry = R[3] || 0; vecTP(put_, t, 'ramiro', ramTP(t, f.ramiro || {}), R[0], R[1], { y: ry, flip: R[2] ?? true, after: () => { placaTP(R[0] - 4, 20 + ry, R[1] - 1, 1); if (o.corazon) corazonTP(R[0] - 4, 12 + ry, R[1] - 1.2, 1, t); } }); } }
/* la plaza de la Noche de Ánimas: puestos encendidos, calabazas, guirnaldas, la estatua con su calabaza, niebla */
function plazaAnimasTP(t, items, o = {}) { const lit = o.lit ?? 1;
  plazaSinHorizonteTP(t, { ren: 1, fiesta: 1, night: 1, lit: .9, hour: 21,
    items: put_ => {
      for (const P of PUESTOS_TP) put_(P.z + 70, () => puestoTP(t, P, { lit }));
      put_(ESTATUA_TP.z, () => patoDeOroTP(t, ESTATUA_TP.x, ESTATUA_TP.z, { lit }));
      /* calabazas: en la escalinata, en el pretil de la fuente y junto a los bancos */ let i = 0;
      for (const [x, y, z] of [[-140, 20, 1680], [140, 20, 1680], [-60, 40, 1700], [60, 40, 1700], [-200, 50, 790], [200, 50, 790], [0, 50, 770], [-600, 0, 740], [600, 0, 740], [-420, 0, 1310], [420, 0, 1310], [-1950, 0, 600], [1950, 0, 600]]) { const k = i++; put_(z, () => calabazaTP(t, x, y, z, 1, lit, k)); }
      put_(600, () => { guirnaldaTP(t, [PZ.LAMPS[0][0], PZ.LAMPS[0][1]], [PZ.LAMPS[1][0], PZ.LAMPS[1][1]], -330, 50, 20, lit); });
      put_(1150, () => guirnaldaTP(t, [PZ.LAMPS[2][0], PZ.LAMPS[2][1]], [PZ.LAMPS[3][0], PZ.LAMPS[3][1]], -360, 70, 28, lit));
      if (items) items(put_);
    },
    fx: () => { if (o.farolillos != null) farolillosCieloTP(t, o.farolillos, 30, 1); } });
  nieblaTP(t, o.niebla ?? .22, '150,130,200', .78); }
function sceneDesfile(t) { T_TP = t; SOL.on = 0;
  const N = NOCHE_TP, wide = frh(0, 1500, .5, -400, 40, -360, -400), wide2 = frh(-200, 1100, .72, -220, 60, -260, -100),
    cu = id => { const P = N[id]; return id === 'secamanos' ? cuTP('secamanos', P[0], P[1], .8, { y: 50 }) : cuTP(id, P[0], P[1], id === 'pipaOro' ? .7 : .85, { y: P[2] || 0, d: ['rosaura', 'evaristo', 'pituca'].includes(id) ? 170 : 320 }); },
    ram = cuTP('ramiro', N.ramiro[0], N.ramiro[1], .8), lina2 = cEnc(900, 450, 2.6, -50, 50, 120, -110);
  const L = [[DES.A, t2 => camKeys(t2, [[DES.A, push(wide, .9)], [DES.CU, wide2]])]];
  CUS_TP.forEach(([id], i) => L.push([DES.CU + i * DES.CUD, t2 => { const c = cu(id), u = (t2 - DES.CU - i * DES.CUD) / DES.CUD; return push(c, 1 + u * .05); }]));
  L.push([DES.GRUPO[0], t2 => camKeys(t2, [[DES.GRUPO[0], wide2], [389.6, push(wide2, 1.02)]])], [389.6, lina2], [393.0, ram], [395.4, lina2], [398, push(ram, 1.1)]);
  camSet(planoTP(t, L)); fill('#0c0a18');
  const linaR = t > 388.4, ram0 = NOCHE_TP.ramiro;
  plazaAnimasTP(t, put_ => genteNocheTP(put_, t, { ramiro: {}, lina: linaR ? { happy: !win(t, 395.6, 400), ...(win(t, 388.4, 390.4) ? andarTP(t) : {}) } : {} }, { ram: ram0, linaFlip: linaR, linaAt: linaR ? [lerp(620, 860, seg(t, 388.4, 390.4)), 470] : null }));
  postFx(t, { tone: [255, 244, 255], vig: .45 }); fadeTo('#000', 1 - seg(t, DES.A, DES.A + .8)); if (t > DES.END - .6) fadeTo('#000', seg(t, DES.END - .6, DES.END));
}
/* ---------- el Pasaje del Terror ---------- */
DLG.push(
  { t: 402.0, who: 'fermin', mood: 'prisa', txt: '¡Pasen, pasen! ¡Pasaje del Terror!', face: { sheet: true }, hold: .1 },
  { t: 405.0, who: 'fermin', txt: 'Ya sé hacerlo.', face: { sheet: true }, hold: .3 },
  { t: 408.4, who: 'botones', txt: 'Ascensor del Miedo. Mantengan las manos dentro.', face: { happy: true }, hold: .2 },
  { t: 416.4, who: 'evaristo', mood: 'grito', txt: '¡BUUU!', face: { laugh: true }, hold: .2 },
  { t: 418.2, who: 'bruno', mood: 'grito', txt: '¡AAAH!', face: { wide: true, mouthO: true }, hold: .1 },
  { t: 420.4, who: 'evaristo', mood: 'fantasma', txt: 'Encantado, naturalmente.', face: {}, hold: .2 },
  { t: 422.8, who: 'bruno', txt: '...¡Otra vez!', face: { happy: true }, hold: .3 },
  { t: 429.4, who: 'pituca', mood: 'grito', txt: '¡BUU!', face: { laugh: true }, hold: .3 },
  { t: 432.0, who: 'pituca', mood: 'fantasma', txt: '...Jo.', face: { wide: true }, hold: .3 },
  { t: 434.4, who: 'ramiro', mood: 'tecnico', txt: 'Voy a tomar el aire.', face: {}, hold: .3 },
  { t: 437.8, who: 'lina', mood: 'bajito', txt: '...Jefe.', face: {}, hold: .6 });
LABELS.push({ t0: 400.6, t1: 404.0, big: '22:00', small: 'MANSIÓN ULLOA', col: '#c0a8ff' });
function sceneMansion(t) { T_TP = t; SOL.on = 0;
  if (win(t, ...MAN.DENTRO)) { /* el vestíbulo por dentro */
    const ves = cEnc(60, 420, 1.6, -100, 80, -330, -200), ev = cuTP('evaristo', -200, 220, .8, { y: 30, d: 300 }), br = cuTP('bruno', 170, 210, .85, { d: 300 }), rp = cEnc(330, 220, 2.4, -60, 60, -60, -110), pit = cuTP('pituca', 270, 250, .9, { y: 30, d: 300 });
    camSet(planoTP(t, [[MAN.DENTRO[0], t2 => camKeys(t2, [[MAN.DENTRO[0], push(ves, .94)], [416, ves]])], [416.2, ev], [418.0, br], [420.2, ev], [422.6, br], [425.6, ves], [428.6, rp], [431.8, pit], [434.0, rp], [437.4, ves]]));
    fill('#000');
    /* todos delante de la escalera (la escalera empieza en z 260 y ocupa el centro): nadie la atraviesa; Ramiro sale hacia la puerta, que está detrás de la cámara */
    const pa = pulsoTP(t, 427.6, 440, .6, .6), sale = seg(t, 434.6, 438.6), rx = 330, rz = lerp(220, 40, sale);
    ULLOA.salaFilm(t, 'ves', put_ => {
      vecTP(put_, t, 'evaristo', { laugh: win(t, 416, 418) || t > 420, wide: win(t, 418, 420) }, -200, 220, { y: 30 + (win(t, 415.6, 417) ? 30 : 0), a: .9, shadow: false, flip: true });
      vecTP(put_, t, 'rosaura', { laugh: true }, -330, 300, { y: 40, a: .85, shadow: false, flip: true });
      vecTP(put_, t, 'bruno', { wide: win(t, 417.8, 420.4), mouthO: win(t, 417.8, 419.4), happy: t > 420.4, legL: win(t, 418, 420) ? Math.floor(t * 12) % 2 + 1 : 0 }, 170 + (win(t, 418, 420) ? Math.sin(t * 40) * 3 : 0), 210, { flip: true, after: () => gorroTP('calabaza', 'bruno', {}, 170, 0, 210, { dy: 2, flip: true }) });
      vecTP(put_, t, 'hortensia', { happy: true }, 250, 240, { flip: true, after: () => gorroTP('bruja', 'hortensia', {}, 250, 0, 240, { flip: true }) });
      if (rz > 60) vecTP(put_, t, 'ramiro', ramTP(t, { ...(sale > 0 && sale < 1 ? waddle(t) : {}) }), rx, rz, { flip: true, a: 1 - seg(t, 437.6, 438.6), after: () => placaTP(rx - 4, 20, rz - 1, 1) });
      vecTP(put_, t, 'lina', { happy: t < 434, sad: t > 436 }, 400, 200, { flip: true, after: () => gorroTP('fedora', 'lina', {}, 400, 0, 200, { dy: 2, flip: true }) });
      if (pa > .01) actor(put_, 'pituca', { laugh: win(t, 428.6, 431.4), wide: win(t, 431.6, 433.4), talk: hablaTP('pituca', t), ph: Math.floor(t * 6) % 4 }, 270, 30 + Math.sin(t * 2) * 6, 250, { a: .85 * pa, shadow: false, flip: false });
      for (const [x, y, z, i] of [[-300, 0, 180, 0], [-160, 0, 160, 1], [430, 0, 300, 2], [180, 0, 330, 3]]) put_(z, () => calabazaTP(t, x, y, z, 1, 1, i));
      if (win(t, 429.6, 431.6)) signoTP('ramiro', ramTP(t), rx, 0, rz, '…', 1, '230,230,240');
    }, { night: .5, room: {} });
    postFx(t, { tone: [220, 210, 255], vig: .66 }); fadeTo('#000', 1 - seg(t, MAN.DENTRO[0], MAN.DENTRO[0] + .4)); if (t > MAN.DENTRO[1] - .4) fadeTo('#000', seg(t, MAN.DENTRO[1] - .4, MAN.DENTRO[1])); return; }
  /* el jardín: la cola, Fermín en la puerta, Botones; luego Ramiro que se va por el camino */
  const gw = cEnc(0, -700, 1.0, -260, 90, -2300, -260), door = cEnc(0, -420, 2.6, -70, 60, -900, -120), bot = cuTP('botones', 150, -420, .8, { d: 170 }), fer = cuTP('fermin', -60, -400, .9, { d: 170 }), sale = cEnc(0, -1100, 1.5, -100, 60, -2200, -180);
  camSet(t < MAN.SALE[0] ? planoTP(t, [[MAN.A, t2 => camKeys(t2, [[MAN.A, push(gw, .92)], [401.6, gw]])], [401.6, fer], [407.6, bot], [411.0, door]]) : planoTP(t, [[MAN.SALE[0], t2 => camKeys(t2, [[MAN.SALE[0], sale], [MAN.END, push(sale, .9)]])]]));
  fill('#06060c');
  ULLOA.mansionFilm(t, put_ => {
    if (t < MAN.SALE[0]) {
      vecTP(put_, t, 'fermin', { sheet: true, legL: Math.floor(t * 3) % 2 }, -60, -400, { flip: false }); vecTP(put_, t, 'botones', { happy: true, disp: '13', talk: hablaTP('botones', t) }, 150, -420, { flip: true });
      const cola = [['tito', 'titoOro'], ['pipa', 'pipaOro'], ['clemencia'], ['prospero'], ['valeria'], ['teo'], ['becario'], ['becario']];
      cola.forEach((c, i) => { const id = c[1] || c[0], z = -620 - i * 120, x = -20 + Math.sin(i * 1.7) * 60 + (t - MAN.A) * 0; vecTP(put_, t, id, { happy: true, ...(i % 2 ? {} : andarTP(t + i, .5)) }, x, z, { flip: true, who: c[0] }); });
      for (let i = 0; i < 3; i++) { const ff = { chick: true, feet: true }, x = 120 + i * 30, z = -760 - i * 10; actor(put_, 'ramiro', ff, x, 0, z, { k: .55, after: () => sabanaTP('ramiro', ff, x, 0, z, t + i, { k: .55 }) }); }
      for (const [x, z, i] of [[-200, -380, 0], [200, -380, 1], [-260, -900, 2], [260, -900, 3], [-300, -1400, 4], [300, -1400, 5]]) put_(z, () => calabazaTP(t, x, 0, z, 1.1, 1, i));
    } else {
      const u = seg(t, MAN.SALE[0], MAN.END), rz = lerp(-560, -1500, u), lz = lerp(-480, -900, seg(t, 443, MAN.END));
      vecTP(put_, t, 'ramiro', ramTP(t, waddle(t)), 20, rz, { flip: false, after: () => placaTP(16, 20, rz - 1, 1) });
      if (t > 443) vecTP(put_, t, 'lina', { ...andarTP(t) }, -60, lz, { after: () => gorroTP('fedora', 'lina', {}, -60, 0, lz, { dy: 2 }) });
      for (const [x, z, i] of [[-200, -380, 0], [200, -380, 1], [-260, -900, 2], [260, -900, 3], [-300, -1400, 4], [300, -1400, 5]]) put_(z, () => calabazaTP(t, x, 0, z, 1.1, 1, i));
    } }, { time: [22, 0] });
  nieblaTP(t, .9, '110,100,170', .66);
  postFx(t, { tone: [214, 206, 255], vig: .66 }); fadeTo('#000', 1 - seg(t, MAN.A, MAN.A + .6)); if (t > MAN.END - .8) fadeTo('#000', seg(t, MAN.END - .8, MAN.END));
}
