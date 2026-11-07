/* =====================================================================
   VIVE Y DEJA ARDER · EL PRINCIPIO (agente C): el prólogo (Dos grados más), los títulos, el sobre N.º 8, el bando,
   la bóveda de Don Caudal y el frío (el montaje de la semana sin fuego).
   Las cosas nuevas del contrato (arbolOC, velaOC, velaManoOC, cajaCerillasOC, ordenOC, pisadasFuegoOC, columnaVaporOC…) son del
   agente A: aquí solo se llaman, y cada llamada va protegida con typeof por si su módulo todavía no está.
   Ayudas propias (sufijo OC): caraHieloOC (el plano desde dentro, a través del hielo), llamaPantallaOC (una llama en pantalla),
   escotillaOC (la escotilla del cuartel en el hielo), agujeroOC (el agujero que humea), gotaHieloOC (la gota quemada tumbada en el hielo),
   catreOC, mantaEchadaOC (una manta sobre los hombros), bufandaCuelloOC (bufanda de lana al cuello), chimeneasOC (las chimeneas de la plaza).
   ===================================================================== */
LOAD_MO.push(['Helando el estanque del parque…', () => { if (!EQX.snow) estanquePaint(); }], ['Nevando sobre la plaza…', () => plazaNievePaint()], ['Tejiendo bufandas en la Ribera…', () => { if (!ORX.grass) oriPaint(); }]);
const fadesOC = (t, S, fi = .8, fo = .6) => fadesGE(t, S, fi, fo);
const corteOC = (t, c, d = .22) => corteGE(t, c, d);
const llamarOC = (fn, ...a) => (typeof globalThis[fn] === 'function' ? globalThis[fn](...a) : undefined);   /* una función del contrato, si ya existe */
/* ---------- ayudas ---------- */
/* una llama en pantalla (píxeles): lenguas aditivas como las de fuegoGE, con la base en (x, y) */
function llamaPantallaOC(t, x, y, w, h, k = 1, seed = 0) { if (k < .01) return; ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalCompositeOperation = 'lighter'; const n = 7;
  for (let i = 0; i < n; i++) { const u = (i + .5) / n, bx = x + (u - .5) * w, fl = .72 + .28 * Math.sin(t * 11 + i * 1.7 + seed) + .14 * Math.sin(t * 23 + i * 2.3 + seed * 2), hh = h * k * (.45 + .55 * hsh(i, seed + 3)) * fl * (1 - Math.abs(u - .5) * .9), ww = w / n * 2.4, sw = Math.sin(t * 6.5 + i * 1.3 + seed) * ww * .55;
    const g = ctx.createLinearGradient(0, y, 0, y - hh); g.addColorStop(0, `rgba(255,96,24,${(.6 * k).toFixed(3)})`); g.addColorStop(.3, `rgba(255,150,40,${(.5 * k).toFixed(3)})`); g.addColorStop(.7, `rgba(255,214,110,${(.24 * k).toFixed(3)})`); g.addColorStop(1, 'rgba(255,240,190,0)');
    ctx.fillStyle = g; ctx.beginPath(); ctx.moveTo(bx - ww / 2, y); ctx.quadraticCurveTo(bx - ww * .65 + sw, y - hh * .5, bx + sw * 1.5, y - hh); ctx.quadraticCurveTo(bx + ww * .65 + sw, y - hh * .5, bx + ww / 2, y); ctx.fill(); }
  const g = ctx.createRadialGradient(x, y - h * .12 * k, 0, x, y - h * .12 * k, w * .6); g.addColorStop(0, `rgba(255,236,180,${(.4 * k).toFixed(3)})`); g.addColorStop(1, 'rgba(255,180,80,0)'); ctx.fillStyle = g; ctx.fillRect(x - w * .6, y - w * .7, w * 1.2, w * 1.2);
  ctx.restore(); }
/* la gota quemada tumbada en el hielo (o en la nieve): la forma de la gota en planta, con su halo de hollín (mundo: x, z; r en cm) */
function gotaHieloOC(x, z, r = 22, k = 1, o = {}) { if (k < .01 || z - CAM.z < 20) return; const y = o.y ?? -.6, rot = o.rot ?? 0, c = Math.cos(rot), s_ = Math.sin(rot);
  const P = q => { const pts = []; for (let i = 0; i <= 24; i++) { const a = i / 24 * TAU, rr = r * q * (a < PI ? 1 : 1 + .9 * Math.sin(a - PI) ** 3), dx = Math.cos(a) * rr * .9, dz = Math.sin(a) * rr; pts.push([x + dx * c - dz * s_, y, z + dx * s_ + dz * c]); } return poly3(pts); };
  const halo = P(2.1); if (halo) { ctx.fillStyle = `rgba(30,20,16,${(.35 * k).toFixed(3)})`; ctx.fill(halo); }
  const a = P(1.05); if (a) { ctx.fillStyle = `rgba(10,6,6,${(.92 * k).toFixed(3)})`; ctx.fill(a); } const b = P(.78); if (b) { ctx.fillStyle = `rgba(44,32,30,${(.85 * k).toFixed(3)})`; ctx.fill(b); }
  if ((o.ember ?? 0) > .02 && a) { ctx.strokeStyle = `rgba(255,130,40,${(o.ember * k).toFixed(3)})`; ctx.lineWidth = Math.max(1, 1.6 * PS(z)); ctx.stroke(a); } }
/* ---------- PRÓLOGO: el cuartel de guardia, la gota negra, el hielo naranja, la cara en el hielo y el agujero ---------- */
const PRO_OC = { ...VIG_GE, hatch: [-330, 1000], hole: [80, 1150, 130], ram: { x: 60, z: 470 }, fuera: { x: -150, z: 1080 } };
/* la escotilla del cuartel en el hielo: aro de latón y tapa con bisagra (op 0…1 abierta) */
function escotillaOC(t, x, z, op = 0) { if (z - CAM.z < 20) return; const R = 34, ring = (rr, y) => Array.from({ length: 28 }, (_, i) => { const a = i / 28 * TAU; return [x + Math.cos(a) * rr, y, z + Math.sin(a) * rr * .9]; });
  { const P = poly3(ring(R + 26, -.4)); if (P) { ctx.fillStyle = 'rgba(236,244,252,.9)'; ctx.fill(P); } }
  { const P = poly3(ring(R + 8, -1.2)); if (P) { ctx.fillStyle = cssc(CQ_LATON); ctx.fill(P); ctx.strokeStyle = cssc(shc(CQ_LATON, -.4)); ctx.lineWidth = Math.max(1, 2 * PS(z)); ctx.stroke(P); } }
  { const P = poly3(ring(R, -1.4)); if (P) { ctx.fillStyle = op > .02 ? 'rgb(16,24,30)' : 'rgb(96,104,110)'; ctx.fill(P); if (op > .02) { const c = PJ(x, -2, z); LGT(c[0], c[1], 120 * PS(z), '120,200,190', .35 * op); } } }
  /* la tapa: gira sobre la bisagra del fondo */ const ang = op * 1.75, hz = z + R * .9, lid = Array.from({ length: 20 }, (_, i) => { const a = i / 20 * TAU, lx = Math.cos(a) * R, lz = Math.sin(a) * R * .9 - R * .9; return [x + lx, -1.6 - Math.sin(ang) * (-lz), hz + lz * Math.cos(ang)]; });
  const L = poly3(lid); if (L) { ctx.fillStyle = 'rgb(130,138,144)'; ctx.fill(L); ctx.strokeStyle = cssc(shc(CQ_LATON, -.2)); ctx.lineWidth = Math.max(1, 3 * PS(z)); ctx.stroke(L); }
  const c = PJ(x, -1.6 - Math.sin(ang) * R * .9, hz - R * .9 * Math.cos(ang)), s = PS(z); ctx.strokeStyle = cssc(CQ_LATON); ctx.lineWidth = Math.max(1, 3 * s); ctx.beginPath(); ctx.ellipse(c[0], c[1], 14 * s, 5 * s * (1 - op * .6), 0, 0, TAU); ctx.stroke(); }
/* el agujero en el hielo: agua negra con el borde roto y blando, trozos flotando; la gota quemada en el borde */
function agujeroOC(t, x, z, R, k = 1) { if (z - CAM.z < 20) return; const edge = (q, y) => Array.from({ length: 30 }, (_, i) => { const a = i / 30 * TAU, rr = R * q * (.86 + .22 * hsh(i, 71) + .06 * Math.sin(a * 5)); return [x + Math.cos(a) * rr, y, z + Math.sin(a) * rr * .8]; });
  { const P = poly3(edge(1.28, -.5)); if (P) { ctx.fillStyle = 'rgba(176,200,222,.75)'; ctx.fill(P); } }
  { const P = poly3(edge(1.0, -.7)); if (P) { ctx.fillStyle = 'rgb(10,22,34)'; ctx.fill(P); ctx.save(); ctx.clip(P);
    /* el reflejo de la luna, que tiembla */ for (let i = 0; i < 6; i++) { const p = PJ(x + 30 + Math.sin(t * 1.6 + i) * 6, -.8, z + R * .3 - i * 12), s = PS(z); ctx.fillStyle = `rgba(220,232,250,${(.35 - i * .05).toFixed(3)})`; ctx.fillRect(p[0] - (14 - i * 2) * s, p[1], (28 - i * 4) * s, 1.4 * s); }
    /* el agua todavía se mueve */ const s = PS(z); for (let j = 0; j < 3; j++) { const u = ((t * .4 + j / 3) % 1), c = PJ(x, -.8, z); ctx.strokeStyle = `rgba(150,180,210,${(.35 * (1 - u)).toFixed(3)})`; ctx.lineWidth = Math.max(.6, 1.2 * s); ctx.beginPath(); ctx.ellipse(c[0], c[1], R * u * s, R * .8 * u * s * .3, 0, 0, TAU); ctx.stroke(); }
    ctx.restore(); ctx.strokeStyle = 'rgba(240,248,255,.85)'; ctx.lineWidth = Math.max(1, 3 * PS(z)); ctx.stroke(P); } }
  /* trozos de hielo flotando */ for (let i = 0; i < 6; i++) { const a = hsh(i, 73) * TAU, rr = R * (.35 + hsh(i, 74) * .45), cx = x + Math.cos(a) * rr + Math.sin(t * .5 + i) * 3, cz = z + Math.sin(a) * rr * .8, w = 10 + hsh(i, 75) * 14, P = poly3([[cx - w, -1.2, cz - w * .5], [cx + w * .8, -1.2, cz - w * .7], [cx + w, -1.2, cz + w * .4], [cx - w * .6, -1.2, cz + w * .6]]); if (P) { ctx.fillStyle = 'rgba(220,234,246,.9)'; ctx.fill(P); } } }
