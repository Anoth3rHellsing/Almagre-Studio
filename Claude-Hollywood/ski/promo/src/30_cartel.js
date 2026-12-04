/* =====================================================================
   SKI · LA IMAGEN PROMOCIONAL · EL CARTEL (key art)
   LA IDEA: tres mundos cortados a tajos (como el logo, que lleva su tajo en diagonal), y en medio, de pie sobre un charco de éter que los
   une a los tres, SKI en pose de héroe con la peor espada de todos los mundos (Ganga: oxidada, doblada y con un lazo rosa) alzada como
   si fuera la buena. Detrás de su cabeza, el anillo de runas de Grímr encendido: el punto focal es la máscara. A sus pies Brusca masca
   un contrato; al otro lado Pliego le presenta otro. En el charco, los frascos del almacén con sus etiquetas (el hilo largo).
   LA LUZ: luna fría por la izquierda (Hvítmark), sol de tarde por la derecha (el Mar de Dunas), ámbar de la máscara en el centro.
   Cada formato se recompone (no se recorta): FORMATOS_PRS[n].lay() da los sitios en función de W y H.
   Todo es pixel art en la misma retícula (una celda = un píxel de los personajes); lo que no es píxel (luces y velos) son degradados.
   ===================================================================== */
const FORMATOS_PRS = {
  /* EL PRINCIPAL (1920 × 1080): el logo arriba a la izquierda, sobre la noche de Hvítmark; SKI en el centro; Pliego y los frascos a la derecha */
  '16x9': { tam: [1920, 1080], lay: (v) => { const c = Math.round(H / 104);
    return { cell: c, suelo: H * .875, cortes: [[.49, .4], [.79, .71]], desliz: 1.4,
      paneles: [{ mundo: 'nadie', dx: -.2, dy: -.02, k: 1.12 }, { mundo: v || 'bosqueNoche', dx: 0, dy: .06, k: 1.16 }, { mundo: 'dunas', dx: .17, dy: -.07, k: 1.1 }],
      ski: { x: W * .6 }, brusca: { x: W * .47, k: .72 }, pliego: { x: W * .79, flip: true, k: .72 }, frascos: [{ x: W * .91, n: 3, k: .58 }],
      logo: { x: W * .045, y: H * .25, cell: Math.round(H / 64), align: 'izq' }, frase: { x: W * .045, y: H * .45, ancho: W * .33, align: 'izq' },
      cartela: [{ i: 0, x: W * .045, y: H * .6, ancho: W * .33, align: 'izq' }, { i: 1, x: W * .045, ancho: W * .3, align: 'izq', k: .67 }],
      velo: [['izq', .8, .45], ['arriba', .3, .3]] }; } },
  /* EL FEED DE INSTAGRAM (1080 × 1350): la frase arriba, el reparto en medio y el logo abajo, sobre el charco */
  '4x5': { tam: [1080, 1350], lay: (v) => { const c = Math.round(H / 166);
    return { cell: c, suelo: H * .6, cortes: [[.38, .27], [.73, .62]], desliz: 1.4,
      paneles: [{ mundo: 'nadie', dx: -.45, dy: -.06, k: 1.12 }, { mundo: v || 'bosqueNoche', dx: 0, dy: .05, k: 1.12 }, { mundo: 'dunas', t: 22, dx: .16, dy: -.16, k: 1.12 }],
      ski: { x: W * .55 }, brusca: { x: W * .33, k: .72 }, pliego: { x: W * .82, flip: true, k: .72 }, frascos: [{ x: W * .09, y: H * .6 + c * 3, n: 1, k: .75 }, { x: W * .91, y: H * .6 + c * 4, n: 2, desde: 0, k: .62 }],
      logo: { x: W * .5, y: H * .755, cell: Math.round(W / 70), align: 'centro' }, frase: { x: W * .5, y: H * .05, ancho: W * .7, align: 'centro' },
      cartela: [{ i: 0, x: W * .5, y: H * .9, ancho: W * .82, align: 'centro' }, { i: 1, x: W * .5, ancho: W * .6, align: 'centro', k: .67 }],
      velo: [['arriba', .75, .22], ['abajo', .7, .42]] }; } },
  /* LAS HISTORIAS (1080 × 1920): el logo arriba, la frase, el reparto grande y la cartela sobre el charco (lejos de los bordes, donde van los botones) */
  '9x16': { tam: [1080, 1920], lay: (v) => { const c = Math.round(H / 168);
    return { cell: c, suelo: H * .83, cortes: [[.42, .26], [.76, .6]], desliz: 1.4,
      paneles: [{ mundo: 'nadie', dx: -.45, dy: 0, k: 1.1 }, { mundo: v || 'bosqueNoche', dx: 0, dy: .04, k: 1.1 }, { mundo: 'dunas', t: 22, dx: .05, dy: -.12, k: 1.1 }],
      ski: { x: W * .56 }, brusca: { x: W * .3, k: .72 }, pliego: { x: W * .83, flip: true, k: .72 }, frascos: [{ x: W * .1, y: H * .83 + c * 3, n: 1, k: .7 }, { x: W * .9, y: H * .83 + c * 4, n: 2, desde: 0, k: .6 }],
      logo: { x: W * .5, y: H * .165, cell: Math.round(W / 56), align: 'centro' }, frase: { x: W * .5, y: H * .27, ancho: W * .66, align: 'centro' },
      cartela: [{ i: 0, x: W * .5, y: H * .9, ancho: W * .84, align: 'centro' }, { i: 1, x: W * .5, ancho: W * .6, align: 'centro', k: .67 }],
      velo: [['arriba', .85, .42], ['abajo', .6, .2]] }; } },
  /* EL BANNER DE YOUTUBE (2560 × 1440): todo lo que importa, dentro de la zona segura central de 1546 × 423; fuera, solo los mundos y el charco */
  banner: { tam: [2560, 1440], lay: (v) => { const S = zonaSeguraPRS(), c = Math.max(2, Math.round(S.h / 78));
    return { cell: c, suelo: S.y1 - S.h * .03, cortes: [[.45, .405], [.625, .58]], desliz: 1.4, segura: S,
      paneles: [{ mundo: 'nadie', dx: -.08, dy: .04, k: 1.1 }, { mundo: v || 'bosqueNoche', dx: 0, dy: .06, k: 1.12 }, { mundo: 'dunas', dx: .1, dy: -.02, k: 1.1 }],
      ski: { x: S.x0 + S.w * .545 }, brusca: { x: S.x0 + S.w * .45, k: .72 }, pliego: { x: S.x0 + S.w * .645, flip: true, k: .72 }, frascos: [{ x: S.x0 + S.w * .725, n: 1, desde: 2, k: .6 }],
      logo: { x: S.x0 + S.w * .015, y: S.y0 + S.h * .56, cell: Math.round(S.h / 32), align: 'izq' },
      frase: { x: S.x1 - S.w * .015, y: S.y0 + S.h * .2, ancho: S.w * .24, align: 'der', lineas: ['EL PEOR', 'MERCENARIO DE', 'TODOS LOS MUNDOS'] },
      cartela: [{ i: 0, x: S.x1 - S.w * .015, y: S.y0 + S.h * .55, ancho: S.w * .26, align: 'der' }, { i: 1, x: S.x1 - S.w * .015, ancho: S.w * .2, align: 'der', k: .67 }],
      velo: [['izq', .55, .45], ['der', .55, .45]] }; } },
};
/* la zona segura del banner de YouTube: 1546 × 423 en el centro de 2560 × 1440 (a escala si el lienzo es otro) */
function zonaSeguraPRS() { const k = W / 2560, w = 1546 * k, h = 423 * k; return { x0: (W - w) / 2, y0: (H - h) / 2, x1: (W + w) / 2, y1: (H + h) / 2, w, h }; }
/* LAS FRASES (la elegida y las otras dos que se probaron) */
const FRASES_PRS = { peor: ['EL PEOR MERCENARIO', 'DE TODOS LOS MUNDOS'], anota: ['CADA HERIDA', 'SE ANOTA.'], cobra: ['LA MÁSCARA CURA.', 'LA MÁSCARA COBRA.'] };
const FRASE_PRS = 'peor';
const CARTELA_PRS = ['NUEVO CAPÍTULO CADA DOS SEMANAS · MARTES 20:00', 'UNA SERIE DE ALMAGRE STUDIOS'];

