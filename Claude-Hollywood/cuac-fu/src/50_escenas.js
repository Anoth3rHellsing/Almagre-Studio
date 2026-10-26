/* =====================================================================
   CUAC-FU · LAS ESCENAS (vertical 9:16, 52 s; el final empalma con el principio para que el short se repita en bucle)
     0,0  GANCHO    la gota que cae a cámara lenta y el ala que la parte en dos (¡ÑEC!)
     3,8  ALBA      la grúa baja del sol y las montañas por la cascada hasta la tarima: llegan Ramiro y los tres patitos
     9,4  PERCHA    la gabardina y la fedora al perchero, la cinta roja, la reverencia (el tercer patito rueda)
    15,0  POSTES    el caballo sobre dos postes con el té en las alas: pasan tres horas, la libélula, un patito al agua
    22,0  MUÑECO    la ráfaga contra el muñeco de madera, la patada que lo hace girar y la caña de bambú del patito
    29,0  MOSCA     la mosca cazada con palillos (¡TIC!) y el patito que pellizca a su hermano
    34,0  CASCADA   sin gafas, el salto y la patada que parte la cascada de abajo arriba; se cierra encima (¡CHOF!)
    45,6  FIN       la fedora, la gota del ala y el patito que la parte; la reverencia y la tarjeta; vuelta al gancho
   ===================================================================== */
const KT = { HOOK: 0, ALBA: 3.8, PERCHA: 9.4, POSTES: 15.0, MUNECO: 22.0, MOSCA: 29.0, CASCADA: 34.0, FIN: 45.6, CARD: 48.6, LOOP: 51.2, END: 52.0 };
const RB = { band: 1, eye: 'x' };   // Ramiro de entrenamiento: cinta roja y gafas
const kfEnc = (x, z, ps, yc, sy = 0, cz = 0, cy = -80) => ({ x, y: cy, z: cz, zoom: ps * (z - cz) / FOC, ty: sy - (yc - cy) * ps });
function kfCamMix(A, B, u) { const o = {}; for (const k of ['x', 'y', 'z', 'zoom', 'ty', 'tx']) o[k] = lerp(A[k] ?? 0, B[k] ?? 0, u); return o; }
function kfShake(c, t, a) { if (a <= 0) return c; const k = Math.floor(t * 40); return { ...c, tx: (c.tx ?? 0) + (hsh(k, 1) - .5) * 16 * a, ty: (c.ty ?? 0) + (hsh(k, 2) - .5) * 12 * a }; }
/* poses por fotogramas clave: [[t, pose]…]; mv = parte del tramo que dura el movimiento (el resto se sostiene) */
function kfKeys(t, K, mv = 1) { if (t <= K[0][0]) return K[0][1]; for (let i = 0; i < K.length - 1; i++) { const [a, A] = K[i], [b, B] = K[i + 1]; if (t < b) return kfMix(A, B, sm(clamp((t - a) / ((b - a) * mv)))); } return K[K.length - 1][1]; }
const kfWalk = (t, per = .16, kid = false) => (Math.floor(t / per) % 2 ? (kid ? KPK : KP).walk1 : (kid ? KPK : KP).walk0);
/* un personaje a la lista de profundidad: sombra, sprite, y lo que lleva en la mano (after) */
let KPOS = {};
function kfAct(put_, id, f, x, yw, z, o = {}) { if (o.rot) { const d = (id === 'patitoKF' ? 17 : 8) * 1.1; x += d * Math.sin(o.rot); yw += d * (1 - Math.cos(o.rot)); }
  put_(o.zs ?? z - .3, () => { if (o.shadow !== false) kfShadow(x, o.sy ?? yw, z, id === 'patitoKF' ? 18 : 36, o.sa ?? .3);
  if (o.before) o.before(); pxDraw(id, f, x, -yw, z, { flip: o.flip, rot: o.rot, k: o.k, a: o.a, crop: o.crop }); if (o.after) o.after(); KPOS[id] = PJ(x, yw - 30, z)[1] * U + H / 2; }); }