/* el plano desde dentro, mirando arriba a través del hielo: la cara del Octavo en el fuego, las grietas, el hielo que cede (pantalla) */
function caraHieloOC(t, S) { const k = insK(), a = t - S.cara, ca = t - S.cae, rompe = ca > 0 ? clamp(ca / .45) : 0, crk = sm(seg(t, S.grieta, S.grieta + 1.4)) + seg(t, S.agua, S.cae) * .4, fu = sm(seg(t, S.cara - .2, S.cara + 1.4)) * (1 - sm(clamp(ca / .6))), cx = W * .5 + Math.sin(t * .7) * 8 * k, cy = H * .4, zo = 1 + a * .012;
  ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0);
  /* el agua del estanque (de noche, azul) y la panza del hielo encima, lechosa */ { const g = ctx.createLinearGradient(0, 0, 0, H); g.addColorStop(0, 'rgb(96,136,170)'); g.addColorStop(.55, 'rgb(34,66,98)'); g.addColorStop(1, 'rgb(10,24,40)'); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H); }
  ctx.globalCompositeOperation = 'screen'; for (let i = 0; i < 26; i++) { const x = hsh(i, 1) * W, y = hsh(i, 2) * H * .7, rx = (120 + hsh(i, 3) * 300) * k, g = ctx.createRadialGradient(x, y, 0, x, y, rx); g.addColorStop(0, `rgba(200,224,244,${(.12 + hsh(i, 4) * .12).toFixed(3)})`); g.addColorStop(1, 'rgba(200,224,244,0)'); ctx.fillStyle = g; ctx.fillRect(x - rx, y - rx, rx * 2, rx * 2); }
  /* el fuego al otro lado: manchas naranjas borrosas que respiran */
  if (fu > .01) { for (let i = 0; i < 7; i++) { const r = (180 + i * 70) * k * zo * (1 + .06 * Math.sin(t * 7 + i)), g = ctx.createRadialGradient(cx + Math.sin(t * 3 + i) * 10 * k, cy - i * 6 * k, 0, cx, cy, r); g.addColorStop(0, `rgba(255,${200 - i * 14},${90 - i * 8},${(.4 * fu / (1 + i * .5)).toFixed(3)})`); g.addColorStop(1, 'rgba(255,120,40,0)'); ctx.fillStyle = g; ctx.fillRect(cx - r, cy - r, r * 2, r * 2); }
    /* el corazón blanco, borroso por el hielo */ { const r = 150 * k * zo, g = ctx.createRadialGradient(cx, cy - 20 * k, 0, cx, cy - 20 * k, r); g.addColorStop(0, `rgba(255,244,210,${(.55 * fu).toFixed(3)})`); g.addColorStop(1, 'rgba(255,200,120,0)'); ctx.fillStyle = g; ctx.fillRect(cx - r, cy - 20 * k - r, 2 * r, 2 * r); } }
  ctx.globalCompositeOperation = 'source-over';
  /* la cara: el sprite del Octavo, grande, en franjas que ondulan (el hielo lo deforma) */
  if (fu > .01 && ELENCO.octavo) { const f = { ph: Math.floor(t * 10) % 4, llama: 1, blink: a < .7 || blinkAt(t, 8), wide: t > S.grieta, angry: win(t, S.parati, S.grieta), talk: hablaTP('octavo', t) }, c = elencoCanvas('octavo', f), cell = Math.max(2, Math.round(H * .95 * zo / c.height)), w = c.width * cell, h = c.height * cell, x0 = Math.round(cx - w / 2), y0 = Math.round(cy - h * .27);
    ctx.imageSmoothingEnabled = false; for (let j = 0; j < c.height; j++) { const al = clamp((.6 - j / c.height) / .16); if (al < .02) continue; const dx = Math.sin(j * .45 + t * 2.6) * cell * .5 + Math.sin(j * .13 - t * 1.1) * cell * .9; ctx.globalAlpha = .9 * fu * al; ctx.drawImage(c, 0, j, c.width, 1, x0 + dx, y0 + j * cell, w, cell); } ctx.globalAlpha = 1; }
  /* la escarcha del hielo por encima de todo: vetas blancas y burbujas atrapadas */
  ctx.globalCompositeOperation = 'screen'; ctx.strokeStyle = 'rgba(230,242,255,.16)'; ctx.lineWidth = 3 * k; for (let i = 0; i < 18; i++) { const y = hsh(i, 21) * H * .8, x = hsh(i, 22) * W; ctx.beginPath(); ctx.moveTo(x - 300 * k, y); ctx.quadraticCurveTo(x, y + (hsh(i, 23) - .5) * 80 * k, x + 300 * k, y + (hsh(i, 24) - .5) * 60 * k); ctx.stroke(); }
  for (let i = 0; i < 60; i++) { const x = hsh(i, 31) * W, y = hsh(i, 32) * H * .85, r = (2 + hsh(i, 33) * 6) * k; ctx.strokeStyle = 'rgba(236,246,255,.35)'; ctx.lineWidth = 1.2 * k; ctx.beginPath(); ctx.arc(x, y, r, 0, TAU); ctx.stroke(); }
  ctx.globalCompositeOperation = 'source-over';
  /* las grietas: salen del centro y se ramifican */
  if (crk > .01) { ctx.lineCap = 'round'; for (let i = 0; i < 16; i++) { let x = cx + (hsh(i, 41) - .5) * 60 * k, y = cy + (hsh(i, 42) - .5) * 40 * k, an = hsh(i, 43) * TAU; const L = (90 + hsh(i, 44) * 160) * k * Math.min(1.6, crk), segs = 6; ctx.beginPath(); ctx.moveTo(x, y);
      for (let j = 0; j < segs; j++) { an += (hsh(i * 9 + j, 45) - .5) * .9; x += Math.cos(an) * L / segs * (1 + j * .2); y += Math.sin(an) * L / segs * (1 + j * .2); ctx.lineTo(x, y); }
      ctx.strokeStyle = 'rgba(20,40,60,.6)'; ctx.lineWidth = 6 * k; ctx.stroke(); ctx.strokeStyle = 'rgba(250,254,255,.95)'; ctx.lineWidth = 2.4 * k; ctx.stroke(); } }
  /* el hielo cede: un destello, los trozos que caen hacia la cámara, la cascada blanca y el vapor */
  if (ca > 0) { for (let i = 0; i < 22; i++) { const an = hsh(i, 51) * TAU, d = (40 + hsh(i, 52) * 260) * k, v = ca * (1 + hsh(i, 53)), sc = 1 + v * 2.2, x = cx + Math.cos(an) * d * (1 + v * 1.6), y = cy + Math.sin(an) * d * .7 * (1 + v * 1.6) + v * v * 300 * k, r = (30 + hsh(i, 54) * 50) * k * sc;
      ctx.save(); ctx.translate(x, y); ctx.rotate(an + v * (hsh(i, 55) - .5) * 4); ctx.fillStyle = `rgba(214,232,246,${(.85 * clamp(1 - ca / 1.2)).toFixed(3)})`; ctx.beginPath(); ctx.moveTo(-r, -r * .3); ctx.lineTo(r * .4, -r * .6); ctx.lineTo(r, r * .2); ctx.lineTo(-r * .3, r * .5); ctx.closePath(); ctx.fill(); ctx.restore(); }
    /* la cascada: el agua de encima entra por el hueco */ const cw = 260 * k * rompe; if (cw > 1) { const g = ctx.createLinearGradient(cx - cw * 1.4, 0, cx + cw * 1.4, 0); g.addColorStop(0, 'rgba(236,246,252,0)'); g.addColorStop(.3, `rgba(236,246,252,${(.7 * rompe).toFixed(3)})`); g.addColorStop(.5, `rgba(250,252,255,${(.9 * rompe).toFixed(3)})`); g.addColorStop(.7, `rgba(236,246,252,${(.7 * rompe).toFixed(3)})`); g.addColorStop(1, 'rgba(236,246,252,0)'); ctx.fillStyle = g; ctx.fillRect(cx - cw * 1.4, 0, cw * 2.8, H); } ctx.strokeStyle = 'rgba(255,255,255,.9)'; ctx.lineWidth = 4 * k; for (let i = 0; i < 16; i++) { const x = cx + (hsh(i, 61) - .5) * cw * 2.2, y = ((t * 1400 * k + hsh(i, 62) * H) % (H * 1.2)) - H * .1; ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x + 6 * k, y + 120 * k); ctx.stroke(); }
    /* el vapor que lo tapa todo */ for (let i = 0; i < 14; i++) { const u = clamp(ca / 1.1), x = cx + (hsh(i, 63) - .5) * W * u * 1.2, y = cy + (hsh(i, 64) - .5) * H * .6 * u, r = (160 + hsh(i, 65) * 260) * k * (.4 + u), g = ctx.createRadialGradient(x, y, 0, x, y, r); g.addColorStop(0, `rgba(240,244,248,${(.7 * Math.sin(u * PI * .9 + .2)).toFixed(3)})`); g.addColorStop(1, 'rgba(240,244,248,0)'); ctx.fillStyle = g; ctx.fillRect(x - r, y - r, r * 2, r * 2); }
    ctx.fillStyle = `rgba(255,255,255,${(clamp(1 - ca / .25) * .9).toFixed(3)})`; ctx.fillRect(0, 0, W, H); }
  /* el agua por encima: la luz que baja tiembla */ { const g = ctx.createLinearGradient(0, 0, 0, H); g.addColorStop(0, 'rgba(10,30,50,0)'); g.addColorStop(1, 'rgba(6,16,30,.55)'); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H); }
  ctx.restore(); T0(); }
