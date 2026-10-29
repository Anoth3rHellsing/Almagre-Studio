/* =====================================================================
   SOLO LAS PUNTAS · LAS ESCENAS NUEVAS (insertos; cada una con su tiempo local, que empieza en 0)
   · las noticias en el cuartel (Chile amanece más largo; por qué echaron a Don Nack de Sinergia)
   · la cita (Ramiro llama a la peluquería desde el paradero: agenda llena hasta el 2040)
   · el motivo (treinta años cortando solo las puntas)
   · la tarjeta (el ventanal tiene cerradura de Sinergia; Cachupín le arranca la tarjeta a Don Nack)
   · la condena (Don Nack les corta el pelo gratis a los quiltros) · los poscréditos (la tortuga se despierta)
   ===================================================================== */
/* ---------- utilería ---------- */
function npTelefono(x, y, z, col = 'rgb(30,30,36)') { const p = PJ(x, -y, z), s = PS(z); ctx.fillStyle = col; ctx.fillRect(p[0] - 3 * s, p[1] - 8 * s, 6 * s, 14 * s); ctx.fillStyle = 'rgba(150,220,255,.8)'; ctx.fillRect(p[0] - 2 * s, p[1] - 6 * s, 4 * s, 6 * s); }
function npTarjeta(x, y, z, rot = 0) { const p = PJ(x, -y, z), s = PS(z); ctx.save(); ctx.translate(p[0], p[1]); ctx.rotate(rot); ctx.fillStyle = 'rgb(250,250,246)'; ctx.fillRect(-7 * s, -5 * s, 14 * s, 10 * s); ctx.fillStyle = 'rgb(206,46,58)'; ctx.fillRect(-7 * s, -5 * s, 14 * s, 3 * s); ctx.restore(); }
/* la cuenta atrás de la Gran Permanente (tiempo de la escena de la peluquería) */
function cuentaAt(t) { if (t < NKG.ON[1]) return null; if (t >= NKN.JAM[0]) return t < NKN.MAPA[0] ? 'ERROR' : null; const s = t < 189.6 ? 15 + 45 * (189.6 - t) / (189.6 - NKG.ON[1]) : 3; return 'ALASKA EN 0:' + String(Math.ceil(s)).padStart(2, '0'); }
/* =========================== LAS NOTICIAS (en el cuartel, 22 s) =========================== */
const NKNT = { MIRE: .4, TV: [2.0, 12.0], LOLA1: 2.6, LOLA2: 7.2, FLEQ: 12.6, VALIENTE: 17.4, SERIO: 19.2, END: 22.0 };
function tvNoticias(g, x, y, w, h, u) {
  g.save(); g.beginPath(); g.rect(x, y, w, h); g.clip(); const k = h / 600;
  if (u < NKNT.LOLA2 - .4) { /* la playa de Arica, peinada a rayas perfectas */
    const gr = g.createLinearGradient(0, y, 0, y + h * .45); gr.addColorStop(0, '#7fbfe6'); gr.addColorStop(1, '#d4eef8'); g.fillStyle = gr; g.fillRect(x, y, w, h * .45);
    g.fillStyle = '#c7b48a'; g.beginPath(); g.moveTo(x + w * .55, y + h * .45); for (let i = 0; i <= 10; i++) g.lineTo(x + w * (.55 + i * .045), y + h * (.45 - .18 * Math.sin(i / 10 * PI))); g.lineTo(x + w, y + h * .45); g.fill();
    g.fillStyle = '#2f7fb0'; g.fillRect(x, y + h * .45, w, h * .3); g.fillStyle = 'rgba(255,255,255,.55)'; for (let i = 0; i < 14; i++) g.fillRect(x, y + h * (.47 + i * .02), w, 2 * k);
    g.fillStyle = '#e9d6a6'; g.fillRect(x, y + h * .75, w, h * .25); g.strokeStyle = 'rgba(160,130,80,.6)'; g.lineWidth = 3 * k; for (let i = 0; i < 26; i++) { const xx = x + i * w / 25; g.beginPath(); g.moveTo(xx, y + h * .75); g.lineTo(xx + w * .1, y + h); g.stroke(); }
    g.fillStyle = 'rgb(40,36,44)'; g.fillRect(x + w * .1, y + h * .62, w * .3, h * .03); for (let i = 0; i < 22; i++) g.fillRect(x + w * .1 + i * w * .3 / 22, y + h * .65, w * .006, h * .06);
    g.fillStyle = '#fff'; g.font = `700 ${26 * k}px "Space Mono", monospace`; g.textAlign = 'left'; g.fillText('ARICA, 08:12', x + w * .04, y + h * .1); }
  else { npMapa(g, x + w * .18, y + h * .02, w * .64, h * .76, u, { prog: .045 + .01 * Math.sin(u * 3), style: 'agua', pulse: true }); g.fillStyle = 'rgb(255,220,120)'; g.font = `${50 * k}px "Bebas Neue", sans-serif`; g.textAlign = 'center'; g.fillText('¿QUIÉN PEINA LA COSTA?', x + w / 2, y + h * .12); }
  /* la presentadora en su recuadro, el rótulo de ÚLTIMA HORA y el teletipo */
  { const bx = x + w * .02, by = y + h * .52, bw = w * .2, bh = h * .26; g.fillStyle = 'rgb(30,40,70)'; g.fillRect(bx, by, bw, bh); const c = elencoCanvas('lola', { happy: true, sing: Math.floor(u * 6) % 2 === 0 }), sc = bh * .9 / c.height; g.imageSmoothingEnabled = false; g.drawImage(c, bx + bw / 2 - c.width * sc / 2, by + bh - c.height * sc, c.width * sc, c.height * sc); g.strokeStyle = '#fff'; g.lineWidth = 2 * k; g.strokeRect(bx, by, bw, bh); }
  g.fillStyle = 'rgb(206,30,40)'; g.fillRect(x, y + h * .8, w * .3, h * .08); g.fillStyle = '#fff'; g.font = `${40 * k}px "Bebas Neue", sans-serif`; g.textAlign = 'left'; g.textBaseline = 'middle'; g.fillText('ÚLTIMA HORA', x + w * .02, y + h * .84);
  g.fillStyle = 'rgb(250,248,240)'; g.fillRect(x + w * .3, y + h * .8, w * .7, h * .08); g.fillStyle = 'rgb(20,20,30)'; g.font = `${34 * k}px "Bebas Neue", sans-serif`; g.fillText('CHILE AMANECE 312 KM MÁS LARGO', x + w * .32, y + h * .84);
  g.fillStyle = 'rgb(20,30,60)'; g.fillRect(x, y + h * .88, w, h * .12); g.fillStyle = 'rgb(255,220,120)'; g.font = `700 ${24 * k}px "Space Mono", monospace`; const tick = 'PERÚ, PERPLEJO · LOS BAÑISTAS: «LA PLAYA ESTÁ PEINADA» · LAS GAVIOTAS, DESPEINADAS · SE BUSCA AL PELUQUERO · '; g.fillText(tick + tick, x + w - ((u * 160 * k) % (tick.length * 14 * k)), y + h * .94);
  g.restore(); }
