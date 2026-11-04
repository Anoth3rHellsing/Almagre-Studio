/* =====================================================================
   DE MOLDE · RADIO MEDIALUNA, LA COLA, LA PUERTA Y EL HOTEL MEDIALUNA (el final dulce)
   · la radio: el estudio nuevo de Radio Medialuna en la plaza (la cabina de «Frecuencia Medialuna» con la plaza por el ventanal);
     Lola lee El Eco al aire y el contador de oyentes sube hasta TODO ALMAGRE; la calle lo escucha en sus radios;
   · la cola: media Almagre en la Calle de Molde para comprar el periódico; la pila se acaba;
   · la puerta: de noche llaman a la imprenta; Doña Paz y los vecinos («En Almagre nadie se queda en la calle»);
   · el Hotel Medialuna: la llave de la habitación cinco, el bordado de Paz y, desde la calle, su ventana que se enciende.
   ===================================================================== */
/* la plaza vista desde el ventanal del estudio: el Ayuntamiento con su torre, los naranjos y el cielo */
function plazaVistaMOPaint() { const T = tex(560, 140, 2), g = T.g, r = mulberry32(870); const sk = g.createLinearGradient(0, 0, 0, 140); sk.addColorStop(0, 'rgb(130,180,230)'); sk.addColorStop(1, 'rgb(236,226,206)'); g.fillStyle = sk; g.fillRect(0, 0, 560, 140);
  g.fillStyle = 'rgb(232,200,150)'; g.fillRect(120, 40, 320, 100); g.fillRect(250, 8, 60, 40); g.fillStyle = 'rgb(250,246,236)'; g.beginPath(); g.arc(280, 26, 12, 0, TAU); g.fill(); g.strokeStyle = 'rgb(60,50,40)'; g.lineWidth = 1.5; g.beginPath(); g.moveTo(280, 26); g.lineTo(280, 18); g.moveTo(280, 26); g.lineTo(286, 28); g.stroke();
  for (let i = 0; i < 8; i++) for (let j = 0; j < 2; j++) { g.fillStyle = 'rgb(80,90,110)'; g.fillRect(136 + i * 38, 56 + j * 36, 14, 22); g.beginPath(); g.arc(143 + i * 38, 56 + j * 36, 7, PI, 0); g.fill(); }
  g.fillStyle = 'rgb(200,60,50)'; g.fillRect(272, 50, 20, 12);
  for (const x of [60, 500]) { g.fillStyle = 'rgb(90,70,50)'; g.fillRect(x - 3, 100, 6, 40); g.fillStyle = 'rgb(70,130,70)'; g.beginPath(); g.arc(x, 92, 30, 0, TAU); g.fill(); for (let i = 0; i < 10; i++) { g.fillStyle = 'rgb(250,150,40)'; g.beginPath(); g.arc(x - 22 + r() * 44, 76 + r() * 30, 3, 0, TAU); g.fill(); } }
  g.fillStyle = 'rgb(190,180,166)'; g.fillRect(0, 128, 560, 12); return T; }
LOAD_MO.push(['Afinando Radio Medialuna…', () => { MCX.vistaPlaza = plazaVistaMOPaint(); }]);
function cabinaPlazaMO(t, o) { const keep = CBX.view; CBX.view = MCX.vistaPlaza; try { drawCabina(t, o); } finally { CBX.view = keep; } }
/* el contador de oyentes a pantalla completa (el de «Frecuencia Medialuna», a nuestra manera) */
function oyentesMO(t, a, n, o = {}) { if (a < .01) return; const k = insK(); ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = a; ctx.fillStyle = 'rgb(30,14,40)'; ctx.fillRect(0, 0, W, H);
  ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillStyle = 'rgb(255,150,210)'; ctx.font = `${60 * k}px "Bebas Neue", sans-serif`; ctx.fillText('OYENTES · RADIO MEDIALUNA 88.8', W / 2, H * .28);
  ctx.fillStyle = 'rgb(255,236,170)'; ctx.font = `${220 * k}px "Bebas Neue", sans-serif`; ctx.fillText(o.todo ? '¡TODO ALMAGRE!' : String(Math.round(n)).replace(/\B(?=(\d{3})+(?!\d))/g, '.'), W / 2, H * .56);
  ctx.restore(); T0(); }
