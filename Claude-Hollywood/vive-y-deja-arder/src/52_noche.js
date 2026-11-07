/* =====================================================================
   VIVE Y DEJA ARDER · LA NOCHE (agente D): la tapa, la Ribera, el plan, la víspera y Nochebuena
   sceneTapaOC (OCTEO) · sceneRiberaOC (OCRIB) · scenePlanOC (OCPLA) · sceneVisperaOC (OCVIS) · sceneNochebuenaOC (OCNOC)
   Lo del contrato (incendioOC, arbolOC, puestoOC, cuboOC, velaManoOC, chamuscaOC, rasparOC…) lo escribe el agente A en 20_cosas.js:
   aquí solo se llama, siempre protegido con typeof, para que el módulo se construya y se pruebe solo.
   Ayudas propias (sufijo OC, buscadas antes de declararlas): el hombre de leña de la Ribera, el hielo del río, la nieve del prado,
   el inserto del mapa de Lina, el gorro de dormir de Tito, la llamita de la cola, el vaho, el banco de la orilla, la sartén y la tapa,
   el triángulo de harina, el corcho del triángulo.
   ===================================================================== */
LOAD_MO.push(['Nevando sobre la Ribera…', () => { if (!ORX.grass) oriPaint(); if (!PZX.snowT) plazaNievePaint(); }],
  ['Helando el estanque del parque…', () => { if (!EQX.snow) estanquePaint(); if (!PZX.cob) plazaPaint(); }],
  ['Apagando la cocina de Brasa y Bruma…', () => { if (!KIX.floor) cocinaPaint(); }]);
/* «put» que dibuja en el acto (para dibujar un sprite dentro de o.fx, después del velo de la noche) */
const ahoraNocheOC = (z, fn) => fn();
const lenaOn = f => typeof f === 'function';
/* ---------- la nieve sobre el prado de la Ribera (la Ribera compartida no tiene invierno: se le pone encima, en la lista, antes que todo) ---------- */
function nieveRiberaOC(k = .9) { if (!PZX.snowT || k < .01) return; for (let i = Math.floor((CAM.x - 6000) / 1200); i * 1200 < CAM.x + 6000; i++) hplane(PZX.snowT, i * 1200, i * 1200 + 1200, 150, ORI.BANK + 2, -.6, { a: k }); ctx.globalAlpha = 1; }
/* el río helado: una lámina de hielo con nieve encima; o.hole = [x, z, t0] el agujero del chapuzón (con sus témpanos) */
function hieloRioOC(t, o = {}) { const X0 = CAM.x - 9000, X1 = CAM.x + 9000, y = ORI.WL - 1, P = poly3([[X0, y, ORI.FAR - 4], [X1, y, ORI.FAR - 4], [X1, y, ORI.BANK - 6], [X0, y, ORI.BANK - 6]]); if (!P) return;
  const a = PJ(0, y, ORI.FAR)[1], b = PJ(0, y, ORI.BANK)[1], g = ctx.createLinearGradient(0, a, 0, b); g.addColorStop(0, 'rgba(206,222,236,.96)'); g.addColorStop(1, 'rgba(176,200,222,.96)'); ctx.fillStyle = g; ctx.fill(P);
  ctx.save(); ctx.clip(P);
  /* la nieve a manchas sobre el hielo y las rayas del viento */ for (let i = 0; i < 46; i++) { const z = lerp(ORI.BANK + 30, ORI.FAR - 30, hsh(i, 301)), x = CAM.x + (hsh(i, 302) - .5) * 9000, p = PJ(x, y - .2, z), s = PS(z); ctx.fillStyle = `rgba(246,250,255,${(.45 + hsh(i, 303) * .4).toFixed(3)})`; ctx.beginPath(); ctx.ellipse(p[0], p[1], (120 + hsh(i, 304) * 320) * s, (10 + hsh(i, 305) * 22) * s, 0, 0, TAU); ctx.fill(); }
  ctx.strokeStyle = 'rgba(120,150,186,.45)'; for (let i = 0; i < 30; i++) { const z = lerp(ORI.BANK + 20, ORI.FAR - 20, hsh(i, 311)), x = CAM.x + (hsh(i, 312) - .5) * 8000, s = PS(z); ctx.lineWidth = Math.max(.6, 1.6 * s); ctx.beginPath(); let px = x; for (let k = 0; k < 5; k++) { const p = PJ(px, y - .3, z + (hsh(i * 5 + k, 313) - .5) * 40); k ? ctx.lineTo(p[0], p[1]) : ctx.moveTo(p[0], p[1]); px += 60 + hsh(i * 5 + k, 314) * 90; } ctx.stroke(); }
  ctx.restore();
  if (o.hole) { const [hx, hz, t0] = o.hole, u = clamp((t - t0) / .25); if (u > 0) { const s = PS(hz), c = PJ(hx, y - .5, hz), R = 80 * u;
    ctx.fillStyle = 'rgb(18,30,46)'; ctx.beginPath(); for (let i = 0; i <= 14; i++) { const an = i / 14 * TAU, rr = R * (.75 + .3 * hsh(i, 321)); ctx.lineTo(c[0] + Math.cos(an) * rr * s, c[1] + Math.sin(an) * rr * .3 * s); } ctx.closePath(); ctx.fill();
    ctx.strokeStyle = 'rgba(236,246,255,.9)'; ctx.lineWidth = Math.max(1, 2.4 * s); ctx.stroke();
    /* las ondas del agua negra y los témpanos que flotan */ for (let k = 0; k < 2; k++) { const r = ((t - t0) * 40 + k * 22) % 44; ctx.strokeStyle = `rgba(150,180,210,${(.5 * (1 - r / 44)).toFixed(3)})`; ctx.lineWidth = Math.max(.6, 1.2 * s); ctx.beginPath(); ctx.ellipse(c[0], c[1], (14 + r) * s, (4 + r * .3) * s, 0, 0, TAU); ctx.stroke(); }
    for (let i = 0; i < 6; i++) { const an = hsh(i, 331) * TAU, rr = R * (.4 + hsh(i, 332) * .5), q = PJ(hx + Math.cos(an) * rr + Math.sin(t + i) * 3, y - 1, hz + Math.sin(an) * rr * .3); ctx.fillStyle = 'rgba(222,236,248,.95)'; ctx.beginPath(); ctx.moveTo(q[0] - 9 * s, q[1]); ctx.lineTo(q[0] - 2 * s, q[1] - 3 * s); ctx.lineTo(q[0] + 10 * s, q[1] - 1 * s); ctx.lineTo(q[0] + 4 * s, q[1] + 2 * s); ctx.closePath(); ctx.fill(); }
    /* las grietas que salen del agujero */ ctx.strokeStyle = 'rgba(90,120,160,.7)'; ctx.lineWidth = Math.max(.6, 1.4 * s); for (let i = 0; i < 9; i++) { const an = hsh(i, 341) * TAU, L = (R + 60 + hsh(i, 342) * 160) * Math.min(1, (t - t0) * 3); ctx.beginPath(); let px = hx + Math.cos(an) * R * .8, pz = hz + Math.sin(an) * R * .3; let p = PJ(px, y - .4, pz); ctx.moveTo(p[0], p[1]); for (let k = 1; k <= 4; k++) { px = hx + Math.cos(an + (hsh(i * 4 + k, 343) - .5) * .4) * (R * .8 + L * k / 4); pz = hz + Math.sin(an) * (R * .3 + L * .4 * k / 4); p = PJ(px, y - .4, pz); ctx.lineTo(p[0], p[1]); } ctx.stroke(); } } } }
/* la pila de leña y EL HOMBRE DE LEÑA (tres metros): los mismos troncos, del montón al cuerpo y del cuerpo a las brasas
   o.u 0…1 (se levanta), o.paso (balanceo), o.brazos 0…1 (alza los brazos), o.golpe 0…1 (destello), o.cae 0…1 (se deshace), o.k (fuego)
   capa 'troncos' (en la lista: la madera, que la noche oscurece) · capa 'fuego' (en o.fx, después del velo: las grietas al rojo y las llamas) */
const LENA_OC = { /* [cuerpo a, cuerpo b, radio, montón a, montón b] en cm (x a la derecha, y hacia arriba, desde los pies) */
  T: [[[-34, 128], [-48, 0], 19, [-100, 14], [-10, 14]], [[34, 128], [48, 0], 19, [-10, 14], [80, 14]], [[0, 112], [0, 238], 24, [-70, 14], [20, 14]],
    [[-34, 122], [-30, 228], 20, [-80, 44], [10, 44]], [[34, 122], [30, 228], 20, [-10, 44], [80, 44]], [[-70, 226], [70, 226], 17, [-50, 74], [40, 74]],
    [[-70, 226], [-104, 160], 15, [-60, 74], [-14, 102]], [[-104, 160], [-122, 88], 14, [20, 44], [90, 54]], [[70, 226], [104, 160], 15, [14, 102], [54, 74]],
    [[104, 160], [122, 88], 14, [-120, 30], [-70, 40]], [[0, 246], [0, 300], 32, [-30, 128], [30, 122]]],
  head: 300 };
function lenaPoseOC(t, o) { const u = o.u ?? 0, cae = o.cae ?? 0, sw = Math.sin((o.paso ?? 0) * TAU) * .22, br = o.brazos ?? 0;
  return LENA_OC.T.map(([A, B, r, PA, PB], i) => { let a = A.slice(), b = B.slice();
    if (i === 0) { b = [a[0] + Math.sin(sw) * 128 - 14, a[1] - Math.cos(sw) * 128]; } if (i === 1) { b = [a[0] - Math.sin(sw) * 128 + 14, a[1] - Math.cos(sw) * 128]; }
    if (i >= 6 && i <= 9) { const side = i < 8 ? -1 : 1, sh = [70 * side, 226], up = lerp(0, -1.1, br) + Math.sin(t * 2.2 + side) * .08, ang = (i % 2 === 0 ? 1 : 1.25) * up, L1 = [34 * side, -66], L2 = [18 * side, -72];
      const rot = (v, an) => [v[0] * Math.cos(an * side) - v[1] * Math.sin(an * side), v[0] * Math.sin(an * side) + v[1] * Math.cos(an * side)], e = rot(L1, ang), w = [sh[0] + e[0], sh[1] + e[1]], f2 = rot(L2, ang * 1.4), hd = [w[0] + f2[0], w[1] + f2[1]];
      if (i % 2 === 0) { a = sh; b = w; } else { a = w; b = hd; } }
    const v = sm(clamp((u - i * .045) / .5)), arc = Math.sin(v * PI) * 60;
    let ax = lerp(PA[0], a[0], v), ay = lerp(PA[1], a[1], v) + arc, bx = lerp(PB[0], b[0], v), by = lerp(PB[1], b[1], v) + arc;
    if (cae > 0) { const c = sm(clamp((cae - (10 - i) * .03) / .6)), gx = (hsh(i, 401) - .5) * 240, gz = (hsh(i, 402) - .5) * 80, an = (hsh(i, 403) - .5) * .5;
      ax = lerp(ax, gx - Math.cos(an) * 40, c); ay = lerp(ay, r + Math.abs(Math.sin(c * PI)) * 40 * (1 - c), c); bx = lerp(bx, gx + Math.cos(an) * 40, c); by = lerp(by, r + Math.sin(an) * 30, c); return { a: [ax, ay], b: [bx, by], r, dz: gz * c, i }; }
    return { a: [ax, ay], b: [bx, by], r, dz: (i % 3 - 1) * 6, i }; }); }
