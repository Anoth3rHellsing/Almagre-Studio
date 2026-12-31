/* =====================================================================
   SKI · CAPÍTULO 8 «LA FACTURA» · LA UTILERÍA, LOS PAPELES Y LOS INSERTOS · agente K8 · prefijo pap / PAP_
   La misma mano que los papeles de los capítulos 4 y 5 (rep4InsertoSK, hueInsertoSK): píxel 1:1 en un lienzo, letra FONT5, todo en caché y
   función de t. Nada se pinta en la carga de otro capítulo (este archivo solo va en cap8/src; aun así, la carga mira typeof SKCOT).
   Los «altos» van en cm HACIA ARRIBA (y del motor = −alto), como en skiSK / hueUtilSK / almXxxSK.

   0 · CÓMO SE PONE CUALQUIER PAPEL
     papInsertoSK(que, o) → el lienzo (px de papel 1:1, en caché) · papInsertoPintaSK(que, o) en pantalla · papInsertoMundoSK(put_, que, x, y, z, o)
       en el mundo (de pie, de cara a la cámara) · papInsertoPlanoSK(put_, que, x, y, z, o) TUMBADO en una superficie horizontal (el mostrador).
       En pantalla: o.x, o.y (fracciones del cuadro; .5, .5), o.esc (px de pantalla de 720 por px de papel; 3), o.rot, o.a, o.ancho (−1…1: de
       canto, para girarlo), o.sombra (false), o.que { las opciones del papel }.
       En el mundo: o.cm (cm por px de papel; .25), o.ancla ('centro' | 'pie': el borde de abajo en (x, y, z)), o.rot, o.a, o.ancho, o.zs.
       Tumbado: o.cm, o.rot (giro en el plano, rad), o.zs. (x, y, z) es el centro del papel; y = alto de la superficie.
     que y medidas (px): 'vuelvo' 200 × 136 · 'etiqueta' 150 × 72 · 'moneda' 120 × 120 · 'contrato8' 300 × 216 · 'pedido' 220 × 176 ·
       'acta8' 220 × 176 · 'decimo' 192 × 130 · 'oreja' 120 × 190 · 'facturaDorso' 400 × 300 (ver cada ficha).
   1 · EL MOSTRADOR: papTimbreSK (y su ¡ding!) · el cartel «Vuelvo en un momento.» ('vuelvo') · papLapizSK · papManguitosSK
   2 · LA FACTURA: el rollo (papRolloSK), rodando y desenrollándose por el pasillo (papFacturaRuedaSK), de alfombra (papFacturaAlfombraSK),
       el inserto que se lee (papFacturaPintaSK), la hoja en alto que gira hacia SKI (papFacturaHojaSK) y su reverso ('facturaDorso'); PAGADO
   3 · LAS ETIQUETAS DE LOS FRASCOS, por delante y por detrás (papEtiquetaPintaSK, papEtiquetaMundoSK) y los mundos (papMundoSK)
   4 · LAS MONEDAS DE HVÍTMARK (papMonedasSK, 'moneda') y EL ÁBACO DE FRASCOS (papAbacoSK)
   5 · LOS PAPELES DE LA VENTANILLA: el impreso del pedido ('pedido'), los dos contratos ('contrato8'), el acta de Pliego ('acta8'),
       la etiqueta del décimo sitio ('decimo')
   6 · EL FRASCO DE LA OREJA (papFrascoOrejaSK y el inserto 'oreja')
   7 · LA GRIETA del bocadillo de piedra de Grímr (se engancha sola al bocadillo: papGrietaSK)
   8 · LOS TIEMPOS DE SERIE (papTiemposSK): lo que vale cada opción en cada instante según las marcas, para no repetir cuentas en las escenas.
   Hoja: cap8/pruebas/papeles.js → out/hoja_papeles.png (y hoja_papeles2.png: los insertos grandes).
   ===================================================================== */
const PAP_SK = { ins: new Map(), spr: new Map(), gl: new Map(), f5: null, gar: null, tex: {}, gancho: false };
const PAP_ETER_SK = { negro: '#18102a', medio: '#2c1f4e', morado: '#5e3ea6', brillo: '#b6a6ff' };
const PAP_TINTA_SK = { rec: '#3a1f3c', recF: '#7a5a78', pliego: '#1c2a6a', pliegoF: '#5a64a8', lapiz: '#56545e', vieja: '#4a3628', roja: '#b8302e', rojaO: '#7c1c26' };
const papClSK = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v));
const papSegSK = (t, a, b) => papClSK((t - a) / Math.max(1e-6, b - a));
const papSuSK = u => { u = papClSK(u); return u * u * (3 - 2 * u); };
const papQSK = (v, n) => Math.round(papClSK(v) * n) / n;
/* una caché con tope (las que dependen de un estado que avanza: se va el más viejo) */
function papCacheSK(M, key, fn, max = 140) { let c = M.get(key); if (c) return c; c = fn(); if (M.size >= max) M.delete(M.keys().next().value); M.set(key, c); return c; }
function papLzSK(w, h) { const c = mk(w, h), g = c.getContext('2d'); g.imageSmoothingEnabled = false; return [c, g]; }
const papRSK = (g, x, y, w, h, col) => { g.fillStyle = col; g.fillRect(Math.round(x), Math.round(y), Math.max(1, Math.round(w)), Math.max(1, Math.round(h))); };

/* ---------- LA LETRA DE MANO: FONT5 con inclinación, temblor de renglón y escritura progresiva (o.n letras, decimal: la última a medias) ---------- */
function papGlifoSK(ch) { let P = PAP_SK.gl.get(ch); if (P) return P;
  if (!PAP_SK.f5) { const c = FONT5.c; PAP_SK.f5 = { d: c.getContext('2d').getImageData(0, 0, c.width, c.height).data, w: c.width }; }
  const F = PAP_SK.f5, n = FONT5.idx[ch] ?? FONT5.idx[ch.toLowerCase()] ?? FONT5.idx['?']; P = [];
  for (let cx = 0; cx < 5; cx++) for (let cy = 0; cy < 11; cy++) if (F.d[(cy * F.w + n * 6 + cx) * 4 + 3] > 0) P.push([cx, cy]);
  PAP_SK.gl.set(ch, P); return P; }
/* escribe s en g desde (x, y) (y = la fila de arriba de la letra; el renglón queda en y + 8p).
   o: p (px por píxel de letra; 1) · col · incl (px por fila hacia la derecha arriba: letra tumbada; .2) · temb (baile del renglón; .6) · sem ·
      avance (6) · n (letras escritas) · fresco (color de la última, húmeda) · grueso (1: engorda) · a (alfa)
   → la punta [x, y] (donde va la pluma) o null */
function papManoSK(g, s, x, y, o = {}) {
  const p = o.p ?? 1, incl = o.incl ?? .2, temb = o.temb ?? .6, sem = o.sem ?? 0, adv = o.avance ?? 6, n = o.n ?? s.length; let tip = null;
  if (o.a !== undefined) g.globalAlpha = o.a;
  for (let i = 0; i < s.length && i < Math.ceil(n); i++) { const ch = s[i]; if (ch === ' ') continue;
    const P = papGlifoSK(ch), N = Math.ceil(P.length * Math.min(1, n - i)), by = Math.round((hsh(i, 7 + sem) - .5) * 2 * temb + Math.sin(i * .9 + sem) * temb * .6), bx = Math.round((hsh(i, 9 + sem) - .5) * temb);
    g.fillStyle = o.fresco && i >= n - 1 ? o.fresco : o.col || PAP_TINTA_SK.rec;
    for (let k = 0; k < N; k++) { const [px, py] = P[k], X = x + (i * adv + px + bx) * p + Math.round((10 - py) * incl * p), Y = y + (py + by) * p; g.fillRect(X, Y, p + (o.grueso ? 1 : 0), p); tip = [X, Y]; } }
  if (o.a !== undefined) g.globalAlpha = 1; return tip; }
const papAnchoSK = (s, p = 1, adv = 6) => s.length * adv * p - p;
/* letra de imprenta (FONT5 recta), centrada o no */
const papImpSK = (g, s, x, y, p, col) => pxText(g, s, Math.round(x), Math.round(y), p, col);
const papImpCSK = (g, s, cx, y, p, col) => pxText(g, s, Math.round(cx - papAnchoSK(s, p) / 2), Math.round(y), p, col);

/* ---------- EL GARABATO del reverso de las etiquetas: trazos de letra de mano con forma de palabra que NO FORMAN LETRAS.
   Siempre el mismo (una sola semilla), para que se reconozca de un frasco a otro. Se construye una vez como polilíneas en una caja
   de 0…1 (x) por −.5….5 (y; el renglón en 0): una inicial alta, ocho trazos de distinto tipo (arco, lazo alto, lazo bajo, onda, pico),
   una cola y dos tildes sueltas. ---------- */
function papGarabatoPtsSK() { if (PAP_SK.gar) return PAP_SK.gar; const S = 53, L = [], P = [], h = hsh;
  const add = (x, y) => P.push([x, y]);
  /* la inicial: sube alta, baja con un lazo abierto y arranca hacia la derecha */
  for (let k = 0; k <= 14; k++) { const u = k / 14; add(.01 + u * .05 + Math.sin(u * 5.2) * .025, .08 - Math.sin(u * Math.PI) * .52 + u * .1); }
  for (let k = 0; k <= 10; k++) { const u = k / 10; add(.07 + u * .06 - Math.sin(u * 6.28) * .035, .18 - (1 - Math.cos(u * 6.28)) * .09 - u * .16); }
  let x = .13, prev = -1; const tipos = ['arco', 'altoL', 'onda', 'bajoL', 'pico', 'arco', 'altoL', 'onda'];
  for (let e = 0; e < 8; e++) { let tp = tipos[(e * 3 + Math.floor(h(e, S) * 5)) % tipos.length]; if (tp === prev) tp = tp === 'onda' ? 'pico' : 'onda'; prev = tp;
    const w = .07 + h(e, S + 1) * .05, n = 12;
    for (let k = 1; k <= n; k++) { const u = k / n; let X = x + w * u, Y = 0;
      if (tp === 'arco') Y = -Math.pow(Math.sin(u * Math.PI), .8) * (.13 + h(e, S + 2) * .07);
      else if (tp === 'altoL') { X = x + w * u - Math.sin(u * 6.28) * w * .32; Y = -(1 - Math.cos(u * 6.28)) * (.17 + h(e, S + 3) * .07); }
      else if (tp === 'bajoL') { X = x + w * u - Math.sin(u * 6.28) * w * .28; Y = (1 - Math.cos(u * 6.28)) * (.13 + h(e, S + 4) * .05); }
      else if (tp === 'onda') Y = -Math.abs(Math.sin(u * 9.4)) * .08 - .02;
      else Y = u < .45 ? -u / .45 * .22 : u < .62 ? -.22 + (u - .45) / .17 * .24 : .02 - (u - .62) / .38 * .1;
      add(X, Y + Math.sin(X * 31) * .012); }
    x += w; }
  /* la cola, que se escapa hacia arriba */
  for (let k = 1; k <= 8; k++) { const u = k / 8; add(x + u * .09, -u * u * .2 + Math.sin(u * 4) * .02); }
  L.push(P);
  /* dos tildes sueltas, encima (como las de las íes y las tes, pero no encima de nada que se lea) */
  L.push([[.31, -.3], [.36, -.33]]); L.push([[.66, -.27], [.7, -.29], [.73, -.27]]);
  return (PAP_SK.gar = L); }
/* lo pinta en la caja (x, y, w, h) de g: o.col, o.gr (grosor en px; 1), o.u (0…1: lo trazado), o.sem (el temblor de cada copia: la forma es la
   misma, solo cambia un pelo), o.espejo (true: visto por detrás del papel), o.a */
function papGarabatoSK(g, x, y, w, h, o = {}) { const L = papGarabatoPtsSK(), gr = o.gr ?? 1, u = o.u ?? 1, sem = o.sem ?? 0, tot = L.reduce((s, P) => s + P.length, 0); let hechos = 0;
  g.fillStyle = o.col || PAP_TINTA_SK.vieja; if (o.a !== undefined) g.globalAlpha = o.a;
  for (const P of L) for (let i = 1; i < P.length; i++) { if (hechos++ > u * tot) break; const [ax, ay] = P[i - 1], [bx, by] = P[i], j = (hsh(i, sem) - .5) * .006;
    const X0 = x + (o.espejo ? 1 - ax : ax) * w, Y0 = y + (.5 + ay + j) * h, X1 = x + (o.espejo ? 1 - bx : bx) * w, Y1 = y + (.5 + by + j) * h, n = Math.max(1, Math.ceil(Math.hypot(X1 - X0, Y1 - Y0)));
    for (let s = 0; s <= n; s++) g.fillRect(Math.round(X0 + (X1 - X0) * s / n), Math.round(Y0 + (Y1 - Y0) * s / n), gr, gr + (i % 5 === 0 ? 1 : 0)); }
  if (o.a !== undefined) g.globalAlpha = 1; }
/* el pulgar de SKI, de éter, pisando un papel (visto desde arriba: la yema, el borde morado y un brillo). En px de papel, centro (cx, cy), r */
function papPulgarDibSK(g, cx, cy, r, o = {}) { const rx = r, ry = r * .72, ang = o.ang ?? -.5, ca = Math.cos(ang), sa = Math.sin(ang), E = PAP_ETER_SK, lg = o.largo ?? 2.2, M = Math.ceil(r * (lg + 1));
  for (let yy = -M; yy <= M; yy++) for (let xx = -M; xx <= M; xx++) {
    const u = xx * ca + yy * sa, v = -xx * sa + yy * ca; let d = u < 0 ? Math.hypot(u / rx, v / ry) : Math.abs(v / ry) + (u > rx * lg ? 9 : 0); if (d > 1) continue;
    let col = E.negro; if (d > .82) col = (v < 0 ? E.morado : E.medio); else if (u < -rx * .3 && v < -ry * .2 && d > .45 && d < .62) col = E.brillo; else if (hsh(xx + 40, yy + 9) < .05) col = E.medio;
    g.fillStyle = col; g.fillRect(Math.round(cx + xx), Math.round(cy + yy), 1, 1); } }
/* polvo de siglos encima de un papel: motas, manchas grises y el canto de arriba cargado (a 0…1; sem) */
function papPolvoDibSK(g, x, y, w, h, a = 1, sem = 0) { if (a <= 0) return;
  g.globalAlpha = .55 * a; for (let k = 0; k < w * h / 6; k++) { const X = x + Math.floor(hsh(k, 61 + sem) * w), Y = y + Math.floor(Math.pow(hsh(k, 62 + sem), 1.4) * h); g.fillStyle = hsh(k, 63) < .5 ? '#bdb6ae' : '#9c968e'; g.fillRect(X, Y, 1 + (hsh(k, 64) < .2 ? 1 : 0), 1); }
  g.globalAlpha = .3 * a; for (let k = 0; k < 7; k++) { const cx = x + hsh(k, 65 + sem) * w, cy = y + hsh(k, 66 + sem) * h * .8, rr = 4 + hsh(k, 67 + sem) * 10; g.fillStyle = '#c4beb6'; for (let yy = -rr; yy <= rr; yy++) { const hw = Math.round(Math.sqrt(Math.max(0, rr * rr - yy * yy)) * 1.6); g.fillRect(Math.round(cx - hw), Math.round(cy + yy * .6), hw * 2, 1); } }
  g.globalAlpha = .6 * a; for (let X = x; X < x + w; X++) { const hh = 1 + Math.floor(hsh(X, 68 + sem) * 3); g.fillStyle = '#cfc8c0'; g.fillRect(X, y, 1, hh); } g.globalAlpha = 1; }

/* ---------- 0 · LOS MODOS DE PONERLO ---------- */
/* en pantalla, centrado en (o.x, o.y) del cuadro, a o.esc px de 720 por px; o.ancho: de canto (el girar de un papel) */
function papPantallaSK(c, o = {}) { if ((o.a ?? 1) <= 0) return; const e = Math.max(1, Math.round((o.esc ?? 3) * H / 720)), an = o.ancho ?? 1;
  ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.imageSmoothingEnabled = false; ctx.globalAlpha = o.a ?? 1; ctx.translate(Math.round(W * (o.x ?? .5)), Math.round(H * (o.y ?? .5))); if (o.rot) ctx.rotate(o.rot); if (an !== 1) ctx.scale(Math.max(.03, Math.abs(an)), 1);
  if (o.sombra !== false) { ctx.globalAlpha = (o.a ?? 1) * .35; ctx.drawImage(papSiluetaSK(c), -Math.round(c.width * e / 2) + 3 * e, -Math.round(c.height * e / 2) + 3 * e, c.width * e, c.height * e); ctx.globalAlpha = o.a ?? 1; }
  ctx.drawImage(c, -Math.round(c.width * e / 2), -Math.round(c.height * e / 2), c.width * e, c.height * e); ctx.restore(); T0(); }
