/* =====================================================================
   SOLO PARA TUS VOTOS · LA LLEGADA, LOS TÍTULOS Y LA COPISTERÍA (agente D)
   scenePrologoSV    (SVPRO) el tejado de la Torre, lunes, 23:59: el charco seco, el Gran Escáner que se enciende solo, el fogonazo, la
                     figura gris agachada en el cráter; se levanta; la visión de copia; «...Cuec.»; se va por la puerta de la escalera.
   sceneTitulosSV    (SVTTL) la ranura de una urna vista desde dentro: caen papeletas; una se para: SOLO PARA TUS VOTOS; ¡CLAC!
   sceneCopisteriaSV (SVCOP) la planta 50, turno de noche: «Necesito tu gabardina. Tu fedora. ...Y tu plastificadora.»; se viste; entra de
                     cabeza en la plastificadora y sale rígida y brillante; las gotas le resbalan; tac, tac, tac; «EL VIERNES SE VOTA».
   Lo que escriben otros módulos (copiaDesnudaSV, copiaPlastSV a través de copiaSV, craterSV, chispasSV, fogonazoSV, visionCopiaSV,
   plastificadoraSV y PLAST_SV, percheroSV, dispensadorSV, viseraSV, avisoVotarSV) se llama siempre con guarda y tiene aquí un dibujo de
   reserva sencillo. Lo que suena cae en los instantes de SON_SV (65_musica.js) si ya existen (iniSonSV); si no, sale de las marcas.
   Todo lo de este archivo lleva el sufijo SV y un prefijo de escena (ini, pro, ttl, cop). Todo es función de t.
   ===================================================================== */
LOAD_MO.push(['Imprimiendo las papeletas del título…', () => ttlPaintSV()]);
const INI_SV = {};
/* los instantes exactos del sonido (SON_SV), si ya existen: un número o una lista */
const iniSonSV = (k, def) => (typeof SON_SV !== 'undefined' && SON_SV && SON_SV[k] != null) ? SON_SV[k] : def;
/* un punto del mundo (y = altura en cm) en la pantalla, de 0 a 1; y la caja (para visionCopiaSV) que encierra un rectángulo que mira a cámara */
const iniPantSV = (x, y, z) => { const p = toPx(PJ(x, -y, z)); return [p[0] / W, p[1] / H]; };
const iniCajaSV = (x0, x1, y0, y1, z, txt, t0) => { const a = iniPantSV(x0, y1, z), b = iniPantSV(x1, y0, z); return { x: a[0], y: a[1], w: b[0] - a[0], h: b[1] - a[1], txt, t0 }; };
/* el balanceo de la cartulina: cuántos «tacs» lleva dados en t (con decimales: el camino hacia el siguiente), según la lista de instantes T;
   y lo que ha avanzado (en pasos): cada tac, un paso, con su arranque y su frenada */
function iniFaseSV(t, T) { if (!T || !T.length) return 0; if (t < T[0]) return clamp(1 - (T[0] - t) / .5); let i = 0; while (i < T.length - 1 && t >= T[i + 1]) i++; return i + 1 + (i < T.length - 1 ? (t - T[i]) / (T[i + 1] - T[i]) : 0); }
const iniAvanceSV = f => Math.floor(f) + sm(f - Math.floor(f));
/* ---------- lo de otros módulos, con su dibujo de reserva ---------- */
/* la Copia sin plastificar (copiaDesnudaSV): o.f, o.flip, o.y, o.agachada, o.polvo, o.viste, o.anda */
function iniDesnudaSV(put_, t, x, z, o = {}) { if (typeof copiaDesnudaSV === 'function') return copiaDesnudaSV(put_, t, x, z, o);
  const v = o.viste ?? 0, ag = clamp(o.agachada ?? 0), f = { feet: true, quack: hablaTP('copia', t), ...(v >= .3 ? { spy: true, nohat: v < .62 } : {}), ...(v >= .95 ? { shades: true } : {}), ...(o.anda ? { step: Math.floor(t * 5) % 2 } : {}), ...(ag > .6 ? { blink: true } : {}), ...(o.f || {}) };
  if (ag > .02 && typeof luchador === 'function') luchador(put_, 'copia', f, x, o.y ?? 0, z, { sx: 1 + ag * .1, sy: 1 - ag * .4, flip: o.flip }); else vecTP(put_, t, 'copia', f, x, z, { flip: o.flip, y: o.y ?? 0 }); }
/* el cráter (craterSV): el charco seco, o.quemado, o.humo, o.huellas hacia o.hacia */
function iniElipseSV(x, z, rx, rz, y = -.4) { ctx.beginPath(); for (let i = 0; i < 28; i++) { const th = i / 28 * TAU, p = PJ(x + Math.cos(th) * rx, y, z + Math.sin(th) * rz); i ? ctx.lineTo(p[0], p[1]) : ctx.moveTo(p[0], p[1]); } ctx.closePath(); }
function proCraterSV(t, x, z, o = {}) { if (typeof craterSV === 'function') return craterSV(t, x, z, o); if (z - 110 - CAM.z < 30) return; const q = clamp(o.quemado ?? 0), s = PS(z);
  if (typeof charcoMN === 'function') charcoMN(t, x, z, { seco: 1, pico: 0 }); else { ctx.fillStyle = 'rgb(84,84,92)'; iniElipseSV(x, z, 170, 95); ctx.fill(); }
  ctx.fillStyle = 'rgb(98,98,106)'; iniElipseSV(x, z, 80, 46); ctx.fill();
  if (q > 0) { ctx.strokeStyle = `rgba(14,12,16,${.6 * q})`; ctx.lineWidth = 16 * s; iniElipseSV(x, z, 176, 99); ctx.stroke(); ctx.fillStyle = `rgba(20,18,22,${.45 * q})`; iniElipseSV(x, z, 64, 36); ctx.fill(); }
  if (o.huellas > 0 && o.hacia) { const [hx, hz] = o.hacia, d = Math.hypot(hx - x, hz - z), n = Math.floor(d / 30), ux = (hx - x) / d, uz = (hz - z) / d; ctx.fillStyle = 'rgba(40,40,48,.7)';
    for (let i = 3; i < n * clamp(o.huellas); i++) { const px = x + ux * i * 30 - uz * (i % 2 ? 7 : -7), pz = z + uz * i * 30 + ux * (i % 2 ? 7 : -7), P = poly3([[px + ux * 8, -.5, pz + uz * 8], [px - ux * 5 - uz * 6, -.5, pz - uz * 5 + ux * 6], [px - ux * 5 + uz * 6, -.5, pz - uz * 5 - ux * 6]]); if (P) ctx.fill(P); } }
  if (o.humo > 0) humoSube(t, x, -4, z, { n: 9, per: 3.6, h: 260, r: 70, wx: 70, a: .34 * clamp(o.humo), col: [176, 176, 186], seed: 320 }); }
/* la estática (chispasSV): arcos finos sobre un objeto; y = altura en cm */
function proChispasSV(t, x, y, z, k = 1, o = {}) { if (typeof chispasSV === 'function') return chispasSV(t, x, y, z, k, o); const a = o.a ?? 1; if (a <= .02 || z - CAM.z < 20) return; const fr = Math.floor(t * 22), s = PS(z) * k;
  ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.lineCap = 'round'; ctx.lineJoin = 'round';
  for (let i = 0; i < 4; i++) { if (hsh(fr, i * 7 + 1) > .5) continue; const p = PJ(x + (hsh(fr, i + 2) - .5) * (o.w ?? 220) * k, -(y + (hsh(fr, i + 3) - .5) * (o.h ?? 150) * k), z); let px = p[0], py = p[1]; ctx.beginPath(); ctx.moveTo(px, py);
    for (let j = 0; j < 5; j++) { px += (hsh(fr * 3 + j, i + 4) - .5) * (o.w ?? 220) * .26 * s; py += (hsh(fr * 3 + j, i + 5) - .25) * (o.h ?? 150) * .3 * s; ctx.lineTo(px, py); } ctx.strokeStyle = `rgba(206,255,232,${.9 * a})`; ctx.lineWidth = Math.max(1 / U, 1.5 * s); ctx.stroke(); }
  ctx.restore(); }
/* el fogonazo (fogonazoSV), en pantalla: la barra que barre, el blanco y la persistencia con rayas */
function proFogonazoSV(t, t0, o = {}) { if (typeof fogonazoSV === 'function') return fogonazoSV(t, t0, o); const a = t - t0; if (a < 0 || a > 1.6) return; ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0);
  if (a < .35) { const y = a / .35 * H, g = ctx.createLinearGradient(0, y - H * .5, 0, y + H * .03); g.addColorStop(0, 'rgba(214,255,236,0)'); g.addColorStop(.9, 'rgba(226,255,242,.5)'); g.addColorStop(.97, 'rgba(255,255,255,1)'); g.addColorStop(1, 'rgba(214,255,236,0)'); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H); }
  else if (a < .43) { ctx.fillStyle = '#fff'; ctx.fillRect(0, 0, W, H); }
  else { const u = (a - .43) / 1.17, al = Math.pow(1 - u, 2); ctx.fillStyle = `rgba(232,255,244,${al})`; ctx.fillRect(0, 0, W, H); ctx.fillStyle = `rgba(20,24,22,${.22 * al})`; const fr = Math.floor(t * 30); for (let i = 0; i < 40; i++) ctx.fillRect(0, hsh(i, fr) * H, W, 1 + hsh(i, 9) * 3); }
  ctx.restore(); T0(); }
/* la visión de copia (visionCopiaSV), en pantalla, encima de la escena ya pintada: o.a, o.cajas [{x, y, w, h, txt, t0}…]. Las líneas las escribe iniLineasSV */
function iniVisionSV(t, o = {}) { if (typeof visionCopiaSV === 'function') return visionCopiaSV(t, o); const a = clamp(o.a ?? 1); if (a <= .01) return; const k = insK(), V = 'rgb(190,246,206)', letras = (s, t0) => s.slice(0, Math.max(0, Math.floor((t - t0) * 30)));
  ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = a; ctx.globalCompositeOperation = 'saturation'; ctx.fillStyle = 'rgb(128,128,128)'; ctx.fillRect(0, 0, W, H);
  ctx.globalCompositeOperation = 'multiply'; ctx.fillStyle = 'rgb(196,212,200)'; ctx.fillRect(0, 0, W, H); ctx.globalCompositeOperation = 'source-over';
  ctx.fillStyle = 'rgba(10,14,12,.16)'; for (let y = 0; y < H; y += 4 * k) ctx.fillRect(0, y, W, 1.4 * k);
  { const y = ((t * .42) % 1) * H * 1.15 - H * .08, g = ctx.createLinearGradient(0, y - 90 * k, 0, y + 8 * k); g.addColorStop(0, 'rgba(220,255,236,0)'); g.addColorStop(.92, 'rgba(226,255,240,.34)'); g.addColorStop(1, 'rgba(226,255,240,0)'); ctx.fillStyle = g; ctx.fillRect(0, y - 90 * k, W, 100 * k); }
  ctx.strokeStyle = V; ctx.lineWidth = 3 * k; const m = 34 * k, L = 54 * k; for (const [sx, sy] of [[0, 0], [1, 0], [0, 1], [1, 1]]) { const x = sx ? W - m : m, y = sy ? H - m : m, dx = sx ? -L : L, dy = sy ? -L : L; ctx.beginPath(); ctx.moveTo(x + dx, y); ctx.lineTo(x, y); ctx.lineTo(x, y + dy); ctx.stroke(); }
  ctx.textBaseline = 'middle'; ctx.textAlign = 'left'; ctx.fillStyle = V;
  for (const c of (o.cajas || [])) { if (t < c.t0) continue; const u = clamp((t - c.t0) / .14), x = c.x * W, y = c.y * H, w = c.w * W, h = c.h * H; ctx.globalAlpha = a * (u < 1 ? .5 + .5 * (Math.floor(t * 30) % 2) : 1); ctx.lineWidth = 2.4 * k; ctx.strokeRect(x - (1 - u) * 14 * k, y - (1 - u) * 14 * k, w + (1 - u) * 28 * k, h + (1 - u) * 28 * k);
    ctx.font = `700 ${24 * k}px "Space Mono", monospace`; const s = letras(c.txt, c.t0 + .1), tw = ctx.measureText(s).width, tx = Math.min(W - tw - 20 * k, Math.max(10 * k, x)), ty = y > 60 * k ? y - 20 * k : y + h + 22 * k; if (s) { ctx.fillStyle = 'rgba(8,14,10,.72)'; ctx.fillRect(tx - 6 * k, ty - 16 * k, tw + 12 * k, 32 * k); ctx.fillStyle = V; ctx.fillText(s, tx, ty + 1 * k); } }
  ctx.restore(); T0(); }
