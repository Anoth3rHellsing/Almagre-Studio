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
  vecTP(ahoraNocheOC, t, 'octavo', ff, x, z, { y, flip: o.flip, shadow: o.shadow ?? y < 4, a: o.a, k: o.k });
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
    rio = cEnc(1900, 1100, 1.0, -40, 150, -100, -300), moja = cEnc(1990, 1330, 2.6, -40, 90, 920, -100), pat2 = cEnc(1830, 1100, 2.1, -130, 60, 640, -110), cae = cEnc(1780, 1120, 2.0, -80, 100, 600, -140),
    huye = t2 => camKeys(t2, [[S.huye, cEnc(1640, 1100, 1.5, -60, 90, 420, -120)], [S.huye + 1.6, cEnc(500, 1050, 1.5, -60, 90, 380, -120)]]), puente = cEnc(-1770, 1600, 1.5, -80, 60, 1000, -150), puenteC = cuTP('octavo', P.puente.x, P.puente.z, .75, { y: -oriBridgeY(P.puente.z), d: 280 }),
    casa = cEnc(600, 1000, 2.1, -170, 50, 480, -190), tito = cuTP('tito', P.tito.x, P.tito.z, .85, { y: P.tito.y, d: 300 }), fin = cuTP('ramiro', P.Rf.x, P.Rf.z, 1.05, { d: 230 });
  let cam = planoTP(t, [[S.A, t2 => camKeys(t2, [[S.A, push(wide, .93)], [S.mapa + .3, wide]])], [S.ultima, dos], [S.horno, horno], [S.tibio, ram], [S.sale, boca], [S.atras, ram], [S.atras + 1.4, linC], [S.sabes, cer], [S.diez, ram], [S.unavez, cer], [S.celda, par], [S.noapago, cerA],
    [S.pisa, pisa], [S.lena, t2 => camKeys(t2, [[S.lena, push(sube, .8)], [S.lena + 2.2, sube]])], [S.patada, pelea], [S.fuss, cola], [S.cuacG, ram], [S.mojese, linC], [S.rio, rio], [S.moja, moja], [S.patada2, pat2], [S.deshace, cae], [S.huye, huye], [S.nochebuena, puente], [S.nochebuena + 1.4, puenteC],
    [S.tito, casa], [S.mihorno, tito], [S.mojado, t2 => camKeys(t2, [[S.mojado, fin], [S.END, push(fin, 1.08)]])]]);
  /* las sacudidas: el pisotón, el hombre que se levanta, las dos patadas, el chapuzón */
  const sac = Math.max(t > S.pisa + .6 ? Math.exp(-(t - S.pisa - .6) * 6) * .5 : 0, win(t, S.lena + .4, S.lena + 2.4) ? .35 + .25 * Math.sin(t * 3) : 0, t > S.patada + .5 ? Math.exp(-(t - S.patada - .5) * 6) : 0, t > chof ? Math.exp(-(t - chof) * 6) * .7 : 0, t > S.patada2 + .45 ? Math.exp(-(t - S.patada2 - .45) * 6) : 0);
  if (sac > .01) cam = { ...cam, x: cam.x + Math.sin(t * 61) * 10 * sac / cam.zoom, y: cam.y + Math.cos(t * 53) * 7 * sac / cam.zoom };
  camSet(cam); fill('#000');
  const enMapa = win(t, S.mapa + .3, S.ultima - .1), fK = { spy: true, quack: hablaTP('ramiro', t), blink: blinkAt(t, 1), wide: win(t, S.sale, S.atras) || quema, angry: win(t, S.patada - .4, S.fuss) || win(t, S.moja + 1, S.deshace), wet: moj, p: R.p || 'stand' };
  const rId = R.p ? 'ramiroKF' : 'ramiro', rF = R.p ? fK : ramTP(t, { wide: fK.wide, angry: fK.angry, ...(R.anda ? waddle(t, .12) : {}) });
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
