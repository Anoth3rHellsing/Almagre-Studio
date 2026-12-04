/* =====================================================================
   LAS DESVENTURAS DE SKI · LOS DECORADOS (agente E)
   Mundos 2.5D del motor Escenarios pintados como pixel art: cada superficie es un lienzo de píxeles pintado UNA vez en la carga
   (LOAD_SERIE_SK), puesto en un plano 3D y dibujado sin suavizado (de cerca) para que el mundo comparta la retícula de los
   personajes (SKI: 2,6 cm por píxel). La luz es de cine: aditiva (LGT/LGF), con charcos, sombras que se mueven y niebla.
   Paleta de Hvítmark: azul luna, gris ceniza, nieve, el ámbar de fuegos y refinerías y el negro morado del éter.

   EL CONTRATO DE TODOS LOS DECORADOS CON put_ (trincheraSK, tierraNadieSK, ruinasSK, lomaSK, almacenSK):
     camSet(...)                                  ← la escena pone la cámara (cEnc) ANTES
     const D = trincheraSK(put, t, o);            ← pinta el fondo y mete sus piezas en la lista put_
     skiSK(put, t, x, z, {...luz: D.luz(x, -80, z)});   ← la escena mete a los personajes
     flush(); D.fin();                            ← fin(): luces (LGT/LGF), velos, postFx
   o, en una sola llamada:  trincheraSK(put, t, { ...o, items: (put_, t, D) => {...} })  (hace flush y fin ella sola).
   Todos devuelven D = { fin(), luz(x, y, z) → {k (0…1), col:[r,g,b]}, luzSK(x, y, z) → {col, a, modo: 'screen'} | undefined (el formato de
   o.luz de skiSK y monstruoSK: a = min(.6, k · .55)), ...sus sitios }.
   Opciones comunes: o.nieve (0…1, la nieve que cae; por defecto la de cada sitio), o.actores [[x, z, alto], …] (proyectan
   sombra con la bengala o el sol), o.post (false: sin postFx), o.tono ([r,g,b] del postFx), o.temblor (false: sin temblor).
   Sin estado: todo es función de t. Sin ctx.filter en los cuadros (los desenfoques se hornean en la carga).

   SITIOS (y: hacia abajo, suelo = 0; 1 unidad = 1 cm; los personajes miden ~140):
   · TRINCHERA_SK  suelo y 0 de z 150 a 640; la pared del parapeto en z 640 (sube a y −150) con sacos hasta −195 y la banqueta
                   (escalón) en z 600–640 a y −35. Gente en z 380–560 (x de −3000 a 3000). La escalera en x −260. Faroles en
                   x −900, 120, 1100 y 2400; el brasero en (−1400, 470). Fuera: la nieve a y −150 (solo se ve con CAM.y < −160).
   · NADIE_SK      campo abierto: suelo y 0, x ±6000, z hasta 16000. Alambradas en z 1300, 2600 y 4200; el cañón volcado en
                   o.canon (por defecto (300, 900)); Pim, atrapado, en (canon.x + 34, canon.z + 10). El puesto en (900, 5200).
   · RUINAS_SK     la cueva: suelo y 0, x ±1600, z de −300 a 4200. Columnas en x ±560, z 900…3900 cada 600. El pedestal en
                   (0, 3000), su borde delantero en z 2900 (SKI, para ponerse la máscara, en (0, 2860)); la máscara en y −112.
                   SKI cae en (−420, 780). Huecos en los nichos de las paredes (x ±1560).
   · LOMA_SK       la cima: suelo y 0, x ±2500, z 100…1100; el borde (la caída) en z 1100. SKI en (0, 620). Abajo, la guerra.
   · ALMACEN_SK    pasillo infinito hacia +z: suelo de tablas y 0, x ±200 (estanterías en x ±200…±270, baldas cada 90 desde
                   y −20 hasta −560). Gente en x −120…120, cualquier z ≥ 0. El reloj en (−186, −235, 700). Lámparas en x 0 cada 540.
   Encuadres buenos: DEC_ENC_SK[sitio][nombre] = argumentos de cEnc (camSet(cEnc(...DEC_ENC_SK.trinchera.general))).
   Prueba sin escenas: window.__prueba = t => decPruebaSK('trinchera', t, { bengala: 1 }).
   ===================================================================== */
/* LOAD_SERIE_SK lo declara 10_reparto.js (K: es el primer módulo numerado de la serie); aquí solo se le añade lo de los decorados */
const DEC_SK = {};                                    /* lo pintado en la carga */
const decSegSK = (t, a, b) => clamp((t - a) / Math.max(1e-6, b - a));
/* ---------- pintar en píxeles: tramado ordenado (Bayer 4×4) entre los colores de una rampa ---------- */
const DEC_BAYER_SK = [0, 8, 2, 10, 12, 4, 14, 6, 3, 11, 1, 9, 15, 7, 13, 5].map(v => (v + .5) / 16);
const decDitSK = (x, y) => DEC_BAYER_SK[(y & 3) * 4 + (x & 3)];
function decRampaSK(R, v, x, y) { v = clamp(v) * (R.length - 1); const i = Math.floor(v), f = v - i; return R[Math.min(R.length - 1, f > decDitSK(x, y) ? i + 1 : i)]; }
/* un lienzo w × h píxeles: fn(x, y) → [r,g,b(,a)] o null (transparente) */
function decPixSK(w, h, fn) { w = Math.max(1, Math.round(w)); h = Math.max(1, Math.round(h)); const c = mk(w, h), g = c.getContext('2d'), im = g.createImageData(w, h), d = im.data;
  for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) { const v = fn(x, y); if (!v) continue; const k = (y * w + x) * 4; d[k] = v[0]; d[k + 1] = v[1]; d[k + 2] = v[2]; d[k + 3] = v[3] ?? 255; }
  g.putImageData(im, 0, 0); return c; }
/* el lienzo como textura del motor (cm por píxel) y como sprite de pie (bill: base en y 0) */
const decTexSK = (c, cmpx) => ({ c, g: c.getContext('2d'), w: c.width * cmpx, h: c.height * cmpx, d: 1 / cmpx });
const decSprSK = (c, cmpx, ax = .5) => ({ c, g: c.getContext('2d'), box: [-c.width * cmpx * ax, -c.height * cmpx, c.width * cmpx * (1 - ax), 0], d: 1 / cmpx });
/* dibujar sin suavizado (de cerca, para que el píxel se vea) */
function decNitSK(f, on = true) { ctx.save(); ctx.imageSmoothingEnabled = !on; f(); ctx.restore(); }
/* un sprite de pie, nítido */
function decBillSK(S, x, y, z, o = {}) { if (z - CAM.z < 12) return; ctx.save(); ctx.imageSmoothingEnabled = false; bill(S, x, y, z, o); ctx.restore(); }
/* un polígono 3D relleno */
function decPolySK(pts, col) { const P = poly3(pts); if (P) { ctx.fillStyle = col; ctx.fill(P); } return P; }
/* el horizonte en px de pantalla y un punto del mundo en px */
const decHorSK = () => CAM.ty * U + H / 2 + SHY;
const decPxSK = (x, y, z) => toPx(PJ(x, y, z));
/* pintar con el contexto de un lienzo y la semilla */
function decLienzoSK(w, h, f) { const c = mk(w, h), g = c.getContext('2d'); f(g, w, h); return c; }
/* el desenfoque se hace UNA vez (carga) */
function decBorrosoSK(c, px) { const o = mk(c.width + px * 4, c.height + px * 4), g = o.getContext('2d'); g.filter = `blur(${px}px)`; g.drawImage(c, px * 2, px * 2); g.filter = 'none'; return o; }

/* =====================================================================
   PALETA DE HVÍTMARK
   ===================================================================== */
const PAL_SK = {
  noche: [[6, 8, 18], [10, 14, 30], [16, 22, 44], [24, 32, 62], [36, 48, 84], [52, 66, 108]],
  alba: [[38, 40, 84], [64, 58, 108], [118, 82, 126], [190, 112, 122], [236, 150, 118], [255, 198, 140]],
  nieve: [[26, 34, 62], [44, 56, 92], [70, 86, 128], [104, 124, 168], [150, 170, 212], [196, 212, 240]],
  nieveAlba: [[50, 50, 88], [78, 78, 120], [118, 116, 156], [164, 156, 186], [214, 196, 206], [246, 230, 222]],
  barro: [[18, 16, 22], [30, 26, 32], [44, 38, 44], [60, 52, 58]],
  madera: [[22, 18, 22], [36, 30, 34], [52, 44, 48], [72, 62, 64], [96, 84, 84]],
  saco: [[30, 30, 40], [46, 46, 58], [64, 64, 78], [86, 88, 104], [112, 116, 136]],
  piedra: [[10, 14, 24], [18, 26, 42], [30, 42, 64], [46, 62, 90], [66, 88, 122], [92, 120, 160]],
  hielo: [[8, 20, 40], [14, 40, 72], [26, 70, 112], [50, 112, 160], [96, 170, 210], [170, 226, 246]],
  ambar: [[96, 34, 10], [168, 70, 18], [226, 120, 36], [255, 176, 70], [255, 226, 150], [255, 250, 226]],
  eter: [[6, 2, 10], [14, 6, 22], [28, 12, 44], [62, 30, 96], [120, 70, 186], [196, 150, 255]],
  tabla: [[30, 20, 16], [48, 32, 24], [70, 48, 34], [96, 68, 46], [128, 94, 62]],
};
const AMBAR_SK = [255, 170, 70], LUNA_SK = [150, 176, 230], BLANCO_SK = [236, 242, 255];

/* =====================================================================
   EL CIELO (noche o alba): degradado tramado, estrellas, luna en píxeles y nubes que pasan
   ===================================================================== */
function decCielosPaintSK() {
  if (DEC_SK.cielo) return; const r = mulberry32(2101);
  const pinta = (R, top, hr, w = 480, h = 300) => decPixSK(w, h, (x, y) => { const u = y / (h * hr); return decRampaSK(R, top + (1 - top) * Math.pow(clamp(u), 1.6) + (N2(x * .05, y * .08) * .04), x, y); });
  const noche = pinta(PAL_SK.noche, 0, .8), alba = pinta(PAL_SK.alba, 0, .8);
  /* estrellas fijas, más en lo alto */
  const gn = noche.getContext('2d'); for (let i = 0; i < 420; i++) { const x = r() * 480 | 0, y = Math.pow(r(), 1.6) * 225 | 0, b = r(); gn.fillStyle = cssc(b > .93 ? [255, 236, 200] : [190, 206, 255], .35 + b * .55); gn.fillRect(x, y, 1, 1); }
  const ga = alba.getContext('2d'); for (let i = 0; i < 40; i++) { ga.fillStyle = 'rgba(230,220,255,.5)'; ga.fillRect(r() * 480 | 0, Math.pow(r(), 2) * 90 | 0, 1, 1); }
  /* la luna en cuarto creciente con cráteres */
  const luna = decPixSK(28, 28, (x, y) => { const dx = x - 13.5, dy = y - 13.5, d = Math.hypot(dx, dy); if (d > 12) return null; const sh = Math.hypot(x - 9, y - 11) < 11 ? 0 : 1;
    const cr = N2(x * .35, y * .35) > .28 ? 1 : 0, v = .55 + .45 * (1 - d / 12) - cr * .18; return decRampaSK([[96, 110, 150], [150, 166, 206], [206, 216, 240], [244, 246, 255]], sh ? v : v * .35, x, y); });
  /* nubes: bandas largas, con el borde de abajo claro (luna) */
  const nubeV = (x, y, seed, h) => { const th = .25 + .75 * clamp(.5 + N2(x * .005, seed) * 1.3), cy = h * (.5 + N2(x * .004, seed + 4) * .25); return FBM(x * .014 + seed, y * .05, 4) * 1.2 + .15 - Math.abs(y - cy) / (h * .5) / th; };
  const nube = (seed, w, h, A) => decPixSK(w, h, (x, y) => { const v = nubeV(x, y, seed, h); if (v < .08) return null;
    const edge = nubeV(x, y + 3, seed, h); const c = decRampaSK(A, clamp(.25 + (v - edge) * 4 + y / h * .3), x, y); return [c[0], c[1], c[2], v > .14 ? 235 : 150]; });
  DEC_SK.cielo = { noche, alba, luna, nubesN: nube(3, 640, 60, [[16, 20, 38], [26, 32, 56], [44, 54, 86], [74, 88, 128]]), nubesA: nube(7, 640, 60, [[90, 64, 108], [150, 92, 120], [220, 140, 130], [255, 200, 160]]) };
}
/* el cielo a pantalla completa, anclado al horizonte. o.alba 0…1, o.luna (false: sin), o.nubes 0…1, o.resplandor {x: 0…1, col, a}: el
   brillo de una refinería en el horizonte. Las estrellas titilan (función de t) */
function decCieloSK(t, o = {}) {
  decCielosPaintSK(); const C = DEC_SK.cielo, hy = decHorSK(), al = clamp(o.alba ?? 0), sh = H * 1.25, top = hy - sh * .8, par = -CAM.x * .004 * U;
  ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.imageSmoothingEnabled = false;
  ctx.fillStyle = cssc(mixc(PAL_SK.noche[0], PAL_SK.alba[0], al)); ctx.fillRect(0, 0, W, Math.max(0, top + 2));
  if (al < 1) ctx.drawImage(C.noche, -W * .05 + par, top, W * 1.1, sh);
  if (al > 0) { ctx.globalAlpha = al; ctx.drawImage(C.alba, -W * .05 + par, top, W * 1.1, sh); ctx.globalAlpha = 1; }
  /* estrellas que titilan */
  if (al < .8) for (let i = 0; i < 26; i++) { const x = ((hsh(i, 1) * W * 1.2 + par) % W + W) % W, y = top + Math.pow(hsh(i, 2), 1.5) * sh * .5, tw = .5 + .5 * Math.sin(t * (1.5 + hsh(i, 3) * 3) + i), p = Math.max(1, Math.round(H / 360));
    ctx.fillStyle = cssc([220, 230, 255], (1 - al) * tw * .8); ctx.fillRect(x | 0, y | 0, p, p); }
  /* la luna */
  if (o.luna !== false && al < .95) { const px = Math.max(2, Math.round(H / 240)), lx = W * (o.lunaX ?? .2) + par * 2, ly = hy - H * (o.lunaY ?? .52), r = 14 * px;
    const g = ctx.createRadialGradient(lx, ly, r * .5, lx, ly, r * 6); g.addColorStop(0, `rgba(150,170,230,${.28 * (1 - al)})`); g.addColorStop(1, 'rgba(150,170,230,0)'); ctx.fillStyle = g; ctx.fillRect(lx - r * 6, ly - r * 6, r * 12, r * 12);
    ctx.globalAlpha = 1 - al; ctx.drawImage(C.luna, Math.round(lx - r), Math.round(ly - r), 28 * px, 28 * px); ctx.globalAlpha = 1; }
  /* el resplandor de un fuego en el horizonte */
  if (o.resplandor) for (const R_ of [].concat(o.resplandor)) { const x = W * R_.x + par * 3, rr = H * (R_.r ?? .5), g = ctx.createRadialGradient(x, hy, 0, x, hy, rr); g.addColorStop(0, cssc(R_.col || AMBAR_SK, (R_.a ?? .35) * (.9 + .1 * Math.sin(t * 2.3 + x)))); g.addColorStop(1, cssc(R_.col || AMBAR_SK, 0));
    ctx.globalCompositeOperation = 'screen'; ctx.fillStyle = g; ctx.fillRect(x - rr, hy - rr, rr * 2, rr); ctx.globalCompositeOperation = 'source-over'; }
  /* nubes que pasan, dos capas */
  const nk = o.nubes ?? .8; if (nk > .01) for (const [ly, sp, sc, a] of (nk > .75 ? [[.42, 3, 1.4, .45], [.24, 6, 2.1, .6]] : [[.3, 4, 1.8, .6]])) { const img = al > .5 ? C.nubesA : C.nubesN, w = W * sc, h = w * img.height / img.width, y = hy - H * ly - h / 2, x0 = ((-(t * sp * H / 720) + par * 4) % w + w) % w - w;
    ctx.globalAlpha = a * nk; for (let x = x0; x < W; x += w) ctx.drawImage(img, x, y, w, h); ctx.globalAlpha = 1; }
  ctx.restore(); T0();
}
/* un telón lejano (lienzo de píxeles) anclado al horizonte: su fila o.hr (0…1) cae en el horizonte; o.span = su ancho en focales (escala con
   el zoom, como un teleobjetivo); o.dist = paralaje con CAM.x. Devuelve { map(px, py) → px de pantalla, k: px de pantalla por píxel } */
function decFondoSK(c, o = {}) {
  const k = FOC * Math.pow(CAM.zoom, o.zk ?? .5) * (o.span ?? 1.6) / c.width, dist = o.dist ?? 60000, hx = CAM.tx - (CAM.x - (o.x ?? 0)) * FOC * CAM.zoom / dist, hy = CAM.ty + (o.dy ?? 0) * k;
  const cx = c.width * (o.cx ?? .5), cy = c.height * (o.hr ?? .8), map = (px, py) => toPx([hx + (px - cx) * k, hy + (py - cy) * k]);
  const a = map(0, 0), b = map(c.width, c.height);
  ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.imageSmoothingEnabled = false; ctx.globalAlpha = o.a ?? 1; ctx.drawImage(c, Math.round(a[0]), Math.round(a[1]), Math.round(b[0] - a[0]), Math.round(b[1] - a[1]));
  if (o.relleno) { ctx.fillStyle = o.relleno; ctx.fillRect(0, Math.round(b[1]) - 1, W, H); }
  ctx.restore(); T0(); return { map, k: k * U };
}

/* =====================================================================
   LA NIEVE QUE CAE (nieveSK): en capas de profundidad, con peso
   Cada capa está a una distancia d de la cámara: los copos miden y caen según esa distancia (los de delante, grandes, rápidos y
   desenfocados; los del fondo, polvo lento). Paralaje con CAM.x. Copos pesados: caen casi rectos, con un vaivén corto, y algunos
   van en grumos. o = { k (densidad, 1), viento (cm/s, 30), vel (1), put (la lista: cada capa se mete en su z, así queda por delante
   o por detrás de los personajes), capas: 'todas' | 'delante' | 'detras' (corte en o.corte cm, 600), luz: {x, y, r, k} en px (los
   copos dentro brillan: la bengala), col }
   ===================================================================== */
const DEC_NIEVE_SK = [{ d: 230, n: 10, r: 2.4, v: 1.15, bok: 1 }, { d: 420, n: 26, r: 1.6, v: 1.05, bok: .5 }, { d: 800, n: 60, r: 1.2, v: 1 }, { d: 1600, n: 110, r: 1.1, v: .95 }, { d: 3200, n: 170, r: 1, v: .9 }, { d: 7000, n: 220, r: 1, v: .85 }];
function decNieveBokehSK() { if (DEC_SK.bokeh) return DEC_SK.bokeh; const c = decLienzoSK(64, 64, g => { const gr = g.createRadialGradient(32, 32, 0, 32, 32, 30); gr.addColorStop(0, 'rgba(240,246,255,.95)'); gr.addColorStop(.55, 'rgba(230,240,255,.7)'); gr.addColorStop(.85, 'rgba(230,240,255,.25)'); gr.addColorStop(1, 'rgba(230,240,255,0)'); g.fillStyle = gr; g.fillRect(0, 0, 64, 64); }); return (DEC_SK.bokeh = c); }
function decCapaNieveSK(t, L, i, o) {
  const k = o.k ?? 1, n = Math.round(L.n * k * (W * H > 1e6 ? 1.2 : 1)); if (n < 1) return; const sc = FOC * CAM.zoom / L.d * U, wind = o.viento ?? 30, vel = 135 * (o.vel ?? 1) * L.v;
  const mg = 40, SPX = W + mg * 2, SPY = H + mg * 2, col = o.col || [236, 242, 255], bok = L.bok ? decNieveBokehSK() : null, lz = o.luz;
  ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0);
  for (let j = 0; j < n; j++) { const h = q => hsh(j + i * 997, q), r = L.r * (.6 + h(3) * .9) * (h(4) < .12 ? 1.8 : 1) * sc, vv = vel * (.85 + h(5) * .3);
    const y = ((h(2) * SPY + t * vv * sc) % SPY) - mg, sway = Math.sin(t * (.8 + h(6) * .7) + h(7) * 9) * 6 * sc + Math.sin(t * 2.1 + h(8) * 9) * 1.5 * sc;
    const x = (((h(1) * SPX + t * wind * sc + sway - CAM.x * sc) % SPX) + SPX) % SPX - mg;
    let a = (L.bok ? .55 : .5 + h(9) * .45) * (o.a ?? 1), cc = col;
    if (lz) { const dl = Math.hypot(x - lz.x, y - lz.y) / lz.r; if (dl < 1) { const q = (1 - dl) * lz.k; a = Math.min(1, a + q * .6); cc = mixc(col, [255, 255, 255], q); } }
    if (bok) { const s = Math.max(3, r * 2.6); ctx.globalAlpha = a; ctx.drawImage(bok, x - s / 2, y - s / 2, s, s); }
    else { const s = Math.max(1, Math.round(r * 1.4)); ctx.fillStyle = cssc(cc, a); ctx.fillRect(Math.round(x), Math.round(y), s, s); } }
  ctx.restore(); T0();
}
function nieveSK(t, o = {}) {
  if ((o.k ?? 1) < .01) return; const corte = o.corte ?? 600, cap = o.capas || 'todas';
  DEC_NIEVE_SK.forEach((L, i) => { if (cap === 'delante' && L.d >= corte) return; if (cap === 'detras' && L.d < corte) return;
    if (o.put) o.put(CAM.z + L.d, () => decCapaNieveSK(t, L, i, o)); else decCapaNieveSK(t, L, i, o); });
}

/* =====================================================================
   EL TEMBLOR (tiembleSK): lista = [[t, x, z], …] (explosiones en el mundo) o [[t, fuerza], …]. Mueve SHX/SHY (px) y T0().
   La fuerza baja con la distancia a la cámara; decae en ~0,8 s. o.k multiplica. Devuelve la fuerza (0…1) de este instante.
   ===================================================================== */
function tiembleSK(t, lista, o = {}) {
  let A = 0, X = 0, Y = 0; if (!lista) return 0;
  for (const e of lista) { const a = t - e[0]; if (a < 0 || a > 1.6) continue; const f = e.length >= 3 ? clamp(1400 / Math.max(250, Math.hypot(e[1] - CAM.x, e[2] - CAM.z))) * (e[3] ?? 1) : (e[1] ?? 1);
    const k = f * Math.exp(-a * 4.2) * (o.k ?? 1); A = Math.max(A, k); X += k * (Math.sin(a * 53 + e[0] * 7) + .6 * Math.sin(a * 91 + 1)); Y += k * (Math.cos(a * 47 + e[0] * 3) + .5 * Math.sin(a * 77)); }
  const px = H / 720 * 16; SHX += X * px; SHY += Y * px; T0(); return A;
}

/* =====================================================================
   LA BENGALA: sube como un cohete, revienta arriba y baja colgada de su paracaídas, meciéndose, mientras arde (magnesio, blanca,
   con parpadeo). o.bengala = t0 | {t, x, z, dur} | [varias]. Devuelve el estado {x, y, z, k} o null.
   ===================================================================== */
function decBengalasSK(o, defX = 300, defZ = 2600, def = {}) { const B = o.bengala; if (B == null || B === false) return []; return [].concat(B).map(b => typeof b === 'number' ? { t: b, x: defX, z: defZ, ...def } : { x: defX, z: defZ, ...def, ...b }); }
function decBengalaSK(t, b) {
  const a = t - b.t, dur = b.dur ?? 16; if (a < 0 || a > dur) return null; const sube = 1.1, top = b.alto ?? -3200;
  if (a < sube) { const u = a / sube, e = 1 - (1 - u) * (1 - u); return { x: b.x - 120 * (1 - u), y: lerp(-80, top, e), z: b.z, k: .25, sube: true, a }; }
  const c = a - sube, y = Math.min(-300, top + c * (b.cae ?? 170)), x = b.x + Math.sin(c * .42) * 240 + c * 22, fl = .82 + .12 * N2(t * 9, b.t) + .06 * Math.sin(t * 31);
  const k = (c < .25 ? 1 + 1.4 * (1 - c / .25) : 1) * fl * (1 - decSegSK(a, dur - 2.2, dur));
  return { x, y, z: b.z + Math.sin(c * .3) * 60, k, a };
}
/* dibuja la bengala (núcleo, halo, la estela de humo desde donde reventó y el paracaídas) y su luz */
function decBengalaDibSK(t, L, b) {
  if (!L || L.z - CAM.z < 30) return; const p = PJ(L.x, L.y, L.z), s = PS(L.z), P = toPx(p), u = U;
  if (L.sube) { const q = PJ(L.x + 30, L.y + 160, L.z); ctx.strokeStyle = 'rgba(255,230,190,.6)'; ctx.lineWidth = Math.max(1 / u, 3 * s); ctx.beginPath(); ctx.moveTo(q[0], q[1]); ctx.lineTo(p[0], p[1]); ctx.stroke(); LGF(p[0], p[1], 300 * s, '255,220,170', .5); return; }
  /* la estela: humo gris que se tuerce, desde el punto donde reventó */
  const top = b.alto ?? -3200, n = 14; ctx.save(); ctx.lineCap = 'round';
  for (let i = 0; i < n; i++) { const f0 = i / n, f1 = (i + 1) / n, y0 = lerp(L.y, top, f0), y1 = lerp(L.y, top, f1), w0 = Math.sin(t * .4 + f0 * 5) * 60 * f0, w1 = Math.sin(t * .4 + f1 * 5) * 60 * f1;
    const a = PJ(L.x + w0, y0 - 40, L.z), c = PJ(L.x + w1, y1 - 40, L.z); ctx.strokeStyle = `rgba(170,176,196,${.32 * (1 - f0) * Math.min(1, L.k)})`; ctx.lineWidth = Math.max(1 / u, (14 + f0 * 40) * s); ctx.beginPath(); ctx.moveTo(a[0], a[1]); ctx.lineTo(c[0], c[1]); ctx.stroke(); }
  /* el paracaídas: una cúpula pequeña en silueta */
  const pc = PJ(L.x, L.y - 70, L.z); ctx.fillStyle = 'rgba(40,44,60,.85)'; ctx.beginPath(); ctx.ellipse(pc[0], pc[1], 26 * s, 12 * s, 0, PI, TAU); ctx.fill(); ctx.strokeStyle = 'rgba(40,44,60,.6)'; ctx.lineWidth = Math.max(.6 / u, 1 * s);
  ctx.beginPath(); ctx.moveTo(pc[0] - 26 * s, pc[1]); ctx.lineTo(p[0], p[1]); ctx.moveTo(pc[0] + 26 * s, pc[1]); ctx.lineTo(p[0], p[1]); ctx.stroke(); ctx.restore();
  /* el núcleo, cuadrado (píxel) y el halo */
  const r = Math.max(2 / u, 7 * s * (.9 + .2 * L.k)); ctx.fillStyle = '#fff'; ctx.fillRect(p[0] - r, p[1] - r, r * 2, r * 2);
  LGF(p[0], p[1], 160 * s + 30, '255,250,236', .9 * Math.min(1, L.k)); LGF(p[0], p[1], 700 * s + 80, '220,230,255', .35 * Math.min(1, L.k));
}
/* la luz de la bengala en un punto (para los personajes y las motas): 0…1 */
function decBengalaLuzSK(L, x, y, z) { if (!L || L.sube) return 0; const d = Math.hypot(x - L.x, y - L.y, z - L.z); return clamp(L.k * 2600 / Math.max(1200, d)) * .9; }
/* sombras en el suelo (y 0) de objetos verticales por una luz puntual L {x, y, z, k}. objs = [[x, z, alto, ancho], …].
   Cada sombra sale del pie, se aleja de la luz y se alarga cuanto más baja está la luz; se desvanece hacia la punta */