/* las lecturas de la visión de copia, abajo a la izquierda, en letra grande (las de visionCopiaSV miden 24 milésimas del alto: en un plano de
   tres segundos no da tiempo a leerlas): L = [[t0, 'TEXTO'], …], cada una se escribe sola */
function iniLineasSV(t, L, a = 1, px0 = 40) { const k = insK(), px = px0 * k, Ls = L.filter(l => t >= l[0]); if (!Ls.length || a <= .01) return; ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0);
  Ls.forEach(([t0, txt], i) => { const y = H * .87 - (Ls.length - 1 - i) * px * 1.5; if (typeof visionTxtSV === 'function') visionTxtSV(txt, 74 * k, y, px, t - t0, { fondo: true, cursor: i === Ls.length - 1, a });
    else { ctx.globalAlpha = a; ctx.font = `700 ${px}px "Space Mono", monospace`; ctx.textAlign = 'left'; ctx.textBaseline = 'middle'; ctx.fillStyle = 'rgb(190,255,214)'; ctx.fillText(txt.slice(0, Math.max(0, Math.floor((t - t0) * 30))), 74 * k, y); } });
  ctx.restore(); T0(); }
/* la plastificadora A3 (plastificadoraSV): o.piloto, o.calor, o.pasa. Y sus medidas (PLAST_SV) */
const copPlMedSV = () => { const P = (typeof PLAST_SV !== 'undefined' && PLAST_SV) ? PLAST_SV : { w: 220, h: 110, entrada: -153, salida: 153, bandeja: 80 }; return { ...P, by: P.bandeja ?? 80 }; };
function copPlastSV(t, x, z, o = {}) { if (typeof plastificadoraSV === 'function') return plastificadoraSV(t, x, z, o); if (z - 40 - CAM.z < 30) return; const zf = z - 32.3, s = PS(zf), pasa = o.pasa, gira = pasa > 0 && pasa < 1 ? t * 9 : 0;
  sombraContacto(x - 116, x + 116, z - 34, z + 34, { r: 16, a: .42 });
  box3({ x0: x - 100, x1: x + 100, y0: -52, y1: 0, z0: z - 30, z1: z + 30 }, { front: [116, 120, 130], top: [140, 144, 152], left: [94, 98, 108], right: [94, 98, 108] });
  for (const lado of [-1, 1]) box3({ x0: x + (lado < 0 ? -196 : 110), x1: x + (lado < 0 ? -110 : 196), y0: -74, y1: -69, z0: z - 27, z1: z + 27 }, { front: [150, 152, 160], top: [182, 184, 192], left: [130, 132, 140], right: [130, 132, 140] });
  /* la Copia, pasando: tumbada, de cabeza; a la izquierda, mate; a la derecha, con su funda */
  const copia = () => { if (pasa == null) return; const c = elencoCanvas('copia', { spy: true, shades: true }), cell = pxCell('copia', z - 4), cxw = lerp(x - 153, x + 153, clamp(pasa)), [fx, fy] = pxFoot(cxw, 78, z - 4), hw = c.height * cell / 2, hh = c.width * cell / 2;
    ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.imageSmoothingEnabled = false; ctx.translate(Math.round(fx), Math.round(fy - hh)); ctx.rotate(PI / 2); ctx.drawImage(c, -hh, -hw, c.width * cell, c.height * cell); ctx.restore(); T0();
    const xm = toPx(PJ(x, 0, z - 4))[0]; if (fx + hw > xm) { ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.beginPath(); ctx.rect(xm, 0, W, H); ctx.clip(); ctx.fillStyle = 'rgba(214,232,250,.2)'; ctx.strokeStyle = 'rgba(250,252,255,.95)'; ctx.lineWidth = Math.max(1.5, cell * .5); ctx.beginPath(); ctx.roundRect(fx - hw - cell * 2, fy - hh * 2 - cell * 2, hw * 2 + cell * 4, hh * 2 + cell * 4, cell * 3); ctx.fill(); ctx.stroke();
      ctx.beginPath(); ctx.roundRect(fx - hw - cell * 2, fy - hh * 2 - cell * 2, hw * 2 + cell * 4, hh * 2 + cell * 4, cell * 3); ctx.clip(); const bx = fx - hw + ((t * .8) % 1) * hw * 3; ctx.fillStyle = 'rgba(255,255,255,.4)'; ctx.beginPath(); ctx.moveTo(bx, fy - hh * 2 - cell * 2); ctx.lineTo(bx + cell * 4, fy - hh * 2 - cell * 2); ctx.lineTo(bx - cell * 6, fy + cell * 2); ctx.lineTo(bx - cell * 10, fy + cell * 2); ctx.fill(); ctx.restore(); T0(); } };
  copia();
  box3({ x0: x - 110, x1: x + 110, y0: -110, y1: -52, z0: z - 32, z1: z + 32 }, { front: [198, 200, 204], top: [216, 218, 222], left: [160, 162, 170], right: [160, 162, 170] });
  { const a = PJ(x - 50, -102, zf), b = PJ(x + 50, -62, zf); ctx.fillStyle = 'rgb(26,28,36)'; ctx.fillRect(a[0], a[1], b[0] - a[0], b[1] - a[1]);
    if (pasa > .2 && pasa < .8) { const m0 = PJ(x - 50, -78, zf), m1 = PJ(x + 50, -72, zf); ctx.fillStyle = 'rgb(150,150,156)'; ctx.fillRect(m0[0], m0[1], m1[0] - m0[0], m1[1] - m0[1]); }
    for (const [dx, yy, sg] of [[-18, 88, 1], [-18, 64, -1], [18, 88, 1], [18, 64, -1]]) { const c = PJ(x + dx, -yy, zf), r = 11 * s; ctx.fillStyle = 'rgb(92,96,108)'; ctx.beginPath(); ctx.arc(c[0], c[1], r, 0, TAU); ctx.fill(); ctx.strokeStyle = 'rgb(180,184,196)'; ctx.lineWidth = Math.max(1 / U, 1.6 * s); ctx.beginPath(); ctx.moveTo(c[0], c[1]); ctx.lineTo(c[0] + Math.cos(gira * sg) * r, c[1] + Math.sin(gira * sg) * r); ctx.stroke(); }
    ctx.strokeStyle = 'rgb(120,124,134)'; ctx.lineWidth = Math.max(1 / U, 2.4 * s); ctx.strokeRect(a[0], a[1], b[0] - a[0], b[1] - a[1]); ctx.fillStyle = 'rgba(200,220,255,.1)'; ctx.fillRect(a[0], a[1], (b[0] - a[0]) * .3, b[1] - a[1]); }
  { const p = PJ(x + 84, -96, zf), verde = o.piloto === 'verde'; ctx.fillStyle = verde ? 'rgb(110,240,140)' : o.piloto === 'rojo' ? 'rgb(255,70,60)' : 'rgb(70,40,40)'; ctx.beginPath(); ctx.arc(p[0], p[1], 4 * s, 0, TAU); ctx.fill(); if (o.piloto) LGT(p[0], p[1], 26 * s, verde ? '110,240,140' : '255,70,60', .5);
    const q = PJ(x - 80, -57, zf); ctx.fillStyle = 'rgb(60,62,72)'; ctx.font = `700 ${Math.max(3, 5.4 * s)}px "Space Mono", monospace`; ctx.textAlign = 'left'; ctx.textBaseline = 'middle'; ctx.fillText('PLASTIFICADORA A3 · USO INTERNO', q[0], q[1]); }
  if (o.calor > 0) humoSube(t, x + 30, -112, z, { n: 5, per: 2.6, h: 90, r: 26, wx: 14, a: .2 * clamp(o.calor), col: [240, 240, 246], seed: 322 }); }
/* el perchero de objetos perdidos (percheroSV): o.gabardina, o.fedora, o.gafas */
function copPercheroSV(t, x, z, o = {}) { if (typeof percheroSV === 'function') return percheroSV(t, x, z, o); if (z - CAM.z < 30) return; const s = PS(z), P = (dx, y) => PJ(x + dx, -y, z), lw = w => Math.max(1 / U, w * s);
  sombraContacto(x - 22, x + 22, z - 14, z + 14, { r: 10, a: .4, round: true }); ctx.lineCap = 'round'; ctx.strokeStyle = 'rgb(70,60,54)'; ctx.lineWidth = lw(4); ctx.beginPath(); ctx.moveTo(...P(0, 0)); ctx.lineTo(...P(0, 172)); ctx.moveTo(...P(-22, 0)); ctx.lineTo(...P(22, 0)); for (const d of [-1, 1]) { ctx.moveTo(...P(0, 160)); ctx.lineTo(...P(d * 20, 170)); ctx.moveTo(...P(0, 132)); ctx.lineTo(...P(d * 16, 140)); } ctx.stroke(); ctx.lineCap = 'butt';
  { const a = P(-36, 204), b = P(36, 184); ctx.fillStyle = 'rgb(240,236,222)'; ctx.fillRect(a[0], a[1], b[0] - a[0], b[1] - a[1]); ctx.fillStyle = 'rgb(60,56,60)'; ctx.font = `700 ${Math.max(3, 7 * s)}px "Space Mono", monospace`; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText('OBJETOS PERDIDOS', (a[0] + b[0]) / 2, (a[1] + b[1]) / 2); }
  if (o.gabardina !== false) { const a = P(4, 140), b = P(34, 86); ctx.fillStyle = 'rgb(196,164,112)'; ctx.fillRect(a[0], a[1], b[0] - a[0], b[1] - a[1]); ctx.fillStyle = 'rgb(148,116,74)'; ctx.fillRect(a[0] + (b[0] - a[0]) * .44, a[1], (b[0] - a[0]) * .12, b[1] - a[1]); }
  if (o.fedora !== false) { const a = P(-34, 176), b = P(-8, 170), c = P(-28, 186), d = P(-14, 176); ctx.fillStyle = 'rgb(74,64,60)'; ctx.fillRect(a[0], a[1], b[0] - a[0], b[1] - a[1]); ctx.fillRect(c[0], c[1], d[0] - c[0], d[1] - c[1]); }
  if (o.gafas !== false) { const a = P(-26, 138), b = P(-8, 132); ctx.fillStyle = 'rgb(34,32,40)'; ctx.fillRect(a[0], a[1], b[0] - a[0], b[1] - a[1]); } }
