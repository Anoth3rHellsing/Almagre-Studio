/* =====================================================================
   SOLO PARA TUS VOTOS · LA UTILERÍA ELECTORAL (sufijo SV; las ayudas propias de este archivo empiezan por «ur»)
   En el mundo (cm; la altura y hacia arriba; se llaman dentro de un put_):
   · pancartaSV (papel continuo pintado a rotulador), rotuloMesaSV (la cartulina del mostrador), urnaCartelSV (el cartón URNA sobre el reloj),
     pizarraSV (la pizarra del recuento en su caballete), arcoRojoSV (el arco pitando: EXPULSADO);
   · atrilSV, resmaSV, tarimaSV (cajas y paquetes de folios), puestoSV (los folletos de Tarifa), peajeSV (la barrera y su caseta de cartón);
   · cartelSV / cartelPantSV (los cuatro carteles de campaña), brazaleteSV (OBS), papeletaSV, vasoAguaSV, aguaVueloSV.
   En pantalla (px de dispositivo; k = insK() = H / 1000; todos aceptan o.a, o.x, o.y (centro, 0…1), o.w (ancho en px/k) y o.rot):
   · confetiFormSV, reglamentoPantSV, formE1PantSV, papeletaPantSV, selloPantSV (y tamponSV: el lienzo del sello), cotejoPantSV,
     circularPantSV, firmaPantSV, pegatinaPantSV, contadorPlantasSV, marcadorPantSV.
   Todo lo que no cambia (papeles, sellos, carteles, pizarras) se pinta una vez en la carga y vive en URN_SV. Nada guarda estado entre cuadros.
   ===================================================================== */
const URN_SV = {};
const TIN_SV = { morado: TINTA_MN.morada, rojo: TINTA_MN.roja, verde: [30, 122, 82], azul: TINTA_MN.azul, boli: TINTA_MN.boli, roti: [28, 38, 112], negro: [34, 32, 42], tiza: [240, 240, 228], grafito: [96, 98, 108] };
const urColSV = c => Array.isArray(c) ? c : (TIN_SV[c] || TIN_SV.morado);
/* ---------- ayudas de pintura (en la carga) ---------- */
/* una hoja de papel con su grano: [lienzo, contexto] */
function urPapelSV(w, h, col = [248, 246, 238], seed = 1) { const c = mk(w, h), g = c.getContext('2d'), r = mulberry32(seed); g.fillStyle = cssc(col); g.fillRect(0, 0, w, h);
  for (let i = 0, n = Math.round(w * h / 190); i < n; i++) { g.fillStyle = `rgba(${r() < .5 ? '255,255,255' : '120,112,96'},${.03 + r() * .05})`; g.fillRect(r() * w, r() * h, 1 + r() * 2.4, 1); } return [c, g]; }
/* cartón de caja: el ondulado, las motas y el canto más oscuro. Pinta en el rectángulo (x, y, w, h) del contexto */
function urCartonSV(g, x, y, w, h, seed = 1, base = [192, 152, 104]) { const r = mulberry32(seed), gr = g.createLinearGradient(x, y, x + w * .3, y + h); gr.addColorStop(0, cssc(shc(base, .07))); gr.addColorStop(1, cssc(shc(base, -.09))); g.fillStyle = gr; g.fillRect(x, y, w, h);
  const paso = Math.max(1.2, w / 90); for (let i = x; i < x + w; i += paso) { g.fillStyle = `rgba(92,62,30,${.03 + r() * .06})`; g.fillRect(i, y, paso * .3, h); }
  for (let i = 0, n = Math.round(Math.min(2400, w * h / 60)); i < n; i++) { g.fillStyle = `rgba(${r() < .5 ? '244,220,176' : '92,62,34'},${.05 + r() * .09})`; g.fillRect(x + r() * w, y + r() * h, paso * (.3 + r()), paso * .25); }
  g.strokeStyle = 'rgba(96,66,36,.6)'; g.lineWidth = Math.max(1, paso * .5); g.strokeRect(x + g.lineWidth / 2, y + g.lineWidth / 2, w - g.lineWidth, h - g.lineWidth); }
/* letras a rotulador gordo (Caveat con trazo): centradas en (cx, cy), cada una con su pequeño baile. o.gordo (grosor del trazo), o.max (ancho máximo), o.seed. Devuelve el ancho */
function urRotuSV(g, txt, cx, cy, px, col, o = {}) { g.save(); g.font = `700 ${px}px "Caveat", cursive`; g.textBaseline = 'middle'; g.lineJoin = 'round'; g.lineCap = 'round';
  const L = [...txt], ws = L.map(ch => g.measureText(ch).width + px * (o.sep ?? .035)), tw = ws.reduce((a, b) => a + b, 0), k = o.max ? Math.min(1, o.max / tw) : 1, sd = o.seed ?? txt.length; let x = cx - tw * k / 2;
  g.fillStyle = g.strokeStyle = cssc(col, o.alfa ?? .95); g.lineWidth = px * (o.gordo ?? .07); g.textAlign = 'center';
  L.forEach((ch, i) => { g.save(); g.translate(x + ws[i] * k / 2, cy + (hsh(i, sd) - .5) * px * .08); g.rotate((hsh(i, sd + 3) - .5) * .08); g.scale(k, 1); g.strokeText(ch, 0, 0); g.fillText(ch, 0, 0); g.restore(); x += ws[i] * k; });
  g.restore(); return tw * k; }
/* cuánto mide un texto a rotulador (misma cuenta que urRotuSV) */
function urRotuAnchoSV(txt, px, sep = .035) { const g = urMedirSV(); g.font = `700 ${px}px "Caveat", cursive`; return [...txt].reduce((s, ch) => s + g.measureText(ch).width + px * sep, 0); }
function urMedirSV() { if (!URN_SV.medir) URN_SV.medir = mk(4, 4).getContext('2d'); return URN_SV.medir; }
/* un trozo de celo: una tira amarillenta medio transparente con su brillo, centrada en (x, y) */
function urCeloSV(g, x, y, w, h, rot = 0) { g.save(); g.translate(x, y); g.rotate(rot); g.fillStyle = 'rgba(226,214,160,.62)'; g.fillRect(-w / 2, -h / 2, w, h); g.fillStyle = 'rgba(255,255,244,.5)'; g.fillRect(-w / 2, -h / 2, w, h * .28); g.fillStyle = 'rgba(120,104,60,.28)'; g.fillRect(-w / 2, h / 2 - h * .12, w, h * .12); g.restore(); }
/* la tinta de un sello no carga igual en todas partes: comida a manchas, con calvas y rayas secas (sobre lo ya pintado en el lienzo w × h) */
function urTintaSV(g, w, h, r, fuerza = 1) { g.save(); g.globalCompositeOperation = 'destination-out';
  for (let i = 0; i < 30; i++) { const x = r() * w, y = r() * h, R = h * (.12 + r() * .34), gr = g.createRadialGradient(x, y, 0, x, y, R); gr.addColorStop(0, `rgba(0,0,0,${(.1 + r() * .3) * fuerza})`); gr.addColorStop(1, 'rgba(0,0,0,0)'); g.fillStyle = gr; g.fillRect(x - R, y - R, R * 2, R * 2); }
  g.fillStyle = '#000'; for (let i = 0, n = Math.round(w * .34 * fuerza); i < n; i++) { g.globalAlpha = .25 + r() * .55; g.beginPath(); g.ellipse(r() * w, r() * h, .4 + r() * r() * h * .022, .4 + r() * r() * h * .016, r() * PI, 0, TAU); g.fill(); }
  for (let i = 0; i < 8; i++) { g.globalAlpha = (.1 + r() * .16) * fuerza; g.fillRect(0, r() * h, w, 1 + r() * 2.5); }
  /* una esquina que no apoyó del todo */
  { const x = r() < .5 ? 0 : w, y = r() < .5 ? 0 : h, R = h * .9, gr = g.createRadialGradient(x, y, 0, x, y, R); gr.addColorStop(0, `rgba(0,0,0,${.5 * fuerza})`); gr.addColorStop(1, 'rgba(0,0,0,0)'); g.globalAlpha = 1; g.fillStyle = gr; g.fillRect(0, 0, w, h); }
  g.restore(); }
/* =========================== LOS SELLOS =========================== */
/* EL TAMPÓN: el lienzo de un sello rectangular ya pintado (doble recuadro, la palabra en gordo y, debajo, «JUNTA ELECTORAL · DOY FE»), w px de ancho
   y w × 0,34 de alto. txt: 'ADMITIDA', 'ADMITIDO', 'COMPULSADA', 'COPIA COMPULSADA'… col: 'morado' (por defecto), 'rojo', 'verde' o [r, g, b].
   Para ponerlo sobre otra cosa: ctx.drawImage(tamponSV('COMPULSADA'), x, y, ancho, ancho * c.height / c.width) */
function tamponSV(txt, col = 'morado', w = 520) { return urTamponSV(txt, col, w); }
/* o.mini: un sellito de una línea en minúsculas de máquina, sin la línea de abajo («(copia compulsada)») */
function urTamponSV(txt, col = 'morado', w = 520, o = {}) { const C = urColSV(col), key = 'tampon|' + txt + '|' + C.join() + '|' + w + (o.mini ? '|m' : ''); if (URN_SV[key]) return URN_SV[key];
  const h = Math.round(w * (o.mini ? .2 : .34)), c = mk(w, h), g = c.getContext('2d'), r = mulberry32(txt.length * 977 + C[0] * 7 + 3), osc = cssc(shc(C, -.22), .5);
  const pinta = () => { g.lineJoin = 'round'; g.strokeStyle = g.fillStyle = cssc(C, .93);
    if (o.mini) { g.lineWidth = h * .07; g.beginPath(); g.roundRect(h * .09, h * .09, w - h * .18, h * .82, h * .16); g.stroke(); g.textAlign = 'center'; g.textBaseline = 'middle'; g.font = `700 ${h * .5}px "Space Mono", monospace`; g.fillText(txt, w / 2, h * .53, w - h * .7); return; }
    g.lineWidth = h * .058; g.beginPath(); g.roundRect(h * .06, h * .06, w - h * .12, h * .88, h * .09); g.stroke(); g.lineWidth = h * .018; g.beginPath(); g.roundRect(h * .155, h * .155, w - h * .31, h * .69, h * .04); g.stroke();
    g.textAlign = 'center'; g.textBaseline = 'middle'; g.font = `${h * .52}px "Bebas Neue", sans-serif`; const tw = g.measureText(txt).width, kx = Math.min(1.22, (w - h * .56) / tw);
    g.save(); g.translate(w / 2, h * .455); g.scale(kx, 1); g.fillText(txt, 0, 0); g.strokeStyle = osc; g.lineWidth = h * .012; g.strokeText(txt, 0, 0); g.restore();
    g.fillStyle = cssc(C, .93); g.font = `700 ${h * .082}px "Space Mono", monospace`; g.fillText('★ JUNTA ELECTORAL · DOY FE ★', w / 2, h * .765, w - h * .52); };
  /* un fantasma un pelo movido (el sello resbaló al caer) y, encima, la impresión buena */
  g.save(); g.globalAlpha = .2; g.translate(h * .012, -h * .014); pinta(); g.restore(); pinta();
  urTintaSV(g, w, h, r, o.mini ? .8 : 1);
  /* rebabas: tinta que se escapó junto al marco */
  g.fillStyle = cssc(C, .7); for (let i = 0; i < 18; i++) { const lado = Math.floor(r() * 4), u = r(), x = lado < 2 ? u * w : (lado === 2 ? h * .03 : w - h * .03), y = lado < 2 ? (lado ? h * .97 : h * .03) : u * h; g.globalAlpha = .3 + r() * .5; g.beginPath(); g.arc(x, y, .6 + r() * h * .014, 0, TAU); g.fill(); }
  URN_SV[key] = c; return c; }
/* las salpicaduras que deja el golpe alrededor del sello (un lienzo de 720 × 380 con el hueco del sello en medio) */
function urSalpicaSV(col) { const C = urColSV(col), key = 'salpica|' + C.join(); if (URN_SV[key]) return URN_SV[key]; const c = mk(720, 380), g = c.getContext('2d'), r = mulberry32(C[1] * 3 + 41);
  for (let i = 0; i < 90; i++) { const a = r() * TAU, d = 1 + r() * r() * .3, x = 360 + Math.cos(a) * 262 * d, y = 190 + Math.sin(a) * 96 * d * (1 + .3 * Math.abs(Math.cos(a))), R = .7 + r() * r() * 4.2; g.fillStyle = cssc(C, .35 + r() * .5); g.beginPath(); g.ellipse(x, y, R * (1 + r() * .7), R, a, 0, TAU); g.fill(); }
  URN_SV[key] = c; return c; }
/* EL SELLO EN PANTALLA: entra de golpe (o.u 0…1: llega grande y girado, se asienta con un rebote y deja salpicaduras). txt como en tamponSV;
   o.col ('morado' | 'rojo' | 'verde' | [r, g, b]), o.a, o.x, o.y (centro, 0…1), o.w (ancho en px/k: 760), o.rot (−0,1). Devuelve { x, y, w, h, rot } en px */
function selloPantSV(t, txt, o = {}) { const a = o.a ?? 1, k = insK(), T = urTamponSV(txt, o.col ?? 'morado', 640), w = (o.w ?? 760) * k, h = w * T.height / T.width, x = (o.x ?? .5) * W, y = (o.y ?? .5) * H, rot = o.rot ?? -.1, u = clamp(o.u ?? 1), R = { x, y, w, h, rot }; if (a <= .01 || u <= 0) return R;
  const q = clamp(u / .5), sc = lerp(1.8, 1, q * q) * (1 - .03 * Math.sin(clamp((u - .5) / .3) * PI)), al = clamp(q * 2.4), sp = clamp((u - .46) / .22);
  ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.imageSmoothingEnabled = true; ctx.translate(x, y); ctx.rotate(rot + (1 - q) * .06);
  if (sp > 0) { const S = urSalpicaSV(o.col ?? 'morado'), ss = lerp(.84, 1, sm(sp)) * w / 524; ctx.globalAlpha = a * sp * .9; ctx.drawImage(S, -360 * ss, -190 * ss, 720 * ss, 380 * ss); }
  ctx.scale(sc, sc); ctx.globalAlpha = a * al; ctx.drawImage(T, -w / 2, -h / 2, w, h); ctx.restore(); T0(); return R; }
/* =========================== LA LETRA LIGADA (de un solo trazo, sin levantar la punta) =========================== */
/* Cada letra es una lista de puntos por los que pasa el trazo (la línea base en y = 0, la altura de la x en 1, las astas hasta 2, las colas hasta −1) y su
   ancho; el último punto es la salida, por donde sigue la letra siguiente. `alto`: sale por arriba (la o): la siguiente no baja a buscarla. */
const LIGA_SV = {
  R: { w: 1.32, p: [[.2, 0], [.2, .95], [.22, 1.86], [.52, 2.02], [.86, 1.8], [.86, 1.36], [.56, 1.1], [.3, 1.05], [.6, .72], [.9, .12], [1.1, .02], [1.32, .14]] },
  L: { w: 1.25, p: [[.78, 1.72], [.62, 2.02], [.42, 1.84], [.42, 1.0], [.36, .26], [.18, .03], [.06, .2], [.3, .3], [.7, .06], [1.0, .03], [1.25, .14]] },
  B: { w: 1.25, p: [[.2, 0], [.2, .95], [.22, 1.86], [.52, 2.02], [.84, 1.8], [.82, 1.36], [.54, 1.1], [.32, 1.06], [.62, 1.0], [.92, .74], [.94, .36], [.7, .05], [.36, .0], [.16, .16], [.42, .28], [.86, .12], [1.25, .14]] },
  a: { w: 1.1, p: [[.38, .52], [.74, .9], [.5, 1.0], [.16, .62], [.2, .14], [.46, .0], [.72, .3], [.8, .94], [.82, .4], [.9, .06], [1.1, .14]] },
  g: { w: 1.1, p: [[.38, .52], [.74, .9], [.5, 1.0], [.16, .62], [.2, .14], [.46, .0], [.72, .3], [.8, .94], [.82, .2], [.8, -.6], [.6, -1.0], [.34, -.82], [.5, -.4], [.84, -.02], [1.1, .14]] },
  m: { w: 1.3, p: [[.12, .55], [.22, .97], [.27, .5], [.27, .03], [.34, .62], [.5, 1.0], [.62, .55], [.63, .03], [.7, .62], [.86, 1.0], [.98, .55], [1.03, .08], [1.3, .14]] },
  i: { w: .68, p: [[.2, .55], [.32, 1.0], [.36, .45], [.44, .05], [.68, .14]] },
  r: { w: .88, alto: true, p: [[.2, .6], [.3, 1.02], [.32, .5], [.33, .02], [.36, .52], [.47, .9], [.66, 1.02], [.88, .86]] },
  o: { w: .92, alto: true, p: [[.3, .55], [.56, .96], [.32, .98], [.1, .55], [.28, .04], [.56, .1], [.7, .55], [.58, .94], [.72, .82], [.92, .78]] },
  s: { w: .82, p: [[.22, .5], [.42, 1.0], [.58, .55], [.62, .16], [.4, -.02], [.12, .12], [.42, .03], [.82, .14]] },
  l: { w: .6, p: [[.24, .7], [.42, 1.75], [.34, 2.04], [.22, 1.75], [.22, .6], [.32, .05], [.6, .14]] },
};
/* el trazo entero de un texto: una polilínea suave (Catmull-Rom) por todos los puntos, con su largo acumulado. { S: [[x, y]…], L: […], w, len } en alturas de x */
function urLigaSV(txt) { const key = 'liga|' + txt; if (URN_SV[key]) return URN_SV[key]; const P = [], dots = []; let x = 0, alto = false;
  for (const ch of txt) { const G = LIGA_SV[ch]; if (!G) { x += .62; continue; } let pts = G.p; if (alto) { let i = 0; while (i < pts.length - 2 && pts[i][1] < .6) i++; pts = pts.slice(i); }
    for (const [px, py] of pts) P.push([x + px + py * .2, py]); if (ch === 'i') dots.push([x + .33 + 1.52 * .2, 1.52]); x += G.w; alto = !!G.alto; }
  const S = [], n = P.length; for (let i = 0; i < n - 1; i++) { const p0 = P[Math.max(0, i - 1)], p1 = P[i], p2 = P[i + 1], p3 = P[Math.min(n - 1, i + 2)];
    for (let j = 0; j < 8; j++) { const u = j / 8, u2 = u * u, u3 = u2 * u, q = d => .5 * (2 * p1[d] + (p2[d] - p0[d]) * u + (2 * p0[d] - 5 * p1[d] + 4 * p2[d] - p3[d]) * u2 + (3 * p1[d] - p0[d] - 3 * p2[d] + p3[d]) * u3); S.push([q(0), q(1)]); } }
  S.push(P[n - 1]); const L = [0]; for (let i = 1; i < S.length; i++) L.push(L[i - 1] + Math.hypot(S[i][0] - S[i - 1][0], S[i][1] - S[i - 1][1]));
  return URN_SV[key] = { S, L, dots, w: x + .2, len: L[L.length - 1] }; }
/* escribe txt con letra ligada hasta la fracción u del trazo, empezando en x con la línea base en y (coordenadas del contexto g) y la altura de la x
   en `em`. Todo va de un tirón; la punta solo se levanta al final, para volver a poner el punto de cada i (el último 6 % de u).
   o.col, o.lw (grosor), o.alfa, o.temblor (un pulso que duda: px). Devuelve la punta [x, y, alto] (alto: lo que va levantada del papel, en px) */
