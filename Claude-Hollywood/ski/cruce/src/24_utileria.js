/* =====================================================================
   SKI · ESPECIAL «EL HOMBRE DE LA ESPADA BARATA» · LA UTILERÍA, LOS INSERTOS Y LO QUE LES FALTA A LOS DECORADOS (KC2)
   Prefijo `uti`, nombres acabados en CR. Todo es función de t; lo caro se hornea una vez (LOAD_SK) o perezoso, en UTI_CR.

   DÓNDE SE PINTA CADA COSA (los decorados grises —el bar, la planta cien, la oficina, el tejado, Rejilla— pintan EN GRIS lo que va en `pon`):
     · Lo que va en el mundo recibe `put_` y se ordena solo por z: llámalo DENTRO de `pon(put_, t, A)` del decorado.
     · Lo que tiene que verse EN COLOR en un decorado gris se llama OTRA VEZ, igual, dentro de `o.color(put_, t)` (ese put_ pinta en el
       acto, por delante de todo). Va en color: el vale (utiValeCR), la luz del escáner (utiEscanerColorCR), la pantalla de la consola
       (utiConsolaCR), la barra que barre a SKI (utiBarridoCR), la mano y el nenúfar si caen en un decorado gris.
     · Los insertos (…InsertoCR) y la tarjeta final pintan la PANTALLA ENTERA: van en lugar del decorado, sin cámara.
   Las alturas `y` son en cm hacia arriba; los sitios, [x, y, z] o [x, z], como en src/20_prestamos.js.

   LO QUE HAY (la API completa, con sus opciones, está encima de cada función):
     EL ANUNCIO DE SINERGIA   utiAnuncioCR(g, w, h, t, o) · utiAnuncioPanelCR(t, o) · utiTeleCR(put_, t, o) · utiAnuncioInsertoCR(t, o)
     EL VALE DE COMEDOR       utiValeCR(put_, t, x, y, z, o) · utiValeInsertoCR(t, o)
     LAS ANCLAS               UTI_ANCLAS_CR (para KC1: boca, nacen, ranura, asiento…) · UTI_OFI_CR · UTI_CAM_CR (cámaras del escáner)
     EL GRAN ESCÁNER          UTI_ESC_CR · utiEscanerCR(put_, t, o) · utiEscanerColorCR(put_, t, o) · utiConsolaCR(put_, t, o) ·
                              utiBarridoCR(put_, t, o) · utiTapaUCR(t, o) · utiManoInsertoCR(t, o)
     LOS FOLIOS NEGROS        utiFoliosNegrosCR(put_, t, t0, o)  (los de la bandeja salen con utiEscanerCR, o.ritmo)
     LA COPIA                 utiFirmaCR(put_, t, x, y, z, o)  (el boli pegado con celo ya lo trae copiaCR: o.boli, de serie)
     LA OFICINA (planta 30)   utiRelojFicharCR(put_, t, x, z, o) · utiMesaBecarioCR(put_, t, o) · utiVasoCafeCR(put_, t, x, y, z, o) ·
                              utiEmpleadoMesCR(put_, t, o) · utiEmpleadoInsertoCR(t, o)
     COSAS SUELTAS            utiNenufarCR(put_, t, x, y, z, o) · utiClavelCR(put_, t, x, y, z, o) · utiCharcoCR(put_, t, x, y, z, o) ·
                              utiTorrijaCR(put_, t, x, y, z, o)
     LA TARJETA FINAL         utiTarjetaCR(t, o)
     PARA EL SONIDO           utiTiemposCR()
   La hoja: pruebas/utileria.js → pruebas/out/hoja_utileria.png.
   ===================================================================== */
const UTI_CR = {};   /* lo horneado (lienzos), perezoso */
const utiSegCR = (t, a, b) => clamp((t - a) / (b - a || 1e-6));
const utiQCR = (x, y, z) => PJ(x, -y, z);   /* (x, altura, z) → coordenadas de dibujo */
function utiPolyCR(pts) { return poly3(pts.map(p => [p[0], -p[1], p[2]])); }   /* puntos [x, altura, z] → Path2D (o null) */
const utiYaCR = (z, f) => f();   /* un put_ que pinta en el acto (para quien ya está dentro de su put_, o en o.color) */
const utiTCR = () => typeof TT === 'number' ? TT : 0;   /* el t del cuadro, para las llamadas sin t */
function utiMarcaCR(S, k, d) { return S && S[k] != null ? S[k] : d; }
const UTI_GRIS_CR = { fondo: [158, 160, 166], tinta: [62, 64, 72], claro: [222, 224, 228], medio: [112, 114, 122] };
const UTI_TINTA_CR = { roja: [190, 40, 48], boli: [38, 52, 120], morada: [112, 58, 168] };
/* una rejilla de caracteres → lienzo (1 px por celda), con su paleta; en caché por clave */
function utiLienzoCR(key, grid, pal) { if (UTI_CR[key]) return UTI_CR[key]; const h = grid.length, w = grid[0].length, c = mk(w, h), g = c.getContext('2d'), im = g.createImageData(w, h);
  for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) { const col = pal[grid[j][i]]; if (!col) continue; const q = (j * w + i) * 4; im.data[q] = col[0]; im.data[q + 1] = col[1]; im.data[q + 2] = col[2]; im.data[q + 3] = col[3] ?? 255; }
  g.putImageData(im, 0, 0); return (UTI_CR[key] = c); }
/* un lienzo de píxeles en el mundo, con la celda de SKI (2,6 cm × k): centro en (x, altura y, z); o.rot, o.sx (−1: espejo; cos para girarlo), o.sy (aplastado: plano), o.a */
function utiPixCR(c, x, y, z, o = {}) { if (z - CAM.z < 15) return; const cell = Math.max(1, Math.round(2.6 * (o.k ?? 1) * PS(z) * U)), p = toPx(utiQCR(x, y, z));
  ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.imageSmoothingEnabled = false; ctx.globalAlpha = o.a ?? 1; ctx.translate(Math.round(p[0]), Math.round(p[1])); if (o.rot) ctx.rotate(o.rot); ctx.scale(o.sx ?? 1, o.sy ?? 1);
  ctx.drawImage(c, -c.width * cell / 2, -c.height * cell / 2, c.width * cell, c.height * cell); ctx.restore(); T0(); return cell; }
/* el papel: un lienzo con grano */
function utiPapelCR(key, w, h, col, seed = 1) { if (UTI_CR[key]) return UTI_CR[key]; const c = mk(w, h), g = c.getContext('2d'), r = mulberry32(seed); g.fillStyle = cssc(col); g.fillRect(0, 0, w, h);
  for (let i = 0; i < w * h / 90; i++) { g.fillStyle = `rgba(${r() < .5 ? '255,255,255' : '110,100,80'},${.03 + r() * .05})`; g.fillRect(r() * w, r() * h, 1 + r() * 2.5, 1); } return (UTI_CR[key] = c); }

/* =====================================================================
   EL ANUNCIO DE SINERGIA (la tele del escaparate de Kronotek, SKNOV)
   ===================================================================== */
/* el logotipo de Sinergia: tres aros que se cruzan (gris sobre gris) y SINERGIA S.A. debajo. (cx, cy) centro de los aros, s radio */
function utiLogoSinergiaCR(g, cx, cy, s, col, texto = true) { g.save(); g.strokeStyle = cssc(col); g.lineWidth = s * .2;
  for (let i = 0; i < 3; i++) { const a = -PI / 2 + i * TAU / 3; g.beginPath(); g.arc(cx + Math.cos(a) * s * .52, cy + Math.sin(a) * s * .52 + s * .1, s * .62, 0, TAU); g.stroke(); }
  if (texto) { g.fillStyle = cssc(col); g.font = `${s * 1.05}px "Bebas Neue", sans-serif`; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('SINERGIA S.A.', cx, cy + s * 1.75); } g.restore(); }
/* QUÉ PANEL SALE EN CADA INSTANTE. Lee las marcas de SKNOV (dingdong, anuncio, tarea, llueve y sus E) y parte cada frase de la megafonía
   donde la dice (a MOODS.megafonia.cps letras por segundo): «¿Tiene usted espada?» | «¿Carece de nómina?» | «Sinergia busca autónomo.» |
   «Tarea: retirar un ánade.» | «Interesados: planta cien.» | «Llueve.». o.marcas: { dingdong, anuncio, anuncioE, tarea, tareaE, llueve, llueveE }
   para otros tiempos · o.panel: uno fijo ('reposo' | 'dingdong' | 'espada' | 'nomina' | 'busca' | 'tarea' | 'planta' | 'llueve'), con o.u.
   Devuelve { n, u (0…1 dentro del panel), e (s desde que empezó), t0, t1 }. */
function utiAnuncioPanelCR(t, o = {}) { if (o.panel) return { n: o.panel, u: o.u ?? .5, e: 9, t0: 0, t1: 1 };
  const S = { ...(typeof SKNOV !== 'undefined' ? SKNOV : {}), ...(o.marcas || {}) }, cps = (typeof MOODS !== 'undefined' && MOODS.megafonia && MOODS.megafonia.cps) || 14;
  const d = utiMarcaCR(S, 'dingdong', 101.22), a1 = utiMarcaCR(S, 'anuncio', d + 1.2), ta = utiMarcaCR(S, 'tarea', a1 + 3.8), ll = utiMarcaCR(S, 'llueve', ta + 4.5), llE = utiMarcaCR(S, 'llueveE', ll + 3.3);
  const L = [['reposo', -1e9], ['dingdong', d], ['espada', a1], ['nomina', a1 + 21 / cps], ['busca', ta], ['tarea', ta + 25 / cps], ['planta', ll], ['llueve', ll + 26 / cps], ['reposo', llE + 2.2]];
  let i = 0; while (i < L.length - 1 && t >= L[i + 1][1]) i++; const t0 = L[i][1], t1 = i < L.length - 1 ? L[i + 1][1] : t0 + 6;
  return { n: L[i][0], u: clamp((t - t0) / (t1 - t0)), e: t - t0, t0, t1 }; }
/* EL ANUNCIO EN UN RECTÁNGULO: pinta la pantalla en g, de (0, 0) a (w, h) en las coordenadas que tenga g (quien llama pone la transformación
   y el recorte). Gris sobre gris, con líneas de tubo, la franja que baja y el viñeteo. o: lo de utiAnuncioPanelCR · o.tubo (true: las rayas;
   en pantallas pequeñas ponlo a false) · o.brillo (1). Coste: ~0,3 ms. */
function utiAnuncioCR(g, w, h, t, o = {}) { const P = utiAnuncioPanelCR(t, o), C = UTI_GRIS_CR, k = Math.min(w / 400, h / 300);
  g.save(); g.translate((w - 400 * k) / 2, (h - 300 * k) / 2); g.scale(k, k); g.beginPath(); g.rect(0, 0, 400, 300); g.clip();
  { const gr = g.createLinearGradient(0, 0, 0, 300); gr.addColorStop(0, 'rgb(176,178,184)'); gr.addColorStop(1, 'rgb(126,128,136)'); g.fillStyle = gr; g.fillRect(0, 0, 400, 300); }
  const ink = cssc(C.tinta), T = (s, x, y, sz, al = 'center', f = 'Bebas Neue') => { g.font = `${sz}px "${f}", sans-serif`; g.textAlign = al; g.textBaseline = 'middle'; g.fillText(s, x, y); };
  const entra = sm(clamp(P.e / .35)), sube = (1 - entra) * 18; g.fillStyle = ink; g.strokeStyle = ink;
  const pie = () => { g.fillStyle = 'rgba(62,64,72,.85)'; g.fillRect(0, 266, 400, 34); g.fillStyle = cssc(C.claro); g.font = '15px "Space Mono", monospace'; g.textAlign = 'left'; g.textBaseline = 'middle';
    const s = 'SINERGIA S.A.  ·  TORRE CENTRAL  ·  CIUDAD REJILLA  ·  ', wS = g.measureText(s).width, x0 = -((t * 38) % wS); for (let x = x0; x < 400; x += wS) g.fillText(s, x, 284); g.fillStyle = ink; };
  if (P.n === 'reposo') { utiLogoSinergiaCR(g, 200, 112, 40, C.tinta); g.fillStyle = 'rgba(62,64,72,.6)'; T('EMISIÓN CORPORATIVA', 200, 222, 20, 'center', 'Space Mono'); pie(); }
  else if (P.n === 'dingdong') { const s = 40 + 8 * sm(clamp(P.e / .5)); utiLogoSinergiaCR(g, 200, 120, s, C.tinta);
    for (const t0 of [0, .55]) { const e = P.e - t0; if (e < 0 || e > 1.2) continue; g.strokeStyle = `rgba(62,64,72,${.6 * (1 - e / 1.2)})`; g.lineWidth = 4; g.beginPath(); g.arc(200, 126, 60 + e * 140, 0, TAU); g.stroke(); }
    g.globalAlpha = clamp(P.e / .3); T(P.e < .55 ? 'DING…' : 'DING… DONG.', 200, 246, 30); g.globalAlpha = 1; }
  else if (P.n === 'espada') { g.save(); g.translate(96, 150 + sube); g.rotate(-.7); g.fillRect(-6, -96, 12, 128); g.beginPath(); g.moveTo(-6, -96); g.lineTo(0, -114); g.lineTo(6, -96); g.fill(); g.fillRect(-28, 32, 56, 10); g.fillRect(-5, 42, 10, 30); g.beginPath(); g.arc(0, 78, 9, 0, TAU); g.fill(); g.restore();
    g.globalAlpha = entra; T('¿TIENE USTED', 268, 112 + sube, 50); T('ESPADA?', 268, 168 + sube, 70); g.globalAlpha = 1; pie(); }
  else if (P.n === 'nomina') { g.save(); g.translate(90, 146 + sube); g.rotate(-.08); g.fillStyle = cssc(C.claro); g.fillRect(-52, -70, 104, 140); g.fillStyle = ink; g.fillRect(-40, -56, 60, 8); for (let i = 0; i < 6; i++) g.fillRect(-40, -36 + i * 13, 80 - (i % 3) * 18, 4);
      T('0,00', 0, 52, 34); g.lineWidth = 6; g.beginPath(); g.moveTo(-50, 70); g.lineTo(50, -70); g.stroke(); g.restore();
    g.globalAlpha = entra; T('¿CARECE', 270, 112 + sube, 56); T('DE NÓMINA?', 270, 170 + sube, 56); g.globalAlpha = 1; pie(); }
  else if (P.n === 'busca') { utiLogoSinergiaCR(g, 200, 66, 26, C.tinta, false); g.globalAlpha = entra; T('SINERGIA', 200, 132 + sube, 58); T('BUSCA AUTÓNOMO', 200, 192 + sube, 50); g.globalAlpha = 1; pie(); }
  else if (P.n === 'tarea') { g.globalAlpha = entra; T('TAREA: RETIRAR UN ÁNADE', 200, 46, 40); g.globalAlpha = 1;
    /* el pato en silueta, con su sombrero, empujado por la flecha «RETIRAR» */
    const dx = 40 * sm(clamp((P.e - .5) / 1.6)); g.save(); g.translate(250 + dx, 214); g.fillStyle = 'rgba(62,64,72,.92)';
    g.beginPath(); g.ellipse(0, 0, 44, 30, 0, 0, TAU); g.fill(); g.beginPath(); g.arc(30, -40, 20, 0, TAU); g.fill(); g.beginPath(); g.moveTo(46, -44); g.lineTo(70, -38); g.lineTo(46, -32); g.fill(); g.fillRect(-10, 26, 6, 18); g.fillRect(10, 26, 6, 18);
    g.fillRect(6, -62, 48, 6); g.fillRect(16, -82, 28, 22); g.restore();
    g.fillStyle = ink; g.beginPath(); g.moveTo(40, 186); g.lineTo(150 + dx * .6, 186); g.lineTo(150 + dx * .6, 166); g.lineTo(196 + dx * .6, 206); g.lineTo(150 + dx * .6, 246); g.lineTo(150 + dx * .6, 226); g.lineTo(40, 226); g.closePath(); g.fill();
    g.fillStyle = cssc(C.claro); T('RETIRAR', 98 + dx * .3, 207, 30); pie(); }
  else if (P.n === 'planta') { g.fillStyle = 'rgba(62,64,72,.92)'; g.fillRect(52, 62, 66, 204); for (let j = 0; j < 14; j++) for (let i = 0; i < 4; i++) { g.fillStyle = j === 0 ? cssc(C.claro) : 'rgba(150,152,160,.5)'; g.fillRect(58 + i * 15, 70 + j * 14, 10, 8); }
    g.fillStyle = ink; T('100', 146, 74, 22, 'left'); g.globalAlpha = entra; T('INTERESADOS:', 266, 118 + sube, 40); T('PLANTA CIEN', 266, 176 + sube, 58); g.globalAlpha = 1; pie(); }
  else if (P.n === 'llueve') { g.strokeStyle = 'rgba(62,64,72,.45)'; g.lineWidth = 3; g.beginPath(); for (let i = 0; i < 40; i++) { const x = (hsh(i, 3) * 460 + t * 40) % 460 - 30, y = ((hsh(i, 4) * 300 + t * 260) % 340) - 30; g.moveTo(x, y); g.lineTo(x - 7, y + 26); } g.stroke();
    g.fillStyle = ink; g.globalAlpha = entra; T('LLUEVE.', 200, 140, 110); g.globalAlpha = 1; pie(); }
  /* el corte entre paneles: dos franjas de nieve */
  if (P.e < .16 && P.e >= 0) { const a = 1 - P.e / .16; for (let i = 0; i < 9; i++) { g.fillStyle = `rgba(${hsh(i, P.t0) < .5 ? '235,236,240' : '60,62,70'},${.55 * a})`; g.fillRect(0, hsh(i, P.t0 + 1) * 300, 400, 4 + hsh(i, 2) * 20); } }
  /* el tubo: rayas, la franja que baja, el viñeteo y el parpadeo */
  if (o.tubo !== false) { g.fillStyle = 'rgba(20,22,30,.11)'; for (let y = 0; y < 300; y += 3) g.fillRect(0, y, 400, 1.2);
    const yb = ((t * 46) % 380) - 40, gb = g.createLinearGradient(0, yb - 30, 0, yb + 30); gb.addColorStop(0, 'rgba(255,255,255,0)'); gb.addColorStop(.5, 'rgba(255,255,255,.09)'); gb.addColorStop(1, 'rgba(255,255,255,0)'); g.fillStyle = gb; g.fillRect(0, yb - 30, 400, 60); }
  { const v = g.createRadialGradient(200, 150, 90, 200, 150, 260); v.addColorStop(0, 'rgba(0,0,0,0)'); v.addColorStop(1, 'rgba(16,18,24,.55)'); g.fillStyle = v; g.fillRect(0, 0, 400, 300); }
  g.fillStyle = `rgba(255,255,255,${.025 + .025 * Math.sin(t * 53) * Math.sin(t * 7.1)})`; g.fillRect(0, 0, 400, 300);
  g.restore(); return P; }