/* el dispensador de agua (dispensadorSV): o.lado (−1: el caño a la izquierda), o.gotea, o.sobre, o.charco, o.burbuja. Y sus medidas (DISP_SV) */
const copDispMedSV = () => (typeof DISP_SV !== 'undefined' && DISP_SV) ? DISP_SV : { grifo: 31, alto: 74, delante: 4 };
function copDispensadorSV(t, x, z, o = {}) { if (typeof dispensadorSV === 'function') return dispensadorSV(t, x, z, o); if (z - CAM.z < 30) return; const s = PS(z - 4), D = copDispMedSV(), lado = o.lado ?? -1, gx = x + lado * D.grifo, ch = clamp(o.charco ?? o.gotea ?? 0);
  if (ch > .02) { ctx.fillStyle = 'rgba(60,84,120,.4)'; iniElipseSV(gx, z - D.delante, 13 * ch, 8 * ch); ctx.fill(); }
  sombraContacto(x - 20, x + 20, z - 18, z + 18, { r: 10, a: .4 }); box3({ x0: x - 18, x1: x + 18, y0: -104, y1: 0, z0: z - 16, z1: z + 16 }, { front: [226, 228, 232], top: [240, 242, 246], left: [190, 192, 200], right: [190, 192, 200] });
  { const a = PJ(x - 15, -158, z), b = PJ(x + 15, -104, z); ctx.fillStyle = 'rgba(96,160,226,.85)'; ctx.beginPath(); ctx.roundRect(a[0], a[1], b[0] - a[0], b[1] - a[1], 5 * s); ctx.fill(); ctx.fillStyle = 'rgba(210,236,255,.5)'; ctx.fillRect(a[0] + 4 * s, a[1] + 6 * s, 4 * s, (b[1] - a[1]) * .7); }
  { const p = PJ(x + lado * 16, -(D.alto + 3), z - D.delante), q = PJ(gx, -(D.alto + 3), z - D.delante); ctx.strokeStyle = 'rgb(200,206,216)'; ctx.lineWidth = Math.max(1 / U, 3 * s); ctx.beginPath(); ctx.moveTo(p[0], p[1]); ctx.lineTo(q[0], q[1]); ctx.stroke();
    const g = clamp(o.gotea ?? 0); if (g > 0) { const u = ((t / lerp(1.5, .62, g)) % 1 + 1) % 1, r = PJ(gx, -lerp(D.alto, o.sobre ?? 0, u * u), z - D.delante); ctx.fillStyle = 'rgba(214,236,255,.95)'; ctx.beginPath(); ctx.arc(r[0], r[1], 1.8 * s, 0, TAU); ctx.fill(); } } }
/* la visera verde del encargado (viseraSV), sobre el sprite */
function copViseraSV(id, f, x, y, z, o = {}) { if (typeof viseraSV === 'function') return viseraSV(id, f, x, y, z, o); if (z - CAM.z < 15) return; const C = coronaTP(id, f, x, y, z, o), c = C.cell, d = o.flip ? -1 : 1;
  ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.fillStyle = 'rgb(28,96,62)'; ctx.fillRect(Math.round(C.x - C.w * c * .46), Math.round(C.y + c * 2), Math.round(C.w * c * .92), c * 2); ctx.fillStyle = 'rgb(46,150,96)'; ctx.fillRect(Math.round(C.x + (d > 0 ? 0 : -C.w * c * .62)), Math.round(C.y + c * 4), Math.round(C.w * c * .62), c * 2); ctx.restore(); T0(); }
/* el aviso de la pared (avisoVotarSV): un folio escrito a mano; y = altura del centro */
function copAvisoSV(x, y, z, k = 1) { if (typeof avisoVotarSV === 'function') return avisoVotarSV(x, y, z, k); if (z - CAM.z < 20) return; const p = PJ(x, -y, z), s = PS(z) * k, w = 29.7 * s, h = 21 * s;
  ctx.save(); ctx.translate(p[0], p[1]); ctx.rotate(.022); ctx.fillStyle = 'rgba(20,20,30,.3)'; ctx.fillRect(-w / 2 + .8 * s, -h / 2 + .8 * s, w, h); ctx.fillStyle = 'rgb(248,246,238)'; ctx.fillRect(-w / 2, -h / 2, w, h);
  ctx.fillStyle = 'rgba(236,226,170,.8)'; ctx.fillRect(-4 * s, -h / 2 - 1.4 * s, 8 * s, 3.4 * s); ctx.fillStyle = 'rgb(36,48,130)'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.font = `700 ${3.4 * s}px "Caveat", cursive`; ctx.fillText('EL VIERNES SE VOTA.', 0, -2 * s); ctx.font = `600 ${2.8 * s}px "Caveat", cursive`; ctx.fillText('(Falta saber qué es.)', 0, 4.6 * s); ctx.restore(); }

/* =====================================================================
   LA LLEGADA · el tejado de la Torre Sinergia, lunes 11 de enero, 23:59
   La continuación de sceneTejadoMN: el mismo tejado, de noche; el Gran Escáner oxidado y la consola rota; el charco de tóner (TEJ_MN.CH), ya
   seco. Nuevo: la caseta de la escalera, a la derecha, con su puerta de chapa entornada y su luz. Planos: el tejado · el charco · el
   escáner con estática · la consola que parpadea («TRABAJO EN COLA · COPIAS: 1») · el fogonazo · el cráter desde arriba · la figura
   agachada · se levanta (desde el suelo) · la visión de copia (panorámica) · «...Cuec.» · la puerta. Corte a negro.
   ===================================================================== */
const PRO_SV = { CH: typeof TEJ_MN !== 'undefined' ? TEJ_MN.CH : [-60, 540], CAS: { x0: 610, x1: 800, z0: 640, z1: 820, h: 232, px: 706, pw: 46, ph: 192 } };
/* la caseta de la escalera: hormigón con regueros, alero, la puerta de chapa (bisagras a la derecha; ab = 0 cerrada … 1 abierta del todo),
   el hueco con la luz de la escalera, un rótulo y un aplique enjaulado encima */
function proCasetaSV(t, ab) { const K = PRO_SV.CAS, zf = K.z0; if (zf - CAM.z < 40) return; const s = PS(zf), dx0 = K.px - K.pw, dx1 = K.px + K.pw;
  sombraContacto(K.x0 - 6, K.x1 + 6, K.z0 - 6, K.z1 + 6, { r: 24, a: .45 });
  box3({ x0: K.x0, x1: K.x1, y0: -K.h, y1: 0, z0: K.z0, z1: K.z1 }, { front: [136, 136, 146], top: [158, 158, 166], left: [104, 104, 116], right: [104, 104, 116] });
  box3({ x0: K.x0 - 9, x1: K.x1 + 9, y0: -K.h - 9, y1: -K.h, z0: K.z0 - 12, z1: K.z1 + 6 }, { front: [112, 112, 124], top: [150, 150, 160], left: [92, 92, 104], right: [92, 92, 104] });
  for (let i = 0; i < 9; i++) { const x = lerp(K.x0 + 6, K.x1 - 6, hsh(i, 61)), len = 40 + hsh(i, 62) * 120, p = PJ(x, -K.h, zf - .2), q = PJ(x, -K.h + len, zf - .2), w = (3 + hsh(i, 63) * 6) * s, g = ctx.createLinearGradient(0, p[1], 0, q[1]); g.addColorStop(0, 'rgba(50,50,64,.34)'); g.addColorStop(1, 'rgba(50,50,64,0)'); ctx.fillStyle = g; ctx.fillRect(p[0] - w / 2, p[1], w, q[1] - p[1]); }
  /* el marco y el hueco: la escalera que baja, iluminada */
  const a = PJ(dx0, -K.ph, zf - .3), b = PJ(dx1, 0, zf - .3), w = b[0] - a[0], h = b[1] - a[1]; ctx.fillStyle = 'rgb(60,62,74)'; ctx.fillRect(a[0] - 5 * s, a[1] - 5 * s, w + 10 * s, h + 5 * s);
  { const g = ctx.createLinearGradient(0, a[1], 0, b[1]); g.addColorStop(0, 'rgb(250,238,176)'); g.addColorStop(.6, 'rgb(214,200,136)'); g.addColorStop(1, 'rgb(130,122,84)'); ctx.fillStyle = g; ctx.fillRect(a[0], a[1], w, h);
    ctx.fillStyle = 'rgba(70,64,44,.55)'; for (let i = 0; i < 4; i++) ctx.fillRect(a[0] + i * 7 * s, b[1] - (10 + i * 9) * s, w - i * 7 * s, 2.4 * s); ctx.strokeStyle = 'rgba(70,64,44,.7)'; ctx.lineWidth = Math.max(1 / U, 2.2 * s); ctx.beginPath(); ctx.moveTo(a[0] + 6 * s, b[1] - 74 * s); ctx.lineTo(b[0], b[1] - 112 * s); ctx.stroke(); }
  /* la hoja de chapa */
  { const an = clamp(ab) * PI / 2, ex = dx1 - 2 * K.pw * Math.cos(an), ez = zf - .5 - 2 * K.pw * Math.sin(an), P = poly3([[dx1, 0, zf - .5], [dx1, -K.ph, zf - .5], [ex, -K.ph, ez], [ex, 0, ez]]);
    if (P) { ctx.fillStyle = 'rgb(84,90,104)'; ctx.fill(P); ctx.strokeStyle = 'rgba(24,26,34,.85)'; ctx.lineWidth = Math.max(1 / U, 1.6 * s); ctx.stroke(P); const m = PJ(lerp(dx1, ex, .82), -96, lerp(zf, ez, .82)); ctx.fillStyle = 'rgb(176,180,190)'; ctx.fillRect(m[0] - 3 * s, m[1] - 1.5 * s, 9 * s, 3 * s);
      const r0 = PJ(lerp(dx1, ex, .1), -K.ph + 8, lerp(zf, ez, .1)), r1 = PJ(lerp(dx1, ex, .9), -8, lerp(zf, ez, .9)); ctx.strokeStyle = 'rgba(130,136,150,.5)'; ctx.lineWidth = Math.max(.6 / U, 1 * s); ctx.strokeRect(r0[0], r0[1], r1[0] - r0[0], r1[1] - r0[1]); } }
  /* el rótulo y el aplique */
  { const p = PJ(K.x0 + 34, -150, zf - .4); ctx.fillStyle = 'rgb(226,222,206)'; ctx.fillRect(p[0] - 26 * s, p[1] - 9 * s, 52 * s, 18 * s); ctx.fillStyle = 'rgb(50,52,64)'; ctx.font = `${Math.max(3, 9.5 * s)}px "Bebas Neue", sans-serif`; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText('ESCALERA', p[0], p[1] - 2 * s); ctx.font = `${Math.max(2, 5 * s)}px "Bebas Neue", sans-serif`; ctx.fillText('PLANTAS 100 – 1', p[0], p[1] + 5 * s);
    const l = PJ(K.px, -212, zf - 8); ctx.fillStyle = 'rgb(50,52,62)'; ctx.fillRect(l[0] - 8 * s, l[1] - 7 * s, 16 * s, 5 * s); ctx.fillStyle = 'rgb(255,240,190)'; ctx.beginPath(); ctx.arc(l[0], l[1] + 2 * s, 5 * s, 0, TAU); ctx.fill(); ctx.strokeStyle = 'rgb(40,42,50)'; ctx.lineWidth = Math.max(.6 / U, .9 * s); ctx.strokeRect(l[0] - 6.5 * s, l[1] - 3 * s, 13 * s, 11 * s); } }
/* su luz (después del velo de la noche): el aplique, el charco de luz en la grava y la cuña que sale por la rendija */
function proCasetaLuzSV(t, ab) { const K = PRO_SV.CAS, zf = K.z0; if (zf - CAM.z < 40) return; const s = PS(zf), l = PJ(K.px, -206, zf - 8), f = PJ(K.px - 10, 0, zf - 50), k = .9 + .1 * Math.sin(t * 13) * Math.sin(t * 3.1);
  LGT(l[0], l[1], 190 * s, '255,224,150', .42 * k); LGF(l[0], l[1], 20 * s, '255,246,210', .8 * k); LGT(f[0], f[1], 170 * s, '255,214,140', .2 * k);
  const dx0 = K.px - K.pw, an = clamp(ab) * PI / 2, ex = K.px + K.pw - 2 * K.pw * Math.cos(an), P = poly3([[dx0, -.6, zf], [ex, -.6, zf], [ex - 60, -.6, zf - 330], [dx0 - 190 - ab * 160, -.6, zf - 330]]);
  if (P) { const p0 = PJ(dx0, 0, zf), p1 = PJ(dx0 - 80, 0, zf - 330), g = ctx.createLinearGradient(0, p0[1], 0, p1[1]); g.addColorStop(0, `rgba(255,230,160,${.34 * k})`); g.addColorStop(1, 'rgba(255,230,160,0)'); ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.fillStyle = g; ctx.fill(P); ctx.restore(); } }
