/* =====================================================================
   AGUA PASADA · LOS TIEMPOS, LAS AYUDAS, EL PRÓLOGO (la Dirección) Y LOS TÍTULOS
   ===================================================================== */
const PRO = { A: 0, BAJA: [6.0, 18.0], VALV: [54.0, 66.0], TEL: [53.6, 64.6], GOTA: 66.0, END: 70.0 };
const TITS = { A: 80.0, END: 100.0 };
const AC1 = { A: 100.0, SEV: 112.0, MONT: [124.0, 150.0], RES: [150.0, 168.0], CUA: [168.0, 220.0], NOCHE: [220.0, 240.0], END: 240.0 };
const AC2 = { A: 240.0, ARCH: [240.0, 290.0], SELLOS: [[258.0, 266.4], [270.0, 274.0], [274.0, 278.0], [278.0, 282.0]], RONDA: [290.0, 366.0], CORCHO: [366.0, 390.0], APAGON: 388.6, END: 420.0 };
const AC3 = { A: 420.0, PUERTA: 440.0, DIR: [452.0, 520.0], REVEL: [454.0, 460.0], JAULA: 512.0, INTL: [520.0, 548.0], REJ: [527.0, 530.0], TUBO: [548.0, 556.0], RUINA: [556.0, 584.0], LOGO: [576.0, 584.0], SALEN: [584.0, 600.0], END: 600.0 };
const INTL = { A: 600.0, END: 640.0 };
const AC4 = { A: 640.0, LLEGAN: [660.0, 700.0], FUERA: [700.0, 722.0], NEON: [710.0, 716.0], DENTRO: [722.0, 746.0], ACTA: [734.0, 746.0], SELLO: 744.6, PLAN: [746.0, 790.0], PUEBLO: [790.0, 820.0], END: 820.0 };
const AC5 = { A: 820.0, CORONA1: [836.0, 856.0], ABREN: 841.0, VALLE: [856.0, 868.0], PLAZA: [868.0, 930.0], HIELO: 870.0, GRIETA: 912.0, DUELO: [930.0, 1000.0], CAE: 945.0, SUBE: [950.0, 956.0], RUEDA: [972.0, 1000.0], GIRA: [990.0, 999.6], ULTIMA: 1002.0, END: 1010.0 };
const EPI = { A: 1010.0, END: 1060.0 };
const CAR = { A: 1060.0, END: 1080.0 };
const LLU_FIN = 1000.0;
/* ---------- v2: los tiempos nuevos (en tiempo de película nuevo) ---------- */
const MOT = { A: 336.4, END: 354.4 }, DUDA = { A: 418.6, END: 428.6 }, LAG = { A: 481, END: 497 }, BAN = { A: 497, NECESITO: 524.0, RUEDAS: 532.0, SILBA: 546.0, END: 551 };
const LLE = { A: 551, END: 588 }, PLAN = { A: 634, ENTRA: 638, END: 684 };
const V = { A: 710, CUELGA: 770.0, NUEVA: 821.0, END: 840 };
const PR2 = { A: 840, GOTAS: [846, 902], JEFE: [902, 950], KO: 940, COIN: 950, TODOS: [950, 975], RUEDA: [975, 995], ULTIMA: 997, END: 1010 };
const JUN = { A: 1060, END: 1075 };
/* boca: ¿está hablando ahora este personaje? */
function epHabla(who, t) { if (typeof DLG === 'undefined') return false; t = CUR_T; for (const d of DLG) if (d.who === who && t >= d.t && t < d.t + (d.tw ?? 1)) return Math.floor(t * 8) % 2 === 0; return false; }
const andar = (t, per = .3) => { const st = Math.floor(t / per); return { legL: st % 2 ? 0 : 1, legR: st % 2 ? 1 : 0 }; };
/* un vecino: actor con parpadeo y boca solos */
function vecino(put_, t, id, f, x, z, o = {}) { const g = ELENCO[id] && ELENCO[id].ghost; actor(put_, id, { blink: blinkAt(t, x * .013 + z * .007), talk: epHabla(o.who ?? id, t), ...(g ? { ph: Math.floor(t * 6) % 4 } : {}), ...f }, x, (o.y ?? 0) + (g ? 14 + Math.sin(t * 2.4 + x) * 5 : 0), z, o); }
/* Ramiro: con gabardina hasta que cae el cuartel; sin ella en el interludio; nueva gabardina desde que sale hacia la presa */
const ramF = (t, f = {}) => { const c = ramCoat(CUR_T); return { ...(c !== 'none' ? { spy: true } : {}), ...(c === 'alma' ? { alma: true } : {}), feet: true, quack: epHabla('ramiro', t), blink: blinkAt(t, 1), ...f }; };
/* el Barón dibujado como vecino (flota sobre su chorro) */
function baronV(put_, t, x, y, z, f = {}, o = {}) { put_(z, () => baronDraw(t, x, y, z, { blink: blinkAt(t, 31), talk: epHabla('secamanos', t), ...f }, o)); }
/* la secuencia de planos: lista [[t0, cámara o función], …] */
function plano(t, L) { let c = L[0][1]; for (const [t0, cam] of L) if (t >= t0) c = cam; return typeof c === 'function' ? c(t) : c; }
/* paraguas abierto sobre alguien (negro o de color) */
function paraguasSobre(x, y, z, col = [40, 40, 46], k = 1) { const p = PJ(x, -y, z), s = PS(z) * k; ctx.strokeStyle = 'rgb(30,30,34)'; ctx.lineWidth = Math.max(1, 1.6 * s); ctx.beginPath(); ctx.moveTo(p[0], p[1]); ctx.lineTo(p[0], p[1] - 50 * s); ctx.stroke();
  ctx.fillStyle = cssc(col); ctx.beginPath(); ctx.moveTo(p[0] - 48 * s, p[1] - 44 * s); ctx.quadraticCurveTo(p[0], p[1] - 82 * s, p[0] + 48 * s, p[1] - 44 * s); for (let i = 4; i >= 0; i--) { const x0 = p[0] - 48 * s + i * 24 * s; ctx.quadraticCurveTo(x0 + 12 * s, p[1] - 38 * s, x0, p[1] - 44 * s); } ctx.fill();
  ctx.fillStyle = 'rgba(255,255,255,.12)'; ctx.beginPath(); ctx.ellipse(p[0] - 14 * s, p[1] - 60 * s, 16 * s, 5 * s, -.3, 0, TAU); ctx.fill(); }