function sceneNoticias(u) {
  if (win(u, ...NKNT.TV)) { fill('#0b0b10'); ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); const m = H * .06, w = Math.min(W - 2 * m, (H - 2 * m) * 16 / 9), h = w * 9 / 16, x = (W - w) / 2, y = (H - h) / 2;
    ctx.fillStyle = 'rgb(40,40,46)'; ctx.fillRect(x - 14, y - 14, w + 28, h + 28); tvNoticias(ctx, x, y, w, h, u); ctx.fillStyle = 'rgba(255,255,255,.04)'; for (let yy = y; yy < y + h; yy += 4) ctx.fillRect(x, yy, w, 1); ctx.restore(); T0(); postFx(u, { vig: .5 }); return; }
  const rosa = fr(NROSA.x, NROSA.z, 2.6, -48, 30, -40), duck = fr(RAM_CU.x, RAM_CU.z, 3.0, -22, 20, 10), scr = fr(-20, CU.ZB, 1.5, -200, -10);
  camSet(u < NKNT.TV[0] ? scr : u < NKNT.VALIENTE ? rosa : u < NKNT.SERIO ? duck : rosa);
  drawCuartel(u, { screen: () => (g, w, h, tt) => fichaNack(g, w, h, 999),
    items: put_ => {
      put_(NROSA.z, () => { pxShadow('rosa', NROSA.x, NROSA.z, 0); pxDraw('rosa', { blink: blinkAt(u, 4) }, NROSA.x, 0, NROSA.z, { flip: true }); posMark('rosa', NROSA.x, 0, NROSA.z, 96); });
      put_(NTET.z, () => { pxShadow('tetera', NTET.x, NTET.z, 0); pxDraw('tetera', { blink: blinkAt(u, 6) }, NTET.x, 0, NTET.z, { flip: true }); posMark('tetera', NTET.x, 0, NTET.z, 67); });
      actor(put_, 'ramiro', { ...RAM, blink: blinkAt(u, 1), quack: npHabla('ramiro', u), wide: win(u, NKNT.FLEQ + 2, NKNT.VALIENTE) }, RAM_CU.x, 0, RAM_CU.z, {}); } });
  grade([214, 236, 236]); postFx(u, { tone: [224, 246, 240], vig: .66 });
}
const DLG_NOTICIAS = [
  { t: NKNT.MIRE, who: 'rosa', txt: 'Y hay más. Mire.', face: {}, hold: .2 },
  { t: NKNT.LOLA1, who: 'lola', mood: 'prisa', txt: '¡Última hora! Chile amaneció trescientos doce kilómetros más largo.', face: { happy: true }, hold: .2 },
  { t: NKNT.LOLA2, who: 'lola', txt: 'En Perú no entienden nada. Y la playa... amaneció peinada.', face: { wide: true }, hold: .3 },
  { t: NKNT.FLEQ, who: 'rosa', txt: 'Lo echaron de Sinergia por cortarle el flequillo al Doctor Beige... en plena junta.', face: {}, hold: .2 },
  { t: NKNT.VALIENTE, who: 'ramiro', mood: 'tecnico', txt: '...Valiente.', face: { spy: true }, hold: .3 },
  { t: NKNT.SERIO, who: 'rosa', txt: 'Y ahora va en serio.', face: {}, hold: .3 },
];
/* brillo de campanitas (arpegio agudo que se apaga) */
function brilloN(at, dur, v = 1) { for (let i = 0; i < 7; i++) tone(1568 * Math.pow(1.122, i % 4) * (i > 3 ? 2 : 1), at + i * dur / 9, .35, .018 * v, 'sine'); }
/* sintonía de telediario: bajo en corcheas y una campanita cada compás */
function noticiasJingleN(E, t0, t1) { const B = [48, 45, 41, 43], M = [79, 76, 77, 74];
  for (let i = 0; ; i++) { const a0 = t0 + i * .25; if (a0 >= t1) break; const bar = Math.floor(i / 8);
    E.push([a0, a => tri(B[bar % 4] + (i % 2 ? 12 : 0), a, .2, .5)]);
    if (i % 8 === 0) E.push([a0, a => lead(M[bar % 4], a, .5, .35, 'pulse')]); } }
