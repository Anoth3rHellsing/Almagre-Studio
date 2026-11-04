/* =====================================================================
   GOTEA OTRO DÍA · LAS ESCENAS (prólogo, títulos, actos I–III, epílogo, la Junta y el cartel)
   ===================================================================== */
LOAD_MO.push(['Encendiendo la copistería de Sinergia…', () => { rejillaFSPaint(); copisteriaPaint(); }], ['Encendiendo A.L.M.A.…', () => { almaPaint(); calabozoPaint(); }]);
const CUBOS_GO = [[200, 760, 0], [-220, 840, .37], [470, 900, .71]];   // x, z, fase; el primero es el de la Gota espía
/* A.L.M.A. con sus goteras: los tres cubos (el primero, el de la espía) */
function almaGO(t, o, items) { drawAlma(t, { mode: o.mode || 'dia', shaft: o.mode === 'dia' ? .17 : 0, board: 1, hour: o.hour ?? 9.5, lamps: o.lamps ?? 0, cellOpen: 1, rain: o.rain ?? 0, items: put_ => {
  CUBOS_GO.forEach(([x, z, ph], i) => put_(z, () => cuboGO(t, x, z, { ph, gotea: o.gotea !== false, espia: i === 0 ? (o.espia ?? 0) : 0, wide: o.espiaWide, techo: 470 })));
  if (items) items(put_); } }); }
/* el cielo de día para la presa (en lugar de la tormenta) */
function cieloDiaGO(t) { ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); const g = ctx.createLinearGradient(0, 0, 0, H * .8); g.addColorStop(0, 'rgb(110,170,226)'); g.addColorStop(1, 'rgb(230,232,226)'); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H); ctx.restore(); T0(); nubesVivas(t, { y0: .03, y1: .22, n: 5, a: .5, seed: 6 }); }
/* ---------- PRÓLOGO: la copistería ---------- */
function scenePrologoGO(t) { T_TP = t; SOL.on = 0; const S = QPRO, P = { x: 0, z: 700 }, lona = 1 - sm(seg(t, S.lona + .4, S.lona + 2.4)), press = win(t, S.golpe, S.golpe + 1.6) ? Math.sin(seg(t, S.golpe, S.golpe + 1.2) * PI) : 0;
  const wide = cEnc(0, 700, .85, -140, 40, -300, -170), pre = cEnc(0, 700, 1.4, -160, 40, 180, -180), tri = cuTP('trizas', -260, 520, .85, { d: 300 }), bec = cEnc(330, 520, 1.6, -80, 60, 220, -110);
  camSet(planoTP(t, [[S.A, t2 => camKeys(t2, [[S.A, push(wide, .9)], [S.lona, wide]])], [S.lona, pre], [S.lote, tri], [S.t1, bec], [S.cabecera, tri], [S.golpe, pre], [S.imprime, tri], [S.nota, bec], [S.letras, tri]]));
  fill('#000');
  drawCopisteria(t, { night: 1, items: put_ => {
    put_(P.z, () => prensaKGO(t, P.x, P.z, .62, { press, lona }));
    vecTP(put_, t, 'trizas', { smug: t > S.conviene, tritura: win(t, S.frase, S.frase + 1.6) ? seg(t, S.frase, S.frase + 1.6) : 0, talk: hablaTP('trizas', t) }, -260, 520, {});
    for (const [x, z, i] of [[300, 520, 0], [420, 560, 1]]) vecTP(put_, t, 'becario', { talk: hablaTP('becario', t) && i === 0 }, x, z, { flip: true });
    /* el pliego que sale de la prensa */ if (t > S.golpe + 1.2) put_(P.z - 50, () => { const p = PJ(P.x + 40, -60, P.z - 50), s = PS(P.z); ctx.fillStyle = 'rgb(252,252,250)'; ctx.fillRect(p[0] - 24 * s, p[1] - 32 * s, 48 * s, 64 * s); ctx.fillStyle = 'rgb(84,86,94)'; for (let i = 0; i < 6; i++) ctx.fillRect(p[0] - 18 * s, p[1] - 24 * s + i * 9 * s, 36 * s, 2 * s); });
  } });
  postFx(t, { tone: [200, 210, 240], vig: .7 });
  ecoGO(t, pulsoTP(t, S.pliego, S.nota, .3, .3), { falso: true, fondo: 'rgb(30,32,44)' });
  fadeTo('#000', 1 - seg(t, S.A, S.A + 1.2)); if (t > S.END - .8) fadeTo('#000', seg(t, S.END - .8, S.END)); }