function urEscribeSV(g, txt, x, y, em, u = 1, o = {}) { const T = urLigaSV(txt), nd = T.dots.length, fr = nd ? .94 : 1, d = clamp(u / fr) * T.len, tb = o.temblor ?? 0, lw = o.lw ?? Math.max(1, em * .085), col = cssc(o.col || TIN_SV.boli, o.alfa ?? .95);
  const pt = i => [x + T.S[i][0] * em + (tb ? Math.sin(i * .19) * tb : 0), y - T.S[i][1] * em + (tb ? Math.cos(i * .27) * tb : 0)]; let tip = pt(0);
  g.save(); g.lineCap = 'round'; g.lineJoin = 'round'; g.strokeStyle = g.fillStyle = col; g.lineWidth = lw; g.beginPath(); g.moveTo(tip[0], tip[1]);
  for (let i = 1; i < T.S.length; i++) { const p = pt(i); if (T.L[i] > d) { const f = (d - T.L[i - 1]) / (T.L[i] - T.L[i - 1] || 1); tip = [lerp(tip[0], p[0], f), lerp(tip[1], p[1], f)]; g.lineTo(tip[0], tip[1]); break; } g.lineTo(p[0], p[1]); tip = p; }
  if (d > 0) g.stroke(); tip[2] = 0;
  if (nd && u > fr) { const e = clamp((u - fr) / (1 - fr)) * nd, k = Math.min(nd - 1, Math.floor(e)), D = i => [x + T.dots[i][0] * em, y - T.dots[i][1] * em];
    for (let i = 0; i < nd; i++) if (e - i >= .6) { const q = D(i); g.beginPath(); g.arc(q[0], q[1], lw * .66, 0, TAU); g.fill(); }
    const de = k ? D(k - 1) : tip, a = D(k), f = clamp((e - k) / .6); tip = [lerp(de[0], a[0], sm(f)), lerp(de[1], a[1], sm(f)), Math.sin(f * PI) * em * .5]; }
  g.restore(); return tip; }
/* un bolígrafo (o un rotulador gordo: o.roti) con la punta en (px, py) del contexto; el cuerpo sale hacia `ang` (rad; 0 = a la derecha, positivo = hacia
   abajo). s = escala (el boli mide 430 × s). o.alto (la punta levantada del papel, en las mismas unidades: su sombra se queda abajo), o.L (largo) */
function urBoliSV(g, px, py, ang, s = 1, o = {}) { const alto = (o.alto ?? 0), L = o.L ?? 430, ro = !!o.roti;
  const pieza = sombra => { g.save(); g.translate(px + (sombra ? (5 + alto * .8) * s : 0), py + (sombra ? (7 * s) : -alto * s)); g.rotate(ang); g.scale(s, s);
    if (sombra) { g.fillStyle = 'rgba(24,22,44,.2)'; g.beginPath(); g.moveTo(0, 0); g.lineTo(40, ro ? -17 : -11); g.lineTo(L, ro ? -17 : -11); g.lineTo(L, ro ? 17 : 11); g.lineTo(40, ro ? 17 : 11); g.closePath(); g.fill(); g.restore(); return; }
    if (ro) { /* el rotulador: la punta de fieltro, el cuello y un cuerpo negro con su faja */
      g.fillStyle = 'rgb(20,20,26)'; g.beginPath(); g.moveTo(0, 2); g.lineTo(3, -5); g.lineTo(22, -8); g.lineTo(22, 8); g.lineTo(6, 6); g.closePath(); g.fill();
      g.fillStyle = 'rgb(196,198,206)'; g.beginPath(); g.moveTo(22, -9); g.lineTo(52, -17); g.lineTo(52, 17); g.lineTo(22, 9); g.closePath(); g.fill(); g.fillStyle = 'rgba(255,255,255,.5)'; g.fillRect(24, -8, 28, 3);
      g.fillStyle = 'rgb(36,36,44)'; g.fillRect(52, -18, L - 52, 36); g.fillStyle = 'rgba(255,255,255,.2)'; g.fillRect(52, -15, L - 52, 6); g.fillStyle = 'rgba(0,0,0,.35)'; g.fillRect(52, 10, L - 52, 8);
      g.fillStyle = 'rgb(232,232,224)'; g.fillRect(120, -18, 150, 36); g.fillStyle = 'rgb(36,36,44)'; g.font = '700 17px "Space Mono", monospace'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('PERMANENTE', 195, 1); g.restore(); return; }
    g.fillStyle = 'rgb(190,170,110)'; g.fillRect(0, -1.6, 10, 3.2); g.fillStyle = 'rgb(30,36,90)'; g.fillRect(0, -1.1, 3, 2.2);
    g.fillStyle = 'rgb(200,204,214)'; g.beginPath(); g.moveTo(8, -3); g.lineTo(40, -11); g.lineTo(40, 11); g.lineTo(8, 3); g.fill(); g.fillStyle = 'rgba(255,255,255,.5)'; g.beginPath(); g.moveTo(10, -3); g.lineTo(40, -10); g.lineTo(40, -6); g.fill();
    g.fillStyle = 'rgb(44,62,146)'; g.fillRect(40, -11, L - 80, 22); g.fillStyle = 'rgba(255,255,255,.28)'; g.fillRect(40, -9, L - 80, 4); g.fillStyle = 'rgba(10,14,50,.35)'; g.fillRect(40, 6, L - 80, 5);
    g.fillStyle = 'rgb(236,238,244)'; g.font = '700 9px "Space Mono", monospace'; g.textAlign = 'left'; g.textBaseline = 'middle'; g.fillText('SINERGIA S.A. · SIN SORPRESAS', 150, 0);
    g.fillStyle = 'rgb(200,204,214)'; g.fillRect(L - 40, -11, 34, 22); g.fillRect(L - 110, -17, 76, 5); g.fillStyle = 'rgb(160,164,176)'; g.fillRect(L - 6, -6, 6, 12); g.restore(); };
  pieza(true); pieza(false); }
/* =========================== EN EL MUNDO =========================== */
/* pega un lienzo plano, de cara a cámara, con el centro en (x, altura y, z) y w × h cm. o.rot, o.a, o.sombra (alfa de la sombra en la pared; false: sin ella) */
function urPlanoSV(c, x, y, z, w, h, o = {}) { if (z - CAM.z < 20) return null; const s = PS(z), p = PJ(x, -y, z), a = o.a ?? 1; if (a <= .01) return null;
  ctx.save(); ctx.translate(p[0], p[1]); if (o.rot) ctx.rotate(o.rot); ctx.globalAlpha = a; ctx.imageSmoothingEnabled = true;
  if (o.sombra !== false) { ctx.fillStyle = `rgba(18,18,32,${o.sombra ?? .28})`; ctx.fillRect((-w / 2 + 1.1) * s, (-h / 2 + 1.5) * s, w * s, h * s); }
  ctx.drawImage(c, -w / 2 * s, -h / 2 * s, w * s, h * s); ctx.restore(); return { s, p }; }
/* ---------- LA PANCARTA ---------- */
/* papel continuo de impresora (hojas de 28 cm unidas por su trepado, las tiras de arrastre con sus agujeritos arriba y abajo, las barras verdosas de
   listado) pintado a rotulador gordo. Un lienzo por texto y color, a 6 px por cm; el ancho sale del texto, en hojas enteras */
function urPancartaSV(txt, col, wmin = 0) { const C = urColSV(col ?? 'roti'), key = 'pancarta|' + txt + '|' + C.join() + '|' + wmin; if (URN_SV[key]) return URN_SV[key];
  const D = 6, hc = 42, px = 36, wc = Math.max(112, Math.ceil(Math.max(wmin, urRotuAnchoSV(txt, px, .05) + 26) / 28) * 28), [c, g] = urPapelSV(wc * D, hc * D, [247, 247, 242], 311 + txt.length);
  g.save(); g.scale(D, D);
  g.fillStyle = 'rgba(132,190,160,.2)'; for (let y = 5.2; y < hc - 6; y += 8.4) g.fillRect(0, y, wc, 4.2);
  /* el zigzag en que venía doblado: cada hoja, un pelo más oscura hacia un lado, y el trepado entre hoja y hoja */
  for (let i = 0; i * 28 < wc; i++) { const x = i * 28, gr = g.createLinearGradient(x, 0, x + 28, 0); gr.addColorStop(i % 2 ? 0 : 1, 'rgba(60,66,90,.1)'); gr.addColorStop(i % 2 ? 1 : 0, 'rgba(60,66,90,0)'); g.fillStyle = gr; g.fillRect(x, 0, 28, hc);
    if (i) { g.fillStyle = 'rgba(90,94,110,.3)'; for (let y = 0; y < hc; y += .9) g.fillRect(x - .08, y, .16, .5); g.fillStyle = 'rgba(255,255,255,.6)'; g.fillRect(x + .12, 0, .22, hc); } }
  for (const y of [3.3, hc - 3.3]) { g.fillStyle = 'rgba(90,94,110,.4)'; for (let x = 0; x < wc; x += .9) g.fillRect(x, y - .06, .5, .12); }
  urRotuSV(g, txt, wc / 2, hc / 2 + .6, px, C, { gordo: .085, sep: .05, seed: txt.length + 2 });
  /* los agujeritos del arrastre: se ve la pared */
  g.globalCompositeOperation = 'destination-out'; g.fillStyle = '#000'; for (const y of [1.65, hc - 1.65]) for (let x = 1.3; x < wc; x += 2.55) { g.beginPath(); g.arc(x, y, .62, 0, TAU); g.fill(); }
  g.restore(); c.cm = [wc, hc]; URN_SV[key] = c; return c; }
/* LA PANCARTA en la pared: (x, altura y del centro, z), colgada de dos trozos de celo y algo combada. El ancho sale del texto (42 cm de alto).
   o.col (el rotulador: 'roti' azul marino por defecto, 'rojo', 'verde', 'negro' o [r, g, b]), o.k (escala), o.comba (cm que cuelga el centro: 5), o.a,
   o.dx, o.dy (cm: la mueve; dy hacia arriba), o.w (ancho mínimo del papel, en cm sin escalar: para que un texto corto vaya en una pancarta larga) */
function pancartaSV(t, x, y, z, txt, o = {}) { if (z - CAM.z < 20) return; const c = urPancartaSV(txt, o.col, o.w ?? 0), k = o.k ?? 1, s = PS(z) * k, [w, h] = c.cm, a = o.a ?? 1, p = PJ(x + (o.dx ?? 0), -y - (o.dy ?? 0), z); if (a <= .01) return;
  const sag = (o.comba ?? 5) * (1 + .05 * Math.sin(t * .9)), n = Math.round(clamp(w * s * U / 10, 14, 90)), yo = u => sag * (1 - (2 * u - 1) * (2 * u - 1)) + Math.sin(u * 9.4 + 1) * .5, ov = .6 / U;
  ctx.save(); ctx.globalAlpha = a; ctx.imageSmoothingEnabled = true;
  ctx.fillStyle = 'rgba(20,20,36,.24)'; for (let i = 0; i < n; i++) ctx.fillRect(p[0] + (-w / 2 + i * w / n + 1.4) * s, p[1] + (-h / 2 + yo((i + .5) / n) + 2.2) * s, w / n * s + ov, h * s);
  for (let i = 0; i < n; i++) ctx.drawImage(c, i * c.width / n, 0, c.width / n, c.height, p[0] + (-w / 2 + i * w / n) * s, p[1] + (-h / 2 + yo((i + .5) / n)) * s, w / n * s + ov, h * s);
  for (const sg of [-1, 1]) urCeloSV(ctx, p[0] + sg * (w / 2 - 1.5) * s, p[1] + (-h / 2 + yo(sg < 0 ? 0 : 1) + .8) * s, 11 * s, 3.6 * s, sg * .5);
  ctx.restore(); }
/* ---------- EL RÓTULO DEL MOSTRADOR ---------- */
/* una cartulina amarilla rotulada con plantilla: «JUNTA ELECTORAL»; si el texto trae « · », lo de detrás va debajo, más pequeño. A 6 px por cm */
function urRotuloSV(txt) { const key = 'rotulo|' + txt; if (URN_SV[key]) return URN_SV[key]; const D = 6, [a, b] = String(txt).split(' · '), m = urMedirSV(); m.font = '22px "Bebas Neue", sans-serif';
  const wa = m.measureText(a).width * 1.06; m.font = '700 9px "Space Mono", monospace'; const wb = b ? m.measureText(b).width : 0, wc = Math.round(clamp(Math.max(wa, wb) + 22, 124, 214)), hc = b ? 46 : 36;
  const [c, g] = urPapelSV(wc * D, hc * D, [246, 226, 138], 77 + txt.length); g.save(); g.scale(D, D);
  { const gr = g.createLinearGradient(0, 0, 0, hc); gr.addColorStop(0, 'rgba(255,255,255,.16)'); gr.addColorStop(1, 'rgba(120,90,20,.12)'); g.fillStyle = gr; g.fillRect(0, 0, wc, hc); }
  g.strokeStyle = 'rgba(40,44,74,.9)'; g.lineWidth = .7; g.strokeRect(2.2, 2.2, wc - 4.4, hc - 4.4); g.lineWidth = .25; g.strokeRect(3.6, 3.6, wc - 7.2, hc - 7.2);
  g.fillStyle = 'rgb(36,40,72)'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.font = '22px "Bebas Neue", sans-serif'; g.save(); g.translate(wc / 2, b ? 16.5 : hc / 2 + 1); g.scale(Math.min(1.06, (wc - 14) / (wa / 1.06)), 1); g.fillText(a, 0, 0); g.restore();
  if (b) { g.fillRect(wc * .2, 27.6, wc * .6, .35); g.font = '700 9px "Space Mono", monospace'; g.fillText(b, wc / 2, 35.6, wc - 12); }
  g.restore(); c.cm = [wc, hc]; URN_SV[key] = c; return c; }
/* EL RÓTULO colgado del frente del mostrador: (x del centro, y = lo que se sube o se baja (0: cuelga del canto de la encimera, a 57 cm), z del frente) */
function rotuloMesaSV(x, y, z, txt) { if (z - CAM.z < 20) return; const c = urRotuloSV(txt === true || !txt ? 'JUNTA ELECTORAL' : txt), [w, h] = c.cm, top = (y || 0) + 57, R = urPlanoSV(c, x, top - h / 2, z, w, h, { rot: -.012, sombra: .34 }); if (!R) return;
  const s = R.s; ctx.save(); ctx.translate(R.p[0], R.p[1]); ctx.rotate(-.012); for (const sg of [-1, 1]) urCeloSV(ctx, sg * w * .37 * s, (-h / 2 - 1) * s, 5 * s, 9 * s, sg * .06); ctx.restore(); }
/* ---------- EL CARTÓN «URNA» ---------- */
function urUrnaSV() { if (URN_SV.urna) return URN_SV.urna; const D = 6, wc = 64, hc = 52, c = mk(wc * D, hc * D), g = c.getContext('2d'), r = mulberry32(64); g.scale(D, D);
  /* una solapa de caja arrancada: los bordes no son rectos */
  g.beginPath(); g.moveTo(1, 1.4); g.lineTo(20, .4); g.lineTo(41, 1.2); g.lineTo(63, .5); g.lineTo(63.4, 26); g.lineTo(62.6, 51); g.lineTo(40, 51.6); g.lineTo(18, 50.8); g.lineTo(.6, 51.4); g.lineTo(1.2, 24); g.closePath(); g.save(); g.clip();
  urCartonSV(g, 0, 0, wc, hc, 640); g.fillStyle = 'rgba(92,62,30,.35)'; g.fillRect(0, 40.6, wc, .35); g.fillStyle = 'rgba(255,236,200,.25)'; g.fillRect(0, 41, wc, .3);
  /* lo que traía impreso la caja, del revés */
  g.save(); g.translate(50, 46.6); g.rotate(PI); g.fillStyle = 'rgba(70,46,24,.5)'; g.font = '3.4px "Bebas Neue", sans-serif'; g.textAlign = 'center'; g.fillText('FOLIOS A4 · FRÁGIL', 0, 0); g.restore(); g.restore();
  urRotuSV(g, 'URNA', wc / 2, 15.5, 27, TIN_SV.negro, { gordo: .1, sep: .06, seed: 5 });
  /* la flecha, a rotulador rojo, hacia la ranura */
  g.strokeStyle = cssc(TIN_SV.rojo, .95); g.lineCap = 'round'; g.lineJoin = 'round'; g.lineWidth = 3.4; g.beginPath(); g.moveTo(32.4, 28.5); g.lineTo(32, 46); g.moveTo(22.5, 38.6); g.lineTo(32, 47.4); g.lineTo(41, 38.2); g.stroke();
  g.lineWidth = 1; g.strokeStyle = cssc(TIN_SV.rojo, .5); g.beginPath(); g.moveTo(33.6, 29.5); g.lineTo(33.3, 44); g.stroke();
  c.cm = [wc, hc]; URN_SV.urna = c; return c; }
/* EL CARTÓN «URNA», de pie sobre el reloj de fichar que está en (x, z) (150 cm de alto): apoyado en la pared, un poco torcido. o.a */
function urnaCartelSV(t, x, z, o = {}) { const c = urUrnaSV(), [w, h] = c.cm; urPlanoSV(c, x + 1, 149.4 + h / 2, z - 17, w, h, { rot: .035, a: o.a ?? 1, sombra: .2 }); }
/* ---------- LA PIZARRA DEL RECUENTO ---------- */
const PIZ_SV = { w: 150, h: 105, top: 175, col: 35.5, cap: 90, CAB: ['DÚPLEX', 'TARIFA', '', 'R. LAGOS'] };
/* letras de tiza en un lienzo: el texto y, encima, motas del color de la pizarra (la tiza no agarra igual) */
function urTizaSV(g, txt, cx, cy, px, o = {}) { g.save(); g.font = `${o.peso ?? 700} ${px}px ${o.font ?? '"Caveat", cursive'}`; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillStyle = cssc(TIN_SV.tiza, o.alfa ?? .93); g.fillText(txt, cx, cy, o.max);
  const w = Math.min(o.max ?? 1e9, g.measureText(txt).width), r = mulberry32(txt.length * 31 + (cx | 0)); g.fillStyle = cssc(o.fondo || [44, 88, 68], .55); for (let i = 0, n = Math.round(w * px * (o.motas ?? .5) / Math.max(1, px * px * .012)); i < n; i++) g.fillRect(cx - w / 2 + r() * w, cy - px * .5 + r() * px, px * (.02 + r() * .05), px * .02);
  g.restore(); }
/* el fondo de una pizarra verde con su marco de madera, el polvo de tiza y lo mal borrado, en el rectángulo (0, 0, w, h) del contexto */
function urPizarraFondoSV(g, w, h, m, seed) { const r = mulberry32(seed), gm = g.createLinearGradient(0, 0, w, h); gm.addColorStop(0, 'rgb(176,134,84)'); gm.addColorStop(1, 'rgb(140,100,60)'); g.fillStyle = gm; g.fillRect(0, 0, w, h);
  for (let i = 0; i < 60; i++) { g.fillStyle = `rgba(80,50,24,${.05 + r() * .1})`; const y = r() * h; g.fillRect(0, y, w, m * .04 + r() * m * .05); }
  const gp = g.createLinearGradient(0, m, 0, h - m); gp.addColorStop(0, 'rgb(50,96,74)'); gp.addColorStop(1, 'rgb(38,78,60)'); g.fillStyle = gp; g.fillRect(m, m, w - 2 * m, h - 2 * m);
  g.save(); g.beginPath(); g.rect(m, m, w - 2 * m, h - 2 * m); g.clip();
  for (let i = 0; i < 46; i++) { const x = m + r() * (w - 2 * m), y = m + r() * (h - 2 * m), R = (w + h) * (.03 + r() * .09), gr = g.createRadialGradient(x, y, 0, x, y, R); gr.addColorStop(0, `rgba(226,236,226,${.03 + r() * .06})`); gr.addColorStop(1, 'rgba(226,236,226,0)'); g.fillStyle = gr; g.fillRect(x - R, y - R, R * 2, R * 2); }
  g.lineCap = 'round'; for (let i = 0; i < 16; i++) { g.strokeStyle = `rgba(226,236,226,${.025 + r() * .03})`; g.lineWidth = m * (1.2 + r() * 2.4); const x = m + r() * (w - 2 * m), y = m + r() * (h - 2 * m); g.beginPath(); g.moveTo(x, y); g.quadraticCurveTo(x + w * .1, y + (r() - .5) * h * .2, x + w * (.16 + r() * .14), y + (r() - .5) * h * .1); g.stroke(); }
  g.fillStyle = 'rgba(0,0,0,.28)'; g.fillRect(m, m, w - 2 * m, m * .22); g.fillRect(m, m, m * .18, h - 2 * m); g.fillStyle = 'rgba(232,240,232,.16)'; g.fillRect(m, h - m - m * .3, w - 2 * m, m * .3); g.restore(); }