/* LA TELE DEL ESCAPARATE DE KRONOTEK, en el mundo: un televisor de tubo grande sobre una peana, dentro del escaparate (detrás del cristal),
   con el anuncio en la pantalla. Llámalo dentro de `pon` de plazaCR (la plaza va en color: no hay que repintarlo).
   o.x (1290: el primer paño del escaparate, a la izquierda del montante; el escaparate va de x 1170 a 1868, del suelo a 46 cm hasta 270) ·
   o.z (2262: dentro, a 40 cm del cristal) · o.ancho (86 cm: el mueble; la pantalla, 72 × 54) · o.apagada · lo de utiAnuncioCR (o.panel,
   o.marcas…). Cámaras: camCR('tele') y camCR('teleCerca') (las dos miran a x 1520, que es donde se para SKI en A.tele.acera: con 'teleCerca' la tele
   de serie, en 1290, se sale por la izquierda; con o.x 1420 queda a la izquierda de SKI, entera). Devuelve { pantalla: [x, y, z] (centro de la pantalla), luz: [x, y, z] (de dónde sale su luz), caja: { x0, x1, y0, y1, z } }. */
function utiTeleCR(put_, t, o = {}) { const x = o.x ?? 1290, z = o.z ?? 2262, an = o.ancho ?? 86, k = an / 86, y0 = 46, yp = y0 + 40, alto = 66 * k, prof = 46 * k;
  const R = { pantalla: [x, yp + alto * .55, z - prof / 2 - 1], luz: [x, yp + alto * .55, z - prof / 2 - 20], caja: { x0: x - an / 2, x1: x + an / 2, y0: yp, y1: yp + alto, z: z - prof / 2 } };
  put_(z + prof / 2, () => { if (z - prof - CAM.z < 30) return;
    /* la peana (un cubo de exposición) y el televisor: el mueble de plástico oscuro */
    box3({ x0: x - 34 * k, x1: x + 34 * k, y0: -yp, y1: -y0, z0: z - 30 * k, z1: z + 30 * k }, { front: [70, 72, 80], top: [96, 98, 106], left: [56, 58, 64], right: [56, 58, 64] });
    box3({ x0: x - an / 2, x1: x + an / 2, y0: -(yp + alto), y1: -yp, z0: z - prof / 2, z1: z + prof / 2 }, { front: [38, 38, 44], top: [58, 58, 66], left: [30, 30, 36], right: [30, 30, 36] });
    const zf = z - prof / 2 - .5, s = PS(zf), a = utiQCR(x - 36 * k, yp + alto - 5 * k, zf), b = utiQCR(x + 36 * k, yp + alto - 59 * k, zf), w = b[0] - a[0], h = b[1] - a[1];
    /* el marco y la marca */ ctx.fillStyle = 'rgb(24,24,28)'; ctx.beginPath(); ctx.roundRect(a[0] - 2 * s, a[1] - 2 * s, w + 4 * s, h + 4 * s, 5 * s); ctx.fill();
    { const q = utiQCR(x - 30 * k, yp + 4 * k, zf); ctx.fillStyle = 'rgb(214,70,56)'; ctx.font = `700 ${Math.max(2, 3.4 * s * k)}px "Josefin Sans", sans-serif`; ctx.textAlign = 'left'; ctx.textBaseline = 'middle'; ctx.fillText('KRONOTEK', q[0], q[1]);
      for (let i = 0; i < 3; i++) { const p = utiQCR(x + (22 + i * 7) * k, yp + 3.5 * k, zf); ctx.fillStyle = 'rgb(120,120,128)'; ctx.beginPath(); ctx.arc(p[0], p[1], 1.6 * s * k, 0, TAU); ctx.fill(); } }
    ctx.save(); ctx.beginPath(); ctx.roundRect(a[0], a[1], w, h, 4 * s); ctx.clip();
    if (o.apagada) { ctx.fillStyle = 'rgb(46,50,52)'; ctx.fillRect(a[0], a[1], w, h); }
    else { ctx.translate(a[0], a[1]); utiAnuncioCR(ctx, w, h, t, { ...o, tubo: o.tubo ?? h * U > 70 }); }
    ctx.restore();
    /* el brillo del cristal del tubo y el reflejo del escaparate (una diagonal) */
    { const gr = ctx.createLinearGradient(a[0], a[1], a[0] + w, a[1] + h); gr.addColorStop(0, 'rgba(255,255,255,.14)'); gr.addColorStop(.35, 'rgba(255,255,255,0)'); gr.addColorStop(.62, 'rgba(255,255,255,0)'); gr.addColorStop(.7, 'rgba(255,255,255,.08)'); gr.addColorStop(.78, 'rgba(255,255,255,0)'); ctx.fillStyle = gr; ctx.fillRect(a[0], a[1], w, h); }
    if (!o.apagada) { ctx.save(); ctx.globalCompositeOperation = 'screen'; const c = [a[0] + w / 2, a[1] + h / 2], rr = w * 1.1, gr = ctx.createRadialGradient(c[0], c[1], w * .3, c[0], c[1], rr); gr.addColorStop(0, 'rgba(190,200,214,.22)'); gr.addColorStop(1, 'rgba(190,200,214,0)'); ctx.fillStyle = gr; ctx.fillRect(c[0] - rr, c[1] - rr, rr * 2, rr * 2); ctx.restore(); }
  });
  return R; }
/* EL INSERTO DE LA TELE (pantalla entera): el tubo casi a pantalla completa, con el mueble de plástico alrededor, los mandos a la derecha y la
   marca. o: lo de utiAnuncioCR (o.panel, o.marcas) · o.marco (true; false: solo la pantalla, de borde a borde) · o.empuja (0…1: un acercamiento
   lento, del 100 al 106 %) · o.a. Los textos del anuncio miden 50–110 px a 720p. */
function utiAnuncioInsertoCR(t, o = {}) { const a = o.a ?? 1; if (a <= .01) return utiAnuncioPanelCR(t, o); const z = 1 + .06 * sm(clamp(o.empuja ?? 0));
  ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = a; ctx.translate(W / 2, H / 2); ctx.scale(z, z); ctx.translate(-W / 2, -H / 2); let P;
  if (o.marco === false) { const gr = ctx.createLinearGradient(0, 0, 0, H); gr.addColorStop(0, 'rgb(176,178,184)'); gr.addColorStop(1, 'rgb(126,128,136)'); ctx.fillStyle = gr; ctx.fillRect(-W, -H, 3 * W, 3 * H); P = utiAnuncioCR(ctx, W, H, t, o); }
  else { ctx.fillStyle = 'rgb(30,30,34)'; ctx.fillRect(-W, -H, 3 * W, 3 * H); const sh = H * .86, sw = sh * 4 / 3, x0 = W / 2 - sw / 2 - H * .1, y0 = H * .06;
    { const gr = ctx.createLinearGradient(0, 0, 0, H); gr.addColorStop(0, 'rgb(52,52,58)'); gr.addColorStop(1, 'rgb(28,28,32)'); ctx.fillStyle = gr; ctx.beginPath(); ctx.roundRect(x0 - H * .05, y0 - H * .04, sw + H * .32, sh + H * .1, H * .04); ctx.fill(); }
    ctx.fillStyle = 'rgb(14,14,16)'; ctx.beginPath(); ctx.roundRect(x0 - H * .012, y0 - H * .012, sw + H * .024, sh + H * .024, H * .05); ctx.fill();
    ctx.save(); ctx.beginPath(); ctx.roundRect(x0, y0, sw, sh, H * .045); ctx.clip(); ctx.translate(x0, y0); P = utiAnuncioCR(ctx, sw, sh, t, o); ctx.restore();
    { const gr = ctx.createLinearGradient(x0, y0, x0 + sw, y0 + sh); gr.addColorStop(0, 'rgba(255,255,255,.12)'); gr.addColorStop(.3, 'rgba(255,255,255,0)'); ctx.fillStyle = gr; ctx.beginPath(); ctx.roundRect(x0, y0, sw, sh, H * .045); ctx.fill(); }
    /* los mandos y la marca, a la derecha */
    const xm = x0 + sw + H * .13; for (let i = 0; i < 2; i++) { const y = y0 + H * (.14 + i * .2); ctx.fillStyle = 'rgb(18,18,20)'; ctx.beginPath(); ctx.arc(xm, y, H * .055, 0, TAU); ctx.fill(); ctx.fillStyle = 'rgb(90,90,98)'; ctx.beginPath(); ctx.arc(xm, y, H * .045, 0, TAU); ctx.fill();
      ctx.strokeStyle = 'rgb(30,30,34)'; ctx.lineWidth = H * .008; ctx.beginPath(); const an = i ? 2.1 : -.6; ctx.moveTo(xm, y); ctx.lineTo(xm + Math.cos(an) * H * .04, y + Math.sin(an) * H * .04); ctx.stroke(); }
    for (let i = 0; i < 6; i++) { ctx.fillStyle = 'rgb(20,20,22)'; ctx.fillRect(xm - H * .05, y0 + H * (.5 + i * .035), H * .1, H * .012); }
    ctx.fillStyle = 'rgb(214,70,56)'; ctx.font = `700 ${H * .03}px "Josefin Sans", sans-serif`; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText('KRONOTEK', xm, y0 + sh - H * .04);
    ctx.fillStyle = 'rgb(255,60,50)'; ctx.beginPath(); ctx.arc(xm, y0 + sh - H * .1, H * .008, 0, TAU); ctx.fill(); }
  ctx.restore(); T0(); return P; }

/* =====================================================================
   EL VALE DE COMEDOR
   ===================================================================== */
/* el vale en el mundo es de píxeles, con la celda de SKI (9 × 5 px = 23 × 13 cm): va en las manos de SKI y en la lengua de Pliego, que son de su serie */
const UTI_VALE_CR = { anverso: ['GGGGGGGGG', 'WWWWWWWWW', 'WkkkkkkkW', 'WWkkkkkWW', 'wwwwwwwww'], reverso: ['WWWWWWWWW', 'WkkkkkkWW', 'WkkkkkkkW', 'WkkkkWWWW', 'wwwwwwwww'],
  pal: { G: [126, 130, 142], W: [238, 232, 210], w: [194, 184, 158], k: [96, 98, 110], r: [196, 44, 50], b: [38, 52, 120], m: [176, 166, 140] } };
function utiValeLienzoCR(cara, sello, mord, firma) { const key = 'vale|' + cara + '|' + (sello ? 1 : 0) + '|' + mord + '|' + (firma ? 1 : 0); if (UTI_CR[key]) return UTI_CR[key];
  const G = UTI_VALE_CR[cara === 'reverso' ? 'reverso' : 'anverso'].map(r => r.split(''));
  if (firma && cara !== 'reverso') { G[3][6] = 'b'; G[3][7] = 'b'; }
  if (sello) { G[1][6] = 'r'; G[1][7] = 'r'; G[2][6] = 'r'; G[2][7] = 'r'; G[3][7] = 'r'; }
  const rad = [0, 1.7, 3.1, 4.6, 9][mord]; if (rad > 0) for (let j = 0; j < 5; j++) for (let i = 0; i < 9; i++) { const d = Math.hypot(i - 8.9, j + .4), d2 = mord >= 2 ? Math.hypot(i - 9.2, j - 4.4) * 1.25 : 99; const m = Math.min(d, d2); if (m < rad) G[j][i] = '.'; else if (m < rad + .9 && G[j][i] !== '.') G[j][i] = 'm'; }
  return utiLienzoCR(key, G.map(r => r.join('')), UTI_VALE_CR.pal); }
/* EL VALE EN EL MUNDO: centro en (x, altura y, z). Llámalo dentro de `pon` (se ordena solo; o.zs para mandar en el orden) y, en un decorado gris,
   otra vez en o.color (para que vaya en color). Para tenerlo en la mano, pásale R.mano de skiSK (y unos cm arriba).
   o.cara ('anverso' | 'reverso') · o.gira (0…1: le da la vuelta, como Pliego: de 0 a .5 se estrecha el anverso, de .5 a 1 se abre el reverso) ·
   o.sello (true: el sello rojo de la Copia) · o.firma (true: la firma azul de Dirección) · o.mordido (0…4: los bocados de Brusca; 4 = ya no queda) ·
   o.plano (true: tumbado, sobre el cristal o una mesa: aplastado por la perspectiva) · o.rot · o.dir (−1: espejo) · o.k (1) · o.a · o.zs. */
function utiValeCR(put_, t, x, y, z, o = {}) { if (typeof put_ === 'number') { const q = y || {}; return utiValeCR(utiYaCR, utiTCR(), put_, t, x, { cara: q.reverso ? 'reverso' : 'anverso', dir: q.flip ? -1 : 1, ...q }); }   /* KC1 lo llama así: utiValeCR(x, y, z, { reverso, flip, rot, a }), ya dentro de su put_ */
  const mord = Math.max(0, Math.min(4, Math.floor(o.mordido ?? 0))); if (mord >= 4) return;
  const gi = clamp(o.gira ?? 0), cara = o.gira != null ? (gi < .5 ? 'anverso' : 'reverso') : (o.cara || 'anverso'), sx = (o.dir ?? 1) * (o.gira != null ? Math.max(.08, Math.abs(Math.cos(PI * gi))) : 1);
  put_(o.zs ?? z - .6, () => { const c = utiValeLienzoCR(cara, !!o.sello, mord, !!o.firma); let sy = 1;
    if (o.plano) { const p0 = utiQCR(x, y, z - 6), p1 = utiQCR(x, y, z + 6), sc = PS(z) * 2.6 * 5; sy = clamp(Math.abs(p1[1] - p0[1]) / Math.max(1e-3, sc), .12, 1); }
    utiPixCR(c, x, y, z, { k: o.k, rot: o.rot, sx, sy, a: o.a }); }); }