/* una radio pequeña de mano (la de los vecinos), con notas que salen */
function radioManoMO(t, x, y, z, notas = true) { const s = PS(z), p = PJ(x, -y, z); ctx.fillStyle = 'rgb(200,70,80)'; ctx.fillRect(p[0] - 12 * s, p[1] - 16 * s, 24 * s, 16 * s); ctx.fillStyle = 'rgb(240,230,210)'; ctx.beginPath(); ctx.arc(p[0] - 4 * s, p[1] - 8 * s, 5 * s, 0, TAU); ctx.fill(); ctx.fillStyle = 'rgb(40,40,44)'; ctx.fillRect(p[0] + 4 * s, p[1] - 13 * s, 5 * s, 2 * s); ctx.fillRect(p[0] + 8 * s, p[1] - 26 * s, 1.4 * s, 12 * s);
  if (notas) for (let i = 0; i < 2; i++) { const u = (t * .7 + i * .5) % 1, q = PJ(x + 10 + u * 30, -y - 20 - u * 50, z); ctx.fillStyle = `rgba(255,150,210,${1 - u})`; ctx.font = `${Math.max(4, 14 * s)}px "Space Mono", monospace`; ctx.fillText('♪', q[0], q[1]); } }
function sceneRadioMO(t) { T_TP = t; SOL.on = 0; const S = QRAD;
  const n = t < S.oyentes ? 37 : lerp(37, 1204, sm(clamp((t - S.oyentes) / 2.2)));
  if (t < S.escuchan) { const wide = cEnc(0, 620, 1.05, -120, 40, 50, -150), lola = cuTP('lola', CB.SEAT.x, CB.SEAT.z, .95, { y: CB.SEAT.y, d: 230 });
    camSet(planoTP(t, [[S.A, wide], [S.holi, lola], [S.titular + 2, wide], [S.senor, lola]])); fill('#120c14');
    cabinaPlazaMO(t, { onAir: true, listeners: Math.round(n), desk: { music: false, spin: false, lines: () => false, noDeck: false }, items: put_ => { put_(CB.SEAT.z + 2, () => stool(CB.SEAT.x, CB.SEAT.z + 4, 46)); vecTP(put_, t, 'lola', { phones: true, happy: true, talk: hablaTP('lola', t) }, CB.SEAT.x, CB.SEAT.z, { y: CB.SEAT.y, shadow: false });
      /* el periódico abierto sobre la mesa */ put_(CB.DESK.z0 - 2, () => { const a = PJ(CB.SEAT.x - 70, CB.DESK.top - 1, CB.DESK.z0 + 4), b = PJ(CB.SEAT.x + 50, CB.DESK.top - 1, CB.DESK.z0 + 40); ctx.fillStyle = 'rgb(244,238,220)'; ctx.fillRect(a[0], a[1], b[0] - a[0], Math.max(4, (b[1] - a[1]) * -1 + 8)); }); } });
    postFx(t, { tone: [255, 226, 240], vig: .5 });
    portadaMO(t, pulsoTP(t, S.hoja, S.titular + 2, .3, .3), { sube: seg(t, S.hoja, S.hoja + .6) });
    oyentesMO(t, pulsoTP(t, S.oyentes, S.senor - .2, .25, .3), n, { todo: t > S.oyentes + 2.3 }); }
  else { /* la calle Almagre escucha: vecinos con sus radios, y se van hacia la Calle de Molde */
    const u = seg(t, S.escuchan + .8, S.END); camSet(cEnc(9600, 620, 1.35, -90, 60, 140, -120)); fill('#000');
    calleSinVecinosMO(t, { items: put_ => { ['mateo', 'ines', 'anselmo', 'nora', 'lucia', 'ivan'].forEach((id, i) => { const x = 9100 + i * 210 + u * 900, z = 560 + (i % 2) * 60, f = { happy: true, ...(u > 0 ? andarTP(t + i * .1) : {}) }; vecTP(put_, t, id, f, x, z, { flip: false }); if (i % 2 === 0) put_(z - 1, () => radioManoMO(t, x + 30, 40, z - 1)); }); } });
    postFx(t, { tone: [255, 240, 224], vig: .45 }); }
  fadeTo('#000', 1 - seg(t, S.A, S.A + .8)); if (t > S.END - .5) fadeTo('#000', seg(t, S.END - .5, S.END)); }
