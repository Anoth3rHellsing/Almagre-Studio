/* =====================================================================
   DE MOLDE · ACTO I: EL QUIOSCO SIN PERIÓDICO, LA LIBRETA DEL ALCALDE Y LOS PRIMEROS TURISTAS
   ===================================================================== */
/* la calle Almagre sin los vecinos de pie que traía de «Entre el Vapor y el Bit» (los ponemos nosotros donde hacen falta) */
function calleSinVecinosMO(t, o) { const keep = STANDERS.splice(0), coches = o.sinTrafico ? LANES.map(Ln => Ln.cars.splice(0)) : null, av = avenida(t, { night: 0 }), ff = o.floorFx;
  try { drawCalle(t, { teoX: () => -1e5, ...av, ...o, floorFx: tt => { av.floorFx(tt); if (ff) ff(tt); } }); } finally { STANDERS.push(...keep); if (coches) LANES.forEach((Ln, i) => Ln.cars.push(...coches[i])); } }
/* la plaza con sus fachadas del juego: el Teatro Principal y, donde estaba Brasa y Bruma (que está en el paseo de la playa), el estudio nuevo de Radio Medialuna */
function plazaRadioMO() { if (!PZX.sides) return; const S = PZX.sides, rehace = (x, id, o) => { const B = S.find(B => x >= B.x && x < B.x + B.w); if (!B) return null; const i = S.indexOf(B); portalTP([B], x, id, o); S[i] = facadePaint(B); return S[i]; };
  const T_ = rehace(1900, 'teatro', { estilo: 'deco' }); if (T_) rotuloTP(T_, 'TEATRO PRINCIPAL', { bombillas: true, alto: 74, fondo: 'rgb(120,20,34)', tam: 32 });
  const R_ = rehace(-1900, 'radio', { estilo: 'loft' }); if (R_) rotuloTP(R_, 'RADIO MEDIALUNA · 88.8', { bombillas: true, alto: 70, fondo: 'rgb(46,22,60)', letra: 'rgb(255,150,210)', borde: 'rgb(255,200,120)', tam: 30 }); }
LOAD_MO.push(['Barriendo la calle Almagre…', () => callePaint()], ['Tejiendo el Hotel Medialuna…', () => { hotelPaint(); ciudadPaint(); cabinaPaint(); VESTMO.vestibuloPaint(); }], ['Barriendo la plaza…', () => { plazaPaint(); plazaRadioMO(); }]);
/* ---------- el quiosco de Anselmo ---------- */
const KIO_MO = { x: 8600, z: 620 };
/* el último Eco, el que Lina usó de paraguas: empapado, con la tinta corrida */
function ecoMojadoMO(t, a) { if (a < .01) return; const k = insK(), w = 820 * k, h = 600 * k; ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = a; ctx.fillStyle = 'rgb(60,70,64)'; ctx.fillRect(0, 0, W, H); ctx.translate(W / 2, H / 2); ctx.rotate(.03);
  papelMO(k, w, h, 5); cabeceraMO(k, w, h, 'MARTES 10 DE NOVIEMBRE · IMPRESO EN REJILLA · 1 MONEDA');
  ctx.font = `${60 * k}px "Bebas Neue", sans-serif`; ctx.fillStyle = 'rgb(30,28,30)'; ctx.fillText('NO CULPABLE', 0, -h / 2 + 186 * k); columnasMO(k, -w / 2 + 40 * k, -h / 2 + 230 * k, w - 80 * k, h - 280 * k, 4, 21);
  /* el agua: manchas de humedad, la tinta que chorrea y la mitad de abajo que ya no se lee */
  for (let i = 0; i < 9; i++) { const x = -w / 2 + hsh(i, 1) * w, y = -h / 2 + hsh(i, 2) * h, r = (60 + hsh(i, 3) * 120) * k, g = ctx.createRadialGradient(x, y, 0, x, y, r); g.addColorStop(0, 'rgba(150,140,120,.45)'); g.addColorStop(.8, 'rgba(170,160,140,.25)'); g.addColorStop(1, 'rgba(120,110,90,0)'); ctx.fillStyle = g; ctx.fillRect(x - r, y - r, r * 2, r * 2); }
  for (let i = 0; i < 40; i++) { const x = -w / 2 + 40 * k + hsh(i, 5) * (w - 80 * k), y0 = -h / 2 + 170 * k + hsh(i, 6) * 60 * k, L = (40 + hsh(i, 7) * 200) * k; ctx.fillStyle = 'rgba(40,40,50,.25)'; ctx.fillRect(x, y0, 2.4 * k, L); }
  const gr = ctx.createLinearGradient(0, 0, 0, h / 2); gr.addColorStop(0, 'rgba(200,190,170,0)'); gr.addColorStop(1, 'rgba(190,180,160,.92)'); ctx.fillStyle = gr; ctx.fillRect(-w / 2, 0, w, h / 2);
  /* una gota que cae del borde */ const u = (t * .7) % 1; ctx.fillStyle = 'rgba(160,200,230,.9)'; ctx.beginPath(); ctx.ellipse(w * .3, h / 2 + u * 120 * k, 5 * k, 8 * k, 0, 0, TAU); ctx.fill();
  ctx.restore(); T0(); }