/* la consola rota, que parpadea: sobre la pantalla en negro de tejConsolaMN */
function proConsolaSV(t, on) { if (on <= 0) return; const C = TJ.CON, z = C.z + 9.4; if (z - CAM.z < 30) return; const a = PJ(C.x - 67, -151, z), b = PJ(C.x + 67, -83, z), s = PS(z), fr = Math.floor(t * 14), cx = (a[0] + b[0]) / 2;
  ctx.save(); ctx.beginPath(); ctx.rect(a[0], a[1], b[0] - a[0], b[1] - a[1]); ctx.clip(); ctx.fillStyle = `rgba(60,150,96,${.16 * on})`; ctx.fillRect(a[0], a[1], b[0] - a[0], b[1] - a[1]);
  ctx.fillStyle = `rgba(130,255,176,${on})`; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.font = `700 ${Math.max(3, 11 * s)}px "Space Mono", monospace`; const dx = hsh(fr, 5) < .25 ? (hsh(fr, 6) - .5) * 14 * s : 0;
  ctx.fillText('TRABAJO EN COLA', cx + dx, a[1] + 17 * s); ctx.font = `700 ${Math.max(4, 19 * s)}px "Space Mono", monospace`; ctx.fillText('COPIAS: 1', cx - dx, a[1] + 40 * s); ctx.fillRect(a[0] + 12 * s, b[1] - 12 * s, (b[0] - a[0] - 24 * s) * (.5 + .5 * hsh(fr, 7)), 4 * s);
  ctx.fillStyle = 'rgba(10,14,12,.55)'; for (let i = 0; i < 5; i++) ctx.fillRect(a[0], a[1] + hsh(i, fr) * (b[1] - a[1]), b[0] - a[0], (1 + hsh(i, 8) * 4) * s); ctx.restore();
  LGT(cx, (a[1] + b[1]) / 2, 150 * s, '120,255,170', .22 * on); }
/* polvo de tóner que arrastra el viento a ras de suelo */
function proPolvoSV(t, x, z, a) { if (a <= .01) return; ctx.fillStyle = `rgba(150,150,160,${.5 * a})`; for (let i = 0; i < 26; i++) { const u = ((t * (.12 + hsh(i, 71) * .1) + hsh(i, 72)) % 1), xx = x - 260 + u * 620, zz = z - 110 + hsh(i, 73) * 220; if (zz - CAM.z < 30) continue; const p = PJ(xx, -(2 + Math.abs(Math.sin(u * 9 + i)) * 10), zz), s = PS(zz); ctx.globalAlpha = Math.sin(u * PI); ctx.fillRect(p[0], p[1], (2 + hsh(i, 74) * 5) * s, 1.1 * s); } ctx.globalAlpha = 1; }
function scenePrologoSV(t) { T_TP = t; SOL.on = 0; const S = SVPRO, Q = PRO_SV, [CX, CZ] = Q.CH, K = Q.CAS, E = TJ.ESC, C = TJ.CON;
  /* los instantes: la estática, el fogonazo (TF: la barra empieza a barrer; TB: el blanco), los cuatro golpes de chapa (CH: el segundo, cuando se
     levanta), el «cuec» y el corte a negro */
  const TF = iniSonSV('fogonazo', S.fogonazo + .1), TB = iniSonSV('fogBlanco', TF + .35), EST = iniSonSV('estatica', [S.chispa + .2, TF]), CH = iniSonSV('chapasPro', [S.alza - 2.4, S.alza, S.alza + 2.4, S.alza + 4.8]), TCU = iniSonSV('cuec', S.cuec + .3), TV = Math.min(CH[2], S.vision), TQ = S.cuec - .15, negro = S.END - .5;
  if (t >= negro) { fill('#000'); return; }
  /* el escáner: muerto; con la estática, la barra parpadea; se carga; después del fogonazo, se apaga despacio */
  const fr = Math.floor(t * 17), est = t >= EST[0] && t < TB, carga = seg(t, TF - .6, TF), pw = t < EST[0] ? 0 : t < TF - .6 ? (hsh(fr, 7) < .4 ? .25 + .6 * hsh(fr, 8) : 0) * seg(t, EST[0], EST[0] + .5) : t < TB ? lerp(.5, 1, carga) : .7 * Math.pow(1 - seg(t, TB, TB + 2.4), 2);
  const con = t >= EST[0] + .1 && t < TB ? (hsh(Math.floor(t * 13), 3) < .66 ? 1 : .45) : 0, hay = t >= TB, humo = hay ? 1 - .7 * seg(t, CH[1], S.cuec) : 0;
  /* la Copia: agachada en el cráter; se levanta (despacio: cinco posturas); echa a andar hacia la puerta, que el viento tiene entornada */
  const ag = 1 - seg(t, CH[1] + .3, CH[1] + 2.0), DX = K.px - K.pw + 17, DZ = K.z0 - 12, ux = t < S.puerta ? seg(t, S.cuecE + .1, S.puerta) * .05 : lerp(.56, 1, seg(t, S.puerta + .1, negro - .2)), X = lerp(CX, DX, ux), Z = lerp(CZ, DZ, ux), anda = t > S.cuecE + .1 && ux < 1,
    ab = .3 + .03 * Math.sin(t * 2.3) + .42 * sm(seg(t, negro - 1.0, negro - .4));
  /* los planos */
  const general = cEnc(60, 800, .9, -170, 70, -520, -215), charco = cEnc(CX, CZ, 2.5, -10, 90, CZ - 460, -170), escaner = cEnc(180, 900, 1.7, -190, 10, 240, -150), consola = cEnc(C.x, C.z, 6.2, -117, 0, C.z - 280, -112), alto = cEnc(CX + 14, CZ, 4.0, 0, 90, CZ - 380, -400),
    figura = cEnc(CX + 6, CZ, 7.2, -22, 90, CZ - 290, -34), suelo = cEnc(CX + 22, CZ, 7.4, -30, 215, CZ - 190, -6), suelo2 = cEnc(CX + 22, CZ, 8.4, -30, 110, CZ - 190, -6), panA = cEnc(-230, 1300, 1.3, -170, 60, 200, -74), panB = cEnc(K.px - 70, 1300, 1.3, -150, 60, 200, -74),
    cuec = cuTP('copia', CX, CZ, 1.08, { d: 300, dx: 10 }), puerta = cEnc(545, 615, 2.6, -64, 120, 70, -92);
  camSet(planoTP(t, [[S.A, t2 => camKeys(t2, [[S.A, push(general, .94)], [S.charco, general]])], [S.charco, t2 => camKeys(t2, [[S.charco, charco], [S.chispa, push(charco, 1.1)]])],
    [S.chispa, t2 => camKeys(t2, [[S.chispa, escaner], [S.chispa + 1.3, push(escaner, 1.05)]])], [S.chispa + 1.3, t2 => camKeys(t2, [[S.chispa + 1.3, consola], [S.fogonazo, push(consola, 1.06)]])], [S.fogonazo, t2 => camKeys(t2, [[S.fogonazo, push(general, 1.06)], [TB, push(general, 1.12)]])],
    [TB, t2 => camKeys(t2, [[TB, alto], [CH[0], push(alto, 1.12)]])], [CH[0], t2 => camKeys(t2, [[CH[0], figura], [CH[1], push(figura, 1.08)]])], [CH[1], t2 => camKeys(t2, [[CH[1] + .2, suelo], [CH[1] + 2.2, suelo2]])],
    [TV, t2 => camKeys(t2, [[TV, panA], [TQ - .7, panB]])], [TQ, t2 => camKeys(t2, [[TQ, cuec], [S.puerta, push(cuec, 1.06)]])], [S.puerta, t2 => camKeys(t2, [[S.puerta, puerta], [negro, push(puerta, 1.1)]])]]));
  const pov = t >= TV && t < TQ;
  fill('#000');
  drawTejado(t, { dawn: 0, prog: 0, esc: { power: pw, recoil: t < TB ? carga : 0 }, items: put_ => {
    put_(E.z - 72, () => { tejOxidoMN(); if (est) { proChispasSV(t, E.x, 330, E.z - 72, 1, { w: 440, h: 64, n: 6 }); proChispasSV(t, E.x, 210, E.z - 22, 1, { w: 44, h: 170, n: 3, seed: 5 }); proChispasSV(t, E.x, 70, E.z - 62, 1, { w: 260, h: 96, n: 4, seed: 9 }); }
      if (hay) humoSube(t, E.x - 60, -362, E.z - 20, { n: 7, per: 4.4, h: 260, r: 70, wx: 80, a: .26 * (1 - .6 * seg(t, TB + 3, S.END)), col: [190, 190, 204], seed: 318 }); });
    put_(C.z + 20, () => { tejConsolaMN(); proConsolaSV(t, con); });
    put_(CZ + 400, () => { proCraterSV(t, CX, CZ, { quemado: hay ? 1 : 0, humo, huellas: hay ? clamp((ux - .02) * 1.04) : 0, hacia: [DX, DZ] }); if (!hay) proPolvoSV(t, CX, CZ, seg(t, S.A, S.charco)); });
    put_((K.z0 + K.z1) / 2, () => proCasetaSV(t, ab));
    if (hay && !pov) { iniDesnudaSV(put_, t, X, Z, { agachada: ag, polvo: lerp(1, .3, seg(t, CH[1], S.cuec)), anda: anda ? 1 : 0, f: { ...(ag > .3 ? { blink: true } : {}), quack: hablaTP('copia', t) || win(t, TCU, TCU + .35) } });
      if (t < CH[1] + .5) put_(Z - 1, () => proChispasSV(t + 1.3, X, 18, Z - 2, 1, { w: 70, h: 44, n: 3, a: 1 - seg(t, TB + .8, CH[1] + .5) })); }
  }, fx: () => proCasetaLuzSV(t, ab) });
  postFx(t, { tone: [214, 220, 240], vig: .85 });
  if (pov) { const a = Math.min(seg(t, TV, TV + .2), 1 - seg(t, TQ - .12, TQ)); iniVisionSV(t, { a, cajas: t > CH[3] - .1 ? [{ ...iniCajaSV(K.px - K.pw - 8, K.px + K.pw + 8, 0, K.ph + 8, K.z0, 'SALIDA', CH[3]), px: 38 }] : [] });
    iniLineasSV(t, [[TV + .5, 'ORIGINAL: NO ENCONTRADO'], [TV + 1.6, 'TINTA: 12 %'], [TV + 2.3, 'HUMEDAD: 0 %']], a); }
  proFogonazoSV(t, TF);
  fadeTo('#000', 1 - seg(t, S.A, S.A + 1.1)); }

/* =====================================================================
   TÍTULOS · SOLO PARA TUS VOTOS (11 s). Dentro de la urna, a oscuras: arriba, la ranura (una rendija de luz de fluorescente); por ella
   caen papeletas a cámara lenta, girando. Una se para delante de la cámara: donde iban las casillas pone el título. ¡CLAC! (SON_SV.ttlClac):
   el reloj le pone su sello. «una de Ramiro Lagos», a boli. Y por delante de la ranura cruza la silueta de un pato con fedora… y detrás,
   idéntica, otra (que no anda: se balancea). Todo en pantalla; la cartulina, el sello y las siluetas se pintan una vez en la carga.
   ===================================================================== */