function urPizarraSV() { if (URN_SV.pizarra) return URN_SV.pizarra; const Q = PIZ_SV, D = 5, c = mk(Q.w * D, Q.h * D), g = c.getContext('2d'); g.scale(D, D); urPizarraFondoSV(g, Q.w, Q.h, 4, 1499);
  g.strokeStyle = cssc(TIN_SV.tiza, .7); g.lineCap = 'round'; g.lineWidth = .7; g.beginPath(); for (let i = 1; i < 4; i++) { const x = 4 + Q.col * i; g.moveTo(x + .4, 7); g.lineTo(x - .3, 99); } g.moveTo(6, 23.4); g.lineTo(144, 22.6); g.stroke();
  Q.CAB.forEach((s, i) => { const cx = 4 + Q.col * (i + .5); if (s) urTizaSV(g, s, cx, 14.2, 12.6, { max: Q.col - 4 }); else { g.lineWidth = 1; g.beginPath(); g.moveTo(cx - 12, 18.6); g.lineTo(cx + 12, 18.2); g.stroke(); } });
  URN_SV.pizarra = c; return c; }
const urMilesSV = n => { n = Math.max(0, Math.floor(n)); return n >= 1000 ? Math.floor(n / 1000) + '.' + String(n % 1000).padStart(3, '0') : String(n); };
/* LA PIZARRA en su caballete, en (x, z): 150 cm de ancho, el borde de arriba a 175. o.v = [dúplex, tarifa, en blanco, r. lagos] (los totales: palotes de
   cinco en cinco hasta 90 por columna y, debajo, el número), o.gana (0…1: el círculo de tiza alrededor de la columna que gana: la de más votos o
   o.ganaCol), o.a. Sin o.v: en blanco, con las cabeceras */
function pizarraSV(t, x, z, o = {}) { if (z - 14 - CAM.z < 20) return; const c = urPizarraSV(), Q = PIZ_SV, zb = z - 4, s = PS(zb), y0 = Q.top - Q.h;
  const palo = (A, B, wd, col) => { const p = PJ(A[0], -A[1], A[2]), q = PJ(B[0], -B[1], B[2]); ctx.strokeStyle = col; ctx.lineWidth = Math.max(1 / U, wd * PS((A[2] + B[2]) / 2)); ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(p[0], p[1]); ctx.lineTo(q[0], q[1]); ctx.stroke(); };
  sombraContacto(x - 66, x + 66, z - 10, z + 52, { r: 16, a: .32 });
  palo([x, 184, z + 4], [x, 0, z + 54], 4.4, 'rgb(104,76,48)'); palo([x - 13, 190, z], [x - 62, 0, z - 8], 5, 'rgb(150,112,70)'); palo([x + 13, 190, z], [x + 62, 0, z - 8], 5, 'rgb(142,104,64)');
  const p = PJ(x - Q.w / 2, -Q.top, zb), X = bx => p[0] + bx * s, Y = by => p[1] + by * s; ctx.save(); ctx.imageSmoothingEnabled = true;
  ctx.fillStyle = 'rgba(16,16,28,.3)'; ctx.fillRect(X(1.6), Y(2.4), Q.w * s, Q.h * s); ctx.drawImage(c, p[0], p[1], Q.w * s, Q.h * s);
  /* la repisa con su tiza y su borrador */
  box3({ x0: x - Q.w / 2 - 3, x1: x + Q.w / 2 + 3, y0: -y0, y1: -y0 + 3.4, z0: zb - 8, z1: zb }, { front: [128, 92, 54], top: [176, 134, 86], left: [116, 82, 48], right: [116, 82, 48], bottom: [96, 68, 40] });
  { const q = PJ(x + 40, -y0, zb - 8.2), sq = PS(zb - 8); ctx.fillStyle = 'rgb(244,244,236)'; ctx.fillRect(q[0], q[1] - 1.3 * sq, 7 * sq, 1.3 * sq); ctx.fillStyle = 'rgb(86,72,60)'; ctx.fillRect(q[0] - 30 * sq, q[1] - 3.6 * sq, 13 * sq, 3.6 * sq); ctx.fillStyle = 'rgb(214,214,206)'; ctx.fillRect(q[0] - 30 * sq, q[1] - 1.2 * sq, 13 * sq, 1.2 * sq); }
  const v = o.v;
  if (v) { ctx.lineCap = 'round'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    for (let i = 0; i < 4; i++) { const n = Math.max(0, Math.floor(v[i] ?? 0)), cx = 4 + Q.col * i, m = Math.min(n, Q.cap); ctx.strokeStyle = cssc(TIN_SV.tiza, .9); ctx.lineWidth = Math.max(.8 / U, .95 * s); ctx.beginPath();
      for (let j = 0; j < m; j++) { const gi = Math.floor(j / 5), q = j % 5, gx = cx + 3.6 + (gi % 3) * 10.6 + (hsh(gi, i + 3) - .5) * .8, gy = 27.4 + Math.floor(gi / 3) * 8.9 + (hsh(gi, i + 9) - .5) * .7;
        if (q < 4) { const lx = gx + q * 2.15 + (hsh(j, i + 7) - .5) * .5; ctx.moveTo(X(lx + .35), Y(gy + (hsh(j, i + 1) - .5) * .6)); ctx.lineTo(X(lx - .25), Y(gy + 6.5 + (hsh(j, i + 2) - .5) * .7)); } else { ctx.moveTo(X(gx - 1.3), Y(gy + 5.5)); ctx.lineTo(X(gx + 8), Y(gy + .9)); } }
      ctx.stroke(); ctx.fillStyle = cssc(TIN_SV.tiza, .95); ctx.font = `700 ${16.5 * s}px "Caveat", cursive`; ctx.fillText(urMilesSV(n), X(cx + Q.col / 2), Y(91.4), (Q.col - 3) * s); } }
  const ga = clamp(o.gana ?? 0);
  if (ga > 0) { let gc = o.ganaCol; if (gc == null) { gc = 3; if (v) for (let i = 2; i >= 0; i--) if ((v[i] ?? 0) > (v[gc] ?? 0)) gc = i; } const cx = X(4 + Q.col * (gc + .5)), cy = Y(54), rx = (Q.col / 2 - 1) * s, ry = 44 * s, a0 = -2.3; ctx.beginPath(); ctx.rect(X(4), Y(4), (Q.w - 8) * s, (Q.h - 8) * s); ctx.clip();
    ctx.strokeStyle = cssc(TIN_SV.tiza, .92); ctx.lineWidth = Math.max(1 / U, 1.5 * s); ctx.lineCap = 'round'; ctx.beginPath(); for (let i = 0, n = Math.ceil(64 * ga); i <= n; i++) { const a = a0 + (i / 64) * TAU * 1.07, wob = 1 + .03 * Math.sin(i * .7) + (i / 64) * .035, px = cx + Math.cos(a) * rx * wob, py = cy + Math.sin(a) * ry * wob; i ? ctx.lineTo(px, py) : ctx.moveTo(px, py); } ctx.stroke(); }
  ctx.restore(); }
/* ---------- EL ARCO, EN ROJO ---------- */
/* el arco del escáner del vestíbulo (VE.ARCO) pitando: sus pilotos en rojo, corriendo; el vano teñido y, en el dintel, un letrero luminoso que
   parpadea: «EXPULSADO». k 0…1 (cuánto). Se dibuja encima del arco (put_ en VE.ARCO.z − 1) */
function arcoRojoSV(t, k = 1) { k = clamp(k === true ? 1 : +k || 0); if (k <= .01) return; const A = VE.ARCO, z = A.z, zf = z - 12.6; if (zf - CAM.z < 20) return; const s = PS(zf), on = Math.floor(t * 4.6) % 2 === 0, lum = k * (on ? 1 : .32);
  ctx.save(); ctx.globalAlpha = clamp(k * 2.5);
  { const a = PJ(A.x - A.w / 2, -A.h, z), b = PJ(A.x + A.w / 2, 0, z); ctx.fillStyle = `rgba(255,44,34,${.08 * lum})`; ctx.fillRect(a[0], a[1], b[0] - a[0], b[1] - a[1]); }
  for (const x of [A.x - A.w / 2 - 14, A.x + A.w / 2]) for (let i = 0; i < 5; i++) { const l = PJ(x + 7, -A.h + 30 + i * 30, zf), enc = (Math.floor(t * 9) + i) % 3 !== 0; ctx.fillStyle = 'rgb(34,18,20)'; ctx.fillRect(l[0] - 2.4 * s, l[1] - 2.4 * s, 4.8 * s, 4.8 * s); ctx.fillStyle = enc ? 'rgb(255,74,58)' : 'rgb(112,30,30)'; ctx.fillRect(l[0] - 1.7 * s, l[1] - 1.7 * s, 3.4 * s, 3.4 * s); if (enc) LGT(l[0], l[1], 18 * s, '255,50,40', .45 * k); }
  { const p = PJ(A.x - 66, -A.h - 24.5, zf), q = PJ(A.x + 66, -A.h - 1.5, zf), c = PJ(A.x, -A.h - 13, zf), w = q[0] - p[0], h = q[1] - p[1]; ctx.fillStyle = 'rgb(24,8,10)'; ctx.fillRect(p[0], p[1], w, h);
    ctx.strokeStyle = `rgba(255,74,58,${.35 + .65 * lum})`; ctx.lineWidth = Math.max(.6 / U, .9 * s); ctx.strokeRect(p[0] + 1.2 * s, p[1] + 1.2 * s, w - 2.4 * s, h - 2.4 * s);
    ctx.fillStyle = on ? 'rgb(255,92,70)' : 'rgb(124,34,32)'; ctx.font = `700 ${Math.max(3, 15 * s)}px "Space Mono", monospace`; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText('EXPULSADO', c[0], c[1] + .8 * s, w - 8 * s);
    /* la trama del letrero luminoso */ ctx.fillStyle = 'rgba(24,8,10,.34)'; for (let y = 3; y < 21; y += 2.4) ctx.fillRect(p[0] + 2 * s, p[1] + y * s, w - 4 * s, .7 * s);
    LGT(c[0], c[1], 150 * s, '255,50,40', .34 * lum); LGT(c[0], c[1] + 110 * s, 170 * s, '255,50,40', .12 * lum); }
  ctx.restore(); }
/* ---------- CAJAS Y PAQUETES DE FOLIOS: EL ATRIL, LA RESMA, LA TARIMA ---------- */
/* el frente de una caja de folios (w × h cm): cartón blanco con su tapa, la faja azul y su rótulo */
function urCajaSV(w, h, seed) { const T = tex(w, h, 6), g = T.g, r = mulberry32(seed), gr = g.createLinearGradient(0, 0, w, 0); gr.addColorStop(0, 'rgb(236,236,230)'); gr.addColorStop(1, 'rgb(218,218,214)'); g.fillStyle = gr; g.fillRect(0, 0, w, h);
  for (let i = 0; i < w * h * 1.2; i++) { g.fillStyle = `rgba(${r() < .5 ? '255,255,255' : '110,110,120'},${.04 + r() * .06})`; g.fillRect(r() * w, r() * h, .2 + r() * .6, .12); }
  const tapa = h * .3; g.fillStyle = 'rgba(40,44,60,.3)'; g.fillRect(0, tapa, w, .5); g.fillStyle = 'rgba(255,255,255,.5)'; g.fillRect(0, tapa + .5, w, .3); g.fillStyle = 'rgba(40,44,60,.1)'; g.fillRect(0, tapa + .8, w, 1.6);
  const fy = tapa + h * .14, fh = h * .34; g.fillStyle = seed % 3 === 1 ? 'rgb(64,112,176)' : 'rgb(48,92,160)'; g.fillRect(0, fy, w, fh); g.fillStyle = 'rgba(255,255,255,.9)'; g.textBaseline = 'middle'; g.textAlign = 'left'; g.font = `${fh * .78}px "Bebas Neue", sans-serif`; g.fillText('FOLIOS A4', 3, fy + fh * .54);
  g.textAlign = 'right'; g.font = `700 ${fh * .32}px "Space Mono", monospace`; g.fillText('2500 H · 80 g', w - 3, fy + fh * .54); g.fillStyle = 'rgba(40,44,60,.55)'; g.font = `700 ${Math.min(2, h * .07)}px "Space Mono", monospace`; g.textAlign = 'left'; g.fillText('SINERGIA S.A. · SUMINISTROS · NO APILAR MÁS DE 3', 3, h * .92, w - 6);
  /* el asa troquelada y los golpes del almacén */ g.fillStyle = 'rgb(46,44,50)'; g.beginPath(); g.roundRect(w / 2 - 5, tapa * .32, 10, tapa * .34, tapa * .17); g.fill();
  for (let i = 0; i < 9; i++) { g.strokeStyle = `rgba(70,70,84,${.1 + r() * .14})`; g.lineWidth = .15; const x = r() * w, y = r() * h; g.beginPath(); g.moveTo(x, y); g.lineTo(x + (r() - .5) * 8, y + (r() - .5) * 3); g.stroke(); }
  g.fillStyle = 'rgba(0,0,0,.14)'; g.fillRect(0, h - 1, w, 1); g.fillRect(0, 0, .4, h); g.fillRect(w - .4, 0, .4, h); return T; }
function urCajasSV() { if (URN_SV.cajas) return URN_SV.cajas; URN_SV.cajas = [urCajaSV(60, 21, 300), urCajaSV(60, 21, 301), urCajaSV(60, 21, 302)]; URN_SV.cajaT = [urCajaSV(60, 30, 303), urCajaSV(60, 30, 304)]; return URN_SV.cajas; }
/* EL ATRIL en (x, z): cajas de folios apiladas (60 de ancho × 36 de fondo; o.h alto: 62, una caja por cada ~21 cm) con el cartel de su candidato pegado
   delante con celo: o.quien ('duplex' | 'tarifa' | 'blas' | 'copia'; sin él, sin folio), o.nolose (el de Blas, ya escrito). Devuelve el alto */
function atrilSV(x, z, o = {}) { const h = o.h ?? 62, w = o.w ?? 60, d = 36, n = Math.max(1, Math.round(h / 21)), bh = h / n, z0 = z - d / 2, z1 = z + d / 2; if (z0 - CAM.z < 20) return h; const C = urCajasSV();
  sombraContacto(x - w / 2, x + w / 2, z0, z1, { r: 12, a: .42 });
  for (let i = 0; i < n; i++) { const dx = i ? (hsh(i, x * .013 + z * .007) - .5) * 4.4 : 0; box3({ x0: x - w / 2 + dx, x1: x + w / 2 + dx, y0: -(i + 1) * bh, y1: -i * bh, z0, z1 }, { front: C[(i + Math.round(Math.abs(x))) % 3], top: [238, 238, 232], left: [198, 200, 204], right: [184, 186, 192] }); }
  if (o.quien) { const c = urCartelSV(o.quien, o), fh = Math.min(44, h - 8), fw = fh * 60 / 84, yc = h - 5 - fh / 2, R = urPlanoSV(c, x, yc, z0 - .6, fw, fh, { rot: (hsh(x, z) - .5) * .05, sombra: .22 });
    if (R) { ctx.save(); ctx.translate(R.p[0], R.p[1]); urCeloSV(ctx, 0, (-fh / 2 + .4) * R.s, 9 * R.s, 3 * R.s, .04); ctx.restore(); } }
  return h; }
/* UNA RESMA: n paquetes de quinientos folios apilados en el suelo, en (x, z), para subirse encima (32 × 23 cm, 7 de alto cada uno). Devuelve la altura */
function resmaSV(x, z, n = 1) { const w = 32, d = 23, hh = 7, z0 = z - d / 2; n = Math.max(1, Math.round(n)); if (z0 - CAM.z < 20) return n * hh; sombraContacto(x - w / 2, x + w / 2, z0, z + d / 2, { r: 8, a: .36 });
  for (let i = 0; i < n; i++) { const dx = (hsh(i, x * .011 + 5) - .5) * 3.4, x0 = x - w / 2 + dx; box3({ x0, x1: x0 + w, y0: -(i + 1) * hh, y1: -i * hh, z0, z1: z + d / 2 }, { front: [240, 240, 236], top: [248, 248, 244], left: [206, 208, 212], right: [198, 200, 206] });
    const a = PJ(x0, -(i + 1) * hh + 1.7, z0 - .1), b = PJ(x0 + w, -i * hh - 1.7, z0 - .1), s = PS(z0); ctx.fillStyle = 'rgb(56,100,172)'; ctx.fillRect(a[0], a[1], b[0] - a[0], b[1] - a[1]); ctx.fillStyle = 'rgba(255,255,255,.92)'; ctx.fillRect(a[0] + 2 * s, a[1] + 1 * s, 9 * s, 1.5 * s); ctx.fillRect(b[0] - 8 * s, a[1] + 1 * s, 6 * s, 1.5 * s);
    ctx.fillStyle = 'rgba(30,34,50,.3)'; ctx.fillRect(a[0], PJ(0, -i * hh, z0 - .1)[1] - .5 * s, b[0] - a[0], .5 * s); }
  return n * hh; }
/* LA TARIMA del mitin en (x, z): cajas de folios tumbadas, una al lado de otra (o.w 120 × o.h 30 × o.d 60). Devuelve el alto: quien se sube va con y = 30 */
function tarimaSV(x, z, o = {}) { const w = o.w ?? 120, h = o.h ?? 30, d = o.d ?? 60, n = Math.max(1, Math.round(w / 60)), bw = w / n, z0 = z - d / 2, z1 = z + d / 2; if (z0 - CAM.z < 20) return h; urCajasSV();
  sombraContacto(x - w / 2, x + w / 2, z0, z1, { r: 16, a: .42 });
  for (let i = 0; i < n; i++) { const x0 = x - w / 2 + i * bw; box3({ x0, x1: x0 + bw - .6, y0: -h, y1: 0, z0, z1 }, { front: URN_SV.cajaT[i % 2], top: [236, 236, 230], left: [198, 200, 204], right: [184, 186, 192] });
    /* la cinta de embalar por arriba */ if (CAM.y < -h) { const P = poly3([[x0 + bw * .42, -h - .05, z0], [x0 + bw * .58, -h - .05, z0], [x0 + bw * .58, -h - .05, z1], [x0 + bw * .42, -h - .05, z1]]); if (P) { ctx.fillStyle = 'rgba(196,160,104,.8)'; ctx.fill(P); } } }
  return h; }
/* ---------- EL PUESTO DE FOLLETOS DE TARIFA ---------- */
function urFolletosSV() { if (URN_SV.folletos) return URN_SV.folletos; const D = 6, wc = 112, hc = 40, [c, g] = urPapelSV(wc * D, hc * D, [250, 206, 44], 20); g.scale(D, D);
  g.fillStyle = 'rgb(28,26,30)'; for (let x = -hc; x < wc; x += 9) { g.beginPath(); g.moveTo(x, 0); g.lineTo(x + 4.5, 0); g.lineTo(x + 4.5 + 5, 5); g.lineTo(x + 5, 5); g.fill(); g.beginPath(); g.moveTo(x, hc - 5); g.lineTo(x + 4.5, hc - 5); g.lineTo(x + 9.5, hc); g.lineTo(x + 5, hc); g.fill(); }
  g.textAlign = 'center'; g.textBaseline = 'middle'; g.font = '24px "Bebas Neue", sans-serif'; g.fillText('FOLLETOS · 1 A$', wc / 2, hc / 2 + 1.2, wc - 8); URN_SV.folletos = c; return c; }
/* EL PUESTO en (x, z): una mesa plegable (130 × 68 × 50) con el cartel amarillo y negro colgando delante («FOLLETOS · 1 A$») y tres montones de
   folletos encima; el de arriba de un montón aletea con el aire. o.n (cuántos montones: 3) */