function sceneQuioscoMO(t) { T_TP = t; SOL.on = 0; const S = QKIO, K = KIO_MO;
  const wide = cEnc(K.x - 120, 640, 1.05, -120, 60, 0, -130), dos = cEnc(K.x + 20, 640, 1.7, -90, 60, 250, -110), ans = cuTP('anselmo', K.x - 40, 600, .85, { d: 300 }), car = cuTP('carmen', K.x + 230, 680, .85, { d: 320 });
  camSet(planoTP(t, [[S.A, wide], [S.carmen, dos], [S.carmen + 2.2, ans], [S.ultimo, ans], [S.paraguas + 1.4, car]]));
  fill('#000');
  calleSinVecinosMO(t, { items: put_ => {
    put_(K.z + 60, () => quioscoMO(t, K.x, K.z + 60, { cartel: ['HOY NO HAY', 'EL ECO'] }));
    vecTP(put_, t, 'anselmo', { sad: t < S.paraguas + 1.4 }, K.x - 40, K.z, {});
    vecTP(put_, t, 'carmen', { wide: win(t, S.ultimo, S.ultimo + 1.4) }, K.x + 230, K.z + 60, { flip: true });
    for (const [id, x, z] of [['mateo', K.x - 900, 700], ['nora', K.x + 900, 690]]) vecTP(put_, t, id, {}, x, z, { flip: x > K.x });
  } });
  postFx(t, { tone: [255, 236, 214], vig: .45 });
  /* el último Eco, a pantalla completa */
  ecoMojadoMO(t, pulsoTP(t, S.ultimo + .8, S.paraguas + 1.4, .3, .3));
  fadeTo('#000', 1 - seg(t, S.A, S.A + .8)); if (t > S.END - .6) fadeTo('#000', seg(t, S.END - .6, S.END)); }
/* ---------- la plaza: la libreta del alcalde ---------- */
const PRS_MO = { x: 0, z: 775, y: 50 };
/* la libreta de tareas (la de «Un alcalde de copa»): tres líneas que se van escribiendo */
function libretaMO(t, a, n, o = {}) { if (a < .01) return; const k = insK(), w = 640 * k, h = 520 * k; ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = a; ctx.translate(W * .5, H * .52); ctx.rotate(-.04);
  ctx.fillStyle = 'rgba(0,0,0,.4)'; ctx.fillRect(-w / 2 + 12 * k, -h / 2 + 16 * k, w, h); ctx.fillStyle = 'rgb(250,246,232)'; ctx.fillRect(-w / 2, -h / 2, w, h); ctx.fillStyle = 'rgb(200,60,50)'; ctx.fillRect(-w / 2, -h / 2, w, 46 * k);
  ctx.strokeStyle = 'rgba(120,160,200,.5)'; ctx.lineWidth = 1.5 * k; for (let y = -h / 2 + 90 * k; y < h / 2; y += 48 * k) { ctx.beginPath(); ctx.moveTo(-w / 2, y); ctx.lineTo(w / 2, y); ctx.stroke(); } ctx.strokeStyle = 'rgba(220,90,90,.5)'; ctx.beginPath(); ctx.moveTo(-w / 2 + 70 * k, -h / 2 + 46 * k); ctx.lineTo(-w / 2 + 70 * k, h / 2); ctx.stroke();
  ctx.fillStyle = '#fff'; ctx.font = `700 ${24 * k}px "Caveat", cursive`; ctx.textAlign = 'left'; ctx.textBaseline = 'middle'; ctx.fillText('ALMAGRE, POR NUESTRA CUENTA · P. Copete', -w / 2 + 20 * k, -h / 2 + 24 * k);
  const L = ['1. Luz propia: la presa es nuestra', '   (cortar el cable de Sinergia)', '2. La playa: ¡turistas!', '3. Calles nuevas (hay sitio para 4)', '4. ...'];
  ctx.fillStyle = 'rgb(30,40,90)'; ctx.font = `600 ${32 * k}px "Caveat", cursive`; for (let i = 0; i < Math.min(L.length, n); i++) ctx.fillText(L[i], -w / 2 + 84 * k, -h / 2 + 112 * k + i * 48 * k);
  ctx.restore(); T0(); }