function scenePrologoOC(t) { T_TP = t; const S = OCPRO, V = PRO_OC;
  /* --- el plano desde dentro, a través del hielo --- */
  const enCara = win(t, S.cara, S.agua) || win(t, S.cae, S.cae + 1.1);
  if (enCara) { fill('#000'); caraHieloOC(t, S); if (t > S.cae - .05 && t < S.cae + 1.0) onomaGO(t, S.cae, '¡TSSSSS!', .5, .3, '236,244,255'); fadeTo('#000', Math.max(corteOC(t, S.cara), corteOC(t, S.cae, .12)) * .9); return; }
  /* --- fuera: el estanque helado de noche, la escotilla, el agujero y el rastro --- */
  if (t >= S.subeR) { SOL.on = 0; const H_ = V.hatch, O = V.hole, sale = sm(seg(t, S.subeR + .3, S.subeR + 1.5)), anda = seg(t, S.agujero - .3, S.agujero + 1.6), rx = lerp(H_[0] + 40, V.fuera.x, sm(anda)), rz = lerp(H_[1] - 20, V.fuera.z, sm(anda)), op = sm(seg(t, S.subeR, S.subeR + .6));
    const esc = cEnc(H_[0] + 20, H_[1], 4.2, -30, 60, 400, -240), agu = cEnc(-30, 1110, 2.1, -30, 80, 300, -300), ras = cEnc(260, 1700, .7, -20, 120, -200, -760);
    camSet(planoTP(t, [[S.subeR, esc], [S.agujero, t2 => camKeys(t2, [[S.agujero, agu], [S.rastro, push(agu, 1.08)]])], [S.rastro, t2 => camKeys(t2, [[S.rastro, ras], [S.END, push(ras, 1.06)]])]]));
    fill('#000');
    /* las pisadas de fuego: del agujero hacia el pueblo (la orilla de allá y los tejados), una cada 0,45 s */
    const pts = []; for (let i = 0; i < 34; i++) { const u = i / 33, x = O[0] + 30 + u * 900 + Math.sin(u * 5) * 60 + (i % 2 ? 9 : -9), z = O[1] + 110 + u * 2000; pts.push([x, z, S.agujero - 3 + i * .42]); }
    drawEstanque(t, { night: 1, snow: .12, items: put_ => {
      put_(O[1] + O[2] + 1, () => { agujeroOC(t, O[0], O[1], O[2]); gotaHieloOC(O[0] + O[2] * 1.12, O[1] - O[2] * .55, 20, 1, { rot: -.4, ember: .6 + .3 * Math.sin(t * 5) }); });
      put_(H_[1] + 60, () => escotillaOC(t, H_[0], H_[1], op)); llamarOC('pisadasFuegoOC', t, pts, { put: put_, hielo: true });
      const fR = ramTP(t, { wide: win(t, S.agujero + 1.6, S.rastro + .4), ...(anda > 0 && anda < 1 ? waddle(t, .14) : {}) });
      if (t < S.agujero - .3) put_(H_[1] - 1, () => { const yb = lerp(-50, 0, sale), cut = PJ(H_[0], -1.5, H_[1])[1]; ctx.save(); ctx.beginPath(); ctx.rect(-1e4, -1e4, 2e4, cut + 1e4); ctx.clip(); vecTP(YA_GE, t, 'ramiro', fR, H_[0] + 40 * 0, H_[1], { y: yb, flip: false, shadow: false }); ctx.restore(); });
      else vecTP(put_, t, 'ramiro', fR, rx, rz, { flip: true, after: () => vendaGE('ramiro', fR, rx, 0, rz, { flip: true }) }); },
    fx: tt => { const O2 = V.hole; vaporGE(tt, S.subeR - 2.4, O2[0], -4, O2[1], 160, .9, 9); humoGE(tt, O2[0], -6, O2[1], 120, 220, .55, 31, [214, 222, 234], 8); llamarOC('columnaVaporOC', tt, S.cae, O2[0], O2[1], { dur: 13, k: .55 }); } });
    postFx(t, { tone: [206, 220, 246], vig: .5 }); fadeTo('#000', 1 - seg(t, S.subeR, S.subeR + .7)); if (t > S.END - .6) fadeTo('#000', seg(t, S.END - .6, S.END)); return; }
  /* --- dentro: el cuartel de guardia --- */
  SOL.on = 1; const nar = sm(seg(t, S.naranja, S.naranja + 1.4)) * (1 - sm(seg(t, S.cae + 1.1, S.cae + 2.0))), fl = .82 + .12 * Math.sin(t * 9) + .08 * Math.sin(t * 23 + 1), osc = sm(seg(t, S.oscuro, S.oscuro + 1.4)),
    pasos = [0, .62, 1.22, 1.8].map(d => S.pasos + .2 + d), sh = sacudeGE(t, pasos.concat([S.grieta + .2, S.cae + .05]), .55), lv = .62 + sm(seg(t, S.cuatro, S.cinco + .4)) * .32 + sm(seg(t, S.naranja, S.cara)) * .05, mira = t > S.techo - .2;
  const wide = cEnc(-15, 560, 1.5, -150, 50, 40, -160), cubo = cEnc(V.cubo[0], V.cubo[1], 11, -30, 40, V.cubo[1] - 120, -80), tem = cuTP('tempano', V.tem.x, V.tem.z, .9, { d: 280 }), term = cEnc(V.tem.x - 34, V.tem.z - 2, 15, -90, 40, V.tem.z - 70, -90),
    lin = cuTP('linaI', V.lina.x, V.lina.z, 1.0, { d: 240 }), ros = cuTP('rosa', V.rosa.x, V.rosa.z, 1.15, { d: 220 }), arr = cEnc(-60, 760, .95, -190, 60, 120, -120);
  const cam = planoTP(t, [[S.A, cubo], [S.cuatro, tem], [S.sube, term], [S.cinco, tem], [S.naranja, t2 => camKeys(t2, [[S.naranja, push(wide, .96)], [S.techo, wide]])], [S.techo, lin], [S.pasos, t2 => camKeys(t2, [[S.pasos, wide], [S.cara, push(arr, 1.04)]])], [S.agua, ros], [S.cae + 1.1, t2 => camKeys(t2, [[S.cae + 1.1, wide], [S.subeR, push(wide, 1.04)]])]]);
  camSet({ ...cam, tx: (cam.tx ?? 0) + sh[0], ty: (cam.ty ?? 0) + sh[1] }); fill('#000');
  drawCuartelAP(t, { night: 1, lamps: lerp(.42, 0, osc) * (osc > 0 && osc < 1 ? (hsh(Math.floor(t * 12), 5) > .4 ? 1 : .2) : 1), placa: true, lab: { noJar: true }, screen: () => (g, w, h) => { g.fillStyle = 'rgb(16,54,60)'; g.fillRect(0, 0, w, h); g.fillStyle = 'rgb(240,236,222)'; g.fillRect(w * .2, h * .22, w * .6, h * .52); g.fillStyle = 'rgb(220,60,110)'; g.font = `700 ${h * .26}px "Caveat", cursive`; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('A.L.M.A.', w / 2, h * .48); }, off: osc * .9,
    items: (put_, tt) => {
      mesaRosa(t, 0, 0); cuartelGoteras(put_, t); put_(V.corcho.z + 6, () => corchoGE(t, V.corcho.x, V.corcho.z, { mapa: true, verdes: 1 }));
      vecTP(put_, t, 'clavija', { happy: false, wide: mira }, V.clv.x, V.clv.z, { flip: false, a: .9 });
      vecTP(put_, t, 'tempano', { wide: t > S.cinco - .2, talk: hablaTP('tempano', t) }, V.tem.x, V.tem.z, { flip: true, after: () => termometroGE(V.tem.x - 34, -66, V.tem.z - 2, lv, 1.6) });
      if (t >= S.cuatro - .25) { vecTP(put_, t, 'linaI', { wide: mira, sad: !mira && t > S.cuatro }, V.lina.x, V.lina.z, { flip: true, who: 'lina' }); vecTP(put_, t, 'rosa', { wide: mira, worry: win(t, S.cuatro, S.techo) }, V.rosa.x, V.rosa.z, { flip: false }); }
      const fR = ramTP(t, { wide: mira && t < S.oscuro }); vecTP(put_, t, 'ramiro', fR, V.ram.x, V.ram.z, { flip: true, after: () => { vendaGE('ramiro', fR, V.ram.x, 0, V.ram.z, { flip: true }); placaTP(V.ram.x - 4, 20, V.ram.z - 1, 1.3); } });
      /* la gota negra: cae del techo al cubo y hace tssss (la segunda, como la de «Las goteras son eternas») */ const tg = S.gota + 1.1; put_(V.cubo[1] - .5, () => { const u = seg(t, tg - .3, tg), [x, z] = V.cubo; if (u > 0 && u < 1) { const p = PJ(x, lerp(-75, -24, u * u), z), s = PS(z); ctx.fillStyle = 'rgb(14,10,10)'; ctx.beginPath(); ctx.ellipse(p[0], p[1], 2.6 * s, 4.2 * s, 0, 0, TAU); ctx.fill(); ctx.strokeStyle = 'rgba(255,120,40,.85)'; ctx.lineWidth = Math.max(.6, .8 * s); ctx.stroke(); }
        if (t > tg) { { const p = PJ(x, -23, z), s = PS(z); ctx.fillStyle = `rgba(12,8,8,${(.8 * clamp(1 - (t - tg) / 6)).toFixed(3)})`; ctx.beginPath(); ctx.ellipse(p[0], p[1], 7 * s, 1.8 * s, 0, 0, TAU); ctx.fill(); } const p = PJ(x, -24, z), s = PS(z); brilloGE(p[0], p[1], 30 * s, '255,120,40', .5 * clamp(1 - (t - tg) / 1.6)); } });
      /* el polvo que cae del techo con cada paso */ put_(300, () => { for (const t0 of pasos) { const a = t - t0; if (a < 0 || a > 2.2) continue; for (let i = 0; i < 26; i++) { const x = -360 + hsh(i, t0 * 7) * 700, z = 360 + hsh(i, t0 * 7 + 1) * 480, y = CU.Y0 + 18 + a * a * 260 * (.6 + hsh(i, 3) * .6); if (y > 0 || z - CAM.z < 40) continue; const p = PJ(x + Math.sin(a * 3 + i) * 6, y, z), s = PS(z); ctx.fillStyle = `rgba(206,200,186,${(.75 * clamp(1 - a / 2.2)).toFixed(3)})`; ctx.fillRect(p[0] - .9 * s, p[1] - .9 * s, 1.8 * s, 1.8 * s); } } });
    },
    fx: tt => { if (tt > S.gota + 1.1) humoGE(tt, V.cubo[0], -26, V.cubo[1], 26, 150, 1.4 * clamp(1 - (tt - S.gota - 1.1) / 3.8), 9, [40, 34, 38], 10);
      if (nar > .01) { const k2 = nar * fl, sombra = pasos.reduce((m, t0) => Math.max(m, Math.exp(-((tt - t0 - .1) ** 2) * 20)), 0), kk = k2 * (1 - .6 * sombra);
        /* los ojos de buey y el ventanal se encienden de naranja: el hielo arde por encima del agua */
        for (const x of [-460, 460]) { const c = PJ(x, -170, CU.ZB - 1.5), r = 50 * PS(CU.ZB); ctx.save(); ctx.globalCompositeOperation = 'screen'; ctx.beginPath(); ctx.arc(c[0], c[1], r, 0, TAU); ctx.clip(); const g = ctx.createLinearGradient(0, c[1] - r, 0, c[1] + r); g.addColorStop(0, `rgba(255,170,70,${(.9 * kk).toFixed(3)})`); g.addColorStop(1, `rgba(200,70,20,${(.45 * kk).toFixed(3)})`); ctx.fillStyle = g; ctx.fillRect(c[0] - r, c[1] - r, 2 * r, 2 * r); ctx.restore(); LGT(c[0], c[1], r * 6, '255,140,50', .7 * kk); brilloGE(c[0], c[1], r * 2.2, '255,150,60', .35 * kk); }
        { const W_ = CQA.WIN, P = poly3([[W_.x + 3, W_.y0, W_.z0], [W_.x + 3, W_.y0, W_.z1], [W_.x + 3, W_.y1, W_.z1], [W_.x + 3, W_.y1, W_.z0]]); if (P) { ctx.save(); ctx.globalCompositeOperation = 'screen'; ctx.fillStyle = `rgba(255,130,50,${(.6 * kk).toFixed(3)})`; ctx.fill(P); ctx.restore(); } const c = PJ(W_.x, W_.y0 + 20, (W_.z0 + W_.z1) / 2), s = PS((W_.z0 + W_.z1) / 2); LGT(c[0], c[1], 620 * s, '255,130,50', .75 * kk); const f = PJ(-380, 0, 640); LGT(f[0], f[1], 520 * s, '255,120,40', .5 * kk); }
        /* el resplandor que baja por el techo */ { const c = PJ(-60 + Math.sin(tt * .8) * 40, CU.Y0 + 4, 640), s = PS(640); LGT(c[0], c[1], 620 * s, '255,140,60', .4 * kk); } }
      /* el agua que entra de golpe por fuera del ventanal: espuma blanca y burbujas */ if (tt > S.cae + 1.0 && tt < S.subeR) { const u = clamp((tt - S.cae - 1.0) / 2.6), W_ = CQA.WIN; ctx.save(); ctx.globalCompositeOperation = 'screen'; for (let i = 0; i < 40; i++) { const ph = (tt * (.5 + hsh(i, 2) * .5) + hsh(i, 3)) % 1, z = W_.z0 + hsh(i, 4) * (W_.z1 - W_.z0), y = W_.y1 - ph * (W_.y1 - W_.y0), p = PJ(W_.x - 20, y, z), r = (2 + hsh(i, 5) * 6) * PS(z); ctx.fillStyle = `rgba(236,244,250,${(.6 * (1 - u)).toFixed(3)})`; ctx.beginPath(); ctx.arc(p[0], p[1], r, 0, TAU); ctx.fill(); } ctx.restore(); } } });
  if (t > S.gota + 1.05 && t < S.gota + 2.3) onomaGO(t, S.gota + 1.05, 'tssss', .5, .4, '255,150,80');
  for (const t0 of pasos) if (t > t0 && t < t0 + .9 && t < S.cara) onomaGO(t, t0, 'TUM', .36 + (t0 - S.pasos) * .14, .2, '255,190,120');
  postFx(t, { tone: [210, 230, 246], vig: .6 }); fadesOC(t, S, 1.0, 0); fadeTo('#000', Math.max(corteOC(t, S.cuatro), corteOC(t, S.agua), corteOC(t, S.cae + 1.1)) * .8); if (t > S.oscuro) fadeTo('#000', sm(seg(t, S.oscuro + .4, S.subeR)) * .9); }