/* la etiqueta de cada parte, arriba (como el gancho de un clip) */
const kfCapP = (s, sz = 2) => Math.max(1, Math.min(Math.round(H / 260), Math.floor(W * .9 / (s.length * 6 * sz + 16))));
function kfTag(t, t0, t1, big, small, col = '#ffd84a') { if (t < t0 || t > t1) return; const a = clamp((t - t0) / .25) * clamp((t1 - t) / .35), p = Math.min(kfCapP(big), kfCapP(small, 1)); clipBox([big, small], 1, Math.round(H * .025), p, [col, '#ffffff'], a); }
/* los tres patitos: el valiente (0), el torpe (1) y el dormilón (2) */
const PAT = (i, f = {}) => ({ band: 1, ...f, ph: (f.ph ?? 0) + i });
/* ---------------------------------------------------------------- 0 · GANCHO ---------------------------------------------------------------- */
const HK = { X: -10, Z: 520, HIT: 1.46 };
function sHook(t) {
  const Y = DJ.DY, pose = kfKeys(t, [[0, KP.guard], [.85, KP.chopUp], [1.36, KP.chopUp], [HK.HIT, KP.chopDn], [2.8, KP.chopDn], [3.4, KP.guard]]);
  const tip = kfW(HK.X, Y, kfJoints(KP.chopDn).tipN), hx = tip[0] - 1, hy = tip[1] - 2;
  camSet(kfShake(kfEnc(4, HK.Z, 9.2, Y - 34, 78, 0, Y - 50), t, t > HK.HIT && t < 1.9 ? (1.9 - t) / .44 : 0));
  drawDojo(t, { sun: 1, petals: 26, petalZ: 640, items: put => {
    kfAct(put, 'ramiroKF', { ...RB, ...pose, ph: t * 7, blow: .3 }, HK.X, Y, HK.Z);
    put(HK.Z - 30, () => { if (t < HK.HIT) { const u = kfSeg(t, 0, HK.HIT); kfDrop(hx, lerp(Y - 112, hy, u), HK.Z - 12, 1.7); }
      else { const a = t - HK.HIT; for (const sg of [-1, 1]) kfDrop(hx + sg * (3 + a * 30), hy + a * 10 + a * a * 40, HK.Z - 12, 1.7, sg, sg * a * 1.4);
        kfSpray(t, HK.HIT, hx, hy, HK.Z - 12, 22, 60, 1, 5, .9); kfStar(hx, hy, HK.Z - 14, 1.6, 1 - clamp(a / .6)); } }); } });
  kfWord('¡ÑEC!', t, HK.HIT, 2.6, '#ffd84a', { y: .34, size: 46 });
  postFx(t, { vig: .5 }); slowVig(kfSlow(t));
}
/* ---------------------------------------------------------------- 1 · ALBA ---------------------------------------------------------------- */
function sAlba(t) {
  const A = kfEnc(300, 1880, .32, -1900, -150, 0, -2500), B = kfEnc(-330, 1000, 1.3, -110, 150, 0, -175);
  camSet(kfCamMix(A, B, eio(kfSeg(t, 4.2, 8.0))));
  const u = kfSeg(t, 6.4, 9.4), rx = lerp(-720, -470, u);
  drawDojo(t, { sun: 0, petals: 40, petalZ: 900, items: put => {
    kfAct(put, 'ramiroKF', { eye: 'x', coat: 1, hat: 1, ...(u > 0 && u < 1 ? kfWalk(t) : {}) }, rx, DJ.DY, 1000);
    for (let i = 0; i < 3; i++) { const px = rx - 46 - i * 30, ui = kfSeg(t, 6.4 + i * .1, 9.5); kfAct(put, 'patitoKF', PAT(i, ui > 0 && ui < 1 ? kfWalk(t + i * .05, .11, true) : {}), lerp(-760 - i * 30, -516 - i * 30, ui), DJ.DY, 1004 + i * 6); void px; } } });
  bandada(t, 4.0, 5.0, { y: .16, n: 7, dir: -1, size: .01 });
  postFx(t, { vig: .5 });
  labelDraw({ t0: 7.6, t1: 9.3, big: '5:58 AM', small: 'DOJO DE LA CASCADA', col: '#ffb4c8' }, t);
  fadeTo('#fff', (1 - kfSeg(t, KT.ALBA, KT.ALBA + .35)) * .9);
}
/* ---------------------------------------------------------------- 2 · PERCHA ---------------------------------------------------------------- */
function sPercha(t) {
  const Y = DJ.DY, Z = 1180, wu = kfSeg(t, 9.4, 10.2), X = lerp(-480, -372, wu);
  const coat = t < 10.8, hat = t < 11.5, band = t > 12.3;
  const pose = t < 10.2 ? kfWalk(t) : kfKeys(t, [[10.2, KP.stand], [10.6, KP.reach], [10.85, KP.reach], [11.1, KP.stand], [11.3, KP.reach], [11.55, KP.reach], [11.8, KP.tie], [12.6, KP.tie], [12.85, KP.stand], [13.05, KP.bow], [13.7, KP.bow], [13.95, KP.stand]]);
  camSet(push2(kfEnc(-334, Z, 4.4, Y - 40, 110, 0, Y - 60), 1 + kfSeg(t, 9.4, 15) * .04));
  drawDojo(t, { sun: .08, petals: 20, petalZ: 1000, peg: { coat: coat ? null : 10.8, hat: hat ? null : 11.5 }, items: put => {
    kfAct(put, 'ramiroKF', { eye: 'x', coat, hat, band, ph: t * 7, ...pose }, X, Y, Z);
    if (kfWin(t, 12.3, 12.6)) put(Z - 40, () => kfStar(X + 6, Y - 52, Z - 20, .8, 1 - kfSeg(t, 12.3, 12.6)));
    for (let i = 0; i < 3; i++) { const bx = -306 + i * 27, bow = kfSeg(t, 13.15 + i * .06, 13.45 + i * .06), up = kfSeg(t, 13.7, 13.9);
      let f = PAT(i, { band: t > 12.5 + i * .1, ph: t * 8, ...kfMix(KPK.stand, i === 2 ? KPK.bowDeep : KPK.bow, bow * (1 - (i < 2 ? up : 0))) }), rot = 0, x = bx;
      if (i === 2) { const r = kfSeg(t, 13.5, 14.3); rot = -r * PI; x = bx - 22 * sm(r); if (t > 14.3) f = PAT(i, { band: 1, ...kfWalk(t, .09, true), eye: 'w' }); }
      kfAct(put, 'patitoKF', f, x, Y, Z + 10 + i * 4, { flip: true, rot }); } } });
  kfWord('¡PÍO!', t, 14.3, 15.0, '#fff', { y: .32, size: 70, w: .4, dx: .14 });
  postFx(t, { vig: .5 });
}
const push2 = (c, k) => ({ ...c, zoom: c.zoom * k, ty: (c.ty ?? 0) * k });
/* ---------------------------------------------------------------- 3 · POSTES ---------------------------------------------------------------- */
const PO = { X: 482, Z: 900, TL: [15.6, 20.4], DF: [16.2, 16.8, 20.0, 20.8], FALL: 18.6, SPL: 18.95 };
function sPostes(t) {
  const sun = .1 + .9 * sm(kfSeg(t, ...PO.TL)), Y = DJ.RTOP, push = sm(kfSeg(t, 20.6, 21.6));
  camSet(kfCamMix(kfEnc(504, PO.Z, 2.45, -118, -20, 0, -175), kfEnc(488, PO.Z, 5.2, Y - 30, 40, 0, Y - 40), push));
  const pose = { ...RB, ...KP.horse, hy: 50 + Math.sin(t * 1.6) * .4, ph: t * 6 }, J = kfJoints(pose), tN = kfW(PO.X, Y, J.tipN), tF = kfW(PO.X, Y, J.tipF), cr = kfW(PO.X, Y, J.crown), bk = kfW(PO.X, Y, J.beak);
  const steam = 1 - kfSeg(t, 17, 19.5);
  /* la libélula: llega, se posa en el pico (horas) y se va */
  const df = (() => { const [a, b, c, d] = PO.DF; if (t < a) return null; if (t < b) { const u = sm(kfSeg(t, a, b)); return [lerp(300, bk[0] + 2, u), lerp(-260, bk[1] - 3, u) + Math.sin(t * 9) * 6 * (1 - u), PO.Z - 4, false]; }
    if (t < c) return [bk[0] + 2, bk[1] - 3, PO.Z - 4, true]; if (t < d) { const u = kfSeg(t, c, d); return [bk[0] + 2 + u * 220, bk[1] - 3 - u * u * 260, PO.Z - 4, false]; } return null; })();
  /* el patito torpe: se tambalea, cae al agua y flota feliz */
  const p1x = 548, p1z = 930, p1top = -66;
  drawDojo(t, { sun, petals: 34, petalZ: 900, rings: [[PO.SPL, p1x + 6, p1z, .8], [PO.SPL + .5, p1x + 6, p1z, .5], ...(t > PO.SPL + 1 ? [[t - ((t - PO.SPL) % 1.2), p1x + 6 + Math.sin(t * 1.1) * 26, p1z, .25]] : [])],
    refl: () => { pxReflect('ramiroKF', pose, PO.X, -Y, PO.Z, t, { a: .3 }); },
    fx: () => { /* las sombras de los postes giran sobre el agua mientras pasan las horas */
      ctx.save(); ctx.globalCompositeOperation = 'multiply'; const ang = lerp(-1.0, .35, sun); for (const [x, z, top] of DJ_POSTS) { const p = PJ(x, 0, z), q = PJ(x + Math.sin(ang) * (-top) * 1.4, 0, z + Math.cos(ang) * (-top) * .5), s = PS(z);
        ctx.strokeStyle = 'rgba(60,70,90,.25)'; ctx.lineWidth = 9 * s; ctx.beginPath(); ctx.moveTo(p[0], p[1]); ctx.lineTo(q[0], q[1]); ctx.stroke(); } ctx.restore(); },
    items: put => {
      kfAct(put, 'ramiroKF', pose, PO.X, Y, PO.Z, { shadow: false, after: () => { kfCup(t, tN[0], tN[1] - 1, PO.Z - 6, steam); kfCup(t, tF[0], tF[1] - 1, PO.Z + 6, steam); kfCup(t, cr[0], cr[1] + 1, PO.Z - 2, 0, true); if (df) kfDragonfly(df[0], df[1], df[2], df[3] ? 0 : t); } });
      kfAct(put, 'patitoKF', PAT(0, { ...KPK.horse, ph: t * 6 }), 418, -78, 860, { shadow: false });
      kfAct(put, 'patitoKF', PAT(2, { ...KPK.horse, ph: t * 6, eye: t > 19.2 ? 's' : 'o' }), 592, -52, 870, { shadow: false, flip: true,
        after: () => { if (t > 19.4) for (let k = 0; k < 3; k++) { const ph = ((t - 19.4) * .7 + k / 3) % 1, p = PJ(600 + ph * 14, -86 - ph * 40, 860), s = PS(860); ctx.globalAlpha = Math.sin(ph * PI); pxText(ctx, 'z', p[0] / 1, p[1], Math.max(.4, s * .9), '#fff'); ctx.globalAlpha = 1; } } });
      if (t < PO.FALL) { const wob = kfSeg(t, 17.8, PO.FALL); kfAct(put, 'patitoKF', PAT(1, { ...KPK.horse, ph: t * 6, eye: wob > .3 ? 'w' : 'o' }), p1x, p1top, p1z, { shadow: false, rot: Math.sin(t * 22) * .28 * wob });
      } else if (t < PO.SPL) { const u = kfSeg(t, PO.FALL, PO.SPL); kfAct(put, 'patitoKF', PAT(1, { ...KPK.flap, eye: 'w', beak: 1 }), p1x + u * 8, lerp(p1top, 4, u * u), p1z, { shadow: false, rot: u * 1.3 });
      } else { const a = t - PO.SPL, x = p1x + 6 + Math.sin(a * 1.1) * 26, b = Math.sin(a * 5) * .8; kfAct(put, 'patitoKF', PAT(1, { ...KPK.stand, wet: a < 1.5, beak: kfWin(t, 19.4, 20.2) && Math.floor(t * 8) % 2 ? 1 : 0 }), x, 5 + b, p1z + Math.cos(a * 1.1) * 8, { shadow: false, crop: 53, flip: Math.cos(a * 1.1) < 0 });
        put(p1z - 20, () => kfSpray(t, PO.SPL, p1x + 6, 0, p1z, 26, 150, 1.2, 9, 1.0)); } } });
  kfWord('¡PÍO, PÍO!', t, 19.45, 20.5, '#ffffff', { y: .6, size: 70, w: .6, dx: .1 });
  kfWord('¡PLOF!', t, PO.SPL, PO.SPL + .9, '#9be8ff', { y: .74, size: 60, w: .5, dx: .12 });
  postFx(t, { vig: .5 });
  /* el reloj: pasan tres horas */
  const hh = 6 + 3 * sm(kfSeg(t, ...PO.TL)), H_ = Math.floor(hh), M_ = Math.floor((hh - H_) * 60);
  kfTag(t, 15.1, 16.7, 'EL CABALLO', 'DOS POSTES Y EL TÉ SERVIDO');
  kfTag(t, 16.75, 20.85, `${H_}:${String(M_).padStart(2, '0')} AM`, 'SIN DERRAMAR NI UNA GOTA', '#ffb4c8');
  if (t > 20.9) kfTag(t, 20.9, 21.95, '3 HORAS', '0 GOTAS DERRAMADAS', '#7af0d0');
}
/* ---------------------------------------------------------------- 4 · MUÑECO ---------------------------------------------------------------- */
const MU = { X: -142, Z: 820, T0: 22.45, DT: .2, SEQ: ['punchN', 'punchF', 'punchN', 'block', 'punchF', 'chopUp', 'chopDn', 'punchN', 'punchF', 'punchN', 'punchF', 'block', 'punchN', 'chopUp', 'chopDn', 'punchF'], KICK: 25.85, P0: -38, BAM: -12, CHOP: 26.92, BONK: 27.3 };
function sMuneco(t) {
  const Y = DJ.DY, N = MU.SEQ.length, end = MU.T0 + N * MU.DT, i = Math.floor((t - MU.T0) / MU.DT);
  let pose, hitT = [];
  for (let k = 0; k < N; k++) hitT.push(MU.T0 + k * MU.DT + .07);
  if (t < MU.T0) pose = kfMix(KP.stand, KP.guard, kfSeg(t, 22.05, 22.35));
  else if (t < end) { const prev = KP[MU.SEQ[Math.max(0, i - 1)]] || KP.guard, cur = KP[MU.SEQ[i]]; pose = kfMix(i ? prev : KP.guard, cur, sm(kfSeg(t, MU.T0 + i * MU.DT, MU.T0 + i * MU.DT + .07))); }
  else pose = kfKeys(t, [[end, KP.guard], [25.6, KP.crouch], [MU.KICK, KP.kick], [26.4, KP.kick], [26.75, KP.crane], [28.3, KP.crane], [28.7, KP.guard]]);
  const shake = hitT.reduce((s, h) => s + (t > h ? Math.exp(-(t - h) * 12) * .7 : 0), 0) + (t > MU.KICK ? Math.exp(-(t - MU.KICK) * 4) : 0);
  const rot = -PI / 2 + (t > MU.KICK ? 4 * PI * (1 - Math.pow(1 - kfSeg(t, MU.KICK, 27.7), 3)) : 0);
  const hitNow = hitT.some(h => t > h && t < h + .06) || kfWin(t, MU.KICK, MU.KICK + .08);
  const pan = sm(kfSeg(t, 26.4, 26.9)), base = kfEnc(-122, MU.Z, 4.0, Y - 34, 70, 0, Y - 52), right = kfEnc(-60, MU.Z, 4.3, Y - 30, 70, 0, Y - 50);
  camSet(kfShake(push2(kfCamMix(base, right, pan), 1 + (kfWin(t, MU.KICK, 26.5) ? .08 * Math.exp(-(t - MU.KICK) * 3) : 0)), t, hitNow ? .6 : 0));
  /* la caña del patito: se dobla con el golpe y vuelve como un muelle; le da en la cabeza */
  const ab = t - MU.CHOP, bend = ab > 0 ? .95 * Math.exp(-ab * 2.6) * Math.cos(ab * 8.5) : 0;
  const pFall = kfSeg(t, MU.BONK, MU.BONK + .35);
  const pPose = t < 26.55 ? PAT(0, { ...KPK.guard, ph: t * 7, eye: kfWin(t, MU.KICK, 26.5) ? 'w' : 'o' }) : t < MU.CHOP ? PAT(0, { ...kfMix(KPK.guard, KPK.chopUp, kfSeg(t, 26.55, 26.8)), ph: t * 7 }) : t < MU.BONK ? PAT(0, { ...KPK.chop, ph: t * 7 }) : PAT(0, { ...KPK.flap2, eye: 's', beak: 1 });
  drawDojo(t, { sun: 1, petals: 24, petalZ: 900, dummy: { rot, shake: Math.min(1.5, shake) }, items: put => {
    kfAct(put, 'ramiroKF', { ...RB, ...pose, ph: t * 9, beak: hitNow ? 1 : 0 }, MU.X, Y, MU.Z, { zs: MU.Z - 10 });
    for (let k = 0; k < N; k++) put(MU.Z - 20, () => kfChips(t, hitT[k], DJ.DUMMY[0] - 8, Y - 40 - (k % 3) * 8, MU.Z - 10, 1, 6, k));
    put(MU.Z - 20, () => kfChips(t, MU.KICK, DJ.DUMMY[0], Y - 50, MU.Z - 10, 1, 14, 40));
    put(MU.Z + 8, () => kfBamboo(MU.BAM, MU.Z + 10, bend));
    kfAct(put, 'patitoKF', pPose, MU.P0 - pFall * 10, Y, MU.Z + 6, { rot: -pFall * PI * .55, after: () => { if (t > MU.BONK + .3) kfDizzy(MU.P0 - 14, Y - 22, MU.Z, t, 1, 9); } });
    for (let k = 1; k < 3; k++) kfAct(put, 'patitoKF', PAT(k, { ...KPK.sit, eye: kfWin(t, MU.KICK, 27.2) ? 'w' : 'o' }), -250 - k * 26, Y, 880 + k * 8); } });
  kfSpeed(t, kfWin(t, MU.T0, end) ? .65 : 0, 40, 260);
  kfWord('¡TA-TA-TA-TA!', t, 22.7, end - .1, '#ffd84a', { y: .28, size: 70 });
  kfWord('¡CLOC!', t, MU.KICK, 26.7, '#ffffff', { y: .28, size: 60, w: .5 });
  kfWord('¡TOC!', t, MU.BONK, MU.BONK + .7, '#ffffff', { y: .3, size: 70, w: .4, dx: .16 });
  postFx(t, { vig: .5 }); kfFlash(t, MU.KICK, .2, .5);
  kfTag(t, 22.05, 24.4, 'EL MUÑECO', 'DIECISÉIS GOLPES, TRES SEGUNDOS');
}
/* ---------------------------------------------------------------- 5 · MOSCA ---------------------------------------------------------------- */
const MO = { X: -580, Z: 640, CATCH: 31.0, OPEN: 31.85, PINCH: 32.95 };
function sMosca(t) {
  const Y = DJ.DY, pose = { ...RB, ...KP.seiza, ph: t * 4 }, J = kfJoints(pose), tip = kfW(MO.X, Y, J.tipN);
  const close = kfWin(t, 30.85, 31.85);
  camSet(close ? kfEnc(-566, MO.Z, 7.5, Y - 40, 60, 0, Y - 50) : kfEnc(-546, MO.Z, 5.0, Y - 30, 60, 0, Y - 46));
  /* la mosca: zigzag, cazada y soltada (se va mareada) */
  const ang0 = .35, sticksTo = [tip[0] + Math.cos(-.5) * 22, tip[1] + Math.sin(-.5) * 22];
  let fly, sAng = ang0, gap = .18;
  if (t < MO.CATCH - .05) fly = [-540 + Math.sin(t * 3.1) * 42 + Math.sin(t * 7.3) * 10, Y - 64 + Math.cos(t * 4.3) * 20, MO.Z - 8];
  else if (t < MO.OPEN) { sAng = -.5; gap = 0; fly = [sticksTo[0], sticksTo[1], MO.Z - 8]; }
  else { sAng = -.5; gap = .3; const a = t - MO.OPEN; fly = [sticksTo[0] - a * 30 + Math.sin(a * 9) * 8, sticksTo[1] - a * 38 + Math.cos(a * 9) * 4, MO.Z - 8]; }
  if (kfWin(t, MO.CATCH - .05, MO.CATCH)) { sAng = lerp(ang0, -.5, kfSeg(t, MO.CATCH - .05, MO.CATCH)); gap = .1; }
  const look = true;
  const pinch = kfSeg(t, 32.6, MO.PINCH), yelp = kfWin(t, MO.PINCH, 33.7);
  drawDojo(t, { sun: 1, petals: 18, petalZ: 800, table: { sticks: false }, items: put => {
    kfAct(put, 'ramiroKF', pose, MO.X, Y, MO.Z, { after: () => kfSticks(tip[0], tip[1], MO.Z - 6, sAng, gap) });
    put(MO.Z - 12, () => { if (fly[0] > -900) kfFly(fly[0], fly[1], fly[2], t, 1.9); if (t > MO.OPEN) kfDizzy(fly[0], fly[1] - 6, fly[2], t, clamp(1 - (t - MO.OPEN) / 2), 5); });
    for (let i = 0; i < 3; i++) { const x = [-522, -504, -486][i], f = PAT(i, { ...KPK.sit, ph: t * 4, eye: kfWin(t, MO.CATCH, 32.1) ? 'w' : 'o' });
      if (i === 1 && yelp) Object.assign(f, { ...KPK.flap, eye: 'w', beak: 1 });
      const jy = i === 1 && yelp ? Math.sin(kfSeg(t, MO.PINCH, 33.3) * PI) * 12 : 0;
      kfAct(put, 'patitoKF', f, x, Y - jy, MO.Z - 44 + i * 4, { flip: i === 2 ? true : look, sy: Y,
        after: i === 2 && t > 32.3 ? () => { const jj = kfJoints({ ...KPK.guard }, true), tp = kfW(x, Y, jj.tipN, true); kfSticks(tp[0], tp[1], MO.Z - 46, PI + .2, lerp(.35, 0, pinch), 14); } : null }); } } });
  if (close) { kfWord('¡TIC!', t, MO.CATCH, 31.8, '#ffd84a', { y: .3, size: 54, w: .5 }); }
  kfWord('¡PÍO!', t, MO.PINCH, 33.6, '#fff', { y: .3, size: 70, w: .4, dx: .16 });
  postFx(t, { vig: .5 }); kfFlash(t, MO.CATCH, .18, .6);
  kfTag(t, 29.05, 30.8, 'LA MOSCA', 'CON PALILLOS. Y SIN MIRAR.');
}
/* ---------------------------------------------------------------- 6 · CASCADA ---------------------------------------------------------------- */
const CA = { RX: 670, RZ: 1700, RY: -14, CROUCH: 38.2, JUMP: 38.85, KICK: 39.2, OPEN: [39.2, 40.4], LAND: [40.45, 41.2], CLOSE: [42.4, 43.2], SHAKE: [44.0, 44.8] };
function kfRamJump(t) { if (t < CA.JUMP) return CA.RY; if (t < CA.KICK) return lerp(CA.RY, -520, 1 - Math.pow(1 - kfSeg(t, CA.JUMP, CA.KICK), 2)); if (t < CA.LAND[0]) return -520 - Math.sin(kfSeg(t, CA.KICK, CA.LAND[0]) * PI) * 20; if (t < CA.LAND[1]) return lerp(-520, CA.RY, Math.pow(kfSeg(t, ...CA.LAND), 2)); return CA.RY; }
function sCascada(t) {
  const sp = { open: kfSeg(t, ...CA.OPEN), close: kfSeg(t, ...CA.CLOSE) }, ry = kfRamJump(t), wet = t > CA.CLOSE[1];
  const wide = (t < 35.8) || (t >= CA.KICK && t < 41.2) || (t >= 42.0 && t < 43.4), ducks = kfWin(t, 37.4, 38.2) || kfWin(t, 41.2, 42.0);
  let pose, eye = t < 36.3 ? 'x' : t < 45.15 ? 'f' : 'x';
  if (t < 35.4) pose = kfWalk(t); else if (t < 36.0) pose = KP.stand;
  else if (t < CA.CROUCH) pose = kfKeys(t, [[36.0, KP.stand], [36.2, KP.tie], [36.45, KP.tie], [36.7, KP.stand]]);
  else if (t < CA.JUMP) pose = kfMix(KP.stand, KP.crouch, kfSeg(t, CA.CROUCH, CA.CROUCH + .3));
  else if (t < CA.KICK) pose = KP.tuck; else if (t < CA.LAND[0]) pose = KP.spinK; else if (t < CA.LAND[1]) pose = KP.tuck;
  else if (t < CA.SHAKE[0]) pose = kfKeys(t, [[41.2, KP.crane], [43.0, KP.crane], [43.3, KP.stand]]);
  else if (t < CA.SHAKE[1]) pose = Math.floor(t * 16) % 2 ? KP.shake : { ...KP.shake, wn: [-1.2, .2, .2, 1.4], wf: [-2.2, -.2, .2, 1.4] };
  else pose = kfKeys(t, [[CA.SHAKE[1], KP.stand], [44.95, KP.tie], [45.2, KP.tie], [45.4, KP.stand]]);
  const rx = t < 35.4 ? lerp(600, CA.RX, kfSeg(t, 34.3, 35.4)) : CA.RX, jit = kfWin(t, ...CA.SHAKE) ? (Math.floor(t * 30) % 2 ? 1.6 : -1.6) : 0;
  const spin = t > CA.JUMP && t < CA.LAND[1] ? (t < CA.KICK ? kfSeg(t, CA.JUMP, CA.KICK) * TAU : t < CA.LAND[0] ? 0 : -kfSeg(t, ...CA.LAND) * TAU) : 0;
  const rf = { ...RB, eye, wet, ph: t * 8, blow: t > CA.JUMP && t < CA.LAND[1] ? 1 : 0, ...pose };
  let cam;
  if (ducks) cam = kfEnc(-30, 420, 6.6, DJ.DY - 12, 90, 0, DJ.DY - 26);
  else if (wide) cam = t < 35.8 ? kfEnc(650, 1860, .46, -1000, 20, 0, -1000) : kfEnc(670, 1860, .56, -830, 40, 0, -800);
  else if (t < CA.CROUCH) cam = kfEnc(CA.RX + 4, CA.RZ, 8.8, CA.RY - 36, 70, 0, CA.RY - 50);
  else if (t < CA.KICK) cam = kfEnc(CA.RX, CA.RZ, 3.4, Math.min(CA.RY - 30, ry - 30), 60, 1250, Math.min(CA.RY - 50, ry - 50));
  else cam = kfEnc(CA.RX + 4, CA.RZ, 5.6, CA.RY - 34, 80, 1250, CA.RY - 50);
  camSet(kfShake(cam, t, kfWin(t, CA.KICK, 39.9) ? .8 : kfWin(t, CA.CLOSE[1], 43.6) ? 1 : 0));
  drawDojo(t, { sun: 1, split: sp, petals: ducks ? 20 : 50, petalX: ducks ? 70 : 670, petalZ: ducks ? 500 : 1500, rings: [[CA.CLOSE[1], CA.RX, CA.RZ, .9], [CA.LAND[1], CA.RX, CA.RZ, .6]],
    fx: () => { const k = sm(kfSeg(t, 39.6, 40.4)) * (1 - kfSeg(t, 42.6, 43.3)); kfRainbow((DJ.FX0 + DJ.FX1) / 2 + 60, 60, DJ.FZ - 160, 640, k);
      if (wide && kfWin(t, CA.KICK, 40.2)) { const p = PJ(CA.RX, ry - 30, CA.RZ), u = kfSeg(t, CA.KICK, 40.2), r = (40 + u * 600) * PS(CA.RZ); ctx.strokeStyle = `rgba(255,255,255,${.8 * (1 - u)})`; ctx.lineWidth = Math.max(1, 12 * PS(CA.RZ) * (1 - u)); ctx.beginPath(); ctx.ellipse(p[0], p[1], r, r * .35, 0, 0, TAU); ctx.stroke(); } },
    items: put => {
      if (!ducks) kfAct(put, 'ramiroKF', rf, rx + jit, ry, CA.RZ, { rot: spin, sy: CA.RY, sa: ry < CA.RY - 40 ? .1 : .3, after: () => {
        if (kfWin(t, 36.6, 37.3)) { const J = kfJoints(rf), e = kfW(rx, ry, [J.head[0] + 2.5, J.head[1] - 1.6]); kfStar(e[0], e[1], CA.RZ - 4, .5, Math.sin(kfSeg(t, 36.6, 37.3) * PI)); } } });
      if (ducks) for (let i = 0; i < 3; i++) kfAct(put, 'patitoKF', PAT(i, { ...KPK.stand, eye: t > 41 ? 'w' : 'o', beak: t > 41 ? 1 : 0, ph: t * 5 }), -62 + i * 30, DJ.DY, 420 + i * 6);
      put(CA.RZ - 30, () => { kfSpray(t, CA.CLOSE[1], CA.RX, -10, CA.RZ, 60, 420, 1.4, 11, 1.4); kfSpray(t, CA.LAND[1], CA.RX, -10, CA.RZ, 20, 160, 1, 12, 1);
        if (kfWin(t, ...CA.SHAKE) || kfWin(t, CA.SHAKE[1], CA.SHAKE[1] + .6)) for (let k = 0; k < 4; k++) kfSpray(t, CA.SHAKE[0] + k * .2, CA.RX, CA.RY - 24, CA.RZ - 4, 14, 110, 1, 20 + k, .9); }); } });
  kfWord('¡CUAAAC!', t, CA.KICK, 41.0, '#ffd84a', { y: .2, size: 46 });
  kfWord('¡CHOF!', t, CA.CLOSE[1], 44.0, '#9be8ff', { y: .24, size: 56, w: .6 });
  postFx(t, { vig: .5 }); slowVig(kfSlow(t)); kfFlash(t, CA.KICK, .3, .9);
  kfTag(t, 34.5, 36.2, 'LA CASCADA', 'DIECISÉIS METROS DE AGUA FRÍA');
}
/* ---------------------------------------------------------------- 7 · FIN ---------------------------------------------------------------- */
const FN = { X: -345, Z: 1180, HAT: 46.1, DRIP: 46.75, HIT: 47.4, P0: -307 };
function sFin(t) {
  const Y = DJ.DY, hat = t > FN.HAT, card = t > KT.CARD;
  const pose = card ? kfMix(KP.stand, KP.bow, kfSeg(t, 49.1, 49.5) * (1 - kfSeg(t, 50.3, 50.6))) : kfKeys(t, [[45.6, KP.stand], [45.85, KP.reach], [46.1, KP.reach], [46.3, KP.stand], [48.35, KP.stand], [48.45, { ny: -20 }], [48.6, KP.stand]]);
  const brim = kfW(FN.X, Y, [KFG.FOOT + 7 + 9.6, 47 - 21 - 5]), hp = brim[0], hy0 = brim[1];
  const pj = kfJoints(KPK.chop, true), ptip = kfW(FN.P0, Y, pj.tipN, true);
  camSet(kfCamMix(kfEnc(-300, FN.Z, 3.9, Y - 40, 120, 0, Y - 58), kfEnc(-296, FN.Z, 3.4, Y - 40, 170, 0, Y - 58), card ? sm(kfSeg(t, KT.CARD, 49.3)) : 0));
  drawDojo(t, { sun: 1, petals: 30, petalZ: 1000, peg: { coat: 10.8, hat: hat ? null : 11.5 }, items: put => {
    kfAct(put, 'ramiroKF', { ...RB, hat, eye: kfWin(t, 47.9, 48.9) ? 'o' : 'x', ph: t * 6, ...pose }, FN.X, Y, FN.Z);
    put(FN.Z - 20, () => { if (t > FN.DRIP && t < FN.HIT) kfDrop(hp, lerp(hy0, ptip[1] - 2, Math.pow(kfSeg(t, FN.DRIP, FN.HIT), 1.6)), FN.Z - 14, 1.2);
      else if (t >= FN.HIT && t < FN.HIT + 1) { const a = t - FN.HIT; for (const sg of [-1, 1]) kfDrop(hp + sg * (2 + a * 24), ptip[1] - 2 + a * 10 + a * a * 60, FN.Z - 14, 1.2, sg, sg * a); kfStar(hp, ptip[1] - 2, FN.Z - 16, .9, 1 - clamp(a / .5)); } });
    const pf = card ? kfMix(KPK.stand, KPK.bow, kfSeg(t, 49.2, 49.6) * (1 - kfSeg(t, 50.3, 50.6))) : kfKeys(t, [[45.6, KPK.stand], [46.8, KPK.guard], [47.1, KPK.chopUp], [FN.HIT, KPK.chop], [48.2, KPK.chop], [48.5, KPK.stand]]);
    kfAct(put, 'patitoKF', PAT(0, { ...pf, ph: t * 7 }), FN.P0, Y, FN.Z + 8, { flip: true });
    for (let k = 1; k < 3; k++) { const cheer = kfWin(t, 47.55, 48.6), f = card ? kfMix(KPK.stand, KPK.bow, kfSeg(t, 49.25 + k * .05, 49.65) * (1 - kfSeg(t, 50.3, 50.6))) : cheer ? (Math.floor(t * 10) % 2 ? KPK.flap : KPK.flap2) : KPK.stand;
      kfAct(put, 'patitoKF', PAT(k, { ...f, ph: t * 6, eye: cheer ? 'w' : 'o', beak: cheer ? 1 : 0 }), -272 + k * 28, Y - (cheer ? Math.abs(Math.sin(t * 10)) * 6 : 0), FN.Z + 10 + k * 4, { flip: true, sy: Y }); } } });
  kfWord('¡ñec!', t, FN.HIT, 48.2, '#ffd84a', { y: .3, size: 70, w: .36, dx: .1 });
  postFx(t, { vig: .5 });
  if (card) { const a = clamp((t - KT.CARD) / .4) * clamp((KT.LOOP - t) / .3), p = Math.min(kfCapP('CUAC-FU', 2), kfCapP('RAMIRO LAGOS Y SUS PATITOS', 1));
    ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.fillStyle = `rgba(0,0,0,${.25 * a})`; ctx.fillRect(0, 0, W, H); ctx.restore(); T0();
    clipBox(['CUAC-FU', 'RAMIRO LAGOS Y SUS PATITOS', '¿OTRA RONDA?'], 1, Math.round(H * .2), p, ['#ffd84a', '#ffffff', '#7af0d0'], a); }
}