const TTL_SV = { W: 1300, H: 800, BW: 520, BH: 320, SW: 620, SH: 190, TINTA: [104, 62, 160] };
function ttlPaintSV() { if (INI_SV.pap) return; const Q = TTL_SV, rnd = mulberry32(3215), tinta = a => `rgba(48,54,68,${a})`;
  /* una cartulina crema con la esquina cortada (como la tarjeta de fichar) */
  const carton = (w, h) => { const c = mk(w, h), g = c.getContext('2d'), cut = h * .17; g.beginPath(); g.moveTo(0, 0); g.lineTo(w - cut, 0); g.lineTo(w, cut); g.lineTo(w, h); g.lineTo(0, h); g.closePath(); g.clip();
    const gr = g.createLinearGradient(0, 0, w, h); gr.addColorStop(0, 'rgb(246,238,214)'); gr.addColorStop(1, 'rgb(232,221,192)'); g.fillStyle = gr; g.fillRect(0, 0, w, h);
    for (let i = 0; i < w * h / 420; i++) { g.fillStyle = rnd() < .5 ? `rgba(140,112,66,${.03 + rnd() * .06})` : `rgba(255,252,240,${.06 + rnd() * .1})`; g.fillRect(rnd() * w, rnd() * h, 3 + rnd() * 16, 1.2); } return [c, g]; };
  /* la del título */
  { const [c, g] = carton(Q.W, Q.H); g.fillStyle = tinta(.86); g.textBaseline = 'middle'; g.textAlign = 'left'; g.font = '700 26px "Space Mono", monospace'; g.fillText('SINERGIA S.A. · ELECCIONES A DIRECCIÓN · PAPELETA', 70, 72); g.fillRect(70, 100, Q.W - 210, 5); g.fillRect(70, 110, Q.W - 210, 1.5);
    g.textAlign = 'center'; g.textBaseline = 'alphabetic'; g.fillStyle = 'rgb(28,30,42)'; const fit = (s, wmax, pmax) => { g.font = '300px "Bebas Neue", sans-serif'; return Math.min(pmax, 300 * wmax / Math.max(1, g.measureText(s).width)); };
    const p1 = fit('SOLO PARA', Q.W - 420, 236), p2 = fit('TUS VOTOS', Q.W - 200, 330), y1 = 138 + p1 * .72, y2 = y1 + 30 + p2 * .72; g.font = `${p1}px "Bebas Neue", sans-serif`; g.fillText('SOLO PARA', Q.W / 2, y1); g.font = `${p2}px "Bebas Neue", sans-serif`; g.fillText('TUS VOTOS', Q.W / 2, y2); Q.Y2 = y2;
    g.fillStyle = tinta(.62); g.textAlign = 'left'; g.textBaseline = 'middle'; g.font = '700 17px "Space Mono", monospace'; g.fillText('MOD. E-2 · UN BECARIO, UN CLAC · NO DOBLAR · NO MOJAR · NO FOTOCOPIAR', 70, Q.H - 34); INI_SV.pap = c; }
  /* las que caen: sus cuatro casillas (la tercera, con la línea en blanco); y el dorso */
  { const [c, g] = carton(Q.BW, Q.BH); g.fillStyle = tinta(.8); g.font = '700 15px "Space Mono", monospace'; g.textBaseline = 'middle'; g.textAlign = 'left'; g.fillText('ELECCIONES A DIRECCIÓN · PAPELETA', 28, 28); g.fillRect(28, 46, Q.BW - 100, 4);
    for (let i = 0; i < 4; i++) { const y = 92 + i * 56; g.strokeStyle = tinta(.85); g.lineWidth = 3; g.strokeRect(34, y - 17, 34, 34); if (i === 2) g.fillRect(92, y + 10, 270, 2.5); else g.fillRect(92, y - 6, [300, 240, 0, 280][i], 12); } INI_SV.papB = c; INI_SV.papD = carton(Q.BW, Q.BH)[0]; }
  /* el sello del reloj de fichar, que hoy es la urna */
  { const c = mk(Q.SW, Q.SH), g = c.getContext('2d'), col = cssc(Q.TINTA); g.strokeStyle = g.fillStyle = col; g.lineWidth = 9; g.beginPath(); g.roundRect(8, 8, Q.SW - 16, Q.SH - 16, 16); g.stroke(); g.lineWidth = 3; g.beginPath(); g.roundRect(22, 22, Q.SW - 44, Q.SH - 44, 9); g.stroke();
    g.textAlign = 'center'; g.textBaseline = 'middle'; g.font = '700 70px "Space Mono", monospace'; g.fillText('VIE 15 ENE', Q.SW / 2, 78); g.font = '700 30px "Space Mono", monospace'; g.fillText('VOTO · UN BECARIO, UN CLAC', Q.SW / 2, 138);
    g.globalCompositeOperation = 'destination-out'; for (let i = 0; i < 900; i++) { g.fillStyle = `rgba(0,0,0,${.25 + rnd() * .7})`; g.beginPath(); g.arc(rnd() * Q.SW, rnd() * Q.SH, .6 + rnd() * rnd() * 3.6, 0, TAU); g.fill(); }
    for (let i = 0; i < 26; i++) { g.strokeStyle = `rgba(0,0,0,${.2 + rnd() * .4})`; g.lineWidth = .8 + rnd() * 2; const x = rnd() * Q.SW, y = rnd() * Q.SH; g.beginPath(); g.moveTo(x, y); g.lineTo(x + 40 + rnd() * 200, y + (rnd() - .5) * 8); g.stroke(); } INI_SV.sello = c; }
  /* la silueta: un pato con gabardina y fedora, en sus dos pasos */
  INI_SV.sil = [0, 1].map(st => { const s = elencoCanvas('ramiro', { spy: true, feet: true, step: st }), c = mk(s.width, s.height), g = c.getContext('2d'); g.drawImage(s, 0, 0); g.globalCompositeOperation = 'source-in'; g.fillStyle = 'rgb(7,7,11)'; g.fillRect(0, 0, c.width, c.height); c.foot = s.foot; return c; }); }
