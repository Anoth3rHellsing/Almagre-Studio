/* =====================================================================
   SOLO PARA TUS VOTOS · LA LLEGADA DE LA COPIA Y LA COPISTERÍA (sufijo SV)
   En coordenadas del mundo (cm; las alturas `y`, hacia arriba) salvo lo que dice «pantalla». Lo que es del mundo se llama dentro de un put_.
   · la llegada: craterSV (el charco seco, chamuscado, con humo y huellas), chispasSV (estática), fogonazoSV (pantalla);
   · visionCopiaSV (pantalla): la imagen en gris de fotocopia, con su barra de escáner y sus rótulos;
   · la copistería: plastificadoraSV (y PLAST_SV), percheroSV, dispensadorSV (y DISP_SV), viseraSV y avisoVotarSV.
   Lo que se pinta una vez vive en COPX_SV.
   ===================================================================== */
const COPX_SV = {};
const VERDE_SV = '190,255,214';   /* el verde pálido de los rótulos de la visión de copia y de la estática */

/* =========================== LA LLEGADA =========================== */
/* EL CRÁTER en (x, z): el charco de tóner del tejado, ya seco del todo (la misma mancha que charcoMN: o.rx × o.rz = 170 × 95), cuarteado, con
   el hoyo reventado del centro por donde salió la Copia. o.quemado (0…1: el cerco chamuscado y los regueros de hollín, después del fogonazo),
   o.humo (0…1: humo gris que sube), o.huellas (0…1: huellas de pato en polvo de tóner que van saliendo hacia o.hacia = [x, z]).
   Es suelo: se llama dentro de un put_ con una z mayor que la de cualquier personaje que lo pise (p. ej. put_(TJ.ZE - 5, …)). Como el humo sube y lo
   taparía lo que haya detrás del cráter, se puede pedir por partes: o.solo = 'suelo' (todo menos el humo, al fondo) y, en otro put_ a la z del
   cráter, o.solo = 'humo'. o.colHuella ([r, g, b]: gris claro, para que se lean sobre la grava de noche), o.kHuella (su tamaño: 1,7; a 1 miden 11 cm) */
function craterSV(t, x, z, o = {}) { const rx = o.rx ?? 170, rz = o.rz ?? 95, que = clamp(o.quemado ?? 0), hu = clamp(o.humo ?? 0), pis = clamp(o.huellas ?? 0); if (z - rz - CAM.z < 30) return;
  const humo = () => { if (hu > .01) { humoSube(t, x + 10, -6, z, { n: 10, per: 3.4, h: 240, r: 64, wx: 50, a: .95 * hu, col: [206, 208, 224], seed: 71 }); humoSube(t, x - 60, -3, z + 24, { n: 5, per: 4.1, h: 130, r: 36, wx: 30, a: .6 * hu, col: [180, 182, 198], seed: 73 }); } };
  if (o.solo === 'humo') { humo(); return; }
  const forma = th => 1 + .11 * Math.sin(3 * th + 1) + .07 * Math.sin(5 * th + 2.2) + .045 * Math.sin(8 * th + .6), N = 44, s = PS(z);
  const poli = (k, ox = 0, oz = 0, f2 = 1) => { ctx.beginPath(); for (let i = 0; i < N; i++) { const th = i / N * TAU, rr = lerp(1, forma(th), f2) * k, p = PJ(x + ox + Math.cos(th) * rx * rr, 0, z + oz + Math.sin(th) * rz * rr); i ? ctx.lineTo(p[0], p[1]) : ctx.moveTo(p[0], p[1]); } ctx.closePath(); };
  const P = (th, rr) => PJ(x + Math.cos(th) * rx * rr, 0, z + Math.sin(th) * rz * rr);
  /* 0 · lo chamuscado: un cerco de hollín que se pierde hacia fuera y sus regueros, como rayos */
  if (que > .01) { for (const [k, a] of [[1.62, .1], [1.44, .16], [1.28, .22], [1.14, .3]]) { ctx.fillStyle = `rgba(16,13,16,${a * que})`; poli(k, 0, 0, .7); ctx.fill(); }
    ctx.lineCap = 'round'; for (let i = 0; i < 40; i++) { const th = (i + hsh(i, 21.3) * .9) / 40 * TAU, r0 = .98 * forma(th), largo = hsh(i, 23.1), r1 = r0 + .05 + largo * largo * .42, a = P(th, r0), m = P(th + (hsh(i, 25) - .5) * .06, (r0 + r1) / 2), b = P(th + (hsh(i, 26) - .5) * .12, r1);
      ctx.strokeStyle = `rgba(14,11,14,${(.22 + hsh(i, 27) * .3) * que})`; ctx.lineWidth = Math.max(.7 / U, (2.4 + hsh(i, 29) * 5) * s); ctx.beginPath(); ctx.moveTo(a[0], a[1]); ctx.lineTo(m[0], m[1]); ctx.stroke(); ctx.lineWidth *= .45; ctx.beginPath(); ctx.moveTo(m[0], m[1]); ctx.lineTo(b[0], b[1]); ctx.stroke(); } }
  /* 1 · la mancha seca: el cerco, la costra mate y sus grietas (como la dejó el sol de enero) */
  ctx.fillStyle = 'rgba(40,40,48,.32)'; poli(1.07); ctx.fill(); ctx.fillStyle = cssc(mixc([84, 84, 92], [44, 40, 44], que * .6)); poli(1); ctx.fill(); ctx.fillStyle = cssc(mixc([112, 112, 120], [70, 66, 70], que * .6)); poli(.94, -4, 2); ctx.fill();
  ctx.save(); poli(1); ctx.clip(); ctx.strokeStyle = 'rgba(30,30,38,.8)'; ctx.lineWidth = Math.max(.7 / U, .9 * s); ctx.lineJoin = 'round'; ctx.beginPath();
  for (let i = 0; i < 46; i++) { const th = hsh(i, 31) * TAU; let rr = .28 + hsh(i, 37) * .5; const q = []; for (let j = 0; j < 4; j++) { const t2 = th + (hsh(i * 5 + j, 41) - .5) * .28 * j; q.push(P(t2, rr)); rr += .09 + hsh(i + j, 43) * .1; } q.forEach((p, j) => j ? ctx.lineTo(p[0], p[1]) : ctx.moveTo(p[0], p[1])); }
  for (let i = 0; i < 30; i++) { const th = hsh(i, 51) * TAU, rr = .4 + hsh(i, 53) * .6, p = P(th, rr), p2 = P(th + .16, rr * 1.02); ctx.moveTo(p[0], p[1]); ctx.lineTo(p2[0], p2[1]); } ctx.stroke();
  ctx.strokeStyle = 'rgba(150,150,160,.25)'; ctx.lineWidth = Math.max(.5 / U, .4 * s); ctx.translate(.8 * s, .8 * s); ctx.stroke(); ctx.restore();
  /* 2 · el hoyo: donde quedaba lo último mojado, la costra reventada hacia fuera (placas levantadas, con su canto claro) y el fondo, negro mate */
  { ctx.fillStyle = 'rgb(58,58,66)'; poli(.47, 6, -1, .8); ctx.fill(); ctx.fillStyle = 'rgb(24,24,30)'; poli(.36, 8, -2, .8); ctx.fill(); ctx.fillStyle = 'rgb(12,12,16)'; poli(.27, 8, 0, .6); ctx.fill();
    for (let i = 0; i < 11; i++) { const th = (i + hsh(i, 61) * .6) / 11 * TAU, a = P(th - .17, .36), b = P(th + .17, .36), c = P(th + .06 * (hsh(i, 63) - .5), .5 + hsh(i, 65) * .12), up = (5 + hsh(i, 67) * 7) * s;
      ctx.fillStyle = cssc(shc([96, 96, 104], Math.sin(th) < 0 ? -.3 : .08)); ctx.beginPath(); ctx.moveTo(a[0] + 8 * s, a[1]); ctx.lineTo(b[0] + 8 * s, b[1]); ctx.lineTo(c[0] + 8 * s, c[1] - up); ctx.closePath(); ctx.fill();
      ctx.strokeStyle = 'rgba(206,206,216,.5)'; ctx.lineWidth = Math.max(.5 / U, .6 * s); ctx.beginPath(); ctx.moveTo(b[0] + 8 * s, b[1]); ctx.lineTo(c[0] + 8 * s, c[1] - up); ctx.stroke(); }
    if (que > .01) { ctx.fillStyle = `rgba(8,6,8,${.5 * que})`; poli(.5, 6, -1, .8); ctx.fill(); } }
  /* 3 · las huellas de pato, en polvo de tóner, del borde del cráter hacia o.hacia: cada vez más flojas */
  if (pis > .01 && o.hacia) { const dx = o.hacia[0] - x, dz = o.hacia[1] - z, D = Math.hypot(dx, dz) || 1, ux = dx / D, uz = dz / D, kh = o.kHuella ?? 1.7, d0 = Math.hypot(ux * rx, uz * rz) * .82, paso = 21 * kh, n = Math.min(40, Math.floor((D - d0) / paso));
    for (let i = 0; i < n; i++) { const a = clamp(pis * n - i); if (a <= 0) break; const d = d0 + i * paso, lado = i % 2 ? 1 : -1, cx = x + ux * d - uz * lado * 6.5 * kh, cz = z + uz * d + ux * lado * 6.5 * kh, ang = (hsh(i, 71) - .5) * .3 + lado * .22, ca = Math.cos(ang), sa = Math.sin(ang);
      const Q = (f, l) => { const fx = (f * ca - l * sa) * kh, lx = (f * sa + l * ca) * kh; return [cx + ux * fx - uz * lx, -.15, cz + uz * fx + ux * lx]; }, G = poly3([Q(-4, 0), Q(4.5, -6.5), Q(3.4, -2.6), Q(7.5, 0), Q(3.4, 2.6), Q(4.5, 6.5)]);
      if (G) { const al = a * lerp(1, .4, i / Math.max(1, n - 1)), H2 = poly3(Array.from({ length: 10 }, (_, j) => { const an = j / 10 * TAU; return Q(2 + Math.cos(an) * 10, Math.sin(an) * 10); })); if (H2) { ctx.fillStyle = cssc(o.colHuella || [214, 214, 228], al * .16); ctx.fill(H2); } ctx.fillStyle = cssc(o.colHuella || [214, 214, 228], al); ctx.fill(G); } } }
  /* 4 · el humo */
  if (o.solo !== 'suelo') humo(); }