function puestoSV(t, x, z, o = {}) { const w = 130, h = 68, d = 50, z0 = z - d / 2, z1 = z + d / 2; if (z0 - CAM.z < 20) return; const s = PS(z0);
  sombraContacto(x - w / 2, x + w / 2, z0, z1, { r: 18, a: .36 });
  const palo = (A, B, wd, col) => { const p = PJ(A[0], -A[1], A[2]), q = PJ(B[0], -B[1], B[2]); ctx.strokeStyle = col; ctx.lineWidth = Math.max(1 / U, wd * PS((A[2] + B[2]) / 2)); ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(p[0], p[1]); ctx.lineTo(q[0], q[1]); ctx.stroke(); };
  for (const sg of [-1, 1]) { const xe = x + sg * (w / 2 - 9); palo([xe - 11, h - 3, z1 - 6], [xe + 11, 0, z1 - 6], 2.4, 'rgb(96,100,110)'); palo([xe + 11, h - 3, z1 - 6], [xe - 11, 0, z1 - 6], 2.4, 'rgb(96,100,110)'); palo([xe - 11, h - 3, z0 + 6], [xe + 11, 0, z0 + 6], 2.6, 'rgb(150,154,164)'); palo([xe + 11, h - 3, z0 + 6], [xe - 11, 0, z0 + 6], 2.6, 'rgb(128,132,142)'); }
  box3({ x0: x - w / 2, x1: x + w / 2, y0: -h, y1: -h + 3.4, z0, z1 }, { front: [168, 170, 176], top: [222, 222, 216], left: [150, 152, 158], right: [140, 142, 150], bottom: [110, 112, 120] });
  urPlanoSV(urFolletosSV(), x, h - 3.4 - 20.6, z0 - .5, 112, 40, { rot: .008, sombra: .3 });
  const n = o.n ?? 3; for (let i = 0; i < n; i++) { const px = x + (i - (n - 1) / 2) * 36, ph = [9, 14, 6][i % 3], y0 = -h - ph; box3({ x0: px - 10.5, x1: px + 10.5, y0, y1: -h, z0: z - 15, z1: z + 15 }, { front: [226, 206, 120], top: [250, 212, 62], left: [206, 184, 100], right: [196, 174, 92] });
    const a = PJ(px - 10.5, y0, z - 15.1), sp = PS(z - 15); ctx.fillStyle = 'rgba(120,96,30,.4)'; for (let l = 1; l < ph; l += 1.1) ctx.fillRect(a[0], a[1] + l * sp, 21 * sp, .28 * sp);
    if (i % 3 === 1) { const fl = .5 + .5 * Math.sin(t * 2.3) * Math.sin(t * .7), P = poly3([[px - 10.5, y0 - .2, z + 15], [px + 10.5, y0 - .2 - fl * 5, z + 15], [px + 10.5, y0 - .2 - fl * 7, z - 15], [px - 10.5, y0 - .2, z - 15]]); if (P) { ctx.fillStyle = 'rgb(252,222,86)'; ctx.fill(P); ctx.strokeStyle = 'rgba(120,96,30,.5)'; ctx.lineWidth = Math.max(.5 / U, .3 * sp); ctx.stroke(P); } } }
  }
/* ---------- EL PEAJE DE TARIFA ---------- */
function urPeajeSV() { if (URN_SV.peaje) return URN_SV.peaje; const D = 6;
  { const wc = 88, hc = 34, [c, g] = urPapelSV(wc * D, hc * D, [250, 206, 44], 21); g.scale(D, D); g.fillStyle = 'rgb(28,26,30)'; g.fillRect(0, 0, wc, 2.2); g.fillRect(0, hc - 2.2, wc, 2.2); g.fillRect(0, 0, 2.2, hc); g.fillRect(wc - 2.2, 0, 2.2, hc);
    g.textAlign = 'center'; g.textBaseline = 'middle'; g.font = '17px "Bebas Neue", sans-serif'; g.fillText('PEAJE DE VOTO', wc / 2, 11.4, wc - 10); g.fillRect(8, 19.4, wc - 16, .7); g.font = '11.5px "Bebas Neue", sans-serif'; g.fillText('2 ALMADÓLARES', wc / 2, 26.4, wc - 10); URN_SV.peaje = c; }
  { const T = tex(50, 78, 6), g = T.g; urCartonSV(g, 0, 0, 50, 78, 780); /* la ventanilla recortada, su repisa y la ranura de las monedas */
    g.fillStyle = 'rgb(34,28,26)'; g.fillRect(9, 14, 32, 24); g.fillStyle = 'rgba(0,0,0,.4)'; g.fillRect(9, 14, 32, 3); g.fillStyle = 'rgb(214,176,124)'; g.fillRect(7, 38, 36, 2.6); g.fillStyle = 'rgba(70,46,24,.5)'; g.fillRect(7, 40.6, 36, .8);
    urRotuSV(g, 'COBRO', 25, 8, 8.6, TIN_SV.negro, { gordo: .09 }); g.fillStyle = 'rgb(34,28,26)'; g.fillRect(19, 52, 12, 1.5); urRotuSV(g, 'A$ aquí', 25, 59.4, 6.4, TIN_SV.rojo, { gordo: .08 });
    g.fillStyle = 'rgba(196,160,104,.9)'; g.fillRect(23, 62, 4, 16); g.fillStyle = 'rgba(92,62,30,.35)'; g.fillRect(0, 70, 50, .4); URN_SV.caseta = T; }
  return URN_SV.peaje; }
/* EL PEAJE en (x, z) (x = el centro del paso): la barrera de aparcamiento, pequeña (el brazo a 44 cm, 124 de largo, a rayas amarillas y negras), su
   poste con contrapeso, la horquilla donde descansa y, al lado, la caseta de cartón con el cartel «PEAJE DE VOTO · 2 ALMADÓLARES».
   o.sube (0…1: el brazo), o.flip (la caseta a la derecha) */
function peajeSV(t, x, z, o = {}) { if (z - 22 - CAM.z < 20) return; urPeajeSV(); const su = sm(clamp(o.sube ?? 0)), fl = o.flip ? -1 : 1, s = PS(z), xc = x - fl * 104, xp = x - fl * 64, xh = x + fl * 62;
  /* la caseta y su cartel en dos listones */
  sombraContacto(xc - 26, xc + 26, z - 20, z + 22, { r: 14, a: .4 }); box3({ x0: xc - 25, x1: xc + 25, y0: -78, y1: 0, z0: z - 20, z1: z + 20 }, { front: URN_SV.caseta, top: [206, 168, 118], left: [150, 114, 74], right: [140, 106, 68] });
  for (const dx of [-30, 30]) { const a = PJ(xc + dx - 1.2, -116, z - 19), b = PJ(xc + dx + 1.2, -74, z - 19); ctx.fillStyle = 'rgb(150,112,70)'; ctx.fillRect(a[0], a[1], b[0] - a[0], b[1] - a[1]); }
  urPlanoSV(URN_SV.peaje, xc, 103, z - 20.6, 88, 34, { rot: -.02 * fl, sombra: .18 });
  /* la horquilla y el poste */
  sombraContacto(xp - 8, xp + 8, z - 8, z + 8, { r: 8, a: .4 }); box3({ x0: xh - 2, x1: xh + 2, y0: -41, y1: 0, z0: z - 2, z1: z + 2 }, { front: [110, 114, 124], left: [90, 94, 104], right: [86, 90, 100] });
  { const a = PJ(xh - 4.5, -47, z - 2.1), b = PJ(xh + 4.5, -41, z - 2.1); ctx.fillStyle = 'rgb(110,114,124)'; ctx.fillRect(a[0], b[1] - 1.6 * s, b[0] - a[0], 1.6 * s); ctx.fillRect(a[0], a[1], 1.6 * s, b[1] - a[1]); ctx.fillRect(b[0] - 1.6 * s, a[1], 1.6 * s, b[1] - a[1]); }
  box3({ x0: xp - 6, x1: xp + 6, y0: -52, y1: 0, z0: z - 6, z1: z + 6 }, { front: [236, 196, 44], top: [250, 216, 90], left: [196, 160, 30], right: [186, 150, 28] });
  { const a = PJ(xp - 6, -52, z - 6.1), sp = PS(z - 6); ctx.fillStyle = 'rgb(28,26,30)'; for (let i = 0; i < 3; i++) ctx.fillRect(a[0], a[1] + (6 + i * 16) * sp, 12 * sp, 7 * sp); }
  /* el brazo: gira en el poste */
  { const pv = PJ(xp, -44, z - 7), sp = PS(z - 7); ctx.save(); ctx.translate(pv[0], pv[1]); ctx.scale(fl, 1); ctx.rotate(-su * 1.36); ctx.fillStyle = 'rgba(16,16,28,.2)'; ctx.fillRect(-16 * sp, 1.6 * sp, 142 * sp, 5.4 * sp);
    ctx.fillStyle = 'rgb(60,62,70)'; ctx.fillRect(-18 * sp, -5 * sp, 18 * sp, 10 * sp); ctx.fillStyle = 'rgb(250,206,44)'; ctx.fillRect(0, -2.7 * sp, 126 * sp, 5.4 * sp); ctx.fillStyle = 'rgb(28,26,30)'; for (let i = 0; i < 7; i++) { ctx.beginPath(); ctx.moveTo((6 + i * 18) * sp, -2.7 * sp); ctx.lineTo((15 + i * 18) * sp, -2.7 * sp); ctx.lineTo((11 + i * 18) * sp, 2.7 * sp); ctx.lineTo((2 + i * 18) * sp, 2.7 * sp); ctx.fill(); }
    ctx.fillStyle = 'rgba(255,255,255,.3)'; ctx.fillRect(0, -2.7 * sp, 126 * sp, 1.1 * sp); ctx.fillStyle = 'rgb(196,44,50)'; ctx.beginPath(); ctx.arc(126 * sp, 0, 3.4 * sp, 0, TAU); ctx.fill(); ctx.fillStyle = 'rgb(40,42,50)'; ctx.beginPath(); ctx.arc(0, 0, 3.6 * sp, 0, TAU); ctx.fill(); ctx.fillStyle = 'rgb(170,174,184)'; ctx.beginPath(); ctx.arc(0, 0, 1.5 * sp, 0, TAU); ctx.fill(); ctx.restore(); } }
/* ---------- LOS CUATRO CARTELES DE CAMPAÑA (600 × 840 px: 60 × 84 cm a 10 px por cm) ---------- */
/* un sprite del elenco a celda entera (sin suavizar), con el centro de su caja en (cx, cy): cada celda mide `cel` px */
function urSpriteSV(g, c, cx, cy, cel) { g.save(); g.imageSmoothingEnabled = false; g.drawImage(c, Math.round(cx - c.width * cel / 2), Math.round(cy - c.height * cel / 2), c.width * cel, c.height * cel); g.restore(); }
/* la flor de Blas: pintada a boli azul, con los pétalos rellenos de fosforito amarillo; centro (cx, cy), radio R */
function urFlorSV(g, cx, cy, R, seed = 4) { const r = mulberry32(seed); g.save(); g.lineCap = 'round'; g.lineJoin = 'round';
  g.strokeStyle = cssc(TIN_SV.boli, .9); g.lineWidth = R * .045; g.beginPath(); g.moveTo(cx + R * .04, cy + R * .5); g.bezierCurveTo(cx + R * .3, cy + R * 1.3, cx - R * .25, cy + R * 1.9, cx + R * .1, cy + R * 2.7); g.stroke();
  g.fillStyle = 'rgba(120,190,110,.5)'; g.beginPath(); g.moveTo(cx + R * .06, cy + R * 1.7); g.quadraticCurveTo(cx + R * .9, cy + R * 1.1, cx + R * 1.15, cy + R * 1.5); g.quadraticCurveTo(cx + R * .6, cy + R * 2, cx + R * .06, cy + R * 1.7); g.fill(); g.stroke();
  for (let i = 0; i < 6; i++) { const a = i / 6 * TAU - PI / 2 + (r() - .5) * .16, px = cx + Math.cos(a) * R * .62, py = cy + Math.sin(a) * R * .62; g.save(); g.translate(px, py); g.rotate(a);
    g.fillStyle = 'rgba(250,214,40,.86)'; g.beginPath(); g.ellipse(0, 0, R * (.4 + r() * .05), R * (.25 + r() * .04), 0, 0, TAU); g.fill();
    g.strokeStyle = cssc(TIN_SV.boli, .9); g.lineWidth = R * .04; g.beginPath(); g.ellipse(R * .02, (r() - .5) * R * .04, R * .42, R * .27, (r() - .5) * .14, .2, TAU + .5); g.stroke(); g.restore(); }
  g.fillStyle = 'rgba(244,160,40,.9)'; g.beginPath(); g.arc(cx, cy, R * .24, 0, TAU); g.fill(); g.strokeStyle = cssc(TIN_SV.boli, .9); g.lineWidth = R * .04; g.beginPath(); for (let i = 0; i <= 26; i++) { const a = i * .55, q = R * (.05 + i * .0085); i ? g.lineTo(cx + Math.cos(a) * q, cy + Math.sin(a) * q) : g.moveTo(cx + q, cy); } g.stroke(); g.restore(); }
/* quien: 'duplex' | 'tarifa' | 'blas' | 'copia'; o.nolose (el de Blas, con «NO LO SÉ.» ya escrito) */
function urCartelSV(quien, o = {}) { const nl = quien === 'blas' && (o.nolose === true || o.nolose >= 1), key = 'cartel|' + quien + (nl ? '|nolose' : ''); if (URN_SV[key]) return URN_SV[key]; const Wc = 600, Hc = 840; let c, g;
  const borde = () => { g.fillStyle = 'rgba(0,0,0,.1)'; g.fillRect(0, 0, Wc, 3); g.fillRect(0, 0, 3, Hc); g.fillRect(Wc - 3, 0, 3, Hc); g.fillRect(0, Hc - 3, Wc, 3); };
  if (quien === 'duplex') { [c, g] = urPapelSV(Wc, Hc, [246, 150, 190], 801); g.fillStyle = 'rgb(126,130,140)'; g.fillRect(Wc / 2, 0, Wc / 2, Hc);
    /* la mitad rosa, con rayos; la gris, con renglones de letra pequeña */
    g.save(); g.beginPath(); g.rect(0, 0, Wc / 2, Hc); g.clip(); g.fillStyle = 'rgba(255,214,230,.5)'; for (let i = 0; i < 12; i++) { const a = PI * .5 + i / 12 * PI; g.beginPath(); g.moveTo(300, 330); g.lineTo(300 + Math.cos(a) * 900, 330 + Math.sin(a) * 900); g.lineTo(300 + Math.cos(a + .13) * 900, 330 + Math.sin(a + .13) * 900); g.fill(); } g.restore();
    g.fillStyle = 'rgba(70,74,86,.5)'; for (let y = 60; y < 590; y += 15) g.fillRect(318, y, 60 + hsh(y, 4) * 190, 4);
    const F = elencoCanvas('duplex', {}), B = elencoCanvas('duplex', { back: true, angry: true }), cel = 13, cy = 332;
    g.save(); g.beginPath(); g.rect(0, 0, Wc / 2, Hc); g.clip(); g.fillStyle = 'rgba(120,30,70,.25)'; g.fillRect(100, cy + 196, 220, 16); urSpriteSV(g, F, 300, cy, cel); g.restore();
    g.save(); g.beginPath(); g.rect(Wc / 2, 0, Wc / 2, Hc); g.clip(); g.fillStyle = 'rgba(20,22,30,.3)'; g.fillRect(280, cy + 196, 220, 16); urSpriteSV(g, B, 300, cy, cel); g.restore();
    g.fillStyle = 'rgba(255,255,255,.9)'; g.fillRect(Wc / 2 - 2, 0, 4, 590);
    g.textAlign = 'center'; g.textBaseline = 'middle'; g.font = '700 26px "Space Mono", monospace'; g.fillStyle = 'rgb(120,24,70)'; g.fillText('SUBIRÉ', 150, 70); g.fillStyle = 'rgb(236,238,244)'; g.fillText('BAJARÉ', 450, 70);
    g.fillStyle = 'rgb(34,30,40)'; g.fillRect(0, 590, Wc, 250); g.fillStyle = 'rgb(255,255,255)'; g.font = '176px "Bebas Neue", sans-serif'; g.fillText('DÚPLEX', 300, 692, 540); g.fillStyle = 'rgb(246,150,190)'; g.fillRect(40, 596, 520, 5);
    g.font = 'italic 700 44px "Playfair Display", serif'; g.fillStyle = 'rgb(250,180,210)'; g.fillText('Las dos cosas', 300, 796); borde(); }
  else if (quien === 'tarifa') { [c, g] = urPapelSV(Wc, Hc, [28, 26, 30], 802);
    /* la etiqueta de precio: amarilla, con su pico, su agujero y su cordel */
    g.save(); g.translate(300, 430); g.rotate(-.05); g.fillStyle = 'rgba(0,0,0,.5)'; const et = () => { g.beginPath(); g.moveTo(-232, -250); g.lineTo(0, -372); g.lineTo(232, -250); g.lineTo(232, 352); g.lineTo(-232, 352); g.closePath(); }; g.translate(8, 10); et(); g.fill(); g.translate(-8, -10);
    g.fillStyle = 'rgb(252,208,40)'; et(); g.fill(); g.strokeStyle = 'rgb(28,26,30)'; g.lineWidth = 5; g.save(); g.scale(.94, .95); et(); g.stroke(); g.restore();
    g.fillStyle = 'rgb(28,26,30)'; g.beginPath(); g.arc(0, -296, 20, 0, TAU); g.fill(); g.strokeStyle = 'rgb(214,196,160)'; g.lineWidth = 6; g.lineCap = 'round'; g.beginPath(); g.moveTo(0, -296); g.quadraticCurveTo(60, -390, 30, -470); g.stroke();
    g.fillStyle = 'rgb(28,26,30)'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.font = '84px "Bebas Neue", sans-serif'; g.fillText('DON', 0, -196); g.font = '214px "Bebas Neue", sans-serif'; g.fillText('TARIFA', 0, -62, 420); g.fillRect(-200, 36, 400, 9);
    g.font = '60px "Bebas Neue", sans-serif'; g.fillText('SU VOTO, A PRECIO', 0, 96, 410); g.fillText('DE MERCADO', 0, 160, 410);
    /* el código de barras y el precio */
    for (let i = 0, x = -200; x < 30; i++) { const w = 2 + (hsh(i, 8) * 3 | 0) * 2; g.fillRect(x, 214, w, 92); x += w + 3 + (hsh(i, 9) * 2 | 0) * 2; } g.font = '700 15px "Space Mono", monospace'; g.textAlign = 'left'; g.fillText('8 400002 000002', -200, 322);
    g.beginPath(); g.arc(134, 262, 68, 0, TAU); g.fill(); g.fillStyle = 'rgb(252,208,40)'; g.textAlign = 'center'; g.font = '84px "Bebas Neue", sans-serif'; g.fillText('2 A$', 134, 268); g.restore(); }
  else if (quien === 'blas') { [c, g] = urPapelSV(Wc, Hc, [250, 250, 246], 803); urFlorSV(g, 300, nl ? 250 : 300, 104);
    if (nl) { g.save(); g.translate(300, 664); g.rotate(-.03); manoMN(g, 'NO LO SÉ.', 150); g.restore(); } borde(); }
  else { /* la Copia: primero el cartel limpio (blanco y negro), y luego se fotocopia dos veces */
    const A = mk(Wc, Hc), ga = A.getContext('2d'); ga.fillStyle = '#fff'; ga.fillRect(0, 0, Wc, Hc);
    ga.fillStyle = 'rgb(206,206,206)'; ga.beginPath(); ga.arc(300, 300, 236, 0, TAU); ga.fill(); urSpriteSV(ga, elencoCanvas('ramiro', { spy: true }), 310, 296, 22);
    ga.fillStyle = '#000'; ga.textAlign = 'center'; ga.textBaseline = 'middle'; ga.font = '124px "Bebas Neue", sans-serif'; ga.fillText('RAMIRO LAGOS', 300, 640, 540); ga.fillRect(60, 708, 480, 8); ga.font = '92px "Bebas Neue", sans-serif'; ga.fillText('LO MISMO', 300, 774);
    c = mk(Wc, Hc); g = c.getContext('2d'); g.fillStyle = 'rgb(226,226,224)'; g.fillRect(0, 0, Wc, Hc);
    g.save(); g.translate(300, 420); g.rotate(.024); g.scale(.95, .95); g.globalAlpha = .3; g.drawImage(A, -300 + 9, -420 - 7); g.globalAlpha = 1; g.globalCompositeOperation = 'multiply'; g.drawImage(A, -300, -420); g.restore();
    const im = g.getImageData(0, 0, Wc, Hc), d = im.data, r = mulberry32(1500);
    const banda = []; for (let y = 0; y < Hc; y++) banda.push(.84 + .16 * Math.sin(y * .021 + 1) * Math.sin(y * .0063) + (((y / 7) | 0) % 9 === 0 ? -.16 : 0));   /* el tóner no carga igual de arriba abajo */
    for (let y = 0; y < Hc; y++) for (let x = 0; x < Wc; x++) { const k = (y * Wc + x) * 4; let l = d[k] * .3 + d[k + 1] * .59 + d[k + 2] * .11;
      l += (r() - .5) * 46; l = l < 150 ? l * .34 : Math.min(236, 96 + l * .62);                    /* el contraste quemado */
      if (l < 110) l = lerp(l, 150, (1 - banda[y]) * 1.6 + (r() < .05 ? .5 : 0));                /* los negros, comidos a bandas */
      if (x > 404 && x < 409) l = Math.min(246, l + 120); if (x > 172 && x < 175) l *= .62;      /* una raya del tambor y un arañazo del cristal */
      l *= clamp(.55 + x / 46) * clamp(.5 + (Wc - x) / 30) * clamp(.6 + y / 34);                  /* la sombra de la tapa por los bordes */
      if (r() < .0016) l = 26; d[k] = d[k + 1] = l; d[k + 2] = l + 3; d[k + 3] = 255; }
    g.putImageData(im, 0, 0); g.fillStyle = 'rgb(22,22,24)'; g.beginPath(); g.moveTo(0, Hc); g.lineTo(0, Hc - 30); g.lineTo(Wc, Hc - 12); g.lineTo(Wc, Hc); g.fill();   /* el borde negro de la copia torcida */
    for (let i = 0; i < 26; i++) { g.fillStyle = `rgba(20,20,22,${.3 + r() * .5})`; g.beginPath(); g.arc(r() * Wc, r() * Hc, .8 + r() * r() * 5, 0, TAU); g.fill(); } }
  URN_SV[key] = c; return c; }