/* ---------- TÍTULOS: una cerilla raspa en la oscuridad y la llama escribe el título; luego mira a cámara ---------- */
function sceneTitulosOC(t) { T_TP = t; const S = OCTTL, a = t - S.A, k = insK(); fill('#0a0806');
  ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); const cx = W / 2, ty = H * .34, tit = 'VIVE Y DEJA ARDER';
  ctx.font = `${156 * k}px "Bebas Neue", sans-serif`; ctx.textAlign = 'left'; ctx.textBaseline = 'alphabetic'; const tw = ctx.measureText(tit).width, x0 = cx - tw / 2, x1 = cx + tw / 2, base = ty + 56 * k;
  /* el raspado: chispas en abanico y el destello (a 1,6 s) */ const ras = a - 1.6, sx = x0 - 70 * k, sy = base - 10 * k;
  if (ras > -.15 && ras < .7) { ctx.globalCompositeOperation = 'lighter'; const fl = clamp(1 - ras / .35); if (fl > 0) { const g = ctx.createRadialGradient(sx, sy, 0, sx, sy, 260 * k); g.addColorStop(0, `rgba(255,236,190,${(.9 * fl).toFixed(3)})`); g.addColorStop(1, 'rgba(255,160,60,0)'); ctx.fillStyle = g; ctx.fillRect(sx - 260 * k, sy - 260 * k, 520 * k, 520 * k); }
    for (let i = 0; i < 26; i++) { const an = -PI * (.05 + hsh(i, 1) * .7), v = (200 + hsh(i, 2) * 420) * k, u = clamp(ras / .55), px = sx - 40 * k + Math.cos(an) * v * u, py = sy + Math.sin(an) * v * u + 300 * k * u * u; if (ras < 0) continue; ctx.fillStyle = `rgba(255,${200 - i * 3},90,${(1 - u).toFixed(3)})`; ctx.fillRect(px, py, 3 * k, 3 * k); }
    ctx.globalCompositeOperation = 'source-over'; }
  /* la llama recorre la línea del título: lo que ya ha tocado, arde; lo de atrás se enfría a brasa */
  const u = sm(clamp((a - 2.0) / 4.4)), hx = lerp(sx, x1 + 30 * k, u), vuelo = clamp((a - 6.6) / 1.1), ojos = a > 7.2;
  if (a > 2.0) { ctx.save(); ctx.beginPath(); ctx.rect(0, 0, Math.min(W, hx), H); ctx.clip();
    /* la brasa: rojo oscuro con el corazón que late */ const gE = ctx.createLinearGradient(0, ty - 70 * k, 0, base); gE.addColorStop(0, 'rgb(150,40,20)'); gE.addColorStop(1, 'rgb(230,90,30)'); ctx.fillStyle = gE; ctx.fillText(tit, x0, base);
    ctx.lineWidth = 3 * k; ctx.strokeStyle = 'rgba(40,10,6,.8)'; ctx.strokeText(tit, x0, base);
    /* lo recién prendido, blanco amarillo, en una franja detrás de la llama */ ctx.beginPath(); ctx.rect(hx - 280 * k, 0, 280 * k, H); ctx.clip(); const gH = ctx.createLinearGradient(hx - 280 * k, 0, hx, 0); gH.addColorStop(0, 'rgba(255,170,60,0)'); gH.addColorStop(1, 'rgba(255,244,200,1)'); ctx.fillStyle = gH; ctx.fillText(tit, x0, base); ctx.restore();
    /* el brillo que respira encima de lo escrito */ ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.globalAlpha = .18 + .08 * Math.sin(t * 5); ctx.fillStyle = 'rgb(255,120,40)'; ctx.beginPath(); ctx.rect(0, 0, Math.min(W, hx), H); ctx.clip(); ctx.fillText(tit, x0, base); ctx.restore();
    /* llamitas que siguen ardiendo sobre las letras, humo y brasas que suben */ for (let i = 0; i < 14; i++) { const lx = x0 + (i + .5) / 14 * tw; if (lx > hx - 30 * k) continue; const kk = .55 * clamp((hx - lx) / (120 * k)) * (.7 + .3 * Math.sin(t * 3 + i)); llamaPantallaOC(t, lx, ty - 52 * k, 70 * k, 70 * k, kk * (1 - clamp((a - 10.4) / 1.2) * .6), i * 7); }
    for (let i = 0; i < 12; i++) { const lx = x0 + hsh(i, 81) * tw; if (lx > hx) continue; const ph = ((t * .35 + hsh(i, 82)) % 1), y = ty - 60 * k - ph * 300 * k, r = (16 + ph * 60) * k, g = ctx.createRadialGradient(lx + Math.sin(ph * 6 + i) * 20 * k, y, 0, lx, y, r); g.addColorStop(0, `rgba(60,52,50,${(.45 * Math.sin(ph * PI)).toFixed(3)})`); g.addColorStop(1, 'rgba(60,52,50,0)'); ctx.fillStyle = g; ctx.fillRect(lx - r - 30 * k, y - r, r * 2 + 60 * k, r * 2); }
    ctx.globalCompositeOperation = 'lighter'; for (let i = 0; i < 40; i++) { const lx = x0 + hsh(i, 91) * tw; if (lx > hx) continue; const P = 1.2 + hsh(i, 92) * 1.4, ph = ((t + hsh(i, 93) * P) % P) / P, y = ty - 40 * k - ph * 360 * k; ctx.fillStyle = `rgba(255,${190 - ph * 90 | 0},70,${(1 - ph).toFixed(3)})`; ctx.fillRect(lx + Math.sin(t * 2 + i) * 18 * k * ph, y, 3 * k, 3 * k); } ctx.globalCompositeOperation = 'source-over'; }
  /* la cabeza de la llama: escribe; al final salta abajo y se vuelve a mirar a cámara con sus dos ojos */
  if (a > 1.6) { const fx = vuelo > 0 ? lerp(x1 + 30 * k, cx, sm(vuelo)) : hx, fy = vuelo > 0 ? lerp(ty - 20 * k, H * .9, sm(vuelo)) - Math.sin(vuelo * PI) * 120 * k : ty - 20 * k + Math.sin(a * 9) * 6 * k, big = vuelo > 0 ? lerp(1, 2.4, sm(vuelo)) : 1;
    { const g = ctx.createRadialGradient(fx, fy - 40 * k * big, 0, fx, fy - 40 * k * big, 340 * k * big); g.addColorStop(0, 'rgba(255,150,60,.28)'); g.addColorStop(1, 'rgba(255,120,40,0)'); ctx.globalCompositeOperation = 'lighter'; ctx.fillStyle = g; ctx.fillRect(fx - 340 * k * big, fy - 380 * k * big, 680 * k * big, 680 * k * big); ctx.globalCompositeOperation = 'source-over'; }
    if (!ojos) llamaPantallaOC(t, fx, fy + 30 * k, 90 * k * big, 170 * k * big, 1, 11);
    else if (ELENCO.octavo) { const f = { ph: Math.floor(t * 10) % 4, llama: 1, blink: a < 7.9 || blinkAt(t, 3), wide: win(t, S.A + 8.6, S.A + 9.6) }, alto = H * .38; pxPantallaMO('octavo', f, cx, H * .97, alto); } }
  /* los créditos */ ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.globalAlpha = clamp((a - .3) / .6) * (1 - clamp((a - 2.6) / .5)); ctx.fillStyle = 'rgb(200,196,190)'; ctx.font = `${30 * k}px "Bebas Neue", sans-serif`; ctx.fillText('ALMAGRE STUDIOS PRESENTA', cx, H * .1);
  ctx.globalAlpha = clamp((a - 7.8) / .8); ctx.font = `600 ${46 * k}px "Caveat", cursive`; ctx.fillStyle = 'rgb(236,140,176)'; ctx.fillText('una de Ramiro Lagos', cx, H * .5); ctx.globalAlpha = 1;
  ctx.restore(); T0(); fadeTo('#000', 1 - seg(t, S.A, S.A + .4)); if (t > S.END - .8) fadeTo('#000', seg(t, S.END - .8, S.END)); }