/* la silueta oscura de un lienzo (su sombra en pantalla: sigue la forma del papel, no su caja), en caché por lienzo */
function papSiluetaSK(c) { const M = PAP_SK.sil || (PAP_SK.sil = new WeakMap()); let s = M.get(c); if (s) return s; const [k, g] = papLzSK(c.width, c.height); g.drawImage(c, 0, 0); g.globalCompositeOperation = 'source-in'; g.fillStyle = 'rgb(6,8,22)'; g.fillRect(0, 0, c.width, c.height); M.set(c, k); return k; }
/* la escala en pantalla de un lienzo de cm cm por px a profundidad z: entera si llega a 1 px; si no, fraccionaria y suavizada (de lejos) */
function papEscSK(cm, z, k = 1) { const s = cm * k * PS(z) * U; return s >= 1 ? [Math.round(s), false] : [Math.max(.05, s), true]; }
/* en el mundo, de pie y de cara a la cámara: (x, y = alto, z) es el centro (o.ancla 'centro') o el borde de abajo (o.ancla 'pie') */
function papEnMundoSK(put_, c, x, y, z, o = {}) { put_(o.zs ?? z, () => { if (z - CAM.z < 12) return; const [e, suave] = papEscSK(o.cm ?? .25, z, o.k), p = toPx(PJ(x, -y, z)), an = o.ancho ?? 1, w = c.width * e, h = c.height * e;
  ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.imageSmoothingEnabled = suave; ctx.globalAlpha = o.a ?? 1; ctx.translate(Math.round(p[0]), Math.round(p[1])); if (o.rot) ctx.rotate(o.rot); if (an !== 1) ctx.scale(Math.max(.03, Math.abs(an)), 1);
  ctx.drawImage(c, -Math.round(w / 2), o.ancla === 'pie' ? -Math.round(h) : -Math.round(h / 2), w, h); ctx.restore(); T0(); }); }
/* tumbado en un plano horizontal de alto y (el mostrador, el suelo): centro (x, z), giro o.rot en el plano; lo de arriba del papel mira al fondo */
function papPlanoSK(put_, c, x, y, z, o = {}) { const cm = o.cm ?? .25, w = c.width * cm, d = c.height * cm, r = o.rot || 0, ca = Math.cos(r), sa = Math.sin(r);
  const P = (u, v) => [x + u * ca - v * sa, -y, z + u * sa + v * ca];
  put_(o.zs ?? z, () => { const A = P(-w / 2, d / 2), B = P(w / 2, d / 2), C = P(-w / 2, -d / 2), D = P(w / 2, -d / 2); if (Math.min(A[2], B[2], C[2], D[2]) - CAM.z < 12) return;
    const a = PJ(...A), b = PJ(...B), cc = PJ(...C), dd = PJ(...D); ctx.save(); ctx.imageSmoothingEnabled = false; ctx.globalAlpha = o.a ?? 1;
    if (o.sombra !== false) { ctx.fillStyle = 'rgba(10,8,20,.28)'; ctx.beginPath(); ctx.moveTo(a[0] + 1, a[1] + 1.5); ctx.lineTo(b[0] + 1, b[1] + 1.5); ctx.lineTo(dd[0] + 1, dd[1] + 1.5); ctx.lineTo(cc[0] + 1, cc[1] + 1.5); ctx.fill(); }
    ctx.beginPath(); ctx.moveTo(...a); ctx.lineTo(...b); ctx.lineTo(...dd); ctx.lineTo(...cc); ctx.closePath(); ctx.clip();
    /* dos medias: así el trapecio de la perspectiva se cubre sin dientes (cada mitad es casi un paralelogramo) */
    const M0 = PJ(...P(-w / 2, 0)), M1 = PJ(...P(w / 2, 0));
    ctx.save(); ctx.transform((b[0] - a[0]) / c.width, (b[1] - a[1]) / c.width, (M0[0] - a[0]) / (c.height / 2), (M0[1] - a[1]) / (c.height / 2), a[0], a[1]); ctx.drawImage(c, 0, 0, c.width, c.height / 2 + .6, 0, 0, c.width, c.height / 2 + .6); ctx.restore();
    ctx.save(); ctx.transform((M1[0] - M0[0]) / c.width, (M1[1] - M0[1]) / c.width, (cc[0] - M0[0]) / (c.height / 2), (cc[1] - M0[1]) / (c.height / 2), M0[0], M0[1]); ctx.drawImage(c, 0, c.height / 2, c.width, c.height / 2, 0, 0, c.width, c.height / 2); ctx.restore();
    ctx.restore(); }); }
/* una sombra de contacto cuadrada (la de la serie) bajo lo que se apoya: centro (x, alto, z), ancho en cm */
function papSombraSK(put_, x, y, z, ancho, o = {}) { put_((o.zs ?? z) + .2, () => { if (z - CAM.z < 12) return; const a = toPx(PJ(x - ancho / 2, -y, z)), b = toPx(PJ(x + ancho / 2, -y, z)), hh = Math.max(1, Math.round((b[0] - a[0]) * .09));
  ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.fillStyle = `rgba(${o.col || '12,8,20'},${o.a ?? .32})`; ctx.fillRect(Math.round(a[0]), Math.round(a[1] - hh / 2), Math.round(b[0] - a[0]), hh); ctx.restore(); T0(); }); }
/* un sprite de utilería (lienzo con c.pie = [px, px] del punto de apoyo y c.cm) apoyado en (x, alto, z) */
function papSprPonSK(put_, c, x, y, z, o = {}) { put_(o.zs ?? z, () => { if (z - CAM.z < 12) return; const [e, suave] = papEscSK(c.cm, z, o.k), p = toPx(PJ(x, -y, z)), dir = o.dir === -1 ? -1 : 1;
  ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.imageSmoothingEnabled = suave; ctx.globalAlpha = o.a ?? 1; ctx.translate(Math.round(p[0]), Math.round(p[1])); if (o.rot) ctx.rotate(o.rot); ctx.scale(dir, 1);
  ctx.drawImage(c, -Math.round(c.pie[0] * e), -Math.round(c.pie[1] * e), c.width * e, c.height * e); ctx.restore(); T0(); });
  if (o.sombra !== false) papSombraSK(put_, x, y, z, (c.ancho ?? c.width * c.cm) * (o.k ?? 1), { zs: o.zs ?? z }); }

/* =====================================================================
   3 · LOS MUNDOS DE LA TEMPORADA (el color de la luz de cada frasco y el dibujito de su etiqueta). papMundoSK(cap | nombre) →
     { nombre, col [r, g, b] (la luz), col2 (el segundo tono), em (el dibujito: 'copo', 'seta', 'cactus', 'ola', 'lampara', 'flor', 'martillo') }
     1 Hvítmark: azul de hielo · 2 Las setas: verde y violeta · 3 Las dunas: ámbar · 4 Bajamar: turquesa · 5 Este almacén: cálido de lámpara ·
     6 La Casa: rosa de papel pintado · 7 La Fragua: rojo de fuego. El frasco 11 (la oreja) es de este almacén (cap 8 → el 5).
   ===================================================================== */
const PAP_MUNDOS_SK = { 1: ['Hvítmark', [150, 206, 255], [226, 244, 255], 'copo'], 2: ['Las setas', [120, 220, 130], [176, 110, 230], 'seta'], 3: ['Las dunas', [255, 178, 70], [255, 214, 140], 'cactus'],
  4: ['Bajamar', [70, 220, 210], [160, 246, 236], 'ola'], 5: ['Este almacén', [255, 196, 120], [255, 230, 180], 'lampara'], 6: ['La Casa', [250, 150, 186], [255, 214, 226], 'flor'], 7: ['La Fragua', [255, 90, 46], [255, 170, 80], 'martillo'] };
function papMundoSK(q) { let k = q; if (typeof q === 'string') k = +Object.keys(PAP_MUNDOS_SK).find(n => PAP_MUNDOS_SK[n][0] === q) || 5; if (k === 8) k = 5; const M = PAP_MUNDOS_SK[k] || PAP_MUNDOS_SK[5]; return { cap: k, nombre: M[0], col: M[1], col2: M[2], em: M[3] }; }
/* la línea n (1…11) de la temporada: las diez de facturaSK() y la oreja */
function papLineaSK(n) { const F = typeof facturaSK === 'function' ? facturaSK() : []; if (n >= 1 && n <= F.length) return F[n - 1]; return { n: 11, pieza: 'Oreja izquierda', texto: 'Oreja izquierda', etiqueta: 'Oreja izq.', mundo: 'Este almacén', cap: 8 }; }
const papCssSK = (c, a) => a === undefined ? `rgb(${c[0] | 0},${c[1] | 0},${c[2] | 0})` : `rgba(${c[0] | 0},${c[1] | 0},${c[2] | 0},${a})`;
/* el dibujito de cada mundo, de 14 × 14 px, en dos tintas (col: la del mundo, osc: la del trazo) */
function papEmblemaDibSK(g, em, x, y, col, osc) { const P = (xx, yy, c = osc) => { g.fillStyle = c; g.fillRect(x + xx, y + yy, 1, 1); }, L = (a, b, c, d, cc = osc) => { const n = Math.max(Math.abs(c - a), Math.abs(d - b), 1); for (let s = 0; s <= n; s++) P(Math.round(a + (c - a) * s / n), Math.round(b + (d - b) * s / n), cc); };
  const C = papCssSK(col);
  if (em === 'copo') { L(7, 1, 7, 13); L(1, 4, 13, 10); L(1, 10, 13, 4); for (const [a, b] of [[7, 1], [7, 13], [1, 4], [13, 10], [1, 10], [13, 4]]) { P(a, b, C); } P(6, 2, C); P(8, 2, C); P(6, 12, C); P(8, 12, C); P(7, 7, C); }
  else if (em === 'seta') { for (let yy = 0; yy < 6; yy++) { const hw = [3, 5, 6, 6, 6, 5][yy]; for (let xx = -hw; xx <= hw; xx++) P(7 + xx, 2 + yy, yy === 5 || Math.abs(xx) === hw ? osc : C); } P(5, 4, '#fff'); P(9, 3, '#fff'); for (let yy = 8; yy < 13; yy++) { P(6, yy); P(8, yy); P(7, yy, '#e8e0d0'); } L(5, 13, 9, 13); }
  else if (em === 'cactus') { L(7, 2, 7, 13); L(6, 2, 6, 13); L(3, 6, 3, 9); L(3, 9, 6, 9); L(10, 4, 10, 7); L(10, 7, 7, 7); for (let yy = 3; yy < 13; yy += 2) P(8, yy, C); P(4, 7, C); P(11, 5, C); L(1, 13, 13, 13, C); }
  else if (em === 'ola') { for (let xx = 0; xx < 14; xx++) { const yy = 6 + Math.round(Math.sin(xx * .8) * 2); P(xx, yy); P(xx, yy + 1, C); const y2 = 10 + Math.round(Math.sin(xx * .8 + 2) * 1.5); P(xx, y2, C); } P(4, 2); P(5, 1); P(6, 2); }
  else if (em === 'lampara') { L(7, 0, 7, 3); for (let yy = 0; yy < 5; yy++) { const hw = 2 + yy; L(7 - hw, 4 + yy, 7 + hw, 4 + yy, yy === 4 ? osc : C); } for (let k = 0; k < 4; k++) P(5 + k, 11 + (k % 2), C); P(7, 10, '#fff8d0'); }
  else if (em === 'flor') { for (const [a, b] of [[7, 3], [4, 6], [10, 6], [5, 10], [9, 10]]) { for (let yy = -1; yy <= 1; yy++) for (let xx = -1; xx <= 1; xx++) if (xx * xx + yy * yy < 2) P(a + xx, b + yy, C); P(a, b, osc); } P(7, 7, '#f6d040'); }
  else { L(2, 12, 9, 5); L(3, 12, 10, 5); for (let yy = 1; yy < 6; yy++) L(7, yy, 12, yy + 1, yy === 1 ? C : osc); P(1, 13, C); P(4, 13, C); P(12, 11, C); P(11, 13, C); } }

/* =====================================================================
   LOS INSERTOS (papInsertoSK): el papel de cada cosa, en px 1:1 y en caché por sus opciones (cuantízalas: cada estado nuevo pinta uno nuevo)
   ===================================================================== */
const PAP_INS_MED_SK = { vuelvo: [200, 136], etiqueta: [150, 72], moneda: [120, 120], contrato8: [300, 216], pedido: [220, 176], acta8: [220, 176], decimo: [192, 130], facturaDorso: [400, 300], oreja: [120, 190] };
const PAP_PAPEL_SK = { crema: '#f0e6c8', cremaS: '#d2c29c', cremaL: '#fbf4de', viejo: '#e2d2a2', viejoS: '#b89e68', lengua: '#f2dcc8', lenguaS: '#d4b0a0', lenguaO: '#c49c90' };
/* papel con grano (x, y, w, h), sus dos tonos y su canto de sombra */
function papPapelDibSK(g, x, y, w, h, base, som, luz, sem = 0, dens = 90) { papRSK(g, x, y, w, h, som); papRSK(g, x, y, w - 1, h - 1, base);
  for (let k = 0; k < w * h / dens; k++) papRSK(g, x + Math.floor(hsh(k, 71 + sem) * (w - 2)), y + Math.floor(hsh(k, 72 + sem) * (h - 2)), 1 + Math.floor(hsh(k, 73) * 2), 1, hsh(k, 74 + sem) < .5 ? som : luz); }
/* un sello de tinta: marco doble ladeado con su palabra (tinta, a 0…1: cuánto ha calado; en 0….25 todavía baja: más grande y claro) */
function papSelloDibSK(g, s, cx, cy, col, colO, a = 1, p = 2, ang = -.2) { if (a <= 0) return; const k = a < .25 ? 1 + (.25 - a) * 1.6 : 1, al = Math.min(1, a * 2.2);
  g.save(); g.globalAlpha = al * .92; g.translate(cx, cy); g.rotate(ang); g.scale(k, k); const ww = papAnchoSK(s, p) + 16, hh = 11 * p + 12;
  for (const [d, cc] of [[0, col], [3, colO]]) { g.fillStyle = cc; const th = d ? 1 : 2; g.fillRect(-ww / 2 + d, -hh / 2 + d, ww - 2 * d, th); g.fillRect(-ww / 2 + d, hh / 2 - d - th, ww - 2 * d, th); g.fillRect(-ww / 2 + d, -hh / 2 + d, th, hh - 2 * d); g.fillRect(ww / 2 - d - th, -hh / 2 + d, th, hh - 2 * d); }
  pxText(g, s, -papAnchoSK(s, p) / 2, -hh / 2 + 6 - p, p, col); g.globalCompositeOperation = 'destination-out'; g.globalAlpha = 1;
  for (let k2 = 0; k2 < ww * hh / 14; k2++) { g.fillStyle = '#000'; g.fillRect(-ww / 2 + hsh(k2, 81) * ww, -hh / 2 + hsh(k2, 82) * hh, 1 + Math.floor(hsh(k2, 83) * 2), 1); } g.restore(); }
/* un sello redondo (cx, cy, r) con su palabra en medio */
function papRedondoDibSK(g, s, cx, cy, r, col, colO, a = 1) { if (a <= 0) return; g.save(); g.globalAlpha = Math.min(1, a * 2); for (let an = 0; an < 6.283; an += .4 / r) { for (const [rr, cc, um] of [[r, col, .1], [r - 2, colO, .3], [r - 4, col, .5]]) { const X = Math.round(cx + Math.cos(an) * rr), Y = Math.round(cy + Math.sin(an) * rr); if (hsh(X + rr, Y) > um) { g.fillStyle = cc; g.fillRect(X, Y, 1, 1); } } }
  if (s) pxText(g, s, Math.round(cx - papAnchoSK(s) / 2), Math.round(cy - 6), 1, col); g.restore(); }
/* la firma de SKI (la del capítulo 5: un garabato con rúbrica, sin leer): de (x, y), ancho 128, u 0…1 */
function papFirmaSkiDibSK(g, x, y, u = 1, col = '#1c2a6a') { const NF = 150, f = papClSK(u); g.fillStyle = col;
  for (let k = 0; k < Math.floor(NF * f); k++) { const q = k / NF, X = x + q * 128, Y = y + Math.sin(q * 30) * (7 - q * 3) * (q < .7 ? 1 : .4) + Math.sin(q * 7) * 3 - (q > .82 ? (q - .82) * 60 : 0) + (q > .92 ? (q - .92) * 180 : 0); g.fillRect(Math.round(X), Math.round(Y), 2, 2); }
  if (f >= 1) for (let k = 0; k < 40; k++) g.fillRect(x + 6 + k * 3, y + 16 + Math.round(Math.sin(k * .4) * 1.5), 2, 1); }
/* LA RUNA QUE APARECE SOLA (la de Grímr, debajo de la firma): tres trazos que se graban uno tras otro en ámbar encendido y se quedan en un
   ámbar quemado. (x, y) arriba a la izquierda, tamaño s (px), u 0…1 */
function papRunaDibSK(g, x, y, s, u = 1) { if (u <= 0) return; const T = [[[.12, .08], [.88, .92]], [[.88, .08], [.12, .92]], [[.5, 0], [.5, .34]]], tot = T.length, enc = papClSK((1 - u) * 3);
  for (let i = 0; i < tot; i++) { const f = papClSK(u * tot * 1.15 - i); if (f <= 0) continue; const [[ax, ay], [bx, by]] = T[i], n = Math.ceil(s * 1.3);
    for (let k = 0; k <= n * f; k++) { const q = k / n, X = Math.round(x + (ax + (bx - ax) * q) * s), Y = Math.round(y + (ay + (by - ay) * q) * s);
      g.fillStyle = enc > .05 ? 'rgba(255,200,90,.45)' : 'rgba(120,60,20,.25)'; g.fillRect(X - 2, Y - 2, 5, 5); g.fillStyle = enc > .05 ? '#ffd27a' : '#a8541c'; g.fillRect(X - 1, Y - 1, 3, 3); g.fillStyle = enc > .05 ? '#fff3c8' : '#6e3414'; g.fillRect(X, Y, 1, 1); } } }