/* el vale grande (para el inserto): 1000 × 500, anverso y reverso, con las perforaciones, la orla y la tipografía de Sinergia */
function utiValeCaraCR(cara) { const key = 'valeG|' + cara; if (UTI_CR[key]) return UTI_CR[key]; const w = 1000, h = 500, c = mk(w, h), g = c.getContext('2d');
  g.drawImage(utiPapelCR('valePapel', w, h, [242, 236, 214], 91), 0, 0); const tin = 'rgb(70,72,84)', gris = 'rgb(140,142,152)';
  /* la orla: dos marcos y una greca de ondas, como un billete pobre */
  g.strokeStyle = tin; g.lineWidth = 6; g.strokeRect(34, 30, w - 68, h - 60); g.lineWidth = 1.6; g.strokeRect(50, 46, w - 100, h - 92);
  g.strokeStyle = 'rgba(70,72,84,.35)'; g.lineWidth = 1.2; for (let k = 0; k < 3; k++) { g.beginPath(); for (let x = 54; x <= w - 54; x += 4) { const y = 40 + k * 1.6 + Math.sin(x * .09 + k) * 3; x === 54 ? g.moveTo(x, y) : g.lineTo(x, y); } g.stroke(); g.beginPath(); for (let x = 54; x <= w - 54; x += 4) { const y = h - 40 - k * 1.6 + Math.sin(x * .09 + k) * 3; x === 54 ? g.moveTo(x, y) : g.lineTo(x, y); } g.stroke(); }
  /* el talón perforado de la izquierda */ g.setLineDash([2, 9]); g.lineWidth = 3; g.strokeStyle = gris; g.beginPath(); g.moveTo(200, 50); g.lineTo(200, h - 50); g.stroke(); g.setLineDash([]);
  g.fillStyle = tin; g.textBaseline = 'middle';
  if (cara === 'reverso') { g.textAlign = 'left'; g.font = '700 30px "Space Mono", monospace'; g.fillText('CONDICIONES', 236, 100); g.fillRect(236, 124, 270, 3);
    g.font = 'italic 42px "Playfair Display", serif'; g.fillText('Vale por un menú.', 236, 186); g.fillText('Canjeable en la planta cien.', 236, 246); g.font = '700 46px "Playfair Display", serif'; g.fillText('Presentar original.', 236, 314);
    g.font = '19px "Space Mono", monospace'; g.fillStyle = gris; g.fillText('Mod. 90-D · No canjeable por dinero · No se anota', 236, 404);
    g.save(); g.translate(118, h / 2); g.rotate(-PI / 2); g.fillStyle = gris; g.font = '700 24px "Space Mono", monospace'; g.textAlign = 'center'; g.fillText('N.º 0090', 0, 0); g.restore(); }
  else { utiLogoSinergiaCR(g, 118, 190, 34, [70, 72, 84], false); g.textAlign = 'center'; g.font = '34px "Bebas Neue", sans-serif'; g.fillText('SINERGIA', 118, 280); g.fillText('S.A.', 118, 312); g.font = '700 18px "Space Mono", monospace'; g.fillStyle = gris; g.fillText('N.º 0090', 118, 400);
    g.fillStyle = tin; g.textAlign = 'left'; g.font = '700 22px "Space Mono", monospace'; g.fillText('SINERGIA S.A. · COMEDOR DE EMPRESA', 236, 98);
    g.font = '132px "Bebas Neue", sans-serif'; g.fillText('VALE POR', 232, 196); g.fillText('UN MENÚ', 232, 314);
    g.font = '20px "Space Mono", monospace'; g.fillStyle = gris; g.fillText('Torre Central · Ciudad Rejilla', 238, 392); g.fillStyle = tin; g.font = '700 20px "Space Mono", monospace'; g.fillText('Dirección:', 600, 420); g.fillRect(722, 428, 210, 2.5); }
  return (UTI_CR[key] = c); }
/* el sello redondo de la Copia (CUMPLIDO · SINERGIA S.A. · DIRECCIÓN), rojo, con sus calvas de tinta (300 px) */
function utiSelloCumplidoCR() { if (UTI_CR.cumplido) return UTI_CR.cumplido; const c = mk(300, 300), g = c.getContext('2d'), r = 136, col = UTI_TINTA_CR.roja; g.translate(150, 150);
  g.strokeStyle = cssc(col, .9); g.fillStyle = cssc(col, .92); g.lineWidth = 12; g.beginPath(); g.arc(0, 0, r, 0, TAU); g.stroke(); g.lineWidth = 4; g.beginPath(); g.arc(0, 0, r * .8, 0, TAU); g.stroke();
  g.textAlign = 'center'; g.textBaseline = 'middle'; g.font = '84px "Bebas Neue", sans-serif'; g.fillText('CUMPLIDO', 0, 4, r * 1.5); g.font = '700 22px "Space Mono", monospace'; g.fillText('SINERGIA S.A.', 0, -r * .5); g.fillText('★ DIRECCIÓN ★', 0, r * .52);
  g.globalCompositeOperation = 'destination-out'; const rr = mulberry32(77); for (let i = 0; i < 160; i++) { g.globalAlpha = .2 + rr() * .5; g.beginPath(); g.arc((rr() - .5) * 2 * r, (rr() - .5) * 2 * r, .8 + rr() * rr() * 7, 0, TAU); g.fill(); }
  return (UTI_CR.cumplido = c); }
/* la firma de Dirección (la de la Copia): un garabato con lazo; puntos normalizados (0…1 a lo ancho, ±.3 a lo alto) */
const UTI_FIRMA_CR = [[0, .1], [.06, -.22], [.1, .18], [.15, -.12], [.2, .2], [.26, -.25], [.29, .16], [.34, .02], [.4, -.18], [.44, .14], [.5, -.06], [.55, .16], [.6, -.2], [.64, .12], [.7, 0], [.78, -.1], [.86, .06], [.94, -.02], [1, .04], [.7, .24], [.3, .26], [.08, .2]];
function utiFirmaTrazoCR(g, x0, y0, w, u, lw, col) { const P = UTI_FIRMA_CR, n = (P.length - 1) * clamp(u); if (n <= 0) return null; g.strokeStyle = cssc(col, .92); g.lineWidth = lw; g.lineCap = 'round'; g.lineJoin = 'round'; g.beginPath(); g.moveTo(x0 + P[0][0] * w, y0 + P[0][1] * w * .5);
  let px = x0, py = y0; for (let i = 1; i <= Math.ceil(n); i++) { const f = Math.min(1, n - (i - 1)), a = P[i - 1], b = P[i]; px = x0 + lerp(a[0], b[0], f) * w; py = y0 + lerp(a[1], b[1], f) * w * .5; g.lineTo(px, py); } g.stroke(); return [px, py]; }
/* EL INSERTO DEL VALE (pantalla): el vale grande, un poco girado, legible a 720p (el «VALE POR UN MENÚ» mide ~95 px; el reverso, ~30).
   o.cara ('anverso' | 'reverso') · o.gira (0…1: le da la vuelta: Pliego) · o.sello (0…1: el sello CUMPLIDO entra de golpe; 1: puesto) ·
   o.firma (0…1: la firma de Dirección se escribe en la línea del anverso) · o.mordido (0…3: bocados de Brusca por la esquina de la derecha) ·
   o.lengua (true: lo sujeta la punta de la lengua de Pliego, abajo: un trozo rosa) · o.x, o.y (centro, 0…1) · o.w (ancho en px a 1000 de alto:
   760) · o.rot (−.04) · o.a. Devuelve { x, y, w, h, rot } en px. */
function utiValeInsertoCR(t, o = {}) { const a = o.a ?? 1, k = H / 1000, w = (o.w ?? 760) * k, h = w / 2, x = (o.x ?? .5) * W, y = (o.y ?? .5) * H, rot = o.rot ?? -.04, R = { x, y, w, h, rot }; if (a <= .01) return R;
  const gi = o.gira != null ? clamp(o.gira) : null, cara = gi != null ? (gi < .5 ? 'anverso' : 'reverso') : (o.cara || 'anverso'), sx = gi != null ? Math.max(.02, Math.abs(Math.cos(PI * gi))) : 1, mord = clamp(o.mordido ?? 0, 0, 3);
  ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = a; ctx.translate(x, y); ctx.rotate(rot); ctx.scale(sx, 1); ctx.imageSmoothingEnabled = true;
  /* la lengua de Pliego: sube desde abajo del cuadro y lo sujeta por el canto de abajo (la punta, por delante) */
  const lengua = (punta) => { const lx = -w * .06, lw = w * .2; ctx.fillStyle = 'rgb(206,96,120)';
    if (!punta) { ctx.beginPath(); ctx.roundRect(lx - lw / 2, h * .2, lw, h * 2.2, lw / 2); ctx.fill(); ctx.strokeStyle = 'rgb(160,60,84)'; ctx.lineWidth = Math.max(2, w * .006); ctx.beginPath(); ctx.moveTo(lx, h * .62); ctx.lineTo(lx, h * 2.4); ctx.stroke(); }
    else { ctx.beginPath(); ctx.ellipse(lx, h * .5, lw * .5, h * .1, 0, 0, PI); ctx.fill(); ctx.fillStyle = 'rgb(236,140,160)'; ctx.beginPath(); ctx.ellipse(lx - lw * .18, h * .53, lw * .14, h * .025, 0, 0, TAU); ctx.fill(); } };
  if (o.lengua) lengua(false);
  /* el vale, en un lienzo aparte: la cara, la firma, el sello; los bocados se recortan (destination-out) con un canto de dientes */
  const cw = Math.ceil(w) + 4, ch = Math.ceil(h) + 4; let cv = UTI_CR.valeTmp; if (!cv || cv.width < cw || cv.height < ch) { cv = UTI_CR.valeTmp = mk(Math.max(cw, cv ? cv.width : 0), Math.max(ch, cv ? cv.height : 0)); UTI_CR.valeSil = mk(cv.width, cv.height); }
  const g = cv.getContext('2d'); g.setTransform(1, 0, 0, 1, 0, 0); g.globalCompositeOperation = 'source-over'; g.globalAlpha = 1; g.clearRect(0, 0, cv.width, cv.height); g.translate(w / 2 + 2, h / 2 + 2); g.imageSmoothingEnabled = true;
  g.drawImage(utiValeCaraCR(cara), -w / 2, -h / 2, w, h);
  if (cara === 'anverso') { const f = clamp(o.firma ?? 0); if (f > 0) utiFirmaTrazoCR(g, w * (.222 - .5), h * (.82 - .5), w * .2, f, Math.max(1.5, w * .004), UTI_TINTA_CR.boli); }
  const se = clamp(o.sello ?? 0); if (se > 0) { const sc = lerp(1.9, 1, se * se), S = utiSelloCumplidoCR(), d = h * .62; g.save(); g.translate(w * .26, -h * .06); g.rotate(-.22); g.scale(sc, sc); g.globalAlpha = clamp(se * 2.5); g.drawImage(S, -d / 2, -d / 2, d, d); g.restore(); }
  if (mord > 0) { g.globalCompositeOperation = 'destination-out'; g.fillStyle = '#000'; const B = [[.5, -.5, .16], [.5, -.08, .14], [.33, -.5, .13]];
    for (let i = 0; i < 3; i++) { const m = clamp(mord - i); if (m <= 0) break; const [bx, by, br] = B[i], r = br * w * sm(m), cx = bx * w, cy = by * h;
      g.beginPath(); g.arc(cx, cy, r, 0, TAU); g.fill(); for (let j = 0; j < 12; j++) { const an = j / 12 * TAU + i; g.beginPath(); g.arc(cx + Math.cos(an) * r, cy + Math.sin(an) * r, r * .17, 0, TAU); g.fill(); } }
    g.globalCompositeOperation = 'source-over'; }
  /* la sombra: sin bocados, un rectángulo; con bocados, la silueta del lienzo, oscura */
  if (!mord) { ctx.globalAlpha = a; ctx.fillStyle = 'rgba(10,10,20,.35)'; ctx.fillRect(-w / 2 + w * .015, -h / 2 + w * .02, w, h); ctx.drawImage(cv, -w / 2 - 2, -h / 2 - 2); if (o.lengua) lengua(true); ctx.restore(); T0(); return R; }
  const sl = UTI_CR.valeSil, sg = sl.getContext('2d'); sg.globalCompositeOperation = 'source-over'; sg.clearRect(0, 0, sl.width, sl.height); sg.drawImage(cv, 0, 0); sg.globalCompositeOperation = 'source-in'; sg.fillStyle = 'rgb(10,10,20)'; sg.fillRect(0, 0, sl.width, sl.height); sg.globalCompositeOperation = 'source-over';
  ctx.globalAlpha = a * .35; ctx.drawImage(sl, -w / 2 - 2 + w * .015, -h / 2 - 2 + w * .02); ctx.globalAlpha = a; ctx.drawImage(cv, -w / 2 - 2, -h / 2 - 2);
  if (o.lengua) lengua(true);
  ctx.restore(); T0(); return R; }

/* =====================================================================
   EL GRAN ESCÁNER (lo que le falta al de tejadoCR: la platina con su cristal, la tapa del tamaño de una puerta, la bandeja de salida, la luz
   roja de la consola, y el inserto de la mano)
   ===================================================================== */
/* LA GEOMETRÍA, en cm de mundo (el escáner de tejadoCR está en x 200, z 900; su caja de abajo, de x 70 a 330, z 840 a 960, 120 de alto):
   cama: LA PLATINA, delante de la caja: el cristal inclinado hacia la cámara, de (zf, yf) delante-abajo a (zb, yb) detrás-arriba, de x0 a x1.
     cristal(u, v) → [x, y, z] (u 0…1 a lo ancho, v 0…1 de delante a atrás): dónde poner el vale o la mano (SKI, de pie en z ~ 700, llega).
   tapa: la tapa abierta, de pie sobre la bisagra del canto de atrás (zb, yb): 220 × 180 × 6. CAE HACIA DELANTE y queda tumbada en el suelo en
     `suelo` (x0…x1, z0…z1): AHÍ ES DONDE ESTABA RAMIRO.
   bandeja: la boca de la bandeja de salida (a la izquierda, mirando a la acción): los folios salen de la ranura (x 70) y caen por el labio.
   nacen: [x, z] dónde aterrizan los folios (el centro del abanico; de ahí se levantan los SKI grises) · consola: [x, z] (la de tejadoCR) ·
   luz: [x, y, z] (la luz roja, encima de la pantalla de la consola). */
const UTI_ESC_CR = { x: 200, z: 900, cama: { x0: 90, x1: 310, zf: 770, zb: 838, yf: 84, yb: 118 }, tapa: { ancho: 220, alto: 180, grueso: 6 }, suelo: { x0: 90, x1: 310, z0: 612, z1: 796 },
  ranura: [70, 76, 900], bandeja: [-8, 50, 900], nacen: [-80, 880], consola: [-380, 640], luz: [-322, 157, 650],
  cristal(u, v) { const C = this.cama; return [lerp(C.x0 + 8, C.x1 - 8, u), lerp(C.yf + 1.5, C.yb + 1.5, v), lerp(C.zf + 6, C.zb - 4, v)]; } };
/* LA OFICINA: dónde está cada cosa (cm). reloj: [x, z] del reloj de fichar (utiRelojFicharCR, de serie) y ranura: [x, y, z] (la garganta, donde
   entra la tarjeta) · mesa: [x, z] de la mesa del becario, tablero: su altura · asiento: [x, y, z] (la silla de utiMesaBecarioCR) · cartel. */
const UTI_OFI_CR = { reloj: [-700, 985], ranura: [-700, 118, 975], mesa: [-560, 930], tablero: 56.5, asiento: [-560, 45, 964], cartel: [-520, 190, 998.5], cafetera: [-830, 900] };
/* LAS ANCLAS PARA LOS DEMÁS (KC1, los SKI grises): boca: [x, y, z] (la boca de la bandeja del escáner, de donde salen los folios: para grisCR
   { anim: 'nace', de }) · nacen: [x, y, z] (el centro del abanico de folios del suelo) · ranura: [x, y, z] (la del reloj de fichar: grisBecarioCR
   { anim: 'ficha', reloj }; el CLAC a 0,7 s, como utiRelojFicharCR o.ficha) · asiento: [x, y, z] (la silla del becario: o.y = asiento[1]) ·
   tablero: [x, y, z] (la mesa) · tapaSuelo: { x0, x1, z0, z1 } (donde queda la tapa: ahí estaba Ramiro) · cristal: [x, y, z] (el centro del cristal). */
const UTI_ANCLAS_CR = { boca: [-10, 52, 900], nacen: [-80, 0, 880], ranura: UTI_OFI_CR.ranura, asiento: UTI_OFI_CR.asiento, tablero: [-560, 56.5, 930], tapaSuelo: UTI_ESC_CR.suelo, cristal: UTI_ESC_CR.cristal(.5, .5) };
/* CÁMARAS PROBADAS para lo pequeño del escáner (argumentos de cEnc, como CAM_CR: camCR(UTI_CAM_CR.platina)): platina (el cristal de cerca,
   con la tapa de pie detrás: el vale, la mano y la barra se ven) · bandeja (la boca de salida y el abanico de folios del suelo). */
const UTI_CAM_CR = { platina: [200, 813, 3.0, -100, 40, 450, -200], bandeja: [0, 880, 2.6, -60, 30, 400, -150] };
/* EL TIEMPO DE LA TAPA → u (0…1): 0–.35 cruje (tiembla abierta), .35–.7 se suelta de la bisagra (una cede, se ladea), .7–1 cae; 1, en el suelo.
   o.cruje, o.suelta, o.golpe: los segundos (de serie, las marcas SKRET.cruje, SKRET.suelta y SKRET.tapa: el golpe en el suelo) · o.u manda. */
function utiTapaUCR(t, o = {}) { if (o.u != null) return clamp(o.u); const S = typeof SKRET !== 'undefined' ? SKRET : {}, c = o.cruje ?? utiMarcaCR(S, 'cruje', 1e9), s = o.suelta ?? utiMarcaCR(S, 'suelta', c + 1.6), gp = o.golpe ?? utiMarcaCR(S, 'tapa', s + 2.3), cae = Math.min(.75, (gp - s) * .5);
  if (t < c) return 0; if (t < s) return .35 * (t - c) / (s - c); if (t < gp - cae) return .35 + .35 * (t - s) / (gp - cae - s); if (t < gp) return .7 + .3 * (t - gp + cae) / cae; return 1; }