/* ESTÁTICA: arcos eléctricos finos, blancos y verdosos, que recorren un objeto con el centro en (x, altura y, z). El objeto mide o.w × o.h cm
   (220 × 150) × k; cada 1/16 s saltan otros. o.a (0…1), o.n (cuántos arcos como mucho: 5), o.seed */
function chispasSV(t, x, y, z, k = 1, o = {}) { const A = clamp(o.a ?? 1); if (A <= .01) return; const Q = cosaPxRR(x, y, z, k); if (!Q) return; const u = Q.u, w = (o.w ?? 220) * u, h = (o.h ?? 150) * u, fr = Math.floor(t * 16), sd = o.seed ?? 0, n = o.n ?? 6; let vivos = 0;
  ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.lineCap = 'round'; ctx.lineJoin = 'round';
  for (let j = 0; j < n; j++) { const H1 = q => hsh(fr * 1.37 + j * 17.3 + sd, q); if (H1(1) > .62 * A + .1) continue; vivos++;
    const x0 = (H1(2) - .5) * w, y0 = (H1(3) - .5) * h, an = H1(4) * TAU, len = (34 + H1(5) * 90) * u, x1 = clamp(x0 + Math.cos(an) * len, -w / 2, w / 2), y1 = clamp(y0 + Math.sin(an) * len * .8, -h / 2, h / 2), nx = -(y1 - y0), ny = x1 - x0, nl = Math.hypot(nx, ny) || 1, pts = [];
    for (let i = 0; i <= 7; i++) { const f = i / 7, jit = i === 0 || i === 7 ? 0 : (hsh(fr + j * 7 + i * 3.1 + sd, 6) - .5) * len * .3; pts.push([Q.X + lerp(x0, x1, f) + nx / nl * jit, Q.Y + lerp(y0, y1, f) + ny / nl * jit]); }
    const traza = () => { ctx.beginPath(); pts.forEach((p, i) => i ? ctx.lineTo(p[0], p[1]) : ctx.moveTo(p[0], p[1])); /* una rama */ const m = pts[3 + (j % 3)], bx = m[0] + (H1(7) - .5) * len * .7, by = m[1] + (H1(8) - .2) * len * .5; ctx.moveTo(m[0], m[1]); ctx.lineTo((m[0] + bx) / 2 + (H1(9) - .5) * 8 * u, (m[1] + by) / 2); ctx.lineTo(bx, by); ctx.stroke(); };
    ctx.strokeStyle = `rgba(150,255,214,${.34 * A})`; ctx.lineWidth = Math.max(4, 4.4 * u); traza(); ctx.strokeStyle = `rgba(236,255,246,${.97 * A})`; ctx.lineWidth = Math.max(1.4, 1.2 * u); traza(); }
  ctx.restore(); T0();
  if (vivos) { const p = PJ(x, -y, z); LGF(p[0], p[1], Math.max(w, h) / U * .42, VERDE_SV, Math.min(.3, .07 * vivos) * A); } }
/* EL FOGONAZO DEL ESCÁNER (pantalla), desde t0: una barra de luz blanca verdosa barre la pantalla de arriba abajo en 0,35 s (lo que deja atrás queda
   velado), dos cuadros de blanco total y una persistencia que se apaga en 1,2 s con ruido de fotocopia (rayas horizontales y dos bandas de tóner
   que resbalan). o.a (0…1). FOGONAZO_SV: sus tiempos (barre, blanco, cola), por si la escena quiere atarse a ellos */
const FOGONAZO_SV = { barre: .35, blanco: 2 / 24, cola: 1.2 };
function fogonazoSV(t, t0, o = {}) { const u = t - t0, F = FOGONAZO_SV, A = clamp(o.a ?? 1); if (u < 0 || u > F.barre + F.blanco + F.cola || A <= .01) return; const k = insK();
  ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0);
  if (u < F.barre) { const e = u / F.barre, yb = e * e * (H * 1.12) - H * .06, gr = H * .16;
    ctx.globalCompositeOperation = 'lighter'; ctx.fillStyle = `rgba(150,214,180,${.36 * A})`; ctx.fillRect(0, 0, W, Math.max(0, yb));
    const g = ctx.createLinearGradient(0, yb - gr * 1.7, 0, yb + gr * .5); g.addColorStop(0, 'rgba(170,255,214,0)'); g.addColorStop(.62, `rgba(190,255,224,${.5 * A})`); g.addColorStop(.77, `rgba(255,255,255,${A})`); g.addColorStop(.82, `rgba(255,255,255,${A})`); g.addColorStop(1, 'rgba(170,255,214,0)');
    ctx.fillStyle = g; ctx.fillRect(0, yb - gr * 1.7, W, gr * 2.2); ctx.globalCompositeOperation = 'source-over'; ctx.fillStyle = `rgba(255,255,255,${A})`; ctx.fillRect(0, yb - 3 * k, W, 6 * k); }
  else if (u < F.barre + F.blanco) { ctx.fillStyle = `rgba(255,255,255,${A})`; ctx.fillRect(0, 0, W, H); }
  else { const v = (u - F.barre - F.blanco) / F.cola, p = Math.pow(1 - v, 2.3), fr = Math.floor(t * 20);
    ctx.fillStyle = `rgba(${lerp(255, 206, v) | 0},255,${lerp(255, 226, v) | 0},${.96 * p * A})`; ctx.fillRect(0, 0, W, H);
    /* el ruido de fotocopia: rayas finas, claras y oscuras, que cambian de sitio, y dos bandas de tóner que bajan */
    const ar = (1 - v) * A * clamp(v * 9);
    for (let i = 0; i < 34; i++) { const y = hsh(i, fr * .37 + 1.1) * H, hh = Math.max(1, (1 + hsh(i, fr * .11 + 5) * hsh(i, 9.3) * 9) * k), osc = hsh(i, fr * .23 + 3.3) < .55; ctx.fillStyle = osc ? `rgba(22,26,24,${(.1 + hsh(i, 7.7) * .34) * ar})` : `rgba(255,255,255,${(.16 + hsh(i, 8.8) * .4) * ar})`; ctx.fillRect(0, Math.round(y), W, Math.ceil(hh)); }
    for (let i = 0; i < 2; i++) { const y = ((v * (.5 + i * .3) + .18 + i * .47) % 1) * H * 1.2 - H * .1, hh = (46 + i * 34) * k, g = ctx.createLinearGradient(0, y, 0, y + hh); g.addColorStop(0, 'rgba(18,22,20,0)'); g.addColorStop(.5, `rgba(18,22,20,${.3 * ar})`); g.addColorStop(1, 'rgba(18,22,20,0)'); ctx.fillStyle = g; ctx.fillRect(0, y, W, hh); } }
  ctx.restore(); T0(); }

/* =========================== LA VISIÓN DE COPIA (pantalla) =========================== */
/* texto que se escribe solo (Space Mono, verde pálido, con su sombra): devuelve el ancho de lo escrito */
function visionTxtSV(txt, x, y, px, edad, o = {}) { const n = Math.max(0, Math.min(txt.length, Math.floor(edad * (o.cps ?? 30)))), s = txt.slice(0, n), A = o.a ?? 1; ctx.font = `700 ${px}px "Space Mono", monospace`; ctx.textAlign = 'left'; ctx.textBaseline = 'middle';
  const w = ctx.measureText(s).width, wt = ctx.measureText(txt).width, x0 = o.dcha ? x - wt : x;
  if (o.fondo && n > 0) { ctx.fillStyle = `rgba(10,14,12,${.5 * A})`; ctx.fillRect(x0 - px * .3, y - px * .68, w + px * .6, px * 1.36); }
  ctx.fillStyle = `rgba(8,12,10,${.75 * A})`; ctx.fillText(s, x0 + px * .07, y + px * .07); ctx.fillStyle = `rgba(${VERDE_SV},${A})`; ctx.fillText(s, x0, y);
  /* el cursor: un bloque mientras escribe (y parpadeando al acabar, si o.cursor) */
  if (edad >= 0 && (n < txt.length || (o.cursor && Math.floor(edad * 3) % 2 === 0))) ctx.fillRect(x0 + w + px * .12, y - px * .46, px * .52, px * .92); return w; }
/* LA VISIÓN DE COPIA: se dibuja ENCIMA de la escena ya pintada (después de postFx). La imagen se vuelve gris de fotocopia, con el contraste
   quemado y motas de tóner (todo con operaciones de composición: nunca ctx.filter), con una barra de escáner que baja en bucle, cuatro
   corchetes en las esquinas y rótulos en Space Mono verde pálido que se escriben solos (o.luz, 0…1: cuánto se queman los claros, .46: una escena de
   noche se aclara como una fotocopia mal graduada; o.contraste, 0…1: cuánto se empastan los negros, .3):
   o.lineas = [[t0, 'TEXTO'], …]: una columna a la izquierda, abajo (su última línea queda en o.pie = .7 del alto: por encima de la caja de diálogo)
   o.cajas = [{ x, y, w, h, txt, t0 }, …]: recuadros en 0…1 de la pantalla (x, y = la esquina de arriba a la izquierda) que se cierran sobre lo que la
     Copia identifica, con su etiqueta (arriba; con abajo: true, debajo)
   o.a (0…1), o.cabecera (el rótulo de arriba a la derecha: 'MODO: COPIA · 100 % · A4'; false: sin él), o.barra (false: sin barra) */