function sceneTitulosSV(t) { T_TP = t; const S = SVTTL, Q = TTL_SV, a = t - S.A, k = insK(), cx = W / 2; if (!INI_SV.pap) ttlPaintSV();
  const T0S = iniSonSV('ttlTema', S.A + .4) - S.A, TC = iniSonSV('ttlClac', S.A + 5.2) - S.A, TFIN = iniSonSV('ttlFin', S.A + 10) - S.A, QT = iniSonSV('tac', .6), luz = sm(seg(a, T0S - .15, T0S + .5)), golpe = a > TC && a < TC + .3 ? 1 - (a - TC) / .3 : 0;
  const sw = W * .56, sh = H * .165, sy0 = H * .058, sx0 = cx - sw / 2, inc = 30 * k, yb = sy0 + sh;
  const ranura = () => { ctx.beginPath(); ctx.moveTo(sx0 + inc, sy0); ctx.lineTo(sx0 + sw - inc, sy0); ctx.lineTo(sx0 + sw, yb); ctx.lineTo(sx0, yb); ctx.closePath(); };
  fill('rgb(5,5,8)'); ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.imageSmoothingEnabled = true;
  /* las paredes de la urna, apenas: las aristas que suben hacia la tapa y el resplandor de la ranura en la chapa */
  { const g = ctx.createRadialGradient(cx, yb, 0, cx, yb, H * .9); g.addColorStop(0, `rgba(96,112,150,${.34 * luz})`); g.addColorStop(.5, `rgba(50,60,90,${.14 * luz})`); g.addColorStop(1, 'rgba(40,50,80,0)'); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
    ctx.strokeStyle = `rgba(120,134,170,${.22 * luz})`; ctx.lineWidth = 2 * k; ctx.beginPath(); for (const [x0, x1] of [[sx0 - 90 * k, -W * .08], [sx0 + sw + 90 * k, W * 1.08]]) { ctx.moveTo(x0, 0); ctx.lineTo(x1, H); } ctx.stroke();
    ctx.fillStyle = `rgba(110,124,160,${.1 * luz})`; ctx.fillRect(0, 0, W, sy0 * .35); }
  /* el haz que baja de la ranura y el polvo que flota en él */
  { const g = ctx.createLinearGradient(0, yb, 0, H); g.addColorStop(0, `rgba(206,222,255,${.2 * luz})`); g.addColorStop(1, 'rgba(206,222,255,0)'); ctx.fillStyle = g; ctx.beginPath(); ctx.moveTo(sx0, yb); ctx.lineTo(sx0 + sw, yb); ctx.lineTo(sx0 + sw + W * .16, H); ctx.lineTo(sx0 - W * .16, H); ctx.closePath(); ctx.fill();
    for (let i = 0; i < 46; i++) { const v = ((hsh(i, 21) + a * (.012 + hsh(i, 22) * .02)) % 1), y = yb + v * (H - yb), x = cx + (hsh(i, 23) - .5) * (sw + W * .3 * v) + Math.sin(a * .6 + i) * 12 * k; ctx.fillStyle = `rgba(226,236,255,${(.1 + .3 * hsh(i, 24)) * luz * Math.sin(v * PI)})`; ctx.fillRect(x, y, (1.5 + hsh(i, 25) * 2) * k, (1.5 + hsh(i, 25) * 2) * k); } }
  /* la ranura: fuera, el techo del vestíbulo con sus fluorescentes; y lo que cruza por delante */
  ctx.save(); ranura(); ctx.clip(); { const g = ctx.createLinearGradient(0, sy0, 0, yb); g.addColorStop(0, `rgba(206,218,240,${luz})`); g.addColorStop(1, `rgba(240,246,255,${luz})`); ctx.fillStyle = g; ctx.fillRect(sx0, sy0, sw, sh);
    ctx.fillStyle = `rgba(255,255,255,${.85 * luz})`; for (const u of [.2, .52, .84]) ctx.fillRect(sx0 + sw * u - sw * .1, sy0 + sh * .16, sw * .2, sh * .13);
    const c0 = INI_SV.sil[0], cell = sh * .93 / c0.height, T1 = TFIN - 4 * QT, x0 = sx0 - 70 * k;
    const sil = (x, c, rot, dy) => { ctx.save(); ctx.translate(x, yb + cell * .3 + dy); ctx.rotate(rot); ctx.imageSmoothingEnabled = false; ctx.drawImage(c, -c.width * cell / 2, -c.height * cell, c.width * cell, c.height * cell); ctx.restore(); };
    /* la primera anda (pasitos de pato) y cruza; la segunda, idéntica, la sigue balanceándose de esquina a esquina (un «tac» por negra) y, con el
       último golpe del tema, se queda plantada en mitad de la ranura */
    { const u = (a - T1) / (3.2 * QT); if (u > 0 && u < 1) sil(x0 + u * (sw + 140 * k), INI_SV.sil[Math.floor(a / .16) % 2], 0, -Math.abs(Math.sin(a * PI / .16)) * cell * .5); }
    { const f = Math.min(4, (a - T1) / QT); if (f > 0) { const n = Math.floor(f), fr = f - n, sg = n % 2 ? 1 : -1; sil(x0 + (n + sm(fr)) * (cx - x0) / 4, INI_SV.sil[0], f < 4 ? sg * Math.sin(fr * PI) * .15 : 0, f < 4 ? -Math.sin(fr * PI) * cell * 1.1 : 0); } } }
  ctx.restore();
  /* el canto de la tapa */
  ctx.strokeStyle = `rgba(20,22,30,${luz})`; ctx.lineWidth = 7 * k; ranura(); ctx.stroke(); ctx.strokeStyle = `rgba(150,164,196,${.5 * luz})`; ctx.lineWidth = 1.6 * k; ctx.beginPath(); ctx.moveTo(sx0 - 3 * k, yb + 4 * k); ctx.lineTo(sx0 + sw + 3 * k, yb + 4 * k); ctx.stroke();
  /* «Almagre Studios presenta» */
  { const u = Math.min(seg(a, .9, 1.7), 1 - seg(a, 2.9, 3.5)); if (u > 0) { ctx.globalAlpha = u; ctx.fillStyle = 'rgb(176,184,206)'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.font = `700 ${30 * k}px "Josefin Sans", sans-serif`; ctx.fillText('A L M A G R E   S T U D I O S   P R E S E N T A', cx, H * .34); ctx.globalAlpha = 1; } }
  /* una cartulina en el aire: (x, y) centro, sc escala, rot giro en el plano, fi vuelta sobre su eje largo (cos: de cara o de canto), luzc 0…1 */
  const carta = (c, d, x, y, sc, rot, fi, luzc, al = 1) => { const co = Math.cos(fi), img = co >= 0 || !d ? c : d, w = img.width * sc, h = img.height * sc * Math.max(.03, Math.abs(co)), cut = img.height * .17 * sc; ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.globalAlpha = al;
    ctx.drawImage(img, -w / 2, -h / 2, w, h); const os = 1 - luzc * (.45 + .55 * Math.abs(co)); if (os > .01) { ctx.fillStyle = `rgba(6,7,12,${clamp(os)})`; ctx.beginPath(); ctx.moveTo(-w / 2, -h / 2); ctx.lineTo(w / 2 - cut, -h / 2); ctx.lineTo(w / 2, -h / 2 + cut * Math.abs(co)); ctx.lineTo(w / 2, h / 2); ctx.lineTo(-w / 2, h / 2); ctx.closePath(); ctx.fill(); } ctx.restore(); };
  /* las que caen, despacio, girando, hacia la cámara */
  for (let i = 0; i < 8; i++) { const t0 = 1.9 + i * 1.08 + hsh(i, 31) * .4, u = (a - t0) / 3.6; if (u <= 0 || u >= 1) continue; const e = Math.pow(u, 1.5), sc = lerp(.1, 1.15, e) * W * .3 / Q.BW;
    carta(INI_SV.papB, INI_SV.papD, cx + (hsh(i, 32) - .5) * sw * .8 * (1 + e * 1.7), lerp(sy0 + sh * .6, H * 1.3, e), sc, (hsh(i, 33) - .5) * 1.4 + a * (hsh(i, 34) - .5) * 1.1, a * (1.5 + hsh(i, 35) * 1.3) + i * 2.1, lerp(1, .6, e), clamp(u / .06)); }
  /* la del título: baja dando vueltas y se para, de cara, delante de la cámara; tiembla con el ¡CLAC! */
  { const ua = seg(a, TC - 2.1, TC - .75); if (ua > 0) { const e = 1 - Math.pow(1 - ua, 2.6), sc = lerp(.07, 1, Math.pow(ua, 1.25)) * W * .57 / Q.W, fi = Math.pow(1 - ua, 1.7) * PI * 3, rot = lerp(.7, -.035, sm(ua)) + (ua >= 1 ? Math.sin(a * .7) * .004 : 0),
      x = cx + lerp(-sw * .18, 0, sm(ua)) + golpe * Math.sin(a * 95) * 9 * k, y = lerp(sy0 + sh * .6, H * .642, e) + (ua >= 1 ? Math.sin(a * 1.1) * 4 * k : 0) + golpe * Math.cos(a * 77) * 7 * k;
      if (ua >= 1) { ctx.save(); ctx.translate(x + 14 * k, y + 20 * k); ctx.rotate(rot); ctx.fillStyle = 'rgba(0,0,0,.5)'; ctx.fillRect(-Q.W * sc / 2, -Q.H * sc / 2, Q.W * sc, Q.H * sc); ctx.restore(); }
      carta(INI_SV.pap, INI_SV.papD, x, y, sc, rot, fi, lerp(.8, 1, ua), clamp(ua / .05));
      if (ua >= 1) { ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(sc, sc); ctx.translate(-Q.W / 2, -Q.H / 2);
        /* el sello del reloj: baja el tampón, ¡CLAC!, y queda la tinta, con su doble impresión y sus gotitas */
        const SX = 968, SY = Q.Y2 + 96, SR = -.1, SK = .78;
        if (a >= TC) { ctx.save(); ctx.translate(SX, SY); ctx.rotate(SR); ctx.globalAlpha = .14; ctx.drawImage(INI_SV.sello, -Q.SW / 2 * SK + 7, -Q.SH / 2 * SK - 5, Q.SW * SK, Q.SH * SK); ctx.globalAlpha = lerp(1, .9, seg(a, TC, TC + 3)); ctx.drawImage(INI_SV.sello, -Q.SW / 2 * SK, -Q.SH / 2 * SK, Q.SW * SK, Q.SH * SK);
          const v = seg(a, TC, TC + .5); if (v < 1) { ctx.fillStyle = cssc(Q.TINTA, 1 - v); for (let i = 0; i < 16; i++) { const an = hsh(i, 51) * TAU, d = 1 + v * (.3 + hsh(i, 52) * .6); ctx.beginPath(); ctx.arc(Math.cos(an) * Q.SW * SK * .5 * d, Math.sin(an) * Q.SH * SK * .56 * d, (2 + hsh(i, 53) * 5) * (1 - v * .5), 0, TAU); ctx.fill(); } } ctx.restore(); }
        { const bj = seg(a, TC - .38, TC), sube = seg(a, TC + .08, TC + .45); if (a > TC - .38 && a < TC + .45) { const e2 = bj * bj, s2 = (a < TC + .08 ? 1 + 1.4 * (1 - e2) : 1 + 1.6 * sube * sube) * SK * 1.05, al = a < TC + .08 ? Math.min(1, .15 + e2) : 1 - sube, w = Q.SW * s2, h = Q.SH * s2, dy = a < TC + .08 ? -(1 - e2) * 200 : -sube * sube * 340;
            ctx.save(); ctx.translate(SX, SY); ctx.rotate(SR); ctx.globalAlpha = al; const g = ctx.createLinearGradient(0, dy - h / 2, 0, dy + h / 2); g.addColorStop(0, 'rgb(70,74,86)'); g.addColorStop(1, 'rgb(28,28,36)'); ctx.fillStyle = g; ctx.beginPath(); ctx.roundRect(-w / 2, dy - h / 2, w, h, 26 * s2); ctx.fill(); ctx.fillStyle = 'rgb(88,92,104)'; ctx.fillRect(-w * .08, dy - h / 2 - 900, w * .16, 900 + h * .5); ctx.restore(); } }
        /* «una de Ramiro Lagos», a boli */
        { const u = seg(a, TC + .85, TC + 1.9); if (u > 0) { ctx.save(); ctx.translate(96, Q.Y2 + 104); ctx.rotate(-.03); ctx.font = '600 84px "Caveat", cursive'; ctx.textAlign = 'left'; ctx.textBaseline = 'middle'; const w = ctx.measureText('una de Ramiro Lagos').width; ctx.beginPath(); ctx.rect(-10, -70, (w + 20) * u, 140); ctx.clip(); ctx.fillStyle = 'rgb(40,58,150)'; ctx.fillText('una de Ramiro Lagos', 0, 0); ctx.restore(); } }
        ctx.restore(); } } }
  ctx.restore(); T0();
  if (a > TC - .02 && a < TC + .12) fadeTo('rgb(246,248,255)', .4 * (1 - seg(a, TC, TC + .12)));
  postFx(t, { tone: [238, 242, 252], vig: .6 }); fadeTo('#000', 1 - seg(a, 0, .5)); if (t > S.END - .8) fadeTo('#000', seg(t, S.END - .8, S.END)); }

/* =====================================================================
   LA COPISTERÍA · planta 50, turno de noche, 00:20
   El encargado de noche (un becario con visera) sella albaranes en su mesita, a la izquierda, bajo un flexo. La Copia entra por la derecha,
   por delante de las copiadoras (la luz de la puerta se abre sobre la moqueta, con su sombra por delante) y se planta en STOP. La visión de copia rotula lo que quiere. Las tres peticiones, cada vez más cerca; el encargado, cada vez más
   pequeño (y más escondido detrás de su mesa). En el perchero (PER) se viste: ¡FLAP!, ¡PLOP!, ¡CLIC! En la plastificadora (PLA, donde estuvo
   Dúplex): se sube de un salto a la bandeja de entrada, de espaldas a la máquina; cuando el piloto se pone verde se deja caer hacia atrás,
   tiesa como una tabla, y entra de cabeza entre los rodillos; sale por el otro lado plastificada, se pone de pie de un golpe y baja al
   suelo justo debajo del caño del dispensador (DIS): las gotas le resbalan. Y se va balanceándose (SON_SV.tacsCop) hasta el aviso pegado
   en la copiadora que hay junto a la puerta (AVI): «VOTAR: ?».
   ===================================================================== */
const COP_SV = { ENC: [-330, 548], MESA: { x: -330, z: 506, w: 104, d: 44, h: 34 }, STOP: [345, 350], PLA: [0, 800], DIS: [250, 760], PER: [400, 660], VIS: [322, 650], AVI: [560, 36, 385.4, 1.5], FIN: [486, 368], PASO: 27 };
/* la mesita del encargado: el tablero, la cajonera, el montón de albaranes, el tampón (ph: la fase del golpe; null = posado en el montón) y el flexo */
function copMesaSV(t, ph) { const M = COP_SV.MESA, x = M.x, z = M.z; if (z - M.d / 2 - CAM.z < 30) return; const s = PS(z - M.d / 2);
  sombraContacto(x - M.w / 2, x + M.w / 2, z - M.d / 2, z + M.d / 2, { r: 12, a: .42 });
  box3({ x0: x - M.w / 2 + 3, x1: x + M.w / 2 - 3, y0: -M.h + 3, y1: 0, z0: z - M.d / 2 + 3, z1: z + M.d / 2 }, { front: [124, 128, 138], left: [100, 104, 114], right: [100, 104, 114] });
  box3({ x0: x - M.w / 2, x1: x + M.w / 2, y0: -M.h, y1: -M.h + 3, z0: z - M.d / 2, z1: z + M.d / 2 }, { front: [176, 178, 186], top: [200, 202, 208], left: [150, 152, 160], right: [150, 152, 160] });
  { const p = PJ(x + 24, -M.h * .52, z - M.d / 2 + 2.8); ctx.fillStyle = 'rgb(90,94,104)'; ctx.fillRect(p[0] - 8 * s, p[1] - 1.2 * s, 16 * s, 2.4 * s); }
  ssPapeles(x + 40, M.h, z + 8, 4); ssPapeles(x + 38, M.h, z - 8, 7, { mark: true }); ssSello(x + 38, M.h + 7, z - 9, ph ?? .5);
  /* el flexo: base, dos tramos de brazo y la pantalla verde */
  { const P = (dx, y) => PJ(x + dx, -(M.h + y), z + 8); ctx.lineCap = 'round'; ctx.strokeStyle = 'rgb(46,48,58)'; ctx.lineWidth = Math.max(1 / U, 1.6 * s); ctx.beginPath(); ctx.moveTo(...P(-40, 0)); ctx.lineTo(...P(-45, 22)); ctx.lineTo(...P(-31, 38)); ctx.stroke(); ctx.lineCap = 'butt';
    const b = P(-40, 0); ctx.fillStyle = 'rgb(46,48,58)'; ctx.fillRect(b[0] - 6 * s, b[1] - 2 * s, 12 * s, 2 * s); const h = P(-31, 38); ctx.fillStyle = 'rgb(40,110,80)'; ctx.beginPath(); ctx.moveTo(h[0] - 5 * s, h[1] - 4 * s); ctx.lineTo(h[0] + 9 * s, h[1] - 1 * s); ctx.lineTo(h[0] + 11 * s, h[1] + 6 * s); ctx.lineTo(h[0] - 9 * s, h[1] + 3 * s); ctx.closePath(); ctx.fill(); ctx.fillStyle = 'rgb(255,244,200)'; ctx.fillRect(h[0] - 6 * s, h[1] + 3.6 * s, 14 * s, 1.6 * s); } }