/* ---------- EL SOBRE N.º 8: el cuartel de día, el cajón, la caja de cerillas y la orden ---------- */
const SOB_OC = { rosa: { x: -190, z: 560 }, ram: { x: 130, z: 520 }, lina: { x: -500, z: 500 }, tem: { x: 260, z: 460 }, bei: { x: 400, z: 540 }, bar: { x: 540, z: 480 } };
function sceneSobreOC(t) { T_TP = t; SOL.on = 1; const S = OCSOB, C = SOB_OC, op = sm(seg(t, S.mesa + .4, S.mesa + 1.4)) * (1 - sm(seg(t, S.abre - .6, S.abre))), lleva = t > S.mesa + 1.6, rva = sm(seg(t, S.ala - .3, S.ala + 1.1)), rx = lerp(C.ram.x, C.rosa.x + 66, rva), rz = lerp(C.ram.z, C.rosa.z - 14, rva);
  const wide = cEnc(-20, 640, 1.3, -150, 60, 0, -160), mesa = cEnc(-190, 600, 2.4, -60, 60, 330, -140), ros = cuTP('rosa', C.rosa.x, C.rosa.z, 1.15, { d: 220 }), lin = cuTP('linaI', C.lina.x, C.lina.z, 1.0, { d: 230 }), bei = cuTP('beige', C.bei.x, C.bei.z, .95, { d: 260 }),
    ram = cuTP('ramiro', C.ram.x, C.ram.z, 1.0, { d: 230 }), tem = cuTP('tempano', C.tem.x, C.tem.z, 1.2, { d: 280 }), dos = cEnc(-158, 550, 4.4, -40, 60, 330, -100);
  camSet(planoTP(t, [[S.A, t2 => camKeys(t2, [[S.A, push(wide, .94)], [S.mesa, wide]])], [S.mesa, mesa], [S.anio, ros], [S.cerillas, lin], [S.falta, bei], [S.arda, ros], [S.no, ram], [S.apague, ros], [S.ala, dos], [S.donde, lin], [S.cualquier, bei], [S.diciembre, t2 => camKeys(t2, [[S.diciembre, tem], [S.END, push(tem, 1.08)]])]]));
  fill('#000');
  drawCuartelAP(t, { night: 0, lamps: .9, placa: true, lab: { noJar: true }, screen: () => (g, w, h) => { g.fillStyle = 'rgb(16,54,60)'; g.fillRect(0, 0, w, h); g.fillStyle = 'rgb(120,220,210)'; g.font = `${h * .32}px "Bebas Neue", sans-serif`; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('A.G.U.A.', w / 2, h * .48); }, items: (put_, tt) => {
    mesaRosa(t, op, 0); cuartelGoteras(put_, t, .6);
    vecTP(put_, t, 'rosa', { tired: win(t, S.anio, S.abre) || win(t, S.apague, S.ala), sad: win(t, S.arda, S.apague), happy: t > S.ala + 1.2 && t < S.diciembre, blush: win(t, S.ala + .6, S.donde + 1) }, C.rosa.x, C.rosa.z, { flip: false, after: () => {
      /* el sobre en la mano (hasta que lo abre) */ if (lleva && t < S.abre + .3) { const p = PJ(C.rosa.x + 30, -34, C.rosa.z - 3), s = PS(C.rosa.z); ctx.save(); ctx.translate(p[0], p[1]); ctx.rotate(-.18); ctx.fillStyle = 'rgb(214,204,176)'; ctx.fillRect(-11 * s, -7 * s, 22 * s, 14 * s); ctx.strokeStyle = 'rgba(120,110,86,.8)'; ctx.lineWidth = Math.max(.6, s); ctx.beginPath(); ctx.moveTo(-11 * s, -7 * s); ctx.lineTo(0, 1 * s); ctx.lineTo(11 * s, -7 * s); ctx.stroke(); ctx.fillStyle = 'rgb(18,12,12)'; ctx.beginPath(); ctx.arc(5 * s, 2 * s, 2.4 * s, 0, TAU); ctx.fill(); ctx.restore(); } } });
    const fR = ramTP(t, { wide: win(t, S.orden, S.arda), ...(rva > 0 && rva < 1 ? waddle(t, .12) : {}) }); vecTP(put_, t, 'ramiro', fR, rx, rz, { flip: rva < .5 ? false : true, after: () => { vendaGE('ramiro', fR, rx, 0, rz, { flip: rva >= .5 }); placaTP(rx + (rva >= .5 ? -4 : 4), 20, rz - 1, 1); } });
    vecTP(put_, t, 'linaI', { wide: win(t, S.cerillas, S.falta + 1), happy: false }, C.lina.x, C.lina.z, { flip: false, who: 'lina' });
    vecTP(put_, t, 'tempano', { sad: t > S.diciembre, wide: win(t, S.villano, S.apague) }, C.tem.x, C.tem.z, { flip: true, after: () => termometroGE(C.tem.x - 30, -60, C.tem.z - 2, .7, 1) });
    vecTP(put_, t, 'beige', {}, C.bei.x, C.bei.z, { flip: true }); vecTP(put_, t, 'secamanos', { wide: win(t, S.villano, S.ami) }, C.bar.x, C.bar.z, { flip: true });
  } });
  /* los insertos: el sobre que se abre, la caja de cerillas con un hueco, la orden */
  if (win(t, S.abre, S.caja)) cartaInsertoGE(t, pulsoTP(t, S.abre, S.caja, .3, .15), seg(t, S.abre + .2, S.abre + 1.6));
  if (win(t, S.caja, S.cerillas)) llamarOC('cajaCerillasOC', t, pulsoTP(t, S.caja, S.cerillas, .15, .3), { u: seg(t, S.caja + .3, S.caja + 1.5) });
  if (win(t, S.orden, S.arda)) llamarOC('ordenOC', t, pulsoTP(t, S.orden, S.arda, .3, .3), { u: seg(t, S.orden + .2, S.villano + 2.4) });
  postFx(t, { tone: [228, 244, 238], vig: .5 }); fadesOC(t, S); }
/* ---------- EL BANDO: la plaza con la primera nieve, el árbol apagado, las chimeneas y la Noche de las Velas ---------- */
/* una bufanda de lana al cuello de un sprite (pantalla, con la caja del sprite): o.at a qué altura (0 arriba … 1 los pies), o.col, o.w */
function bufandaCuelloOC(id, f, x, y, z, o = {}) { if (z - CAM.z < 15) return; const C = coronaTP(id, f, x, y, z, o), c = C.cell, w = Math.max(4, Math.round(C.w * (o.w ?? .78))), yy = Math.round(C.y + C.h * c * (o.at ?? .5)), x0 = Math.round(C.x - w * c / 2), col = o.col || [214, 56, 60], col2 = shc(col, -.28), sd = o.flip ? -1 : 1;
  ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); for (let i = 0; i < w; i++) { ctx.fillStyle = cssc(i % 4 < 2 ? col : col2); ctx.fillRect(x0 + i * c, yy, Math.ceil(c), Math.ceil(c * 2)); }
  const ex = sd > 0 ? x0 + (w - 3) * c : x0 + c, sw = Math.round(Math.sin((o.t ?? 0) * 2 + x) * .6); for (let j = 2; j < 6; j++) { ctx.fillStyle = cssc(j % 2 ? col : col2); ctx.fillRect(ex + (j > 3 ? sw * c : 0), yy + j * c, Math.ceil(c * 2), Math.ceil(c)); }
  ctx.fillStyle = 'rgba(255,255,255,.85)'; ctx.fillRect(ex, yy + 6 * c, Math.ceil(c * 2), Math.ceil(c * .6)); ctx.restore(); T0(); }
/* las chimeneas de las fachadas de la plaza: el humo de cada una se corta a su hora (k(i) 0…1) */
function chimeneasOC(put_, t, kf) { if (!PZX.sides) return; PZX.sides.forEach((B, i) => { const x = B.x + B.w * (.28 + .44 * hsh(i, 131)), z = B.z + 40, y = -B.h - 4;
  put_(z - 2, () => { box3({ x0: x - 40, x1: x + 40, y0: y - 150, y1: y + 4, z0: z - 30, z1: z + 30 }, { front: [150, 84, 64], left: [116, 64, 50], right: [116, 64, 50], top: [60, 40, 36] }); box3({ x0: x - 48, x1: x + 48, y0: y - 164, y1: y - 150, z0: z - 36, z1: z + 36 }, { front: [120, 70, 56], top: [236, 240, 246] });
    const k = kf(i); if (k > .01) steamCols(t, { x, y: y - 166, z }, { n: 4, h: 900, w: 16, col: [206, 206, 214], a: .8 * k, sway: 60, drift: .3 });
    /* el último jirón que se va, ya suelto */ else { const a = t - (kf.t0 ? kf.t0(i) : 0); if (a > 0 && a < 2.4) { const p = PJ(x + a * 40, y - 200 - a * 220, z), s = PS(z), r = (60 + a * 70) * s, g = ctx.createRadialGradient(p[0], p[1], 0, p[0], p[1], r); g.addColorStop(0, `rgba(196,196,204,${(.4 * (1 - a / 2.4)).toFixed(3)})`); g.addColorStop(1, 'rgba(196,196,204,0)'); ctx.fillStyle = g; ctx.fillRect(p[0] - r, p[1] - r, 2 * r, 2 * r); } } }); }); }