/* =====================================================================
   LOS SPRITES: el cuadro del reparto, con la luz horneada a su resolución (para que la luz también sea píxel) y puesto con su pie en el suelo
   ===================================================================== */
const SPR_PRS = {};
/* el borde de la silueta por un lado: los píxeles (contorno incluido) que tienen vacío (transparente) a ese lado, hasta n de hondo */
function siluetaPRS(c, lado, n = 1) { const k = 'sil:' + lado + n; c._prs = c._prs || {}; if (c._prs[k]) return c._prs[k];
  const G = c.grid, w = c.width, h = c.height, d = { izq: [-1, 0], der: [1, 0], arriba: [0, -1], abajo: [0, 1], arribaIzq: [-1, -1], arribaDer: [1, -1] }[lado] || [0, -1];
  const ch = (x, y) => { const r = G[y]; return (r && r[x]) || '.'; };
  /* el píxel de dentro del contorno que da al vacío por ese lado (pasando, como mucho, por el contorno K); n: cuántos píxeles hacia dentro */
  return (c._prs[k] = decPixSK(w, h, (x, y) => { const v = ch(x, y); if (v === '.' || v === 'K') return null;
    for (let i = 0; i < n; i++) { let s = 1 + i; if (i && ch(x + d[0] * i, y + d[1] * i) === 'K') break; while (s <= i + 3 && ch(x + d[0] * s, y + d[1] * s) === 'K') s++; if (ch(x + d[0] * s, y + d[1] * s) === '.') return [255, 255, 255]; }
    return null; })); }
