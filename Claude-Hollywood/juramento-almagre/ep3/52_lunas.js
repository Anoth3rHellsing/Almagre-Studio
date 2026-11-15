/* =====================================================================
   EL JURAMENTO ROTO · III · LA PRIMERA LUNA: el prólogo (la luna verde), la sala común de Verdín (a Pábilo le duele el hilo;
   Ofelia esconde una marca), Candela en la biblioteca (el Soplo busca al que está atado sin jurar) y Lucio en el páramo
   ===================================================================== */
const COLS3C = [[222, 72, 64], [118, 150, 214], [44, 150, 90]];
const PV3 = { flame: 'verdin', scarf: 'verdin', ribbon: true };
/* la vena verde: el Soplo Negro que corre por dentro de un hilo (A → B, u = dónde va la cabeza, 0…1); misma comba que hiloRojo */
function venaVerde(t, A, B, u, k = 1, o = {}) {
  if (k < .01 || u <= 0 || u > 1.25) return; const sag = o.sag ?? 26, len = o.len ?? .2, pt = v => { const w = Math.sin(t * 2.4 + v * 9) * (o.tense ? 1.2 : 3); return PJ(lerp(A[0], B[0], v), -(lerp(A[1], B[1], v) - sag * 4 * v * (1 - v) + w), lerp(A[2], B[2], v)); };
  const head = Math.min(1, u), tail = Math.max(0, u - len); if (head <= tail) return;
  ctx.save(); ctx.lineCap = 'round';
  for (const [w, col, a] of [[12, '60,230,110', .25], [6, '20,60,30', .9], [2.4, '150,255,170', 1]]) { ctx.strokeStyle = `rgba(${col},${a * k})`; ctx.beginPath(); for (let j = 0; j <= 10; j++) { const v = lerp(tail, head, j / 10), q = pt(v); ctx.lineWidth = Math.max(1, w * PS(lerp(A[2], B[2], v)) * (.4 + .6 * j / 10)); j ? ctx.lineTo(q[0], q[1]) : ctx.moveTo(q[0], q[1]); } ctx.stroke(); }
  const h = pt(head), z = lerp(A[2], B[2], head); LGF(h[0], h[1], 70 * PS(z), '90,255,130', .7 * k); LGT(h[0], h[1], 200 * PS(z), '90,255,130', .3 * k);
  ctx.restore();
}
/* el Soplo Negro suelto: un remolino de humo negro-verde (en el mundo, y↑) */
function maldicion(t, x, y, z, k = 1, r = 60) {
  if (k < .01) return; const c = PJ(x, -y, z), s = PS(z);
  ctx.save(); for (let i = 0; i < 12; i++) { const a = t * (3 + i * .2) + i * .9, rr = (r + i * 5 + Math.sin(t * 2 + i) * 8) * s; ctx.strokeStyle = i % 3 ? `rgba(12,28,18,${.75 * k})` : `rgba(90,230,120,${.6 * k})`; ctx.lineWidth = Math.max(1.5, (6 - i * .3) * s); ctx.beginPath(); ctx.ellipse(c[0], c[1], rr, rr * .55, Math.sin(t + i) * .3, a, a + 2.1); ctx.stroke(); }
  ctx.restore(); LGF(c[0], c[1], r * 2.6 * s, '70,220,110', .5 * k);
}
/* =========================== PRÓLOGO =========================== */
const P3 = { A: 26.0, END: 37.0 };
function scenePrologo3(t) { insertoGotas(t, P3.A, { big: 1.25, cols: COLS3C, drops: [.5, 1.2, 1.9], thread: 2.6, moon: [3.0, [170, 240, 180]], tight: 4.6, text: [['El Soplo Negro no se apagó.', 'Se escondió dentro del hilo.'], 4.6, 7.8], title: ['EL JURAMENTO ROTO', 'Episodio III · La Última Luna', 8.0, 11.0] }); fadeTo('#000', 1 - seg(t, P3.A, P3.A + .6)); }
/* =========================== LA SALA COMÚN DE VERDÍN =========================== */
const VE = { A: 37.0, OUCH: 41.0, TURN: 50.4, MARK: [52.6, 56.6], END: 64.0 };
const VE_P = { pabilo: [520, 1220], ofelia: [180, 1150] };
function camVE(t) { const wide = fcm(0, 1250, 1.05, -260, 40, 0, -200), two = fcm(350, 1190, 2.6, -60, 60, 0, 300), pab = fcm(500, 1220, 3.8, -55, 50, 0, 600), of = fcm(200, 1150, 4.2, -50, 50, 0, 650);
  if (t < VE.OUCH) return camKeys(t, [[VE.A, wide], [VE.OUCH, push(wide, 1.12)]]); if (t < 44.8) return two; if (t < VE.TURN) return pab; if (t < VE.MARK[1]) return camKeys(t, [[VE.TURN, of], [VE.MARK[1], push(of, 1.08)]]); return camKeys(t, [[VE.MARK[1], two], [VE.END, push(two, 1.05)]]); }