/* ---------- la cola ---------- */
const COLA_MO = ['teo', 'valeria', 'tetera', 'fermin', 'pipa', 'tito', 'hortensia', 'lola', 'mateo', 'ines', 'carmen', 'nora', 'ivan', 'lucia', 'bruno', 'clemencia'];
function sceneColaMO(t) { T_TP = t; SOL.on = 0; const S = QCOL, IMPX = -40, pila = 1 - seg(t, S.cola, S.pila + 1.6), avanza = (t - S.cola) * 18;
  const wide = cEnc(500, 1280, .9, -120, 60, 0, -140), dos = cEnc(80, 1290, 1.9, -90, 60, 760, -120), cic = cuTP('cicero', IMPX, 1300, 1.0, { d: 320 }), fer = cuTP('fermin', 300, 1270, 1.0, { d: 300 }), pip = cuTP('pipa', 430, 1250, 1.1, { d: 280 }), pros = cuTP('prospero', 300, 1180, .85, { d: 360 });
  camSet(planoTP(t, [[S.A, t2 => camKeys(t2, [[S.A, wide], [S.teo, push(wide, 1.05)]])], [S.teo, dos], [S.fermin, fer], [S.fermin + 1.6, cic], [S.fermin + 3.0, fer], [S.pipa, pip], [S.pila, wide], [S.acabaron, cic], [S.doble, pros]]));
  fill('#000');
  drawCalleMO(t, { lugar: 'molde', vida: false, items: put_ => {
    vecTP(put_, t, 'cicero', { happy: t < S.acabaron || t > S.doble, wide: win(t, S.acabaron, S.doble), mano: Math.floor(t * 1.2) % 3 === 0 && t < S.pila ? 'moneda' : null }, IMPX, 1300, {});
    put_(1340, () => { box3({ x0: IMPX - 320, x1: IMPX - 200, y0: -70, y1: 0, z0: 1330, z1: 1400 }, { front: [120, 82, 50], top: [150, 104, 64] }); const nk = Math.round(8 * pila); for (let k = 0; k < nk; k++) box3({ x0: IMPX - 304, x1: IMPX - 216, y0: -78 - k * 3, y1: -70 - k * 3, z0: 1340, z1: 1390 }, { front: [236, 230, 214], top: [246, 240, 226] }); });
    /* la cola: de la puerta hacia la derecha, y avanza (el primero se va con su periódico) */
    COLA_MO.forEach((id, i) => { const pos = i * 130 + 140 - (avanza % 130), x = IMPX + 160 + pos, z = 1270 + (i % 3) * 18; if (x > 3600) return; const f = { happy: true, blink: blinkAt(t, i), ...(id === 'fermin' ? { wide: win(t, S.fermin, S.fermin + 1.4) } : {}) };
      vecTP(put_, t, id, f, x, z, { flip: true, after: i < 3 ? () => periodicoManosMO(id, f, x, z, { flip: true }) : null }); });
    const px = lerp(1800, 300, seg(t, S.pila, S.doble - .3)); vecTP(put_, t, 'prospero', { sash: true, happy: true }, px, 1180, { flip: true });
  } });
  postFx(t, { tone: [255, 236, 210], vig: .4 });
  fadeTo('#000', 1 - seg(t, S.A, S.A + .8)); if (t > S.END - .8) fadeTo('#000', seg(t, S.END - .8, S.END)); }
/* ---------- la puerta: los vecinos con un farol ---------- */
const PUERTA_MO = [['paz', 160, 1150], ['anselmo', 300, 1180], ['carmen', 440, 1160], ['teo', 580, 1190], ['valeria', 700, 1170]];
function faroleroMO(t, x, z) { const s = PS(z), p = PJ(x, -70, z), fl = 1 + Math.sin(t * 9) * .06; ctx.fillStyle = 'rgb(40,36,34)'; ctx.fillRect(p[0] - 9 * s, p[1] - 22 * s, 18 * s, 22 * s); ctx.fillStyle = `rgba(255,214,140,.95)`; ctx.fillRect(p[0] - 6 * s, p[1] - 19 * s, 12 * s, 16 * s); LGT(p[0], p[1] - 10 * s, 260 * s * fl, '255,190,110', .55); LGF(p[0], p[1] - 10 * s, 26 * s, '255,240,200', .8); }
function scenePuertaMO(t) { T_TP = t; SOL.on = 0; const S = QPUE, IMPX = -40;
  const wide = cEnc(240, 1220, 1.15, -110, 60, 300, -130), paz = cuTP('paz', 160, 1150, 1.0, { d: 300 }), cic = cuTP('cicero', IMPX, 1300, 1.05, { d: 300 }), ans = cuTP('anselmo', 300, 1180, 1.0, { d: 300 }), car = cEnc(500, 1170, 1.8, -90, 60, 760, -120);
  camSet(planoTP(t, [[S.A, wide], [S.paz, paz], [S.aqui, cic], [S.anselmo, ans], [S.nadie, paz], [S.pagado, car], [S.mi, cic], [S.nuestro, ans], [S.nuestro + 2.2, wide]]));
  fill('#000');
  drawCalleMO(t, { lugar: 'molde', night: 1, vida: false, vela: .4, items: put_ => {
    vecTP(put_, t, 'cicero', { sad: t < S.nadie, wide: win(t, S.mi, S.nuestro + .4), happy: t > S.nuestro + .4 }, IMPX, 1300, { after: () => { if (win(t, S.mi + .6, S.END)) lagrimaTP('cicero', {}, IMPX, 0, 1300, t, { side: -1, ex: .24, ey: .3 }); } });
    PUERTA_MO.forEach(([id, x, z]) => vecTP(put_, t, id, { happy: t > S.nadie - .2 }, x, z, { flip: true }));
    put_(1149, () => faroleroMO(t, 230, 1149));
  } });
  postFx(t, { tone: [230, 220, 255], vig: .55 });
  fadeTo('#000', 1 - seg(t, S.A, S.A + .8)); if (t > S.END - .8) fadeTo('#000', seg(t, S.END - .8, S.END)); }