/* un lienzo con la forma de m (su alfa) pintada de col */
function tintePRS(c, m, col) { const t = mk(c.width, c.height), g = t.getContext('2d'); g.drawImage(m || c, 0, 0); g.globalCompositeOperation = 'source-in'; g.fillStyle = cssc(col); g.fillRect(0, 0, c.width, c.height); return t; }
/* luces: [{ lado ('izq' | 'der' | 'arriba' | 'arribaIzq' | 'arribaDer' | null = todo), grosor, col, a, modo }] y o.grado: degradado vertical
   [[y0 (0…1 del alto), col, a], …] encima (source-atop) */
function spriteLuzPRS(id, f, luces = [], o = {}) { const k = id + JSON.stringify(f) + JSON.stringify(luces) + JSON.stringify(o.grado || 0); if (SPR_PRS[k]) return SPR_PRS[k];
  const c = elencoCanvas(id, f), out = mk(c.width, c.height), g = out.getContext('2d'); g.imageSmoothingEnabled = false; g.drawImage(c, 0, 0);
  if (o.grado) { g.globalCompositeOperation = 'source-atop'; const gr = g.createLinearGradient(0, 0, 0, c.height); for (const [p, col, a] of o.grado) gr.addColorStop(p, cssc(col, a)); g.fillStyle = gr; g.fillRect(0, 0, c.width, c.height); }
  for (const L of luces) { const m = L.lado ? siluetaPRS(c, L.lado, L.grosor || 1) : null; g.globalCompositeOperation = L.modo || 'screen'; g.globalAlpha = L.a ?? .6; g.drawImage(tintePRS(c, m, L.col), 0, 0); g.globalAlpha = 1; }
  out.grid = c.grid; out.foot = c.foot; return (SPR_PRS[k] = out); }
/* pone un sprite: (fx, gy) = el pie y el suelo en px; o.flip (espejo), o.reflejo (en el charco, boca abajo), o.a */
function pontePRS(id, img, fx, gy, cell, o = {}) { const E = ELENCO[id], suelo = E.suelo ?? img.height - 1, foot = (E.foot ?? img.width / 2) + .5;
  const sx = o.flip ? -1 : 1, x0 = Math.round(fx - foot * cell * sx), yS = Math.round(gy - (suelo + 1) * cell);
  ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.imageSmoothingEnabled = false; ctx.globalAlpha = o.a ?? 1; if (o.modo) ctx.globalCompositeOperation = o.modo;
  if (o.reflejo) { ctx.translate(x0, Math.round(gy + (suelo + 1) * cell)); ctx.scale(sx, -1); } else { ctx.translate(x0, yS); ctx.scale(sx, 1); }
  ctx.drawImage(img, 0, 0, img.width, img.height, 0, 0, img.width * cell, img.height * cell); ctx.restore(); T0();
  return { x0: o.flip ? x0 - img.width * cell : x0, y0: yS, w: img.width * cell, h: img.height * cell }; }
/* el centro (en px) de los píxeles de unas letras de la rejilla del sprite (para encontrar la máscara o los ojos) */
function buscaPRS(img, letras, fx, gy, cell, id, flip) { const G = img.grid, E = ELENCO[id], suelo = E.suelo, foot = E.foot + .5; let sx = 0, sy = 0, n = 0;
  for (let y = 0; y < G.length; y++) for (let x = 0; x < G[0].length; x++) if (letras.includes(G[y][x])) { sx += x + .5; sy += y + .5; n++; }
  if (!n) return null; const cx = sx / n, cy = sy / n; return [fx + (flip ? -1 : 1) * (cx - foot) * cell, gy - (suelo + 1 - cy) * cell, n]; }

/* =====================================================================
   LOS MUNDOS EN PANELES, CORTADOS A TAJOS
   ===================================================================== */