function decSombrasSK(L, objs, o = {}) {
  if (!L || L.k < .02) return; const Ly = -L.y, A = (o.a ?? .55) * clamp(L.k), col = o.col || '8,10,22', yS = (o.y ?? 0) - .3;
  ctx.save();
  for (const [x, z, h, w = 30] of objs) { if (z - CAM.z < 20) continue; const dx = x - L.x, dz = z - L.z, d = Math.hypot(dx, dz); if (d < 1) continue;
    const len = Math.min(o.max ?? 2600, h >= Ly * .96 ? 3000 : d * h / (Ly - h)), ux = dx / d, uz = dz / d, px = -uz * w / 2, pz = ux * w / 2;
    const tip = [x + ux * len, z + uz * len], P = poly3([[x - px, yS, z - pz], [x + px, yS, z + pz], [tip[0] + px * 1.6, yS, tip[1] + pz * 1.6], [tip[0] - px * 1.6, yS, tip[1] - pz * 1.6]]); if (!P) continue;
    const a = PJ(x, yS, z), b = PJ(tip[0], yS, tip[1]), g = ctx.createLinearGradient(a[0], a[1], b[0], b[1]); g.addColorStop(0, `rgba(${col},${A})`); g.addColorStop(.7, `rgba(${col},${A * .45})`); g.addColorStop(1, `rgba(${col},0)`); ctx.fillStyle = g; ctx.fill(P); }
  ctx.restore();
}
/* un charco de luz elíptico sobre el suelo (y) alrededor de (x, z), radio R cm: en 'screen' */
function decCharcoSK(x, y, z, R, col, a) {
  if (a < .005 || z - CAM.z < 30) return; const c = PJ(x, y - .3, z), s = PS(z), rx = R * s, ry = rx * clamp(Math.abs(y - CAM.y) / Math.max(60, z - CAM.z) * 1.05, .05, 1);
  if (c[0] + rx < -SW / 2 || c[0] - rx > SW / 2 || c[1] + ry < -520 || c[1] - ry > 520) return;
  /* el charco es un sprite horneado (degradado radial) por color: en CPU un degradado grande por cuadro costaba varios ms */
  const key = 'charco' + col.join(','); if (!DEC_SK[key]) DEC_SK[key] = decLienzoSK(128, 128, g => { const gr = g.createRadialGradient(64, 64, 0, 64, 64, 64); gr.addColorStop(0, cssc(col, 1)); gr.addColorStop(.5, cssc(col, .4)); gr.addColorStop(1, cssc(col, 0)); g.fillStyle = gr; g.fillRect(0, 0, 128, 128); });
  ctx.save(); ctx.globalCompositeOperation = 'screen'; ctx.globalAlpha = clamp(a); ctx.drawImage(DEC_SK[key], c[0] - rx, c[1] - ry, rx * 2, ry * 2); ctx.restore();
}

/* =====================================================================
   EL FUEGO EN PÍXELES (faroles, braseros, restos que arden, la refinería): un lienzo pequeño por cuadro, ampliado sin suavizado
   ===================================================================== */
let DEC_FUEGO_SK = null;
function decFuegoSK(t, x, y, z, w, h, o = {}) {
  if (z - CAM.z < 15) return; const s = PS(z), cw = 12, chh = 18; if (!DEC_FUEGO_SK) DEC_FUEGO_SK = mk(cw, chh); const g = DEC_FUEGO_SK.getContext('2d'), im = g.createImageData(cw, chh), d = im.data, sd = o.seed ?? x * .01;
  for (let j = 0; j < chh; j++) for (let i = 0; i < cw; i++) { const u = (i - cw / 2 + .5) / (cw / 2), v = 1 - j / chh, n = N2(i * .5 + sd, j * .45 + t * 7 + sd) * .5 + N2(i * .9, j * .9 + t * 13) * .25;
    const f = (1 - Math.abs(u) * (1.1 + v * 1.2)) * (1 - v * .9) + n * .55 - v * .2; if (f < .12) continue; const c = decRampaSK(PAL_SK.ambar, clamp((f - .12) * 1.7), i, j), k = (j * cw + i) * 4; d[k] = c[0]; d[k + 1] = c[1]; d[k + 2] = c[2]; d[k + 3] = 255; }
  g.putImageData(im, 0, 0); const p = PJ(x, y, z); ctx.save(); ctx.imageSmoothingEnabled = false; ctx.globalAlpha = o.a ?? 1; ctx.drawImage(DEC_FUEGO_SK, p[0] - w * s / 2, p[1] - h * s, w * s, h * s); ctx.restore();
  if (o.luz !== false) { const k = (o.k ?? 1) * (.85 + .15 * Math.sin(t * 17 + sd) * Math.sin(t * 5.3)); LGT(p[0], p[1] - h * s * .4, (o.r ?? 320) * s, '255,150,60', .55 * k); LGF(p[0], p[1] - h * s * .4, w * 1.4 * s, '255,190,110', .35 * k); }
}
/* chispas que suben de un fuego (sin estado) */
function decChispasSK(t, x, y, z, o = {}) {
  if (z - CAM.z < 15) return; const s = PS(z), n = o.n ?? 10, H_ = o.h ?? 160; ctx.save(); ctx.globalCompositeOperation = 'lighter';
  for (let i = 0; i < n; i++) { const h = q => hsh(i + (o.seed ?? 1) * 31, q), per = 1.2 + h(1) * 1.4, u = ((t + h(2) * per) % per) / per, xx = x + (h(3) - .5) * 30 + Math.sin(u * 8 + h(4) * 9) * 18 * u + u * (o.wx ?? 20), yy = y - u * H_ * (.6 + h(5) * .6), p = PJ(xx, yy, z), r = Math.max(1 / U, 2.2 * s);
    ctx.fillStyle = cssc(mixc([255, 230, 150], [255, 90, 30], u), (1 - u) * .9); ctx.fillRect(p[0] - r / 2, p[1] - r / 2, r, r); }
  ctx.restore();
}
/* humo en bocanadas (puff borroso horneado), sin estado: columna que sube, se ensancha y se tuerce con el viento */
function decPuffSK() { if (DEC_SK.puff) return DEC_SK.puff; const c = decLienzoSK(64, 64, g => { const r = mulberry32(77); for (let i = 0; i < 9; i++) { const x = 20 + r() * 24, y = 20 + r() * 24, rr = 10 + r() * 12, gr = g.createRadialGradient(x, y, 0, x, y, rr); gr.addColorStop(0, 'rgba(255,255,255,.5)'); gr.addColorStop(1, 'rgba(255,255,255,0)'); g.fillStyle = gr; g.fillRect(0, 0, 64, 64); } }); return (DEC_SK.puff = c); }
function decTintadoSK(col) { const key = 'puff' + col.join(','); if (DEC_SK[key]) return DEC_SK[key]; const src = decPuffSK(), c = decLienzoSK(64, 64, g => { g.drawImage(src, 0, 0); g.globalCompositeOperation = 'source-in'; g.fillStyle = cssc(col); g.fillRect(0, 0, 64, 64); }); return (DEC_SK[key] = c); }
function decHumoSK(t, x, y, z, o = {}) {
  if (z - CAM.z < 20) return; const n = o.n ?? 10, per = o.per ?? 6, s = PS(z), img = decTintadoSK(o.col || [60, 62, 74]), A = o.a ?? .5;
  for (let i = 0; i < n; i++) { const h = q => hsh(i + (o.seed ?? 3) * 17, q), u = ((t + h(1) * per) % per) / per, yy = y - u * (o.h ?? 600), xx = x + u * u * (o.wx ?? 260) + Math.sin(u * 5 + h(2) * 9) * 20, r = (o.r0 ?? 30) + u * (o.r ?? 160), p = PJ(xx, yy, z), rr = r * s;
    ctx.globalAlpha = A * Math.sin(Math.min(1, u * 4) * PI / 2) * (1 - u); ctx.drawImage(img, p[0] - rr, p[1] - rr, rr * 2, rr * 2); }
  ctx.globalAlpha = 1;
}

/* =====================================================================
   LAS EXPLOSIONES: fogonazo, bola de fuego en píxeles, nieve y tierra que suben y vuelven a caer, la nube de polvo de nieve que
   flota, el humo y la mancha quemada en el suelo. e = [t, x, z]. Se reparte en la lista (put_).
   ===================================================================== */
let DEC_BOLA_SK = null;
function decBolaSK(age, seed) {
  /* la bola: cinco lóbulos que se hinchan y suben (hongo), núcleo blanco que se apaga a naranja y bordes de humo negro */
  const n = 40; if (!DEC_BOLA_SK) DEC_BOLA_SK = mk(n, n); const g = DEC_BOLA_SK.getContext('2d'), im = g.createImageData(n, n), d = im.data, grow = 1 - Math.exp(-age * 7), heat = clamp(1 - age / .75);
  const L = Array.from({ length: 6 }, (_, i) => { const a = hsh(i, seed) * TAU, rr = .22 + hsh(i, seed + 1) * .2; return [Math.cos(a) * .28 * grow, .25 - (.35 + hsh(i, seed + 2) * .3) * grow - (i === 0 ? .2 * grow : 0) + .1, rr * (.5 + grow)]; });
  for (let j = 0; j < n; j++) for (let i = 0; i < n; i++) { const u = (i - n / 2 + .5) / (n / 2), v = (j - n / 2 + .5) / (n / 2), nz = N2(i * .3 + seed, j * .3 - age * 8) * .22; let best = 9;
    for (const [lx, ly, lr] of L) best = Math.min(best, Math.hypot(u - lx, v - ly) / lr); const r = best + nz; if (r > 1) continue;
    const f = clamp((1 - r) * 1.6 + nz) * heat, k = (j * n + i) * 4, c = f > .12 ? decRampaSK(PAL_SK.ambar, Math.min(1, f + (heat > .8 ? .3 : 0)), i, j) : decRampaSK([[20, 18, 24], [44, 40, 46], [70, 66, 72]], .4 + nz * 2 + (1 - r) * .4, i, j);
    d[k] = c[0]; d[k + 1] = c[1]; d[k + 2] = c[2]; d[k + 3] = 255; }
  g.putImageData(im, 0, 0); return DEC_BOLA_SK;
}
function decExplosionSK(put_, t, e, o = {}) {
  const [te, x, z] = e, a = t - te; if (a < -.05 || a > 9 || z - CAM.z < 40) return; const sd = te * 13.7 + x * .01, tam = PS(z) * U * 160, nP = Math.round(clamp(tam / 60, .25, 1) * 120), nN = tam < 40 ? 4 : 8;   /* lejos, menos piezas */
  /* el fogonazo: luz que lo baña todo un instante */
  if (a >= 0 && a < .9) { const p = PJ(x, -80, z), s = PS(z), k = Math.exp(-a * 5); LGT(p[0], p[1], 1600 * s, '255,200,130', .9 * k); LGF(p[0], p[1], 500 * s, '255,240,210', .8 * k);
    if (a < .12) put_(-1e6 + 1, () => { ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalCompositeOperation = 'screen'; ctx.fillStyle = `rgba(255,236,210,${.35 * (1 - a / .12) * (o.flash ?? 1)})`; ctx.fillRect(0, 0, W, H); ctx.restore(); T0(); }); }
  /* tierra y nieve: terrones (caen rápido) y polvo de nieve (frena y flota) */
  put_(z - 2, () => {
    if (a < 0) return; ctx.save();
    for (let i = 0; i < nP; i++) { const h = q => hsh(i + sd, q), clod = h(1) < .35, ang = (h(2) - .5) * 1.3, v = (clod ? 800 : 1000) + h(3) * 1100, vx = Math.sin(ang) * v * .6, vy = -Math.cos(ang) * v, vz = (h(4) - .5) * 400;
      let px, py, pz; if (clod) { const tt = Math.min(a, 3); px = x + vx * tt; py = Math.min(0, vy * tt + 490 * tt * tt); pz = z + vz * tt; if (a > 4) continue; }
      else { const kk = 3 + h(5) * 2, ee = (1 - Math.exp(-kk * a)) / kk; px = x + vx * ee + Math.sin(a * .7 + i) * 30 * a; py = Math.min(-4, vy * ee + a * a * 18 + a * 30); pz = z + vz * ee; }
      if (pz - CAM.z < 20) continue; const p = PJ(px, py, pz), s = PS(pz), r = Math.max(1 / U, (clod ? 6 + h(6) * 6 : 4 + h(6) * 5) * s), al = clod ? 1 : clamp(1 - a / (4 + h(7) * 5));
      if (al <= .02) continue; ctx.fillStyle = clod ? cssc(h(8) < .5 ? [34, 30, 36] : [70, 62, 66]) : cssc(mixc([200, 214, 240], [255, 220, 180], clamp(1 - a * 2)), al); ctx.fillRect(p[0] - r / 2, p[1] - r / 2, r, r); }
    /* la nube de polvo de nieve que sube, se abre y se queda flotando */
    const img = decTintadoSK([206, 216, 236]), sm_ = decTintadoSK([60, 58, 66]);
    for (let i = 0; i < nN; i++) { const h = q => hsh(i + sd, q + 40), kk = 1.6 + h(1), ee = (1 - Math.exp(-kk * a)) / kk, px = x + (h(2) - .5) * 520 * ee + a * 14, py = -(160 + h(3) * 420) * ee * 2 + a * a * 6, r = (100 + h(4) * 120) * (.5 + ee * 1.5), p = PJ(px, Math.min(-r * .3, py), z + (h(5) - .5) * 120), s = PS(z), rr = Math.min(r * s, 420);
      ctx.globalAlpha = .75 * clamp(1 - a / 8) * clamp(a * 6); ctx.drawImage(img, p[0] - rr, p[1] - rr, rr * 2, rr * 2);
      if (i < 3) { ctx.globalAlpha = .45 * clamp(1 - a / 9) * clamp((a - .2) * 3); const q = PJ(px * .9 + x * .1 + a * 18, py - a * 40, z), r2 = rr * (1 + a * .15); ctx.drawImage(sm_, q[0] - r2, q[1] - r2, r2 * 2, r2 * 2); } }
    ctx.globalAlpha = 1;
    /* la bola de fuego */
    if (a < .8) { const b = decBolaSK(a, sd), s = PS(z), R = (150 + a * 320) * s, p = PJ(x, -R / s * .62, z); ctx.imageSmoothingEnabled = false; ctx.globalAlpha = clamp(1 - (a - .55) * 4); ctx.drawImage(b, p[0] - R, p[1] - R, R * 2, R * 2); }
    ctx.restore(); });
}
/* la mancha que deja en el suelo (se llama con el suelo ya pintado) */
function decQuemadoSK(t, e) { const [te, x, z] = e; if (t < te || z - CAM.z < 30) return; const k = clamp((t - te) * 5), pts = Array.from({ length: 18 }, (_, i) => { const an = i / 18 * TAU, r = 120 * (.8 + .3 * hsh(i, te)); return [x + Math.cos(an) * r, -.4, z + Math.sin(an) * r * .8]; });
  const P = poly3(pts); if (!P) return; const c = PJ(x, 0, z), s = PS(z), g = ctx.createRadialGradient(c[0], c[1], 0, c[0], c[1], 130 * s); g.addColorStop(0, `rgba(14,12,18,${.85 * k})`); g.addColorStop(.6, `rgba(30,26,34,${.6 * k})`); g.addColorStop(1, 'rgba(40,36,44,0)');
  ctx.save(); ctx.fillStyle = g; ctx.fill(P); ctx.restore(); }

/* =====================================================================
   EL CIERRE COMÚN DE UN DECORADO: luces, velos, postFx
   ===================================================================== */
function decCierreSK(o, def) {
  let hecho = false;
  return (o2 = {}) => { if (hecho) return; hecho = true; const q = { ...def, ...o, ...o2 };
    if (q.antesLuz) q.antesLuz();
    /* las dos capas de luz en una sola pasada a pantalla completa: LGF se suma (screen) a LGT a media resolución y se compone una vez
       (screen es asociativo: el resultado es el mismo; en CPU ahorra ~4 ms) */
    if (LUSE[1] && LCA && LCB) { lca.save(); lca.setTransform(1, 0, 0, 1, 0, 0); lca.globalCompositeOperation = 'screen'; lca.globalAlpha = 1; lca.drawImage(LCB, 0, 0); lca.restore(); LUSE[0] = LDIRTY[0] = 1; LUSE[1] = 0; }
    lightsComp(0);
    if (q.despues) q.despues();
    if (q.post !== false) postFx(T, { tone: q.tono || def.tono, vig: q.vig ?? .72, paper: .03 }); };
}
/* corre el decorado completo si la escena pasa o.items */
function decConItemsSK(D, put_, t, o) {
  /* la luz en el formato de skiSK / monstruoSK (K): {col, a, modo} */
  if (D.luz && !D.luzSK) D.luzSK = (x, y, z) => { const L = D.luz(x, y ?? -80, z); return L && L.k > .02 ? { col: L.col, a: Math.min(.6, L.k * .55), modo: 'screen' } : undefined; };
  if (!o.items) return D; o.items(put_, t, D); flush(); D.fin(); return D; }

/* =====================================================================
   1 · LA TRINCHERA (trincheraSK): trinchera nevada de noche, con sacos terreros, tablones, faroles y alambre. Al fondo, la
   refinería con chimeneas que arden. Con o.bengala (t0, o {t, x, z}) una luz blanca sube, revienta y baja colgada: lo ilumina todo,
   la sombra del parapeto avanza por el suelo de la trinchera y las de la escalera, las cajas, el brasero y los o.actores giran.
   Planta (cm): la trinchera corre a lo largo de x (−3600…3600). Suelo y 0 de z −600 a 640; la pared del parapeto (revestida de
   tablones, con postes cada 240) en z 640 de y 0 a −150; encima, dos hileras de sacos hasta −195 y la alambrada en z 720–760. La
   banqueta (escalón de tiro) en z 600–640, a y −35. Gente: z 380–560 (sobre las tablas del suelo, z 400–520).
   o: { bengala, nieve (.7), faroles (1: 0…1, o una función (i) → 0…1), brasero (true), actores, items, post, tono, grado (1: el velo de noche) }
   ===================================================================== */
const TRINCHERA_SK = { X0: -3600, X1: 3600, Z0: -2000, ZM: 640, YT: -150, YS: -195, BANQUETA: { z0: 600, z1: 640, y: -35 }, TABLAS: [400, 520], GENTE: [380, 560],
  ESCALERA: -260, FAROLES: [-2200, -900, 120, 1100, 2400], BRASERO: [-1400, 470], CAJAS: [[420, 590], [520, 600], [470, 596, 1]], CAMPO: -150 };
function decTrincheraPaintSK() {
  if (DEC_SK.tri) return; const Q = TRINCHERA_SK, r = mulberry32(3101), px = 2.6, W_ = Math.round((Q.X1 - Q.X0) / px), M = PAL_SK.madera, N = PAL_SK.nieve;
  /* la pared: tablones horizontales con su canto de escarcha, tierra donde falta uno, barro abajo y nieve en los resaltes */
  const hW = Math.round(150 / px), PL = 64, falta = new Set(); for (let i = 0; i < 70; i++) falta.add(((r() * W_ / PL) | 0) * 1000 + (r() * 7 | 0));
  const muro = decPixSK(W_, hW, (x, y) => { const tb = Math.floor(y / 8), yy = y % 8, xo = x + tb * 23 + Math.floor(hsh(tb, 5) * 40), seg = Math.floor(xo / PL), tone = hsh(seg, tb);
    if (falta.has(seg * 1000 + tb) && yy > 0) return decRampaSK(PAL_SK.barro, .3 + N2(x * .2, y * .2) * .4, x, y);
    if (yy === 0) return decRampaSK(M, .05, x, y);
    let v = .3 + tone * .35 + N2(x * .08 + tb * 5, y * .6) * .18 - (yy === 7 ? .2 : 0) + (yy === 1 ? .25 : 0);
    if (xo % PL === 0) v -= .35; if ((xo % PL) === 6 || (xo % PL) === PL - 6) { if (yy === 3 || yy === 4) v -= .25; }   /* la junta y los clavos */
    v += Math.sin(xo * .9 + tb) * .04;                                    /* la junta entre dos tablas */
    let c = decRampaSK(M, v, x, y);
    const nv = (yy === 1 && N2(x * .15, tb) > -.1) || (y < 2 && N2(x * .1, 3) > -.3); if (nv) c = decRampaSK(N, .55 + N2(x * .3, y) * .3, x, y);   /* escarcha en el canto */
    if (y > hW - 9) { const m = (y - (hW - 9)) / 9 + N2(x * .05, 1) * .5; if (m > .55) c = decRampaSK(PAL_SK.barro, .5 + N2(x * .3, y * .3) * .4, x, y); }
    if (y > hW - 4 && N2(x * .03, 9) > .1) c = decRampaSK(N, .35 + N2(x * .2, y) * .3, x, y);
    return c; });
  /* los sacos terreros: dos hileras al tresbolillo, con nieve encima; arriba, transparente (la silueta contra el cielo) */
  const hS = Math.round(56 / px), sacos = decPixSK(W_, hS, (x, y) => { const filas = [[hS - 9, 0], [hS - 17, 12], [hS - 23, 5]];
    for (const [y0, off] of filas) { const bw = 24, xw = x + off + Math.round(Math.sin(Math.floor((x + off) / bw) * 2.7 + y0) * 2), i = Math.floor(xw / bw), u = (((xw % bw) + bw) % bw) / bw, fila = y0 + (hsh(i, y0 + 9) < .25 ? 1 : 0); if (fila === hS - 23 && hsh(i, 7) < .45) continue;
      const h0 = fila === hS - 9 ? 9 : 8, top = fila + (Math.abs(u - .5) > .4 ? 1 : 0) + (hsh(i, fila) < .3 ? 1 : 0); if (y < top || y >= fila + h0) continue;
      if (u < .03 || u > .97) return decRampaSK(PAL_SK.saco, .05, x, y);
      const vy = (y - top) / h0; let v = .75 - vy * .6 + hsh(i, fila + 1) * .15 + N2(x * .4, y * .4) * .08; let c = decRampaSK(PAL_SK.saco, v, x, y);
      if (y - top < 2 && (fila !== hS - 9 || hsh(i, 3) < .5) && N2(x * .2, fila) > -.4) c = decRampaSK(N, .62 + (y - top === 0 ? .25 : 0), x, y);
      if (Math.abs(u - .82) < .03 && vy > .2 && vy < .8) c = decRampaSK(PAL_SK.saco, .1, x, y);   /* la costura */
      return c; }
    return null; });
  /* el suelo: nieve pisada con barro, las tablas cruzadas en el centro, huellas, charcos helados y la nieve amontonada al pie de la pared */
  const hF = Math.round((Q.ZM - Q.Z0) / px), suelo = decPixSK(W_, hF, (x, y) => { const z = Q.ZM - y * px, xc = Q.X0 + x * px, n = N2(xc * .004, z * .006), n2 = N2(xc * .03, z * .05);
    let c; const pis = clamp(1 - Math.abs(z - 460) / 260) * .8 + n * .3;
    c = pis > .45 ? decRampaSK(PAL_SK.barro, .35 + n2 * .3 + (pis - .45), x, y) : decRampaSK(N, .55 + n2 * .18 - pis * .4, x, y);
    if (z > 560) c = decRampaSK(N, .5 + (z - 560) / 80 * .4 + n2 * .15, x, y);                         /* la nieve al pie del muro */
    if (z >= Q.TABLAS[0] && z <= Q.TABLAS[1]) { const sx = Math.floor(x / 7), u = x % 7, rot = hsh(sx, 2) < .06 && z > 450 && z < 480;
      if (u < 6 && !rot) { const v = .45 + hsh(sx, 1) * .3 + N2(x * .5, y * .2) * .1 - (u === 5 ? .3 : 0) + (u === 0 ? .15 : 0) - (Math.abs(z - Q.TABLAS[0]) < 4 || Math.abs(z - Q.TABLAS[1]) < 4 ? .25 : 0); c = decRampaSK(M, v, x, y);
        if (N2(x * .2, y * .3) > .35) c = decRampaSK(N, .55, x, y); } else c = decRampaSK(PAL_SK.barro, .15, x, y); }
    /* charcos helados (reflejan la luna en una raya) */
    const ch = N2(xc * .006 + 40, z * .02); if (ch > .42 && (z < Q.TABLAS[0] - 10 || z > Q.TABLAS[1] + 10) && z < 590) c = (Math.abs((x + y * 2) % 23) < 2) ? [120, 140, 190] : decRampaSK(PAL_SK.piedra, .25 + (ch - .42) * 2, x, y);
    return c; });
  /* huellas (encima, a mano) */
  const gs = suelo.getContext('2d'); for (let i = 0; i < 900; i++) { const x = r() * W_, z = 200 + r() * 380, y = (Q.ZM - z) / px; if (z > Q.TABLAS[0] - 6 && z < Q.TABLAS[1] + 6) continue; gs.fillStyle = cssc(PAL_SK.barro[1 + (r() * 2 | 0)], .7); gs.fillRect(x | 0, y | 0, 2, 1); gs.fillRect((x + 1) | 0, (y + 1) | 0, 2, 1); }
  /* el campo de fuera (y −150), a 10 cm por píxel: nieve con cráteres y rodadas */
  const CF = { x0: -9000, x1: 9000, z0: 700, z1: 12000 }, cw = 1800, chh = 1130, crat = Array.from({ length: 60 }, () => [CF.x0 + r() * (CF.x1 - CF.x0), CF.z0 + 300 + r() * 10000, 80 + r() * 220]);
  const campo = decPixSK(cw, chh, (x, y) => { const xc = CF.x0 + x * 10, z = CF.z1 - y * 10; let v = .6 + N2(xc * .002, z * .002) * .2 + N2(x * .2, y * .2) * .06;
    for (const [cx, cz, cr] of crat) { const d = Math.hypot(xc - cx, (z - cz) * 1.2) / cr; if (d < 1.3) { if (d < .75) v = .15 + d * .25; else if (d < 1) v = .85 - (xc - cx) / cr * .2; else v -= .15 * (1.3 - d); } }
    return decRampaSK(N, v, x, y); });
  DEC_SK.tri = { muro: decTexSK(muro, px), sacos: decTexSK(sacos, px), suelo: decTexSK(suelo, px), campo: { ...decTexSK(campo, 10), x0: CF.x0, x1: CF.x1, z0: CF.z0, z1: CF.z1 },
    farol: decPixSK(8, 13, (x, y) => { const m = [[2, 5], [1, 6], [1, 6], [0, 7], [0, 7], [0, 7], [0, 7], [0, 7], [0, 7], [0, 7], [1, 6], [1, 6], [2, 5]][y]; if (x < m[0] || x > m[1]) return null;
      if (y === 0 || y === 1 || y >= 11 || x === m[0] || x === m[1] || x === 3 && y > 2 && y < 10) return y === 0 ? [80, 70, 60] : [36, 32, 34]; return y < 5 ? [255, 236, 170] : decRampaSK(PAL_SK.ambar, 1 - (y - 3) / 8, x, y); }) };
  decRefineriaPaintSK();
}
/* ---------- la refinería y el horizonte de la guerra (telón en píxeles, 960 × 300; el horizonte en la fila 255) ---------- */
const DEC_CHIM_SK = [[548, 186, 5], [584, 168, 6], [622, 196, 4], [688, 154, 7], [742, 178, 5], [792, 194, 4], [838, 204, 3]];
function decRefineriaPaintSK() {
  if (DEC_SK.refi) return; const r = mulberry32(3201), w = 960, h = 300, hr = 255;
  const sierra = x => hr - 34 - 26 * (.5 + .5 * Math.sin(x * .011 + 1)) - FBM(x * .006, 2, 4) * 46, loma = x => hr - 10 - 10 * (.5 + .5 * Math.sin(x * .02 + 3)) - FBM(x * .02, 8, 3) * 10;
  const edif = []; for (let i = 0; i < 34; i++) { const x0 = 520 + r() * 340, ww = 6 + r() * 20; edif.push([x0, x0 + ww, hr - 6 - r() * 26, r() < .3]); }
  const c = decPixSK(w, h, (x, y) => {
    /* la sierra lejana con nieve en las cumbres (la luna por la izquierda) */
    const sy = sierra(x); if (y >= sy && y < hr) { const top = y - sy, lit = sierra(x - 2) > sy ? 1 : 0; let c2 = top < (lit ? 7 : 2) + N2(x * .09, y * .2) * 8 - top * .25 ? decRampaSK([[30, 40, 70], [46, 58, 92], [66, 80, 118]], .3 + lit * .5, x, y) : decRampaSK([[18, 24, 46], [26, 34, 60], [34, 44, 74]], .5 + N2(x * .05, y * .05) * .4, x, y);
      const ly = loma(x); if (y >= ly) c2 = decRampaSK([[10, 14, 28], [16, 20, 38]], .5 + N2(x * .1, y * .1) * .5, x, y); return c2; }
    const ly = loma(x); if (y >= ly && y < hr) return decRampaSK([[10, 14, 28], [16, 20, 38]], .5 + N2(x * .1, y * .1) * .5, x, y);
    if (y >= hr) return decRampaSK([[14, 18, 34], [22, 28, 50], [30, 38, 64]], .4 + N2(x * .05, y * .2) * .4 - (y - hr) * .01, x, y);
    return null; });
  const g = c.getContext('2d'); g.imageSmoothingEnabled = false;
  /* la refinería: naves, depósitos, torres de destilación y tuberías, en silueta con ventanas ámbar */
  const sil = [12, 12, 22], sil2 = [22, 20, 32];
  for (const [x0, x1, y0, nave] of edif) { g.fillStyle = cssc(nave ? sil2 : sil); g.fillRect(x0 | 0, y0 | 0, (x1 - x0) | 0, hr - y0 + 1); if (nave) { g.beginPath(); g.moveTo(x0, y0); g.lineTo((x0 + x1) / 2, y0 - 6); g.lineTo(x1, y0); g.fill(); }
    for (let wy = y0 + 3; wy < hr - 3; wy += 4) for (let wx = x0 + 2; wx < x1 - 2; wx += 4) if (r() < .32) { g.fillStyle = cssc(r() < .8 ? [255, 170, 70] : [255, 220, 150], .7 + r() * .3); g.fillRect(wx | 0, wy | 0, 1, 1); } }
  for (const [cx, rr] of [[600, 10], [650, 8], [714, 12], [770, 9], [820, 7]]) { g.fillStyle = cssc(sil2); g.beginPath(); g.ellipse(cx, hr - rr * .9, rr, rr * .9, 0, PI, TAU); g.fill(); g.fillRect(cx - rr, hr - rr * .9, rr * 2, rr * .9 + 1); g.fillStyle = 'rgba(255,170,70,.35)'; g.fillRect(cx - rr + 2, hr - 2, rr * 2 - 4, 1); }
  for (const [x, top] of [[566, 206], [610, 214], [660, 200], [726, 210]]) { g.fillStyle = cssc(sil); g.fillRect(x, top, 5, hr - top); for (let y = top + 6; y < hr; y += 7) g.fillRect(x - 2, y, 9, 1); g.fillStyle = 'rgba(255,120,60,.9)'; g.fillRect(x + 2, top - 1, 1, 1); }
  g.fillStyle = cssc(sil); for (let i = 0; i < 6; i++) { const y = hr - 8 - i * 5; g.fillRect(540 + i * 7, y, 260 - i * 20, 1); }
  for (const [x, top, ww] of DEC_CHIM_SK) { g.fillStyle = cssc(sil); g.fillRect(x - ww / 2, top, ww, hr - top); g.fillRect(x - ww / 2 - 1, top, ww + 2, 3); g.fillStyle = 'rgba(255,150,60,.55)'; g.fillRect(x - ww / 2, top + 3, ww, 2); g.fillStyle = 'rgba(255,190,110,.25)'; g.fillRect(x + ww / 2 - 1, top + 5, 1, (hr - top) * .5); }
  /* a la izquierda: un pueblo en ruinas y el bosque de pinos */
  for (let i = 0; i < 60; i++) { const x = 40 + r() * 420, hh = 6 + r() * 14; g.fillStyle = cssc(sil); g.beginPath(); g.moveTo(x - hh * .3, hr); g.lineTo(x, hr - hh); g.lineTo(x + hh * .3, hr); g.fill(); }
  for (const [x, ww, hh] of [[180, 14, 16], [200, 10, 22], [214, 16, 12], [236, 8, 26]]) { g.fillStyle = cssc(sil2); g.fillRect(x, hr - hh, ww, hh); g.fillStyle = cssc(PAL_SK.noche[0]); g.fillRect(x + 3, hr - hh, 3, 4); g.fillRect(x + ww - 4, hr - hh + 2, 2, 5); }
  DEC_SK.refi = c;
}
/* la refinería viva sobre su telón F (decFondoSK): llamas en las chimeneas, humo con la panza ámbar, reflectores que barren y
   los fogonazos de la artillería lejana en el horizonte */