function evNoticias() { const E = [], at = (t, f) => E.push([t, f]);
  at(NKNT.TV[0], a => { for (const [i, n] of [72, 76, 79, 84].entries()) lead(n, a + i * .1, .25, .5, 'pulse'); tri(48, a, .6, .9); }); noticiasJingleN(E, NKNT.TV[0] + .6, NKNT.TV[1] - .2);
  at(NKNT.TV[1], a => tone(1200, a, .08, .03, 'square')); at(NKNT.VALIENTE, a => quack(a, .5, 290));
  theme(E, NKNT.TV[1] + .2, NKNT.END, { drums: false, hats: true, chords: true, melody: false, v: .5 }); return E; }
/* =========================== LA CITA (en el paradero, 16 s) =========================== */
const NKCI = { TEL: .4, RING: [1.6, 2.8], CONTESTA: 3.2, CITA: 6.6, IMPOSIBLE: 9.2, CLIC: 11.8, PLANB: 12.6, END: 16.0 };
function sceneCita(u) {
  const RX = CALLE.PARADERO + 120, rulo = (u >= NKCI.CONTESTA - .2 && u < NKCI.CITA) || (u >= NKCI.IMPOSIBLE - .2 && u < NKCI.PLANB);
  camSet(rulo ? cEnc(NKA_R[0][0] + 30, 960, 4.0, -30, 80, 0, -60) : u < NKCI.PLANB + 1.6 ? cEnc(RX + 20, 900, 4.0, -30, 80, 0, -60) : camKeys(u, [[NKCI.PLANB + 1.6, cEnc(RX + 20, 900, 4.0, -30, 80, 0, -60)], [NKCI.END, cEnc(RX + 200, 900, 2.6, -50, 80, 0, -90)]]));
  drawCalleCN(NKA.A + 12 + u, { luz: 'dia', cerrado: true,
    items: put_ => {
      tortugaYPerros(put_, NKA.A + 12 + u, NKX.A);
      put_(900, () => { pxShadow('ramiro', RX, 900, 0, { w: 12 }); pxDraw('ramiro', { ...RAM, shades: u > NKCI.PLANB + .6, blink: blinkAt(u, 1), quack: npHabla('ramiro', u), angry: win(u, NKCI.CLIC, NKCI.PLANB + 1) }, RX, 0, 900); posMark('ramiro', RX, 0, 900, 40); if (u > NKCI.TEL && u < NKCI.PLANB) npTelefono(RX + 22, 36, 898); });
      for (let i = 0; i < 2; i++) { const [x, z] = NKA_R[i]; put_(z, () => { pxShadow('rulo', x, z, 0); pxDraw('rulo', { tint: i ? 'azul' : undefined, blink: blinkAt(u, 3 + i), talk: i === 0 && npHabla('rulo', u), happy: i === 0 && win(u, NKCI.IMPOSIBLE, NKCI.CLIC) }, x, 0, z, { flip: i === 1 }); posMark('rulo', x, 0, z, 40); if (i === 0 && u > NKCI.RING[1] && u < NKCI.CLIC + .3) npTelefono(x + 26, 34, z - 2, 'rgb(236,110,160)'); }); }
    } });
  postFx(u, { tone: [255, 248, 236], vig: .45 });
  bigWord('¡RIIING!', u, NKCI.RING[0], NKCI.RING[1], '#ffffff', { y: .3, size: 48 });
  bigWord('¡CLIC!', u, NKCI.CLIC, NKCI.CLIC + .7, '#ffffff', { y: .3, size: 52 });
}
const DLG_CITA = [
  { t: NKCI.TEL, who: 'ramiro', mood: 'tecnico', txt: '...Primero, una cita.', face: { spy: true, shades: true }, hold: .3 },
  { t: NKCI.CONTESTA, who: 'rulo', mood: 'prisa', txt: '¡Peluquería Nack! ¿En qué le podemos peinar?', face: { happy: true }, hold: .2 },
  { t: NKCI.CITA, who: 'ramiro', mood: 'tecnico', txt: 'Una cita. Hoy.', face: { spy: true, shades: true }, hold: .2 },
  { t: NKCI.IMPOSIBLE, who: 'rulo', mood: 'prisa', txt: '¡Imposible! Agenda llena hasta el 2040.', face: { happy: true }, hold: .2 },
  { t: NKCI.PLANB, who: 'ramiro', mood: 'tecnico', txt: '...Plan B.', face: { spy: true, shades: true }, hold: .6 },
];
function evCita() { const E = [], at = (t, f) => E.push([t, f]);
  for (let k = 0; k < 6; k++) at(NKCI.TEL + .6 + k * .12, a => tone(1200 + (k % 3) * 200, a, .06, .02, 'square'));
  for (const r of [NKCI.RING[0], NKCI.RING[0] + .6]) at(r, a => { for (let k = 0; k < 8; k++) tone(1400 + (k % 2) * 300, a + k * .04, .04, .025, 'square'); });
  at(NKCI.CLIC, a => { tone(600, a, .05, .05, 'square'); tone(425, a + .2, 1.2, .02, 'sine'); }); at(NKCI.PLANB + .4, a => spyChord(a, .6, 1.4)); return E; }