/* la x de un corte [arriba, abajo] (fracciones de W) a la altura y */
const corteXPRS = (C, y) => W * lerp(C[0], C[1], y / H);
function panelesPRS(L) { const C = L.cortes, P = L.paneles, fotos = P.map(p => mundoPRS(p.mundo, p));   /* las fotos primero: cada una pinta la pantalla entera */
  fill('#05060a');
  for (let i = 0; i < P.length; i++) { const p = P[i], foto = fotos[i];
    ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.beginPath();
    const izq = i === 0 ? null : C[i - 1], der = i === P.length - 1 ? null : C[i];
    ctx.moveTo(izq ? corteXPRS(izq, 0) : -10, -10); ctx.lineTo(der ? corteXPRS(der, 0) : W + 10, -10); ctx.lineTo(der ? corteXPRS(der, H) : W + 10, H + 10); ctx.lineTo(izq ? corteXPRS(izq, H) : -10, H + 10); ctx.closePath(); ctx.clip();
    /* la foto, con su zum (k) alrededor del centro del panel y corrida (dx, dy) */
    const cx = ((izq ? (izq[0] + izq[1]) / 2 : 0) + (der ? (der[0] + der[1]) / 2 : 1)) / 2 * W, k = p.k ?? 1, w = W * k, h = H * k;
    /* cada panel resbala un pelo a lo largo del tajo (como las dos mitades del logo) */
    const C0 = C[Math.min(i, C.length - 1)], ux = (C0[1] - C0[0]) * W, uy = H, ul = Math.hypot(ux, uy), sl = (i - 1) * (L.desliz ?? 0) * L.cell;
    ctx.imageSmoothingEnabled = k > 1.01; ctx.drawImage(foto, cx * (1 - k) + (p.dx || 0) * W + ux / ul * sl, H / 2 * (1 - k) + (p.dy || 0) * H + uy / ul * sl, w, h);
    ctx.restore(); }
  T0(); }
/* los tajos: una grieta de éter negro con el filo ámbar y el halo violeta (como el corte del logo), en escalones de píxel; gotas de éter */
function tajosPRS(L) { const c = L.cell, s = Math.max(2, Math.round(c * .5));
  ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0);
  for (const [j, C] of L.cortes.entries()) { const X = y => corteXPRS(C, y), linea = () => { ctx.beginPath(); ctx.moveTo(X(-10), -10); ctx.lineTo(X(H + 10), H + 10); };
    /* la sombra del corte (el borde de la mitad que resbala) */
    ctx.globalCompositeOperation = 'source-over'; ctx.strokeStyle = 'rgba(6,4,14,.55)'; ctx.lineWidth = c * 2.6; linea(); ctx.stroke();
    /* el halo: violeta por fuera, ámbar por dentro (aditivo) */
    ctx.globalCompositeOperation = 'lighter';
    for (const [w, col, a] of [[c * 14, '150,90,255', .035], [c * 7, '150,90,255', .06], [c * 3.2, '190,130,255', .1], [c * 1.6, '255,170,90', .22]]) { ctx.strokeStyle = `rgba(${col},${a})`; ctx.lineWidth = w; linea(); ctx.stroke(); }
    /* el filo: un hilo de luz casi blanca, en escalones de píxel, que se apaga hacia abajo */
    for (let y = 0; y < H; y += s) { const x = Math.round(X(y + s / 2) / s) * s, a = .95 - .45 * (y / H) + .1 * (hsh(y * .13, j) - .5);
      ctx.fillStyle = `rgba(255,236,200,${a})`; ctx.fillRect(x - s / 2, y, s, s); ctx.fillStyle = `rgba(255,170,90,${a * .5})`; ctx.fillRect(x - s * 1.5, y, s, s); ctx.fillRect(x + s / 2, y, s, s); }
    ctx.globalCompositeOperation = 'source-over';
    /* gotas de éter que asoman por el corte */
    for (let i = 0; i < 6; i++) { const y = H * (.1 + .8 * hsh(i, j * 5 + 1)), x = Math.round(X(y) / s) * s + (hsh(i, j + 9) < .5 ? -2 : 1) * s, n = 2 + Math.floor(hsh(i, j + 2) * 4), y0 = Math.round(y / s) * s;
      for (let q = 0; q < n; q++) { ctx.fillStyle = q === n - 1 ? 'rgb(84,52,150)' : 'rgb(14,8,26)'; ctx.fillRect(x, y0 + q * s, s, s); }
      ctx.fillStyle = 'rgb(178,160,255)'; ctx.fillRect(x, y0 + (n - 1) * s, Math.max(1, s / 2), Math.max(1, s / 2)); } }
  ctx.restore(); T0(); }

/* =====================================================================
   EL CHARCO DE ÉTER: el suelo negro y brillante que une los tres mundos (y donde todo se refleja)
   ===================================================================== */