function papInsertoSK(que, o = {}) { const key = que + JSON.stringify(o); return papCacheSK(PAP_SK.ins, key, () => papInsertoHazSK(que, o), 220); }
function papInsertoHazSK(que, o) { const [w, h] = PAP_INS_MED_SK[que] || [120, 80], [c, g] = papLzSK(w, h), R = (x, y, ww, hh, col) => papRSK(g, x, y, ww, hh, col), T = PAP_TINTA_SK, P = PAP_PAPEL_SK;
  if (que === 'vuelvo') { /* «VUELVO EN UN MOMENTO.»: un papel amarillento pegado al cristal con dos tiras de cinta, letra de la Recolectora y siglos de polvo */
    papPapelDibSK(g, 8, 8, w - 16, h - 14, P.viejo, P.viejoS, '#efe2b6', 3, 60);
    for (let y = 8; y < h - 6; y++) { R(8, y, 2, 1, '#cbb47a'); R(w - 10, y, 1, 1, '#a88c58'); } for (let x = 8; x < w - 8; x++) if (hsh(x, 5) < .3) R(x, h - 7, 1, 1, '#a88c58');
    for (const [x, y, a] of [[2, 2, .3], [w - 30, 3, -.4]]) { g.save(); g.translate(x + 14, y + 6); g.rotate(a); R(-14, -5, 28, 10, 'rgba(236,222,170,.75)'); R(-14, -5, 28, 1, 'rgba(255,250,226,.8)'); for (let k = 0; k < 9; k++) R(-14 + hsh(k, 9) * 28, -5 + hsh(k, 10) * 10, 2, 1, 'rgba(160,140,90,.5)'); g.restore(); }
    papManoSK(g, 'Vuelvo en un', 26, 30, { p: 2, col: '#5a3046', incl: .22, temb: .5, sem: 2 }); papManoSK(g, 'momento.', 52, 68, { p: 2, col: '#5a3046', incl: .22, temb: .5, sem: 5 });
    /* la mosca muerta, la telaraña en la esquina y el polvo de varios siglos (más arriba, donde se posa) */
    R(w - 34, h - 22, 2, 2, '#2a2420'); R(w - 36, h - 23, 1, 1, '#8a8478'); R(w - 31, h - 23, 1, 1, '#8a8478');
    for (const rr of [10, 17, 25]) for (let a = 0; a < 1.57; a += .05) R(9 + Math.round(Math.cos(a) * rr), 9 + Math.round(Math.sin(a) * rr), 1, 1, 'rgba(225,222,230,.5)'); for (let k = 0; k < 5; k++) for (let s = 0; s < 28; s++) R(9 + Math.round(s * Math.cos(k * .38)), 9 + Math.round(s * Math.sin(k * .38)), 1, 1, 'rgba(225,222,230,.45)');
    papPolvoDibSK(g, 9, 9, w - 18, h - 16, o.polvo ?? 1, 4); }
  else if (que === 'etiqueta') { /* la etiqueta de un frasco: por delante (o.cara 'frente': su texto, el mundo y el dibujito) o por detrás ('dorso': el garabato) */
    const n = o.n || 1, L = papLineaSK(n), M = papMundoSK(L.cap), sem = n * 7, dorso = o.cara === 'dorso';
    g.clearRect(0, 0, w, h); papPapelDibSK(g, 2, 2, w - 4, h - 4, dorso ? '#e8dcbc' : P.crema, P.cremaS, P.cremaL, sem, dorso ? 50 : 90);
    for (let y = 2; y < h - 2; y += 1) if (hsh(y, sem) < .25) { R(2, y, 1, 1, '#c8b890'); R(w - 3, y, 1, 1, '#b8a47c'); } for (const [x, y] of [[2, 2], [w - 3, 2], [2, h - 3], [w - 3, h - 3]]) g.clearRect(x, y, 1, 1);
    if (!dorso) { for (const [m, col] of [[5, T.rojaO], [7, '#c89a8a']]) { R(m, m, w - 2 * m, 1, col); R(m, h - m - 1, w - 2 * m, 1, col); R(m, m, 1, h - 2 * m, col); R(w - m - 1, m, 1, h - 2 * m, col); }
      R(w - 30, 9, 22, 22, papCssSK(M.col, .28)); papEmblemaDibSK(g, M.em, w - 27, 13, M.col, '#3a2a30');
      papManoSK(g, L.etiqueta, 12, 13, { col: T.rec, incl: .22, temb: .45, sem: n, n: o.n2 ?? undefined }); papManoSK(g, M.nombre, 14, 37, { col: T.recF, incl: .22, temb: .4, sem: n + 3 });
      R(12, 56, w - 52, 1, '#d8b8a8'); for (let x = 12; x < w - 40; x += 4) R(x, 58, 2, 1, '#e4d0c0'); }
    else { /* por detrás: el papel más viejo, un renglón y el garabato, siempre el mismo; tinta parda de hace mucho */
      R(10, 50, w - 20, 1, '#d6c8a4'); for (let k = 0; k < 3; k++) { const cx = 20 + hsh(k, sem) * (w - 40), cy = 12 + hsh(k, sem + 1) * (h - 24); for (let a = 0; a < 6.283; a += .2) R(Math.round(cx + Math.cos(a) * 5), Math.round(cy + Math.sin(a) * 3.5), 1, 1, '#d4c49a'); }
      papGarabatoSK(g, 12, 12, w - 24, 52, { col: T.vieja, gr: 1, sem: n }); papGarabatoSK(g, 13, 12, w - 24, 52, { col: 'rgba(74,54,40,.45)', gr: 1, sem: n + 1 }); }
    if (o.polvo) papPolvoDibSK(g, 3, 3, w - 6, h - 6, o.polvo, sem);
    if (o.esquina) { const k = Math.round(papClSK(o.esquina) * 34); for (let y = 0; y < k; y++) g.clearRect(w - k + y, y, k - y + 1, 1);
      for (let X = 0; X < k; X++) for (let Y = X; Y < k; Y++) R(w - k + X, Y, 1, 1, Y === k - 1 || Y === X ? '#a8946a' : (X + Y) % 7 === 0 ? '#bfa97e' : '#d2bf94'); }
    if (o.pulgar) papPulgarDibSK(g, o.pulgarX ?? (w - 34), o.pulgarY ?? (h * .55), o.pulgarR ?? 16, { ang: o.pulgarAng ?? -.55 });
    if (o.recorte) { const r = papClSK(Math.abs(o.recorte)) * w; if (o.recorte > 0) g.clearRect(w - r, 0, r, h); else g.clearRect(0, 0, r, h); } }
  else if (que === 'moneda') { /* una moneda de Hvítmark de cerca: plata, el canto granulado, la runa (un palo con un aspa: la de la nieve) y una corona de runas.
       o.mordida 0…1: el mordisco de la Recolectora (un arco que falta, con las marcas de los dientes) */
    const cx = 60, cy = 60, r = 54; g.clearRect(0, 0, w, h);
    for (let y = -r; y <= r; y++) for (let x = -r; x <= r; x++) { const d = Math.hypot(x, y); if (d > r) continue; const l = .55 + (-x - y) / r * .22 + (hsh(x + 70, y + 70) - .5) * .06;
      let col = d > r - 3 ? (Math.floor(Math.atan2(y, x) * 26) % 2 ? '#8c909c' : '#d8dce6') : d > r - 7 ? '#a6aab6' : `rgb(${Math.round(150 + l * 90)},${Math.round(154 + l * 90)},${Math.round(166 + l * 86)})`; R(cx + x, cy + y, 1, 1, col); }
    for (let a = 0; a < 6.283; a += .006) { R(Math.round(cx + Math.cos(a) * (r - 8)), Math.round(cy + Math.sin(a) * (r - 8)), 1, 1, '#7c808c'); R(Math.round(cx + Math.cos(a) * (r - 24)), Math.round(cy + Math.sin(a) * (r - 24)), 1, 1, '#8a8e9a'); }
    /* la corona de runas inventadas, grabadas */ for (let k = 0; k < 14; k++) { const a = k / 14 * 6.283 - 1.57, X = cx + Math.cos(a) * (r - 16), Y = cy + Math.sin(a) * (r - 16); g.save(); g.translate(X, Y); g.rotate(a + 1.57); R(0, -4, 1, 8, '#5c606c'); const b = Math.floor(hsh(k, 3) * 4); if (b === 0) { R(1, -4, 2, 1, '#5c606c'); R(1, -1, 2, 1, '#5c606c'); } else if (b === 1) { R(-2, -3, 2, 1, '#5c606c'); R(1, 1, 2, 1, '#5c606c'); } else if (b === 2) { R(1, -3, 1, 3, '#5c606c'); } else { R(-2, 0, 5, 1, '#5c606c'); } g.restore(); }
    /* la runa de en medio, en relieve: luz arriba a la izquierda, sombra abajo */ const run = (dx, dy, col) => { for (let k = -20; k <= 20; k++) { R(cx + dx - 1, cy + k + dy, 3, 1, col); const q = k * .7; R(Math.round(cx + q + dx) - 1, Math.round(cy + q + dy) - 1, 3, 3, col); R(Math.round(cx - q + dx) - 1, Math.round(cy + q + dy) - 1, 3, 3, col); } };
    run(1, 1, '#5a5e6a'); run(-1, -1, '#f4f6fb'); run(0, 0, '#a8acb8');
    if (o.mordida) { const m = papClSK(o.mordida), bx = cx + r * .62, by = cy - r * .6, br = 22 * m; g.globalCompositeOperation = 'destination-out'; for (let y = -br; y <= br; y++) for (let x = -br; x <= br; x++) if (Math.hypot(x, y * 1.15) < br + Math.sin(Math.atan2(y, x) * 9) * 2 * m) R(bx + x, by + y, 1, 1, '#000'); g.globalCompositeOperation = 'source-over';
      if (m > .3) for (let a = 0; a < 6.283; a += .03) { const X = Math.round(bx + Math.cos(a) * (br + 2 + Math.sin(a * 9) * 2)), Y = Math.round(by + Math.sin(a) * (br + 2) / 1.15); if (Math.hypot(X - cx, Y - cy) < r - 1) R(X, Y, 1, 1, Math.sin(a * 9) > 0 ? '#6c707c' : '#e8ecf4'); } } }
  else if (que === 'contrato8') { /* LOS DOS CONTRATOS, en la lengua de Pliego (pergamino rosado que se enrolla abajo). o.cual 1 | 2, o.firma 0…1, o.runa 0…1 */
    const cual = o.cual === 2 ? 2 : 1; g.clearRect(0, 0, w, h);
    for (let y = 0; y < h; y++) { const m = y > h - 16 ? Math.round((y - (h - 16)) * .6) : 0, onda = Math.round(Math.sin(y * .05) * 2); R(6 + m + onda, y, w - 12 - 2 * m, 1, y > h - 7 ? '#c8a69a' : y > h - 16 ? '#e2c4b4' : P.lengua); R(6 + m + onda, y, 2, 1, P.lenguaS); R(w - 8 - m + onda, y, 2, 1, P.lenguaO); }
    for (let k = 0; k < 200; k++) R(12 + Math.floor(hsh(k, 61 + cual) * (w - 26)), 4 + Math.floor(hsh(k, 62) * (h - 26)), 2, 1, hsh(k, 63) < .5 ? '#ead0bc' : '#f8e8d8');
    R(16, 8, w - 32, 1, T.pliego); R(16, 10, w - 32, 1, T.pliego);
    const lh = cual === 1 ? 14 : 13, ly = cual === 1 ? 48 : 44, lineas = cual === 1 ? ['El mercenario entregará un pedido', 'en ventanilla.', 'La máscara responderá a una pregunta.', 'Sin frío.']
      : ['Entre los mismos.', 'Uno. Antes de saltar, se avisa.', 'Dos. Si la máscara no quiere contestar,', 'dirá: no quiero contestar.', 'El tiempo que haga, da igual.', 'Tres. La plaza de Brann queda apuntada.'];
    papImpCSK(g, cual === 1 ? 'CONTRATO' : 'CONTRATO NUEVO', w / 2, 15, 2, T.pliego); R(40, 40, w - 80, 1, T.pliegoF);
    lineas.forEach((s, i) => papManoSK(g, s, 22 + (/^(en ventanilla|dirá|El tiempo)/.test(s) ? 18 : 0), ly + i * lh + (cual === 1 && i > 1 ? 6 : 0), { col: T.pliego, incl: .08, temb: .35, sem: i + cual * 9 }));
    papImpSK(g, 'Firma:', 30, h - 70, 1, T.pliegoF); R(70, h - 60, 150, 1, T.pliego); papFirmaSkiDibSK(g, 80, h - 74, o.firma ?? 0);
    papRunaDibSK(g, 132, h - 50, 22, o.runa ?? 0); }
  else if (que === 'pedido') { /* EL IMPRESO DEL PEDIDO: lo impreso en violeta, lo de la Recolectora a mano, lo de SKI a lápiz. o.u 0…1 (de 0 a .5 «Un espejo.»; de .5 a 1
       «De cuerpo entero.»), o.sello 0…1 (ADMITIDO), o.blanco (true: sin nada a mano) */
    papPapelDibSK(g, 0, 0, w, h, P.crema, P.cremaS, P.cremaL, 11); const V = '#4a2c64', VF = '#9a86ae';
    R(5, 5, w - 11, 1, V); R(5, 7, w - 11, 1, V); papImpCSK(g, 'PEDIDO', w / 2, 10, 2, V); papImpCSK(g, 'ALMACÉN · VENTANILLA', w / 2, 34, 1, VF); R(5, 47, w - 11, 1, V);
    const campo = (s, y) => { papImpSK(g, s, 8, y, 1, VF); }, ren = (x0, y) => { for (let x = x0; x < w - 8; x += 2) R(x, y, 1, 1, '#c4b8cc'); };
    campo('CLIENTE', 54); ren(60, 64); campo('TITULAR', 72); ren(60, 82); campo('CONCEPTO', 90); ren(8, 112); ren(8, 128);
    campo('PAGO POR ADELANTADO:', 138); papImpSK(g, '2 %', 136, 138, 1, V); R(5, 152, 100, 1, V); papImpSK(g, 'RECIBE', 8, 155, 1, VF);
    if (!o.blanco) { papManoSK(g, 'El señor de la piedra.', 62, 52, { col: T.rec, incl: .22, temb: .4, sem: 3 }); papManoSK(g, 'El del depósito.', 62, 70, { col: T.rec, incl: .22, temb: .4, sem: 4 });
      for (let a = 0; a < 6.283; a += .05) R(Math.round(144 + Math.cos(a) * 16), Math.round(142 + Math.sin(a) * 8), 1, 1, T.rec);
      const u = papClSK(o.u ?? 0), s1 = 'Un espejo.', s2 = 'De cuerpo entero.', lp = { col: T.lapiz, incl: 0, temb: .55, avance: 7, grueso: 1 };
      if (u > 0) papManoSK(g, s1, 14, 101, { ...lp, sem: 6, n: papClSK(u / .5) * s1.length }); if (u > .5) papManoSK(g, s2, 14, 117, { ...lp, sem: 8, n: papClSK((u - .5) / .5) * s2.length }); }
    papRedondoDibSK(g, 'ADMITIDO', w - 32, h - 30, 26, '#3a5ec8', '#24409a', o.sello ?? 0); }
  else if (que === 'acta8') { /* EL ACTA DE PLIEGO: una página de su libro, letra suya en azul. o.n 0…7 (los renglones escritos; decimal: el último a medias) */
    R(0, 0, w, h, '#5a3a2c'); papPapelDibSK(g, 3, 3, w - 6, h - 6, P.crema, P.cremaS, P.cremaL, 21); for (let y = 3; y < h - 3; y++) R(3, y, 4, 1, y % 2 ? '#c9bd9c' : '#d8ccaa');
    papImpCSK(g, 'ACTA', w / 2, 8, 2, T.pliego); R(12, 32, w - 24, 1, T.pliego); R(12, 34, w - 24, 1, T.pliegoF);
    const L = ['Cliente: la máscara.', 'Cobra: el mercenario.', 'Precio: una respuesta.', 'Sin frío.', 'P.: ¿Para qué las guardas?', 'R.: Para que no se pierdan.', 'Es una respuesta.'], n = o.n ?? L.length;
    for (let i = 0; i < 7; i++) R(12, 52 + i * 16, w - 24, 1, '#d4ccbc');
    L.forEach((s, i) => { if (n > i) papManoSK(g, s, 14, 40 + i * 16, { col: T.pliego, incl: .06, temb: .35, sem: 30 + i, n: papClSK(n - i) * s.length }); }); }
  else if (que === 'decimo') { /* LA ETIQUETA DEL DÉCIMO SITIO: la del capítulo 5 por detrás (SKI · NO HAY PRISA, en negro de éter) y debajo lo de ahora: NI GANAS (o.u) */
    const ex = w - 14, ey = 52; g.clearRect(0, 0, w, h); const PERG = '#d8c698', PERGL = '#e8d9b0', PERGS = '#a8946a';
    for (let y = 2; y < h - 2; y++) { const m = Math.max(0, Math.round(20 * (1 - Math.min(y - 2, h - 3 - y) / ((h - 4) * .36)))), x0 = 2, x1 = w - m; R(x0, y, x1 - x0, 1, y >= h - 4 ? PERGS : PERG); R(x0, y, 1, 1, PERGS); R(x1 - 1, y, 1, 1, PERGS); if (y === 2) R(x0, y, x1 - x0, 1, PERGL); }
    for (let k = 0; k < 60; k++) R(24 + Math.floor(hsh(k, 76) * (w - 50)), 5 + Math.floor(hsh(k, 77) * (h - 12)), 1 + Math.floor(hsh(k, 73) * 3), 1, hsh(k, 79) < .5 ? '#ccb98a' : PERGL);
    for (let a = 0; a < 6.283; a += .15) { R(Math.round(ex + Math.cos(a) * 5), Math.round(ey + Math.sin(a) * 5), 1, 1, '#7a6a4a'); R(Math.round(ex + Math.cos(a) * 4), Math.round(ey + Math.sin(a) * 4), 1, 1, '#9a8860'); } g.clearRect(ex - 2, ey - 3, 5, 6); g.clearRect(ex - 3, ey - 2, 7, 4);
    if (typeof hueDedoSK === 'function') { hueDedoSK(g, 'SKI', 44, 12, 5, 1, 1); hueDedoSK(g, 'NO HAY PRISA', 14, 66, 2, 1, 2); if ((o.u ?? 1) > 0) hueDedoSK(g, 'NI GANAS', 22, 96, 2, papClSK(o.u ?? 1), 3); }
    else { papImpSK(g, 'SKI', 44, 2, 5, PAP_ETER_SK.negro); papImpSK(g, 'NO HAY PRISA', 14, 62, 2, PAP_ETER_SK.negro); if ((o.u ?? 1) > 0) papManoSK(g, 'NI GANAS', 22, 92, { p: 2, col: PAP_ETER_SK.negro, incl: 0, n: papClSK(o.u ?? 1) * 8 }); } }
  else if (que === 'facturaDorso') { /* LA FACTURA POR DETRÁS (lo que ve el público cuando la Recolectora la gira hacia SKI): papel, la tinta que se trasluce al revés
       (los renglones, la columna de Pliego y el total: todo en espejo y comido, no se lee) y o.pagado 0…1 (el sello, que también se trasluce) */
    papPapelDibSK(g, 0, 0, w, h, '#eee2c2', '#cdbd96', '#f8efd6', 31, 70); g.globalAlpha = .22;
    for (let i = 0; i < 11; i++) { const y = 66 + i * 15, L = 60 + hsh(i, 3) * 110; for (let x = w - 16; x > w - 16 - L; x -= 2 + Math.floor(hsh(x, i) * 4)) R(x, y + Math.round(Math.sin(x * .7 + i) * 1.5), 1 + Math.floor(hsh(x + 3, i) * 3), 1, '#5a4060'); if (i < 10) { for (let x = 14; x < 50; x += 3) R(x, y, 2, 1, '#3a4a8a'); } }
    R(14, 236, w - 28, 2, '#5a4060'); R(14, 239, w - 28, 1, '#5a4060'); for (let x = 150; x > 20; x -= 11) { R(x, 248, 6, 16, '#5a4060'); R(x + 2, 254, 2, 3, '#eee2c2'); } R(14, 22, 120, 1, '#5a4060'); g.globalAlpha = 1;
    if (o.pagado) { g.save(); g.translate(w, 0); g.scale(-1, 1); g.globalAlpha = .3; papSelloDibSK(g, 'PAGADO', 300, 250, T.roja, T.rojaO, o.pagado, 3, -.25); g.restore(); } }
  else if (que === 'oreja') return papFrascoDibSK(14, o);
  return c; }