/* ---------- TÍTULOS: una gota cae en un cubo y la onda escribe el título ---------- */
function sceneTitulosGO(t) { T_TP = t; const S = QTTL, a = t - S.A, k = insK(); fill('#0c0e14');
  ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); const cx = W / 2, cy = H * .7, rw = 180 * k;
  ctx.fillStyle = 'rgb(120,128,136)'; ctx.beginPath(); ctx.moveTo(cx - rw, cy); ctx.lineTo(cx + rw, cy); ctx.lineTo(cx + rw * .8, cy + 220 * k); ctx.lineTo(cx - rw * .8, cy + 220 * k); ctx.closePath(); ctx.fill();
  ctx.fillStyle = 'rgb(60,90,120)'; ctx.beginPath(); ctx.ellipse(cx, cy, rw, 40 * k, 0, 0, TAU); ctx.fill();
  const caida = clamp((a - .4) / 1.4); if (caida < 1) { ctx.fillStyle = 'rgb(160,210,250)'; ctx.beginPath(); ctx.ellipse(cx, lerp(-20, cy, caida * caida), 10 * k, 16 * k, 0, 0, TAU); ctx.fill(); }
  if (a > 1.8) { for (let r = 0; r < 4; r++) { const u = clamp((a - 1.8 - r * .25) / 1.4); ctx.strokeStyle = `rgba(200,230,255,${(1 - u) * .8})`; ctx.lineWidth = 3 * k; ctx.beginPath(); ctx.ellipse(cx, cy, rw * u, 40 * k * u, 0, 0, TAU); ctx.stroke(); }
    const u = clamp((a - 2.2) / 1.0); ctx.globalAlpha = u; ctx.fillStyle = 'rgb(200,230,255)'; ctx.font = `${150 * k}px "Bebas Neue", sans-serif`; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText('GOTEA OTRO DÍA', cx, H * .34 + (1 - u) * 30 * k);
    ctx.font = `600 ${44 * k}px "Caveat", cursive`; ctx.fillStyle = 'rgb(255,220,150)'; ctx.globalAlpha = clamp((a - 3.6) / .8); ctx.fillText('una de Ramiro Lagos', cx, H * .48); }
  ctx.globalAlpha = clamp(a / .6) * (1 - clamp((a - 2.4) / .5)); ctx.fillStyle = 'rgb(200,200,210)'; ctx.font = `${30 * k}px "Bebas Neue", sans-serif`; ctx.textAlign = 'center'; ctx.fillText('ALMAGRE STUDIOS PRESENTA', cx, H * .1);
  ctx.restore(); T0(); fadeTo('#000', 1 - seg(t, S.A, S.A + .5)); if (t > S.END - .8) fadeTo('#000', seg(t, S.END - .8, S.END)); }