/* UN CARTEL DE CAMPAÑA en una pared que mira a cámara: (x, altura y del centro, z), 60 × 84 cm × k, pegado con cuatro trozos de celo.
   quien: 'duplex' | 'tarifa' | 'blas' | 'copia'. o.rot (torcido), o.a, o.nolose (el de Blas: true o 1 = «NO LO SÉ.» escrito; 0…1 = escribiéndose),
   o.despega (0…1: la esquina de arriba a la derecha, doblada hacia delante), o.celo (false: sin celo) */
function cartelSV(x, y, z, k = 1, quien = 'blas', o = {}) { if (z - CAM.z < 20) return; const c = urCartelSV(quien, o), w = 60 * k, h = 84 * k, s = PS(z), p = PJ(x, -y, z), a = o.a ?? 1, de = clamp(o.despega ?? 0), q = de * .34; if (a <= .01) return;
  ctx.save(); ctx.translate(p[0], p[1]); ctx.rotate(o.rot ?? 0); ctx.scale(s, s); ctx.globalAlpha = a; ctx.imageSmoothingEnabled = true;
  const hoja = () => { ctx.beginPath(); ctx.moveTo(-w / 2, -h / 2); ctx.lineTo(w / 2 - w * q, -h / 2); ctx.lineTo(w / 2, -h / 2 + w * q); ctx.lineTo(w / 2, h / 2); ctx.lineTo(-w / 2, h / 2); ctx.closePath(); };
  ctx.save(); ctx.translate(1.2 * k, 1.6 * k); ctx.fillStyle = 'rgba(18,18,32,.3)'; hoja(); ctx.fill(); ctx.restore();
  ctx.save(); hoja(); ctx.clip(); ctx.drawImage(c, -w / 2, -h / 2, w, h); ctx.restore();
  if (quien === 'blas' && o.nolose > 0 && o.nolose < 1) { ctx.save(); ctx.translate(0, h * .29); ctx.rotate(-.03); manoMN(ctx, 'NO LO SÉ.', w * .25, o.nolose); ctx.restore(); }
  if (de > .01) { ctx.fillStyle = 'rgba(18,18,32,.25)'; ctx.beginPath(); ctx.moveTo(w / 2 - w * q, -h / 2); ctx.lineTo(w / 2, -h / 2 + w * q); ctx.lineTo(w / 2 - w * q * .8, -h / 2 + w * q * 1.25); ctx.fill(); ctx.fillStyle = 'rgb(232,232,226)'; ctx.beginPath(); ctx.moveTo(w / 2 - w * q, -h / 2); ctx.lineTo(w / 2, -h / 2 + w * q); ctx.lineTo(w / 2 - w * q * .96, -h / 2 + w * q * .96); ctx.fill(); }
  if (o.celo !== false) for (const [sx, sy] of [[-1, -1], [1, -1], [-1, 1], [1, 1]]) { if (de > .01 && sx > 0 && sy < 0) continue; urCeloSV(ctx, sx * (w / 2 - 1.5 * k), sy * (h / 2 - 1.5 * k), 9 * k, 3 * k, sx * sy * -.78); }
  ctx.restore(); }
/* lo mismo en pantalla: el centro en (cx, cy) px y w px de ancho. o.rot, o.a, o.nolose */
function cartelPantSV(cx, cy, w, quien = 'blas', o = {}) { const a = o.a ?? 1; if (a <= .01) return; const c = urCartelSV(quien, o), h = w * 1.4;
  ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = a; ctx.translate(cx, cy); ctx.rotate(o.rot ?? 0); ctx.imageSmoothingEnabled = true; ctx.fillStyle = 'rgba(10,8,20,.4)'; ctx.fillRect(-w / 2 + w * .025, -h / 2 + w * .035, w, h); ctx.drawImage(c, -w / 2, -h / 2, w, h);
  if (quien === 'blas' && o.nolose > 0 && o.nolose < 1) { ctx.translate(0, h * .29); ctx.rotate(-.03); manoMN(ctx, 'NO LO SÉ.', w * .25, o.nolose); }
  ctx.restore(); T0(); }
/* ---------- EL BRAZALETE DE OBSERVADOR ---------- */
/* dónde cae en el cuadro de cada sprite (en celdas, desde la esquina de arriba a la izquierda del lienzo, mirando a la derecha): en Ramiro, sobre la
   manga de la gabardina, encima del cinturón; en Lina, abrazando el canto de la caja */
const BRAZ_SV = { ramiro: { x: 7, y: 13, w: 5, h: 2 }, lina: { x: 3, y: 11, w: 5, h: 2 }, OBS: ['111.11..111', '1.1.1.1.1..', '1.1.11..111', '1.1.1.1...1', '111.11..111'] };
/* EL BRAZALETE: una banda verde con «OBS» en blanco, en píxeles enteros, sobre el sprite de `id` ('ramiro' | 'lina') que se acaba de dibujar con
   (f, x, y, z). o.flip (lo sigue; las letras no se dan la vuelta), o.k (la escala del sprite), o.a. Se llama justo después del personaje (obsSV lo hace) */
function brazaleteSV(id, f, x, y, z, o = {}) { if (z - CAM.z < 15) return; const base = ELENCO[id] ? id : 'teo', B = BRAZ_SV[id] || BRAZ_SV.lina, c = elencoCanvas(base, f || {}), cell = pxCell(base, z, o.k), [fx, fy] = pxFoot(x, y, z), sx = o.flip ? -1 : 1, cx = (c.foot ?? c.width / 2) + .5;
  const x0 = Math.round(fx - cx * cell * sx), y0 = Math.round(fy - c.height * cell), bw = B.w * cell, bh = B.h * cell, bx = sx > 0 ? x0 + B.x * cell : x0 - (B.x + B.w) * cell, by = y0 + B.y * cell, e = Math.max(1, Math.round(cell * .3));
  ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = o.a ?? 1;
  ctx.fillStyle = 'rgb(30,96,58)'; ctx.fillRect(bx, by, bw, bh); ctx.fillStyle = 'rgb(46,164,92)'; ctx.fillRect(bx, by, bw, bh - e); ctx.fillStyle = 'rgb(92,204,132)'; ctx.fillRect(bx, by, bw, e);
  const m = Math.floor(Math.min((bw - 2) / 11, (bh - 2) / 5)); ctx.fillStyle = 'rgb(250,252,246)';
  if (m >= 1) { const ox = bx + Math.round((bw - 11 * m) / 2), oy = by + Math.round((bh - 5 * m) / 2); BRAZ_SV.OBS.forEach((row, j) => { for (let i = 0; i < 11; i++) if (row[i] === '1') ctx.fillRect(ox + i * m, oy + j * m, m, m); }); }
  else { const u = Math.max(1, Math.floor(bw / 7)), hh = Math.max(1, bh - 2 * e - 1); for (let i = 0; i < 3; i++) ctx.fillRect(bx + Math.round(bw * (.2 + i * .3) - u / 2), by + e + 1, u, hh); }
  ctx.restore(); T0(); }
/* ---------- LA PAPELETA, EL VASO Y EL AGUA ---------- */
/* UNA PAPELETA pequeña en el mundo (9 × 19 cm × k: la cartulina de fichar, con su esquina cortada), con el centro en (x, altura y, z).
   o.rot, o.marcada (true o 0…3: una X a boli en esa casilla), o.a */
function papeletaSV(x, y, z, k = 1, o = {}) { const Q = cosaPxRR(x, y, z, k); if (!Q) return; const u = Q.u, w = 9 * u, h = 19 * u, C = urPapeletaSV(), ma = o.marcada === true ? 3 : o.marcada;
  ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = o.a ?? 1; ctx.translate(Q.X, Q.Y); ctx.rotate(o.rot ?? 0); ctx.imageSmoothingEnabled = true;
  ctx.fillStyle = 'rgba(20,16,30,.25)'; ctx.fillRect(-w / 2 + .5 * u, -h / 2 + .6 * u, w, h); ctx.drawImage(C, -w / 2, -h / 2, w, h);
  if (ma != null && ma !== false) { const [bx, by, bs] = C.cas[clamp(Math.round(ma), 0, 3)], q = w / C.width, X = (bx - C.width / 2) * q, Y = (by - C.height / 2) * q, r = bs * q * .42; ctx.strokeStyle = cssc(TIN_SV.boli, .95); ctx.lineCap = 'round'; ctx.lineWidth = Math.max(1, bs * q * .16); ctx.beginPath(); ctx.moveTo(X - r, Y - r); ctx.lineTo(X + r, Y + r); ctx.moveTo(X + r, Y - r * .9); ctx.lineTo(X - r, Y + r * 1.05); ctx.stroke(); }
  ctx.restore(); T0(); }
/* UN VASO de plástico con agua: la base en (x, altura y, z); 7 cm de boca × 9 de alto × k. o.lleno (0…1), o.rot (inclinado), o.a */
function vasoAguaSV(x, y, z, k = 1, o = {}) { const Q = cosaPxRR(x, y, z, k); if (!Q) return; const u = Q.u, ll = clamp(o.lleno ?? .8), tb = 3.5 * u, bb = 2.5 * u, hh = 9 * u, yw = -hh * .9 * ll, tw = lerp(bb, tb, .9 * ll);
  ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = o.a ?? 1; ctx.translate(Q.X, Q.Y); ctx.rotate(o.rot ?? 0);
  if (ll > .02) { ctx.fillStyle = 'rgba(116,178,236,.78)'; ctx.beginPath(); ctx.moveTo(-bb, 0); ctx.lineTo(bb, 0); ctx.lineTo(tw, yw); ctx.lineTo(-tw, yw); ctx.fill(); ctx.fillStyle = 'rgba(190,226,255,.9)'; ctx.fillRect(-tw, yw, tw * 2, Math.max(1, .5 * u)); }
  ctx.fillStyle = 'rgba(238,244,252,.5)'; ctx.beginPath(); ctx.moveTo(-bb, 0); ctx.lineTo(bb, 0); ctx.lineTo(tb, -hh); ctx.lineTo(-tb, -hh); ctx.fill();
  ctx.strokeStyle = 'rgba(255,255,255,.55)'; ctx.lineWidth = Math.max(1, .25 * u); ctx.beginPath(); for (let i = 1; i < 5; i++) { const f = i / 5, ww = lerp(bb, tb, f); ctx.moveTo(-ww, -hh * f); ctx.lineTo(ww, -hh * f); } ctx.stroke();
  ctx.fillStyle = 'rgba(255,255,255,.75)'; ctx.beginPath(); ctx.moveTo(-bb * .7, -hh * .08); ctx.lineTo(-bb * .4, -hh * .08); ctx.lineTo(-tb * .5, -hh * .92); ctx.lineTo(-tb * .76, -hh * .92); ctx.fill();
  ctx.strokeStyle = 'rgba(96,110,140,.7)'; ctx.lineWidth = Math.max(1, .3 * u); ctx.beginPath(); ctx.moveTo(-tb, -hh); ctx.lineTo(-bb, 0); ctx.lineTo(bb, 0); ctx.lineTo(tb, -hh); ctx.stroke(); ctx.strokeStyle = 'rgba(255,255,255,.9)'; ctx.lineWidth = Math.max(1, .5 * u); ctx.beginPath(); ctx.moveTo(-tb, -hh); ctx.lineTo(tb, -hh); ctx.stroke();
  ctx.restore(); T0(); }
/* EL AGUA DEL VASO, VOLANDO: sale en t0 de a = [x, altura y, z] y llega a b en o.dur (0,45 s) en arco, una lengua de agua con su cola de gotas; al
   llegar salpica, las gotas resbalan hacia abajo, redondas (no mojan), y caen al suelo, donde dejan un charquito que se queda.
   o.n (gotas: 22), o.arco (cm que sube: 20), o.suelo (la altura del suelo bajo b: 0), o.charco (false: sin charquito), o.a */
function aguaVueloSV(t, t0, a, b, o = {}) { const e = t - t0; if (e < 0) return; const dur = o.dur ?? .45, n = o.n ?? 22, A = o.a ?? 1, ar = o.arco ?? 20, su = o.suelo ?? 0;
  const pos = u => [lerp(a[0], b[0], u), lerp(a[1], b[1], u) + Math.sin(u * PI) * ar, lerp(a[2], b[2], u)];
  const gota = (P, r, al = 1, est = 0, ang = 0) => { const Q = cosaPxRR(P[0], P[1], P[2]); if (!Q) return; const R = Math.max(1, r * Q.u); ctx.save(); ctx.translate(Q.X, Q.Y); ctx.rotate(ang); ctx.globalAlpha = A * al; ctx.fillStyle = 'rgba(130,190,240,.86)'; ctx.beginPath(); ctx.ellipse(0, 0, R * (1 + est), R, 0, 0, TAU); ctx.fill(); ctx.fillStyle = 'rgba(240,250,255,.95)'; ctx.beginPath(); ctx.arc(-R * .3, -R * .34, R * .34, 0, TAU); ctx.fill(); ctx.strokeStyle = 'rgba(60,110,170,.5)'; ctx.lineWidth = Math.max(.6, R * .14); ctx.beginPath(); ctx.ellipse(0, 0, R * (1 + est), R, 0, .3, 2.4); ctx.stroke(); ctx.restore(); };
  /* el charquito, en el suelo, delante de b */
  if (o.charco !== false && e > dur + .5) { const gch = sm(clamp((e - dur - .5) / 1.3)), ring = (rx, rz) => poly3(Array.from({ length: 18 }, (_, i) => { const q = i / 18 * TAU; return [b[0] + 4 + Math.cos(q) * rx * (1 + .14 * Math.sin(q * 3 + 1)), -su - .3, b[2] - 9 + Math.sin(q) * rz]; })), P1 = ring(27 * gch, 10 * gch); if (P1) { ctx.save(); ctx.globalAlpha = A; ctx.fillStyle = 'rgba(120,170,220,.46)'; ctx.fill(P1); ctx.strokeStyle = 'rgba(236,246,255,.62)'; ctx.lineWidth = Math.max(.6 / U, .4 * PS(b[2])); ctx.stroke(P1); ctx.restore(); } }
  ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0);
  if (e < dur) { const u = e / dur, d = pos(Math.min(1, u + .04)), c0 = pos(u), Q0 = cosaPxRR(...c0), Q1 = cosaPxRR(...d), ang = Q0 && Q1 ? Math.atan2(Q1.Y - Q0.Y, Q1.X - Q0.X) : 0;
    for (let i = n - 1; i >= 0; i--) { const ui = u - i * .034 * (.6 + hsh(i, 3) * .8); if (ui <= 0) continue; const P = pos(ui), ab = i / n; gota([P[0] + (hsh(i, 5) - .5) * 5 * ab * u, P[1] + (hsh(i, 7) - .5) * 7 * ab * u, P[2]], i ? 1.3 + hsh(i, 9) * 2 * (1 - ab * .6) : 4.6, 1, i ? .5 : 1.1, ang); } }
  else { const e2 = e - dur;
    /* la salpicadura: gotas que saltan del golpe y caen */
    if (e2 < .6) for (let i = 0; i < n; i++) { const an = hsh(i, 21) * TAU, v = 30 + hsh(i, 23) * 70; gota([b[0] + Math.cos(an) * v * e2, b[1] + Math.sin(an) * v * .7 * e2 + 20 * e2 - 260 * e2 * e2, b[2] - 2], .8 + hsh(i, 25) * 1.4, clamp(1 - e2 / .6)); }
    /* las que resbalan: se paran un momento, redondas, y bajan cada una a su paso hasta el suelo */
    for (let i = 0; i < 7; i++) { const x = b[0] + (hsh(i, 31) - .5) * 26, y1 = b[1] + (hsh(i, 33) - .5) * 14, ret = .15 + hsh(i, 35) * .7, q = Math.max(0, e2 - ret), y = y1 - (16 + hsh(i, 37) * 26) * q * q - 6 * q; if (y <= su + .5) continue; gota([x + Math.sin(q * 5 + i) * .8, y, b[2] - 3], 1.2 + hsh(i, 39) * 1.1, clamp(e2 / .08), q > .05 ? .25 : 0, PI / 2); } }
  ctx.restore(); T0(); }
/* ---------- EL CONFETI DE FORMULARIOS (pantalla) ---------- */
/* rectangulitos de formulario cortados a tijera (blancos y crema, con sus renglones y alguno con un trozo de sello) que caen girando desde t0.
   o.n (150), o.dur (segundos hasta que deja de salir y se apaga: 6), o.a */
function confetiFormSV(t, t0, o = {}) { const e = t - t0; if (e < 0) return; const n = Math.min(500, o.n ?? 150), dur = o.dur ?? 6, k = insK(), A = (o.a ?? 1) * clamp((dur + 1.2 - e) / 1.2); if (A <= .01) return;
  ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0);
  for (let i = 0; i < n; i++) { const h1 = hsh(i, 11), h2 = hsh(i, 23), h3 = hsh(i, 37), h4 = hsh(i, 51), t1 = e - h1 * Math.min(dur * .5, 2.6); if (t1 < 0) continue;
    const sz = (15 + h3 * 22) * k, y = -sz * 2 + (130 + h2 * 150) * k * t1 + 26 * k * t1 * t1, x = h4 * W + Math.sin(t1 * (1.3 + h2 * 1.4) + h3 * 6) * (30 + h1 * 44) * k; if (y > H + sz * 2) continue;
    const rot = h1 * 6 + t1 * (.8 + h3 * 2.2) * (h2 < .5 ? 1 : -1), fl = Math.cos(t1 * (2.2 + h4 * 3) + h2 * 6), w = sz * 1.5, hh = sz, cara = fl > 0;
    ctx.save(); ctx.globalAlpha = A; ctx.translate(x, y); ctx.rotate(rot); ctx.scale(1, Math.abs(fl) < .08 ? .08 : fl);
    ctx.fillStyle = cara ? (i % 3 ? 'rgb(248,246,238)' : 'rgb(246,234,204)') : 'rgb(224,222,212)'; ctx.beginPath(); ctx.moveTo(-w / 2, -hh / 2); ctx.lineTo(w / 2 - (i % 4 ? 0 : w * .2), -hh / 2); ctx.lineTo(w / 2, hh / 2 - (i % 5 ? 0 : hh * .3)); ctx.lineTo(w / 2 - w * .06 * h1, hh / 2); ctx.lineTo(-w / 2, hh / 2 - hh * .1 * h2); ctx.fill();
    if (cara && sz > 8) { ctx.fillStyle = 'rgba(150,152,162,.85)'; for (let l = 0; l < 3; l++) ctx.fillRect(-w * .38, -hh * .3 + l * hh * .25, w * (l === 2 ? .4 : .72), Math.max(1, hh * .07)); if (i % 6 === 0) { ctx.strokeStyle = cssc(TIN_SV.morado, .7); ctx.lineWidth = Math.max(1, hh * .09); ctx.beginPath(); ctx.arc(w * .2, hh * .12, hh * .3, 0, TAU); ctx.stroke(); } }
    ctx.restore(); }
  ctx.restore(); T0(); }