function papInsertoPintaSK(que, o = {}) { papPantallaSK(papInsertoSK(que, o.que || {}), o); }
function papInsertoMundoSK(put_, que, x, y, z, o = {}) { papEnMundoSK(put_, papInsertoSK(que, o.que || {}), x, y, z, o); }
function papInsertoPlanoSK(put_, que, x, y, z, o = {}) { papPlanoSK(put_, papInsertoSK(que, o.que || {}), x, y, z, o); }

/* =====================================================================
   1 · EL MOSTRADOR
   papTimbreSK(put_, t, x, y, z, o) → R: el timbre de recepción, latón con su base de madera y siglos de polvo. Apoyado en (x, alto y, z).
     o.toques: [t0, …] (de serie [SKMOS.timbre1, SKMOS.timbre2]): en cada uno el botón baja (0,07 s) y sube (0,15 s) y suena ¡ding! (unas rayitas
       que salen de la cúpula; el segundo, más fuerte). En el primero se levanta el polvo (o.polvo: false para un timbre limpio).
     o.k (escala; 1) · o.zs (de serie z − 0,5, como pide E7) · o.ding (false: sin rayitas). Mide 14 × 12 cm (2 px por cm).
     En la ventanilla de E7: venVentanillaSK(…, { timbre: false }) y papTimbreSK(put, t, ...D.timbre).
     R = { boton [x, alto, z] (donde va el dedo de SKI), cupula [x, alto, z], baja 0…1, toque (el índice del último toque, −1 antes) }.
   papLapizSK(put_, t, x, y, z, o): el lápiz de la Recolectora (18 cm; con un frasquito por capuchón), tumbado. o.rot (rad), o.dir, o.k.
   papManguitosSK(put_, t, x, y, z, o): los manguitos de satén negro, doblados en el mostrador (antes de ponérselos).
   ===================================================================== */
function papSprSK(que, o, fn) { const key = que + JSON.stringify(o); return papCacheSK(PAP_SK.spr, key, fn, 260); }
function papTimbreDibSK(baja, polvo) { return papSprSK('timbre', [baja, polvo], () => { const [c, g] = papLzSK(28, 24), R = (x, y, w, h, col) => papRSK(g, x, y, w, h, col);
  for (let y = 0; y < 5; y++) { const hw = Math.round(12 * Math.sqrt(1 - Math.pow((y - 2) / 3, 2))); R(14 - hw, 18 + y, hw * 2, 1, y === 0 ? '#7a5236' : y === 1 ? '#5a3a28' : '#2a1c18'); }
  for (let y = 0; y <= 9; y++) { const hw = Math.round(10 * Math.sqrt(Math.max(0, 1 - Math.pow((9 - y) / 9.4, 2)))); for (let x = -hw; x < hw; x++) { const u = (x + hw) / Math.max(1, 2 * hw), v = y / 9;
      R(14 + x, 9 + y, 1, 1, u < .2 && v < .55 ? '#fff0a8' : u < .45 ? '#ecc058' : u < .78 ? '#c08a34' : '#7a5420'); } }
  R(9, 11, 2, 1, '#fffbe0'); R(8, 13, 1, 2, '#fff3c0');
  R(13, 5 + baja, 2, 4 - baja, '#c8c8d4'); R(13, 5 + baja, 1, 4 - baja, '#f0f0f6'); R(12, 3 + baja, 4, 2, '#2a2a32'); R(12, 3 + baja, 2, 1, '#6a6a78');
  if (polvo) for (let k = 0; k < 26; k++) { const x = 6 + Math.floor(hsh(k, 41) * 16), hw = Math.round(10 * Math.sqrt(Math.max(0, 1 - Math.pow((x - 14) / 10.5, 2)))), y = 18 - Math.round(hw * .9) + Math.floor(hsh(k, 42) * 2); g.globalAlpha = .7; R(x, y, 1, 1, hsh(k, 43) < .5 ? '#bab4aa' : '#d4cec4'); g.globalAlpha = 1; }
  c.pie = [14, 22]; c.cm = .5; c.ancho = 12; return c; }); }
function papTimbreSK(put_, t, x, y, z, o = {}) { o = { ...o, zs: o.zs ?? z - .5 }; const T = o.toques ?? (typeof SKMOS !== 'undefined' ? [SKMOS.timbre1, SKMOS.timbre2] : []), k = o.k ?? 1; let baja = 0, toque = -1;
  T.forEach((t0, i) => { const e = t - t0; if (e >= 0) toque = i; if (e >= 0 && e < .07) baja = Math.max(baja, e / .07); else if (e >= .07 && e < .22) baja = Math.max(baja, 1 - (e - .07) / .15); });
  const polvo = o.polvo !== false && !(T.length && t >= T[0]); papSprPonSK(put_, papTimbreDibSK(Math.round(baja * 2), polvo), x, y, z, { ...o, k });
  const cup = [x, y + 7 * k, z];
  if (o.ding !== false) T.forEach((t0, i) => { const e = t - t0; if (e < 0 || e > .45) return; const f = e / .45, L = (5 + i * 3) * k;
    put_((o.zs ?? z) - .3, () => { if (z - CAM.z < 12) return; const [cx, cy] = pxFoot(cup[0], cup[1], z), s = PS(z) * U; ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.fillStyle = `rgba(255,238,170,${(1 - f) * .9})`;
      for (const a of [-2.5, -1.95, -1.2, -.64]) { const r0 = (9 + f * 6) * k * s, r1 = r0 + L * s * (1 - f * .5); for (let q = 0; q < 6; q++) { const r = r0 + (r1 - r0) * q / 5; ctx.fillRect(Math.round(cx + Math.cos(a) * r), Math.round(cy + Math.sin(a) * r * .9), Math.max(1, Math.round(s * .6)), Math.max(1, Math.round(s * .6))); } }
      ctx.restore(); T0(); }); });
  if (o.polvo !== false && T.length) { const e = t - T[0]; if (e > 0 && e < 1.8) put_((o.zs ?? z) - .4, () => { if (z - CAM.z < 12) return; const s = PS(z) * U, px = Math.max(1, Math.round(s * .55)); ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0);
      for (let q = 0; q < 14; q++) { const ang = hsh(q, 5) * 6.283, v = 4 + hsh(q, 6) * 7, X = cup[0] + Math.cos(ang) * v * e * k, Y = cup[1] + 4 * k + (e * 6 - e * e * 1.4) * k * (.6 + hsh(q, 7)), [fx, fy] = pxFoot(X, Y, z); ctx.globalAlpha = (1 - e / 1.8) * .7; ctx.fillStyle = hsh(q, 8) < .5 ? '#c8c2b8' : '#a49e96'; ctx.fillRect(Math.round(fx), Math.round(fy), px, px); }
      ctx.restore(); T0(); }); }
  return { boton: [x, y + 10.5 * k - baja * k, z], cupula: cup, baja, toque }; }
function papLapizDibSK() { return papSprSK('lapiz', 0, () => { const [c, g] = papLzSK(76, 9), R = (x, y, w, h, col) => papRSK(g, x, y, w, h, col);
  R(10, 2, 52, 1, '#c84a3a'); R(10, 3, 52, 2, '#9a2e2a'); R(10, 5, 52, 1, '#6a1e22'); for (let x = 12; x < 62; x += 9) R(x, 3, 1, 1, '#e0806a');
  for (let k = 0; k < 9; k++) { const hh = Math.max(1, 4 - Math.floor(k / 2.5)); R(2 + k, 4 - Math.floor(hh / 2), 1, hh, k < 2 ? '#3a3a42' : '#e8c890'); }
  R(62, 1, 2, 6, '#b8a070'); R(64, 1, 8, 6, 'rgba(176,206,200,.85)'); R(65, 2, 6, 4, '#2c3440'); R(66, 3, 2, 1, '#9a7ae0'); R(64, 0, 8, 1, '#8a6040'); R(72, 1, 1, 6, '#8aa8a2');
  c.pie = [38, 7]; c.cm = .25; c.ancho = 18; return c; }); }
function papLapizSK(put_, t, x, y, z, o = {}) { papSprPonSK(put_, papLapizDibSK(), x, y, z, o); return { punta: [x - (o.dir === -1 ? -1 : 1) * 8.8 * (o.k ?? 1), y + .5, z] }; }
function papManguitosDibSK() { return papSprSK('manguitos', 0, () => { const [c, g] = papLzSK(80, 30), R = (x, y, w, h, col) => papRSK(g, x, y, w, h, col);
  for (const [oy, ox] of [[14, 2], [4, 8]]) { for (let y = 0; y < 10; y++) for (let x = 0; x < 68; x++) { const borde = y === 0 || y === 9, puno = x < 5 || x > 62, br = Math.sin(x * .12 + oy) * .5 + .5;
      R(ox + x, oy + y, 1, 1, puno ? ((x + y) % 2 ? '#3a3646' : '#2a2832') : borde ? '#141218' : y < 3 && br > .6 ? '#5a5668' : br > .8 ? '#3a3846' : '#22202a'); } }
  c.pie = [40, 26]; c.cm = 1 / 3; c.ancho = 26; return c; }); }
function papManguitosSK(put_, t, x, y, z, o = {}) { papSprPonSK(put_, papManguitosDibSK(), x, y, z, o); }

/* =====================================================================
   2 · LA FACTURA
   papRolloSK(put_, t, x, y, z, o): el rollo, quieto (bajo el mostrador o en la mano): un cilindro de papel de 32 × 14 cm, visto de lado.
   papFacturaRuedaSK(put_, t, o) → R: EL ROLLO SUELTO, que rueda por el mostrador, cae al suelo y sigue por el pasillo desenrollándose hasta
     perderse. Rueda por o.camino: [[x, alto, z], …] (de serie: el mostrador de la ventanilla de la nave, de x 1060 a 950 a 96 de alto en z 1615,
     cae junto a la pared y se va por el suelo hacia la cámara y a la izquierda, hasta z −700). Lo desenrollado queda detrás, en el mostrador,
     colgando por el canto y por el suelo (36 cm de ancho, con los renglones de letra pequeña).
     o.s (cm recorridos) o, de serie, por las marcas: SKMOS.suelta → .cae (todo el mostrador) → .sigue (la caída y 150 cm de suelo) → .pierde
     (hasta el 92 % del camino; luego sigue solo, cada vez más despacio). o.ancho (36) · o.radio (7) · o.zb (cuánto detrás de su z se ordena lo
     del suelo: 40) · o.niebla ([r, g, b]: a lo que tiende de lejos) · o.a.
     R = { s, rollo [x, alto, z] (su centro), largo (del camino), punto(s) → [x, alto, z] }.
   papFacturaAlfombraSK(put_, t, o) → R: LA FACTURA EXTENDIDA POR EL SUELO COMO UNA ALFOMBRA, del mostrador al fondo del pasillo, por tramos.
     o.camino (de serie: el pasillo de los frascos de almFrascosSK, recto por x 0 de z 300 a z 3200, con un poco de ondulación) · o.lineas: [s₁…s₁₀]
     (cm del camino donde va escrita cada una de las diez líneas: delante de su frasco; de serie cada 230 cm desde 160) o o.lineasZ: [z₁…z₁₀]
     (se busca el punto del camino a esa profundidad) · las líneas SE ILUMINAN cuando Pliego las lee (facturaSK()[i].t; un brillo cálido que
     late hasta t2 y se queda tibio) y llevan su MARCA desde t2 · o.lee (false: sin brillos) · o.ancho (40) · o.tramo (40 cm) · o.niebla · o.zb.
     R = { linea(i) → [x, 0, z] (el centro de la línea i, 0…9), lineas [s…], largo, punto(s) }.
   papFacturaPintaSK(t, o): EL INSERTO DE LA FACTURA, para leerla (380 × 200 px de papel; a o.esc 3 llena el ancho del cuadro): letra de la
     Recolectora en columnas (PIEZA · MUNDO · EST. · IMPORTE), y al margen la columna MOTIVO que Pliego va escribiendo con la lengua.
     Por las marcas (o se fuerza con o.t: el instante que se finge): cada línea se ilumina al leerla, lleva su marca desde t2, el motivo se escribe
     en el segundo y medio siguiente, en SKCOT.repasa la punta de la lengua baja por la columna y deja un puntito en las tres de Pliego, y desde
     SKABO.sello cae el sello PAGADO. o.desde (px: cuánto se ha corrido el papel hacia arriba; 0 = la cabecera arriba; 140 = el final, con «Polvo,
     aparte.» y el TOTAL, cuyo importe no se lee nunca) · o.x, o.y, o.esc, o.rot, o.a · o.pagado (0…1, fuerza el sello).
   papFacturaHojaSK(put_, t, x, y, z, o): la hoja de la cuenta EN ALTO, de pie en el mundo (la sostiene la Recolectora: (x, alto, z) es su
     centro), 36 × 45 cm. o.giro 0…1 (de serie por SKABO.gira, 0,8 s): de cara a la cámara a de cara a SKI; a partir de la mitad se ve el reverso
     (la tinta trasluce al revés: no se lee). o.pagado (de serie por SKABO.sello). o.cm, o.zs, o.a.
     El reverso de cerca, para el plano de la cara de Pliego: papInsertoPintaSK('facturaDorso', { que: { pagado } }).
   ===================================================================== */
function papRolloDibSK(vista, fr) { return papSprSK('rollo', [vista, fr], () => { const PA = ['#f6eed6', '#e6d8b6', '#cdb98e', '#9c8862'];
  if (vista === 'cara') { const [c, g] = papLzSK(30, 30), a0 = fr / 8 * 6.283; for (let y = -14; y <= 14; y++) for (let x = -14; x <= 14; x++) { const d = Math.hypot(x, y); if (d > 14) continue;
      const an = Math.atan2(y, x) - a0, esp = ((d - an / 6.283 * 3 + 30) % 3), col = d > 13 ? PA[3] : d < 2.4 ? '#5a4a36' : esp < .9 ? PA[2] : (-x - y > 4 ? PA[0] : PA[1]); papRSK(g, 15 + x, 15 + y, 1, 1, col); }
    c.pie = [15, 29]; c.cm = .5; c.ancho = 12; return c; }
  const [c, g] = papLzSK(68, 30); for (let y = 0; y < 28; y++) for (let x = 0; x < 62; x++) { const v = Math.abs(y - 13.5) / 14, sh = y < 9 ? 0 : y < 18 ? 1 : y < 25 ? 2 : 3, banda = vista === 'lado' && (x + fr * 2) % 9 === 0;
      papRSK(g, 3 + x, 1 + y, 1, 1, banda ? PA[Math.min(3, sh + 1)] : PA[sh]); }
  for (let y = 0; y < 28; y++) { const hw = Math.round(3 * Math.sqrt(Math.max(0, 1 - Math.pow((y - 13.5) / 14, 2)))); papRSK(g, 65 - hw, 1 + y, hw + 1, 1, y < 13 ? '#e6d8b6' : '#bfa87c'); }
  for (let k = 0; k < 3; k++) { for (let y = 5 + k * 3; y < 23 - k * 3; y++) papRSK(g, 64 - k, y, 1, 1, '#a8946a'); } papRSK(g, 63, 13, 2, 2, '#5a4a36');
  c.pie = [34, 29]; c.cm = .5; c.ancho = 32; return c; }); }