function charcoPRS(L, xs) { const gy = L.suelo, c = L.cell, s = Math.max(2, Math.round(c * .5));
  ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0);
  /* el borde del charco: ondulado, en escalones; por encima, una sombra que oscurece el pie de los mundos */
  const borde = x => gy - c * (2.2 + 1.2 * Math.sin(x / (c * 9)) + .8 * Math.sin(x / (c * 3.3) + 1.7));
  let g = ctx.createLinearGradient(0, gy - c * 26, 0, gy); g.addColorStop(0, 'rgba(6,4,12,0)'); g.addColorStop(1, 'rgba(6,4,12,.75)'); ctx.fillStyle = g; ctx.fillRect(0, gy - c * 26, W, c * 26);
  for (let x = 0; x < W; x += s) { const y = Math.round(borde(x) / s) * s; ctx.fillStyle = 'rgb(46,30,86)'; ctx.fillRect(x, y - s, s, s); ctx.fillStyle = 'rgb(12,8,22)'; ctx.fillRect(x, y, s, H - y); }
  /* el fondo del charco, más hondo hacia abajo */
  g = ctx.createLinearGradient(0, gy, 0, H); g.addColorStop(0, 'rgba(20,12,40,.0)'); g.addColorStop(1, 'rgba(2,1,6,.7)'); ctx.fillStyle = g; ctx.fillRect(0, gy, W, H - gy);
  ctx.restore(); T0(); }
/* los brillos de la superficie del charco (encima de los reflejos): rayas de píxel moradas y alguna blanca; más donde hay luz (xs: [x, fuerza]) */
function charcoBrillosPRS(L, xs) { const gy = L.suelo, c = L.cell, s = Math.max(2, Math.round(c * .5)); ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0);
  for (let i = 0; i < 70; i++) { const y = gy + (H - gy) * Math.pow(hsh(i, 2), 1.4), x = W * hsh(i, 3), w = Math.round((c * (2 + 6 * hsh(i, 4))) * (1 - (y - gy) / (H - gy) * .3) / s) * s;
    let k = .25; for (const [lx, f] of xs) k += f * Math.exp(-Math.pow((x - lx) / (W * .12), 2)); k = Math.min(1, k);
    ctx.fillStyle = hsh(i, 5) < .18 ? `rgba(230,220,255,${.5 * k})` : `rgba(140,96,230,${.45 * k})`; ctx.fillRect(Math.round(x / s) * s, Math.round(y / s) * s, w, s); }
  ctx.restore(); T0(); }

/* =====================================================================
   LOS FRASCOS DEL ALMACÉN (el hilo largo): cristal, corcho, la forma oscura dentro y la etiqueta escrita a mano
   ===================================================================== */
const FRASCOS_PRS = [{ txt: 'Costado der.' }, { txt: 'Hombro izq.' }, { txt: 'Mano dcha.', nuevo: true }];
function frascoLienzoPRS(nuevo, sd) { const k = 'frasco:' + nuevo + sd; if (SPR_PRS[k]) return SPR_PRS[k];
  const w = 16, h = 22, cx = 7.5; return (SPR_PRS[k] = decPixSK(w, h, (x, y) => { const u = Math.abs(x - cx);
    if (y < 1) return u < 4.5 ? [150, 110, 72] : null; if (y < 4) return u < 4.5 ? (y === 3 ? [70, 50, 34] : (x < 6 ? [176, 132, 86] : [124, 88, 58])) : null;   /* el corcho */
    if (y === 4) return u < 5 ? [214, 196, 150] : null;                                                                                            /* el cordel */
    const hombro = y < 7 ? 5 + (y - 4) : 7; if (u > hombro || y > h - 1) return null;
    if (u > hombro - 1 || y === h - 1) return [26, 22, 38];                                                                                      /* el contorno */
    if (x === 2 && y > 6 && y < h - 4 || x === 3 && y > 8 && y < h - 7) return [222, 236, 240];                                                    /* el brillo */
    if (y < 8) return [86, 98, 110];
    const forma = Math.hypot((x - cx - .5 + (sd - 1) * .7) / 2.6, (y - 14 + sd) / 4.2) < 1;
    if (nuevo) return forma ? (Math.hypot(x - cx, y - 13) < 1.5 ? [178, 160, 255] : [18, 12, 30]) : decRampaSK([[54, 34, 104], [84, 52, 150], [120, 84, 200]], .3 + (u < 3 ? .4 : 0) + (y === 8 ? .5 : 0), x, y);
    return forma ? [52, 40, 40] : decRampaSK([[96, 84, 52], [134, 118, 66], [168, 152, 92]], .3 + (u < 3 ? .35 : 0) + (y === 8 ? .5 : 0), x, y); })); }