const decU = p => [(p[0] - W / 2 - SHX) / U, (p[1] - H / 2 - SHY) / U];
function decRefineriaVivaSK(t, F, o = {}) {
  const k = F.k, puff = decTintadoSK([46, 40, 52]), puffA = decTintadoSK([255, 150, 70]);
  ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.imageSmoothingEnabled = false;
  /* el humo de cada chimenea: se tuerce hacia la derecha; la panza, encendida por la llama */
  DEC_CHIM_SK.forEach(([x, top, ww], i) => { for (let j = 0; j < 9; j++) { const per = 9, u = ((t * (.6 + i * .05) / per + j / 9 + i * .13) % 1), p = F.map(x + u * u * 140 + Math.sin(u * 6 + i) * 4, top - u * 90), r = (3 + u * 26) * k;
    ctx.globalAlpha = .55 * (1 - u) * clamp(u * 8); ctx.drawImage(puff, p[0] - r, p[1] - r, r * 2, r * 2); if (u < .35) { ctx.globalAlpha = .4 * (1 - u / .35); ctx.drawImage(puffA, p[0] - r * .8, p[1] - r * .4, r * 1.6, r * 1.2); } } });
  ctx.globalAlpha = 1;
  /* las llamas: tres o cuatro píxeles que bailan */
  DEC_CHIM_SK.forEach(([x, top, ww], i) => { const fl = .6 + .4 * N2(t * 6, i * 3), hh = 4 + fl * 6; for (let j = 0; j < hh; j++) { const wj = Math.max(1, Math.round((ww - 1) * (1 - j / hh) + Math.sin(t * 13 + j + i) * .8)), p = F.map(x - wj / 2 + Math.sin(t * 9 + j * .7 + i) * .7, top - 1 - j);
    ctx.fillStyle = cssc(decRampaSK(PAL_SK.ambar, 1 - j / hh * .8, j, i)); ctx.fillRect(Math.round(p[0]), Math.round(p[1]), Math.ceil(wj * k), Math.ceil(k)); }
    const p = decU(F.map(x, top - 3)); LGT(p[0], p[1], 46 * k / U, '255,150,60', .45 * fl); });
  /* los reflectores */
  ctx.globalCompositeOperation = 'lighter'; for (const [bx, sp, ph] of [[640, .23, 0], [770, .17, 2]]) { const a = -PI / 2 + Math.sin(t * sp + ph) * .65, b = F.map(bx, 230), L = H * 1.2, wd = .035;
    const g = ctx.createLinearGradient(b[0], b[1], b[0] + Math.cos(a) * L, b[1] + Math.sin(a) * L); g.addColorStop(0, 'rgba(200,214,255,.14)'); g.addColorStop(1, 'rgba(200,214,255,0)'); ctx.fillStyle = g;
    ctx.beginPath(); ctx.moveTo(b[0], b[1]); ctx.lineTo(b[0] + Math.cos(a - wd) * L, b[1] + Math.sin(a - wd) * L); ctx.lineTo(b[0] + Math.cos(a + wd) * L, b[1] + Math.sin(a + wd) * L); ctx.fill(); }
  /* la artillería lejana: fogonazos en el horizonte */
  const art = o.artilleria ?? .6; if (art > 0) for (let i = 0; i < 7; i++) { const per = 2.2 + hsh(i, 1) * 3, c = Math.floor((t + hsh(i, 2) * per) / per), a = (t + hsh(i, 2) * per) % per; if (a > .5) continue; const x = 60 + hsh(i, c) * 840, p = F.map(x, 252), q = decU(p), f = Math.exp(-a * 8) * art;
    LGT(q[0], q[1], 60 * k / U, '255,190,120', .6 * f); ctx.fillStyle = `rgba(255,230,180,${f})`; ctx.fillRect(p[0] - k, p[1] - k * 2, k * 2, k * 2); }
  ctx.restore(); T0();
}
/* ---------- la escalera de mano, apoyada en el parapeto ---------- */
function decEscaleraSK(x, z0, z1, y1) { const M = [70, 58, 56]; for (const dx of [-22, 22]) cil3([x + dx, 0, z0], [x + dx, y1, z1], 3, M, { shine: .5 });
  for (let i = 1; i < 8; i++) { const u = i / 8, y = lerp(0, y1, u), z = lerp(z0, z1, u); cil3([x - 22, y, z], [x + 22, y, z], 2, shc(M, -.1)); const p = PJ(x - 22, y - 2, z), q = PJ(x + 22, y - 2, z); ctx.fillStyle = 'rgba(200,214,246,.6)'; ctx.fillRect(p[0], p[1], q[0] - p[0], Math.max(.8 / U, 1.2 * PS(z))); } }
/* ---------- la alambrada de concertina sobre el parapeto y sus piquetes ---------- */
function decConcertinaSK(x0, x1, y, z, R = 34, o = {}) {
  if (z - CAM.z < 40) return; const s = PS(z), st = o.paso ?? 24; ctx.save(); ctx.strokeStyle = o.col || 'rgba(16,18,28,.95)'; ctx.lineWidth = Math.max(.7 / U, 1.3 * s);
  ctx.beginPath(); for (let x = x0; x < x1; x += st) { const c = PJ(x, y - R, z); if (c[0] < -SW / 2 - 50 || c[0] > SW / 2 + 50) continue; for (let i = 0; i <= 10; i++) { const a = i / 10 * TAU, p = PJ(x + Math.sin(a) * st * .55, y - R + Math.cos(a) * R * (.9 + .1 * hsh(x, 1)), z + Math.sin(a) * R * .7); i ? ctx.lineTo(p[0], p[1]) : ctx.moveTo(p[0], p[1]); } } ctx.stroke();
  /* brillo de luna en el alambre */
  ctx.strokeStyle = o.brillo || 'rgba(150,170,220,.35)'; ctx.lineWidth = Math.max(.5 / U, .6 * s); ctx.beginPath(); for (let x = x0; x < x1; x += st) { const p = PJ(x - st * .3, y - R * 1.85, z - R * .3), q = PJ(x + st * .3, y - R * 1.85, z - R * .3); if (p[0] < -SW / 2 - 50 || p[0] > SW / 2 + 50) continue; ctx.moveTo(p[0], p[1]); ctx.lineTo(q[0], q[1]); } ctx.stroke();
  /* piquetes en X */
  ctx.strokeStyle = 'rgba(30,26,34,.95)'; ctx.lineWidth = Math.max(.8 / U, 3 * s); ctx.beginPath(); for (let x = x0 + 60; x < x1; x += 300) { const a = PJ(x - 30, y, z), b = PJ(x + 30, y - R * 2.4, z), c = PJ(x + 30, y, z), d = PJ(x - 30, y - R * 2.4, z); ctx.moveTo(a[0], a[1]); ctx.lineTo(b[0], b[1]); ctx.moveTo(c[0], c[1]); ctx.lineTo(d[0], d[1]); } ctx.stroke(); ctx.restore();
}
/* ---------- la caja de munición ---------- */
function decCajaSK(x, z, y0 = 0, w = 70, h = 40, d = 40, col = [70, 66, 56]) { const B = { x0: x - w / 2, x1: x + w / 2, y0: y0 - h, y1: y0, z0: z - d / 2, z1: z + d / 2 };
  box3(B, { front: shc(col, -.1), top: shc(col, .25), left: shc(col, -.3), right: shc(col, -.35) });
  const p = PJ(x - w * .3, y0 - h * .6, B.z0 - .5), q = PJ(x + w * .3, y0 - h * .35, B.z0 - .5); ctx.fillStyle = 'rgba(200,180,120,.5)'; ctx.fillRect(p[0], p[1], q[0] - p[0], q[1] - p[1]);
  const P = poly3([[B.x0, y0 - h - .6, B.z1], [B.x1, y0 - h - .6, B.z1], [B.x1, y0 - h - .6, B.z0 + 6], [B.x0, y0 - h - .6, B.z0 + 6]]); if (P && CAM.y < y0 - h) { ctx.fillStyle = 'rgba(214,226,250,.85)'; ctx.fill(P); } }
/* ---------- el bidón-brasero ---------- */
function decBraseroSK(t, x, z) { const s = PS(z); cil3([x, 0, z], [x, -70, z], 26, [52, 46, 50], { shine: .6 }); const p = PJ(x, -70, z); ctx.fillStyle = 'rgb(26,20,24)'; ctx.beginPath(); ctx.ellipse(p[0], p[1], 26 * s, 6 * s, 0, 0, TAU); ctx.fill();
  for (let i = 0; i < 5; i++) { const q = PJ(x - 18 + i * 9, -45 - (i % 2) * 14, z - 26); ctx.fillStyle = `rgba(255,${120 + (i * 30) % 80},40,${.6 + .4 * Math.sin(t * 7 + i)})`; ctx.fillRect(q[0], q[1], 4 * s, 3 * s); }
  decFuegoSK(t, x, -66, z, 54, 70, { r: 420 }); decChispasSK(t, x, -110, z, { n: 12 }); decHumoSK(t, x, -150, z + 1, { n: 6, per: 5, h: 320, r: 90, r0: 14, wx: 80, a: .3, col: [50, 50, 60] }); }

function trincheraSK(put_, t, o = {}) {
  decTrincheraPaintSK(); const Q = TRINCHERA_SK, D_ = DEC_SK.tri, ZM = Q.ZM; lightsBegin(); T0();
  const Bs = decBengalasSK(o, 300, 1300, { alto: -1700, cae: 110, dur: 15 }), Ls = Bs.map(b => decBengalaSK(t, b)), L = Ls.find(l => l && !l.sube) || null, Lk = L ? Math.min(1.4, L.k) : 0;
  const far = i => typeof o.faroles === 'function' ? o.faroles(i) : (o.faroles ?? 1), act = o.actores || [];
  /* el cielo, la refinería y el horizonte */
  decCieloSK(t, { resplandor: [{ x: .72 - CAM.x * .00001, a: .32, r: .55 }, { x: .2, a: .12, r: .3, col: [255, 120, 60] }], nubes: .8 });
  const F = decFondoSK(DEC_SK.refi, { hr: 255 / 300, span: 1.7, cx: .58, dist: 80000, relleno: 'rgb(16,20,38)' }); decRefineriaVivaSK(t, F, o);
  /* la bengala brilla en todo el cielo */
  if (L) { const p = toPx(PJ(L.x, L.y, L.z)), R_ = H * 1.3; ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalCompositeOperation = 'screen'; const g = ctx.createRadialGradient(p[0], p[1], 0, p[0], p[1], R_);
    g.addColorStop(0, `rgba(210,222,255,${.55 * Math.min(1, Lk)})`); g.addColorStop(.25, `rgba(150,170,230,${.3 * Math.min(1, Lk)})`); g.addColorStop(1, 'rgba(120,140,210,0)'); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H); ctx.restore(); T0(); }
  /* el campo de fuera, solo si la cámara asoma por encima del parapeto */
  if (CAM.y < Q.CAMPO - 10) { const C = D_.campo; hplane(C, C.x0, C.x1, C.z0, C.z1, Q.CAMPO); if (L) decCharcoSK(L.x, Q.CAMPO, L.z, 2600, [200, 214, 255], .35 * Lk); }
  /* el suelo de la trinchera (nítido) */
  decNitSK(() => hplane(D_.suelo, Q.X0, Q.X1, Q.Z0, ZM, 0));
  /* lo que pinta la luz en el suelo: charcos de los faroles y del brasero; la bengala por encima del parapeto y las sombras */
  Q.FAROLES.forEach((x, i) => { const k = far(i) * parpadeo(t, i + 3, 'vela'); decCharcoSK(x, 0, 560, 230, [255, 170, 80], .3 * k); });
  if (o.brasero !== false) decCharcoSK(Q.BRASERO[0], 0, Q.BRASERO[1], 340, [255, 150, 60], .3 * (.9 + .1 * Math.sin(t * 13)));
  if (L) { /* hasta dónde llega la sombra del parapeto: el rayo desde la luz rozando la cresta de los sacos */
    const yp = Q.YS + 10, s_ = -L.y / (yp - L.y), zs = L.z + s_ * (ZM - L.z), zl = Math.min(ZM, zs);
    if (zl > CAM.z + 20) { const P = poly3([[Q.X0, -.4, zl], [Q.X1, -.4, zl], [Q.X1, -.4, CAM.z + 15], [Q.X0, -.4, CAM.z + 15]]); if (P) { const a = PJ(0, 0, zl), b = PJ(0, 0, CAM.z + 60), g = ctx.createLinearGradient(0, a[1], 0, b[1]);
      g.addColorStop(0, `rgba(170,190,250,${.5 * Lk})`); g.addColorStop(.08, `rgba(150,170,240,${.36 * Lk})`); g.addColorStop(1, `rgba(120,140,220,${.16 * Lk})`); ctx.save(); ctx.globalCompositeOperation = 'screen'; ctx.fillStyle = g; ctx.fill(P); ctx.restore(); } }
    /* la franja en sombra, al pie del parapeto (su borde avanza mientras la bengala baja) */
    if (ZM > Math.max(zl, CAM.z + 15)) { const P2 = poly3([[Q.X0, -.5, ZM], [Q.X1, -.5, ZM], [Q.X1, -.5, Math.max(zl, CAM.z + 15)], [Q.X0, -.5, Math.max(zl, CAM.z + 15)]]); if (P2) { ctx.fillStyle = `rgba(6,8,20,${.4 * Math.min(1, Lk)})`; ctx.fill(P2); } }
    /* la línea de la sombra, nítida (el borde del parapeto proyectado) */
    const sh = [[Q.ESCALERA, 580, 170, 50], [Q.BRASERO[0], Q.BRASERO[1], 80, 54], ...Q.CAJAS.map(([x, z, up]) => [x, z, up ? 80 : 40, 70]), ...Q.FAROLES.map(x => [x + 20, 600, 150, 12]), ...act.map(a => [a[0], a[1], a[2] ?? 140, a[3] ?? 40])];
    decSombrasSK(L, sh.filter(s => s[1] < zl), { a: .6 * Math.min(1, Lk) }); }
  /* ---- la lista de profundidad ---- */
  /* la pared del parapeto, los sacos encima y la banqueta */
  put_(ZM + 2, () => { decNitSK(() => vplane(D_.muro, [Q.X0, ZM], [Q.X1, ZM], Q.YT, 0)); rinconSombra([Q.X0, ZM], [Q.X1, ZM], { h: 30, d: 40, a: .35 });
    if (L) { const yp = Q.YS + 10; /* la cresta de los sacos, encendida desde atrás (contraluz) */ const a = PJ(Q.X0, yp - 26, ZM + 14), b = PJ(Q.X1, yp - 26, ZM + 14); ctx.save(); ctx.globalCompositeOperation = 'screen'; ctx.fillStyle = `rgba(220,230,255,${.5 * Lk})`; ctx.fillRect(a[0], a[1], b[0] - a[0], Math.max(1 / U, 3 * PS(ZM))); ctx.restore(); } });
  put_(ZM + 12, () => decNitSK(() => vplane(D_.sacos, [Q.X0, ZM + 10], [Q.X1, ZM + 10], Q.YT - 56, Q.YT + 1)));
  put_(ZM - 1, () => { const B = Q.BANQUETA; box3({ x0: Q.X0, x1: Q.X1, y0: B.y, y1: 0, z0: B.z0, z1: B.z1 }, { front: [58, 50, 54], top: [120, 132, 168] }); const a = PJ(Q.X0, B.y, B.z0), b = PJ(Q.X1, B.y, B.z0); ctx.fillStyle = 'rgba(190,206,240,.5)'; ctx.fillRect(a[0], a[1], b[0] - a[0], Math.max(1 / U, 1.5 * PS(B.z0))); });
  /* la alambrada de fuera (silueta contra el cielo) */
  put_(ZM + 120, () => decConcertinaSK(Q.X0, Q.X1, Q.YT - 40, ZM + 120, 32));
  /* los postes del revestimiento */
  for (let x = Q.X0 + 120; x < Q.X1; x += 240) { if (Math.abs(PJ(x, 0, ZM)[0]) > SW / 2 + 60) continue; put_(ZM - 2, () => { box3({ x0: x - 7, x1: x + 7, y0: Q.YT - 14, y1: 0, z0: ZM - 12, z1: ZM }, { front: [56, 48, 52], left: [40, 34, 38], right: [40, 34, 38], top: [160, 176, 214] });
    const p = PJ(x - 7, Q.YT - 14, ZM - 12), q = PJ(x + 7, Q.YT - 10, ZM - 12); ctx.fillStyle = 'rgb(176,192,230)'; ctx.fillRect(p[0], p[1], q[0] - p[0], q[1] - p[1]); }); }
  /* faroles colgados de los postes */
  Q.FAROLES.forEach((x, i) => put_(ZM - 14, () => { const k = far(i) * parpadeo(t, i + 3, 'vela'), sw = Math.sin(t * 1.3 + i) * .06, top = PJ(x, -132, ZM - 14), s = PS(ZM - 14), c = PJ(x + Math.sin(sw) * 18, -116, ZM - 14);
    ctx.strokeStyle = 'rgb(30,26,30)'; ctx.lineWidth = Math.max(.7 / U, 1 * s); ctx.beginPath(); ctx.moveTo(top[0], top[1]); ctx.lineTo(c[0], c[1]); ctx.stroke();
    ctx.save(); ctx.imageSmoothingEnabled = false; ctx.globalAlpha = 1; ctx.drawImage(D_.farol, c[0] - 5.2 * s, c[1], 10.4 * s, 16.9 * s); ctx.restore();
    if (k > .02) { const g = c[1] + 9 * s; LGT(c[0], g, 300 * s, '255,170,80', .6 * k); LGF(c[0], g, 26 * s, '255,220,160', .55 * k); LGT(c[0], g + 40 * s, 120 * s, '255,190,110', .3 * k); } }));
  /* la escalera, las cajas y el brasero */
  put_(600, () => decEscaleraSK(Q.ESCALERA, 560, ZM - 4, Q.YS + 10));
  for (const [x, z, up] of Q.CAJAS) put_(z - (up ? 1 : 0), () => { if (!up) sombraContacto(x - 40, x + 40, z - 24, z + 24, { a: .5 }); decCajaSK(x, z, up ? -40 : 0); });
  if (o.brasero !== false) put_(Q.BRASERO[1], () => { sombraContacto(Q.BRASERO[0] - 30, Q.BRASERO[0] + 30, Q.BRASERO[1] - 20, Q.BRASERO[1] + 20, { round: true, a: .55 }); decBraseroSK(t, Q.BRASERO[0], Q.BRASERO[1]); });
  /* la bengala, en su sitio (detrás del parapeto, si baja mucho, la tapan los sacos) */
  Bs.forEach((b, i) => { if (Ls[i]) put_(Ls[i].z, () => decBengalaDibSK(t, Ls[i], b)); });
  /* explosiones más allá del parapeto (la loma): o.explosiones [[t, x, z(, fuerza)], …] */
  for (const e of o.explosiones || []) decExplosionSK(put_, t, e, { flash: e[3] ?? 1 });
  if (o.temblor !== false && o.explosiones) tiembleSK(t, o.explosiones);
  if (L) { const p = PJ(L.x, L.y, L.z); LGT(p[0], p[1], 3200 * PS(L.z), '200,214,255', .5 * Math.min(1, Lk)); }
  /* la nieve que cae, por capas en la lista (brilla cerca de la bengala) */
  const lz = L ? (() => { const p = toPx(PJ(L.x, L.y, L.z)); return { x: p[0], y: p[1], r: H * 1.1, k: .7 * Math.min(1, Lk) }; })() : null;
  nieveSK(t, { k: o.nieve ?? .7, put: put_, luz: lz, viento: 40 });
  /* el velo de noche (a todo: decorado y personajes) y la luz por encima */
  const fin = decCierreSK(o, { tono: [214, 222, 246], antesLuz: () => { const g = (o.grado ?? 1) * (1 - .3 * Math.min(1, Lk)); tint([110, 128, 190], .55 * g); if (L) tint([200, 210, 240], .05 * Lk + (L.a < 1.4 ? .25 * (1 - (L.a - 1.1) / .3) : 0), 'screen'); } });
  const luz = (x, y, z) => { let k = 0, col = [255, 170, 80]; Q.FAROLES.forEach((fx, i) => { const d = Math.hypot(x - fx, z - 600, y + 116); k = Math.max(k, far(i) * clamp(1 - d / 320) * .8); });
    if (o.brasero !== false) { const d = Math.hypot(x - Q.BRASERO[0], z - Q.BRASERO[1]); if (clamp(1 - d / 420) > k) { k = clamp(1 - d / 420); col = [255, 150, 60]; } }
    if (L) { const yp = Q.YS + 10, ya = y + (L.y - y) * (ZM - z) / Math.max(1, L.z - z), sombra = ya > yp, kb = decBengalaLuzSK(L, x, y, z) * (sombra ? .25 : 1); if (kb > k) { k = kb; col = [214, 226, 255]; } }
    return { k, col }; };
  return decConItemsSK({ fin, luz, bengala: L, F }, put_, t, o);
}

/* =====================================================================
   ENCUADRES Y BANCO DE PRUEBAS
   DEC_ENC_SK[sitio][plano] = argumentos de cEnc(x, z, ps, yc, sy, cz, cy) (o un objeto de camSet). decPruebaSK(sitio, t, o) dibuja el
   decorado con su plano o.plano (o el primero), un SKI de muestra y su luz: sirve como window.__prueba mientras no hay escenas.
   ===================================================================== */
const DEC_ENC_SK = {
  nadie: { general: [0, 800, 1.1, -80, 90, -1600, -160], medio: [0, 800, 2.6, -75, 40, 200, -110], bajo: [0, 800, 1.7, -70, 170, -500, -45], canon: [262, 1250, 2.4, -60, 80, 500, -120] },
  ruinas: { general: [150, 1400, .55, -500, 60, -900, -420], caida: [-330, 1010, 2.2, -60, 60, 300, -110], pedestal: [60, 1380, 3.4, -80, 30, 900, -120], huecos: [-700, 2590, 2.1, -100, 20, 1200, -100], runas: [150, 1400, 1.0, -260, 40, 300, -160] },
  loma: { general: [0, 620, .55, -150, 210, -1300, -150], grua: [0, 620, .72, -200, 200, -700, -330], contrapicado: [20, 620, 3.4, -100, 70, 300, -30], circulo: [0, 620, 1.6, -80, 120, -100, -150] },
  almacen: { pasillo: [-10, 640, 2.2, -60, 120, -60, -70], fondo: [-10, 1240, .8, -220, 90, -60, -160], frasco: [150, 820, 6, -100, 30, 560, -110], reloj: [-120, 700, 4.5, -170, 0, 380, -150], brilla: [10, 640, 2.2, -60, 60, -260, -110] },
  trinchera: { general: [0, 480, 1.25, -90, 70, -1400, -115], medio: [0, 480, 3.0, -75, 40, -120, -100], cielo: [200, 480, 1.7, -170, 150, -700, -90], bengala: [150, 460, 1.0, -260, 200, -900, -70], alto: [0, 480, 1.3, -60, 120, -1300, -260] },
};
function decPruebaSK(sitio, t, o = {}) {
  const E = DEC_ENC_SK[sitio], pl = (o.plano && typeof o.plano === 'object') ? o.plano : E[o.plano] || Object.values(E)[0]; camSet(Array.isArray(pl) ? cEnc(...pl) : pl); fill('#000');
  const fn = { trinchera: trincheraSK, nadie: typeof tierraNadieSK === 'function' ? tierraNadieSK : null, ruinas: typeof ruinasSK === 'function' ? ruinasSK : null,
    loma: typeof lomaSK === 'function' ? lomaSK : null, almacen: typeof almacenSK === 'function' ? almacenSK : null }[sitio];
  if (!fn) return; const sk = o.ski || [[0, 480]];
  fn(put, t, { ...o, actores: sk.map(([x, z]) => [x, z, 140, 40]), items: (put_, tt, D) => { if (o.extra) o.extra(put_, tt, D); for (const [x, z, f] of sk) put_(z, () => { if (typeof pxDraw === 'function' && typeof SKI !== 'undefined') pxDraw('ski', f || { vista: 'tres4', anim: 'reposo', i: 0 }, x, 0, z); }); } });
}