function papRolloSK(put_, t, x, y, z, o = {}) { papSprPonSK(put_, papRolloDibSK(o.vista === 'cara' ? 'cara' : 'quieto', o.fr ?? 0), x, y, z, o); }
/* LA TIRA: la textura de la factura vista desde arriba (40 px de ancho = el ancho del papel; 360 px a lo largo, que se repiten): renglones de letra
   pequeña (polvo, almacenaje, estancias…), el margen rojo y algún número. Y el BLOQUE de cada una de las diez líneas grandes. */
function papTiraTexSK() { if (PAP_SK.tex.tira) return PAP_SK.tex.tira; const w = 40, h = 360, [c, g] = papLzSK(w, h), R = (x, y, ww, hh, col) => papRSK(g, x, y, ww, hh, col);
  R(0, 0, w, h, '#ece2c4'); for (let k = 0; k < 900; k++) R(Math.floor(hsh(k, 11) * w), Math.floor(hsh(k, 12) * h), 1, 1, hsh(k, 13) < .5 ? '#ddd0ae' : '#f6eed8');
  R(0, 0, 1, h, '#c4b48c'); R(w - 1, 0, 1, h, '#b4a47c'); R(6, 0, 1, h, '#d89a8a');
  for (let y = 3; y < h; y += 6) { const L = 12 + hsh(y, 4) * 18; for (let x = 9; x < 9 + L; x += 2 + Math.floor(hsh(x, y) * 3)) R(x, y, 1 + Math.floor(hsh(x + 1, y) * 2), 1, '#8a7a8a'); if (hsh(y, 9) < .4) R(w - 6, y, 3, 1, '#7a6a7a'); }
  return (PAP_SK.tex.tira = { c, g, w, h }); }
function papBloqueTexSK(i, marca) { return papSprSK('bloque', [i, marca], () => { const w = 40, h = 16, [c, g] = papLzSK(w, h), R = (x, y, ww, hh, col) => papRSK(g, x, y, ww, hh, col);
  R(0, 0, w, h, '#efe5c8'); R(0, 0, 1, h, '#c4b48c'); R(w - 1, 0, 1, h, '#b4a47c'); R(6, 0, 1, h, '#d89a8a'); R(1, 0, w - 2, 1, '#5a3a5a');
  const dig = String(i + 1); for (let k = 0; k < dig.length; k++) { R(1 + k * 3, 4, 2, 6, '#3a1f3c'); } for (let x = 9; x < 30; x += 2 + (x % 3)) { R(x, 5, 2, 2, '#3a1f3c'); R(x + 1, 9, 1, 2, '#3a1f3c'); }
  R(31, 5, 6, 5, '#3a1f3c'); if (marca) { R(2, 12, 2, 2, '#1c2a6a'); R(4, 13, 1, 1, '#1c2a6a'); R(5, 11, 1, 2, '#1c2a6a'); R(6, 9, 1, 2, '#1c2a6a'); R(33, 12, 6, 2, '#3a3a9a'); }
  return { c, g, w, h }; }); }
/* EL CAMINO: polilínea [[x, alto, z]…] con sus largos acumulados y el lado de la tira en cada tramo (perpendicular en el suelo; en los tramos
   verticales, el del tramo de antes) */
function papCaminoSK(P0) { const MC = PAP_SK.cam || (PAP_SK.cam = new WeakMap()); let C0 = MC.get(P0); if (C0) return C0; const P = P0[0].length === 2 ? P0.map(q => [q[0], 0, q[1]]) : P0, S = [0], lado = []; let prev = [0, 0, 1];
  for (let i = 1; i < P.length; i++) { const a = P[i - 1], b = P[i], dx = b[0] - a[0], dy = b[1] - a[1], dz = b[2] - a[2], L = Math.hypot(dx, dy, dz); S.push(S[i - 1] + L); const lh = Math.hypot(dx, dz);
    if (lh > 1e-3 && lh > Math.abs(dy) * .3) prev = [-dz / lh, 0, dx / lh]; lado.push(prev); }
  const VN = P.map((_, i) => { const a = lado[Math.max(0, i - 1)], b = lado[Math.min(lado.length - 1, i)], m = [a[0] + b[0], 0, a[2] + b[2]], l = Math.hypot(m[0], m[2]) || 1, k = Math.min(2, 1 / Math.max(.5, (m[0] * b[0] + m[2] * b[2]) / l)); return [m[0] / l * k, 0, m[2] / l * k]; });
  const C = { P, S, lado, VN, largo: S[S.length - 1], ladoEn(s) { const Q = C.punto(s), j = Q[3], f = (papClSK(s, 0, C.largo) - S[j]) / Math.max(1e-6, S[j + 1] - S[j]), a = VN[j], b = VN[j + 1]; return [a[0] + (b[0] - a[0]) * f, 0, a[2] + (b[2] - a[2]) * f]; }, punto(s) { s = papClSK(s, 0, C.largo); let i = 1; while (i < P.length - 1 && S[i] < s) i++; const a = P[i - 1], b = P[i], f = (s - S[i - 1]) / Math.max(1e-6, S[i] - S[i - 1]);
      return [a[0] + (b[0] - a[0]) * f, a[1] + (b[1] - a[1]) * f, a[2] + (b[2] - a[2]) * f, i - 1]; } };
  MC.set(P0, C); return C; }
/* un tramo de la tira entre s0 y s1: la textura (v en cm, se repite cada 360 px = 324 cm) en el paralelogramo de sus tres esquinas, recortado */
function papTramoSK(C, P, s0, s1, ancho, T, v0, v1, o) { const A = C.punto(s0), B = C.punto(s1), l0 = C.ladoEn(s0 + 1e-3), l1 = C.ladoEn(s1 - 1e-3), h = ancho / 2;
  const q = (Q, ld, sg) => [Q[0] + ld[0] * h * sg, -Q[1], Q[2] + ld[2] * h * sg], a0 = q(A, l0, -1), a1 = q(A, l0, 1), b0 = q(B, l1, -1), b1 = q(B, l1, 1);
  if (Math.min(a0[2], a1[2], b0[2], b1[2]) - CAM.z < 12) return; const p0 = PJ(...a0), p1 = PJ(...a1), p2 = PJ(...b0), p3 = PJ(...b1);
  if (Math.max(p0[0], p1[0], p2[0], p3[0]) < -SW / 2 - 4 || Math.min(p0[0], p1[0], p2[0], p3[0]) > SW / 2 + 4) return;
  ctx.save(); ctx.beginPath(); ctx.moveTo(...p0); ctx.lineTo(...p1); ctx.lineTo(...p3); ctx.lineTo(...p2); ctx.closePath(); if (o.relleno) { ctx.fillStyle = o.relleno; ctx.fill(); } ctx.clip();
  ctx.imageSmoothingEnabled = false; const sw = T.w, shh = T.h, y0 = v0 * shh, hh = Math.max(.5, (v1 - v0) * shh);
  ctx.transform((p1[0] - p0[0]) / sw, (p1[1] - p0[1]) / sw, (p2[0] - p0[0]) / hh, (p2[1] - p0[1]) / hh, p0[0], p0[1]); ctx.drawImage(T.c, 0, y0, sw, Math.min(hh + .8, shh - y0), 0, 0, sw, Math.min(hh + .8, shh - y0));
  ctx.restore(); return [p0, p1, p2, p3]; }
function papNieblaSK(z, o) { if (!o.niebla) return 0; const z0 = o.nieblaZ0 ?? 1200, z1 = o.nieblaZ1 ?? 2600; return papClSK((z - z0) / (z1 - z0)) * (o.nieblaMax ?? .9); }
/* pinta la tira de s0 a s1 por tramos (cada tramo con su z en la lista de profundidad) */
function papTiraSK(put_, P, s0, s1, o = {}) { const C = papCaminoSK(P), T = papTiraTexSK(), cmpx = (o.ancho ?? 36) / T.w, rep = T.h * cmpx, paso = o.tramo ?? 40, zb = o.zb ?? 40;
  let s = s0; while (s < s1 - .01) { const pa = Math.max(paso, (C.punto(s)[2] - CAM.z) * (o.tramoLejos ?? .06)); let e = Math.min(s1, s + pa); for (let i = 1; i < C.S.length; i++) if (C.S[i] > s + .01 && C.S[i] < e) e = C.S[i];
    const v0 = ((s % rep) + rep) % rep / rep, vv = (e - s) / rep, A = C.punto(s), B = C.punto(e), zz = Math.max(A[2], B[2]), vert = Math.abs(A[1] - B[1]) > Math.hypot(A[0] - B[0], A[2] - B[2]), sa = s, ea = e;
    const dibuja = () => { const n = papNieblaSK(zz, o); if (v0 + vv <= 1.0001) papTramoSK(C, P, sa, ea, o.ancho ?? 36, T, v0, v0 + vv, o); else { const m = sa + (1 - v0) * rep; papTramoSK(C, P, sa, m, o.ancho ?? 36, T, v0, 1, o); papTramoSK(C, P, m, ea, o.ancho ?? 36, T, 0, (ea - m) / rep, o); }
      if (n > 0 || vert) { const q = papTramoSK(C, P, sa, ea, o.ancho ?? 36, { c: PAP_SK.tex.liso || (PAP_SK.tex.liso = papLzSK(2, 2)[0]), w: 2, h: 2 }, 0, 1, { relleno: vert ? `rgba(60,40,30,${.18 + n * .6})` : papCssSK(o.niebla, n) }); } };
    (o.putDentro && Math.min(A[2], B[2]) > (o.zPared ?? 1650) ? o.putDentro : put_)(vert ? zz - (o.zbV ?? 3) : A[1] > 1 ? Math.min(A[2], B[2]) - (o.zbM ?? 1) : zz + zb, dibuja); s = e; }
  return C; }
const PAP_CAMINO_RUEDA_SK = [[1060, 96, 1615], [950, 96, 1615], [944, 90, 1612], [940, 2, 1606], [936, 0, 1590], [900, 0, 1300], [760, 0, 900], [640, 0, 300], [560, 0, -700]];
const PAP_CAMINO_ALF_SK = (() => { const P = [[0, 0, 300]]; for (let z = 500; z <= 3200; z += 200) P.push([Math.round(Math.sin(z * .004) * 14), 0, z]); return P; })();
function papFacturaRuedaSK(put_, t, o = {}) { const P0 = o.camino || (typeof VEN_V_SK !== 'undefined' && VEN_V_SK.FACTURA) || PAP_CAMINO_RUEDA_SK, C = papCaminoSK(P0), P = C.P, M = typeof SKMOS !== 'undefined' ? SKMOS : null, rad = o.radio ?? 7;
  let s = o.s; if (s === undefined) { if (!M) s = 0; else { const i0 = Math.max(1, P.findIndex(q => q[1] < .5)), Lm = C.S[Math.max(1, P.findIndex((q, i) => i > 0 && q[1] < P[0][1] - 1) - 1)], Lc = C.S[i0] + 150, Lp = C.largo * .92;
      s = t < M.suelta ? -1 : t < M.cae ? Lm * Math.pow(papSegSK(t, M.suelta, M.cae), 1.6) : t < M.sigue ? Lm + (Lc - Lm) * papSegSK(t, M.cae, M.sigue) : t < M.pierde ? Lc + (Lp - Lc) * papSegSK(t, M.sigue, M.pierde) : Lp + (C.largo - Lp) * (1 - Math.exp(-(t - M.pierde) / 3)); } }
  if (s < 0) return { s, rollo: null, largo: C.largo, punto: C.punto };
  papTiraSK(put_, P0, 0, s, o); const Q = C.punto(s), seg = Q[3], a = P[seg], b = P[seg + 1], dx = b[0] - a[0], dz = b[2] - a[2], vert = Math.abs(b[1] - a[1]) > Math.hypot(dx, dz);
  const centro = [Q[0], Q[1] + (vert ? 0 : rad), Q[2] - (vert ? rad : 0)], fr = Math.floor(s / (rad * 6.283) * 8) & 7, cara = vert || Math.abs(dx) >= Math.abs(dz);
  if (s < C.largo - 1) papSprPonSK(o.putDentro && centro[2] > (o.zPared ?? 1650) ? o.putDentro : put_, papRolloDibSK(cara ? 'cara' : 'lado', fr), centro[0], centro[1] - rad, centro[2], { zs: centro[2] - 1, sombra: !vert && Q[1] < 1, dir: cara ? (dx > 0 ? -1 : 1) : 1, a: o.a });
  return { s, rollo: centro, largo: C.largo, punto: C.punto }; }
/* el camino de la alfombra de serie: el de venPasilloSK (E7), [[x, z]…] de z −300 a 4200 cada 60, si está; si no, uno recto por x 0 */
function papAlfCaminoSK() { if (PAP_SK.alf) return PAP_SK.alf; if (typeof VEN_P_SK === 'undefined') return (PAP_SK.alf = PAP_CAMINO_ALF_SK);
  const P = []; for (let z = -300; z <= 4200; z += 60) P.push([-8 + 14 * Math.sin(z * .0021 + .6) + 6 * Math.sin(z * .0057), z]); return (PAP_SK.alf = P); }
/* los cm del camino que caen a cada profundidad */
function papLineasZSK(C, Z) { return Z.map(zq => { let best = 0, bd = 1e9; for (let s = 0; s <= C.largo; s += 4) { const d = Math.abs(C.punto(s)[2] - zq); if (d < bd) { bd = d; best = s; } } return best; }); }
function papFacturaAlfombraSK(put_, t, o = {}) { const P0 = o.camino || papAlfCaminoSK(), C = papCaminoSK(P0), P = P0, F = typeof facturaSK === 'function' ? facturaSK() : [];
  let L = o.lineas; if (!L && o.lineasZ) L = papLineasZSK(C, o.lineasZ);
  if (!L && typeof VEN_P_SK !== 'undefined') L = papLineasZSK(C, Array.from({ length: 10 }, (_, i) => VEN_P_SK.Z0 + VEN_P_SK.PASO * i - 10));
  if (!L) L = Array.from({ length: 10 }, (_, i) => 160 + i * 230);
  const an = o.ancho ?? (typeof VEN_P_SK !== 'undefined' ? VEN_P_SK.ANCHO_FACTURA : 40); papTiraSK(put_, P, o.desde ?? 0, o.hasta ?? C.largo, { tramo: 60, tramoLejos: .08, ...o, ancho: an });
  L.forEach((sl, i) => { const l = F[i], A = C.punto(sl - 8), B = C.punto(sl + 8), zz = Math.max(A[2], B[2]), marca = l ? t >= l.t2 : false;
    let br = 0; if (l && o.lee !== false) { if (t >= l.t - .1 && t < l.t2) br = .55 + .35 * Math.sin((t - l.t) * 5.5); else if (t >= l.t2) br = .18 + .45 * Math.exp(-(t - l.t2) * 1.6); }
    put_(zz + (o.zb ?? 40) - .5, () => { const q = papTramoSK(C, P, sl - 8, sl + 8, an, papBloqueTexSK(i, marca), 0, 1, {}); if (!q || br <= .01) return;
      const [p0, p1, p2, p3] = q, cx = (p0[0] + p3[0]) / 2, cy = (p0[1] + p3[1]) / 2, r = Math.max(Math.hypot(p1[0] - p0[0], p1[1] - p0[1]), 4) * 1.1;
      ctx.save(); ctx.globalCompositeOperation = 'lighter'; const gr = ctx.createRadialGradient(cx, cy, 0, cx, cy, r); gr.addColorStop(0, `rgba(255,196,110,${br * .55})`); gr.addColorStop(1, 'rgba(255,170,80,0)'); ctx.fillStyle = gr; ctx.beginPath(); ctx.ellipse(cx, cy, r, r * .55, 0, 0, 6.283); ctx.fill(); ctx.restore(); }); });
  return { linea: i => { const Q = C.punto(L[papClSK(i, 0, 9)]); return [Q[0], 0, Q[2]]; }, lineas: L, largo: C.largo, punto: C.punto }; }

/* ---------- 2 · LA FACTURA EN PAPEL (el inserto y la hoja en alto) ---------- */
const PAP_FAC_SK = { w: 400, h: 300, y0: 64, dy: 15, xN: 4, xP: 18, xM: 174, xE: 254, xI: 280, xV: 322, xMg: 332, xMo: 338 };
/* cifras de mano que NO se leen (los importes y el total): palitos, lazos y ganchos del tamaño de una cifra; n cifras desde (x, y), p, sem */
function papCifrasSK(g, x, y, n, p, sem, col) { g.fillStyle = col;
  for (let k = 0; k < n; k++) { const tp = Math.floor(hsh(k, sem) * 4), X = x + k * 7 * p, pt = [];
    for (let s = 0; s <= 12; s++) { const u = s / 12; let a, b;
      if (tp === 0) { a = 2 + Math.sin(u * 7) * 1.6; b = u * 8; } else if (tp === 1) { a = 2 + Math.cos(u * 9.4) * 2; b = 1 + u * 6 + Math.sin(u * 9.4) * 1.5; }
      else if (tp === 2) { a = u * 4; b = 4 - Math.sin(u * 3.14) * 4 + u * 4; } else { a = 2 + Math.sin(u * 12.6) * 2 * (1 - u * .5); b = u * 8 - Math.cos(u * 6.3) * 1.2; }
      pt.push([X + (a + (8 - b) * .25) * p, y + b * p]); }
    for (const [a, b] of pt) g.fillRect(Math.round(a), Math.round(b), p, p); } }