/* =========================== LOS INSERTOS DE PANTALLA =========================== */
/* la caja de un inserto: { k, w, h, x, y, rot, a } en px a partir de o.w (ancho en px/k), o.x, o.y (centro, 0…1), o.rot, o.a */
function urInsSV(o, w0, asp, rot0 = 0) { const k = insK(), w = (o.w ?? w0) * k; return { k, w, h: w * asp, x: (o.x ?? .5) * W, y: (o.y ?? .5) * H, rot: o.rot ?? rot0, a: o.a ?? 1 }; }
function urAbreSV(R) { ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = R.a; ctx.translate(R.x, R.y); ctx.rotate(R.rot); ctx.imageSmoothingEnabled = true; }
function urCierraSV() { ctx.restore(); T0(); }
/* un sello que cae: [escala, alfa] según lo que lleva entrando (0…1) */
const urGolpeSV = e => { const q = clamp(e); return [lerp(1.7, 1, q * q), clamp(q * 2.5)]; };
/* de un punto del lienzo de un inserto (px del lienzo, desde su centro) a la pantalla */
const urGiraSV = (R, lx, ly) => [R.x + lx * Math.cos(R.rot) - ly * Math.sin(R.rot), R.y + lx * Math.sin(R.rot) + ly * Math.cos(R.rot)];
/* una chincheta en (x, y) del contexto, de radio r */
function urChinchetaSV(g, x, y, r, col) { g.fillStyle = 'rgba(30,20,10,.35)'; g.beginPath(); g.arc(x + r * .5, y + r * .7, r, 0, TAU); g.fill(); g.fillStyle = cssc(col); g.beginPath(); g.arc(x, y, r, 0, TAU); g.fill(); g.fillStyle = cssc(shc(col, -.3)); g.beginPath(); g.arc(x + r * .16, y + r * .2, r * .62, 0, TAU); g.fill(); g.fillStyle = cssc(shc(col, .1)); g.beginPath(); g.arc(x, y, r * .56, 0, TAU); g.fill(); g.fillStyle = 'rgba(255,255,255,.7)'; g.beginPath(); g.arc(x - r * .3, y - r * .34, r * .22, 0, TAU); g.fill(); }
/* ---------- EL REGLAMENTO ---------- */
const REGLAS_SV = [['VALE LO QUE PONE EL PAPEL'], ['LA URNA ES EL RELOJ:', 'UN BECARIO, UN CLAC'], ['LOS OBSERVADORES OBSERVAN.', 'NO TOCAN']];
function urReglamentoSV() { if (URN_SV.corcho) return; const Wb = 1200, Hb = 740, c = mk(Wb, Hb), g = c.getContext('2d'), r = mulberry32(333);
  { const gm = g.createLinearGradient(0, 0, 0, Hb); gm.addColorStop(0, 'rgb(152,112,72)'); gm.addColorStop(1, 'rgb(112,80,48)'); g.fillStyle = gm; g.fillRect(0, 0, Wb, Hb); for (let i = 0; i < 70; i++) { g.fillStyle = `rgba(70,44,20,${.05 + r() * .1})`; g.fillRect(0, r() * Hb, Wb, 1 + r() * 2); } }
  g.fillStyle = 'rgb(198,154,102)'; g.fillRect(28, 28, Wb - 56, Hb - 56);
  for (let i = 0; i < 9000; i++) { const q = r(); g.fillStyle = q < .45 ? `rgba(120,80,40,${.1 + r() * .22})` : q < .8 ? `rgba(236,204,150,${.1 + r() * .2})` : `rgba(70,44,22,${.12 + r() * .2})`; g.beginPath(); g.ellipse(28 + r() * (Wb - 56), 28 + r() * (Hb - 56), .6 + r() * 2.6, .5 + r() * 1.6, r() * PI, 0, TAU); g.fill(); }
  g.fillStyle = 'rgba(40,24,10,.4)'; g.fillRect(28, 28, Wb - 56, 7); g.fillRect(28, 28, 6, Hb - 56); g.fillStyle = 'rgba(255,230,190,.2)'; g.fillRect(28, Hb - 32, Wb - 56, 4);
  /* lo que ya había clavado en el corcho (asoma por detrás de la hoja) */
  const nota = (x, y, w, h, rot, col, L, pin) => { g.save(); g.translate(x, y); g.rotate(rot); g.fillStyle = 'rgba(40,24,10,.3)'; g.fillRect(-w / 2 + 4, -h / 2 + 5, w, h); g.fillStyle = cssc(col); g.fillRect(-w / 2, -h / 2, w, h); g.fillStyle = 'rgb(70,66,74)'; g.textAlign = 'center'; g.textBaseline = 'middle'; L.forEach(([s, f], i) => { g.font = f; g.fillText(s, 0, -h / 2 + h * (i + 1) / (L.length + 1) + 4, w - 16); }); urChinchetaSV(g, 0, -h / 2 + 13, 8, pin); g.restore(); };
  nota(130, 150, 190, 150, -.07, [240, 232, 206], [['AVISO', '34px "Bebas Neue", sans-serif'], ['LA MEGAFONÍA', '700 15px "Space Mono", monospace'], ['NO FUNCIONA', '700 15px "Space Mono", monospace']], [60, 110, 190]);
  nota(1072, 590, 200, 140, .06, [250, 240, 182], [['OBJETOS PERDIDOS', '26px "Bebas Neue", sans-serif'], ['falta 1 gabardina', '700 24px "Caveat", cursive'], ['y 1 fedora', '700 24px "Caveat", cursive']], [226, 190, 40]);
  nota(1080, 150, 170, 120, .09, [248, 216, 222], [['CAFÉ', '34px "Bebas Neue", sans-serif'], ['turnos: no hay', '700 14px "Space Mono", monospace']], [60, 150, 90]);
  URN_SV.corcho = c;
  { const [h, gh] = urPapelSV(820, 600, [250, 248, 240], 334); gh.textAlign = 'center'; gh.textBaseline = 'middle'; gh.fillStyle = 'rgb(112,114,126)'; gh.font = '700 15px "Space Mono", monospace'; gh.fillText('JUNTA ELECTORAL · CIUDAD REJILLA · SINERGIA S.A.', 410, 42);
    gh.fillStyle = 'rgb(44,44,56)'; gh.font = '88px "Bebas Neue", sans-serif'; gh.fillText('REGLAMENTO ELECTORAL', 410, 108); gh.fillRect(50, 158, 720, 5); gh.fillRect(50, 167, 720, 1.5);
    gh.fillStyle = 'rgba(150,152,162,.7)'; for (const y of [259, 351, 402, 491, 542]) for (let x = 128; x < 770; x += 9) gh.fillRect(x, y, 4, 1.5);
    gh.fillStyle = 'rgb(112,114,126)'; gh.font = '700 13px "Space Mono", monospace'; gh.textAlign = 'left'; ['Art. 1', 'Art. 2', 'Art. 3'].forEach((s, i) => gh.fillText(s, 50, [236, 328, 468][i]));
    gh.save(); gh.translate(606, 574); gh.rotate(-.02); manoMN(gh, 'La Junta (desde hace diez minutos)', 26); gh.restore(); URN_SV.reglaHoja = h; }
  /* cada regla, un tampón de tinta azul: el número en su casilla y la frase en gordo */
  URN_SV.reglas = REGLAS_SV.map((L, i) => { const w = 660, h = L.length > 1 ? 124 : 78, s = mk(w, h), q = s.getContext('2d'), rr = mulberry32(40 + i), C = [40, 44, 124]; q.fillStyle = q.strokeStyle = cssc(C, .94); q.textBaseline = 'middle';
    q.lineWidth = 5; q.beginPath(); q.roundRect(4, 5, 62, 66, 9); q.stroke(); q.textAlign = 'center'; q.font = '62px "Bebas Neue", sans-serif'; q.fillText(String(i + 1), 35, 42); q.textAlign = 'left'; q.font = '57px "Bebas Neue", sans-serif';
    L.forEach((tx, j) => { q.fillText(tx, 84, 41 + j * 51, w - 90); }); urTintaSV(q, w, h, rr, .95); return s; }); }
/* EL REGLAMENTO (pantalla): un tablero de corcho con la hoja clavada: «REGLAMENTO ELECTORAL» y tres reglas que caen cada una con su golpe de tampón.
   o.n (0…3, con decimales: la regla que está entrando), o.a, o.x, o.y (centro, 0…1), o.w (ancho del tablero en px/k: 1500), o.rot. Devuelve { x, y, w, h, rot } */
function reglamentoPantSV(t, o = {}) { urReglamentoSV(); const R = urInsSV(o, 1500, 740 / 1200, -.012), n = clamp(o.n ?? 3, 0, 3); if (R.a <= .01) return R; const u = R.w / 1200, en = n - Math.floor(n), tq = en > .35 && en < .75 ? Math.sin((en - .35) / .4 * PI) : 0;
  urAbreSV(R); ctx.fillStyle = 'rgba(8,6,16,.42)'; ctx.fillRect(-R.w / 2 + 12 * u, -R.h / 2 + 16 * u, R.w, R.h); ctx.drawImage(URN_SV.corcho, -R.w / 2, -R.h / 2, R.w, R.h);
  ctx.translate(-6 * u, (8 + tq * 2.5) * u); ctx.rotate(.016); ctx.scale(u, u); ctx.fillStyle = 'rgba(40,24,10,.35)'; ctx.fillRect(-410 + 8, -300 + 10, 820, 600); ctx.drawImage(URN_SV.reglaHoja, -410, -300);
  for (let i = 0; i < 3; i++) { const e = n - i; if (e <= 0) break; const S = URN_SV.reglas[i], [sc, al] = urGolpeSV(e), cy = [-300 + 233, -300 + 348, -300 + 488][i]; ctx.save(); ctx.translate(40, cy); ctx.rotate([-.012, .01, -.008][i]); ctx.scale(sc, sc); ctx.globalAlpha = R.a * al; ctx.drawImage(S, -S.width / 2, -S.height / 2); ctx.restore(); }
  ctx.globalAlpha = R.a; urChinchetaSV(ctx, -370, -272, 11, [206, 48, 52]); urChinchetaSV(ctx, 372, -270, 11, [236, 196, 44]);
  urCierraSV(); return R; }
/* ---------- EL FORMULARIO E-1 ---------- */
function urFormE1SV() { if (URN_SV.e1) return URN_SV.e1; const [c, g] = urPapelSV(600, 849, [248, 246, 238], 501), tin = 'rgb(58,60,72)', gris = 'rgb(120,122,134)';
  g.fillStyle = tin; g.textBaseline = 'alphabetic'; g.textAlign = 'left'; g.font = '54px "Bebas Neue", sans-serif'; g.fillText('SINERGIA S.A.', 44, 92); g.font = '700 13px "Space Mono", monospace'; g.fillText('JUNTA ELECTORAL · CIUDAD REJILLA', 46, 112);
  g.lineWidth = 4; g.strokeStyle = tin; g.strokeRect(438, 40, 118, 78); g.font = '64px "Bebas Neue", sans-serif'; g.textAlign = 'center'; g.fillText('E-1', 497, 102);
  g.fillRect(44, 132, 512, 4); g.textAlign = 'left'; g.font = '700 27px "Space Mono", monospace'; g.fillText('FORMULARIO E-1', 44, 176); g.font = '700 21px "Space Mono", monospace'; g.fillText('CANDIDATURA A DIRECCIÓN', 44, 206); g.fillStyle = 'rgb(140,142,152)'; g.fillRect(44, 224, 512, 1.5);
  g.fillStyle = tin; g.font = '700 23px "Space Mono", monospace'; g.fillText('Nombre:', 44, 320); g.fillRect(166, 324, 390, 2.5); g.fillText('Programa:', 44, 432); g.fillRect(194, 436, 362, 2.5); g.fillRect(44, 486, 512, 2); g.fillRect(44, 536, 512, 2);
  g.fillStyle = gris; g.font = '11px "Space Mono", monospace'; g.fillText('(tal como conste en el papel)', 166, 344); g.fillText('(qué hará el lunes; si no lo sabe, se deja en blanco)', 194, 456);
  g.font = '700 13px "Space Mono", monospace'; g.fillText('Art. 1 · Vale lo que pone el papel.', 44, 590);
  g.font = '13px "Space Mono", monospace'; g.fillText('Presentada en:', 44, 652); g.fillText('Fecha:', 44, 690); g.fillText('Da fe:', 44, 728); g.fillStyle = tin; g.font = '700 13px "Space Mono", monospace'; g.fillText('VESTÍBULO', 166, 652); g.fillText('MARTES 12 ENE', 104, 690);
  g.save(); g.translate(170, 722); g.rotate(-.05); manoMN(g, 'S. Mansilla', 34); g.restore();
  g.strokeStyle = gris; g.lineWidth = 2.5; g.setLineDash([7, 5]); g.strokeRect(306, 622, 250, 136); g.setLineDash([]); g.fillStyle = gris; g.font = '700 12px "Space Mono", monospace'; g.textAlign = 'center'; g.fillText('SELLO DE LA JUNTA', 431, 778);
  g.textAlign = 'left'; g.font = '11px "Space Mono", monospace'; g.fillText('Mod. E-1 · Ejemplar para la urna · NO DOBLAR', 44, 818); URN_SV.e1 = c; return c; }
/* EL INSERTO DEL E-1 (pantalla): «FORMULARIO E-1 · CANDIDATURA A DIRECCIÓN». o.nombre (a mano, con o.escribe 0…1; con '' la línea vacía, resaltada en
   fosforito; sin él, la línea sin más; «Ramiro Lagos» sale con la letra ligada de la Copia salvo o.mecanica === false), o.programa (a mano, con
   o.escribeP), o.sello (0…1: entra de golpe en su casilla) con o.selloTxt ('ADMITIDA' | 'ADMITIDO') y o.selloCol, o.a, o.x, o.y, o.w (600), o.rot.
   Devuelve { x, y, w, h, rot, sx, sy } (sx, sy: el centro de la casilla del sello, en px) */
function formE1PantSV(t, o = {}) { const C = urFormE1SV(), R = urInsSV(o, 600, 849 / 600, -.035), u = R.w / 600; [R.sx, R.sy] = urGiraSV(R, (431 - 300) * u, (690 - 424.5) * u); if (R.a <= .01) return R;
  urAbreSV(R); ctx.scale(u, u); ctx.translate(-300, -424.5); ctx.fillStyle = 'rgba(10,10,20,.35)'; ctx.fillRect(12, 17, 600, 849); ctx.drawImage(C, 0, 0);
  const nom = o.nombre;
  if (nom === '') { ctx.fillStyle = `rgba(252,226,40,${.42 + .14 * Math.sin(t * 5)})`; ctx.beginPath(); ctx.roundRect(160, 286, 402, 46, 8); ctx.fill(); ctx.fillStyle = 'rgba(252,226,40,.3)'; ctx.fillRect(154, 296, 12, 26); }
  else if (nom) { if (o.mecanica ?? /^ramiro lagos$/i.test(nom)) urEscribeSV(ctx, 'Ramiro Lagos', 178, 318, 25, o.escribe ?? 1, { col: [22, 26, 60], lw: 2.4 }); else { ctx.save(); ctx.translate(361, 298); ctx.rotate(-.02); manoMN(ctx, String(nom), 62, o.escribe ?? 1); ctx.restore(); } }
  if (o.programa) { ctx.save(); ctx.translate(375, 412); ctx.rotate(-.015); manoMN(ctx, String(o.programa), 46, o.escribeP ?? 1); ctx.restore(); }
  const se = clamp(o.sello ?? 0); if (se > 0) { const T = urTamponSV(o.selloTxt ?? 'ADMITIDA', o.selloCol ?? 'morado', 640), [sc, al] = urGolpeSV(se), tw = 300, th = tw * T.height / T.width; ctx.save(); ctx.translate(431, 690); ctx.rotate(-.11); ctx.scale(sc, sc); ctx.globalAlpha = R.a * al; ctx.drawImage(T, -tw / 2, -th / 2, tw, th); ctx.restore(); }
  urCierraSV(); return R; }
/* ---------- LA PAPELETA ---------- */
const PAPELETA_SV = ['MADAME DÚPLEX', 'DON TARIFA', '', 'RAMIRO LAGOS'];
function urPapeletaSV(linea) { const key = 'papeleta' + (linea ? '|' + linea : ''); if (URN_SV[key]) return URN_SV[key]; const Wc = 440, Hc = 900, c = mk(Wc, Hc), g = c.getContext('2d'), r = mulberry32(1515);
  g.beginPath(); g.moveTo(18, 0); g.lineTo(Wc - 64, 0); g.lineTo(Wc, 64); g.lineTo(Wc, Hc - 18); g.quadraticCurveTo(Wc, Hc, Wc - 18, Hc); g.lineTo(18, Hc); g.quadraticCurveTo(0, Hc, 0, Hc - 18); g.lineTo(0, 18); g.quadraticCurveTo(0, 0, 18, 0); g.closePath(); g.clip();
  const gr = g.createLinearGradient(0, 0, Wc, Hc); gr.addColorStop(0, 'rgb(247,235,204)'); gr.addColorStop(1, 'rgb(238,222,186)'); g.fillStyle = gr; g.fillRect(0, 0, Wc, Hc);
  for (let i = 0; i < 2600; i++) { g.fillStyle = `rgba(${r() < .5 ? '255,250,230' : '150,120,80'},${.04 + r() * .06})`; g.fillRect(r() * Wc, r() * Hc, 1 + r() * 4, 1); }
  const tin = 'rgb(62,58,66)', raya = 'rgba(176,84,66,.8)'; g.textBaseline = 'alphabetic'; g.textAlign = 'left';
  g.fillStyle = 'rgb(150,66,50)'; g.font = '700 22px "Space Mono", monospace'; g.fillText('ELECCIONES A DIRECCIÓN', 28, 56); g.fillStyle = tin; g.font = '96px "Bebas Neue", sans-serif'; g.fillText('PAPELETA', 26, 142); g.fillStyle = 'rgb(110,100,96)'; g.font = '700 12.5px "Space Mono", monospace'; g.fillText('SINERGIA S.A. · VIERNES 15 DE ENERO', 28, 168); if (!linea) g.fillText('Marque UNA casilla con una X.', 28, 188);
  c.cas = [];
  if (linea) { /* la papeleta del cartel final: en vez de las cuatro casillas, una sola línea en grande (se parte en renglones de hasta 13 letras) */
    const L = []; for (const w of String(linea).split(' ')) { if (L.length && (L[L.length - 1] + ' ' + w).length <= 13) L[L.length - 1] += ' ' + w; else L.push(w); }
    g.fillStyle = 'rgba(176,84,66,.07)'; g.fillRect(28, 222, 384, 150 + L.length * 104); g.strokeStyle = raya; g.lineWidth = 2; g.strokeRect(28, 222, 384, 150 + L.length * 104);
    g.fillStyle = tin; g.textAlign = 'center'; g.textBaseline = 'middle'; g.font = '118px "Bebas Neue", sans-serif'; L.forEach((s, i) => g.fillText(s, 220, 352 + i * 104, 356)); g.textAlign = 'left'; g.textBaseline = 'alphabetic'; c.libre = [220, 372 + L.length * 104 + (838 - 372 - L.length * 104) / 2]; }
  else PAPELETA_SV.forEach((s, i) => { const y0 = 212 + i * 150; g.fillStyle = 'rgba(176,84,66,.07)'; g.fillRect(28, y0, 384, 128); g.strokeStyle = raya; g.lineWidth = 2; g.strokeRect(28, y0, 384, 128);
    g.fillStyle = 'rgba(255,252,240,.8)'; g.fillRect(44, y0 + 26, 76, 76); g.strokeStyle = tin; g.lineWidth = 4.5; g.strokeRect(44, y0 + 26, 76, 76); c.cas.push([82, y0 + 64, 76]);
    g.fillStyle = tin; g.textBaseline = 'middle'; if (s) { g.font = '56px "Bebas Neue", sans-serif'; g.fillText(s, 140, y0 + 68, 258); } else g.fillRect(140, y0 + 86, 256, 3.5); g.textBaseline = 'alphabetic'; });
  g.fillStyle = 'rgb(150,66,50)'; g.font = '700 12.5px "Space Mono", monospace'; g.fillText('Introdúzcase en el reloj: UN BECARIO, UN CLAC.', 28, 838); g.fillStyle = 'rgb(110,100,96)'; g.font = '11px "Space Mono", monospace'; g.fillText('Mod. P-1 · Vale lo que pone el papel', 28, 862);
  { const m = g.createLinearGradient(0, Hc - 120, 0, Hc); m.addColorStop(0, 'rgba(150,120,80,0)'); m.addColorStop(1, 'rgba(150,120,80,.14)'); g.fillStyle = m; g.fillRect(0, Hc - 120, Wc, 120); }
  URN_SV[key] = c; return c; }