/* =====================================================================
   PIEZAS EN PÍXELES PINTADAS CON PRIMITIVAS (y el alfa endurecido: o está o no está)
   ===================================================================== */
function decDuroSK(c, lim = 110) { const g = c.getContext('2d'), im = g.getImageData(0, 0, c.width, c.height), d = im.data; for (let i = 3; i < d.length; i += 4) d[i] = d[i] > lim ? 255 : 0; g.putImageData(im, 0, 0); return c; }
function decPiezaSK(w, h, f) { const c = mk(w, h), g = c.getContext('2d'); g.imageSmoothingEnabled = false; f(g, w, h, (x, y, ww, hh, col) => { g.fillStyle = typeof col === 'string' ? col : cssc(col); g.fillRect(Math.round(x), Math.round(y), Math.round(ww), Math.round(hh)); }); return decDuroSK(c); }
function decRestosPaintSK() {
  if (DEC_SK.restos) return; const N = [196, 212, 240], NS = [120, 138, 180], K = [16, 16, 24], HI = [44, 44, 56], HI2 = [70, 72, 88], MA = [58, 46, 44], MA2 = [86, 68, 60];
  const R = {};
  /* el cañón de campaña volcado: la cureña patas arriba, una rueda al aire, el tubo atravesado (debajo cabe un trasgo) */
  R.canon = decPiezaSK(92, 52, (g, w, h, F) => {
    g.save(); g.translate(46, 40); g.rotate(-.22); F(-44, -7, 70, 12, K); F(-43, -6, 68, 10, HI); F(-43, -6, 68, 3, HI2); F(-43, 2, 68, 2, [30, 30, 40]); F(18, -9, 10, 16, K); F(19, -8, 8, 14, HI); F(-46, -5, 4, 8, [10, 10, 14]); g.restore();
    F(30, 8, 40, 9, K); F(31, 9, 38, 7, MA); F(31, 9, 38, 2, MA2);                                                       /* la cureña */
    g.strokeStyle = cssc(K); g.lineWidth = 2; g.beginPath(); g.arc(70, 12, 11, 0, TAU); g.stroke(); g.strokeStyle = cssc(MA2); g.lineWidth = 1; g.beginPath(); g.arc(70, 12, 10, 0, TAU); g.stroke();
    for (let i = 0; i < 8; i++) { const a = i / 8 * TAU + .3; g.beginPath(); g.moveTo(70, 12); g.lineTo(70 + Math.cos(a) * 10, 12 + Math.sin(a) * 10); g.stroke(); } F(68, 10, 4, 4, K);
    g.strokeStyle = cssc(K); g.lineWidth = 2; g.beginPath(); g.arc(24, 44, 11, PI * 1.05, PI * 1.95); g.stroke();       /* la otra rueda, medio enterrada */
    /* (la nieve amontonada va aparte, en R.canonNieve: así el cañón se puede levantar sin llevársela) */
    F(-2 + 30, 7, 38, 2, N); F(4, 25, 22, 2, N); });
  /* la rueda rota medio enterrada, el casco, la caja reventada, el tocón quemado, la espada clavada, el carro destrozado */
  R.canonNieve = decPiezaSK(92, 12, (g, w, h, F) => { g.fillStyle = cssc(NS); g.beginPath(); g.ellipse(46, 12, 48, 9, 0, PI, TAU); g.fill(); for (let x = 6; x < 86; x += 3) F(x, 12 - Math.sqrt(Math.max(0, 1 - ((x - 46) / 48) ** 2)) * 9 - (Math.sin(x * .3) + 1), 3, 2, N); });
  R.rueda = decPiezaSK(34, 22, (g, w, h, F) => { g.strokeStyle = cssc(MA); g.lineWidth = 3; g.beginPath(); g.arc(17, 20, 14, PI, TAU * .93); g.stroke(); g.lineWidth = 1.5; for (let i = 0; i < 4; i++) { const a = PI + i / 4 * PI + .3; g.beginPath(); g.moveTo(17, 20); g.lineTo(17 + Math.cos(a) * 13, 20 + Math.sin(a) * 13); g.stroke(); } F(0, 19, 34, 3, NS); F(2, 18, 30, 1, N); });
  R.casco = decPiezaSK(14, 8, (g, w, h, F) => { F(2, 2, 10, 4, HI); F(1, 5, 12, 2, K); F(3, 1, 8, 1, HI2); F(0, 7, 14, 1, NS); F(4, 1, 5, 1, N); });
  R.caja = decPiezaSK(30, 18, (g, w, h, F) => { F(2, 6, 22, 12, MA); F(2, 6, 22, 2, MA2); F(13, 4, 3, 14, K); F(24, 9, 5, 9, [40, 32, 32]); F(4, 9, 6, 2, [150, 130, 90]); F(0, 16, 30, 2, NS); F(2, 5, 12, 1, N); g.save(); g.translate(26, 8); g.rotate(.6); F(0, 0, 10, 2, MA); g.restore(); });
  R.tocon = decPiezaSK(40, 70, (g, w, h, F) => { F(16, 20, 8, 50, K); F(17, 20, 3, 50, HI); g.strokeStyle = cssc(K); g.lineWidth = 2; for (const [x0, y0, x1, y1] of [[20, 30, 6, 12], [20, 26, 34, 10], [21, 44, 34, 34], [6, 12, 3, 4], [34, 10, 37, 2]]) { g.beginPath(); g.moveTo(x0, y0); g.lineTo(x1, y1); g.stroke(); } F(10, 66, 22, 4, NS); F(16, 19, 6, 1, N); });
  R.espada = decPiezaSK(10, 34, (g, w, h, F) => { F(4, 8, 2, 24, [150, 160, 180]); F(4, 8, 1, 24, [210, 220, 240]); F(1, 6, 8, 2, [90, 80, 70]); F(4, 0, 2, 6, [70, 50, 40]); F(3, -1, 4, 2, [150, 120, 60]); F(0, 31, 10, 3, NS); });
  R.carro = decPiezaSK(80, 40, (g, w, h, F) => { g.save(); g.translate(40, 22); g.rotate(.18); F(-34, -6, 62, 12, K); F(-33, -5, 60, 10, MA); for (let x = -33; x < 27; x += 8) F(x, -5, 1, 10, [40, 30, 30]); F(-30, -12, 4, 8, MA); F(20, -14, 4, 10, MA); g.restore();
    g.strokeStyle = cssc(K); g.lineWidth = 2; g.beginPath(); g.arc(18, 30, 9, 0, TAU); g.stroke(); g.beginPath(); g.arc(62, 33, 9, PI, TAU); g.stroke(); F(0, 36, 80, 4, NS); F(8, 34, 60, 2, N); });
  /* el puesto de los Escarcheros: bloques de hielo con troneras y un farol azul */
  R.puesto = decPiezaSK(120, 64, (g, w, h, F) => { for (let y = 14; y < 60; y += 8) for (let x = 6 + ((y / 8) % 2) * 6; x < 114; x += 13) { F(x, y, 12, 7, [52, 74, 110]); F(x, y, 12, 2, [96, 124, 170]); F(x + 10, y, 2, 7, [30, 44, 74]); }
    F(30, 24, 16, 5, [10, 16, 30]); F(74, 24, 16, 5, [10, 16, 30]); F(2, 8, 116, 6, [150, 170, 210]); for (let x = 4; x < 116; x += 5) F(x, 14, 2, 3 + (x * 7) % 5, [130, 160, 210]); F(58, 3, 4, 5, [90, 180, 255]); g.fillStyle = cssc(NS); g.beginPath(); g.ellipse(60, 64, 64, 8, 0, PI, TAU); g.fill(); });
  R.estacaX = null;
  DEC_SK.restos = R; DEC_SK.restosS = Object.fromEntries(Object.entries(R).filter(([, c]) => c).map(([k, c]) => [k, decSprSK(c, 2.6)]));
}

/* =====================================================================
   2 · LA TIERRA DE NADIE (tierraNadieSK): cráteres, alambradas, nieve sucia, humo y restos, bajo la luna (o al alba).
   Planta (cm): campo abierto, suelo y 0 (x ±6000, z hasta 16000). La acción, en z 600–1300 (D1: los personajes en z 800, el carro en 1040).
   Alambradas en z 1700 (dos tramos, con un paso en x −500…500), 2900 y 4300. El cañón volcado en o.canon [x, z] (por defecto [262, 1250]):
   Pim, atrapado debajo, en (x − 22, z + 8) (detrás del tubo). El puesto de los Escarcheros en (900, 5200); el carro que arde en (−1600, 3600).
   o: { explosiones: [[t, x, z(, fuerza)], …] (fogonazo, bola, nieve y tierra que suben y caen, humo, la mancha quemada y el temblor),
        bengala (t0 | {t, x, z}), alba (0…1: amanecer), canon ([x, z] | false), canonAlza (0…1: SKI levanta el extremo de la rueda; tiembla y suelta nieve), nieve (.55), humo (1), actores, items, temblor, post, tono }
   ===================================================================== */
const NADIE_SK = { X0: -6000, X1: 6000, ZN: [-1500, 3200], ZF: [3200, 16000], GENTE: [600, 1300], CANON: [262, 1250], PUESTO: [900, 5200], FUEGO: [-1600, 3600],
  ALAMBRADAS: [[1700, -2800, -500], [1700, 500, 2900], [2900, -2000, 1700], [4300, -3600, 3400]],
  RESTOS: [['rueda', -900, 1450], ['casco', 520, 700], ['caja', 1500, 1200], ['tocon', -2300, 2300], ['tocon', 2600, 3300], ['espada', -380, 1150], ['casco', -1500, 900], ['rueda', 1900, 2500], ['caja', -700, 2600], ['tocon', 300, 4800], ['espada', 1200, 2100], ['casco', 150, 2000]],
  CRATERES: [[-1300, 1100, 150], [1100, 800, 120], [-300, 2300, 220], [1800, 1800, 170], [-2600, 1500, 200], [2700, 1000, 160], [600, 3000, 260], [-1700, 2900, 180], [-500, 400, 110], [2300, 2700, 140], [-3400, 2600, 240], [3500, 2200, 210], [100, -300, 100]] };
function decNadiePaintSK() {
  if (DEC_SK.nad) return; decRestosPaintSK(); const Q = NADIE_SK, r = mulberry32(4101);
  const crat = Q.CRATERES.slice(); for (let i = 0; i < 70; i++) crat.push([lerp(-9000, 9000, r()), lerp(3200, 15500, r()), 120 + r() * 260]);
  /* el valor de la nieve (0 sombra … 1 luz) y el barro (0…1) en un punto del suelo */
  const campo = (x, z) => { let v = .6 + N2(x * .0012, z * .0012) * .16 + N2(x * .02, z * .02) * .08 + N2(x * .006, z * .012) * .08, m = clamp((N2(x * .003 + 7, z * .003) - .25) * 2.2) * .6;
    /* rodadas y pisadas: franjas sucias a lo largo de z */ m = Math.max(m, clamp(1 - Math.abs(((x + N2(z * .002, 3) * 300) % 700 + 700) % 700 - 350) / 26) * .5 * clamp((N2(z * .004, x * .001) + .3) * 2));
    for (const [cx, cz, cr] of crat) { const dx = x - cx, dz = (z - cz) * 1.15, d = Math.hypot(dx, dz) / cr; if (d > 1.7) continue;
      if (d < .82) { v = .3 + d * .25 + (dx / cr) * .22 - (dz / cr) * .12 + N2(x * .03, z * .03) * .1; m = Math.max(m, .55 - d * .3); } else if (d < 1.08) { v = .82 - (dx / cr) * .25 + (dz / cr) * .12; m = Math.max(m, .2); } else { v -= .1 * (1.7 - d); m = Math.max(m, .5 * (1.7 - d) * (N2(x * .01, z * .01) + .6)); } }
    return [clamp(v), clamp(m)]; };
  const pinta = (x0, x1, z0, z1, cm, alba) => { const w = Math.round((x1 - x0) / cm), h = Math.round((z1 - z0) / cm), NV = alba ? PAL_SK.nieveAlba : PAL_SK.nieve, BR = alba ? [[40, 30, 40], [64, 48, 56], [90, 70, 76], [120, 96, 98]] : PAL_SK.barro;
    return decPixSK(w, h, (px, py) => { const x = x0 + px * cm, z = z1 - py * cm, [v, m] = campo(x, z); return m > .45 + decDitSK(px, py) * .2 ? decRampaSK(BR, v * .9 + .1, px, py) : decRampaSK(NV, v, px, py); }); };
  const cerca = [Q.X0 / 2, Q.X1 / 2, Q.ZN[0], Q.ZN[1]], lejos = [-9000, 9000, Q.ZF[0], Q.ZF[1]];
  DEC_SK.nad = { cerca: decTexSK(pinta(...cerca, 2.6, 0), 2.6), cercaA: decTexSK(pinta(...cerca, 2.6, 1), 2.6), lejos: decTexSK(pinta(...lejos, 12, 0), 12), lejosA: decTexSK(pinta(...lejos, 12, 1), 12), cerc: cerca, lej: lejos };
  /* las huellas y las manchas de ceniza, a mano sobre la nieve de cerca */
  for (const T of [DEC_SK.nad.cerca, DEC_SK.nad.cercaA]) { const g = T.g; for (let i = 0; i < 1400; i++) { const x = r() * T.c.width, y = r() * T.c.height; g.fillStyle = `rgba(20,18,26,${.25 + r() * .3})`; g.fillRect(x | 0, y | 0, 2, 1); } }
  decRefineriaPaintSK();
}
/* una alambrada: piquetes en X, tres hilos combados con púas y rollos de concertina a trozos */
function decAlambradaSK(z, xa, xb, t, seed) {
  if (z - CAM.z < 30) return; const s = PS(z); ctx.save(); ctx.lineCap = 'butt';
  const posts = []; for (let x = xa; x <= xb; x += 300) posts.push([x + (hsh(x, seed) - .5) * 60, -(110 + hsh(x, seed + 1) * 30), (hsh(x, seed + 2) - .5) * .3]);
  for (const [x, h, inc] of posts) { const b = PJ(x, 0, z), tp = PJ(x + inc * 60, h, z); if (tp[0] < -SW / 2 - 400 || tp[0] > SW / 2 + 400) continue; ctx.strokeStyle = 'rgb(26,22,28)'; ctx.lineWidth = Math.max(1 / U, 5 * s);
    ctx.beginPath(); ctx.moveTo(b[0] - 16 * s, b[1]); ctx.lineTo(tp[0] + 14 * s, tp[1]); ctx.moveTo(b[0] + 16 * s, b[1]); ctx.lineTo(tp[0] - 14 * s, tp[1]); ctx.stroke(); ctx.fillStyle = 'rgba(200,214,244,.8)'; ctx.fillRect(tp[0] - 4 * s, tp[1] - 1.5 * s, 8 * s, 2 * s); }
  ctx.strokeStyle = 'rgba(20,20,28,.9)'; ctx.lineWidth = Math.max(.6 / U, 1.2 * s);
  for (const f of [.3, .6, .9]) { ctx.beginPath(); for (let i = 0; i < posts.length - 1; i++) { if (hsh(i, seed + f * 9) < .12) continue; const [x0, h0] = posts[i], [x1, h1] = posts[i + 1], a = PJ(x0, h0 * f, z), b = PJ(x1, h1 * f, z), m = PJ((x0 + x1) / 2, (h0 + h1) / 2 * f + 18 + f * 10, z);
    ctx.moveTo(a[0], a[1]); ctx.quadraticCurveTo(m[0], m[1], b[0], b[1]); for (let k = 1; k < 6; k++) { const u = k / 6, q = [(1 - u) * (1 - u) * a[0] + 2 * u * (1 - u) * m[0] + u * u * b[0], (1 - u) * (1 - u) * a[1] + 2 * u * (1 - u) * m[1] + u * u * b[1]]; ctx.moveTo(q[0] - 3 * s, q[1] - 3 * s); ctx.lineTo(q[0] + 3 * s, q[1] + 3 * s); ctx.moveTo(q[0] + 3 * s, q[1] - 3 * s); ctx.lineTo(q[0] - 3 * s, q[1] + 3 * s); ctx.moveTo(b[0], b[1]); } } ctx.stroke(); }
  ctx.restore();
  for (let i = 0; i < posts.length - 1; i += 2) if (hsh(i, seed + 5) < .6) decConcertinaSK(posts[i][0], posts[i + 1][0], 0, z - 20, 30, { paso: 26, col: 'rgba(22,22,30,.9)' });
}
/* niebla y humo bajos que derivan sobre el campo (bocanadas grandes, horneadas) */
function decBancosHumoSK(put_, t, k, col) { if (k < .01) return; const img = decTintadoSK(col);
  for (let i = 0; i < 6; i++) { const h = q => hsh(i, q + 70), z = 900 + h(1) * 5200, span = 9000, x = ((h(2) * span + t * (14 + h(3) * 20)) % span) - span / 2, r = 380 + h(4) * 500, y = -r * .25;
    put_(z + 1, () => { if (z - CAM.z < 60) return; const p = PJ(x, y, z), s = PS(z), rr = r * s; if (p[0] + rr * 1.6 < -SW / 2 || p[0] - rr * 1.6 > SW / 2) return; ctx.globalAlpha = .22 * k * (.7 + .3 * Math.sin(t * .2 + i)); ctx.drawImage(img, p[0] - rr * 1.6, p[1] - rr * .5, rr * 3.2, rr); ctx.globalAlpha = 1; }); } }

function tierraNadieSK(put_, t, o = {}) {
  decNadiePaintSK(); const Q = NADIE_SK, Dn = DEC_SK.nad, RS = DEC_SK.restosS, al = clamp(o.alba ?? 0), noche = 1 - al; lightsBegin(); T0();
  const EX = o.explosiones || []; if (o.temblor !== false && EX.length) tiembleSK(t, EX);
  const Bs = decBengalasSK(o, 0, 2600, { alto: -2300, cae: 120, dur: 16 }), Ls = Bs.map(b => decBengalaSK(t, b)), L = Ls.find(l => l && !l.sube) || null, Lk = L ? Math.min(1.4, L.k) : 0;
  const canon = o.canon === false ? null : (o.canon || Q.CANON), act = o.actores || [];
  /* cielo y horizonte */
  decCieloSK(t, { alba: al, resplandor: [{ x: .72, a: .3 * noche, r: .5 }, ...(al > 0 ? [{ x: .85, a: .55 * al, r: .7, col: [255, 170, 120] }] : [])], nubes: .7, lunaY: .5 });
  const F = decFondoSK(DEC_SK.refi, { hr: 255 / 300, span: 1.7, cx: .58, dist: 80000, relleno: 'rgb(16,20,38)' }); decRefineriaVivaSK(t, F, { artilleria: (o.artilleria ?? .8) * (1 - al * .7) });
  if (al > 0) { ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalCompositeOperation = 'screen'; const hy = decHorSK(), g = ctx.createLinearGradient(0, hy - H * .4, 0, hy); g.addColorStop(0, 'rgba(255,170,130,0)'); g.addColorStop(1, `rgba(255,170,130,${.35 * al})`); ctx.fillStyle = g; ctx.fillRect(0, hy - H * .4, W, H * .4); ctx.restore(); T0(); }
  if (L) { const p = toPx(PJ(L.x, L.y, L.z)), R_ = H * 1.4; ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalCompositeOperation = 'screen'; const g = ctx.createRadialGradient(p[0], p[1], 0, p[0], p[1], R_); g.addColorStop(0, `rgba(210,222,255,${.5 * Math.min(1, Lk)})`); g.addColorStop(.3, `rgba(150,170,230,${.22 * Math.min(1, Lk)})`); g.addColorStop(1, 'rgba(120,140,210,0)'); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H); ctx.restore(); T0(); }
  /* el suelo: lejos (suave) y cerca (nítido); al alba se funde con su versión rosada */
  const lj = Dn.lej, cc = Dn.cerc;
  if (CAM.z < cc[2] + 60) hplane(Dn.lejos, lj[0], lj[1], CAM.z - 200, cc[2] + 2, 0);   /* la cámara muy atrás: más nieve hasta sus pies */
  if (al < 1) hplane(Dn.lejos, lj[0], lj[1], lj[2], lj[3], 0); if (al > 0) hplane(Dn.lejosA, lj[0], lj[1], lj[2], lj[3], 0, al < 1 ? { a: al } : {});
  decNitSK(() => { if (al < 1) hplane(Dn.cerca, cc[0], cc[1], cc[2], cc[3], 0); if (al > 0) hplane(Dn.cercaA, cc[0], cc[1], cc[2], cc[3], 0, al < 1 ? { a: al } : {}); });
  /* las manchas quemadas de las explosiones, la luz de la bengala en el suelo y sus sombras */
  for (const e of EX) decQuemadoSK(t, e);
  if (L) { decCharcoSK(L.x, 0, L.z, 2400, [190, 206, 255], .55 * Math.min(1, Lk));
    const sh = [...act.map(a => [a[0], a[1], a[2] ?? 140, a[3] ?? 40]), ...Q.RESTOS.map(([k, x, z]) => [x, z, k === 'tocon' ? 170 : k === 'espada' ? 80 : 40, k === 'tocon' ? 24 : 40]), ...(canon ? [[canon[0], canon[1], 90, 160]] : [])];
    for (const [z, xa, xb] of Q.ALAMBRADAS) for (let x = xa; x <= xb; x += 300) sh.push([x, z, 120, 10]);
    decSombrasSK(L, sh, { a: .62 }); }
  /* el fuego del carro: charco */
  decCharcoSK(Q.FUEGO[0], 0, Q.FUEGO[1], 600, [255, 150, 60], .35 * (.85 + .15 * Math.sin(t * 9)));
  /* ---- la lista de profundidad ---- */
  for (const [z, xa, xb] of Q.ALAMBRADAS) put_(z, () => decAlambradaSK(z, xa, xb, t, z * .01));
  for (const [k, x, z] of Q.RESTOS) put_(z, () => { decBillSK(RS[k], x, 0, z); });
  put_(Q.PUESTO[1], () => { decBillSK(RS.puesto, Q.PUESTO[0], 4, Q.PUESTO[1]); const p = PJ(Q.PUESTO[0] + 8, -150, Q.PUESTO[1]); LGT(p[0], p[1], 400 * PS(Q.PUESTO[1]), '90,170,255', .5 * (.85 + .15 * Math.sin(t * 3))); });
  put_(Q.FUEGO[1], () => { const [x, z] = Q.FUEGO; decBillSK(RS.carro, x, 4, z); decFuegoSK(t, x - 20, -40, z - 2, 90, 120, { r: 700 }); decFuegoSK(t + .37, x + 50, -30, z - 3, 60, 80, { r: 400, seed: 3 }); decChispasSK(t, x, -120, z - 4, { n: 14, h: 260, wx: 60 }); });
  put_(Q.FUEGO[1] + 2, () => decHumoSK(t, Q.FUEGO[0] + 10, -160, Q.FUEGO[1] + 2, { n: 12, per: 8, h: 1600, r: 420, r0: 60, wx: 700, a: .55, col: [44, 44, 54] }));
  if (canon) { const alza = clamp(o.canonAlza ?? 0), mueve = alza > .001 && alza < .999, jit = mueve ? 1 : 0;
    put_(canon[1] - 6, () => { sombraContacto(canon[0] - 110, canon[0] + 110, canon[1] - 30, canon[1] + 30, { a: .45 * (1 - alza * .4) });
      /* o.canonAlza 0…1: SKI levanta el extremo de la rueda (gira sobre el pie izquierdo), con su temblor */
      const rot = -alza * .42 + jit * Math.sin(t * 41) * .012, dx = jit * Math.sin(t * 53) * 1.5;
      decBillSK(RS.canon, canon[0] + dx, 4 - 8 * 2.6 + 8 - alza * 6, canon[1] - 6, alza > 0 ? { rot, px: -100, py: 0 } : {}); decBillSK(RS.canonNieve, canon[0], 3, canon[1] - 7);
      /* la nieve que se le cae de encima mientras sube */
      if (mueve) { const s = PS(canon[1]); for (let i = 0; i < 16; i++) { const per = .7 + hsh(i, 1) * .4, u = ((t + hsh(i, 2) * per) % per) / per, fx = lerp(-90, 110, hsh(i, 3)), ang = rot, x0 = canon[0] - 108 + (fx + 108) * Math.cos(ang), y0 = -60 - 30 * hsh(i, 4) + (fx + 108) * Math.sin(ang) * 1;
        const p = PJ(x0 + u * 14 * (hsh(i, 5) - .5), Math.min(0, y0 + 490 * u * u * .5), canon[1] - 10), sz = Math.max(1 / U, (3 + hsh(i, 6) * 5) * s); ctx.fillStyle = cssc(PAL_SK.nieve[4 + (i % 2)], 1 - u * .5); ctx.fillRect(p[0] - sz / 2, p[1] - sz / 2, sz, sz * .8); } } }); }
  decBancosHumoSK(put_, t, (o.humo ?? 1) * (1 - al * .4), al > .5 ? [150, 130, 150] : [70, 78, 100]);
  for (const e of EX) decExplosionSK(put_, t, e, { flash: e[3] ?? 1 });
  Bs.forEach((b, i) => { if (Ls[i]) put_(Ls[i].z, () => decBengalaDibSK(t, Ls[i], b)); });
  if (L) { const p = PJ(L.x, L.y, L.z); LGT(p[0], p[1], 3600 * PS(L.z), '200,214,255', .55 * Math.min(1, Lk)); }
  const lz = L ? (() => { const p = toPx(PJ(L.x, L.y, L.z)); return { x: p[0], y: p[1], r: H * 1.1, k: .7 * Math.min(1, Lk) }; })() : null;
  nieveSK(t, { k: o.nieve ?? (.55 * noche + .15 * al), put: put_, luz: lz, viento: 55 });
  const fin = decCierreSK(o, { tono: al > .5 ? [255, 236, 226] : [214, 222, 246], antesLuz: () => { const g = (o.grado ?? 1) * (1 - .3 * Math.min(1, Lk));
    tint(mixc([110, 128, 190], [235, 200, 205], al), (.55 - .3 * al) * g); if (L && L.a < 1.4) tint([220, 226, 250], .25 * (1 - (L.a - 1.1) / .3), 'screen'); } });
  const luz = (x, y, z) => { let k = 0, col = [255, 150, 60]; const d = Math.hypot(x - Q.FUEGO[0], z - Q.FUEGO[1]); k = clamp(1 - d / 900) * .8;
    for (const e of EX) { const a = t - e[0]; if (a >= 0 && a < .8) { const kk = Math.exp(-a * 5) * clamp(2000 / Math.max(300, Math.hypot(x - e[1], z - e[2]))); if (kk > k) { k = kk; col = [255, 200, 130]; } } }
    if (L) { const kb = decBengalaLuzSK(L, x, y, z); if (kb > k) { k = kb; col = [214, 226, 255]; } } if (al > 0 && .5 * al > k) { k = .5 * al; col = [255, 190, 150]; } return { k, col }; };
  return decConItemsSK({ fin, luz, bengala: L, canon, pim: canon ? [canon[0] - 22, canon[1] + 8] : null }, put_, t, o);
}

/* =====================================================================
   3 · LA GRIETA (grietaSK(t, t0, o)): la nieve que cede y la caída a oscuras. Va ENCIMA del cuadro ya hecho (después de fin()).
   t0 … o.cae (t0 + 2,4): las grietas se abren desde el punto (o.x, o.z en el mundo, con la cámara de la escena; si no, o.px/o.py en
   fracción de pantalla, por defecto .5 / .72), la nieve se hunde y, al final, se abre el agujero negro.
   o.cae … o.oscuro (cae + 2,2): la caída vista desde abajo: la boca de luz arriba que se aleja, paredes de hielo que suben a toda
   velocidad y terrones de nieve que caen con él. Después: oscuridad, con la boca lejana arriba y unos copos en su haz.
   ===================================================================== */