/* el estado de la factura en t (todo cuantizado: es la llave de la caché) */
function papFacturaEstadoSK(t, o = {}) { t = o.t ?? t; const F = typeof facturaSK === 'function' ? facturaSK() : [], C = typeof SKCOT !== 'undefined' ? SKCOT : null, A = typeof SKABO !== 'undefined' ? SKABO : null;
  const tick = F.filter(l => t >= l.t2).length, mot = F.map(l => Math.ceil(papSegSK(t, l.t2 + .5, l.t2 + 1.7) * l.motivo.length)), cab = F.length ? Math.ceil(papSegSK(t, F[0].t2 - .3, F[0].t2 + .4) * 6) : 0;
  const rq = C ? papSegSK(t, C.repasa, C.tresveces - .3) * 9.6 : 0, rep = F.filter((l, i) => l.por === 'Pliego' && rq >= i + .5).length;
  return { tick, mot, cab, rep, sello: papQSK(o.pagado ?? (A ? papSegSK(t, A.sello, A.sello + .35) : 0), 8) }; }
function papFacturaBaseSK(st) { return papCacheSK(PAP_SK.ins, 'factura' + JSON.stringify(st), () => { const K = PAP_FAC_SK, { w, h } = K, [c, g] = papLzSK(w, h), R = (x, y, ww, hh, col) => papRSK(g, x, y, ww, hh, col), T = PAP_TINTA_SK, V = '#7a6a9a';
  const F = typeof facturaSK === 'function' ? facturaSK() : [];
  papPapelDibSK(g, 0, 0, w, h, '#efe5c6', '#d6c8a0', '#f9f1da', 41, 80); for (let y = 0; y < h; y++) { R(0, y, 1, 1, '#c4b48c'); R(w - 1, y, 1, 1, '#b4a47c'); }
  papManoSK(g, 'Factura', 16, 8, { p: 2, col: T.rec, incl: .22, temb: .4, sem: 40 }); papManoSK(g, 'Titular: el del depósito.', 130, 16, { col: T.rec, incl: .22, temb: .4, sem: 41 });
  R(10, 40, w - 20, 1, T.recF); papImpSK(g, 'PIEZA', K.xP, 46, 1, V); papImpSK(g, 'MUNDO', K.xM, 46, 1, V); papImpSK(g, 'EST.', K.xE - 4, 46, 1, V); papImpSK(g, 'IMPORTE', K.xI, 46, 1, V); R(10, 58, w - 20, 1, T.recF);
  R(K.xMg, 0, 1, h, '#d88a80'); R(K.xMg + 2, 0, 1, h, '#e8b0a8');
  F.forEach((l, i) => { const y = K.y0 + i * K.dy; for (let x = 10; x < K.xMg - 2; x += 3) R(x, y + 12, 1, 1, '#ddd0b0');
    papManoSK(g, String(i + 1), K.xN - (i === 9 ? 3 : 0), y, { col: T.recF, incl: .22, temb: .3, sem: 50 + i, avance: 5 }); papManoSK(g, l.texto, K.xP, y, { col: T.rec, incl: .22, temb: .4, sem: 60 + i });
    papManoSK(g, l.mundo, K.xM, y, { col: T.recF, incl: .22, temb: .4, sem: 70 + i }); papManoSK(g, String(l.cap), K.xE, y, { col: T.rec, incl: .22, temb: .3, sem: 80 + i }); papCifrasSK(g, K.xI + 2, y + 1, 4 + (i % 3 === 0 ? 1 : 0), 1, 90 + i, T.rec);
    if (i < st.tick) { const vx = K.xV, vy = y + 6; for (let k = 0; k < 3; k++) R(vx + k, vy + k, 1, 2, T.pliego); for (let k = 0; k < 6; k++) R(vx + 3 + k, vy + 2 - k, 1, 2, T.pliego); }
    if (st.mot[i] > 0) papManoSK(g, l.motivo, K.xMo, y, { col: T.pliego, incl: .06, temb: .8, sem: 100 + i, n: st.mot[i], grueso: 1, fresco: st.mot[i] < l.motivo.length ? T.pliegoF : null }); });
  if (st.cab > 0) papManoSK(g, 'Motivo', K.xMo + 2, 45, { col: T.pliego, incl: .06, temb: .6, sem: 99, n: st.cab, grueso: 1 });
  let r = 0; F.forEach((l, i) => { if (l.por === 'Pliego' && r++ < st.rep) { const y = K.y0 + i * K.dy + 4; R(K.xMo + 56, y, 3, 3, '#e88ca0'); R(K.xMo + 56, y, 1, 1, '#ffd0dc'); } });
  const yp = K.y0 + 10 * K.dy + 4; papManoSK(g, 'Polvo, aparte.', K.xP, yp, { col: T.rec, incl: .22, temb: .4, sem: 120 }); papCifrasSK(g, K.xI + 2, yp + 1, 3, 1, 121, T.rec);
  R(K.xP, 236, w - K.xP - 8, 2, T.rec); R(K.xP, 239, w - K.xP - 8, 1, T.rec);
  papManoSK(g, 'Total', 150, 246, { p: 2, col: T.rec, incl: .22, temb: .4, sem: 122 }); papCifrasSK(g, 236, 246, 7, 2, 123, T.rec); R(232, 270, 150, 1, T.rec); R(236, 272, 146, 1, T.rec);
  papSelloDibSK(g, 'PAGADO', 300, 250, T.roja, T.rojaO, st.sello, 3, -.25);
  return c; }, 220); }
/* cuánto se ha corrido el papel (px), de serie: sigue a la línea que se lee; en SKCOT.margen enseña la columna; en SKABO.abaco, el final */
function papFacturaDesdeSK(t) { const F = typeof facturaSK === 'function' ? facturaSK() : [], K = PAP_FAC_SK, d = i => papClSK(K.y0 + i * K.dy - 80, 0, 100); if (!F.length) return 0;
  let v = d(0); for (let i = 1; i < F.length; i++) v += (d(i) - d(i - 1)) * papSuSK((t - F[i].t + .4) / .6);
  if (typeof SKCOT !== 'undefined') v += (30 - d(F.length - 1)) * papSuSK((t - SKCOT.margen + .3) / .6);
  if (typeof SKABO !== 'undefined') v += 70 * papSuSK((t - SKABO.abaco) / .6); return v; }
function papFacturaPintaSK(t, o = {}) { if ((o.a ?? 1) <= 0) return; const tt = o.t ?? t, st = papFacturaEstadoSK(t, o), c = papFacturaBaseSK(st), K = PAP_FAC_SK, hv = o.alto ?? 200, desde = Math.round(papClSK(o.desde ?? papFacturaDesdeSK(tt), 0, K.h - hv));
  const e = Math.max(1, Math.round((o.esc ?? 3) * H / 720)), X0 = -Math.round(K.w * e / 2), Y0 = -Math.round(hv * e / 2), F = typeof facturaSK === 'function' ? facturaSK() : [];
  ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.imageSmoothingEnabled = false; ctx.globalAlpha = o.a ?? 1; ctx.translate(Math.round(W * (o.x ?? .5)), Math.round(H * (o.y ?? .5))); if (o.rot) ctx.rotate(o.rot);
  if (o.sombra !== false) { ctx.fillStyle = 'rgba(6,8,22,.35)'; ctx.fillRect(X0 + 3 * e, Y0 + 3 * e, K.w * e, hv * e); }
  ctx.drawImage(c, 0, desde, K.w, hv, X0, Y0, K.w * e, hv * e);
  ctx.beginPath(); ctx.rect(X0, Y0, K.w * e, hv * e); ctx.clip();
  /* la línea que se lee, en amarillo (como un subrayador de luz) */
  ctx.globalCompositeOperation = 'multiply'; F.forEach((l, i) => { let a = 0; if (o.lee === false) return; if (tt >= l.t - .1 && tt < l.t2) a = .42 + .12 * Math.sin((tt - l.t) * 5.5); else if (tt >= l.t2 && tt < l.t2 + .7) a = .54 * (1 - (tt - l.t2) / .7); if (a <= .01) return;
    ctx.fillStyle = `rgba(255,206,96,${a})`; ctx.fillRect(X0 + 14 * e, Y0 + (K.y0 + i * K.dy - 2 - desde) * e, (K.xMg - 14) * e, 14 * e); });
  ctx.globalCompositeOperation = 'source-over';
  /* el rollo se curva arriba y abajo */ for (let k = 0; k < 6; k++) { ctx.fillStyle = `rgba(40,30,20,${(6 - k) * .03})`; ctx.fillRect(X0, Y0 + k * e, K.w * e, e); ctx.fillRect(X0, Y0 + (hv - 1 - k) * e, K.w * e, e); }
  /* la punta de la lengua de Pliego repasando la columna (SKCOT.repasa) */
  if (typeof SKCOT !== 'undefined' && o.lengua !== false) { const q = papSegSK(tt, SKCOT.repasa, SKCOT.tresveces - .3), en = papSegSK(tt, SKCOT.repasa - .4, SKCOT.repasa) * (1 - papSegSK(tt, SKCOT.tresveces, SKCOT.tresveces + .4));
    if (en > 0) { const ty = K.y0 + q * 9.6 * K.dy + 4 - desde, tx = K.xMo + 36 + (1 - en) * 70; ctx.fillStyle = PAP_PAPEL_SK.lenguaO; ctx.fillRect(X0 + (tx + 4) * e, Y0 + (ty - 4) * e, (K.w - tx) * e, 11 * e);
      ctx.fillStyle = '#e8a0a8'; ctx.fillRect(X0 + (tx + 2) * e, Y0 + (ty - 3) * e, (K.w - tx) * e, 9 * e); ctx.fillRect(X0 + tx * e, Y0 + (ty - 1) * e, 3 * e, 5 * e); ctx.fillStyle = '#f6c4c8'; ctx.fillRect(X0 + (tx + 3) * e, Y0 + (ty - 2) * e, (K.w - tx) * e, 2 * e); } }
  ctx.restore(); T0(); }
/* la hoja en alto: de cara a la cámara (o.giro 0) a de cara a SKI (1); pasada la mitad, el reverso */
function papFacturaHojaSK(put_, t, x, y, z, o = {}) { const A = typeof SKABO !== 'undefined' ? SKABO : null, gi = papSuSK(o.giro ?? (A ? papSegSK(t, A.gira, A.gira + .8) : 0)), an = Math.cos(gi * Math.PI);
  const pag = papQSK(o.pagado ?? (A ? papSegSK(t, A.sello, A.sello + .35) : 0), 8), c = an >= 0 ? papFacturaBaseSK(papFacturaEstadoSK(t, { ...o, pagado: pag })) : papInsertoSK('facturaDorso', { pagado: pag });
  papEnMundoSK(put_, c, x, y, z, { cm: o.cm ?? .09, ancho: an, a: o.a, zs: o.zs, rot: o.rot }); return { giro: gi, reverso: an < 0 }; }

/* =====================================================================
   3 · LAS ETIQUETAS
   papEtiquetaPintaSK(t, o): el inserto de una etiqueta (150 × 72 px de papel; o.esc 4 de serie). o.n (1…11: de qué frasco) · o.giro 0…1 (la vuelta:
     de frente a dorso; de serie por SKCOT.vuelta, 0,7 s) · o.pulgar (el pulgar de éter de SKI, de serie desde SKCOT.pulgar; por delante sujeta la
     esquina, por detrás TAPA LA MITAD del garabato) · o.esquina 0…1 (la esquina que se despega; de serie por SKCOT.lametones → .despega) ·
     o.dedo 0…1 (el dedo de SKI pasando por las letras, de izquierda a derecha; de serie por SKCOT.dedo, 2,4 s) · o.polvo · o.x, o.y, o.esc, o.rot, o.a.
   papEtiquetaMundoSK(put_, t, x, y, z, o): la misma etiqueta en el mundo, pegada a su frasco: 30 × 14 cm (o.cm .2, como las de venPasilloSK);
     va delante del frasco (o.zs, de serie z − 3: E7 pone el frasco en z − 3). o.n, o.giro, o.pulgar, o.polvo, o.cara ('frente' | 'dorso': fuerza la cara).
     En el pasillo de E7: venPasilloSK(put, t, { sinEtiqueta: [i], items: (p_, tt, D) => papEtiquetaMundoSK(p_, tt, ...D.etiquetas[i], { n: i + 1 }) }).
   ===================================================================== */
function papEtiquetaEstadoSK(t, o = {}) { const C = typeof SKCOT !== 'undefined' ? SKCOT : null;
  const giro = papSuSK(o.giro ?? (C ? papSegSK(t, C.vuelta, C.vuelta + .7) : 0)), pulgar = o.pulgar ?? (C ? t >= C.pulgar : false);
  const esquina = o.esquina ?? (C ? papSegSK(t, C.lametones, C.despega) * .25 * (.7 + .3 * Math.sin(t * 9)) + papSegSK(t, C.despega, C.despega + .35) * .4 : 0);
  return { giro, pulgar, esquina: papQSK(esquina, 12), dedo: o.dedo ?? (C ? papSegSK(t, C.dedo, C.dedo + 2.4) : 0), polvo: o.polvo ?? 0 }; }
const papPulgarSitioSK = dorso => dorso ? [50, 46, 22, 2.86] : [126, 18, 14, -.3];
function papEtiquetaLienzoSK(n, cara, st, o = {}) { const dorso = cara === 'dorso', P = papPulgarSitioSK(dorso);
  return papInsertoSK('etiqueta', { n, cara, polvo: st.polvo || 0, pulgar: !!st.pulgar && !o.sinPulgar, pulgarX: P[0], pulgarY: P[1], pulgarR: P[2], pulgarAng: P[3], esquina: dorso ? 0 : st.esquina }); }
function papPulgarSprSK(r, ang) { return papSprSK('pulgar', [r, ang], () => { const s = Math.ceil(r * 10), [c, g] = papLzSK(s, s); papPulgarDibSK(g, s / 2, s / 2, r, { ang, largo: 4 }); return c; }); }
function papDedoDibSK() { return papSprSK('dedo', 0, () => { const [c, g] = papLzSK(18, 80), E = PAP_ETER_SK;
  for (let y = 0; y < 80; y++) { const hw = y < 6 ? Math.round(Math.sqrt(Math.max(0, 36 - (6 - y) * (6 - y)))) : 6 + Math.floor(y / 26); for (let x = -hw; x <= hw; x++) { const X = 8 + x + Math.round(y * .06);
      papRSK(g, X, y, 1, 1, Math.abs(x) >= hw - 1 ? (x < 0 ? E.morado : E.medio) : x < -hw * .3 && y > 3 && y < 40 ? (y % 9 < 6 ? '#3a2a66' : E.negro) : E.negro); } }
  papRSK(g, 5, 3, 2, 1, E.brillo); papRSK(g, 4, 30, 9, 1, E.medio); papRSK(g, 5, 52, 9, 1, E.medio); return c; }); }
function papEtiquetaPintaSK(t, o = {}) { if ((o.a ?? 1) <= 0) return; const n = o.n ?? 1, st = papEtiquetaEstadoSK(t, o), an = o.cara ? 1 : Math.cos(st.giro * Math.PI), cara = o.cara || (an >= 0 ? 'frente' : 'dorso');
  const c = papEtiquetaLienzoSK(n, cara, st, { sinPulgar: true }), esc = o.esc ?? 4; papPantallaSK(c, { ...o, esc, ancho: an });
  if (st.pulgar) { const e = Math.max(1, Math.round(esc * H / 720)), P = papPulgarSitioSK(cara === 'dorso'), S = papPulgarSprSK(P[2], P[3]);
    ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.imageSmoothingEnabled = false; ctx.globalAlpha = o.a ?? 1; ctx.translate(Math.round(W * (o.x ?? .5)), Math.round(H * (o.y ?? .5))); if (o.rot) ctx.rotate(o.rot);
    const X = Math.round(((P[0] - c.width / 2) * Math.abs(an) - S.width / 2) * e), Y = Math.round((P[1] - c.height / 2 - S.height / 2) * e); ctx.drawImage(S, X, Y, S.width * e, S.height * e); ctx.restore(); T0(); }
  if (cara === 'dorso' && st.dedo > 0 && st.dedo < 1 && o.dedoVisible !== false) { const e = Math.max(1, Math.round(esc * H / 720)), D = papDedoDibSK(), q = st.dedo, px = 14 + q * 122, py = 34 + Math.sin(q * 19) * 3 - Math.sin(q * 3.14) * 4;
    ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.imageSmoothingEnabled = false; ctx.globalAlpha = (o.a ?? 1) * papClSK(q * 12) * papClSK((1 - q) * 12); ctx.translate(Math.round(W * (o.x ?? .5)), Math.round(H * (o.y ?? .5))); if (o.rot) ctx.rotate(o.rot);
    const X = Math.round((px - c.width / 2 - 8) * e), Y = Math.round((py - c.height / 2) * e); ctx.fillStyle = 'rgba(30,20,40,.25)'; ctx.fillRect(X + 2 * e, Y + 3 * e, 14 * e, 70 * e); ctx.drawImage(D, X, Y, D.width * e, D.height * e); ctx.restore(); T0(); } }