const PUEBLO_MO = [['teo', -760, 560], ['valeria', -640, 600], ['tetera', -500, 520], ['lola', -380, 640], ['hortensia', -270, 520], ['fermin', 260, 560], ['pipa', 380, 500], ['tito', 480, 540], ['anselmo', 600, 620], ['carmen', 720, 560],
  ['mateo', 860, 640], ['ines', -880, 680], ['nora', 940, 700], ['beige', -1100, 760], ['tempano', 1140, 770], ['bruno', 1040, 520]];
function plazaGenteMO(put_, t, f = {}, o = {}) { for (const [id, x, z] of PUEBLO_MO) { if ((o.fuera || []).includes(id)) continue; const salta = o.salta ? Math.max(0, Math.sin((t - o.salta) * 9 + x)) * 24 * clamp(1 - (t - o.salta) / 2.4) * (t > o.salta ? 1 : 0) : 0;
    vecTP(put_, t, id, { ...(o.feliz ? { happy: true } : {}), ...(f[id] || {}) }, x, z, { flip: x > PRS_MO.x - 400, y: salta }); } }
function scenePlazaMO(t) { T_TP = t; SOL.on = 0; const S = QPZA;
  const wide = cEnc(0, 1300, .78, -260, 40, -200, -220), pros = cuTP('prospero', PRS_MO.x, PRS_MO.z, .75, { d: 420, dx: -20, y: PRS_MO.y }), gente = cEnc(0, 620, 1.0, -90, 60, -100, -120), sev = cuTP('severino', -480, 1000, .85, { d: 220 });
  camSet(planoTP(t, [[S.A, t2 => camKeys(t2, [[S.A, push(wide, .9)], [S.pros, wide]])], [S.pros + 1.6, pros], [S.uno, pros], [S.tres + 3.4, sev], [S.manos, pros], [S.alzan, gente]]));
  fill('#000');
  plazaSinHorizonteTP(t, { ren: 1, hour: 11, items: put_ => {
    vecTP(put_, t, 'prospero', { sash: true, happy: true }, PRS_MO.x, PRS_MO.z, { flip: false, y: PRS_MO.y });
    vecTP(put_, t, 'severino', { card: true }, -480, 1000, {});
    plazaGenteMO(put_, t, {}, { feliz: t > S.alzan - .2, salta: t > S.alzan ? S.alzan : null });
  } });
  postFx(t, { tone: [255, 240, 220], vig: .4 });
  /* la libreta a pantalla completa mientras enumera */
  libretaMO(t, pulsoTP(t, S.uno - .2, S.tres + 3.4, .3, .3), t < S.dos ? 2 : t < S.tres ? 3 : 5);
  fadeTo('#000', 1 - seg(t, S.A, S.A + .8)); }
/* ---------- los primeros turistas: el autobús de la línea 12 en la plaza ---------- */
const BUS_MO = { x: 1300, z: 1380 };
/* el folleto de turismo de Fermín: impreso en casa, con la tinta corrida y un sol torcido */
function folletoMO(t, a, o = {}) { if (a < .01) return; const k = insK(), w = 520 * k, h = 700 * k; ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = a; ctx.translate(W * .5, H * .5); ctx.rotate(.05);
  ctx.fillStyle = 'rgba(0,0,0,.4)'; ctx.fillRect(-w / 2 + 12 * k, -h / 2 + 16 * k, w, h); ctx.fillStyle = 'rgb(252,250,244)'; ctx.fillRect(-w / 2, -h / 2, w, h);
  /* el sol (amarillo corrido, con el cian de otra pasada desplazado: impresora de casa) */ for (const [dx, col] of [[6, 'rgba(80,200,230,.5)'], [0, 'rgba(250,200,40,.85)']]) { ctx.fillStyle = col; ctx.beginPath(); ctx.arc(dx * k, -h / 2 + 200 * k, 90 * k, 0, TAU); ctx.fill(); }
  ctx.fillStyle = 'rgba(60,140,210,.8)'; ctx.fillRect(-w / 2, -h / 2 + 290 * k, w, 110 * k); ctx.fillStyle = 'rgba(240,210,150,.9)'; ctx.fillRect(-w / 2, -h / 2 + 400 * k, w, 60 * k);
  ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; for (const [dx, col] of [[3, 'rgba(230,60,140,.5)'], [0, 'rgba(30,30,40,.92)']]) { ctx.fillStyle = col; ctx.font = `700 ${66 * k}px "Pacifico", cursive`; ctx.fillText('¡Almagre!', dx * k, -h / 2 + 76 * k); ctx.font = `${30 * k}px "Josefin Sans", sans-serif`; ctx.fillText('SOL · PLAYA · BUENA GENTE', dx * k, -h / 2 + 510 * k); }
  ctx.fillStyle = 'rgba(30,30,40,.8)'; ctx.font = `${20 * k}px "Space Mono", monospace`; ctx.fillText('Pregunte por el alcalde', 0, -h / 2 + 580 * k); ctx.fillText('(el del sombrero)', 0, -h / 2 + 612 * k);
  /* rayas de tinta que faltan (cabezal sucio) */ for (let i = 0; i < 7; i++) { ctx.fillStyle = 'rgba(252,250,244,.75)'; ctx.fillRect(-w / 2, -h / 2 + (90 + i * 96) * k, w, 5 * k); }
  ctx.restore(); T0(); }