/* ---------- LA MAÑANA: el Eco de verdad, y la g ---------- */
function sceneMananaGO(t) { T_TP = t; SOL.on = 0; const S = QMAN, press = win(t, S.prensa, S.pipa) ? Math.max(0, Math.sin((t - S.prensa) * 2.2)) : 0, pX = lerp(900, 120, sm(seg(t, S.A + .6, S.pipa - .2)));
  const wide = cEnc(0, 860, .9, -150, 40, 0, -170), cic = cuIM('cicero', -40, 700, .75, { d: 360 }), pip = cuIM('pipa', 120, 680, .85, { d: 320 }), dos = cEnc(40, 690, 1.3, -120, 60, 300, -150);
  camSet(planoTP(t, [[S.A, wide], [S.pipa, dos], [S.g, cic], [S.que, pip], [S.mellado, cic], [S.dedo, pip], [S.reparte, wide]]));
  fill('#000');
  drawImprentaMO(t, { luz: t < S.pipa ? 'alba' : 'dia', lamp: .8, press, forma: 1, pliegos: 9, items: put_ => {
    vecIM(put_, t, 'cicero', { happy: true, mano: t < S.pipa ? 'palanca' : t > S.reparte ? null : 'comp' }, -40, 700, {});
    vecIM(put_, t, 'pipa', { happy: true, ...(pX > 130 ? andarTP(t) : {}) }, pX, 680, { flip: true }); } });
  postFx(t, { tone: [255, 232, 210], vig: .45 });
  dosGGO(t, pulsoTP(t, S.mellado + .4, S.dedo, .3, .3));
  fadeTo('#000', 1 - seg(t, S.A, S.A + .8)); if (t > S.END - .6) fadeTo('#000', seg(t, S.END - .6, S.END)); }
/* ---------- DOS ECOS en el quiosco ---------- */
const KIO_GO = { x: 8600, z: 620 };
function sceneQuioscoGO(t) { T_TP = t; SOL.on = 0; const S = QKIO, K = KIO_GO, corre = seg(t, S.corren, S.corren + 2.4), cx = lerp(9600, K.x + 260, sm(seg(t, S.corren + .8, S.noyo - .2)));
  const wide = cEnc(K.x + 100, 640, 1.05, -120, 60, 0, -130), dos = cEnc(K.x + 30, 640, 1.8, -90, 60, 280, -110), ans = cuTP('anselmo', K.x - 40, 600, .9, { d: 300 }), cic = cuTP('cicero', K.x + 260, 660, .95, { d: 300 });
  camSet(planoTP(t, [[S.A, wide], [S.dos, dos], [S.titular, wide], [S.noyo, cic], [S.letra, ans], [S.mia, cic]]));
  fill('#000');
  calleSinVecinosMO(t, { items: put_ => {
    put_(K.z + 60, () => quioscoDosGO(t, K.x, K.z + 60, { falso: Math.round(6 * (1 - corre)) + 1 }));
    vecTP(put_, t, 'anselmo', { wide: t < S.letra, sad: t > S.letra }, K.x - 40, K.z, {});
    for (const [id, x, z, i] of [['carmen', K.x + 230, 680, 0], ['mateo', K.x + 380, 700, 1], ['ines', K.x - 300, 690, 2], ['nora', K.x - 450, 660, 3]]) { const run = corre > 0 ? lerp(0, 1600 * (i % 2 ? 1 : -1), corre) : 0, f = { wide: true, ...(corre > 0 && corre < 1 ? andarTP(t + i * .1, .18) : {}) }; vecTP(put_, t, id, f, x + run, z, { flip: run < 0, after: () => periodicoManosMO(id, f, x + run, z, { flip: run < 0 }) }); }
    if (t > S.corren + .8) vecTP(put_, t, 'cicero', { wide: t < S.letra, sad: t > S.letra, ...(cx > K.x + 270 ? andarTP(t) : {}) }, cx, 660, { flip: true });
  } });
  postFx(t, { tone: [255, 236, 214], vig: .45 });
  ecoGO(t, pulsoTP(t, S.titular - .2, S.corren, .25, .3), { falso: true, titular: 'LA PRESA NO AGUANTA|ROSA MIJARES SE FUGA', fondo: 'rgb(60,66,62)' });
  fadeTo('#000', 1 - seg(t, S.A, S.A + .8)); if (t > S.END - .6) fadeTo('#000', seg(t, S.END - .6, S.END)); }