/* capa 'troncos' (en la lista: la madera, que la luz del fuego aclara) · capa 'fuego' (en o.fx, después del velo: grietas al rojo, llamas, chispas, humo) */
function hombreLenaOC(t, x, z, o = {}, capa = 'troncos') { if (z - CAM.z < 30) return; const L = lenaPoseOC(t, o), s = PS(z), k = o.k ?? 1, u = o.u ?? 0, cae = o.cae ?? 0, P = (q, dz) => PJ(x + q[0], -q[1], z + dz);
  const fk = k * clamp(u * 1.4) * (1 - cae * .85), quem = clamp(u * 1.2) * k;
  if (capa === 'troncos') { ctx.save(); ctx.lineCap = 'round'; const ord = L.slice().sort((p, q) => q.dz - p.dz);
    for (const g of ord) { const a = P(g.a, g.dz), b = P(g.b, g.dz), lw = Math.max(2, g.r * 2 * s), nx = -(b[1] - a[1]), ny = b[0] - a[0], nl = Math.hypot(nx, ny) || 1, ox = nx / nl * g.r * .45 * s, oy = ny / nl * g.r * .45 * s;
      ctx.strokeStyle = cssc(mixc([150, 104, 66], [58, 34, 24], quem * .8)); ctx.lineWidth = lw; ctx.beginPath(); ctx.moveTo(a[0], a[1]); ctx.lineTo(b[0], b[1]); ctx.stroke();
      /* la corteza: una raya oscura a un lado y una clara al otro */ ctx.strokeStyle = 'rgba(46,28,18,.9)'; ctx.lineWidth = Math.max(1, g.r * .55 * s); ctx.beginPath(); ctx.moveTo(a[0] + ox, a[1] + oy); ctx.lineTo(b[0] + ox, b[1] + oy); ctx.stroke();
      ctx.strokeStyle = cssc(mixc([206, 160, 110], [190, 100, 56], quem), .6); ctx.lineWidth = Math.max(1, g.r * .3 * s); ctx.beginPath(); ctx.moveTo(a[0] - ox, a[1] - oy); ctx.lineTo(b[0] - ox, b[1] - oy); ctx.stroke();
      /* el corte del tronco (anillos) */ ctx.fillStyle = cssc(mixc([214, 176, 120], [120, 60, 30], quem * .7)); ctx.beginPath(); ctx.arc(b[0], b[1], Math.max(1, g.r * .82 * s), 0, TAU); ctx.fill(); ctx.strokeStyle = 'rgba(110,74,44,.8)'; ctx.lineWidth = Math.max(.6, s); ctx.beginPath(); ctx.arc(b[0], b[1], Math.max(.6, g.r * .45 * s), 0, TAU); ctx.stroke(); }
    if (o.nieve && u < .05) { const p = PJ(x, -132, z - 4); ctx.fillStyle = 'rgba(246,250,255,.95)'; ctx.beginPath(); ctx.ellipse(p[0], p[1] + 8 * s, 58 * s, 14 * s, 0, PI, TAU); ctx.fill(); }
    ctx.restore(); return; }
  if (fk < .01 && cae < .01) return;
  /* las grietas al rojo: rayitas cortas en cada tronco, que laten */ ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.lineCap = 'round';
  for (const g of L) { const a = P(g.a, g.dz - 1), b = P(g.b, g.dz - 1), e = Math.max(fk, cae * .7);
    for (let j = 0; j < 3; j++) { const v = .2 + j * .28 + hsh(g.i, j + 11) * .1, w = .1 + hsh(g.i, j + 21) * .06, off = (hsh(g.i, j + 31) - .5) * g.r * 1.1 * s, fl = .5 + .5 * Math.sin(t * (5 + j) + g.i * 1.7 + j);
      ctx.strokeStyle = `rgba(255,${(120 + 90 * fl) | 0},50,${(.85 * e * (.5 + .5 * fl)).toFixed(3)})`; ctx.lineWidth = Math.max(1, g.r * .22 * s); ctx.beginPath(); ctx.moveTo(lerp(a[0], b[0], v) + off, lerp(a[1], b[1], v)); ctx.lineTo(lerp(a[0], b[0], v + w) + off * .6, lerp(a[1], b[1], v + w)); ctx.stroke(); } }
  ctx.restore();
  if (fk > .01) { const hd = L[10], sh = L[5], hL = L[7].b, hR = L[9].b;
    fuegoGE(t, x + (sh.a[0] + sh.b[0]) / 2, -sh.a[1] + 6, z - 8, 170, 120, fk, 42, { direct: true, luz: false }); fuegoGE(t, x + hd.b[0], -hd.b[1] + 8, z - 9, 90, 150, fk, 43, { direct: true, luz: false });
    fuegoGE(t, x + hL[0], -hL[1] + 6, z - 7, 44, 70, fk, 44, { direct: true, luz: false }); fuegoGE(t, x + hR[0], -hR[1] + 6, z - 7, 44, 70, fk, 45, { direct: true, luz: false });
    fuegoGE(t, x + L[0].b[0] * .5 + L[0].a[0] * .5, -64, z - 6, 40, 56, fk * .8, 46, { direct: true, luz: false }); fuegoGE(t, x + L[1].b[0] * .5 + L[1].a[0] * .5, -64, z - 6, 40, 56, fk * .8, 47, { direct: true, luz: false });
    fuegoGE(t, x, -150, z - 10, 90, 70, fk * .7, 48, { direct: true, luz: false });
    brasasGE(t, x, -220, z - 10, 200, 340, fk, 28, 7); humoGE(t, x, -340, z + 10, 170, 460, fk * .7, 9, [30, 26, 30], 7);
    const c = PJ(x, -190, z); LGF(c[0], c[1], 380 * s, '255,140,50', .4 * fk); }
  if (cae > .01) { const e = clamp(1 - (cae - .6) * .8); brasasGE(t, x, -10, z - 6, 240, 130, e, 24, 8); fuegoGE(t, x, -6, z - 6, 220, 44 * e, e * .8, 49, { direct: true, luz: false }); humoGE(t, x, -40, z, 220, 320, (1 - e * .4) * clamp(cae * 2), 11, [40, 36, 40], 8); }
  if ((o.golpe ?? 0) > .01) { const c = PJ(x, -150, z - 10); brilloGE(c[0], c[1], 150 * s, '255,250,230', .55 * o.golpe); } }
/* la luz de la leña (va en la lista: cae sobre todo antes de componerse) */
function lenaLuzOC(t, x, z, k) { if (k < .01 || z - CAM.z < 30) return; const s = PS(z), fl = .85 + .15 * Math.sin(t * 9) * Math.sin(t * 4.3), c = PJ(x, -160, z); LGT(c[0], c[1], 900 * s, '255,130,46', .55 * k * fl); LGT(c[0], PJ(x, 0, z)[1], 500 * s, '255,150,60', .35 * k * fl); }
/* la cerilla dibujada encima del velo (su llama da luz y la madera se ve a su propia luz) */
function octavoNocheOC(t, f, x, y, z, o = {}) { if (z - CAM.z < 15) return; const ff = { ph: Math.floor(t * 10) % 4, llama: 1, ...f };
  vecTP(ahoraNocheOC, t, 'octavo', ff, x, z, { y, flip: o.flip, shadow: o.shadow ?? y < 4, a: o.a, k: o.k, rot: o.rot });
  const s = PS(z) * (o.k ?? 1), c = PJ(x, -(y + 30 * (o.k ?? 1)), z - 1), lk = (ff.llama ?? 1) * (o.a ?? 1); brilloGE(c[0], c[1], 70 * s * (1 + (ff.talk ? .15 : 0)), '255,160,60', .35 * lk); LGF(c[0], c[1], 160 * s, '255,150,60', .35 * lk); }
/* la llamita de la cola de Ramiro (pantalla, sobre el sprite) y el humo cuando se apaga */
function llamaColaOC(id, f, x, y, z, t, o = {}) { const C = coronaTP(id, f, x, y, z, o), c = C.cell, side = o.flip ? -1 : 1, tx = C.x + side * C.w * c * .46, ty = C.y + C.h * c * .66, k = o.k ?? 1;
  ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0);
  if (k > .01) { ctx.globalCompositeOperation = 'lighter'; for (let i = 0; i < 7; i++) { const ph = (t * 3.2 + i / 7) % 1, w = (1 - ph) * 2.6 * c, xx = tx + side * c * (i % 3 - 1) * .8 + Math.sin(t * 17 + i) * c * .6, yy = ty - ph * 9 * c * k; ctx.fillStyle = `rgba(255,${(220 - ph * 140) | 0},${(90 - ph * 60) | 0},${(.85 * (1 - ph) * k).toFixed(3)})`; ctx.fillRect(Math.round(xx - w / 2), Math.round(yy - w / 2), Math.ceil(w), Math.ceil(w)); }
    ctx.globalCompositeOperation = 'source-over'; brilloGE(tx, ty - 3 * c, 18 * c * k, '255,150,50', .5 * k); }
  if ((o.humo ?? 0) > .01) for (let i = 0; i < 6; i++) { const ph = (t * .8 + i / 6) % 1, r = (1.5 + ph * 4) * c, g = ctx.createRadialGradient(tx + side * ph * 6 * c, ty - ph * 22 * c, 0, tx + side * ph * 6 * c, ty - ph * 22 * c, r); g.addColorStop(0, `rgba(200,200,210,${(.5 * o.humo * Math.sin(ph * PI)).toFixed(3)})`); g.addColorStop(1, 'rgba(200,200,210,0)'); ctx.fillStyle = g; ctx.fillRect(tx - 30 * c, ty - 40 * c, 60 * c, 60 * c); }
  ctx.restore(); T0(); }
/* el gorro de dormir de Tito (rayas y pompón, caído hacia un lado) */
const GORRO_DORMIR_OC = ['........WW', '.......WwW', '......BB..', '.....bBB..', '....BBbb..', '...bbBBB..', '..BBBBbbb.', '.bbbbBBBBB', 'WWWWWWWWWWW'.slice(0, 10)];
function gorroDormirOC(id, f, x, y, z, o = {}) { const C = coronaTP(id, f, x, y, z, o); pxArtTP(GORRO_DORMIR_OC, { W: [244, 242, 236], w: [210, 206, 200], B: [90, 120, 200], b: [230, 230, 236] }, C.x + (o.flip ? -1 : 1) * C.cell, C.y + 3 * C.cell, C.cell, { flip: o.flip }); }
/* ---------- inserto: el mapa de Lina con las gotas quemadas (pantalla); u 0…1: el círculo rojo del horno de Tito ---------- */
function mapaGotasOC(t, a, u = 0) { if (a < .01) return; const k = insK(), w = 1180 * k, h = 760 * k; ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = a;
  ctx.fillStyle = 'rgb(26,30,46)'; ctx.fillRect(0, 0, W, H); ctx.translate(W / 2, H / 2 + 10 * k); ctx.rotate(-.025);
  ctx.fillStyle = 'rgba(0,0,0,.45)'; ctx.fillRect(-w / 2 + 16 * k, -h / 2 + 20 * k, w, h); ctx.fillStyle = 'rgb(232,224,200)'; ctx.fillRect(-w / 2, -h / 2, w, h);
  for (let i = 0; i < 24; i++) { const x = (hsh(i, 501) - .5) * w, y = (hsh(i, 502) - .5) * h, r = (40 + hsh(i, 503) * 120) * k, g = ctx.createRadialGradient(x, y, 0, x, y, r); g.addColorStop(0, 'rgba(170,150,110,.18)'); g.addColorStop(1, 'rgba(170,150,110,0)'); ctx.fillStyle = g; ctx.fillRect(x - r, y - r, 2 * r, 2 * r); }
  /* el río, las calles a lápiz, la plaza, el parque con el estanque, la Ribera a la izquierda */
  ctx.strokeStyle = 'rgb(110,150,190)'; ctx.lineWidth = 14 * k; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(-w * .5, h * .22); ctx.bezierCurveTo(-w * .3, h * .1, -w * .34, -h * .2, -w * .18, -h * .5); ctx.stroke();
  ctx.strokeStyle = 'rgba(80,70,60,.55)'; ctx.lineWidth = 2.4 * k; for (let i = 0; i < 9; i++) { ctx.beginPath(); ctx.moveTo(-w * .1 + i * w * .065, -h * .42); ctx.lineTo(-w * .14 + i * w * .07, h * .4); ctx.stroke(); } for (let i = 0; i < 7; i++) { ctx.beginPath(); ctx.moveTo(-w * .14, -h * .36 + i * h * .12); ctx.lineTo(w * .46, -h * .4 + i * h * .125); ctx.stroke(); }
  ctx.fillStyle = 'rgba(214,204,176,.95)'; ctx.fillRect(w * .1, -h * .04, w * .1, h * .12); ctx.strokeStyle = 'rgba(80,70,60,.7)'; ctx.strokeRect(w * .1, -h * .04, w * .1, h * .12);
  ctx.fillStyle = 'rgba(120,160,100,.55)'; ctx.fillRect(w * .24, -h * .36, w * .18, h * .2); ctx.fillStyle = 'rgba(150,196,226,.9)'; ctx.beginPath(); ctx.ellipse(w * .33, -h * .26, w * .06, h * .05, 0, 0, TAU); ctx.fill();
  ctx.fillStyle = 'rgb(50,50,64)'; ctx.font = `700 ${30 * k}px "Caveat", cursive`; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText('PLAZA', w * .15, h * .12); ctx.fillText('ESTANQUE', w * .33, -h * .13); ctx.fillText('RIBERA', -w * .36, h * .32);
  ctx.font = `700 ${52 * k}px "Caveat", cursive`; ctx.fillStyle = 'rgb(60,60,80)'; ctx.fillText('Gotas quemadas · Lina', -w * .18, -h * .42);
  /* las gotas, cada una con lo caliente que tenía al lado (a lápiz) */
  const G = [[w * .06, -h * .22, 'chimenea'], [w * .3, h * .02, 'estufa'], [w * .18, h * .27, 'brasero'], [w * .42, -h * .05, 'horno de pan'], [-w * .02, h * .12, 'farola de gas'], [w * .38, h * .3, 'caldera'], [-w * .38, h * .12, 'horno de Tito']];
  const drop = (x, y, R) => { ctx.beginPath(); ctx.moveTo(x, y - R * 1.25); ctx.bezierCurveTo(x + R * .45, y - R * .45, x + R * .95, y, x + R * .95, y + R * .42); ctx.arc(x, y + R * .42, R * .95, 0, PI); ctx.bezierCurveTo(x - R * .95, y, x - R * .45, y - R * .45, x, y - R * 1.25); ctx.closePath(); };
  G.forEach(([x, y, txt], i) => { const ap = clamp((t * 1.6 - i * .35) % 99), last = i === G.length - 1, R = (last ? 20 : 14) * k; drop(x, y, R); ctx.fillStyle = 'rgb(20,14,12)'; ctx.fill(); ctx.strokeStyle = `rgba(255,120,40,${last ? .9 : .6})`; ctx.lineWidth = 2 * k; ctx.stroke();
    ctx.fillStyle = 'rgb(40,40,60)'; ctx.font = `600 ${26 * k}px "Caveat", cursive`; ctx.textAlign = 'left'; ctx.fillText(txt, x + R * 1.5, y + 2 * k); void ap; });
  /* el hilo rojo que las une, y el círculo al horno de Tito */ ctx.strokeStyle = 'rgba(200,40,40,.7)'; ctx.lineWidth = 2.4 * k; ctx.setLineDash([10 * k, 7 * k]); ctx.beginPath(); G.forEach(([x, y], i) => i ? ctx.lineTo(x, y) : ctx.moveTo(x, y)); ctx.stroke(); ctx.setLineDash([]);
  if (u > 0) { const [x, y] = G[G.length - 1]; ctx.strokeStyle = 'rgb(210,30,40)'; ctx.lineWidth = 6 * k; for (let r = 0; r < 2; r++) { ctx.beginPath(); ctx.ellipse(x + 60 * k, y, (150 + r * 8) * k, (56 + r * 5) * k, -.08 + r * .1, -PI * .6, -PI * .6 + TAU * clamp(u * 1.3 - r * .3)); ctx.stroke(); }
    ctx.globalAlpha = a * clamp(u * 2 - 1); ctx.fillStyle = 'rgb(210,30,40)'; ctx.font = `700 ${46 * k}px "Caveat", cursive`; ctx.textAlign = 'center'; ctx.fillText('¡TIBIO!', x + 60 * k, y - 90 * k); }
  ctx.restore(); T0(); }
