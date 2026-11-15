/* =====================================================================
   VIVE Y DEJA ARDER · LAS COSAS: el Incendio, el árbol de la plaza, la Feria del Regalo, las velas, el cubo, los insertos, el HUD
   Todo lleva el sufijo OC. Coordenadas del mundo como PJ (y negativa hacia arriba), salvo las de los personajes (como vecTP: y
   positiva) en las funciones «…ManoOC» y chamuscaOC, y las de «pantalla» (insertos y HUD).
   CÓMO SE LLAMA CADA COSA
   · ARBOL_OC {x, z, h, r} y FERIA_OC [{x, z}×4]: las posiciones (nadie más las declara).
   · arbolOC(t, o) y puestoOC(t, i, o) SE REGISTRAN SOLOS si se les pasa la put del decorado: o.put = put_
       drawPlaza(t, { snow: 1, night: .9, items: put_ => { arbolOC(t, { put: put_, nieve: 1 }); for (let i = 0; i < 4; i++) puestoOC(t, i, { put: put_ }); } })
     Sin o.put dibujan en el acto (por si la escena ya los mete en su propio put_(ARBOL_OC.z, …)). Las dos formas valen.
     arbolOC: o.fuego 0…1 (cuánto de la altura ha prendido, de arriba abajo), o.quemado 0…1 (el esqueleto negro que humea),
       o.nieve 0…1, o.lod (0…1, menos lenguas), o.estrella (0…1 la estrella de latón; 1 por defecto).
     puestoOC: o.vacio 0…1 (los regalos se van), o.fuego, o.quemado, o.nieve, o.lod.
   · incendioOC(t, x, z, o) (EL JEFE): o.h (800…1600 cm), o.k, o.paso, o.golpe, o.hunde, o.agua, o.encoge, o.arbol, o.brazoL/o.brazoR
       ([ángulo, extensión]; 0 = horizontal hacia fuera, −π/2 = arriba, +π/2 = abajo; por defecto [.75, .85]), o.lod (0…1; por
       defecto se elige solo según el tamaño en pantalla), y además: o.cara (opciones del cuadro de la cerilla de la coronilla, por
       defecto {angry: true}; p. ej. {wide: true} o {talk: hablaTP('octavo', t)}), o.emite (0…1: el fuego que brilla por encima del
       velo de la noche, 1 por defecto; 0 de día). Devuelve {cabeza, manoL, manoR} (puntos del mundo como PJ) para enganchar cosas.
       manoIncendioOC(x, z, o, lado) da la mano sola (lado −1 izquierda, +1 derecha). Se dibuja dentro de un put_(z, …) del decorado.
   · velaOC(t, x, y, z, o) y velaManoOC(id, f, x, y, z, t, o): o.lit 0…1, o.ojos (la llama con los ojos del Octavo), o.k, o.seed.
   · regaloOC(x, y, z, k, tipo) (0 caja con lazo, 1 caballito de madera, 2 bufanda enrollada, 3 periódicos atados) y
     regaloManoOC(id, f, x, y, z, tipo, o).
   · cuboOC(x, y, z, k, o) (o.lleno, o.rot: inclinado al tirar) y cubetazoOC(t, t0, a, b, o) (o.dur 0,35, o.k, o.alto del arco).
   · pilotoOC(t, x, y, z, o) (o.ojos, o.k, o.happy); paraguasArdeOC(t, t0, x, y, z, o) ((x, y, z) es la contera, arriba del todo;
       o.rot lo gira, o.k el tamaño; antes de t0 está entero); chamuscaOC(id, f, x, y, z, t, o) (o.k, o.lado ±1 dónde está la cola,
       o.alto 0…1 a qué altura); pisadasFuegoOC(t, pts, o) (o.put las registra cada una en su z; o.dur, o.hielo);
       columnaVaporOC(t, t0, x, z, o) (o.dur 8, o.k, o.h); rasparOC(t, t0, x, y, z, o) (o.dir el ángulo de las chispas).
   · Insertos (pantalla): cajaCerillasOC(t, a, o) (o.u el cajoncito), ordenOC(t, a, o) (o.u lo mecanografiado, 1 por defecto).
   · HUD (pantalla): termometroHudOC(t, grados, o) (o.a, o.tiembla) y cuidadoJefeOC(t, t0) (2 s).
   · El fuego brilla por encima del velo azul de la noche: lo que arde se vuelve a pintar, más suave, en la capa de luz LGF (emiteOC).
   ===================================================================== */
const OCX = {};
const ARBOL_OC = { x: 0, z: 1420, h: 900, r: 260 };
const FERIA_OC = [{ x: -950, z: 1150 }, { x: 950, z: 1150 }, { x: 1750, z: 900 }, { x: -2250, z: 880 }];
/* ---------- utilidades: la capa de luz de encima de todo, las lenguas pintadas una vez ---------- */
/* pinta en la capa LGF (se compone con «screen» al final, después del velo de la noche): fn(g) recibe su contexto, en unidades */
function emiteOC(fn) { if (typeof lcb === 'undefined' || !lcb) return; LUSE[1] = LDIRTY[1] = 1; lcb.save(); fn(lcb); lcb.restore(); }
/* px de dispositivo → unidades de pantalla */
const aUdOC = (px, py) => [(px - W / 2 - SHX) / U, (py - H / 2 - SHY) / U];
/* las lenguas de fuego: cuatro formas pintadas en la carga (rojo fuera, naranja, amarillo y el corazón blanco), con el borde blando */
function lenguasPaintOC() { OCX.leng = [];
  for (let i = 0; i < 5; i++) { const w = 48, h = 140, c = mk(w + 16, h + 16), g = c.getContext('2d'), r = mulberry32(880 + i * 7), b1 = (r() - .5) * 18, b2 = (r() - .5) * 12, cx = w / 2 + 8, by = h + 8;
    const lay = (sc, tipY, col) => { const hw = w / 2 * sc; g.fillStyle = col; g.beginPath(); g.moveTo(cx - hw, by - hw * .5); g.bezierCurveTo(cx - hw * 1.15 + b2, by - h * .45, cx + b1 * .6 - hw * .3, lerp(by, tipY, .75), cx + b1, tipY);
      g.bezierCurveTo(cx + b1 * .6 + hw * .4, lerp(by, tipY, .7), cx + hw * 1.1 + b2, by - h * .4, cx + hw, by - hw * .5); g.arc(cx, by - hw * .5, hw, 0, PI); g.closePath(); g.fill(); };
    lay(1, 8, 'rgba(206,40,12,.6)'); lay(.78, 8 + h * .2, 'rgba(255,104,24,.62)'); lay(.52, 8 + h * .46, 'rgba(255,176,60,.62)'); lay(.28, 8 + h * .7, 'rgba(255,236,180,.7)');
    const S = sprBlur({ c, g, box: [0, 0, c.width, c.height], d: 1 }, 2.2); OCX.leng.push(S.c); }
  /* una bocanada blanda (vapor y humo, pintada con drawImage: sin crear degradados en cada cuadro) */
  for (const [k, col] of [['puffB', '236,240,246'], ['puffN', '30,24,26']]) { const c = mk(96, 96), g = c.getContext('2d'), gr = g.createRadialGradient(48, 48, 0, 48, 48, 48); gr.addColorStop(0, `rgba(${col},1)`); gr.addColorStop(.5, `rgba(${col},.55)`); gr.addColorStop(1, `rgba(${col},0)`); g.fillStyle = gr; g.fillRect(0, 0, 96, 96); OCX[k] = c; } }
/* la textura del cuerpo del Incendio: lenguas que se repiten en vertical y en horizontal (se rellena el cuerpo con ella y sube con t) */
function fuegoTexPaintOC() { const w = 256, h = 512, c = mk(w, h), g = c.getContext('2d'), r = mulberry32(4242); g.fillStyle = 'rgb(116,18,10)'; g.fillRect(0, 0, w, h);
  const wrap = (fn) => { for (const dx of [-w, 0, w]) for (const dy of [-h, 0, h]) fn(dx, dy); };
  for (let i = 0; i < 26; i++) { const x = r() * w, y = r() * h, ww = 10 + r() * 26, hh = 90 + r() * 160, col = r() < .5 ? '64,8,6' : '160,30,12'; wrap((dx, dy) => { const gr = g.createLinearGradient(0, y + dy - hh, 0, y + dy); gr.addColorStop(0, `rgba(${col},0)`); gr.addColorStop(.6, `rgba(${col},.55)`); gr.addColorStop(1, `rgba(${col},0)`); g.fillStyle = gr; g.beginPath(); g.ellipse(x + dx, y + dy - hh / 2, ww, hh / 2, 0, 0, TAU); g.fill(); }); }
  g.globalCompositeOperation = 'lighter';
  for (let i = 0; i < 46; i++) { const L = OCX.leng[i % OCX.leng.length], ww = 26 + r() * 54, hh = ww * (2.2 + r() * 1.6), x = r() * w, y = r() * h, a = .22 + r() * .36; g.globalAlpha = a; wrap((dx, dy) => g.drawImage(L, x + dx - ww / 2, y + dy - hh, ww, hh)); }
  g.globalAlpha = 1; g.globalCompositeOperation = 'source-over'; OCX.fuegoTex = c; OCX.pats = new Map(); }
/* el patrón de esa textura para un contexto (el lienzo y la capa de luz tienen cada uno el suyo) */
function fuegoPatOC(g) { let P = OCX.pats && OCX.pats.get(g); if (!P && OCX.fuegoTex) { P = g.createPattern(OCX.fuegoTex, 'repeat'); OCX.pats.set(g, P); } return P; }
/* una lengua con la base en (bx, by) px de dispositivo, wd × hd px, la punta corrida lean px; sc = .5 para la capa de luz */
function lenguaOC(g, L, bx, by, wd, hd, lean = 0, sc = 1) { const sw = L.width, sh = L.height, a = wd / sw, d = hd / sh, c = -lean / sh;
  g.setTransform(a * sc, 0, c * sc, d * sc, (bx - a * sw / 2 + lean) * sc, (by - hd) * sc); g.drawImage(L, 0, 0); }
/* una bocanada en px de dispositivo */
function puffOC(g, S, px, py, r, a) { if (a < .004 || r < 1) return; g.globalAlpha = Math.min(1, a); g.drawImage(S, px - r, py - r, 2 * r, 2 * r); }
/* ===================================================================== EL INCENDIO ===================================================================== */
/* la silueta en fracciones del alto (x hacia la derecha, y hacia arriba desde los pies): piernas, cintura, pecho, hombros, cuello, cabeza */
const INC_OC = (() => { const R = [[.15, 0], [.03, 0], [0, .2], [-.03, 0], [-.15, 0], [-.17, .3], [-.13, .41], [-.2, .56], [-.27, .66], [-.18, .73], [-.08, .75], [-.1, .81], [-.05, .89], [0, .91], [.05, .89], [.1, .81], [.08, .75], [.18, .73], [.27, .66], [.2, .56], [.13, .41], [.17, .3]];
  const r = mulberry32(808), edge = [], inner = [], crown = [];
  /* lenguas del borde: a lo largo del contorno (menos la planta de los pies) */
  for (let i = 0; i < R.length; i++) { const a = R[i], b = R[(i + 1) % R.length]; if (a[1] < .01 && b[1] < .01) continue; const L = Math.hypot(b[0] - a[0], b[1] - a[1]), n = Math.max(1, Math.round(L / .045)); for (let j = 0; j < n; j++) edge.push([i, (j + r()) / n, .7 + r() * .5, r()]); }
  /* lenguas de dentro: el pecho y las piernas */
  for (let i = 0; i < 40; i++) { const fy = .04 + r() * .8, hw = fy < .3 ? .14 : fy < .42 ? .12 : fy < .7 ? .2 : .07, fx = (r() - .5) * 2 * hw; if (fy < .22 && Math.abs(fx) < .03) continue; inner.push([fx, fy, .8 + r() * .5, r()]); }
  for (let i = 0; i < 9; i++) crown.push([(i / 8 - .5) * .17, .8 + r() * .06, 1 + r() * .4, r()]);
  edge.sort((a, b) => a[3] - b[3]); inner.sort((a, b) => a[3] - b[3]);
  return { R, edge, inner, crown }; })();
/* el desplazamiento de las piernas al andar (paso 0…1: un ciclo, dos pasos) */
function piernaIncOC(fx, fy, pas) { if (fy > .3) return [0, 0]; const w = 1 - fy / .3, sd = fx < 0 ? -1 : 1, ph = pas * TAU + (sd < 0 ? 0 : PI); return [Math.cos(ph) * .03 * w, Math.max(0, Math.sin(ph)) * .05 * w]; }
/* la mano de un brazo (lado −1 izquierda, +1 derecha) en el mundo, como PJ */
function manoIncendioOC(x, z, o = {}, lado = 1) { const hE = (o.h ?? 800) * (1 - .6 * clamp(o.encoge ?? 0)), sink = clamp(o.hunde ?? 0) * hE * .9, [an, ex] = (lado < 0 ? o.brazoL : o.brazoR) || [.75, .85], Lf = .46 * ex;
  const d1 = [lado * Math.cos(an), -Math.sin(an)], a2 = an + .35, d2 = [lado * Math.cos(a2), -Math.sin(a2)], fx = lado * .23 + (d1[0] + d2[0]) * Lf * .5, fy = .65 + (d1[1] + d2[1]) * Lf * .5;
  return [x + fx * hE, -fy * hE + sink, z]; }