/* las grietas en el suelo nevado alrededor de (x, z): ramas quebradas que corren hacia fuera a saltos; al final, el agujero */
function decGrietasSueloSK(t, t0, cae, x, z) {
  if (z - CAM.z < 20 || t < t0) return; const u = clamp((t - t0) / (cae - t0)), e = 1 - Math.pow(1 - u, 2), s = PS(z), lw = Math.max(1 / U, 1.6 * s);
  /* la nieve se hunde: sombra que crece */
  const pts0 = Array.from({ length: 18 }, (_, k) => { const an = k / 18 * TAU, r = 150 * (.4 + .7 * e) * (.8 + .3 * hsh(k, 5)); return [x + Math.cos(an) * r, -.6, z + Math.sin(an) * r * .8]; }), P0 = poly3(pts0);
  if (P0) { const c = PJ(x, 0, z), g = ctx.createRadialGradient(c[0], c[1], 0, c[0], c[1], 170 * s); g.addColorStop(0, `rgba(8,10,22,${.5 * e})`); g.addColorStop(1, 'rgba(8,10,22,0)'); ctx.fillStyle = g; ctx.fill(P0); }
  ctx.save(); ctx.lineCap = 'square'; ctx.lineJoin = 'miter';
  for (let i = 0; i < 10; i++) { const ang = i / 10 * TAU + hsh(i, 2) * .5, Lm = 70 + hsh(i, 3) * 110, L_ = Lm * clamp(e * 1.2 - hsh(i, 4) * .3); if (L_ <= 0) continue;
    let px = x, pz = z, an = ang; const P = [[px, pz]]; for (let k = 1, d = 0; d < L_; k++) { const st = Math.min(L_ - d, 10 + hsh(i, k) * 14); an += (hsh(i, k + 9) - .5) * 1.0; px += Math.cos(an) * st; pz += Math.sin(an) * st; d += st; P.push([px, pz]); }
    const q = P.map(([a, b]) => PJ(a, -.8, b)); ctx.strokeStyle = 'rgba(206,220,250,.6)'; ctx.lineWidth = lw; ctx.beginPath(); q.forEach(([X, Y], k) => k ? ctx.lineTo(X, Y - lw) : ctx.moveTo(X, Y - lw)); ctx.stroke();
    ctx.strokeStyle = 'rgba(6,8,18,.95)'; ctx.lineWidth = lw * (1 + e * 1.4); ctx.beginPath(); q.forEach(([X, Y], k) => k ? ctx.lineTo(X, Y) : ctx.moveTo(X, Y)); ctx.stroke(); }
  /* el agujero, en el último medio segundo, con los bordes que se desmoronan */
  const hu = decSegSK(t, cae - .55, cae); if (hu > 0) { const R1 = 120 * sm(hu), H_ = Array.from({ length: 22 }, (_, k) => { const an = k / 22 * TAU, rr = R1 * (.8 + .35 * hsh(k, 7)); return [x + Math.cos(an) * rr, -.9, z + Math.sin(an) * rr * .8]; }); decPolySK(H_, 'rgb(2,3,8)');
    for (let k = 0; k < 16; k++) { const an = hsh(k, 11) * TAU, rr = R1 * (.6 + hsh(k, 12) * .5), f = sm(decSegSK(t, cae - .5 + hsh(k, 13) * .3, cae)), p = PJ(x + Math.cos(an) * rr, f * 40, z + Math.sin(an) * rr * .8), sz = (6 + hsh(k, 14) * 9) * s; ctx.fillStyle = cssc(PAL_SK.nieve[3 + (k % 3)], 1 - f * .7); ctx.fillRect(p[0] - sz / 2, p[1] - sz / 2, sz, sz * .7); } }
  ctx.restore();
}
function grietaSK(t, t0, o = {}) {
  const cae = o.cae ?? t0 + 2.4, osc = o.oscuro ?? cae + 2.2, a = t - t0; if (a < 0) return;
  /* con o.put y el punto en el mundo, las grietas van al suelo de la lista (por debajo de los personajes) */
  if (t < cae && o.x != null && o.z != null) { if (o.put) o.put(o.z + 3, () => decGrietasSueloSK(t, t0, cae, o.x, o.z)); else decGrietasSueloSK(t, t0, cae, o.x, o.z); return; }
  if (o.put) return;
  ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0);
  const cx = W * (o.px ?? .5), cy = H * (o.py ?? .72), sq = .3, esc = H / 720;
  if (t < cae) {
    /* sin punto en el mundo: grietas finas en pantalla */
    const u = clamp(a / (cae - t0)), e = 1 - Math.pow(1 - u, 2), px = Math.max(1, Math.round(esc * 1.5)); ctx.lineCap = 'square';
    for (let i = 0; i < 9; i++) { const ang = i / 9 * TAU + hsh(i, 2) * .5, L_ = (60 + hsh(i, 3) * 90) * esc * clamp(e * 1.15 - hsh(i, 4) * .25); if (L_ <= 0) continue;
      let x = cx, y = cy, an = ang; const pts = [[x, y]]; for (let k = 1, d = 0; d < L_; k++) { const st = Math.min(L_ - d, (8 + hsh(i, k) * 10) * esc); an += (hsh(i, k + 9) - .5) * .9; x += Math.cos(an) * st; y += Math.sin(an) * st * sq; d += st; pts.push([x, y]); }
      for (const [col, lw, dy] of [['rgba(200,216,250,.5)', px, -px], ['rgba(6,8,16,.9)', px * (1 + e), 0]]) { ctx.strokeStyle = col; ctx.lineWidth = lw; ctx.beginPath(); pts.forEach(([X, Y], k) => k ? ctx.lineTo(X, Y + dy) : ctx.moveTo(X, Y + dy)); ctx.stroke(); } }
    const hu = decSegSK(t, cae - .55, cae); if (hu > 0) { const R1 = 90 * esc * sm(hu); ctx.fillStyle = 'rgb(2,3,8)'; ctx.beginPath(); for (let k = 0; k <= 20; k++) { const an = k / 20 * TAU, rr = R1 * (.8 + .35 * hsh(k, 7)); k ? ctx.lineTo(cx + Math.cos(an) * rr, cy + Math.sin(an) * rr * sq) : ctx.moveTo(cx + Math.cos(an) * rr, cy + Math.sin(an) * rr * sq); } ctx.fill(); }
  } else {
    /* la caída: mezcla rápida desde el cuadro de la escena */
    const f = t - cae, mez = clamp(f / .25), fin_ = t >= osc, ff = fin_ ? osc - cae : f, dur = osc - cae;
    ctx.globalAlpha = mez; ctx.fillStyle = 'rgb(2,3,8)'; ctx.fillRect(0, 0, W, H); ctx.globalAlpha = 1;
    /* la boca: un recorte de cielo de luna arriba, cada vez más pequeño y más lejos */
    const lej = 1 + ff * 2.6 + ff * ff * 1.4, bx = W * .5 + Math.sin(ff * 1.3) * W * .03, by = H * (.12 + .05 / lej), br = H * .42 / lej, luzB = fin_ ? .7 : 1;
    ctx.save(); ctx.globalAlpha = mez * luzB; ctx.fillStyle = 'rgb(120,146,206)'; ctx.beginPath(); for (let k = 0; k <= 24; k++) { const an = k / 24 * TAU, rr = br * (.75 + .4 * hsh(k, 21)); k ? ctx.lineTo(bx + Math.cos(an) * rr * 1.5, by + Math.sin(an) * rr * .55) : ctx.moveTo(bx + Math.cos(an) * rr * 1.5, by + Math.sin(an) * rr * .55); } ctx.fill();
    const gb = ctx.createRadialGradient(bx, by, 0, bx, by, br * 3); gb.addColorStop(0, 'rgba(150,176,230,.45)'); gb.addColorStop(1, 'rgba(150,176,230,0)'); ctx.globalCompositeOperation = 'screen'; ctx.fillStyle = gb; ctx.fillRect(bx - br * 3, by - br * 3, br * 6, br * 6); ctx.restore();
    /* el haz que entra por la boca */
    ctx.save(); ctx.globalCompositeOperation = 'screen'; const gh = ctx.createLinearGradient(0, by, 0, H); gh.addColorStop(0, `rgba(130,160,220,${.16 * mez * luzB})`); gh.addColorStop(.6, `rgba(130,160,220,${.04 * mez * luzB})`); gh.addColorStop(1, 'rgba(130,160,220,0)'); ctx.fillStyle = gh; ctx.beginPath(); ctx.moveTo(bx - br * 1.1, by); ctx.lineTo(bx + br * 1.1, by); ctx.lineTo(bx + br * 3 + W * .08, H); ctx.lineTo(bx - br * 3 - W * .08, H); ctx.fill(); ctx.restore();
    if (!fin_) {
      /* las paredes de hielo que suben a toda velocidad (rayas) y los terrones que caen con él */
      const v = H * (1.6 + f * 2.2), pz = Math.max(2, Math.round(H / 240));
      for (let i = 0; i < 90; i++) { const side = i % 2 ? 1 : -1, x = W * .5 + side * W * (.16 + Math.pow(hsh(i, 1), .7) * .36), y = ((hsh(i, 2) * H * 1.6 - f * v) % (H * 1.6) + H * 1.6) % (H * 1.6) - H * .3, l = H * (.08 + hsh(i, 3) * .2) * (1 + f);
        ctx.fillStyle = cssc(PAL_SK.hielo[1 + (i % 3)], .5 * mez); ctx.fillRect(Math.round(x), Math.round(y), pz * (1 + (i % 3)), l); }
      for (let i = 0; i < 16; i++) { const h = q => hsh(i, q + 30), x = W * (.25 + h(1) * .5) + Math.sin(f * 3 + i) * W * .02, y = H * (.2 + h(2) * .7) + (f * (60 + h(3) * 120)) * H / 720, sz = (6 + h(4) * 18) * H / 720;
        ctx.save(); ctx.translate(x, y); ctx.rotate(f * (2 + h(5) * 4)); ctx.fillStyle = cssc(PAL_SK.nieve[2 + (i % 4)], mez); ctx.fillRect(-sz / 2, -sz / 2, sz, sz * .7); ctx.fillStyle = cssc(PAL_SK.nieve[5], mez); ctx.fillRect(-sz / 2, -sz / 2, sz, Math.max(1, sz * .2)); ctx.restore(); }
      /* el golpe del final: un fogonazo blanco que se va a negro */
      const gol = decSegSK(t, osc - .12, osc); if (gol > 0) { ctx.fillStyle = `rgba(0,0,0,${gol})`; ctx.fillRect(0, 0, W, H); }
    } else {
      /* oscuridad: la boca lejana y unos copos que caen dentro de su haz */
      const e2 = t - osc, k = clamp(e2 / 1.2), pz = Math.max(1, Math.round(H / 360)); ctx.fillStyle = `rgba(0,0,0,${1 - k * .85})`; ctx.fillRect(0, 0, W, H);
      for (let i = 0; i < 18; i++) { const per = 3 + hsh(i, 1) * 2, u = ((t + hsh(i, 2) * per) % per) / per, x = bx + (hsh(i, 3) - .5) * W * .3 * u + Math.sin(t + i) * 6, y = by + u * H * .8; ctx.fillStyle = `rgba(220,230,255,${.6 * k * (1 - u)})`; ctx.fillRect(Math.round(x), Math.round(y), pz, pz); }
    }
  }
  ctx.restore(); T0();
}

/* =====================================================================
   4 · LAS RUINAS (ruinasSK): la cueva de hielo, antigua y enorme, con luz azul. Columnas nórdicas con runas que se encienden con
   o.runas (t0), los Huecos (estatuas de éter negro con forma de gente, en los nichos de un muro tallado) y el pedestal con la máscara.
   Planta (cm), la nave en el eje x 150: suelo y 0 de z −400 a 5200, paredes en x −1500 y 1800 que se pierden en la oscuridad (no hay
   techo: la negrura y los carámbanos). Columnas (radio 75) en x −550 y 850, z 700 y 1900; más allá del muro, en 3200, 3900 y 4600.
   El pedestal en (150, 1400): gradas hasta y −28 y el pilar tallado hasta y −92 (la máscara encima, en y −92…−118).
   SKI cae en (−330, 1010) (un haz de luna entra por la grieta del techo) y se arrastra hasta (−40, 1330). La salida, en (−900, 1900).
   El muro de los Huecos en z 2600: dos tramos (x −1500…−120 y 420…1800) con diez nichos; por el hueco del centro se ve la cueva seguir.
   o: { runas (t0), mascara (true: está en el pedestal), ojos (0…1, los ojos de la máscara encendidos), grieta (1: el haz de la grieta),
        items, actores, post, tono, niebla (1) }.  Devuelve también D.pedestal = [x, z, alto] y D.huecos = [[x, z], …].
   ===================================================================== */
const RUINAS_SK = { AX: 150, X0: -1500, X1: 1800, Z0: -400, Z1: 5200, PED: [150, 1400, 92], CAE: [-330, 1010], JUNTO: [-40, 1330], SALIDA: [-900, 1900], MURO: 2600, HUECO: [-120, 420],
  COLS: [[-550, 700], [850, 700], [-550, 1900], [850, 1900], [-550, 3200], [850, 3200], [-550, 3900], [850, 3900], [-550, 4600], [850, 4600]],
  NICHOS: [-1350, -1080, -810, -540, -270, 690, 960, 1230, 1500, 1720] };
/* runas en píxeles (5 × 7), de aire futhark */
const DEC_RUNAS_SK = [['#....', '##...', '#.#..', '#..#.', '#....', '#....', '#....'], ['#...#', '#..#.', '#.#..', '##...', '#....', '#....', '#....'], ['..#..', '..#..', '#.#.#', '.###.', '..#..', '..#..', '..#..'],
  ['#...#', '##.##', '#.#.#', '#...#', '#...#', '#...#', '#...#'], ['.#...', '.##..', '.#.#.', '.#..#', '.#.#.', '.##..', '.#...'], ['#...#', '.#.#.', '..#..', '.#.#.', '#...#', '.....', '.....'],
  ['..#..', '.#.#.', '#...#', '.#.#.', '..#..', '..#..', '..#..'], ['#....', '#.#..', '#..#.', '#.#..', '#....', '#....', '#....']];
function decRunaSK(g, x, y, i, col, k = 1) { const R = DEC_RUNAS_SK[i % DEC_RUNAS_SK.length]; g.fillStyle = col; R.forEach((row, j) => [...row].forEach((c, q) => { if (c === '#') g.fillRect(Math.round(x + q * k), y + j, Math.max(1, Math.round(k)), 1); })); }
function decRuinasPaintSK() {
  if (DEC_SK.rui) return; const Q = RUINAS_SK, r = mulberry32(5101), P = PAL_SK.piedra, I = PAL_SK.hielo;
  /* el suelo: losas grandes, gastadas, con hielo pulido en vetas y nieve donde cae la grieta */
  const fw = Math.round((Q.X1 - Q.X0) / 2.6), fh = Math.round((Q.Z1 - Q.Z0) / 2.6);
  const suelo = decPixSK(fw, fh, (x, y) => { const X = Q.X0 + x * 2.6, Z = Q.Z1 - y * 2.6, bx = Math.floor((X + 3000) / 140 + (Math.floor((Z + 3000) / 140) % 2) * .5), bz = Math.floor((Z + 3000) / 140);
    const ux = (((X + 3000) / 140 + (bz % 2) * .5) % 1), uz = ((Z + 3000) / 140) % 1, junta = ux < .025 || uz < .025; let v = .42 + hsh(bx, bz) * .2 + N2(X * .01, Z * .01) * .1 + N2(x * .3, y * .3) * .05 - (junta ? .3 : 0);
    if (ux > .9 || uz > .9) v -= .05; let c = decRampaSK(P, v, x, y);
    const ice = N2(X * .0018 + 3, Z * .0018); if (ice > .15) { const k = (ice - .15) * 3; c = decRampaSK(I, clamp(.25 + k * .4 + (Math.abs(((X - Z * .4) % 90) + 90) % 90 < 4 ? .35 : 0), 0, .8), x, y); }
    const ds = Math.hypot(X - Q.CAE[0], (Z - Q.CAE[1]) * 1.3); if (ds < 330 + N2(X * .02, Z * .02) * 90) c = decRampaSK(PAL_SK.nieve, .55 + (1 - ds / 330) * .35 + N2(x * .2, y * .2) * .1, x, y);
    const dp = Math.hypot(X - Q.PED[0], Z - Q.PED[1]); if (dp < 300 && dp > 175 && Math.abs(((Math.atan2(Z - Q.PED[1], X - Q.PED[0]) * 12 / PI) % 1) - .5) < .07) c = decRampaSK(P, .1, x, y);   /* el círculo tallado alrededor del pedestal */
    if (Math.abs(dp - 290) < 3) c = decRampaSK(P, .12, x, y);
    return c; });
  /* el muro tallado (el de los Huecos): sillares enormes con escarcha y una cenefa de nudos; arriba se pierde en la negrura */
  const negrura = (c, x, y, Y, h) => { const f = clamp((Y - 90) / (h * .62)); return f > 0 && f * 1.15 > decDitSK(x, y) * .6 + f * .4 ? mixc(c, [3, 5, 10], clamp(f * 1.25)) : c; };
  const muro = (w, h, seed) => decPixSK(w, h, (x, y) => { const Y = h - y, row = Math.floor(Y / 22), off = (row % 2) * 17, bx = Math.floor((x + off) / 34), u = ((x + off) % 34) / 34, vv = (Y % 22) / 22;
    let v = .26 + hsh(bx + seed, row) * .16 + N2(x * .06 + seed, y * .06) * .1 - ((u < .04 || vv < .06) ? .2 : 0) + (vv > .85 ? .06 : 0);
    let c = decRampaSK(P, v, x, y);
    if (Y > 112 && Y < 128) { const q = (x % 16), k = (Y - 112); c = decRampaSK(P, (q === 0 || k === 0 || k === 15) ? .08 : .38 + Math.sin((q + k) * .8) * .16, x, y); }   /* la cenefa de nudos */
    if (N2(x * .1, y * .1 + seed) > .45 && vv > .72) c = decRampaSK(I, .45, x, y);   /* escarcha en las juntas */
    return negrura(c, x, y, Y, h); });
  /* las paredes de la cueva: roca natural con mantos de hielo que brillan por dentro, chorreones y grietas; arriba, la negrura */
  const cueva = (w, h, seed) => decPixSK(w, h, (x, y) => { const Y = h - y, rk = FBM(x * .012 + seed, y * .018, 4), cr = Math.abs(N2(x * .04 + seed, y * .02)) < .02;
    let c = decRampaSK(P, .18 + rk * .35 + N2(x * .15, y * .15) * .05 - (cr ? .15 : 0), x, y);
    const m = FBM(x * .0045 + seed + 5, y * .007, 3) + (Y < 160 ? .1 : 0); if (m > .12) { const st = N2(x * .25 + seed, y * .012) * .12; c = decRampaSK(I, clamp(.12 + (m - .12) * 1.6 + st + (Math.abs(N2(x * .5, y * .02)) < .05 ? .15 : 0), 0, .75), x, y); }
    return negrura(c, x, y, Y, h); });
  const H_ = 460;
  /* columna: fuste con sombreado de cilindro (luz azul de la izquierda), bandas de runas y nudos; arriba, la negrura */
  const cw = 58, ch = 540, colBase = decPixSK(cw, ch, (x, y) => { const u = (x + .5) / cw * 2 - 1, sh = Math.sqrt(Math.max(0, 1 - u * u)), Y = ch - y, lit = clamp(.15 + sh * .55 - u * .3);
    let v = lit + N2(x * .2, y * .05) * .06 + (x % 7 === 0 ? -.06 : 0); const band = [[70, 92], [250, 272], [430, 448]].find(([a, b]) => Y >= a && Y < b);
    if (band) v -= .08 + ((Y - band[0]) % 4 === 0 ? .08 : 0);
    let c = decRampaSK(P, v * .85, x, y); if (N2(x * .3 + 9, y * .3) > .5 && (y % 9) < 2) c = decRampaSK(I, .4, x, y);
    const fade = clamp((Y - 120) / (ch * .7)); if (fade > 0 && fade * 1.15 > decDitSK(x, y) * .6 + fade * .4) c = mixc(c, [3, 5, 10], clamp(fade * 1.25)); return c; });
  /* las runas de la columna: talladas (oscuras) y su capa encendida (ámbar) aparte */
  const colRun = mk(cw, ch), gr = colRun.getContext('2d'), gb = colBase.getContext('2d');
  for (const [a, b] of [[70, 92], [250, 272], [430, 448]]) { const y = ch - b + 2; [[-.6, 1], [0, 2], [.6, 1]].forEach(([u, k], i) => { const x = (u + 1) / 2 * cw - 2.5 * k; for (const dy of [0, 1]) { decRunaSK(gb, x, y + dy + (i === 1 ? 0 : 3), i + a, 'rgb(8,12,22)', k); } for (let j = 0; j < 7; j++) for (const dy of [0, 1]) { const R_ = DEC_RUNAS_SK[(i + a) % DEC_RUNAS_SK.length][j]; [...R_].forEach((c, q) => { if (c === '#') { gr.fillStyle = 'rgb(255,196,96)'; gr.fillRect(Math.round(x + q * k), y + (i === 1 ? 0 : 3) + j * 2 + dy, Math.max(1, Math.round(k)), 1); } }); } }); }
  /* el pilar del pedestal con sus runas, y la máscara */
  const pil = decPixSK(26, 26, (x, y) => decRampaSK(P, .3 + (x < 3 ? .2 : 0) + N2(x * .3, y * .3) * .08 + (y < 2 ? .25 : 0), x, y)), pilRun = mk(26, 26); { const g1 = pil.getContext('2d'), g2 = pilRun.getContext('2d'); for (let i = 0; i < 3; i++) { decRunaSK(g1, 3 + i * 7, 9, i * 3 + 1, 'rgb(8,12,22)'); decRunaSK(g2, 3 + i * 7, 9, i * 3 + 1, 'rgb(255,200,110)'); } }
  const mascara = decPixSK(14, 18, (x, y) => { const u = (x - 6.5) / 6.8, v = (y - 8) / 9.4; if (u * u + v * v * (v > 0 ? 1.25 : 1) > 1) return null; const ojo = [3.5, 9.5].some(ex => Math.hypot(x - ex, y - 7) < 1.9);
    if (ojo) return [18, 12, 16]; const sh = clamp(.75 - u * .25 - v * .15 + (Math.abs(u) > .8 ? -.25 : 0)); if (y === 12 && x > 4 && x < 9) return [150, 140, 150]; return decRampaSK([[150, 156, 176], [200, 206, 222], [236, 238, 246], [255, 255, 255]], sh, x, y); });
  const ojos = decPixSK(14, 18, (x, y) => [3.5, 9.5].some(ex => Math.hypot(x - ex, y - 7) < 1.6) ? [255, 170, 70] : null);
  /* los Huecos: seis posturas de gente en éter negro, con el borde violeta */
  const huecos = [0, 1, 2, 3, 4, 5].map(k => { const c = mk(30, 70), g = c.getContext('2d'); g.fillStyle = '#000'; const E = (x, y, rx, ry, a = 0) => { g.beginPath(); g.ellipse(x, y, rx, ry, a, 0, TAU); g.fill(); }, Lm = (x0, y0, x1, y1, w) => { g.lineWidth = w; g.lineCap = 'round'; g.strokeStyle = '#000'; g.beginPath(); g.moveTo(x0, y0); g.lineTo(x1, y1); g.stroke(); };
    const ar = [[[9, 22, 6, 40], [21, 22, 24, 40]], [[9, 22, 13, 31], [21, 22, 17, 31]], [[9, 22, 4, 6], [21, 22, 26, 6]], [[9, 22, 7, 38], [21, 22, 15, 30]], [[9, 22, 8, 40], [21, 22, 22, 40]], [[9, 22, 12, 34], [21, 22, 18, 34]]][k];
    const kneel = k === 4 || k === 5, by = kneel ? 14 : 0;
    E(15, 10 + by + (k === 4 ? 2 : 0), 4.5, 5.5); Lm(15, 16 + by, 15, 18 + by, 4); E(15, 30 + by, 6.5, 12); for (const [a, b, cc, d] of ar) Lm(a, b + by, cc, d + by * (k === 2 ? 0 : 1), 3.4);
    if (!kneel) { Lm(12, 40, 11, 68, 4.6); Lm(18, 40, 19 + (k === 3 ? 3 : 0), 68, 4.6); } else { Lm(12, 52, 8, 60, 4.6); Lm(8, 60, 18, 66, 4.4); Lm(18, 52, 22, 64, 4.6); }
    decDuroSK(c); const im = g.getImageData(0, 0, 30, 70), d = im.data, A = (x, y) => x < 0 || y < 0 || x >= 30 || y >= 70 ? 0 : d[(y * 30 + x) * 4 + 3];
    const out = new Uint8ClampedArray(d.length); for (let y = 0; y < 70; y++) for (let x = 0; x < 30; x++) { const i = (y * 30 + x) * 4; if (!d[i + 3]) continue; let col = PAL_SK.eter[1];
      if (!A(x - 1, y) || !A(x, y - 1)) col = PAL_SK.eter[4]; else if (!A(x - 2, y) || !A(x, y - 2)) col = PAL_SK.eter[3]; else if (!A(x + 1, y)) col = PAL_SK.eter[2];
      if (x === 13 + (y % 9 === 0 ? 1 : 0) && y > 24 && y < 40) col = PAL_SK.eter[2];   /* el vacío del pecho: un surco más oscuro */
      if (hsh(x, y + k * 70) < .015) col = PAL_SK.eter[5];
      out[i] = col[0]; out[i + 1] = col[1]; out[i + 2] = col[2]; out[i + 3] = 255; }
    g.putImageData(new ImageData(out, 30, 70), 0, 0); return decSprSK(c, 2.6); });
  /* el nicho: arco oscuro tallado (se pinta en el muro al dibujar) y los carámbanos de la bóveda perdida */
  DEC_SK.rui = { suelo: decTexSK(suelo, 2.6), muroL: decTexSK(cueva(Math.round(5600 / 2.6), H_, 3), 2.6), muroF: decTexSK(cueva(Math.round(3300 / 2.6), H_, 9), 2.6), muroH: decTexSK(muro(Math.round(3300 / 2.6), H_, 7), 2.6), col: colBase, colRun, pil, pilRun, mascara, ojos, huecos };
}
/* una columna: plinto (box3), fuste (lienzo nítido) y sus runas encendidas k (0…1) */
function decColumnaSK(x, z, k, t, i) {
  if (z - CAM.z < 30) return; const R = DEC_SK.rui, s = PS(z), rr = 75;
  box3({ x0: x - 100, x1: x + 100, y0: -46, y1: 0, z0: z - 100, z1: z + 100 }, { front: [30, 42, 64], top: [56, 76, 108], left: [20, 28, 46], right: [22, 30, 50] });
  box3({ x0: x - 86, x1: x + 86, y0: -70, y1: -46, z0: z - 86, z1: z + 86 }, { front: [40, 54, 80], top: [70, 92, 126], left: [26, 36, 56], right: [28, 38, 58] });
  const a = PJ(x - rr, -70 - 1404, z), b = PJ(x + rr, -70, z); ctx.save(); ctx.imageSmoothingEnabled = false; ctx.drawImage(R.col, a[0], a[1], b[0] - a[0], b[1] - a[1]);
  if (k > .01) { ctx.globalCompositeOperation = 'lighter'; ctx.globalAlpha = clamp(k); ctx.drawImage(R.colRun, a[0], a[1], b[0] - a[0], b[1] - a[1]); ctx.globalAlpha = 1;
    for (const yb of [-70 - 210, -70 - 680, -70 - 1140]) { const p = PJ(x, yb, z - rr); LGT(p[0], p[1], 150 * s, '255,170,70', .45 * k); LGF(p[0], p[1], 60 * s, '255,200,120', .25 * k); } }
  ctx.restore();
}
/* el encendido de una runa: parpadea al prender y luego respira */
const decRunaKSK = (t, t0) => { const a = t - t0; if (a < 0) return 0; if (a < .45) return (Math.floor(a * 26) % 3 ? .9 : .2) * (a / .45); return .82 + .18 * Math.sin(t * 2.1 + t0 * 7); };