/* las cuatro esquinas de la tapa y su estado, para u. th: lo que se ha inclinado hacia delante (0 de pie, π/2 tumbada) */
function utiTapaGeoCR(u, t) { const C = UTI_ESC_CR.cama, T = UTI_ESC_CR.tapa, L = T.alto; let th = 0, roll = 0, pz = C.zb, py = C.yb;
  if (u < .35) th = .025 * Math.sin(t * 31) * Math.sin(t * 7.3) * sm(u / .1);
  else if (u < .7) { const e = (u - .35) / .35; th = .03 + .17 * sm(e) + .03 * Math.sin(t * 40) * (1 - e); roll = .12 * sm(e); py = C.yb - 7 * sm(e); }
  else { const e = (u - .7) / .3, g = e * e; th = .2 + (PI / 2 - .2) * g; roll = .12 * (1 - g); pz = lerp(C.zb, UTI_ESC_CR.suelo.z1, sm(e)); py = lerp(C.yb - 7, 3, g); }
  const cx = (C.x0 + C.x1) / 2, hw = T.ancho / 2, up = [0, Math.cos(th), -Math.sin(th)], P = (lx, ly) => [cx + lx, py + ly * up[1] + lx * Math.sin(roll) * .5, pz + ly * up[2]];
  return { th, roll, golpe: u >= 1, A: P(-hw, 0), B: P(hw, 0), C: P(hw, L), D: P(-hw, L), up }; }
/* EL GRAN ESCÁNER, LO QUE LE FALTA: dentro de `pon` de tejadoCR (va en gris con el decorado; la luz va otra vez en o.color con utiEscanerColorCR).
   o.barra (0…1: la barra de luz bajo el cristal, de izquierda a derecha; null: quieta a la izquierda, apagada) · o.vale ([u, v] en el cristal:
   el vale tumbado; o.valeO: sus opciones de utiValeCR) · o.mano ([u, v]: dónde planta SKI la mano: la barra pasa y ahí no da luz) ·
   o.tapa (las opciones de utiTapaUCR: { cruje, suelta, golpe } o { u }; de serie, las marcas de SKRET; false: sin tapa) ·
   o.ritmo (folios por segundo que escupe la bandeja: un número, o [[t, folios/s]…] por tramos, para que acelere) · o.desde (t0: el primer folio;
   de serie SKORI.chuc) · o.hasta (t1: se para; de serie SKORI.para) · o.negro (t0: desde ahí salen negros; de serie SKORI.negro1) ·
   o.quedan (24: los folios blancos que quedan en el suelo; los más viejos se van: de ellos nacen los grises) · o.lluvia (1: salpica la tapa al caer).
   Devuelve { cristal(u, v), bandeja, nacen, tapa: { u, golpe, esquinas }, folios: n (los que han salido), ultimo: { t0, x, z } }. */
function utiEscanerCR(put_, t, o = {}) { const E = UTI_ESC_CR, C = E.cama, S = typeof SKORI !== 'undefined' ? SKORI : {}, ut = o.tapa === false ? null : utiTapaUCR(t, o.tapa || {}), G = ut != null ? utiTapaGeoCR(ut, t) : null;
  /* LA PLATINA: el cuerpo (que sale de la caja), el marco y el cristal; la barra se ve a través */
  put_(C.zf + 1, () => { if (C.zf - CAM.z < 30) return;
    const top = [[C.x0, C.yf, C.zf], [C.x1, C.yf, C.zf], [C.x1, C.yb, C.zb], [C.x0, C.yb, C.zb]], lo = 60;
    if (CAM.x < C.x0) { const P = utiPolyCR([[C.x0, lo, C.zf], [C.x0, C.yf, C.zf], [C.x0, C.yb, C.zb], [C.x0, lo, C.zb]]); if (P) { ctx.fillStyle = 'rgb(150,150,148)'; ctx.fill(P); } }
    if (CAM.x > C.x1) { const P = utiPolyCR([[C.x1, lo, C.zf], [C.x1, C.yf, C.zf], [C.x1, C.yb, C.zb], [C.x1, lo, C.zb]]); if (P) { ctx.fillStyle = 'rgb(150,150,148)'; ctx.fill(P); } }
    { const P = utiPolyCR([[C.x0, lo, C.zf], [C.x1, lo, C.zf], [C.x1, C.yf, C.zf], [C.x0, C.yf, C.zf]]); if (P) { ctx.fillStyle = 'rgb(196,196,192)'; ctx.fill(P); } }
    { const P = utiPolyCR([[C.x0 + 10, lo, C.zf + 2], [C.x1 - 10, lo, C.zf + 2], [C.x1 - 10, lo - 4, C.zb], [C.x0 + 10, lo - 4, C.zb]]); if (P) { ctx.fillStyle = 'rgba(40,40,48,.5)'; ctx.fill(P); } }
    { const P = utiPolyCR(top); if (P) { ctx.fillStyle = 'rgb(176,176,172)'; ctx.fill(P); } }
    /* el cristal (más oscuro, con un reflejo) */
    const q = (u, v) => E.cristal(u, v), gl = utiPolyCR([q(0, 0), q(1, 0), q(1, 1), q(0, 1)]); if (gl) { ctx.fillStyle = 'rgb(70,76,86)'; ctx.fill(gl); ctx.save(); ctx.clip(gl);
      const a = utiQCR(...q(0, 1)), b = utiQCR(...q(1, 0)), gr = ctx.createLinearGradient(a[0], a[1], b[0], b[1]); gr.addColorStop(0, 'rgba(200,210,220,.25)'); gr.addColorStop(.45, 'rgba(200,210,220,.05)'); gr.addColorStop(.55, 'rgba(230,236,240,.22)'); gr.addColorStop(.62, 'rgba(200,210,220,.04)'); ctx.fillStyle = gr; ctx.fillRect(a[0] - 400, Math.min(a[1], b[1]) - 200, Math.abs(b[0] - a[0]) + 800, 600);
      /* la regla del borde y la flecha de alinear */ ctx.fillStyle = 'rgba(230,232,236,.7)'; for (let i = 0; i <= 20; i++) { const p0 = utiQCR(...q(i / 20, 1)), p1 = utiQCR(...q(i / 20, i % 5 ? .93 : .86)); ctx.fillRect(p0[0], p0[1], Math.max(.6 / U, .5 * PS(C.zb)), p1[1] - p0[1]); }
      utiBarraCristalCR(t, o, false); ctx.restore(); }
    if (o.vale) { const [x, y, z] = E.cristal(...o.vale); utiValeCR(utiYaCR, t, x, y + .5, z, { plano: true, ...(o.valeO || {}) }); }
  });
  /* LA TAPA: de pie detrás del cristal; cruje, se suelta y cae hacia delante; tumbada en el suelo, en E.suelo */
  if (G) { const zs = G.golpe ? E.suelo.z1 + 1 : Math.min(G.A[2], G.D[2]) + (G.th < .3 ? 2 : -1);
    put_(zs, () => utiTapaPintaCR(t, G, ut, o));
    if (!G.golpe) { /* las bisagras (la de la izquierda cede) */ put_(C.zb + 3, () => { for (const [i, lx] of [[0, C.x0 + 34], [1, C.x1 - 34]]) { const salta = i === 0 && ut > .35, dy = salta ? 6 * sm((ut - .35) / .1) : 0, P = utiPolyCR([[lx - 9, C.yb - 2 + dy, C.zb + 1], [lx + 9, C.yb - 2 + dy, C.zb + 1], [lx + 9, C.yb + 9 + dy, C.zb + 1], [lx - 9, C.yb + 9 + dy, C.zb + 1]]); if (P) { ctx.fillStyle = 'rgb(84,84,92)'; ctx.fill(P); } } }); } }
  /* LA BANDEJA DE SALIDA: la ranura en la caja y el plano inclinado hasta el labio */
  put_(E.z - 62, () => { if (840 - CAM.z < 30) return; const P = utiPolyCR([[70, 70, 862], [70, 70, 938], [-10, 48, 938], [-10, 48, 862]]); if (P) { ctx.fillStyle = 'rgb(186,186,182)'; ctx.fill(P); }
    const L = utiPolyCR([[-10, 48, 862], [-10, 48, 938], [-14, 54, 938], [-14, 54, 862]]); if (L) { ctx.fillStyle = 'rgb(140,140,138)'; ctx.fill(L); }
    const R_ = utiPolyCR([[70, 74, 868], [70, 74, 932], [70, 81, 932], [70, 81, 868]]); if (R_) { ctx.fillStyle = 'rgb(30,30,34)'; ctx.fill(R_); }
    for (const zz of [862, 938]) { const p = utiPolyCR([[70, 70, zz], [-10, 48, zz], [-10, 58, zz], [70, 80, zz]]); if (p) { ctx.fillStyle = 'rgb(150,150,148)'; ctx.fill(p); } } });
  /* LOS FOLIOS QUE ESCUPE: salen por la ranura, resbalan por la bandeja, saltan el labio y planean al suelo */
  const desde = o.desde ?? utiMarcaCR(S, 'chuc', null), R = { cristal: (u, v) => E.cristal(u, v), bandeja: E.bandeja, nacen: E.nacen, tapa: G ? { u: ut, golpe: G.golpe, esquinas: [G.A, G.B, G.C, G.D] } : null, folios: 0, ultimo: null };
  if (o.ritmo && desde != null) { const hasta = o.hasta ?? utiMarcaCR(S, 'para', 1e9), te = Math.min(t, hasta), N = utiCuentaCR(o.ritmo, desde, te), neg = o.negro ?? utiMarcaCR(S, 'negro1', 1e9), quedan = o.quedan ?? 24; R.folios = Math.floor(N);
    const i0 = Math.max(0, Math.floor(N) - 60); let nb = 0; for (let i = Math.floor(N); i >= i0; i--) { const ti = utiInstanteCR(o.ritmo, desde, i); if (ti > te) continue; const e = t - ti, negro = ti >= neg, h = j => hsh(i, j + 40);
      if (!negro && e > 1.4) { nb++; if (nb > quedan) continue; }
      const F = utiFolioVueloCR(e, h, negro, i, ti >= neg ? Math.floor(utiCuentaCR(o.ritmo, desde, neg)) : 0); if (!R.ultimo) R.ultimo = { t0: ti, x: F.x, z: F.z, negro };
      put_(F.z + (F.suelo ? 6 : 0), () => utiFolioCR(F.x, F.y, F.z, F.yaw, F.ban, F.pit, negro, 1)); } }
  return R; }
/* cuántos folios han salido entre t0 y t (ritmo: número o [[t, folios/s]…], lineal por tramos) y el instante del folio i */
function utiCuentaCR(r, t0, t) { if (t <= t0) return 0; if (typeof r === 'number') return (t - t0) * r; let n = 0; const L = [[t0, r[0][1]], ...r.filter(p => p[0] > t0), [1e9, r[r.length - 1][1]]];
  for (let i = 0; i < L.length - 1; i++) { const a = Math.max(L[i][0], t0), b = Math.min(L[i + 1][0], t); if (b <= a) continue; const ra = lerp(L[i][1], L[i + 1][1], L[i + 1][0] >= 1e9 ? 0 : (a - L[i][0]) / (L[i + 1][0] - L[i][0])), rb = lerp(L[i][1], L[i + 1][1], L[i + 1][0] >= 1e9 ? 0 : (b - L[i][0]) / (L[i + 1][0] - L[i][0])); n += (ra + rb) / 2 * (b - a); } return n; }
function utiInstanteCR(r, t0, i) { if (typeof r === 'number') return t0 + i / r; let a = t0, b = t0 + 600; for (let k = 0; k < 30; k++) { const m = (a + b) / 2; if (utiCuentaCR(r, t0, m) < i) a = m; else b = m; } return (a + b) / 2; }
/* un folio que sale de la bandeja, e segundos después: dónde está (los negros se amontonan junto al labio: el montón crece) */
function utiFolioVueloCR(e, h, negro, i, n0) { const s0 = clamp(e / .28), sx = lerp(66, -6, s0), sy = lerp(76, 50, s0);
  if (e < .28) return { x: sx, y: sy + 1, z: 900 + (h(1) - .5) * 20, yaw: PI / 2, ban: 0, pit: -.28, suelo: false };
  const tx = negro ? -40 - h(2) * 50 : UTI_ESC_CR.nacen[0] + (h(2) - .5) * 160, tz = negro ? 880 + (h(3) - .5) * 70 : UTI_ESC_CR.nacen[1] + (h(3) - .5) * 220, ty = negro ? .4 + Math.min(40, (i - n0)) * .35 : .4, T = .9 + h(4) * .6, u = clamp((e - .28) / T), osc = Math.sin(u * 9 + h(5) * 6);
  if (u >= 1) return { x: tx, y: ty, z: tz, yaw: h(6) * TAU, ban: 0, pit: 0, suelo: true };
  return { x: lerp(-6, tx, sm(u)) + osc * 10 * (1 - u), y: lerp(50, ty, u * u) + 20 * Math.sin(PI * u), z: lerp(900, tz, u), yaw: PI / 2 + u * (h(6) * TAU - PI / 2), ban: .8 * osc * (1 - u), pit: .3 * Math.cos(u * 7) * (1 - u), suelo: false }; }
/* un folio en el mundo (A4, 21 × 29,7): centro (x, altura, z), giro yaw, ladeo ban y cabeceo pit; negro (el éter no se copia: tóner entero, con reflejo morado) */
function utiFolioCR(x, h, z, yaw, ban, pit, negro, A = 1, k = 1) { if (z - CAM.z < 25) return; const a = 10.5 * k, b = 14.85 * k, cy = Math.cos(yaw), sy = Math.sin(yaw), cb = Math.cos(ban), sb = Math.sin(ban), cp = Math.cos(pit), sp = Math.sin(pit);
  const u = [cy * cb, sb, sy * cb], v = [-sy * cp, sp, cy * cp], n = [u[1] * v[2] - u[2] * v[1], u[2] * v[0] - u[0] * v[2], u[0] * v[1] - u[1] * v[0]];
  const C = (i, j) => [x + u[0] * a * i + v[0] * b * j, Math.max(.3, h + u[1] * a * i + v[1] * b * j), z + u[2] * a * i + v[2] * b * j], P = utiPolyCR([C(-1, -1), C(1, -1), C(1, 1), C(-1, 1)]); if (!P) return;
  const lum = clamp(.5 + .5 * Math.abs(n[1]) - .25 * n[0] * Math.sign(n[1] || 1));
  if (negro) { ctx.fillStyle = cssc(mixc([10, 8, 16], [40, 32, 58], lum), A); ctx.fill(P); ctx.strokeStyle = `rgba(130,100,190,${(.45 + .3 * lum) * A})`; } else { ctx.fillStyle = cssc(mixc([158, 162, 170], [252, 251, 246], lum), A); ctx.fill(P); ctx.strokeStyle = `rgba(120,124,132,${.45 * A})`; }
  ctx.lineWidth = Math.max(.5 / U, .5 * PS(z)); ctx.stroke(P); }
/* la tapa: la cara de dentro (acolchada, blanca) mientras está de pie; la de fuera (la carcasa) cuando ya cae y tumbada; el canto; al caer, la salpicadura */
function utiTapaPintaCR(t, G, u, o) { const { A, B, C, D } = G, gr = UTI_ESC_CR.tapa.grueso; if (Math.min(A[2], D[2]) - CAM.z < 30) return;
  const P = utiPolyCR([A, B, C, D]); if (!P) return; const pa = utiQCR(...A), pb = utiQCR(...B), pc = utiQCR(...C), area = (pb[0] - pa[0]) * (pc[1] - pa[1]) - (pb[1] - pa[1]) * (pc[0] - pa[0]), dentro = area < 0;
  /* el canto (el grosor): de pie, el de abajo; tumbada o cayendo, el de delante (el de arriba de la tapa, que mira a la cámara) */
  { const dn = p => [p[0], p[1] - gr, p[2]], Ed = dentro ? utiPolyCR([A, B, [B[0], B[1], B[2] + gr], [A[0], A[1], A[2] + gr]]) : utiPolyCR([D, C, dn(C), dn(D)]); if (Ed) { ctx.fillStyle = 'rgb(120,120,124)'; ctx.fill(Ed); } }
  ctx.fillStyle = dentro ? 'rgb(236,236,230)' : 'rgb(188,188,186)'; ctx.fill(P); ctx.strokeStyle = 'rgba(60,60,66,.6)'; ctx.lineWidth = Math.max(.6 / U, .8 * PS(A[2])); ctx.stroke(P);
  if (dentro) { /* el acolchado blanco con su marco */ const M = (p, q, r) => [lerp(p[0], q[0], r), lerp(p[1], q[1], r), lerp(p[2], q[2], r)], m = .06, I = utiPolyCR([M(M(A, B, m), M(D, C, m), m), M(M(A, B, 1 - m), M(D, C, 1 - m), m), M(M(A, B, 1 - m), M(D, C, 1 - m), 1 - m), M(M(A, B, m), M(D, C, m), 1 - m)]); if (I) { ctx.fillStyle = 'rgb(248,248,244)'; ctx.fill(I); ctx.strokeStyle = 'rgba(150,150,150,.5)'; ctx.stroke(I); } }
  else { /* la carcasa: dos nervios y la marca */ const M = (p, q, r) => [lerp(p[0], q[0], r), lerp(p[1], q[1], r), lerp(p[2], q[2], r)]; ctx.strokeStyle = 'rgba(120,120,126,.8)'; ctx.lineWidth = Math.max(.6 / U, 1.2 * PS(A[2])); for (const r of [.3, .7]) { const a = utiQCR(...M(A, D, r)), b = utiQCR(...M(B, C, r)); ctx.beginPath(); ctx.moveTo(a[0], a[1]); ctx.lineTo(b[0], b[1]); ctx.stroke(); } }
  /* el golpe en el suelo: un anillo de agua y gotas (o.lluvia) durante 0,7 s */
  if (G.golpe && o.tapa !== false) { const tp = o.tapa || {}, S = typeof SKRET !== 'undefined' ? SKRET : {}, gp = tp.golpe ?? utiMarcaCR(S, 'tapa', null), e = gp != null ? t - gp : 9; if (e >= 0 && e < .7 && (o.lluvia ?? 1) > 0) { const Su = UTI_ESC_CR.suelo, cx = (Su.x0 + Su.x1) / 2, cz = (Su.z0 + Su.z1) / 2, f = 1 - e / .7;
      ctx.strokeStyle = `rgba(230,234,240,${.7 * f})`; ctx.lineWidth = Math.max(1 / U, 2 * PS(cz)); const R0 = utiPolyCR(Array.from({ length: 24 }, (_, i) => { const an = i / 24 * TAU, r = 1 + e * 1.4; return [cx + Math.cos(an) * 130 * r, 1, cz + Math.sin(an) * 110 * r]; })); if (R0) ctx.stroke(R0);
      for (let i = 0; i < 26; i++) { const an = hsh(i, 1) * TAU, v = 120 + hsh(i, 2) * 180, x = cx + Math.cos(an) * (120 + v * e), z = cz + Math.sin(an) * (100 + v * e * .6), y = 260 * e * (1 - e / .7) * (.5 + hsh(i, 3)); const p = utiQCR(x, y, z), s = PS(z); ctx.fillStyle = `rgba(226,232,240,${.8 * f})`; ctx.fillRect(p[0], p[1], 2.2 * s, 2.2 * s); } } } }