function incendioOC(t, x, z, o = {}) { if (z - CAM.z < 40) return null; const k = clamp(o.k ?? 1); if (k < .01) return null;
  const hE = (o.h ?? 800) * (1 - .6 * clamp(o.encoge ?? 0)), s = PS(z), hun = clamp(o.hunde ?? 0), agua = o.agua ?? 0, pas = o.paso ?? 0, gol = clamp(o.golpe ?? 0), arb = clamp(o.arbol ?? .6), em = clamp(o.emite ?? 1);
  const sink = hun * hE * .9, Hs = hE * s, B = PJ(x, sink, z), sway = Math.sin(pas * TAU * 2) * .018 + Math.sin(t * .9) * .012, bob = Math.abs(Math.sin(pas * TAU)) * .012;
  const lod = o.lod ?? (Hs > 700 ? clamp(700 / Hs, .35, 1) : Hs < 160 ? .55 : 1);
  const at = (fx, fy) => { const [dx, dy] = piernaIncOC(fx, fy, pas); return [B[0] + (fx + dx + sway * fy) * Hs, B[1] - (fy + dy + (fy > .3 ? bob : 0)) * Hs]; };
  const dev = (fx, fy) => toPx(at(fx, fy)), Hd = Hs * U, fl = (sd, f = 1) => .72 + .22 * Math.sin(t * (7 + sd * 6) * f + sd * 40) + .1 * Math.sin(t * 17.3 + sd * 90);
  /* el contorno de este cuadro (con las piernas y un temblor de llama) */
  const P = INC_OC.R.map(([fx, fy], i) => [fx + N2(t * 1.3 + i * .7, i) * .014 * (fy > .02 ? 1 : 0), fy + N2(t * 1.1 + i, 3 + i) * .01 * (fy > .02 ? 1 : 0)]);
  const yW = PJ(x, agua, z)[1], clipW = (g) => { if (o.agua === undefined && hun < .001) return; g.beginPath(); g.rect(-SW * 2, -6000, SW * 4, yW + 6000); g.clip(); };
  const res = { cabeza: [x + sway * .9 * hE, -.9 * hE + sink, z], manoL: manoIncendioOC(x, z, o, -1), manoR: manoIncendioOC(x, z, o, 1) };
  /* el humo negro que sube (detrás de todo) */
  humoGE(t, x + sway * hE, -hE * .85 + sink, z + 40, hE * .55, hE * 1.5, .9 * k * (1 - hun * .7), 41, [24, 18, 20], Math.round(5 + 4 * lod));
  ctx.save(); clipW(ctx);
  /* el contorno, denso y ondulado (lamido hacia arriba) y suavizado con curvas por los puntos medios */
  const D = []; P.forEach((a, i) => { const b = P[(i + 1) % P.length]; for (let j = 0; j < 3; j++) { const u = j / 3, fx = lerp(a[0], b[0], u), fy = lerp(a[1], b[1], u), n = i * 3 + j, on = fy > .02 ? 1 : 0; D.push([fx + N2(t * 1.7 + n * .33, n) * .01 * on, fy + Math.abs(N2(t * 2.2 + n * .41, n * .7)) * .024 * on]); } });
  const poly = (g, sc = 1, dx = 0, dy = 0) => { const Q = D.map(([fx, fy]) => at(fx * sc + dx, fy * (sc > 1 ? 1 : lerp(1, sc, .5)) + dy)), n = Q.length, m = i => { const a = Q[i % n], b = Q[(i + 1) % n]; return [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2]; };
    g.beginPath(); const s0 = m(0); g.moveTo(s0[0], s0[1]); for (let i = 1; i <= n; i++) { const c = Q[i % n], e = m(i); g.quadraticCurveTo(c[0], c[1], e[0], e[1]); } g.closePath(); };
  /* el relleno: la textura de fuego que sube (dos pasadas a distinta escala y velocidad) */
  const patFill = (g, a, speed, scale, ox, mode) => { const Pt = fuegoPatOC(g); if (!Pt || a < .005) return; const tu = .55 * Hs * scale, sc = tu / 512, sx = tu / 512 * .9, scr = (t * speed * Hs) % tu;
    Pt.setTransform(new DOMMatrix([sx, 0, 0, sc, B[0] + ox * Hs, B[1] - scr])); g.save(); g.globalCompositeOperation = mode; g.globalAlpha = a; g.fillStyle = Pt; g.fill(); g.restore(); };
  /* los brazos: un tronco de fuego que se afila (rojo oscuro por fuera, naranja dentro) con la rama de carbón y su filo encendido */
  const brazos = [-1, 1].map(sd => { const [an, ex] = (sd < 0 ? o.brazoL : o.brazoR) || [.75, .85], Lf = .46 * ex, sh = [sd * .23, .65], d1 = [sd * Math.cos(an), -Math.sin(an)], a2 = an + .35, d2 = [sd * Math.cos(a2), -Math.sin(a2)];
    const el = [sh[0] + d1[0] * Lf * .5, sh[1] + d1[1] * Lf * .5], ha = [el[0] + d2[0] * Lf * .5, el[1] + d2[1] * Lf * .5], s0 = [sd * .17, .64];
    const bz = u => [(1 - u) * (1 - u) * s0[0] + 2 * u * (1 - u) * el[0] + u * u * ha[0], (1 - u) * (1 - u) * s0[1] + 2 * u * (1 - u) * el[1] + u * u * ha[1]];
    const tw = []; for (let j = 0; j < 4; j++) { const a3 = a2 + (j - 1.5) * .45 + Math.sin(t * 2 + j) * .05, L2 = Lf * (.16 + hsh(j, sd) * .08); tw.push([ha, [ha[0] + sd * Math.cos(a3) * L2, ha[1] - Math.sin(a3) * L2]]); }
    for (const u of [.35, .65]) { const pa = bz(u), a3 = an - 1.1 + u * .4, L2 = Lf * .15; tw.push([pa, [pa[0] + sd * Math.cos(a3) * L2, pa[1] - Math.sin(a3) * L2]]); }
    return { sd, bz, tw, ha }; });
  const brazoForma = (A, wk, g = ctx) => { const L_ = [], R_ = []; for (let j = 0; j <= 10; j++) { const u = j / 10, p = A.bz(u), q = A.bz(Math.min(1, u + .05)), r0 = A.bz(Math.max(0, u - .05)), dx = q[0] - r0[0], dy = q[1] - r0[1], l = Math.hypot(dx, dy) || 1, w = lerp(.075, .03, u) * wk;
      L_.push([p[0] - dy / l * w, p[1] + dx / l * w]); R_.push([p[0] + dy / l * w, p[1] - dx / l * w]); }
    g.beginPath(); L_.concat(R_.reverse()).forEach(([fx, fy], i) => { const q = at(fx, fy); i ? g.lineTo(q[0], q[1]) : g.moveTo(q[0], q[1]); }); g.closePath(); };
  ctx.globalCompositeOperation = 'source-over';
  for (const A of brazos) { brazoForma(A, 1.15); ctx.fillStyle = `rgba(110,18,10,${.92 * k})`; ctx.fill(); brazoForma(A, .85); patFill(ctx, .95 * k, .45, .6, A.sd * .3, 'source-over'); }
  /* el cuerpo: tres pasadas desplazadas de color sólido (la silueta) y el corazón que brilla en el pecho */
  poly(ctx, 1.04, -.004, -.004); ctx.fillStyle = `rgba(110,18,10,${.92 * k})`; ctx.fill();
  poly(ctx, .97, .005, .004); patFill(ctx, .96 * k, .32, 1, 0, 'source-over'); if (lod > .6) patFill(ctx, .32 * k, .55, 1.4, .17, 'lighter');
  { const c = at(0, .48), r = .42 * Hs, gr = ctx.createRadialGradient(c[0], c[1], 0, c[0], c[1], r); gr.addColorStop(0, `rgba(255,226,150,${.75 * k})`); gr.addColorStop(.4, `rgba(255,150,50,${.4 * k})`); gr.addColorStop(1, 'rgba(255,110,40,0)'); poly(ctx, .9, 0, .02); ctx.globalCompositeOperation = 'lighter'; ctx.fillStyle = gr; ctx.fill(); ctx.globalCompositeOperation = 'source-over'; }
  /* el árbol dentro: el tronco y las ramas de carbón, con el filo encendido (o.arbol) */
  const ramas = [[[0, .04], [.005, .4], [-.004, .7], [0, .86], .03]]; for (const sd of [-1, 1]) ramas.push([[0, .6], [sd * .12, .64], [sd * .2, .66], .018], [[0, .46], [sd * .09, .41], [sd * .13, .34], .013], [[0, .3], [sd * .06, .22], [sd * .09, .06], .016], [[0, .74], [sd * .05, .8], .01]);
  const lineas = (g, wk, col) => { g.lineCap = 'round'; g.lineJoin = 'round'; g.strokeStyle = col; for (const R_ of ramas) { const pts = R_.slice(0, -1), w = R_[R_.length - 1]; g.lineWidth = w * Hs * wk; g.beginPath(); pts.forEach(([fx, fy], i) => { const q = at(fx, fy); i ? g.lineTo(q[0], q[1]) : g.moveTo(q[0], q[1]); }); g.stroke(); }
    for (const A of brazos) { g.lineWidth = .022 * Hs * wk; g.beginPath(); for (let j = 0; j <= 8; j++) { const q = at(...A.bz(j / 8)); j ? g.lineTo(q[0], q[1]) : g.moveTo(q[0], q[1]); } g.stroke(); g.lineWidth = .01 * Hs * wk; for (const [a, b] of A.tw) { const p = at(...a), q = at(...b); g.beginPath(); g.moveTo(p[0], p[1]); g.lineTo(q[0], q[1]); g.stroke(); } } };
  if (arb > .01) { lineas(ctx, 1, `rgba(40,14,8,${.85 * arb * k})`); if (lod > .5) { ctx.globalCompositeOperation = 'lighter'; lineas(ctx, .3, `rgba(255,170,70,${.6 * arb * k})`); ctx.globalCompositeOperation = 'source-over'; } }
  /* las lenguas: borde, dentro, brazos y la coronilla (aditivas) */
  const L = OCX.leng; if (!L) { ctx.restore(); return res; }
  const rim = [], core = [], nE = Math.round(INC_OC.edge.length * Math.max(.45, lod)), nI = lod > .8 ? Math.round(INC_OC.inner.length * .35) : 0;
  for (let j = 0; j < nE; j++) { const [i, u, sz, sd] = INC_OC.edge[j], a = P[i], b = P[(i + 1) % P.length], fx = lerp(a[0], b[0], u), fy = lerp(a[1], b[1], u); rim.push([fx, fy, .1 * sz, .2 * sz, sd, fx < 0 ? -1 : 1]); }
  for (const A of brazos) for (let j = 0; j < 4; j++) { const p = A.bz((j + .4) / 4.2); rim.push([p[0] + (hsh(j, A.sd) - .5) * .02, p[1] + .015, .1 * (1 - j * .1), .24 * (1 - j * .12), hsh(j, A.sd + 7), A.sd * .5]); }
  for (const A of brazos) for (const [, b] of A.tw) rim.push([b[0], b[1], .05, .1, hsh(b[0] * 9, 2), A.sd]);
  for (const [fx, fy, sz, sd] of INC_OC.crown) rim.push([fx, fy, .14 * sz, .32 * sz, sd, fx < 0 ? -1 : 1]);
  for (let j = 0; j < nI; j++) { const [fx, fy, sz, sd] = INC_OC.inner[j]; core.push([fx, fy, .11 * sz, .2 * sz, sd, 0]); }
  const drawT = (g, list, sc, every = 1) => { for (let j = 0; j < list.length; j += every) { const [fx, fy, wf, hf, sd, out] = list[j], q = dev(fx, fy), wd = wf * Hd, hd = hf * Hd * fl(sd);
      if (q[0] < -wd || q[0] > W + wd || q[1] < -10 || q[1] - hd > H + 10) continue; lenguaOC(g, L[(sd * 50 | 0) % L.length], q[0], q[1] + hd * .12, wd, hd, (Math.sin(t * 2.7 + sd * 9) * .22 + out * .2) * wd, sc); } };
  ctx.globalCompositeOperation = 'lighter'; ctx.globalAlpha = .3 * k; drawT(ctx, core, 1); ctx.globalAlpha = .6 * k; drawT(ctx, rim, 1);
  ctx.setTransform(1, 0, 0, 1, 0, 0);
  /* las llamas sueltas que se escapan de la coronilla y suben */
  for (let i = 0; i < Math.round(6 * lod + 2); i++) { const P_ = .7 + hsh(i, 61) * .6, ph = ((t / P_ + hsh(i, 62)) % 1), q = dev((hsh(i, 63) - .5) * .18 + Math.sin(t * 3 + i) * .02, .92 + ph * .35), r = (.05 - ph * .035) * Hd;
    ctx.globalAlpha = .6 * k * Math.sin(ph * PI); lenguaOC(ctx, L[i % L.length], q[0], q[1], r * 1.2, r * 2.4, 0); }
  ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = 1;
  /* el golpe: un destello blanco en todo el cuerpo */
  T0(); if (gol > .01) { poly(ctx, 1.02); ctx.fillStyle = `rgba(255,252,236,${.8 * gol})`; ctx.fill(); for (const A of brazos) { brazoForma(A, 1.1); ctx.fill(); } }
  ctx.globalCompositeOperation = 'source-over';
  /* la cerilla en la coronilla, con sus ojos (2,6 veces su tamaño: se leen en un plano general) */
  { const kc = o.kCerilla ?? 3, fx = Math.sin(t * 2.1) * .006, fy = .855, xw = x + (fx + sway * fy) * hE, yw = fy * hE + (bob * hE) - sink, f = { angry: true, ...(o.cara || {}), ph: Math.floor(t * 10) % 4, llama: 1 };
    if (!(o.agua !== undefined || hun > .001) || -yw < agua) { pxDraw('octavo', f, xw, yw, z - 2, { k: kc }); const cell = pxCell('octavo', z, kc), [fxp, fyp] = pxFoot(xw, yw, z), [ux, uy] = aUdOC(fxp, fyp - 18 * cell);
      LGF(ux, uy, 10 * cell / U, '255,240,200', .45 * k); LGF(ux, uy, 30 * cell / U, '255,170,80', .3 * k); res.cabeza = [xw, -yw - 20 * kc * ELENCO.octavo.cell * .5, z]; } }
  T0(); ctx.restore(); T0();
  /* brasas que suben */
  brasasGE(t, x + sway * hE, -hE * .5 + sink, z - 10, hE * .5, hE * 1.1, k * (1 - hun), Math.round(10 + 14 * lod), 5);
  /* el calor: el aire de encima ondula (franjas del cuadro ya pintado que se corren) */
  if (hun < .6) calorOC(t, dev(0, .97), .55 * Hd, .7 * Hd, k * (1 - hun));
  /* el vapor cuando se hunde */
  if (hun > .01) { humoGE(t, x, agua - 10, z - 30, hE * .7, hE * 1.3, Math.min(1, Math.sin(hun * PI) * 1.4 + hun * .4), 33, [228, 234, 242], 12); humoGE(t, x + hE * .2, agua - 30, z - 40, hE * .5, hE * .9, Math.sin(hun * PI), 34, [240, 244, 248], 8); }
  /* su luz enorme sobre todo lo de alrededor, y el fuego que brilla por encima del velo de la noche (solo el borde, la coronilla y el corazón) */
  /* regla 19: la luz aditiva escala con el tamaño en pantalla; si el gigante ocupa más que la pantalla (primeros planos de los golpes), el radio se topa
     y la intensidad baja, o el naranja lava a Ramiro y a todo lo que tiene delante */
  const ki = k * (1 - hun * .85), cz = Math.max(1, CAM.zoom * .6), c0 = at(0, .5), c1 = at(0, 0), lleno = Math.max(1, Hs / 700), rT = r => Math.min(r, 1600);
  LGT(c0[0], c0[1], rT(2.2 * Hs / cz), '255,120,40', .42 * ki / Math.sqrt(cz) / lleno); LGT(c1[0], c1[1], rT(1.3 * Hs / cz), '255,150,60', .35 * ki / Math.sqrt(cz) / lleno);
  if (gol > .01) LGF(c0[0], c0[1], rT(1.2 * Hs), '255,255,240', .45 * gol / lleno);
  if (em > .01) emiteOC(g => { clipW(g); const c = at(0, .5), r = .3 * Hs, gr = g.createRadialGradient(c[0], c[1], 0, c[0], c[1], r); gr.addColorStop(0, `rgba(255,170,70,${.4 * em * ki / lleno})`); gr.addColorStop(1, 'rgba(255,120,40,0)'); g.fillStyle = gr; g.fillRect(c[0] - r, c[1] - r, 2 * r, 2 * r);
    poly(g, .96); patFill(g, (lod > .8 ? .42 : .5) * em * ki / lleno, .32, 1, 0, 'lighter');
    if (lod > .8) { g.globalAlpha = .38 * em * ki; drawT(g, rim, .5, 3); } });
  return res; }