function ruinasSK(put_, t, o = {}) {
  decRuinasPaintSK(); const Q = RUINAS_SK, R = DEC_SK.rui, [px, pz, ph] = Q.PED; lightsBegin(); T0();
  const t0r = o.runas, kr = i => t0r == null ? 0 : decRunaKSK(t, t0r + .55 + i * .38), kPed = t0r == null ? 0 : decRunaKSK(t, t0r), ojos = clamp(o.ojos ?? 0);
  /* el orden: las del pedestal primero, luego las columnas de más cerca a más lejos */
  const orden = Q.COLS.map((c, i) => [i, Math.hypot(c[0] - px, c[1] - pz)]).sort((a, b) => a[1] - b[1]).map(a => a[0]), rango = new Map(orden.map((ci, k) => [ci, Math.floor(k / 2)]));
  /* la negrura de arriba y un brillo azul muy hondo al fondo */
  fill('rgb(3,5,10)'); { const p = toPx(PJ(Q.AX, -300, Q.Z1)), rg = H * .9; ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); const g = ctx.createRadialGradient(p[0], p[1], 0, p[0], p[1], rg); g.addColorStop(0, 'rgba(40,90,150,.45)'); g.addColorStop(1, 'rgba(40,90,150,0)'); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H); ctx.restore(); T0(); }
  /* el suelo y las paredes */
  decNitSK(() => hplane(R.suelo, Q.X0, Q.X1, Q.Z0, Q.Z1, 0));
  put_(Q.Z1 + 1, () => { vplane(R.muroF, [Q.X0, Q.Z1], [Q.X1, Q.Z1], -1770, 0); const p = toPx(PJ(Q.AX, -500, Q.Z1)), rg = H * .8; ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalCompositeOperation = 'screen'; const g = ctx.createRadialGradient(p[0], p[1], 0, p[0], p[1], rg); g.addColorStop(0, 'rgba(60,130,200,.55)'); g.addColorStop(.4, 'rgba(40,90,160,.2)'); g.addColorStop(1, 'rgba(40,90,160,0)'); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H); ctx.restore(); T0(); });
  put_(Q.Z1, () => { decParedSK(R.muroL, Q.X0, Q.Z0, Q.Z1, -1770, 0, 1, { lejos: 9000 }); decParedSK(R.muroL, Q.X1, Q.Z0, Q.Z1, -1770, 0, -1, { lejos: 9000 }); });
  /* el muro de los Huecos (dos tramos con su cara y su canto) y los nichos con sus estatuas */
  const ZM_ = Q.MURO; for (const [xa, xb] of [[Q.X0, Q.HUECO[0]], [Q.HUECO[1], Q.X1]]) put_(ZM_ + 40, () => { const u0 = (xa - Q.X0) / (Q.X1 - Q.X0), u1 = (xb - Q.X0) / (Q.X1 - Q.X0); decNitSK(() => vplane(R.muroH, [xa, ZM_], [xb, ZM_], -1770, 0, { u0, u1 }));
    const ex = xa === Q.X0 ? xb : xa; decPolySK([[ex, -1770, ZM_], [ex, -1770, ZM_ + 80], [ex, 0, ZM_ + 80], [ex, 0, ZM_]], 'rgb(14,20,34)'); rinconSombra([xa, ZM_], [xb, ZM_], { h: 60, d: 80, a: .45 }); });
  Q.NICHOS.forEach((nx, i) => { put_(ZM_ + 20, () => { const s = PS(ZM_), a = PJ(nx - 85, -260, ZM_ - 1), b = PJ(nx + 85, 0, ZM_ - 1), c = PJ(nx, -260, ZM_ - 1);
      ctx.fillStyle = 'rgb(6,8,16)'; ctx.beginPath(); ctx.moveTo(a[0], b[1]); ctx.lineTo(a[0], c[1]); ctx.arc(c[0], c[1], 85 * s, PI, TAU); ctx.lineTo(b[0], b[1]); ctx.fill(); ctx.strokeStyle = 'rgba(90,130,190,.45)'; ctx.lineWidth = Math.max(1 / U, 3 * s); ctx.stroke();
      const g = ctx.createLinearGradient(0, c[1], 0, b[1]); g.addColorStop(0, 'rgba(60,110,180,.12)'); g.addColorStop(1, 'rgba(60,110,180,0)'); ctx.fillStyle = g; ctx.fill();
      decBillSK(R.huecos[(i * 5 + 1) % 6], nx, 0, ZM_ - 10); const p = PJ(nx, -150, ZM_ - 12); LGT(p[0], p[1], 120 * s, '150,90,230', .12 + .06 * Math.sin(t * .8 + i)); }); });
  /* las columnas */
  Q.COLS.forEach(([x, z], i) => put_(z - 100, () => decColumnaSK(x, z, kr(rango.get(i)), t, i)));
  /* el pedestal: gradas redondas, el pilar con runas, la máscara y su haz de luz */
  put_(pz - 120, () => { for (const [rr, y0, y1, col] of [[170, -14, 0, [34, 46, 70]], [140, -28, -14, [44, 58, 86]]]) { const top = Array.from({ length: 28 }, (_, k) => { const an = k / 28 * TAU; return [px + Math.cos(an) * rr, y0, pz + Math.sin(an) * rr * .9]; });
      const front = Array.from({ length: 15 }, (_, k) => { const an = k / 14 * PI; return [px + Math.cos(an) * rr, y0, pz - Math.sin(an) * rr * .9]; }), side = front.concat(front.slice().reverse().map(p => [p[0], y1, p[2]]));
      decPolySK(side, cssc(shc(col, -.3))); decPolySK(top, cssc(col)); }
    box3({ x0: px - 32, x1: px + 32, y0: -ph, y1: -28, z0: pz - 32, z1: pz + 32 }, { front: [46, 62, 92], left: [30, 40, 62], right: [32, 44, 66], top: [86, 110, 150] });
    const a = PJ(px - 32, -ph, pz - 32), b = PJ(px + 32, -28, pz - 32); ctx.save(); ctx.imageSmoothingEnabled = false; ctx.drawImage(R.pil, a[0], a[1], b[0] - a[0], b[1] - a[1]);
    if (kPed > .01) { ctx.globalCompositeOperation = 'lighter'; ctx.globalAlpha = kPed; ctx.drawImage(R.pilRun, a[0], a[1], b[0] - a[0], b[1] - a[1]); ctx.globalAlpha = 1; } ctx.restore();
    if (kPed > .01) { const p = PJ(px, -60, pz - 33); LGT(p[0], p[1], 300 * PS(pz), '255,170,70', .5 * kPed); }
    if (o.mascara !== false) { const m = PJ(px - 9.1, -ph - 23.4, pz - 4), mb = PJ(px + 9.1, -ph, pz - 4); ctx.save(); ctx.imageSmoothingEnabled = false; ctx.drawImage(R.mascara, m[0], m[1], mb[0] - m[0], mb[1] - m[1]);
      if (ojos > .01) { ctx.globalCompositeOperation = 'lighter'; ctx.globalAlpha = ojos; ctx.drawImage(R.ojos, m[0], m[1], mb[0] - m[0], mb[1] - m[1]); } ctx.restore();
      const c = PJ(px, -ph - 12, pz - 4); LGF(c[0], c[1], 40 * PS(pz), '220,236,255', .35); if (ojos > .01) LGF(c[0], c[1] - 2 * PS(pz), 70 * PS(pz), '255,170,70', .5 * ojos); } });
  /* los haces: el de la grieta (luna) y el del pedestal (un hilo de luz desde un agujero del techo) — registran su volumen para las motas */
  const gk = o.grieta ?? 1; if (gk > 0) put_(Q.CAE[1] + 300, () => conoLuz({ x: Q.CAE[0] + 40, y: -2400, z: Q.CAE[1] + 60, r0: 70, rf: 260, yf: 0, col: [150, 180, 240], k: .9 * gk, vol: .32, glow: 0 }));
  put_(pz + 300, () => conoLuz({ x: px, y: -2200, z: pz, r0: 16, rf: 110, yf: -ph, col: [190, 214, 255], k: o.mascara !== false ? .7 : .4, vol: .22, glow: 0 }));
  /* carámbanos colgando de la negrura, que pillan la luz azul */
  put_(Q.Z1 - 1, () => { ctx.save(); for (let i = 0; i < 34; i++) { const x = Q.X0 + hsh(i, 1) * (Q.X1 - Q.X0), z = 600 + hsh(i, 2) * 4400, L_ = 200 + hsh(i, 3) * 700, y0 = -1500 - hsh(i, 4) * 500; if (z - CAM.z < 60) continue;
    const a = PJ(x - 30, y0, z), b = PJ(x + 30, y0, z), c = PJ(x + 4, y0 + L_, z); const g = ctx.createLinearGradient(0, a[1], 0, c[1]); g.addColorStop(0, 'rgba(10,20,36,1)'); g.addColorStop(1, 'rgba(80,150,210,.85)'); ctx.fillStyle = g; ctx.beginPath(); ctx.moveTo(a[0], a[1]); ctx.lineTo(b[0], b[1]); ctx.lineTo(c[0], c[1]); ctx.fill(); } ctx.restore(); });
  /* la niebla en capas (la cueva se hunde en el azul oscuro) y la bruma baja */
  for (const [z, a] of [[2450, .3], [3800, .42]]) put_(z, () => { ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.fillStyle = `rgba(8,18,34,${a * (o.niebla ?? 1)})`; ctx.fillRect(0, 0, W, H); ctx.restore(); T0(); });
  put_(800, () => brumaSuelo(t, { x0: Q.X0, x1: Q.X1, z0: 300, z1: 4200 }, { a: .1, col: [120, 170, 220], n: 12, seed: 51 }));
  /* motas de hielo en el aire (brillan dentro de los haces) */
  dustPut(dustAmbient(t, { x0: Q.X0, x1: Q.X1, y0: -900, y1: -5, z0: 200, z1: 2600 }, 260, 51), { bands: [[0, 1000], [1000, 1700], [1700, 3000]], dim: .05, bright: .9, dcol: [140, 180, 230] });
  const fin = decCierreSK(o, { tono: [210, 226, 250], vig: .8, antesLuz: () => { tint([90, 120, 180], .2 * (o.grado ?? 1)); for (const L of VOLS) conoVol(L); } });
  const luz = (x, y, z) => { let k = 0, col = [150, 180, 240]; const v = volIn([x, y, z]); if (v) { k = v.k * .8; col = v.col; }
    const dp = Math.hypot(x - px, z - pz); if (kPed > 0 && clamp(1 - dp / 400) * kPed * .7 > k) { k = clamp(1 - dp / 400) * kPed * .7; col = [255, 170, 70]; }
    Q.COLS.forEach(([cx, cz], i) => { const kk = kr(rango.get(i)) * clamp(1 - Math.hypot(x - cx, z - cz) / 380) * .6; if (kk > k) { k = kk; col = [255, 170, 70]; } }); return { k, col }; };
  return decConItemsSK({ fin, luz, pedestal: [px, pz, ph], huecos: Q.NICHOS.map(x => [x, Q.MURO - 10]) }, put_, t, o);
}

/* =====================================================================
   5 · LA LOMA (lomaSK): la cima nevada al amanecer, con la guerra entera abajo (ejércitos diminutos que se mueven, trincheras, refinerías
   con chimeneas y humo, pueblos que arden, el río helado, fogonazos de artillería y un dirigible) y el sol saliendo detrás, de frente
   a la cámara. Con o.circulo (t0) la nieve se abre en un círculo de luz ámbar: anillo de runas, grietas que brillan, el agujero de luz,
   la columna que sube y la nieve que cae dentro.
   Planta (cm): la cima, suelo y 0 de z −2500 a 1100, x ±2500; el borde (la caída hacia el valle) en z 1100, con su cresta encendida
   por el sol. SKI en (0, 620). El círculo, por defecto bajo SKI (o.circuloX, o.circuloZ; radio o.circuloR, 115).
   o: { amanecer (0…1, la altura del sol: .55), circulo (t0), viento (1: la nieve que vuela de la cresta), nieve (.2), actores (sombras
        largas hacia la cámara), items, post, tono }
   ===================================================================== */
const LOMA_SK = { X0: -2500, X1: 2500, Z0: -2500, ZB: 1100, SKI: [0, 620], ARBOL: [-760, 1040], ROCAS: [[420, 1060, 60], [-300, 1080, 40], [980, 1040, 90], [-1300, 1070, 70], [1600, 1090, 50]] };
const DEC_LOMA_VALLE_SK = { refi: [[330, 176, [[318, 150, 3], [332, 142, 4], [346, 152, 3]]], [930, 182, [[918, 152, 3], [932, 140, 4], [946, 156, 3], [958, 160, 2]]], [640, 166, [[636, 150, 2], [646, 146, 2]]]],
  pueblos: [[180, 196], [520, 206], [760, 178], [1120, 200], [430, 172]], humos: [[180, 196], [520, 206], [640, 164], [1120, 200], [860, 190], [420, 170], [760, 178]],
  ejercitos: [[200, 186, 40, 6, 3], [420, 196, 60, 7, -2], [700, 172, 30, 4, 2.5], [860, 206, 70, 8, -3], [1040, 182, 44, 5, 2], [560, 220, 50, 7, 1.5], [300, 214, 36, 6, -1.5], [980, 226, 60, 8, 2.2], [120, 230, 40, 7, 1]] };
function decLomaPaintSK() {
  if (DEC_SK.loma) return; const Q = LOMA_SK, r = mulberry32(6101), NA = PAL_SK.nieveAlba;
  /* la cima: nieve con ondas de viento (sastrugi), contraluz: las crestas encendidas de oro y las caras hacia la cámara en lila */
  const w = Math.round((Q.X1 - Q.X0) / 2.6), h = Math.round((Q.ZB - Q.Z0) / 2.6), oro = [[214, 170, 170], [255, 214, 170], [255, 238, 200]];
  const NB = [[44, 46, 92], [70, 72, 120], [104, 104, 150], [146, 140, 180], [190, 178, 206], [232, 214, 226]];
  const suelo = decPixSK(w, h, (x, y) => { const X = Q.X0 + x * 2.6, Z = Q.ZB - y * 2.6, fase = Z * .03 + N2(X * .003, Z * .003) * 9 + N2(X * .02, Z * .01) * 1.5, ond = Math.sin(fase), crest = Math.cos(fase), amp = clamp(.3 + N2(X * .002 + 5, Z * .002) * 1.2);
    let v = .42 + N2(X * .002, Z * .002) * .1 + ond * .07 * amp + N2(x * .3, y * .3) * .04; let c = decRampaSK(NB, v, x, y);
    if (ond > .86 && crest < 0 && amp > .55) c = decRampaSK(oro, (ond - .86) * 5 * amp, x, y);
    const borde = clamp(1 - (Q.ZB - Z) / 140); if (borde > 0) c = mixc(c, decRampaSK(oro, borde, x, y), borde * .8);
    /* las huellas de SKI subiendo (de z −700 a 600) */ const hx = Math.sin(Z * .002) * 40, hz = Z; if (hz > -900 && hz < 590) { const ph = ((Z + 900) % 70) / 70, side = Math.floor((Z + 900) / 35) % 2 ? 14 : -14; if (Math.abs(X - hx - side) < 6 && ph % .5 < .22) c = decRampaSK(NA, .1, x, y); }
    return c; });
  /* el valle: la guerra entera, en un telón de 1280 × 400 (el horizonte en la fila 150) */
  const V = DEC_LOMA_VALLE_SK, vw = 1280, vh = 400, hr = 150, sierra = x => hr - 18 - 30 * (.5 + .5 * Math.sin(x * .008 + 2)) - FBM(x * .01, 4, 4) * 46 - (Math.abs(x - 640) < 200 ? 0 : 0);
  const rio = y => 700 + Math.sin(y * .09) * 60 + Math.sin(y * .03) * 200 + (y - 150) * 2.2;
  const valle = decPixSK(vw, vh, (x, y) => { const sy = sierra(x);
    if (y < hr) { if (y < sy) return null; const top = y - sy, rim = top < 2 ? 1 : 0; return rim ? decRampaSK([[240, 160, 120], [255, 210, 150]], .5 + N2(x, 1) * .5, x, y) : decRampaSK([[44, 38, 74], [62, 52, 92], [86, 70, 112]], .3 + N2(x * .05, y * .05) * .4 - top * .004, x, y); }
    const d = (y - hr) / (vh - hr), lej = 1 - d; let v = .55 + N2(x * .012, y * .03) * .2 + N2(x * .08, y * .2) * .05; let c = decRampaSK(NA, v * (.85 + .15 * d), x, y);
    /* bruma del alba en lo lejano */ c = mixc(c, [214, 170, 180], Math.pow(clamp(1 - (y - hr) / 30), 2) * .55);
    /* bosques */ if (N2(x * .03 + 7, y * .12) > .3) c = decRampaSK([[22, 26, 44], [34, 40, 62], [52, 58, 82]], .4 + N2(x * .3, y * .3) * .3 + lej * .3, x, y);
    /* el río helado que refleja el sol */ const dr = Math.abs(x - rio(y)); if (dr < 3 + d * 8) c = decRampaSK([[150, 140, 180], [230, 190, 170], [255, 230, 190]], .4 + lej * .5 + (dr < 2 ? .2 : 0), x, y);
    /* los caminos */ if (Math.abs(((x * .7 + y * 2.2) % 260) - 130) < .8 + d && N2(x * .01, y * .01) > -.2) c = decRampaSK([[110, 96, 120], [140, 120, 140]], .5, x, y);
    /* las trincheras: líneas en zigzag con sus sacos */ for (const ty of [168, 184, 204, 236]) { const seg = Math.floor(x / (18 + ty % 7)), zz = ty + (seg % 2 ? 2 : -1) * (1 + d * 2) + Math.sin(x * .013 + ty) * 7 + N2(x * .03, ty) * 4; if (hsh(seg, ty) < .2) continue; if (Math.abs(y - zz) < .5 + d * .9) c = [26, 22, 34]; else if (y - zz < -.5 && y - zz > -1.6 - d && hsh(x, ty) < .6) c = [176, 156, 166]; }
    /* campos de cráteres */ if (y > 170 && y < 240 && hsh(Math.floor(x / 4), Math.floor(y / 3)) < .06) c = decRampaSK([[40, 34, 48], [80, 70, 90]], .3, x, y);
    return c; });
  const gv = valle.getContext('2d');
  /* los pueblos que arden y las refinerías (siluetas; el fuego y el humo se pintan vivos) */
  for (const [x, y] of V.pueblos) for (let i = 0; i < 14; i++) { const hx = x + (r() - .5) * 40, hh = 2 + r() * 4; gv.fillStyle = cssc([30, 24, 40]); gv.fillRect(hx | 0, (y - hh) | 0, 3, hh | 0); gv.fillStyle = 'rgba(255,140,60,.9)'; if (r() < .4) gv.fillRect((hx + 1) | 0, (y - 1) | 0, 1, 1); }
  for (const [x, y, ch] of V.refi) { gv.fillStyle = cssc([22, 18, 32]); for (let i = 0; i < 10; i++) { const bx = x - 30 + r() * 60, bh = 4 + r() * 12; gv.fillRect(bx | 0, (y - bh) | 0, 4 + r() * 8 | 0, bh | 0); } for (const [cx, top, ww] of ch) gv.fillRect(cx - ww / 2, top, ww, y - top); }
  /* el árbol muerto de la cresta y las rocas, en píxeles */
  const arbol = decPiezaSK(70, 120, (g, w_, h_, F) => { F(32, 40, 7, 80, [26, 20, 30]); g.strokeStyle = 'rgb(26,20,30)'; g.lineCap = 'square'; const rama = (x, y, a, L, wd, d) => { if (d > 4 || L < 4) return; const x2 = x + Math.cos(a) * L, y2 = y + Math.sin(a) * L; g.lineWidth = wd; g.beginPath(); g.moveTo(x, y); g.lineTo(x2, y2); g.stroke(); rama(x2, y2, a - .45 + r() * .2, L * .68, wd * .7, d + 1); rama(x2, y2, a + .4 + r() * .2, L * .62, wd * .7, d + 1); };
    rama(35, 46, -PI / 2 - .3, 26, 4, 0); rama(36, 60, -PI / 2 + .6, 22, 3, 1); F(37, 40, 1, 80, [255, 200, 150]); });
  const roca = decPiezaSK(40, 22, (g, w_, h_, F) => { g.fillStyle = cssc([40, 34, 56]); g.beginPath(); g.moveTo(2, 22); g.lineTo(8, 6); g.lineTo(20, 1); g.lineTo(31, 5); g.lineTo(38, 22); g.fill(); F(19, 1, 12, 2, [255, 214, 170]); F(30, 4, 2, 8, [240, 180, 150]); g.fillStyle = cssc([230, 214, 230]); g.beginPath(); g.moveTo(6, 10); g.lineTo(20, 3); g.lineTo(28, 6); g.lineTo(14, 9); g.fill(); });
  DEC_SK.loma = { suelo: decTexSK(suelo, 2.6), valle, arbol: decSprSK(arbol, 2.6), roca: decSprSK(roca, 2.6) };
}
/* la guerra viva sobre el telón del valle F: humo, fuego, ejércitos que avanzan, fogonazos, el dirigible */
function decValleVivoSK(t, F) {
  const V = DEC_LOMA_VALLE_SK, k = F.k, puff = decTintadoSK([70, 60, 84]), puffA = decTintadoSK([255, 160, 110]);
  ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.imageSmoothingEnabled = false;
  /* columnas de humo que se tuercen con el viento */
  const puffL = decTintadoSK([150, 126, 150]); V.humos.forEach(([x, y], i) => { for (let j = 0; j < 16; j++) { const u = ((t * .04 + j / 16 + i * .17) % 1), p = F.map(x + u * u * 80 + Math.sin(u * 5 + i) * 3, y - 2 - u * 110), rr = (3 + u * 18) * k; ctx.globalAlpha = .38 * (1 - u) * clamp(u * 12); ctx.drawImage(u < .18 ? puffA : u < .5 ? puff : puffL, p[0] - rr, p[1] - rr, rr * 2, rr * 2); } });
  V.refi.forEach(([x, y, ch], i) => ch.forEach(([cx, top], j) => { for (let q = 0; q < 6; q++) { const u = ((t * .07 + q / 6 + j * .3) % 1), p = F.map(cx + u * 60, top - u * 80), rr = (1.5 + u * 12) * k; ctx.globalAlpha = .55 * (1 - u); ctx.drawImage(puff, p[0] - rr, p[1] - rr, rr * 2, rr * 2); }
    ctx.globalAlpha = 1; const f = F.map(cx - 1, top - 2); ctx.fillStyle = `rgba(255,${150 + 60 * Math.sin(t * 9 + j)},70,1)`; ctx.fillRect(f[0], f[1], 2 * k, (1.5 + Math.sin(t * 11 + j)) * k); }));
  ctx.globalAlpha = 1;
  /* el fuego de los pueblos */
  V.pueblos.forEach(([x, y], i) => { for (let j = 0; j < 4; j++) { const p = F.map(x - 12 + j * 8 + Math.sin(t * 7 + j) * .5, y - 3 - Math.abs(Math.sin(t * 5 + j + i)) * 2); ctx.fillStyle = cssc(PAL_SK.ambar[2 + (j % 3)]); ctx.fillRect(p[0], p[1], k * 1.2, k * 2); } const q = decU(F.map(x, y - 4)); LGT(q[0], q[1], 24 * k / U, '255,140,60', .4); });
  /* los ejércitos: formaciones de puntos que avanzan despacio (y vuelven: es un frente que no se mueve) */
  V.ejercitos.forEach(([x, y, w, h, vx], i) => { const dx = Math.sin(t * .05 * vx + i) * 18, col = i % 2 ? [22, 16, 28] : [48, 22, 30], pw = Math.max(1, Math.round(k * .7)), ph = Math.max(1, Math.round(k * 1.1)); ctx.fillStyle = cssc(col);
    for (let b = 0; b < h; b += 2) for (let a = 0; a < w; a += 1.6) { if (hsh(Math.floor(a * 3) + i * 13, b) < .1) continue; const p = F.map(x + a + dx + (b % 4 ? .8 : 0) + Math.sin(t * 6 + a + b) * .15, y + b * .7); ctx.fillRect(Math.round(p[0]), Math.round(p[1]), pw, ph); }
    const bp = F.map(x + w * .5 + dx, y - 3); ctx.fillStyle = i % 2 ? 'rgb(200,190,200)' : 'rgb(190,60,60)'; ctx.fillRect(Math.round(bp[0]), Math.round(bp[1]), Math.max(1, Math.round(k * 1.4)), Math.max(1, Math.round(k))); });
  /* la artillería: fogonazos y su humito */
  for (let i = 0; i < 14; i++) { const per = 1.6 + hsh(i, 1) * 2.5, c = Math.floor((t + hsh(i, 2) * per) / per), a = (t + hsh(i, 2) * per) % per, x = 120 + hsh(i, c) * 1040, y = 200 + hsh(i + 3, c) * 170, p = F.map(x, y);
    if (a < .25) { const f = 1 - a / .25; ctx.fillStyle = `rgba(255,236,190,${f})`; ctx.fillRect(p[0] - k, p[1] - k, 2 * k, 2 * k); const q = decU(p); LGT(q[0], q[1], 18 * k / U, '255,190,120', .7 * f); }
    else if (a < 1.6) { const u = (a - .25) / 1.35, rr = (1 + u * 5) * k; ctx.globalAlpha = .45 * (1 - u); ctx.drawImage(puff, p[0] - rr, p[1] - rr * 1.6 - u * 6 * k, rr * 2, rr * 2); ctx.globalAlpha = 1; } }
  /* el dirigible, muy lejos, cruzando */
  { const u = ((t * .006) % 1), p = F.map(lerp(1300, -40, u), 96 + Math.sin(t * .2) * 2); ctx.fillStyle = 'rgb(40,34,58)'; ctx.beginPath(); ctx.ellipse(p[0], p[1], 12 * k, 3.2 * k, 0, 0, TAU); ctx.fill(); ctx.fillRect(p[0] - 3 * k, p[1] + 3 * k, 6 * k, 1.5 * k); ctx.fillStyle = 'rgba(255,200,150,.7)'; ctx.fillRect(p[0] - 10 * k, p[1] - 3 * k, 18 * k, Math.max(1, .8 * k)); }
  ctx.restore(); T0();
}
/* el sol que sale detrás de la sierra (antes del telón), con su resplandor; los rayos y el destello van después */
function decSolSK(t, F, am) { const p = F.map(640, 150 - lerp(-6, 56, am)), r = 22 * F.k, hy = decHorSK();
  ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalCompositeOperation = 'screen'; const g = ctx.createRadialGradient(p[0], p[1], r * .5, p[0], p[1], H * 1.1); g.addColorStop(0, 'rgba(255,214,150,.9)'); g.addColorStop(.15, 'rgba(255,170,120,.45)'); g.addColorStop(1, 'rgba(255,140,120,0)'); ctx.fillStyle = g; ctx.fillRect(0, 0, W, hy + 40);
  ctx.globalCompositeOperation = 'source-over'; ctx.imageSmoothingEnabled = false; const px = Math.max(2, Math.round(F.k)); for (let y = -r; y < r; y += px) { const ww = Math.sqrt(Math.max(0, r * r - y * y)); ctx.fillStyle = y < -r * .3 ? 'rgb(255,250,226)' : 'rgb(255,234,180)'; ctx.fillRect(Math.round(p[0] - ww), Math.round(p[1] + y), Math.round(ww * 2), px); }
  ctx.restore(); T0(); return p; }
