/* =====================================================================
   ¡A LA PLAYA! · LOS TIEMPOS, LAS AYUDAS, EL PRÓLOGO (el amanecer junto al carrito) Y LOS TÍTULOS
   ===================================================================== */
const PRO = { A: 0, CAL: [4.6, 8.8], LOLA: 9.4, SEV: [18.0, 20.6], TAB: [20.8, 26.4], FICHA: [26.8, 29.0], END: 30.0 };
const TITU = { A: 30.0, END: 42.0 };
const LLE = { A: 42.0, DESF: [42.0, 56.0], NUM: [56.0, 79.0], TOALLAS: [60.0, 66.0], MEGA: [79.0, 102.0], END: 102.0 };
const GAG = { A: 102.0, HUEVO: 108.2, GAV: [116.4, 119.2], BLANDO: [126.0, 136.0], TUMBA: [136.0, 139.0], FILA: [139.6, 143.6], RAFAGA: [150.6, 155.0], SOMBRA: [155.0, 157.4], END: 162.0 };
const BAJ = { A: 162.0, MAREA: [163.0, 171.0], PATO: [172.0, 186.0], ROCA: [186.0, 216.0], CAJON: [208.6, 213.6], RELOJ: [216.0, 222.0], END: 222.0 };
const CON = { A: 222.0, PITO: 225.6, TARTA: [232.0, 240.0], MANSION: [240.0, 248.0], AYTO: [248.0, 254.0], FLAN: [254.0, 260.0], BEIGE: [260.0, 284.0], TORRE: [273.0, 275.4], RIE: [278.6, 281.6], SEV: [284.0, 292.0], END: 292.0 };
const ALT = { A: 292.0, ALARMA: 292.4, MAREA: [293.0, 303.0], TOALLA: [296.6, 300.6], ORDEN: 303.4, DIQUE: [312.0, 330.0], CAJONES: [318.0, 322.4], HUECO: 326.4, OLA: [330.0, 342.0], FERMIN: [332.6, 334.6], GOLPE: 338.0, ISLA: 341.0, BARON: [347.0, 356.0], END: 360.0 };
const ATA = { A: 360.0, GANA: 364.6, ENTIERRO: [369.0, 375.0], LENTA: 382.6, PATO: [390.0, 399.0], END: 400.0 };
const CAR = { A: 400.0, CAL: [407.6, 416.0], END: 420.0 };
/* dónde está cada cosa en la playa (cm) */
const CARRO = { x: -300, z: 780 }, BEIGE0 = { x: -110, z: 800 }, LOLA0 = { x: -520, z: 800 };
/* boca: ¿está hablando ahora este personaje? (según los diálogos) */
function epHabla(who, t) { if (typeof DLG === 'undefined') return false; for (const d of DLG) if (d.who === who && t >= d.t && t < d.t + (d.tw ?? 1)) return Math.floor(t * 8) % 2 === 0; return false; }
const andar = (t, per = .3) => { const st = Math.floor(t / per); return { legL: st % 2 ? 0 : 1, legR: st % 2 ? 1 : 0 }; };
/* un vecino: actor con parpadeo y boca solos (o.who si habla con otro nombre; o.y para flotar o subirse a algo) */
function vecino(put_, t, id, f, x, z, o = {}) { const g = FANT[id] || ELENCO[id] && ELENCO[id].ghost; actor(put_, id, { blink: blinkAt(t, x * .013 + z * .007), talk: epHabla(o.who ?? id, t), ...(g ? { ph: Math.floor(t * 6) % 4 } : {}), ...f }, x, (o.y ?? 0) + (g ? 14 + Math.sin(t * 2.4 + x) * 5 : 0), z, o); }
/* los Ulloa, con gafas de sol (la montura tapa los dos ojos) */
const conGafas = (id, cx, ey) => { const B = ELENCO[id]; ELENCO[id + 'Sol'] = { ...B, nombre: B.nombre + ' (con gafas de sol)', frame(o = {}) { const P = B.frame({ ...o, blink: false, wide: false }); for (let x = cx - 5; x <= cx + 3; x++) for (const y of [ey, ey + 1, ey + 2]) if (P[y] && P[y][x] !== undefined && (y < ey + 2 || x !== cx - 1)) P[y][x] = 'k'; if (P[ey]) { P[ey][cx - 4] = 'T'; P[ey][cx + 1] = 'T'; } return P; } }; };
conGafas('evaristo', 13, 12); conGafas('rosaura', 13, 12); conGafas('pituca', 10, 9);
Object.assign(FANT, { evaristoSol: 1, rosauraSol: 1, pitucaSol: 1 });
/* Fermín escurridizo: se aplasta y se ensancha (sx, sy) como un flan, con el pie en su sitio */
function flanSquish(id, f, x, y, z, sx, sy, o = {}) { if (z - CAM.z < 15) return; const c = elencoCanvas(id, f), cell = pxCell(id, z, o.k), [fx, fy] = pxFoot(x, y, z), cx = (c.foot ?? c.width / 2) + .5;
  ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.imageSmoothingEnabled = false; ctx.translate(Math.round(fx), Math.round(fy)); if (o.rot) ctx.rotate(o.rot); ctx.scale(sx * (o.flip ? -1 : 1), sy); ctx.drawImage(c, -cx * cell, -c.height * cell, c.width * cell, c.height * cell); ctx.restore(); T0(); }
