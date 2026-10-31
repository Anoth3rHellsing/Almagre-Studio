/* =====================================================================
   ¿TRUCO O PATO? · ACTO I · LA MAÑANA DEL 31: A.L.M.A. (la lista de puestos y Rosa en su jaula) Y LA PLAZA (la ordenanza,
   la broma de Fermín, los niños de Pato de Oro y el goteo)
   ===================================================================== */
DLG.push(
  /* A.L.M.A. */
  { t: 63.2, who: 'lina', mood: 'prisa', txt: '¡Jefe! ¡La Noche de Ánimas!', face: { happy: true }, hold: .2 },
  { t: 66.4, who: 'ramiro', mood: 'tecnico', txt: '¿...Jefe?', face: {}, hold: .2 },
  { t: 68.6, who: 'lina', txt: 'Usted manda en A.L.M.A., ¿no?', face: { happy: true }, hold: .3 },
  { t: 72.0, who: 'ramiro', mood: 'tecnico', txt: '...Cuac.', face: {}, hold: .3 },
  { t: 74.6, who: 'lina', txt: 'Doctor Beige: helados de calabaza.', face: {}, hold: .1 },
  { t: 77.2, who: 'beige', txt: 'Por orden de sabor.', face: { party: true, happy: true }, hold: .1 },
  { t: 79.8, who: 'lina', txt: 'Profesor Témpano: granizados.', face: {}, hold: .1 },
  { t: 82.2, who: 'tempano', txt: 'A cuatro grados. Ni uno más.', face: { happy: true }, hold: .1 },
  { t: 85.0, who: 'lina', txt: 'Barón: castañas.', face: {}, hold: .1 },
  { t: 87.0, who: 'secamanos', txt: 'Al aire caliente. Gratis.', face: { happy: true }, hold: .1 },
  { t: 89.8, who: 'lina', txt: 'Don Tarifa: caramelos.', face: {}, hold: .1 },
  { t: 92.0, who: 'tarifa', txt: '¿Truco... o tarifa?', face: { laugh: true }, hold: .2 },
  { t: 94.6, who: 'lina', txt: 'Madame Dúplex: disfraces.', face: {}, hold: .1 },
  { t: 96.8, who: 'duplex', txt: 'Por triplicado, querida.', face: { happy: true }, hold: .1 },
  { t: 99.2, who: 'lina', txt: 'Monsieur Botones: el Ascensor del Miedo.', face: {}, hold: .1 },
  { t: 102.2, who: 'botones', txt: '¿A qué planta... del miedo?', face: { happy: true }, hold: .1 },
  { t: 104.8, who: 'lina', txt: 'Don Caudal: el guardarropa.', face: {}, hold: .1 },
  { t: 106.8, who: 'caudal', mood: 'lento', txt: 'Custodia.', face: { happy: true }, hold: .2 },
  { t: 109.0, who: 'lina', txt: 'Y los buñuelos...', face: { wide: true }, hold: .2 },
  { t: 111.2, who: 'rosa', mood: 'prisa', txt: '¡Cuatrocientos! ¡De calabaza!', face: { happy: true }, hold: .1 },
  { t: 114.4, who: 'rosa', txt: 'Teo no llega solo.', face: {}, hold: .2 },
  { t: 117.4, who: 'lina', mood: 'bajito', txt: 'La señora Rosa se ha ofrecido.', face: {}, hold: .2 },
  { t: 121.8, who: 'ramiro', mood: 'tecnico', txt: 'Bien.', face: {}, hold: .4 },
  { t: 124.6, who: 'rosa', mood: 'lento', txt: '...Bien.', face: {}, hold: .4 },
  /* la plaza */
  { t: 131.6, who: 'prospero', mood: 'prisa', txt: '¡Vecinos de Almagre!', face: { happy: true }, hold: .1 },
  { t: 133.4, who: 'prospero', mood: 'prisa', txt: '¡Segunda Noche de Ánimas!', face: { happy: true }, hold: .1 },
  { t: 135.6, who: 'prospero', mood: 'prisa', txt: '¡La del año pasado fue... inolvidable!', face: { happy: true }, hold: .2 },
  { t: 138.8, who: 'severino', txt: 'Ordenanza de mil ochocientos noventa.', face: { card: true }, hold: .1 },
  { t: 141.6, who: 'severino', txt: 'En la Noche de Ánimas, ninguna puerta de Almagre se queda cerrada...', face: { card: true }, hold: .1 },
  { t: 145.6, who: 'severino', txt: '...a quien llama.', face: { card: true, happy: true }, hold: .2 },
  { t: 147.6, who: 'evaristo', mood: 'fantasma', txt: 'Por eso salimos esa noche.', face: {}, hold: .1 },
  { t: 150.0, who: 'rosaura', mood: 'fantasma', txt: 'Naturalmente.', face: {}, hold: .2 },
  { t: 152.4, who: 'fermin', mood: 'miedo', txt: '¡Buuuh! ¡Soy un fantasma!', face: { sheet: true }, hold: .2 },
  { t: 156.0, who: 'fermin', mood: 'grito', txt: '¡AAAH! ¡Me he asustado yo solo!', face: { wide: true, mouthO: true }, hold: .2 },
  { t: 159.6, who: 'severino', mood: 'lento', txt: 'Doy fe de que es la segunda vez que pasa.', face: { card: true }, hold: .4 },
  { t: 166.6, who: 'pipa', mood: 'prisa', txt: '¡Mira, Ramiro! ¡Vamos de Pato de Oro!', face: { happy: true }, hold: .1 },
  { t: 170.0, who: 'tito', txt: 'Con cartón dorado.', face: { happy: true }, hold: .2 },
  { t: 172.8, who: 'pipa', txt: '¿Y tú de qué vas?', face: {}, hold: .2 },
  { t: 175.4, who: 'ramiro', mood: 'tecnico', txt: 'De pato.', face: {}, hold: .3 },
  { t: 177.6, who: 'pipa', mood: 'prisa', txt: '¡Eso no vale!', face: { wide: true }, hold: .1 },
  { t: 180.0, who: 'tito', txt: 'Es que ya va de pato.', face: { happy: true }, hold: .3 },
  { t: 194.0, who: 'tempano', txt: 'Perdón. Es mi máquina.', face: { sad: true }, hold: .2 },
  { t: 196.8, who: 'tempano', txt: 'Gotea un poco.', face: { sad: true }, hold: .2 },
  { t: 199.4, who: 'ramiro', mood: 'tecnico', txt: '...Cuac.', face: {}, hold: .4 });