/* =====================================================================
   LA RIBERA · martes 22, 23:00. El horno tibio, la cerilla, el hombre de leña, la cola, el río helado, el puente, Tito.
   ===================================================================== */
const RIB_OC = { R: { x: 1200, z: 760 }, Rh: { x: 1360, z: 790 }, L: { x: 1050, z: 700 }, La: { x: 950, z: 650 }, boca: { x: 1500, y: 70, z: 812 }, pila: { x: 1800, z: 860 },
  Rb: { x: 1530, z: 730 }, golpe1: { x: 1760, z: 760 }, Rk: { x: 1610, z: 720 }, run: { x: 1990, z: 720 }, orilla: { x: 1990, z: 1330 }, rio: { x: 1990, z: 1450 },
  hom2: { x: 1740, z: 1130 }, Rf: { x: 1920, z: 1070 }, golpe2: { x: 1830, z: 1085 }, puente: { x: -1770, z: 1600 }, tito: { x: 575, y: 120, z: 1000 } };
/* dónde está cada uno en cada instante (x, y, z, pose) */
function ribRamiroOC(t, S) { const P = RIB_OC; let x = P.R.x, z = P.R.z, y = 0, flip = true;
  const va = sm(seg(t, S.horno + .3, S.tibio - .2)); if (t < S.pisa) return { x: lerp(P.R.x, P.Rh.x, va), y, z: lerp(P.R.z, P.Rh.z, va), p: null, flip, anda: va > 0 && va < 1 };
  if (t < S.lena) { const u = seg(t, S.pisa + .1, S.pisa + .6), d = seg(t, S.pisa + .9, S.lena - .05); if (d <= 0) return { x: lerp(P.Rh.x, P.boca.x - 6, u), y: P.boca.y * u + Math.sin(u * PI) * 50, z: lerp(P.Rh.z, P.boca.z - 3, u), p: u < 1 ? 'tuck' : (t < S.pisa + .85 ? 'crouch' : 'stand'), flip };
    return { x: lerp(P.boca.x - 6, P.Rb.x, d), y: P.boca.y * (1 - d) + Math.sin(d * PI) * 30, z: lerp(P.boca.z - 3, P.Rb.z, d), p: d < 1 ? 'tuck' : 'guard', flip }; }
  if (t < S.fuss) { const u = seg(t, S.patada, S.patada + .55), b = seg(t, S.patada + .55, S.fuss - .1); if (u <= 0) return { x: P.Rb.x, y: 0, z: P.Rb.z, p: 'guard', flip };
    if (b <= 0) return { x: lerp(P.Rb.x, P.golpe1.x - 40, u), y: Math.sin(u * PI) * 70 + u * 40, z: lerp(P.Rb.z, P.golpe1.z, u), p: u > .45 ? 'kick' : 'tuck', flip };
    return { x: lerp(P.golpe1.x - 40, P.Rk.x, b), y: (1 - b) * 40 + Math.sin(b * PI) * 50, z: lerp(P.golpe1.z, P.Rk.z, b), p: b < 1 ? 'tuck' : 'guard', flip }; }
  if (t < S.rio) { /* la cola ardiendo: saltitos de un lado a otro */ const ph = (t - S.fuss) * 2.2; return { x: P.Rk.x + Math.sin(ph * 1.7) * 60, y: Math.abs(Math.sin((t - S.fuss) * 9)) * 22, z: P.Rk.z + Math.sin(ph) * 12, p: Math.floor(t * 6) % 2 ? 'flap' : 'flap2', flip: Math.cos(ph * 1.7) > 0 }; }
  if (t < S.moja) { const r1 = seg(t, S.rio, S.rio + .3), r2 = seg(t, S.rio + .3, S.rio + .58), j = seg(t, S.rio + .58, S.rio + .95), w = 'walk' + (Math.floor(t * 9) % 2);
    if (r2 <= 0) return { x: lerp(P.Rk.x, P.run.x, r1), y: 0, z: P.Rk.z, p: w, flip: true };
    if (j <= 0) return { x: P.run.x, y: 0, z: lerp(P.run.z, P.orilla.z - 20, r2), p: w, flip: true };
    return { x: P.run.x, y: Math.sin(j * PI) * 80 - j * 30, z: lerp(P.orilla.z - 20, P.rio.z, j), p: 'tuck', flip: true, dentro: j >= 1 }; }
  if (t < S.patada2) { const u = seg(t, S.moja, S.moja + .7), w = seg(t, S.moja + .9, S.patada2 - .1); if (u < 1) return { x: P.rio.x, y: lerp(-40, 0, u), z: lerp(P.rio.z, P.orilla.z, u), p: 'stand', flip: false, wet: true, sale: 1 };
    return { x: lerp(P.orilla.x, P.Rf.x, w), y: 0, z: lerp(P.orilla.z, P.Rf.z, w), p: w > 0 && w < 1 ? 'walk' + (Math.floor(t * 8) % 2) : 'guard', flip: false, wet: true }; }
  if (t < S.deshace) { const u = seg(t, S.patada2, S.patada2 + .5), b = seg(t, S.patada2 + .5, S.patada2 + 1.1); if (b <= 0) return { x: lerp(P.Rf.x, P.golpe2.x, u), y: Math.sin(u * PI) * 70 + u * 30, z: lerp(P.Rf.z, P.golpe2.z, u), p: u > .45 ? 'kick' : 'tuck', flip: false, wet: true };
    return { x: lerp(P.golpe2.x, P.Rf.x, b), y: (1 - b) * 30 + Math.sin(b * PI) * 40, z: lerp(P.golpe2.z, P.Rf.z, b), p: b < 1 ? 'tuck' : 'guard', flip: false, wet: true }; }
  return { x: P.Rf.x, y: 0, z: P.Rf.z, p: null, flip: false, wet: true }; }
function ribHombreOC(t, S) { const P = RIB_OC, u = seg(t, S.lena, S.lena + 2.2), cae = seg(t, S.deshace, S.deshace + 1.4), m2 = sm(seg(t, S.moja + .8, S.patada2 - .1));
  const x = lerp(P.pila.x, P.hom2.x, m2), z = lerp(P.pila.z, P.hom2.z, m2), k1 = S.patada + .5, k2 = S.patada2 + .45;
  const golpe = (t > k1 ? Math.exp(-(t - k1) * 8) : 0) + (t > k2 ? Math.exp(-(t - k2) * 8) : 0), retro = (win(t, k1, k1 + .7) ? Math.sin(seg(t, k1, k1 + .7) * PI) * 30 : 0) + (win(t, k2, k2 + .9) ? -Math.sin(seg(t, k2, k2 + .9) * PI) * 40 : 0);
  return { x: x + retro, z, u, cae, golpe, paso: m2 > 0 && m2 < 1 ? t * .9 : 0, brazos: t > S.lena + 1.6 && t < S.deshace ? .6 + .4 * Math.sin(t * 1.5) : 0, k: t < S.lena ? 0 : 1 }; }
function ribCerillaOC(t, S, Hm) { const P = RIB_OC, sale = seg(t, S.sale, S.sale + 1.4);
  if (t < S.sale) return null;
  if (t < S.pisa + .2) return { x: P.boca.x, y: P.boca.y, z: P.boca.z, a: sm(sale), f: { llama: sm(sale), wide: win(t, S.sale, S.sale + 1.2), angry: win(t, S.noapago, S.pisa + .2), sad: win(t, S.celda, S.noapago), talk: hablaTP('octavo', t) }, sube: sale < 1 ? (1 - sale) * 40 : 0 };
  if (t < S.lena + .3) { const u = sm(seg(t, S.pisa + .2, S.pisa + .7)); return { x: lerp(P.boca.x, P.pila.x, u), y: lerp(P.boca.y, 140, u) + Math.sin(u * PI) * 120, z: lerp(P.boca.z, P.pila.z - 10, u), f: { angry: true } }; }
  if (t < S.huye) { const L = lenaPoseOC(t, Hm), hd = L[10].b; return { x: Hm.x + hd[0], y: hd[1] + 2, z: Hm.z - 14, k: 1.5, f: { angry: true, wide: win(t, S.patada + .5, S.patada + 1.0) || win(t, S.patada2 + .45, S.patada2 + 1.0) } }; }
  if (t < S.nochebuena) { const u = seg(t, S.huye + .2, S.huye + 1.4); return { x: lerp(P.hom2.x, -200, u), y: Math.abs(Math.sin(t * 14)) * 10 + (u <= 0 ? lerp(40, 0, seg(t, S.huye, S.huye + .2)) : 0), z: lerp(P.hom2.z, 1000, u), f: { angry: true }, flip: false, corre: true }; }
  const b = seg(t, S.nochebuenaE, S.nochebuenaE + 1.2), z = lerp(P.puente.z, 2300, b); return { x: P.puente.x, y: -oriBridgeY(z) + Math.abs(Math.sin(t * 14)) * (b > 0 ? 8 : 0), z, f: { angry: true, talk: hablaTP('octavo', t) }, flip: false }; }