/* el aire caliente ondula: copia franjas del cuadro ya pintado corridas unos px (encima de (cx, cy) px, w × h px) */
function calorOC(t, c, w, h, k = 1) { if (k < .05 || w < 20) return; const n = 14, x0 = Math.max(0, Math.round(c[0] - w / 2)), x1 = Math.min(W, Math.round(c[0] + w / 2)), y0 = Math.max(0, Math.round(c[1] - h)), y1 = Math.min(H, Math.round(c[1])), sw = x1 - x0, sh = y1 - y0; if (sw < 4 || sh < 4) return;
  /* una sola copia del trozo (copiar el lienzo sobre sí mismo en cada franja obliga a una instantánea entera cada vez) */
  if (!OCX.calor || OCX.calor.width < sw || OCX.calor.height < sh) OCX.calor = mk(Math.max(sw, OCX.calor ? OCX.calor.width : 0), Math.max(sh, OCX.calor ? OCX.calor.height : 0));
  const T_ = OCX.calor, g = T_.getContext('2d'); g.clearRect(0, 0, sw, sh); g.drawImage(cv, x0, y0, sw, sh, 0, 0, sw, sh);
  ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); const amp = Math.min(5, Math.max(1, w / 140)) * k, bh = sh / n;
  for (let i = 0; i < n; i++) { const yy = Math.round(sh - bh * (i + 1)), hh = Math.ceil(bh), off = Math.round(Math.sin(t * 7 + i * 1.1) * amp * (1 - i / n * .5)); if (!off || yy < 0) continue; ctx.drawImage(T_, 0, yy, sw, hh, x0 + off, y0 + yy, sw, hh); }
  /* y unas franjas claras que suben */ ctx.globalCompositeOperation = 'lighter'; for (let i = 0; i < 4; i++) { const ph = (t * .5 + i / 4) % 1, y = c[1] - h * ph; ctx.fillStyle = `rgba(255,190,140,${.035 * k * Math.sin(ph * PI)})`; ctx.fillRect(x0, y, sw, h / 14); }
  ctx.restore(); T0(); }
/* ===================================================================== EL ÁRBOL DE LA PLAZA ===================================================================== */
function arbolPaintOC() { const A = ARBOL_OC, h = A.h, r = A.r, box = [-r - 60, -h - 110, r + 60, 20], d = .8, T = 10, tiers = [], rr0 = mulberry32(1423);
  for (let i = 0; i < T; i++) { const u = i / T, yb = -150 - u * (h - 250), wt = (r * (1 - u * .88) + 14) * (.94 + rr0() * .1), ht = (h - 200) / T * 1.95; tiers.push({ yb, wt, ht }); }
  OCX.tiers = tiers;
  /* cada capa son ramas que salen del tronco y cuelgan (manojos de acuarela), de fuera adentro; las de arriba tapan a las de abajo */
  const ramasDe = ({ yb, wt, ht }, i, seed) => { const rr = mulberry32(seed + i * 17), n = Math.max(3, Math.round(wt / 42)), L = [];
    for (let j = 0; j < n; j++) { const v = n === 1 ? .5 : j / (n - 1), cx = lerp(-wt * .92, wt * .92, v) + (rr() - .5) * 14, cw = wt / n * 2.3 * (.85 + rr() * .3), dr = 12 + rr() * 16 + Math.abs(cx) / wt * 10; L.push({ cx, cw, dr, v, rr: rr() }); }
    L.sort((p, q) => Math.abs(q.cx) - Math.abs(p.cx)); return L; };
  const rama = (yb, ht, { cx, cw, dr }) => [[cx * .1, yb - ht * .98], [cx - cw * .55, yb - ht * .32], [cx - cw * .2, yb + dr * .5], [cx + cw * .05, yb + dr], [cx + cw * .5, yb - ht * .28]];
  /* el pino verde oscuro con los adornos de papel y las velas apagadas */
  { const S = spr(box, d), g = S.g, rr = mulberry32(1424); g.fillStyle = 'rgb(78,54,38)'; g.fillRect(-22, -190, 44, 196); g.fillStyle = 'rgba(40,26,20,.6)'; g.fillRect(8, -190, 14, 196);
    /* la base: el macetón de madera con su faldón rojo */ g.fillStyle = 'rgb(140,40,36)'; g.beginPath(); g.moveTo(-70, 4); g.lineTo(70, 4); g.lineTo(60, -60); g.lineTo(-60, -60); g.closePath(); g.fill(); g.fillStyle = 'rgba(255,220,150,.5)'; g.fillRect(-60, -44, 120, 6); g.fillStyle = 'rgba(0,0,0,.25)'; g.fillRect(30, -60, 30, 64);
    tiers.forEach((tr, i) => { const { yb, wt, ht } = tr; ramasDe(tr, i, 60).forEach((B, j) => { const col = shc(mixc([28, 66, 48], [20, 52, 44], B.v), (B.rr - .5) * .16 - (B.cx > 0 ? .08 : 0)), P = rama(yb, ht, B);
        wcWash(g, wob(P, 4, i * 9 + j, .05, true, 8), col, .97, { reserve: false, mode: 'source-over', amt: 1.6, seed: i * 11 + j, edge: true, edgeA: .45, step: 8 });
        g.strokeStyle = B.cx < 0 ? 'rgba(110,156,108,.4)' : 'rgba(70,110,80,.35)'; g.lineWidth = 1.6; for (let q = 0; q < 6; q++) { const u = .25 + rr() * .7, x = lerp(B.cx * .1, B.cx, u) + (rr() - .5) * B.cw * .5, y = lerp(yb - ht * .9, yb + B.dr * .6, u); g.beginPath(); g.moveTo(x, y); g.lineTo(x - 7 - rr() * 6, y + 7 + rr() * 5); g.moveTo(x, y); g.lineTo(x + 7 + rr() * 6, y + 7 + rr() * 5); g.stroke(); } }); });
    /* las cadenetas de papel (rojo, amarillo, verde, azul): dan la vuelta al árbol en diagonal */
    const papel = [[214, 52, 48], [246, 200, 60], [60, 150, 90], [70, 110, 196], [236, 236, 226]];
    for (let c = 0; c < 4; c++) { const y0 = -260 - c * 170, y1 = y0 - 130, wa = r * (1 - (-y0 - 150) / (h - 250) * .88) * .9, wb = r * (1 - (-y1 - 150) / (h - 250) * .88) * .9, n = Math.round((wa + wb) / 10);
      for (let j = 0; j <= n; j++) { const u = j / n, x = lerp(-wa, wb, u), y = lerp(y0, y1, u) + Math.sin(u * PI) * 40, cc = papel[(j + c) % 4]; g.save(); g.translate(x, y); g.rotate(-.3 + (j % 2 ? PI / 2 : 0)); g.fillStyle = cssc(cc); g.fillRect(-7, -3.5, 14, 7); g.fillStyle = cssc(shc(cc, -.3)); g.fillRect(-7, 2, 14, 1.5); g.restore(); } }
    /* las estrellas de papel, los lazos y las velas apagadas en las puntas de las ramas */
    const star = (x, y, R, c) => { g.fillStyle = cssc(c); g.beginPath(); for (let j = 0; j < 10; j++) { const a = -PI / 2 + j * PI / 5, rr2 = j % 2 ? R * .45 : R; g.lineTo(x + Math.cos(a) * rr2, y + Math.sin(a) * rr2); } g.closePath(); g.fill(); g.strokeStyle = 'rgba(80,60,40,.5)'; g.lineWidth = 1.2; g.stroke(); };
    tiers.forEach(({ yb, wt, ht }, i) => { for (let j = 0; j < 3; j++) { const x = (rr() - .5) * wt * 1.4, y = yb - ht * (.08 + rr() * .3) * (1 - Math.abs(x) / wt * .7); star(x, y, 12 + rr() * 8, [[250, 220, 90], [246, 244, 230], [230, 90, 70]][(i + j) % 3]); }
      if (i % 3 === 1) for (const sd of [-1, 1]) { const x = sd * wt * .5, y = yb - ht * .18; g.fillStyle = 'rgb(200,36,44)'; g.beginPath(); g.moveTo(x, y); g.lineTo(x - 16, y - 10); g.lineTo(x - 16, y + 10); g.closePath(); g.fill(); g.beginPath(); g.moveTo(x, y); g.lineTo(x + 16, y - 10); g.lineTo(x + 16, y + 10); g.closePath(); g.fill(); g.fillRect(x - 4, y, 3, 20); g.fillRect(x + 1, y, 3, 18); g.fillStyle = 'rgb(140,20,30)'; g.fillRect(x - 3, y - 3, 6, 6); }
      for (const sd of [-1, 1]) { const x = sd * (wt - 12), y = yb + 6; g.fillStyle = 'rgb(176,140,70)'; g.fillRect(x - 5, y - 3, 10, 4); g.fillStyle = 'rgb(242,238,226)'; g.fillRect(x - 3, y - 26, 6, 24); g.fillStyle = 'rgba(180,170,150,.7)'; g.fillRect(x + 1, y - 26, 2, 24); g.fillStyle = 'rgb(40,36,34)'; g.fillRect(x - .7, y - 30, 1.4, 4); } });
    wcTex(g, S.c.width, S.c.height, .22, .2); OCX.arbol = S; }
  /* la nieve: un ribete sobre el lomo de cada rama (a trozos), más en el lado de fuera */
  { const S = spr(box, d), g = S.g; tiers.forEach((tr, i) => { const { yb, wt, ht } = tr; ramasDe(tr, i, 60).forEach((B, j) => { const P = rama(yb, ht, B), a = P[0], b = P[1], c = P[4], rr = mulberry32(i * 31 + j);
        for (const [p0, p1] of [[a, b], [a, c]]) { const u0 = .3 + rr() * .2, u1 = .85 + rr() * .1, q0 = [lerp(p0[0], p1[0], u0), lerp(p0[1], p1[1], u0)], q1 = [lerp(p0[0], p1[0], u1), lerp(p0[1], p1[1], u1)], th = 5 + rr() * 5;
          wcWash(g, wob([[q0[0], q0[1] - th * .6], [q1[0], q1[1] - th * .5], [q1[0] + 2, q1[1] + th * .4], [q0[0], q0[1] + th * .5]], 2.5, i * 7 + j, .07, true, 5), [246, 250, 255], .95, { reserve: false, mode: 'source-over', amt: 1.4, seed: i + j * 3, edge: true, edgeA: .12, step: 5 }); } }); }); OCX.arbolN = S; }
  /* chamuscado: la misma copa en carbón (lo que ya ha ardido mientras quema) */
  { const S = spr(box, d), g = S.g; g.fillStyle = 'rgb(30,22,20)'; g.fillRect(-22, -190, 44, 196); tiers.forEach((tr, i) => ramasDe(tr, i, 60).forEach((B, j) => wcWash(g, wob(rama(tr.yb, tr.ht * .95, B), 6, i * 5 + j + 200, .05, true, 8), shc([40, 28, 24], ((i + j) % 3) * .05), .95, { reserve: false, mode: 'source-over', amt: 2.2, seed: i + j + 3, edge: true, edgeA: .5, step: 8 }))); OCX.arbolC = S; }
  /* el esqueleto negro: el tronco y las ramas peladas que cuelgan */
  { const S = spr(box, d), g = S.g, rr = mulberry32(1430); g.lineCap = 'round'; g.strokeStyle = 'rgb(26,20,20)';
    g.fillStyle = 'rgb(60,30,28)'; g.beginPath(); g.moveTo(-70, 4); g.lineTo(70, 4); g.lineTo(60, -60); g.lineTo(-60, -60); g.closePath(); g.fill();
    g.lineWidth = 30; g.beginPath(); g.moveTo(0, 0); g.lineTo(2, -h * .5); g.lineTo(-3, -h * .85); g.stroke(); g.lineWidth = 12; g.beginPath(); g.moveTo(-3, -h * .85); g.lineTo(0, -h - 20); g.stroke();
    tiers.forEach(({ yb, wt, ht }) => { for (const sd of [-1, 1]) for (let j = 0; j < 3; j++) { const y0 = yb - ht * (.3 + j * .2), L = wt * (.9 - j * .2) * (.8 + rr() * .3); g.lineWidth = 7 - j * 1.5; g.beginPath(); g.moveTo(0, y0); g.quadraticCurveTo(sd * L * .5, y0 - 4, sd * L, y0 + 30 + rr() * 30); g.stroke();
        g.lineWidth = 2.5; for (let q = 0; q < 3; q++) { const u = .35 + q * .22, bx = sd * L * u, by = y0 + 30 * u * u; g.beginPath(); g.moveTo(bx, by); g.lineTo(bx + sd * (14 + rr() * 12), by + 12 + rr() * 16); g.stroke(); } } });
    OCX.arbolE = S; }
  /* las brasas que quedan en las ramas (puntos del esqueleto, en cm del árbol) */
  OCX.ascuas = []; { const rr = mulberry32(1431); tiers.forEach(({ yb, wt, ht }) => { for (let j = 0; j < 4; j++) { const sd = rr() < .5 ? -1 : 1, u = rr(); OCX.ascuas.push([sd * wt * u * .85, yb - ht * (.3 + rr() * .4) + 30 * u * u]); } }); } }