/* la barra de luz bajo el cristal (en gris o en color: col) con su hueco donde está la mano */
function utiBarraCristalCR(t, o, color) { const b = o.barra; if (b == null) return; const E = UTI_ESC_CR, u = clamp(b), w = .045, mano = o.mano;
  for (const [v0, v1] of mano && Math.abs(mano[0] - u) < .09 ? [[0, Math.max(0, mano[1] - .34)], [Math.min(1, mano[1] + .34), 1]] : [[0, 1]]) { if (v1 <= v0) continue;
    const P = utiPolyCR([E.cristal(u - w, v0), E.cristal(u + w, v0), E.cristal(u + w, v1), E.cristal(u - w, v1)]); if (!P) continue; ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.fillStyle = color ? 'rgba(200,255,224,.85)' : 'rgba(230,230,230,.7)'; ctx.fill(P);
    const Q = utiPolyCR([E.cristal(u - w * 3, v0), E.cristal(u + w * 3, v0), E.cristal(u + w * 3, v1), E.cristal(u - w * 3, v1)]); if (Q) { ctx.fillStyle = color ? 'rgba(160,255,200,.22)' : 'rgba(220,220,220,.18)'; ctx.fill(Q); } ctx.restore(); } }
/* LO QUE VA EN COLOR DEL ESCÁNER (dentro de o.color de tejadoCR, con las mismas o que utiEscanerCR): la barra de luz bajo el cristal y, si
   hay mano, los destellos morados alrededor (el éter no da reflejo: se lo come). El vale en color se pinta aparte (utiValeCR en o.color). */
function utiEscanerColorCR(put_, t, o = {}) { const E = UTI_ESC_CR; if (E.cama.zf - CAM.z < 30) return; const g = utiPolyCR([E.cristal(0, 0), E.cristal(1, 0), E.cristal(1, 1), E.cristal(0, 1)]); if (!g) return;
  ctx.save(); ctx.clip(g); utiBarraCristalCR(t, o, true);
  if (o.mano && o.barra != null && Math.abs(o.mano[0] - o.barra) < .14) { const [x, y, z] = E.cristal(...o.mano), k = 1 - Math.abs(o.mano[0] - o.barra) / .14; for (let i = 0; i < 7; i++) { const an = hsh(i, Math.floor(t * 12)) * TAU, p = utiQCR(x + Math.cos(an) * 16, y + 1, z + Math.sin(an) * 9), s = PS(z); ctx.fillStyle = `rgba(178,160,255,${.8 * k})`; ctx.fillRect(p[0], p[1], 1.8 * s, 1.8 * s); } }
  ctx.restore(); }
/* LA PANTALLA DE LA CONSOLA Y SU LUZ ROJA, en color (dentro de o.color de tejadoCR: pinta encima de la de «COPIANDO ALMAGRE»).
   o.estado: 'original' (ORIGINAL: PRESENTADO / COPIANDO…) | 'copias' (COPIAS: o.n / COPIANDO…) | 'defecto' (COPIA: DEFECTUOSA / FALTA: 11 %) |
     'bajo' (TÓNER: BAJO) | 'muybajo' (TÓNER: MUY BAJO) | 'ninguno' (TÓNER: NINGUNO) | 'retirado' (CONTRATO: CUMPLIDO) · o.texto: [línea1, línea2] manda ·
   o.toner (0…1: la barrita; de serie según el estado) · o.roja (true / false; de serie, en los tres de tóner: parpadea; con 'ninguno', fija).
   Coste: nada. La consola está en UTI_ESC_CR.consola; su luz, en UTI_ESC_CR.luz. */
function utiConsolaCR(put_, t, o = {}) { const [cx, cz] = UTI_ESC_CR.consola, z = cz + 10; if (z - CAM.z < 20) return; const a = utiQCR(cx - 66, 150, z), b = utiQCR(cx + 66, 84, z), s = PS(z), st = o.estado || 'original';
  const TX = { original: ['ORIGINAL: PRESENTADO', 'COPIANDO…'], copias: ['COPIAS: ' + (o.n ?? 1), 'COPIANDO…'], defecto: ['COPIA: DEFECTUOSA', 'FALTA: 11 %'], bajo: ['TÓNER: BAJO', ''], muybajo: ['TÓNER: MUY BAJO', ''], ninguno: ['TÓNER: NINGUNO', ''], retirado: ['CONTRATO:', 'CUMPLIDO'] }, L = o.texto || TX[st] || TX.original;
  const aviso = /bajo|ninguno|defecto/.test(st), tn = o.toner ?? ({ bajo: .2, muybajo: .07, ninguno: 0 }[st] ?? 1), col = aviso ? (st === 'ninguno' ? 'rgb(255,90,80)' : 'rgb(255,190,90)') : 'rgb(120,255,170)';
  ctx.fillStyle = aviso ? 'rgb(30,14,12)' : 'rgb(12,22,18)'; ctx.fillRect(a[0], a[1], b[0] - a[0], b[1] - a[1]);
  const vis = !(st === 'muybajo' && Math.floor(t * 3) % 2); ctx.fillStyle = col; ctx.font = `700 ${Math.max(3, 9 * s)}px "Space Mono", monospace`; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  if (vis) { ctx.fillText(L[0], (a[0] + b[0]) / 2, a[1] + 16 * s, b[0] - a[0] - 8 * s); if (L[1]) ctx.fillText(L[1], (a[0] + b[0]) / 2, a[1] + 30 * s, b[0] - a[0] - 8 * s); }
  ctx.strokeStyle = col; ctx.lineWidth = Math.max(1 / U, s); ctx.strokeRect(a[0] + 8 * s, b[1] - 18 * s, b[0] - a[0] - 16 * s, 8 * s); ctx.fillRect(a[0] + 9 * s, b[1] - 17 * s, (b[0] - a[0] - 18 * s) * clamp(tn), 6 * s);
  /* la luz roja, en su casquillo encima de la pantalla */ const [lx, ly, lz] = UTI_ESC_CR.luz, p = utiQCR(lx, ly, lz), on = (o.roja ?? /bajo|ninguno/.test(st)) ? (st === 'ninguno' ? 1 : (Math.floor(t * 2.4) % 2 ? 1 : .18)) : 0;
  ctx.fillStyle = 'rgb(40,40,46)'; ctx.fillRect(p[0] - 6 * s, p[1] + 3 * s, 12 * s, 5 * s); ctx.fillStyle = on > .5 ? 'rgb(255,60,50)' : 'rgb(110,30,28)'; ctx.beginPath(); ctx.arc(p[0], p[1], 5 * s, PI, TAU); ctx.lineTo(p[0] + 5 * s, p[1] + 3 * s); ctx.lineTo(p[0] - 5 * s, p[1] + 3 * s); ctx.fill();
  if (on > .5) { ctx.save(); ctx.globalCompositeOperation = 'lighter'; const gr = ctx.createRadialGradient(p[0], p[1], 0, p[0], p[1], 40 * s); gr.addColorStop(0, 'rgba(255,70,50,.5)'); gr.addColorStop(1, 'rgba(255,70,50,0)'); ctx.fillStyle = gr; ctx.fillRect(p[0] - 40 * s, p[1] - 40 * s, 80 * s, 80 * s); ctx.restore(); } }
/* LA BARRA QUE PASA POR SKI: una cortina de luz vertical que baja del cabezal (300 cm) al suelo y barre de o.x0 a o.x1 en z (va en color y es luz:
   llámalo en o.color, o después del decorado). o.u (0…1: dónde está) · o.x0, o.x1 (de serie, el ancho del escáner: 0…400) · o.z (de serie 760:
   delante de la platina, donde se planta SKI) · o.alto (300) · o.a. */
function utiBarridoCR(put_, t, o = {}) { const z = o.z ?? 760; if (z - CAM.z < 20 || o.u == null) return; const x = lerp(o.x0 ?? 0, o.x1 ?? 400, clamp(o.u)), a0 = utiQCR(x, o.alto ?? 300, z), a1 = utiQCR(x, 0, z), s = PS(z), A = o.a ?? 1, w = 9 * s;
  ctx.save(); ctx.globalCompositeOperation = 'lighter'; let gr = ctx.createLinearGradient(a0[0] - w * 5, 0, a0[0] + w * 5, 0); gr.addColorStop(0, 'rgba(160,255,200,0)'); gr.addColorStop(.5, `rgba(200,255,224,${.28 * A})`); gr.addColorStop(1, 'rgba(160,255,200,0)'); ctx.fillStyle = gr; ctx.fillRect(a0[0] - w * 5, a0[1], w * 10, a1[1] - a0[1]);
  gr = ctx.createLinearGradient(a0[0] - w, 0, a0[0] + w, 0); gr.addColorStop(0, 'rgba(160,255,200,0)'); gr.addColorStop(.5, `rgba(240,255,246,${.75 * A})`); gr.addColorStop(1, 'rgba(160,255,200,0)'); ctx.fillStyle = gr; ctx.fillRect(a0[0] - w, a0[1], w * 2, a1[1] - a0[1]);
  ctx.fillStyle = `rgba(200,255,224,${.5 * A})`; ctx.beginPath(); ctx.ellipse(a1[0], a1[1], 40 * s, 6 * s, 0, 0, TAU); ctx.fill(); ctx.restore(); }
/* la mano de éter, de píxeles, vista por la palma (24 × 28), horneada: E el negro, u el canto, e el reflejo fijo */
function utiManoLienzoCR() { if (UTI_CR.mano) return UTI_CR.mano; const w = 24, h = 29, G = [], cap = (px, py, ax, ay, bx, by, r) => { const dx = bx - ax, dy = by - ay, l = Math.max(1e-6, dx * dx + dy * dy), k = clamp(((px - ax) * dx + (py - ay) * dy) / l); return Math.hypot(px - ax - dx * k, py - ay - dy * k) - r; };
  const F = (x, y) => Math.min(cap(x, y, 7.5, 3, 7.5, 14, 1.7), cap(x, y, 11.5, 1.5, 11.5, 14, 1.8), cap(x, y, 15.5, 2.5, 15.5, 14, 1.7), cap(x, y, 19, 6, 18.6, 14, 1.5), cap(x, y, 4.5, 18, 1.6, 10.5, 1.8), cap(x, y, 8, 15, 17, 15, 3.4), cap(x, y, 8.5, 20, 16, 20, 4), cap(x, y, 12, 22, 12, 28, 4));
  for (let y = 0; y < h; y++) { let r = ''; for (let x = 0; x < w; x++) { const d = F(x + .5, y + .5); r += d < -1 ? ((x + y) % 7 === 0 && d < -1.6 ? 'u' : 'E') : d < 0 ? 'u' : '.'; } G.push(r); }
  return (UTI_CR.mano = { c: utiLienzoCR('manoPix', G, { E: [18, 12, 30], u: [44, 30, 82], e: [84, 52, 150], q: [178, 160, 255] }), G, F }); }
/* EL INSERTO DE LA MANO DE ÉTER SOBRE EL CRISTAL (pantalla), visto DESDE DENTRO DEL ESCÁNER: el cristal con su regla y su polvo, el cielo gris
   de arriba con la sombra de SKI, la mano negra plantada (de píxeles, como su serie) con su reflejo morado que corre, y LA BARRA DE LUZ que la
   recorre de abajo arriba y no saca nada (donde está la mano, la luz se muere). Es el plano del especial.
   o.barra (0…1: dónde está la barra; null: o.t0 + o.per la mueven solas) · o.t0 (de serie SKORI.barra2) · o.per (1.4 s por pasada) ·
   o.toner (1 → 0: la barra se apaga y parpadea en rojo: tóner bajo, muy bajo, ninguno) · o.que ('mano' | 'vale': el vale boca abajo, legible, y la
   barra que pasa de largo: «no pasa por el vale») · o.valeO (las opciones de utiValeInsertoCR) · o.a. Devuelve { barra (0…1), y (px) }. */