function sceneRiberaOC(t) { T_TP = t; SOL.on = 0; const S = OCRIB, P = RIB_OC;
  const R = ribRamiroOC(t, S), Hm = ribHombreOC(t, S), Cer = ribCerillaOC(t, S, Hm), la = sm(seg(t, S.atras + .4, S.atras + 1.4)), lx = lerp(P.L.x, P.La.x, la), lz = lerp(P.L.z, P.La.z, la);
  const quema = win(t, S.fuss, S.rio + .95), moj = t > S.moja, chof = S.rio + .95, hornoK = t < S.sale ? .14 + .04 * Math.sin(t * 1.3) : t < S.pisa + .2 ? .14 + .3 * seg(t, S.sale, S.sale + .8) : .05 * (1 - seg(t, S.pisa, S.lena));
  /* las cámaras: planos y contraplanos por marcas */
  const wide = cEnc(1180, 860, 1.05, -120, 40, -40, -170), dos = cEnc(1220, 740, 2.5, -45, 70, 330, -95), horno = cEnc(1440, 815, 2.5, -110, 40, 360, -110),
    ram = () => cuTP('ramiro', R.x, R.z, 1.0, { d: 230, y: R.y }), linC = cuTP('linaI', P.La.x, P.La.z, .95, { d: 260 }), boca = cuTP('octavo', P.boca.x, P.boca.z, .7, { y: P.boca.y, d: 300, dx: 34 }),
    cer = cuTP('octavo', P.boca.x, P.boca.z, .85, { y: P.boca.y, d: 250 }), cerA = cuTP('octavo', P.boca.x, P.boca.z, 1.05, { y: P.boca.y, d: 230 }), par = cEnc(1430, 805, 3.0, -55, 200, 420, -100),
    pisa = cEnc(1570, 812, 3.4, -70, 90, 480, -100), sube = cEnc(1790, 860, 1.9, -150, -70, 330, -14), pelea = cEnc(1760, 790, 2.1, -140, 50, 330, -100), cola = cuTP('ramiro', P.Rk.x, P.Rk.z, .8, { d: 300 }),
    rio = t2 => camKeys(t2, [[S.rio, cEnc(1800, 740, 1.6, -60, 130, 120, -140)], [S.rio + .25, cEnc(1880, 760, 1.6, -60, 130, 120, -140)], [S.rio + .7, cEnc(1990, 1200, 1.35, -40, 140, 380, -230)]]), moja = cEnc(1990, 1330, 2.6, -40, 90, 920, -100), pat2 = cEnc(1830, 1100, 2.1, -130, 60, 640, -110), cae = cEnc(1780, 1120, 2.0, -80, 100, 600, -140),
    huye = t2 => camKeys(t2, [[S.huye, cEnc(1640, 1100, 1.5, -60, 90, 420, -120)], [S.huye + 1.6, cEnc(500, 1050, 1.5, -60, 90, 380, -120)]]), puente = cEnc(-1770, 1600, 1.5, -80, 60, 1000, -150), puenteC = cuTP('octavo', P.puente.x, P.puente.z, .75, { y: -oriBridgeY(P.puente.z), d: 280 }),
    casa = cEnc(600, 1000, 2.1, -170, 50, 480, -190), tito = cuTP('tito', P.tito.x, P.tito.z, .85, { y: P.tito.y, d: 300 }), fin = cuTP('ramiro', P.Rf.x, P.Rf.z, 1.05, { d: 230 });
  let cam = planoTP(t, [[S.A, t2 => camKeys(t2, [[S.A, push(wide, .93)], [S.mapa + .3, wide]])], [S.ultima, dos], [S.horno, horno], [S.tibio, ram], [S.sale, boca], [S.atras, ram], [S.atras + 1.4, linC], [S.sabes, cer], [S.diez, ram], [S.unavez, cer], [S.celda, par], [S.noapago, cerA],
    [S.pisa, pisa], [S.lena, t2 => camKeys(t2, [[S.lena, push(sube, .8)], [S.lena + 2.2, sube]])], [S.patada, pelea], [S.fuss, cola], [S.cuacG, ram], [S.mojese, linC], [S.rio, rio], [S.moja, moja], [S.patada2, pat2], [S.deshace, cae], [S.huye, huye], [S.nochebuena, puente], [S.nochebuena + 1.4, puenteC],
    [S.tito, casa], [S.mihorno, tito], [S.mojado, t2 => camKeys(t2, [[S.mojado, fin], [S.END, push(fin, 1.08)]])]]);
  /* las sacudidas: el pisotón, el hombre que se levanta, las dos patadas, el chapuzón */
  const sac = Math.max(t > S.pisa + .6 ? Math.exp(-(t - S.pisa - .6) * 6) * .5 : 0, win(t, S.lena + .4, S.lena + 2.4) ? .35 + .25 * Math.sin(t * 3) : 0, t > S.patada + .5 ? Math.exp(-(t - S.patada - .5) * 6) : 0, t > chof ? Math.exp(-(t - chof) * 6) * .7 : 0, t > S.patada2 + .45 ? Math.exp(-(t - S.patada2 - .45) * 6) : 0);
  if (sac > .01) cam = { ...cam, x: cam.x + Math.sin(t * 61) * 10 * sac / cam.zoom, y: cam.y + Math.cos(t * 53) * 7 * sac / cam.zoom };
  camSet(cam); fill('#000');
  const enMapa = win(t, S.mapa + .3, S.ultima - .1), fK = { spy: true, scarf: true, quack: hablaTP('ramiro', t), blink: blinkAt(t, 1), wide: win(t, S.sale, S.atras) || quema, angry: win(t, S.patada - .4, S.fuss) || win(t, S.moja + 1, S.deshace), wet: moj, p: R.p || 'stand' };
  const rId = R.p ? 'ramiroKF' : 'ramiro', rF = R.p ? fK : ramTP(t, { scarf: true, wide: fK.wide, angry: fK.angry, ...(R.anda ? waddle(t, .12) : {}) });
  if (!enMapa) drawRibera(t, { hour: 23, oven: hornoK, lit: t > S.tito - .6 ? .9 : .0, smoke: 0, mist: .25, items: (put_, tt) => {
    put_(1e5, () => nieveRiberaOC(1));
    put_(ORI.FAR + 3, () => hieloRioOC(t, { hole: t > chof - .05 ? [P.rio.x, P.rio.z, chof] : null }));
    /* nieve sobre el horno */ put_(ORI.OVEN.z - .5, () => { const p = PJ(ORI.OVEN.x, -214, ORI.OVEN.z - 1), s = PS(ORI.OVEN.z); ctx.fillStyle = 'rgba(246,250,255,.96)'; ctx.beginPath(); ctx.ellipse(p[0], p[1] + 14 * s, 120 * s, 22 * s, 0, PI, TAU); ctx.fill(); ctx.fillRect(p[0] + 66 * s, p[1] - 38 * s, 44 * s, 6 * s); });
    /* la pila de leña / el hombre de leña (la madera) */ if (t < S.huye + 3) put_(Hm.z, () => hombreLenaOC(t, Hm.x, Hm.z, { ...Hm, nieve: 1 }, 'troncos'));
    lenaLuzOC(t, Hm.x, Hm.z, Hm.k * clamp(Hm.u * 1.5) * (1 - Hm.cae * .8));
    if (Cer) put_(Cer.z, () => { const c = PJ(Cer.x, -(Cer.y + 30), Cer.z), s = PS(Cer.z); LGT(c[0], c[1], 260 * s, '255,150,60', .5 * (Cer.a ?? 1)); });
    if (quema) put_(R.z, () => { const c = PJ(R.x, -(R.y + 20), R.z), s = PS(R.z); LGT(c[0], c[1], 160 * s, '255,150,60', .45); });
    /* Ramiro (al salir del agujero, recortado por el hielo) */ if (!R.dentro) { const yaPut = R.sale ? (z, fn) => put_(ORI.BANK - 1, () => { const q = PJ(0, ORI.WL - 1, R.z); ctx.save(); ctx.beginPath(); ctx.rect(-SW, -2000, SW * 2, q[1] + 2000); ctx.clip(); fn(); ctx.restore(); }) : put_;
      vecTP(yaPut, t, rId, rF, R.x, R.z, { y: R.y, flip: R.flip, who: 'ramiro', after: () => {
        if (rId !== 'ramiro') posMark('ramiro', R.x, R.y, R.z, 46);
        if (moj) empapadoPQ(rId, rF, R.x, R.y, R.z, t, { flip: R.flip });
        if (quema && typeof chamuscaOC === 'function') chamuscaOC(rId, rF, R.x, R.y, R.z, t, { flip: R.flip, k: 1 });
        if (!R.p && t > S.mojado - 3) placaTP(R.x + (R.flip ? 4 : -4), 20, R.z - 1, 1); } }); }
    /* Lina, de invierno, atrás */ vecTP(put_, t, 'linaI', { wide: win(t, S.sale, S.atras + 1.4) || win(t, S.lena, S.moja), worry: win(t, S.fuss, S.moja + 1), happy: t > S.mojado, talk: hablaTP('lina', t), ...(la > 0 && la < 1 ? andarTP(t) : {}) }, lx, lz, { flip: !(la > 0 && la < 1), who: 'lina', after: () => posMark('lina', lx, 0, lz, 66) });
    /* Tito en pijama en su porche */ if (t > S.tito - .4) { const f = { wide: win(t, S.tito, S.mihorno + .6), sad: t > S.mihornoE, talk: hablaTP('tito', t) }; vecTP(put_, t, 'tito', f, P.tito.x, P.tito.z, { y: P.tito.y, flip: true, after: () => gorroDormirOC('tito', f, P.tito.x, P.tito.y, P.tito.z, { flip: true }) }); }
  }, fx0: () => { ORX.emit = ORX.emit.filter(f => !String(f).includes('255,214,140,.85')); }, fx: tt => {
    hombreLenaOC(t, Hm.x, Hm.z, Hm, 'fuego');
    if (Cer) { if (Cer.sube) { const q = PJ(0, -P.boca.y, P.boca.z); ctx.save(); ctx.beginPath(); ctx.rect(-SW, -2000, SW * 2, q[1] + 2000); ctx.clip(); octavoNocheOC(t, Cer.f, Cer.x, Cer.y - Cer.sube, Cer.z, { flip: Cer.flip, a: Cer.a }); ctx.restore(); }
      else octavoNocheOC(t, Cer.f, Cer.x, Cer.y, Cer.z, { flip: Cer.flip, a: Cer.a, k: Cer.k });
      if (Cer.corre) for (let i = 0; i < 8; i++) { const u = seg(t - i * .12, S.huye + .2, S.huye + 1.4); if (u <= 0) continue; const x = lerp(P.hom2.x, -200, u), z = lerp(P.hom2.z, 1000, u), p = PJ(x, -2, z), s = PS(z); brilloGE(p[0], p[1], 26 * s, '255,140,50', .5 * (1 - i / 8)); } }
    if (!R.dentro && (quema || win(t, S.moja, S.mojado + 3))) { const yaw = R.sale ? PJ(0, ORI.WL - 1, R.z)[1] : null; if (yaw !== null) { ctx.save(); ctx.beginPath(); ctx.rect(-SW, -2000, SW * 2, yaw + 2000); ctx.clip(); }
      llamaColaOC(rId, rF, R.x, R.y, R.z, t, quema ? { flip: R.flip, k: 1 } : { flip: R.flip, k: 0, humo: t < S.patada2 ? 1 : .6 }); if (yaw !== null) ctx.restore(); }
    /* el chapuzón: el agua que salta y el vapor de la cola */ if (t > chof - .05 && t < chof + 1.8) { chapoteoGE(t, chof, P.rio.x, ORI.WL - 2, P.rio.z, 1.4); vaporGE(t, chof, P.rio.x, ORI.WL - 10, P.rio.z, 80, 1, 2.2); }
    /* la patada mojada: vapor donde pega */ if (t > S.patada2 + .4) vaporGE(t, S.patada2 + .45, P.golpe2.x - 50, -110, P.golpe2.z + 10, 90, 1, 2.4);
    if (win(t, S.patada + .45, S.patada + .8)) chispaGolpe(t, S.patada + .5, P.golpe1.x + 20, 110, P.golpe1.z, '255,230,160');
    if (win(t, S.patada2 + .4, S.patada2 + .75)) chispaGolpe(t, S.patada2 + .45, P.golpe2.x - 50, 110, P.golpe2.z, '220,240,255');
  } });
  if (!enMapa) nieve(t, .32, { camx: CAM.x * PS(1000) * U * .2 });
  if (enMapa) mapaGotasOC(t, pulsoTP(t, S.mapa + .3, S.ultima - .1, .35, .35), seg(t, S.ultima - 3.2, S.ultima - 1.2));
  /* onomatopeyas */
  if (win(t, S.patada + .45, S.patada + 1.4)) onomaGO(t, S.patada + .5, '¡PAF!', .56, .3, '255,226,110');
  if (win(t, S.fuss, S.fuss + 1)) onomaGO(t, S.fuss + .05, '¡FUSS!', .5, .3, '255,150,70');
  if (win(t, chof - .05, chof + 1)) onomaGO(t, chof, '¡CHOF!', .48, .3, '170,220,255');
  if (win(t, S.patada2 + .4, S.patada2 + 1.4)) onomaGO(t, S.patada2 + .45, '¡PAF!', .46, .3, '200,236,255');
  if (win(t, S.patada2 + 1.0, S.patada2 + 2.0)) onomaGO(t, S.patada2 + 1.05, 'tsss', .36, .42, '220,236,250');
  postFx(t, { tone: [214, 222, 255], vig: .6 }); fadesGE(t, S, .8, .8); fadeTo('#000', Math.max(corteGE(t, S.mapa + .3, .25), corteGE(t, S.ultima - .1, .25)));
}
/* =====================================================================
   NOCHEBUENA · jueves 24, 23:50, la plaza nevada a oscuras. Las velas sin encender; la cerilla raspa en la estrella; el árbol prende;
   el Incendio se levanta. (La planta, la de la fase 1 del agente E: Rosa con el cubo junto a la fuente, Caudal con la puerta abierta…)
   ===================================================================== */
/* una manta sobre los hombros (pantalla, sobre el sprite): rayas de lana, el borde y los flecos */
function mantaHombrosOC(id, f, x, y, z, col, o = {}) { const C = coronaTP(id, f, x, y, z, o), c = C.cell, w = C.w + 2, x0 = Math.round(C.x - w * c / 2), y0 = Math.round(C.y + C.h * c * (o.alto ?? .42)), h = Math.round(C.h * (o.largo ?? .34));
  ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); for (let j = 0; j < h; j++) { const ins = j === 0 ? 1 : 0; ctx.fillStyle = cssc(j % 3 === 1 ? mixc(col, [255, 255, 255], .35) : j === h - 1 ? mixc(col, [0, 0, 0], .3) : col); ctx.fillRect(x0 + ins * c, y0 + j * c, (w - 2 * ins) * c, Math.ceil(c)); }
  ctx.fillStyle = cssc(mixc(col, [0, 0, 0], .35)); for (let i = 0; i < w; i += 2) ctx.fillRect(x0 + i * c, y0 + h * c, Math.ceil(c), Math.ceil(c)); ctx.restore(); T0(); }
const MANTAS_OC = [[170, 60, 60], [70, 110, 170], [200, 160, 70], [80, 140, 90], [150, 90, 160], [190, 110, 70], [110, 120, 130]];
/* el pueblo: [id, x, z, {y, flip, vela, manta, alto}] (vela: lleva su vela sin encender; manta: índice de color) */
const NOC_OC = { RO: [-330, 760], RA: [-60, 720], CA: [-560, 860], LO: [-1500, 70, 1250], PR: [180, 50, 790], SEV: [1050, 720], LI: [-640, 500], FE: [-520, 450], TI: [800, 650], PI: [470, 560], CL: [980, 500],
  PAT: [[590, 520], [700, 490], [640, 425]], CER: [30, 958, 1404],
  GENTE: [['teo', 300, 700, { vela: 1, manta: 1 }], ['valeria', 420, 780, { vela: 1, manta: 4 }], ['beige', -860, 700, {}], ['tarifa', -1100, 420, { manta: 2 }], ['tempano', -1360, 430, {}], ['botones', 1250, 620, {}],
    ['hortensia', 950, 870, { vela: 1, manta: 3 }], ['tetera', -1250, 660, { vela: 1, manta: 5 }], ['anselmo', 1300, 860, { vela: 1, manta: 6 }], ['clemencia', -1500, 820, { vela: 1, manta: 0 }], ['bruno', 640, 900, { vela: 1, manta: 2 }],
    ['duplex', -1020, 900, { manta: 1 }], ['secamanos', 1400, 700, {}], ['carmen', -900, 350, { vela: 1, manta: 3 }], ['mateo', 1350, 380, { vela: 1, manta: 0 }]] };