/* las luces de la noche (después de los velos): el flexo sobre la mesa y la cara del encargado, y los pilotos verdes de las copiadoras dormidas */
function copLucesSV(t) { const M = COP_SV.MESA, z = M.z + 8; if (z - CAM.z > 30) { const s = PS(z), p = PJ(M.x - 27, -(M.h + 30), z), q = PJ(M.x - 4, -(M.h + 8), z); LGT(q[0], q[1], 150 * s, '255,226,160', .44); LGF(p[0], p[1], 13 * s, '255,246,214', .75); }
  for (const [x, zc] of CP5.ROWS) { if (zc - 38 - CAM.z < 30) continue; const p = PJ(x + 40, -66, zc - 38.3); LGT(p[0], p[1], 34 * PS(zc), '120,230,160', .3 * (.6 + .4 * Math.sin(t * 1.7 + x))); } }
/* la luz de la puerta (fuera de cuadro, a la derecha, en primer término) sobre la moqueta, y la sombra larga del que entra */
function copCunaSV(a, sx, sz) { if (a <= .01) return; const P = poly3([[CP5.X + 80, -.4, 318], [CP5.X + 80, -.4, 318 + 64 * a], [120, -.4, 330 + 96 * a], [120, -.4, 296]]); if (P) { const p0 = PJ(CP5.X, 0, 350), p1 = PJ(120, 0, 350), g = ctx.createLinearGradient(p0[0], 0, p1[0], 0); g.addColorStop(0, `rgba(244,246,255,${.9 * a})`); g.addColorStop(.5, `rgba(244,246,255,${.5 * a})`); g.addColorStop(1, 'rgba(244,246,255,0)'); ctx.fillStyle = g; ctx.fill(P); }
  if (sx != null) { const Sm = poly3([[sx + 4, -.5, sz - 8], [sx + 4, -.5, sz + 8], [sx - 240, -.5, sz + 20], [sx - 240, -.5, sz - 12]]); if (Sm) { const p0 = PJ(sx, 0, sz), p1 = PJ(sx - 240, 0, sz), g = ctx.createLinearGradient(p0[0], 0, p1[0], 0); g.addColorStop(0, `rgba(10,12,24,${.7 * a})`); g.addColorStop(1, 'rgba(10,12,24,0)'); ctx.fillStyle = g; ctx.fill(Sm); } } }
/* un destello de cuatro puntas, en el mundo (las gafas recién puestas, el plástico recién hecho) */
function copDestelloSV(x, y, z, u, r0 = 13) { if (u <= 0 || u >= 1 || z - CAM.z < 20) return; const p = PJ(x, -y, z), r = Math.sin(u * PI) * r0 * PS(z); ctx.save(); ctx.translate(p[0], p[1]); ctx.rotate(u * 1.2); ctx.fillStyle = 'rgba(255,255,255,.96)'; ctx.beginPath(); for (let i = 0; i < 8; i++) { const an = i * PI / 4, rr = i % 2 ? r * .2 : r; ctx.lineTo(Math.cos(an) * rr, Math.sin(an) * rr); } ctx.closePath(); ctx.fill(); ctx.restore(); }
/* la Copia vestida, girada sobre el canto de abajo (rot, a derechas; con o.flip mira a la izquierda): mate (el cuadro de copiaCanvas, colocado como
   lo coloca la plastificadora en su bandeja) o ya con su funda (o.funda). Para dejarse caer de espaldas en la bandeja y para levantarse de la otra */
function copGiradaSV(put_, t, x, y, z, rot, o = {}) { put_(o.zs ?? z - .3, () => { if (z - CAM.z < 15) return; const f = { spy: true, shades: true }, hay = typeof copiaCanvas === 'function', c = hay ? copiaCanvas(f, 0) : elencoCanvas('copia', { ...f, feet: true }), cell = Math.max(1, Math.round(2.6 * PS(z) * U)), [fx, fy] = pxFoot(x, y, z);
  ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.translate(Math.round(fx), Math.round(fy)); ctx.rotate(rot);
  if (o.funda && typeof copiaFundaSV === 'function') copiaFundaSV(ctx, t, c, cell, { flip: o.flip, brillo: o.brillo ?? false });
  else { ctx.imageSmoothingEnabled = false; ctx.scale(o.flip ? -1 : 1, 1); if (typeof copiaCajaSV === 'function') { const B = copiaCajaSV(), M = COPIA_SV.M; ctx.drawImage(c, Math.round(-B.wc * cell / 2 + (M - B.l) * cell), Math.round(-B.hc * cell + (M - B.top) * cell), c.width * cell, c.height * cell); } else { const cx = (c.foot ?? c.width / 2) + .5; ctx.drawImage(c, -cx * cell, -c.height * cell, c.width * cell, c.height * cell); } }
  ctx.restore(); T0(); posMark('copia', x, y, z, 46); }); }