function utiManoInsertoCR(t, o = {}) { const a = o.a ?? 1, S = typeof SKORI !== 'undefined' ? SKORI : {}, t0 = o.t0 ?? utiMarcaCR(S, 'barra2', 0), per = o.per ?? 1.4, tn = clamp(o.toner ?? 1);
  const ub = o.barra != null ? clamp(o.barra) : (((t - t0) / per) % 1 + 1) % 1, yb = lerp(H * 1.05, -H * .05, sm(ub)), R = { barra: ub, y: yb }; if (a <= .01) return R;
  ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = a;
  /* arriba del cristal: el cielo gris de Rejilla, la lluvia sobre el cristal y la sombra de quien está encima */
  { const gr = ctx.createLinearGradient(0, 0, 0, H); gr.addColorStop(0, 'rgb(96,100,110)'); gr.addColorStop(1, 'rgb(64,68,78)'); ctx.fillStyle = gr; ctx.fillRect(0, 0, W, H);
    const sg = ctx.createRadialGradient(W * .5, H * .62, H * .1, W * .5, H * .62, H * .75); sg.addColorStop(0, 'rgba(20,18,30,.75)'); sg.addColorStop(1, 'rgba(20,18,30,0)'); ctx.fillStyle = sg; ctx.fillRect(0, 0, W, H);
    for (let i = 0; i < 40; i++) { const x = hsh(i, 5) * W, y = hsh(i, 6) * H, r = H * (.004 + hsh(i, 7) * .01); ctx.fillStyle = 'rgba(200,210,224,.25)'; ctx.beginPath(); ctx.arc(x, y, r, 0, TAU); ctx.fill(); ctx.fillStyle = 'rgba(255,255,255,.35)'; ctx.fillRect(x - r * .4, y - r * .5, r * .5, r * .4); } }
  /* lo que hay sobre el cristal */
  const cell = Math.max(2, Math.round(H / 34)), M = utiManoLienzoCR(), mw = M.c.width * cell, mh = M.c.height * cell, mx = Math.round(W * .5 - mw / 2 + H * .04), my = Math.round(H * .52 - mh / 2);
  if ((o.que || 'mano') === 'vale') { utiValeInsertoCR(t, { cara: 'anverso', w: 620, y: .5, rot: .06, ...(o.valeO || {}), a }); ctx.setTransform(1, 0, 0, 1, 0, 0); }
  else { ctx.imageSmoothingEnabled = false; ctx.drawImage(M.c, mx, my, mw, mh);
    /* el reflejo morado que corre por el éter: una diagonal que avanza, celda a celda */ const G = M.G, ph = (t * .55) % 1.6 - .3;
    for (let y = 0; y < G.length; y++) for (let x = 0; x < G[0].length; x++) { if (G[y][x] !== 'E') continue; const d = (x / 24 + y / 29) / 2 - ph; if (Math.abs(d) < .05) { ctx.fillStyle = Math.abs(d) < .018 ? 'rgb(178,160,255)' : 'rgb(84,52,150)'; ctx.fillRect(mx + x * cell, my + y * cell, cell, cell); } }
    /* la presión contra el cristal: el contorno un poco aplastado (un canto morado oscuro fijo abajo a la derecha de cada dedo) */
    for (let y = 1; y < G.length; y++) for (let x = 1; x < G[0].length; x++) if (G[y][x] === 'u' && G[y - 1][x] !== '.' && G[y][x - 1] !== '.') { ctx.fillStyle = 'rgb(84,52,150)'; ctx.fillRect(mx + x * cell, my + y * cell, cell, cell); } }
  /* el cristal: polvo, una huella de otro y la regla del borde con sus marcas */
  for (let i = 0; i < 90; i++) { ctx.fillStyle = `rgba(230,236,244,${.15 + hsh(i, 9) * .25})`; ctx.fillRect(hsh(i, 8) * W, hsh(i, 10) * H, 1 + hsh(i, 11) * 2.5, 1 + hsh(i, 12) * 2); }
  ctx.strokeStyle = 'rgba(220,226,236,.12)'; ctx.lineWidth = Math.max(1, H / 500); for (let i = 0; i < 7; i++) { ctx.beginPath(); ctx.ellipse(W * .16, H * .3, H * (.02 + i * .012), H * (.03 + i * .014), .4, 0, TAU); ctx.stroke(); }
  { const rh = H * .07; ctx.fillStyle = 'rgba(26,28,34,.92)'; ctx.fillRect(0, H - rh, W, rh); ctx.fillStyle = 'rgba(214,220,228,.85)'; for (let i = 0; i <= 60; i++) { const x = W * .04 + i * (W * .92 / 60); ctx.fillRect(x, H - rh, Math.max(1, H / 600), i % 10 ? rh * .25 : rh * .45); }
    ctx.font = `700 ${H * .03}px "Space Mono", monospace`; ctx.textBaseline = 'middle'; ctx.textAlign = 'left'; ctx.fillText('◄ ALINEAR AQUÍ', W * .05, H - rh * .3); ctx.textAlign = 'right'; ctx.fillText('A4   A3', W * .95, H - rh * .3);
    ctx.fillStyle = 'rgba(26,28,34,.92)'; ctx.fillRect(0, 0, W * .035, H - rh); ctx.fillStyle = 'rgba(214,220,228,.85)'; for (let i = 0; i <= 20; i++) ctx.fillRect(0, i * (H - rh) / 20, i % 5 ? W * .012 : W * .022, Math.max(1, H / 600)); }
  /* LA BARRA DE LUZ: de abajo arriba; sobre el cristal ilumina todo menos la mano (ahí se muere: la mano sigue negra entera) */
  if (tn > .01 || Math.floor(t * 6) % 2) { const rojo = tn < .35, k = rojo ? (Math.floor(t * 7) % 2 ? .55 : .2) * Math.max(.3, tn / .35) : tn, col = rojo ? '255,90,70' : '210,255,230', hb = H * .05;
    ctx.save(); ctx.globalCompositeOperation = 'lighter'; let gr = ctx.createLinearGradient(0, yb - hb * 5, 0, yb + hb * 5); gr.addColorStop(0, `rgba(${col},0)`); gr.addColorStop(.5, `rgba(${col},${.35 * k})`); gr.addColorStop(1, `rgba(${col},0)`); ctx.fillStyle = gr; ctx.fillRect(0, yb - hb * 5, W, hb * 10);
    gr = ctx.createLinearGradient(0, yb - hb, 0, yb + hb); gr.addColorStop(0, `rgba(${col},0)`); gr.addColorStop(.5, `rgba(255,255,255,${.95 * k})`); gr.addColorStop(1, `rgba(${col},0)`); ctx.fillStyle = gr; ctx.fillRect(0, yb - hb, W, hb * 2); ctx.restore();
    /* donde la barra cruza la mano, la mano vuelve a pintarse encima: negra (no refleja nada), y unas chispas moradas en el canto */
    if ((o.que || 'mano') === 'mano' && yb > my - hb * 5 && yb < my + mh + hb * 5) { const y0 = Math.max(my, Math.floor((yb - hb * 5 - my) / cell) * cell + my), y1 = Math.min(my + mh, yb + hb * 5);
      ctx.save(); ctx.beginPath(); ctx.rect(0, y0, W, y1 - y0); ctx.clip(); ctx.imageSmoothingEnabled = false; ctx.drawImage(M.c, mx, my, mw, mh); ctx.restore();
      const G = M.G, row = Math.floor((yb - my) / cell); if (row >= 0 && row < G.length) for (let x = 0; x < G[0].length; x++) if (G[row][x] === 'u' && hsh(x, Math.floor(t * 20)) < .6) { ctx.fillStyle = hsh(x, row + Math.floor(t * 20)) < .5 ? 'rgb(178,160,255)' : 'rgb(214,186,255)'; ctx.fillRect(mx + x * cell, my + row * cell, cell, cell); } } }
  { const v = ctx.createRadialGradient(W / 2, H / 2, H * .45, W / 2, H / 2, W * .7); v.addColorStop(0, 'rgba(0,0,0,0)'); v.addColorStop(1, 'rgba(6,6,12,.6)'); ctx.fillStyle = v; ctx.fillRect(0, 0, W, H); }
  ctx.restore(); T0(); return R; }

/* =====================================================================
   LOS FOLIOS NEGROS, VOLANDO POR EL TEJADO (SKORI.hojas): cuando la máquina se para, el viento se los lleva. Baratos: un cuadrilátero cada uno.
   utiFoliosNegrosCR(put_, t, t0, o): dentro de `pon` (cada uno en su z). o.n (90) · o.dur (6 s: van saliendo) · o.viento (1: hacia la derecha;
   −1 a la izquierda) · o.x0, o.x1, o.z0, o.z1 (de dónde salen: de serie, la bandeja y el montón: −120…60, 820…980) · o.alto (260: lo más alto
   que suben) · o.k (1.25: el tamaño) · o.suelo (true: los que bajan se quedan) · o.blancos (0…1: cuántos son blancos, de los grises doblados).
   ===================================================================== */
function utiFoliosNegrosCR(put_, t, t0, o = {}) { const e0 = t - t0; if (e0 < 0) return; const n = o.n ?? 90, dur = o.dur ?? 6, vi = o.viento ?? 1, k = o.k ?? 1.25;
  for (let i = 0; i < n; i++) { const h = j => hsh(i, j + 700), ts = t0 + h(1) * dur, e = t - ts; if (e < 0) continue;
    const x0 = lerp(o.x0 ?? -120, o.x1 ?? 60, h(2)), z0 = lerp(o.z0 ?? 820, o.z1 ?? 980, h(3)), up = (o.alto ?? 260) * (.4 + .6 * h(4)), T = 3 + h(5) * 3, u = clamp(e / T), w = 1.4 + h(6) * 1.6, ph = h(7) * TAU, osc = Math.sin(w * e + ph);
    const enSuelo = u >= 1 && o.suelo !== false; if (u >= 1 && !enSuelo) continue;
    const x = x0 + vi * (260 + h(8) * 700) * sm(u) + 30 * osc * (1 - u), z = z0 + (h(9) - .5) * 500 * u - 120 * u, y = enSuelo ? .4 : up * Math.sin(PI * Math.min(1, u * 1.1)) + 14 * Math.abs(Math.cos(w * e + ph)) * (1 - u);
    const negro = h(10) >= (o.blancos ?? 0); put_(z + (enSuelo ? 6 : 0), () => utiFolioCR(x, y, z, h(11) * TAU + (enSuelo ? 0 : .5 * e), enSuelo ? 0 : .9 * osc, enSuelo ? 0 : .4 * Math.sin(w * 2 * e + ph), negro, 1, k)); } }

/* =====================================================================
   LA COPIA: LA FIRMA (el boli pegado con celo ya lo trae copiaCR, de serie: o.boli)
   utiFirmaCR(put_, t, x, y, z, o): la firma de Dirección escribiéndose sobre una superficie horizontal (el vale en la mesa de la planta cien),
   de (x − ancho/2) a (x + ancho/2) a la altura y. o.u (0…1) · o.ancho (16 cm) · o.col (boli azul) · o.zs. Devuelve { punta: [x, y, z] } (por
   dónde va el boli: para la esquina de la Copia).
   ===================================================================== */
function utiFirmaCR(put_, t, x, y, z, o = {}) { const w = o.ancho ?? 16, u = clamp(o.u ?? 1), P = UTI_FIRMA_CR, n = (P.length - 1) * u, i = Math.min(P.length - 2, Math.floor(n)), f = n - i, pt = [x - w / 2 + lerp(P[i][0], P[i + 1][0], f) * w, y, z + lerp(P[i][1], P[i + 1][1], f) * w * .5];
  put_(o.zs ?? z - .7, () => { if (z - CAM.z < 15 || u <= 0) return; ctx.strokeStyle = cssc(o.col || UTI_TINTA_CR.boli, .92); ctx.lineWidth = Math.max(.6 / U, .35 * PS(z)); ctx.lineCap = 'round'; ctx.beginPath();
    for (let j = 0; j <= Math.ceil(n); j++) { const ff = Math.min(1, n - (j - 1)), a = P[Math.max(0, j - 1)], b = P[j], q = j === 0 ? a : [lerp(a[0], b[0], ff), lerp(a[1], b[1], ff)], p = utiQCR(x - w / 2 + q[0] * w, y, z + q[1] * w * .5); j ? ctx.lineTo(p[0], p[1]) : ctx.moveTo(p[0], p[1]); } ctx.stroke(); });
  return { punta: pt }; }

/* =====================================================================
   LA OFICINA DE LA PLANTA 30 (oficinaCR): el reloj de fichar, la mesa del becario, el vaso de café, el cartel del empleado del mes
   ===================================================================== */
/* EL RELOJ DE FICHAR en (x, z), de pie sobre su peana, junto a la pared de las ventanas (de serie x −700, z 985: entre la cafetera y la mesa del
   becario). Dentro de `pon` de oficinaCR (va en gris). o.clac (0…1: la palanca baja y sube, la tarjeta entra y sale; el CLAC en .5) · o.ficha (t0: lo mueve solo, con el CLAC a t0 + 0,7 s, como
   grisBecarioCR 'ficha') ·
   o.tarjeta (0…1: la tarjeta metida en la garganta) · o.hora (9: las manecillas) · o.lleno (true: el tarjetero con tarjetas).
   Si la caja ALMAGRE exporta algún día relojFicharMN («El mañana nunca muere»), se usa ese. Devuelve { ranura: [x, y, z] (donde va la mano con
   la tarjeta), tarjetero: [x, y, z] }. */
function utiRelojFicharCR(put_, t, x = -700, z = 985, o = {}) { const R = { ranura: [x, 118, z - 10], tarjetero: [x + 34, 128, z - 4] }, cl = clamp(o.ficha != null ? t - o.ficha - .2 : o.clac ?? 0);
  if (typeof ALMAGRE !== 'undefined' && typeof ALMAGRE.relojFicharMN === 'function') { put_(z, () => ALMAGRE.relojFicharMN(t, x, z, { hour: o.hora ?? 9, clac: cl, tarjeta: o.tarjeta, lleno: o.lleno ?? 1, enchufe: false })); return R; }
  put_(z - 8, () => { if (z - 30 - CAM.z < 20) return; const baja = Math.sin(PI * cl), s = PS(z - 9);
    sombraContacto(x - 22, x + 22, z - 14, z + 6, { r: 10, a: .4 });
    box3({ x0: x - 4, x1: x + 4, y0: -96, y1: 0, z0: z - 4, z1: z + 4 }, { front: [92, 94, 100], left: [70, 72, 78], right: [70, 72, 78] });
    box3({ x0: x - 18, x1: x + 18, y0: -4, y1: 0, z0: z - 12, z1: z + 8 }, { front: [70, 72, 78], top: [96, 98, 104] });
    box3({ x0: x - 18, x1: x + 18, y0: -152, y1: -96, z0: z - 9, z1: z + 9 }, { front: [128, 140, 132], top: [150, 160, 152], left: [100, 112, 104], right: [100, 112, 104] });
    const zf = z - 9.5, c = utiQCR(x, 138, zf), r = 11 * s; ctx.fillStyle = 'rgb(200,206,202)'; ctx.beginPath(); ctx.arc(c[0], c[1], r + 1.5 * s, 0, TAU); ctx.fill(); ctx.fillStyle = 'rgb(246,240,220)'; ctx.beginPath(); ctx.arc(c[0], c[1], r, 0, TAU); ctx.fill();
    ctx.fillStyle = 'rgb(50,50,56)'; for (let i = 0; i < 12; i++) { const an = i / 12 * TAU; ctx.fillRect(c[0] + Math.sin(an) * r * .82 - .5 * s, c[1] - Math.cos(an) * r * .82 - .5 * s, s, s); }
    const hr = o.hora ?? 9, hand = (an, L, lw) => { ctx.lineWidth = Math.max(.6 / U, lw * s); ctx.beginPath(); ctx.moveTo(c[0], c[1]); ctx.lineTo(c[0] + Math.sin(an) * L * r, c[1] - Math.cos(an) * L * r); ctx.stroke(); }; ctx.strokeStyle = 'rgb(40,40,46)'; hand((hr % 12) / 12 * TAU, .5, 1.4); hand((hr % 1) * TAU, .8, .9);
    /* la garganta, la palanca y la placa */ const g0 = utiQCR(x - 10, 116, zf), g1 = utiQCR(x + 10, 108, zf); ctx.fillStyle = 'rgb(40,46,44)'; ctx.fillRect(g0[0], g0[1], g1[0] - g0[0], g1[1] - g0[1]);
    const lv = utiQCR(x + 18, 124 - 10 * baja, zf), lv0 = utiQCR(x + 14, 124, zf); ctx.strokeStyle = 'rgb(60,62,68)'; ctx.lineWidth = Math.max(.8 / U, 2 * s); ctx.beginPath(); ctx.moveTo(lv0[0], lv0[1]); ctx.lineTo(lv[0] + 6 * s, lv[1]); ctx.stroke(); ctx.fillStyle = 'rgb(180,40,40)'; ctx.beginPath(); ctx.arc(lv[0] + 6 * s, lv[1], 2 * s, 0, TAU); ctx.fill();
    const tj = Math.max(clamp(o.tarjeta ?? 0), cl > 0 && cl < 1 ? 1 : 0); if (tj > 0) { const p0 = utiQCR(x - 4, 116 + 14 * (1 - baja * .6) * tj, zf - .5), p1 = utiQCR(x + 4, 112, zf - .5); ctx.fillStyle = 'rgb(240,228,196)'; ctx.fillRect(p0[0], p0[1], p1[0] - p0[0], p1[1] - p0[1]); }
    const pl = utiQCR(x, 101, zf); ctx.fillStyle = 'rgb(196,168,96)'; ctx.fillRect(pl[0] - 10 * s, pl[1] - 1.6 * s, 20 * s, 3.2 * s);
    /* el tarjetero, a su derecha, en la pared */ box3({ x0: x + 24, x1: x + 44, y0: -150, y1: -106, z0: z + 2, z1: z + 6 }, { front: [100, 112, 104] }); for (let j = 0; j < 5; j++) for (let i = 0; i < 2; i++) { const p = utiQCR(x + 27 + i * 9, 146 - j * 8.6, z + 1.5); ctx.fillStyle = 'rgb(56,64,60)'; ctx.fillRect(p[0], p[1], 7 * s, 6 * s); if (o.lleno !== false && (i + j) % 3) { ctx.fillStyle = 'rgb(240,228,196)'; ctx.fillRect(p[0] + .8 * s, p[1] - 2.5 * s, 5.4 * s, 4 * s); } } });
  return R; }
/* LA MESA DEL BECARIO (la de delante de oficinaCR, A.mesa = [−560, 930]; el tablero a 56 cm: es una mesa de Almagre y al SKI gris le queda
   baja): lo que le falta encima. Dentro de `pon`. o.mesa ([x, z]) · o.placa (true: el cartelito BECARIO) · o.taza (true) · o.folios (true: un
   montoncito) · o.tarjeta (true: su tarjeta de fichar, apoyada) · o.silla (true: la silla de ruedas, detrás de la mesa, con el asiento a 45 cm, el de grisCR sentado:
   ahí se sienta el SKI gris, de cara a la cámara: grisCR o.y = R.asiento[1]). Devuelve { tablero: [x, y, z], taza: [x, y, z], asiento: [x, y, z] }. */