/* ---------- EL PÁNICO: la presa con sacos, la radio que duda, la calle que discute ---------- */
function scenePanicoGO(t) { T_TP = t; SOL.on = 0; const S = QPAN;
  if (t < S.radio) { camSet(cEnc(-200, 460, 1.0, -100, 70, -200, -150)); fill('#000');
    const keep = cieloTormenta; cieloTormenta = cieloDiaGO; try { drawCorona(t, { rain: 0, open: 0, level: .5, items: put_ => { for (const [id, i] of [['fermin', 0], ['carmen', 1], ['mateo', 2], ['ines', 3]]) { const x = -1200 + ((t * 120 + i * 300) % 1600), f = { wide: true, ...andarTP(t + i * .1, .2) }; vecTP(put_, t, id, f, x, 420 + i * 40, { after: () => { const C = coronaTP(id, f, x, 0, 420 + i * 40, {}); ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.fillStyle = 'rgb(200,180,130)'; ctx.fillRect(C.x - 6 * C.cell, C.y - 8 * C.cell, 12 * C.cell, 7 * C.cell); ctx.restore(); T0(); } }); }
      vecTP(put_, t, 'botones', { disp: '??' }, 900, 360, { flip: true }); } }); } finally { cieloTormenta = keep; }
    postFx(t, { tone: [255, 240, 220], vig: .45 }); }
  else if (t < S.cocina) { const lola = cuTP('lola', CB.SEAT.x, CB.SEAT.z, .95, { y: CB.SEAT.y, d: 230 }); camSet(lola); fill('#120c14');
    cabinaPlazaMO(t, { onAir: true, listeners: 1204, desk: { music: false, spin: false, lines: () => false, noDeck: false }, items: put_ => { put_(CB.SEAT.z + 2, () => stool(CB.SEAT.x, CB.SEAT.z + 4, 46)); vecTP(put_, t, 'lola', { phones: true, sad: true, talk: hablaTP('lola', t) }, CB.SEAT.x, CB.SEAT.z, { y: CB.SEAT.y, shadow: false }); } });
    postFx(t, { tone: [255, 226, 240], vig: .5 }); }
  else { camSet(cEnc(9800, 620, 1.7, -90, 60, 260, -110)); fill('#000');
    calleSinVecinosMO(t, { items: put_ => { for (const [id, x] of [['valeria', 9700], ['teo', 9900]]) { const f = { sad: id === 'teo', wide: id === 'valeria' && hablaTP('valeria', t) }; vecTP(put_, t, id, f, x, 620, { flip: x > 9800, after: id === 'valeria' ? () => periodicoManosMO(id, f, x, 620, {}) : null }); } } });
    postFx(t, { tone: [255, 236, 214], vig: .45 }); }
  fadeTo('#000', Math.max(1 - seg(t, S.A, S.A + .4), (t > S.radio - .3 && t < S.radio + .3) ? 1 - Math.abs(t - S.radio) / .3 : 0, (t > S.cocina - .3 && t < S.cocina + .3) ? 1 - Math.abs(t - S.cocina) / .3 : 0)); if (t > S.END - .5) fadeTo('#000', seg(t, S.END - .5, S.END)); }
/* ---------- A.L.M.A.: alguien de dentro ---------- */
function sceneAlmaGO(t) { T_TP = t; SOL.on = 1; const S = QALM, va = seg(t, S.va + 1.0, S.sale + 3.4), lx = lerp(140, -560, va), lz = lerp(640, 900, va), mir = t > S.miradas;
  const wide = cEnc(-60, 860, .9, -140, 70, 120, -160), ram = cuTP('ramiro', -40, 600, 1.0, { d: 230 }), lin = cuTP('lina', 140, 640, 1.0, { d: 240 }), bot = cuTP('botones', 330, 720, .7, { d: 340 }), ros = cuTP('rosa', -630, 1030, .9, { y: 30, d: 62, dx: -10 }), bei = cuTP('beige', -320, 700, .8, { d: 320 });
  camSet(planoTP(t, [[S.A, wide], [S.lina, lin], [S.dentro, ram], [S.botones, bot], [S.rosa, ros], [S.beige, bei], [S.miradas, wide], [S.yo, lin], [S.ramlina, ram], [S.va, lin], [S.va + 1.6, wide]]));
  fill('#000');
  almaGO(t, { mode: 'dia' }, put_ => {
    vecTP(put_, t, 'ramiro', ramTP(t, { tired: true }), -40, 600, { flip: false, after: () => placaTP(-36, 20, 599, 1) });
    if (va < 1) vecTP(put_, t, 'lina', { sad: t > S.yo, wide: win(t, S.aqui, S.dentro), ...(va > 0 ? andarTP(t) : {}) }, lx, lz, { flip: va > 0 });
    vecTP(put_, t, 'botones', { disp: 'PB', wide: mir }, 330, 720, { flip: true });
    vecTP(put_, t, 'beige', { serio: true }, -320, 700, {});
    rosaPR(put_, t, { sad: t > S.yo });
    jaulaCosasPR(put_, t);
    /* el paraguas de Lina, que se va con ella */ if (va > 0 && va < 1) put_(lz - 1, () => paraguasAbiertoPR(t, lx + 20, lz - 1, .8));
  });
  postFx(t, { tone: [255, 238, 222], vig: .5 });
  fadeTo('#000', 1 - seg(t, S.A, S.A + .8)); if (t > S.END - .6) fadeTo('#000', seg(t, S.END - .6, S.END)); }