/* =========================== EL MOTIVO (en la silla, 18 s) =========================== */
const NKMO = { CUANTAS: .4, MUCHAS: 4.4, MILLONES: 5.8, LARGO: 10.0, HUMEDAD: 13.2, DETALLES: 16.4, END: 18.0 };
function sceneMotivo(u) {
  const C = NPL.CHAIR, NX = C.x + 100, NZ = C.z - 30, dream = win(u, NKMO.LARGO - .2, NKMO.HUMEDAD);
  camSet(u < NKMO.MUCHAS ? cEnc(NX, NZ, 3.4, -70, 70, 0, -100) : u < NKMO.MILLONES ? cEnc(C.x, C.z, 4.2, -70, 60, 0, -100) : u < NKMO.LARGO ? cEnc(NX - 20, NZ, 3.0, -80, 70, 0, -100) : u < NKMO.HUMEDAD ? camKeys(u, [[NKMO.LARGO, cEnc(NX - 60, NZ, 2.2, -150, 50, 0, -150)], [NKMO.HUMEDAD, cEnc(NX - 80, NZ, 1.9, -170, 50, 0, -170)]]) : u < NKMO.DETALLES ? cEnc(C.x, C.z, 4.2, -70, 60, 0, -100) : cEnc(NX, NZ, 3.6, -70, 70, 0, -100));
  drawPelu(NKG.A + 20 + u, { luz: 'dia', screen: (g, w, h, tt) => npMapa(g, 0, 0, w, h, tt, { prog: 0, style: 'nack', km: true }),
    items: put_ => {
      put_(C.z, () => npSilla(u, C.x, C.z, { strap: 1, after: () => { const f = { ...RAM, shades: true, blink: blinkAt(u, 1), quack: npHabla('ramiro', u) }; pxDraw('ramiro', f, C.x, 40, C.z - 6); posMark('ramiro', C.x, 40, C.z, 40); npCapa(u, C.x, 70, C.z - 8, { w: 40, h: 34 }); } }));
      put_(NZ, () => { pxShadow('nack', NX, NZ, 0, { w: 16 }); pxDraw('nack', { blink: blinkAt(u, 5), talk: npHabla('nack', u), happy: dream, arms: dream ? 'up' : win(u, NKMO.MILLONES, NKMO.LARGO) ? 'snip' : undefined, angry: win(u, NKMO.MILLONES + 1.6, NKMO.LARGO), open: win(u, NKMO.MILLONES, NKMO.LARGO) ? .2 + .5 * Math.abs(Math.sin(u * 8)) : .25, wide: win(u, NKMO.HUMEDAD + .6, NKMO.DETALLES) }, NX, 0, NZ, { flip: u < NKMO.LARGO || u > NKMO.HUMEDAD + .4 }); posMark('nack', NX, 0, NZ, 110); });
      put_(NPL.MACH.z, () => npPermanente(u, NPL.MACH.x, NPL.MACH.z, { on: 0 }));
    },
    fx: t2 => { if (win(u, NKMO.MILLONES, NKMO.LARGO)) npPelos(u, NKMO.MILLONES + Math.floor((u - NKMO.MILLONES) / .8) * .8, NX - 10, 90, NZ - 4, 6); } });
  postFx(u, { tone: [255, 246, 240], vig: .5 });
}
const DLG_MOTIVO = [
  { t: NKMO.CUANTAS, who: 'nack', txt: '¿Sabe cuántas puntas he cortado en treinta años, agente?', face: {}, hold: .2 },
  { t: NKMO.MUCHAS, who: 'ramiro', mood: 'tecnico', txt: '...¿Muchas?', face: { spy: true, shades: true }, hold: .2 },
  { t: NKMO.MILLONES, who: 'nack', mood: 'prisa', txt: 'Millones. Siempre las puntas. ¡Nunca me dejan nada largo!', face: { angry: true }, hold: .2 },
  { t: NKMO.LARGO, who: 'nack', txt: 'Por eso voy a hacer lo más largo del mundo.', face: { happy: true }, hold: .3 },
  { t: NKMO.HUMEDAD, who: 'ramiro', mood: 'tecnico', txt: 'Odia la humedad... y quiere la costa.', face: { spy: true, shades: true }, hold: .2 },
  { t: NKMO.DETALLES, who: 'nack', txt: '...Los detalles, después.', face: { wide: true }, hold: .4 },
];
function evMotivo() { const E = [], at = (t, f) => E.push([t, f]); valsNack(E, .2, NKMO.LARGO - .2, { v: .5 }); at(NKMO.LARGO, a => { pad([57, 61, 64, 69], a, 3.4, .9); brilloN(a, 2.4, .7); }); at(NKMO.DETALLES - .2, a => stabT2(a, .6)); valsNack(E, NKMO.DETALLES + .8, NKMO.END + 1, { v: .5 }); return E; }
/* =========================== LA TARJETA (en el ventanal, 24 s) =========================== */
const NKTA = { KICK: [0, .6], CLANG: .5, CERRADO: 1.4, JA: 2.6, CUENTA: [7.0, 9.0], PRESTO: 9.2, GUAU: 11.0, LEAP: [11.2, 12.0], NAC: 12.0, RUN: [12.2, 14.4], EH: 12.6, CHASE: [12.8, 14.2], SLIP: 14.2, BUEN: 15.6, SWIPE: [16.8, 17.8], BIP: 17.8, NOOO: 18.8, CUENTA2: [20.4, 22.4], UP: [21.6, 23.6], END: 24.0 };
function sceneTarjeta(u) {
  const T0_ = 189.6, W_ = NK_WIN, NX0 = -170, NZ = 880 /* Nack empieza donde lo deja el duelo (-230) y se pavonea hasta NX0 */, reader = { x: NPL.WIN.x0 + 260, y: 210, z: NPL.ZB - 34 };
  const cnt = u < NKTA.CUENTA2[0] ? Math.ceil(15 - (u / NKTA.CUENTA2[0]) * 10) : Math.max(3, Math.ceil(5 - (u - NKTA.CUENTA2[0]))), cuenta = 'ALASKA EN 0:' + String(cnt).padStart(2, '0');
  if (win(u, ...NKTA.CUENTA) || win(u, ...NKTA.CUENTA2)) { fill('#1a0f1c'); ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); const m = H * .04; npMapa(ctx, W * .2, m, W * .6, H - 2 * m, u, { prog: .9 + u * .0012, style: 'nack', km: true, pulse: true }); const k = insK();
    titleText(cuenta, W / 2, H * .82, 90 * k, Math.floor(u * 4) % 2 ? '#ff5a6a' : '#ffffff', {}); ctx.restore(); T0(); postFx(u, { vig: .5 }); return; }
  /* Ramiro en el ventanal; Don Nack; Cachupín detrás del lavacabezas */
  const kick = u < NKTA.KICK[1], R = { x: W_[0], y: kick ? hop(seg(u, ...NKTA.KICK), 40) : 0, z: W_[1], f: { ...RAM, shades: true, kick, chop: kick, wide: win(u, NKTA.CLANG, NKTA.JA), quack: npHabla('ramiro', u), happy: win(u, NKTA.BUEN, NKTA.SWIPE[1]) } };
  const ch = sm(seg(u, ...NKTA.CHASE)), slip = seg(u, NKTA.SLIP, NKTA.SLIP + .5), up = sm(seg(u, ...NKTA.UP)), nx = lerp(-230, NX0, sm(seg(u, NKTA.PRESTO, NKTA.PRESTO + 1.2))) + lerp(0, -40, ch) + lerp(0, -20, up), down = slip > 0 && up < 1;
  const NF = { blink: blinkAt(u, 5), talk: npHabla('nack', u), angry: win(u, NKTA.EH, NKTA.SLIP), happy: win(u, NKTA.JA, NKTA.GUAU), laugh: win(u, NKTA.JA, NKTA.JA + 1.2) && Math.floor(u * 6) % 2 === 0, wide: win(u, NKTA.GUAU, NKTA.EH) || u > NKTA.SLIP, open: .8, badge: u < NKTA.NAC, arms: win(u, NKTA.JA + 1.4, NKTA.PRESTO + 1.6) ? 'point' : down ? 'up' : undefined, step: (ch > 0 && ch < 1) || win(u, NKTA.PRESTO, NKTA.PRESTO + 1.2) ? Math.floor(u * 8) % 2 + 1 : 0, sweat: u > NKTA.SLIP };
  let CP; { const hid = { x: NPL.SINK.x, z: NPL.SINK.z + 80 }, bite = { x: NX0 + 18, y: 30, z: NZ - 6 }, end = { x: W_[0] - 40, z: 900 };
    if (u < NKTA.GUAU) CP = { x: hid.x, y: 0, z: hid.z, f: { sit: true } };
    else if (u < NKTA.LEAP[0]) CP = { x: hid.x + 20, y: hop(seg(u, NKTA.GUAU, NKTA.LEAP[0]), 60), z: hid.z - 60, f: { bark: true } };
    else if (u < NKTA.LEAP[1]) { const v = seg(u, ...NKTA.LEAP); CP = { x: lerp(hid.x + 20, bite.x, v), y: hop(v, 80) + v * bite.y, z: lerp(hid.z - 60, bite.z, v), f: { run: 1, bark: true } }; }
    else if (u < NKTA.RUN[1]) { const v = seg(u, ...NKTA.RUN); CP = { x: lerp(bite.x, end.x, v) + Math.sin(v * 18) * 40, y: v < .2 ? bite.y * (1 - v * 5) : 0, z: lerp(bite.z, end.z, v) + Math.cos(v * 14) * 30, f: { run: Math.floor(u * 10) % 2, card: true }, flip: true }; }
    else CP = { x: end.x, y: 0, z: end.z, f: { sit: true, wag: Math.floor(u * 6) % 2, card: u < NKTA.BUEN + .3 }, flip: true }; }
  camSet(u < NKTA.JA - .2 ? shake(cEnc(W_[0] + 40, W_[1], 3.2, -110, 70, 0, -120), u, win(u, NKTA.CLANG, NKTA.CLANG + .3) ? .5 : 0) : u < NKTA.CUENTA[0] ? cEnc(NX0, NZ, 3.4, -60, 70, 0, -90) : u < NKTA.GUAU ? cEnc(NX0, NZ, 3.4, -60, 70, 0, -90) :
    u < NKTA.BUEN - .4 ? shake(cEnc(-340, 900, 2.0, -110, 60, 0, -120), u, win(u, NKTA.SLIP, NKTA.SLIP + .3) ? .5 : 0) : u < NKTA.NOOO ? cEnc(W_[0] + 40, W_[1], 3.4, -110, 70, 0, -120) : u < NKTA.CUENTA2[0] ? cEnc(nx, NZ, 3.0, -30, 70, 0, -60) : cEnc(-340, 900, 2.0, -110, 60, 0, -120));
  drawPelu(NKG.A + 60 + u, { luz: 'dia', niebla: .45, peina: 1, lock: u < NKTA.BIP ? 'red' : 'green', screen: (g, w, h, tt) => npMapa(g, 0, 0, w, h, tt, { prog: .92, style: 'nack', km: true, pulse: true, cuenta }),
    items: put_ => {
      put_(NPL.CHAIR.z, () => npSilla(u, NPL.CHAIR.x, NPL.CHAIR.z, {}));
      put_(NPL.MACH.z, () => npPermanente(u, NPL.MACH.x, NPL.MACH.z, { on: 1, lever: 1 }));
      actor(put_, 'ramiro', R.f, R.x, R.y, R.z, {}); if (win(u, NKTA.BUEN, NKTA.BIP + .3)) put_(R.z - 2, () => { const v = seg(u, ...NKTA.SWIPE); npTarjeta(lerp(R.x + 24, reader.x, v), lerp(30, reader.y, v), lerp(R.z - 2, reader.z, v), v * .4); });
      put_(NZ, () => { if (!down) pxShadow('nack', nx, NZ, 0, { w: 16 }); pxDraw('nack', NF, nx, down ? 0 : 0, NZ, { flip: true, rot: down ? 1.35 * Math.min(1, slip * 2) * (1 - up) : 0 }); posMark('nack', nx, 0, NZ, down ? 40 : 110); });
      put_(CP.z, () => { pxShadow('perro0', CP.x, CP.z, 0, { w: 14 }); pxDraw('perro0', CP.f, CP.x, CP.y, CP.z, { flip: CP.flip }); posMark('perro0', CP.x, CP.y, CP.z, 40); });
      for (let i = 0; i < 2; i++) put_(NPL.SINK.z + 2, () => pxDraw('rulo', { tint: i ? 'azul' : undefined, blink: true }, NPL.SINK.x + (i ? 30 : -30), 70, NPL.SINK.z, { rot: i ? .4 : -.4 }));
    },
    fx: t2 => { npPelos(u, NKTA.SLIP, nx, 10, NZ, 18, 'rgb(60,44,36)'); if (win(u, NKTA.BIP, NKTA.BIP + .6)) { const p = toPx(PJ(reader.x, -reader.y, reader.z)); pxBurst(p[0], p[1], Math.max(2, Math.round(2 * PS(900) * U)), u - NKTA.BIP, 12, 41, [[120, 255, 140], [255, 255, 255]], 12, 10, .5); } } });
  npNiebla(u, .15, { dir: 1, a: .3 });
  postFx(u, { tone: [255, 246, 240], vig: .5 });
  bigWord('¡CLANG!', u, NKTA.CLANG, NKTA.CLANG + .8, '#ffd84a', { y: .3, size: 60 });
  bigWord('¡GUAU!', u, NKTA.GUAU, NKTA.GUAU + .8, '#ffd84a', { y: .3, size: 64 });
  bigWord('¡ÑAC!', u, NKTA.NAC, NKTA.NAC + .7, '#ffffff', { y: .26, size: 60 });
  bigWord('¡ZAS!', u, NKTA.SLIP, NKTA.SLIP + .8, '#ffffff', { y: .3, size: 60 });
  bigWord('¡BIP!', u, NKTA.BIP, NKTA.BIP + .8, '#8aff9a', { y: .3, size: 60 });
}
const DLG_TARJETA = [
  { t: NKTA.CERRADO, who: 'ramiro', mood: 'tecnico', txt: '...¿Cerrado?', face: { spy: true, shades: true }, hold: .2 },
  { t: NKTA.JA, who: 'nack', mood: 'prisa', txt: '¡Ja! Con la Gran Permanente en marcha, todo se cierra. Solo abre mi tarjeta.', face: { happy: true }, hold: .2 },
  { t: NKTA.PRESTO, who: 'nack', txt: 'Y mi tarjeta no se la presto a nadie.', face: { happy: true }, hold: .2 },
  { t: NKTA.EH, who: 'nack', mood: 'prisa', txt: '¡Eh! ¡Mi tarjeta! ¡Perro!', face: { angry: true }, hold: .1 },
  { t: NKTA.BUEN, who: 'ramiro', mood: 'tecnico', txt: 'Buen perro.', face: { spy: true, shades: true }, hold: .2 },
  { t: NKTA.NOOO, who: 'nack', mood: 'prisa', txt: '¡Noooo...!', face: { wide: true }, hold: .4 },
];
function evTarjeta() { const E = [], at = (t, f) => E.push([t, f]);
  at(NKTA.KICK[0], a => kick3(a, 1)); at(NKTA.CLANG, a => { clangN(a, 1); for (let k = 0; k < 3; k++) tone(300, a + .3 + k * .25, .15, .03, 'square'); });
  at(NKTA.JA, a => { for (let k = 0; k < 4; k++) snipN(a + k * .25, .7); }); at(NKTA.CUENTA[0], a => { for (let k = 0; k < 8; k++) tone(880, a + k * .25, .08, .03, 'square'); });
  surfChase(E, NKTA.GUAU - .4, NKTA.BUEN - .6); at(NKTA.GUAU, a => ladridoN(a, 1.2, 900)); at(NKTA.NAC, a => { clacN(a, .9); ladridoN(a + .1, .6, 960); }); for (let t = NKTA.RUN[0]; t < NKTA.RUN[1]; t += .14) at(t, a => stepTap(a, .3, 2600));
  at(NKTA.SLIP, a => { whoosh(a, .4, .8, 1500, 300); thump(a + .35, 1, 90); }); at(NKTA.BUEN + .6, a => ladridoN(a, .6, 980));
  at(NKTA.BIP, a => { tone(1760, a, .12, .05, 'square'); tone(2637, a + .14, .3, .04, 'square'); }); at(NKTA.NOOO + .4, a => pad([45, 48, 52], a, 1.8, .9, 'sawtooth'));
  at(NKTA.CUENTA2[0], a => { for (let k = 0; k < 8; k++) tone(988, a + k * .25, .08, .035, 'square'); drumRoll2(a, 3.4, 1); }); return E; }