function utiMesaBecarioCR(put_, t, o = {}) { const [mx, mz] = o.mesa || [-560, 930], y = 56.5, ys = UTI_OFI_CR.asiento[1], zs = mz + 34, R = { tablero: [mx, y, mz], taza: [mx + 52, y, mz - 14], asiento: [mx, ys, zs] };
  if (o.silla !== false) put_(zs + 12, () => { if (zs - CAM.z < 40) return; const c = { front: [84, 86, 94], top: [108, 110, 118], left: [70, 72, 80], right: [70, 72, 80] };
    sombraContacto(mx - 22, mx + 22, zs - 16, zs + 16, { r: 10, a: .35 }); box3({ x0: mx - 2, x1: mx + 2, y0: -(ys - 4), y1: -4, z0: zs - 2, z1: zs + 2 }, c);
    for (const a of [0, 1, 2, 3, 4]) { const an = a / 5 * TAU, ex = Math.cos(an) * 20, ez = Math.sin(an) * 14; box3({ x0: mx + Math.min(0, ex) - 1.5, x1: mx + Math.max(0, ex) + 1.5, y0: -4, y1: -1.5, z0: zs + Math.min(0, ez) - 1.5, z1: zs + Math.max(0, ez) + 1.5 }, c); }
    box3({ x0: mx - 20, x1: mx + 20, y0: -ys, y1: -(ys - 5), z0: zs - 17, z1: zs + 17 }, c); box3({ x0: mx - 18, x1: mx + 18, y0: -(ys + 42), y1: -(ys + 10), z0: zs + 14, z1: zs + 19 }, c); });
  put_(mz - 36, () => { if (mz - CAM.z < 40) return; const s = PS(mz - 20);
    if (o.folios !== false) for (let i = 0; i < 4; i++) box3({ x0: mx - 66 + i * .6, x1: mx - 40 + i * .6, y0: -(y + 1 + i * .8), y1: -(y + i * .8), z0: mz - 24, z1: mz - 4 }, { front: [236, 236, 232], top: [248, 248, 244] });
    if (o.placa !== false) { const a = utiPolyCR([[mx + 4, y, mz - 26], [mx + 30, y, mz - 26], [mx + 30, y + 7, mz - 22], [mx + 4, y + 7, mz - 22]]); if (a) { ctx.fillStyle = 'rgb(60,62,70)'; ctx.fill(a); } const p = utiQCR(mx + 17, y + 3.6, mz - 24); ctx.fillStyle = 'rgb(230,230,226)'; ctx.font = `700 ${Math.max(2, 3.2 * s)}px "Space Mono", monospace`; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText('BECARIO', p[0], p[1]); }
    if (o.tarjeta !== false) { const a = utiPolyCR([[mx - 30, y + .3, mz - 18], [mx - 16, y + .3, mz - 20], [mx - 15, y + .3, mz - 6], [mx - 29, y + .3, mz - 4]]); if (a) { ctx.fillStyle = 'rgb(240,228,196)'; ctx.fill(a); } }
    if (o.taza !== false) utiVasoCafeDibujoCR(t, mx + 52, y, mz - 14, { taza: true }); });
  return R; }
/* el vaso de café de máquina (de plástico, 7 × 9 cm) o una taza, con su vapor */
function utiVasoCafeDibujoCR(t, x, y, z, o = {}) { if (z - CAM.z < 12) return; const s = PS(z), k = o.k ?? 1, a = utiQCR(x - 3.5 * k, y + 9 * k, z), b = utiQCR(x + 3.5 * k, y, z), c = utiQCR(x - 2.8 * k, y, z);
  ctx.fillStyle = o.taza ? 'rgb(236,236,232)' : 'rgb(246,244,238)'; ctx.beginPath(); ctx.moveTo(a[0], a[1]); ctx.lineTo(b[0] + (b[0] - a[0]) * 0, a[1]); ctx.lineTo(b[0] - .7 * s * k, b[1]); ctx.lineTo(c[0], b[1]); ctx.closePath(); ctx.fill();
  ctx.fillStyle = 'rgb(90,60,40)'; ctx.beginPath(); ctx.ellipse((a[0] + b[0]) / 2, a[1] + .6 * s, 3.2 * s * k, .9 * s * k, 0, 0, TAU); ctx.fill();
  if (o.taza) { ctx.strokeStyle = 'rgb(236,236,232)'; ctx.lineWidth = Math.max(.5 / U, 1 * s); ctx.beginPath(); ctx.arc(b[0] + .6 * s, (a[1] + b[1]) / 2, 2 * s * k, -PI / 2, PI / 2); ctx.stroke(); }
  if (o.vapor !== false) { ctx.strokeStyle = 'rgba(240,240,240,.35)'; ctx.lineWidth = Math.max(.5 / U, .8 * s); for (let i = 0; i < 2; i++) { ctx.beginPath(); for (let j = 0; j <= 8; j++) { const u = j / 8, p = utiQCR(x + (i - .5) * 2.4 * k + Math.sin(t * 2.2 + u * 5 + i * 2) * 1.6 * k, y + 10 * k + u * 12 * k, z); j ? ctx.lineTo(p[0], p[1]) : ctx.moveTo(p[0], p[1]); } ctx.stroke(); } } }
/* EL VASO DE CAFÉ EN EL MUNDO: el pie del vaso en (x, altura y, z): en la mano del becario, pásale su mano (y unos cm abajo). o.k (1) · o.vapor · o.taza · o.zs */
function utiVasoCafeCR(put_, t, x, y, z, o = {}) { put_(o.zs ?? z - .8, () => utiVasoCafeDibujoCR(t, x, y, z, o)); }
const UTI_ETER_CR = [[18, 12, 30], [84, 52, 150], [178, 160, 255], [44, 30, 82]];   /* los colores del éter (SKI_PAL: E, e, q, u) */
/* la foto del SKI gris: el cuadro de SKI de cintura para arriba, en gris de fotocopia, sin las piezas de éter (donde había éter, papel) */
function utiFotoGrisCR() { if (UTI_CR.foto) return UTI_CR.foto; let src = null; try { src = elencoCanvas('ski4', { vista: 'tres4', anim: 'reposo', i: 0 }); } catch (e) { src = null; }
  const w = 44, h = 40, c = mk(w, h), g = c.getContext('2d'); g.fillStyle = 'rgb(214,214,208)'; g.fillRect(0, 0, w, h);
  if (src) { const sg = src.getContext('2d'), d = sg.getImageData(0, 0, src.width, src.height).data, cols = src.grid ? src.grid[0].length : src.width, rows = src.grid ? src.grid.length : src.height, sc = src.width / cols;
    let y0 = rows; for (let y = 0; y < rows && y0 === rows; y++) for (let x = 0; x < cols; x++) if (d[((y * sc | 0) * src.width + (x * sc | 0)) * 4 + 3] > 40) { y0 = y; break; }
    let xs = 0, n = 0; for (let y = y0; y < y0 + 30 && y < rows; y++) for (let x = 0; x < cols; x++) if (d[((y * sc | 0) * src.width + (x * sc | 0)) * 4 + 3] > 40) { xs += x; n++; } const cx = n ? Math.round(xs / n) : cols / 2;
    const im = g.getImageData(0, 0, w, h), D = im.data; for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) { const sx = cx - w / 2 + x, sy = y0 - 3 + y; if (sx < 0 || sy < 0 || sx >= cols || sy >= rows) continue; const q = ((sy * sc | 0) * src.width + (sx * sc | 0)) * 4; if (d[q + 3] < 40) continue;
      const r = d[q], gg = d[q + 1], b = d[q + 2], eter = UTI_ETER_CR.some(c => c[0] === r && c[1] === gg && c[2] === b); if (eter) continue; const L = clamp((.3 * r + .59 * gg + .11 * b) / 255 * 1.25 - .12) * 200 + 10 + (y % 4 === 0 ? -14 : 0), p = (y * w + x) * 4; D[p] = D[p + 1] = D[p + 2] = L; }
    g.putImageData(im, 0, 0); }
  return (UTI_CR.foto = c); }
/* EL CARTEL DEL EMPLEADO DEL MES, encima del de la oficina (el de «Sin sustos» dice «próximamente»; está en x −520, a 190 cm, en la pared de
   las ventanas, z 999): marco dorado, EMPLEADO DEL MES, la foto del SKI gris (gris, con los agujeros del éter en blanco) y una estrella.
   Dentro de `pon` de oficinaCR. o.k (0…1: la foto que se pone: se desliza en el marco; 1 puesta) · o.estrella (true). */
function utiEmpleadoMesCR(put_, t, o = {}) { const x = -520, y = 190, z = 998.5, k = clamp(o.k ?? 1);
  put_(z, () => { if (z - CAM.z < 40) return; const a = utiQCR(x - 46, y + 34, z), b = utiQCR(x + 46, y - 34, z), s = PS(z);
    ctx.fillStyle = 'rgb(176,140,60)'; ctx.fillRect(a[0] - 4 * s, a[1] - 4 * s, b[0] - a[0] + 8 * s, b[1] - a[1] + 8 * s); ctx.fillStyle = 'rgb(236,234,226)'; ctx.fillRect(a[0], a[1], b[0] - a[0], b[1] - a[1]);
    ctx.fillStyle = 'rgb(80,78,74)'; ctx.font = `${Math.max(3, 9 * s)}px "Bebas Neue", sans-serif`; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText('EMPLEADO DEL MES', (a[0] + b[0]) / 2, a[1] + 8 * s);
    if (k > 0) { const F = utiFotoGrisCR(), fw = 40 * s, fh = fw * F.height / F.width, fx = (a[0] + b[0]) / 2 - fw / 2, fy = a[1] + 15 * s + (1 - sm(k)) * 30 * s; ctx.save(); ctx.beginPath(); ctx.rect(a[0], a[1] + 13 * s, b[0] - a[0], b[1] - a[1] - 13 * s); ctx.clip(); ctx.imageSmoothingEnabled = false; ctx.fillStyle = 'rgb(250,250,246)'; ctx.fillRect(fx - 1.5 * s, fy - 1.5 * s, fw + 3 * s, fh + 3 * s); ctx.drawImage(F, fx, fy, fw, fh); ctx.restore(); }
    if (o.estrella !== false && k >= 1) { ctx.fillStyle = 'rgb(250,200,60)'; const st = utiQCR(x + 34, y + 16, z); ctx.beginPath(); for (let i = 0; i < 10; i++) { const r = (i % 2 ? 4 : 9) * s, an = i / 10 * TAU - PI / 2; ctx.lineTo(st[0] + Math.cos(an) * r, st[1] + Math.sin(an) * r); } ctx.closePath(); ctx.fill(); } }); }
/* EL INSERTO DEL EMPLEADO DEL MES (pantalla): el cartel de cerca, legible: EMPLEADO DEL MES, la foto del SKI gris con sus agujeros y la placa
   (BECARIO · PLANTA 30 / Rendimiento: bajo · Quejas: ninguna). o.k (0…1: la estrella que se pega) · o.x, o.y · o.w (560 a 1000 de alto) · o.rot · o.a */
function utiEmpleadoInsertoCR(t, o = {}) { const a = o.a ?? 1, k = H / 1000, w = (o.w ?? 560) * k, h = w * .82, x = (o.x ?? .5) * W, y = (o.y ?? .5) * H; if (a <= .01) return;
  ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = a; ctx.translate(x, y); ctx.rotate(o.rot ?? .02);
  ctx.fillStyle = 'rgba(10,10,20,.35)'; ctx.fillRect(-w / 2 + w * .02, -h / 2 + w * .03, w, h); ctx.fillStyle = 'rgb(176,140,60)'; ctx.fillRect(-w / 2, -h / 2, w, h); ctx.fillStyle = 'rgba(255,240,190,.35)'; ctx.fillRect(-w / 2, -h / 2, w, h * .02);
  const i = w * .05; ctx.drawImage(utiPapelCR('empPapel', 400, 330, [238, 236, 228], 33), -w / 2 + i, -h / 2 + i, w - 2 * i, h - 2 * i);
  ctx.fillStyle = 'rgb(70,68,64)'; ctx.font = `${w * .11}px "Bebas Neue", sans-serif`; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText('EMPLEADO DEL MES', 0, -h / 2 + i + w * .08);
  const F = utiFotoGrisCR(), fw = w * .44, fh = fw * F.height / F.width, fy = -h / 2 + i + w * .15; ctx.fillStyle = 'rgb(252,252,248)'; ctx.fillRect(-fw / 2 - w * .015, fy - w * .015, fw + w * .03, fh + w * .03); ctx.imageSmoothingEnabled = false; ctx.drawImage(F, -fw / 2, fy, fw, fh); ctx.imageSmoothingEnabled = true;
  ctx.fillStyle = 'rgb(70,68,64)'; ctx.font = `700 ${w * .045}px "Space Mono", monospace`; ctx.fillText('BECARIO · PLANTA 30', 0, fy + fh + w * .06); ctx.font = `${w * .042}px "Space Mono", monospace`; ctx.fillStyle = 'rgb(96,94,90)'; ctx.fillText('Rendimiento: bajo · Quejas: ninguna', 0, fy + fh + w * .12, w * .86);
  const st = clamp(o.k ?? 1); if (st > 0) { const sc = lerp(1.8, 1, st * st); ctx.save(); ctx.translate(w * .33, -h * .1); ctx.rotate(.2); ctx.scale(sc, sc); ctx.globalAlpha = a * clamp(st * 2.5); ctx.fillStyle = 'rgb(250,200,60)'; ctx.beginPath(); for (let q = 0; q < 10; q++) { const r = (q % 2 ? .045 : .1) * w, an = q / 10 * TAU - PI / 2; ctx.lineTo(Math.cos(an) * r, Math.sin(an) * r); } ctx.closePath(); ctx.fill(); ctx.restore(); }
  ctx.restore(); T0(); }

/* =====================================================================
   COSAS SUELTAS: el nenúfar, el clavel (mordido), el charco del taburete, la torrija en la mano
   ===================================================================== */
/* EL NENÚFAR (de píxeles, con la celda de SKI: 11 × 6 px = 29 cm, con su flor rosa). (x, y, z): el centro de la hoja por debajo (donde se
   apoya: en la cabeza de SKI, la coronilla de la capucha: R.cara de skiSK + 22 cm de alto, z − 1). Dentro de `pon` (en el estanque, que va en color).
   o.cabeza (true: ladeado sobre la cabeza, gotea por el borde) · o.a · o.agua (true: flotando, plano, con ondas) · o.cae (t0: se le cae de la cabeza:
   resbala, gira y baja hasta o.suelo (0) en .55 s; después, en el suelo) · o.flor (true) · o.dir · o.rot · o.k · o.zs. */
const UTI_NENUFAR_CR = ['.....p.....', '....pYp....', '..gGGGGGg..', '.gGLLGGGGg.', 'gGGGGGG.GGg', '.ddddd.ddd.'];
function utiNenufarCR(put_, t, x, y, z, o = {}) { if (typeof put_ === 'number') { const q = y || {}; return utiNenufarCR(utiYaCR, utiTCR(), put_, t, x, { dir: q.flip ? -1 : 1, ...q }); }   /* KC1: utiNenufarCR(x, y, z, { rot, flip, a }), ya dentro de su put_ */
  const cae = o.cae != null ? clamp((t - o.cae) / .55) : 0, dir = o.dir ?? 1;
  const Y = cae > 0 ? lerp(y, o.suelo ?? 0, cae * cae) + 26 * Math.sin(PI * cae) : y, X = x + dir * 24 * cae, rot = (o.rot ?? (o.cabeza ? -.18 * dir : 0)) + dir * cae * 2.2 * (1 - cae * .6);
  put_(o.zs ?? z - 1.2, () => { const G = o.flor === false ? UTI_NENUFAR_CR.slice(2) : UTI_NENUFAR_CR, c = utiLienzoCR('nenufar|' + G.length, G, { G: [86, 150, 70], g: [52, 104, 50], L: [150, 200, 110], d: [36, 74, 40], p: [246, 176, 204], Y: [250, 222, 96] }), k = o.k ?? 1;
    if (o.agua) { const p = utiQCR(X, Y, z), s = PS(z); ctx.strokeStyle = 'rgba(230,240,240,.4)'; ctx.lineWidth = Math.max(.6 / U, .6 * s); for (let i = 0; i < 2; i++) { const u = ((t * .5 + i * .5) % 1); ctx.globalAlpha = 1 - u; ctx.beginPath(); ctx.ellipse(p[0], p[1], (16 + u * 26) * s, (4 + u * 6) * s, 0, 0, TAU); ctx.stroke(); } ctx.globalAlpha = 1; }
    const cell = utiPixCR(c, X, Y + c.height * 2.6 * k / 2 - 2.6 * k, z, { k, rot, sy: o.agua ? .6 : 1, sx: dir, a: o.a });
    if (o.cabeza && !cae) { const per = .9, u = (t / per) % 1, p = utiQCR(X + dir * 13 * k, Y - 1 - u * 40, z); ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.fillStyle = 'rgba(190,226,240,.85)'; const cc = Math.max(1, cell || 1); ctx.fillRect(Math.round(toPx(p)[0]), Math.round(toPx(p)[1]), cc, cc * 2); ctx.restore(); T0(); } }); }
/* EL CLAVEL (rojo, al estilo de Almagre: el del puesto de Carmen) con la flor en (x, altura y, z) y el tallo hacia abajo. Dentro de `pon`.
   o.mordido (0…1: le falta media flor: un bocado de cabra, con el canto deshilachado) · o.muerde (t0: el bocado: pétalos que caen 1 s) ·
   o.tallo (28 cm; 0: solo la flor) · o.tumbado (true: tumbado en la barra o en el suelo, el tallo hacia la izquierda; dir para el otro lado) ·
   o.rot · o.k (1: flor de 4 cm de radio) · o.zs. */