/* ---------- EL PRÓLOGO: la Dirección ---------- */
function sceneProlog(t) {
  const desc = cEnc(-420, 470, 1.7, -200, 60, 160, -280), dais = cEnc(0, 840, 1.15, -150, 60, 0, -160), rosa = cEnc(-120, 640, 2.6, -70, 40, 260, -110), grif = cEnc(0, 840, 2.0, -200, 30, 300, -160), tank = cEnc(DR.TANK.x, DR.TANK.z, 3.6, -150, 40, 560, -150), drop = cEnc(DR.BUCKET.x, DR.BUCKET.z, 6.0, -40, 30, 420, -80), tel = cEnc(150, 760, 4.4, -70, 30, 500, -110);
  SOL.on = 0;
  camSet(plano(t, [[0, t2 => camKeys(t2, [[0, { ...desc, ty: desc.ty + 700 }], [6, desc]])], [6, t2 => { const q = drEscPos(seg(t2, ...PRO.BAJA)); return cEnc(q.x + 120, q.z, 1.7, -q.y - 70, 60, Math.min(q.z - 380, 480), Math.max(-q.y - 140, -400)); }], [18, dais], [24, grif], [30, rosa], [37, push(grif, 1.08)], [44, rosa], [47.6, push(grif, 1.2)], [53.4, tel], [57.8, grif], [60.2, tel], [64.6, drop]]));
  fill('#000');
  const u = seg(t, ...PRO.BAJA), P = drEscPos(u), rx = t < PRO.BAJA[1] ? P.x : lerp(-360, -150, seg(t, 18, 21)), rz = t < PRO.BAJA[1] ? P.z : lerp(480, 640, seg(t, 18, 21)), ry = t < PRO.BAJA[1] ? P.y : 0;
  drawDireccion(t, { reveal: 0, hundir: .2, spinV: 0, pres: .4 + seg(t, 50, 66) * .4, grifo: { f: { talk: epHabla('grifo', t), angry: win(t, 48, 54), drip: Math.floor(t * 3) % 4, look: -1, turn: 0, look: win(t, 53.6, 64.6) ? 1 : -1 } },
    items: put_ => { put_(770, () => telBaquelita(t, 150, 770, win(t, ...PRO.TEL) ? (t < 55.6 ? 2 : 1) : 0));
      vecino(put_, t, 'rosa', { ...(win(t, 6, 21) ? andar(t, .34) : {}) }, rx, rz, { y: ry, flip: t < 18 ? P.flip : false, after: () => { if (t > 20) expedienteW(rx + 30, 40, rz - 4, [60, 90, 150], { k: .9, sello: true }); } }); } });
  postFx(t, { tone: [200, 236, 226], vig: .7 });
  fadeTo('#000', 1 - seg(t, 0, 3)); if (t > PRO.END - 2) fadeTo('#000', seg(t, PRO.END - 2, PRO.END));
}
/* ---------- LOS TÍTULOS: una gota cae en agua negra y las ondas escriben AGUA PASADA ---------- */
function sceneTitulos(t) {
  const k = insK(), a = t - TITS.A; fill('#04070a');
  ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0);
  const cx = W / 2, cy = H * .55, fall = clamp(a / 1.6), dy = lerp(-H * .1, cy, fall * fall);
  if (a < 1.6) { ctx.fillStyle = 'rgba(190,230,250,.95)'; ctx.beginPath(); ctx.ellipse(cx, dy, 6 * k, 10 * k, 0, 0, TAU); ctx.fill(); }
  for (let i = 0; i < 8; i++) { const r = (a - 1.6 - i * .35) * 260 * k; if (r <= 0) continue; ctx.strokeStyle = `rgba(150,210,230,${Math.max(0, .5 - r / (1400 * k))})`; ctx.lineWidth = 2 * k; ctx.beginPath(); ctx.ellipse(cx, cy, r, r * .22, 0, 0, TAU); ctx.stroke(); }
  const ta = clamp((a - 3.2) / 1.6) * (1 - clamp((a - 18) / 1.6));
  if (ta > 0) { ctx.save(); ctx.globalAlpha = ta; ctx.translate(cx, cy - 150 * k); for (let row = 0; row < 2; row++) { ctx.save(); if (row) { ctx.translate(0, 230 * k); ctx.scale(1, -.5); ctx.globalAlpha = ta * .25; } ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.font = `${210 * k}px "Bebas Neue", sans-serif`; ctx.letterSpacing = `${30 * k}px`;
      ctx.fillStyle = 'rgb(200,232,244)'; const wob = row ? Math.sin(a * 3) * 6 * k : 0; ctx.fillText('AGUA PASADA', wob, 0); ctx.restore(); } ctx.restore(); }
  titleText('una película de Ramiro Lagos', cx, H * .82, 40 * k, 'rgb(150,190,210)', { a: clamp((a - 6) / 1) * (1 - clamp((a - 18) / 1.6)), font: '"Caveat", cursive', weight: 700 });
  titleText('ALMAGRE STUDIOS PRESENTA', cx, H * .12, 30 * k, 'rgb(120,150,170)', { a: clamp((a - .4) / 1) * (1 - clamp((a - 3) / 1)), spacing: 8 * k });
  ctx.restore(); T0();
  rainScreen(t, .5 + .3 * seg(t, TITS.A, TITS.END), '150,190,220');
  fadeTo('#000', 1 - seg(t, TITS.A, TITS.A + .6)); if (t > TITS.END - 1) fadeTo('#000', seg(t, TITS.END - 1, TITS.END));
}