function arbolOC(t, o = {}) { if (o.put) { const P = o.put; P(ARBOL_OC.z, () => arbolOC(t, { ...o, put: null })); return; }
  const A = ARBOL_OC; if (A.z - CAM.z < 30 || !OCX.arbol) return; const f = clamp(o.fuego ?? 0), q = clamp(o.quemado ?? 0), sn = clamp(o.nieve ?? 0), s = PS(A.z), lod = o.lod ?? 1;
  const yF = -A.h - 40 + f * (A.h + 40), lineY = PJ(A.x, yF, A.z)[1], top = PJ(A.x, -A.h - 140, A.z)[1];
  /* lo verde por debajo de la línea del fuego; lo chamuscado por encima; el esqueleto según o.quemado */
  if (q < 1) { ctx.save(); if (f > 0) { ctx.beginPath(); ctx.rect(-SW * 2, lineY, SW * 4, 4000); ctx.clip(); } bill(OCX.arbol, A.x, 0, A.z, { a: 1 - q }); if (sn > .01) bill(OCX.arbolN, A.x, 0, A.z, { a: sn * (1 - q) }); ctx.restore();
    if (f > 0) { ctx.save(); ctx.beginPath(); ctx.rect(-SW * 2, top - 4000, SW * 4, lineY - top + 4000); ctx.clip(); bill(OCX.arbolC, A.x, 0, A.z, { a: 1 - q }); ctx.restore(); } }
  if (q > .01) bill(OCX.arbolE, A.x, 0, A.z, { a: q });
  /* la estrella de latón */
  if ((o.estrella ?? 1) > .01) { const p = PJ(A.x, -A.h - 48, A.z), R = 44 * s, hot = clamp(f * 4) * (1 - q * .5); ctx.save(); ctx.globalAlpha = o.estrella ?? 1; ctx.fillStyle = cssc(mixc(mixc([196, 160, 70], [60, 44, 30], q * .7), [255, 210, 120], hot * .5)); ctx.beginPath(); for (let j = 0; j < 10; j++) { const a = -PI / 2 + j * PI / 5, rr = j % 2 ? R * .42 : R; ctx.lineTo(p[0] + Math.cos(a) * rr, p[1] + Math.sin(a) * rr); } ctx.closePath(); ctx.fill();
    ctx.strokeStyle = 'rgba(90,64,30,.8)'; ctx.lineWidth = Math.max(1, 3 * s); ctx.stroke(); ctx.fillStyle = 'rgba(255,246,200,.6)'; ctx.beginPath(); ctx.moveTo(p[0], p[1] - R * .9); ctx.lineTo(p[0] - R * .2, p[1] - R * .2); ctx.lineTo(p[0] + R * .05, p[1] - R * .25); ctx.closePath(); ctx.fill(); ctx.restore();
    const cs = PJ(A.x, -A.h - 140, A.z); ctx.strokeStyle = 'rgb(40,36,34)'; ctx.lineWidth = Math.max(1, 6 * s); ctx.beginPath(); ctx.moveTo(p[0], p[1] + R * .4); ctx.lineTo(cs[0], PJ(A.x, -A.h + 20, A.z)[1]); ctx.stroke(); }
  /* el fuego: lenguas por capas, de arriba abajo; la luz; el humo y las brasas */
  const kf = f > 0 ? (1 - q * .8) : 0;
  if (kf > .01 && OCX.leng) { const L = OCX.leng, T_ = [], Hd = s * U, fa = clamp(f * 6), cw = y => A.r * clamp(1 - (-y - 150) / (A.h - 250) * .88, .08, 1.05);
    /* la masa de fuego: el cono que ha prendido, relleno con la textura de fuego que sube, con el borde lamido */
    const yT = -A.h - 30 - 90 * fa, n = 14, Lp = [], Rp = []; for (let i = 0; i <= n; i++) { const v = i / n, y = lerp(yT, yF, v), w = cw(y) * (v < .08 ? v / .08 * .6 : 1) * (1.05 + .06 * N2(t * 2 + i, 1)); Lp.push([A.x - w + N2(t * 2.4 + i * .7, 2) * 18, y - Math.abs(N2(t * 3 + i, 3)) * 30]); Rp.push([A.x + w + N2(t * 2.3 + i * .6, 4) * 18, y - Math.abs(N2(t * 3.1 + i, 5)) * 30]); }
    const cono = (g) => { g.beginPath(); Lp.concat(Rp.reverse().slice(0)).forEach(([xx, yy], i) => { const q2 = PJ(xx, yy, A.z); i ? g.lineTo(q2[0], q2[1]) : g.moveTo(q2[0], q2[1]); }); Rp.reverse(); g.closePath(); };
    const tu = A.h * .45 * s, fill = (g, a, sp, sc, ox, mode) => { const Pt = fuegoPatOC(g); if (!Pt) return; const tt = tu * sc, scr = (t * sp * A.h * s) % tt, B0 = PJ(A.x, 0, A.z); Pt.setTransform(new DOMMatrix([tt / 512 * .9, 0, 0, tt / 512, B0[0] + ox * tt, B0[1] - scr])); g.save(); g.globalCompositeOperation = mode; g.globalAlpha = a; g.fillStyle = Pt; g.fill(); g.restore(); };
    if (yF > yT + 40) { cono(ctx); ctx.fillStyle = `rgba(120,22,10,${.75 * kf * fa})`; ctx.fill(); fill(ctx, .9 * kf * fa, .4, 1, 0, 'source-over'); fill(ctx, .35 * kf * fa, .6, 1.4, .3, 'lighter'); }
    /* las lenguas: el frente que baja (las más grandes), los lados y la coronilla */
    const nf = Math.round((5 + cw(yF) / 50) * lod); for (let j = 0; j < nf; j++) { const u = (j + .5) / nf + (hsh(j, 3) - .5) * .08, w = cw(yF); T_.push([A.x + (u - .5) * 2 * w * .95, yF + 30 - hsh(j, 4) * 60, w * 2 / nf * 1.9, (200 + hsh(j, 5) * 220) * fa, hsh(j, 6)]); }
    for (let j = 0; j < Math.round(10 * lod); j++) { const v = (j + .5) / 10, y = lerp(yT + 80, yF, v); if (y > yF) continue; const sd = j % 2 ? 1 : -1; T_.push([A.x + sd * cw(y) * .95, y + 20, 90 + cw(y) * .3, 160 + hsh(j, 7) * 120, hsh(j, 8)]); }
    T_.push([A.x, yT + 160, 240, 420 * fa, .3], [A.x - 70, yT + 260, 170, 300 * fa, .7], [A.x + 80, yT + 280, 170, 280 * fa, .9]);
    const draw = (g, sc, every) => { for (let j = 0; j < T_.length; j += every) { const [x, y, w, h, sd] = T_[j], p = toPx(PJ(x, y, A.z)), fl = .72 + .22 * Math.sin(t * (8 + sd * 5) + sd * 30) + .1 * Math.sin(t * 19 + sd * 70); lenguaOC(g, L[(sd * 50 | 0) % L.length], p[0], p[1], w * Hd, h * Hd * fl, Math.sin(t * 2.6 + sd * 9) * .25 * w * Hd, sc); } };
    ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.globalAlpha = .7 * kf; draw(ctx, 1, 1); ctx.restore(); T0();
    const yc = lerp(yT, yF, .5), c = PJ(A.x, yc, A.z), cz = Math.max(1, CAM.zoom * .6);
    LGT(c[0], c[1], A.h * 1.4 * s / cz, '255,130,46', .6 * kf * fa); LGT(c[0], PJ(A.x, 0, A.z)[1], A.h * s / cz, '255,150,60', .35 * kf * clamp(f * 2));
    emiteOC(g => { if (yF > yT + 40) { cono(g); fill(g, .4 * kf * fa, .4, 1, 0, 'lighter'); } g.globalAlpha = .35 * kf; draw(g, .5, 2); });
    humoGE(t, A.x, yT - 40, A.z + 20, A.r * 1.3, A.h * 1.2, .85 * kf * fa, 51, [26, 20, 22], Math.round(6 + 4 * lod)); brasasGE(t, A.x, yc, A.z - 10, A.r * 1.6, A.h, kf, Math.round(12 + 12 * lod), 9); }
  /* rescoldos en el esqueleto que humea */
  if (q > .01 && OCX.ascuas) { const em = q * (1 - .6 * kf); ctx.save(); ctx.globalCompositeOperation = 'lighter'; OCX.ascuas.forEach(([ax, ay], i) => { const p = PJ(A.x + ax, ay, A.z - 1), fl = .5 + .5 * Math.sin(t * (2 + hsh(i, 2) * 3) + i), r = Math.max(1, 4 * s); ctx.fillStyle = `rgba(255,${110 + fl * 60 | 0},40,${.8 * em * fl})`; ctx.fillRect(p[0] - r / 2, p[1] - r / 2, r, r); }); ctx.restore();
    humoGE(t, A.x, -A.h * .6, A.z + 10, A.r, A.h * .9, .45 * q, 52, [70, 66, 70], 6); }
}
/* ===================================================================== LA FERIA DEL REGALO ===================================================================== */
const FER_COL_OC = [[[196, 48, 46], [242, 234, 216]], [[40, 120, 76], [242, 234, 216]], [[52, 84, 168], [246, 226, 150]], [[220, 140, 40], [246, 238, 220]]];
function puestoOC(t, i, o = {}) { if (o.put) { const P = o.put; P(FERIA_OC[i].z, () => puestoOC(t, i, { ...o, put: null })); return; }
  const F = FERIA_OC[i]; if (!F || F.z - CAM.z < 30) return; const { x, z } = F, w = 210, d = 80, top = -95, s = PS(z), f = clamp(o.fuego ?? 0), q = clamp(o.quemado ?? 0), sn = clamp(o.nieve ?? 0), vac = clamp(o.vacio ?? 0);
  const ch = c => mixc(c, [34, 26, 24], q * .85), [c1, c2] = FER_COL_OC[i % 4];
  /* los postes de atrás y el mostrador de madera con su faldón a rayas */
  for (const sx of [-1, 1]) cil3([x + sx * (w / 2 - 8), 0, z + d - 6], [x + sx * (w / 2 - 8), -232, z + d - 6], 3, ch([92, 64, 42]));
  box3({ x0: x - w / 2, x1: x + w / 2, y0: top, y1: 0, z0: z, z1: z + d }, { front: ch([128, 88, 56]), top: ch([156, 112, 72]), left: ch([100, 70, 46]), right: ch([100, 70, 46]) });
  { const a = PJ(x - w / 2, top + 10, z - .5), b = PJ(x + w / 2, -6, z - .5), n = 9; for (let j = 0; j < n; j++) { ctx.fillStyle = cssc(ch(j % 2 ? c1 : c2)); ctx.fillRect(a[0] + (b[0] - a[0]) * j / n, a[1], (b[0] - a[0]) / n + .5, b[1] - a[1]); } ctx.fillStyle = 'rgba(0,0,0,.18)'; ctx.fillRect(a[0], b[1] - (b[1] - a[1]) * .2, b[0] - a[0], (b[1] - a[1]) * .2); }
  if (sn > .01) { ctx.save(); ctx.globalAlpha = sn * (1 - q); pzNieveCap(x, top - 1, z + 10, w / 2 + 2, 5); ctx.restore(); }
  /* los regalos del mostrador: se van con o.vacio (cada uno a su hora) */
  for (let j = 0; j < 8; j++) { if (hsh(j, i + 3) < vac) continue; const tipo = (j + i) % 4, xx = x - w / 2 + 22 + j * (w - 40) / 7 + (hsh(j, i) - .5) * 8, zz = z + 18 + (j % 2) * 30; if (q > .6) continue; regaloOC(xx, top - .5, zz, .9 + hsh(j, i + 9) * .25, tipo); }
  /* los postes de delante y el toldo a rayas con su volante */
  for (const sx of [-1, 1]) cil3([x + sx * (w / 2 - 6), 0, z + 4], [x + sx * (w / 2 - 6), -226, z + 4], 3.2, ch([80, 56, 38]));
  { const n = 8, ya = -226, yb = -250, za = z - 16, zb = z + d + 4; for (let j = 0; j < n; j++) { if (q > .2 && hsh(j, i + 21) < q * .7) continue; const x0 = x - w / 2 - 12 + j * (w + 24) / n, x1 = x0 + (w + 24) / n, Pp = poly3([[x0, yb, zb], [x1, yb, zb], [x1, ya, za], [x0, ya, za]]); if (Pp) { ctx.fillStyle = cssc(ch(j % 2 ? c2 : c1)); ctx.fill(Pp); }
      const a = PJ(x0, ya, za), b = PJ(x1, ya, za), v = PJ((x0 + x1) / 2, ya + 18, za); ctx.beginPath(); ctx.moveTo(a[0], a[1]); ctx.lineTo(b[0], b[1]); ctx.lineTo(v[0], v[1]); ctx.closePath(); ctx.fill(); }
    if (sn > .01) { ctx.save(); ctx.globalAlpha = sn * (1 - q); const Pn = poly3([[x - w / 2 - 12, yb - 1, zb], [x + w / 2 + 12, yb - 1, zb], [x + w / 2 + 12, ya - 4, za + 20], [x - w / 2 - 12, ya - 4, za + 20]]); if (Pn) { ctx.fillStyle = 'rgb(244,248,255)'; ctx.fill(Pn); } ctx.restore(); } }
  /* el letrero: FERIA DEL REGALO */
  if (q < .7) { const p = PJ(x, -272, z - 18), tw = 150 * s, th = 26 * s; ctx.save(); ctx.globalAlpha = 1 - q; ctx.fillStyle = cssc(ch([246, 238, 214])); ctx.fillRect(p[0] - tw / 2, p[1] - th / 2, tw, th); ctx.strokeStyle = cssc(ch(c1)); ctx.lineWidth = Math.max(1, 2.4 * s); ctx.strokeRect(p[0] - tw / 2, p[1] - th / 2, tw, th);
    ctx.fillStyle = cssc(ch([60, 34, 26])); ctx.font = `${Math.max(3, 17 * s)}px "Bebas Neue", sans-serif`; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText('FERIA DEL REGALO', p[0], p[1] + 1 * s);
    ctx.strokeStyle = cssc(ch([80, 56, 38])); ctx.lineWidth = Math.max(1, 1.4 * s); for (const sx of [-.4, .4]) { const a = PJ(x + sx * 150, -260, z - 18); ctx.beginPath(); ctx.moveTo(a[0], a[1]); ctx.lineTo(a[0], PJ(x, -250, z - 16)[1]); ctx.stroke(); } ctx.restore(); }
  /* el fuego del puesto */
  if (f > .01) { const kf = f * (1 - q * .7); fuegoGE(t, x, top, z + 20, w * .9, 150, kf, 60 + i, { direct: true }); fuegoGE(t, x, -240, z + 30, w * .8, 120, kf * clamp(f * 2 - .4), 70 + i); brasasGE(t, x, -160, z, w, 400, kf, 14, i); humoGE(t, x, -260, z + 40, w * .8, 700, kf * .8, 80 + i, [26, 20, 22], 7);
    { const p = PJ(x, top - 60, z + 20); LGF(p[0], p[1], w * .6 * s, '255,130,40', .35 * kf); } }
  if (q > .3) humoGE(t, x, -120, z + 20, w * .6, 500, .5 * q * (1 - f), 90 + i, [70, 66, 70], 5); }