function decRayosSolSK(t, p, k) { if (k < .01) return; ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalCompositeOperation = 'screen';
  for (let i = 0; i < 9; i++) { const a = -PI / 2 + (i - 4) * .27 + Math.sin(t * .1 + i) * .04, L = H * 1.6, wd = .035 + hsh(i, 1) * .04, al = (.05 + hsh(i, 2) * .06) * k * (.7 + .3 * Math.sin(t * .4 + i * 2));
    const g = ctx.createLinearGradient(p[0], p[1], p[0] + Math.cos(a) * L, p[1] + Math.sin(a) * L); g.addColorStop(0, `rgba(255,220,170,${al})`); g.addColorStop(1, 'rgba(255,220,170,0)'); ctx.fillStyle = g;
    ctx.beginPath(); ctx.moveTo(p[0], p[1]); ctx.lineTo(p[0] + Math.cos(a - wd) * L, p[1] + Math.sin(a - wd) * L); ctx.lineTo(p[0] + Math.cos(a + wd) * L, p[1] + Math.sin(a + wd) * L); ctx.fill(); }
  /* el destello horizontal (de lente anamórfica) */
  const g2 = ctx.createLinearGradient(0, 0, W, 0); g2.addColorStop(0, 'rgba(255,190,150,0)'); g2.addColorStop(.5, `rgba(255,220,180,${.35 * k})`); g2.addColorStop(1, 'rgba(255,190,150,0)'); ctx.fillStyle = g2; ctx.fillRect(0, p[1] - H * .004, W, H * .008);
  ctx.restore(); T0(); }
/* sombras de un sol bajo (direccional): salen de cada pie hacia la cámara, largas */
function decSombrasDirSK(objs, dx, dz, tanE, a) { ctx.save(); for (const [x, z, h, w = 40] of objs) { if (z - CAM.z < 20) continue; const len = Math.min(2400, h / tanE), px = -dz * w / 2, pz = dx * w / 2, tip = [x + dx * len, z + dz * len];
  const P = poly3([[x - px, -.4, z - pz], [x + px, -.4, z + pz], [tip[0] + px * .6, -.4, tip[1] + pz * .6], [tip[0] - px * .6, -.4, tip[1] - pz * .6]]); if (!P) continue; const p0 = PJ(x, 0, z), p1 = PJ(tip[0], 0, Math.max(tip[1], CAM.z + 20)), g = ctx.createLinearGradient(p0[0], p0[1], p1[0], p1[1]);
  g.addColorStop(0, `rgba(60,50,110,${a})`); g.addColorStop(1, 'rgba(60,50,110,0)'); ctx.fillStyle = g; ctx.fill(P); } ctx.restore(); }
/* el círculo de ámbar en la nieve: runas, grietas de luz, el agujero y la columna */
function decCirculoSK(put_, t, t0, cx, cz, R = 115) {
  const a = t - t0; if (a < 0) return 0; const ring = sm(clamp(a / .35)), abre = sm(decSegSK(t, t0 + .25, t0 + .9)), k = clamp(a * 3);
  /* en el suelo (detrás de quien está encima) */
  put_(cz + R + 2, () => { if (cz - CAM.z < 30) return; const s = PS(cz), E = (rr, y = -.5) => Array.from({ length: 40 }, (_, i) => { const an = i / 40 * TAU; return [cx + Math.cos(an) * rr, y, cz + Math.sin(an) * rr * .92]; });
    ctx.save(); ctx.globalCompositeOperation = 'screen'; const c = PJ(cx, 0, cz), g = ctx.createRadialGradient(c[0], c[1], 0, c[0], c[1], R * 2.2 * s); g.addColorStop(0, `rgba(255,190,90,${.5 * k})`); g.addColorStop(1, 'rgba(255,150,60,0)'); const P0 = poly3(E(R * 2.2)); if (P0) { ctx.fillStyle = g; ctx.fill(P0); } ctx.restore();
    /* el agujero de luz: un pozo ámbar que se abre desde el centro */
    if (abre > 0) { const P = poly3(E(R * abre * (.96 + .04 * Math.sin(t * 9)))); if (P) { const g2 = ctx.createRadialGradient(c[0], c[1], 0, c[0], c[1], R * abre * s); g2.addColorStop(0, 'rgb(255,252,236)'); g2.addColorStop(.5, 'rgb(255,214,130)'); g2.addColorStop(1, 'rgb(240,130,40)'); ctx.fillStyle = g2; ctx.fill(P); } }
    /* grietas de luz que se abren hacia fuera */
    ctx.strokeStyle = `rgba(255,200,110,${k})`; ctx.lineWidth = Math.max(1 / U, 2 * s); ctx.beginPath(); for (let i = 0; i < 12; i++) { const an = i / 12 * TAU + hsh(i, 3), L_ = R * (.4 + abre * .9) * (.7 + .5 * hsh(i, 4)); let x = cx + Math.cos(an) * R * .3, z = cz + Math.sin(an) * R * .3; const p = PJ(x, -.6, z); ctx.moveTo(p[0], p[1]);
      for (let j = 1; j < 5; j++) { const b = an + (hsh(i, j) - .5) * .8; x += Math.cos(b) * L_ / 4; z += Math.sin(b) * L_ / 4 * .9; const q = PJ(x, -.6, z); ctx.lineTo(q[0], q[1]); } } ctx.stroke();
    /* el anillo de runas */
    if (ring > 0) { const P = poly3(E(R * 1.02)); if (P) { ctx.strokeStyle = `rgba(255,200,110,${ring})`; ctx.lineWidth = Math.max(1 / U, 3 * s); ctx.stroke(P); }
      for (let i = 0; i < 14; i++) { if (i / 14 > ring) break; const an = i / 14 * TAU, p = PJ(cx + Math.cos(an) * R * 1.18, -.6, cz + Math.sin(an) * R * 1.18 * .92), sc = Math.max(1, s * 2.4); ctx.save(); ctx.translate(p[0] - 2.5 * sc, p[1] - 3.5 * sc * .4); ctx.scale(sc, sc * .4); decRunaSK(ctx, 0, 0, i, 'rgba(255,214,140,.95)'); ctx.restore(); } }
    LGT(c[0], c[1], R * 4 * s, '255,170,70', .7 * k); LGF(c[0], c[1], R * 1.6 * s, '255,220,150', .5 * abre); });
  /* la columna de luz que sube y las chispas (delante, aditiva) */
  put_(cz - R - 2, () => { if (cz - CAM.z < 30 || abre <= 0) return; const s = PS(cz), b = PJ(cx, 0, cz), top = PJ(cx, -900, cz), w0 = R * abre * s;
    ctx.save(); ctx.globalCompositeOperation = 'screen'; for (const [f, al] of [[1, .22], [.7, .22], [.4, .3]]) { const g = ctx.createLinearGradient(0, b[1], 0, top[1]); g.addColorStop(0, `rgba(255,200,120,${al * abre})`); g.addColorStop(1, 'rgba(255,200,120,0)'); ctx.fillStyle = g; ctx.fillRect(b[0] - w0 * f, top[1], w0 * 2 * f, b[1] - top[1]); }
    for (let i = 0; i < 40; i++) { const per = 1 + hsh(i, 1) * 1.4, u = ((a + hsh(i, 2) * per) % per) / per, an = hsh(i, 3) * TAU, rr = R * abre * Math.sqrt(hsh(i, 4)), p = PJ(cx + Math.cos(an) * rr + Math.sin(u * 7 + i) * 8, -u * (300 + hsh(i, 5) * 500), cz + Math.sin(an) * rr * .9), sz = Math.max(1 / U, 3 * s * (1 - u));
      ctx.fillStyle = cssc(mixc([255, 240, 200], [255, 140, 50], u), 1 - u); ctx.fillRect(p[0] - sz / 2, p[1] - sz / 2, sz, sz); }
    ctx.restore(); });
  return k;
}
function lomaSK(put_, t, o = {}) {
  decLomaPaintSK(); const Q = LOMA_SK, D_ = DEC_SK.loma, am = clamp(o.amanecer ?? .55); lightsBegin(); T0();
  /* el cielo del alba y el sol detrás de la sierra; el valle con la guerra */
  decCieloSK(t, { alba: 1, luna: false, nubes: .9 });
  const F0 = { hr: 150 / 400, span: 3.2, cx: .5, dist: 200000 }, Fp = (() => { const k = FOC * Math.pow(CAM.zoom, .5) * 3.2 / 1280, hx = CAM.tx - CAM.x * FOC * CAM.zoom / 200000, hy = CAM.ty; return { map: (px, py) => toPx([hx + (px - 640) * k, hy + (py - 150) * k]), k: k * U }; })();
  const sp = decSolSK(t, Fp, am); const F = decFondoSK(D_.valle, { ...F0, relleno: 'rgb(150,120,150)' }); decValleVivoSK(t, F);
  /* la cima */
  decNitSK(() => hplane(D_.suelo, Q.X0, Q.X1, Q.Z0, Q.ZB, 0));
  /* sombras largas hacia la cámara (el sol bajo, de frente) */
  const tanE = lerp(.08, .3, am), sx = (640 - 640) * 0, act = o.actores || [];
  decSombrasDirSK([...act.map(a => [a[0], a[1], a[2] ?? 140, a[3] ?? 40]), [Q.ARBOL[0], Q.ARBOL[1], 300, 20], ...Q.ROCAS.map(([x, z, h]) => [x, z, h * .5, h])], .12, -1, tanE, .55);
  /* la cresta: el árbol muerto y las rocas a contraluz, con la nieve que se vuela */
  put_(Q.ARBOL[1], () => decBillSK(D_.arbol, Q.ARBOL[0], 4, Q.ARBOL[1]));
  for (const [x, z, hh] of Q.ROCAS) put_(z, () => decBillSK(D_.roca, x, 3, z, { k: hh / 50 }));
  const vk = o.viento ?? 1; if (vk > 0) put_(Q.ZB - 20, () => { ctx.save(); for (let i = 0; i < 160; i++) { const per = 2.2 + hsh(i, 1) * 1.5, u = ((t + hsh(i, 2) * per) % per) / per, x = Q.X0 + hsh(i, 3) * (Q.X1 - Q.X0) + u * 900, y = -u * u * 120 * (.5 + hsh(i, 4)) - 4, z = Q.ZB - 40 + hsh(i, 5) * 60, p = PJ(x, y, z), sz = Math.max(1 / U, (1.5 + hsh(i, 6) * 2) * PS(z));
    ctx.fillStyle = `rgba(255,${226 + 20 * hsh(i, 7)},200,${.75 * Math.sin(u * PI) * vk})`; ctx.fillRect(p[0], p[1], sz * (1 + u * 2), sz); } ctx.restore(); });
  /* el círculo */
  const cx = o.circuloX ?? Q.SKI[0], cz = o.circuloZ ?? Q.SKI[1], kc = o.circulo != null ? decCirculoSK(put_, t, o.circulo, cx, cz, o.circuloR ?? 115) : 0;
  nieveSK(t, { k: o.nieve ?? .2, put: put_, viento: 90, col: [255, 236, 222] });
  const fin = decCierreSK(o, { tono: [255, 234, 222], vig: .7, antesLuz: () => { tint([230, 200, 220], .22 * (o.grado ?? 1)); const p = decU(sp); LGF(p[0], p[1], 240, '255,220,170', .55); decRayosSolSK(t, sp, o.rayos ?? 1); } });
  const luz = (x, y, z) => { let k = .35, col = [255, 200, 160]; if (kc > 0) { const d = Math.hypot(x - cx, z - cz); const kk = kc * clamp(1.2 - d / 400); if (kk > k) { k = kk; col = [255, 170, 70]; } } return { k, col, contraluz: true }; };
  return decConItemsSK({ fin, luz, sol: sp, circulo: [cx, cz] }, put_, t, o);
}

/* =====================================================================
   6 · EL TÚNEL DE MUNDOS (tunelMundosSK(t, t0, o)): la caída entre colores, a pantalla completa. Anillos de mundos (setas gigantes,
   desierto de ballenas, ciudad hundida, casa de muñecas, forja volcánica, el almacén y Hvítmark) que vienen hacia la cámara girando,
   rayas de velocidad, cosas de cada mundo que pasan volando y el punto de fuga blanco. La escena pinta a SKI encima.
   o: { dur (4), vel (1), cx, cy (el punto de fuga, fracción de pantalla) }
   ===================================================================== */
const DEC_MUNDOS_SK = [
  { n: 'setas', a: [[18, 40, 30], [40, 84, 46], [84, 140, 70]], b: [[200, 40, 50], [244, 90, 80], [250, 236, 220]] },
  { n: 'desierto', a: [[150, 96, 40], [214, 160, 80], [246, 214, 140]], b: [[60, 70, 96], [104, 120, 150], [190, 200, 220]] },
  { n: 'hundida', a: [[8, 40, 60], [16, 90, 110], [60, 170, 170]], b: [[230, 200, 90], [255, 240, 170], [200, 240, 255]] },
  { n: 'munecas', a: [[150, 60, 100], [220, 130, 170], [255, 200, 220]], b: [[80, 60, 120], [140, 120, 200], [255, 250, 240]] },
  { n: 'forja', a: [[20, 10, 12], [60, 24, 20], [110, 40, 24]], b: [[220, 80, 20], [255, 160, 40], [255, 240, 160]] },
  { n: 'almacen', a: [[40, 26, 20], [76, 52, 36], [120, 88, 60]], b: [[150, 140, 160], [220, 200, 170], [255, 236, 200]] },
  { n: 'hvitmark', a: [[14, 20, 40], [40, 56, 96], [120, 150, 210]], b: [[60, 220, 160], [150, 255, 210], [240, 250, 255]] }];
function decTunelPaintSK() {
  if (DEC_SK.tunel) return; const S = 160;
  /* cada mundo es una banda (u = ángulo, v = de dentro afuera) horneada en coordenadas polares: un disco que luego se recorta en anillo */
  const banda = (M, u, v, x, y) => { const A = M.a, B = M.b, U_ = u * 12, fu = U_ % 1, iu = Math.floor(U_);
    switch (M.n) {
      case 'setas': { if (v > .35 && Math.abs(fu - .5) < .07) return decRampaSK(A, .3, x, y); const cap = Math.hypot((fu - .5) * 2.2, (v - .35) * 4); if (cap < 1 && v < .45) { const dot = Math.hypot(((fu * 5) % 1) - .5, ((v * 12) % 1) - .5) < .22; return dot ? B[2] : decRampaSK(B, .2 + (1 - cap) * .5, x, y); }
        if (v < .22 && Math.abs(fu - .3) < .04) return [255, 250, 230]; return decRampaSK(A, .25 + v * .6 + N2(u * 40, v * 6) * .2, x, y); }
      case 'desierto': { const dune = Math.sin(u * TAU * 7) * .08 + .55; if (v > dune) return decRampaSK(A, .3 + (v - dune) * 1.2 + Math.sin(u * 200 + v * 30) * .08, x, y); const wh = Math.hypot((fu - .5) * 2.5, (v - dune + .02) * 9); if (wh < 1 && iu % 3 === 0) return decRampaSK(B, .5 - (v - dune) * 3, x, y); return decRampaSK([[230, 160, 110], [250, 210, 150]], v * 2, x, y); }
      case 'hundida': { if (((u * 60 + v * 4) % 1) < .08 && v > .5) return B[1]; const bub = Math.hypot(((u * 30) % 1) - .5, ((v * 8 + u * 3) % 1) - .5) < .12; if (bub) return B[2]; const tower = (fu > .2 && fu < .45 && v > .3); return tower ? decRampaSK([[20, 60, 80], [40, 110, 120]], .5 + (fu < .25 ? .4 : 0), x, y) : decRampaSK(A, .2 + v * .7, x, y); }
      case 'munecas': { const ch = (Math.floor(u * 48) + Math.floor(v * 6)) % 2; if (v > .7) return ch ? B[2] : B[0]; const fl = Math.hypot(((u * 24) % 1) - .5, ((v * 4) % 1) - .5) < .2; return fl ? B[1] : decRampaSK(A, .4 + (Math.floor(u * 96) % 4 === 0 ? .3 : 0), x, y); }
      case 'forja': { const crack = Math.abs(N2(u * 30, v * 4)) < .06; if (crack) return decRampaSK(B, .5 + v * .5, x, y); return decRampaSK(A, .2 + N2(u * 60, v * 10) * .3 + v * .3, x, y); }
      case 'almacen': { const sh = Math.floor(v * 5) !== Math.floor((v + .03) * 5); if (sh) return A[2]; const jar = ((u * 80) % 1) < .55 && ((v * 5) % 1) > .35; if (jar) return decRampaSK(B, hsh(Math.floor(u * 80), Math.floor(v * 5)), x, y); return decRampaSK(A, .2 + ((u * 16) % 1 < .05 ? .6 : 0), x, y); }
      default: { const au = Math.sin(u * TAU * 3 + v * 4) * .5 + .5; if (v < .3) return decRampaSK(B, au * (1 - v / .3), x, y); if (v > .75) return decRampaSK([[150, 170, 220], [220, 230, 250]], N2(u * 50, v * 4) * .5 + .5, x, y); return decRampaSK(A, .2 + N2(u * 40, v * 5) * .3, x, y); } } };
  DEC_SK.tunel = DEC_MUNDOS_SK.map(M => decPixSK(S, S, (x, y) => { const dx = x - S / 2 + .5, dy = y - S / 2 + .5, rho = Math.hypot(dx, dy) / (S / 2); if (rho > 1) return null; const u = (Math.atan2(dy, dx) / TAU + 1) % 1, v = clamp((rho - .45) / .55); return banda(M, u, v, x, y); }));
  /* lo que pasa volando: una seta con ojos, una ballena, un pez, un soldadito, un yunque, un frasco */
  const P = (w, h, f) => decPiezaSK(w, h, f);
  DEC_SK.tunelCosas = [P(16, 16, (g, w, h, F) => { F(6, 8, 4, 8, [240, 230, 210]); g.fillStyle = 'rgb(210,50,60)'; g.beginPath(); g.ellipse(8, 8, 8, 6, 0, PI, TAU); g.fill(); F(4, 4, 2, 2, [255, 255, 255]); F(10, 3, 2, 2, [255, 255, 255]); F(6, 10, 1, 2, [20, 20, 20]); F(9, 10, 1, 2, [20, 20, 20]); }),
    P(28, 12, (g, w, h, F) => { g.fillStyle = 'rgb(70,84,120)'; g.beginPath(); g.ellipse(13, 7, 12, 5, 0, 0, TAU); g.fill(); F(23, 3, 5, 3, [70, 84, 120]); F(23, 8, 5, 3, [70, 84, 120]); F(5, 6, 2, 1, [10, 10, 20]); F(2, 9, 18, 2, [200, 210, 230]); }),
    P(12, 7, (g, w, h, F) => { g.fillStyle = 'rgb(240,170,60)'; g.beginPath(); g.ellipse(5, 3.5, 5, 3, 0, 0, TAU); g.fill(); F(9, 1, 3, 5, [240, 170, 60]); F(2, 2, 1, 1, [20, 20, 20]); }),
    P(8, 16, (g, w, h, F) => { F(2, 0, 4, 3, [30, 30, 40]); F(2, 3, 4, 3, [240, 200, 170]); F(1, 6, 6, 5, [200, 40, 50]); F(2, 11, 2, 5, [30, 30, 60]); F(4, 11, 2, 5, [30, 30, 60]); F(3, 7, 2, 1, [250, 220, 90]); }),
    P(16, 10, (g, w, h, F) => { F(0, 0, 16, 4, [60, 60, 70]); F(4, 4, 8, 3, [50, 50, 60]); F(2, 7, 12, 3, [60, 60, 70]); F(1, 0, 14, 1, [150, 150, 170]); }),
    P(10, 14, (g, w, h, F) => { F(2, 0, 6, 2, [140, 100, 60]); F(1, 2, 8, 12, [150, 190, 200]); F(2, 6, 6, 4, [240, 230, 200]); F(2, 3, 6, 2, [90, 60, 110]); })];
}
function tunelMundosSK(t, t0, o = {}) {
  decTunelPaintSK(); const a = Math.max(0, t - t0), dur = o.dur ?? 4, vel = (o.vel ?? 1) * (1.2 + a * .5), cx = W * (o.cx ?? .5) + Math.sin(a * 1.3) * W * .03, cy = H * (o.cy ?? .5) + Math.cos(a * 1.1) * H * .03, R0 = Math.hypot(W, H) * .6;
  ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.fillStyle = 'rgb(250,248,240)'; ctx.fillRect(0, 0, W, H); ctx.imageSmoothingEnabled = false;
  /* los anillos: de lejos a cerca; cada uno es un mundo y va girando */
  const N = 22, fase = a * vel * 2.2 + a * a * .6, K = DEC_SK.tunel;
  for (let i = N; i >= 0; i--) { const d = (i - (fase % 1) + 1) / N * 3.2 + .05, d2 = d + 3.2 / N, r1 = R0 / d, r0 = R0 / d2; if (r0 > R0 * 3) continue;
    const mi = ((Math.floor(fase) - i) % 7 + 7) % 7, img = K[mi], rot = a * (.6 + mi * .05) + i * .19 + (mi % 2 ? .4 : -.4) * a, fog = clamp((d - 1.4) / 1.8);
    ctx.save(); ctx.beginPath(); ctx.arc(cx, cy, r1 * 1.005, 0, TAU); ctx.arc(cx, cy, r0, 0, TAU, true); ctx.clip(); ctx.translate(cx, cy); ctx.rotate(rot); ctx.drawImage(img, -r1, -r1, r1 * 2, r1 * 2);
    if (fog > 0) { ctx.globalAlpha = fog * .85; ctx.fillStyle = 'rgb(255,250,236)'; ctx.fillRect(-r1, -r1, r1 * 2, r1 * 2); } ctx.restore(); }
  /* el punto de fuga: luz blanca */
  const g = ctx.createRadialGradient(cx, cy, 0, cx, cy, R0 * .45); g.addColorStop(0, 'rgba(255,255,250,1)'); g.addColorStop(.25, 'rgba(255,250,236,.7)'); g.addColorStop(1, 'rgba(255,250,236,0)'); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
  /* rayas de velocidad */
  ctx.globalCompositeOperation = 'screen'; for (let i = 0; i < 40; i++) { const an = hsh(i, 1) * TAU, per = .5 + hsh(i, 2) * .5, u = ((a * vel + hsh(i, 3) * per) % per) / per, r1 = R0 * .1 / Math.max(.05, 1 - u), r2 = r1 * (1.15 + u * .5);
    ctx.strokeStyle = `rgba(255,255,255,${.6 * u})`; ctx.lineWidth = Math.max(1, H / 360 * (1 + u * 2)); ctx.beginPath(); ctx.moveTo(cx + Math.cos(an) * r1, cy + Math.sin(an) * r1); ctx.lineTo(cx + Math.cos(an) * r2, cy + Math.sin(an) * r2); ctx.stroke(); }
  ctx.globalCompositeOperation = 'source-over';
  /* cosas de cada mundo que pasan volando */
  const C = DEC_SK.tunelCosas; for (let i = 0; i < 9; i++) { const per = 1.1 + hsh(i, 5) * .6, u = ((a + hsh(i, 6) * per) % per) / per, an = hsh(i, 7) * TAU + a * .4, rr = R0 * .08 / Math.max(.06, 1 - u * .94), img = C[i % C.length], sc = Math.max(1, Math.round(rr / R0 * 14 * H / 360));
    ctx.save(); ctx.translate(cx + Math.cos(an) * rr, cy + Math.sin(an) * rr); ctx.rotate(a * (1 + i % 3) + i); ctx.globalAlpha = clamp(u * 4) * clamp((1 - u) * 6); ctx.drawImage(img, -img.width * sc / 2, -img.height * sc / 2, img.width * sc, img.height * sc); ctx.restore(); }
  /* el fogonazo final */
  const fl = decSegSK(a, dur - .35, dur); if (fl > 0) { ctx.globalAlpha = fl; ctx.fillStyle = '#fff'; ctx.fillRect(0, 0, W, H); }
  ctx.restore(); T0();
}

/* =====================================================================
   7 · EL ALMACÉN (almacenSK): el decorado recurrente de la serie, «la sala de espera» entre los mundos. Un pasillo infinito de
   estanterías altísimas con frascos y cajas etiquetados a mano que se pierden en la niebla; suelo de tablas gastado; lámparas de
   campana colgadas cada tres tramos; un reloj de pared de péndulo (marca la hora con t y el segundero hace tic).
   Planta (cm): el pasillo va hacia +z (infinito: se pinta desde la cámara hasta 6000 más allá). Suelo y 0, x ±200; estanterías en
   x ±200…±270 (baldas en y −20, −110, −200, −290, −380, −470, −560; los postes siguen hasta −1100, en la negrura). Tramos de 180.
   Lámparas en x 0, y −330, z 270 + 540·k. El reloj en (−186, −235, 700), colgado del poste, mirando a cámara.
   Gente: x −120…120, cualquier z ≥ 0 (D2: SKI cae en (−10, 640), Brusca en (92, 560)).
   o: { frasco: true | {x, y, z} (el frasco «Pierna izq. (parcial)», bien legible; por defecto en la balda de la derecha, x 186, y −110,
        z 820), brilla (t0: el suelo brilla para el siguiente salto, en o.brillaX/Z, por defecto (−10, 640)), setas (t0: por el brillo se
        ven setas gigantes con ojos), aterriza ([t, x, z]: polvo de las tablas), luces (0…1), niebla (1), items, post, tono }
   ===================================================================== */