/* =========================== LA CONDENA (en la vereda, al atardecer, 24 s) =========================== */
const NKCO = { RADIO: .2, PUNTAS: 4.0, POMPON: 5.0, SIGUIENTE: 7.0, NEXT: [7.4, 8.4], PASA: [8.6, 10.6], BONITO: 9.6, LOSE: 11.6, SUYO: 13.2, PATO: 15.8, BAJA: [16.4, 17.0], SALTA: [17.0, 17.8], PUNTAS2: 18.6, POMPON2: 20.0, VAN: [21.4, 24.0], END: 24.0 };
function sceneCondena(u) {
  const CH = { x: 640, z: 930 }, NXc = 750, cliente = u < NKCO.NEXT[1] ? 1 : u < NKCO.SALTA[0] ? 2 : 0, rx = u < NKCO.PASA[0] ? 200 : u < NKCO.VAN[0] ? lerp(200, 470, sm(seg(u, ...NKCO.PASA))) : lerp(470, 120, seg(u, ...NKCO.VAN)), walking = win(u, ...NKCO.PASA) || u > NKCO.VAN[0];
  camSet(u < NKCO.PUNTAS ? cEnc(760, 960, 1.4, -110, 60, 0, -120) : u < NKCO.SIGUIENTE ? cEnc(CH.x + 50, CH.z, 3.4, -70, 70, 0, -100) : u < NKCO.PASA[0] ? cEnc(560, 960, 3.6, -40, 80, 0, -70) : u < NKCO.SALTA[0] ? cEnc(560, 940, 2.4, -60, 70, 0, -90) : u < NKCO.VAN[0] ? cEnc(CH.x + 40, CH.z, 3.6, -70, 70, 0, -100) : cEnc(500, 960, 1.6, -100, 60, 0, -110));
  drawCalleCN(207 + u, { luz: 'tarde', farol: 1,
    items: put_ => {
      tortugaYPerros(put_, 207 + u, NKX.END, { noDogs: true });
      put_(CH.z, () => npSilla(u, CH.x, CH.z, { after: () => { if (cliente) pxDraw('perro' + cliente, { sit: true, pompon: (cliente === 1 && u > NKCO.POMPON) || (cliente === 2 && u > NKCO.BAJA[0] - 1.2), wag: Math.floor(u * 6) % 2 }, CH.x, 46, CH.z - 6);
        else if (u > NKCO.SALTA[1]) { pxDraw('perro0', { sit: true, pompon: u > NKCO.POMPON2, wag: Math.floor(u * 6) % 2 }, CH.x, 46, CH.z - 6); posMark('perro0', CH.x, 46, CH.z, 40); } } }));
      put_(CH.z + 2, () => { pxShadow('nack', NXc, CH.z, 0, { w: 16 }); pxDraw('nack', { frizz: 2, badge: false, blink: blinkAt(u, 5), talk: npHabla('nack', u), blush: win(u, NKCO.LOSE, NKCO.SUYO), happy: win(u, NKCO.LOSE, NKCO.SUYO + 1), arms: 'snip', open: .2 + .5 * Math.abs(Math.sin(u * 9)) }, NXc, 0, CH.z, { flip: true }); posMark('nack', NXc, 0, CH.z, 110); });
      /* el cartel de la condena */
      put_(CH.z - 20, () => { const x = 500, z = CH.z - 20, a = PJ(x - 60, -150, z), b = PJ(x + 60, -60, z), s = PS(z); npLine3([x - 40, 0, z], [x - 50, -150, z], 3, 'rgb(120,90,60)'); npLine3([x + 40, 0, z], [x + 50, -150, z], 3, 'rgb(120,90,60)'); ctx.fillStyle = 'rgb(250,246,236)'; ctx.fillRect(a[0], a[1], b[0] - a[0], b[1] - a[1]);
        ctx.fillStyle = 'rgb(220,40,60)'; ctx.font = `700 ${12 * s}px "Space Mono", monospace`; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText('CORTES GRATIS', (a[0] + b[0]) / 2, a[1] + 20 * s); ctx.fillStyle = 'rgb(40,40,50)'; ctx.font = `700 ${8 * s}px "Space Mono", monospace`; ctx.fillText('POR ORDEN DE A.G.U.A.', (a[0] + b[0]) / 2, a[1] + 42 * s); ctx.fillText('(SOLO LAS PUNTAS)', (a[0] + b[0]) / 2, a[1] + 60 * s); });
      /* los Rulos, con peine y espejo; la cola de quiltros */
      for (let i = 0; i < 2; i++) { const x = i ? 850 : 580, z = 980; put_(z, () => { pxDraw('rulo', { tint: i ? 'azul' : undefined, blink: blinkAt(u, 3 + i), happy: true, talk: i === 1 && npHabla('rulo', u) }, x, 0, z, { flip: i === 1 }); posMark('rulo', x, 0, z, 40); }); }
      for (let k = 3; k < 10; k++) { const x = 900 + (k - 3) * 64, z = 900 + (k % 2) * 30; put_(z, () => pxDraw('perro' + k, { sit: true, wag: Math.floor(u * 5 + k) % 2 }, x, 0, z, { flip: true })); }
      if (u > NKCO.NEXT[0]) { const v = seg(u, NKCO.NEXT[0], NKCO.NEXT[0] + 2.4), x = lerp(CH.x, 200, v), z = lerp(CH.z - 10, 760, v); if (v < 1) put_(z, () => pxDraw('perro1', { run: Math.floor(u * 8) % 2, pompon: true }, x, v < .2 ? 46 * (1 - v * 5) : 0, z, { flip: true })); }
      if (u > NKCO.BAJA[0]) { const v = seg(u, NKCO.BAJA[0], NKCO.BAJA[0] + 2.4), x = lerp(CH.x, 1500, v), z = lerp(CH.z - 10, 760, v); if (v < 1) put_(z, () => pxDraw('perro2', { run: Math.floor(u * 8) % 2, pompon: true }, x, v < .2 ? 46 * (1 - v * 5) : 0, z, {})); }
      put_(910, () => { pxShadow('ramiro', rx, 910, 0, { w: 12 }); pxDraw('ramiro', { ...RAM, shades: true, blink: blinkAt(u, 1), quack: npHabla('ramiro', u), ...(walking ? waddle(u) : {}) }, rx, 0, 910, { flip: u > NKCO.VAN[0] }); posMark('ramiro', rx, 0, 910, 40); });
      if (u < NKCO.BAJA[1] || u > NKCO.VAN[0]) { const onChair = false, sx = u < NKCO.BAJA[1] ? rx - 60 : rx + 60; put_(922, () => { pxDraw('perro0', { sit: !walking, run: walking ? Math.floor(u * 8) % 2 : 0, wag: Math.floor(u * 6) % 2, pompon: u > NKCO.POMPON2 }, sx, 0, 922, { flip: u > NKCO.VAN[0] }); posMark('perro0', sx, 0, 922, 40); }); }
      else if (u < NKCO.SALTA[1]) { const v = seg(u, ...NKCO.SALTA), x = lerp(rx - 60, CH.x, v); put_(CH.z - 7, () => pxDraw('perro0', { run: 1 }, x, hop(v, 70) + v * 46, lerp(922, CH.z - 6, v), {})); }
    },
    fx: t2 => { for (const a of [NKCO.PUNTAS, NKCO.PUNTAS2]) npPelos(u, a + .3, CH.x + 10, 80, CH.z - 8, 10, 'rgb(200,160,100)'); } });
  npGaviotas(u, 4, { col: 'rgba(60,40,50,.8)' });
  postFx(u, { tone: [255, 226, 200], vig: .55 });
}
const DLG_CONDENA = [
  { t: NKCO.RADIO, who: 'rosa', txt: 'Y su condena: cortarle el pelo gratis a todo el barrio.', face: { happy: true }, hold: .2 },
  { t: NKCO.PUNTAS, who: 'nack', txt: '...Solo las puntas.', face: { frizz: 2 }, hold: .4 },
  { t: NKCO.SIGUIENTE, who: 'rulo', mood: 'prisa', txt: '¡El siguiente!', face: { happy: true, tint: 'azul' }, hold: .2 },
  { t: NKCO.BONITO, who: 'ramiro', mood: 'tecnico', txt: 'Bonito corte.', face: { spy: true, shades: true }, hold: .2 },
  { t: NKCO.LOSE, who: 'nack', txt: '...Lo sé.', face: { frizz: 2, blush: true }, hold: .2 },
  { t: NKCO.SUYO, who: 'nack', txt: '¿Y usted, agente? ¿Un corte?', face: { frizz: 2, happy: true }, hold: .2 },
  { t: NKCO.PATO, who: 'ramiro', mood: 'tecnico', txt: 'Soy un pato.', face: { spy: true, shades: true }, hold: .3 },
  { t: NKCO.PUNTAS2, who: 'nack', txt: '...Solo las puntas.', face: { frizz: 2, happy: true }, hold: .4 },
];
function evCondena() { const E = [], at = (t, f) => E.push([t, f]); valsNack(E, .2, NKCO.VAN[0], { v: .55, mayor: true, snip: true }); for (const a of [NKCO.PUNTAS, NKCO.PUNTAS2]) for (let k = 0; k < 4; k++) at(a + .3 + k * .22, x => snipN(x, .9));
  at(NKCO.POMPON, a => { boing(a); brilloN(a, .8, .8); }); at(NKCO.POMPON2, a => { boing(a); brilloN(a, .8, .8); ladridoN(a + .3, .6, 960); }); at(NKCO.SALTA[0], a => whoosh(a, .5, .5, 600, 1600)); at(NKCO.SIGUIENTE + .4, a => ladridoN(a, .5, 700));
  for (let t = 1; t < NKCO.END; t += 2.2 + hsh(t, 3)) at(t, a => chirp(a, .5)); theme(E, NKCO.VAN[0], NKCO.END + .5, { drums: false, hats: true, chords: true, v: .6 }); return E; }