function frascosPRS(L) { for (const F of [].concat(L.frascos || [])) frascoGrupoPRS(L, F); }
function frascoGrupoPRS(L, F) { if (!F || !F.n) return; const c = Math.max(2, Math.round(L.cell * (F.k ?? 1))), gy = F.y ?? L.suelo, d = F.desde ?? FRASCOS_PRS.length - F.n, lista = FRASCOS_PRS.slice(d, d + F.n);
  lista.forEach((f, i) => { const img = frascoLienzoPRS(!!f.nuevo, i + d), x = F.x + (i - (lista.length - 1) / 2) * img.width * c * 1.05 - (i % 2) * c, y0 = gy - img.height * c + c * (i % 2 ? 1 : 0);
    ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.imageSmoothingEnabled = false;
    /* el reflejo en el éter */ ctx.globalAlpha = .28; ctx.translate(Math.round(x - img.width * c / 2), Math.round(y0 + img.height * c * 2)); ctx.scale(1, -1); ctx.drawImage(img, 0, 0, img.width * c, img.height * c);
    ctx.restore(); ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.imageSmoothingEnabled = false; ctx.drawImage(img, Math.round(x - img.width * c / 2), Math.round(y0), img.width * c, img.height * c);
    if (f.nuevo) cabBrilloSK(x, y0 + img.height * c * .6, img.width * c * 1.4, '150,100,255', .35);
    /* la etiqueta: papel con la letra a mano */
    const ew = img.width * c * .92, eh = c * 4.2, ex = x - ew / 2, ey = y0 + img.height * c * .5; ctx.translate(x, ey + eh / 2); ctx.rotate((i % 2 ? .05 : -.04)); ctx.fillStyle = 'rgb(232,222,192)'; ctx.fillRect(-ew / 2, -eh / 2, ew, eh);
    ctx.fillStyle = 'rgba(120,90,50,.4)'; ctx.fillRect(-ew / 2, eh / 2 - c * .6, ew, c * .6); ctx.fillStyle = 'rgb(34,24,30)'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; let fs = eh * .78;
    ctx.font = `700 ${fs}px "Caveat", "Segoe Print", cursive`; const mw = ctx.measureText(f.txt).width; if (mw > ew * .9) { fs *= ew * .9 / mw; ctx.font = `700 ${fs}px "Caveat", "Segoe Print", cursive`; } ctx.fillText(f.txt, 0, eh * .02);
    ctx.restore(); T0(); }); }

/* =====================================================================
   EL REPARTO EN EL CARTEL
   ===================================================================== */
/* SKI: «alzar» con Ganga (la espada barata, doblada y con su lazo rosa), los ojos de héroe y todos sus parches de éter */
const F_SKI_PRS = { vista: 'tres4', anim: 'alzar', i: 4, espada: 'ganga', doblez: .3, lazo: .35, parches: 'pecho,brazo', hombro: 1, manoD: 1, expr: 'brillo', vuelo: .55, capa: .35, fx: ['sudorL'] };
const F_BRUSCA_PRS = { mira: 1, masca: 1, papel: 1 };
const F_PLIEGO_PRS = { anim: 'ofrecer', i: 1 };
/* las luces de cada uno: luna por la izquierda, sol de tarde por la derecha */
const LUZ_PRS = [{ lado: 'izq', grosor: 1, col: [130, 160, 255], a: .5 }, { lado: 'arribaIzq', grosor: 1, col: [170, 196, 255], a: .4 }, { lado: 'der', grosor: 1, col: [255, 150, 70], a: .5 }, { lado: 'arribaDer', grosor: 1, col: [255, 214, 140], a: .45 }];
const GRADO_PRS = [[0, [255, 200, 150], .0], [.6, [20, 12, 40], .1], [1, [10, 6, 24], .45]];
/* el contrato que masca Brusca (más grande que el de serie, para que se lea de lejos): papel, renglones, el lacre y el mordisco */
function contratoLienzoPRS() { if (SPR_PRS.contrato) return SPR_PRS.contrato;
  return (SPR_PRS.contrato = decPixSK(9, 11, (x, y) => { if (Math.hypot(x + .2, y + .2) < 2.6) return null;   /* el mordisco (la esquina que está en la boca) */
    if (x === 8 && y % 3 === 1 || y === 10 && x % 3 === 2) return null;                                          /* el borde mascado */
    if (Math.hypot(x - 6, y - 8) < 1.5) return Math.hypot(x - 5.6, y - 7.6) < .7 ? [236, 100, 96] : [170, 30, 40];  /* el lacre */
    if (x === 0 || y === 0 || x === 8 || y === 10) return [150, 120, 80];
    if (y % 2 === 1 && y > 2 && y < 8 && x > 1 && x < 8 - (y > 5 ? 3 : 0)) return [104, 86, 70]; return (x + y) % 5 === 0 ? [224, 210, 174] : [242, 230, 198]; })); }