const BAN_OC = { pro: { x: 0, y: 50, z: 760 }, pipa: { x: -240, z: 640 }, sev: { x: 270, z: 650 },
  gente: [['tito', -500, 600, [214, 56, 60], .66], ['clemencia', -760, 690, [80, 130, 220], .62], ['teo', 540, 600, [250, 200, 70], .74], ['valeria', 760, 690, [90, 170, 110], .5], ['hortensia', -1000, 570, [236, 120, 170], .34],
    ['anselmo', 1000, 560, [150, 110, 210], .64], ['bruno', -1240, 700, [214, 56, 60], .6], ['carmen', 1240, 690, [80, 130, 220], .6], ['mateo', -420, 800, [90, 170, 110], .6], ['tetera', 430, 800, [250, 200, 70], .62]] };
function sceneBandoOC(t) { T_TP = t; SOL.on = 0; const S = OCBAN, B = BAN_OC, sueno = win(t, S.enciende - .3, S.viene - .3);
  /* --- la Noche de las Velas, como la cuenta Próspero: un plano soñado, de noche, la llama que pasa de mano en mano --- */
  if (sueno) { const orden = [['prospero', 0, 760, 50]].concat(B.gente.slice(0, 8).map(g => [g[1], g[2]]).map(([x, z], i) => [B.gente[i][0], x, z, 0])).concat([['pipa', B.pipa.x, B.pipa.z, 0], ['severino', B.sev.x, B.sev.z, 0]]);
    const t0 = id => { const i = orden.findIndex(o => o[0] === id), d = Math.abs(orden[i][1]); return S.enciende + .8 + (id === 'prospero' ? 0 : 1.2 + d / 260); };
    const vela = cEnc(0, 760, 3.6, -120, 40, 560, -140), fila = cEnc(-420, 640, 1.7, -60, 40, 120, -130), plaza = cEnc(0, 900, .62, -300, 40, -900, -420);
    camSet(planoTP(t, [[S.enciende - .3, t2 => camKeys(t2, [[S.enciende - .3, vela], [S.vecino - .2, push(vela, 1.05)]])], [S.vecino - .2, t2 => camKeys(t2, [[S.vecino - .2, fila], [S.llama - .2, push(fila, 1.06)]])], [S.llama - .2, t2 => camKeys(t2, [[S.llama - .2, plaza], [S.viene, push(plaza, 1.1)]])]]));
    fill('#000');
    plazaSinHorizonteTP(t, { ren: 1, hour: 23.9, night: 1, snow: .8, lit: .25, items: put_ => { llamarOC('arbolOC', t, { put: put_, nieve: .8 });
      for (const [id, x, z, y] of orden) { const lit = sm(seg(t, t0(id), t0(id) + .4)), f = { happy: lit > .5, blink: blinkAt(t, x * .01) }; vecTP(put_, t, id, id === 'prospero' ? { ...f, sash: true } : f, x, z, { y, flip: x > 0, after: () => llamarOC('velaManoOC', id, f, x, y, z, t, { lit, flip: x > 0, seed: x * .01 }) }); } } });
    /* el recuerdo: bordes cálidos y blandos */ { ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); const g = ctx.createRadialGradient(W / 2, H / 2, H * .3, W / 2, H / 2, Math.hypot(W, H) * .58); g.addColorStop(0, 'rgba(255,220,170,0)'); g.addColorStop(1, 'rgba(255,214,160,.55)'); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H); ctx.restore(); T0(); }
    nieve(t, .35, { wind: .1, speed: .6 });
    postFx(t, { tone: [255, 226, 196], vig: .3 }); fadeTo('#fff', Math.max(corteOC(t, S.enciende - .3, .35), corteOC(t, S.viene - .3, .35)) * .7); return; }
  /* --- la plaza con la primera nieve, a mediodía --- */
  const wide = cEnc(0, 1000, .62, -420, 40, -900, -260), pro = cuTP('prospero', B.pro.x, B.pro.z, 1.1, { y: B.pro.y, d: 340 }), techos = cEnc(-2500, 2220, .62, -1750, 120, -300, -1100), sev = cuTP('severino', B.sev.x, B.sev.z, 1.1, { d: 280, dx: 30 }), pip = cuTP('pipa', B.pipa.x, B.pipa.z, 1.0, { d: 250, dx: -45 }),
    dos = cEnc(-120, 700, 3.0, -80, 50, 380, -140);
  camSet(planoTP(t, [[S.A, t2 => camKeys(t2, [[S.A, push(wide, .95)], [S.vecinos, wide]])], [S.vecinos, pro], [S.chimeneas, t2 => camKeys(t2, [[S.chimeneas, techos], [S.fe, push(techos, 1.05)]])], [S.fe, sev], [S.velas, pip], [S.nohabra, pro], [S.pasar, pip], [S.cuenta, dos], [S.viene - .3, pip]]));
  fill('#000');
  const ch0 = i => S.chimeneas + .3 + i * .32, kf = Object.assign(i => 1 - seg(t, ch0(i), ch0(i) + .25), { t0: ch0 });
  plazaSinHorizonteTP(t, { ren: 1, hour: 12, snow: .7, items: put_ => {
    llamarOC('arbolOC', t, { put: put_, nieve: .85 }); chimeneasOC(put_, t, kf);
    vecTP(put_, t, 'prospero', { sash: true, sad: win(t, S.apagan, S.fe) || win(t, S.nohabra, S.cuenta), happy: win(t, S.cuenta, S.viene) }, B.pro.x, B.pro.z, { y: B.pro.y, flip: t > S.velas && t < S.viene, after: () => bufandaCuelloOC('prospero', {}, B.pro.x, B.pro.y, B.pro.z, { at: .66, col: [150, 40, 50], flip: true }) });
    vecTP(put_, t, 'pipa', { wide: win(t, S.velas, S.nohabra), sad: t > S.nohabra && !win(t, S.enciende, S.viene) }, B.pipa.x, B.pipa.z, { flip: false, after: () => { llamarOC('velaManoOC', 'pipa', {}, B.pipa.x, 0, B.pipa.z, t, { lit: 0, flip: false }); bufandaCuelloOC('pipa', {}, B.pipa.x, 0, B.pipa.z, { at: .68, col: [236, 120, 170], t }); } });
    vecTP(put_, t, 'severino', { card: true }, B.sev.x, B.sev.z, { flip: true, after: () => bufandaCuelloOC('severino', { card: true }, B.sev.x, 0, B.sev.z, { at: .2, col: [80, 130, 220], flip: true, t }) });
    for (const [id, x, z, col, at] of B.gente) { const f = { sad: win(t, S.apagan, S.velas), wide: win(t, S.nohabra, S.pasar) }; vecTP(put_, t, id, f, x, z, { flip: x > 0, after: () => bufandaCuelloOC(id, f, x, 0, z, { at, col, flip: x > 0, t }) }); }
  } });
  nieve(t, .3, { wind: .2, speed: .7 });
  postFx(t, { tone: [236, 240, 252], vig: .45 }); fadesOC(t, S, .8, 1.0); }
/* ---------- LA BÓVEDA DE DON CAUDAL: la Junta en sus catres ---------- */
/* un catre de campaña a lo largo de x: patas de tijera, la lona, el colchón, la almohada y una manta (mundo; o.col la manta) */
function catreOC(x, z, o = {}) { if (z - CAM.z < 20) return; const L = o.L ?? 170, D = 66, h = 40, col = o.col || [120, 60, 60], x0 = x - L / 2, x1 = x + L / 2;
  for (const xx of [x0 + 10, x1 - 10]) { cil3([xx, 0, z - D / 2 + 4], [xx, -h, z + D / 2 - 4], 2.4, [70, 66, 56]); cil3([xx, 0, z + D / 2 - 4], [xx, -h, z - D / 2 + 4], 2.4, [70, 66, 56]); }
  box3({ x0, x1, y0: -h - 4, y1: -h, z0: z - D / 2, z1: z + D / 2 }, { front: [96, 104, 70], top: [120, 128, 86] });
  box3({ x0: x0 + 4, x1: x1 - 4, y0: -h - 14, y1: -h - 4, z0: z - D / 2 + 3, z1: z + D / 2 - 3 }, { front: [206, 200, 180], top: [226, 220, 200] });
  box3({ x0: x0 + 6, x1: x0 + 40, y0: -h - 24, y1: -h - 14, z0: z - D / 2 + 8, z1: z + D / 2 - 8 }, { front: [236, 234, 226], top: [246, 244, 236] });
  box3({ x0: x0 + 44, x1: x1 - 2, y0: -h - 18, y1: -h - 10, z0: z - D / 2 + 1, z1: z + D / 2 - 1 }, { front: col, top: shc(col, .12) });
  const a = PJ(x0 + 44, -h - 18, z - D / 2 + .5), b = PJ(x1 - 2, -h - 18, z - D / 2 + .5), s = PS(z); ctx.strokeStyle = cssc(shc(col, .35)); ctx.lineWidth = Math.max(1, 2 * s); for (let i = 1; i < 6; i++) { const u = i / 6; ctx.beginPath(); ctx.moveTo(lerp(a[0], b[0], u), a[1]); ctx.lineTo(lerp(a[0], b[0], u), a[1] + 8 * s); ctx.stroke(); } }
/* una manta sobre los hombros de un sprite (pantalla, con su caja): o.at dónde empieza (fracción del alto desde arriba), o.to dónde acaba, o.col */
function mantaEchadaOC(id, f, x, y, z, o = {}) { if (z - CAM.z < 15) return; const C = coronaTP(id, f, x, y, z, o), c = C.cell, w = Math.round(C.w * (o.w ?? 1.12)), y0 = Math.round(C.y + C.h * c * (o.at ?? .45)), y1 = Math.round(C.y + C.h * c * (o.to ?? .92)), x0 = Math.round(C.x - w * c / 2), col = o.col || [150, 70, 60], cr = shc(col, -.25), ln = shc(col, .3);
  ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); const n = Math.max(2, Math.round((y1 - y0) / c));
  for (let j = 0; j < n; j++) { const inset = j < 2 ? 2 - j : 0, yy = y0 + j * c; ctx.fillStyle = cssc(j % 4 === 1 ? ln : col); ctx.fillRect(x0 + inset * c, yy, (w - inset * 2) * c, Math.ceil(c)); }
  ctx.fillStyle = cssc(cr); for (let i = 3; i < w - 2; i += 4) ctx.fillRect(x0 + i * c, y0 + 2 * c, Math.ceil(c), (n - 2) * c);
  ctx.fillStyle = cssc(shc(col, -.45)); ctx.fillRect(x0, y0 + n * c - Math.ceil(c), w * c, Math.ceil(c)); for (let i = 0; i < w; i += 2) ctx.fillRect(x0 + i * c, y0 + n * c, Math.ceil(c), Math.ceil(c));
  ctx.restore(); T0(); }