function papEtiquetaMundoSK(put_, t, x, y, z, o = {}) { const n = o.n ?? 1, st = papEtiquetaEstadoSK(t, { giro: 0, pulgar: false, esquina: 0, ...o }), an = o.cara ? 1 : Math.cos(st.giro * Math.PI), cara = o.cara || (an >= 0 ? 'frente' : 'dorso');
  papEnMundoSK(put_, papEtiquetaLienzoSK(n, cara, st, o), x, y, z, { cm: o.cm ?? .2, ancho: an, a: o.a, zs: o.zs ?? z - 3, rot: o.rot }); }

/* =====================================================================
   4 · LAS MONEDAS DE HVÍTMARK Y EL ÁBACO
   papMonedasSK(put_, t, x, y, z, o) → R: las sesenta monedas de las dos bolsas de Brann en el mostrador, centradas en (x, alto y, z).
     De serie por las marcas: SKABO.vuelca (caen de o.boca [x, alto, z] en 0,9 s y hacen un montón), SKABO.muerde (la moneda 0 desaparece del
     montón de .muerde −0,5 a +1,5: la tiene la Recolectora en la boca; R.mordida es su sitio), SKABO.cuenta / .pila2 / .pila3 (en cada una se
     juntan diecinueve en una pila y la pila se aparta hacia o.pilas[k]), SKABO.tresmonedas (quedan tres, entre ellas la mordida),
     SKABO.selleva (las tres se van hacia el fondo, hacia ella, en 0,6 s) y o.hasta (de serie SKABO.impreso −0,6: las pilas se retiran también).
     o.pilas: [[dx, dz]×3] (cm desde el centro; de serie a la izquierda y hacia el fondo) · o.lleva [dx, dz] (adónde se van: [0, 30]) · o.k · o.zs.
     Una moneda mide 2,5 cm. La moneda de cerca: papInsertoPintaSK('moneda', { que: { mordida } }).
   papAbacoSK(put_, t, x, y, z, o): el ábaco de frascos pequeños (32 × 22 cm, de pie en el mostrador): cuatro varillas de siete frasquitos, cada
     uno con la luz de un mundo. De SKABO.abaco a SKABO.total la Recolectora pasa dieciocho (diez piezas, siete estancias y el polvo). o.f fuerza
     cuántos van pasados (0…18). → { f, ultimo [x, alto, z] (el último frasquito que se ha movido: donde va su dedo) }.
   ===================================================================== */
const PAP_MON_N_SK = 60;
function papMonedaSprSK(tp) { return papSprSK('moneda', tp, () => { const D = [[12, 5], [10, 7], [11, 3]][tp], [c, g] = papLzSK(D[0], D[1]), R = (x, y, w, h, col) => papRSK(g, x, y, w, h, col);
  if (tp === 2) { R(0, 0, 11, 3, '#8c909c'); R(0, 0, 11, 1, '#e4e8f0'); for (let x = 1; x < 11; x += 2) R(x, 1, 1, 1, '#b8bcc8'); }
  else { const [w, h] = D; for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) { const u = (x + .5) / w * 2 - 1, v = (y + .5) / h * 2 - 1; if (u * u + v * v > 1.05) continue; R(x, y, 1, 1, u * u + v * v > .6 ? (v > 0 ? '#80848f' : '#dadee8') : u + v < -.3 ? '#eef1f7' : '#b4b8c4'); }
    R(Math.floor(w / 2), 1, 1, h - 2, '#80848f'); }
  return c; }); }
function papPilaSprSK(n) { return papSprSK('pila', n, () => { const [c, g] = papLzSK(12, n + 4); for (let k = 0; k < n; k++) { const y = n + 1 - k; papRSK(g, 0, y, 12, 1, k % 2 ? '#9a9eaa' : '#b8bcc8'); papRSK(g, 0, y, 1, 1, '#70747f'); papRSK(g, 11, y, 1, 1, '#70747f'); if (hsh(k, 3) < .3) papRSK(g, 3 + Math.floor(hsh(k, 4) * 6), y, 2, 1, '#e4e8f0'); }
  for (let y = 0; y < 3; y++) for (let x = 0; x < 12; x++) { const u = (x + .5) / 6 - 1, v = (y + .5) / 1.5 - 1; if (u * u + v * v <= 1.1) papRSK(g, x, y, 1, 1, v < 0 ? '#eef1f7' : '#c8ccd6'); } return c; }); }
function papMonedasSK(put_, t, x, y, z, o = {}) { const A = typeof SKABO !== 'undefined' ? SKABO : null, N = PAP_MON_N_SK, k = o.k ?? 1;
  if (A && t < A.vuelca) return { mordida: null, quedan: N };
  const boca = o.boca || [x - 6, y + 22, z - 8], pilas = o.pilas || [[-24, 8], [-30, 3], [-36, 9]], lleva = o.lleva || [0, 30], hasta = o.hasta ?? (A ? A.impreso - .6 : 1e9);
  const tk = A ? [A.cuenta, A.pila2, A.pila3] : [1e9, 1e9, 1e9], orden = Array.from({ length: N }, (_, i) => i).filter(i => i).sort((a, b) => hsh(a, 9) - hsh(b, 9)); orden.push(0);
  const C = [], pos = i => { const r = Math.sqrt(hsh(i, 1)) * 12 * k, a = hsh(i, 2) * 6.283; return [x + Math.cos(a) * r, y + (1 - r / (12 * k)) * 3 * k + hsh(i, 3) * .5, z + Math.sin(a) * r * .6]; };
  let quedan = 0;
  orden.forEach((i, rank) => { const p = pos(i), tl = A ? A.vuelca + .12 + .78 * Math.pow(i / N, .8) : -1e9; let X = p[0], Y = p[1], Z = p[2], al = 1, tp = hsh(i, 4) < .5 ? 0 : hsh(i, 4) < .8 ? 1 : 2;
    if (t < tl) { const f = 1 - (tl - t) / .3; if (f < 0) return; X = boca[0] + (p[0] - boca[0]) * f; Z = boca[2] + (p[2] - boca[2]) * f; Y = boca[1] + (p[1] - boca[1]) * f + Math.sin(f * 3.14) * 3; tp = Math.floor(t * 20 + i) % 3; }
    if (i === 0 && A && t > A.muerde - .5 && t < A.muerde + 1.5) return;
    const pk = Math.floor(rank / 19); if (pk < 3 && t >= tk[pk]) { const f = papSegSK(t, tk[pk], tk[pk] + .35); if (f >= 1) return; X += (x - 8 - X) * f; Z += (z + 2 - Z) * f; Y += (y - Y) * f; }
    if (pk >= 3 && A && t >= A.selleva) { const f = papSegSK(t, A.selleva, A.selleva + .6); X += lleva[0] * f; Z += lleva[1] * f; al = 1 - papSegSK(t, A.selleva + .35, A.selleva + .6); if (al <= 0) return; }
    if (pk >= 3) quedan++; C.push([X, Y, Z, papMonedaSprSK(tp), al]); });
  for (let q = 0; q < 3; q++) { if (t < tk[q] + .35) continue; const f = papSuSK(papSegSK(t, tk[q] + .35, tk[q] + .85)), fo = papSegSK(t, hasta, hasta + .5); if (fo >= 1) continue;
    const X = x - 8 + (x + pilas[q][0] * k - (x - 8)) * f + lleva[0] * fo, Z = z + 2 + (z + pilas[q][1] * k - (z + 2)) * f + lleva[1] * fo; C.push([X, y, Z, papPilaSprSK(19), 1 - fo, true]); }
  put_(o.zs ?? z, () => { C.sort((a, b) => b[2] - a[2] || a[1] - b[1]); ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0);
    for (const [X, Y, Z, S, al, pila] of C) { if (Z - CAM.z < 12) continue; const [e, suave] = papEscSK(.25 * k, Z), p = pxFoot(X, Y, Z); ctx.imageSmoothingEnabled = suave; ctx.globalAlpha = al;
      ctx.drawImage(S, Math.round(p[0] - S.width * e / 2), Math.round(p[1] - (pila ? S.height - 1 : S.height / 2) * e), S.width * e, S.height * e); }
    ctx.restore(); T0(); });
  return { mordida: pos(0), quedan }; }
const PAP_ABACO_SEC_SK = [0, 0, 0, 0, 0, 0, 0, 1, 1, 1, 2, 2, 2, 2, 2, 2, 2, 3];
function papAbacoDibSK(fq) { return papSprSK('abaco', fq, () => { const [c, g] = papLzSK(128, 88), R = (x, y, w, h, col) => papRSK(g, x, y, w, h, col), cnt = [0, 0, 0, 0];
  R(0, 0, 128, 84, '#3a2418'); R(4, 4, 120, 76, '#1c140e'); R(1, 1, 126, 1, '#6a4630'); R(1, 1, 1, 82, '#5a3a28'); R(0, 84, 128, 4, '#2a1a12'); R(6, 84, 6, 4, '#4a3020'); R(116, 84, 6, 4, '#4a3020');
  const mov = PAP_ABACO_SEC_SK.map((r, j) => { const q = cnt[r]++; return [r, q, papSuSK(papClSK((fq - j) / .7))]; });
  for (let r = 0; r < 4; r++) { const yy = 14 + r * 18; R(4, yy, 120, 1, '#c8a050'); R(4, yy + 1, 120, 1, '#7a5a28');
    for (let q = 0; q < 7; q++) { const m = mov.find(v => v[0] === r && v[1] === q), u = m ? m[2] : 0, X = Math.round(56 + q * 9.5 + (8 + q * 9.5 - (56 + q * 9.5)) * u), M = papMundoSK(q + 1);
      R(X + 1, yy - 7, 6, 2, '#8a6a48'); R(X, yy - 5, 8, 11, '#2a3038'); R(X + 1, yy - 4, 6, 9, papCssSK(M.col, .55 + .45 * (u > .5 ? 1 : .3))); R(X + 1, yy - 4, 1, 6, 'rgba(255,255,255,.6)'); R(X + 2, yy + 3, 4, 1, papCssSK(M.col2)); } }
  c.pie = [64, 87]; c.cm = .25; c.ancho = 32; return c; }); }
function papAbacoSK(put_, t, x, y, z, o = {}) { const A = typeof SKABO !== 'undefined' ? SKABO : null, f = o.f ?? (A ? papSegSK(t, A.abaco, A.total - .1) * 18 : 0), fq = Math.round(f * 4) / 4;
  papSprPonSK(put_, papAbacoDibSK(fq), x, y, z, o); const j = Math.min(17, Math.max(0, Math.floor(f))), r = PAP_ABACO_SEC_SK[j], k = o.k ?? 1;
  return { f, ultimo: [x + (-56 + 8 + PAP_ABACO_SEC_SK.slice(0, j).filter(v => v === r).length * 9.5 + 4) * .25 * k, y + (87 - 14 - r * 18) * .25 * k, z] }; }

/* =====================================================================
   6 · EL FRASCO DE LA OREJA (120 × 190 px de dibujo)
   papFrascoOrejaSK(put_, t, x, y, z, o): en el mostrador, apoyado en (x, alto y, z); 15 cm de alto (o.cm .08). papFrascoPintaSK(t, o): el inserto
     (con su fondo: la ventanilla en penumbra y el mostrador; o.fondo false para ponerlo sobre la escena; o.esc 3; o.x, o.y).
     De serie por las marcas (o se fuerza cada cosa, 0…1): o.rosa (SKVER.rosa, 2,4 s: algo pequeño y rosa aparece despacio detrás del cristal gordo,
     que lo deforma), o.tapa (SKVER.tapa, 1,4 s: la tapa baja y se enrosca sola), o.etiqueta (SKVER.etiqueta, 2 s: la etiqueta en blanco escribe sola
     «Oreja izq.»), o.luz (desde SKVER.etiqueta: la luz cálida de este almacén, como los otros diez), o.vuelta (SKVER.alarga +0,4 → +1,5: SKI le da
     media vuelta al frasco; la etiqueta se va por detrás y a través del cristal se ve su reverso, con el garabato).
   ===================================================================== */
function papFrascoEstadoSK(t, o = {}) { const V = typeof SKVER !== 'undefined' ? SKVER : null, f = (k, a, d) => o[k] ?? (V ? papSegSK(t, V[a], V[a] + d) : 1);
  return { rosa: papQSK(f('rosa', 'rosa', 2.4), 24), tapa: papQSK(f('tapa', 'tapa', 1.4), 16), etiqueta: papQSK(f('etiqueta', 'etiqueta', 2), 20), luz: papQSK(f('luz', 'etiqueta', .6), 8), vuelta: papQSK(o.vuelta ?? (V ? papSegSK(t, V.alarga + .4, V.alarga + 1.5) : 0), 16) }; }
function papOrejaBlobSK() { if (PAP_SK.tex.oreja) return PAP_SK.tex.oreja; const [c, g] = papLzSK(40, 44);
  for (let pass = 0; pass < 4; pass++) { const r = 4 - pass; g.globalAlpha = .25 + pass * .2;
    for (let y = 0; y < 44; y++) for (let x = 0; x < 40; x++) { const u = (x - 20) / 13, v = (y - 22) / 18, d = u * u + v * v, ang = Math.atan2(v, u);
      const fuera = d < 1 + r * .08 && !(u > .15 && Math.abs(v) < .38 - u * .1), dentro = d < .42 && d > .14 && ang > -2.4 && ang < 1.9;
      if (fuera) { g.fillStyle = dentro ? '#c8667a' : d > .75 ? '#e8909e' : u < -.3 ? '#f8c0c4' : '#f0a6b0'; g.fillRect(x, y, 1, 1); } } }
  g.globalAlpha = 1; return (PAP_SK.tex.oreja = c); }
function papFrascoDibSK(_, o = {}) { const st = { rosa: o.rosa ?? 1, tapa: o.tapa ?? 1, etiqueta: o.etiqueta ?? 1, luz: o.luz ?? 0, vuelta: o.vuelta ?? 0 };
  return papSprSK('frasco', st, () => { const [c, g] = papLzSK(120, 190), R = (x, y, w, h, col) => papRSK(g, x, y, w, h, col), T = PAP_TINTA_SK, x0 = 16, x1 = 104, y0 = 40, y1 = 184, a = st.vuelta * Math.PI, an = Math.cos(a);
    const cuerpo = (fn) => { for (let y = y0; y < y1; y++) { const m = y > y1 - 8 ? Math.round(Math.pow((y - (y1 - 8)) / 8, 2) * 6) : 0; fn(y, x0 + m, x1 - m); } };
    const etiq = (dorso) => { const [lc, lg] = papLzSK(84, 34); papPapelDibSK(lg, 0, 0, 84, 34, dorso ? '#e4d8b6' : PAP_PAPEL_SK.crema, PAP_PAPEL_SK.cremaS, PAP_PAPEL_SK.cremaL, 111, dorso ? 50 : 90);
      if (dorso) { papGarabatoSK(lg, 6, 4, 72, 26, { col: T.vieja, sem: 11 }); } else { lg.fillStyle = T.rojaO; lg.fillRect(3, 3, 78, 1); lg.fillRect(3, 30, 78, 1); lg.fillRect(3, 3, 1, 28); lg.fillRect(80, 3, 1, 28);
        papManoSK(lg, 'Oreja izq.', 12, 11, { col: T.rec, incl: .22, temb: .45, sem: 11, n: st.etiqueta * 10, fresco: st.etiqueta < 1 ? '#8a4a7a' : null }); }
      return lc; };
    /* la luz de dentro (este almacén) */ if (st.luz > 0) { const M = papMundoSK(5); cuerpo((y, a0, b0) => R(a0 + 3, y, b0 - a0 - 6, 1, papCssSK(M.col, .22 * st.luz * (1 - Math.abs(y - 110) / 90)))); }
    /* el fondo del vidrio */ cuerpo((y, a0, b0) => { R(a0, y, b0 - a0, 1, 'rgba(70,86,96,.22)'); R(b0 - 9, y, 5, 1, 'rgba(30,40,50,.18)'); });
    /* la etiqueta por detrás, vista a través del cristal (el reverso: el garabato) */ if (an < 0) { const L = etiq(true), wv = Math.max(2, Math.round(84 * -an)), cx = 60 - Math.sin(a) * 26;
      g.globalAlpha = .62; for (let y = 0; y < 34; y++) { const dx = Math.round(Math.sin((y + 108) * .45) * 1.5); g.drawImage(L, 0, y, 84, 1, Math.round(cx - wv / 2) + dx, 108 + y, wv, 1); } g.globalAlpha = 1; R(16, 108, 88, 34, 'rgba(90,110,130,.18)'); }
    /* lo de dentro: algo pequeño y rosa, detrás del cristal gordo que lo deforma (aparece despacio) */ if (st.rosa > 0) { const B = papOrejaBlobSK(), s = .45 + .35 * papSuSK(st.rosa), bw = 40 * s * 1.25, bh = 44 * s, cx = 60 + Math.sin(a) * 4, cy = 170 - bh;
      g.globalAlpha = papClSK(st.rosa * 1.6) * .8; for (let y = 0; y < Math.round(bh); y++) { const sy = Math.floor(y / bh * 44), dx = Math.sin((cy + y) * .32) * 2.5 + Math.sin((cy + y) * .09) * 2, k2 = 1 + Math.sin((cy + y) * .21) * .08; g.drawImage(B, 0, sy, 40, 1, Math.round(cx - bw * k2 / 2 + dx), Math.round(cy + y), Math.round(bw * k2), 1); }
      g.globalAlpha = 1; R(48, 169, 24, 2, 'rgba(90,40,50,.18)'); }
    /* el cristal: paredes gordas, reflejos, el culo grueso y la boca */
    cuerpo((y, a0, b0) => { R(a0, y, 2, 1, '#5c6c74'); R(b0 - 2, y, 2, 1, '#4a5860'); R(a0 + 2, y, 3, 1, 'rgba(200,230,240,.35)'); R(b0 - 6, y, 3, 1, 'rgba(160,190,200,.25)'); if (y > 48 && y < 150) R(a0 + 9, y, 2, 1, 'rgba(255,255,255,.42)'); if (y > 60 && y < 96) R(a0 + 13, y, 1, 1, 'rgba(255,255,255,.3)'); });
    for (let y = y1 - 12; y < y1; y++) R(22, y, 76, 1, 'rgba(120,150,150,.3)'); R(22, y1 - 12, 76, 1, 'rgba(220,240,240,.5)');
    R(20, 32, 80, 10, '#6a7a82'); R(22, 33, 76, 8, 'rgba(180,210,220,.5)'); for (let x = 24; x < 96; x += 6) R(x, 34, 3, 1, '#4a5860'); R(18, 41, 84, 2, '#4a5860');
    /* la etiqueta por delante */ if (an >= 0) { const L = etiq(false), wv = Math.max(2, Math.round(84 * an)), cx = 60 + Math.sin(a) * 26; g.drawImage(L, Math.round(cx - wv / 2), 108, wv, 34); }
    /* la tapa, que baja girando y se enrosca */ { const u = papSuSK(st.tapa), ty = Math.round(24 - (1 - u) * 22), tl = Math.round((1 - u) * 4), fase = Math.floor(st.tapa * 24);
      for (let k = 0; k < 14; k++) { const yy = ty + k, sh = k < 3 ? '#d0d8e0' : k < 10 ? '#9aa4b0' : '#6a7480'; R(18 + (k < 2 ? 2 : 0), yy - Math.round(tl * (1 - k / 14)), 84 - (k < 2 ? 4 : 0), 1, sh); }
      for (let k = 0; k < 10; k++) { const xx = 20 + ((k * 9 + fase * 3) % 80); R(xx, ty + 4, 1, 8, '#5a6470'); R(xx + 1, ty + 4, 1, 8, '#c8d0d8'); } R(18, ty + 13, 84, 1, '#3a4450'); }
    c.pie = [60, 186]; c.cm = .08; c.ancho = 8; return c; }); }
