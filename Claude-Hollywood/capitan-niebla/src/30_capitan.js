/* =====================================================================
   CAPITÁN NIEBLA · LA SILUETA EN LA NIEBLA, LOS OJOS DE FAROL Y LA NIEBLA QUE SALE DE LA BOCINA
   La silueta es bruma más densa que la niebla: manchas blandas (gradientes radiales) que dibujan un abrigo marinero con hombros,
   una cabeza con gorra de capitán y visera, y jirones que hacen de brazos. Se mueve despacio (todo es función de t) y por abajo se
   funde con la niebla del suelo. Los ojos son dos faroles: el núcleo se pinta aquí y el halo va a LGF (encima de todo, atraviesa los velos).
   siluetaCN(t, x, z, o): o.k (0…1), o.h (alto, 320), o.col ('r,g,b'), o.eyes (0…1), o.blink, o.mano ([x, y, z, u]: un brazo que se
     alarga hacia ese punto, u 0…1), o.disuelve (0…1: sube en jirones y se deshace), o.corte (0…1: el sombrero la atraviesa: franjas
     vacías que se cierran), o.ruge (0…1: el pecho se hincha), o.ph (fase propia, para las copias)
   ===================================================================== */
const SIL_CN = (() => { const L = []; const r = mulberry32(310);
  /* [x, y (desde el suelo, en fracción del alto), radio (fracción del alto), oscuridad 0…1] */
  for (let i = 0; i < 9; i++) L.push([(r() - .5) * .34, .06 + r() * .3, .13 + r() * .06, .5]);           // faldón del abrigo (se funde abajo)
  for (let i = 0; i < 10; i++) L.push([(r() - .5) * .3, .38 + r() * .26, .11 + r() * .04, .85]);         // el pecho
  for (const s of [-1, 1]) for (let i = 0; i < 3; i++) L.push([s * (.17 + i * .03), .62 + i * .02, .08, .8]);   // los hombros
  L.push([0, .74, .075, .95], [.02, .8, .07, .95]);                                                      // la cabeza
  return L; })();
function blobCN(cx, cy, R, col, a) { if (a <= .003 || R < .5) return; const g = ctx.createRadialGradient(cx, cy, 0, cx, cy, R); g.addColorStop(0, `rgba(${col},${a})`); g.addColorStop(.55, `rgba(${col},${a * .6})`); g.addColorStop(1, `rgba(${col},0)`); ctx.fillStyle = g; ctx.fillRect(cx - R, cy - R, R * 2, R * 2); }
function siluetaCN(t, x, z, o = {}) { if (z - CAM.z < 40) return; const k = o.k ?? 1, Hh = o.h ?? 320, col = o.col || '70,80,104', ph = o.ph ?? 0, dis = o.disuelve ?? 0, ruge = o.ruge ?? 0; if (k <= .01) return;
  const base = PJ(x, 0, z), s = PS(z), u = Hh * s, at = (fx, fy) => [base[0] + fx * u, base[1] - fy * u];
  ctx.save();
  /* el núcleo del abrigo: un trapecio en tres pasadas desplazadas (borde blando sin filtros) */
  for (let j = 0; j < 3; j++) { const e = (j - 1) * .025, a = k * (1 - dis) * .22, P = [at(-.2 - e, .05), at(.2 + e, .05), at(.24 + e, .62), at(.1, .7), at(-.1, .7), at(-.24 - e, .62)];
    ctx.fillStyle = `rgba(${col},${a})`; ctx.beginPath(); P.forEach(([px, py], i) => i ? ctx.lineTo(px + Math.sin(t + i) * 2 * s, py) : ctx.moveTo(px, py)); ctx.closePath(); ctx.fill(); }
  /* el cuerpo */
  SIL_CN.forEach(([bx, by, br, dk], i) => { const w = Math.sin(t * .9 + i * 1.7 + ph) * .02, up = dis * (by + .3) * (.6 + hsh(i, 5)) * .9, side = dis * (hsh(i, 6) - .5) * .5;
    const sw = ruge * (by > .35 && by < .7 ? 1.25 : 1), [px, py] = at(bx * (1 + ruge * .3) + w + side, by + up);
    blobCN(px, py, br * u * sw * (1 + dis * .5), col, k * dk * (1 - dis) * .55); });
  /* la gorra de capitán: copa recta, cinta y visera hacia delante (lo único con borde claro) */
  { const [cx, cy] = at(.01 + Math.sin(t * .9 + ph) * .01, .86 + dis * .4), a = k * (1 - dis) * .85, cw = .12 * u, ch = .05 * u;
    ctx.fillStyle = `rgba(${col},${a})`; ctx.beginPath(); ctx.moveTo(cx - cw, cy - ch * 1.2); ctx.lineTo(cx + cw * 1.05, cy - ch * 1.35); ctx.lineTo(cx + cw * .9, cy + ch * .8); ctx.lineTo(cx - cw * .85, cy + ch * .8); ctx.closePath(); ctx.fill();
    ctx.beginPath(); ctx.moveTo(cx - cw * .5, cy + ch * .7); ctx.lineTo(cx + cw * 1.45, cy + ch * .9); ctx.lineTo(cx + cw * 1.1, cy + ch * 1.45); ctx.lineTo(cx - cw * .5, cy + ch * 1.35); ctx.fill();
    blobCN(cx, cy, ch * .6, '200,180,120', a * .3 * (o.eyes ?? 1)); }
  /* los brazos: jirones que cuelgan; uno se alarga hacia o.mano */
  for (const sd of [-1, 1]) { const reach = o.mano && sd === 1 ? o.mano : null, n = 9;
    for (let j = 0; j < n; j++) { const v = j / (n - 1); let px, py;
      if (reach && reach[3] > 0) { const sh = at(.2, .6), tg = PJ(reach[0], -reach[1], reach[2]), e = sm(reach[3]); const mx = lerp(sh[0], tg[0], v * e), my = lerp(sh[1], tg[1], v * e) + Math.sin(v * PI) * -40 * s * e;
        px = mx + Math.sin(t * 3 + v * 6) * 6 * s; py = my; }
      else { [px, py] = at(sd * (.22 + v * .06) + Math.sin(t * 1.2 + v * 3 + sd + ph) * .02, .6 - v * .36 + dis * .3); }
      blobCN(px, py, (.06 - v * .025) * u, col, k * (1 - dis) * .5); } }
  /* el corte del sombrero: franjas horizontales que se vacían y se vuelven a cerrar (se borra con la niebla de alrededor) */
  if ((o.corte ?? 0) > .01) { const c = o.corte, fogc = o.fogCol || '200,206,214';
    for (let j = 0; j < 4; j++) { const [fx, fy] = at(0, .25 + j * .17 + Math.sin(t * 2 + j) * .01), hh = .035 * u * c; ctx.fillStyle = `rgba(${fogc},${.75 * c})`; ctx.fillRect(fx - .32 * u, fy - hh, .64 * u, hh * 2); } }
  ctx.restore();
  /* los ojos */
  if ((o.eyes ?? 1) > .01 && dis < .8) ojosCN(t, ...at(0, .78 + dis * .3), u, (o.eyes ?? 1) * k * (1 - dis), o); }