function utiClavelCR(put_, t, x, y, z, o = {}) { put_(o.zs ?? z - .9, () => { if (z - CAM.z < 12) return; const k = o.k ?? 1, s = PS(z) * k, p = utiQCR(x, y, z), tl = (o.tallo ?? 28) * s, rot = (o.rot ?? 0) + (o.tumbado ? -(o.dir ?? 1) * PI / 2 : 0), R = 4 * s, m = clamp(o.mordido ?? 0);
    ctx.save(); ctx.translate(p[0], p[1]); ctx.rotate(rot);
    if (tl > 0) { ctx.strokeStyle = 'rgb(70,130,60)'; ctx.lineWidth = Math.max(.6 / U, .8 * s); ctx.beginPath(); ctx.moveTo(0, R * .6); ctx.quadraticCurveTo(R * .4, tl * .5, 0, tl); ctx.stroke(); ctx.fillStyle = 'rgb(84,146,70)'; ctx.beginPath(); ctx.ellipse(R * .6, tl * .45, 2.6 * s, .8 * s, .7, 0, TAU); ctx.fill(); ctx.fillStyle = 'rgb(90,150,74)'; ctx.beginPath(); ctx.moveTo(-R * .5, R * .5); ctx.lineTo(0, R * 1.3); ctx.lineTo(R * .5, R * .5); ctx.fill(); }
    if (m > 0) { const P = new Path2D(); P.rect(-R * 3, -R * 3, R * 6, R * 6); P.moveTo(R * 1.6, -R * .3); P.arc(R * 1.15, -R * .5, R * (.5 + .9 * m), 0, TAU); for (let i = 0; i < 4; i++) { const an = PI * .6 + i * .45; P.moveTo(R * 1.15 + Math.cos(an) * R * (.5 + .9 * m) + R * .25, -R * .5 + Math.sin(an) * R * (.5 + .9 * m)); P.arc(R * 1.15 + Math.cos(an) * R * (.5 + .9 * m), -R * .5 + Math.sin(an) * R * (.5 + .9 * m), R * .25, 0, TAU); } ctx.clip(P, 'evenodd'); }
    ctx.fillStyle = 'rgb(176,24,44)'; ctx.beginPath(); for (let i = 0; i < 9; i++) { const an = i / 9 * TAU + .3; ctx.moveTo(Math.cos(an) * R * .56 + R * .5, Math.sin(an) * R * .56); ctx.arc(Math.cos(an) * R * .56, Math.sin(an) * R * .56, R * .5, 0, TAU); } ctx.fill();
    ctx.fillStyle = 'rgb(222,44,64)'; ctx.beginPath(); for (let i = 0; i < 6; i++) { const an = i / 6 * TAU + 1; ctx.moveTo(Math.cos(an) * R * .3 + R * .3, Math.sin(an) * R * .3 - R * .1); ctx.arc(Math.cos(an) * R * .3, Math.sin(an) * R * .3 - R * .1, R * .3, 0, TAU); } ctx.fill();
    ctx.fillStyle = 'rgba(255,140,150,.5)'; ctx.beginPath(); ctx.arc(-R * .25, -R * .35, R * .2, 0, TAU); ctx.fill(); ctx.restore();
    if (o.muerde != null) { const e = t - o.muerde; if (e >= 0 && e < 1) for (let i = 0; i < 7; i++) { const q = utiQCR(x + (hsh(i, 2) - .4) * 10 * k + e * 6, y - e * e * 60 - hsh(i, 3) * 4, z - 1), r = (1 + hsh(i, 4)) * s; ctx.fillStyle = `rgba(210,36,56,${1 - e})`; ctx.beginPath(); ctx.ellipse(q[0], q[1], r, r * .6, e * 6 + i, 0, TAU); ctx.fill(); } } }); }
/* EL CHARCO (lo que queda de SKI en el taburete, SKDIE): agua sobre una superficie a la altura y (62: el asiento de un taburete del bar),
   centrado en (x, z). Dentro de `pon` (el bar es gris: el agua va bien en gris). o.r (15 cm: el asiento es de 18) · o.gotea (true: cae una gota
   por el canto cada .8 s, hasta el suelo, con su anillo) · o.suelo (true: un charquito en el suelo, debajo) · o.zs. */
function utiCharcoCR(put_, t, x, y, z, o = {}) { const r = o.r ?? 15;
  put_(o.zs ?? z - .5, () => { if (z - CAM.z < 15) return; const s = PS(z), pts = Array.from({ length: 18 }, (_, i) => { const an = i / 18 * TAU, wob = 1 + .14 * Math.sin(an * 3 + 1) + .07 * Math.sin(an * 5); return [x + Math.cos(an) * r * wob, y + .3, z + Math.sin(an) * r * .55 * wob]; }), P = utiPolyCR(pts); if (!P) return;
    ctx.fillStyle = 'rgba(64,72,88,.62)'; ctx.fill(P); ctx.strokeStyle = 'rgba(236,242,250,.75)'; ctx.lineWidth = Math.max(.7 / U, .7 * s); ctx.stroke(P);
    const h = utiQCR(x - r * .3, y + .3, z - r * .15); ctx.fillStyle = 'rgba(255,255,255,.75)'; ctx.beginPath(); ctx.ellipse(h[0], h[1], r * .35 * s, r * .07 * s, -.1, 0, TAU); ctx.fill(); ctx.beginPath(); ctx.ellipse(h[0] + r * .5 * s, h[1] + r * .1 * s, r * .1 * s, r * .03 * s, 0, 0, TAU); ctx.fill();
    if (o.suelo !== false && y > 5) { const Q = utiPolyCR(Array.from({ length: 14 }, (_, i) => { const an = i / 14 * TAU; return [x + r * .2 + Math.cos(an) * r * .9, .3, z - 4 + Math.sin(an) * r * .45]; })); if (Q) { ctx.fillStyle = 'rgba(150,160,176,.45)'; ctx.fill(Q); } }
    if (o.gotea !== false && y > 5) { const per = .8, u = (t % per) / per, fall = Math.sqrt(y / 490), tc = u * per, xd = x + r * .9; if (tc < fall) { const yy = y - 490 * tc * tc, p = utiQCR(xd, yy, z - 2); ctx.fillStyle = 'rgba(200,214,230,.9)'; ctx.beginPath(); ctx.ellipse(p[0], p[1], .9 * s, 1.5 * s, 0, 0, TAU); ctx.fill(); }
      else { const e = (tc - fall) / (per - fall), p = utiQCR(xd, .3, z - 2); ctx.strokeStyle = `rgba(220,230,240,${.6 * (1 - e)})`; ctx.beginPath(); ctx.ellipse(p[0], p[1], (2 + e * 8) * s, (.6 + e * 2.4) * s, 0, 0, TAU); ctx.stroke(); } } }); }
/* LA TORRIJA EN LA MANO DE SKI: la de «Sin tiempo para marchitarse» (torrijaCR) con su centro en (x, altura y, z): pásale R.mano de skiSK.
   o.mordida (0: entera · 1: un mordisco · 2: casi nada) · o.k (2.4: a la escala de SKI; la de Almagre, 9,8 cm, es 1) · o.vapor · o.rot · o.flip ·
   o.zs (de serie, justo delante de SKI). */
function utiTorrijaCR(put_, t, x, y, z, o = {}) { put_(o.zs ?? z - .9, () => { if (z - CAM.z < 12) return; const k = o.k ?? 2.4; torrijaCR(x, y - 2.8 * k, z, { mordida: o.mordida ?? 0, k, vapor: o.vapor, rot: o.rot, flip: o.flip }); }); }

/* =====================================================================
   LA TARJETA FINAL (SKFIN): la piedra tallada de la serie (la de sceneFinSK del capítulo 4, portada aquí con mis nombres), con ÉTER: NO CONSTA
   y No se anota., y encima, torcido, el sello de tinta COMPULSADO que cae.
   utiTarjetaCR(t, o): pinta la pantalla entera. o.piedra (t0: la losa; de serie SKFIN.piedra) · o.sello (t0: el golpe del sello; de serie
   SKFIN.sello) · o.talla (0…1: la luz que llena la talla; de serie, en los 0,8 s después de la piedra) · o.a (1: para fundir a los créditos) ·
   o.fundido (true: la losa entra desde negro). Devuelve { sello: [x, y] (px, el centro del sello), golpe: t0 del sello }.
   ===================================================================== */
function utiRunaCR(sd) { const L = [[[.5, 0], [.5, 1.6]]], r = hsh(sd, 1);
  if (r < .25) L.push([[.5, .2], [1, .6]], [[.5, .7], [1, 1.1]]); else if (r < .5) L.push([[.5, .3], [0, .8]], [[.5, .3], [1, .8]]); else if (r < .75) L.push([[0, .2], [1, 1.2]], [[1, .2], [0, 1.2]]); else L.push([[.5, .1], [1, .5]], [[1, .5], [.5, .9]], [[.5, .9], [1, 1.5]]);
  return L; }
function utiLosaCR() { if (UTI_CR.losa) return UTI_CR.losa; const w = 320, h = 180;
  const c = decPixSK(w, h, (x, y) => { const n = FBM(x * .04, y * .06, 4), m = FBM(x * .12 + 9, y * .12, 2), v = clamp(.45 + n * .5 + m * .15 - Math.pow(Math.abs(x - w / 2) / (w / 2), 4) * .3);
    const R = [[18, 20, 28], [30, 34, 46], [46, 52, 66], [66, 74, 90], [92, 100, 116]]; return R[Math.min(4, Math.floor(v * 5))]; });
  const g = c.getContext('2d'); g.strokeStyle = 'rgba(8,8,14,.8)'; g.lineWidth = 1; for (let i = 0; i < 9; i++) { let x = hsh(i, 11) * w, y = hsh(i, 12) * h; g.beginPath(); g.moveTo(x, y); for (let k = 0; k < 5; k++) { x += (hsh(i, k + 13) - .5) * 30; y += (hsh(i, k + 19) - .5) * 20; g.lineTo(x | 0, y | 0); } g.stroke(); }
  g.fillStyle = 'rgba(8,8,14,.7)'; g.fillRect(10, 10, w - 20, 2); g.fillRect(10, h - 12, w - 20, 2); g.fillRect(10, 10, 2, h - 20); g.fillRect(w - 12, 10, 2, h - 20);
  g.fillStyle = 'rgba(140,150,170,.35)'; g.fillRect(10, 12, w - 20, 1); g.fillRect(12, 10, 1, h - 20);
  return (UTI_CR.losa = c); }
function utiTalladoCR(txt, cx, cy, size, k, a = 1, pul = 1) { ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = a; ctx.font = `700 ${size}px "Cinzel", serif`; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.fillStyle = 'rgba(150,160,180,.35)'; ctx.fillText(txt, cx, cy + size * .05); ctx.fillStyle = 'rgb(10,10,16)'; ctx.fillText(txt, cx, cy);
  if (k > 0) { const w = ctx.measureText(txt).width, x0 = cx - w / 2; ctx.save(); ctx.beginPath(); ctx.rect(x0 - 4, cy - size, (w + 8) * k, size * 2); ctx.clip();
    ctx.shadowColor = `rgba(255,150,50,${.9 * pul})`; ctx.shadowBlur = size * .4; ctx.fillStyle = 'rgb(255,186,84)'; ctx.fillText(txt, cx, cy); ctx.shadowBlur = 0; ctx.fillStyle = 'rgba(255,240,200,.6)'; ctx.fillText(txt, cx, cy - size * .03); ctx.restore(); }
  ctx.restore(); T0(); }
/* el sello COMPULSADO (rectangular, doble recuadro, letras gordas y calvas de tinta): 900 × 300 px, horneado */
function utiCompulsadoCR() { if (UTI_CR.compulsado) return UTI_CR.compulsado; const w = 900, h = 300, c = mk(w, h), g = c.getContext('2d'), col = [178, 34, 44], r = mulberry32(1962);
  g.strokeStyle = cssc(col, .92); g.fillStyle = cssc(col, .94); g.lineWidth = 20; g.beginPath(); g.roundRect(14, 14, w - 28, h - 28, 26); g.stroke(); g.lineWidth = 6; g.beginPath(); g.roundRect(46, 46, w - 92, h - 92, 12); g.stroke();
  g.textAlign = 'center'; g.textBaseline = 'middle'; g.font = '190px "Bebas Neue", sans-serif'; g.fillText('COMPULSADO', w / 2, h / 2 + 10, w - 140);
  g.globalCompositeOperation = 'destination-out'; for (let i = 0; i < 520; i++) { g.globalAlpha = .2 + r() * .6; g.beginPath(); g.arc(r() * w, r() * h, .8 + r() * r() * 11, 0, TAU); g.fill(); } for (let i = 0; i < 9; i++) { g.globalAlpha = .25; g.fillRect(0, r() * h, w, 2 + r() * 4); }
  return (UTI_CR.compulsado = c); }
function utiTarjetaCR(t, o = {}) { const S = typeof SKFIN !== 'undefined' ? SKFIN : {}, p0 = o.piedra ?? utiMarcaCR(S, 'piedra', 0), s0 = o.sello ?? utiMarcaCR(S, 'sello', p0 + .8), A = o.a ?? 1, L = utiLosaCR();
  const e = t - s0, golpe = e >= 0 ? Math.exp(-e * 9) * Math.sin(e * 60) * (e < .5 ? 1 : 0) : 0, R = { sello: [W * .64, H * .65], golpe: s0 };
  fill('#000'); if (A <= .01) return R;
  ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = A; ctx.imageSmoothingEnabled = false; const z = lerp(1.04, 1, sm(utiSegCR(t, p0, p0 + 4))); ctx.translate(golpe * H * .006, golpe * H * .01); ctx.drawImage(L, W / 2 - W * z / 2, H / 2 - H * z / 2, W * z, H * z);
  const talla = o.talla != null ? clamp(o.talla) : sm(utiSegCR(t, p0, p0 + .75)), n = 22;
  for (let i = 0; i < n; i++) { const kk = clamp(talla * n * 1.2 - i), side = i < n / 2, j = side ? i : i - n / 2, x = W * (.1 + .8 * (j + .5) / (n / 2)), y = side ? H * .1 : H * .66, Rr = utiRunaCR(410 + i), s = H * .03;
    ctx.lineWidth = Math.max(2, H / 240); ctx.strokeStyle = kk > 0 ? `rgba(255,${160 + 70 * kk},70,${.3 + .7 * kk})` : 'rgba(6,6,12,.8)'; ctx.beginPath(); for (const [p, q] of Rr) { ctx.moveTo(x - s / 2 + p[0] * s, y - s * .8 + p[1] * s); ctx.lineTo(x - s / 2 + q[0] * s, y - s * .8 + q[1] * s); } ctx.stroke(); }
  ctx.restore(); T0();
  const pul = .85 + .15 * Math.sin(t * 3), gx = golpe * H * .006, gy = golpe * H * .01;
  utiTalladoCR('ÉTER: NO CONSTA', W / 2 + gx, H * .31 + gy, H * .11, talla, A, pul);
  utiTalladoCR('No se anota.', W / 2 + gx, H * .49 + gy, H * .08, sm(utiSegCR(t, p0 + .35, p0 + 1.0)), A, pul);
  lightsBegin(); T0(); LGF(0, -H * .08 / U, H * .9 / U, '255,160,60', .22 * talla * A); lightsComp(1);
  /* EL SELLO: cae de grande a su tamaño en .12 s, torcido, y se queda; unas motas de tinta saltan al golpe */
  if (e >= -.12) { const q = clamp((e + .12) / .12), sc = lerp(2.4, 1, q * q), C = utiCompulsadoCR(), sw = W * .46, sh = sw * C.height / C.width; ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = A * clamp(q * 3) * .92;
    ctx.translate(R.sello[0], R.sello[1]); ctx.rotate(-.16); ctx.scale(sc, sc); ctx.globalCompositeOperation = 'source-over'; ctx.drawImage(C, -sw / 2, -sh / 2, sw, sh); ctx.restore();
    if (e > 0 && e < .4) { ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.fillStyle = `rgba(178,34,44,${A * (1 - e / .4)})`; for (let i = 0; i < 14; i++) { const an = hsh(i, 5) * TAU, d = W * (.22 + hsh(i, 6) * .05) + e * W * .1; ctx.beginPath(); ctx.arc(R.sello[0] + Math.cos(an) * d, R.sello[1] + Math.sin(an) * d * .4, H * (.003 + hsh(i, 7) * .005), 0, TAU); ctx.fill(); } ctx.restore(); T0(); } }
  postFx(t, { tone: [236, 232, 240], vig: .8 }); if (typeof POS !== 'undefined') POS.grimr = H * .2;
  if (o.fundido !== false) fadeTo('#000', 1 - utiSegCR(t, p0 - .4, p0 + .2));
  return R; }

/* =====================================================================
   PARA EL SONIDO: los instantes que fija la imagen (con las marcas de dialogos.py; si un DC pasa otros, que se los diga al músico)
   ===================================================================== */
function utiTiemposCR() { const r = x => x == null ? null : +x.toFixed(2), P = {}; for (const n of ['dingdong', 'espada', 'nomina', 'busca', 'tarea', 'planta', 'llueve']) { let t = 90; for (; t < 130; t += .02) if (utiAnuncioPanelCR(t).n === n) break; P[n] = r(t); }
  const S = typeof SKRET !== 'undefined' ? SKRET : {}, F = typeof SKFIN !== 'undefined' ? SKFIN : {};
  return { SKNOV: { paneles: P }, SKRET: { tapa: { cruje: r(S.cruje), suelta: r(S.suelta), golpe: r(S.tapa) } }, SKFIN: { piedra: r(F.piedra), sello: r(F.sello) } }; }

/* lo caro, en la carga (el resto es perezoso y barato) */
LOAD_SK.push(['Tallando la piedra y entintando los sellos del especial…', () => { utiLosaCR(); utiCompulsadoCR(); utiSelloCumplidoCR(); utiManoLienzoCR(); utiValeCaraCR('anverso'); utiValeCaraCR('reverso'); }]);