function sceneNochebuenaOC(t) { T_TP = t; SOL.on = 0; const S = OCNOC, N = NOC_OC, A = typeof ARBOL_OC !== 'undefined' ? ARBOL_OC : { x: 0, z: 1420, h: 900, r: 260 };
  /* el fuego: el árbol prende de arriba abajo; el Incendio se levanta; el pueblo retrocede */
  const fuego = sm(seg(t, S.prende + .2, S.levanta + .2)), sube = seg(t, S.levanta + .3, S.levanta + 2.6), hI = lerp(300, 800, sm(sube)), conIncendio = t > S.levanta + .3, arbolVis = t < S.levanta + 1.1, luz = Math.max(fuego, conIncendio ? 1 : 0);
  const atras = sm(seg(t, S.levanta + .8, S.cuidado)), raspa = S.rass + .35, encendida = t > raspa, Nn = lerp(.95, .88, luz);
  /* la cerilla en la estrella: llega trepando, raspa la cabeza contra la punta y se enciende */
  const cy = N.CER[1] - (1 - sm(seg(t, S.silencio + 1.2, S.rass - .4))) * 70, rasK = win(t, S.rass, raspa + .2) ? Math.sin(seg(t, S.rass, raspa + .2) * PI) : 0, cx = N.CER[0] - rasK * 12, crot = -rasK * .55;
  /* las cámaras */
  const wide = cEnc(0, 1000, .72, -330, 30, -200, -190), lola = cuTP('lola', N.LO[0], N.LO[2], .8, { y: N.LO[1], d: 340 }), pan = t2 => camKeys(t2, [[S.juntos, cEnc(-700, 620, 1.6, -60, 90, 120, -110)], [S.rosa, cEnc(700, 620, 1.6, -60, 90, 120, -110)]]),
    dos = cEnc(-195, 740, 2.4, -55, 110, 360, -90), tito = cuTP('tito', N.TI[0], N.TI[1], .95, { d: 260 }), pipa = cuTP('pipa', N.PI[0], N.PI[1], .95, { d: 250 }), pat = cEnc(640, 470, 4.0, -14, 110, 300, -40),
    fyl = cEnc(-580, 475, 2.6, -40, 90, 220, -80), lin = cuTP('linaI', N.LI[0], N.LI[1], 1.0, { d: 240 }), clv = cuTP('clavija', N.CL[0], N.CL[1], .85, { d: 300 }),
    grua = t2 => camKeys(t2, [[S.silencio, cEnc(0, A.z, .9, -260, 60, 300, -110)], [S.rass - .1, cEnc(0, A.z, 1.6, -880, 40, 700, -760)]]), est = cuTP('octavo', N.CER[0], N.CER[2], .85, { y: N.CER[1], d: 250 }),
    contra = cEnc(0, A.z, .72, -470, -170, 330, -30), alza = cEnc(0, A.z, 1.15, -380, -60, 330, -30), contra2 = cEnc(0, A.z, .58, -500, -170, 200, -30), reac = cEnc(-195, 730, 2.3, -55, 120, 330, -70), sev = cuTP('severino', N.SEV[0], N.SEV[1] - 30, .95, { d: 220 }),
    gen = cEnc(0, 1250, .56, -420, -40, -700, -190);
  let cam = planoTP(t, [[S.A, t2 => camKeys(t2, [[S.A, push(wide, .9)], [S.diez, wide]])], [S.diez, lola], [S.juntos, pan], [S.rosa, dos], [S.bufandas, tito], [S.mivela, pipa], [S.patitos, pat], [S.sipasa, fyl], [S.nada, push(fyl, 1.12)], [S.cinco, clv],
    [S.silencio, grua], [S.rass - .1, est], [S.feliz, t2 => camKeys(t2, [[S.feliz, est], [S.felizE, push(est, 1.12)]])], [S.prende, t2 => camKeys(t2, [[S.prende, push(contra, 1.08)], [S.levanta, contra]])],
    [S.levanta, t2 => camKeys(t2, [[S.levanta, alza], [S.levanta + .6, alza], [S.levanta + 1.9, push(alza, .86)]])], [S.levanta + 1.9, reac], [S.corran, sev], [S.cuidado, t2 => camKeys(t2, [[S.cuidado, push(gen, 1.06)], [S.END, gen]])]]);
  /* la cámara tiembla al prender y, mucho, al levantarse el gigante */
  const tiembla = win(t, S.prende, S.prende + .6) ? .5 * (1 - seg(t, S.prende, S.prende + .6)) : win(t, S.levanta, S.corran) ? .4 + .9 * Math.sin(seg(t, S.levanta, S.corran) * PI) : t > S.cuidado ? .25 * Math.exp(-(t - S.cuidado) * 2) : 0;
  if (tiembla > .01) { const q = Math.floor(t * 40); cam = { ...cam, tx: (cam.tx ?? 0) + (hsh(q, 1) - .5) * 22 * tiembla, ty: (cam.ty ?? 0) + (hsh(q, 2) - .5) * 16 * tiembla }; }
  camSet(cam); fill('#000');
  const hora = lerp(23 + 50 / 60, 23 + 55 / 60, seg(t, S.diez, S.cinco)) - t / 3600;
  plazaSinHorizonteTP(t, { ren: 1, hour: hora, snow: 1, night: Nn, lit: 0, kiosco: () => { const f = { phones: true, wide: t > S.prende, talk: hablaTP('lola', t) }; vecTP(ahoraNocheOC, t, 'lola', f, N.LO[0], N.LO[2], { y: N.LO[1], flip: true }); radioTP(t, N.LO[0] - 44, N.LO[1], N.LO[2] - 6, 1, 1); },
    items: (put_, tt) => {
    /* el árbol y la feria (del agente A) */ if (typeof arbolOC === 'function' && arbolVis) arbolOC(t, { put: put_, nieve: 1, fuego, quemado: 0 });
    if (typeof puestoOC === 'function') for (let i = 0; i < 4; i++) puestoOC(t, i, { put: put_, nieve: 1, vacio: 0 });
    if (conIncendio && typeof incendioOC === 'function') put_(A.z, () => incendioOC(t, A.x, A.z, { h: hI, k: clamp(sube * 3), arbol: 1, paso: 0, brazoL: [lerp(.6, -1.0, eio(sube)), lerp(.4, 1, sube)], brazoR: [lerp(.6, -1.1, eio(sube)), lerp(.4, 1, sube)], cara: { angry: true, wide: sube < .5 } }));
    /* la luz del fuego sobre la plaza (la del árbol y la del gigante, más ancha) */ if (luz > .01 && !conIncendio) put_(A.z + 2, () => { const c = PJ(A.x, -A.h * .55, A.z), s = PS(A.z), fl = .9 + .1 * Math.sin(t * 7) * Math.sin(t * 3.1); LGT(c[0], c[1], 1500 * s, '255,130,50', .16 * luz * fl); LGT(c[0], PJ(0, 0, A.z)[1], 1100 * s, '255,150,70', .14 * luz * fl); });
    /* la cerilla en la estrella, antes de encenderse (dentro del velo: un palito apagado) */ if (t > S.silencio + 1.2 && !encendida) put_(N.CER[2], () => vecTP(ahoraNocheOC, t, 'octavo', { llama: 0, ph: 0, wide: t > S.rass - .4 }, cx, N.CER[2], { y: cy, flip: false, shadow: false, rot: crot }));
    /* Rosa con el cubo, junto a la fuente helada */ { const [x, z] = N.RO, zz = z - atras * 120, f = { worry: t > S.cinco, wide: t > S.prende, ...(atras > 0 && atras < 1 ? andarTP(t) : {}) };
      vecTP(put_, t, 'rosa', f, x, zz, { flip: true, after: () => { mantaHombrosOC('rosa', f, x, 0, zz, MANTAS_OC[0], { flip: true, alto: .5, largo: .28 }); } }); if (typeof cuboOC === 'function') put_(zz - 3, () => cuboOC(x + 46, 0, zz - 3, 1.1, { lleno: 0 })); }
    /* Ramiro, con su bufanda */ { const [x, z] = N.RA, zz = z - atras * 100, f = ramTP(t, { scarf: true, wide: t > S.rass - .2, angry: t > S.corran, ...(atras > 0 && atras < 1 ? waddle(t, .12) : {}) }); vecTP(put_, t, 'ramiro', f, x, zz, { flip: false, after: () => { if (typeof vendaGE === 'function') vendaGE('ramiro', f, x, 0, zz, {}); placaTP(x - 4, 20, zz - 1, 1); } }); }
    /* Caudal con la puerta abierta (para lo que haya que guardar) */ vecTP(put_, t, 'caudal', { open: 1, wide: t > S.prende }, N.CA[0], N.CA[1] - atras * 60, { flip: true });
    /* Próspero en el pretil de la fuente */ vecTP(put_, t, 'prospero', { sash: true, wide: t > S.prende, sad: win(t, S.plaza, S.prende) }, N.PR[0], N.PR[2] - atras * 80, { y: N.PR[1] * (1 - atras), flip: false, after: () => { if (typeof velaManoOC === 'function') velaManoOC('prospero', { sash: true }, N.PR[0], N.PR[1] * (1 - atras), N.PR[2] - atras * 80, t, { lit: 0 }); } });
    /* Lina y Fermín, que tiembla */ { const z1 = N.LI[1] - atras * 90, f = { worry: win(t, S.sipasa, S.nadaE), happy: win(t, S.nada, S.cinco), wide: t > S.rass, talk: hablaTP('lina', t) }; vecTP(put_, t, 'linaI', f, N.LI[0], z1, { flip: true, after: () => { posMark('lina', N.LI[0], 0, z1, 66); if (typeof velaManoOC === 'function') velaManoOC('linaI', f, N.LI[0], 0, z1, t, { lit: 0, flip: true }); } }); }
    { const z1 = N.FE[1] - atras * 90, sh = t < S.prende ? Math.sin(t * 40) * 1.2 : 0, f = { worry: true, sweat: t > S.levanta, wide: t > S.rass }; vecTP(put_, t, 'fermin', f, N.FE[0] + sh, z1, { flip: false, after: () => mantaHombrosOC('fermin', f, N.FE[0] + sh, 0, z1, MANTAS_OC[2], { flip: false }) }); }
    /* Tito con las bufandas de sobra; Pipa con su vela apagada; los patitos */ { const z1 = N.TI[1] - atras * 100, f = { happy: win(t, S.bufandas, S.patitos), wide: t > S.rass }; vecTP(put_, t, 'tito', f, N.TI[0], z1, { flip: false, after: () => { const p = PJ(N.TI[0] + 26, -34, z1 - 1), s = PS(z1); for (let i = 0; i < 4; i++) { ctx.fillStyle = cssc(MANTAS_OC[(i + 2) % 7]); ctx.fillRect(p[0] - 3 * s, p[1] + i * 5 * s, 22 * s, 4.4 * s); } } }); }
    { const z1 = N.PI[1] - atras * 110, f = { sad: win(t, S.mivela, S.cinco), wide: t > S.rass, talk: hablaTP('pipa', t) }; vecTP(put_, t, 'pipa', f, N.PI[0], z1, { flip: false, after: () => { mantaHombrosOC('pipa', f, N.PI[0], 0, z1, MANTAS_OC[4], { flip: false }); if (typeof velaManoOC === 'function') velaManoOC('pipa', f, N.PI[0], 0, z1, t, { lit: 0 }); } }); }
    N.PAT.forEach(([x, z], i) => { const z1 = z - atras * 120, f = { blink: blinkAt(t, i + 4), wide: t > S.rass, happy: win(t, S.patitos, S.sipasa) }; actor(put_, 'patitoKF', f, x, Math.max(0, Math.sin(t * 6 + i)) * (win(t, S.patitos, S.sipasa) ? 4 : 0), z1, { flip: i % 2 === 0, after: () => { if (typeof velaManoOC === 'function') velaManoOC('patitoKF', f, x, 0, z1, t, { lit: 0, k: .7 }); } }); });
    /* Doña Clavija oye las líneas */ vecTP(put_, t, 'clavija', { talk: hablaTP('clavija', t), wide: t > S.rass }, N.CL[0], N.CL[1], { flip: true });
    /* Severino da fe */ vecTP(put_, t, 'severino', { card: true, wide: t > S.prende, talk: hablaTP('severino', t) }, N.SEV[0], N.SEV[1] - atras * 40, { flip: true });
    /* el resto del pueblo, con mantas y velas */ N.GENTE.forEach(([id, x, z, o], i) => { const z1 = z - atras * (90 + (i % 3) * 40), f = { blink: blinkAt(t, i), wide: t > S.prende, sad: win(t, S.juntos, S.rosa) && i % 2 === 0, ...(atras > 0 && atras < 1 && i % 2 ? andarTP(t + i * .1) : {}) };
      vecTP(put_, t, id, f, x, z1, { flip: x > 0, after: () => { if (o.manta !== undefined) mantaHombrosOC(id, f, x, 0, z1, MANTAS_OC[o.manta], { flip: x > 0 }); if (o.vela && typeof velaManoOC === 'function') velaManoOC(id, f, x, 0, z1, t, { lit: 0, flip: x > 0 }); } }); });
  } });
  /* después del velo: la cerilla encendida en la estrella, el raspado, la llamarada al levantarse, el reflejo del fuego en la nieve */
  if (encendida && t < S.levanta + .9) { const f = { llama: sm(seg(t, raspa, raspa + .5)), wide: t < raspa + .8, angry: t > S.felizE, talk: hablaTP('octavo', t), happy: win(t, S.feliz, S.felizE) }; octavoNocheOC(t, f, cx, cy, N.CER[2], { flip: false, rot: crot }); }
  if (typeof rasparOC === 'function') rasparOC(t, raspa - .05, N.CER[0] - 20, -(N.CER[1] + 28), N.CER[2] - 2, { dir: -PI * .8, k: 1.2 });
  if (luz > .01) { const c = toPx(PJ(A.x, 0, A.z)), e = toPx(PJ(A.x + 2200, 0, A.z)), d = toPx(PJ(A.x, 0, 300)), rx = Math.abs(e[0] - c[0]), ry = Math.max(20, Math.abs(d[1] - c[1])), fl = .9 + .1 * Math.sin(t * 6.3);
    ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalCompositeOperation = 'screen'; ctx.translate(c[0], c[1]); ctx.scale(1, ry / rx); const g = ctx.createRadialGradient(0, 0, 0, 0, 0, rx); g.addColorStop(0, `rgba(255,150,70,${(.12 * luz * fl).toFixed(3)})`); g.addColorStop(.5, `rgba(255,120,50,${(.04 * luz * fl).toFixed(3)})`); g.addColorStop(1, 'rgba(255,110,40,0)'); ctx.fillStyle = g; ctx.fillRect(-rx, 0, rx * 2, rx); ctx.restore();
    /* el cielo enrojecido por encima del árbol */ ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalCompositeOperation = 'screen'; const top = toPx(PJ(0, -A.h - 600, A.z))[1], gg = ctx.createLinearGradient(0, Math.max(0, top), 0, c[1]); gg.addColorStop(0, 'rgba(120,40,20,0)'); gg.addColorStop(.6, `rgba(150,60,30,${(.08 * luz).toFixed(3)})`); gg.addColorStop(1, 'rgba(150,60,30,0)'); ctx.fillStyle = gg; ctx.fillRect(0, 0, W, c[1]); ctx.restore(); T0(); }
  if (win(t, S.levanta + .9, S.levanta + 1.6)) { const u = seg(t, S.levanta + .9, S.levanta + 1.6); fadeTo('rgb(255,210,140)', .42 * Math.exp(-u * 5) * (1 - Math.exp(-u * 40))); }
  nieve(t, .3 + luz * .2, { camx: CAM.x * PS(1000) * U * .2, col: luz > .2 ? '255,226,200' : '250,252,255' });
  if (win(t, S.rass + .2, S.rass + 1.3)) onomaGO(t, S.rass + .3, '¡RASS!', .62, .3, '255,200,110');
  if (win(t, S.prende + .1, S.prende + 1.1)) onomaGO(t, S.prende + .15, '¡FUUUSH!', .5, .28, '255,150,60');
  postFx(t, { tone: lerp(0, 1, luz) > .5 ? [255, 222, 200] : [214, 222, 255], vig: .6 }); fadesGE(t, S, .8, 0);
}
/* =====================================================================
   LA TAPA · lunes 21, la cocina fría de Brasa y Bruma. La sartén del primer día, el recuerdo de la llamarada, el triángulo de harina.
   (Teo y Valeria donde los dejó «El frío» del agente C: delante del pase, con sus mantas.)
   ===================================================================== */