function sceneVerdin(t) {
  SOL.on = 0; camSet(camVE(t)); fill('#0a1410');
  const talk = (a, b) => win(t, a, b) && Math.floor(t * 7) % 2 === 0, ouch = win(t, VE.OUCH, VE.OUCH + 1.6), [px, pz] = VE_P.pabilo, [ox, oz] = VE_P.ofelia, away = win(t, VE.TURN, 57.0), mk = seg(t, VE.MARK[0], VE.MARK[0] + .8);
  drawVerdin(t, { fire: .9, lamps: 1, water: 1, moon: .6, moonCol: '170,240,190',
    items: put_ => {
      actor(put_, 'pabilo', { ...PV3, fk: ouch ? 1.3 : .8, thread: true, hurt: ouch, sad: win(t, 44.8, 50) || t > 61, talk: talk(VE.OUCH, VE.OUCH + .6) || talk(45.0, 46.8) || talk(48.0, 49.2) || talk(57.0, 59.0), wide: win(t, 56.8, 59.4), blink: blinkAt(t, 5) }, px, 0, pz, { flip: true });
      actor(put_, 'ofelia', { mark: t > VE.MARK[0] - .3, talk: talk(42.6, 44.2) || talk(50.4, 52.2) || talk(59.6, 62.0), wide: win(t, VE.OUCH, 42.6), sad: win(t, VE.MARK[0], 59.6), smirk: t > 59.6, blink: blinkAt(t, 7) }, ox, 0, oz, { rot: -.19, flip: away });
    },
    fx: t2 => { const P = [px, 8, pz], far1 = [3000, 30, 3600], far2 = [2600, 30, 4400], k = ouch ? 1.6 : .8 + .15 * Math.sin(t2 * 5);
      hiloRojo(t2, [P, far1], k, { sag: 22 }); hiloRojo(t2, [P, far2], k * .9, { sag: 22 });
      for (const [i, F] of [[0, far1], [1, far2]]) { const ph = ((t2 - VE.A + i * 1.6) % 3.2) / 3.2; venaVerde(t2, F, P, ph * 1.2, .9, { sag: 22, len: .12 }); }
      if (mk > 0) { const c = PJ(ox + 4, -46, oz); LGF(c[0], c[1], 46 * PS(oz), '230,40,60', (.5 + .4 * Math.sin(t2 * 6)) * mk); } } });
  postFx(t, { tone: [226, 246, 236], vig: .65 });
}
/* =========================== CANDELA EN LA BIBLIOTECA =========================== */
const BI3 = { A: 64.0, FOUND: 68.4, INS: [70.0, 77.6], END: 84.0 };
function insertoSoplo(t, t0) { insFondo([22, 30, 26]); const k = insK(), u = t - t0, w = 980 * k, h = 600 * k;
  ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.translate(W / 2, H / 2); ctx.fillStyle = 'rgba(0,0,0,.4)'; ctx.fillRect(-w / 2 + 12 * k, -h / 2 + 16 * k, w, h); ctx.fillStyle = 'rgb(46,60,48)'; ctx.fillRect(-w / 2 - 14 * k, -h / 2 - 10 * k, w + 28 * k, h + 20 * k);
  for (const sx of [-1, 1]) { const g = ctx.createLinearGradient(sx * w / 2, 0, 0, 0); g.addColorStop(0, 'rgb(222,212,180)'); g.addColorStop(1, 'rgb(242,234,208)'); ctx.fillStyle = g; ctx.fillRect(sx < 0 ? -w / 2 : 0, -h / 2, w / 2, h); }
  ctx.fillStyle = 'rgba(0,0,0,.12)'; ctx.fillRect(-6 * k, -h / 2, 12 * k, h);
  /* el dibujo: un hilo con un nudo verde dentro y, al lado, una figurita con una cinta */
  const cx = -w / 4, cy = 30 * k; ctx.strokeStyle = 'rgb(170,40,50)'; ctx.lineWidth = 3 * k; ctx.beginPath(); ctx.moveTo(cx - 170 * k, cy - 40 * k); ctx.quadraticCurveTo(cx - 40 * k, cy + 40 * k, cx + 60 * k, cy - 30 * k); ctx.stroke();
  const v = clamp((u - 1) / 2), hx = lerp(cx - 150 * k, cx + 50 * k, v); ctx.fillStyle = 'rgb(40,140,70)'; ctx.beginPath(); ctx.ellipse(hx, cy + lerp(-30, -18, v) * k + Math.sin(v * PI) * 34 * k, 12 * k, 7 * k, 0, 0, TAU); ctx.fill();
  ctx.strokeStyle = 'rgb(60,50,50)'; ctx.lineWidth = 2.4 * k; ctx.strokeRect(cx + 90 * k, cy - 80 * k, 40 * k, 80 * k); ctx.beginPath(); ctx.moveTo(cx + 110 * k, cy - 80 * k); ctx.quadraticCurveTo(cx + 104 * k, cy - 96 * k, cx + 110 * k, cy - 108 * k); ctx.stroke();
  ctx.strokeStyle = 'rgb(40,140,70)'; ctx.lineWidth = 4 * k; ctx.beginPath(); ctx.moveTo(cx + 88 * k, cy - 36 * k); ctx.lineTo(cx + 132 * k, cy - 36 * k); ctx.moveTo(cx + 132 * k, cy - 36 * k); ctx.lineTo(cx + 146 * k, cy - 22 * k); ctx.stroke();
  ctx.restore(); T0();
  insText('Del Soplo Negro', W / 2 - w / 4, H / 2 - h * .36, 30 * k, '"Cinzel", serif', 'rgb(40,80,50)', { w: 700 });
  insLetra([['Lo que el Soplo no puede apagar,', -225, -210, 32], ['lo guarda dentro del hilo.', -225, -156, 32], ['Si no puede con los que juraron,', -225, -90, 32], ['busca al que está atado', -225, -36, 32], ['sin haber jurado.', -225, 18, 32]], clamp((u - .5) / 4.2), 0, W / 2 + w / 4 + 20 * k, H / 2, 'rgb(40,36,50)', '700 %px "Caveat", cursive');
  insLetra([['Tiene tres lunas para encontrarlo.', -245, 110, 32]], clamp((u - 5.2) / 1.6), -.03, W / 2 + w / 4 + 30 * k, H / 2 + 20 * k, 'rgb(40,130,70)', '700 %px "Caveat", cursive');
}
function camBI3(t) { const med = fcm(-10, 850, 2.6, -80, 50, 0, 200), cl = fcm(-40, 850, 4.0, -55, 40, 0, 450);
  if (t < BI3.INS[0]) return camKeys(t, [[BI3.A, push(med, .95)], [BI3.INS[0], med]]); return camKeys(t, [[BI3.INS[1], cl], [BI3.END, push(cl, 1.08)]]); }