/* ---------- el Hotel Medialuna ---------- */
/* la llave de la habitación cinco, con su borla y su chapa de latón */
function llaveMO(t, a) { if (a < .01) return; const k = insK(); ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = a; const g = ctx.createRadialGradient(W / 2, H / 2, 0, W / 2, H / 2, W * .6); g.addColorStop(0, 'rgb(120,74,52)'); g.addColorStop(1, 'rgb(40,22,18)'); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
  ctx.translate(W / 2, H / 2); ctx.rotate(-.3 + Math.sin(t * 1.2) * .03); ctx.fillStyle = 'rgb(214,170,76)'; ctx.beginPath(); ctx.arc(-160 * k, 0, 46 * k, 0, TAU); ctx.fill(); ctx.fillStyle = 'rgb(120,74,52)'; ctx.beginPath(); ctx.arc(-160 * k, 0, 22 * k, 0, TAU); ctx.fill(); ctx.fillStyle = 'rgb(214,170,76)'; ctx.fillRect(-120 * k, -10 * k, 260 * k, 20 * k); ctx.fillRect(90 * k, 10 * k, 16 * k, 30 * k); ctx.fillRect(116 * k, 10 * k, 12 * k, 22 * k);
  ctx.fillStyle = 'rgb(200,150,70)'; ctx.beginPath(); ctx.ellipse(-160 * k, 140 * k, 70 * k, 50 * k, 0, 0, TAU); ctx.fill(); ctx.strokeStyle = 'rgb(150,40,50)'; ctx.lineWidth = 4 * k; ctx.beginPath(); ctx.moveTo(-160 * k, 46 * k); ctx.lineTo(-160 * k, 90 * k); ctx.stroke();
  ctx.fillStyle = 'rgb(60,40,30)'; ctx.font = `700 ${60 * k}px "Playfair Display", serif`; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText('5', -160 * k, 144 * k); ctx.font = `${16 * k}px "Space Mono", monospace`; ctx.fillText('MEDIALUNA', -160 * k, 176 * k); ctx.restore(); T0(); }
/* el bordado de Doña Paz: punto de cruz sobre lino, en un bastidor */
function bordadoMO(t, a) { if (a < .01) return; const k = insK(); ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = a; ctx.fillStyle = 'rgb(60,34,28)'; ctx.fillRect(0, 0, W, H); const w = 820 * k, h = 460 * k; ctx.translate(W / 2, H / 2);
  ctx.fillStyle = 'rgb(140,96,56)'; ctx.fillRect(-w / 2 - 24 * k, -h / 2 - 24 * k, w + 48 * k, h + 48 * k); ctx.fillStyle = 'rgb(236,226,200)'; ctx.fillRect(-w / 2, -h / 2, w, h); ctx.fillStyle = 'rgba(180,170,150,.3)'; for (let x = -w / 2; x < w / 2; x += 8 * k) ctx.fillRect(x, -h / 2, 1, h); for (let y = -h / 2; y < h / 2; y += 8 * k) ctx.fillRect(-w / 2, y, w, 1);
  ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillStyle = 'rgb(170,50,60)'; ctx.font = `700 ${54 * k}px "Caveat", cursive`; ctx.fillText('Aquí nadie se queda', 0, -50 * k); ctx.fillText('en la calle', 0, 20 * k);
  for (let i = 0; i < 18; i++) { const x = -w / 2 + 40 * k + i * (w - 80 * k) / 17; ctx.fillStyle = i % 2 ? 'rgb(60,120,80)' : 'rgb(220,160,60)'; ctx.fillRect(x - 6 * k, h / 2 - 60 * k, 12 * k, 12 * k); ctx.fillRect(x - 6 * k, -h / 2 + 40 * k, 12 * k, 12 * k); }
  ctx.fillStyle = 'rgb(90,70,140)'; ctx.font = `${22 * k}px "Caveat", cursive`; ctx.fillText('P. 1962', w / 2 - 70 * k, h / 2 - 90 * k); ctx.restore(); T0(); }