function visionCopiaSV(t, o = {}) { const A = clamp(o.a ?? 1); if (A <= .01) return; const k = insK(), fr = Math.floor(t * 14);
  ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0);
  /* 1 · gris de fotocopia (un relleno en `saturation`), los claros quemados (`color-dodge`) y los negros empastados (`color-burn`, con un punto de
     verde): tres rellenos de pantalla, que es lo que cuesta (unos 5 ms a 1280 × 720 sin GPU). Y el velo frío */
  ctx.globalAlpha = A; ctx.globalCompositeOperation = 'saturation'; ctx.fillStyle = 'rgb(128,128,128)'; ctx.fillRect(0, 0, W, H);
  { const lu = clamp(o.luz ?? .46), co = clamp(o.contraste ?? .3); if (lu > .01) { const v = Math.round(lu * 190); ctx.globalCompositeOperation = 'color-dodge'; ctx.fillStyle = `rgb(${v},${v},${v})`; ctx.fillRect(0, 0, W, H); }
    if (co > .01) { const v = Math.round(255 - co * 52); ctx.globalCompositeOperation = 'color-burn'; ctx.fillStyle = `rgb(${v - 5},${v},${v - 3})`; ctx.fillRect(0, 0, W, H); } }
  ctx.globalCompositeOperation = 'source-over'; ctx.fillStyle = 'rgba(52,76,64,.15)'; ctx.fillRect(0, 0, W, H);
  /* el grano: motas de tóner, oscuras y claras, que saltan 14 veces por segundo (dos trazados, no un relleno de pantalla); y dos rayas del tambor */
  { const kk = Math.max(1, Math.round(1.5 * k)), n = 620; for (const [col, sd] of [['rgba(10,13,12,.5)', 1.3], ['rgba(250,253,251,.42)', 5.9]]) { ctx.fillStyle = col; ctx.beginPath();
      for (let i = 0; i < n; i++) { const x = hsh(i + sd, fr * .713 + sd) * W, y = hsh(i * 1.7 + sd, fr * .377 + 2.1) * H, q = i % 5 === 0 ? kk * 2 : kk; ctx.rect(x | 0, y | 0, q, i % 7 === 0 ? kk : q); } ctx.fill(); }
    ctx.fillStyle = 'rgba(14,18,16,.1)'; ctx.fillRect(Math.round(W * .312), 0, Math.max(1, Math.round(2 * k)), H); ctx.fillRect(Math.round(W * .781), 0, Math.max(1, Math.round(1.2 * k)), H);
    for (let i = 0; i < 5; i++) { ctx.fillStyle = `rgba(14,18,16,${.04 + hsh(i, fr * .19) * .07})`; ctx.fillRect(0, Math.round(hsh(i, fr * .53 + 4) * H), W, Math.max(1, Math.round((1 + hsh(i, 3) * 2) * k))); } }
  /* 2 · la barra de luz del escáner, que baja en bucle (2,6 s), con su estela */
  if (o.barra !== false) { const u = ((t / 2.6) % 1 + 1) % 1, yb = u * (H + 160 * k) - 60 * k, g = ctx.createLinearGradient(0, yb - 110 * k, 0, yb); g.addColorStop(0, `rgba(${VERDE_SV},0)`); g.addColorStop(1, `rgba(${VERDE_SV},.2)`);
    ctx.globalCompositeOperation = 'lighter'; ctx.fillStyle = g; ctx.fillRect(0, yb - 110 * k, W, 110 * k); ctx.fillStyle = 'rgba(236,255,244,.75)'; ctx.fillRect(0, yb, W, Math.max(1, 2.4 * k)); ctx.globalCompositeOperation = 'source-over'; }
  /* 3 · los cuatro corchetes y la cabecera */
  const m = 34 * k, L = 54 * k; ctx.lineCap = 'butt'; ctx.lineJoin = 'miter'; ctx.beginPath();
  for (const [sx, sy] of [[0, 0], [1, 0], [0, 1], [1, 1]]) { const x = sx ? W - m : m, y = sy ? H - m : m, dx = sx ? -L : L, dy = sy ? -L : L; ctx.moveTo(x + dx, y); ctx.lineTo(x, y); ctx.lineTo(x, y + dy); }
  ctx.strokeStyle = 'rgba(8,12,10,.55)'; ctx.lineWidth = Math.max(3, 6 * k); ctx.stroke(); ctx.strokeStyle = `rgba(${VERDE_SV},.95)`; ctx.lineWidth = Math.max(1.5, 3 * k); ctx.stroke();
  if (o.cabecera !== false) { visionTxtSV(o.cabecera || 'MODO: COPIA · 100 % · A4', W - m - 22 * k, m + 28 * k, 19 * k, 99, { dcha: true, a: .9, fondo: true }); if (Math.floor(t * 1.6) % 2 === 0) { ctx.fillStyle = `rgba(${VERDE_SV},.9)`; ctx.fillRect(W - m - 22 * k - 4 * k, m + 50 * k, -64 * k, 3 * k); } }
  /* 4 · los recuadros: llegan grandes y se cierran sobre la cosa (0,28 s), parpadean un instante y sacan su etiqueta */
  for (const c of o.cajas || []) { const e = t - (c.t0 ?? -99); if (e < 0) continue; const q = clamp(e / .28), ex = 1 + (1 - sm(q)) * .7, cx = (c.x + c.w / 2) * W, cy = (c.y + c.h / 2) * H, w = c.w * W * ex, h = c.h * H * ex, x0 = cx - w / 2, y0 = cy - h / 2, l = Math.min(w, h) * .26, par = e < .55 && Math.floor(e * 22) % 2 === 1;
    if (par) continue; ctx.strokeStyle = `rgba(${VERDE_SV},${.45 * q})`; ctx.lineWidth = Math.max(1, 1.3 * k); ctx.strokeRect(x0, y0, w, h);
    ctx.strokeStyle = `rgba(8,12,10,${.6 * q})`; ctx.lineWidth = Math.max(2.5, 5.4 * k); const esq = () => { ctx.beginPath(); for (const [sx, sy] of [[0, 0], [1, 0], [0, 1], [1, 1]]) { const x = sx ? x0 + w : x0, y = sy ? y0 + h : y0, dx = sx ? -l : l, dy = sy ? -l : l; ctx.moveTo(x + dx, y); ctx.lineTo(x, y); ctx.lineTo(x, y + dy); } ctx.stroke(); }; esq(); ctx.strokeStyle = `rgba(${VERDE_SV},${q})`; ctx.lineWidth = Math.max(1.5, 3 * k); esq();
    if (c.txt && e > .3) { const px = (c.px ?? 21) * k, abajo = c.abajo ?? (y0 - px * 1.1 < m + 60 * k), ty = abajo ? y0 + h + px * .95 : y0 - px * .85; visionTxtSV(c.txt, clamp(x0, m + 8 * k, W - m - 8 * k - c.txt.length * px * .62), ty, px, e - .3, { fondo: true, cursor: e < 1.6 + c.txt.length / 30 }); } }
  /* 5 · la columna de líneas, abajo a la izquierda */
  { const Ls = o.lineas || [], px = 24 * k, lh = 34 * k, yb = H * (o.pie ?? .7), ult = Ls.reduce((a, l, i) => t >= l[0] ? i : a, -1);
    Ls.forEach(([t0, txt], i) => { if (t < t0) return; visionTxtSV(txt, m + 26 * k, yb - (Ls.length - 1 - i) * lh, px, t - t0, { fondo: true, cursor: i === ult }); }); }
  ctx.restore(); T0(); }

/* =========================== LA PLASTIFICADORA A3 =========================== */
/* PLAST_SV: w × h (el ancho del cuerpo y el alto total, con su mueble), entrada y salida (lo que se apartan del centro, en x, los centros de las dos
   bandejas), bandeja (la altura del centro de las bandejas), boca (el medio ancho del cuerpo: por ahí entra y sale), fondo (lo que mide hacia el fondo) */
