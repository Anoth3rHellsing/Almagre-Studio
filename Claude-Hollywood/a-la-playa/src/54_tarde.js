/* =====================================================================
   ¡A LA PLAYA! · LA MAREA BAJA (mediodía: charcas, cangrejos, Ramiro de vacaciones, Beige en la roca)
   Y EL CONCURSO DE CASTILLOS (16:00–17:55)
   ===================================================================== */
/* una roca de la marea baja (para sentarse) */
function roca(x, z, w, h) { const p = PJ(x, 0, z), s = PS(z); ctx.fillStyle = 'rgba(80,70,60,.3)'; ctx.beginPath(); ctx.ellipse(p[0], p[1], w * s * 1.1, w * s * .22, 0, 0, TAU); ctx.fill();
  const g = ctx.createLinearGradient(p[0] - w * s, 0, p[0] + w * s, 0); g.addColorStop(0, 'rgb(150,146,140)'); g.addColorStop(1, 'rgb(96,92,90)'); ctx.fillStyle = g; ctx.beginPath(); ctx.moveTo(p[0] - w * s, p[1]); ctx.quadraticCurveTo(p[0] - w * s * .9, p[1] - h * s * 1.1, p[0] - w * s * .1, p[1] - h * s); ctx.quadraticCurveTo(p[0] + w * s * .8, p[1] - h * s * 1.05, p[0] + w * s, p[1]); ctx.closePath(); ctx.fill();
  ctx.fillStyle = 'rgba(90,150,90,.6)'; ctx.beginPath(); ctx.ellipse(p[0] + w * s * .3, p[1] - h * s * .2, w * s * .3, h * s * .14, 0, 0, TAU); ctx.fill(); }
/* los cangrejos que pasean de lado y las estrellas de mar (solo con la marea baja) */
const CANGREJOS = [[-200, 2100], [520, 2380], [-760, 2240], [900, 2050]], ESTRELLAS = [[260, 2300], [-520, 2160], [700, 2480], [-80, 2420]];
function bichos(put_, t, k = 1) { if (k < .5) return;
  CANGREJOS.forEach(([x0, z], i) => { const x = x0 + Math.sin(t * .6 + i * 2) * 140; put_(z, () => pxDraw('cangrejo', { step: Math.floor(t * 6 + i) % 2, pinch: Math.floor(t * 1.3 + i) % 3 === 0 }, x, 0, z)); });
  ESTRELLAS.forEach(([x, z]) => put_(z, () => pxDraw('estrella', {}, x, 0, z))); }
const CHARCA = { x: 380, z: 2260, rx: 170, rz: 54 }, ROCA0 = { x: -420, z: 1960 };
function insCajon(t, a = 1) { const k = insK(); fill('rgb(240,214,170)'); ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = a; ctx.translate(W / 2, H * .66); const w = 860 * k, h = 300 * k, op = sm(clamp((t - BAJ.CAJON[0]) / .8)) * 330 * k;
  /* el hueco del cajón abierto (visto desde arriba, en perspectiva) con la arena dentro */
  ctx.fillStyle = 'rgb(70,60,56)'; ctx.fillRect(-w / 2 + 30 * k, -h / 2 - op, w - 60 * k, op + 10 * k);
  ctx.save(); ctx.beginPath(); ctx.rect(-w / 2 + 30 * k, -h / 2 - op, w - 60 * k, op + 10 * k); ctx.clip(); ctx.fillStyle = 'rgb(230,200,150)'; ctx.beginPath(); ctx.moveTo(-w / 2, -h / 2 + 10 * k); for (let x = -w / 2; x <= w / 2; x += 20 * k) ctx.lineTo(x, -h / 2 - op * .55 + Math.sin(x * .012) * 18 * k + Math.sin(x * .03) * 6 * k); ctx.lineTo(w / 2, -h / 2 + 10 * k); ctx.fill();
  for (let i = 0; i < 40; i++) { ctx.fillStyle = 'rgba(170,140,100,.6)'; ctx.fillRect(-w / 2 + 40 * k + hsh(i, 1) * (w - 80 * k), -h / 2 - op * (.2 + hsh(i, 2) * .3), 3 * k, 3 * k); }
  for (const [x, c] of [[-.2, 'rgb(250,200,210)'], [.15, 'rgb(250,240,226)'], [.3, 'rgb(236,90,110)']]) { ctx.fillStyle = c; ctx.beginPath(); ctx.ellipse(w * x, -h / 2 - op * .62, 18 * k, 13 * k, 0, PI, 0); ctx.fill(); } ctx.restore();
  /* el frente del cajón: de colores, como Beige, con su tarjetero y el tirador */
  const cols = ['rgb(236,92,124)', 'rgb(252,214,80)', 'rgb(96,196,120)', 'rgb(96,150,236)']; for (let i = 0; i < 4; i++) { ctx.fillStyle = cols[i]; ctx.fillRect(-w / 2, -h / 2 + i * h / 4, w, h / 4 + 1); }
  ctx.strokeStyle = 'rgb(40,36,40)'; ctx.lineWidth = 6 * k; ctx.strokeRect(-w / 2, -h / 2, w, h); ctx.fillStyle = 'rgb(250,246,236)'; ctx.fillRect(-110 * k, -h / 2 + 50 * k, 220 * k, 70 * k); ctx.strokeRect(-110 * k, -h / 2 + 50 * k, 220 * k, 70 * k);
  ctx.fillStyle = 'rgb(60,60,70)'; ctx.font = `700 ${26 * k}px "Space Mono", monospace`; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText('POR SI ACASO', 0, -h / 2 + 86 * k);
  ctx.fillStyle = 'rgb(180,180,190)'; ctx.beginPath(); ctx.roundRect(-90 * k, 40 * k, 180 * k, 36 * k, 18 * k); ctx.fill(); ctx.strokeRect(-90 * k, 40 * k, 180 * k, 36 * k);
  ctx.restore(); T0(); }