function sceneHotelMO(t) { T_TP = t; SOL.on = 0; const S = QHOT;
  if (t < S.ventana) { const entra = seg(t, S.A + .4, S.llave - .4), cx = lerp(-460, -40, entra), cz = lerp(380, 470, entra);
    const wide = fr(20, 560, 1.4, -90, 0), paz = cuTP('paz', HL.PAZ.x, HL.PAZ.z, .9, { y: HL.PAZ.y, d: 300 }), cic = cuTP('cicero', -40, 470, 1.0, { d: 260 });
    camSet(planoTP(t, [[S.A, wide], [S.llave, paz], [S.nose, cic], [S.duerma, paz], [S.gracias, cic], [S.gracias + 2.4, wide]])); fill('#2a1a1c');
    drawHotel(t, { outside: [40, 46, 90], full: true, radioOn: true, doorAng: () => entra > 0 && entra < 1 ? 1.2 : 0, items: put_ => {
      vecTP(put_, t, 'paz', { happy: true, talk: hablaTP('paz', t) }, HL.PAZ.x, HL.PAZ.z, { y: HL.PAZ.y, flip: true });
      vecTP(put_, t, 'cicero', { happy: t > S.gracias - .2, sad: win(t, S.nose, S.duerma + 1), ...(entra > 0 && entra < 1 ? andarTP(t) : {}) }, cx, cz, { after: () => { if (win(t, S.nose, S.gracias + 2)) lagrimaTP('cicero', {}, cx, 0, cz, t, { side: -1, ex: .24, ey: .3 }); } });
      for (const [id, x, z] of [['anselmo', -300, 360], ['carmen', -200, 330], ['teo', -380, 300]]) vecTP(put_, t, id, { happy: true }, x, z, { flip: false });
    } });
    postFx(t, { tone: [255, 226, 210], vig: .55 });
    llaveMO(t, pulsoTP(t, S.llave + 1.2, S.nose, .3, .3)); bordadoMO(t, pulsoTP(t, S.bordado, S.gracias, .4, .3)); }
  else { /* desde la calle, de noche: la ventana de la habitación cinco se enciende bajo el neón de RADIO MEDIALUNA */
    const on = seg(t, S.ventana + 1.2, S.ventana + 1.8), lit = []; camSet(camKeys(t, [[S.ventana, { x: HX, y: -900, zoom: 1.0, ty: 120 }], [S.END, { x: HX, y: -980, zoom: 1.12, ty: 140 }]])); fill('#0a0c1a');
    calleSinVecinosMO(t, { ...avenida(t, { night: 1, hotelLit: true, hotelLitP: .3, litRects: lit, radioK: 1, lights: LGF }), items: put_ => { put_(CA.ZF - 45, nightLayerSplit);
      put_(CA.ZF - 7, () => { if (on < .01) return; const a = PJ(HX + 160, -760, CA.ZF - 7), b = PJ(HX + 270, -600, CA.ZF - 7); ctx.fillStyle = `rgba(255,214,150,${on})`; ctx.fillRect(a[0], a[1], b[0] - a[0], b[1] - a[1]); LGF((a[0] + b[0]) / 2, (a[1] + b[1]) / 2, 140 * PS(CA.ZF), '255,200,130', .6 * on);
        const c = elencoCanvas('cicero', { happy: true }), cell = Math.max(1, Math.round((b[1] - a[1]) * .7 / c.height)); ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = .55 * on; ctx.filter = 'none'; const fa = toPx(a), fb = toPx(b); ctx.drawImage(c, (fa[0] + fb[0]) / 2 - c.width * cell / 2, fb[1] - c.height * cell, c.width * cell, c.height * cell); ctx.restore(); T0(); lit.push({ x: a[0], y: a[1], w: b[0] - a[0], h: b[1] - a[1] }); }); } });
    nightLayerCompose([34, 40, 92], .72, lit); hotelNeon(t, true, 1, () => {});
    postFx(t, { tone: [230, 220, 255], vig: .6 }); }
  fadeTo('#000', 1 - seg(t, S.A, S.A + .8)); if (t > S.ventana - .5 && t < S.ventana + .5) fadeTo('#000', 1 - Math.abs(t - S.ventana) / .5); if (t > S.END - 1.2) fadeTo('#000', seg(t, S.END - 1.2, S.END)); }