function sceneCopisteriaSV(t) { T_TP = t; SOL.on = 0; const S = SVCOP, Q = COP_SV, [EX, EZ] = Q.ENC, M = Q.MESA, [SX, SZ] = Q.STOP, [PX, PZ] = Q.PLA, [DX, DZ] = Q.DIS, [HX, HZ] = Q.PER, [VX, VZ] = Q.VIS, [AX, AY, AZ, AK] = Q.AVI, [FX_, FZ] = Q.FIN;
  const PL = copPlMedSV(), DI = copDispMedSV(), BY = PL.by, ZB = PZ - 11, HL = typeof copiaCajaSV === 'function' ? copiaCajaSV().hc * 1.3 : 28, xe = PX + PL.entrada - HL, xs = PX + PL.salida - HL, GX = DX - DI.grifo, GZ = DZ - DI.delante;
  /* --- los instantes (los de SON_SV, si están) --- */
  const SE = iniSonSV('sellosEnc', [S.copisteria + .8, S.copisteria + 2.2]), TPU = iniSonSV('puerta', S.entra + .2), TIN = TPU + .1, TST = S.cerrado - .12, TM = S.mira - .2, TMB = TM + .9, TMC = TM + 1.65, TMF = S.gabardina - .12, TC2 = iniSonSV('cuec2', S.cuec2 + .3),
    [T1, T2, T3] = iniSonSV('viste', [S.viste + .25, S.viste + 1.1, S.viste + 1.9]), TEN = iniSonSV('enciende', S.enciende + .2), TVE = iniSonSV('lista', S.plastifica - .25), TH0 = TEN + .45, TH1 = TEN + .8, TU1 = iniSonSV('sube', S.plastifica + .25), TU0 = Math.max(TVE + .08, TU1 - .4),
    [TP0, TP1] = iniSonSV('plast', [S.plastifica + .6, S.sale - .2]), TPIE = iniSonSV('plastPie', S.sale + 1.1), TS = TPIE - .13, TD = TPIE + .2, TD1 = TD + .26, TBR = iniSonSV('brillo', S.sale + 1.7), GOT = iniSonSV('gotas', [S.agua + .5, S.agua + 1.2, S.agua + 1.9]),
    TACS = iniSonSV('tacsCop', Array.from({ length: 5 }, (_, i) => S.tac + .3 + i * .6)), NT = TACS.length, QT = iniSonSV('tac', .6), TGI = TACS[0] - QT, TCO = TACS[Math.min(2, NT - 1)] - QT * .55, TA = iniSonSV('visionVotar', S.cartel + .2) - .1;
  const fase = typeof copiaFaseSV === 'function' ? copiaFaseSV(t, TACS) : iniFaseSV(t, TACS), av = typeof copiaAvanceSV === 'function' ? copiaAvanceSV(fase) : iniAvanceSV(fase);
  /* --- el encargado: sella sin mirar; mira; se va escondiendo detrás de la mesa; al final, asoma --- */
  const hS = SE.find(h => t > h - .4 && t < h + .4), phS = hS != null ? (t - hS + .4) / .8 : null, noMira = t < S.cerradoE - .55,
    hunde = 6 * seg(t, S.fedora + .1, S.fedora + .4) + 4 * seg(t, S.plastificadora + 1.3, S.plastificadora + 1.6) + 7 * seg(t, TC2 + .1, TC2 + .4) - 9 * seg(t, S.bien - .6, S.bien - .1), EY = 16 - hunde,
    bf = { blink: noMira ? true : blinkAt(t, 3), wide: win(t, S.cerradoE - .55, S.gabardina) || win(t, S.perdidos - .15, S.perdidosE) || win(t, TC2, S.viste + .4) || t >= TU1 };
  /* --- la Copia --- */
  const vi = t < T1 ? 0 : t < T2 ? .3 + .08 * seg(t, T1, T1 + .16) : t < T3 ? .6 + .08 * seg(t, T2, T2 + .16) : .9 + .1 * seg(t, T3, T3 + .16), brinco = Math.max(hop(seg(t, T1, T1 + .2), 5), hop(seg(t, T2, T2 + .2), 5), hop(seg(t, T3, T3 + .18), 3));
  const R1 = route(t, [[TIN, 660, 344], [TST, SX, SZ]]), R2 = route(t, [[S.valeE + .1, SX, SZ], [S.viste, SX - 10, SZ + 60]]), R3 = route(t, [[S.viste, VX - 14, VZ - 56], [S.viste + .22, VX, VZ], [T3 + .5, VX, VZ], [S.enciende, VX - 120, VZ]]);
  const uh = seg(t, TH0, TH1), ut = Math.pow(seg(t, TU0, TU1), 2.2), ud = seg(t, TD, TD1), gotas = seg(t, GOT[0], GOT[2] + .6) * (1 - seg(t, S.nomojaE - .1, TACS[0] + .4));
  const corta = t >= TCO, WX = corta ? FX_ - (NT - av) * Q.PASO : GX + av * Q.PASO, WZ = corta ? FZ : GZ - av * 9, andaP = t > TGI && t < TACS[NT - 1] + .05 ? 1 : 0;
  /* --- los planos --- */
  const wide = cEnc(0, 640, 1.5, -100, 40, -160, -112), ent = cEnc(480, 350, 3.1, -40, 130, -70, -78), bec0 = cuTP('becario', EX, EZ, .86, { y: 16, d: 330, dx: 6 }), povA = cEnc(HX, HZ, 4.3, -146, 0, HZ - 420, -120), povB = cEnc(PX, PZ, 3.5, -84, 10, PZ - 430, -100), povC = cuTP('becario', EX, EZ, .7, { y: 16, d: 360 }),
    cop1 = cuTP('copia', SX, SZ, .78, { d: 300, dx: -16 }), cop2 = cuTP('copia', SX, SZ, 1.04, { d: 300, dx: -12 }), cop3 = cuTP('copia', SX, SZ, 1.36, { d: 290, dx: -10 }), cop4 = cuTP('copia', SX, SZ, 1.8, { d: 280, dx: -6 }),
    bec1 = cuTP('becario', EX, EZ, .95, { y: 12, d: 330, dx: 8 }), bec2 = cuTP('becario', EX, EZ, .58, { y: 10, d: 380, dx: 30 }), bec3 = cuTP('becario', EX, EZ, .85, { y: 8, d: 330, dx: 8 }),
    perch = cEnc(HX - 36, HZ, 4.7, -95, 10, HZ - 380, -100), maq = cEnc(PX, PZ, 4.1, -88, 40, PZ - 430, -104), maqB = cEnc(PX + 112, PZ, 3.7, -84, 40, PZ - 430, -104), rod = cEnc(PX, PZ - 32, 11, -(PL.h - 32), 0, PZ - 330, -(PL.h - 30)),
    brillo = cuTP('copia', GX, GZ, 1.14, { d: 300, dx: -8 }), aguaC = cEnc(GX + 12, GZ, 4.3, -68, 10, GZ - 340, -78), sueloC = cEnc(GX + 4, GZ, 15, -10, -50, GZ - 250, -34), nomoja = cuTP('copia', GX, GZ, 1.24, { d: 290, dx: -6 }),
    tacC = cEnc(GX + 70, GZ - 20, 3.0, -62, 60, GZ - 440, -92), cartel = cEnc(FX_ + 30, FZ, 4.3, -44, 60, FZ - 320, -58), aviso = cEnc(AX, AZ, 17, -AY, 0, AZ - 250, -AY);
  camSet(planoTP(t, [[S.A, t2 => camKeys(t2, [[S.A, push(wide, .95)], [S.entra, push(wide, 1.04)]])], [S.entra, t2 => camKeys(t2, [[S.entra, ent], [TST, push(ent, 1.06)]])], [TST, t2 => camKeys(t2, [[TST, bec0], [TM, push(bec0, 1.05)]])], [TM, t2 => camKeys(t2, [[TM, povA], [TMB, push(povA, 1.04)]])], [TMB, t2 => camKeys(t2, [[TMB, povB], [TMC, push(povB, 1.04)]])], [TMC, t2 => camKeys(t2, [[TMC, povC], [TMF, push(povC, 1.05)]])],
    [TMF, cop1], [S.fedora - .1, cop2], [S.plastificadora - .1, t2 => camKeys(t2, [[S.plastificadora, cop3], [S.plastificadoraE, push(cop3, 1.06)]])], [S.perdidos - .12, bec1], [S.interno - .12, bec2], [S.cuec2 - .12, t2 => camKeys(t2, [[S.cuec2, cop4], [S.cuec2E, push(cop4, 1.05)]])],
    [S.vale - .12, push(wide, .97)], [S.viste, perch], [S.enciende, maq], [TP0 + 1.0, t2 => camKeys(t2, [[TP0 + 1.0, rod], [TP0 + 2.2, push(rod, 1.08)]])], [TP0 + 2.2, maqB], [TD1 + .06, t2 => camKeys(t2, [[TD1, brillo], [S.bien, push(brillo, 1.08)]])],
    [S.bien - .12, bec3], [S.agua - .1, t2 => camKeys(t2, [[S.agua, aguaC], [GOT[2], push(aguaC, 1.06)]])], [GOT[2] + .12, sueloC], [S.nomoja - .12, t2 => camKeys(t2, [[S.nomoja, nomoja], [S.nomojaE, push(nomoja, 1.05)]])], [TGI - .05, tacC], [TCO, cartel], [TA, t2 => camKeys(t2, [[TA, aviso], [S.END, push(aviso, 1.1)]])]]));
  const esPov = t >= TM && t < TMF, esAviso = t >= TA, cuna = Math.min(seg(t, TPU, TPU + .35), 1 - seg(t, TST - .5, TST + .1)), perGab = t < T1, perFed = t < T2, perGaf = t < T3;
  fill('#000');
  drawCopisteria(t, { night: 1, items: put_ => {
    put_(CP5.ZB - 30, () => copCunaSV(cuna, t >= TIN && t < TST + .1 ? R1.x : null, R1.z));
    /* el encargado y su mesa (la visera, dos celdas más arriba de donde la pone viseraSV: en la frente, para que se le vean los ojos) */
    put_(M.z, () => copMesaSV(t, phS));
    vecTP(put_, t, 'becario', bf, EX, EZ, { y: EY, shadow: false, flip: false, after: () => copViseraSV('becario', bf, EX, EY + 2 * ELENCO.becario.cell, EZ, {}) });
    /* el perchero, el dispensador (las gotas, a su hora), la plastificadora y el aviso pegado en la copiadora */
    put_(HZ, () => copPercheroSV(t, HX, HZ, { gabardina: perGab, fedora: perFed, gafas: perGaf }));
    put_(DZ, () => { const ch = seg(t, GOT[0], GOT[2] + .5); if (ch > 0) { ctx.fillStyle = `rgba(52,74,112,${.4 * ch})`; iniElipseSV(GX + 3, GZ - 5, 12 + 26 * ch, 5 + 10 * ch); ctx.fill(); ctx.strokeStyle = `rgba(214,232,255,${.5 * ch})`; ctx.lineWidth = Math.max(.6 / U, .6 * PS(GZ)); ctx.stroke(); }
      const per = .7, gt = t >= GOT[0] - per && t < GOT[2] + .12; copDispensadorSV(gt ? t - GOT[0] + per * 20.85 : t, DX, DZ, { lado: -1, gotea: gt ? .91 : 0, sobre: t >= TD1 && t < TGI + .5 ? 57 : 0, charco: .25 + .75 * seg(t, GOT[0], GOT[2] + .5), burbuja: seg(t, S.agua + .1, S.agua + 1.0) }); });
    /* un resplandor en la pared, detrás de cada bandeja (antes que la máquina: solo aclara el fondo), para que la Copia, que es oscura, se recorte */
    if (t >= TEN && t < TD1 + .5) put_(PZ + 33, () => { for (const [sg, a] of [[-1, 1 - seg(t, TP0 + .6, TP0 + 1.6)], [1, seg(t, TP0 + 1.4, TP0 + 2.2)]]) { const al = .34 * a * seg(t, TEN, TEN + .3); if (al <= .01) continue; const p = PJ(PX + sg * 160, -(BY + 34), PZ + 30), r = 190 * PS(PZ + 30), g = ctx.createRadialGradient(p[0], p[1], 0, p[0], p[1], r);
      g.addColorStop(0, `rgba(214,226,255,${al})`); g.addColorStop(1, 'rgba(214,226,255,0)'); ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.fillStyle = g; ctx.fillRect(p[0] - r, p[1] - r, 2 * r, 2 * r); ctx.restore(); } });
    put_(PZ + 32, () => copPlastSV(t, PX, PZ, { piloto: t < TEN ? null : t < TVE ? 'rojo' : 'verde', calor: seg(t, TEN, TVE) * (1 - seg(t, TP1 + 1.5, S.bien + 1.5)), pasa: t >= TU1 && t < TS ? seg(t, TP0, TP1) : undefined }));
    put_(AZ + .1, () => copAvisoSV(AX, AY, AZ, AK));
    /* la Copia, por tramos */
    if (esPov || esAviso || t < TIN) { /* no está, o es su mirada */ }
    else if (t < S.viste) { const R = t < S.valeE + .1 ? R1 : R2; iniDesnudaSV(put_, t, R.x, R.z, { flip: true, anda: R.moving ? 1 : 0, polvo: .3, f: { quack: hablaTP('copia', t) || win(t, TC2, TC2 + .35) } }); }
    else if (t < S.enciende) iniDesnudaSV(put_, t, R3.x, R3.z, { flip: t > T3 + .5, anda: R3.moving ? 1 : 0, viste: vi, y: brinco, polvo: .3 * (1 - vi) });
    else if (t < TH0) iniDesnudaSV(put_, t, xe + 24, PZ - 46, { viste: 1, flip: t > TH0 - .25 });
    else if (t < TU1) copGiradaSV(put_, t, lerp(xe + 24, xe, uh), lerp(0, BY, sm(uh)) + hop(uh, 24), lerp(PZ - 46, ZB, uh), ut * PI / 2, { flip: true });
    else if (t < TS) { /* en la máquina: la dibuja ella, tumbada en su bandeja */ }
    else if (t < TPIE) copGiradaSV(put_, t, xs, BY, ZB, (1 - Math.pow(seg(t, TS, TPIE), 1.6)) * PI / 2, { flip: true, funda: true });
    else if (t < TD1) copiaSV(put_, t, lerp(xs, GX, sm(ud)), lerp(ZB, GZ, ud), { flip: true, y: lerp(BY, 0, ud * ud) + hop(ud, 8), brillo: false });
    else if (t < TGI) copiaSV(put_, t, GX, GZ, { flip: true, gotas, brillo: t < S.bien ? seg(t, TBR - .2, TBR + .6) : undefined });
    else copiaSV(put_, t, WX, WZ, { anda: andaP, fase, gotas });
    /* el destello de las gafas recién puestas y el del plástico recién hecho */
    put_(VZ - 2, () => copDestelloSV(VX + 12, 36, VZ - 2, seg(t, T3 + .16, T3 + .5), 11)); put_(ZB - 2, () => copDestelloSV(xs - 16, BY + 50, ZB - 2, seg(t, TPIE, TPIE + .3), 16));
  }, fx: () => { fadeTo('rgb(16,20,44)', .3); copLucesSV(t); if (cuna > .01) { const p = PJ(CP5.X, -40, 350); LGT(p[0], p[1], 520 * PS(350), '226,234,255', .3 * cuna); } } });
  /* las onomatopeyas: el chiste se tiene que entender sin sonido */
  for (const h of SE) ono('¡PAM!', t, h, M.x + 60, M.h + 16, M.z - 8, '#d8c8f0', .4);
  ono('¡FLAP!', t, T1, VX - 4, 70, VZ - 4, '#e8d8b0', .55); ono('¡PLOP!', t, T2, VX - 4, 76, VZ - 4, '#c8c0b8', .55); ono('¡CLIC!', t, T3, VX - 4, 70, VZ - 4, '#ffffff', .55);
  ono('¡CLIC!', t, TEN, PX + 86, 96, PZ - 34, '#ffb0a0', .45); ono('¡DING!', t, TVE, PX + 94, 112, PZ - 34, '#90f0a8', .6); ono('¡PLAF!', t, TU1, xe + 30, BY + 34, ZB - 8, '#e8ecf4', .5); ono('¡TAC!', t, TPIE, xs, BY + 76, ZB - 8, '#ffffff', .5);
  if (t >= TP0 && t < TP1 && !(t >= TP0 + 1.0 && t < TP0 + 2.2)) bigWord('¡BZZZZZZZT!', t, TP0, TP1, '#dff4ff', { y: .15, size: 66 });
  GOT.forEach(g => ono('¡plic!', t, g, GX + 34, 66, GZ - 4, '#a8d4ff', .45));
  if (!esAviso) TACS.forEach((c, i) => { const co = c >= TCO, x = co ? FX_ - (NT - i - 1) * Q.PASO : GX + (i + 1) * Q.PASO; ono('¡TAC!', t, c, x + 30, 36, (co ? FZ : GZ - (i + 1) * 9) - 4, '#e8ecf4', .4); });
  postFx(t, { tone: [226, 232, 248], vig: .7 });
  if (esPov) { const c = (x0, x1, y0, y1, z, s, t0, o = {}) => ({ ...iniCajaSV(x0, x1, y0, y1, z, s, t0), px: 30, ...o }), pl = t < TMB ? 0 : t < TMC ? 1 : 2;   /* cada recuadro llega cerrándose desde un poco antes del corte, para que su rótulo dé tiempo a escribirse */
    iniVisionSV(t, { a: Math.min(seg(t, TM, TM + .2), 1 - seg(t, TMF - .1, TMF)), cajas: pl === 0 ? [c(HX - 37, HX - 3, 120, 172, HZ, 'GABARDINA', TM - .3, { abajo: true }), c(HX + 2, HX + 37, 160, 181, HZ, 'FEDORA', TM - .15), c(HX + 8, HX + 28, 131, 157, HZ, 'GAFAS', TM, { abajo: true })]
      : pl === 1 ? [c(PX - 116, PX + 116, PL.h - 58, PL.h + 4, PZ - 32, 'PLASTIFICADORA A3', TMB - .25)] : [c(EX - 34, EX + 34, M.h + 1, EY + 66, EZ, 'NO ES EL ORIGINAL', TMC - .25)] }); }
  if (esAviso) iniVisionSV(t, { a: seg(t, TA, TA + .2), cajas: [{ ...iniCajaSV(AX - 15.5 * AK, AX + 15.5 * AK, AY - 11 * AK, AY + 11 * AK, AZ, 'VOTAR: ?', TA + .35), px: 46 }] });
  fadeTo('#000', 1 - seg(t, S.A, S.A + .9)); if (t > S.END - .75) fadeTo('#000', seg(t, S.END - .75, S.END)); }