const ALMACEN_SK = { XS: 200, XF: 270, TRAMO: 180, BALDAS: [-20, -110, -200, -290, -380, -470, -560], LAMPARAS: { x: 0, y: -330, z0: 270, paso: 540 }, RELOJ: [-186, -235, 700], FRASCO: [186, -110, 820], BRILLA: [-10, 640] };
const DEC_ETIQ_SK = ['Costilla, 3.ª izq.', 'Dedo (meñique)', 'Rótula', 'Oreja der.', 'Clavícula', 'Muela', 'Uña', 'Codo', 'Talón', 'Pulgar izq.', 'Vértebra 4', 'Ceja'];
function decAlmacenPaintSK() {
  if (DEC_SK.alm) return; const Q = ALMACEN_SK, r = mulberry32(7101), M = PAL_SK.tabla;
  /* un segmento de pared de estanterías (8 tramos = 1440 cm, 1100 de alto) en alzado: postes, baldas, fondo oscuro y lo que hay en cada balda */
  const SEG = Q.TRAMO * 8, HT = 1100, cm = 1.3, w = Math.round(SEG / cm), h = Math.round(HT / cm);
  const pared = semilla => { const c = mk(w, h), g = c.getContext('2d'), rr = mulberry32(semilla); g.imageSmoothingEnabled = false; const F = (x, y, ww, hh, col) => { g.fillStyle = typeof col === 'string' ? col : cssc(col); g.fillRect(Math.round(x), Math.round(y), Math.max(1, Math.round(ww)), Math.max(1, Math.round(hh))); };
    F(0, 0, w, h, [16, 12, 14]); const Y = yy => h + yy / cm;
    /* el fondo: tablas verticales muy oscuras */ for (let x = 0; x < w; x += 9) F(x, 0, 1, h, [10, 8, 10]);
    /* lo que hay en cada balda */
    for (let b = 0; b < Q.BALDAS.length; b++) { const yb = Y(Q.BALDAS[b]); let x = 4;
      while (x < w - 10) { const k = rr(), tramoX = x % (Q.TRAMO / cm); if (tramoX < 6) { x += 6; continue; }
        if (k < .5) { /* un frasco */ const fw = 9 + Math.round(rr() * 8), fh = 14 + Math.round(rr() * 22), cont = [[150, 120, 60], [90, 110, 70], [40, 30, 50], [170, 150, 120], [110, 60, 50], [24, 10, 34]][Math.floor(rr() * 6)], lleno = .3 + rr() * .7;
          F(x, yb - fh, fw, fh, [70, 80, 84]); F(x + 1, yb - fh * lleno, fw - 2, fh * lleno - 1, cont); F(x + 1, yb - fh + 1, 1, fh - 2, [170, 190, 190]); F(x, yb - fh - 3, fw, 3, [90, 64, 44]);
          if (cont[0] === 24) F(x + 2, yb - fh * lleno + 1, 2, 2, [150, 90, 220]);   /* éter: un brillo violeta */
          const ly = yb - fh * .55; F(x + 1, ly - 3, fw - 2, 6, [214, 204, 176]); for (let q = 0; q < fw - 4; q += 2) if (rr() < .7) F(x + 2 + q, ly - 1 + (rr() < .5 ? 0 : 1), 1, 1, [50, 40, 40]);
          x += fw + 2 + Math.round(rr() * 4); }
        else if (k < .8) { /* una caja de cartón o de madera con su etiqueta */ const bw = 22 + Math.round(rr() * 18), bh = 14 + Math.round(rr() * 14), mad = rr() < .4, col = mad ? [90, 62, 40] : [132, 100, 66];
          F(x, yb - bh, bw, bh, col); F(x, yb - bh, bw, 2, shc(col, .25)); F(x + bw - 2, yb - bh, 2, bh, shc(col, -.3)); if (mad) for (let q = 4; q < bh; q += 5) F(x, yb - bh + q, bw, 1, shc(col, -.25)); else F(x + bw / 2 - 1, yb - bh, 2, bh, shc(col, -.15));
          F(x + 3, yb - bh * .6, bw * .45, 6, [220, 210, 184]); for (let q = 0; q < bw * .4 - 2; q += 2) if (rr() < .7) F(x + 4 + q, yb - bh * .6 + 2 + (rr() < .5 ? 0 : 1), 1, 1, [60, 40, 40]);
          x += bw + 2 + Math.round(rr() * 6); }
        else if (k < .9) { /* un hueco con polvo */ x += 10 + Math.round(rr() * 20); }
        else { /* un montón de papeles, o una etiqueta caída */ F(x, yb - 4, 18, 4, [200, 190, 166]); F(x + 2, yb - 7, 14, 3, [184, 174, 150]); x += 22; } }
      /* la balda: canto de madera con su brillo y la sombra debajo */
      F(0, yb, w, 4, [70, 50, 36]); F(0, yb, w, 1, [140, 104, 70]); F(0, yb + 4, w, 3, [8, 6, 8]); }
    /* los postes de cada tramo, con sus escuadras y una placa con número */
    for (let x = 0; x <= w; x += Q.TRAMO / cm) { F(x - 3, 0, 6, h, [56, 40, 30]); F(x - 3, 0, 1, h, [96, 70, 50]); F(x + 2, 0, 1, h, [30, 22, 18]); for (const yy of Q.BALDAS) { F(x + 3, Y(yy) + 4, 4, 4, [40, 34, 34]); } F(x - 2, Y(-150), 4, 5, [176, 150, 90]); }
    /* la negrura de arriba */ const gr = g.createLinearGradient(0, 0, 0, Y(-640)); gr.addColorStop(0, 'rgba(6,4,8,1)'); gr.addColorStop(.6, 'rgba(6,4,8,.85)'); gr.addColorStop(1, 'rgba(6,4,8,0)'); g.fillStyle = gr; g.fillRect(0, 0, w, Y(-640));
    return decTexSK(c, cm); };
  /* el suelo: tablas largas a lo largo del pasillo, gastadas por el centro, con clavos, polvo y etiquetas caídas */
  const fw = Math.round((Q.XF * 2) / 2.6), fh = Math.round(SEG / 2.6), suelo = decPixSK(fw, fh, (x, y) => { const X = -Q.XF + x * 2.6, Z = SEG - y * 2.6, tb = Math.floor((X + 400) / 22), u = ((X + 400) % 22) / 22, off = hsh(tb, 3) * 600, seg = Math.floor((Z + off) / 380), vz = ((Z + off) % 380) / 380;
    let v = .35 + hsh(tb, seg) * .25 + N2(X * .01, Z * .04 + tb * 5) * .1 - (u < .06 ? .3 : 0) - (vz < .006 ? .3 : 0) + (Math.abs(X) < 90 ? .12 * (1 - Math.abs(X) / 90) : 0);
    if (Math.abs(X) > Q.XS - 4) v -= .18; let c = decRampaSK(M, v, x, y); if ((vz > .02 && vz < .03 || vz > .97) && (u > .3 && u < .45 || u > .6 && u < .7)) c = [36, 30, 30];
    return c; });
  const gs = suelo.getContext('2d'); for (let i = 0; i < 40; i++) { const x = r() * fw, y = r() * fh; gs.fillStyle = cssc([214, 204, 176]); gs.save(); gs.translate(x | 0, y | 0); gs.fillRect(0, 0, 3, 2); gs.restore(); }
  /* el reloj de pared: caja de madera, esfera de números romanos, péndulo detrás del cristal */
  const reloj = decPiezaSK(28, 58, (g, w_, h_, F) => { F(2, 0, 24, 58, [60, 36, 24]); F(3, 1, 22, 56, [92, 60, 38]); F(0, 0, 28, 3, [60, 36, 24]); F(0, 55, 28, 3, [60, 36, 24]); g.fillStyle = 'rgb(236,226,196)'; g.beginPath(); g.arc(14, 13, 10, 0, TAU); g.fill(); g.strokeStyle = 'rgb(176,140,70)'; g.lineWidth = 1.5; g.stroke();
    for (let i = 0; i < 12; i++) { const an = i / 12 * TAU; F(14 + Math.cos(an) * 8 - .5, 13 + Math.sin(an) * 8 - .5, 1, 1, [40, 30, 30]); } F(6, 26, 16, 28, [30, 22, 18]); F(7, 27, 1, 26, [140, 150, 150]); });
  DEC_SK.alm = { paredA: pared(7201), paredB: pared(7202), suelo: decTexSK(suelo, 2.6), reloj, SEG };
  /* el frasco de la pierna: más grande, con su etiqueta escrita a mano (la letra va en vivo, nítida) */
  DEC_SK.almFrasco = decPixSK(30, 40, (x, y) => { const cx = 14.5, u = (x - cx) / 13, top = 8, hombro = y < 13 ? 1 - Math.pow((13 - y) / 6, 2) * .45 : 1; if (y < 2) return Math.abs(x - cx) < 10 ? (y === 0 ? [150, 110, 72] : [104, 74, 48]) : null;
    if (y < 7) { if (Math.abs(x - cx) > 11) return null; return y === 6 ? [70, 50, 34] : decRampaSK(PAL_SK.tabla, .45 + (x < 8 ? .2 : 0) - (x > 22 ? .2 : 0) + ((x + y) % 4 === 0 ? .1 : 0), x, y); }   /* la tapa de corcho con su cordel */
    if (y === 7) return Math.abs(x - cx) < 9 ? [210, 190, 150] : null; if (Math.abs(u) > hombro || y > 39) return null;
    const vid = Math.abs(u) > hombro - .1, nivel = 15, liq = y >= nivel, borde = Math.abs(u) > hombro - .16;
    if (x === 4 && y > 10 && y < 36 || x === 5 && y > 14 && y < 30) return [214, 232, 232];                                    /* el brillo del cristal */
    if (vid) return [70, 86, 92]; if (!liq) return [96, 112, 112];
    const forma = Math.hypot((x - 13) / 4.5, (y - 27) / 10) < 1 || Math.hypot((x - 15) / 3.5, (y - 18) / 4) < 1;                   /* la forma oscura dentro, sin detalle */
    return forma ? decRampaSK([[54, 40, 38], [76, 56, 48]], .5 + N2(x * .4, y * .4) * .4, x, y) : decRampaSK([[110, 96, 58], [140, 124, 70], [170, 156, 96]], .4 + (borde ? -.3 : 0) + (y === nivel ? .5 : 0) + N2(x * .3, y * .3) * .15, x, y); });
}
/* el texto de la etiqueta, en vivo (letra a mano, legible); x, y, z del centro de la etiqueta, ancho en cm */
function decEtiquetaSK(txt, x, y, z, wcm, o = {}) {
  if (z - CAM.z < 15) return; const s = PS(z), p = PJ(x, y, z), w = wcm * s, h = (o.alto ?? 9) * s, rot = o.rot ?? -.04;
  ctx.save(); ctx.translate(p[0], p[1]); ctx.rotate(rot); ctx.fillStyle = 'rgb(232,222,192)'; ctx.fillRect(-w / 2, -h / 2, w, h); ctx.fillStyle = 'rgba(120,90,50,.35)'; ctx.fillRect(-w / 2, h / 2 - h * .12, w, h * .12); ctx.strokeStyle = 'rgba(90,60,40,.5)'; ctx.lineWidth = Math.max(.5 / U, .4 * s); ctx.strokeRect(-w / 2, -h / 2, w, h);
  ctx.fillStyle = 'rgb(34,24,30)'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; let fs = h * .5; ctx.font = `700 ${fs}px "Caveat", "Segoe Print", "Comic Sans MS", cursive`; const mw = ctx.measureText(txt).width; if (mw > w * .9) { fs *= w * .9 / mw; ctx.font = `700 ${fs}px "Caveat", "Segoe Print", "Comic Sans MS", cursive`; }
  ctx.fillText(txt, 0, o.sub ? -h * .1 : h * .04); if (o.sub) { ctx.font = `600 ${fs * .55}px "Caveat", "Segoe Print", cursive`; ctx.fillStyle = 'rgba(34,24,30,.75)'; ctx.fillText(o.sub, w * .18, h * .3); }
  ctx.restore();
}
/* una pared de pasillo (plano x = cte, de z0 a z1) vista desde dentro, por columnas de pantalla: en un plano así cada columna tiene una
   sola z, así que basta un drawImage por banda de ~3 px (sin recortes ni transformaciones): exacta y barata. dir: 1 si la textura avanza
   con z (pared de la izquierda), −1 si al revés (la de la derecha) */
function decParedSK(T, x, z0, z1, y0, y1, dir = 1, o = {}) {
  const za = Math.max(z0, CAM.z + 14); if (za >= z1) return; const K = FOC * CAM.zoom, XA = PJ(x, 0, za)[0], XB = PJ(x, 0, z1)[0], lo = Math.max(Math.min(XA, XB), -SW / 2 - 2), hi = Math.min(Math.max(XA, XB), SW / 2 + 2); if (hi <= lo) return;
  const zOf = X => CAM.z + (x - CAM.x) * K / (X - CAM.tx), iw = T.c.width, ih = T.c.height, L = z1 - z0, zMax = CAM.z + (o.lejos ?? 4800), v0 = (o.v0 ?? 0) * ih, vh = ih - v0;
  /* se recorta una vez a la pared de verdad (cuadrilátero) y se pinta por bandas: la escala en pantalla de una pared x = cte crece lineal con
     |X − tx|, así que la banda puede ser tanto más ancha cuanto más lejos del punto de fuga (error < 3 %) */
  const zf = Math.min(z1, zMax); if (zf <= za) return; const P = poly3([[x, y0, za], [x, y0, zf], [x, y1, zf], [x, y1, za]]); if (!P) return;
  ctx.save(); ctx.clip(P); ctx.imageSmoothingQuality = 'low';
  for (let X = lo; X < hi;) { const bw = Math.max(3 / U, Math.abs(X - CAM.tx) * .03), X2 = Math.min(hi, X + bw), zA = clamp(zOf(X), za, z1), zB = clamp(zOf(X2), za, z1); if (Math.min(zA, zB) > zMax) { X = X2; continue; }
    const uA = (zA - z0) / L, uB = (zB - z0) / L; let sA = (dir > 0 ? uA : 1 - uA) * iw, sB = (dir > 0 ? uB : 1 - uB) * iw; if (sB < sA) { const q = sA; sA = sB; sB = q; }
    const tA = PJ(x, y0, zA)[1], tB = PJ(x, y0, zB)[1], bA = PJ(x, y1, zA)[1], bB = PJ(x, y1, zB)[1], top = Math.min(tA, tB), bot = Math.max(bA, bB), px = (X2 - X) * U;
    const kk = typeof texMipU === 'function' ? Math.min(6, Math.max(0, Math.floor(Math.log2(Math.max(1, (sB - sA) / Math.max(.5, px)))))) : 0, img = kk ? texMipU(T, kk) : T.c, sc = img.width / iw, sw = Math.max(1, (sB - sA) * sc);
    /* la banda cubre de la arista más alta a la más baja (el recorte quita lo que sobra); la textura, estirada a ese alto medio */
    const hm = ((bA + bB) - (tA + tB)) / 2, vT = v0 + (top - (tA + tB) / 2) / hm * vh, vB = v0 + (bot - (tA + tB) / 2) / hm * vh;
    ctx.imageSmoothingEnabled = sw > px * 1.5 || vh > hm * U * 1.5; ctx.drawImage(img, Math.min(img.width - 1, sA * sc), vT, Math.min(sw, img.width - sA * sc), vB - vT, X, top, X2 - X + .4 / U, bot - top); X = X2; }
  ctx.restore();
}
function almacenSK(put_, t, o = {}) {
  decAlmacenPaintSK(); const Q = ALMACEN_SK, A = DEC_SK.alm, SEG = A.SEG, XS = Q.XS, luces = clamp(o.luces ?? 1); lightsBegin(); T0();
  fill('rgb(8,6,10)');
  /* los segmentos visibles: de la cámara hacia el fondo (6000 cm) */
  const s0 = Math.floor(Math.max(0, CAM.z - 200) / SEG), s1 = Math.floor((CAM.z + 6400) / SEG);
  /* el suelo (nítido cerca) y la luz de las lámparas en él */
  decNitSK(() => { for (let k = s0; k <= s1; k++) hplane(A.suelo, -Q.XF, Q.XF, k * SEG, (k + 1) * SEG, 0); });
  const lam = []; for (let z = Q.LAMPARAS.z0; z < CAM.z + 3400; z += Q.LAMPARAS.paso) if (z > CAM.z + 20) lam.push(z);
  /* las paredes de estanterías (dos lados) por segmentos */
  for (let k = s0; k <= s1; k++) { const z0 = k * SEG, z1 = z0 + SEG, Tl = (k % 2) ? A.paredA : A.paredB, Tr = (k % 2) ? A.paredB : A.paredA;
    put_(z1 + 1, () => { /* lo de arriba de y −700 es negrura: se pinta liso y la textura solo de ahí abajo */
      for (const sd of [-1, 1]) decPolySK([[sd * XS, -1600, Math.max(z0, CAM.z + 14)], [sd * XS, -1600, z1], [sd * XS, -698, z1], [sd * XS, -698, Math.max(z0, CAM.z + 14)]], 'rgb(7,5,9)');
      decParedSK(Tl, -XS, z0, z1, -700, 0, 1, { v0: 400 / 1100 }); decParedSK(Tr, XS, z0, z1, -700, 0, -1, { v0: 400 / 1100 }); }); }
  /* el canto de cada balda (su cara de arriba o de abajo, según la cámara), a lo largo de todo el pasillo */
  put_(Math.max(CAM.z + 40, 0) + 2, () => { const zA = Math.max(CAM.z + 14, 0), zB = CAM.z + 6400; for (const yb of Q.BALDAS) for (const sd of [-1, 1]) { const xa = sd * XS, xb = sd * (XS - 12); const top = CAM.y < yb; decPolySK([[xa, yb, zA], [xb, yb, zA], [xb, yb, zB], [xa, yb, zB]], top ? 'rgb(84,60,42)' : 'rgb(20,14,12)'); } });
  /* las lámparas de campana, colgadas de la negrura, con su charco de luz */
  lam.forEach((z, i) => { const k = luces * clamp(1 - (z - CAM.z - 1200) / 2600) * (i % 7 === 3 ? parpadeo(t, i, 'neon') : parpadeo(t, i, 'bombilla')), col = [255, 206, 140];
    if (k > .02) decCharcoSK(Q.LAMPARAS.x, 0, z, 230, col, .5 * k);
    put_(z, () => { lamparaColgante(t, { x: Q.LAMPARAS.x, y: Q.LAMPARAS.y, z, y0: -1000, kind: 'campana', col, k, r: 22, rf: 1, sway: .3, shade: [50, 70, 60], vol: 0, glow: 60 });
      const L = VOLS[VOLS.length - 1]; if (L && L.z === z) { L.rf = 230; L.vol = z - CAM.z < 2000 ? .07 : 0; } }); });
  /* el reloj de pared, colgado del poste: hora y segundero con t; el péndulo se mece */
  { const [x, y, z] = Q.RELOJ; put_(z - 5, () => { if (z - CAM.z < 15) return; decBillSK({ ...decSprSK(A.reloj, 1.3), box: [-18.2, -37.7, 18.2, 37.7] }, x + 14, y, z); const s = PS(z), c = PJ(x + 14, y - 21, z), pc = PJ(x + 14, y - 1, z);
    const sec = Math.floor(t) % 60, an = sec / 60 * TAU - PI / 2, mn = (t / 60 + 17) / 60 * TAU - PI / 2, hr_ = ((t / 3600 + 3.6) / 12) * TAU - PI / 2; ctx.strokeStyle = 'rgb(30,20,20)'; ctx.lineCap = 'round';
    for (const [aa, L, wd] of [[hr_, 6, 1.6], [mn, 9, 1.1]]) { ctx.lineWidth = Math.max(.7 / U, wd * s); ctx.beginPath(); ctx.moveTo(c[0], c[1]); ctx.lineTo(c[0] + Math.cos(aa) * L * s, c[1] + Math.sin(aa) * L * s); ctx.stroke(); }
    ctx.strokeStyle = 'rgb(170,40,30)'; ctx.lineWidth = Math.max(.5 / U, .6 * s); ctx.beginPath(); ctx.moveTo(c[0], c[1]); ctx.lineTo(c[0] + Math.cos(an) * 10 * s, c[1] + Math.sin(an) * 10 * s); ctx.stroke();
    const pa = Math.sin(t * PI) * .35, pl = 24 * s; ctx.strokeStyle = 'rgb(176,140,70)'; ctx.lineWidth = Math.max(.6 / U, .8 * s); ctx.beginPath(); ctx.moveTo(pc[0], pc[1]); ctx.lineTo(pc[0] + Math.sin(pa) * pl, pc[1] + Math.cos(pa) * pl); ctx.stroke(); ctx.fillStyle = 'rgb(210,170,80)'; ctx.beginPath(); ctx.arc(pc[0] + Math.sin(pa) * pl, pc[1] + Math.cos(pa) * pl, 3.2 * s, 0, TAU); ctx.fill(); }); }
  /* algunas etiquetas legibles en las baldas de cerca (las que se leen de pasada) */
  for (let k = 0; k < 10; k++) { const z = 400 + k * 330 + (k % 3) * 40; if (z < CAM.z + 60 || z > CAM.z + 1500) continue; const sd = k % 2 ? 1 : -1, yb = Q.BALDAS[1 + (k % 3)]; put_(z - 1, () => decEtiquetaSK(DEC_ETIQ_SK[k % DEC_ETIQ_SK.length], sd * (XS - 2), yb - 14, z, 26, { alto: 7 })); }
  /* el frasco «Pierna izq. (parcial)» */
  if (o.frasco) { const [fx, fy, fz] = o.frasco === true ? Q.FRASCO : [o.frasco.x ?? Q.FRASCO[0], o.frasco.y ?? Q.FRASCO[1], o.frasco.z ?? Q.FRASCO[2]]; put_(fz - 3, () => { if (fz - CAM.z < 15) return; decBillSK(decSprSK(DEC_SK.almFrasco, 1.3), fx, fy, fz); decEtiquetaSK('Pierna izq. (parcial)', fx, fy - 26, fz - 1, 33, { alto: 12, sub: 'skuggi · n.º 2', rot: -.03 });
    const p = PJ(fx, fy - 28, fz); LGT(p[0], p[1], 90 * PS(fz), '255,220,170', .25); }); }
  /* el brillo del suelo para el siguiente salto (y las setas que se ven por él) */
  let kb = 0; if (o.brilla != null && t >= o.brilla) { const bx = o.brillaX ?? Q.BRILLA[0], bz = o.brillaZ ?? Q.BRILLA[1], a = t - o.brilla; kb = sm(clamp(a / 1.2));
    put_(bz + 160, () => { const s = PS(bz), c = PJ(bx, 0, bz), R = 150 * (.3 + .7 * kb);
      /* luz que sale por las rendijas de las tablas */ ctx.save(); ctx.globalCompositeOperation = 'screen'; for (let i = -8; i <= 8; i++) { const x = bx + i * 22 - ((bx + 400) % 22) + 11; if (Math.abs(x - bx) > R) continue; const hz = Math.sqrt(R * R - (x - bx) ** 2) * .9, P = poly3([[x - 1.2, -.4, bz - hz], [x + 1.2, -.4, bz - hz], [x + 1.2, -.4, bz + hz], [x - 1.2, -.4, bz + hz]]); if (P) { ctx.fillStyle = `rgba(170,255,200,${.9 * kb})`; ctx.fill(P); } }
      const g = ctx.createRadialGradient(c[0], c[1], 0, c[0], c[1], R * s * 1.6); g.addColorStop(0, `rgba(150,255,190,${.6 * kb})`); g.addColorStop(1, 'rgba(150,255,190,0)'); ctx.save(); ctx.translate(c[0], c[1]); ctx.scale(1, .3); ctx.translate(-c[0], -c[1]); ctx.fillStyle = g; ctx.fillRect(c[0] - R * s * 1.6, c[1] - R * s * 1.6, R * s * 3.2, R * s * 3.2); ctx.restore(); ctx.restore();
      /* las setas, al trasluz (una ventana al capítulo 2) */
      if (o.setas != null && t >= o.setas) { const ks = sm(clamp((t - o.setas) / .5)) * (1 - sm(clamp((t - o.setas - 1.6) / .5))); if (ks > 0) { const E = Array.from({ length: 28 }, (_, i) => { const an = i / 28 * TAU; return [bx + Math.cos(an) * R * .9, -.6, bz + Math.sin(an) * R * .8]; }), P = poly3(E);
        if (P) { ctx.save(); ctx.clip(P); ctx.globalAlpha = ks; ctx.fillStyle = 'rgb(40,90,60)'; ctx.fill(P); for (let i = 0; i < 5; i++) { const sx = bx + (i - 2) * 55, sz = bz + (i % 2) * 40 - 20, p = PJ(sx, 0, sz), q = PJ(sx, -60 - i % 3 * 20, sz), ss = PS(sz);
          ctx.fillStyle = 'rgb(236,226,200)'; ctx.fillRect(p[0] - 5 * ss, q[1], 10 * ss, p[1] - q[1]); ctx.fillStyle = 'rgb(200,50,60)'; ctx.beginPath(); ctx.ellipse(q[0], q[1], 26 * ss, 12 * ss, 0, PI, TAU); ctx.fill(); ctx.fillStyle = 'rgb(255,255,255)'; ctx.fillRect(q[0] - 9 * ss, q[1] + 2 * ss, 6 * ss, 6 * ss); ctx.fillRect(q[0] + 4 * ss, q[1] + 2 * ss, 6 * ss, 6 * ss); ctx.fillStyle = 'rgb(20,20,20)'; ctx.fillRect(q[0] - 7 * ss, q[1] + 4 * ss + Math.sin(t * 3 + i) * 1.5 * ss, 3 * ss, 3 * ss); ctx.fillRect(q[0] + 6 * ss, q[1] + 4 * ss + Math.sin(t * 3 + i) * 1.5 * ss, 3 * ss, 3 * ss); }
          ctx.restore(); } } }
      LGT(c[0], c[1], R * 3 * s, '150,255,190', .55 * kb); });
    put_(bz - 150, () => { if (kb <= 0) return; ctx.save(); ctx.globalCompositeOperation = 'lighter'; for (let i = 0; i < 26; i++) { const per = 1.2 + hsh(i, 1), u = ((t + hsh(i, 2) * per) % per) / per, an = hsh(i, 3) * TAU, rr = 140 * Math.sqrt(hsh(i, 4)), p = PJ(bx + Math.cos(an) * rr, -u * 160, bz + Math.sin(an) * rr * .8), sz = Math.max(1 / U, 2.4 * PS(bz)); ctx.fillStyle = `rgba(170,255,210,${kb * (1 - u)})`; ctx.fillRect(p[0], p[1], sz, sz); } ctx.restore(); }); }
  /* el polvo de las tablas al aterrizar */
  if (o.aterriza) { const [ta, ax, az] = o.aterriza; dustPut(dustBurst(t, ta, { x0: ax - 60, x1: ax + 60, y0: -10, y1: 0, z0: az - 40, z1: az + 40 }, 160, 71, { life: 4, vx: 300, vy: 120, vz: 160 }), { lit: false, dim: .5, dcol: [210, 180, 140], bands: [[0, az], [az, az + 2000]] }); }
  /* el polvo que flota en la luz de las lámparas */
  dustPut(dustAmbient(t, { x0: -190, x1: 190, y0: -420, y1: -10, z0: Math.max(0, CAM.z), z1: CAM.z + 2600 }, 220, 71), { bands: [[0, CAM.z + 700], [CAM.z + 700, CAM.z + 1500], [CAM.z + 1500, CAM.z + 3000]], dim: .03, bright: .7, dcol: [220, 200, 170] });
  /* la niebla: más densa hacia el punto de fuga del pasillo (por profundidad), antes de lo que está cerca */
  const nb = o.niebla ?? 1, DN = 1300; put_(CAM.z + DN, () => { if (nb <= 0) return; const vp = toPx([CAM.tx, CAM.ty]), ax = XS * FOC * CAM.zoom * U, ayD = Math.abs(CAM.y) * FOC * CAM.zoom * U, ayU = Math.max(300, 700 + CAM.y) * FOC * CAM.zoom * U;
    ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); const col = [88, 78, 96];
    for (const [ay, y0, y1] of [[ayD, vp[1], H], [ayU, 0, vp[1]]]) { ctx.save(); ctx.beginPath(); ctx.rect(0, y0, W, y1 - y0); ctx.clip(); ctx.translate(vp[0], vp[1]); ctx.scale(ax / DN, ay / DN); const R = 1, g = ctx.createRadialGradient(0, 0, 0, 0, 0, R);
      for (const [d, a] of [[6000, .97], [3600, .85], [2400, .6], [1700, .3], [DN, 0]]) g.addColorStop(DN / d, cssc(col, a * nb)); ctx.fillStyle = g; ctx.fillRect(-R, -R, R * 2, R * 2); ctx.restore(); }
    ctx.restore(); T0(); });
  const fin = decCierreSK(o, { tono: [255, 238, 214], vig: .85, antesLuz: () => { tint([150, 130, 140], .25 * (o.grado ?? 1)); for (const L of VOLS) conoVol(L); } });
  const luz = (x, y, z) => { let k = .2, col = [255, 206, 140]; const v = volIn([x, y, z]); if (v) { k = Math.max(k, v.k * .7); }
    if (kb > 0) { const bx = o.brillaX ?? Q.BRILLA[0], bz = o.brillaZ ?? Q.BRILLA[1], kk = kb * clamp(1.2 - Math.hypot(x - bx, z - bz) / 300); if (kk > k) { k = kk; col = [150, 255, 190]; } } return { k, col }; };
  return decConItemsSK({ fin, luz }, put_, t, o);
}

/* =====================================================================
   LAS CARGAS: todo lo estático se pinta aquí una vez (y se calientan los rip-mapas de las paredes en perspectiva)
   ===================================================================== */
function decCalientaSK(T) { if (typeof texMipU === 'function') for (let k = 1; k <= 6; k++) texMipU(T, k); }
if (typeof LOAD_SERIE_SK !== 'undefined') LOAD_SERIE_SK.push(
  ['Nevando en Hvítmark…', () => { decCielosPaintSK(); decNieveBokehSK(); decPuffSK(); decTrincheraPaintSK(); }],
  /* la tierra de nadie y las ruinas solo salen en el capítulo 1 (SKNAD): en otro capítulo se pintarían la primera vez que se usen, y aquí costaban casi un minuto de carga */
  ['Cavando la tierra de nadie…', () => { if (typeof SKNAD === 'undefined') return; decNadiePaintSK(); }],
  ['Tallando las runas…', () => { if (typeof SKNAD === 'undefined') return; decRuinasPaintSK(); }],
  ['Subiendo a la loma…', () => { decLomaPaintSK(); decTunelPaintSK(); }],
  ['Etiquetando frascos…', () => { decAlmacenPaintSK(); decCalientaSK(DEC_SK.alm.paredA); decCalientaSK(DEC_SK.alm.paredB); }]);