/* ---------- un regalo suelto: 0 caja con lazo, 1 caballito de madera, 2 bufanda enrollada, 3 periódicos atados ---------- */
function regaloPxOC(px, py, sc, tipo = 0, seed = 0) { ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); const R = (x, y, w, h, c) => { ctx.fillStyle = typeof c === 'string' ? c : cssc(c); ctx.fillRect(px + x * sc, py + y * sc, Math.max(1, w * sc), Math.max(1, h * sc)); };
  const pal = [[200, 46, 50], [48, 128, 80], [60, 92, 190], [236, 180, 50], [150, 70, 160]], c = pal[Math.floor(seed * 5) % 5], c2 = pal[(Math.floor(seed * 5) + 3) % 5];
  if (tipo === 0) { R(-10, -18, 20, 18, c); R(4, -18, 6, 18, shc(c, -.3)); R(-2, -18, 4, 18, [246, 220, 120]); R(-10, -11, 20, 3, [246, 220, 120]); ctx.fillStyle = 'rgb(246,220,120)'; ctx.beginPath(); ctx.ellipse(px - 4 * sc, py - 20 * sc, 4.5 * sc, 2.6 * sc, -.4, 0, TAU); ctx.ellipse(px + 4 * sc, py - 20 * sc, 4.5 * sc, 2.6 * sc, .4, 0, TAU); ctx.fill(); R(-1.5, -21.5, 3, 3, [200, 160, 60]); }
  else if (tipo === 1) { const wd = [176, 116, 64], dk = [120, 76, 40]; ctx.strokeStyle = cssc(dk); ctx.lineWidth = Math.max(1, 2.2 * sc); ctx.beginPath(); ctx.ellipse(px, py - 12 * sc, 15 * sc, 12 * sc, 0, .25 * PI, .75 * PI); ctx.stroke();
    R(-9, -12, 2.4, 9, dk); R(7, -12, 2.4, 9, dk); R(-6, -12, 2.4, 9, wd); R(4, -12, 2.4, 9, wd); ctx.fillStyle = cssc(wd); ctx.beginPath(); ctx.ellipse(px, py - 15 * sc, 11 * sc, 5 * sc, 0, 0, TAU); ctx.fill();
    ctx.save(); ctx.translate(px - 9 * sc, py - 18 * sc); ctx.rotate(-.5); ctx.fillRect(-2.5 * sc, -11 * sc, 6 * sc, 12 * sc); ctx.fillRect(-6 * sc, -13 * sc, 8 * sc, 5 * sc); ctx.fillStyle = 'rgb(60,40,30)'; ctx.fillRect(2 * sc, -12 * sc, 2 * sc, 10 * sc); ctx.fillRect(-4 * sc, -12 * sc, 1.4 * sc, 1.4 * sc); ctx.restore();
    ctx.fillStyle = 'rgb(60,40,30)'; ctx.fillRect(px + 10 * sc, py - 17 * sc, 3 * sc, 7 * sc); R(-3, -20, 6, 2, c); }
  else if (tipo === 2) { const n = 6; for (let j = 0; j < n; j++) R(-11 + j * 22 / n, -10, 22 / n + .3, 10, j % 2 ? c : [240, 236, 226]); R(-11, -2.5, 22, 2.5, 'rgba(0,0,0,.2)'); ctx.fillStyle = cssc(shc(c, -.2)); ctx.beginPath(); ctx.ellipse(px + 11 * sc, py - 5 * sc, 2.4 * sc, 5 * sc, 0, 0, TAU); ctx.fill();
    ctx.strokeStyle = 'rgba(60,40,40,.6)'; ctx.lineWidth = Math.max(.8, .8 * sc); ctx.beginPath(); ctx.arc(px + 11 * sc, py - 5 * sc, 2.4 * sc, 0, TAU * .8); ctx.stroke(); R(-14, -3, 4, 3, c); for (let j = 0; j < 3; j++) R(-14.5 + j * 1.4, 0, .6, 2.4, c); }
  else { for (let j = 0; j < 4; j++) { R(-12, -4 - j * 3.6, 24, 3.6, j % 2 ? [226, 222, 206] : [210, 206, 190]); R(-10, -3 - j * 3.6, 14, .8, 'rgba(60,60,70,.45)'); } R(-1, -18.4, 2, 18.4, [150, 110, 70]); R(-12, -9.6, 24, 1.6, [150, 110, 70]); R(-3, -20, 6, 2, [150, 110, 70]); }
  ctx.restore(); }
function regaloOC(x, y, z, k = 1, tipo = 0) { if (z - CAM.z < 20) return; const p = toPx(PJ(x, y, z)); regaloPxOC(p[0], p[1], PS(z) * U * k, tipo, hsh(Math.round(x * .1), Math.round(z * .03))); T0(); }
/* la mano de un sprite (coronaTP): de lado, a ~60 % de su alto */
function manoOC(id, f, x, y, z, o = {}) { const C = coronaTP(id, f, x, y, z, o), c = C.cell, sd = o.lado ?? (o.flip ? -1 : 1); return { x: C.x + sd * C.w * c * .44 + (o.dx ?? 0) * c, y: C.y + C.h * c * (o.alto ?? .62) + (o.dy ?? 0) * c, sc: c / ELENCO[id].cell }; }
function regaloManoOC(id, f, x, y, z, tipo = 0, o = {}) { if (z - CAM.z < 15) return; const M = manoOC(id, f, x, y, z, o); regaloPxOC(M.x, M.y + 7 * M.sc, M.sc * (o.k ?? 1), tipo, o.seed ?? hsh(tipo, 4)); T0(); }
/* ===================================================================== LAS VELAS ===================================================================== */
/* una llamita (vector) con la base en (px, py) px, alto h px; azul = la de la llama piloto; ojos: los del Octavo */
function llamaVelaOC(t, px, py, h, k = 1, o = {}) { const fl = .86 + .1 * Math.sin(t * 13 + (o.seed ?? 0) * 7) + .05 * Math.sin(t * 29 + (o.seed ?? 0)), hh = h * fl * k, w = h * .36 * (.9 + .1 * k), sw = Math.sin(t * 5 + (o.seed ?? 0) * 3) * w * .18, az = o.azul;
  const shape = (g, sc, q) => { g.beginPath(); g.moveTo((px - w * q / 2) * sc, (py - hh * .18) * sc); g.quadraticCurveTo((px - w * q * .6) * sc, (py - hh * .62) * sc, (px + sw) * sc, (py - hh * (q > .9 ? 1 : .55 + .45 * q)) * sc); g.quadraticCurveTo((px + w * q * .6) * sc, (py - hh * .62) * sc, (px + w * q / 2) * sc, (py - hh * .18) * sc); g.arc(px * sc, (py - hh * .18) * sc, w * q / 2 * sc, 0, PI); g.closePath(); };
  ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0);
  const cols = az ? ['70,110,250', '140,190,255', '226,240,255'] : ['255,110,30', '255,196,80', '255,248,214'];
  shape(ctx, 1, 1); ctx.fillStyle = `rgba(${cols[0]},.9)`; ctx.fill(); shape(ctx, 1, .72); ctx.fillStyle = `rgba(${cols[1]},.95)`; ctx.fill(); shape(ctx, 1, .42); ctx.fillStyle = `rgba(${cols[2]},1)`; ctx.fill();
  if (!az) { ctx.fillStyle = 'rgba(90,130,255,.75)'; ctx.beginPath(); ctx.ellipse(px, py - hh * .1, w * .34, hh * .09, 0, 0, TAU); ctx.fill(); }
  /* los ojos: dos cuadritos blancos con su sombra (en píxeles enteros, como el sprite) */
  if (o.ojos) { const e = Math.max(1, Math.round(h * .11)), ey = Math.round(py - hh * .5), gap = Math.max(1, Math.round(h * .07)), bl = o.blink;
    for (const sd of [-1, 1]) { const ex = Math.round(px + sw * .5 + sd * (gap + e / 2) - e / 2); ctx.fillStyle = az ? 'rgb(30,44,120)' : 'rgb(150,40,18)'; ctx.fillRect(ex - Math.max(1, e * .25), ey - e * .2, e * 1.5, e * 1.5);
      ctx.fillStyle = '#fff'; if (o.happy) { ctx.fillRect(ex, ey, Math.ceil(e / 2), Math.ceil(e / 2)); ctx.fillRect(ex + e / 2, ey - e / 2, Math.ceil(e / 2), Math.ceil(e / 2)); ctx.fillRect(ex + e, ey, Math.ceil(e / 2), Math.ceil(e / 2)); } else if (bl) ctx.fillRect(ex, ey + e * .6, e, Math.max(1, e * .4)); else ctx.fillRect(ex, ey, e, e); } }
  ctx.restore(); T0();
  /* luz: pequeña (y más pequeña en los primeros planos), y el corazón brillante por encima del velo */
  const [ux, uy] = aUdOC(px, py - hh * .5), cz = Math.max(1, CAM.zoom * .7);
  LGT(ux, uy, h * 9 / U / cz, az ? '120,170,255' : '255,190,110', .38 * k); LGF(ux, uy, h * 1.3 / U, az ? '170,210,255' : '255,230,170', .32 * k);
  emiteOC(g => { g.setTransform(.5, 0, 0, .5, 0, 0); g.globalAlpha = .6 * k; shape(g, 1, .8); g.fillStyle = `rgba(${cols[1]},1)`; g.fill(); }); }