LABELS.push({ t0: 60.6, t1: 64.6, big: '9:00', small: 'A.L.M.A. · 31 OCT', col: '#ffd8a0' }, { t0: 130.6, t1: 134.0, big: '11:00', small: 'PLAZA MAYOR', col: '#ffe08a' });
/* ---------- A.L.M.A., común a la mañana, la tarde, la noche y el amanecer ---------- */
const ALMA_TP = { RAM: { x: -40, z: 600 }, ROSA: { x: -630, z: 1030 }, HORN: { x: -700, z: 1150 }, BAND: { x: -590, z: 1160 } };
/* lo de la jaula de Rosa: el cajón donde amasa, el hornillo, las bandejas, la radio */
function jaulaCosasTP(put_, t, o = {}) { const on = o.horn ?? 1, n = o.bandejas ?? 3;
  put_(ALMA_TP.HORN.z + 30, () => { box3({ x0: ALMA_TP.HORN.x - 26, x1: ALMA_TP.HORN.x + 26, y0: -52, y1: 0, z0: ALMA_TP.HORN.z - 22, z1: ALMA_TP.HORN.z + 22 }, { front: [150, 112, 70], top: [176, 136, 88], left: [120, 88, 54], right: [120, 88, 54] }); hornilloTP(t, ALMA_TP.HORN.x, 52, ALMA_TP.HORN.z - 4, 1, on); });
  put_(ALMA_TP.BAND.z + 20, () => { box3({ x0: ALMA_TP.BAND.x - 30, x1: ALMA_TP.BAND.x + 30, y0: -40, y1: 0, z0: ALMA_TP.BAND.z - 18, z1: ALMA_TP.BAND.z + 18 }, { front: [150, 112, 70], top: [176, 136, 88], left: [120, 88, 54], right: [120, 88, 54] });
    for (let i = 0; i < n; i++) bandejaTP(ALMA_TP.BAND.x, 42 + i * 7, ALMA_TP.BAND.z - 2, .9, 12, t, { steam: i === n - 1 && on > .1 }); if (o.radio !== false) radioTP(t, ALMA_TP.BAND.x + 34, 40, ALMA_TP.BAND.z - 8, .9, o.radio ?? 1); }); }