function sceneBiblioteca3(t) {
  if (t >= BI3.INS[0] && t < BI3.INS[1]) return insertoSoplo(t, BI3.INS[0]);
  SOL.on = 0; camSet(camBI3(t)); fill('#0c0a10');
  const talk = (a, b) => win(t, a, b) && Math.floor(t * 7) % 2 === 0;
  drawSalon(t, { mode: 'biblioteca', hour: 23.4, lamp: 1, moon: .4,
    items: put_ => {
      actor(put_, 'candela', { fk: .6, thread: true, lidded: t < BI3.FOUND, wide: win(t, BI3.FOUND, BI3.FOUND + 1.4) || t > 80.6, sad: win(t, BI3.INS[1], 80.6), talk: talk(65.4, 67.6) || talk(68.4, 69.2) || talk(78.4, 80.2) || talk(81.0, 82.6), blink: blinkAt(t, 2) }, -70, 0, 850, {});
      /* un libro gordo abierto en el suelo, delante de ella (y una pila al lado) */
      put_(800, () => { const p = PJ(40, 0, 800), s = PS(800), fl = t > BI3.FOUND ? 1 : 0; ctx.fillStyle = 'rgb(70,40,30)'; ctx.fillRect(p[0] - 46 * s, p[1] - 6 * s, 92 * s, 6 * s); ctx.fillStyle = 'rgb(236,226,196)'; ctx.fillRect(p[0] - 42 * s, p[1] - 12 * s, 40 * s, 7 * s); ctx.fillRect(p[0] + 2 * s, p[1] - 12 * s, 40 * s, 7 * s);
        for (let i = 0; i < 4; i++) { ctx.fillStyle = ['rgb(120,40,40)', 'rgb(40,80,130)', 'rgb(50,110,70)', 'rgb(150,120,60)'][i]; ctx.fillRect(p[0] + (70 + i * 3) * s, p[1] - (i + 1) * 10 * s, 50 * s, 9 * s); }
        if (fl) { ctx.fillStyle = 'rgba(40,140,70,.9)'; ctx.fillRect(p[0] - 30 * s, p[1] - 7 * s, 18 * s, 1.6 * s); } });
    } });
  postFx(t, { tone: [246, 236, 226], vig: .7 });
}
/* =========================== LUCIO EN EL PÁRAMO =========================== */
const LV = { A: 84.0, SEE: 87.4, END: 100.0 };
function camLV(t) { const wide = fcm(420, 1800, 1.5, -170, 60, 0, 300), luc = fcm(540, 1800, 3.6, -60, 60, 0, 900);
  if (t < LV.SEE) return camKeys(t, [[LV.A, wide], [LV.SEE, push(wide, 1.1)]]); return camKeys(t, [[LV.SEE, luc], [LV.END, push(luc, 1.08)]]); }