LOAD_MO.push(['Sacando la sartén del primer día…', () => { if (typeof RCX !== 'undefined' && !RCX.steel && typeof recetasPaint === 'function') recetasPaint(); }]);
/* el vaho: bocanadas blancas que salen de la boca (más al hablar) */
function vahoOC(id, f, x, y, z, t, o = {}) { const C = coronaTP(id, f, x, y, z, o), c = C.cell, sd = o.flip ? 1 : -1, mx = C.x + sd * C.w * c * (o.bx ?? .32), my = C.y + C.h * c * (o.by ?? .34), per = o.habla ? .9 : 2.6, k = o.k ?? 1;
  ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); for (let i = 0; i < 3; i++) { const a = ((t + (o.seed ?? 0) + i * per / 3) % per) / per; if (a > .75) continue; const u = a / .75, r = (1.6 + u * 5) * c, px = mx + sd * u * 9 * c, py = my - u * 6 * c, g = ctx.createRadialGradient(px, py, 0, px, py, r);
    g.addColorStop(0, `rgba(236,242,252,${(.55 * k * Math.sin(u * PI)).toFixed(3)})`); g.addColorStop(1, 'rgba(236,242,252,0)'); ctx.fillStyle = g; ctx.fillRect(px - r, py - r, 2 * r, 2 * r); } ctx.restore(); T0(); }
/* la sartén de hierro en la mano (pantalla): el mango hacia la mano, la sartén hacia fuera; o.alza la levanta */
function sartenManoOC(id, f, x, y, z, o = {}) { const C = coronaTP(id, f, x, y, z, o), c = C.cell, sd = o.flip ? 1 : -1, hx = C.x + sd * C.w * c * .46, hy = C.y + C.h * c * (.6 - (o.alza ?? 0) * .25), sc = PS(z) * U, R = 14 * sc;
  ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.fillStyle = 'rgb(28,28,30)'; ctx.fillRect(Math.round(sd > 0 ? hx : hx - 14 * sc), Math.round(hy - 1.6 * sc), Math.round(14 * sc), Math.round(3.2 * sc));
  const cx = hx + sd * (14 * sc + R); ctx.beginPath(); ctx.ellipse(cx, hy, R, R * .42, 0, 0, TAU); ctx.fillStyle = 'rgb(34,34,38)'; ctx.fill(); ctx.strokeStyle = 'rgb(84,84,92)'; ctx.lineWidth = Math.max(1, 1.2 * sc); ctx.stroke();
  ctx.beginPath(); ctx.ellipse(cx, hy - R * .1, R * .78, R * .3, 0, 0, TAU); ctx.fillStyle = 'rgb(20,20,22)'; ctx.fill(); ctx.fillStyle = 'rgb(70,40,26)'; ctx.beginPath(); ctx.ellipse(cx + 3 * sc, hy - R * .08, R * .3, R * .12, 0, 0, TAU); ctx.fill();
  ctx.fillStyle = 'rgb(28,28,30)'; ctx.fillRect(Math.round(cx - R), Math.round(hy), Math.round(2 * R), Math.round(4 * sc)); ctx.restore(); T0(); }
/* inserto: el recuerdo de la llamarada (la sartén del primer episodio) y la tapa de Rosa; u 0…1 dentro del recuerdo */
function recuerdoSartenOC(t, a, u) { if (a < .01) return; const tapa = sm(clamp((u - .45) / .2)), puesta = u > .65, tt = puesta ? RC.flip + 2 : RC.ign - .35 + u * 2.4;
  ctx.save(); T0(); ctx.globalAlpha = a; if (typeof insertPan === 'function' && typeof RCX !== 'undefined' && RCX.steel) insertPan(tt); else { ctx.fillStyle = '#141416'; ctx.fillRect(-SW / 2, -500, SW, 1000); }
  /* la tapa de hierro que baja y la manga de Rosa que la sujeta */ const ly = lerp(-760, PAN.y - 40, tapa) + (puesta ? Math.sin(Math.max(0, u - .65) * 40) * 6 * Math.exp(-(u - .65) * 12) : 0), lx = PAN.x - 20;
  if (tapa > 0) { const sk = ctx.createLinearGradient(0, ly - 200, 0, ly + 60); sk.addColorStop(0, 'rgb(76,76,84)'); sk.addColorStop(1, 'rgb(26,26,30)'); ctx.fillStyle = sk; ctx.beginPath(); ctx.ellipse(lx, ly, PAN.rx * 1.04, PAN.ry * .62, 0, PI, TAU); ctx.fill(); ctx.fillStyle = 'rgb(20,20,24)'; ctx.fillRect(lx - PAN.rx * 1.04, ly - 6, PAN.rx * 2.08, 22);
    ctx.fillStyle = 'rgba(255,255,255,.18)'; ctx.beginPath(); ctx.ellipse(lx - 160, ly - 120, 160, 30, -.15, 0, TAU); ctx.fill(); ctx.fillStyle = 'rgb(40,40,46)'; ctx.fillRect(lx - 40, ly - PAN.ry * .62 - 40, 80, 46);
    /* la manga blanca de cocinera y la mano */ ctx.fillStyle = 'rgb(244,240,232)'; ctx.beginPath(); ctx.moveTo(SW / 2 + 40, ly - 520); ctx.lineTo(SW / 2 + 40, ly - 330); ctx.lineTo(lx + 50, ly - PAN.ry * .62 - 10); ctx.lineTo(lx + 20, ly - PAN.ry * .62 - 90); ctx.closePath(); ctx.fill(); ctx.strokeStyle = 'rgba(160,150,140,.6)'; ctx.lineWidth = 4; ctx.stroke();
    ctx.fillStyle = 'rgb(206,160,110)'; ctx.beginPath(); ctx.ellipse(lx + 20, ly - PAN.ry * .62 - 46, 48, 34, -.4, 0, TAU); ctx.fill(); }
  if (puesta) { const v = u - .65; for (let i = 0; i < 9; i++) { const ph = (v * 1.6 + i / 9) % 1, x = lx + (i % 2 ? 1 : -1) * (PAN.rx * (.8 + hsh(i, 3) * .3)) + Math.sin(ph * 6 + i) * 20, y = ly - ph * 380, r = 30 + ph * 120, g = ctx.createRadialGradient(x, y, 0, x, y, r); g.addColorStop(0, `rgba(210,206,214,${(.45 * Math.sin(ph * PI) * clamp(1 - v * 1.5)).toFixed(3)})`); g.addColorStop(1, 'rgba(210,206,214,0)'); ctx.fillStyle = g; ctx.fillRect(x - r, y - r, 2 * r, 2 * r); } }
  ctx.restore();
  /* es un recuerdo: el papel viejo por encima y un borde que se difumina */ ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = a; ctx.globalCompositeOperation = 'multiply'; ctx.fillStyle = 'rgb(255,226,190)'; ctx.fillRect(0, 0, W, H); ctx.globalCompositeOperation = 'source-over';
  const g = ctx.createRadialGradient(W / 2, H / 2, H * .3, W / 2, H / 2, H * .9); g.addColorStop(0, 'rgba(250,240,220,0)'); g.addColorStop(1, 'rgba(250,240,220,.75)'); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H); ctx.restore(); T0(); }
/* inserto cenital: el triángulo de harina en la encimera de acero; u el dedo que lo dibuja, w las palabras, q el lado del aire que se borra */
function trianguloHarinaOC(t, a, u, w, q = 0) { if (a < .01) return; const k = insK(); ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = a;
  const g = ctx.createLinearGradient(0, 0, W, H); g.addColorStop(0, 'rgb(66,70,80)'); g.addColorStop(.5, 'rgb(104,108,118)'); g.addColorStop(1, 'rgb(58,62,72)'); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
  for (let i = 0; i < 60; i++) { ctx.fillStyle = `rgba(255,255,255,${(.03 + hsh(i, 2) * .05).toFixed(3)})`; ctx.fillRect(0, hsh(i, 1) * H, W, (1 + hsh(i, 3) * 3) * k); }
  /* la harina esparcida */ for (let i = 0; i < 260; i++) { const x = W / 2 + (hsh(i, 11) - .5) * W * .8, y = H / 2 + (hsh(i, 12) - .5) * H * .8, r = (1 + hsh(i, 13) * 3) * k; ctx.fillStyle = `rgba(250,248,240,${(.25 + hsh(i, 14) * .4).toFixed(3)})`; ctx.fillRect(x, y, r, r); }
  const cx = W / 2, cy = H * .56, R = H * .22, V = [[cx, cy - R], [cx - R * .95, cy + R * .62], [cx + R * .95, cy + R * .62]], lados = [[0, 1], [1, 2], [2, 0]];
  /* los tres lados, dibujados con el dedo (el surco oscuro y los bordes de harina); el del aire (2→0) se borra con q */
  lados.forEach(([i0, i1], j) => { const e = clamp(u * 3 - j); if (e <= 0) return; const A = V[i0], B = V[i1], ex = lerp(A[0], B[0], e), ey = lerp(A[1], B[1], e), borra = j === 2 ? q : 0;
    ctx.lineCap = 'round'; ctx.strokeStyle = 'rgba(250,248,240,.95)'; ctx.lineWidth = 34 * k; ctx.beginPath(); ctx.moveTo(A[0], A[1]); ctx.lineTo(ex, ey); ctx.stroke(); ctx.strokeStyle = 'rgba(90,94,104,.95)'; ctx.lineWidth = 12 * k; ctx.beginPath(); ctx.moveTo(A[0], A[1]); ctx.lineTo(ex, ey); ctx.stroke();
    if (borra > 0) { const m0 = .5 - borra * .5, m1 = .5 + borra * .5; ctx.strokeStyle = 'rgb(84,88,98)'; ctx.lineWidth = 54 * k; ctx.beginPath(); ctx.moveTo(lerp(A[0], B[0], m0), lerp(A[1], B[1], m0)); ctx.lineTo(lerp(A[0], B[0], m1), lerp(A[1], B[1], m1)); ctx.stroke(); } });
  /* el dedo de Teo, que va trazando */ if (u > 0 && u < 1) { const j = Math.min(2, Math.floor(u * 3)), e = u * 3 - j, A = V[lados[j][0]], B = V[lados[j][1]], fx = lerp(A[0], B[0], e), fy = lerp(A[1], B[1], e); ctx.fillStyle = 'rgb(214,140,80)'; ctx.beginPath(); ctx.ellipse(fx + 10 * k, fy - 60 * k, 26 * k, 70 * k, .3, 0, TAU); ctx.fill(); ctx.fillStyle = 'rgb(240,236,226)'; ctx.fillRect(fx + 20 * k, fy - 260 * k, 70 * k, 170 * k); }
  /* las palabras escritas a mano en la harina */ const P = [['CALOR', V[0][0] + 190 * k, V[0][1] + 10 * k], ['LO QUE QUEMA', V[1][0] - 40 * k, V[1][1] + 70 * k], ['AIRE', V[2][0] + 20 * k, V[2][1] + 70 * k]];
  P.forEach(([txt, x, y], i) => { const e = clamp(w * 3 - i); if (e <= 0) return; ctx.save(); ctx.globalAlpha = a * e * (i === 2 ? 1 - q * .7 : 1); ctx.font = `700 ${84 * k}px "Caveat", cursive`; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillStyle = 'rgba(30,32,40,.9)'; ctx.fillText(txt, x + 3 * k, y + 3 * k); ctx.fillStyle = 'rgb(252,250,244)'; ctx.fillText(txt, x, y); ctx.restore(); });
  /* en el centro, una llamita dibujada con el dedo (que se apaga cuando se rompe el triángulo) */ if (w > .9) { const fl = 1 - q; ctx.strokeStyle = `rgba(250,248,240,${(.9 * fl + .2).toFixed(3)})`; ctx.lineWidth = 10 * k; ctx.beginPath(); ctx.moveTo(cx, cy + R * .3); ctx.quadraticCurveTo(cx - 60 * k, cy + R * .1, cx, cy - R * .25 * (.4 + .6 * fl)); ctx.quadraticCurveTo(cx + 60 * k, cy + R * .1, cx, cy + R * .3); ctx.stroke(); }
  ctx.restore(); T0(); }