/* la decoración de la Noche de Ánimas en el almacén: calabazas en los cajones, murciélagos de papel en las vigas */
function almaFiestaTP(put_, t, lit = 1) { for (const [x, y, z, i] of [[-705, 120, 645, 0], [AL.T2.x + 40, 52, AL.T2.z, 1], [650, 0, 1150, 2], [-300, 0, 300, 3], [420, 84, 590, 4]]) put_(z, () => calabazaTP(t, x, y, z, .9, lit, i));
  for (const z of AL.BEAMS) put_(z - 1, () => guirnaldaTP(t, [-740, z], [740, z], -440, 50, 16, lit * .6)); }
/* los antiguos villanos en el almacén por la mañana (cada uno en su sitio) */
const VIL_TP = { beige: [-170, 960, true], botones: [-30, 1010, false], tempano: [130, 950, true], secamanos: [260, 1020, true], duplex: [530, 950, true], caudal: [210, 740, true], tarifa: [430, 360, true] };
function almaVillanosTP(put_, t, f = {}) { const V = VIL_TP;
  vecTP(put_, t, 'beige', { party: true, happy: true, ...(f.beige || {}) }, V.beige[0], V.beige[1], { flip: V.beige[2] }); vecTP(put_, t, 'tempano', { happy: true, ...(f.tempano || {}) }, V.tempano[0], V.tempano[1], { flip: V.tempano[2] });
  vecTP(put_, t, 'botones', { happy: true, disp: '13', ...(f.botones || {}) }, V.botones[0], V.botones[1], {}); vecTP(put_, t, 'caudal', { happy: true, spin: Math.floor(t), ...(f.caudal || {}) }, V.caudal[0], V.caudal[1], { flip: true });
  vecTP(put_, t, 'tarifa', { ...(f.tarifa || {}) }, V.tarifa[0], V.tarifa[1], { flip: true }); vecTP(put_, t, 'duplex', { happy: true, print: Math.floor(t * 2) % 2 === 0, ...(f.duplex || {}) }, V.duplex[0], V.duplex[1], { flip: true });
  put_(V.secamanos[1], () => baronDraw(t, V.secamanos[0], 60, V.secamanos[1], { blink: blinkAt(t, 31), talk: hablaTP('secamanos', t), happy: true, ...(f.secamanos || {}) }, {}));
  vecTP(put_, t, 'tetera', { ...(f.tetera || {}) }, AL.LAB.x, AL.LAB.z + 10, { y: 82, after: () => gorroTP('bruja', 'tetera', {}, AL.LAB.x, 82, AL.LAB.z + 10) }); }