function velaPxOC(t, px, py, sc, o = {}) { const lit = clamp(o.lit ?? 0), hv = (o.alto ?? 13) * sc, rw = 1.6 * sc;
  ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0);
  /* el platito de latón */ ctx.fillStyle = 'rgb(150,116,52)'; ctx.beginPath(); ctx.ellipse(px, py, 6.5 * sc, 1.8 * sc, 0, 0, TAU); ctx.fill(); ctx.fillStyle = 'rgb(214,176,90)'; ctx.beginPath(); ctx.ellipse(px, py - .5 * sc, 5.6 * sc, 1.3 * sc, 0, 0, TAU); ctx.fill();
  /* la cera, con su goterón y la sombra del lado derecho */ ctx.fillStyle = 'rgb(244,240,228)'; ctx.fillRect(px - rw, py - hv, rw * 2, hv); ctx.fillStyle = 'rgba(170,160,140,.55)'; ctx.fillRect(px + rw * .35, py - hv, rw * .65, hv); ctx.fillStyle = 'rgb(250,248,240)'; ctx.fillRect(px - rw * .9, py - hv, rw * .5, hv * .35 + 1);
  ctx.fillStyle = 'rgb(240,236,222)'; ctx.beginPath(); ctx.ellipse(px, py - hv, rw, rw * .35, 0, 0, TAU); ctx.fill(); if (lit > .01) { ctx.fillStyle = 'rgba(255,200,120,.55)'; ctx.beginPath(); ctx.ellipse(px, py - hv, rw * .8, rw * .25, 0, 0, TAU); ctx.fill(); }
  ctx.fillStyle = 'rgb(36,30,30)'; ctx.fillRect(px - Math.max(.5, .2 * sc), py - hv - 1.2 * sc, Math.max(1, .4 * sc), 1.2 * sc); ctx.restore(); T0();
  if (lit > .01) llamaVelaOC(t, px, py - hv - .6 * sc, (o.ojos ? 7 : 5) * sc, lit, o); }
function velaOC(t, x, y, z, o = {}) { if (z - CAM.z < 15) return; const p = toPx(PJ(x, y, z)); velaPxOC(t, p[0], p[1], PS(z) * U * (o.k ?? 1), { seed: x * .01 + z * .003, ...o }); }
function velaManoOC(id, f, x, y, z, t, o = {}) { if (z - CAM.z < 15) return; const M = manoOC(id, f, x, y, z, o); velaPxOC(t, M.x, M.y + 2 * M.sc, M.sc * (o.k ?? 1), { seed: x * .01 + z * .003, ...o }); }
/* la luz de la cerilla suelta (el sprite se pinta antes del velo de la noche: esto le devuelve el brillo a la llama y a los ojos).
   (x, y, z) como los del sprite (y positiva hacia arriba); o.k, o.llama (0…1), o.azul, o.kS (la escala del sprite, como pxDraw o.k) */
function luzOctavoOC(x, y, z, o = {}) { if (z - CAM.z < 15) return; const L = clamp(o.llama ?? 1) * (o.k ?? 1); if (L < .02) return; const c = pxCell('octavo', z, o.kS ?? 1), [fx, fy] = pxFoot(x, y, z), [ux, uy] = aUdOC(fx, fy - 17 * c), cz = Math.max(1, CAM.zoom * .7), az = o.azul;
  LGT(ux, uy, 60 * c / U / cz, az ? '110,160,255' : '255,150,60', .45 * L); LGF(ux, uy, 9 * c / U, az ? '170,210,255' : '255,200,120', .35 * L); LGF(ux, uy, 3 * c / U, '255,250,230', .3 * L); }
/* ---------- la llama piloto: la ventanita de latón del horno, con la llamita azul y sus dos ojos ---------- */
function pilotoOC(t, x, y, z, o = {}) { if (z - CAM.z < 15) return; const p = toPx(PJ(x, y, z)), sc = PS(z) * U, R = 9 * sc, k = clamp(o.k ?? 1);
  ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0);
  ctx.fillStyle = 'rgb(120,88,40)'; ctx.beginPath(); ctx.arc(p[0], p[1], R * 1.32, 0, TAU); ctx.fill(); const gr = ctx.createLinearGradient(p[0] - R, p[1] - R, p[0] + R, p[1] + R); gr.addColorStop(0, 'rgb(240,206,120)'); gr.addColorStop(.5, 'rgb(190,146,64)'); gr.addColorStop(1, 'rgb(110,80,36)');
  ctx.fillStyle = gr; ctx.beginPath(); ctx.arc(p[0], p[1], R * 1.2, 0, TAU); ctx.fill(); ctx.fillStyle = 'rgb(28,24,30)'; ctx.beginPath(); ctx.arc(p[0], p[1], R, 0, TAU); ctx.fill();
  for (let j = 0; j < 8; j++) { const a = j / 8 * TAU; ctx.fillStyle = 'rgb(90,64,30)'; ctx.beginPath(); ctx.arc(p[0] + Math.cos(a) * R * 1.12, p[1] + Math.sin(a) * R * 1.12, Math.max(.8, R * .06), 0, TAU); ctx.fill(); }
  ctx.save(); ctx.beginPath(); ctx.arc(p[0], p[1], R * .96, 0, TAU); ctx.clip(); ctx.fillStyle = 'rgba(60,70,110,.6)'; ctx.fillRect(p[0] - R, p[1] + R * .55, R * 2, R); ctx.restore(); ctx.restore(); T0();
  if (k > .01) { ctx.save(); ctx.beginPath(); const [ux, uy] = aUdOC(p[0], p[1]); ctx.arc(ux, uy, R * .96 / U, 0, TAU); ctx.clip(); llamaVelaOC(t, p[0], p[1] + R * .55, R * 1.25, k, { azul: true, ojos: o.ojos ?? true, happy: o.happy, blink: o.blink, seed: 3 }); ctx.restore(); T0(); }
  /* el cristal ahumado con su brillo */ ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.fillStyle = 'rgba(160,150,140,.16)'; ctx.beginPath(); ctx.arc(p[0], p[1], R, 0, TAU); ctx.fill(); ctx.strokeStyle = 'rgba(255,255,255,.5)'; ctx.lineWidth = Math.max(1, R * .1); ctx.beginPath(); ctx.arc(p[0], p[1], R * .72, PI * 1.1, PI * 1.45); ctx.stroke(); ctx.restore(); T0(); }
/* ===================================================================== EL AGUA ===================================================================== */
/* el cubo de cinc de Rosa: (x, y, z) es el centro del fondo; o.lleno 0…1, o.rot inclinado (radianes, sobre el fondo) */
function cuboOC(x, y, z, k = 1, o = {}) { if (z - CAM.z < 15) return; const p = toPx(PJ(x, y, z)), sc = PS(z) * U * k, hb = 30 * sc, rt = 15 * sc, rb = 11.5 * sc, ell = .3;
  ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.translate(p[0], p[1]); if (o.rot) ctx.rotate(o.rot);
  /* el asa (detrás) */ ctx.strokeStyle = 'rgb(90,94,100)'; ctx.lineWidth = Math.max(1, 1.2 * sc); ctx.beginPath(); ctx.ellipse(0, -hb, rt * .98, rt * 1.05, 0, PI, TAU); ctx.stroke();
  const gr = ctx.createLinearGradient(-rt, 0, rt, 0); gr.addColorStop(0, 'rgb(120,126,134)'); gr.addColorStop(.3, 'rgb(206,212,218)'); gr.addColorStop(.55, 'rgb(160,166,174)'); gr.addColorStop(1, 'rgb(96,100,108)');
  ctx.fillStyle = gr; ctx.beginPath(); ctx.moveTo(-rt, -hb); ctx.lineTo(rt, -hb); ctx.lineTo(rb, 0); ctx.ellipse(0, 0, rb, rb * ell, 0, 0, PI); ctx.lineTo(-rt, -hb); ctx.closePath(); ctx.fill();
  ctx.strokeStyle = 'rgba(70,74,80,.6)'; ctx.lineWidth = Math.max(1, 1.2 * sc); for (const v of [.3, .7]) { const r = lerp(rt, rb, v); ctx.beginPath(); ctx.ellipse(0, -hb * (1 - v), r, r * ell, 0, 0, PI); ctx.stroke(); }
  ctx.fillStyle = 'rgb(54,58,64)'; ctx.beginPath(); ctx.ellipse(0, -hb, rt, rt * ell, 0, 0, TAU); ctx.fill();
  const ll = clamp(o.lleno ?? 0); if (ll > .01) { const yy = -hb + 3 * sc * (1 - ll) + 1 * sc; ctx.fillStyle = 'rgb(104,146,170)'; ctx.beginPath(); ctx.ellipse(0, yy, rt * .9, rt * ell * .86, 0, 0, TAU); ctx.fill(); ctx.fillStyle = 'rgba(230,246,255,.6)'; ctx.beginPath(); ctx.ellipse(-rt * .3, yy - rt * ell * .2, rt * .3, rt * ell * .2, 0, 0, TAU); ctx.fill(); }
  ctx.strokeStyle = 'rgb(214,220,226)'; ctx.lineWidth = Math.max(1, 1.4 * sc); ctx.beginPath(); ctx.ellipse(0, -hb, rt, rt * ell, 0, 0, TAU); ctx.stroke();
  /* el asa (delante) y sus orejetas */ ctx.strokeStyle = 'rgb(150,154,160)'; ctx.lineWidth = Math.max(1, 1.2 * sc); ctx.beginPath(); ctx.ellipse(0, -hb, rt * .98, rt * 1.05, 0, PI * 1.05, PI * 1.25); ctx.stroke(); ctx.fillStyle = 'rgb(80,84,90)'; for (const sd of [-1, 1]) ctx.fillRect(sd * rt - 1.5 * sc, -hb + 1 * sc, 3 * sc, 3 * sc);
  ctx.restore(); T0(); }
/* el agua del cubo que vuela de a a b ([x, y, z] como PJ) en o.dur s y salpica al llegar */
function cubetazoOC(t, t0, a, b, o = {}) { const dur = o.dur ?? .35, u = (t - t0) / dur, k = o.k ?? 1; if (u < 0) return;
  if (u <= 1) { const pos = v => { const e = clamp(v); return [lerp(a[0], b[0], e), lerp(a[1], b[1], e) - Math.sin(e * PI) * (o.alto ?? 50), lerp(a[2], b[2], e)]; };
    ctx.save(); for (let j = 7; j >= 0; j--) { const v = u - j * .045; if (v < 0) continue; const P = pos(v); if (P[2] - CAM.z < 20) continue; const c = PJ(...P), s = PS(P[2]), Q = PJ(...pos(v + .03)), an = Math.atan2(Q[1] - c[1], Q[0] - c[0]), r = (j ? 9 - j : 16) * s * k * (1 + u * .6);
      ctx.fillStyle = j ? `rgba(196,226,246,${.75 - j * .07})` : 'rgba(186,220,244,.92)'; ctx.beginPath(); ctx.ellipse(c[0], c[1], r * (j ? 1.4 : 2.2), r, an, 0, TAU); ctx.fill(); if (!j) { ctx.fillStyle = 'rgba(255,255,255,.7)'; ctx.beginPath(); ctx.ellipse(c[0] - r * .3, c[1] - r * .3, r * .7, r * .3, an, 0, TAU); ctx.fill(); } }
    for (let j = 0; j < 12; j++) { const v = u - hsh(j, 3) * .25; if (v < 0) continue; const P = pos(v); if (P[2] - CAM.z < 20) continue; const c = PJ(P[0] + (hsh(j, 4) - .5) * 40 * k, P[1] + (hsh(j, 5) - .5) * 30 * k, P[2]), s = PS(P[2]), r = (1.5 + hsh(j, 6) * 2.5) * s * k; ctx.fillStyle = 'rgba(220,240,255,.85)'; ctx.fillRect(c[0] - r, c[1] - r, r * 2, r * 2); }
    ctx.restore(); }
  salpica(t, t0 + dur, b[0], -b[1], b[2], 1.1 * k, false); if (o.vapor) vaporGE(t, t0 + dur, b[0], b[1], b[2], 80 * k, .8, 2); }