const PLAST_SV = { w: 220, h: 110, entrada: -153, salida: 153, bandeja: 80, boca: 110, fondo: 64, mueble: 56 };
function plastPaintSV() { if (COPX_SV.plast) return; const r = mulberry32(5150);
  { const T = tex(220, 54, 5), g = T.g;   /* el frente de la máquina, en cm (y hacia abajo desde lo alto) */
    const gr = g.createLinearGradient(0, 0, 0, 54); gr.addColorStop(0, 'rgb(188,192,198)'); gr.addColorStop(.2, 'rgb(170,174,182)'); gr.addColorStop(1, 'rgb(142,146,156)'); g.fillStyle = gr; g.fillRect(0, 0, 220, 54);
    for (let i = 0; i < 3600; i++) { g.fillStyle = `rgba(${r() < .5 ? '236,240,246' : '40,44,56'},${.03 + r() * .06})`; g.beginPath(); g.arc(r() * 220, r() * 54, .12 + r() * .34, 0, TAU); g.fill(); }
    /* la franja de arriba, más oscura, con la placa */
    g.fillStyle = 'rgb(74,78,90)'; g.fillRect(0, 0, 220, 12.5); g.fillStyle = 'rgba(255,255,255,.16)'; g.fillRect(0, 0, 220, .5); g.fillStyle = 'rgba(0,0,0,.3)'; g.fillRect(0, 12.5, 220, .6);
    { const p = g.createLinearGradient(0, 2, 0, 10.5); p.addColorStop(0, 'rgb(236,238,232)'); p.addColorStop(1, 'rgb(204,206,202)'); g.fillStyle = 'rgba(0,0,0,.35)'; g.fillRect(6.4, 2.5, 150, 8.4); g.fillStyle = p; g.fillRect(6, 2, 150, 8.4);
      g.fillStyle = 'rgb(40,42,52)'; g.font = '7.6px "Bebas Neue", sans-serif'; g.textAlign = 'left'; g.textBaseline = 'middle'; g.fillText('PLASTIFICADORA A3 · USO INTERNO', 9.5, 6.55, 143);
      g.fillStyle = 'rgb(120,124,132)'; for (const x of [7.6, 154.4]) { g.beginPath(); g.arc(x, 6.2, .55, 0, TAU); g.fill(); } }
    g.fillStyle = 'rgb(214,216,222)'; g.font = '700 2.6px "Space Mono", monospace'; g.textAlign = 'center'; g.fillText('LISTA', 204, 9.6); g.fillText('CALOR', 188, 9.6);
    /* la rejilla de la izquierda, la ventanilla (el hueco, negro: los rodillos se dibujan en vivo) y los mandos de la derecha */
    for (let i = 0; i < 9; i++) { const y = 18 + i * 3.4; g.fillStyle = 'rgba(30,34,44,.7)'; g.fillRect(12, y, 46, 1.5); g.fillStyle = 'rgba(240,244,250,.3)'; g.fillRect(12, y + 1.5, 46, .4); }
    g.fillStyle = 'rgb(96,100,110)'; g.fillRect(72, 13.6, 76, 36.8); g.fillStyle = 'rgb(16,17,22)'; g.fillRect(74, 15.6, 72, 32.8); g.fillStyle = 'rgba(255,255,255,.3)'; g.fillRect(72, 50.4, 76, .5);
    { const cx = 176, cy = 31; g.fillStyle = 'rgba(0,0,0,.3)'; g.beginPath(); g.arc(cx + .4, cy + .6, 8.4, 0, TAU); g.fill(); g.fillStyle = 'rgb(58,62,72)'; g.beginPath(); g.arc(cx, cy, 8, 0, TAU); g.fill(); g.fillStyle = 'rgb(96,100,112)'; g.beginPath(); g.arc(cx, cy, 5.4, 0, TAU); g.fill(); g.strokeStyle = 'rgb(232,236,240)'; g.lineWidth = 1; g.beginPath(); g.moveTo(cx, cy); g.lineTo(cx + 3.6, cy - 3.6); g.stroke();
      g.fillStyle = 'rgb(60,64,74)'; for (let i = 0; i < 7; i++) { const a = PI * .8 + i / 6 * PI * 1.4; g.fillRect(cx + Math.cos(a) * 10.6 - .3, cy + Math.sin(a) * 10.6 - .3, .7, .7); }
      g.fillStyle = 'rgb(46,48,58)'; g.fillRect(194, 22, 16, 9); g.fillStyle = 'rgb(210,60,52)'; g.fillRect(195, 23, 7, 7); g.fillStyle = 'rgb(86,22,20)'; g.fillRect(202, 23, 7, 7); g.fillStyle = 'rgba(255,255,255,.5)'; g.fillRect(195, 23, 7, .8);
      g.fillStyle = 'rgb(240,238,226)'; g.save(); g.translate(202, 41); g.rotate(.05); g.fillRect(-10, -3.6, 20, 7.2); g.fillStyle = 'rgb(200,50,50)'; g.font = '700 2.3px "Space Mono", monospace'; g.fillText('NO METER', 0, -1.2); g.fillText('LA CORBATA', 0, 1.6); g.restore(); }
    { const sh = g.createLinearGradient(0, 0, 0, 54); sh.addColorStop(.75, 'rgba(0,0,0,0)'); sh.addColorStop(1, 'rgba(0,0,0,.2)'); g.fillStyle = sh; g.fillRect(0, 0, 220, 54); }
    COPX_SV.plast = T; }
  { const T = tex(200, 56, 4), g = T.g;   /* el mueble: dos puertas de chapa gris, con sus tiradores, y el zócalo */
    g.fillStyle = 'rgb(124,128,138)'; g.fillRect(0, 0, 200, 56); for (let i = 0; i < 2200; i++) { g.fillStyle = `rgba(${r() < .5 ? '226,230,238' : '30,34,46'},${.03 + r() * .06})`; g.beginPath(); g.arc(r() * 200, r() * 56, .14 + r() * .4, 0, TAU); g.fill(); }
    for (const x of [3, 101]) { g.fillStyle = 'rgba(24,28,38,.45)'; g.fillRect(x, 3, 96, .6); g.fillRect(x, 3, .6, 44); g.fillStyle = 'rgba(236,240,248,.3)'; g.fillRect(x, 46.4, 96, .6); g.fillRect(x + 95.4, 3, .6, 44); }
    g.fillStyle = 'rgb(196,200,208)'; g.fillRect(89, 18, 2.4, 14); g.fillRect(108.6, 18, 2.4, 14); g.fillStyle = 'rgba(0,0,0,.3)'; g.fillRect(91.4, 18.6, .8, 14); g.fillRect(111, 18.6, .8, 14);
    g.fillStyle = 'rgb(62,66,76)'; g.fillRect(0, 50, 200, 6); g.fillStyle = 'rgba(255,255,255,.14)'; g.fillRect(0, 50, 200, .4);
    for (let i = 0; i < 60; i++) { g.fillStyle = `rgba(40,40,50,${.06 + r() * .1})`; g.beginPath(); g.ellipse(r() * 200, 50 - r() * r() * 16, .4 + r() * 1.6, .3 + r(), 0, 0, TAU); g.fill(); }
    COPX_SV.plastM = T; } }
LOAD_MO.push(['Calentando la plastificadora…', () => { plastPaintSV(); avisoPaintSV(); copiaCajaSV(); }]);
/* LA PLASTIFICADORA A3 en (x, z), vista de frente: una máquina gris, grande y baja (220 × 110 con su mueble; con las bandejas, 392 de punta a punta).
   La bandeja de entrada a la izquierda y la de salida a la derecha (dos atriles inclinados hacia cámara: lo que llevan encima se ve), los dos
   rodillos por la ventanilla, el piloto y la placa «PLASTIFICADORA A3 · USO INTERNO». Se llama dentro de un put_ (ordénala por z + 32).
   o.piloto ('rojo': calentando, parpadea; 'verde': lista), o.calor (0…1: el aire tiembla encima y sube un hilo de vapor; los rodillos giran),
   o.pasa (0…1: LA COPIA PASANDO, tumbada boca arriba y de cabeza: 0 = entera en la bandeja de entrada, mate y gris; 1 = entera en la de salida,
   rígida y brillante, con su funda; la máquina dibuja las dos mitades a la vez: la cabeza ya asoma plastificada por la derecha cuando las patas
   todavía no han entrado por la izquierda. Sin o.pasa no hay nadie), o.f (opciones de cara de la Copia que pasa),
   o.vapor (0…1: una bocanada por la boca de salida; sin dar, sale sola mientras pasa) */