/* LA PAPELETA (pantalla): la cartulina crema con la forma de la tarjeta de fichar: «ELECCIONES A DIRECCIÓN · PAPELETA» y sus cuatro casillas.
   o.marca (0…3: en qué casilla se traza una X a boli) con o.traza (0…1; por defecto 1), o.duda (0…1: la punta del boli va y viene entre la tercera y
   la cuarta sin tocar; acaba entre las dos), o.boli (false: sin bolígrafo), o.a, o.x, o.y, o.w (400), o.rot. Con o.linea = 'RAMIRO LAGOS VOLVERÁ', la
   misma cartulina sin casillas, con esa sola línea en grande (el cartel final). Devuelve { x, y, w, h, rot, u, lx, ly } (u: px por px del lienzo de
   440 × 900; lx, ly: el centro del hueco que queda bajo la línea, en px, para el sello y lo que se añada a mano) */
function papeletaPantSV(t, o = {}) { const C = urPapeletaSV(o.linea), R = urInsSV(o, 400, C.height / C.width, -.05), u = R.w / C.width; R.u = u; if (C.libre) [R.lx, R.ly] = urGiraSV(R, (C.libre[0] - 220) * u, (C.libre[1] - 450) * u); if (R.a <= .01) return R;
  urAbreSV(R); ctx.scale(u, u); ctx.translate(-C.width / 2, -C.height / 2); ctx.fillStyle = 'rgba(10,8,20,.38)'; ctx.beginPath(); ctx.roundRect(13, 18, C.width, C.height, 18); ctx.fill(); ctx.drawImage(C, 0, 0);
  let boli = null;
  if (o.marca != null && o.marca !== false && C.cas.length) { const [cx, cy] = C.cas[clamp(Math.round(o.marca), 0, 3)], tr = clamp(o.traza ?? 1), r = 27, e1 = clamp(tr / .42), e2 = clamp((tr - .58) / .42), A = [cx - r, cy - r], B = [cx + r, cy + r * 1.04], A2 = [cx + r * 1.02, cy - r * .92], B2 = [cx - r * .96, cy + r];
    ctx.strokeStyle = cssc(TIN_SV.boli, .95); ctx.lineCap = 'round'; ctx.lineWidth = 7; ctx.beginPath(); if (e1 > 0) { ctx.moveTo(A[0], A[1]); ctx.lineTo(lerp(A[0], B[0], e1), lerp(A[1], B[1], e1)); } if (e2 > 0) { ctx.moveTo(A2[0], A2[1]); ctx.lineTo(lerp(A2[0], B2[0], e2), lerp(A2[1], B2[1], e2)); } ctx.stroke();
    if (tr > 0 && tr < 1) { const m = clamp((tr - .42) / .16); boli = tr < .42 ? [lerp(A[0], B[0], e1), lerp(A[1], B[1], e1), 0] : tr < .58 ? [lerp(B[0], A2[0], m), lerp(B[1], A2[1], m), Math.sin(m * PI) * 16] : [lerp(A2[0], B2[0], e2), lerp(A2[1], B2[1], e2), 0]; } }
  const du = o.duda; if (du != null && du > 0 && !boli && C.cas.length) { const f = .5 - .5 * Math.cos(clamp(du) * TAU * 2.25), a = C.cas[2], b = C.cas[3]; boli = [lerp(a[0], b[0], f) + Math.sin(t * 9) * 2 + 4, lerp(a[1], b[1], f) + Math.sin(f * PI) * -6 + Math.cos(t * 7.3) * 2, 16 + Math.sin(t * 3.1) * 4]; }
  if (boli && o.boli !== false) urBoliSV(ctx, boli[0], boli[1], .86, 1.5, { alto: boli[2] / 1.5, L: 1100 });
  urCierraSV(); return R; }
/* ---------- EL COTEJO ---------- */
function urCotejoSV() { if (URN_SV.cotejo) return URN_SV.cotejo; const Wc = 1000, Hc = 640, [c, g] = urPapelSV(Wc, Hc, [248, 244, 230], 404), tin = 'rgb(58,60,72)', gris = 'rgb(120,122,134)';
  g.strokeStyle = tin; g.lineWidth = 3; g.strokeRect(14, 14, Wc - 28, Hc - 28); g.lineWidth = 1; g.strokeRect(21, 21, Wc - 42, Hc - 42);
  g.fillStyle = tin; g.textBaseline = 'middle'; g.textAlign = 'left'; g.font = '44px "Bebas Neue", sans-serif'; g.fillText('JUNTA ELECTORAL', 44, 58); g.textAlign = 'right'; g.font = '700 25px "Space Mono", monospace'; g.fillText('FICHA DE COTEJO', 956, 56); g.fillRect(44, 84, 912, 3.5);
  g.textAlign = 'center'; g.fillStyle = gris; g.font = '700 13px "Space Mono", monospace'; g.fillText('Art. 4 · Una copia solo vale si se coteja con el original. Cotejada y sellada, vale lo mismo.', 500, 104);
  /* las dos fotos de carné: el original y la copia (a celda entera) */
  const foto = (x, bg, spr, rot) => { g.save(); g.translate(x + 125, 244); g.rotate(rot); g.fillStyle = 'rgba(30,24,20,.3)'; g.fillRect(-125 + 5, -125 + 6, 250, 250); g.fillStyle = '#fbfaf4'; g.fillRect(-125, -125, 250, 250); const gb = g.createLinearGradient(0, -113, 0, 113); gb.addColorStop(0, cssc(bg)); gb.addColorStop(1, cssc(shc(bg, -.16))); g.fillStyle = gb; g.fillRect(-113, -113, 226, 226);
    g.save(); g.beginPath(); g.rect(-113, -113, 226, 226); g.clip(); urSpriteSV(g, spr, 4, 2, 10); g.restore(); g.restore(); };
  foto(150, [176, 200, 222], elencoCanvas('ramiro', { spy: true }), -.02);
  foto(600, [206, 206, 204], typeof copiaCanvas === 'function' ? copiaCanvas({ shades: true }) : elencoCanvas('ramiro', { spy: true, shades: true }), .025);
  /* la copia va plastificada: una banda de brillo y las rayas del escáner */
  g.save(); g.translate(725, 244); g.rotate(.025); g.beginPath(); g.rect(-113, -113, 226, 226); g.clip(); g.fillStyle = 'rgba(40,40,44,.1)'; for (let y = -113; y < 113; y += 6) g.fillRect(-113, y, 226, 1.5); g.rotate(-.6); g.fillStyle = 'rgba(255,255,255,.34)'; g.fillRect(-200, -40, 400, 26); g.fillStyle = 'rgba(255,255,255,.2)'; g.fillRect(-200, 2, 400, 9); g.restore();
  urCeloSV(g, 275, 118, 70, 22, -.05); urCeloSV(g, 725, 118, 70, 22, .06);
  g.fillStyle = tin; g.font = '50px "Bebas Neue", sans-serif'; g.fillText('ORIGINAL', 275, 404); g.fillText('COPIA', 725, 404); g.fillStyle = 'rgb(150,152,162)'; g.font = '120px "Bebas Neue", sans-serif'; g.fillText('=', 500, 236); g.font = '54px "Bebas Neue", sans-serif'; g.fillText('¿', 458, 232); g.fillText('?', 544, 240);
  c.rows = [458, 503, 548, 598]; ['PICO', 'SOMBRERO', 'GABARDINA', 'VOZ'].forEach((s, i) => { const y = c.rows[i]; g.fillStyle = tin; g.textAlign = 'left'; g.font = '40px "Bebas Neue", sans-serif'; g.fillText(s, 150, y + 2); const x0 = 150 + g.measureText(s).width + 14;
    if (i < 3) { g.fillStyle = 'rgba(120,122,134,.8)'; for (let x = x0; x < 792; x += 10) g.fillRect(x, y + 12, 4, 2); } g.strokeStyle = tin; g.lineWidth = 3; g.strokeRect(808, y - 17, 34, 34); });
  g.textAlign = 'center'; URN_SV.cotejo = c; return c; }
/* EL INSERTO DEL COTEJO (pantalla): la ficha partida en dos, «ORIGINAL» (Ramiro) y «COPIA» (la Copia, con sus gafas), y debajo los renglones que
   se van marcando con un visto: o.n (0…3, con decimales: PICO, SOMBRERO, GABARDINA) y o.voz (0…1: «CUAC», luego «CUEC» y, al final, a lápiz,
   «casi»). o.a, o.x, o.y, o.w (1240), o.rot. Devuelve { x, y, w, h, rot } */
function cotejoPantSV(t, o = {}) { const C = urCotejoSV(), R = urInsSV(o, 1240, C.height / C.width, -.018), u = R.w / C.width, n = clamp(o.n ?? 0, 0, 3), vz = clamp(o.voz ?? 0); if (R.a <= .01) return R;
  urAbreSV(R); ctx.scale(u, u); ctx.translate(-C.width / 2, -C.height / 2); ctx.fillStyle = 'rgba(10,8,20,.38)'; ctx.fillRect(13, 17, C.width, C.height); ctx.drawImage(C, 0, 0);
  ctx.lineCap = 'round'; ctx.lineJoin = 'round';
  for (let i = 0; i < 3; i++) { const e = clamp(n - i); if (e <= 0) break; const y = C.rows[i], P = [[812, y - 2], [823, y + 11], [850, y - 21]], e1 = clamp(e / .35), e2 = clamp((e - .35) / .65); ctx.strokeStyle = cssc(TIN_SV.verde, .95); ctx.lineWidth = 7; ctx.beginPath(); ctx.moveTo(P[0][0], P[0][1]); ctx.lineTo(lerp(P[0][0], P[1][0], e1), lerp(P[0][1], P[1][1], e1)); if (e2 > 0) ctx.lineTo(lerp(P[1][0], P[2][0], e2), lerp(P[1][1], P[2][1], e2)); ctx.stroke(); }
  if (vz > 0) { const y = C.rows[3], e1 = clamp(vz * 3), e2 = clamp(vz * 3 - 1), e3 = clamp(vz * 3 - 2);
    ctx.save(); ctx.translate(330, y - 2); ctx.rotate(-.03); manoMN(ctx, '¡CUAC!', 54, e1); ctx.restore();
    if (e2 > 0) { ctx.fillStyle = 'rgb(120,122,134)'; ctx.font = '40px "Bebas Neue", sans-serif'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.globalAlpha = R.a * clamp(e2 * 4); ctx.fillText('/', 452, y + 2); ctx.globalAlpha = R.a; const s = 'CUEC.', k = Math.round(e2 * s.length); ctx.fillStyle = 'rgb(84,84,90)'; ctx.font = '700 36px "Space Mono", monospace'; ctx.textAlign = 'left'; ctx.fillText(s.slice(0, k), 484, y + 2); }
    if (e3 > 0) { ctx.save(); ctx.translate(735, y - 6); ctx.rotate(-.1); manoMN(ctx, '...casi', 58, e3, TIN_SV.grafito); if (e3 > .8) { const q = (e3 - .8) / .2; ctx.strokeStyle = cssc(TIN_SV.grafito, .85); ctx.lineWidth = 3; ctx.beginPath(); for (let i = 0; i <= 20 * q; i++) { const x = -56 + i * 5.8, yy = 26 + Math.sin(i * 1.1) * 3; i ? ctx.lineTo(x, yy) : ctx.moveTo(x, yy); } ctx.stroke(); } ctx.restore();
      if (e3 > .5) { ctx.fillStyle = cssc(TIN_SV.grafito, .9 * clamp((e3 - .5) * 4)); ctx.font = '700 40px "Caveat", cursive'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText('≈', 825, y); } } }
  urCierraSV(); return R; }
/* ---------- LA CIRCULAR N.º 1 ---------- */
function urCircularSV() { if (URN_SV.circular) return URN_SV.circular; const [c, g] = urPapelSV(760, 540, [249, 247, 240], 601), tin = 'rgb(58,60,72)', r = mulberry32(602);
  g.fillStyle = tin; g.textBaseline = 'alphabetic'; g.textAlign = 'left'; g.font = '54px "Bebas Neue", sans-serif'; g.fillText('SINERGIA S.A.', 44, 82); g.font = '700 13px "Space Mono", monospace'; g.fillText('TORRE CENTRAL · CIUDAD REJILLA', 46, 102);
  g.lineWidth = 3.5; g.strokeStyle = tin; g.strokeRect(500, 38, 216, 66); g.textAlign = 'center'; g.font = '700 21px "Space Mono", monospace'; g.fillText('CIRCULAR N.º 1', 608, 79); g.fillRect(44, 120, 672, 4);
  g.font = '700 22px "Space Mono", monospace'; g.fillText('D I R E C C I Ó N', 380, 166); g.textAlign = 'left'; g.font = '16px "Space Mono", monospace'; g.fillStyle = 'rgb(96,98,110)'; g.fillText('A todas las plantas:', 64, 222);
  /* la frase, a máquina: cada letra con su altura y su carga de tinta */
  { const s = 'Mañana, a las ocho.', px = 47; g.font = `700 ${px}px "Space Mono", monospace`; const cw = g.measureText('M').width; let x = 380 - cw * s.length / 2; g.textAlign = 'left'; for (const ch of s) { g.fillStyle = `rgba(40,40,52,${.78 + r() * .2})`; g.fillText(ch, x + (r() - .5) * 1.4, 314 + (r() - .5) * 2.6); if (r() < .3) { g.fillStyle = 'rgba(40,40,52,.3)'; g.fillText(ch, x + .9, 314.6); } x += cw; } }
  g.fillStyle = tin; g.fillRect(418, 452, 296, 2); g.font = '15px "Space Mono", monospace'; g.fillText('Fdo.: Ramiro Lagos', 420, 474); g.fillStyle = 'rgb(120,122,134)'; g.font = '11px "Space Mono", monospace'; g.fillText('Dirección', 420, 490); g.fillText('Mod. C-1 · Cúmplase · NO DOBLAR', 64, 506);
  URN_SV.circular = c; return c; }
/* LA CIRCULAR (pantalla): «SINERGIA S.A. · DIRECCIÓN · CIRCULAR N.º 1», una frase a máquina («Mañana, a las ocho.») y «Fdo.: Ramiro Lagos».
   o.firma (0…1: la firma, de un trazo; por defecto 1), o.sello (0…1: el sellito morado «(copia compulsada)»; por defecto 1), o.a, o.x, o.y, o.w (900), o.rot */
function circularPantSV(t, o = {}) { const C = urCircularSV(), R = urInsSV(o, 900, C.height / C.width, .028), u = R.w / C.width; if (R.a <= .01) return R;
  urAbreSV(R); ctx.scale(u, u); ctx.translate(-C.width / 2, -C.height / 2); ctx.fillStyle = 'rgba(10,10,20,.36)'; ctx.fillRect(12, 16, C.width, C.height); ctx.drawImage(C, 0, 0);
  const se = clamp(o.sello ?? 1); if (se > 0) { const T = urTamponSV('(copia compulsada)', 'morado', 420, { mini: true }), [sc, al] = urGolpeSV(se), tw = 268, th = tw * T.height / T.width; ctx.save(); ctx.translate(232, 436); ctx.rotate(-.075); ctx.scale(sc, sc); ctx.globalAlpha = R.a * al; ctx.drawImage(T, -tw / 2, -th / 2, tw, th); ctx.restore(); }
  urEscribeSV(ctx, 'Ramiro Lagos', 428, 446, 21.5, o.firma ?? 1, { col: [22, 26, 60], lw: 2.3 });
  urCierraSV(); return R; }
/* ---------- LA FIRMA ---------- */
/* el canto de la Copia que lleva el bolígrafo: una esquina de su funda de plástico y, dentro, sus píxeles de tóner (el ala y el costado, con el
   contorno negro y las rayas del tambor), con el brillo que la recorre. En las coordenadas del boli: x a lo largo, desde la punta */
const ALA_SV = ['..KKKKKKKKKKKKKK', '.KccccCCCCCCCCCC', 'KcccCCCCCCCCCCCC', 'KccCCCKKKKKCCCCC', 'KcCCCCCCCCCCCCCC', '.KCCCCCCCCCCCCCC', '..KKCCCCCCCCCCCC', '....KKKKKKKKKKKK'];
function urAlaSV(g, t) { const funda = () => { g.beginPath(); g.roundRect(104, -72, 760, 440, 52); }, C = 46, x0 = 150, y0 = -36, pal = { K: 'rgb(30,30,34)', c: 'rgb(116,116,118)', C: 'rgb(172,172,174)' };
  g.save(); g.save(); g.translate(14, 20); g.fillStyle = 'rgba(20,18,36,.24)'; funda(); g.fill(); g.restore(); g.fillStyle = 'rgba(228,236,246,.5)'; funda(); g.fill();
  g.save(); funda(); g.clip(); ALA_SV.forEach((row, j) => { for (let i = 0; i < row.length; i++) if (pal[row[i]]) { g.fillStyle = pal[row[i]]; g.fillRect(x0 + i * C, y0 + j * C, C + .6, C + .6); } });
  g.fillStyle = 'rgba(30,30,34,.15)'; for (let j = 0; j < 8; j++) g.fillRect(x0, y0 + j * C + C * .56, 16 * C, C * .13); g.fillStyle = 'rgba(255,255,255,.1)'; for (let i = 3; i < 16; i += 4) g.fillRect(x0 + i * C + C * .3, y0, C * .12, 8 * C);
  { const bx = 160 + ((t * 52) % 900); g.transform(1, 0, -.6, 1, 0, 0); g.fillStyle = 'rgba(255,255,255,.3)'; g.fillRect(bx - 60, -90, 46, 480); g.fillStyle = 'rgba(255,255,255,.16)'; g.fillRect(bx + 4, -90, 14, 480); } g.restore();
  g.strokeStyle = 'rgba(255,255,255,.9)'; g.lineWidth = 5; funda(); g.stroke(); g.strokeStyle = 'rgba(150,160,180,.55)'; g.lineWidth = 1.6; g.beginPath(); g.roundRect(119, -57, 730, 410, 40); g.stroke(); g.restore(); }
/* LA FIRMA (pantalla completa, opaca): el primerísimo plano de la línea «Dirección: ____» del 7-B, con sus tres sellos, sobre la mesa de la planta
   100 bajo la lámpara; un bolígrafo la firma «Ramiro Lagos» con letra perfecta, de un solo trazo. o.u (0…1: lo firmado; el último 5 % el boli se aparta a la derecha; con 0 espera en
   el aire: o.baja 0…1 lo acerca al papel), o.fuera (0…1: ya firmado, el boli se va del cuadro), o.ala (false: sin el ala plastificada de la Copia), o.boli (false: sin bolígrafo), o.a, o.x, o.y (dónde
   cae el centro de la línea: .5, .57), o.w (el ancho de la hoja en px/k: 1830), o.rot (−0,03) */