function sceneParamoLucio(t) {
  SOL.on = 0; camSet(camLV(t)); fill('#14121c');
  const talk = (a, b) => win(t, a, b) && Math.floor(t * 7) % 2 === 0, L = [560, 8, 1800], F1 = [-3000, 30, 3600], F2 = [-2400, 30, 4800];
  drawParamo(t, { hour: 23, mist: .5, moon: { x: -1400, y: -9000, r: 44, col: [210, 240, 210] }, wind: .6,
    items: put_ => actor(put_, 'lucio', { fk: .6, thread: true, lidded: t < LV.SEE + 1, wide: win(t, LV.SEE + 1, 91.4), sad: t > 96.6, talk: talk(88.6, 90.4) || talk(91.6, 93.4) || talk(94.4, 96.2) || talk(97.0, 99.0), blink: blinkAt(t, 4) }, 560, 0, 1800, { flip: true }),
    fx: t2 => { hiloRojo(t2, [L, F1], .9 + .2 * Math.sin(t2 * 4), { sag: 20 }); hiloRojo(t2, [L, F2], .9 + .2 * Math.sin(t2 * 4 + 1), { sag: 20 });
      /* la vena sale de Lucio y se aleja hacia el lago (no viene a por él) */
      for (const [i, F] of [[0, F1], [1, F2]]) { const ph = ((t2 - LV.A + i * 1.3) % 2.6) / 2.6; venaVerde(t2, L, F, ph * 1.2, .9, { sag: 20, len: .1 }); } } });
  postFx(t, { tone: [232, 236, 255], vig: .65 });
}