function plastificadoraSV(t, x, z, o = {}) { if (z - 34 - CAM.z < 20) return; if (!COPX_SV.plast) plastPaintSV();
  const L = PLAST_SV, zf = z - 32, s = PS(zf), cal = clamp(o.calor ?? 0), pasa = o.pasa == null ? null : clamp(o.pasa), yL = 62, yH = 98, zL = z - 30, zH = z + 8, B = copiaCajaSV(), hE = B.hc * 2.6, TUN = 12;
  /* por dentro la máquina es un túnel de 12 cm: lo que entra por la boca de la izquierda asoma enseguida por la de la derecha (así se ven las dos
     mitades a la vez). cab = por dónde va la cabeza, en cm desde la boca de entrada */
  const cab = pasa === null ? 0 : lerp(L.entrada + hE / 2 + L.boca, TUN + L.salida - hE / 2 - L.boca + hE, pasa);
  sombraContacto(x - 100, x + 100, z - 30, z + 30, { r: 20, a: .5 });
  /* 1 · las dos bandejas (por detrás del cuerpo): el atril, sus guías, su labio de abajo y la escuadra que lo aguanta */
  const bandeja = sg => { const xa = x + sg * 108, xb = x + sg * 198, x0 = Math.min(xa, xb), x1 = Math.max(xa, xb);
    { const P = poly3([[xb, -yL + 2, zL + 3], [xb, -yH + 2, zH + 3], [x + sg * 110, -yL + 14, zH + 3], [x + sg * 110, -yL + 14, zL + 3]]); if (P) { ctx.fillStyle = 'rgb(86,90,100)'; ctx.fill(P); } }
    { const P = poly3([[x0, -yL, zL], [x1, -yL, zL], [x1, -yH, zH], [x0, -yH, zH]]); if (P) { const a = PJ(x0, -yH, zH), b = PJ(x0, -yL, zL), g = ctx.createLinearGradient(0, a[1], 0, b[1]); g.addColorStop(0, 'rgb(206,210,216)'); g.addColorStop(1, 'rgb(176,180,190)'); ctx.fillStyle = g; ctx.fill(P); ctx.strokeStyle = 'rgba(40,44,56,.5)'; ctx.lineWidth = Math.max(.6 / U, .5 * s); ctx.stroke(P); } }
    ctx.strokeStyle = 'rgba(60,64,76,.4)'; ctx.lineWidth = Math.max(.5 / U, .45 * s); ctx.beginPath(); for (const f of [.2, .5, .8]) { const a = PJ(x0 + 4, -lerp(yL, yH, f), lerp(zL, zH, f)), b = PJ(x1 - 4, -lerp(yL, yH, f), lerp(zL, zH, f)); ctx.moveTo(a[0], a[1]); ctx.lineTo(b[0], b[1]); } ctx.stroke(); };
  const labio = sg => { const xa = x + sg * 108, xb = x + sg * 198; box3({ x0: Math.min(xa, xb), x1: Math.max(xa, xb), y0: -yL - 4, y1: -yL + 2.5, z0: zL - 2.5, z1: zL }, { front: [150, 154, 164], top: [214, 218, 224], left: [120, 124, 134], right: [120, 124, 134] }); };
  /* la Copia tumbada en una bandeja: el lienzo de pie se pega con la cabeza hacia +x y el pico hacia lo alto del atril */
  const tumbada = (plast) => { if (pasa === null || (plast ? cab <= TUN : cab - hE >= 0)) return; const cxw = (plast ? x + L.boca + cab - TUN : x - L.boca + cab) - hE / 2, cell = Math.max(1, Math.round(2.6 * PS(z - 11) * U)), wp = B.wc * cell, hp = B.hc * cell, hl = hE / 2;
    const O = toPx(PJ(cxw + hl, -yL - 1.2, zL)), Pu = toPx(PJ(cxw + hl, -yH - 1.2, zH)), Pv = toPx(PJ(cxw - hl, -yL - 1.2, zL)), cl = toPx(PJ(x, -yL, zL))[0];
    ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.beginPath(); if (plast) ctx.rect(cl, 0, W - cl, H); else ctx.rect(0, 0, cl, H); ctx.clip();
    ctx.setTransform((Pu[0] - O[0]) / wp, (Pu[1] - O[1]) / wp, (Pv[0] - O[0]) / hp, (Pv[1] - O[1]) / hp, O[0], O[1]);
    const f = { spy: true, shades: true, ...(o.f || {}), step: false, kick: false }, c = plast ? copiaTonerSV(f) : copiaCanvas(f, 0);
    if (plast) { ctx.fillStyle = 'rgba(20,22,34,.2)'; ctx.fillRect(-wp * .05, cell * .6, wp * 1.02, hp - cell * 1.2); }   /* su sombra sobre el atril */
    if (plast) { ctx.translate(wp / 2, hp); copiaFundaSV(ctx, t, c, cell, { brillo: o.brillo }); }
    else { ctx.imageSmoothingEnabled = false; ctx.drawImage(c, Math.round((COPIA_SV.M - B.l) * cell), Math.round((COPIA_SV.M - B.top) * cell), c.width * cell, c.height * cell); }
    ctx.restore(); T0(); };
  bandeja(-1); tumbada(false); labio(-1); bandeja(1); tumbada(true); labio(1);
  /* 2 · el mueble y el cuerpo de la máquina */
  box3({ x0: x - 100, x1: x + 100, y0: -L.mueble, y1: 0, z0: z - 30, z1: z + 30 }, { front: COPX_SV.plastM, top: [160, 164, 172], left: [96, 100, 110], right: [90, 94, 104] });
  box3({ x0: x - 110, x1: x + 110, y0: -L.h, y1: -L.mueble, z0: zf, z1: z + 32 }, { front: COPX_SV.plast, top: [196, 200, 206], left: [128, 132, 142], right: [120, 124, 134], bottom: [60, 62, 70] });
  /* las bocas, en los costados (se ven cuando la cámara está a un lado) */
  for (const sg of [-1, 1]) if ((CAM.x - x) * sg > 110) { const P = poly3([[x + sg * 110.2, -yL + 1, zL], [x + sg * 110.2, -yH - 3, zH], [x + sg * 110.2, -yH + 1, zH], [x + sg * 110.2, -yL + 5, zL]]); if (P) { ctx.fillStyle = 'rgb(18,18,24)'; ctx.fill(P); } }
  /* 3 · la ventanilla: los dos rodillos (giran con lo que pasa), la resistencia al rojo entre ellos y, de canto, la lámina que cruza */
  { const zv = zf - .3, ang = cab / 8 + t * 2.4 * cal, cN = PJ(x, -L.bandeja, zv), a = PJ(x - 36, -(L.h - 15.6), zv), b = PJ(x + 36, -(L.h - 48.4), zv);
    ctx.save(); ctx.beginPath(); ctx.rect(a[0], a[1], b[0] - a[0], b[1] - a[1]); ctx.clip();
    if (cal > .02) { const g = ctx.createRadialGradient(cN[0], cN[1], 0, cN[0], cN[1], 40 * s); g.addColorStop(0, `rgba(255,150,70,${.5 * cal})`); g.addColorStop(1, 'rgba(255,120,60,0)'); ctx.fillStyle = g; ctx.fillRect(a[0], a[1], b[0] - a[0], b[1] - a[1]); }
    /* las guías por las que corre la lámina, a un lado y a otro */
    ctx.fillStyle = 'rgb(70,74,86)'; for (const sg of [-1, 1]) { const p = PJ(x + sg * 36, -(L.bandeja - 2.2), zv), q = PJ(x + sg * 11, -(L.bandeja - 3.4), zv); ctx.fillRect(Math.min(p[0], q[0]), p[1], Math.abs(q[0] - p[0]), 1.2 * s); }
    for (const [dx, sg] of [[0, 1], [0, -1]]) { const c = PJ(x + dx, -(L.bandeja + sg * 8.3), zv), R = 8 * s, g = ctx.createRadialGradient(c[0] - R * .3, c[1] - R * .35, R * .1, c[0], c[1], R); g.addColorStop(0, 'rgb(150,154,166)'); g.addColorStop(.7, 'rgb(84,88,100)'); g.addColorStop(1, 'rgb(46,48,58)');
      ctx.fillStyle = g; ctx.beginPath(); ctx.arc(c[0], c[1], R, 0, TAU); ctx.fill(); ctx.strokeStyle = 'rgba(226,230,240,.75)'; ctx.lineWidth = Math.max(.6 / U, 1 * s); ctx.beginPath(); for (let i = 0; i < 3; i++) { const an = ang * -sg + i * TAU / 3; ctx.moveTo(c[0] + Math.cos(an) * R * .28, c[1] + Math.sin(an) * R * .28); ctx.lineTo(c[0] + Math.cos(an) * R * .86, c[1] + Math.sin(an) * R * .86); } ctx.stroke();
      ctx.fillStyle = 'rgb(206,210,220)'; ctx.beginPath(); ctx.arc(c[0], c[1], R * .2, 0, TAU); ctx.fill(); }
    if (pasa !== null && cab > 0 && cab - hE < TUN) { const p = PJ(x - 36, -L.bandeja, zv), q = PJ(x + 36, -L.bandeja, zv), m = PJ(x, -L.bandeja, zv), hh = Math.max(1.4 / U, 1.7 * s);
      if (cab - hE < TUN / 2) { ctx.fillStyle = 'rgb(150,150,156)'; ctx.fillRect(p[0], p[1] - hh / 2, m[0] - p[0], hh); } if (cab > TUN / 2) { ctx.fillStyle = 'rgb(206,212,220)'; ctx.fillRect(m[0], p[1] - hh / 2, q[0] - m[0], hh); ctx.fillStyle = 'rgb(250,253,255)'; ctx.fillRect(m[0], p[1] - hh / 2, q[0] - m[0], hh * .45); } }
    ctx.restore();
    ctx.fillStyle = 'rgba(210,230,250,.1)'; ctx.fillRect(a[0], a[1], b[0] - a[0], b[1] - a[1]); ctx.fillStyle = 'rgba(255,255,255,.2)'; ctx.save(); ctx.beginPath(); ctx.rect(a[0], a[1], b[0] - a[0], b[1] - a[1]); ctx.clip(); ctx.beginPath(); ctx.moveTo(a[0] + 8 * s, a[1]); ctx.lineTo(a[0] + 17 * s, a[1]); ctx.lineTo(a[0] + 7 * s, b[1]); ctx.lineTo(a[0] - 2 * s, b[1]); ctx.closePath(); ctx.fill(); ctx.restore(); }
  /* 4 · los dos pilotos de la franja de arriba: CALOR (rojo, parpadea mientras calienta) y LISTA (verde) */
  { const rojo = o.piloto === 'rojo', verde = o.piloto === 'verde', zv = zf - .3;
    for (const [dx, on, col, lit, off] of [[78, rojo && Math.sin(t * 9) > -.35, '255,70,50', [255, 84, 60], [96, 40, 40]], [94, verde, '90,255,140', [110, 250, 150], [40, 78, 54]]]) { const c = PJ(x + dx, -(L.h - 5.4), zv); ctx.fillStyle = 'rgb(34,36,44)'; ctx.beginPath(); ctx.arc(c[0], c[1], 2.5 * s, 0, TAU); ctx.fill(); ctx.fillStyle = cssc(on ? lit : off); ctx.beginPath(); ctx.arc(c[0], c[1], 1.8 * s, 0, TAU); ctx.fill();
      if (on) { ctx.fillStyle = 'rgba(255,255,255,.7)'; ctx.beginPath(); ctx.arc(c[0] - .6 * s, c[1] - .6 * s, .6 * s, 0, TAU); ctx.fill(); LGT(c[0], c[1], 26 * s, col, .4); } } }
  /* 5 · el calor: el aire que tiembla encima (rayas que ondulan) y el vapor de la boca de salida */
  if (cal > .02) { ctx.lineCap = 'round'; for (let i = 0; i < 7; i++) { const u = ((t * (.32 + hsh(i, 3.1) * .2) + hsh(i, 5.7)) % 1 + 1) % 1, xx = x - 90 + i * 30 + hsh(i, 8) * 12; ctx.strokeStyle = `rgba(255,255,255,${.13 * cal * Math.sin(u * PI)})`; ctx.lineWidth = Math.max(.7 / U, 1.5 * s); ctx.beginPath();
      for (let j = 0; j <= 6; j++) { const yy = L.h + 4 + u * 46 + j * 6, p = PJ(xx + Math.sin(t * 5 + j * 1.3 + i * 2) * 3.2, -yy, zf); j ? ctx.lineTo(p[0], p[1]) : ctx.moveTo(p[0], p[1]); } ctx.stroke(); }
    humoSube(t, x + 60, -L.h, z, { n: 4, per: 3.6, h: 120, r: 22, wx: 26, a: .2 * cal, col: [236, 238, 244], seed: 81 }); }
  { const vap = clamp(o.vapor ?? (pasa !== null ? Math.sin(clamp((pasa - .12) / .88) * PI) : 0)); if (vap > .02) humoSube(t, x + 122, -L.bandeja - 16, z - 10, { n: 6, per: 1.5, h: 90, r: 34, wx: 50, a: .42 * vap, col: [240, 242, 248], seed: 83 }); } }