const BOV_OC = { cat: [[-360, 1180, [120, 56, 60]], [0, 1230, [60, 80, 120]], [360, 1180, [80, 100, 60]]], ram: { x: -170, z: 760 }, lina: { x: 40, z: 730 }, cau: { x: 720, z: 760 }, fuera: { cau: { x: -470, z: 820 }, ram: { x: -120, z: 640 }, lina: { x: 90, z: 620 } } };
function sceneBovedaOC(t) { T_TP = t; SOL.on = 0; const S = OCBOV, B = BOV_OC, fuera = t < S.catres - .2 || t >= S.custodia - .2;
  /* --- por fuera: la puerta acorazada se abre; al final, «Custodia» y se cierra --- */
  if (fuera) { const F = B.fuera, door = t < S.catres ? sm(seg(t, S.abre + .2, S.abre + 2.0)) : 1 - sm(seg(t, S.cierra, S.cierra + .5)), wheel = t < S.catres ? seg(t, S.abre - .4, S.abre + .5) * TAU * 1.5 : -seg(t, S.cierra + .4, S.cierra + 1.2) * TAU * 1.5;
    const wide = cEnc(-80, 800, 1.45, -210, 50, 180, -170), cau = cuTP('caudal', F.cau.x, F.cau.z, 1.0, { d: 300, dx: 60 });
    camSet(planoTP(t, [[S.A, t2 => camKeys(t2, [[S.A, push(wide, .95)], [S.abre, wide]])], [S.custodia - .2, cau], [S.cierra - .1, wide]]));
    fill('#000');
    drawPuertaFuera(t, { door, wheel, items: put_ => {
      vecTP(put_, t, 'caudal', { happy: t < S.catres, spin: Math.floor(wheel * 2), talk: hablaTP('caudal', t) }, F.cau.x, F.cau.z, { flip: false, after: () => bufandaCuelloOC('caudal', {}, F.cau.x, 0, F.cau.z, { at: .52, col: [160, 40, 50], t }) });
      const fR = ramTP(t, { wide: win(t, S.cierra, S.END) }); vecTP(put_, t, 'ramiro', fR, F.ram.x, F.ram.z, { flip: false, after: () => { vendaGE('ramiro', fR, F.ram.x, 0, F.ram.z, {}); placaTP(F.ram.x + 4, 20, F.ram.z - 1, 1); } });
      vecTP(put_, t, 'linaI', { wide: win(t, S.abre, S.catres) }, F.lina.x, F.lina.z, { flip: true, who: 'lina' }); } });
    if (t > S.cierra + .4 && t < S.cierra + 1.3) onomaGO(t, S.cierra + .4, '¡CLONC!', .5, .3, '255,226,110');
    postFx(t, { tone: [226, 222, 214], vig: .6 }); fadesOC(t, S, .8, .8); fadeTo('#000', Math.max(corteOC(t, S.catres - .2), corteOC(t, S.custodia - .2), corteOC(t, S.cierra - .1)) * .8); return; }
  /* --- dentro: la galería a media luz, las tres sombras en sus catres --- */
  const wide = cEnc(-20, 960, 1.45, -150, 90, 160, -190), ram = cuTP('ramiro', B.ram.x, B.ram.z, 1.0, { d: 230 }), lin = cuTP('linaI', B.lina.x, B.lina.z, 1.0, { d: 240 }), jun = cEnc(0, 1200, 1.9, -120, 40, 560, -170), jun2 = cEnc(0, 1230, 3.0, -130, 40, 760, -150);
  camSet(planoTP(t, [[S.catres - .2, t2 => camKeys(t2, [[S.catres - .2, push(wide, .96)], [S.quien, wide]])], [S.quien, ram], [S.nosotros, jun], [S.despues, jun2], [S.quehara, lin], [S.comer, jun2], [S.comprar, jun], [S.nadie, t2 => camKeys(t2, [[S.nadie, jun2], [S.veremos, push(jun2, 1.08)]])], [S.veremos, ram]]));
  fill('#000');
  drawGaleria(t, { statue: false, clock: '03:12', office: 0, exitDoor: 0, items: put_ => {
    B.cat.forEach(([x, z, col], i) => { put_(z + 40, () => catreOC(x, z, { col })); const f = { talk: hablaTP('junta', t) && i === 1 };
      put_(z - 5, () => { const p = PJ(x + 30, -120, z + 2), s = PS(z); brilloGE(p[0], p[1], 150 * s, '255,214,160', .4); });
      actor(put_, 'junta', f, x + 30, 40, z - 6, { shadow: false, flip: x > 0, zs: z - 6.2, after: () => mantaEchadaOC('junta', f, x + 30, 40, z - 6, { at: .5, to: 1.0, col, flip: x > 0 }) }); });
    /* la bombilla baja que cuelga sobre los catres */ put_(1100, () => { const b = [0, -230, 1100]; epLine([0, BV.CE, 1100], b, 1.5, 'rgb(40,36,34)'); const p = PJ(...b), s = PS(1100); ctx.fillStyle = 'rgb(255,236,190)'; ctx.beginPath(); ctx.arc(p[0], p[1] + 4 * s, 5 * s, 0, TAU); ctx.fill(); LGT(p[0], p[1], 520 * s, '255,196,130', .55); });
    const fR = ramTP(t, { wide: win(t, S.comprar, S.veremos) }); vecTP(put_, t, 'ramiro', fR, B.ram.x, B.ram.z, { flip: false, after: () => { vendaGE('ramiro', fR, B.ram.x, 0, B.ram.z, {}); placaTP(B.ram.x + 4, 20, B.ram.z - 1, 1.2); } });
    vecTP(put_, t, 'linaI', { wide: win(t, S.comer, S.nadie), sad: t > S.nadie }, B.lina.x, B.lina.z, { flip: true, who: 'lina' });
    vecTP(put_, t, 'caudal', { happy: false }, B.cau.x, B.cau.z, { flip: true }); },
    fx: () => { tint('64,60,82', .55); } });
  postFx(t, { tone: [232, 220, 206], vig: .7 }); fadeTo('#000', corteOC(t, S.catres - .2) * .8); }
/* ---------- EL FRÍO: el montaje de la semana sin fuego (del 14 al 21 de diciembre) ---------- */
const FRI_OC = { teo: { x: -130, z: 395 }, val: { x: 130, z: 395 }, fer: { x: 120, z: 640 }, lina: { x: -40, z: 640 }, tar: { x: -380, z: 700 }, bot: { x: 240, z: 660 }, ram: { x: 0, z: 620 } };
/* la chimenea que nadie ha encendido: el hogar de piedra, la ceniza fría y, en el fondo de ladrillo, la gota quemada (pantalla) */
function chimeneaFriaOC(t, a) { if (a < .01) return; gotaInsertoGE(t, a, { ember: .45 + .25 * Math.sin(t * 3) }); const k = insK(), cx = W / 2, ow = W * .58, oh = H * .74, by = H * .95, ty = by - oh;
  ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = a;
  /* la piedra del hogar alrededor del hueco */ ctx.beginPath(); ctx.rect(0, 0, W, H); ctx.moveTo(cx - ow / 2, by); ctx.lineTo(cx - ow / 2, ty + ow * .2); ctx.quadraticCurveTo(cx, ty - ow * .12, cx + ow / 2, ty + ow * .2); ctx.lineTo(cx + ow / 2, by); ctx.closePath();
  const g = ctx.createLinearGradient(0, 0, 0, H); g.addColorStop(0, 'rgb(150,144,136)'); g.addColorStop(1, 'rgb(104,98,92)'); ctx.fillStyle = g; ctx.fill('evenodd');
  ctx.strokeStyle = 'rgba(60,54,50,.55)'; ctx.lineWidth = 3 * k; for (let i = 0; i < 9; i++) { const y = i * H / 9; ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(cx - ow / 2 - 4 * k, y); ctx.moveTo(cx + ow / 2 + 4 * k, y); ctx.lineTo(W, y); ctx.stroke(); }
  /* la repisa con la nieve de la ventana reflejada */ ctx.fillStyle = 'rgb(90,64,46)'; ctx.fillRect(cx - ow * .72, ty - 90 * k, ow * 1.44, 40 * k); ctx.fillStyle = 'rgba(200,214,240,.35)'; ctx.fillRect(cx - ow * .72, ty - 90 * k, ow * 1.44, 6 * k);
  /* la ceniza fría y dos troncos sin encender */ ctx.fillStyle = 'rgb(120,116,112)'; ctx.beginPath(); ctx.ellipse(cx, by - 10 * k, ow * .42, 36 * k, 0, PI, TAU); ctx.fill();
  for (const [dx, an] of [[-60, -.08], [70, .1]]) { ctx.save(); ctx.translate(cx + dx * k, by - 40 * k); ctx.rotate(an); ctx.fillStyle = 'rgb(70,48,36)'; ctx.fillRect(-150 * k, -22 * k, 300 * k, 44 * k); ctx.fillStyle = 'rgb(176,146,110)'; ctx.beginPath(); ctx.ellipse(150 * k, 0, 10 * k, 22 * k, 0, 0, TAU); ctx.fill(); ctx.restore(); }
  /* la luz azul de la nieve que entra de lado */ const gl = ctx.createLinearGradient(0, 0, W, 0); gl.addColorStop(0, 'rgba(120,150,220,.28)'); gl.addColorStop(.5, 'rgba(120,150,220,0)'); ctx.fillStyle = gl; ctx.fillRect(0, 0, W, H);
  ctx.restore(); T0(); }