function sceneMareaBaja(t) {
  const CZ = 440, wide = cEnc(0, 1900, .62, -30, 170, CZ, -320), kids = cEnc(200, 2170, 1.7, -40, 60, 1500, -150), pool = cEnc(CHARCA.x, CHARCA.z, 6.0, -12, 30, 1980, -60), rock = cEnc(ROCA0.x + 60, ROCA0.z, 2.5, -70, 50, 1450, -140), rock2 = cEnc(ROCA0.x + 30, ROCA0.z, 3.6, -70, 40, 1450, -120), lapse = cEnc(0, 1700, .8, -40, 150, CZ, -260);
  SOL.on = 0;
  if (win(t, ...BAJ.CAJON)) { insCajon(t, clamp((t - BAJ.CAJON[0]) / .3) * (1 - seg(t, BAJ.CAJON[1] - .3, BAJ.CAJON[1]))); return; }
  camSet(t < 172 ? camKeys(t, [[BAJ.A, push(wide, .94)], [172, wide]]) : t < 176.2 ? kids : t < 181.0 ? pool : t < 186 ? push(kids, 1.06) : t < 197.0 ? (t < 192.6 ? rock2 : rock) : t < 205.8 ? rock : t < BAJ.RELOJ[0] ? rock2 : lapse);
  fill('#bfe0f0');
  const tide = t < 163 ? 0 : sm(seg(t, ...BAJ.MAREA)), lp = t > BAJ.RELOJ[0] ? (t - BAJ.RELOJ[0]) * 40 : 0, tt = t + lp;
  drawPlaya(tt, { ren: 1, sunset: lerp(.04, .14, seg(t, BAJ.RELOJ[0], BAJ.END)), umbrellas: true, tide,
    items: put_ => {
      put_(CARRO.z, () => cartDraw(t, CARRO.x, CARRO.z, { melt: .4 }));
      toallas(put_, t, true);
      bichos(put_, t, tide);
      put_(CHARCA.z + 70, () => charca(t, CHARCA.x, CHARCA.z, CHARCA.rx, CHARCA.rz));
      /* Ramiro, de vacaciones, flotando en la charca (con las gafas de sol; sin gabardina) */
      if (tide > .8) { const rx = CHARCA.x - 90 + seg(t, 166, 190) * 160, ry = -14 + Math.sin(t * 2) * 2; put_(CHARCA.z, () => { pxDraw('ramiro', { shades: !win(t, 178.6, 180.6), feet: false, quack: epHabla('ramiro', t), blink: blinkAt(t, 1) }, rx, ry, CHARCA.z, { crop: 15 }); posMark('ramiro', rx, 0, CHARCA.z, 30);
          ctx.strokeStyle = 'rgba(255,255,255,.7)'; ctx.lineWidth = Math.max(1, PS(CHARCA.z)); for (let k = 0; k < 2; k++) { const p = PJ(rx, 0, CHARCA.z), r = (10 + ((t * 12 + k * 14) % 28)) * PS(CHARCA.z); ctx.beginPath(); ctx.ellipse(p[0], p[1], r, r * .3, 0, 0, TAU); ctx.stroke(); } }); }
      /* los niños: corren al fondo del mar y miran la charca */
      const run = seg(t, 166, 171.6), kz = (z1) => lerp(1050, z1, run);
      for (const [id, x0, x1, z1, f] of [['pipa', 520, 230, 2150, { happy: !win(t, 176, 181), wide: win(t, 176, 181) }], ['tito', 120, 110, 2140, { happy: true }], ['bruno', 660, 20, 2170, { happy: true }]]) if (t < 186) vecino(put_, t, id, { ...f, ...(run > 0 && run < 1 ? andar(t + x0) : {}) }, lerp(x0, x1, run), kz(z1), {});
      /* el resto, en sus toallas */
      const at = (id, f = {}, o = {}) => { const [x, z] = SITIO[id]; vecino(put_, t, id, f, x, z, o); };
      at('teo', { happy: true }); at('valeria', { happy: true }, { flip: true }); at('prospero', { happy: true }); at('clemencia', { happy: true }, { flip: true }); at('evaristoSol', {}); at('rosauraSol', {}, { flip: true }); at('pitucaSol', { laugh: true }); at('severino', { happy: true });
      at('ferminCrema', { worry: true, melt: true }, { after: () => sombrilla(t, SITIO.ferminCrema[0] + 10, SITIO.ferminCrema[1] + 2, { k: 1.25, col: ['rgb(250,236,200)', 'rgb(240,120,150)'] }) });
      /* Beige en la roca, con Tito; luego llega Pipa */
      put_(ROCA0.z + 4, () => roca(ROCA0.x, ROCA0.z + 4, 70, 34));
      if (t > 186) { vecino(put_, t, 'beige', { party: true, wide: win(t, 201.6, 204), happy: win(t, 206.4, 208.4) || win(t, 214, 216), blink: blinkAt(t, 9) }, ROCA0.x, ROCA0.z, { y: 30, after: () => { if (win(t, 205.8, 208.6)) concha(ROCA0.x + 40, 60, ROCA0.z - 4); } });
        vecino(put_, t, 'tito', { happy: true }, ROCA0.x + 150, ROCA0.z - 10, { flip: true });
        const pu = seg(t, 196.6, 198.4); if (t > 196.6) vecino(put_, t, 'pipa', { happy: true, ...(pu < 1 ? andar(t, .2) : {}) }, lerp(ROCA0.x + 600, ROCA0.x + 250, pu), ROCA0.z - 30, { flip: true }); }
    } });
  postFx(t, { tone: [255, 250, 236], vig: .4 });
  bigWord('16:00', t, BAJ.RELOJ[0] + 2.4, BAJ.END - .2, '#ffe08a', { y: .22, size: 50 });
  fadeTo('#fff', (1 - seg(t, BAJ.A, BAJ.A + .5)) * .8); if (t > BAJ.CAJON[1] && t < BAJ.CAJON[1] + .3) fadeTo('#000', 1 - seg(t, BAJ.CAJON[1], BAJ.CAJON[1] + .3)); if (t > BAJ.END - .5) fadeTo('#000', seg(t, BAJ.END - .5, BAJ.END));
}
/* ---------- EL CONCURSO ---------- */
const OBRA = t => ({ tarta: seg(t, 226, 240), mansion: seg(t, 228, 248), ayto: seg(t, 229, 254), flan: seg(t, 231, 260), oficina: seg(t, 226, 263) });
/* quién trabaja en cada castillo: [id, x, z, mira a la izquierda] */
const EQUIPOS = [['teo', -660, 1860, 0], ['valeria', -420, 1850, 1], ['evaristoSol', -420, 2000, 0], ['rosauraSol', -170, 1990, 1], ['beige', -110, 1790, 0], ['pipa', 110, 1780, 1], ['tito', 70, 1740, 1],
  ['prospero', 190, 1990, 0], ['clemencia', 420, 1995, 1], ['bruno', 300, 1960, 0], ['ferminCrema', 680, 1880, 1]];