/* =========================== EL PERCHERO DE OBJETOS PERDIDOS =========================== */
/* Un perchero de pie (172 cm) en (x, z), con su cartel de cartón colgado: «OBJETOS PERDIDOS». o.gabardina, o.fedora, o.gafas (false: ya se las
   han llevado; si no, siguen colgadas: una gabardina beige pequeña, una fedora marrón y unas gafas de sol). Se llama dentro de un put_. */
function percheroSV(t, x, z, o = {}) { const Q = cosaPxRR(x, 0, z); if (!Q || z - CAM.z < 30) return; const u = Q.u;
  sombraContacto(x - 20, x + 20, z - 16, z + 16, { r: 14, a: .42, round: true });
  ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.translate(Q.X, Q.Y); ctx.lineCap = 'round'; ctx.lineJoin = 'round';
  const el = clamp(Math.atan2(-CAM.y, Math.max(60, z - CAM.z)) * 1.9, .12, .5), Y = v => -v * u;
  /* el pie (un disco) y el palo, con su brillo; arriba, la bola y los cuatro ganchos */
  ctx.fillStyle = 'rgb(46,48,58)'; ctx.beginPath(); ctx.ellipse(0, -1.5 * u, 21 * u, 21 * u * el, 0, 0, TAU); ctx.fill(); ctx.fillStyle = 'rgb(74,78,90)'; ctx.beginPath(); ctx.ellipse(0, -3.5 * u, 20 * u, 20 * u * el, 0, 0, TAU); ctx.fill(); ctx.fillStyle = 'rgba(255,255,255,.14)'; ctx.beginPath(); ctx.ellipse(-5 * u, -4.5 * u, 9 * u, 6 * u * el, 0, 0, TAU); ctx.fill();
  ctx.fillStyle = 'rgb(58,60,72)'; ctx.fillRect(-2.1 * u, Y(168), 4.2 * u, 165 * u); ctx.fillStyle = 'rgb(118,122,136)'; ctx.fillRect(-1.3 * u, Y(168), 1.1 * u, 165 * u); ctx.fillStyle = 'rgb(58,60,72)'; ctx.beginPath(); ctx.arc(0, Y(171), 4.2 * u, 0, TAU); ctx.fill(); ctx.fillStyle = 'rgba(255,255,255,.3)'; ctx.beginPath(); ctx.arc(-1.2 * u, Y(172.4), 1.3 * u, 0, TAU); ctx.fill();
  const G = [[-1, 160], [1, 160], [-1, 146], [1, 146]], punta = ([sg, yy]) => [sg * 19 * u, Y(yy + 7)];
  ctx.strokeStyle = 'rgb(58,60,72)'; ctx.lineWidth = 2.6 * u; for (const [sg, yy] of G) { ctx.beginPath(); ctx.moveTo(0, Y(yy)); ctx.quadraticCurveTo(sg * 16 * u, Y(yy - 2), sg * 19 * u, Y(yy + 7)); ctx.stroke(); ctx.fillStyle = 'rgb(58,60,72)'; ctx.beginPath(); ctx.arc(sg * 19 * u, Y(yy + 8), 2 * u, 0, TAU); ctx.fill(); }
  /* el cartel: un cartón atado al palo con una cuerda, un poco torcido */
  { ctx.strokeStyle = 'rgb(190,176,150)'; ctx.lineWidth = Math.max(1, .7 * u); ctx.beginPath(); ctx.moveTo(-17 * u, Y(101)); ctx.lineTo(0, Y(113)); ctx.lineTo(18 * u, Y(103)); ctx.stroke();
    ctx.save(); ctx.translate(0, Y(93)); ctx.rotate(-.045); ctx.fillStyle = 'rgba(20,20,34,.3)'; ctx.fillRect(-26 * u + 1.4 * u, -9 * u + 1.8 * u, 52 * u, 18 * u); ctx.fillStyle = 'rgb(214,188,140)'; ctx.fillRect(-26 * u, -9 * u, 52 * u, 18 * u); ctx.fillStyle = 'rgba(150,116,74,.5)'; for (let i = 0; i < 5; i++) ctx.fillRect(-26 * u, (-9 + 3.2 + i * 3.4) * u, 52 * u, Math.max(.5, .3 * u));
    ctx.strokeStyle = 'rgba(96,70,44,.8)'; ctx.lineWidth = Math.max(.6, .5 * u); ctx.strokeRect(-26 * u, -9 * u, 52 * u, 18 * u); ctx.fillStyle = 'rgb(46,40,44)'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.font = `${Math.max(4, 8.2 * u)}px "Bebas Neue", sans-serif`; ctx.fillText('OBJETOS', 0, -3.6 * u, 47 * u); ctx.fillText('PERDIDOS', 0, 4.4 * u, 47 * u); ctx.restore(); }
  /* la gabardina (del gancho de arriba a la izquierda): beige, con su cuello, sus solapas, el cinturón y las mangas caídas */
  if (o.gabardina !== false) { const [gx, gy] = punta(G[0]), C = 'rgb(196,164,112)', c2 = 'rgb(148,116,74)', c3 = 'rgb(108,84,54)'; ctx.save(); ctx.translate(gx - 1 * u, gy + 1 * u); ctx.rotate(.03 + Math.sin(t * .7) * .006);
    ctx.fillStyle = c2; ctx.beginPath(); ctx.moveTo(-10 * u, 5 * u); ctx.lineTo(-15.5 * u, 30 * u); ctx.lineTo(-11 * u, 31 * u); ctx.lineTo(-8 * u, 10 * u); ctx.closePath(); ctx.fill(); ctx.beginPath(); ctx.moveTo(10 * u, 5 * u); ctx.lineTo(15.5 * u, 29 * u); ctx.lineTo(11 * u, 30 * u); ctx.lineTo(8 * u, 10 * u); ctx.closePath(); ctx.fill();
    ctx.fillStyle = C; ctx.beginPath(); ctx.moveTo(-3 * u, 0); ctx.lineTo(3 * u, 0); ctx.lineTo(10.5 * u, 5 * u); ctx.lineTo(12.5 * u, 43 * u); ctx.lineTo(-12.5 * u, 44 * u); ctx.lineTo(-10.5 * u, 5 * u); ctx.closePath(); ctx.fill();
    ctx.fillStyle = c2; ctx.beginPath(); ctx.moveTo(4 * u, 22 * u); ctx.lineTo(12 * u, 22 * u); ctx.lineTo(12.5 * u, 43 * u); ctx.lineTo(3 * u, 43.6 * u); ctx.closePath(); ctx.fill();
    ctx.fillStyle = c2; ctx.beginPath(); ctx.moveTo(-3 * u, 0); ctx.lineTo(-8 * u, 5 * u); ctx.lineTo(-1 * u, 15 * u); ctx.lineTo(0, 4 * u); ctx.closePath(); ctx.fill(); ctx.beginPath(); ctx.moveTo(3 * u, 0); ctx.lineTo(8 * u, 5 * u); ctx.lineTo(1 * u, 15 * u); ctx.lineTo(0, 4 * u); ctx.closePath(); ctx.fill();
    ctx.strokeStyle = c3; ctx.lineWidth = Math.max(.7, .55 * u); ctx.beginPath(); ctx.moveTo(.4 * u, 15 * u); ctx.lineTo(.8 * u, 43.5 * u); ctx.stroke(); ctx.fillStyle = 'rgb(40,34,36)'; ctx.fillRect(-11.6 * u, 22 * u, 23.4 * u, 2.8 * u); ctx.fillStyle = 'rgb(236,196,60)'; ctx.fillRect(-1.6 * u, 21.6 * u, 3.6 * u, 3.6 * u); ctx.fillStyle = 'rgb(40,34,36)'; ctx.fillRect(-.5 * u, 22.6 * u, 1.4 * u, 1.6 * u);
    ctx.fillStyle = c3; for (const yy of [18, 29, 35]) { ctx.beginPath(); ctx.arc(-3 * u, yy * u, .9 * u, 0, TAU); ctx.fill(); } ctx.fillStyle = 'rgba(255,255,255,.14)'; ctx.fillRect(-9.5 * u, 8 * u, 2.6 * u, 12 * u);
    ctx.strokeStyle = 'rgba(40,30,24,.55)'; ctx.lineWidth = Math.max(.7, .5 * u); ctx.beginPath(); ctx.moveTo(-3 * u, 0); ctx.lineTo(3 * u, 0); ctx.lineTo(10.5 * u, 5 * u); ctx.lineTo(12.5 * u, 43 * u); ctx.lineTo(-12.5 * u, 44 * u); ctx.lineTo(-10.5 * u, 5 * u); ctx.closePath(); ctx.stroke(); ctx.restore(); }
  /* la fedora (en el gancho de arriba a la derecha): copa marrón con su cinta negra y el ala */
  if (o.fedora !== false) { const [gx, gy] = punta(G[1]); ctx.save(); ctx.translate(gx + .5 * u, gy - 1 * u); ctx.rotate(.2);
    ctx.fillStyle = 'rgb(28,24,28)'; ctx.beginPath(); ctx.ellipse(0, 3.4 * u, 15.6 * u, 3.5 * u, 0, 0, TAU); ctx.fill(); ctx.fillStyle = 'rgb(74,64,60)'; ctx.beginPath(); ctx.ellipse(0, 2.6 * u, 15 * u, 3 * u, 0, 0, TAU); ctx.fill();
    ctx.beginPath(); ctx.moveTo(-8.6 * u, 2.6 * u); ctx.lineTo(-7.6 * u, -7.4 * u); ctx.quadraticCurveTo(-4 * u, -10.4 * u, 0, -8 * u); ctx.quadraticCurveTo(4 * u, -10.4 * u, 7.6 * u, -7.4 * u); ctx.lineTo(8.6 * u, 2.6 * u); ctx.closePath(); ctx.fill();
    ctx.fillStyle = 'rgb(28,24,28)'; ctx.fillRect(-8.6 * u, -1.2 * u, 17.2 * u, 3.2 * u); ctx.fillStyle = 'rgba(255,255,255,.14)'; ctx.fillRect(-6.4 * u, -7 * u, 2.2 * u, 5.4 * u); ctx.restore(); }
  /* las gafas de sol (del gancho de abajo a la derecha, colgadas de una patilla) */
  if (o.gafas !== false) { const [gx, gy] = punta(G[3]); ctx.save(); ctx.translate(gx, gy + 1 * u); ctx.rotate(.5 + Math.sin(t * 1.1) * .03); ctx.strokeStyle = 'rgb(24,22,30)'; ctx.lineWidth = Math.max(1, 1 * u); ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(0, 6 * u); ctx.stroke();
    ctx.fillStyle = 'rgb(24,22,30)'; ctx.beginPath(); ctx.roundRect(-5.4 * u, 5 * u, 6.6 * u, 5 * u, 1.6 * u); ctx.fill(); ctx.beginPath(); ctx.roundRect(-5.4 * u, 11.6 * u, 6.6 * u, 5 * u, 1.6 * u); ctx.fill(); ctx.fillRect(-2.6 * u, 9.6 * u, 1.2 * u, 2.4 * u); ctx.fillStyle = 'rgba(255,255,255,.8)'; ctx.fillRect(-4.2 * u, 6 * u, 1.3 * u, 1.3 * u); ctx.fillRect(-4.2 * u, 12.6 * u, 1.3 * u, 1.3 * u); ctx.restore(); }
  ctx.restore(); T0(); }