/* ---------- LA IMPRENTA: la g de Villapliego ---------- */
function sceneImprentaGO(t) { T_TP = t; SOL.on = 0; const S = QIMP;
  const wide = cEnc(0, 860, .9, -150, 40, 0, -170), cic = cuIM('cicero', -40, 700, .75, { d: 360 }), pip = cuIM('pipa', 140, 690, .85, { d: 320 }), fer = cuIM('fermin', 320, 720, .85, { d: 330 });
  camSet(planoTP(t, [[S.A, wide], [S.vean, cic], [S.fermin, fer], [S.pipa, pip], [S.g, cic], [S.otra, cic], [S.dedo, pip]]));
  fill('#000');
  drawImprentaMO(t, { luz: 'dia', lamp: .6, forma: .4, chib: 1, pliegos: 6, items: put_ => {
    vecIM(put_, t, 'cicero', { sad: t < S.otra, wide: win(t, S.aqui, S.prensa), mano: 'comp' }, -40, 700, {});
    vecIM(put_, t, 'pipa', { happy: t > S.aqui, wide: win(t, S.aqui, S.otra) }, 140, 690, { flip: true });
    for (const [id, x, z] of [['fermin', 320, 720], ['tetera', 470, 760], ['hortensia', -360, 600]]) vecIM(put_, t, id, { wide: win(t, S.aqui, S.prensa + 1) }, x, z, { flip: x > 0 });
  } });
  postFx(t, { tone: [255, 236, 214], vig: .45 });
  comparaGO(t, pulsoTP(t, S.lupa, S.prensa, .3, .3), seg(t, S.lupa + .3, S.aqui + .4));
  fadeTo('#000', 1 - seg(t, S.A, S.A + .8)); if (t > S.END - .6) fadeTo('#000', seg(t, S.END - .6, S.END)); }