/* ===================================================================== FUEGO PEQUEÑO ===================================================================== */
/* el raspado de la cerilla: el destello, las chispas en abanico (o.dir el ángulo, por defecto hacia arriba a la derecha) y el humo blanco */
function rasparOC(t, t0, x, y, z, o = {}) { const a = t - t0; if (a < 0 || a > 1.6 || z - CAM.z < 15) return; const c = PJ(x, y, z), s = PS(z), k = o.k ?? 1, dir = o.dir ?? -PI / 4;
  if (a < .22) { const e = 1 - a / .22; brilloGE(c[0], c[1], 70 * s * k, '255,240,200', .9 * e); LGT(c[0], c[1], 260 * s * k / Math.max(1, CAM.zoom * .7), '255,200,120', .8 * e); LGF(c[0], c[1], 30 * s * k, '255,255,230', .7 * e); }
  ctx.save(); ctx.globalCompositeOperation = 'lighter'; for (let i = 0; i < 22; i++) { const life = .25 + hsh(i, 2) * .4; if (a > life) continue; const u = a / life, an = dir + (hsh(i, 3) - .5) * 1.3, v = (140 + hsh(i, 4) * 260) * k, px = x + Math.cos(an) * v * a, py = y + Math.sin(an) * v * a + 420 * a * a, p = PJ(px, py, z), r = Math.max(1, 2.2 * s * k * (1 - u));
    ctx.fillStyle = `rgba(255,${200 - u * 100 | 0},90,${1 - u})`; ctx.fillRect(p[0] - r / 2, p[1] - r / 2, r, r); } ctx.restore();
  if (a > .05) { const e = Math.sin(clamp((a - .05) / 1.5) * PI); ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); if (OCX.puffB) for (let i = 0; i < 5; i++) { const ph = clamp((a - .05 - i * .08) / 1.2), q = toPx(PJ(x + Math.sin(i * 2.3) * 8 * k + ph * 20, y - ph * 70 * k, z)); puffOC(ctx, OCX.puffB, q[0], q[1], (5 + ph * 22) * s * U * k, .45 * e * (1 - ph)); } ctx.restore(); T0(); } }
/* pisadas que arden y se apagan sobre la nieve o el hielo: pts = [[x, z, t0]…]; o.dur cuánto arde cada una; o.hielo (charco de agua en vez de nieve sucia) */
function pisadasFuegoOC(t, pts, o = {}) { const dur = o.dur ?? 2.4, k = o.k ?? 1;
  for (let i = 0; i < pts.length; i++) { const [x, z, t0] = pts[i]; if (t < t0) continue; const one = () => { if (z - CAM.z < 20) return; const a = t - t0, p = PJ(x, -.4, z), s = PS(z), sd = i % 2 ? 1 : -1, r = 18 * s * k;
      ctx.save(); ctx.fillStyle = o.hielo ? `rgba(40,70,100,${.55 * clamp(1 - (a - dur) / 20)})` : 'rgba(110,96,92,.55)'; ctx.beginPath(); ctx.ellipse(p[0] + sd * 6 * s, p[1], r * 1.3, r * .45, 0, 0, TAU); ctx.fill(); ctx.fillStyle = o.hielo ? 'rgba(150,190,220,.35)' : 'rgba(70,60,60,.45)'; ctx.beginPath(); ctx.ellipse(p[0] + sd * 6 * s, p[1] - r * .1, r * .9, r * .28, 0, 0, TAU); ctx.fill(); ctx.restore();
      const kf = a < dur ? (1 - a / dur) * Math.min(1, a * 8) : 0; if (kf > .01) { fuegoGE(t, x + sd * 6, -1, z, 36 * k, 70 * k, kf * k, i * 3.1); LGF(p[0], p[1] - 22 * s * k, 34 * s * k, '255,150,60', .4 * kf); }
      if (a > dur * .6 && a < dur + 3) humoGE(t, x, -4, z, 18 * k, 70 * k, .3 * Math.sin(clamp((a - dur * .6) / (dur * .4 + 3)) * PI), i + 300, [230, 234, 240], 2); };
    if (o.put) o.put(z, one); else one(); } }
/* un sprite chamuscado: hollín y brasas en la cola (o.lado ±1, por defecto detrás), y el humo que sube */
function chamuscaOC(id, f, x, y, z, t, o = {}) { if (z - CAM.z < 15) return; const C = coronaTP(id, f, x, y, z, o), c = C.cell, k = clamp(o.k ?? 1), sd = o.lado ?? (o.flip ? 1 : -1), hx = C.x + sd * C.w * c * .42, hy = C.y + C.h * c * (1 - (o.alto ?? .32)); if (k < .01) return;
  ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0);
  for (let i = 0; i < 9; i++) { const dx = Math.round((hsh(i, 1) - .5) * 4) * c, dy = Math.round((hsh(i, 2) - .5) * 4) * c; ctx.fillStyle = `rgba(36,30,30,${.75 * k})`; ctx.fillRect(Math.round(hx + dx), Math.round(hy + dy), c, c); }
  for (let i = 0; i < 4; i++) { const on = Math.sin(t * (5 + i) + i * 2) > .1; if (!on) continue; ctx.fillStyle = `rgba(255,${120 + i * 20},40,${k})`; ctx.fillRect(Math.round(hx + (i - 1.5) * c * 1.5), Math.round(hy - c * (i % 2)), c, c); }
  if (OCX.puffN) for (let i = 0; i < 6; i++) { const ph = (t * .55 + i / 6) % 1, px = hx + sd * ph * 6 * c + Math.sin(t * 2 + i) * 2 * c, py = hy - ph * 26 * c; puffOC(ctx, OCX.puffN, px, py, (1.5 + ph * 5) * c, .32 * k * Math.sin(ph * PI)); }
  ctx.restore(); T0(); const [ux, uy] = aUdOC(hx, hy); LGT(ux, uy, 12 * c / U, '255,130,50', .3 * k); }
/* el paraguas rosa de Lina, abierto ((x, y, z) es la contera): prende en t0, la tela se ennegrece y se deshace en 1,4 s y quedan las varillas */
function paraguasArdeOC(t, t0, x, y, z, o = {}) { if (z - CAM.z < 15) return; const a = t - t0, p = toPx(PJ(x, y, z)), sc = PS(z) * U * (o.k ?? 1), R = 46 * sc, n = 8, side = o.lado ?? 1;
  const tip = i => { const u = i / n, an = PI - u * PI, xx = Math.cos(an) * R, yy = R * .48 - Math.sin(an) * R * .12; return [xx, yy]; };
  ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.translate(p[0], p[1]); if (o.rot) ctx.rotate(o.rot);
  /* el mástil y el puño */ ctx.strokeStyle = 'rgb(60,50,50)'; ctx.lineWidth = Math.max(1, 1.2 * sc); ctx.beginPath(); ctx.moveTo(0, -4 * sc); ctx.lineTo(0, 74 * sc); ctx.stroke(); ctx.strokeStyle = 'rgb(214,96,150)'; ctx.lineWidth = Math.max(1.5, 2.4 * sc); ctx.beginPath(); ctx.moveTo(0, 66 * sc); ctx.lineTo(0, 74 * sc); ctx.arc(-4 * sc, 74 * sc, 4 * sc, 0, PI); ctx.stroke();
  const flames = [];
  for (let i = 0; i < n; i++) { const j = side > 0 ? n - 1 - i : i, ign = j * .12, pr = a < 0 ? 0 : clamp((a - ign) / .75); if (pr >= 1) continue; const A = tip(i), Bq = tip(i + 1), M = [(A[0] + Bq[0]) / 2, (A[1] + Bq[1]) / 2 + R * .06];
    const base = i % 2 ? [236, 112, 168] : [248, 150, 194], col = mixc(mixc(base, [120, 60, 40], clamp(pr * 2)), [26, 20, 20], clamp(pr * 2 - .6)); ctx.globalAlpha = 1 - clamp((pr - .55) / .45);
    ctx.fillStyle = cssc(col); ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(A[0], A[1]); ctx.quadraticCurveTo(M[0], M[1] - R * .1, Bq[0], Bq[1]); ctx.closePath(); ctx.fill(); ctx.globalAlpha = 1;
    if (pr > .05 && pr < .95) { ctx.strokeStyle = `rgba(255,140,40,${Math.sin(pr * PI)})`; ctx.lineWidth = Math.max(1, 1.6 * sc); ctx.beginPath(); ctx.moveTo(lerp(0, M[0], pr), lerp(0, M[1], pr)); ctx.lineTo(A[0] * pr, A[1] * pr); ctx.stroke(); flames.push([(A[0] + Bq[0]) * .35, (A[1] + Bq[1]) * .35, Math.sin(pr * PI)]); } }
  /* las varillas (quedan, humeando, torcidas al final) */ ctx.strokeStyle = a > 1 ? 'rgb(40,36,36)' : 'rgb(110,100,104)'; ctx.lineWidth = Math.max(1, .9 * sc); for (let i = 0; i <= n; i++) { const A = tip(i), bend = clamp(a - 1) * (hsh(i, 5) - .3) * R * .12; ctx.beginPath(); ctx.moveTo(0, 0); ctx.quadraticCurveTo(A[0] * .6, A[1] * .4 - R * .05, A[0], A[1] + bend); ctx.stroke(); }
  ctx.fillStyle = 'rgb(200,190,180)'; ctx.fillRect(-1.2 * sc, -6 * sc, 2.4 * sc, 6 * sc);
  ctx.restore(); T0();
  for (const [fx, fy, kk] of flames) { const q = aUdOC(p[0] + fx, p[1] + fy); const s = PS(z); fuegoGE(t, CAM.x + (q[0] - CAM.tx) / s, CAM.y + (q[1] - CAM.ty) / s, z - 2, 40 * (o.k ?? 1), 70 * (o.k ?? 1), kk, fx * .1, { direct: true }); }
  if (a > .2 && a < 6) humoGE(t, x, y, z - 4, 50 * (o.k ?? 1), 220, .55 * Math.sin(clamp((a - .2) / 5.8) * PI), 333, [60, 56, 60], 6); }
/* la gran columna de vapor del TSSSS: sube hasta tapar la luna en 2 s y se abre (o.dur 8, o.k, o.h alto en cm) */
function columnaVaporOC(t, t0, x, z, o = {}) { const a = t - t0, dur = o.dur ?? 8; if (a < 0 || a > dur || z - CAM.z < 30 || !OCX.puffB) return; const k = (o.k ?? 1) * clamp(1 - (a - dur * .6) / (dur * .4)), Hh = (o.h ?? 2800) * sm(a / 2), s = PS(z), n = o.lod === undefined ? 26 : Math.round(26 * o.lod), spr_ = Math.max(0, a - 1.6);
  ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0);
  for (let i = 0; i < n; i++) { const v = i / (n - 1), ph = (v + a * .04) % 1, top = ph > .78, wx = (hsh(i, 1) - .5) * (180 + v * 420) + (top ? (hsh(i, 2) - .5) * spr_ * 520 : 0), wy = -Hh * ph - (top ? spr_ * 80 : 0), q = toPx(PJ(x + wx, wy, z + (hsh(i, 3) - .5) * 100)), r = (110 + ph * 380 + spr_ * 90 * (top ? 1 : .3)) * s * U * (.8 + hsh(i, 4) * .4);
    puffOC(ctx, OCX.puffB, q[0], q[1], r, .62 * k * (1 - ph * .3)); }
  ctx.restore(); T0(); const c = PJ(x, -Hh * .3, z); LGT(c[0], c[1], 800 * s, '200,214,236', .25 * k); }