/* el bocadillo (de Bruno, y luego en el pico de la gaviota) */
function bocadilloW(x, y, z, k = 1) { const p = PJ(x, -y, z), s = PS(z) * k; ctx.fillStyle = 'rgb(222,170,100)'; ctx.beginPath(); ctx.ellipse(p[0], p[1], 9 * s, 3.6 * s, 0, 0, TAU); ctx.fill(); ctx.fillStyle = 'rgb(140,200,110)'; ctx.fillRect(p[0] - 8 * s, p[1] - .6 * s, 16 * s, 1.6 * s); ctx.fillStyle = 'rgb(236,110,110)'; ctx.fillRect(p[0] - 6 * s, p[1] + .6 * s, 12 * s, 1.2 * s); }
/* la ficha de Beige (la que archiva en el tercer cajón) */
function fichaW(x, y, z, rot = 0) { const p = PJ(x, -y, z), s = PS(z); ctx.save(); ctx.translate(p[0], p[1]); ctx.rotate(rot); ctx.fillStyle = 'rgb(250,246,230)'; ctx.fillRect(-9 * s, -6 * s, 18 * s, 12 * s); ctx.fillStyle = 'rgb(200,60,60)'; ctx.fillRect(-9 * s, -6 * s, 18 * s, 2 * s); ctx.fillStyle = 'rgb(90,90,100)'; for (let k = 0; k < 3; k++) ctx.fillRect(-7 * s, -2 * s + k * 2.6 * s, 14 * s, .8 * s); ctx.restore(); }
/* ---------- el prólogo: el amanecer junto al carrito de helados ---------- */
function sceneProlog(t) {
  if (win(t, ...PRO.CAL)) { fill('#1c1a1e'); insCalendario(t, clamp((t - PRO.CAL[0]) / .4) * (1 - seg(t, PRO.CAL[1] - .3, PRO.CAL[1]))); fadeTo('#000', 1 - seg(t, PRO.CAL[0], PRO.CAL[0] + .2)); return; }
  if (win(t, ...PRO.TAB)) { fill('#1c1a1e'); insMareas(t, clamp((t - PRO.TAB[0]) / .4) * (1 - seg(t, PRO.TAB[1] - .3, PRO.TAB[1]))); return; }
  const CZ = 440, wide = cEnc(-200, 1000, .55, -80, 150, CZ, -180), two = cEnc(-260, 800, 1.5, -100, 60, CZ, -140), beige = cEnc(BEIGE0.x - 20, BEIGE0.z, 2.6, -80, 40, CZ, -120), lola = cEnc(LOLA0.x + 30, LOLA0.z, 2.6, -60, 40, CZ, -110), sev = cEnc(-420, 810, 1.8, -80, 60, CZ, -130);
  SOL.on = 0; camSet(t < 4.4 ? camKeys(t, [[0, push(wide, .92)], [4.4, wide]]) : t < 11.6 ? lola : t < 15.6 ? push(lola, 1.06) : t < 18.0 ? beige : t < PRO.TAB[0] ? sev : t < PRO.FICHA[1] ? push(beige, 1.08) : two); fill('#f0c8b0');
  const sevX = t < PRO.SEV[0] ? -1300 : lerp(-1300, -480, seg(t, ...PRO.SEV)), sunset = lerp(.62, .4, seg(t, 0, 30));
  drawPlaya(t, { ren: 1, sunset, umbrellas: false,
    items: put_ => {
      put_(CARRO.z, () => cartDraw(t, CARRO.x, CARRO.z, {}));
      vecino(put_, t, 'beige', { party: true, happy: win(t, PRO.FICHA[0], PRO.FICHA[1]) || t < 4, wide: win(t, 17.2, 19.6), point: win(t, 26.8, 27.8), ...(t < 3.6 && t > 1 ? andar(t) : {}) }, t < 1 ? -800 : t < 3.6 ? lerp(-800, BEIGE0.x, seg(t, 1, 3.6)) : BEIGE0.x, BEIGE0.z, { flip: t > 3.6,
        after: () => { if (win(t, ...PRO.FICHA)) { const u = seg(t, 27.6, 28.6); fichaW(BEIGE0.x - 20 + u * 10, 70 - u * 30, BEIGE0.z - 6, .1); } } });
      vecino(put_, t, 'lola', { happy: true, shades: true, sing: epHabla('lola', t), ...(win(t, 10, 17) ? { legL: Math.floor(t * 3) % 2 } : {}) }, LOLA0.x, LOLA0.z, {});
      vecino(put_, t, 'severino', { happy: t > PRO.TAB[1], ...(win(t, ...PRO.SEV) ? andar(t) : {}) }, sevX, 820, { after: () => { if (t > PRO.SEV[1]) { const p = PJ(sevX + 40, -40, 812), s = PS(812); ctx.fillStyle = 'rgb(250,246,230)'; ctx.fillRect(p[0] - 10 * s, p[1] - 14 * s, 20 * s, 14 * s); ctx.fillStyle = 'rgb(70,150,200)'; ctx.fillRect(p[0] - 8 * s, p[1] - 8 * s, 16 * s, 1.4 * s); } } });
    },
    fx: () => { /* el sol que sube, rosa */ } });
  postFx(t, { tone: [255, 236, 226], vig: .5 });
  fadeTo('#000', 1 - seg(t, 0, 2.2)); if (t > PRO.CAL[1] && t < PRO.CAL[1] + .4) fadeTo('#000', 1 - seg(t, PRO.CAL[1], PRO.CAL[1] + .4)); if (t > PRO.END - .8) fadeTo('#000', seg(t, PRO.END - .8, PRO.END));
}
/* ---------- los títulos: la pelota de playa que rebota y la ola que deja escrito ¡A LA PLAYA! en la arena ---------- */
function sceneTitulos(t) {
  const k = insK(), a = t - TITU.A; fill('#7cc8e0');
  ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0);
  /* el cielo, el mar a franjas y la arena */
  const sy = H * .42, ay = H * .58; ctx.fillStyle = 'rgb(120,196,226)'; ctx.fillRect(0, 0, W, sy); ctx.fillStyle = 'rgb(255,244,200)'; ctx.beginPath(); ctx.arc(W * .82, H * .16, H * .07, 0, TAU); ctx.fill();
  for (let i = 0; i < 5; i++) { ctx.fillStyle = cssc(mixc([60, 140, 190], [110, 200, 210], i / 4)); ctx.fillRect(0, sy + (ay - sy) * i / 5, W, (ay - sy) / 5 + 1); }
  ctx.fillStyle = 'rgb(240,216,166)'; ctx.fillRect(0, ay, W, H - ay); for (let i = 0; i < 160; i++) { ctx.fillStyle = `rgba(${i % 2 ? '190,160,110' : '255,248,224'},.5)`; ctx.fillRect(hsh(i, 1) * W, ay + hsh(i, 2) * (H - ay), 2 * k, 2 * k); }
  /* la ola que sube por la arena (3 s) y al retirarse deja el título escrito */
  const wv = a < 3.4 ? 0 : a < 5.2 ? sm((a - 3.4) / 1.8) : 1 - sm((a - 5.2) / 1.6), wy = lerp(ay, H * .98, wv);
  const reveal = clamp((a - 5.4) / 1.4);
  if (reveal > 0) { ctx.save(); ctx.beginPath(); ctx.rect(0, wy, W, H); ctx.clip(); ctx.globalAlpha = reveal; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.font = `${190 * k}px "Pacifico", cursive`; ctx.fillStyle = 'rgba(160,120,70,.55)'; ctx.fillText('¡A la playa!', W / 2 + 5 * k, H * .77 + 6 * k); ctx.fillStyle = 'rgb(206,170,116)'; ctx.fillText('¡A la playa!', W / 2, H * .77); ctx.restore(); }
  if (wv > 0) { ctx.fillStyle = 'rgba(110,200,214,.85)'; ctx.beginPath(); ctx.moveTo(0, ay); for (let x = 0; x <= W; x += 20 * k) ctx.lineTo(x, wy + Math.sin(x * .01 + a * 4) * 10 * k); ctx.lineTo(W, ay); ctx.fill(); ctx.strokeStyle = 'rgba(255,255,255,.95)'; ctx.lineWidth = 6 * k; ctx.beginPath(); for (let x = 0; x <= W; x += 20 * k) ctx.lineTo(x, wy + Math.sin(x * .01 + a * 4) * 10 * k); ctx.stroke(); }
  /* la pelota: entra rebotando y se para encima del título */
  const bx = a < 6 ? lerp(-W * .1, W * .5, clamp(a / 6)) : W * .5 + Math.sin(a * 2) * 4 * k, ph = a < 6 ? Math.abs(Math.sin(a * PI * .9)) * (1 - a / 7) : 0, by = (a < 6 ? ay + H * .05 : H * .52) - ph * H * .32, br = 46 * k;
  for (let i = 0; i < 6; i++) { ctx.fillStyle = ['rgb(240,70,70)', 'rgb(255,255,255)', 'rgb(70,140,240)', 'rgb(255,255,255)', 'rgb(250,210,60)', 'rgb(255,255,255)'][i]; ctx.beginPath(); ctx.moveTo(bx, by); ctx.arc(bx, by, br, a * 5 + i * TAU / 6, a * 5 + (i + 1) * TAU / 6); ctx.fill(); }
  ctx.fillStyle = 'rgba(80,60,40,.25)'; ctx.beginPath(); ctx.ellipse(bx, (a < 6 ? ay + H * .05 : H * .52) + br, br * (1 - ph * .5), br * .2, 0, 0, TAU); ctx.fill();
  titleText('ALMAGRE STUDIOS PRESENTA', W / 2, H * .12, 44 * k, '#fffaf0', { a: clamp(a / .6) * (1 - clamp((a - 4) / .6)), spacing: 6 * k });
  titleText('una historia de Almagre', W / 2, H * .93, 44 * k, '#7a5a30', { a: clamp((a - 7.4) / .6), font: '"Caveat", cursive', weight: 700 });
  ctx.restore(); T0();
  fadeTo('#000', 1 - seg(t, TITU.A, TITU.A + .4)); if (t > TITU.END - .6) fadeTo('#fff', seg(t, TITU.END - .6, TITU.END) * .9);
}