/* =========================== EL DISPENSADOR DE AGUA =========================== */
/* DISP_SV: grifo (lo que se aparta del centro el caño, en x: gotea ahí), alto (la altura de la boca del caño), delante (lo que queda el caño por
   delante de la z del aparato). Quien pase por debajo va en (x + lado · grifo, z − delante) y mide menos de 74 cm */
const DISP_SV = { grifo: 31, alto: 74, delante: 4 };
/* EL DISPENSADOR en (x, z): un mueble gris con su garrafa azul boca abajo y un caño largo que sale por un lado (o.lado: −1, a la izquierda; 1, a la
   derecha), sin bandeja debajo: por eso hay un charquito en el suelo. o.gotea (0…1: gotea; las gotas caen hasta o.sobre = altura de lo que tengan
   debajo, 0 = el suelo, y salpican), o.charco (0…1: el charquito del suelo; por defecto, lo que gotee), o.burbuja (0…1: una burbuja grande que sube
   por la garrafa: ¡glup!). Se llama dentro de un put_. */
function dispensadorSV(t, x, z, o = {}) { const Q = cosaPxRR(x, 0, z); if (!Q || z - CAM.z < 30) return; const u = Q.u, lado = o.lado ?? -1, go = clamp(o.gotea ?? 0), sobre = o.sobre ?? 0, D = DISP_SV;
  sombraContacto(x - 17, x + 17, z - 15, z + 15, { r: 12, a: .45 });
  /* el charquito, en el suelo, debajo del caño */
  { const ch = clamp(o.charco ?? go); if (ch > .02) { const P = poly3(Array.from({ length: 16 }, (_, i) => { const a = i / 16 * TAU, rr = 1 + .16 * Math.sin(a * 3 + 1); return [x + lado * D.grifo + Math.cos(a) * 13 * ch * rr, -.2, z - D.delante + Math.sin(a) * 8 * ch * rr]; })); if (P) { ctx.fillStyle = 'rgba(60,84,120,.34)'; ctx.fill(P); ctx.strokeStyle = 'rgba(226,240,255,.5)'; ctx.lineWidth = Math.max(.5 / U, .5 * PS(z)); ctx.stroke(P); } } }
  ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.translate(Q.X, Q.Y); ctx.lineCap = 'round'; const Y = v => -v * u;
  /* el mueble: zócalo, cuerpo gris con su panel, y la boca donde encaja la garrafa */
  ctx.fillStyle = 'rgb(58,62,72)'; ctx.fillRect(-16 * u, Y(5), 32 * u, 5 * u);
  { const g = ctx.createLinearGradient(-16 * u, 0, 16 * u, 0); g.addColorStop(0, 'rgb(176,180,190)'); g.addColorStop(.22, 'rgb(206,210,218)'); g.addColorStop(1, 'rgb(142,146,158)'); ctx.fillStyle = g; ctx.fillRect(-16 * u, Y(100), 32 * u, 95 * u); }
  ctx.fillStyle = 'rgba(30,34,46,.22)'; ctx.fillRect(-12.6 * u, Y(60), 25.2 * u, 50 * u); ctx.fillStyle = 'rgb(188,192,202)'; ctx.fillRect(-13 * u, Y(60.6), 25.2 * u, 50 * u); ctx.fillStyle = 'rgba(40,44,56,.45)'; for (let i = 0; i < 5; i++) ctx.fillRect(-9 * u, Y(24 - i * 2.6), 18 * u, Math.max(1, .9 * u));
  ctx.fillStyle = 'rgb(96,100,112)'; ctx.fillRect(-16 * u, Y(71), 32 * u, 7 * u); ctx.fillStyle = 'rgb(230,234,240)'; ctx.font = `700 ${Math.max(3, 3.2 * u)}px "Space Mono", monospace`; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; if (3.2 * u > 5) ctx.fillText('AGUA', 0, Y(67.4));
  ctx.fillStyle = 'rgb(120,124,136)'; ctx.fillRect(-17 * u, Y(103), 34 * u, 4 * u); ctx.fillStyle = 'rgb(84,88,100)'; ctx.fillRect(-9 * u, Y(107), 18 * u, 4.4 * u);
  /* la garrafa: azul, translúcida, con sus aros, el nivel del agua, el brillo y las burbujas */
  { const y0 = Y(149), y1 = Y(107), hh = y1 - y0, niv = y0 + hh * .2; ctx.save(); ctx.beginPath(); ctx.moveTo(-4.6 * u, y1); ctx.lineTo(-5 * u, y1 - 4 * u); ctx.quadraticCurveTo(-14 * u, y1 - 7 * u, -14 * u, y1 - 13 * u); ctx.lineTo(-14 * u, y0 + 4 * u); ctx.quadraticCurveTo(-14 * u, y0, -10 * u, y0); ctx.lineTo(10 * u, y0); ctx.quadraticCurveTo(14 * u, y0, 14 * u, y0 + 4 * u); ctx.lineTo(14 * u, y1 - 13 * u); ctx.quadraticCurveTo(14 * u, y1 - 7 * u, 5 * u, y1 - 4 * u); ctx.lineTo(4.6 * u, y1); ctx.closePath();
    ctx.fillStyle = 'rgba(150,196,236,.5)'; ctx.fill(); ctx.clip(); const g = ctx.createLinearGradient(-14 * u, 0, 14 * u, 0); g.addColorStop(0, 'rgb(64,120,196)'); g.addColorStop(.3, 'rgb(104,164,230)'); g.addColorStop(1, 'rgb(44,88,160)'); ctx.fillStyle = g; ctx.fillRect(-14 * u, niv, 28 * u, y1 - niv); ctx.fillStyle = 'rgba(226,242,255,.75)'; ctx.fillRect(-14 * u, niv - .5 * u, 28 * u, Math.max(1, .9 * u));
    ctx.fillStyle = 'rgba(20,50,110,.3)'; for (const f of [.36, .62]) ctx.fillRect(-14 * u, y0 + hh * f, 28 * u, 1.5 * u);
    for (let i = 0; i < 5; i++) { const q = ((t * (.35 + hsh(i, 4.1) * .3) + hsh(i, 6.3)) % 1 + 1) % 1, by = lerp(y1 - 6 * u, niv, q); ctx.fillStyle = `rgba(226,242,255,${.55 * Math.sin(q * PI)})`; ctx.beginPath(); ctx.arc((hsh(i, 2.2) - .5) * 14 * u + Math.sin(q * 9 + i) * u, by, (.7 + hsh(i, 8.8) * .7) * u, 0, TAU); ctx.fill(); }
    { const bu = clamp(o.burbuja ?? 0); if (bu > 0 && bu < 1) { const by = lerp(y1 - 5 * u, niv, bu * bu), rr = (2 + 2.6 * Math.sin(bu * PI)) * u; ctx.fillStyle = 'rgba(226,242,255,.4)'; ctx.strokeStyle = 'rgba(240,250,255,.9)'; ctx.lineWidth = Math.max(1, .5 * u); ctx.beginPath(); ctx.ellipse(Math.sin(bu * 11) * 2 * u, by, rr * 1.15, rr, 0, 0, TAU); ctx.fill(); ctx.stroke(); } }
    ctx.fillStyle = 'rgba(255,255,255,.34)'; ctx.fillRect(-11 * u, y0 + 3 * u, 3 * u, hh - 14 * u); ctx.restore(); }
  /* el caño: un tubo cromado que sale del costado y se dobla hacia abajo, con su palanca azul */
  { const x0 = lado * 16 * u, x1 = lado * D.grifo * u, yy = Y(D.alto + 6); ctx.strokeStyle = 'rgb(70,74,86)'; ctx.lineWidth = 4.6 * u; ctx.lineCap = 'butt'; ctx.beginPath(); ctx.moveTo(x0, yy); ctx.lineTo(x1 - lado * 2 * u, yy); ctx.quadraticCurveTo(x1, yy, x1, yy + 3 * u); ctx.lineTo(x1, Y(D.alto)); ctx.stroke();
    ctx.strokeStyle = 'rgb(206,212,222)'; ctx.lineWidth = 1.5 * u; ctx.beginPath(); ctx.moveTo(x0, yy - .9 * u); ctx.lineTo(x1 - lado * 2.4 * u, yy - .9 * u); ctx.stroke(); ctx.fillStyle = 'rgb(60,116,206)'; ctx.fillRect(lado * 20 * u - 1.6 * u, yy - 8 * u, 3.2 * u, 6 * u); ctx.fillStyle = 'rgb(44,88,160)'; ctx.fillRect(lado * 20 * u - 3 * u, yy - 9.4 * u, 6 * u, 2.4 * u);
    /* las gotas: una se hincha en la boca del caño, cae (cada vez más deprisa) hasta `sobre` y salpica */
    if (go > .01) { const per = lerp(1.5, .62, go), q = ((t / per) % 1 + 1) % 1, yb = Y(D.alto) + 1.6 * u, ys = Y(sobre), col = 'rgba(214,236,255,.95)';
      if (q < .45) { const e = q / .45; ctx.fillStyle = col; ctx.beginPath(); ctx.ellipse(x1, yb + e * 1.2 * u, (.8 + e * .8) * u, (.9 + e * 1.5) * u, 0, 0, TAU); ctx.fill(); }
      else { const e = (q - .45) / .4; if (e < 1) { const yy2 = lerp(yb + 2 * u, ys - 1.4 * u, e * e); ctx.fillStyle = 'rgba(30,60,110,.5)'; ctx.beginPath(); ctx.ellipse(x1 + .3 * u, yy2 + .3 * u, 1.5 * u, 2.3 * u, 0, 0, TAU); ctx.fill(); ctx.fillStyle = col; ctx.beginPath(); ctx.ellipse(x1, yy2, 1.3 * u, 2.1 * u, 0, 0, TAU); ctx.fill(); ctx.fillStyle = '#fff'; ctx.fillRect(x1 - .7 * u, yy2 - 1.2 * u, Math.max(1, .6 * u), Math.max(1, .8 * u)); }
        else { const sp = (e - 1) / .375; ctx.strokeStyle = `rgba(226,242,255,${.9 * (1 - sp)})`; ctx.lineWidth = Math.max(1, .7 * u); ctx.beginPath(); for (const an of [-2.5, -1.9, -1.57, -1.25, -.65]) { ctx.moveTo(x1 + Math.cos(an) * (1 + sp * 2) * u, ys + Math.sin(an) * (1 + sp * 2) * u); ctx.lineTo(x1 + Math.cos(an) * (2.6 + sp * 5) * u, ys + Math.sin(an) * (2.6 + sp * 5) * u * .8); } ctx.stroke(); } } } }
  ctx.restore(); T0(); }