function equipo(put_, t, extra = {}, mute = {}) { for (const [id, x, z, fl] of EQUIPOS) { if (mute[id]) continue; const dig = Math.floor(t * 4 + x) % 2; vecino(put_, t, id, { ...(id === 'beige' ? { party: true } : {}), happy: true, ...(extra[id] || {}), legL: extra[id] && extra[id].still ? 0 : dig }, x, z, { flip: !!fl,
    after: () => { if (id === 'ferminCrema') sombrilla(t, x + 10, z + 4, { k: 1.25, col: ['rgb(250,236,200)', 'rgb(240,120,150)'] }); if (!(extra[id] && extra[id].still) && id !== 'beige' && id !== 'ferminCrema') pala(x + (fl ? -20 : 20), 20 + dig * 8, z - 4, ['rgb(90,160,240)', 'rgb(240,90,90)', 'rgb(250,200,60)'][Math.abs(x | 0) % 3], (fl ? -1 : 1) * (.3 + dig * .5)); } }); } }
function sceneConcurso(t) {
  const CZ = 700, wide = cEnc(0, 1960, .72, -40, 130, CZ, -320), cl = (x, z, ps = 2.4, yc = -50) => cEnc(x, z, ps, yc, 50, z - 520, -150);
  SOL.on = 0;
  camSet(t < CON.TARTA[0] ? (t < 226 ? cEnc(SITIO.prospero[0] - 100, 1500, 1.6, -60, 70, 900, -150) : camKeys(t, [[226, wide], [CON.TARTA[0], push(wide, 1.05)]])) : t < CON.MANSION[0] ? cl(-540, 1880) : t < CON.AYTO[0] ? cl(-300, 2020) : t < CON.FLAN[0] ? cl(300, 2020) : t < CON.BEIGE[0] ? cl(600, 1880, 2.8)
    : t < 271.0 ? cl(0, 1800, 2.2) : t < 276.0 ? cl(0, 1820, 3.0, -60) : t < CON.SEV[0] ? cl(-40, 1800, 2.6) : camKeys(t, [[CON.SEV[0], cl(-200, 1700, 2.0, -50)], [CON.END, cl(200, 1700, 2.0, -50)]]));
  fill('#bfe0f0');
  const U = OBRA(t), sv = seg(t, ...CON.SEV);
  drawPlaya(t, { ren: 1, sunset: lerp(.14, .3, seg(t, CON.A, CON.END)), umbrellas: true, tide: 1,
    items: put_ => {
      toallas(put_, t, true); bichos(put_, t, 1);
      castillos(put_, t, U, { mansion: { ghost: win(t, 242.6, 247.6) ? Math.min(seg(t, 242.6, 243.2), 1 - seg(t, 247, 247.6)) : 0 }, oficina: { towers: seg(t, 264.6, 272), crooked: seg(t, ...CON.TORRE) } });
      equipo(put_, t, { beige: { party: true, happy: win(t, 260, 262.6) || t > 276, wide: win(t, 268.2, 270.6), point: win(t, 260.6, 262.6), laugh: win(t, ...CON.RIE), still: win(t, 266, 284) }, pipa: { happy: true }, ferminCrema: { worry: true, melt: true, still: true }, prospero: { wide: t < 226 }, evaristoSol: {}, rosauraSol: { wide: win(t, 244.4, 246.4) } }, { prospero: t < 226 });
      if (t < 226) vecino(put_, t, 'prospero', { happy: true }, SITIO.prospero[0], 1500, { y: 52, after: () => { nevera(SITIO.prospero[0], 1504); megafono(SITIO.prospero[0] + 34, 52 + 54, 1496); } });
      /* Severino pasa con su carpeta */
      if (t > CON.SEV[0] || t < 226) { const sx = t < 226 ? SITIO.prospero[0] + 160 : lerp(-500, 500, sv), sz = t < 226 ? 1500 : 1690; vecino(put_, t, 'severino', { happy: t > 288, ...(t > CON.SEV[0] ? andar(t, .34) : {}) }, sx, sz, { after: () => { const p = PJ(sx + 26, -36, sz - 3), s = PS(sz); ctx.fillStyle = 'rgb(160,110,70)'; ctx.fillRect(p[0] - 9 * s, p[1] - 12 * s, 18 * s, 24 * s); ctx.fillStyle = 'rgb(250,246,236)'; ctx.fillRect(p[0] - 7 * s, p[1] - 9 * s, 14 * s, 18 * s); } }); }
    } });
  postFx(t, { tone: [255, 244, 224], vig: .42 });
  bigWord('¡PRIIIP!', t, CON.PITO, CON.PITO + 1.2, '#ffffff', { y: .2, size: 60 });
  bigWord('17:55', t, CON.SEV[0] + .4, CON.SEV[0] + 3.4, '#ffe08a', { y: .5, size: 50 });
  fadeTo('#000', 1 - seg(t, CON.A, CON.A + .5));
}