const TEO_OC = { teo: [-130, 395], val: [130, 395], ram: [380, 380], lina: [510, 410], rosa: [615, 860], puerta: [615, 880] };
function sceneTapaOC(t) { T_TP = t; SOL.on = 0; const S = OCTEO, P = TEO_OC;
  /* Ramiro y Lina entran por la puerta batiente y bajan hasta el pase; Rosa aparece en la puerta */
  const en = seg(t, S.entran + .3, S.quien - .1), e1 = sm(clamp(en * 1.8)), e2 = sm(clamp(en * 1.8 - .8)), rx = e2 > 0 ? lerp(P.puerta[0] - 30, P.ram[0], e2) : P.puerta[0] - 30, rz = lerp(P.puerta[1], P.ram[1], e1), lx2 = e2 > 0 ? lerp(P.puerta[0] + 10, P.lina[0], e2) : P.puerta[0] + 10, lz2 = lerp(P.puerta[1] + 30, P.lina[1], e1);
  const anda = en > 0 && en < 1, rosa = t > S.tapa - .4, alza = sm(seg(t, S.sarten + .2, S.sarten + 1.2)), enRec = win(t, S.recuerdo, S.aire - .05), enTri = win(t, S.triangulo, S.tres - .05) || win(t, S.calor, S.cuac - .1);
  const wide = cEnc(170, 395, 1.55, -60, 110, -160, -120), lin = cuTP('linaI', P.lina[0], P.lina[1], .9, { d: 240, dx: 20 }), val = cuTP('valeria', P.val[0], P.val[1], 1.05, { d: 190 }), teo = cuTP('teo', P.teo[0], P.teo[1], 1.1, { d: 210, dx: -30 }),
    teoS = cEnc(-60, 395, 3.0, -50, 120, 150, -70), ros = cuTP('rosa', P.rosa[0], P.rosa[1], 1.05, { d: 300 }), ram = cuTP('ramiro', P.ram[0], P.ram[1], 1.0, { d: 230, dx: -30 }), tres = cEnc(190, 395, 1.5, -60, 110, -60, -110);
  camSet(planoTP(t, [[S.A, t2 => camKeys(t2, [[S.A, push(wide, .94)], [S.quien - .3, wide]])], [S.quien, lin], [S.cocinero, val], [S.sarten, teoS], [S.primer, teo], [S.tapa, t2 => camKeys(t2, [[S.tapa, teo], [S.recuerdo, push(teo, 1.08)]])], [S.aire, ros], [S.tres, teo],
    [S.cuac, ram], [S.miedo, ros], [S.bueno, teo], [S.buenoE - .2, t2 => camKeys(t2, [[S.buenoE - .2, tres], [S.END, push(tres, .96)]])]]));
  fill('#8090a0');
  const door = t2 => { let a = 0; for (const t0 of [S.entran + .2, S.tapa - .6]) { const d = t2 - t0; if (d > 0 && d < 3) a += 1.2 * Math.exp(-d * 1.6) * Math.sin(d * 5.5); } return Math.max(0, a); };
  drawCocina(t, { burner: () => 0, door, power: () => ({ fire: 0, hood: 0, s1: .6, s2: .5, p0: 0, p1: 0, p2: 0 }), clock: () => [10, 20 + (t - S.A) * .4], items: put_ => {
    const fT = { sad: t < S.sarten, happy: win(t, S.primer, S.tapaE) || t > S.bueno, wide: win(t, S.recuerdo, S.aireE), talk: hablaTP('teo', t), blink: blinkAt(t, 2) }, fV = { worry: t < S.cocinero, happy: win(t, S.cocinero, S.tres) || t > S.bueno, talk: hablaTP('valeria', t) };
    const manta = (id, f, x, z, col, flip) => { if (typeof mantaEchadaOC === 'function') { put_(z - .2, () => mantaEchadaOC(id, f, x, 0, z, { at: .44, to: .97, w: 1.45, col, flip })); return () => mantaEchadaOC(id, f, x, 0, z, { at: .88, to: .97, w: 1.2, col, flip }); } return () => mantaHombrosOC(id, f, x, 0, z, col, { flip }); };
    const mT = manta('teo', fT, P.teo[0], P.teo[1], [150, 60, 56], false), mV = manta('valeria', fV, P.val[0], P.val[1], [60, 96, 140], true);
    vecTP(put_, t, 'teo', fT, P.teo[0], P.teo[1], { flip: true, after: () => { mT(); if (t > S.sarten + .2) sartenManoOC('teo', fT, P.teo[0], 0, P.teo[1], { flip: true, alza }); vahoOC('teo', fT, P.teo[0], 0, P.teo[1], t, { flip: true, habla: fT.talk, seed: 1 }); } });
    vecTP(put_, t, 'valeria', fV, P.val[0], P.val[1], { flip: false, after: () => { mV(); vahoOC('valeria', fV, P.val[0], 0, P.val[1], t, { flip: false, habla: fV.talk, seed: 2 }); } });
    if (en > 0) { const fR = ramTP(t, { scarf: true, wide: win(t, S.recuerdo, S.aireE), ...(anda ? waddle(t, .12) : {}) }); vecTP(put_, t, 'ramiro', fR, rx, rz, { flip: false, after: () => { placaTP(rx - 4, 20, rz - 1, 1); vahoOC('ramiro', fR, rx, 0, rz, t, { flip: false, seed: 3, k: .8 }); } });
      const fL = { happy: win(t, S.cocinero, S.sarten), wide: win(t, S.sarten, S.primerE), talk: hablaTP('lina', t), ...(anda ? andarTP(t) : {}) }; vecTP(put_, t, 'linaI', fL, lx2, lz2, { flip: false, after: () => { posMark('lina', lx2, 0, lz2, 66); vahoOC('linaI', fL, lx2, 0, lz2, t, { flip: false, habla: fL.talk, seed: 4 }); } }); }
    if (rosa) { const fR = { happy: t > S.bueno, tired: win(t, S.aire, S.miedo), talk: hablaTP('rosa', t), blink: blinkAt(t, 5) }; vecTP(put_, t, 'rosa', fR, P.rosa[0], P.rosa[1], { flip: false, after: () => vahoOC('rosa', fR, P.rosa[0], 0, P.rosa[1], t, { flip: false, habla: fR.talk, seed: 5 }) }); }
  } });
  tint('150,176,230', .3);
  if (enRec) recuerdoSartenOC(t, pulsoTP(t, S.recuerdo, S.aire - .05, .25, .3), seg(t, S.recuerdo, S.aire - .05));
  if (enTri) trianguloHarinaOC(t, win(t, S.triangulo, S.tres) ? pulsoTP(t, S.triangulo, S.tres - .05, .25, .2) : pulsoTP(t, S.calor, S.cuac - .1, .2, .25), seg(t, S.triangulo, S.tres - .2), t < S.calor ? 0 : seg(t, S.calor + .3, S.calorE - .2), seg(t, S.quita + .4, S.quita + 1.4));
  postFx(t, { tone: [220, 232, 255], vig: .5 }); fadesGE(t, S, .8, .8); fadeTo('#000', Math.max(corteGE(t, S.recuerdo, .2), corteGE(t, S.aire - .05, .2)) * .8);
}
/* =====================================================================
   EL PLAN · miércoles 23, el cuartel de A.G.U.A. El corcho con el triángulo; cada uno, su lado; «Nada. Nada. Nada.»; el cubo de Rosa.
   (La planta, la de la guardia de «Las goteras son eternas», VIG_GE: el corcho en (60, 680), Clavija en su rincón.)
   ===================================================================== */
/* el corcho del triángulo, de pie en su caballete: o.tri 0…1 (el triángulo rojo), o.plaza 0…1 (el plano de la plaza con el árbol y la feria),
   o.cartas 0…3 (las tarjetas de cada lado: Témpano, Beige y Caudal), o.cubo 0…1 (la del pato mojado) */
function corchoTrianguloOC(t, x, z, o = {}) { if (z - CAM.z < 30) return; const w = 300, h = 190, y0 = -270, y1 = y0 + h, s = PS(z);
  for (const dx of [-w / 2 + 30, w / 2 - 30]) { cil3([x + dx, 0, z + 12], [x + dx, y0 + 10, z + 2], 3, [110, 76, 48]); cil3([x + dx, 0, z - 30], [x + dx, y1 - 40, z + 2], 2.4, [96, 66, 42]); }
  box3({ x0: x - w / 2 - 8, x1: x + w / 2 + 8, y0: y0 - 8, y1: y1 + 8, z0: z, z1: z + 6 }, { front: [120, 82, 50], top: [140, 98, 62], left: [96, 64, 40], right: [96, 64, 40] });
  const P = poly3([[x - w / 2, y0, z - .5], [x + w / 2, y0, z - .5], [x + w / 2, y1, z - .5], [x - w / 2, y1, z - .5]]); if (!P) return; ctx.fillStyle = 'rgb(176,126,76)'; ctx.fill(P);
  ctx.save(); ctx.clip(P); for (let i = 0; i < 160; i++) { const p = PJ(x - w / 2 + hsh(i, 61) * w, y0 + hsh(i, 62) * h, z - .6); ctx.fillStyle = `rgba(${hsh(i, 63) < .5 ? '120,80,40' : '210,170,120'},.35)`; ctx.fillRect(p[0], p[1], 1.6 * s, 1.6 * s); } ctx.restore();
  const Q = (u, v) => PJ(x - w / 2 + u * w, y0 + v * h, z - 1);
  const papel = (u0, v0, u1, v1, col = [238, 234, 222], rot = 0) => { const a = Q(u0, v0), b = Q(u1, v1); ctx.save(); ctx.translate((a[0] + b[0]) / 2, (a[1] + b[1]) / 2); ctx.rotate(rot); ctx.fillStyle = 'rgba(0,0,0,.25)'; ctx.fillRect(-(b[0] - a[0]) / 2 + 1.5 * s, -(b[1] - a[1]) / 2 + 2 * s, b[0] - a[0], b[1] - a[1]); ctx.fillStyle = cssc(col); ctx.fillRect(-(b[0] - a[0]) / 2, -(b[1] - a[1]) / 2, b[0] - a[0], b[1] - a[1]); ctx.restore(); };
  const tinta = (txt, u, v, px, col = 'rgb(30,30,40)', a = 1) => { if (a < .02) return; const p = Q(u, v); ctx.save(); ctx.globalAlpha *= a; ctx.fillStyle = col; ctx.font = `700 ${Math.max(3, px * s)}px "Caveat", cursive`; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText(txt, p[0], p[1]); ctx.restore(); };
  const chin = (u, v, col) => { const c = Q(u, v); ctx.fillStyle = col; ctx.beginPath(); ctx.arc(c[0], c[1], 3.2 * s, 0, TAU); ctx.fill(); ctx.fillStyle = 'rgba(255,255,255,.6)'; ctx.fillRect(c[0] - 1.2 * s, c[1] - 1.6 * s, 1.1 * s, 1.1 * s); };
  /* el papel grande del triángulo, en el centro */ papel(.3, .05, .7, .95, [244, 240, 228]); chin(.5, .08, 'rgb(220,40,40)');
  const tri = clamp(o.tri ?? 1), V = [[.5, .2], [.36, .78], [.64, .78]]; ctx.strokeStyle = 'rgb(200,36,40)'; ctx.lineWidth = Math.max(1, 3 * s); ctx.lineCap = 'round';
  for (let j = 0; j < 3; j++) { const e = clamp(tri * 3 - j); if (e <= 0) continue; const A = Q(...V[j]), B = Q(...V[(j + 1) % 3]); ctx.beginPath(); ctx.moveTo(A[0], A[1]); ctx.lineTo(lerp(A[0], B[0], e), lerp(A[1], B[1], e)); ctx.stroke(); }
  tinta('CALOR', .5, .14, 16, 'rgb(30,30,40)', clamp(tri * 3)); tinta('LO QUE QUEMA', .38, .87, 12, 'rgb(30,30,40)', clamp(tri * 3 - 1)); tinta('AIRE', .64, .87, 14, 'rgb(30,30,40)', clamp(tri * 3 - 2));
  /* la llamita dibujada en el medio */ if (tri > .9) { const c = Q(.5, .56), r = 9 * s; ctx.fillStyle = 'rgb(240,120,40)'; ctx.beginPath(); ctx.moveTo(c[0], c[1] - r * 1.6); ctx.quadraticCurveTo(c[0] + r, c[1], c[0], c[1] + r * .6); ctx.quadraticCurveTo(c[0] - r, c[1], c[0], c[1] - r * 1.6); ctx.fill(); }
  /* el plano de la plaza: la fuente, el árbol y los cuatro puestos de la feria, rodeados */ const pz = clamp(o.plaza ?? 0); if (pz > .01) { ctx.save(); ctx.globalAlpha *= pz; papel(.04, .08, .27, .5, [222, 230, 206], -.03); chin(.15, .1, 'rgb(220,40,40)');
    { const c = Q(.155, .33), r = 6 * s; ctx.strokeStyle = 'rgba(70,110,160,.9)'; ctx.lineWidth = Math.max(1, 1.4 * s); ctx.beginPath(); ctx.arc(c[0], c[1], r, 0, TAU); ctx.stroke(); }
    { const c = Q(.155, .2), r = 9 * s; ctx.fillStyle = 'rgb(50,110,60)'; ctx.beginPath(); ctx.moveTo(c[0], c[1] - r * 1.4); ctx.lineTo(c[0] + r, c[1] + r * .6); ctx.lineTo(c[0] - r, c[1] + r * .6); ctx.closePath(); ctx.fill(); }
    for (const [u, v] of [[.08, .3], [.23, .3], [.25, .42], [.06, .42]]) { const c = Q(u, v); ctx.fillStyle = 'rgb(200,60,50)'; ctx.fillRect(c[0] - 4 * s, c[1] - 2.5 * s, 8 * s, 5 * s); }
    const c = Q(.155, .25); ctx.strokeStyle = 'rgb(210,30,40)'; ctx.lineWidth = Math.max(1, 2 * s); ctx.beginPath(); ctx.ellipse(c[0], c[1], 30 * s, 26 * s * clamp(pz * 2), 0, 0, TAU); ctx.stroke(); tinta('NOCHEBUENA', .155, .46, 9, 'rgb(210,30,40)'); ctx.restore(); }
  /* las tarjetas de cada lado (con su dueño) y la del pato mojado */ const nc = o.cartas ?? 0;
  [['TÉMPANO', 'el estanque', .6, .7, .1, [214, 236, 250]], ['BEIGE', 'a la bóveda', .02, .56, .66, [250, 236, 200]], ['CAUDAL', 'custodia', .74, .56, .66, [230, 226, 210]], ['ROSA', 'el pato, mojado', .74, .78, .9, [250, 220, 230]]].forEach(([q, w2, u, v0, v1, col], i) => {
    const e = clamp((i < 3 ? nc : (o.cubo ?? 0) * 4) - i); if (e <= 0) return; ctx.save(); ctx.globalAlpha *= e; const uu = i === 0 ? .72 : u; papel(uu, i === 0 ? .06 : v0, uu + .24, i === 0 ? .26 : v1, col, (hsh(i, 9) - .5) * .08); chin(uu + .12, i === 0 ? .08 : v0 + .03, 'rgb(40,120,220)');
    tinta(q, uu + .12, (i === 0 ? .12 : v0 + .09), 12); tinta(w2, uu + .12, (i === 0 ? .2 : v0 + .19), 10, 'rgb(60,60,80)'); ctx.restore(); }); }