/* =========================== LOS POSCRÉDITOS (la tortuga se despierta, 10 s) =========================== */
const NKPC = { OPEN: 2.0, YAWN: [3.0, 4.2], PRIMAVERA: 4.6, CINCO: 7.4, CLOSE: 8.6, FIN: 9.0, END: 10.0 };
function scenePoscreditos(u) {
  const tx = tortX(NKX.END); camSet(cEnc(tx + 150, NK_TZ, 2.4, -130, 60, 0, -140));
  drawCalleCN(400 + u, { luz: 'noche', farol: 1, items: put_ => { tortugaYPerros(put_, 400 + u, NKX.END + 100, { pompon: true, awake: win(u, NKPC.OPEN, NKPC.CLOSE), yawn: win(u, ...NKPC.YAWN) }); } });
  postFx(u, { tone: [200, 210, 255], vig: .65 });
  if (u > NKPC.FIN) { const k = insK(); titleText('FIN', W / 2, H * .5, 120 * k, '#ff8cb4', { a: seg(u, NKPC.FIN, NKPC.FIN + .5) }); }
  fadeTo('#000', 1 - seg(u, 0, 1.2)); if (u > NKPC.END - .6) fadeTo('#000', seg(u, NKPC.END - .6, NKPC.END));
}
const DLG_POSCREDITOS = [
  { t: NKPC.PRIMAVERA, who: 'tortuga', txt: '¿...Ya es primavera?', face: { awake: true }, hold: .4 },
  { t: NKPC.CINCO, who: 'tortuga', txt: '...Cinco minutitos más.', face: {}, hold: .2 },
];
function evPoscreditos() { const E = [], at = (t, f) => E.push([t, f]); at(.4, a => ronquidoN(a, 1)); at(NKPC.YAWN[0], a => { tone(110, a, 1.4, .06, 'sawtooth', 70); noiseHit(a, 1.2, { type: 'lowpass', f: 500, vol: .1, atk: .4, brown: true }); });
  at(NKPC.CLOSE + .2, a => ronquidoN(a, 1)); at(NKPC.FIN, a => { spyChord(a, .7, 1.4); snipN(a + .3, 1); }); return E; }