function papFrascoOrejaSK(put_, t, x, y, z, o = {}) { const st = papFrascoEstadoSK(t, o), c = papFrascoDibSK(0, st), k = (o.cm ?? .08) / .08;
  if (st.luz > 0) put_((o.zs ?? z) + .5, () => { if (z - CAM.z < 12) return; const p = pxFoot(x, y + 8 * k, z), r = 26 * k * PS(z) * U, M = papMundoSK(5); ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalCompositeOperation = 'lighter';
    const gr = ctx.createRadialGradient(p[0], p[1], 0, p[0], p[1], r); gr.addColorStop(0, papCssSK(M.col, .22 * st.luz)); gr.addColorStop(1, papCssSK(M.col, 0)); ctx.fillStyle = gr; ctx.fillRect(p[0] - r, p[1] - r, 2 * r, 2 * r); ctx.restore(); T0(); });
  papSprPonSK(put_, c, x, y, z, { ...o, k }); return { tapa: [x, y + 14 * k, z], etiqueta: [x, y + 6 * k, z] }; }
function papFrascoPintaSK(t, o = {}) { const st = papFrascoEstadoSK(t, o), c = papFrascoDibSK(0, st), e = Math.max(1, Math.round((o.esc ?? 3) * H / 720)), cx = Math.round(W * (o.x ?? .5)), cy = Math.round(H * (o.y ?? .52));
  ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0);
  if (o.fondo !== false) { const gr = ctx.createLinearGradient(0, 0, 0, H); gr.addColorStop(0, '#1a1420'); gr.addColorStop(.7, '#2a1e1c'); gr.addColorStop(1, '#3a2618'); ctx.fillStyle = gr; ctx.fillRect(0, 0, W, H);
    const yb = cy + Math.round(c.height * e / 2) - 4 * e; ctx.fillStyle = '#4a3020'; ctx.fillRect(0, yb, W, H - yb); ctx.fillStyle = '#6a4630'; ctx.fillRect(0, yb, W, Math.max(2, e)); for (let k = 0; k < 9; k++) { ctx.fillStyle = 'rgba(30,18,10,.35)'; ctx.fillRect(0, yb + 6 * e + k * 9 * e, W, Math.max(1, e >> 1)); } }
  if (st.luz > 0) { const M = papMundoSK(5), r = 110 * e; ctx.globalCompositeOperation = 'lighter'; const gr = ctx.createRadialGradient(cx, cy, 0, cx, cy, r); gr.addColorStop(0, papCssSK(M.col, .18 * st.luz)); gr.addColorStop(1, papCssSK(M.col, 0)); ctx.fillStyle = gr; ctx.fillRect(cx - r, cy - r, 2 * r, 2 * r); ctx.globalCompositeOperation = 'source-over'; }
  ctx.fillStyle = 'rgba(8,6,12,.35)'; ctx.fillRect(cx - 44 * e, cy + Math.round(c.height * e / 2) - 5 * e, 88 * e, 3 * e);
  ctx.imageSmoothingEnabled = false; ctx.globalAlpha = o.a ?? 1; ctx.drawImage(c, cx - Math.round(c.width * e / 2), cy - Math.round(c.height * e / 2), c.width * e, c.height * e); ctx.restore(); T0(); }

/* =====================================================================
   7 · LA GRIETA DEL BOCADILLO DE GRÍMR
   El bocadillo de piedra (familia 'runas') se agrieta desde SKHUE.crac: grietaGrimrSK(t) 0 → 1 (una grieta que baja desde el canto de arriba
   por el hueco entre el retrato y el texto, con una rama por la banda de runas) → 2 (desde SKPRE.pierdan: llega hasta abajo, echa ramas por
   la banda de abajo y salta un desconchón del canto). Al abrirse suelta polvo de piedra; por dentro late en ámbar con las runas.
   Se engancha SOLA al cargar (envuelve BOCADILLO_FAMILIAS.runas.vivoAlto, que el motor llama en cada cuadro dentro del bocadillo): no hace
   falta tocar 99_pelicula.js. papGrietaSK(t) existe por si acaso: solo (re)engancha, no pinta; es inofensivo llamarlo en cada cuadro.
   ===================================================================== */
/* los trazos, en unidades del bocadillo (205 × 50 a 720p): [l0, l1, [[x, y]…]] (se trazan de l0 a l1 del nivel de la grieta) */
const PAP_GRIETA_SK = [
  [0, .75, [[46, 0], [45, 3], [47, 6], [46, 9], [44, 12], [45, 15], [47, 18], [46, 21], [44, 24], [45, 27]]],
  [.3, .95, [[47, 6], [50, 5], [54, 6], [58, 4], [62, 5]]],
  [.5, 1, [[44, 12], [41, 14], [39, 13]]],
  [1, 1.6, [[45, 27], [46, 30], [44, 33], [45, 36], [47, 39], [46, 42], [44, 45], [45, 48], [46, 50]]],
  [1.2, 1.7, [[46, 21], [42, 23], [40, 26]]],
  [1.4, 2, [[45, 48], [49, 47], [54, 48], [59, 46], [64, 47], [70, 46], [74, 47]]],
  [1.5, 2, [[62, 5], [67, 6], [73, 4], [78, 5]]]];
function papGrietaPxSK() { if (PAP_SK.tex.grieta) return PAP_SK.tex.grieta; const L = [];
  for (const [l0, l1, P] of PAP_GRIETA_SK) { const pts = []; for (let i = 1; i < P.length; i++) { const [ax, ay] = P[i - 1], [bx, by] = P[i], n = Math.max(Math.abs(bx - ax), Math.abs(by - ay), 1); for (let s = i > 1 ? 1 : 0; s <= n; s++) pts.push([Math.round(ax + (bx - ax) * s / n), Math.round(ay + (by - ay) * s / n)]); }
    pts.forEach((q, k) => L.push([q[0], q[1], l0 + (l1 - l0) * k / Math.max(1, pts.length - 1)])); }
  return (PAP_SK.tex.grieta = L); }
function papGrietaZSK(Z) { if (typeof grietaGrimrSK !== 'function') return; const g = Z.g, p = Z.p, t = Z.t, lv = grietaGrimrSK(t); if (!(lv > 0)) return;
  const sx = Math.max(.5, Z.wu / 205), px = (x, y, w, h, col) => { g.fillStyle = col; g.fillRect(Z.x + Math.round(x * p), Z.y + Math.round(y * p), Math.max(1, Math.round(w * p)), Math.max(1, Math.round(h * p))); };
  const ga = g.globalAlpha, pul = .5 + .5 * Math.sin(t * 2.1), amb = lv > 1 ? .25 + .25 * pul : .08 + .1 * pul, Lp = papGrietaPxSK(), xx = x => Math.min(Z.wu - 2, x * (x > 50 ? sx : 1)), lq = Math.round(lv * 40) / 40;
  /* la grieta va en dos capas en caché (la piedra rota y el ámbar de dentro), por nivel cuantizado y medidas del bocadillo: aquí solo se ponen */
  const capa = am => papCacheSK(PAP_SK.spr, 'grieta' + [Z.wu, Z.hu, p, lq, am], () => { const [c, q] = papLzSK(Z.wu * p, Z.hu * p), P = (x, y, col) => { q.fillStyle = col; q.fillRect(Math.round(x * p), Math.round(y * p), p, p); };
    for (const [x, y, l] of Lp) { if (lq < l || y > Z.hu) continue; const X = xx(x); if (am) { if ((x + y) % 3 === 0) P(X, y, 'rgb(252,182,60)'); continue; } P(X + 1, y, 'rgba(160,162,172,.75)'); P(X - 1, y, 'rgba(12,10,16,.5)'); P(X, y, '#121016'); }
    /* el desconchón: un trozo de canto que ha saltado (hundido, con el borde de abajo a la luz) */
    const ch = papSegSK(lq, 1.3, 1.8); if (ch > 0 && !am) { const wc = Math.round(11 * ch); for (let i = 0; i < wc; i++) { const d = i < 2 || i > wc - 3 ? 1 : i < 4 || i > wc - 5 ? 2 : 3; q.fillStyle = '#1e1c24'; q.fillRect((35 + i) * p, 0, p, d * p); P(35 + i, d, 'rgba(170,172,182,.85)'); } }
    return c; }, 260);
  g.drawImage(capa(0), Z.x, Z.y); g.globalAlpha = ga * amb; g.drawImage(capa(1), Z.x, Z.y); g.globalAlpha = ga;
  /* el polvo al abrirse (en SKHUE.crac y en SKPRE.pierdan) */
  for (const t0 of [typeof SKHUE !== 'undefined' ? SKHUE.crac : null, typeof SKPRE !== 'undefined' ? SKPRE.pierdan : null]) { if (t0 === null) continue; const e = t - t0; if (e < 0 || e > 1.4) continue;
    for (let q = 0; q < 20; q++) { const pt = Lp[Math.floor(hsh(q, t0 | 0) * Lp.length)]; if (pt[2] > lv) continue; const X = xx(pt[0]) + (hsh(q, 3) - .5) * 6 * e, Y = pt[1] + e * e * 30 * (.4 + hsh(q, 4)) + e * 4; if (Y > Z.hu + 6) continue;
      g.globalAlpha = ga * (1 - e / 1.4); px(X, Y, 1, 1, hsh(q, 5) < .5 ? '#c8c6ce' : '#9a98a0'); } g.globalAlpha = ga; } }
function papGanchoSK() { if (PAP_SK.gancho) return true; if (typeof BOCADILLO_FAMILIAS === 'undefined' || !BOCADILLO_FAMILIAS.runas) return false;
  const F = BOCADILLO_FAMILIAS.runas, prev = F.vivoAlto; F.vivoAlto = function (Z, K) { if (prev) prev.call(this, Z, K); try { papGrietaZSK(Z); } catch (er) { if (!PAP_SK.aviso) { PAP_SK.aviso = 1; console.warn('papGrietaZSK', er); } } };
  PAP_SK.gancho = true; return true; }
function papGrietaSK(t) { return papGanchoSK(); }
if (typeof SKCOT !== 'undefined') papGanchoSK();

/* =====================================================================
   8 · LOS TIEMPOS DE SERIE: papTiemposSK(t) → las opciones de cada papel en t según las marcas, para pasarlas tal cual:
     { contrato1: { cual 1, firma, runa } (SKHUE.firma / .runa, 1,6 s cada una) · contrato2: { cual 2, firma, runa } (SKPRE.firma / .runa, 1 s:
       la segunda vez, más deprisa) · pedido: { u, sello } (SKPED.escribe 1,5 s «Un espejo.»; .escribe2 1,8 s «De cuerpo entero.»; .sella) ·
       acta: { n } (desde SKPRE.acta, los cuatro primeros renglones; .paraque, .pierdan y .sies, uno cada una) · decimo: { u } (SKSIT.escribe, 2,4 s) ·
       vuelvo: { polvo } · etiqueta: papEtiquetaEstadoSK(t) · giro2 / giro3 (la vuelta de las etiquetas de SKCOT.siguiente y .otro, 0,5 s) ·
       frasco: papFrascoEstadoSK(t) · moneda: { mordida } (SKABO.muerde) · grieta: grietaGrimrSK(t) }
     Ejemplo: papInsertoPintaSK('contrato8', { que: papTiemposSK(t).contrato2, esc: 2.4 }).
   ===================================================================== */
function papTiemposSK(t) { const S = (o, k, d) => typeof o !== 'undefined' && o && o[k] !== undefined ? papSegSK(t, o[k], o[k] + d) : 0, q = (v, n = 24) => papQSK(v, n);
  const hu = typeof SKHUE !== 'undefined' ? SKHUE : null, pr = typeof SKPRE !== 'undefined' ? SKPRE : null, pe = typeof SKPED !== 'undefined' ? SKPED : null, si = typeof SKSIT !== 'undefined' ? SKSIT : null, co = typeof SKCOT !== 'undefined' ? SKCOT : null, ab = typeof SKABO !== 'undefined' ? SKABO : null;
  return { contrato1: { cual: 1, firma: q(S(hu, 'firma', 1.6)), runa: q(S(hu, 'runa', 1.6)) }, contrato2: { cual: 2, firma: q(S(pr, 'firma', 1)), runa: q(S(pr, 'runa', 1)) },
    pedido: { u: q(S(pe, 'escribe', 1.5) * .5 + S(pe, 'escribe2', 1.8) * .5, 40), sello: q(S(pe, 'sella', .35), 8) },
    acta: { n: Math.round((S(pr, 'acta', 5) * 4 + S(pr, 'paraque', 1.4) + S(pr, 'pierdan', 1.4) + S(pr, 'sies', 1.2)) * 14) / 14 }, decimo: { u: q(S(si, 'escribe', 2.4)) }, vuelvo: { polvo: 1 },
    etiqueta: papEtiquetaEstadoSK(t), giro2: papSuSK(S(co, 'siguiente', .5)), giro3: papSuSK(S(co, 'otro', .5)), frasco: papFrascoEstadoSK(t), moneda: { mordida: q(S(ab, 'muerde', .25), 4) },
    grieta: typeof grietaGrimrSK === 'function' ? grietaGrimrSK(t) : 0 }; }
/* la carga: los lienzos que no dependen de t (para que el primer cuadro de cada escena no tropiece) */
if (typeof SKCOT !== 'undefined' && typeof LOAD_SK !== 'undefined') LOAD_SK.push(['Papeles y facturas…', () => { papGarabatoPtsSK(); papTiraTexSK(); papGrietaPxSK(); papOrejaBlobSK(); papTimbreDibSK(0, true); papRolloDibSK('quieto', 0);
  papFacturaBaseSK(papFacturaEstadoSK(0)); for (let n = 1; n <= 10; n++) { papInsertoSK('etiqueta', { n, cara: 'frente', polvo: 0, pulgar: false, pulgarX: 126, pulgarY: 18, pulgarR: 14, pulgarAng: -.3, esquina: 0 }); } papGanchoSK(); }]);
/* LOS SITIOS EN LA VENTANILLA DE E7 (venVentanillaSK, vista 'fuera', coordenadas de la nave): papSitiosSK(D) → { timbre, papel, monedas, frasco,
   pedido, lapiz, hoja, abaco, manguitos } ([x, alto, z]; papel trae además ancho y alto; papelCm y papelRot: cómo poner 'vuelvo' en su sitio, con
   venVentanillaSK(…, { papel: false, timbre: false })). Lo que va DETRÁS del cristal (z > 1650: la hoja en alto,
   el ábaco, los manguitos) se pone con D.putDentro(put_) para que lo recorte el hueco de la ventanilla. Con D (el que devuelve el decorado) se toman
   sus anclas tal cual; sin D, las mismas medidas de VEN_V_SK. Para el pie de la Recolectora y SKI, D.sitios. */
function papSitiosSK(D) { const V = typeof VEN_V_SK !== 'undefined' ? VEN_V_SK : null, tim = (D && D.timbre) || (V ? V.TIMBRE : [1042, 96, 1630]), pa = (D && D.papel) || (V ? [V.PAPEL[0], V.PAPEL[1], V.PAPEL[2] - 2, V.PAPEL[3], V.PAPEL[4]] : [981, 166, 1648, 26, 18]);
  return { timbre: tim, papel: pa, papelCm: pa[3] / 200, papelRot: -.04, monedas: [1000, 96, 1626], frasco: [1024, 96, 1628], pedido: [996, 96, 1630], lapiz: [968, 96, 1636], hoja: [1010, 150, 1690], abaco: [1012, 96, 1684], manguitos: [1056, 96, 1690] }; }