/* el altavoz de baquelita de la Dirección (la línea directa con Rejilla): st 2 suena (luz roja que parpadea), 1 habla (rejilla iluminada) */
function telBaquelita(t, x, z, st) { box3({ x0: x - 30, x1: x + 30, y0: -90, y1: 0, z0: z - 20, z1: z + 20 }, { front: [40, 40, 44], top: [56, 56, 60], left: [30, 30, 34], right: [30, 30, 34] });
  const p = PJ(x, -130, z - 21), s = PS(z); ctx.fillStyle = 'rgb(24,22,22)'; ctx.beginPath(); ctx.ellipse(p[0], p[1], 34 * s, 30 * s, 0, 0, TAU); ctx.fill(); ctx.strokeStyle = 'rgb(70,60,50)'; ctx.lineWidth = Math.max(1, 3 * s); ctx.stroke();
  ctx.strokeStyle = st === 1 ? `rgba(255,214,140,${.5 + .5 * Math.abs(Math.sin(t * 18))})` : 'rgb(50,46,42)'; ctx.lineWidth = Math.max(.6, 2 * s); for (let k = -3; k <= 3; k++) { ctx.beginPath(); ctx.moveTo(p[0] - 24 * s, p[1] + k * 7 * s); ctx.lineTo(p[0] + 24 * s, p[1] + k * 7 * s); ctx.stroke(); }
  const l = PJ(x, -96, z - 21); ctx.fillStyle = st === 2 && Math.floor(t * 6) % 2 ? 'rgb(255,60,50)' : 'rgb(80,30,30)'; ctx.beginPath(); ctx.arc(l[0], l[1], 5 * s, 0, TAU); ctx.fill(); if (st) LGT(p[0], p[1], 120 * s, st === 2 ? '255,60,50' : '255,214,140', .4); }