/* ---------- LOS HIJOS llegan a la plaza ---------- */
const HIJ_GO = { car: { z: 1280 }, tit: [160, 1150], por: [300, 1160], cic: [-420, 900] };
function sceneHijosGO(t) { T_TP = t; SOL.on = 0; const S = QHIJ, llega = seg(t, S.A + .2, S.coche + 2.4), carX = lerp(3200, 600, 1 - Math.pow(1 - llega, 3)), baja = seg(t, S.coche + 2.4, S.hola);
  const wide = cEnc(0, 1150, .82, -180, 40, -100, -170), hij = cEnc(230, 1150, 1.7, -100, 60, 700, -120), pros = cuTP('prospero', -100, 1000, .8, { d: 340 }), cic = cuTP('cicero', HIJ_GO.cic[0], HIJ_GO.cic[1], 1.0, { d: 300 }), por = cuTP('portada', HIJ_GO.por[0], HIJ_GO.por[1], 1.0, { d: 300 });
  camSet(planoTP(t, [[S.A, wide], [S.hola, hij], [S.pros, pros], [S.paga, hij], [S.mira, cic], [S.mira + 1.6, por], [S.papa + 1.6, cic]]));
  fill('#000');
  plazaSinHorizonteTP(t, { ren: 1, hour: 13, items: put_ => {
    put_(HIJ_GO.car.z, () => vehiculoGO(t, GOX.coche, carX, HIJ_GO.car.z, 450, { v: llega < 1 ? 600 : 0 }));
    if (baja > 0) { vecTP(put_, t, 'titular', { happy: t < S.mira, talk: hablaTP('titular', t) }, lerp(500, HIJ_GO.tit[0], baja), HIJ_GO.tit[1], { flip: true }); vecTP(put_, t, 'portada', { happy: t < S.mira, talk: hablaTP('portada', t) }, lerp(560, HIJ_GO.por[0], baja), HIJ_GO.por[1], { flip: true }); }
    vecTP(put_, t, 'cicero', { sad: t > S.mira, wide: win(t, S.hola, S.mira) }, HIJ_GO.cic[0], HIJ_GO.cic[1], {});
    vecTP(put_, t, 'prospero', { sash: true, serio: true }, -100, 1000, {});
    for (const [id, x, z] of [['lola', -700, 820], ['anselmo', -260, 800], ['carmen', 520, 820], ['tetera', 700, 900], ['pipa', -560, 960]]) vecTP(put_, t, id, { wide: win(t, S.hola, S.paga) }, x, z, { flip: x > 0 });
  } });
  postFx(t, { tone: [255, 238, 218], vig: .45 });
  fadeTo('#000', 1 - seg(t, S.A, S.A + .8)); if (t > S.END - .6) fadeTo('#000', seg(t, S.END - .6, S.END)); }
/* ---------- LA GOTERA: el corcho, la escucha y la Gota espía ---------- */
function sceneGoteraGO(t) { T_TP = t; SOL.on = 0; NOCHE_AZUL_TP = 1; const S = QGOT, sube = seg(t, S.cubo, S.cubo + .8);
  const wide = cEnc(-60, 860, .9, -140, 70, 120, -160), ram = cuTP('ramiro', 40, 690, 1.0, { d: 230 }), ros = cuTP('rosa', -630, 1030, .9, { y: 30, d: 62, dx: -10 }), cubo = cEnc(200, 760, 3.2, -40, 60, 560, -70);
  camSet(planoTP(t, [[S.A, wide], [S.rosa, ros], [S.cubos, ram], [S.regla, ros], [S.gotea, ram], [S.escucha, cubo], [S.cuac, ram], [S.cuac + 1.2, cubo]]));
  fill('#000');
  try { almaGO(t, { mode: 'noche', lamps: .8, hour: 23, espia: sube, espiaWide: true }, put_ => {
    vecTP(put_, t, 'ramiro', ramTP(t, { tired: t < S.glup, wide: win(t, S.glup, S.cuac) }), 40, 690, { flip: false, after: () => placaTP(44, 20, 689, 1) });
    rosaPR(put_, t, {}); jaulaCosasPR(put_, t);
  }); } finally { NOCHE_AZUL_TP = 0; }
  postFx(t, { tone: [210, 216, 255], vig: .6 });
  corchoGO(t, pulsoTP(t, S.corcho, S.rosa, .3, .3), seg(t, S.corcho + .4, S.rosa - .3));
  fadeTo('#000', 1 - seg(t, S.A, S.A + .8)); }