function firmaPantSV(t, o = {}) { const a = o.a ?? 1; if (a <= .01) return; const k = insK(), sc = (o.w ?? 1830) / 600 * k, rot = o.rot ?? -.03, u = clamp(o.u ?? 0), FX = 371, FY = 764, tin = 'rgb(58,60,72)', gris = 'rgb(120,122,134)';
  ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = a; ctx.imageSmoothingEnabled = true;
  /* la mesa: madera oscura con su veta */
  ctx.fillStyle = 'rgb(46,28,24)'; ctx.fillRect(0, 0, W, H); ctx.fillStyle = 'rgba(96,58,40,.35)'; for (let i = 0; i < 22; i++) ctx.fillRect(0, H * (hsh(i, 61) + Math.sin(i * 2.1) * .01), W, Math.max(1, H * .004 * (.4 + hsh(i, 62))));
  ctx.translate((o.x ?? .5) * W, (o.y ?? .57) * H); ctx.rotate(rot); ctx.scale(sc, sc); ctx.translate(-FX, -FY);
  ctx.fillStyle = 'rgba(8,4,10,.45)'; ctx.fillRect(7, 9, 600, 849); ctx.fillStyle = 'rgb(248,246,238)'; ctx.fillRect(0, 0, 600, 849);
  for (let i = 0; i < 3; i++) { const x = 62 + i * 168, y = 530; ctx.strokeStyle = gris; ctx.lineWidth = 2.5; ctx.setLineDash([7, 5]); ctx.strokeRect(x, y, 140, 140); ctx.setLineDash([]); ctx.fillStyle = gris; ctx.font = '700 12px "Space Mono", monospace'; ctx.textAlign = 'center'; ctx.textBaseline = 'alphabetic'; ctx.fillText(['1 · REGISTRO', '2 · CONFORME', '3 · SALIDA'][i], x + 70, y + 160);
    ctx.save(); ctx.translate(x + 70, y + 70); ctx.rotate([-.12, .07, -.05][i]); ctx.drawImage(selloTintaMN(['REGISTRADO', 'CONFORME', 'TRAMITADO'][i], i === 1 ? TINTA_MN.azul : TINTA_MN.morada), -68, -68, 136, 136); ctx.restore(); }
  ctx.textAlign = 'left'; ctx.fillStyle = tin; ctx.font = '700 20px "Space Mono", monospace'; ctx.fillText('Dirección:', 44, 762); ctx.fillRect(186, 764, 370, 2.5); ctx.font = '11px "Space Mono", monospace'; ctx.fillStyle = gris; ctx.fillText('(firma y sello de quien manda)', 300, 782); ctx.fillText('Mod. 7-B · Ejemplar para Dirección · NO DOBLAR', 44, 818);
  const uw = clamp(u / .95), ret = sm(clamp((u - .95) / .05)), tip = urEscribeSV(ctx, 'Ramiro Lagos', 196, 760, 27, uw, { col: [20, 24, 58], lw: 2.5 });
  if (o.boli !== false) { const baja = clamp(o.baja ?? 1), alto = u > 0 ? lerp(tip[2] || 0, 30, ret) : lerp(46, 5, baja), tr = u > 0 ? 0 : (Math.sin(t * 2.3) * .8 + Math.sin(t * 3.7) * .5), bx = lerp(tip[0], 196 + urLigaSV('Ramiro Lagos').w * 27 + 34 + (o.fuera ?? 0) * 700, ret), by = lerp(tip[1], 772 + (o.fuera ?? 0) * 620, ret) + tr;
    if (o.ala !== false) { ctx.save(); ctx.translate(bx, by - alto); ctx.rotate(.74); urAlaSV(ctx, t); ctx.restore(); }
    urBoliSV(ctx, bx, by, .74, 1, { alto, L: 760 });
    /* una cartulina no agarra: el boli va pegado al ala con dos tiras de celo */
    if (o.ala !== false) { ctx.save(); ctx.translate(bx, by - alto); ctx.rotate(.74); urCeloSV(ctx, 250, 0, 36, 92, .05); urCeloSV(ctx, 452, 2, 36, 100, -.04); ctx.restore(); } }
  /* la lámpara de la Junta: un cono cálido y todo lo demás, a oscuras */
  ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = a; const g1 = ctx.createRadialGradient(W * .5, H * .5, H * .16, W * .5, H * .5, W * .7); g1.addColorStop(0, 'rgba(255,214,150,.07)'); g1.addColorStop(.42, 'rgba(60,34,30,.14)'); g1.addColorStop(1, 'rgba(6,4,12,.9)'); ctx.fillStyle = g1; ctx.fillRect(0, 0, W, H);
  ctx.restore(); T0(); }
/* ---------- LA PEGATINA DE BLAS ---------- */
function urPegatinaSV() { if (URN_SV.pegatina) return URN_SV.pegatina; const Wc = 760, Hc = 500, c = mk(Wc, Hc), g = c.getContext('2d'), r = mulberry32(88), azul = 'rgb(34,54,124)';
  g.beginPath(); g.roundRect(0, 0, Wc, Hc, 46); g.clip(); g.fillStyle = 'rgb(252,252,248)'; g.fillRect(0, 0, Wc, Hc); for (let i = 0; i < 1800; i++) { g.fillStyle = `rgba(120,120,130,${.02 + r() * .04})`; g.fillRect(r() * Wc, r() * Hc, 1 + r() * 2, 1); }
  g.fillStyle = azul; g.fillRect(0, 0, Wc, 196); g.fillRect(0, Hc - 30, Wc, 30); g.fillStyle = 'rgba(255,255,255,.08)'; g.fillRect(0, 0, Wc, 60);
  g.fillStyle = '#fff'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.font = '128px "Bebas Neue", sans-serif'; g.fillText('HOLA,', 380, 76); g.font = '700 44px "Space Mono", monospace'; g.fillText('M E   L L A M O', 380, 158);
  g.fillStyle = 'rgba(120,124,140,.7)'; g.fillRect(96, 420, 568, 4); g.strokeStyle = 'rgba(20,30,80,.35)'; g.lineWidth = 3; g.beginPath(); g.roundRect(1.5, 1.5, Wc - 3, Hc - 3, 45); g.stroke();
  URN_SV.pegatina = c; return c; }
/* LA PEGATINA (pantalla): «HOLA, ME LLAMO» y la línea, en grande, pegada sobre un trozo de cartón. o.escribe (0…1: a rotulador, despacio, con el
   pulso que tiene uno la primera vez: «Blas»), o.roti (false: sin el rotulador), o.carton (false: sin el cartón de fondo), o.a, o.x, o.y, o.w (900), o.rot */
function pegatinaPantSV(t, o = {}) { const C = urPegatinaSV(), R = urInsSV(o, 900, C.height / C.width, .03), u = R.w / C.width, es = clamp(o.escribe ?? 0); if (R.a <= .01) return R;
  if (!URN_SV.pegCarton) { const cc = mk(520, 380), gc = cc.getContext('2d'); urCartonSV(gc, 0, 0, 520, 380, 89, [176, 132, 86]); URN_SV.pegCarton = cc; }
  urAbreSV(R); ctx.scale(u, u); if (o.carton !== false) { ctx.save(); ctx.rotate(-.045); ctx.fillStyle = 'rgba(8,6,14,.4)'; ctx.fillRect(-520 + 14, -380 + 18, 1040, 760); ctx.drawImage(URN_SV.pegCarton, -520, -380, 1040, 760); ctx.restore(); }
  ctx.translate(-C.width / 2, -C.height / 2); ctx.fillStyle = 'rgba(40,24,10,.3)'; ctx.beginPath(); ctx.roundRect(6, 9, C.width, C.height, 46); ctx.fill(); ctx.drawImage(C, 0, 0);
  const tip = urEscribeSV(ctx, 'Blas', 214, 408, 84, es, { col: [26, 26, 34], lw: 11.5, temblor: 2.2 });
  if (es > 0 && es < 1 && o.roti !== false) urBoliSV(ctx, tip[0], tip[1], .8, 1.9, { roti: true, L: 620 });
  urCierraSV(); return R; }
/* ---------- EL CONTADOR DE PLANTAS ---------- */
const SIETE_SV = ['abcdef', 'bc', 'abged', 'abgcd', 'fgbc', 'afgcd', 'afgedc', 'abc', 'abcdefg', 'abcdfg'];
/* un dígito de siete segmentos en la caja (x, y, w, h) del contexto: los encendidos en `col`, los apagados apenas se ven */
function urSieteSV(g, d, x, y, w, h, col) { const th = w * .19, m = th * .16, hh = (h - th) / 2, S = { a: [0, 0, 1], g: [0, hh, 1], d: [0, hh * 2, 1], f: [0, 0, 0], b: [w - th, 0, 0], e: [0, hh, 0], c: [w - th, hh, 0] }, on = d == null ? '' : SIETE_SV[d];
  const seg = (sx, sy, hor) => { g.beginPath(); if (hor) { const x0 = x + th * .5 + m, x1 = x + w - th * .5 - m, yc = y + sy + th / 2; g.moveTo(x0, yc); g.lineTo(x0 + th / 2, yc - th / 2); g.lineTo(x1 - th / 2, yc - th / 2); g.lineTo(x1, yc); g.lineTo(x1 - th / 2, yc + th / 2); g.lineTo(x0 + th / 2, yc + th / 2); }
    else { const xc = x + sx + th / 2, y0 = y + sy + th * .5 + m, y1 = y + sy + hh + th * .5 - m; g.moveTo(xc, y0); g.lineTo(xc + th / 2, y0 + th / 2); g.lineTo(xc + th / 2, y1 - th / 2); g.lineTo(xc, y1); g.lineTo(xc - th / 2, y1 - th / 2); g.lineTo(xc - th / 2, y0 + th / 2); } g.closePath(); };
  for (const q in S) { const enc = on.includes(q); seg(S[q][0], S[q][1], S[q][2]); if (enc) { g.lineJoin = 'round'; g.strokeStyle = `rgba(${col},.2)`; g.lineWidth = th * .9; g.stroke(); g.fillStyle = `rgb(${col})`; g.fill(); } else { g.fillStyle = `rgba(${col},.07)`; g.fill(); } } }
/* EL INDICADOR DEL ASCENSOR (pantalla): una placa de acero con su ventana negra, la flecha de subir y la planta en siete segmentos ámbar.
   o.planta (1…100; con decimales vale: enseña la entera), o.sube (false: la flecha quieta; por defecto corre mientras planta < 100), o.a, o.x, o.y, o.w (560), o.rot */
function contadorPlantasSV(t, o = {}) { const R = urInsSV(o, 560, .5, 0), u = R.w / 560, pl = clamp(Math.floor((o.planta ?? 1) + 1e-6), 0, 199), sube = o.sube ?? pl < 100, col = '255,176,46'; if (R.a <= .01) return R;
  urAbreSV(R); ctx.scale(u, u); ctx.translate(-280, -140);
  ctx.fillStyle = 'rgba(6,6,14,.45)'; ctx.beginPath(); ctx.roundRect(8, 12, 560, 280, 16); ctx.fill();
  { const g = ctx.createLinearGradient(0, 0, 560, 280); g.addColorStop(0, 'rgb(186,190,200)'); g.addColorStop(.35, 'rgb(140,144,154)'); g.addColorStop(.6, 'rgb(170,174,184)'); g.addColorStop(1, 'rgb(112,116,126)'); ctx.fillStyle = g; ctx.beginPath(); ctx.roundRect(0, 0, 560, 280, 16); ctx.fill(); }
  ctx.fillStyle = 'rgba(255,255,255,.1)'; for (let i = 0; i < 28; i++) ctx.fillRect(6, 8 + i * 9.6 + hsh(i, 2) * 4, 548, 1); ctx.fillStyle = 'rgba(255,255,255,.4)'; ctx.fillRect(10, 2, 540, 2);
  for (const [x, y] of [[20, 20], [540, 20], [20, 260], [540, 260]]) { ctx.fillStyle = 'rgb(96,100,110)'; ctx.beginPath(); ctx.arc(x, y, 7, 0, TAU); ctx.fill(); ctx.fillStyle = 'rgb(190,194,204)'; ctx.beginPath(); ctx.arc(x - 1, y - 1, 5, 0, TAU); ctx.fill(); ctx.strokeStyle = 'rgb(84,88,98)'; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(x - 4, y + 3); ctx.lineTo(x + 3, y - 4); ctx.stroke(); }
  ctx.fillStyle = 'rgb(52,54,62)'; ctx.font = '700 17px "Space Mono", monospace'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText('P L A N T A', 280, 36);
  ctx.fillStyle = 'rgb(40,42,50)'; ctx.beginPath(); ctx.roundRect(44, 56, 472, 190, 10); ctx.fill(); ctx.fillStyle = 'rgb(14,12,10)'; ctx.beginPath(); ctx.roundRect(50, 62, 460, 178, 7); ctx.fill();
  /* la flecha: tres galones que corren hacia arriba */
  for (let i = 0; i < 3; i++) { const f = sube ? ((t * 1.7 + i / 3) % 1) : i / 3, y = 214 - f * 124, al = sube ? Math.sin(f * PI) : (i === 2 ? 1 : .0); if (!sube && i < 2) continue; ctx.strokeStyle = `rgba(${col},${.15 + .85 * al})`; ctx.lineWidth = 13; ctx.lineCap = 'round'; ctx.lineJoin = 'round'; ctx.beginPath(); const yy = sube ? y : 130; ctx.moveTo(84, yy + 22); ctx.lineTo(116, yy - 12); ctx.lineTo(148, yy + 22); ctx.stroke(); }
  ctx.save(); ctx.transform(1, 0, -.07, 1, 12, 0); const ds = String(pl).padStart(3, ' '); for (let i = 0; i < 3; i++) urSieteSV(ctx, ds[i] === ' ' ? null : +ds[i], 196 + i * 102, 84, 82, 134, col); ctx.restore();
  ctx.fillStyle = 'rgba(255,255,255,.05)'; ctx.beginPath(); ctx.moveTo(50, 62); ctx.lineTo(300, 62); ctx.lineTo(210, 240); ctx.lineTo(50, 240); ctx.fill();
  urCierraSV(); return R; }
/* ---------- EL MARCADOR DEL RECUENTO ---------- */
function urMarcadorSV() { if (URN_SV.marcador) return URN_SV.marcador; const Wc = 1180, Hc = 700, c = mk(Wc, Hc), g = c.getContext('2d'); urPizarraFondoSV(g, Wc, Hc, 26, 2998);
  urTizaSV(g, 'EN BLANCO', 268, 104, 92, { max: 400 }); urTizaSV(g, 'RAMIRO LAGOS', 912, 104, 92, { max: 420 }); urTizaSV(g, 'RECUENTO', 590, 66, 34, { alfa: .6 });
  g.strokeStyle = cssc(TIN_SV.tiza, .75); g.lineCap = 'round'; g.lineWidth = 4; g.beginPath(); g.moveTo(70, 160); g.lineTo(470, 157); g.moveTo(712, 158); g.lineTo(1112, 161); g.moveTo(486, 652); g.lineTo(696, 650); g.stroke();
  /* la raya de la mayoría, a trazos, y las marcas de la escala */
  g.lineWidth = 3; g.beginPath(); for (let x = 478; x < 704; x += 22) { g.moveTo(x, 172 + Math.sin(x) * 1.5); g.lineTo(x + 12, 172 + Math.cos(x) * 1.5); } for (let i = 1; i < 6; i++) { const y = 650 - i * 478 / 6; g.moveTo(580, y); g.lineTo(602, y); } g.stroke();
  /* la tiza rayada con que se rellenan las barras */
  { const p = mk(64, 64), q = p.getContext('2d'), r = mulberry32(12); q.strokeStyle = cssc(TIN_SV.tiza, .86); q.lineCap = 'round'; for (let i = -64; i < 128; i += 5) { q.lineWidth = 2 + r() * 2.4; q.globalAlpha = .55 + r() * .45; q.beginPath(); q.moveTo(i, 64); q.lineTo(i + 30 + r() * 4, 0); q.stroke(); } URN_SV.rayado = p; }
  URN_SV.marcador = c; return c; }
/* EL MARCADOR (pantalla): la pizarra en primer plano: dos columnas enfrentadas, «EN BLANCO» y «RAMIRO LAGOS», cada una con su número grande a tiza
   (o.b, o.r) y, en el centro, sus dos barras, que suben a la par hacia la raya de la mayoría. o.max (lo que vale la barra llena: 1500),
   o.tension (0…1: tiemblan los números y las barras), o.a, o.x, o.y, o.w (1320), o.rot. Devuelve { x, y, w, h, rot } */
function marcadorPantSV(t, o = {}) { const C = urMarcadorSV(), R = urInsSV(o, 1320, C.height / C.width, -.01), u = R.w / C.width, te = clamp(o.tension ?? 0), mx = o.max ?? 1500, V = [Math.max(0, Math.floor(o.b ?? 0)), Math.max(0, Math.floor(o.r ?? 0))]; if (R.a <= .01) return R;
  urAbreSV(R); ctx.scale(u, u); ctx.translate(-C.width / 2, -C.height / 2); ctx.fillStyle = 'rgba(8,6,16,.42)'; ctx.fillRect(14, 18, C.width, C.height); ctx.drawImage(C, 0, 0);
  ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  V.forEach((v, i) => { const cx = i ? 912 : 268, tb = te * Math.sin(t * (23 + i * 5) + i * 2), x0 = i ? 606 : 500, bh = clamp(v / mx) * 478 + te * 3 * Math.sin(t * 31 + i * 1.7);
    ctx.save(); ctx.translate(cx, 392); ctx.rotate(tb * .012); ctx.scale(1 + te * .025 * Math.sin(t * 17 + i), 1 + te * .025 * Math.sin(t * 17 + i)); ctx.fillStyle = cssc(TIN_SV.tiza, .95); ctx.font = '700 250px "Caveat", cursive'; ctx.fillText(urMilesSV(v), tb * 1.4, 0, 400); ctx.restore();
    if (bh > 1) { ctx.save(); ctx.fillStyle = ctx.createPattern(URN_SV.rayado, 'repeat'); ctx.translate(x0, 650); ctx.fillRect(0, -bh, 74, bh); ctx.strokeStyle = cssc(TIN_SV.tiza, .9); ctx.lineWidth = 4; ctx.lineJoin = 'round'; ctx.strokeRect(0, -bh, 74, bh); ctx.restore(); } });
  ctx.fillStyle = cssc(TIN_SV.tiza, .8); ctx.font = '700 30px "Caveat", cursive'; ctx.fillText(urMilesSV(mx), 590, 150);
  urCierraSV(); return R; }
/* =========================== LA CARGA =========================== */
LOAD_MO.push(['Imprimiendo papeletas, carteles y sellos…', () => { for (const s of ['ADMITIDA', 'ADMITIDO', 'COMPULSADA', 'COPIA COMPULSADA']) { urTamponSV(s, 'morado', 640); urTamponSV(s, 'morado', 520); } urSalpicaSV('morado'); urTamponSV('(copia compulsada)', 'morado', 420, { mini: true });
  for (const s of ['¿QUÉ ES VOTAR?', 'EL VIERNES SE VOTA', 'SE VOTA']) urPancartaSV(s); for (const s of ['JUNTA ELECTORAL', 'CANDIDATURAS · FORMULARIO E-1']) urRotuloSV(s);
  urUrnaSV(); urPizarraSV(); urCajasSV(); urFolletosSV(); urPeajeSV(); for (const q of ['duplex', 'tarifa', 'blas', 'copia']) urCartelSV(q); urCartelSV('blas', { nolose: true });
  urReglamentoSV(); urFormE1SV(); urPapeletaSV(); urCotejoSV(); urCircularSV(); urPegatinaSV(); urMarcadorSV(); urLigaSV('Ramiro Lagos'); urLigaSV('Blas'); }]);