/* ===================================================================== LOS INSERTOS (pantalla) ===================================================================== */
/* la caja de cerillas de A.G.U.A. abierta: la gota en la tapa, siete cerillas usadas y un hueco vacío; o.u 0…1 se abre el cajoncito */
function cajaCerillasOC(t, a, o = {}) { if (a < .01) return; const k = insK(), u = sm(o.u ?? 1); ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = a;
  /* la mesa del cuartel */ const gr = ctx.createLinearGradient(0, 0, 0, H); gr.addColorStop(0, 'rgb(86,58,40)'); gr.addColorStop(1, 'rgb(54,36,26)'); ctx.fillStyle = gr; ctx.fillRect(0, 0, W, H); for (let i = 0; i < 30; i++) { ctx.fillStyle = `rgba(${hsh(i, 1) < .5 ? '30,18,12' : '130,92,60'},.18)`; ctx.fillRect(0, hsh(i, 2) * H, W, (1 + hsh(i, 3) * 3) * k); }
  ctx.translate(W / 2 - 160 * k, H / 2); ctx.rotate(-.05); const bw = 520 * k, bh = 300 * k, dx = u * 330 * k;
  /* el cajoncito (debajo): cartón claro, ocho canales; siete cerillas quemadas y uno vacío */
  ctx.fillStyle = 'rgba(0,0,0,.35)'; ctx.fillRect(-bw / 2 + dx + 12 * k, -bh / 2 + 16 * k, bw, bh); ctx.fillStyle = 'rgb(214,196,160)'; ctx.fillRect(-bw / 2 + dx, -bh / 2, bw, bh); ctx.fillStyle = 'rgb(186,166,128)'; ctx.fillRect(-bw / 2 + dx + 16 * k, -bh / 2 + 14 * k, bw - 32 * k, bh - 28 * k);
  for (let i = 0; i < 8; i++) { const y = -bh / 2 + 28 * k + i * (bh - 56 * k) / 7, x0 = -bw / 2 + dx + 30 * k, L = bw - 80 * k; ctx.fillStyle = 'rgba(120,100,70,.5)'; ctx.fillRect(x0 - 6 * k, y - 9 * k, L + 30 * k, 18 * k);
    if (i === 5) { ctx.fillStyle = 'rgba(60,46,30,.55)'; ctx.fillRect(x0 - 4 * k, y - 7 * k, L + 26 * k, 14 * k); continue; }
    const burn = .32 + hsh(i, 7) * .3; ctx.fillStyle = 'rgb(232,206,150)'; ctx.fillRect(x0, y - 5 * k, L * (1 - burn), 10 * k); ctx.fillStyle = 'rgba(180,140,90,.6)'; ctx.fillRect(x0, y + 1 * k, L * (1 - burn), 3 * k);
    ctx.strokeStyle = 'rgb(30,24,24)'; ctx.lineWidth = 8 * k; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(x0 + L * (1 - burn), y); for (let j = 1; j <= 6; j++) ctx.lineTo(x0 + L * (1 - burn) + L * burn * j / 6, y + Math.sin(j * 1.7 + i) * 4 * k * j / 6); ctx.stroke(); ctx.fillStyle = 'rgb(20,16,16)'; ctx.beginPath(); ctx.ellipse(x0 + L + 4 * k, y + Math.sin(6 * 1.7 + i) * 4 * k, 12 * k, 9 * k, 0, 0, TAU); ctx.fill(); }
  /* la tapa: azul de A.G.U.A., la gota blanca y la lija */ const lx = -bw / 2 - 60 * k; ctx.fillStyle = 'rgba(0,0,0,.4)'; ctx.fillRect(lx + 14 * k, -bh / 2 - 10 * k + 18 * k, bw * .78, bh + 20 * k); ctx.fillStyle = 'rgb(30,52,92)'; ctx.fillRect(lx, -bh / 2 - 10 * k, bw * .78, bh + 20 * k);
  ctx.fillStyle = 'rgb(120,90,70)'; ctx.fillRect(lx, -bh / 2 - 10 * k, bw * .78, 18 * k); ctx.fillRect(lx, bh / 2 - 8 * k, bw * .78, 18 * k); for (let i = 0; i < 90; i++) { ctx.fillStyle = `rgba(${hsh(i, 9) < .5 ? '60,40,30' : '170,140,110'},.7)`; ctx.fillRect(lx + hsh(i, 10) * bw * .78, (hsh(i, 12) < .5 ? -bh / 2 - 8 * k : bh / 2 - 6 * k) + hsh(i, 11) * 12 * k, 2 * k, 2 * k); }
  for (let i = 0; i < 7; i++) { ctx.strokeStyle = 'rgba(20,12,10,.8)'; ctx.lineWidth = 3 * k; const xx = lx + 30 * k + hsh(i, 13) * bw * .65; ctx.beginPath(); ctx.moveTo(xx, -bh / 2 - 6 * k); ctx.lineTo(xx + 24 * k, -bh / 2 + 4 * k); ctx.stroke(); }
  const cx = lx + bw * .39, cy = -18 * k, R = 52 * k; ctx.fillStyle = 'rgb(240,240,232)'; ctx.beginPath(); ctx.moveTo(cx, cy - R * 1.25); ctx.bezierCurveTo(cx + R * .45, cy - R * .45, cx + R * .95, cy, cx + R * .95, cy + R * .42); ctx.arc(cx, cy + R * .42, R * .95, 0, PI); ctx.bezierCurveTo(cx - R * .95, cy, cx - R * .45, cy - R * .45, cx, cy - R * 1.25); ctx.closePath(); ctx.fill();
  ctx.fillStyle = 'rgb(240,240,232)'; ctx.font = `${44 * k}px "Bebas Neue", sans-serif`; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText('A.G.U.A.', cx, cy + R * 1.9); ctx.font = `${15 * k}px "Space Mono", monospace`; ctx.fillText('CERILLAS DE SEGURIDAD · 8', cx, cy + R * 2.55);
  ctx.restore(); T0(); }
/* la orden mecanografiada, con el sello de la gota quemada (o.u 0…1 lo que ya se lee) */
function ordenOC(t, a, o = {}) { if (a < .01) return; const k = insK(), w = 700 * k, h = 820 * k, u = clamp(o.u ?? 1); ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = a; ctx.fillStyle = 'rgb(20,40,42)'; ctx.fillRect(0, 0, W, H); ctx.translate(W / 2, H / 2 + 40 * k); ctx.rotate(.025);
  ctx.fillStyle = 'rgba(0,0,0,.4)'; ctx.fillRect(-w / 2 + 14 * k, -h / 2 + 18 * k, w, h); ctx.fillStyle = 'rgb(234,228,210)'; ctx.fillRect(-w / 2, -h / 2, w, h); for (let i = 0; i < 6; i++) { const x = (hsh(i, 21) - .5) * w * .8, y = (hsh(i, 22) - .5) * h * .8, r = (60 + hsh(i, 23) * 120) * k, g = ctx.createRadialGradient(x, y, 0, x, y, r); g.addColorStop(0, 'rgba(170,150,110,.22)'); g.addColorStop(1, 'rgba(170,150,110,0)'); ctx.fillStyle = g; ctx.fillRect(x - r, y - r, 2 * r, 2 * r); }
  ctx.strokeStyle = 'rgba(120,110,90,.35)'; ctx.lineWidth = 2 * k; ctx.beginPath(); ctx.moveTo(-w / 2, -h * .12); ctx.lineTo(w / 2, -h * .1); ctx.stroke();
  const lines = [['A.G.U.A. · ORDEN SELLADA', 20, .5], ['VILLANO N.º 8', 58, 1], ['', 20, 0], ['Para el día en que', 30, 1], ['el pato no falle.', 30, 1], ['', 20, 0], ['Que arda el cuartel', 30, 1], ['con el pato dentro.', 30, 1]], tot = lines.reduce((s_, L) => s_ + L[0].length, 0); let shown = Math.floor(tot * u), y = -h / 2 + 110 * k;
  ctx.textAlign = 'left'; ctx.textBaseline = 'middle';
  for (const [txt, sz, b] of lines) { y += sz * k * .8; const nn = Math.max(0, Math.min(txt.length, shown)); shown -= txt.length; ctx.font = `${b > .9 && sz > 40 ? 700 : 400} ${sz * k}px "Space Mono", monospace`; const x0 = -w / 2 + 70 * k; let xx = x0;
    for (let i = 0; i < nn; i++) { const ch = txt[i]; ctx.fillStyle = `rgba(30,28,34,${.72 + hsh(i, y) * .28})`; ctx.fillText(ch, xx + (hsh(i, 3) - .5) * 1.2 * k, y + (hsh(i, 4) - .5) * 1.4 * k); xx += ctx.measureText(ch).width; } y += sz * k * .85; }
  /* el sello: la gota de A.G.U.A., quemada en el papel */ if (u > .98) { const cx = w * .22, cy = h * .3, R = 64 * k; const g = ctx.createRadialGradient(cx, cy + R * .2, 0, cx, cy + R * .2, R * 2.4); g.addColorStop(0, 'rgba(40,24,16,.6)'); g.addColorStop(.6, 'rgba(90,60,30,.25)'); g.addColorStop(1, 'rgba(90,60,30,0)'); ctx.fillStyle = g; ctx.fillRect(cx - R * 2.6, cy - R * 2.4, R * 5.2, R * 5.2);
    ctx.fillStyle = 'rgb(20,14,12)'; ctx.beginPath(); ctx.moveTo(cx, cy - R * 1.25); ctx.bezierCurveTo(cx + R * .45, cy - R * .45, cx + R * .95, cy, cx + R * .95, cy + R * .42); ctx.arc(cx, cy + R * .42, R * .95, 0, PI); ctx.bezierCurveTo(cx - R * .95, cy, cx - R * .45, cy - R * .45, cx, cy - R * 1.25); ctx.closePath(); ctx.fill(); ctx.strokeStyle = 'rgba(120,60,20,.8)'; ctx.lineWidth = 3 * k; ctx.stroke(); }
  ctx.restore(); T0(); }
/* ===================================================================== EL HUD DEL JEFE (pantalla) ===================================================================== */
function termometroHudOC(t, grados, o = {}) { const a = o.a ?? 1; if (a < .01) return; const k = insK(), px = Math.max(3, Math.round(H / 240)), g = clamp(grados, 0, 1200), sh = o.tiembla ?? 0, dx = (hsh(Math.floor(t * 30), 1) - .5) * sh * 10 * k, dy = (hsh(Math.floor(t * 30), 2) - .5) * sh * 6 * k;
  ctx.save(); ctx.setTransform(1, 0, 0, 1, Math.round(dx), Math.round(dy)); ctx.globalAlpha = a; const x0 = W * .3, w = W * .34, y0 = H * .075, h = 20 * k, hot = g > 900;
  const nm = 'EL OCTAVO', nw = nm.length * 6 * px; pxText(ctx, nm, W / 2 - nw / 2 + px, y0 - 14 * px + px, px, '#000'); pxText(ctx, nm, W / 2 - nw / 2, y0 - 14 * px, px, '#ffd84a');
  /* el bulbo y el tubo */ ctx.fillStyle = '#000'; ctx.beginPath(); ctx.arc(x0 - h * .5, y0 + h / 2, h * 1.05, 0, TAU); ctx.fill(); ctx.fillRect(x0 - 4 * k, y0 - 4 * k, w + 8 * k, h + 8 * k);
  ctx.fillStyle = 'rgb(40,20,24)'; ctx.fillRect(x0, y0, w, h); ctx.fillStyle = 'rgba(200,40,30,.25)'; ctx.fillRect(x0 + w * .75, y0, w * .25, h);
  const gr = ctx.createLinearGradient(x0, 0, x0 + w, 0); gr.addColorStop(0, 'rgb(255,214,80)'); gr.addColorStop(.5, 'rgb(255,140,40)'); gr.addColorStop(1, 'rgb(220,30,24)'); ctx.fillStyle = gr; ctx.fillRect(x0, y0 + h * .18, w * g / 1200, h * .64);
  ctx.fillStyle = hot ? 'rgb(230,40,30)' : 'rgb(255,150,40)'; ctx.beginPath(); ctx.arc(x0 - h * .5, y0 + h / 2, h * .8, 0, TAU); ctx.fill(); ctx.fillStyle = 'rgba(255,255,255,.5)'; ctx.fillRect(x0 - h * .8, y0 + h * .1, h * .3, h * .3); ctx.fillRect(x0, y0 + h * .12, w * g / 1200, Math.max(1, h * .12));
  for (let i = 1; i < 12; i++) { ctx.fillStyle = i % 3 ? 'rgba(0,0,0,.35)' : 'rgba(0,0,0,.7)'; ctx.fillRect(x0 + w * i / 12, y0, Math.max(1, 2 * k), i % 3 ? h * .4 : h); }
  /* el número grande, con su grado */ const s = String(Math.round(g)), p2 = Math.max(4, Math.round(H / 110)), col = hot ? '#ff4a3a' : '#ffd84a', xn = x0 + w + 26 * k, yn = y0 + h / 2 - 5.5 * p2;
  pxText(ctx, s, xn + p2, yn + p2, p2, '#000'); pxText(ctx, s, xn, yn, p2, col, { shake: sh > .05 ? Math.floor(t * 20) : 0 }); const xd = xn + s.length * 6 * p2 + p2;
  for (const [ox, c] of [[p2, '#000'], [0, col]]) { ctx.fillStyle = c; ctx.fillRect(xd + ox, yn + ox, p2 * 3, p2); ctx.fillRect(xd + ox, yn + ox + 2 * p2, p2 * 3, p2); ctx.fillRect(xd + ox, yn + ox, p2, p2 * 3); ctx.fillRect(xd + ox + 2 * p2, yn + ox, p2, p2 * 3); } pxText(ctx, 'C', xd + 4 * p2 + p2, yn + p2, p2, '#000'); pxText(ctx, 'C', xd + 4 * p2, yn, p2, col);
  ctx.restore(); T0(); }
/* las bandas rojas «¡CUIDADO! JEFE» (2 s desde t0) */
function cuidadoJefeOC(t, t0) { const a = t - t0; if (a < 0 || a > 2) return; const al = clamp(Math.min(a, 2 - a) / .2), on = Math.floor(t * 4) % 2 === 0; ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); const h = H * .1;
  for (const [y, dir] of [[H * .16, 1], [H * .74, -1]]) { ctx.fillStyle = `rgba(200,20,20,${.78 * al})`; ctx.fillRect(0, y, W, h); ctx.fillStyle = `rgba(255,210,80,${.8 * al})`; ctx.fillRect(0, y, W, Math.max(2, h * .05)); ctx.fillRect(0, y + h * .95, W, Math.max(2, h * .05));
    const px = Math.round(H / 160), s = '¡CUIDADO!  JEFE  ', w = s.length * 6 * px, off = ((t * 300 * dir) % w + w) % w; ctx.globalAlpha = al; for (let x = -off; x < W; x += w) pxText(ctx, s, x, y + h / 2 - 5.5 * px, px, on ? '#ffffff' : '#ffd84a'); ctx.globalAlpha = 1; }
  ctx.restore(); T0(); }
LOAD_MO.push(['Encendiendo la Nochebuena…', () => { lenguasPaintOC(); fuegoTexPaintOC(); arbolPaintOC(); }]);