/* EL ANILLO DE RUNAS de Grímr detrás de la cabeza (el de la cabecera), con su luz */
function runasPRS(x, y, r, cell, n = 9) { cabBrilloSK(x, y, r * 2.4, '255,140,50', .28); cabBrilloSK(x, y, r * 1.1, '255,190,110', .18);
  ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalCompositeOperation = 'lighter'; const s = Math.max(2, Math.round(cell * .5));
  for (let i = 0; i < 360; i += 1) { const a = i / 180 * PI; if (i % 40 > 30) continue; ctx.fillStyle = 'rgba(255,170,70,.22)'; ctx.fillRect(Math.round((x + Math.cos(a) * r * .86) / s) * s, Math.round((y + Math.sin(a) * r * .86) / s) * s, s, s); }
  ctx.restore(); T0();
  for (let i = 0; i < n; i++) { const a = -PI / 2 + (i + .5) / n * TAU; cabRunaSK(i, x + Math.cos(a) * r, y + Math.sin(a) * r, cell, 1 + .15 * hsh(i, 4)); } }
/* una chispa de cuatro puntas en píxeles */
function chispaPRS(x, y, r, s, col = [255, 244, 210]) { ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalCompositeOperation = 'lighter';
  for (let i = -r; i <= r; i++) { const a = 1 - Math.abs(i) / (r + 1); ctx.fillStyle = cssc(col, a); ctx.fillRect(Math.round(x + i * s - s / 2), Math.round(y - s / 2), s, s); if (i) ctx.fillRect(Math.round(x - s / 2), Math.round(y + i * s - s / 2), s, s); }
  ctx.restore(); T0(); cabBrilloSK(x, y, r * s * 3, '255,210,150', .35); }
function repartoPRS(L) { const c = L.cell, gy = L.suelo;
  const sk = spriteLuzPRS('ski', F_SKI_PRS, LUZ_PRS, { grado: GRADO_PRS }), br = spriteLuzPRS('brusca', F_BRUSCA_PRS, LUZ_PRS, { grado: GRADO_PRS }), pl = spriteLuzPRS('pliego', F_PLIEGO_PRS, LUZ_PRS, { grado: GRADO_PRS });
  const xS = L.ski.x, xB = L.brusca.x, xP = L.pliego.x;
  /* la máscara: dónde está (para el anillo de runas) */
  const mas = buscaPRS(sk, 'Mmn', xS, gy, c, 'ski'), ojos = buscaPRS(sk, 'GORz', xS, gy, c, 'ski');
  /* la luz que los separa del fondo: un charco de luz cálida detrás de SKI */
  cabBrilloSK(xS, gy - c * 34, c * 52, '255,214,170', .16);
  if (mas) runasPRS(mas[0], mas[1] - c * 1, c * 20, Math.max(2, Math.round(c * .6)));
  const cB = Math.max(2, Math.round(c * (L.brusca.k ?? 1))), cP = Math.max(2, Math.round(c * (L.pliego.k ?? 1)));
  /* los reflejos en el éter */
  for (const [id, img, x, fl, cc] of [['brusca', br, xB, L.brusca.flip, cB], ['ski', sk, xS, false, c], ['pliego', pl, xP, L.pliego.flip, cP]]) pontePRS(id, img, x, gy, cc, { reflejo: true, a: .32, flip: fl });
  charcoBrillosPRS(L, [[xS, .9], [xP, .3], [xB, .3]]);
  /* sus sombras de contacto */ ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); for (const [x, w] of [[xS, 16], [xB, 13], [xP, 11]]) { const g = ctx.createRadialGradient(x, gy, 0, x, gy, w * c); g.addColorStop(0, 'rgba(0,0,0,.6)'); g.addColorStop(1, 'rgba(0,0,0,0)'); ctx.fillStyle = g; ctx.fillRect(x - w * c, gy - c * 2, w * 2 * c, c * 4); } ctx.restore(); T0();
  /* Pliego, SKI y Brusca (Brusca, delante) */
  pontePRS('pliego', pl, xP, gy, cP, { flip: L.pliego.flip });
  const R = pontePRS('ski', sk, xS, gy, c);
  pontePRS('brusca', br, xB, gy, cB, { flip: L.brusca.flip });
  /* el contrato en la boca de Brusca (donde el cuadro pinta su papelito: las letras L y l de su paleta), mordido y con el lacre */
  { const ct = contratoLienzoPRS(), b = buscaPRS(br, 'Ll', xB, gy, cB, 'brusca', L.brusca.flip);
    if (b) { ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.imageSmoothingEnabled = false; ctx.translate(Math.round(b[0] - cB * 1.5), Math.round(b[1] - cB * 1.5)); ctx.rotate(.22); ctx.drawImage(ct, 0, 0, ct.width * cB, ct.height * cB); ctx.restore(); T0(); } }
  /* el brillo de los ojos de la máscara (encima de todo) y la chispa en la punta de Ganga */
  if (ojos) cabBrilloSK(ojos[0], ojos[1], c * 7, '255,160,50', .45);
  { const G = sk.grid; let tip = null; for (let y = 0; y < G.length && !tip; y++) for (let x = 0; x < G[0].length; x++) if ('@#%&C'.includes(G[y][x])) { tip = [x, y]; break; }
    if (tip) chispaPRS(xS + (tip[0] + .5 - ELENCO.ski.foot - .5) * c, gy - (ELENCO.ski.suelo + 1 - tip[1] - .5) * c, 5, Math.max(2, Math.round(c * .5))); }
  return { ski: R, mascara: mas }; }