function sceneFrioOC(t) { T_TP = t; SOL.on = 0; const S = OCFRI, F = FRI_OC, plano = t < S.fermin - .2 ? 'cocina' : t < S.tito - .2 ? 'fermin' : t < S.lina - .2 ? 'tito' : t < S.tarifa - .2 ? 'lina' : t < S.patitos - .2 ? 'tarifa' : t < S.radio - .2 ? 'patitos' : t < S.chimenea - .2 ? 'radio' : 'chimenea';
  const cortes = Math.max(...[S.fermin, S.tito, S.lina, S.tarifa, S.patitos, S.radio, S.chimenea].map(c => corteOC(t, c - .2)));
  if (plano === 'cocina') { const wide = { x: 40, y: -240, z: 0, zoom: .9, ty: -250 }, teo = cuTP('teo', F.teo.x, F.teo.z, .8, { d: 220 }), val = cuTP('valeria', F.val.x, F.val.z, .8, { d: 220 });
    camSet(planoTP(t, [[S.A, t2 => camKeys(t2, [[S.A, push(wide, .94)], [S.museo, wide]])], [S.museo, teo], [S.frio, val]])); fill('#8090a0');
    drawCocina(t, { burner: () => 0, power: () => ({ fire: 0, hood: 0, s1: .55, s2: .45, p0: 0, p1: 0, p2: 0 }), clock: () => [8, 15 + (t - S.A) * .5], items: put_ => {
      const fT = { sad: true, blink: blinkAt(t, 2) }, fV = { worry: t < S.frio, happy: t > S.frio + 1 };
      /* la manta por detrás (asoma por los lados) y su vuelta por delante, en el regazo */
      put_(F.teo.z - .2, () => mantaEchadaOC('teo', fT, F.teo.x, 0, F.teo.z, { at: .44, to: .97, w: 1.45, col: [150, 60, 56] })); put_(F.val.z - .2, () => mantaEchadaOC('valeria', fV, F.val.x, 0, F.val.z, { at: .4, to: .97, w: 1.45, col: [60, 96, 140], flip: true }));
      vecTP(put_, t, 'teo', fT, F.teo.x, F.teo.z, { flip: false, after: () => mantaEchadaOC('teo', fT, F.teo.x, 0, F.teo.z, { at: .88, to: .97, w: 1.2, col: [150, 60, 56] }) });
      vecTP(put_, t, 'valeria', fV, F.val.x, F.val.z, { flip: true, after: () => mantaEchadaOC('valeria', fV, F.val.x, 0, F.val.z, { at: .86, to: .97, w: 1.2, col: [60, 96, 140], flip: true }) }); } });
    tint('150,176,230', .35); postFx(t, { tone: [214, 228, 255], vig: .55 }); fadesOC(t, S, .8, 0); fadeTo('#000', cortes * .8); return; }
  if (plano === 'tito') { const cam = cEnc(640, 1020, 2.6, -170, 40, 560, -210); camSet(camKeys(t, [[S.tito - .2, cam], [S.lina - .2, push(cam, 1.08)]])); fill('#a8c4d8');
    drawRibera(t, { hour: 11.5, fish: false, smoke: 0, oven: 0, plums: 0, scarves: 6, birdhouses: 0, hung: 0, lanterns: { n: 0 }, items: put_ => {
      if (PZX.snowT) put_(1390, () => hplane(PZX.snowT, -3000, 3000, Math.max(150, CAM.z + 30), 1330, -.4, { a: .9 }));
      actor(put_, 'tito', { happy: true, talk: hablaTP('tito', t), blink: blinkAt(t, 1) }, 640, 120, 1020, { flip: true }); put_(1019, () => agujas(t, 640, 200, 1018, lerp(20, 70, seg(t, S.tito, S.lina)), [214, 56, 60])); } });
    nieve(t, .45, { wind: .15, speed: .7 }); postFx(t, { tone: [236, 240, 252], vig: .5 }); fadeTo('#000', cortes * .8); return; }
  if (plano === 'radio') { camSet(camKeys(t, [[S.radio - .2, cuTP('lola', CB.SEAT.x, CB.SEAT.z, .95, { y: CB.SEAT.y, d: 230 })], [S.chimenea, push(cuTP('lola', CB.SEAT.x, CB.SEAT.z, .95, { y: CB.SEAT.y, d: 230 }), 1.06)]])); fill('#120c14');
    cabinaPlazaMO(t, { onAir: true, listeners: 1204, desk: { music: false, spin: false, lines: () => true, noDeck: false }, items: put_ => { put_(CB.SEAT.z + 2, () => stool(CB.SEAT.x, CB.SEAT.z + 4, 46)); const f = { phones: true, sad: true, talk: hablaTP('lola', t) };
      vecTP(put_, t, 'lola', f, CB.SEAT.x, CB.SEAT.z, { y: CB.SEAT.y, shadow: false, after: () => mantaEchadaOC('lola', f, CB.SEAT.x, CB.SEAT.y, CB.SEAT.z, { at: .5, to: .9, col: [110, 70, 130] }) }); } });
    tint('170,190,236', .2); postFx(t, { tone: [236, 226, 246], vig: .5 }); fadeTo('#000', cortes * .8); return; }
  if (plano === 'chimenea') { fill('#000'); chimeneaFriaOC(t, 1); const u = seg(t, S.chimenea - .2, S.END); ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.fillStyle = `rgba(0,0,0,${(.25 * (1 - u)).toFixed(3)})`; ctx.fillRect(0, 0, W, H); ctx.restore(); T0();
    postFx(t, { tone: [220, 214, 210], vig: .7 }); fadeTo('#000', cortes * .8); if (t > S.END - 1.0) fadeTo('#000', seg(t, S.END - 1.0, S.END)); return; }
  /* --- la plaza nevada: Fermín tiembla, la bufanda y el termo, Tarifa y sus mantas, Botones, Ramiro con los patitos --- */
  const fer = cuTP('fermin', F.fer.x, F.fer.z, 1.1, { d: 240 }), dos = cEnc((F.lina.x + F.fer.x) / 2, 640, 3.4, -40, 60, 360, -110), tar = cuTP('tarifa', F.tar.x, F.tar.z, .9, { d: 420 }), bot = cuTP('botones', F.bot.x, F.bot.z, .9, { d: 330 }), ram = cuTP('ramiro', F.ram.x, F.ram.z, 1.15, { d: 230 }), pat = cuTP('ramiro', F.ram.x, F.ram.z, 1.6, { d: 200, y: 8 });
  camSet(planoTP(t, [[S.fermin - .2, t2 => camKeys(t2, [[S.fermin - .2, fer], [S.tito - .2, push(fer, 1.08)]])], [S.lina - .2, dos], [S.tarifa - .2, tar], [S.plantas, bot], [S.patitos - .2, pat], [S.gabardina, ram]]));
  fill('#000'); const da = sm(seg(t, S.toma + .6, S.toma + 1.4)), termo2 = t > S.tercer + .5;
  plazaSinHorizonteTP(t, { ren: 1, hour: 10, snow: .95, items: put_ => {
    llamarOC('arbolOC', t, { put: put_, nieve: 1 });
    if (plano === 'fermin' || plano === 'lina') { const fF = { worry: plano === 'fermin', blush: t > S.toma + .8, happy: t > S.tercer }, dx = plano === 'fermin' || t < S.toma + .6 ? trem(t, .3) : 0;
      vecTP(put_, t, 'fermin', fF, F.fer.x, F.fer.z, { flip: true, dx, after: () => { if (da > 0) bufandaCuelloOC('fermin', fF, F.fer.x + dx, 0, F.fer.z, { at: .55, col: [236, 120, 170], flip: true, t }); if (!termo2) termo(F.fer.x - 24 + dx, 30, F.fer.z - 2, .8, {}); } });
      if (plano === 'lina') { const fL = { blush: true, happy: t > S.tercer }; vecTP(put_, t, 'linaI', fL, F.lina.x, F.lina.z, { flip: false, who: 'lina', after: () => { if (termo2) termo(F.lina.x + 24, 30, F.lina.z - 2, .8, {}); } }); } }
    if (plano === 'tarifa') { put_(F.tar.z - 60, () => { const z0 = F.tar.z - 90, z1 = F.tar.z - 40; box3({ x0: F.tar.x - 130, x1: F.tar.x + 130, y0: -80, y1: -74, z0, z1 }, { front: [120, 84, 50], top: [150, 108, 66] }); for (const dx of [-124, 118]) box3({ x0: F.tar.x + dx, x1: F.tar.x + dx + 6, y0: -74, y1: 0, z0: z0 + 4, z1: z0 + 10 }, { front: [90, 60, 36] });
        [[214, 56, 60], [80, 130, 220], [250, 200, 70], [90, 170, 110], [150, 110, 210]].forEach((c, i) => box3({ x0: F.tar.x - 110 + (i % 3) * 74, x1: F.tar.x - 50 + (i % 3) * 74, y0: -96 - Math.floor(i / 3) * 16, y1: -80 - Math.floor(i / 3) * 16, z0: z0 + 6, z1: z1 - 6 }, { front: c, top: shc(c, .15) }));
        const p = PJ(F.tar.x + 60, -150, z0), s = PS(z0); ctx.fillStyle = 'rgb(246,240,222)'; ctx.fillRect(p[0] - 46 * s, p[1] - 22 * s, 92 * s, 44 * s); ctx.fillStyle = 'rgb(180,30,40)'; ctx.font = `${16 * s}px "Bebas Neue", sans-serif`; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText('MANTAS', p[0], p[1] - 8 * s); ctx.fillText('2 → 1 A$', p[0], p[1] + 9 * s); });
      vecTP(put_, t, 'tarifa', { happy: true }, F.tar.x, F.tar.z, { flip: false, after: () => bufandaCuelloOC('tarifa', {}, F.tar.x, 0, F.tar.z, { at: .3, col: [214, 56, 60], t }) });
      vecTP(put_, t, 'botones', { disp: '0', sad: true }, F.bot.x, F.bot.z, { flip: true, after: () => mantaEchadaOC('botones', { disp: '0', sad: true }, F.bot.x, 0, F.bot.z, { at: .55, to: .95, col: [80, 100, 60], flip: true }) }); }
    if (plano === 'patitos') { const fR = ramTP(t, { wide: win(t, S.pio, S.gabardina) }), x = F.ram.x, z = F.ram.z; vecTP(put_, t, 'ramiro', fR, x, z, { flip: false, after: () => { vendaGE('ramiro', fR, x, 0, z, {});
        /* los tres patitos asoman por el cuello de la gabardina */ const cut = PJ(x, -24, z)[1]; ctx.save(); ctx.beginPath(); ctx.rect(-1e4, -1e4, 2e4, cut + 1e4); ctx.clip();
        [[-8, 0], [0, 1], [8, 2]].forEach(([dx, i]) => { const up = sm(seg(t, S.patitos + .4 + i * .3, S.patitos + .9 + i * .3)) * (1 - sm(seg(t, S.gabardina + 1.2 + i * .2, S.gabardina + 1.6 + i * .2))); actor(YA_GE, 'patitoKF', { blink: blinkAt(t, i + 4), wide: win(t, S.pio, S.pio + 1) && i === 1 }, x + dx * .8, 6 + up * 13, z - 2 - i * .1, { shadow: false, flip: dx > 0, noMark: i !== 1, k: .6 }); }); ctx.restore(); } }); }
  } });
  nieve(t, .55, { wind: .3, speed: .8 }); tint('200,214,240', .12);
  postFx(t, { tone: [232, 238, 252], vig: .5 }); fadeTo('#000', cortes * .8); }