function rosaTP(put_, t, f = {}, o = {}) { const R = o.at || ALMA_TP.ROSA; if (!o.at) put_(R.z + 12, () => box3({ x0: R.x - 24, x1: R.x + 24, y0: -30, y1: 0, z0: R.z - 14, z1: R.z + 22 }, { front: [150, 112, 70], top: [176, 136, 88], left: [120, 88, 54], right: [120, 88, 54] })); vecTP(put_, t, 'rosa', { ...f }, R.x, R.z, { y: o.y ?? 30, flip: o.flip, after: () => { if (o.harina !== false) harinaTP(t, R.x, -40, R.z - 2, .7); if (o.after) o.after(); } }); }
/* ---------- la mañana en A.L.M.A. ---------- */
function sceneManana(t) { T_TP = t; SOL.on = 1;
  const wide = cEnc(-120, 800, .82, -140, 80, 100, -160), desk = cEnc(-160, 600, 1.9, -80, 50, 220, -130), ram = cuTP('ramiro', -40, 600, .9, { y: 42 }), lina = cuTP('lina', -230, 560, .9),
    cam = id => id === 'secamanos' ? cuTP('secamanos', VIL_TP.secamanos[0], VIL_TP.secamanos[1], .8, { y: 60 }) : cuTP(id, VIL_TP[id][0], VIL_TP[id][1], .85),
    cell = cuTP('rosa', -630, 1030, 1.1, { y: 30, d: 220, sy: 60 }), cellW = cEnc(-420, 960, 2.0, -100, 40, 480, -140);
  camSet(planoTP(t, [[AMN.A, t2 => camKeys(t2, [[AMN.A, push(wide, .94)], [62.4, wide]])], [62.4, desk], [65.8, ram], [68.2, lina], [71.6, ram], [74.2, lina],
    [76.8, cam('beige')], [79.4, lina], [81.8, cam('tempano')], [84.6, lina], [86.6, cam('secamanos')], [89.4, lina], [91.6, cam('tarifa')], [94.2, lina], [96.4, cam('duplex')], [98.8, lina], [101.8, cam('botones')], [104.4, lina], [106.4, cam('caudal')],
    [108.6, t2 => camKeys(t2, [[108.6, desk], [110.6, cellW]])], [110.6, cell], [117.0, lina], [121.2, ram], [123.8, cell], [127.0, t2 => camKeys(t2, [[127, cell], [AMN.END, push(cellW, .96)]])]]));
  fill('#000');
  const lu = seg(t, 61.2, 63.4), lx = lerp(-520, -230, lu), saluda = win(t, 119.6, 122.4);
  drawAlma(t, { mode: 'dia', shaft: .17, board: 1, hour: 9.0, lamps: 0, items: put_ => {
    almaFiestaTP(put_, t, .25); almaVillanosTP(put_, t, { tarifa: { laugh: win(t, 92, 94) } }); jaulaCosasTP(put_, t, { horn: 1, bandejas: 2 });
    rosaTP(put_, t, { happy: win(t, 111, 116) || saluda, sad: win(t, 124.2, 127), legL: saluda ? Math.floor(t * 6) % 2 + 1 : 0 });
    vecTP(put_, t, 'lina', { happy: !win(t, 108.6, 110.6), ...(lu > 0 && lu < 1 ? andarTP(t) : {}) }, lx, 560, { flip: false, after: () => { const p = PJ(lx + 18, -24, 558), s = PS(558); ctx.fillStyle = 'rgb(150,110,70)'; ctx.fillRect(p[0] - 5 * s, p[1] - 7 * s, 10 * s, 14 * s); ctx.fillStyle = 'rgb(250,246,236)'; ctx.fillRect(p[0] - 4 * s, p[1] - 5 * s, 8 * s, 11 * s); } });
    vecTP(put_, t, 'ramiro', ramTP(t), ALMA_TP.RAM.x, ALMA_TP.RAM.z, { y: 42, flip: true, after: () => placaTP(ALMA_TP.RAM.x - 5, 62, ALMA_TP.RAM.z - 1.2, 1) });
  } });
  postFx(t, { tone: [255, 238, 216], vig: .5 }); fadeTo('#000', 1 - seg(t, AMN.A, AMN.A + 1)); if (t > AMN.END - .6) fadeTo('#000', seg(t, AMN.END - .6, AMN.END));
}
/* ---------- la plaza por la mañana ---------- */
function scenePlaza1(t) { T_TP = t; SOL.on = 0;
  const wide = frh(0, 1500, .5, -400, 40, -360, -400), bal = cuTP('prospero', 10, 1720, .7, { y: 640, d: 520 }), sev = cEnc(-260, 780, 2.6, -80, 40, 360, -120), ghosts = cEnc(-400, 680, 2.2, -100, 40, 260, -130),
    fer = cEnc(140, 700, 2.8, -70, 40, 300, -110), fer2 = cEnc(60, 720, 2.0, -80, 40, 250, -120), kids = cEnc(380, 680, 2.4, -70, 40, 260, -110), ram = cuTP('ramiro', 470, 690, .8),
    gota = cEnc(-760, 560, 2.4, -110, 40, 160, -140), gota2 = cuTP('ramiro', -590, 690, .8), drip = cEnc(-760, 548, 7.0, -96, 0, 420, -100);
  camSet(planoTP(t, [[PZ1.A, t2 => camKeys(t2, [[PZ1.A, wide], [131.2, push(wide, 1.05)]])], [131.2, bal], [138.4, sev], [147.2, ghosts], [151.8, fer], [155.8, push(fer, 1.15)], [159.2, fer2],
    [164.0, t2 => camKeys(t2, [[164, push(wide, 1.3)], [166.2, kids]])], [166.2, kids], [175.0, ram], [177.4, kids], [182.6, t2 => camKeys(t2, [[182.6, kids], [188, gota]])], [189.8, drip], [191.0, gota2], [193.8, gota], [199.0, cuTP('ramiro', -580, 690, .8)], [201.4, push(wide, 1.1)]]));
  fill('#9ec0dc');
  const fx = 140, ferS = t < 155.8, ramX = t < 182.6 ? 470 : lerp(470, -580, seg(t, 182.6, 190.6)), sobres = win(t, 190.6, 193.2);
  drawPlaza(t, { ren: 1, fiesta: 1, flag: true, hour: 11, lit: 0, night: 0,
    items: (put_) => {
      /* el balcón: Próspero y Clemencia */ vecTP(put_, t, 'prospero', { happy: true }, -30, 1720, { y: 640 }); vecTP(put_, t, 'clemencia', { happy: true }, 60, 1724, { y: 640, flip: true });
      /* los puestos a medio montar */ for (const P of PUESTOS_TP) put_(P.z + 70, () => puestoTP(t, P, { lit: 0 }));
      put_(ESTATUA_TP.z, () => patoDeOroTP(t, ESTATUA_TP.x, ESTATUA_TP.z, { lit: 0 }));
      /* Severino con la ordenanza y los Ulloa, de día */ vecTP(put_, t, 'severino', { card: win(t, 138, 147) || win(t, 159, 164), happy: win(t, 145.6, 147.4) }, -260, 780, {});
      for (const [id, x, z] of [['evaristo', -420, 640], ['rosaura', -540, 700], ['pituca', -330, 600]]) vecTP(put_, t, id, { laugh: win(t, 160, 164) }, x, z, { a: .85, shadow: false });
      /* Fermín, con su sábana, y su susto */ vecTP(put_, t, 'fermin', ferS ? { sheet: true, legL: Math.floor(t * 4) % 2 } : { wide: t < 159, mouthO: t < 158.4, sweat: true, worry: t > 158.4 }, fx + (ferS ? 0 : trem(t, 2)), 700, { flip: true });
      if (!ferS && t < 158) signoTP('fermin', { wide: true }, fx, 0, 700, '!', 1, '255,240,120');
      /* Pipa y Tito, de Pato de Oro */ if (t > 162) { vecTP(put_, t, 'pipaOro', { happy: !win(t, 177.4, 179.6), wide: win(t, 177.4, 179.6), talk: hablaTP('pipa', t) }, 330, 660, { who: 'pipa' }); vecTP(put_, t, 'titoOro', { happy: true, talk: hablaTP('tito', t) }, 250, 700, { who: 'tito' }); }
      /* Ramiro, sin disfraz */ vecTP(put_, t, 'ramiro', ramTP(t, { ...(win(t, 182.6, 190.6) ? waddle(t) : {}), wide: sobres }), ramX, 690, { flip: t < 182.6 || t > 199.2, after: () => placaTP(ramX + 4, 20, 689, 1) });
      if (sobres) signoTP('ramiro', ramTP(t), ramX, 0, 690, '!', 1, '255,120,100');
      /* Témpano y su máquina de granizados que gotea (la gota, como la del Grifo) */ vecTP(put_, t, 'tempano', { happy: !win(t, 193.6, 199), sad: win(t, 193.6, 199) }, -900, 540, {});
      put_(560, () => { const P = PJ(-760, -100, 548), s = PS(548); ctx.fillStyle = 'rgb(200,220,236)'; ctx.fillRect(P[0] - 14 * s, P[1] - 30 * s, 28 * s, 34 * s); ctx.fillStyle = 'rgb(240,120,40)'; ctx.fillRect(P[0] - 11 * s, P[1] - 14 * s, 22 * s, 15 * s);
        const g = ((t - 186) % 1.6) / 1.6; if (t > 186) { const q = PJ(-760, -100 + 8 + g * 92, 548); ctx.fillStyle = 'rgba(170,210,255,.9)'; ctx.beginPath(); ctx.ellipse(q[0], q[1], 1.8 * s, 2.6 * s, 0, 0, TAU); ctx.fill(); } }); },
    fx: () => {} });
  postFx(t, { tone: [255, 246, 232], vig: .45 }); fadeTo('#000', 1 - seg(t, PZ1.A, PZ1.A + .6)); if (t > PZ1.END - .6) fadeTo('#000', seg(t, PZ1.END - .6, PZ1.END));
}