function sceneBusMO(t) { T_TP = t; SOL.on = 0; const S = QBUS, llega = seg(t, S.A + .2, S.bus + 3.0), bx = lerp(3200, BUS_MO.x, 1 - Math.pow(1 - llega, 3)), door = seg(t, S.bus + 3.0, S.bus + 3.5),
    L = SSX.busL ? SSX.busL.L : 1100, dX = bx - L / 2 + 86, baja = seg(t, S.baja - .3, S.folleto - .2), cx = lerp(dX, 800, baja), cz = lerp(1360, 1230, baja), turis = seg(t, S.turistas, S.turistas + 3);
  const wide = cEnc(500, 1280, .7, -240, 40, -100, -200), fer = cEnc(700, 1220, 1.5, -80, 60, 760, -120), cic = cuTP('cicero', 800, 1230, .78, { d: 340 }), ferC = cuTP('fermin', 620, 1220, .9, { d: 320 });
  camSet(planoTP(t, [[S.A, wide], [S.folleto - .6, fer], [S.tinta, cic], [S.triturar, ferC], [S.guardar, cic], [S.guarda, fer]]));
  fill('#000');
  plazaSinHorizonteTP(t, { ren: 1, hour: 11, items: put_ => {
    put_(BUS_MO.z, () => busLineaMO(t, bx, BUS_MO.z, { dir: -1, door, v: llega < 1 ? 600 : 0, inside: .2 }));
    /* los turistas que bajan antes que él, con sombrero de paja, hacia la playa (a la izquierda) */
    for (const [id, i] of [['nora', 0], ['ivan', 1], ['lucia', 2]]) { const u = seg(t, S.turistas + i * .9, S.turistas + i * .9 + 6), x = lerp(dX, -1400 - i * 200, u), z = lerp(1360, 1000 + i * 60, u); if (u > 0 && u < 1) { const f = { happy: true, ...andarTP(t + i * .1) }; vecTP(put_, t, id, f, x, z, { flip: true, after: () => pajaMO(id, f, x, 0, z, { flip: true }) }); } }
    if (t > S.baja - .3) vecTP(put_, t, 'cicero', { toalla: true, happy: t < S.triturar || t > S.guardar, wide: win(t, S.triturar, S.guardar), ...(baja > 0 && baja < 1 ? andarTP(t) : {}) }, cx, cz, { flip: true });
    vecTP(put_, t, 'fermin', { happy: t < S.triturar || t > S.guardar + 1, sad: win(t, S.triturar, S.guardar + 1) }, 620, 1220, { flip: false });
    for (const [id, x, z] of [['pipa', 380, 1150], ['tito', 480, 1170], ['prospero', 260, 1240]]) vecTP(put_, t, id, { happy: true, ...(id === 'prospero' ? { sash: true } : {}) }, x, z, { flip: false });
    /* el folleto: de Fermín a Cícero y al bolsillo del delantal */
    if (win(t, S.folleto, S.guarda + 1.6)) put_(1140, () => { const u = seg(t, S.folleto + .4, S.lee), g_ = seg(t, S.guarda, S.guarda + 1.2), p = PJ(lerp(660, 760, u), lerp(-70, -96, u) + g_ * 40, 1225), s = PS(1140); if (g_ < 1) { ctx.fillStyle = 'rgb(250,200,80)'; ctx.fillRect(p[0] - 9 * s, p[1] - 12 * s, 18 * s, 24 * s); } });
  } });
  postFx(t, { tone: [255, 240, 220], vig: .4 });
  folletoMO(t, pulsoTP(t, S.lee - .1, S.tinta + 2.8, .3, .3));
  if (t > S.END - .6) fadeTo('#000', seg(t, S.END - .6, S.END)); }
/* el puente: drawHotel llama a lobbyDecor, que vive en el ámbito VESTMO (su vestibuloPaint choca con el de «Planta 99») */
function lobbyDecor(t, o) { return VESTMO.lobbyDecor(t, o); }