/* =====================================================================
   LAS LETRAS: el logo, la frase y la cartela
   ===================================================================== */
function letrasPRS(L) {
  const Lo = L.logo, M = logoMedidasPRS(Lo.cell); logoPRS(Lo.x, Lo.y, Lo.cell, { izq: Lo.align === 'izq', der: Lo.align === 'der' });
  /* la frase, con la letra de la serie: la primera línea en hueso, la última en ámbar */
  const Fr = L.frase, fr = Fr.lineas || FRASES_PRS[FRASE_PRS], c1 = celdaPRS(fr, Fr.ancho, 99, 'hueso'), al = { izq: Fr.align === 'izq', der: Fr.align === 'der' };
  fr.forEach((t, i) => letraPRS(t, Fr.x, Fr.y + 12 * c1 * i, c1, i === fr.length - 1 ? 'ambar' : 'hueso', { ...al, brillo: i === fr.length - 1 ? 'rgba(255,140,40,.6)' : null }));
  /* la cartela: el día y el estudio, pequeño */
  const c0 = Math.max(2, Math.min(Math.round(c1 * .5), celdaPRS([CARTELA_PRS[0]], L.cartela[0].ancho, 99, 'ambar')));
  for (const Ca of L.cartela) { const cc = Math.max(2, Math.round(c0 * (Ca.k ?? 1))), y = Ca.y ?? L.cartela[0].y + 13 * c0;
    letraPRS(CARTELA_PRS[Ca.i], Ca.x, y, cc, Ca.i ? 'hueso' : 'ambar', { izq: Ca.align === 'izq', der: Ca.align === 'der', a: Ca.i ? .85 : 1 }); }
  return { M, c1, c0 }; }
/* un velo oscuro (lado, fuerza, alcance) para que las letras se lean */
function veloPRS(lado, a, f) { ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); let g;
  if (lado === 'izq') g = ctx.createLinearGradient(0, 0, W * f, 0); else if (lado === 'der') g = ctx.createLinearGradient(W, 0, W * (1 - f), 0);
  else if (lado === 'arriba') g = ctx.createLinearGradient(0, 0, 0, H * f); else g = ctx.createLinearGradient(0, H, 0, H * (1 - f));
  g.addColorStop(0, `rgba(4,4,12,${a})`); g.addColorStop(.55, `rgba(4,4,12,${a * .55})`); g.addColorStop(1, 'rgba(4,4,12,0)'); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H); ctx.restore(); T0(); }
/* la viñeta y el grano de la serie */
function acabadoPRS() { ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); const r = Math.hypot(W, H) / 2, g = ctx.createRadialGradient(W / 2, H * .48, r * .45, W / 2, H / 2, r * 1.05);
  g.addColorStop(0, 'rgba(0,0,0,0)'); g.addColorStop(1, 'rgba(2,2,8,.6)'); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H); ctx.restore(); T0(); }

/* =====================================================================
   EL CARTEL
   ===================================================================== */
function cartelPRS(n) { const [nf, v] = n.split('~'), F = FORMATOS_PRS[nf]; ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = 1; ctx.globalCompositeOperation = 'source-over'; SHX = SHY = 0; T0();
  const L = F.lay(v); fill('#05060a');
  panelesPRS(L);
  /* el grado común: un poco de azul de noche arriba, para que los tres mundos parezcan del mismo cartel */
  ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); const gg = ctx.createLinearGradient(0, 0, 0, H); gg.addColorStop(0, 'rgba(10,12,40,.35)'); gg.addColorStop(.5, 'rgba(10,12,40,0)'); ctx.fillStyle = gg; ctx.fillRect(0, 0, W, H); ctx.restore(); T0();
  tajosPRS(L);
  for (const v of L.velo || []) veloPRS(...v);
  charcoPRS(L);
  repartoPRS(L);
  frascosPRS(L);
  acabadoPRS();
  letrasPRS(L);
}