/* =========================== LA VISERA DEL ENCARGADO =========================== */
/* la visera verde de contable del encargado de noche, sobre un becario (id, f, x, y, z: los mismos de su actor; o.flip, o.k, o.a): la cinta en la
   frente, la visera de celuloide que le sobresale por los lados y la sombra verde que le echa sobre los ojos. Se dibuja después del sprite
   (en su `after`, o en un put_ con la z un pelo por delante) */
const VISERA_SV = { K: PXK, v: [26, 92, 60], V: [40, 128, 82], G: [84, 204, 132], g: [52, 160, 100], L: [170, 240, 196] };
function viseraSV(id, f, x, y, z, o = {}) { if (z - CAM.z < 15) return; const C = coronaTP(id, f, x, y, z, o), cell = C.cell, base = ELENCO[id] && ELENCO[id].npc || id === 'b48' || id === 'blas';
  /* en la familia de los becarios, el centro de la caja queda media celda a la izquierda del pie (la diadema no cuenta) */
  const cx = base ? pxFoot(x, y, z)[0] + (o.flip ? .5 : -.5) * cell : C.x, top = C.y + 2 * cell;
  pxArtTP(['.KKKKKKKKKKKKKK.', 'KvVVVVVVVVVVVVvK', 'KGLLGGGGGGGGGGgK', 'KgGGGGGGGGGGGggK', '.KKKKKKKKKKKKKK.'], VISERA_SV, cx, top + 5 * cell, cell, { a: o.a ?? 1, flip: o.flip });
  ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.fillStyle = `rgba(40,150,90,${.3 * (o.a ?? 1)})`; ctx.fillRect(Math.round(cx - 6 * cell), Math.round(top + 5 * cell), Math.round(12 * cell), Math.round(2 * cell)); ctx.restore(); T0(); }

/* =========================== EL AVISO DE LA PARED =========================== */
/* el folio (un A4 apaisado, con sus dos tiras de celo): «EL VIERNES SE VOTA.» y, debajo, más pequeño, «(Falta saber qué es.)». Una vez */
function avisoPaintSV() { if (COPX_SV.aviso) return; const d = 22, Wc = 33.7 * d, Hc = 25 * d, c = mk(Wc, Hc), g = c.getContext('2d'), r = mulberry32(1501), px = 2 * d, py = 2.6 * d, pw = 29.7 * d, ph = 21 * d;
  g.fillStyle = 'rgba(16,16,30,.3)'; g.fillRect(px + .3 * d, py + .45 * d, pw, ph);
  { const gr = g.createLinearGradient(px, py, px + pw, py + ph); gr.addColorStop(0, 'rgb(250,249,243)'); gr.addColorStop(1, 'rgb(236,234,226)'); g.fillStyle = gr; g.fillRect(px, py, pw, ph); }
  for (let i = 0; i < 1500; i++) { g.fillStyle = `rgba(${r() < .5 ? '255,255,255' : '120,116,104'},${.03 + r() * .05})`; g.fillRect(px + r() * pw, py + r() * ph, 1 + r() * 3, 1); }
  /* el doblez del centro y una esquina que se despega */
  g.fillStyle = 'rgba(90,90,100,.12)'; g.fillRect(px, py + ph * .5, pw, 1.5); g.fillStyle = 'rgba(255,255,255,.5)'; g.fillRect(px, py + ph * .5 + 1.5, pw, 1.5);
  g.fillStyle = 'rgb(214,212,204)'; g.beginPath(); g.moveTo(px + pw, py + ph); g.lineTo(px + pw - 2.6 * d, py + ph); g.lineTo(px + pw, py + ph - 2 * d); g.closePath(); g.fill();
  /* la letra: rotulador negro, a mano, cuesta arriba */
  g.save(); g.translate(px + pw / 2, py + ph * .4); g.rotate(-.035); g.fillStyle = 'rgb(30,30,44)'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.font = `700 ${5.3 * d}px "Caveat", cursive`; g.fillText('EL VIERNES', 0, -2.6 * d, pw * .9); g.fillText('SE VOTA.', 0, 2.3 * d, pw * .9);
  g.fillRect(-7.4 * d, 4.8 * d, 14.6 * d, .22 * d); g.restore();
  g.save(); g.translate(px + pw / 2, py + ph * .84); g.rotate(-.02); g.fillStyle = 'rgb(52,70,150)'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.font = `700 ${3.2 * d}px "Caveat", cursive`; g.fillText('(Falta saber qué es.)', 0, 0, pw * .9); g.restore();
  /* el celo: dos tiras amarillentas, translúcidas, con su brillo */
  for (const [cx, cy, an] of [[px + 3.4 * d, py + .3 * d, -.5], [px + pw - 3.4 * d, py + .4 * d, .42]]) { g.save(); g.translate(cx, cy); g.rotate(an); g.fillStyle = 'rgba(236,224,170,.62)'; g.fillRect(-3.4 * d, -1 * d, 6.8 * d, 2 * d); g.fillStyle = 'rgba(255,255,255,.4)'; g.fillRect(-3.4 * d, -1 * d, 6.8 * d, .35 * d); g.fillStyle = 'rgba(150,136,90,.3)'; g.fillRect(-3.4 * d, .8 * d, 6.8 * d, .2 * d); g.restore(); }
  c.d = d; c.cm = [33.7, 25, 2 + 29.7 / 2, 2.6 + 10.5]; COPX_SV.aviso = c; }
/* EL AVISO pegado a una pared que mira a cámara (la pared está en z): el centro del folio en (x, altura y); mide 29,7 × 21 cm × k */
function avisoVotarSV(x, y, z, k = 1) { if (z - CAM.z < 12) return; if (!COPX_SV.aviso) avisoPaintSV(); const c = COPX_SV.aviso, [cw, ch, ox, oy] = c.cm, s = PS(z - .6) * k, p = PJ(x, -y, z - .6);
  ctx.save(); ctx.translate(p[0], p[1]); ctx.rotate(.022); ctx.imageSmoothingEnabled = true; ctx.drawImage(c, -ox * s, -oy * s, cw * s, ch * s); ctx.restore(); }