/* dos ojos de farol: núcleo amarillo, cristal, halo en la capa LGF (atraviesa la niebla) */
function ojosCN(t, cx, cy, u, a, o = {}) { const sep = .07 * u, r = .025 * u, fl = .88 + .12 * Math.sin(t * 9) * Math.sin(t * 3.1), bl = o.blink ? .15 : 1;
  for (const s of [-1, 1]) { const ex = cx + s * sep + .015 * u, ey = cy;
    ctx.save(); ctx.globalAlpha = a; ctx.fillStyle = 'rgb(255,214,120)'; ctx.beginPath(); ctx.ellipse(ex, ey, r, r * bl, 0, 0, TAU); ctx.fill(); ctx.fillStyle = 'rgb(255,250,220)'; ctx.beginPath(); ctx.ellipse(ex - r * .2, ey - r * .2 * bl, r * .45, r * .45 * bl, 0, 0, TAU); ctx.fill(); ctx.restore();
    LGF(ex, ey, r * 9, '255,190,100', .5 * a * fl * bl); LGF(ex, ey, r * 3, '255,236,170', .7 * a * fl * bl); } }
/* la niebla que sale de la bocina de la sirena de verdad (borbotones que se alejan e hinchan) */
function vaporBocinaCN(t, x, y, z, dir = 1, k = 1, col = '214,220,228') { if (k <= .01 || z - CAM.z < 30) return; const s = PS(z);
  for (let i = 0; i < 16; i++) { const a = ((t * .55 + hsh(i, 3)) % 1), px = x + dir * (14 + a * 220 + hsh(i, 4) * 30), py = y - a * 60 - hsh(i, 5) * 30 + Math.sin(t * 2 + i) * 6, p = PJ(px, -py, z + (hsh(i, 6) - .5) * 60);
    blobCN(p[0], p[1], (10 + a * 70) * s, col, k * .5 * Math.sin(a * PI)); } }
/* un jirón de niebla que se lleva algo (de un punto a otro, u 0…1): una cinta de manchas que se adelgaza */
function jironCN(t, A, B, u, col = '150,160,180', k = 1) { if (u <= 0 || k <= .01) return; const n = 12;
  for (let j = 0; j < n; j++) { const v = j / (n - 1) * u, p = PJ(lerp(A[0], B[0], v), -lerp(A[1], B[1], v) - Math.sin(v * PI) * 40, lerp(A[2], B[2], v)), s = PS(lerp(A[2], B[2], v)); blobCN(p[0] + Math.sin(t * 4 + j) * 4 * s, p[1], (22 - j) * s * 1.4, col, k * .6); } }