/* ---------- LA TRAMPA, la vigilancia en el quiosco y el falso que la publica ---------- */
function sceneTrampaGO(t) { T_TP = t; SOL.on = 0; const S = QTRA;
  if (t < S.vigila - .3) { NOCHE_AZUL_TP = 1; camSet(cEnc(150, 730, 1.6, -80, 60, 420, -110)); fill('#000');
    try { almaGO(t, { mode: 'noche', lamps: .8, hour: 23.5 }, put_ => { vecTP(put_, t, 'ramiro', ramTP(t, {}), 100, 700, { flip: true, after: () => placaTP(104, 20, 699, 1) }); rosaPR(put_, t, { happy: t > S.alto }); }); } finally { NOCHE_AZUL_TP = 0; }
    postFx(t, { tone: [210, 216, 255], vig: .6 }); }
  else if (t < S.falso - .3) { const K = KIO_GO, va = seg(t, S.furgon - .4, S.furgon + 1.6), sale = seg(t, S.pone, S.cuacv + 1.6), fx = lerp(lerp(11500, K.x + 300, 1 - Math.pow(1 - va, 3)), 5000, sale * sale), lit = [];
    camSet(planoTP(t, [[S.vigila, cEnc(K.x, 640, 1.2, -100, 60, 120, -120)], [S.zzz, cuTP('ramiro', K.x - 140, 620, 1.0, { d: 240 })], [S.furgon, cEnc(K.x + 100, 800, .9, -120, 60, -100, -140)], [S.cuacv, cuTP('ramiro', K.x - 140, 620, 1.0, { d: 240 })]])); fill('#0a0c1a');
    calleSinVecinosMO(t, { sinTrafico: true, ...avenida(t, { night: 1, hotelLit: true, hotelLitP: .2, litRects: lit, radioK: 1, lights: LGF }), items: put_ => { put_(CA.ZF - 45, nightLayerSplit);
      put_(K.z + 60, () => quioscoDosGO(t, K.x, K.z + 60, { real: 0, falso: va >= 1 ? 6 : 0, colgados: false }));
      vecTP(put_, t, 'ramiro', ramTP(t, { sleep: t < S.furgon2, wide: win(t, S.furgon2, S.cuacv) }), K.x - 140, 620, { after: () => placaTP(K.x - 136, 20, 619, 1) });
      vecTP(put_, t, 'anselmo', { wide: t > S.furgon2 }, K.x - 260, 640, {});
      put_(900, () => vehiculoGO(t, GOX.furgon, fx, 900, 520, { v: va < 1 || sale > 0 ? 600 : 0, faros: true })); } });
    nightLayerCompose([34, 40, 92], .72, lit); postFx(t, { tone: [220, 220, 255], vig: .6 }); }
  else { const K = KIO_GO, lx = lerp(9800, K.x + 200, sm(seg(t, S.lina0, S.lina - .2)));
    camSet(planoTP(t, [[S.falso, cEnc(K.x + 100, 640, 1.05, -120, 60, 0, -130)], [S.pros, cuTP('prospero', K.x + 420, 700, .8, { d: 340 })], [S.lina, cuTP('lina', K.x + 200, 650, 1.0, { d: 240 })], [S.perdon, cuTP('ramiro', K.x + 40, 640, 1.0, { d: 230 })]])); fill('#000');
    calleSinVecinosMO(t, { items: put_ => { put_(K.z + 60, () => quioscoDosGO(t, K.x, K.z + 60, { titular: 'EL ALCALDE VENDE LA PRESA' }));
      vecTP(put_, t, 'anselmo', { wide: true }, K.x - 40, K.z, {}); vecTP(put_, t, 'prospero', { sash: true, wide: true }, K.x + 420, 700, { flip: true });
      vecTP(put_, t, 'ramiro', ramTP(t, {}), K.x + 40, 640, { after: () => placaTP(K.x + 44, 20, 639, 1) });
      if (t > S.lina0) { vecTP(put_, t, 'lina', { ...(lx > K.x + 210 ? andarTP(t) : {}) }, lx, 650, { flip: true }); put_(649, () => paraguasAbiertoPR(t, lx + 20, 649, .8)); } } });
    postFx(t, { tone: [255, 236, 214], vig: .45 });
    ecoGO(t, pulsoTP(t, S.falso + 1.2, S.anselmo + 1.2, .25, .3), { falso: true, titular: 'EL ALCALDE VENDE|LA PRESA A LAS OCHO', fecha: 'MARTES 1 DE DICIEMBRE · AÑO I · 1 MONEDA', fondo: 'rgb(60,66,62)' }); }
  fadeTo('#000', Math.max(t > S.vigila - .6 && t < S.vigila ? seg(t, S.vigila - .6, S.vigila - .3) * 1 : 0, t > S.falso - .6 && t < S.falso ? 1 : 0)); }