const PLA_OC = { corcho: { x: 60, z: 680 }, lina: [-180, 600], bei: [370, 600], cau: [-560, 600], tem: [560, 600], bar: [180, 450], rosa: [-330, 450], ram: [-60, 450], clv: [-470, 820], cubo: [-255, 445] };
function scenePlanOC(t) { T_TP = t; SOL.on = 1; const S = OCPLA, P = PLA_OC;
  const tri = seg(t, S.corcho + .3, S.calor + 1.8), pz = seg(t, S.plaza + .4, S.plaza + 1.6), cartas = seg(t, S.helado, S.helado + .8) + seg(t, S.beige + .8, S.beige + 1.6) + seg(t, S.custodia, S.custodia + .6), cubo = seg(t, S.cubo + 1.2, S.cubo + 2.2);
  const wide = cEnc(-20, 700, .8, -130, 80, -150, -170), cor = cEnc(P.corcho.x, P.corcho.z, 4.2, -175, 20, 580, -175), lin = cuTP('linaI', P.lina[0], P.lina[1], 1.0, { d: 230 }), bei = cuTP('beige', P.bei[0], P.bei[1], .85, { d: 280, dx: 40 }),
    cau = cuTP('caudal', P.cau[0], P.cau[1], 1.15, { d: 260 }), tem = cuTP('tempano', P.tem[0], P.tem[1], .8, { d: 300 }), bar = cuTP('secamanos', P.bar[0], P.bar[1], .9, { d: 240 }), barT = cuTP('secamanos', P.bar[0], P.bar[1], 1.2, { d: 220 }),
    ros = cuTP('rosa', P.rosa[0], P.rosa[1], .9, { d: 240, dx: -40 }), clv = cuTP('clavija', P.clv[0], P.clv[1], .95, { d: 190 }), beiN = cuTP('beige', P.bei[0], P.bei[1], 1.15, { d: 250, dx: 30 }), temN = cuTP('tempano', P.tem[0], P.tem[1], 1.05, { d: 260 }), cauN = cuTP('caudal', P.cau[0], P.cau[1], 1.1, { d: 260 });
  const cam = planoTP(t, [[S.A, t2 => camKeys(t2, [[S.A, push(wide, .94)], [S.corcho, wide]])], [S.corcho, t2 => camKeys(t2, [[S.corcho, cor], [S.calor, push(cor, 1.06)]])], [S.calor, cor], [S.plaza, lin], [S.beige, bei], [S.custodia, cau], [S.helado, tem], [S.galleta, temN],
    [S.yo, bar], [S.nada, beiN], [S.nada2, temN], [S.nada3, cauN], [S.vale, barT], [S.cubo, ros], [S.cubo + 1.2, cor], [S.cuboE - .3, ros], [S.pongo, clv], [S.pongoE, t2 => camKeys(t2, [[S.pongoE, wide], [S.END, push(wide, 1.05)]])]]);
  camSet(cam); fill('#000');
  drawCuartelAP(t, { night: 0, lamps: .9, placa: true, lab: { noJar: true }, screen: () => (g, w, h) => { g.fillStyle = 'rgb(16,54,60)'; g.fillRect(0, 0, w, h); g.fillStyle = 'rgb(240,236,222)'; g.fillRect(w * .2, h * .22, w * .6, h * .52); g.fillStyle = 'rgb(220,60,110)'; g.font = `700 ${h * .26}px "Caveat", cursive`; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('A.L.M.A.', w / 2, h * .48); }, items: (put_, tt) => {
    mesaRosa(t, 0, 0);
    put_(P.corcho.z + 6, () => corchoTrianguloOC(t, P.corcho.x, P.corcho.z, { tri, plaza: pz, cartas, cubo }));
    const fL = { talk: hablaTP('lina', t), happy: win(t, S.cubo, S.END) }; vecTP(put_, t, 'linaI', fL, P.lina[0], P.lina[1], { flip: true, after: () => posMark('lina', P.lina[0], 0, P.lina[1], 66) });
    vecTP(put_, t, 'beige', { talk: hablaTP('beige', t), happy: win(t, S.beige, S.custodia) }, P.bei[0], P.bei[1], { flip: false });
    vecTP(put_, t, 'caudal', { talk: hablaTP('caudal', t), open: win(t, S.custodia, S.helado) ? 1 : 0 }, P.cau[0], P.cau[1], { flip: true });
    vecTP(put_, t, 'tempano', { talk: hablaTP('tempano', t) }, P.tem[0], P.tem[1], { flip: false, after: () => termometroGE(P.tem[0] - 30, -60, P.tem[1] - 2, .25, 1) });
    vecTP(put_, t, 'secamanos', { happy: win(t, S.yo, S.nada), sad: t > S.nada3, wide: win(t, S.nada, S.vale), talk: hablaTP('secamanos', t) }, P.bar[0], P.bar[1], { flip: false });
    const fR = { happy: t > S.cubo + .4, talk: hablaTP('rosa', t), blink: blinkAt(t, 5) }; vecTP(put_, t, 'rosa', fR, P.rosa[0], P.rosa[1], { flip: true });
    if (typeof cuboOC === 'function') put_(P.cubo[1] - 2, () => { const al = sm(seg(t, S.cubo + .3, S.cubo + 1.0)) * (1 - sm(seg(t, S.cuboE, S.cuboE + .8))); cuboOC(P.cubo[0] - al * 26, -al * 40, P.cubo[1] - 2, 1, { lleno: 1 }); });
    const fRa = ramTP(t, { happy: win(t, S.cubo + 1.5, S.pongo) }); vecTP(put_, t, 'ramiro', fRa, P.ram[0], P.ram[1], { flip: false, after: () => { vendaGE('ramiro', fRa, P.ram[0], 0, P.ram[1], {}); placaTP(P.ram[0] - 4, 20, P.ram[1] - 1, 1.2); } });
    vecTP(put_, t, 'clavija', { talk: hablaTP('clavija', t), happy: t > S.pongo }, P.clv[0], P.clv[1], { flip: false });
  } });
  postFx(t, { tone: [220, 246, 240], vig: .5 }); fadesGE(t, S, .8, .8);
  /* los tres «Nada» van en tres cortes secos */ fadeTo('#000', Math.max(corteGE(t, S.nada, .08), corteGE(t, S.nada2, .08), corteGE(t, S.nada3, .08), corteGE(t, S.vale, .08)) * .5);
}
/* =====================================================================
   LA VÍSPERA · 23:30, la orilla del estanque helado. Ramiro y Rosa en un banco, con el aliento blanco; la venda; empieza a nevar.
   ===================================================================== */
/* un banco de la orilla (de frente a la cámara): el respaldo va detrás de quien se sienta y el asiento, delante, le tapa las patas */
function bancoOrillaOC(x, z, parte) { if (z - CAM.z < 20) return; const w = 150;
  if (parte === 'atras') { for (const dx of [-w / 2 + 12, w / 2 - 12]) box3({ x0: x + dx - 3, x1: x + dx + 3, y0: -90, y1: 0, z0: z + 18, z1: z + 24 }, { front: [30, 30, 34], left: [22, 22, 26], right: [22, 22, 26] });
    for (let k = 0; k < 2; k++) box3({ x0: x - w / 2, x1: x + w / 2, y0: -76 + k * 13, y1: -69 + k * 13, z0: z + 14, z1: z + 18 }, { front: [128, 86, 56], top: [236, 242, 250] });
    const p = PJ(x, -76, z + 13), s = PS(z); ctx.fillStyle = 'rgba(246,250,255,.95)'; ctx.beginPath(); ctx.ellipse(p[0], p[1], w / 2 * s, 4 * s, 0, PI, TAU); ctx.fill();
    box3({ x0: x - w / 2, x1: x + w / 2, y0: -44, y1: -40, z0: z - 12, z1: z + 14 }, { front: [128, 86, 56], top: [150, 104, 70] }); return; }
  box3({ x0: x - w / 2, x1: x + w / 2, y0: -44, y1: -30, z0: z - 18, z1: z - 12 }, { front: [128, 86, 56], top: [150, 104, 70] });
  for (const dx of [-w / 2 + 12, w / 2 - 12]) box3({ x0: x + dx - 3, x1: x + dx + 3, y0: -36, y1: 0, z0: z - 16, z1: z - 10 }, { front: [30, 30, 34], left: [22, 22, 26], right: [22, 22, 26] }); }
const VIS_OC = { banco: [420, 560], rosa: [362, 34, 562], ram: [486, 34, 562] };
function sceneVisperaOC(t) { T_TP = t; SOL.on = 0; const S = OCVIS, V = VIS_OC, [bx, bz] = V.banco, nieva = seg(t, S.nieva - .4, S.END);
  const wide = cEnc(300, 900, .75, -120, 60, -500, -230), dos = cEnc(424, 566, 3.6, -70, 110, 250, -90), dosC = cEnc(424, 566, 4.4, -70, 110, 300, -80), ros = cuTP('rosa', V.rosa[0], V.rosa[2], .95, { y: V.rosa[1], d: 230, dx: -10 }), ram = cuTP('ramiro', V.ram[0], V.ram[2], 1.0, { y: V.ram[1], d: 210, dx: 10 }),
    ala = cEnc(470, 566, 6.2, -66, 90, 360, -70), lejos = cEnc(300, 1100, .55, -120, 40, -900, -420);
  camSet(planoTP(t, [[S.A, t2 => camKeys(t2, [[S.A, push(wide, .9)], [S.siete - .2, wide]])], [S.siete, dos], [S.agua, ram], [S.lina, ros], [S.bueno, dos], [S.ala, ala], [S.manana, ros], [S.ventana, t2 => camKeys(t2, [[S.ventana, ros], [S.ventanaE, push(ros, 1.06)]])], [S.sehacer, ram], [S.yalose, dosC],
    [S.nieva, t2 => camKeys(t2, [[S.nieva, dosC], [S.nieva + .4, dosC], [S.END, lejos]])]]));
  fill('#000');
  drawEstanque(t, { night: 1, snow: lerp(.12, .9, nieva), items: (put_, tt) => {
    put_(bz + 18, () => bancoOrillaOC(bx, bz, 'atras')); put_(bz - 20, () => bancoOrillaOC(bx, bz, 'delante'));
    const mira = win(t, S.ala, S.manana + .6), fR = { sad: win(t, S.siete, S.agua) || mira, happy: win(t, S.bueno - .4, S.ala) || t > S.yalose, tired: win(t, S.lina, S.bueno), talk: hablaTP('rosa', t), blink: mira ? false : blinkAt(t, 5) };
    vecTP(put_, t, 'rosa', fR, V.rosa[0], V.rosa[2], { y: V.rosa[1], flip: true, shadow: false, after: () => { mantaHombrosOC('rosa', fR, V.rosa[0], V.rosa[1], V.rosa[2], [170, 60, 70], { flip: true, alto: .5, largo: .26 }); vahoOC('rosa', fR, V.rosa[0], V.rosa[1], V.rosa[2], t, { flip: true, habla: fR.talk, seed: 1 }); } });
    const fRa = ramTP(t, { scarf: true, happy: t > S.yalose + .4, sad: win(t, S.manana, S.sehacer) }); vecTP(put_, t, 'ramiro', fRa, V.ram[0], V.ram[2], { y: V.ram[1], flip: false, shadow: false, after: () => { vendaGE('ramiro', fRa, V.ram[0], V.ram[1], V.ram[2], {}); vahoOC('ramiro', fRa, V.ram[0], V.ram[1], V.ram[2], t, { flip: false, habla: fRa.quack, seed: 2, k: .8 }); } });
  }, fx: tt => { /* el corazoncito pequeño cuando ella le mira la venda */ if (win(t, S.ala + .5, S.manana)) corazonesTP(t, (V.rosa[0] + V.ram[0]) / 2, -(V.rosa[1] + 110), V.ram[2] - 4, S.ala + .5, .6); } });
  postFx(t, { tone: [206, 218, 255], vig: .62 }); fadesGE(t, S, .8, 1.2);
}
