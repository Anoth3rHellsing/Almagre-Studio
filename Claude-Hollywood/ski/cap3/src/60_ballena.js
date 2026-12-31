/* =====================================================================
   SKI · CAPÍTULO 3 «LA ESPADA BARATA» · ESCENAS 6–11 (agente D2): LA VIEJA, DENTRO DE LA BALLENA, A MEDIAS, LO QUE QUEDA, EL SALTO Y SE ANOTA
   sceneViejaSK (SKVIE)  Amanecer rosa en la llanura lisa: la caravana pequeñita con sombras larguísimas. Silencio; «Peligro. Debajo.»; la
     arena vibra (granos que saltan, las bolas que tiemblan); la aleta corta la duna en línea recta, a ras de arena; desbandada; LA VIEJA SALTA
     (contrapicado, cascada de arena) y TAPA EL SOL (silueta con borde de luz, la sombra que barre la caravana); cae, y la ola de arena revuelca
     a medio mundo y tapa la cámara. SKI se planta con Ganga delante de las bolas: «¡Eh! ¡Tú! ¡La grande!»; el lomo, y un ojo del tamaño de
     una casa se abre a dos palmos («...Hola.»). CLONK contra la aleta (Ganga rebota y se dobla), la endereza contra la rodilla, la cola barre,
     salta y rueda, Pliego grita cláusulas detrás de una bola; la boca sube de la arena (un túnel de barbas) y se traga dos bolas y a SKI.
     Aguijón, en la duna: «¡NO LA SUELTES!».
   sceneDentroSK (SKDEN) A oscuras, solo los ojos ámbar de Grímr; las algas se encienden en verde y descubren la barriga (costillas como vigas,
     jugo que burbujea, lo tragado en años); la empuñadura de la espada vieja, sin hoja. El jugo le salpica la mano derecha y el éter la
     cubre («Mano derecha. Entera.»). La Vieja traga: el suelo se inclina, resbala, clava Ganga en la campanilla y se queda colgando; la
     barriga se contrae, tiembla y ESTORNUDA.
   sceneMediasSK (SKMED) El géiser de arena (altísimo) y lo que suelta, por orden: bola entera, bola rota, la carreta, el cartel de la caravana
     desaparecida (que se clava de pie: «ESCOLTA INCLUIDA») y SKI, agarrado a Ganga. La Vieja se hunde ofendidísima, resoplando, con la aleta muy
     digna. «¡He ganado!» · «A medias.» · el ábaco · «Diecisiete.» · el toque de Aguijón en la mano: no la suelta · «Ya está.»
   sceneQuedaSK (SKQUE)  El Oasis de la Gota al atardecer: endereza a Ganga a golpecitos sobre una piedra, clava la empuñadura vieja como una
     cruz pequeña (contraluz), «Es la peor espada del mercado.» · «Lo sé. Pero es mía.» · se dobla · suspiro · la vuelve a enderezar.
   sceneSaltoSK (SKSAL)  La arena del oasis brilla, Pliego se cierra de golpe (¡CLAC!), Brusca deja de masticar, «playa»; el túnel; el almacén
     (caen entre las baldas) y el INSERTO de la balda en movimiento: «Mano dcha.» (nuevo, con éter vivo) y, sin pararse, la cajita «Índice
     dcho.»; otra vez el brillo, y la ciudad hundida del capítulo 4: farolas, rayos de luz, burbujas y una cola de peces con corbata.
   sceneFinSK (SKFIN)    La losa tallada: ÉTER: 7 % · Se anota. y los créditos «3 · La espada barata» (portada de la del capítulo 2).
   Lo de los demás va con guarda y un respaldo sencillo (balFnSK / balTieneSK):
     K1 (12_reparto3.js): la Patrona, los escarabajos con sus bolas, la bola rota y Aguijón (monstruoSK/seresSK con REP_ANIM_SK, o su función);
     K2 (ski.js, 13_vieja.js): o.espada 'ganga' + o.doblez, los parches manoD/indiceD, las animaciones enderezar/colgar/arrastrado/alzar/
       alHombro/rodarDuna, empunaduraSK, y la Vieja: aletaSK, lomoSK, ojoSK, bocaSK, colaSK, saltoSK, hundeSK, estornudoSK;
     E1 (22_dunas.js): dunasSK (hora 'amanecer' / 'dia' / 'tarde'), oasisSK, ciudadHundidaSK, almacenSK con «Mano dcha.» e «Índice dcho.»;
     E2 (23_varadero.js): barrigaSK.
   SKI lleva la máscara y los parches del pecho, el antebrazo y el hombro; la MANO DERECHA desde SKDEN.eter. Ayudas: bal…SK. Todo es función
   de t; sin ctx.filter por cuadro. Publica balTiemposSK() (los instantes de todo lo que suena), como huiTiemposSK del capítulo 2.
   ===================================================================== */

/* LOS SITIOS (cm; y hacia abajo, suelo 0; la cámara mira hacia +z).
   LLANURA (SKVIE y SKMED): la caravana cruza a lo largo de x. SKI en SKI; las bolas de carga (con su escarabajo detrás) en BOLAS; la Patrona,
     Aguijón, Pliego y Brusca en sus sitios; la DUNA desde la que grita Aguijón al final (una loma baja a la izquierda, al fondo).
     La Vieja: la aleta llega por z desde ALETA0 hasta ALETA1 (de frente a la caravana) y se hunde; salta de SALTO.x0 a SALTO.x1 en z SALTO.z
     (cae en CAE); la cabeza (ojo, boca) asoma en CABEZA, delante de SKI; el GEISER del estornudo, en GEISER.
   OASIS (SKQUE y SKSAL): el agua en AGUA (centro y radios), la piedra de enderezar en PIEDRA, SKI sentado delante, la cruz en CRUZ. */
const BAL_SK = {
  LL: { SKI: [0, 900], BOLAS: [[300, 1080], [560, 1150], [820, 1060], [-330, 1160]], PATRONA: [-560, 1010], AGUIJON: [-820, 1120], PLIEGO: [170, 860], BRUSCA: [-230, 980],
    DUNA: [-1500, 2600, 260], ALETA0: [260, 9000], ALETA1: [260, 1500], SALTO: { x0: -1600, x1: 2400, z: 5200, alto: 2300 }, CAE: [2200, 5000], CABEZA: [80, 1500], GEISER: [700, 3400] },
  OA: { AGUA: [300, 2200, 900, 380], PIEDRA: [-60, 1000], SKI: [-140, 960], CRUZ: [120, 900], PLIEGO: [180, 860], BRUSCA: [-420, 1080], PALMAS: [[-900, 2600], [-520, 3000], [1300, 2500], [1700, 3100], [-1500, 3300], [800, 3400]] },
};
/* los sitios de E1 si los publica (formatos [x, z], [x, y, z] u {x, z}): se leen en la carga */
function balSitiosSK() { const xz = p => Array.isArray(p) ? (p.length > 2 ? [p[0], p[2]] : [p[0], p[1]]) : p && p.x != null ? [p.x, p.z] : null;
  try { if (typeof DUNAS_SK !== 'undefined' && DUNAS_SK) { const E = DUNAS_SK.LLANURA || DUNAS_SK.llanura || DUNAS_SK; const c = xz(E.CENTRO || E.SKI); if (c && Math.abs(c[0]) < 20000) { const dx = c[0] - BAL_SK.LL.SKI[0], dz = c[1] - BAL_SK.LL.SKI[1];
    if (Math.abs(dz) > 1) { const mv = p => { p[0] += dx; p[1] += dz; }; const L = BAL_SK.LL; [L.SKI, L.PATRONA, L.AGUIJON, L.PLIEGO, L.BRUSCA, L.DUNA, L.ALETA0, L.ALETA1, L.CAE, L.CABEZA, L.GEISER, ...L.BOLAS].forEach(mv); L.SALTO.x0 += dx; L.SALTO.x1 += dx; L.SALTO.z += dz; } } } } catch (e) { }
  try { if (typeof OASIS_SK !== 'undefined' && OASIS_SK) { const E = OASIS_SK, Q = BAL_SK.OA, p = Array.isArray(E.PIEDRA) ? [E.PIEDRA[0], E.PIEDRA[1]] : null; /* los de E1: [x, z(, alto)] */
    if (p) { Q.PIEDRA = p; Q.SKI = E.SKI ? [E.SKI[0], E.SKI[1]] : [p[0] - 80, p[1] - 60]; Q.CRUZ = E.CRUZ ? [E.CRUZ[0], E.CRUZ[1]] : [p[0] + 120, p[1] - 80]; Q.BRILLA = E.BRILLA ? [E.BRILLA[0], E.BRILLA[1]] : null;
      Q.PLIEGO = [Q.CRUZ[0] + 200, Q.CRUZ[1] - 40]; Q.BRUSCA = [Q.SKI[0] - 340, Q.SKI[1] + 140]; } } } catch (e) { } }

/* ===================================================================== LAS AYUDAS DE SIEMPRE (las del capítulo 2, con prefijo bal) ===================================================================== */
const balSegSK = (t, a, b) => clamp((t - a) / Math.max(1e-3, b - a));
const balEnSK = (t, a, b) => t >= a && t < b;
const balFnSK = n => typeof globalThis[n] === 'function' ? globalThis[n] : null;
const balKSK = id => typeof REP_ANIM_SK !== 'undefined' && !!REP_ANIM_SK[id];
/* el plano que toca: K = [[t0, 'nombre'], …] → { n, a, b, u, i } */
function balPlanoSK(t, K) { let i = 0; while (i < K.length - 1 && t >= K[i + 1][0]) i++; const a = K[i][0], b = i < K.length - 1 ? K[i + 1][0] : a + 4; return { n: K[i][1], a, b, u: clamp((t - a) / (b - a)), i }; }
const balMezSK = (A, B, u) => ({ x: lerp(A.x, B.x, u), y: lerp(A.y, B.y, u), z: lerp(A.z, B.z, u), zoom: A.zoom * Math.pow(B.zoom / A.zoom, u), tx: lerp(A.tx ?? 0, B.tx ?? 0, u), ty: lerp(A.ty ?? 0, B.ty ?? 0, u) });
const balEncSK = c => Array.isArray(c) ? cEnc(...c) : c;
/* C[n] = [A, B, ease?] (A y B: argumentos de cEnc), unos argumentos de cEnc, o una función (t, P) que da cualquiera de los dos */
function balCamSK(t, P, C) { let c = C[P.n]; if (typeof c === 'function') c = c(t, P); let cam;
  if (Array.isArray(c) && Array.isArray(c[0])) cam = balMezSK(balEncSK(c[0]), balEncSK(c[1] || c[0]), (c[2] || sm)(P.u)); else cam = balEncSK(c);
  camSet(cam); return cam; }
/* el temblor sin estado (px), con medida: L = [[t0, fuerza, dur?], …]; los largos (dur) son un retumbo que crece y se va */
function balTiembleSK(t, L) { let k = 0; for (const [t0, f, d] of L) { const a = t - t0; if (a < 0) continue; if (d) { if (a < d) k += f * Math.sin(PI * a / d) ** .6; } else if (a < .9) k += f * Math.exp(-a * 6); }
  k = Math.min(1.5, k) * H / 720; SHX += Math.sin(t * 91) * 9 * k + Math.sin(t * 37) * 4 * k; SHY += Math.cos(t * 77) * 7 * k; }
/* el empujón de cámara en los golpes fuertes (sin estado) */
function balEmpujeSK(t, L) { let pu = 0; for (const [t0, f] of L) { const a = t - t0; if (a >= 0 && a < .5) pu = Math.max(pu, f * Math.exp(-a / .08)); } if (pu > .005) { CAM.zoom *= 1 + .08 * pu; CAM.ty *= 1 + .08 * pu; } }
/* la pausa de impacto: la acción se queda quieta d segundos (la cámara y el polvo siguen) */
function balParonSK(t, L) { for (const [a, d] of L) if (t >= a && t < a + d) return a; return t; }
/* un recorrido: K = [[t, x, z, y?], …] → { x, z, y, mueve, dir } */
function balRutaSK(t, K, lin = true) { if (t <= K[0][0]) return { x: K[0][1], z: K[0][2], y: K[0][3] || 0, mueve: false, dir: 0 };
  for (let i = 0; i < K.length - 1; i++) { const a = K[i], b = K[i + 1]; if (t < b[0]) { const f = (t - a[0]) / Math.max(.01, b[0] - a[0]), u = lin ? f : sm(f);
    return { x: lerp(a[1], b[1], u), z: lerp(a[2], b[2], u), y: lerp(a[3] || 0, b[3] || 0, u), mueve: Math.hypot(b[1] - a[1], b[2] - a[2]) > 1, dir: Math.sign(b[1] - a[1]) }; } }
  const L = K[K.length - 1]; return { x: L[1], z: L[2], y: L[3] || 0, mueve: false, dir: 0 }; }
/* la y en pantalla (px) de un punto del mundo (h = alto en cm), para POS */
const balYSK = (x, h, z) => toPx(PJ(x, -h, z))[1];
/* bandas de cine para los planos épicos (k 0…1) */
function balBandasSK(k) { if (k <= 0) return; const h = Math.round(H * .118 * k); ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.fillStyle = '#000'; ctx.fillRect(0, 0, W, h); ctx.fillRect(0, H - h, W, h); ctx.restore(); T0(); }
const balGrimrSK = () => { POS.grimr = POS.ski ?? H * .3; };
/* un lienzo de píxeles (el de E si está) y su sprite de pie */
function balPixSK(w, h, fn) { if (typeof decPixSK === 'function') return decPixSK(w, h, fn); const c = mk(w, h), g = c.getContext('2d'), im = g.createImageData(w, h), d = im.data;
  for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) { const v = fn(x, y); if (!v) continue; const k = (y * w + x) * 4; d[k] = v[0]; d[k + 1] = v[1]; d[k + 2] = v[2]; d[k + 3] = v[3] ?? 255; } g.putImageData(im, 0, 0); return c; }
const balSprSK = (c, cm = 2.6, ax = .5) => ({ c, box: [-c.width * cm * ax, -c.height * cm, c.width * cm * (1 - ax), 0] });
function balBillSK(S, x, y, z, o = {}) { if (z - CAM.z < 12) return; ctx.save(); ctx.imageSmoothingEnabled = false; bill(S, x, y, z, o); ctx.restore(); }
const BAL_X_SK = {};
/* EL SUELO DE VERDAD: mientras se colocan los personajes de un decorado de dunas (balMundoSK lo apunta en BAL_SITIO_SK), todo lo que pisa arena
   (balSkiSK, balMonSK, balBolaSK) suma la altura que publica el decorado (dunAlturaSK) en su (x, z): nadie flota ni se hunde si se mueve un sitio. */
let BAL_SITIO_SK = null;
const balSueloSK = (x, z) => BAL_SITIO_SK && typeof dunAlturaSK === 'function' ? dunAlturaSK(x, z, BAL_SITIO_SK) : 0;

/* ===================================================================== LOS GOLPES Y LA ARENA ===================================================================== */
/* la onomatopeya pegada al mundo (letras de píxel con contorno), como en el capítulo 2 */
function balOnoSK(s, t, t0, x, y, z, o = {}) { const a = t - t0, dur = o.dur ?? .8; if (!s || a < 0 || a > dur || z - CAM.z < 15) return; const p = toPx(PJ(x, -(y + a * 18), z)), u = PS(z) * U;
  const px = Math.max(2, Math.min(Math.round(H / (o.grande ? 42 : 60)), Math.round(u * 2.1 * (o.k ?? 1) * (1 + .6 * Math.exp(-a * 12))))), w = s.length * 6 * px - px;
  ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = clamp((dur - a) / .16) * clamp(a / .03); ctx.translate(Math.round(p[0]), Math.round(p[1])); ctx.rotate(o.rot ?? -.1);
  for (let pas = 0; pas < 2; pas++) for (let i = 0; i < s.length; i++) { if (s[i] === ' ') continue; const by = Math.round((hsh(i, Math.floor(t * 20)) - .5) * 1.4) * px * (a < .25 ? 1 : 0), xx = -w / 2 + i * 6 * px, yy = by - 7 * px;
    if (!pas) for (const [dx, dy] of [[1, 1], [-1, 0], [1, 0], [0, -1], [0, 1]]) pxText(ctx, s[i], xx + dx * px, yy + dy * px, px, '#1a1020'); else pxText(ctx, s[i], xx, yy, px, o.col ?? '#fff'); }
  ctx.restore(); T0(); }
/* la onomatopeya en pantalla (fx, fy 0…1), para los planos sin mundo */
function balOnoPantSK(s, t, t0, fx, fy, o = {}) { const a = t - t0, dur = o.dur ?? .9; if (a < 0 || a > dur) return; const px = Math.max(3, Math.round(H / (o.k ? 60 / o.k : 50) * (1 + .5 * Math.exp(-a * 10)))), w = s.length * 6 * px - px;
  ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = clamp((dur - a) / .18) * clamp(a / .03); ctx.translate(Math.round(W * fx), Math.round(H * fy - a * H * .02)); ctx.rotate(o.rot ?? -.08);
  for (let pas = 0; pas < 2; pas++) for (let i = 0; i < s.length; i++) { if (s[i] === ' ') continue; const by = Math.round((hsh(i, Math.floor(t * 20)) - .5) * 1.4) * px * (a < .25 ? 1 : 0), xx = -w / 2 + i * 6 * px, yy = by - 7 * px;
    if (!pas) for (const [dx, dy] of [[1, 1], [-1, 0], [1, 0], [0, -1], [0, 1], [2, 2]]) pxText(ctx, s[i], xx + dx * px, yy + dy * px, px, '#1a1020'); else pxText(ctx, s[i], xx, yy, px, o.col ?? '#fff'); }
  ctx.restore(); T0(); }
/* el golpe: destello, estrella de cómic, lo que salta (chispas de óxido, arena) y su onomatopeya. G = [t0, tipo, x, y, z, 'TEXTO', fuerza]
   tipos: metal (CLONK: chispas y óxido), arena (granos), golpe (polvo) */
function balGolpeSK(t, G) { const [t0, tipo, x, y, z, txt, f] = G, a = t - t0; if (a < 0 || a > 1 || z - CAM.z < 15) return; const s = PS(z), p = PJ(x, -y, z);
  ctx.save(); ctx.lineCap = 'round';
  if (tipo !== 'arena' && a < .14) { const R = (9 + 15 * clamp(a / .05)) * s * (1 + .6 * f), n = 10; ctx.beginPath(); for (let i = 0; i < n * 2; i++) { const an = i / (n * 2) * TAU + t0 * 5, r = (i % 2 ? .42 : 1) * R * (i % 2 ? 1 : .8 + .4 * hsh(i, t0)); ctx[i ? 'lineTo' : 'moveTo'](p[0] + Math.cos(an) * r, p[1] + Math.sin(an) * r); } ctx.closePath();
    ctx.fillStyle = '#1a1020'; ctx.fill(); ctx.save(); ctx.translate(p[0], p[1]); ctx.scale(.82, .82); ctx.translate(-p[0], -p[1]); ctx.fillStyle = tipo === 'metal' ? '#fff6d6' : '#ffd25a'; ctx.fill(); ctx.restore(); LGF(p[0], p[1], 70 * s * (1 + f), '255,236,190', .55 * (1 - a / .14)); }
  if (tipo !== 'arena') { const e = clamp(a / .28); if (e < 1) for (let i = 0; i < 9; i++) { const an = i / 9 * TAU + t0 * 3, r0 = (14 + e * 30) * s, r1 = r0 + (8 + 10 * hsh(i, t0)) * s * (1 - e * .5);
    ctx.strokeStyle = `rgba(255,252,236,${1 - e})`; ctx.lineWidth = Math.max(1 / U, 2.2 * s); ctx.beginPath(); ctx.moveTo(p[0] + Math.cos(an) * r0, p[1] + Math.sin(an) * r0); ctx.lineTo(p[0] + Math.cos(an) * r1, p[1] + Math.sin(an) * r1); ctx.stroke(); } }
  const n = tipo === 'arena' ? 34 : 16, cell = Math.max(1, Math.round(SKI.cell * s * U * 1.3)), cols = tipo === 'metal' ? ['#fff6d6', '#ffd25a', '#b8642e', '#7a4a2a'] : ['#f6dcae', '#e2b878', '#c89058', '#fff0d0'];
  ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); for (let i = 0; i < n; i++) { const an = -PI / 2 + (hsh(i, t0 * 7) - .5) * 2.6, v = (140 + 300 * hsh(i, t0 * 3)) * (.6 + f), tt = Math.min(a, .95), gr = 520;
    if (a > .85) continue; const q = toPx(PJ(x + Math.cos(an) * v * tt * .6, -(y + Math.max(-y, -Math.sin(an) * v * tt - gr * tt * tt)), z - 3));
    ctx.fillStyle = cols[i % cols.length]; ctx.globalAlpha = clamp(1 - a / .85); ctx.fillRect(Math.round(q[0] / cell) * cell, Math.round(q[1] / cell) * cell, cell, cell); } ctx.restore();
  ctx.restore(); T0();
  if (txt) balOnoSK(txt, t, t0 + .02, x, y + 40, z, { col: tipo === 'metal' ? '#ffe7a6' : '#ffd8a0', k: .9 + f * .7, rot: (hsh(t0, 2) - .5) * .4, dur: .6 + .3 * f }); }
/* la arena que salta (parábolas en píxeles del tamaño de los de SKI): B = {x0, x1, z0, z1} de donde sale; v (cm/s), n, col */
function balChorroSK(t, t0, B, o = {}) { const a = t - t0, life = o.life ?? 1.6; if (a < 0 || a > life + (o.dur ?? 0)) return; const n = o.n ?? 60, gr = o.gr ?? 760, sd = o.seed ?? (t0 * 3.1);
  ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); const cols = o.cols || [[246, 220, 172], [226, 186, 128], [200, 150, 96], [255, 240, 210]];
  for (let i = 0; i < n; i++) { const h = q => hsh(i + sd, q), st = h(9) * (o.dur ?? 0), aa = a - st; if (aa < 0 || aa > life) continue;
    const an = (o.ang ?? -PI / 2) + (h(1) - .5) * (o.abre ?? 1.4), v = (o.v ?? 600) * (.45 + .8 * h(2)), x = lerp(B.x0, B.x1, h(3)), z = lerp(B.z0, B.z1, h(4)) + (h(5) - .5) * (o.vz ?? 0) * aa;
    const px = x + Math.cos(an) * v * aa, py = (B.y ?? 0) + Math.sin(an) * v * aa + gr * aa * aa; if (z - CAM.z < 20) continue; if (py > 2 && aa > .1) continue;
    const q = toPx(PJ(px, Math.min(0, py), z)), cell = Math.max(1, Math.round((o.cm ?? 4) * PS(z) * U * (.7 + .6 * h(6))));
    ctx.globalAlpha = clamp((life - aa) / .3) * (o.a ?? 1); ctx.fillStyle = cssc(cols[i % cols.length]); ctx.fillRect(Math.round(q[0]), Math.round(q[1]), cell, cell); }
  ctx.restore(); T0(); }
/* una nube de polvo de arena (bocanadas que suben y se abren): el humo de E con color de arena, o círculos suaves */
function balPolvoSK(t, x, y, z, o = {}) { if (z - CAM.z < 20) return; if (typeof decHumoSK === 'function' && typeof decTintadoSK === 'function') { decHumoSK(t, x, y, z, { col: o.col || [232, 196, 146], a: o.a ?? .5, n: o.n ?? 10, per: o.per ?? 3, h: o.h ?? 300, r0: o.r0 ?? 60, r: o.r ?? 260, wx: o.wx ?? 120, seed: o.seed ?? 5 }); return; }
  const s = PS(z); for (let i = 0; i < (o.n ?? 10); i++) { const u = ((t + hsh(i, 1) * 3) % 3) / 3, p = PJ(x + u * (o.wx ?? 120), y - u * (o.h ?? 300), z), r = ((o.r0 ?? 60) + u * (o.r ?? 260)) * s; ctx.fillStyle = cssc(o.col || [232, 196, 146], (o.a ?? .5) * (1 - u) * .6); ctx.beginPath(); ctx.arc(p[0], p[1], r, 0, TAU); ctx.fill(); } }
/* una nube que revienta una vez en t0 (sale, se abre y se asienta): para los golpes contra el suelo */
function balNubeSK(t, t0, x, z, o = {}) { const a = t - t0; if (a < 0 || a > (o.vida ?? 4) || z - CAM.z < 20) return; const s = PS(z), n = o.n ?? 9, R = o.r ?? 260, img = typeof decTintadoSK === 'function' ? decTintadoSK(o.col || [236, 204, 156]) : null;
  for (let i = 0; i < n; i++) { const h = q => hsh(i + t0 * 7, q), k = 2 + h(1) * 1.5, e = (1 - Math.exp(-k * a)) / k, an = PI + h(2) * PI, d = R * (.4 + h(3)) * e * 2.4, px = x + Math.cos(an) * d * 1.6, py = -(30 + h(4) * R * .6) * e * 2 - a * 10, r = R * (.35 + .5 * h(5)) * (.6 + e * 1.6), p = PJ(px, py, z + (h(6) - .5) * 80), rr = r * s;
    const al = (o.a ?? .75) * clamp(1 - a / (o.vida ?? 4)) * clamp(a * 8); if (al < .01) continue;
    if (img) { ctx.globalAlpha = al; ctx.drawImage(img, p[0] - rr, p[1] - rr, rr * 2, rr * 2); } else { ctx.fillStyle = cssc(o.col || [236, 204, 156], al * .5); ctx.beginPath(); ctx.arc(p[0], p[1], rr, 0, TAU); ctx.fill(); } }
  ctx.globalAlpha = 1; }
/* la arena a pantalla completa que vuela con el viento (sin estado): n, a, viento (px/s), col 'r,g,b' */
function balVientoSK(t, o = {}) { ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); const n = o.n ?? 70, col = o.col || '250,228,190', sd = o.seed || 5;
  for (let i = 0; i < n; i++) { const d = .35 + hsh(i, sd) * .9, x = ((hsh(i, sd + 1) * W * 1.3 + (o.viento ?? 160) * t * d * W / 1280) % (W * 1.3) + W * 1.3) % (W * 1.3) - W * .15, y = H * (o.y0 ?? .35) + hsh(i, sd + 2) * H * (1 - (o.y0 ?? .35)) + Math.sin(t * 1.7 + i) * 6 * d;
    const s = Math.max(1, Math.round(d * 2.4 * H / 720)), L = s * (2 + d * 5); ctx.globalAlpha = (o.a ?? .5) * d * (.6 + .4 * Math.sin(t * 2 + i)); ctx.fillStyle = `rgb(${col})`; ctx.fillRect(Math.round(x), Math.round(y), L, s); }
  ctx.restore(); T0(); }

/* ===================================================================== SKI CON GANGA =====================================================================
   balSkiSK(put_, t, x, z, o) → R { x, z, y, dir, cab, anim }: skiSK de K con la máscara, los parches (pecho, antebrazo, hombro y, con o.mano, la
   mano derecha y el índice) y Ganga (o.espada 'ganga' de serie, o.doblez 0…1). o.anim puede ser una lista de preferencias: la primera que
   tenga SKI; las nuevas de K2 (enderezar, colgar, arrastrado, alzar, alHombro, rodarDuna) tienen su respaldo en las de siempre. Anota POS.ski. */
const BAL_ANIM_RESP_SK = { enderezar: ['guardia'], colgar: ['caida'], arrastrado: ['arrastrarse'], alzar: ['guardia'], alHombro: ['andar'], rodarDuna: ['rodar'], toque: ['golpe'] };
function balAnimSKISK(want, vista = 'tres4') { const A = SKI.ANIM[vista] || SKI.ANIM.tres4; for (const w of [].concat(want || 'reposo')) { if (A[w]) return w; for (const r of BAL_ANIM_RESP_SK[w] || []) if (A[r]) return r; } return 'reposo'; }
const BAL_UNA_SK = ['tajo', 'golpe', 'eter', 'caida', 'levantarse', 'tajoH', 'estocada', 'tajoArriba', 'parada', 'contra', 'esquiva', 'rodar', 'tropiezo', 'recibe', 'espadaAtascada', 'enderezar', 'alzar', 'rodarDuna'];
function balSkiSK(put_, t, x, z, o = {}) {
  const vista = SKI.ANIM[o.vista] ? o.vista : 'tres4', pedida = [].concat(o.anim || 'reposo')[0], anim = balAnimSKISK(o.anim, vista), A = SKI.ANIM[vista][anim], n = A.length, T = SKI.ANIM_T[vista][anim] * (o.lento || 1);
  const una = o.loop === true ? false : (o.una ?? BAL_UNA_SK.includes(anim)); let i = o.i ?? Math.floor(Math.max(0, t - (o.t0 ?? 0)) / T); i = una ? clamp(i, 0, n - 1) : ((i % n) + n) % n;
  /* los respaldos que no son lo mismo: colgar = el cuadro de caída quieto, en el aire */
  if (anim !== pedida && pedida === 'colgar') i = Math.floor(t * 6) % 2;
  const F = A[i] || {}, tumb = !!F.tumbado, k = o.k ?? 1, y = (o.y ?? 0) + balSueloSK(x, z), dir = o.dir === -1 ? -1 : 1, cab = y + (tumb ? 8 : 47) * SKI.cell * k;
  const R = { x, z, y, dir, F, i, anim, vista, k, cab, tumb };
  if (z - CAM.z > 15 && o.pos !== false) POS.ski = balYSK(x, cab, z);
  if (z - CAM.z < 15 || typeof skiSK !== 'function') return R;
  const parches = ['pecho', 'brazo', 'hombro'].concat(o.mano ? ['manoD', 'indiceD'] : []);
  const q = { ...o, y, anim, i, vista, parches, espada: o.sinEspada ? undefined : (o.espada ?? 'ganga'), doblez: Math.round(clamp(o.doblez ?? 0) * 8) / 8 }; delete q.t0; delete q.pos;
  skiSK(put_, t, x, z, q); return R; }
/* dónde está la mano de la espada (aprox., para el jugo, el éter y el toque): [x, alto, z] */
function balManoSK(R) { const F = R.F || {}, X = F.dx || 0, Y = F.dy || 0; return [R.x + R.dir * (7 + X) * SKI.cell * R.k, R.y + (60 - 36 - Y) * SKI.cell * R.k, R.z - 3]; }

/* ===================================================================== EL REPARTO DE K1 CON SU RESPALDO =====================================================================
   balMonSK(put_, t, id, x, z, o) → { cabeza, pies }: ids míos: patrona, aguijon, escarabajo (o.var 0…3: cobre, verdín, azul acero, oro viejo),
   pliego, brusca. Con K1: seresSK/monstruoSK con REP_ANIM_SK (o su propia función, si la da). o.anim: lista de preferencias. Sin K1, figuras
   de píxel sencillas (solo para que las escenas se prueben). o.quien: la clave de POS (de serie el id); o.pos false: no anota POS. */
const BAL_ALIAS_SK = { habla: 'hablar', mira: 'mirar', mirar: 'mira', asiente: 'asentir', cuenta: 'contar', rueda: 'rodar', huye: 'desbandada', desbandada: 'huye', empuja: 'rueda', grita: 'gritar' };
function balElegirSK(A, want) { for (const w of [].concat(want || 'reposo')) { if (A[w]) return w; const al = BAL_ALIAS_SK[w]; if (al && A[al]) return al; } return A.reposo ? 'reposo' : Object.keys(A)[0]; }
/* el id de K1 para los míos (si K1 los llama de otra forma, se busca aquí) */
function balIdKSK(id, o) { if (typeof REP_ANIM_SK === 'undefined') return id; const v = o.var || 0;
  if (id === 'escarabajo') for (const k of ['escarabajo' + (1 + v % 4), 'escarabajo' + (v % 4), 'escarabajo']) if (REP_ANIM_SK[k]) return k;
  return id; }
function balMonSK(put_, t, id, x, z, o = {}) {
  const kid = balIdKSK(id, o), A = typeof REP_ANIM_SK !== 'undefined' ? REP_ANIM_SK[kid] : null;
  if (A && typeof monstruoSK === 'function' && typeof ELENCO !== 'undefined' && ELENCO[kid]) {
    const q = { ...o, y: (o.y ?? 0) + balSueloSK(x, z), anim: balElegirSK(A, o.anim) }; if (!o.quien) q.quien = id; delete q.var; if (o.pos === false) q.pos = false;
    if (typeof rep3SerSK === 'function') { try { return rep3SerSK(put_, t, kid, x, z, q) || { cabeza: [x, 100, z], pies: [x, 0, z] }; } catch (e) { } }
    const f = typeof seresSK === 'function' ? seresSK : monstruoSK; return f(put_, t, kid, x, z, q) || { cabeza: [x, 100, z], pies: [x, 0, z] }; }
  const fn = balFnSK(id + 'SK'); if (fn && id !== 'escarabajo') return fn(put_, t, x, z, { ...o, anim: [].concat(o.anim || 'reposo')[0] }) || { cabeza: [x, 100, z], pies: [x, 0, z] };
  return balMonFbSK(put_, t, id, x, z, o); }
/* EL RESPALDO: bichos de píxel hechos con elipses (contorno oscuro), en la retícula de SKI (2,6 cm) */
const BAL_FB_SK = {};
function balFbPintaSK(id, v = 0) { const key = id + v; if (BAL_FB_SK[key]) return BAL_FB_SK[key];
  const MET = [[[184, 108, 62], [122, 66, 40], [232, 162, 100]], [[70, 140, 120], [40, 88, 80], [130, 200, 170]], [[90, 110, 160], [52, 62, 104], [150, 170, 220]], [[180, 150, 70], [116, 92, 44], [236, 210, 120]]];
  const el = (x, y, cx, cy, rx, ry) => ((x + .5 - cx) / rx) ** 2 + ((y + .5 - cy) / ry) ** 2 <= 1;
  let w, h, fn;
  if (id === 'escarabajo' || id === 'patrona') { const big = id === 'patrona', [c0, c1, c2] = big ? [[64, 46, 62], [36, 26, 38], [120, 96, 120]] : MET[v % 4]; w = big ? 40 : 26; h = big ? 40 : 20;
    fn = (x, y) => { const cx = w * .45, cy = h * (big ? .5 : .55), rx = w * .38, ry = h * (big ? .3 : .36);
      if (el(x, y, cx, cy, rx, ry)) { const l = (x - cx) / rx * .5 + (y - cy) / ry * .7; if (Math.abs(x - cx) < .6 && y < cy) return c1; return l < -.4 ? c2 : l > .3 ? c1 : c0; }
      if (el(x, y, cx + rx * .95, cy + ry * .2, w * .12, h * .13)) return big ? [52, 36, 50] : c1;
      if (big && el(x, y, cx + rx * 1.02, cy - ry * .05, w * .07, h * .05)) return [200, 230, 240];                                   /* las gafas de arena */
      if (big && y > cy - ry * 1.1 && y < cy - ry * .75 && Math.abs(x - cx - rx * .4) < w * .16) return [200, 70, 60];              /* el pañuelo */
      if (big && y > cy + ry * .1 && y < cy + ry * .35 && Math.abs(x - cx) < rx * .9) return x % 4 < 2 ? [150, 110, 60] : [90, 170, 210]; /* el cinturón de frascos */
      for (let k = 0; k < 3; k++) { const lx = cx - rx * .6 + k * rx * .6, ly = cy + ry * .8; if (y >= ly && y < h - 1 && Math.abs(x - lx - (y - ly) * (k - 1) * .3) < 1) return [30, 24, 28]; }
      return null; }; }
  else if (id === 'aguijon') { w = 48; h = 34; fn = (x, y) => { const cx = 22, cy = 24;
      if (el(x, y, cx, cy, 13, 6)) return x < cx - 4 ? [150, 112, 70] : [118, 84, 52];
      for (let k = 0; k < 4; k++) if (el(x, y, cx - 12 - k * 2.5, cy - 4 - k * 4.5, 3.4, 3.2)) return [136, 98, 60];                    /* la cola en arco */
      if (el(x, y, cx - 18, 4.5, 3.6, 3.2)) return [236, 228, 210];                                                                     /* el aguijón vendado */
      if (el(x, y, cx + 15, cy - 1, 4.5, 3.4) || el(x, y, cx + 19, cy - 3, 3, 2.4)) return [128, 92, 56];                               /* la pinza */
      if (el(x, y, cx + 10, cy - 3, 2, 1.4)) return [30, 20, 20];
      for (let k = 0; k < 4; k++) { const lx = cx - 8 + k * 5; if (y > cy + 4 && y < h - 1 && Math.abs(x - lx - (y - cy - 4) * .5) < 1) return [70, 50, 34]; }
      return null; }; }
  else return null;
  const c = balPixSK(w, h, (x, y) => { const v0 = fn(x, y); if (v0) return v0; for (const [dx, dy] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) if (x + dx >= 0 && x + dx < w && y + dy >= 0 && y + dy < h && fn(x + dx, y + dy)) return [30, 22, 26]; return null; });
  return (BAL_FB_SK[key] = c); }
function balMonFbSK(put_, t, id, x, z, o = {}) { const k = o.k ?? 1, y = (o.y ?? 0) + balSueloSK(x, z), dir = o.dir === -1 ? -1 : 1, an = [].concat(o.anim || 'reposo')[0];
  const altos = { patrona: 100, aguijon: 80, escarabajo: 50, pliego: 60, brusca: 110 }, cab = (altos[id] || 80) * k + y;
  if (z - CAM.z > 15 && o.pos !== false) POS[o.quien || id] = balYSK(x, cab, z);
  if (id === 'pliego' || id === 'brusca') return { cabeza: [x, cab, z], pies: [x, y, z] };
  const c = balFbPintaSK(id, o.var || 0); if (!c || z - CAM.z < 15) return { cabeza: [x, cab, z], pies: [x, y, z] };
  put_(o.zs ?? z - .3, () => { const cell = Math.max(1, Math.round(2.6 * k * PS(z) * U)), bob = /andar|rueda|rodar|desbandada|huye|empuja/.test(an) ? Math.abs(Math.sin(t * 14)) * 1.5 : (an === 'hablar' ? Math.abs(Math.sin(t * 9)) : 0),
      [fx, fy] = toPx(PJ(x, -(y + bob * 2.6 * k), z)); c.foot = c.width / 2;
    ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.fillStyle = 'rgba(60,30,20,.3)'; ctx.fillRect(fx - c.width * cell * .45, toPx(PJ(x, 0, z))[1] - cell, c.width * cell * .9, cell * 2); ctx.restore(); T0();
    pxBlit(c, fx, fy, cell, { flip: dir < 0, a: o.a, rot: o.rot }); });
  return { cabeza: [x, cab, z], pies: [x, y, z] }; }

/* ===================================================================== LAS BOLAS DE CARGA =====================================================================
   balBolaSK(put_, t, x, z, o): cántaros envueltos en barro, una esfera de o.r cm (de serie 80) que rueda (o.giro: radianes, de serie x / r).
   o.rota: la cáscara abierta y los cántaros rotos (0…1: cuánto se ha abierto). Con K1 (bolaSK / bolaRotaSK) se usa lo suyo. */
function balBolaPintaSK() { if (BAL_X_SK.bola) return BAL_X_SK.bola; const n = 64, r = mulberry32(3301);
  const c = balPixSK(n, n, (x, y) => { const u = (x + .5 - n / 2) / (n / 2), v = (y + .5 - n / 2) / (n / 2), d = u * u + v * v; if (d > 1) return null; if (d > .9) return [70, 44, 30];
    const nz = N2(x * .22, y * .22) * .5 + N2(x * .6, y * .6) * .25, l = clamp(.55 - u * .25 - v * .35 + nz * .3), band = Math.abs(Math.sin((u * .8 + v * .4) * 5)) < .12;
    if (band) return [92, 60, 40]; return balRampaSK([[96, 62, 40], [140, 96, 60], [180, 130, 82], [214, 170, 116]], l, x, y); });
  const g = c.getContext('2d'); for (let i = 0; i < 7; i++) { const a = r() * TAU, d = r() * 22; g.fillStyle = 'rgba(80,140,170,.85)'; g.fillRect(n / 2 + Math.cos(a) * d | 0, n / 2 + Math.sin(a) * d | 0, 3, 2); }
  return (BAL_X_SK.bola = c); }
/* una rampa tramada (la de E si está) */
function balRampaSK(R, v, x, y) { if (typeof decRampaSK === 'function') return decRampaSK(R, v, x, y); v = clamp(v) * (R.length - 1); return R[Math.min(R.length - 1, Math.round(v))]; }
function balBolaSK(put_, t, x, z, o = {}) { const r = o.r ?? 80, y = (o.y ?? 0) + balSueloSK(x, z);
  /* la de K1 (rep3BolaSK: r en celdas, giro en radianes; rota sí o no) */
  if (typeof rep3BolaSK === 'function' && typeof REP_CELL_SK !== 'undefined') { try { return rep3BolaSK(put_, t, x, y, z, { r: Math.round(r / REP_CELL_SK), giro: o.giro, rota: o.rota != null && o.rota > .25, semilla: o.semilla ?? Math.round(Math.abs(x)) % 7 }); } catch (e) { } }
  if (z - CAM.z < 15) return;
  put_(o.zs ?? z, () => { const s = PS(z), p = PJ(x, -(y + r), z), R = r * s, c = balBolaPintaSK();
    if (y < 40) balSombraSK(x, z, r * 1.1, .35 * (1 - y / 60));
    ctx.save(); ctx.imageSmoothingEnabled = false;
    if (o.rota != null) { const ab = clamp(o.rota);
      /* la cáscara abierta en dos mitades y los cántaros rotos por la arena */
      for (const sd of [-1, 1]) { ctx.save(); ctx.translate(p[0] + sd * R * (.15 + .5 * ab), p[1] + R * .35 * ab); ctx.rotate(sd * .9 * ab); ctx.beginPath(); ctx.rect(sd < 0 ? -R : 0, -R, R, R * 2); ctx.clip(); ctx.drawImage(c, -R, -R, R * 2, R * 2); ctx.restore(); }
      ctx.fillStyle = 'rgb(60,36,26)'; for (const sd of [-1, 1]) { ctx.beginPath(); ctx.ellipse(p[0] + sd * R * (.15 + .5 * ab), p[1] + R * .35 * ab, R * .12, R * .9, sd * .9 * ab, 0, TAU); ctx.fill(); }
      for (let i = 0; i < 9; i++) { const h = q => hsh(i, q + 4), q = PJ(x + (h(1) - .5) * r * 3.2, -6 * h(2), z - 20 + h(3) * 40); ctx.fillStyle = i % 3 ? 'rgb(196,120,80)' : 'rgb(150,86,58)'; ctx.beginPath(); ctx.moveTo(q[0], q[1]); ctx.lineTo(q[0] + 12 * s, q[1] - 7 * s); ctx.lineTo(q[0] + 18 * s, q[1] + 2 * s); ctx.fill(); }
      ctx.fillStyle = `rgba(110,170,210,${.55 * ab})`; ctx.beginPath(); const c0 = PJ(x, 0, z); ctx.ellipse(c0[0], c0[1], R * 1.5 * ab, R * .25 * ab, 0, 0, TAU); ctx.fill(); }
    else { ctx.translate(p[0], p[1]); ctx.rotate(o.giro ?? x / r); ctx.drawImage(c, -R, -R, R * 2, R * 2); ctx.rotate(-(o.giro ?? x / r));
      const g = ctx.createRadialGradient(-R * .35, -R * .4, R * .1, 0, 0, R); g.addColorStop(0, 'rgba(255,230,190,.25)'); g.addColorStop(.6, 'rgba(0,0,0,0)'); g.addColorStop(1, 'rgba(40,20,10,.35)'); ctx.fillStyle = g; ctx.beginPath(); ctx.arc(0, 0, R, 0, TAU); ctx.fill(); }
    ctx.restore(); }); }
function balSombraSK(x, z, r, a) { if (typeof sombraContacto === 'function') { sombraContacto(x - r, x + r, z - r * .35, z + r * .35, { a, r: r * .4, col: [110, 60, 40] }); return; } const c = PJ(x, 0, z), s = PS(z); ctx.fillStyle = `rgba(110,60,40,${a})`; ctx.beginPath(); ctx.ellipse(c[0], c[1], r * s, r * .2 * s, 0, 0, TAU); ctx.fill(); }
/* un escarabajo empujando su bola (al revés, con las patas de atrás, como los de verdad): la bola en x, él detrás según dir */
function balCargaSK(put_, t, x, z, o = {}) { const r = o.r ?? 80, dir = o.dir ?? 1; balBolaSK(put_, t, x, z, { r, giro: o.giro ?? (x / r), y: o.y });
  if (o.sinBicho) return; balMonSK(put_, t, 'escarabajo', x - dir * (r + 22), z + 4, { anim: o.anim || (o.mueve ? ['empuja', 'rueda', 'andar'] : 'reposo'), t0: o.t0 ?? 0, dir: -dir, var: o.var, pos: false, luz: o.luz, borde: o.borde }); }

/* ===================================================================== UTILERÍA =====================================================================
   balEmpunaduraSK(put_, t, x, y, z, o): la empuñadura de la espada vieja, sin hoja (la de K2, empunaduraSK, si está). o.ang (rad), o.clavada.
   balAbacoSK, balCartelSK (el cartel de la caravana desaparecida), balCarretaSK (la carreta vieja). */
function balEmpunaduraSK(put_, t, x, y, z, o = {}) { const f = balFnSK('empunaduraSK'); if (f && y < 6) { try { f(put_, t, x, z, { ...o, hunde: o.hunde ?? 0 }); return; } catch (e) { } }
  put_(o.zs ?? z - 1, () => { if (z - CAM.z < 15) return; const s = PS(z), p = PJ(x, -y, z), c = Math.max(1 / U, 2.6 * s * (o.k ?? 1)); ctx.save(); ctx.translate(p[0], p[1]); ctx.rotate(o.ang ?? 0);
    const R = (cx, cy, w, h, col) => { ctx.fillStyle = col; ctx.fillRect(cx * c, cy * c, w * c, h * c); };
    R(-1.5, -18, 3, 3, 'rgb(30,24,28)'); R(-1, -17.5, 2, 2, 'rgb(200,152,78)');                       /* el pomo */
    R(-1, -15, 2, 8, 'rgb(30,24,28)'); R(-.5, -15, 1, 8, 'rgb(130,88,54)');                           /* el puño */
    R(-6, -7, 12, 2, 'rgb(30,24,28)'); R(-5.5, -7, 11, 1, 'rgb(182,186,200)');                         /* la cruz */
    R(-1.5, -5, 3, 5, 'rgb(30,24,28)'); R(-1, -5, 2, 4, 'rgb(98,102,122)'); R(-1, -1.5, 1, 1.5, 'rgb(84,52,40)');   /* el muñón de hoja, comido */
    ctx.restore(); }); }
function balAbacoSK(x, y, z, o = {}) { if (z - CAM.z < 15) return; const s = PS(z) * (o.k ?? 1), p = PJ(x, -y, z); ctx.save(); ctx.translate(p[0], p[1]); ctx.rotate(o.rot ?? 0);
  ctx.fillStyle = 'rgb(80,50,30)'; ctx.fillRect(-22 * s, -16 * s, 44 * s, 4 * s); ctx.fillRect(-22 * s, 12 * s, 44 * s, 4 * s); ctx.fillRect(-22 * s, -16 * s, 4 * s, 32 * s); ctx.fillRect(18 * s, -16 * s, 4 * s, 32 * s);
  for (let k = 0; k < 4; k++) { const yy = -9 * s + k * 7 * s; ctx.fillStyle = 'rgb(60,40,26)'; ctx.fillRect(-18 * s, yy, 36 * s, 1 * s); for (let b = 0; b < 5; b++) { const mv = (o.cuenta ?? 0) > k * 5 + b ? 1 : 0, bx = -15 * s + b * 4.4 * s + mv * 12 * s; ctx.fillStyle = (k + b) % 2 ? 'rgb(90,170,210)' : 'rgb(220,190,120)'; ctx.fillRect(bx, yy - 2 * s, 3.4 * s, 4 * s); } }
  ctx.restore(); }
function balCartelPintaSK() { if (BAL_X_SK.cartel) return BAL_X_SK.cartel; const w = 240, h = 120, c = mk(w, h), g = c.getContext('2d');
  g.fillStyle = 'rgb(140,96,60)'; g.fillRect(0, 0, w, h); g.fillStyle = 'rgb(110,72,44)'; for (let i = 0; i < 4; i++) g.fillRect(0, i * 30 + 28, w, 3); g.strokeStyle = 'rgb(60,36,22)'; g.lineWidth = 6; g.strokeRect(3, 3, w - 6, h - 6);
  g.fillStyle = 'rgb(236,220,180)'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.font = '700 30px "Bebas Neue", sans-serif'; g.fillText('CARAVANA DEL POZO SECO', w / 2, 36); g.font = '700 26px "Bebas Neue", sans-serif'; g.fillStyle = 'rgb(255,200,90)'; g.fillText('· ESCOLTA INCLUIDA ·', w / 2, 80);
  g.fillStyle = 'rgba(60,30,20,.4)'; for (let i = 0; i < 40; i++) g.fillRect(hsh(i, 1) * w, hsh(i, 2) * h, 3, 2);
  return (BAL_X_SK.cartel = c); }
/* el cartel en el mundo: un tablón con su poste (o.giro, o.hunde: cm del poste bajo la arena) */
function balCartelSK(x, y, z, o = {}) { if (z - CAM.z < 15) return; const s = PS(z), p = PJ(x, -y, z), c = balCartelPintaSK(), w = 200 * s, h = w / 2; ctx.save(); ctx.translate(p[0], p[1]); ctx.rotate(o.giro ?? 0);
  ctx.fillStyle = 'rgb(84,56,36)'; ctx.fillRect(-6 * s, -10 * s, 12 * s, 150 * s - (o.hunde ?? 0) * s); ctx.imageSmoothingEnabled = true; ctx.drawImage(c, -w / 2, -150 * s - h / 2, w, h); ctx.restore(); }
/* la carreta vieja, tumbada o de pie: un sprite de píxel (rueda grande, varales) */
function balCarretaPintaSK() { if (BAL_X_SK.carreta) return BAL_X_SK.carreta; const w = 80, h = 44;
  const c = balPixSK(w, h, (x, y) => { const rw = (cx, cy, R) => { const d = Math.hypot(x + .5 - cx, y + .5 - cy); return d < R && (d > R - 2.4 || Math.abs(x + .5 - cx) < .8 || Math.abs(y + .5 - cy) < .8 || d < 2); };
    if (rw(22, 30, 13) || rw(58, 30, 13)) return [70, 46, 30]; if (y >= 12 && y < 24 && x >= 8 && x < 72) return y === 12 ? [170, 122, 78] : (x % 9 === 0 ? [90, 60, 40] : [132, 92, 58]);
    if (y >= 17 && y < 19 && x >= 0 && x < 8) return [110, 76, 48]; if (y < 12 && x >= 10 && x < 70 && (x - 10) % 12 < 2) return [110, 76, 48]; return null; });
  return (BAL_X_SK.carreta = c); }
function balCarretaSK(x, y, z, o = {}) { if (z - CAM.z < 15) return; const s = PS(z), p = PJ(x, -y, z), c = balCarretaPintaSK(), k = 2.6 * s * (o.k ?? 1.6); ctx.save(); ctx.imageSmoothingEnabled = false; ctx.translate(p[0], p[1]); ctx.rotate(o.giro ?? 0); ctx.drawImage(c, -c.width * k / 2, -c.height * k, c.width * k, c.height * k); ctx.restore(); }

/* ===================================================================== LA VIEJA: LA DE K2 O MI RESPALDO =====================================================================
   balVieSK(parte, put_, t, x, z, o): llama a la de K2 (aletaSK, lomoSK, ojoSK, bocaSK, colaSK, saltoSK, hundeSK, estornudoSK) si existe, con
   (put_, t, x, z, o); si no, el respaldo (balAletaFbSK…). Mis opciones (las de K2 pueden llamarse igual; ver su cabecera): k (escala), dir (±1:
   hacia dónde nada), h (lo que asoma, cm), abre (0…1), t0. El respaldo: piel de píxel gris parda (callos, percebes de piedra, cicatrices de
   arpón) en tramas de 2,6 cm, puesta en un plano de frente en su z; luz de arriba a la izquierda y borde de luz si o.contraluz. */
function balPielPintaSK() { if (BAL_X_SK.piel) return BAL_X_SK.piel; const n = 128, r = mulberry32(777), perc = [], cic = [];
  for (let i = 0; i < 26; i++) perc.push([r() * n, r() * n, 1.4 + r() * 2.6]); for (let i = 0; i < 5; i++) cic.push([r() * n, r() * n, r() * PI, 12 + r() * 20]);
  const R = [[58, 46, 46], [78, 64, 60], [102, 86, 78], [126, 108, 94], [150, 132, 112]];
  const c = balPixSK(n, n, (x, y) => { let v = .5 + FBM(x * .05, y * .05, 3) * .45 + N2(x * .3, y * .3) * .12;
    for (const [px, py, rr] of perc) { const dx = ((x - px + n * 1.5) % n) - n / 2, dy = ((y - py + n * 1.5) % n) - n / 2, d = Math.hypot(dx, dy); if (d < rr) return d < rr * .45 ? [60, 52, 50] : [212, 202, 182]; if (d < rr + 1) return [44, 36, 36]; }
    for (const [cx, cy, a, L] of cic) { const dx = x - cx, dy = y - cy, u = dx * Math.cos(a) + dy * Math.sin(a), w = -dx * Math.sin(a) + dy * Math.cos(a); if (Math.abs(u) < L && Math.abs(w) < 1.1) return [176, 150, 132]; if (Math.abs(u) < L && Math.abs(w) < 3 && Math.abs(u % 5) < 1) return [168, 140, 124]; }
    return balRampaSK(R, v, x, y); });
  return (BAL_X_SK.piel = c); }
/* rellena el camino (en px de unidades del mundo) con la piel, en tramas del mundo a la profundidad z, y lo sombrea */
function balPielSK(P, x0, y0, x1, y1, z, o = {}) { const T = balPielPintaSK(), tile = 128 * 2.6 * (o.k ?? 1);
  ctx.save(); ctx.clip(P); ctx.imageSmoothingEnabled = false;
  const ox = Math.floor(x0 / tile) * tile + (o.desliza ?? 0) % tile - tile, oy = Math.floor(y0 / tile) * tile;
  for (let X = ox; X < x1 + tile; X += tile) for (let Y = oy; Y < y1 + tile; Y += tile) { const a = PJ(X, Y, z), b = PJ(X + tile, Y + tile, z); ctx.drawImage(T, a[0], a[1], b[0] - a[0] + .6 / U, b[1] - a[1] + .6 / U); }
  const A = PJ(x0, y0, z), B = PJ(x1, y1, z), g = ctx.createLinearGradient(A[0], A[1], B[0], B[1]);
  g.addColorStop(0, `rgba(255,230,200,${o.luz ?? .18})`); g.addColorStop(.45, 'rgba(0,0,0,0)'); g.addColorStop(1, `rgba(20,10,16,${o.sombra ?? .45})`); ctx.fillStyle = g; ctx.fillRect(A[0], A[1], B[0] - A[0], B[1] - A[1]);
  if (o.tinte) { ctx.fillStyle = cssc(o.tinte[0], o.tinte[1]); ctx.fillRect(A[0], A[1], B[0] - A[0], B[1] - A[1]); }
  ctx.restore();
  ctx.save(); ctx.strokeStyle = o.contraluz ? `rgba(255,236,190,${.9 * o.contraluz})` : 'rgba(30,20,24,.9)'; ctx.lineWidth = Math.max(1 / U, (o.contraluz ? 4 : 3) * PS(z)); ctx.stroke(P); ctx.restore(); }
/* un camino de puntos locales [dx, dy] (cm; y hacia arriba positivo) alrededor de (x, z), escala k, espejo dir */
function balCaminoSK(pts, x, y, z, k = 1, dir = 1) { const P = new Path2D(); pts.forEach(([a, b], i) => { const p = PJ(x + a * k * dir, y - b * k, z); i ? P.lineTo(p[0], p[1]) : P.moveTo(p[0], p[1]); }); P.closePath(); return P; }
/* una curva suave (Catmull-Rom) por puntos de control → puntos */
function balCurvaSK(C, n = 6) { const o = []; for (let i = 0; i < C.length - 1; i++) { const p0 = C[Math.max(0, i - 1)], p1 = C[i], p2 = C[i + 1], p3 = C[Math.min(C.length - 1, i + 2)];
  for (let k = 0; k < n; k++) { const s = k / n, s2 = s * s, s3 = s2 * s; o.push([0, 1].map(j => .5 * (2 * p1[j] + (-p0[j] + p2[j]) * s + (2 * p0[j] - 5 * p1[j] + 4 * p2[j] - p3[j]) * s2 + (-p0[j] + 3 * p1[j] - 3 * p2[j] + p3[j]) * s3))); } }
  o.push(C[C.length - 1]); return o; }

/* LA ALETA: o.h (alto sobre la arena, de serie 380), o.dir (−1: nada hacia la izquierda, el borde de ataque a la izquierda), o.k; la estela, el surco
   y el polvo detrás, la proa de arena delante. Anclaje: (x, z) = el pie de la aleta en la arena. */
function balAletaFbSK(put_, t, x, z, o = {}) { const h = o.h ?? 380, k = (o.k ?? 1) * h / 380, dir = o.dir ?? -1; if (h <= 2 || z - CAM.z < 20) return;
  const forma = balCurvaSK([[-170, -40], [-150, 40], [-90, 170], [10, 300], [120, 380], [150, 372], [100, 300], [96, 220], [118, 150], [96, 120], [130, 40], [170, -40]], 5);
  put_(z, () => { const P = balCaminoSK(forma, x, 0, z, k, dir); ctx.save(); const s0 = PJ(x - 800, 0, z), clip = new Path2D(); clip.rect(-SW, -2000, SW * 2, s0[1] + 2000 + 1); ctx.clip(clip);
    balPielSK(P, x - 200 * k, -400 * k, x + 200 * k, 0, z, { k: Math.max(.4, k), contraluz: o.contraluz }); ctx.restore();
    /* las mordidas del borde de atrás (muescas negras) */
    ctx.fillStyle = 'rgb(30,20,24)'; for (const [a, b] of [[104, 260], [100, 180]]) { const p = PJ(x + a * k * dir, -b * k, z); ctx.beginPath(); ctx.arc(p[0], p[1], 9 * k * PS(z), 0, TAU); ctx.fill(); }
    /* la proa de arena: un lomo que rompe delante y a los lados */
    const s = PS(z), base = PJ(x, 0, z); ctx.fillStyle = 'rgb(226,184,128)'; ctx.beginPath(); ctx.ellipse(base[0] + dir * 30 * k * s, base[1], 260 * k * s, 26 * k * s, 0, PI, TAU); ctx.fill();
    ctx.fillStyle = 'rgb(250,226,182)'; ctx.beginPath(); ctx.ellipse(base[0] + dir * 140 * k * s, base[1] - 6 * k * s, 90 * k * s, 16 * k * s, 0, PI, TAU); ctx.fill(); });
  if (o.estela !== false) { const v = o.vel ?? 1; put_(z + 30, () => { const s = PS(z);
      for (const [dz, col, w2] of [[-40, [255, 232, 186], 8], [40, [150, 100, 60], 12], [0, [180, 124, 72], 26]]) { ctx.strokeStyle = cssc(col, .7); ctx.lineWidth = Math.max(1, w2 * s * k); ctx.beginPath();
        for (let i = 0; i <= 20; i++) { const xx = x - dir * (60 + i * 90 * (o.largo ?? 1)) * k, p = PJ(xx, -.5, z + dz * k * (1 + i * .06)); i ? ctx.lineTo(p[0], p[1]) : ctx.moveTo(p[0], p[1]); } ctx.stroke(); }
      balPolvoSK(t, x - dir * 300 * k, -30, z + 40, { a: .38 * v, n: 9, per: 2.2, h: 240 * k, r0: 40 * k, r: 220 * k, wx: -dir * 300, seed: 13 }); });
    put_(z - 20, () => balChorroSK(t, Math.floor(t * 4) / 4, { x0: x + dir * 120 * k, x1: x + dir * 220 * k, z0: z - 40, z1: z + 40 }, { n: 26, v: 380 * k, ang: -PI / 2 + dir * .5, abre: 1.2, life: .6, cm: 3 * k, gr: 900, a: .9 }));
    put_(z - 21, () => balChorroSK(t, Math.floor(t * 4 + .5) / 4, { x0: x + dir * 120 * k, x1: x + dir * 220 * k, z0: z - 40, z1: z + 40 }, { n: 26, v: 380 * k, ang: -PI / 2 + dir * .5, abre: 1.2, life: .6, cm: 3 * k, gr: 900, a: .9, seed: 7 })); } }

/* EL LOMO: o.L (largo, de serie 1800), o.h (lo que asoma, de serie 320), o.desliza (la piel que pasa, cm), con arena que resbala por los lados.
   Anclaje: (x, z) = el centro del lomo en la arena. */
function balLomoFbSK(put_, t, x, z, o = {}) { const L = o.L ?? 1800, h = o.h ?? 320; if (h <= 2 || z - CAM.z < 20) return;
  put_(z, () => { const pts = []; for (let i = 0; i <= 40; i++) { const u = i / 40 * 2 - 1; pts.push([u * L / 2, Math.max(-10, h * Math.pow(1 - u * u, .55) * (1 + .04 * Math.sin(u * 13)) - 10)]); }
    const P = balCaminoSK(pts, x, 0, z, 1, 1); balPielSK(P, x - L / 2, -h, x + L / 2, 0, z, { desliza: o.desliza, contraluz: o.contraluz, k: o.kPiel ?? 1 });
    const s = PS(z); ctx.fillStyle = 'rgb(232,192,136)'; for (const sd of [-1, 1]) { const b = PJ(x + sd * L * .48, 0, z); ctx.beginPath(); ctx.ellipse(b[0], b[1], L * .14 * s, 30 * s, 0, PI, TAU); ctx.fill(); }
    const b = PJ(x, 0, z); ctx.fillStyle = 'rgba(226,184,128,.9)'; ctx.fillRect(b[0] - L * .55 * s, b[1] - 3 * s, L * 1.1 * s, 6 * s); });
  put_(z - 10, () => { for (let k = 0; k < 2; k++) balChorroSK(t, Math.floor(t * 2 + k * .5) / 2, { x0: x - L * .45, x1: x + L * .45, z0: z - 20, z1: z, y: -h * .7 }, { n: 40, v: 120, ang: PI / 2, abre: 2.4, life: .7, gr: 600, cm: 3, a: .9, seed: k * 11 }); }); }

/* LA CABEZA CON EL OJO: la frente asoma de la arena (o.h), y en ella un ojo de abuela enfadada (o.R, de serie 120) que se abre (o.abre 0…1),
   mira (o.mira −1…1) y parpadea (o.parpadeo: t0). El ceño (o.enfado 0…1), las pestañas, las arrugas y los percebes. Anclaje: (x, z) = el centro
   de la frente en la arena; el ojo queda en (x + R·1,2, alto h·.55). */
function balOjoFbSK(put_, t, x, z, o = {}) { const R = o.R ?? 120, h = o.h ?? 520, L = o.L ?? 2400, ab = clamp(o.abre ?? 1), en = o.enfado ?? .8; if (z - CAM.z < 20) return;
  put_(z, () => { const pts = []; for (let i = 0; i <= 40; i++) { const u = i / 40 * 2 - 1; pts.push([u * L / 2, h * Math.pow(Math.max(0, 1 - u * u), .5) - 10]); }
    balPielSK(balCaminoSK(pts, x, 0, z, 1, 1), x - L / 2, -h, x + L / 2, 0, z, { contraluz: o.contraluz });
    const s = PS(z), ex = x + R * 1.2, ey = -h * .55, c = PJ(ex, ey, z), r = R * s;
    /* las arrugas alrededor (patas de gallo) y la bolsa de debajo */
    ctx.strokeStyle = 'rgba(40,28,30,.75)'; ctx.lineWidth = Math.max(1 / U, 4 * s); ctx.lineCap = 'round';
    for (let i = 0; i < 4; i++) { ctx.beginPath(); ctx.ellipse(c[0], c[1] + r * .2, r * (1.25 + i * .18), r * (.8 + i * .12), 0, .15 * PI, .85 * PI); ctx.stroke(); }
    for (let i = 0; i < 4; i++) { const a = -.5 + i * .3; ctx.beginPath(); ctx.moveTo(c[0] + r * 1.35 * Math.cos(a), c[1] + r * .9 * Math.sin(a)); ctx.lineTo(c[0] + r * 1.9 * Math.cos(a), c[1] + r * 1.2 * Math.sin(a)); ctx.stroke(); }
    /* el globo: blanco amarillento, el iris ámbar verdoso, la pupila, el brillo; el párpado de arriba cae (cerrado: una raya) */
    ctx.save(); const P = new Path2D(); P.ellipse(c[0], c[1], r, r * .78 * Math.max(.04, ab), 0, 0, TAU); ctx.clip(P);
    ctx.fillStyle = 'rgb(236,224,190)'; ctx.fillRect(c[0] - r, c[1] - r, r * 2, r * 2);
    const ix = c[0] + (o.mira ?? 0) * r * .35, iy = c[1] + r * .08; ctx.fillStyle = 'rgb(170,128,40)'; ctx.beginPath(); ctx.arc(ix, iy, r * .55, 0, TAU); ctx.fill(); ctx.fillStyle = 'rgb(214,170,60)'; ctx.beginPath(); ctx.arc(ix - r * .08, iy - r * .08, r * .4, 0, TAU); ctx.fill();
    ctx.fillStyle = 'rgb(20,14,16)'; ctx.beginPath(); ctx.ellipse(ix, iy, r * .2, r * .32, 0, 0, TAU); ctx.fill(); ctx.fillStyle = 'rgba(255,255,240,.9)'; ctx.fillRect(ix - r * .3, iy - r * .32, r * .14, r * .14);
    /* el párpado: cae de arriba, pesado (piel), con el ceño torcido de enfado */
    ctx.fillStyle = 'rgb(92,74,70)'; ctx.beginPath(); ctx.moveTo(c[0] - r * 1.1, c[1] - r); ctx.lineTo(c[0] + r * 1.1, c[1] - r); ctx.lineTo(c[0] + r * 1.1, c[1] - r * .55 * en - r * .3 * (1 - ab)); ctx.lineTo(c[0] - r * 1.1, c[1] - r * .1 * en - r * .3 * (1 - ab)); ctx.fill();
    ctx.restore();
    ctx.strokeStyle = 'rgb(30,20,24)'; ctx.lineWidth = Math.max(1 / U, 6 * s); ctx.beginPath(); ctx.ellipse(c[0], c[1], r, r * .78 * Math.max(.04, ab), 0, 0, TAU); ctx.stroke();
    /* el ceño: un pliegue grueso, inclinado, con dos percebes; y tres pestañas de abuela */
    ctx.strokeStyle = 'rgb(60,46,46)'; ctx.lineWidth = Math.max(1 / U, 16 * s); ctx.beginPath(); ctx.moveTo(c[0] - r * 1.3, c[1] - r * (.95 + .2 * en)); ctx.quadraticCurveTo(c[0], c[1] - r * (1.3 - .1 * en), c[0] + r * 1.3, c[1] - r * (1.15 - .5 * en)); ctx.stroke();
    ctx.fillStyle = 'rgb(214,204,184)'; for (const [a, b] of [[-.7, 1.2], [.4, 1.25]]) { ctx.beginPath(); ctx.arc(c[0] + r * a, c[1] - r * b, r * .1, 0, TAU); ctx.fill(); }
    ctx.strokeStyle = 'rgb(30,20,24)'; ctx.lineWidth = Math.max(1 / U, 5 * s); const ly = c[1] - r * .78 * Math.max(.04, ab); for (let i = 0; i < 3; i++) { const lx = c[0] + r * (.2 + i * .3); ctx.beginPath(); ctx.moveTo(lx, ly + r * .05); ctx.quadraticCurveTo(lx + r * .1, ly - r * .2, lx + r * .25, ly - r * .22); ctx.stroke(); }
    LGT(c[0], c[1], r * 2.5, '255,220,160', .12 * ab); });
  put_(z - 10, () => balChorroSK(t, Math.floor(t * 1.5) / 1.5, { x0: x - L * .4, x1: x + L * .4, z0: z - 20, z1: z, y: -h * .8 }, { n: 34, v: 90, ang: PI / 2, abre: 2.4, life: .9, gr: 600, cm: 3, a: .9 })); }

/* LA BOCA: de frente, sale de la arena hacia la cámara: la mandíbula de arriba con su cortina de barbas, la garganta (un túnel oscuro), la lengua,
   y el labio de abajo con percebes. o.abre (0…1), o.sube (0…1: cuánto ha salido), o.W (ancho, de serie 1300). El labio de abajo va en z − 120 (tapa
   lo que está dentro). Anclaje: (x, z) = el centro de la boca en la arena. */
function balBocaFbSK(put_, t, x, z, o = {}) { const Wb = o.W ?? 1300, ab = clamp(o.abre ?? 1), su = clamp(o.sube ?? 1), Hb = Wb * .75 * su; if (su <= 0 || z - CAM.z < 20) return;
  const yA = -(Hb * (.25 + .75 * ab)), yB = -Hb * .12;
  put_(z + 40, () => { const s = PS(z);
    /* la garganta: elipses cada vez más oscuras hacia el fondo (el túnel) */
    for (let i = 0; i < 7; i++) { const f = i / 6, c = PJ(x, lerp(yA * .55, yA * .4, f), z + i * 80), r = Wb * .48 * (1 - f * .7) * PS(z + i * 80); ctx.fillStyle = cssc(mixc([120, 60, 66], [8, 4, 8], Math.pow(f, .6))); ctx.beginPath(); ctx.ellipse(c[0], c[1], r, r * (.25 + .6 * ab) * su, 0, 0, TAU); ctx.fill(); }
    const c = PJ(x, yA * .45, z + 500); LGT(c[0], c[1], Wb * .3 * s, '255,120,140', .08 * ab); });
  put_(z, () => { const s = PS(z);
    /* la mandíbula de arriba: un arco de piel; debajo, la cortina de barbas (láminas que cuelgan, que se mueven un poco) */
    const arco = []; for (let i = 0; i <= 24; i++) { const u = i / 24 * 2 - 1; arco.push([u * Wb * .55, -yA + Math.pow(1 - u * u, .5) * Wb * .22 - Math.abs(u) ** 3 * Wb * .3]); }
    const bajo = []; for (let i = 24; i >= 0; i--) { const u = i / 24 * 2 - 1; bajo.push([u * Wb * .5, -yA - Wb * .02 - Math.abs(u) ** 2.4 * Wb * .32]); }
    balPielSK(balCaminoSK(arco.concat(bajo), x, 0, z, 1, 1), x - Wb * .6, yA - Wb * .25, x + Wb * .6, yA + Wb * .1, z, { contraluz: o.contraluz });
    ctx.save(); for (let i = 0; i < 34; i++) { const u = (i + .5) / 34 * 2 - 1, top = -yA - Wb * .02 - Math.abs(u) ** 2.4 * Wb * .32, L = (Wb * .22 + Wb * .06 * hsh(i, 3)) * (1 - Math.abs(u) * .5) * (.35 + .65 * ab), sw = Math.sin(t * 2 + i) * 6;
      const a = PJ(x + u * Wb * .5, -top, z - 2), b = PJ(x + u * Wb * .5 + sw, -(top - L), z - 2), w2 = Wb / 34 * .8 * s; ctx.fillStyle = i % 2 ? 'rgb(64,48,44)' : 'rgb(84,66,58)'; ctx.beginPath(); ctx.moveTo(a[0] - w2 / 2, a[1]); ctx.lineTo(a[0] + w2 / 2, a[1]); ctx.lineTo(b[0] + w2 * .1, b[1]); ctx.lineTo(b[0] - w2 * .3, b[1] - w2); ctx.fill();
      ctx.strokeStyle = 'rgba(200,180,150,.35)'; ctx.lineWidth = Math.max(1 / U, 1.5 * s); ctx.beginPath(); ctx.moveTo(a[0], a[1]); ctx.lineTo(b[0], b[1]); ctx.stroke(); } ctx.restore();
    /* la lengua, gorda y gris rosada, al fondo de abajo */
    const lc = PJ(x, yB - Hb * .06, z + 60), lr = Wb * .32 * PS(z + 60); ctx.fillStyle = 'rgb(150,96,100)'; ctx.beginPath(); ctx.ellipse(lc[0], lc[1], lr, lr * .28 * su, 0, PI, TAU); ctx.fill(); ctx.fillStyle = 'rgba(255,220,220,.2)'; ctx.beginPath(); ctx.ellipse(lc[0] - lr * .2, lc[1] - lr * .12, lr * .4, lr * .06, 0, 0, TAU); ctx.fill(); });
  put_(z - 120, () => { const s = PS(z - 120);
    /* el labio de abajo: una media luna de piel que sale de la arena, con percebes, y la arena que le cae por los lados */
    const lab = []; for (let i = 0; i <= 24; i++) { const u = i / 24 * 2 - 1; lab.push([u * Wb * .58, -(yB) * (1 - u * u * .2) + Wb * .02]); } for (let i = 24; i >= 0; i--) { const u = i / 24 * 2 - 1; lab.push([u * Wb * .62, -30]); }
    balPielSK(balCaminoSK(lab, x, 0, z - 120, 1, 1), x - Wb * .62, yB - Wb * .05, x + Wb * .62, 0, z - 120, { contraluz: o.contraluz });
    const b = PJ(x, 0, z - 120); ctx.fillStyle = 'rgb(232,192,136)'; ctx.beginPath(); ctx.ellipse(b[0], b[1], Wb * .7 * s, 30 * s, 0, PI, TAU); ctx.fill(); });
  put_(z - 130, () => { for (const sd of [-1, 1]) balChorroSK(t, Math.floor(t * 2) / 2, { x0: x + sd * Wb * .5, x1: x + sd * Wb * .6, z0: z - 130, z1: z - 100, y: -Hb * .5 }, { n: 30, v: 160, ang: PI / 2 + sd * .5, abre: 1, life: .8, gr: 800, cm: 4, a: .9, seed: sd + 3 }); }); }

/* LA COLA: el pedúnculo sale de la arena y la aleta caudal barre a ras (de perfil): o.x0 → o.x1 entre o.t0 y o.t1, alto o.h (de serie 260);
   el chorro de arena por delante. Anclaje: (x, z) = donde sale de la arena (la aleta va donde diga o.barre 0…1). */
function balColaFbSK(put_, t, x, z, o = {}) { const t0 = o.t0 ?? 0, t1 = o.t1 ?? t0 + 1, u = sm(balSegSK(t, t0, t1)), x0 = o.x0 ?? x - 600, x1 = o.x1 ?? x + 600, fx = lerp(x0, x1, u), sube = sm(balSegSK(t, t0 - .6, t0)) * (1 - sm(balSegSK(t, t1 + .2, t1 + .9))), h = (o.h ?? 260) * sube; if (h < 4 || z - CAM.z < 20) return;
  const dir = Math.sign(x1 - x0) || 1, ang = (1 - u) * .5 - .25;
  put_(z, () => { const forma = balCurvaSK([[-60, -40], [-40, h * .5], [-90, h * .95], [-260, h * 1.3], [-200, h * 1.05], [0, h * .9], [200, h * 1.05], [260, h * 1.3], [90, h * .95], [40, h * .5], [60, -40]], 4);
    ctx.save(); const b = PJ(fx, 0, z), cl = new Path2D(); cl.rect(-SW, -2000, SW * 2, b[1] + 2000); ctx.clip(cl); const c = PJ(fx, 0, z); ctx.translate(c[0], c[1]); ctx.rotate(ang * dir); ctx.translate(-c[0], -c[1]);
    balPielSK(balCaminoSK(forma, fx, 0, z, 1, 1), fx - 280, -h * 1.35, fx + 280, 0, z, { contraluz: o.contraluz }); ctx.restore();
    const s = PS(z); ctx.fillStyle = 'rgb(232,192,136)'; ctx.beginPath(); ctx.ellipse(b[0], b[1], 160 * s, 22 * s, 0, PI, TAU); ctx.fill(); });
  put_(z - 30, () => { balChorroSK(t, Math.floor(t * 5) / 5, { x0: fx + dir * 40, x1: fx + dir * 200, z0: z - 60, z1: z + 40 }, { n: 40, v: 520, ang: -PI / 2 + dir * .7, abre: .9, life: .7, gr: 800, cm: 4, a: .95 });
    balChorroSK(t, Math.floor(t * 5 + .5) / 5, { x0: fx + dir * 40, x1: fx + dir * 200, z0: z - 60, z1: z + 40 }, { n: 40, v: 520, ang: -PI / 2 + dir * .7, abre: .9, life: .7, gr: 800, cm: 4, a: .95, seed: 21 });
    balPolvoSK(t, fx - dir * 200, -20, z + 10, { a: .4 * sube, n: 8, per: 2, h: 260, r0: 60, r: 260, wx: dir * 200, seed: 17 }); }); }

/* EL SALTO (el cuerpo entero): sale de la arena en (x0, z), vuela en arco hasta x1 (alto o.alto) entre t0 y t1, girando con la trayectoria;
   la cascada de arena le cae de la tripa y la cola. o.contraluz (0…1): silueta casi negra con borde de luz (contra el sol). o.L (largo, 3000).
   Devuelve { x, y, ang } del centro del cuerpo (para la sombra y el sol tapado). */
/* la trayectoria del salto (la misma fórmula que saltoSK de K2: el centro sale de bajo la arena, sube a alto·1,25·4u(1−u) − alto/4 y vuelve a entrar) */
function balSaltoPosSK(t, o) { const u = (t - o.t0) / (o.t1 - o.t0), dir = Math.sign(o.x1 - o.x0) || 1, L = Math.abs(o.x1 - o.x0), xc = (o.x0 + o.x1) / 2, Y = p => o.alto * (5 * p * (1 - p) - .25), x = xc + dir * (u - .5) * L, y = -Y(u), dp = .01;
  const vx = dir * L * 2 * dp, vy = -(Y(u + dp) - Y(u - dp)); return { u, x, y, ang: Math.atan2(vy, vx) }; }
function balSaltoFbSK(put_, t, x, z, o = {}) { const L = o.L ?? 3000, P = balSaltoPosSK(t, o); if (P.u < -.05 || P.u > 1.08 || z - CAM.z < 20) return P;
  const dir = Math.sign(o.x1 - o.x0) || 1;
  /* el cuerpo de perfil (mirando a +x): cabeza roma, la boca larga, el ojo, la aleta del pecho, la dorsal y la cola en V */
  const cuerpo = balCurvaSK([[L * .5, 0], [L * .46, L * .07], [L * .3, L * .1], [0, L * .1], [-L * .3, L * .07], [-L * .45, L * .025], [-L * .52, L * .1], [-L * .56, L * .12], [-L * .5, 0], [-L * .56, -L * .12], [-L * .52, -L * .1], [-L * .45, -L * .03], [-L * .2, -L * .08], [L * .1, -L * .1], [L * .38, -L * .08], [L * .5, 0]], 5);
  put_(z, () => { const c = PJ(P.x, P.y, z); ctx.save(); ctx.translate(c[0], c[1]); ctx.rotate(dir > 0 ? P.ang : P.ang + PI); if (dir < 0) ctx.scale(1, -1); ctx.translate(-c[0], -c[1]);
    const Pc = balCaminoSK(cuerpo, P.x, P.y, z, 1, 1), sil = o.contraluz ?? 0; balPielSK(Pc, P.x - L * .6, P.y - L * .13, P.x + L * .6, P.y + L * .13, z, { contraluz: sil, tinte: sil ? [[24, 14, 22], .85 * sil] : null });
    const s = PS(z), ar = (a, b) => PJ(P.x + a, P.y - b, z);
    /* la aleta del pecho y la dorsal */
    for (const F of [[[L * .16, -L * .05], [L * .02, -L * .16], [-L * .02, -L * .14], [L * .08, -L * .04]], [[-L * .12, L * .085], [-L * .2, L * .15], [-L * .24, L * .145], [-L * .2, L * .07]]]) { const Q = new Path2D(); F.forEach(([a, b], i) => { const p = ar(a, b); i ? Q.lineTo(p[0], p[1]) : Q.moveTo(p[0], p[1]); }); Q.closePath(); ctx.fillStyle = sil ? 'rgb(28,18,24)' : 'rgb(84,68,64)'; ctx.fill(Q); ctx.strokeStyle = sil ? `rgba(255,236,190,${.8 * sil})` : 'rgb(30,20,24)'; ctx.lineWidth = Math.max(1 / U, 3 * s); ctx.stroke(Q); }
    /* la boca y el ojo (fuera de la silueta) */
    ctx.strokeStyle = 'rgba(30,20,24,.9)'; ctx.lineWidth = Math.max(1 / U, 6 * s); ctx.beginPath(); const m0 = ar(L * .48, -L * .02), m1 = ar(L * .2, -L * .04), m2 = ar(L * .12, -L * .02); ctx.moveTo(m0[0], m0[1]); ctx.quadraticCurveTo(m1[0], m1[1], m2[0], m2[1]); ctx.stroke();
    if (sil < .9) { const e = ar(L * .3, L * .015); ctx.fillStyle = 'rgb(236,224,190)'; ctx.beginPath(); ctx.arc(e[0], e[1], 22 * s, 0, TAU); ctx.fill(); ctx.fillStyle = 'rgb(30,20,24)'; ctx.beginPath(); ctx.arc(e[0] + 5 * s, e[1], 10 * s, 0, TAU); ctx.fill(); ctx.fillStyle = 'rgb(92,74,70)'; ctx.fillRect(e[0] - 26 * s, e[1] - 26 * s, 52 * s, 18 * s); }
    else { const e = ar(L * .3, L * .015); ctx.fillStyle = 'rgba(255,220,150,.9)'; ctx.beginPath(); ctx.arc(e[0], e[1], 10 * s, 0, TAU); ctx.fill(); }
    ctx.restore(); });
  /* la cascada: arena que se le cae (de la tripa y la cola), cada grano en caída libre desde donde estaba el cuerpo hace un poco */
  put_(z - 15, () => { ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); const n = o.n ?? 260;
    for (let i = 0; i < n; i++) { const h = q => hsh(i, q + 50), suelta = o.t0 + h(1) * (o.t1 - o.t0) * 1.02, a = t - suelta; if (a < 0 || a > 1.6) continue; const Q = balSaltoPosSK(suelta, o), d = (h(2) - .5) * L * .9, an = Q.ang,
      bx = Q.x + Math.cos(an) * d * dir, by = Q.y + Math.sin(an) * d + L * .07 * (h(3) - .3), px = bx + (o.x1 - o.x0) / (o.t1 - o.t0) * .25 * a + (h(4) - .5) * 60 * a, py = by + 980 * a * a; if (py > 0) continue;
      const q = toPx(PJ(px, py, z - 15 + (h(5) - .5) * 200)), cell = Math.max(1, Math.round((3 + 4 * h(6)) * PS(z) * U)); ctx.globalAlpha = clamp(1.6 - a) * (o.contraluz ? .85 : 1); ctx.fillStyle = o.contraluz ? (h(7) < .5 ? 'rgb(255,214,150)' : 'rgb(120,80,60)') : (h(7) < .5 ? 'rgb(246,220,172)' : 'rgb(214,170,112)'); ctx.fillRect(Math.round(q[0]), Math.round(q[1]), cell, cell * 2); }
    ctx.restore(); T0(); });
  return P; }

/* EL GÉISER DEL ESTORNUDO: una columna de arena que sube en t0 hasta o.alto (de serie 4200), se sostiene y se derrumba (o.dur 4,5 s); bocanadas
   arriba y lluvia de arena. Anclaje: (x, z) = su pie en la arena. Devuelve el alto que tiene ahora. */
function balEstornudoFbSK(put_, t, x, z, o = {}) { const t0 = o.t0 ?? 0, a = t - t0, dur = o.dur ?? 4.5, alto = o.alto ?? 4200; if (a < 0 || a > dur + 3 || z - CAM.z < 20) return 0;
  const sube = 1 - Math.exp(-a * 3.2), cae = sm(clamp((a - dur) / 2)), h = alto * sube * (1 - cae * .9), w0 = o.w ?? 220;
  put_(z, () => { const s = PS(z), b = PJ(x, 0, z), tp = PJ(x, -h, z), g = ctx.createLinearGradient(0, b[1], 0, tp[1]); g.addColorStop(0, 'rgba(214,170,112,.95)'); g.addColorStop(.7, 'rgba(240,210,160,.9)'); g.addColorStop(1, 'rgba(250,236,200,.4)');
    ctx.fillStyle = g; ctx.beginPath(); const n = 24; for (let i = 0; i <= n; i++) { const f = i / n, yy = -h * f, ww = w0 * (1 + f * 1.8) * (1 + .08 * Math.sin(t * 9 + f * 12)), p = PJ(x - ww, yy, z); i ? ctx.lineTo(p[0], p[1]) : ctx.moveTo(p[0], p[1]); }
    for (let i = n; i >= 0; i--) { const f = i / n, yy = -h * f, ww = w0 * (1 + f * 1.8) * (1 + .08 * Math.sin(t * 8 + f * 10 + 2)), p = PJ(x + ww, yy, z); ctx.lineTo(p[0], p[1]); } ctx.fill();
    /* las vetas que suben dentro de la columna */
    ctx.strokeStyle = 'rgba(255,244,214,.5)'; ctx.lineWidth = Math.max(1 / U, 6 * s); for (let k = 0; k < 7; k++) { const u0 = ((t * 1.6 + k / 7) % 1); ctx.beginPath(); const xx = x + (hsh(k, 2) - .5) * w0 * 1.4, p0 = PJ(xx, -h * u0, z), p1 = PJ(xx, -h * Math.min(1, u0 + .15), z); ctx.moveTo(p0[0], p0[1]); ctx.lineTo(p1[0], p1[1]); ctx.stroke(); }
    /* la corona de arriba: bocanadas */
    const img = typeof decTintadoSK === 'function' ? decTintadoSK([244, 218, 172]) : null; if (img) for (let k = 0; k < 9; k++) { const an = k / 9 * TAU + t * .5, rr = (w0 * 2.4 + 80 * Math.sin(t * 2 + k)) * s, p = PJ(x + Math.cos(an) * w0 * 2.6, -h + Math.sin(an) * w0 * .9, z - 5); ctx.globalAlpha = .8 * (1 - cae); ctx.drawImage(img, p[0] - rr, p[1] - rr, rr * 2, rr * 2); } ctx.globalAlpha = 1;
    const cb = PJ(x, 0, z); ctx.fillStyle = 'rgb(226,184,128)'; ctx.beginPath(); ctx.ellipse(cb[0], cb[1], w0 * 3 * s, 40 * s, 0, PI, TAU); ctx.fill(); });
  /* la lluvia: lo que sube cae alrededor */
  put_(z - 20, () => { ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); for (let i = 0; i < 220; i++) { const hh = q => hsh(i, q + 9), st = hh(1) * (dur + 1), aa = a - st; if (aa < 0 || aa > 3) continue; const r0 = alto * sube * (.4 + .6 * hh(2)), an = hh(3) * TAU, vx = Math.cos(an) * (300 + hh(4) * 700),
      px = x + vx * aa, py = -r0 + 400 * aa * aa + (-300 * aa); if (py > 0) continue; const q = toPx(PJ(px, py, z + Math.sin(an) * 300)), cell = Math.max(1, Math.round((4 + 5 * hh(5)) * PS(z) * U)); ctx.globalAlpha = clamp(3 - aa) * .9; ctx.fillStyle = hh(6) < .5 ? 'rgb(246,220,172)' : 'rgb(210,166,110)'; ctx.fillRect(Math.round(q[0]), Math.round(q[1]), cell, cell); }
    ctx.restore(); T0(); balNubeSK(t, t0, x, z - 30, { r: 420, n: 10, vida: 6, a: .7 }); });
  return h; }
/* EL RESOPLIDO: dos chorritos de arena por el espiráculo (lo que hace al irse, ofendida). t0 */
function balResoplaSK(put_, t, t0, x, y, z) { const a = t - t0; if (a < 0 || a > 1.4) return; put_(z - 5, () => { balChorroSK(t, t0, { x0: x - 20, x1: x + 20, z0: z - 10, z1: z + 10, y: -y }, { n: 50, v: 700, ang: -PI / 2, abre: .5, life: 1.3, gr: 700, cm: 3, a: .95 }); balNubeSK(t, t0 + .2, x, z - 5, { r: 90, n: 5, vida: 2.4, a: .5 }); }); }

/* el adaptador: la de K2 si está, si no la mía */
const BAL_VIE_FB_SK = { aletaSK: balAletaFbSK, lomoSK: balLomoFbSK, ojoSK: balOjoFbSK, bocaSK: balBocaFbSK, colaSK: balColaFbSK, saltoSK: balSaltoFbSK, estornudoSK: balEstornudoFbSK };
/* la luz de la Vieja según la escena (amanecer en la de la Vieja; día después) */
const balLuzVSK = () => typeof T_TP !== 'undefined' && T_TP < SKVIE.END ? 'amanecer' : 'dia';
/* mis opciones → las de K2 (13_vieja.js), parte a parte */
const BAL_VIE_K2_SK = {
  aletaSK: (f, put_, t, x, z, o) => f(put_, t, x, z, { asoma: clamp((o.h ?? 380) / 380), dir: o.dir ?? -1, vel: o.vel ?? 1, luz: balLuzVSK(), ...(o.rumbo != null ? { rumbo: o.rumbo } : {}) }),
  lomoSK: (f, put_, t, x, z, o) => f(put_, t, x, z, { asoma: clamp((o.h ?? 400) / (o.hMax ?? 520)), t0: o.t0, resopla: o.resopla, aleta: o.aleta, k: o.k ?? 1, luz: balLuzVSK() }),
  ojoSK: (f, put_, t, x, z, o) => f(put_, t, x, lerp(-260, 500, clamp((o.h ?? 700) / 700)), z, { abre: o.abre ?? 1, mira: [o.mira ?? 0, .25], enfado: o.enfado ?? 1, t0: o.t0, luz: balLuzVSK() }),
  bocaSK: (f, put_, t, x, z, o) => f(put_, t, x, -(1 - Math.min(1, o.sube ?? 1)) * 1000, z, { abre: o.abre ?? 1, traga: o.traga, k: (o.W ?? 1500) / 1500, luz: balLuzVSK() }),
  colaSK: (f, put_, t, x, z, o) => { const x0 = o.x0 ?? x - 800, x1 = o.x1 ?? x + 800; return f(put_, t, (x0 + x1) / 2, z, { t0: o.t0, dur: (o.t1 ?? o.t0 + 2.4) - o.t0, ancho: Math.abs(x1 - x0), dir: Math.sign(x1 - x0) || 1, luz: balLuzVSK() }); },
  saltoSK: (f, put_, t, x, z, o) => f(put_, t, (o.x0 + o.x1) / 2, z, { k: o.k ?? 1, t0: o.t0, dur: o.t1 - o.t0, alto: o.alto / (o.k ?? 1), largo: Math.abs(o.x1 - o.x0) / (o.k ?? 1), dir: Math.sign(o.x1 - o.x0) || 1, sil: true, ola: true, luz: balLuzVSK() }),
  estornudoSK: (f, put_, t, x, z, o) => f(put_, t, x, z, { t0: o.t0, alto: o.alto, dur: o.dur, ...(o.ancho ? { ancho: o.ancho } : {}), cabeza: o.cabeza ?? true, luz: balLuzVSK() }),
  hundeSK: (f, put_, t, x, z, o) => f(put_, t, x, z, { k: o.k ?? 1, t0: o.t0, dur: o.dur, dir: o.dir, lejos: o.lejos / (o.k ?? 1), luz: balLuzVSK() }) };
function balVieSK(parte, put_, t, x, z, o = {}) { const f = balFnSK(parte), ad = BAL_VIE_K2_SK[parte]; if (f && ad) { try { return ad(f, put_, t, x, z, o); } catch (e) { /* la de K2 a medias: el respaldo */ } } const fb = BAL_VIE_FB_SK[parte]; return fb ? fb(put_, t, x, z, o) : null; }

/* ===================================================================== LOS DECORADOS: EL DE E O MI RESPALDO =====================================================================
   balMundoSK(t, 'dunasSK', fb, o, items, extra): con el contrato de E (la escena pone la cámara antes; el decorado pinta el fondo y mete sus
   piezas; items(put_, D) mete a los personajes; flush(); D.fin() compone luces y postFx). extra.despues: lo que va tras las luces y antes del
   postFx (el grado de la hora). Devuelve D (con D.luzSK si es el de E). */
function balMundoSK(t, nombreE, fb, o, items, extra = {}) {
  const fE = balFnSK(nombreE); fill(extra.bg || '#05070d');
  if (fE) { const D = fE(put, t, { ...o }) || {}; if (items) { BAL_SITIO_SK = D.sitio && typeof DUN_SITIOS_SK !== 'undefined' && DUN_SITIOS_SK[D.sitio] ? D.sitio : null; try { items(put, D); } finally { BAL_SITIO_SK = null; } } flush(); if (D.fin) D.fin(extra.despues ? { despues: extra.despues } : {}); else { lightsComp(0); if (extra.despues) extra.despues(); lightsComp(1); } return D; }
  lightsBegin(); T0(); const D = fb(put, t, o) || {}; if (items) items(put, D); flush();
  lightsComp(0); if (extra.despues) extra.despues(); lightsComp(1); postFx(t, { tone: extra.tono || D.tono || [255, 240, 220], vig: .7 }); return D; }
/* el tinte de la hora sobre los personajes, con tope: a .44 (la tarde del oasis) SKI se quedaba pálido en los primeros planos */
const BAL_LUZ_MAX_SK = .2;
const balLuzSK = (D, x, z, y = -80) => { if (!D) return undefined; if (D.luzSK) { const L = D.luzSK(x, y, z); return L && !Array.isArray(L) && L.a > BAL_LUZ_MAX_SK ? { ...L, a: BAL_LUZ_MAX_SK } : L; } if (!D.luz) return undefined; const L = D.luz(x, y, z); return L && L.k > .02 ? { col: L.col, a: Math.min(.45, L.k * .45), modo: 'screen' } : undefined; };
/* el borde de luz del sol bajo (amanecer, atardecer) sobre los personajes, del lado del sol */
const balBordeSK = (k, lado = 'der', col = [255, 200, 170]) => k > 0 ? [{ col, a: .8 * k, lado, grosor: 1 }, { col, a: .45 * k, lado: 'arriba', grosor: 1 }] : undefined;

/* EL MAR DE DUNAS: dunasSK de E1 (o.hora 'amanecer' | 'dia' | 'tarde', o.llanura) o, de respaldo, el desierto del capítulo 2 (desiertoAsomaSK) con
   el grado de la hora encima. D.sol: dónde está el sol en pantalla (px), si el decorado lo dice; si no, el mío. */
function balDunasSK(t, o, items, extra = {}) { const hora = o.hora || 'dia', am = hora === 'amanecer';
  const grado = () => { if (balFnSK('dunasSK')) return; if (am) { tint([255, 170, 190], .32, 'soft-light'); tint([255, 214, 220], .14, 'multiply'); } else if (hora === 'tarde') tint([255, 170, 90], .3, 'soft-light'); };
  const desp = () => { grado(); if (extra.despues) extra.despues(); };
  if (balFnSK('dunasSK')) return balMundoSK(t, 'dunasSK', null, { ...o, sitio: o.sitio || (o.llanura ? 'llanura' : 'ladera'), varadero: o.varadero ?? false, ...(am && !o.sol ? { sol: { az: 16, el: 5 } } : {}) }, items, { ...extra, despues: extra.despues });
  return balMundoSK(t, 'desiertoAsomaSK', null, { ...o, asoma: undefined }, items, { ...extra, despues: desp }); }

/* LA BARRIGA: barrigaSK de E2 o mi respaldo (una cueva viva: costillas como vigas cada 420 cm, algas que brillan en verde, charcos de jugo
   que burbujean, la campanilla al fondo). Coordenadas del respaldo (BAL_SK.BA): suelo y 0, x ±720, z 0…4200; la campanilla cuelga en
   CAMPANILLA [x, z] con la punta a PUNTA cm del suelo. o.traga (t0): el suelo se inclina hacia el fondo; o.contrae (t0): las paredes aprietan
   (tres latidos); o.luz (0…1): las algas encendidas. */
BAL_SK.BA = { X: 720, TECHO: 900, Z1: 4200, CAMPANILLA: [0, 2700], PUNTA: 240, SKI: [-160, 1250], ESPADA: [210, 1180], BOLAS: [[380, 1500], [520, 1900]], JUGO: [[60, 1150, 120], [-380, 1700, 160], [300, 2300, 180], [-120, 2900, 140]] };
function balBarrigaPintaSK() { if (BAL_X_SK.barriga) return BAL_X_SK.barriga; const X = {};
  X.carne = balPixSK(96, 96, (x, y) => balRampaSK([[26, 8, 14], [44, 14, 22], [66, 24, 32], [92, 38, 44]], .45 + FBM(x * .07, y * .07, 3) * .5 + Math.sin(y * .5 + N2(x * .1, y * .1) * 4) * .08, x, y));
  return (BAL_X_SK.barriga = X); }
function balContraeSK(t, t0) { if (t0 == null || t < t0) return 0; const a = t - t0; return clamp(a / .2) * Math.max(0, Math.sin(a * 5.2)) * Math.exp(-a * .2) * .14; }
function balBarrigaFbSK(put_, t, o = {}) { const Q = BAL_SK.BA, X = balBarrigaPintaSK(), luz = clamp(o.luz ?? 1), aprieta = 1 - balContraeSK(t, o.contrae), tr = o.traga != null && t >= o.traga ? Math.sin(clamp((t - o.traga) / 1.6) * PI) : 0;
  fill('rgb(10,4,8)'); const D = { luz: (x, y, z) => ({ k: .25 * luz + .25 * luz * (.5 + .5 * Math.sin(t * 1.7 + z * .004)), col: [140, 255, 170] }) };
  /* el suelo: carne oscura que respira, con pliegues; se inclina al tragar (lo pone la escena con la cámara) */
  const ondas = z => 6 * Math.sin(z * .01 - t * 2) + tr * 20 * Math.sin(z * .006 - t * 6);
  for (let k = 0; k < 14; k++) { const z0 = 100 + k * 300, z1 = z0 + 300; put_(z1 + 2000, () => { const P = poly3([[-Q.X * aprieta, -ondas(z1), z1], [Q.X * aprieta, -ondas(z1), z1], [Q.X * aprieta, -ondas(z0), z0], [-Q.X * aprieta, -ondas(z0), z0]]); if (!P) return; const f = clamp((z0 - CAM.z) / 3800);
    ctx.fillStyle = cssc(mixc([86, 30, 40], [14, 6, 10], f)); ctx.fill(P); ctx.fillStyle = cssc([120, 50, 56], .25 * (1 - f)); for (let i = 0; i < 3; i++) { const pz = z0 + i * 100, a = PJ(-Q.X * aprieta, -ondas(pz), pz), b = PJ(Q.X * aprieta, -ondas(pz), pz); ctx.fillRect(a[0], a[1] - 1 / U, b[0] - a[0], 2 * PS(pz)); } }); }
  /* las costillas: arcos de hueso que hacen de vigas; entre ellas la pared de carne; las algas en las costillas */
  for (let k = 0; k < 10; k++) { const z = 300 + k * 420; if (z < CAM.z + 30) continue; put_(z, () => { const s = PS(z), f = clamp((z - CAM.z) / 4000), R = Q.X * aprieta, Hh = Q.TECHO * (1 - (1 - aprieta) * .5);
      const arco = w => { const P = new Path2D(); for (let i = 0; i <= 30; i++) { const a = PI - i / 30 * PI, p = PJ(Math.cos(a) * (R + w), -Math.sin(a) * (Hh + w) + 10, z); i ? P.lineTo(p[0], p[1]) : P.moveTo(p[0], p[1]); } return P; };
      /* la pared entre esta costilla y la siguiente (de lejos se ve como el fondo del túnel) */
      ctx.save(); ctx.strokeStyle = cssc(mixc([200, 186, 160], [30, 20, 22], Math.pow(f, .7))); ctx.lineWidth = 46 * s; ctx.stroke(arco(0)); ctx.strokeStyle = cssc(mixc([236, 226, 204], [36, 24, 26], Math.pow(f, .7)), .7); ctx.lineWidth = 12 * s; ctx.stroke(arco(-14)); ctx.restore();
      /* las algas: manchas verdes que laten, pegadas a la costilla */
      for (let i = 0; i < 6; i++) { const a = PI * (.08 + .84 * hsh(k, i + 1)), p = PJ(Math.cos(a) * R, -Math.sin(a) * Hh + 10, z - 4), on = luz * clamp(.5 + .5 * Math.sin(t * (1 + hsh(i, k) * 1.5) + i * 2 + k)), r = (16 + 14 * hsh(i, k + 9)) * s;
        if (on < .02) continue; ctx.fillStyle = `rgba(140,255,170,${.85 * on})`; ctx.beginPath(); ctx.ellipse(p[0], p[1], r, r * .6, a, 0, TAU); ctx.fill(); ctx.fillStyle = `rgba(230,255,220,${on})`; ctx.fillRect(p[0] - 2 * s, p[1] - 2 * s, 4 * s, 4 * s); LGT(p[0], p[1], 260 * s, '120,255,160', .32 * on); } }); }
  /* el fondo del túnel: negrura que se cierra */
  put_(6000, () => { const c = PJ(0, -Q.TECHO * .4, 5000), s = PS(5000), g = ctx.createRadialGradient(c[0], c[1], 0, c[0], c[1], Q.X * 2 * s); g.addColorStop(0, 'rgb(4,2,4)'); g.addColorStop(1, 'rgba(4,2,4,0)'); ctx.fillStyle = g; ctx.fillRect(c[0] - Q.X * 2 * s, c[1] - Q.X * 2 * s, Q.X * 4 * s, Q.X * 4 * s); });
  /* los charcos de jugo: amarillo verdoso, con burbujas que suben y revientan */
  for (const [x, z, r] of Q.JUGO) put_(z + r, () => { const pts = []; for (let i = 0; i < 24; i++) { const a = i / 24 * TAU; pts.push([x + Math.cos(a) * r * (1 + .1 * Math.sin(a * 3)), -1 - ondas(z), z + Math.sin(a) * r * .55]); } const P = poly3(pts); if (!P) return;
    ctx.fillStyle = `rgba(150,190,70,${.55 + .25 * luz})`; ctx.fill(P); ctx.strokeStyle = 'rgba(210,240,140,.5)'; ctx.lineWidth = Math.max(1 / U, 2 * PS(z)); ctx.stroke(P);
    for (let i = 0; i < 5; i++) { const per = .9 + hsh(i, x) * .8, u = ((t + hsh(i, z) * per) % per) / per, bx = x + (hsh(i, 3) - .5) * r * 1.2, bz = z + (hsh(i, 4) - .5) * r * .6, p = PJ(bx, -2 - ondas(z), bz), s = PS(bz), rr = (2 + 7 * u) * s;
      ctx.strokeStyle = `rgba(230,255,170,${1 - u})`; ctx.lineWidth = Math.max(1 / U, 1.5 * s); ctx.beginPath(); ctx.arc(p[0], p[1] - rr, rr, 0, TAU); ctx.stroke(); }
    const c = PJ(x, 0, z); LGT(c[0], c[1], r * 2.4 * PS(z), '170,230,90', .18 * luz); });
  /* la campanilla: cuelga del techo al fondo, carnosa, con su punta redonda (tiembla cuando aprieta) */
  { const [cx, cz] = Q.CAMPANILLA, tiembla = (1 - aprieta) * 40 * Math.sin(t * 30); put_(cz, () => { const s = PS(cz), P = new Path2D(), top = -Q.TECHO * aprieta, tip = -Q.PUNTA, pts = [];
    for (let i = 0; i <= 20; i++) { const f = i / 20, yy = lerp(top, tip, f), w = 70 * (1 - f * .45) + (f > .8 ? 50 * Math.sin((f - .8) / .2 * PI / 2) : 0); pts.push([cx - w + tiembla * f, yy]); }
    for (let i = 20; i >= 0; i--) { const f = i / 20, yy = lerp(top, tip, f), w = 70 * (1 - f * .45) + (f > .8 ? 50 * Math.sin((f - .8) / .2 * PI / 2) : 0); pts.push([cx + w + tiembla * f, yy]); }
    pts.forEach(([a, b], i) => { const p = PJ(a, b, cz); i ? P.lineTo(p[0], p[1]) : P.moveTo(p[0], p[1]); }); const bot = PJ(cx + tiembla, tip - 30, cz); P.arc(bot[0], bot[1] + 20 * s, 80 * s, 0, PI); P.closePath();
    const g = ctx.createLinearGradient(bot[0] - 100 * s, 0, bot[0] + 100 * s, 0); g.addColorStop(0, 'rgb(170,70,84)'); g.addColorStop(.5, 'rgb(130,46,60)'); g.addColorStop(1, 'rgb(70,22,34)'); ctx.fillStyle = g; ctx.fill(P); ctx.strokeStyle = 'rgb(40,10,18)'; ctx.lineWidth = Math.max(1 / U, 4 * s); ctx.stroke(P);
    ctx.fillStyle = 'rgba(255,200,210,.35)'; ctx.beginPath(); ctx.ellipse(bot[0] - 30 * s, bot[1] + 10 * s, 18 * s, 34 * s, -.3, 0, TAU); ctx.fill(); }); }
  D.tono = [200, 255, 214];
  D.luzSK = (x, y, z) => ({ col: [110, 230, 150], a: .06 + .1 * luz, modo: 'screen' }); return D; }
/* lo tragado en años (respaldo y utilería de esta escena): cántaros, la carreta, el cartel de una caravana, huesos de pescado, una bota */
function balCosasSK(put_, t, o = {}) { const T = o.tr ?? 0, Y = z => -T * 10 * Math.sin(z * .006 - t * 6);
  const cantaro = (x, z, k, rot) => put_(z, () => { if (z - CAM.z < 15) return; const s = PS(z) * k, p = PJ(x, Y(z), z); ctx.save(); ctx.translate(p[0], p[1]); ctx.rotate(rot); ctx.fillStyle = 'rgb(176,100,62)'; ctx.beginPath(); ctx.ellipse(0, -30 * s, 22 * s, 30 * s, 0, 0, TAU); ctx.fill(); ctx.fillRect(-9 * s, -66 * s, 18 * s, 12 * s); ctx.fillStyle = 'rgb(120,64,40)'; ctx.fillRect(-12 * s, -68 * s, 24 * s, 5 * s); ctx.fillStyle = 'rgba(255,220,180,.25)'; ctx.fillRect(-14 * s, -48 * s, 6 * s, 30 * s); ctx.restore(); });
  cantaro(-420, 1500, 1, .3); cantaro(-360, 1560, .8, -1.3); cantaro(470, 2600, 1.1, 0); cantaro(-520, 2200, 1, 1.5);
  put_(2050, () => balCarretaSK(-330, -Y(2050), 2050, { giro: -.25, k: 1.7 }));
  put_(1820, () => balCartelSK(420, -Y(1820) - 40, 1820, { giro: .5, hunde: 60 }));
  /* huesos de pescado y una bota */
  put_(1380, () => { const s = PS(1380), p = PJ(280, Y(1380) - 4, 1380); ctx.strokeStyle = 'rgb(220,214,196)'; ctx.lineWidth = Math.max(1 / U, 3 * s); ctx.beginPath(); ctx.moveTo(p[0] - 60 * s, p[1]); ctx.lineTo(p[0] + 60 * s, p[1]); ctx.stroke(); for (let i = -4; i <= 4; i++) { ctx.beginPath(); ctx.moveTo(p[0] + i * 12 * s, p[1]); ctx.lineTo(p[0] + i * 12 * s - 6 * s, p[1] - 16 * s); ctx.moveTo(p[0] + i * 12 * s, p[1]); ctx.lineTo(p[0] + i * 12 * s - 6 * s, p[1] + 10 * s); ctx.stroke(); }
    ctx.fillStyle = 'rgb(220,214,196)'; ctx.beginPath(); ctx.moveTo(p[0] + 60 * s, p[1]); ctx.lineTo(p[0] + 84 * s, p[1] - 14 * s); ctx.lineTo(p[0] + 84 * s, p[1] + 14 * s); ctx.fill(); });
  put_(1660, () => { const s = PS(1660), p = PJ(-120, Y(1660), 1660); ctx.fillStyle = 'rgb(70,46,32)'; ctx.fillRect(p[0] - 10 * s, p[1] - 44 * s, 20 * s, 40 * s); ctx.fillRect(p[0] - 10 * s, p[1] - 12 * s, 36 * s, 12 * s); ctx.fillStyle = 'rgb(100,70,48)'; ctx.fillRect(p[0] - 10 * s, p[1] - 44 * s, 20 * s, 5 * s); }); }

/* EL OASIS DE LA GOTA AL ATARDECER: oasisSK de E1 o mi respaldo (cielo de oro a violeta, el sol bajo, las dunas en capas, el agua quieta que
   refleja el cielo y el sol, palmeras a contraluz, la piedra de enderezar). Coordenadas: BAL_SK.OA. o.brilla (t0): la arena brilla (el salto). */
function balOasisPintaSK() { if (BAL_X_SK.oasis) return BAL_X_SK.oasis; const X = {};
  X.palma = balPixSK(90, 150, (x, y) => { const tr = 45 + Math.sin(y / 150 * 2.2) * 10 - (150 - y) * .05; if (y > 30 && Math.abs(x - tr) < 3 + (150 - y) * .02) return (x - tr) < 0 ? [70, 40, 46] : [44, 24, 34];
    for (let k = 0; k < 8; k++) { const a = -PI + k / 7 * PI * 1.1 - .05, L = 40 + 6 * Math.sin(k * 3), cx = 45 + Math.sin(30 / 150 * 2.2) * 10, cy = 30; for (let s = 0; s < L; s++) { const fx = cx + Math.cos(a) * s, fy = cy + Math.sin(a) * s * .5 + (s / L) ** 2 * 26; if (Math.abs(x - fx) < 1.2 && Math.abs(y - fy) < 2.2 - s / L * 1.2) return [40, 30, 38]; if (s % 3 === 0 && Math.abs(x - fx) < .8 && y > fy && y < fy + 7 * (1 - s / L)) return [52, 36, 44]; } }
    return null; });
  X.roca = balPixSK(60, 34, (x, y) => { const u = (x - 30) / 30, top = 34 * (.25 + .6 * Math.abs(u) ** 1.6) + N2(x * .2, 1) * 3; if (y < top || Math.abs(u) > .98) return null; return balRampaSK([[70, 40, 40], [120, 70, 56], [176, 110, 76], [226, 150, 96]], .75 - (y - top) / 34 * .7 - u * .25 + N2(x * .3, y * .3) * .1, x, y); });
  return (BAL_X_SK.oasis = X); }
function balOasisFbSK(put_, t, o = {}) { const Q = BAL_SK.OA, X = balOasisPintaSK(); lightsBegin(); T0();
  const hz = PJ(0, 0, 40000)[1], hy = toPx([0, hz])[1];
  { ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); const g = ctx.createLinearGradient(0, 0, 0, hy); g.addColorStop(0, 'rgb(64,44,98)'); g.addColorStop(.45, 'rgb(186,86,96)'); g.addColorStop(.8, 'rgb(250,150,80)'); g.addColorStop(1, 'rgb(255,214,140)'); ctx.fillStyle = g; ctx.fillRect(0, 0, W, Math.max(0, hy + 2));
    const sx = W * .62, sy = hy - H * .06, sr = H * .075, gs = ctx.createRadialGradient(sx, sy, 0, sx, sy, sr * 5); gs.addColorStop(0, 'rgba(255,250,220,1)'); gs.addColorStop(.2, 'rgba(255,220,150,.9)'); gs.addColorStop(.22, 'rgba(255,190,110,.4)'); gs.addColorStop(1, 'rgba(255,160,90,0)'); ctx.fillStyle = gs; ctx.fillRect(sx - sr * 5, sy - sr * 5, sr * 10, sr * 10); ctx.restore(); T0(); }
  /* las dunas lejanas, en tres capas de violeta a oro */
  for (const [zd, alto, col, sd] of [[30000, 1400, [120, 70, 100], 1], [16000, 900, [170, 90, 86], 2], [8000, 500, [214, 124, 80], 3]]) { const P = new Path2D(); for (let i = 0; i <= 60; i++) { const xx = -40000 + i * 1400, yy = -alto * (.5 + .5 * Math.sin(xx * .00018 * (4 - sd) + sd * 2) * Math.sin(xx * .00041 + sd)), p = PJ(xx, yy, zd); i ? P.lineTo(p[0], p[1]) : P.moveTo(p[0], p[1]); }
    const e = PJ(40000, 10, zd), b = PJ(-40000, 10, zd); P.lineTo(e[0], e[1] + 400); P.lineTo(b[0], b[1] + 400); P.closePath(); ctx.fillStyle = cssc(col); ctx.fill(P); }
  /* el suelo de arena (de oro a rosa hacia el fondo) */
  { const P = poly3([[-30000, 0, CAM.z + 12], [30000, 0, CAM.z + 12], [30000, 0, 8000], [-30000, 0, 8000]]); if (P) { const a = PJ(0, 0, 8000), b = PJ(0, 0, CAM.z + 400), g = ctx.createLinearGradient(0, a[1], 0, b[1]); g.addColorStop(0, 'rgb(226,140,96)'); g.addColorStop(1, 'rgb(196,120,70)'); ctx.fillStyle = g; ctx.fill(P); } }
  /* las ondas de la arena (líneas de luz) */
  ctx.strokeStyle = 'rgba(255,200,140,.35)'; ctx.lineWidth = Math.max(1 / U, 1.5); for (let k = 0; k < 26; k++) { const z = CAM.z + 150 + k * k * 12; const a = PJ(-3000, 0, z), b = PJ(3000, 0, z); ctx.beginPath(); ctx.moveTo(a[0], a[1]); for (let i = 1; i <= 20; i++) { const p = PJ(-3000 + i * 300, 0, z + 20 * Math.sin(i + k)); ctx.lineTo(p[0], p[1]); } ctx.stroke(); }
  /* el agua: refleja el cielo y la estela del sol; quieta, con un brillo que tiembla */
  { const [ax, az, rx, rz] = Q.AGUA, pts = []; for (let i = 0; i < 40; i++) { const a = i / 40 * TAU; pts.push([ax + Math.cos(a) * rx * (1 + .06 * Math.sin(a * 3)), -.5, az + Math.sin(a) * rz]); }
    put_(az + rz + 10, () => { const P = poly3(pts); if (!P) return; const a = PJ(0, 0, az + rz), b = PJ(0, 0, az - rz), g = ctx.createLinearGradient(0, a[1], 0, b[1]); g.addColorStop(0, 'rgb(250,170,100)'); g.addColorStop(.5, 'rgb(190,90,110)'); g.addColorStop(1, 'rgb(90,60,110)'); ctx.fillStyle = g; ctx.fill(P);
      ctx.save(); ctx.clip(P); const sx = (W * .62 - W / 2 - SHX) / U; for (let k = 0; k < 14; k++) { const z = az + rz - k * rz * 2 / 14, p = PJ(0, 0, z), w = (30 + k * 6) * (1 + .3 * Math.sin(t * 3 + k)); ctx.fillStyle = `rgba(255,236,180,${.5 - k * .025})`; ctx.fillRect(sx - w / 2, p[1] - 1, w, 2.2); } ctx.restore();
      ctx.strokeStyle = 'rgba(120,70,50,.6)'; ctx.lineWidth = Math.max(1 / U, 3 * PS(az)); ctx.stroke(P); }); }
  /* palmeras a contraluz, con su reflejo */
  for (const [px, pz] of Q.PALMAS) put_(pz, () => { balBillSK(balSprSK(X.palma, 4.2), px, 0, pz, { a: 1 }); });
  /* la piedra */
  { const [rx, rz] = Q.PIEDRA; put_(rz + 10, () => balBillSK(balSprSK(X.roca, 2.6), rx, 0, rz + 10)); }
  /* el brillo del salto: un círculo verde en la arena, que crece y late */
  const kb = o.brilla != null ? sm(balSegSK(t, o.brilla, o.brilla + 1.2)) : 0;
  if (kb > 0) { const [bx, bz] = o.brillaEn || [Q.SKI[0] + 140, Q.SKI[1] - 20]; put_(bz + 260, () => { const R = 120 + 180 * kb + 60 * (o.brilla2 ?? 0), pts = []; for (let i = 0; i < 40; i++) { const an = i / 40 * TAU; pts.push([bx + Math.cos(an) * R, -.5, bz + Math.sin(an) * R * .7]); } const P = poly3(pts); if (!P) return;
    ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.fillStyle = `rgba(110,255,170,${(.2 + .14 * Math.sin(t * 6)) * kb})`; ctx.fill(P); ctx.strokeStyle = `rgba(200,255,220,${.7 * kb})`; ctx.lineWidth = Math.max(1 / U, 3 * PS(bz)); ctx.stroke(P); ctx.restore();
    const c = PJ(bx, -20, bz); LGT(c[0], c[1], Math.min(520 * PS(bz), 700), '120,255,180', .3 * kb);
    ctx.fillStyle = 'rgb(210,255,225)'; for (let i = 0; i < 30; i++) { const per = .8 + hsh(i, 1), u = ((t + hsh(i, 2) * per) % per) / per, an = hsh(i, 3) * TAU, rr = R * Math.sqrt(hsh(i, 4)), p = PJ(bx + Math.cos(an) * rr, -u * 160, bz + Math.sin(an) * rr * .7), s = PS(bz); ctx.globalAlpha = kb * Math.sin(u * PI); ctx.fillRect(p[0], p[1], 2.6 * s, 2.6 * s); } ctx.globalAlpha = 1; }); }
  const D = { tono: [255, 226, 200], luz: () => ({ k: .3, col: [255, 170, 110] }) }; D.luzSK = () => ({ col: [255, 150, 90], a: .22, modo: 'screen' }); return D; }

/* LA CIUDAD HUNDIDA (el capítulo 4): ciudadHundidaSK de E1 o mi respaldo en pantalla: azul hondo, rayos desde la superficie, edificios con
   farolas, burbujas, y la cola de peces con corbata delante de una ventanilla («VENTANILLA 3 · TURNO»). u (0…1): el avance del plano. */
function balPezPintaSK(v) { const key = 'pez' + v; if (BAL_X_SK[key]) return BAL_X_SK[key]; const cols = [[[90, 150, 190], [50, 96, 140]], [[220, 150, 80], [160, 96, 50]], [[150, 120, 190], [96, 76, 140]], [[110, 180, 150], [64, 120, 100]]][v % 4], tie = [[200, 40, 50], [40, 60, 150], [40, 120, 60], [220, 180, 60]][v % 4];
  const c = balPixSK(28, 18, (x, y) => { const el = (cx, cy, rx, ry) => ((x + .5 - cx) / rx) ** 2 + ((y + .5 - cy) / ry) ** 2 <= 1;
    if (el(20, 8, 2, 2)) return [250, 250, 240]; if (el(20.5, 8, .9, .9)) return [20, 20, 30];
    if (x >= 15 && x <= 17 && y >= 11 && y <= 16 && Math.abs(x - 16) <= (y - 10) * .5) return tie; if (x >= 15 && x <= 17 && y === 10) return tie;
    if (el(14, 9, 10, 6)) return y < 8 ? cols[0] : cols[1]; if (x < 6 && Math.abs(y - 9) < (6 - x) * 1.1) return cols[1]; return null; });
  return (BAL_X_SK[key] = c); }
function balCiudadFbSK(t, u) { ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); const g = ctx.createLinearGradient(0, 0, 0, H); g.addColorStop(0, 'rgb(40,120,160)'); g.addColorStop(.5, 'rgb(14,60,96)'); g.addColorStop(1, 'rgb(4,20,40)'); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
  /* los rayos desde la superficie */
  ctx.globalCompositeOperation = 'lighter'; for (let k = 0; k < 7; k++) { const x0 = W * (hsh(k, 1) * 1.2 - .1) + Math.sin(t * .4 + k) * W * .03, w0 = W * (.03 + .04 * hsh(k, 2)), a = .07 + .05 * Math.sin(t * .8 + k * 2); const gg = ctx.createLinearGradient(0, 0, 0, H); gg.addColorStop(0, `rgba(170,230,255,${a})`); gg.addColorStop(1, 'rgba(170,230,255,0)'); ctx.fillStyle = gg; ctx.beginPath(); ctx.moveTo(x0, 0); ctx.lineTo(x0 + w0, 0); ctx.lineTo(x0 + w0 * 3 + W * .1, H); ctx.lineTo(x0 + W * .1, H); ctx.fill(); }
  ctx.globalCompositeOperation = 'source-over';
  /* los edificios en tres capas (cúpulas, torres, ventanas con luz cálida) */
  const px = Math.max(2, Math.round(H / 240));
  for (const [cap, col, y0, sc] of [[0, [16, 56, 86], .5, .6], [1, [12, 42, 66], .42, .8], [2, [8, 28, 46], .34, 1]]) { const off = -u * W * .1 * (cap + 1);
    for (let i = 0; i < 9; i++) { const bx = (i / 8) * W * 1.3 - W * .15 + off + hsh(i, cap) * W * .05, bw = W * (.06 + .05 * hsh(i, cap + 3)) * sc, bh = H * (.25 + .3 * hsh(i, cap + 5)) * sc, by = H * (1 - y0 * .3) - bh;
      ctx.fillStyle = cssc(col); ctx.fillRect(Math.round(bx / px) * px, Math.round(by / px) * px, Math.round(bw / px) * px, H); if (hsh(i, cap + 7) > .5) { ctx.beginPath(); ctx.arc(bx + bw / 2, by, bw / 2, PI, TAU); ctx.fill(); }
      for (let wy = by + bh * .12; wy < H; wy += bh * .16) for (let wx = bx + bw * .15; wx < bx + bw * .8; wx += bw * .25) if (hsh(wx | 0, wy | 0) > .45) { ctx.fillStyle = `rgba(255,214,120,${.35 + .4 * cap / 2})`; ctx.fillRect(Math.round(wx / px) * px, Math.round(wy / px) * px, px * 2 * sc + px, px * 2 * sc + px); } } }
  /* la calle: farolas con su halo */
  const sy = H * .86; ctx.fillStyle = 'rgb(6,22,36)'; ctx.fillRect(0, sy, W, H - sy);
  for (let k = 0; k < 4; k++) { const fx = W * (.12 + k * .27) - u * W * .06; ctx.fillStyle = 'rgb(20,30,40)'; ctx.fillRect(fx - px, sy - H * .22, px * 2, H * .22); ctx.fillStyle = 'rgb(255,220,140)'; ctx.fillRect(fx - px * 3, sy - H * .24, px * 6, px * 4);
    const gg = ctx.createRadialGradient(fx, sy - H * .23, 0, fx, sy - H * .23, H * .12); gg.addColorStop(0, 'rgba(255,214,130,.45)'); gg.addColorStop(1, 'rgba(255,214,130,0)'); ctx.fillStyle = gg; ctx.fillRect(fx - H * .12, sy - H * .35, H * .24, H * .24); }
  /* la ventanilla y la cola de peces con corbata (avanzan a saltitos) */
  const vx = W * .74 - u * W * .05, vy = sy - H * .2; ctx.fillStyle = 'rgb(60,40,30)'; ctx.fillRect(vx - W * .07, vy - H * .04, W * .14, H * .24); ctx.fillStyle = 'rgb(255,226,150)'; ctx.fillRect(vx - W * .05, vy, W * .1, H * .07); ctx.fillStyle = 'rgb(30,20,16)';
  ctx.font = `700 ${Math.round(H * .022)}px "Space Mono", monospace`; ctx.textAlign = 'center'; ctx.fillText('VENTANILLA 3', vx, vy - H * .012); ctx.fillStyle = 'rgba(30,20,16,.8)'; ctx.fillRect(vx - W * .012, vy + H * .015, W * .024, H * .04);
  const pc = Math.max(2, Math.round(H / 200)); ctx.imageSmoothingEnabled = false;
  for (let k = 0; k < 7; k++) { const P = balPezPintaSK(k), salto = Math.max(0, Math.sin(t * 2.4 - k * .5)) ** 8, fx = vx - W * .1 - k * P.width * pc * 1.15 + salto * pc * 3, fy = sy - H * .09 + Math.sin(t * 2 + k) * pc;
    ctx.drawImage(P, Math.round(fx - P.width * pc), Math.round(fy - P.height * pc / 2), P.width * pc, P.height * pc); }
  /* burbujas que suben */
  ctx.strokeStyle = 'rgba(210,240,255,.7)'; ctx.lineWidth = Math.max(1, H / 600); for (let i = 0; i < 40; i++) { const per = 3 + hsh(i, 1) * 4, v = ((t + hsh(i, 2) * per) % per) / per, x = W * hsh(i, 3) + Math.sin(t * 2 + i) * 6, y = H * (1.05 - v * 1.1), r = H * (.004 + .008 * hsh(i, 4)); ctx.beginPath(); ctx.arc(x, y, r, 0, TAU); ctx.stroke(); }
  ctx.restore(); T0(); postFx(t, { tone: [200, 230, 255], vig: .8 }); }

/* ===================================================================== 6 · LA VIEJA (SKVIE) =====================================================================
   Los instantes de la escena (de las marcas): la aleta, el salto, la caída, la ola, el lomo, el ojo, el CLONK, enderezar, la cola, la boca y la
   tragada. El sol del amanecer está a la derecha, bajo: las sombras largas caen hacia delante y a la izquierda. */
let BAL_VIET_SK = null;
const BAL_VIE_K_SK = 1.35;   /* la Vieja del salto, un tercio más grande que la de serie: tiene que imponer en el plano general */
function balVieTSK() { if (BAL_VIET_SK) return BAL_VIET_SK; const S = SKVIE, L = BAL_SK.LL, T = {};
  T.anda0 = S.A; T.para = S.silencio + .5; T.mira = S.debajoE - .2;
  T.al0 = S.aleta + .1; T.al1 = S.desbandada - .1; T.alHunde = S.desbandada + .5; T.alX0 = 3400; T.alX1 = L.SKI[0] + 900;
  T.huye = S.desbandada + .15;
  T.s0 = S.salta + .15; T.s1 = S.cae + .05; T.cae = T.s1; T.olaV = 1500; T.ola0 = T.cae + .2; T.olaZ0 = BAL_SK.LL.SALTO.z - 300; T.olaLlega = T.ola0 + (T.olaZ0 - L.SKI[1]) / T.olaV;
  T.lomo0 = S.planta + .2; T.planta = S.planta + .35;
  T.ojo = S.ojo + .55; T.parpa = S.holaE + .1;
  T.fin0 = S.clonk - .2; T.clonk = S.clonk + .55; T.fin1 = S.clonk + 1.7;
  T.end0 = S.endereza + .25; T.end1 = S.endereza + 2.0;
  T.cola0 = S.cola + .7; T.cola1 = S.cola + 2.5; T.salto = S.cola + 1.6; T.rueda = S.rueda + .05; T.levanta = S.rueda + .6;
  T.boca0 = S.boca + .1; T.boca1 = S.boca + 1.5; T.traga = S.traga + .2; T.cierra = S.traga + .75; T.hunde = S.traga + 1.15;
  T.tiembla = [[S.vibra, .22, 2.6], [T.al1 - 1.2, .35, 1.6], [T.s0, .9], [T.s0 + .2, .5, 1.4], [T.cae, 1.3], [T.cae + .1, .6, 2.2], [T.olaLlega - .3, .8, 1.6], [T.lomo0, .35, 2.2], [T.ojo, .25],
    [T.clonk, .55], [T.cola0, .45, 1.6], [T.boca0, .5, 1.6], [T.traga + .1, 1.1], [T.cierra, .8], [T.hunde, .4, 1.6]];
  /* la doblez de Ganga en esta escena: un poco al empezar (de anoche), mucho tras el CLONK, y la endereza */
  T.doblez = t => t < T.clonk ? .12 : t < T.end0 ? .62 : lerp(.62, .08, sm(balSegSK(t, T.end0 + .3, T.end1 - .2)));
  return (BAL_VIET_SK = T); }
/* las sombras largas del amanecer: un trapecio en la arena desde los pies, alejándose del sol (hacia −x y −z) */
function balSombraLargaSK(x, z, h, w, a = .32, dx = -.85, dz = -.55) { const L = h * 3.2, P = poly3([[x - w / 2, -.3, z], [x + w / 2, -.3, z + w * .2], [x + w / 2 + dx * L, -.3, z + w * .2 + dz * L], [x - w / 2 + dx * L, -.3, z + dz * L]]); if (!P) return;
  const a0 = PJ(x, 0, z), a1 = PJ(x + dx * L, 0, z + dz * L), g = ctx.createLinearGradient(a0[0], a0[1], a1[0], a1[1]); g.addColorStop(0, `rgba(120,60,110,${a})`); g.addColorStop(1, 'rgba(120,60,110,0)'); ctx.fillStyle = g; ctx.fill(P); }
/* una duna baja (la loma de Aguijón): un montón de arena con su cara en sombra */
const balLomaAltoSK = x => { const D = BAL_SK.LL.DUNA, u = (x - D[0]) / 1100; return Math.abs(u) >= 1 ? 0 : D[2] * Math.pow(1 - u * u, 1.4); };   /* el alto de la loma (ancho 2200) en x: quien se sube pisa esto */
function balDunaSK(x, z, h, w = 1400) { const P = new Path2D(); for (let i = 0; i <= 30; i++) { const u = i / 30 * 2 - 1, p = PJ(x + u * w / 2, -h * Math.pow(1 - u * u, 1.4), z); i ? P.lineTo(p[0], p[1]) : P.moveTo(p[0], p[1]); } P.closePath();
  const a = PJ(x - w * .2, -h, z), b = PJ(x + w * .3, 0, z), g = ctx.createLinearGradient(a[0], a[1], b[0], b[1]); g.addColorStop(0, 'rgb(250,214,190)'); g.addColorStop(.5, 'rgb(226,170,140)'); g.addColorStop(1, 'rgb(170,110,110)'); ctx.fillStyle = g; ctx.fill(P); }
/* el cielo propio para los contrapicados (sin suelo): rosa abajo, violeta arriba, el sol; o.sol [px, py] (px de dispositivo), o.tapa (0…1) */
function balCieloAlbaSK(t, o = {}) { ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); const g = ctx.createLinearGradient(0, 0, 0, H); g.addColorStop(0, 'rgb(70,70,140)'); g.addColorStop(.55, 'rgb(214,140,170)'); g.addColorStop(1, 'rgb(255,196,170)'); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
  if (o.sol) { const [sx, sy] = o.sol, sr = H * .09, k = 1 - .85 * (o.tapa ?? 0), gs = ctx.createRadialGradient(sx, sy, 0, sx, sy, sr * 7); gs.addColorStop(0, `rgba(255,252,230,${k})`); gs.addColorStop(.14, `rgba(255,236,190,${.95 * k})`); gs.addColorStop(.16, `rgba(255,200,170,${.5 * k})`); gs.addColorStop(1, 'rgba(255,180,170,0)'); ctx.fillStyle = gs; ctx.fillRect(sx - sr * 7, sy - sr * 7, sr * 14, sr * 14);
    /* los rayos del sol (rayas que giran despacio) */
    ctx.globalCompositeOperation = 'lighter'; for (let i = 0; i < 14; i++) { const an = i / 14 * TAU + t * .05, L = H * (.6 + .3 * hsh(i, 3)); ctx.fillStyle = `rgba(255,220,180,${.05 * k})`; ctx.beginPath(); ctx.moveTo(sx, sy); ctx.lineTo(sx + Math.cos(an - .03) * L, sy + Math.sin(an - .03) * L); ctx.lineTo(sx + Math.cos(an + .03) * L, sy + Math.sin(an + .03) * L); ctx.fill(); } }
  ctx.restore(); T0(); }
function sceneViejaSK(t) { T_TP = t; SHX = 0; SHY = 0; const S = SKVIE, T = balVieTSK(), L = BAL_SK.LL, [sx0, sz0] = L.SKI;
  const P = balPlanoSK(t, [[S.A, 'amanecer'], [S.silencio - .2, 'silencio'], [S.debajo - .15, 'debajo'], [S.vibra, 'vibra'], [S.aleta, 'aleta'], [S.desbandada, 'desbandada'], [S.salta, 'salta'], [S.tapa, 'tapa'], [S.tapa + 2.1, 'sombra'],
    [S.cae - .05, 'cae'], [S.ola, 'ola'], [S.planta, 'planta'], [S.eh - .15, 'eh'], [S.ojo, 'ojo'], [S.hola - .2, 'hola'], [S.clonk, 'clonk'], [S.endereza, 'endereza'], [S.cola, 'cola'], [S.clausula - .15, 'clausula'],
    [S.boca, 'boca'], [S.traga, 'traga'], [T.hunde - .1, 'hunde'], [S.nosueltes - .15, 'nosueltes']]);
  /* la caravana avanza hasta el silencio; luego, quieta */
  const dx = lerp(-480, 0, sm(balSegSK(t, T.anda0, T.para))), anda = t < T.para - .2;
  /* SKI: dónde está y qué hace */
  let xS = sx0 + dx, zS = sz0, an = anda ? 'alHombro' : 'reposo', t0 = 0, y = 0, dir = 1, i, expr;
  if (t >= T.mira && t < S.aleta) { an = 'reposo'; expr = 'alarma'; }
  if (t >= S.aleta && t < T.planta) { an = 'guardia'; expr = 'alarma'; }
  if (t >= T.olaLlega - .1 && t < T.planta) { an = 'caida'; t0 = T.olaLlega - .1; }
  if (t >= T.planta) { an = 'guardia'; t0 = T.planta; expr = t >= S.eh && t < S.ehE ? 'alarma' : undefined; }
  if (t >= S.hola - .2 && t < S.clonk) { an = 'reposo'; expr = t < S.holaE ? 'alarma' : 'sarcasmo'; }
  if (t >= T.fin0 && t < T.end0) { an = t < T.clonk - .3 ? 'guardia' : t < T.clonk + .1 ? 'tajoH' : 'recibe'; t0 = t < T.clonk + .1 ? T.clonk - .3 : T.clonk + .1; expr = t > T.clonk ? 'dolor' : 'alarma'; }
  if (t >= T.end0 && t < S.cola) { an = 'enderezar'; t0 = T.end0; expr = 'sarcasmo'; if (t > T.end1) { an = 'guardia'; expr = undefined; } }
  if (t >= S.cola && t < T.boca0) { an = 'guardia'; expr = 'alarma';
    if (t >= T.salto - .2 && t < T.rueda) { const uj = balSegSK(t, T.salto - .2, T.salto + .75); an = uj < 1 ? 'esquiva' : 'guardia'; t0 = T.salto - .2; y = 150 * Math.sin(PI * uj); xS = sx0 - 80 * uj; }   /* salta (0,95 s: lo que dura un salto de 1,5 m), cae y aguanta agachado hasta rodar */
    if (t >= T.rueda && t < T.levanta) { an = 'rodar'; t0 = T.rueda; xS = sx0 - 80 - 160 * balSegSK(t, T.rueda, T.levanta); }
    if (t >= T.levanta) { xS = sx0 - 240; an = t < T.levanta + .9 ? 'levantarse' : 'guardia'; t0 = T.levanta; } }
  if (t >= T.boca0) { xS = sx0 - 240 + 240 * sm(balSegSK(t, S.boca - .5, S.boca + .4)); an = 'guardia'; expr = 'alarma'; }
  const dob = T.doblez(t), alba = 1 - .5 * sm(balSegSK(t, T.cae, S.planta));
  /* LA OLA: un frente de arena que viene hacia la cámara desde la caída (z) y su alto */
  const olaZ = T.olaZ0 - T.olaV * (t - T.ola0), olaH = t >= T.ola0 ? 430 * clamp((t - T.ola0) / .5) * (1 - sm(balSegSK(t, T.olaLlega + .6, T.olaLlega + 2))) : 0;
  const bajo = z => olaH > 0 && olaZ < z + 80 && olaZ > z - 900;   /* ¿le está pasando la ola por encima? */
  const C = {
    amanecer: [[sx0 + 300, 1100, .3, -160, 170, -2600, -220], [sx0 + 200, 1100, .34, -170, 170, -2600, -220]],
    silencio: [[sx0 - 140, sz0, 1.5, -80, 60, sz0 - 860, -110], [sx0 - 100, sz0, 1.62, -80, 60, sz0 - 860, -110]],
    debajo: [[xS + 30, sz0, 5.4, -118, -10, sz0 - 260, -116], [xS + 30, sz0, 5.8, -118, -10, sz0 - 260, -116]],
    vibra: [[sx0 + 260, 1000, 3.6, -20, 180, 1000 - 400, -26], [sx0 + 240, 1000, 3.9, -20, 180, 1000 - 400, -26]],
    aleta: [[sx0 + 900, 1300, .55, -80, 220, -900, -40], [sx0 + 700, 1300, .62, -80, 220, -900, -40]],
    desbandada: [[sx0 + 140, 1000, 1.1, -70, 110, -300, -150], [sx0 + 140, 1000, 1.18, -70, 110, -300, -150]],
    salta: (tt, Q) => { const sp = balSaltoPosSK(tt, { t0: T.s0, t1: T.s1, x0: L.SALTO.x0, x1: L.SALTO.x1, alto: L.SALTO.alto }), yy = Math.min(-500, sp.y * .7 - 300); return [[L.SALTO.x0 * .5, L.SALTO.z, .26, -600, 80, -900, -60], [sp.x * .6, L.SALTO.z, .24, yy, 80, -900, -60], (u) => u]; },
    tapa: [[L.SALTO.x0 * .1 + 400, L.SALTO.z, .62, -2200, -60, 600, -100], [L.SALTO.x0 * .1 + 200, L.SALTO.z, .66, -2200, -60, 600, -100]],
    sombra: [[sx0 - 60, sz0, 2.1, -90, 30, sz0 - 640, -40], [sx0 - 60, sz0, 2.2, -90, 30, sz0 - 640, -40]],
    cae: [[sx0 + 900, 3000, .32, -200, 120, -1600, -120], [sx0 + 900, 3000, .34, -200, 120, -1600, -120]],
    ola: [[sx0 - 40, sz0, 1.25, -70, 120, sz0 - 700, -60], [sx0 - 40, sz0, 1.2, -70, 120, sz0 - 700, -60]],
    planta: [[xS + 20, sz0, 1.9, -90, 160, sz0 - 520, -20], [xS + 20, sz0, 2.05, -90, 160, sz0 - 520, -20]],
    eh: [[xS + 40, sz0, 3.6, -110, 40, sz0 - 330, -100], [xS + 40, sz0, 3.9, -110, 40, sz0 - 330, -100]],
    ojo: [[xS + 220, L.CABEZA[1], .72, -330, -60, 150, -150], [xS + 240, L.CABEZA[1], .8, -330, -60, 150, -150]],
    hola: [[xS + 20, sz0, 6.2, -118, -20, sz0 - 230, -112], [xS + 20, sz0, 6.6, -118, -20, sz0 - 230, -112]],
    clonk: [[sx0 + 60, sz0, 1.65, -90, 80, sz0 - 700, -110], [sx0 + 40, sz0, 1.75, -90, 80, sz0 - 700, -110]],
    endereza: [[sx0 + 20, sz0, 3.0, -80, 70, sz0 - 380, -95], [sx0 + 20, sz0, 3.2, -80, 70, sz0 - 380, -95]],
    cola: [[sx0 - 60, sz0, .66, -300, 70, sz0 - 1150, -80], [sx0 - 220, sz0, .72, -300, 70, sz0 - 1150, -80]],
    clausula: [[L.BOLAS[3][0] + 110, L.BOLAS[3][1] + 40, 4.4, -40, 60, L.BOLAS[3][1] - 120, -50], [L.BOLAS[3][0] + 110, L.BOLAS[3][1] + 40, 4.8, -40, 60, L.BOLAS[3][1] - 120, -50]],
    boca: [[sx0 + 40, L.CABEZA[1], .5, -480, 30, -260, -110], [sx0 + 40, L.CABEZA[1], .56, -500, 30, -260, -110]],
    traga: [[sx0 + 40, L.CABEZA[1], .56, -500, 30, -260, -110], [sx0 + 40, L.CABEZA[1], .9, -420, 30, -260, -110]],
    hunde: [[sx0 + 100, 1400, .55, -150, 120, -1200, -140], [sx0 + 100, 1400, .6, -150, 120, -1200, -140]],
    nosueltes: [[L.DUNA[0] + 80, L.DUNA[1], 2.0, -L.DUNA[2] - 80, 20, L.DUNA[1] - 900, -L.DUNA[2] - 40], [L.DUNA[0] + 80, L.DUNA[1], 2.15, -L.DUNA[2] - 80, 20, L.DUNA[1] - 900, -L.DUNA[2] - 40]] };
  /* EL CONTRAPICADO: solo cielo, el sol y la silueta que lo tapa */
  if (P.n === 'tapa') { balCamSK(t, P, C); const so = { t0: T.s0, t1: T.s1, x0: L.SALTO.x0, x1: L.SALTO.x1, alto: L.SALTO.alto, contraluz: 1, n: 200, k: BAL_VIE_K_SK }, ap = balSaltoPosSK(T.s0 + (T.s1 - T.s0) * .52, so), sp = toPx(PJ(ap.x, ap.y + 120, L.SALTO.z));
    const cur = balSaltoPosSK(t, so), cp = toPx(PJ(cur.x, cur.y, L.SALTO.z)), d = Math.hypot(cp[0] - sp[0], cp[1] - sp[1]) / (PS(L.SALTO.z) * U * 1500), tapa = clamp(1.25 - d * 1.1);
    balTiembleSK(t, T.tiembla); balCieloAlbaSK(t, { sol: sp, tapa }); lightsBegin(); T0();
    balVieSK('saltoSK', put, t, L.SALTO.x0, L.SALTO.z, so); flush();
    LGF((sp[0] - W / 2) / U, (sp[1] - H / 2) / U, 900, '255,200,160', .5 * (1 - tapa)); lightsComp(0); lightsComp(1);
    tint([60, 30, 60], .35 * tapa, 'multiply'); balVientoSK(t, { n: 40, a: .35, y0: .6, col: '255,220,190' });
    postFx(t, { tone: [255, 226, 230], vig: .8 }); balBandasSK(1); POS.ski = H * .2; balGrimrSK(); return; }
  balCamSK(t, P, C); balEmpujeSK(t, [[T.cae, .8], [T.clonk, .6], [T.traga + .1, .9]]); balTiembleSK(t, T.tiembla);
  if (P.n === 'traga') { const u = balSegSK(t, T.traga, T.cierra); CAM.zoom *= 1 + .5 * u * u; }
  const items = (put_, D) => {
    const borde = balBordeSK(alba * .9, 'der', [255, 190, 200]), luz = balLuzSK(D, xS, zS);
    /* las sombras largas (antes que nadie) */
    put_(1e5, () => { for (const [x, z, h, w] of [[xS, zS, 140, 50], ...L.BOLAS.map(([bx, bz]) => [bx + dx, bz, 160, 150]), [L.PATRONA[0] + dx, L.PATRONA[1], 100, 70], [L.AGUIJON[0] + dx, L.AGUIJON[1], 80, 90], [L.BRUSCA[0] + dx, L.BRUSCA[1], 110, 110], t >= T.planta ? [L.BOLAS[3][0] + 95, L.BOLAS[3][1] + 40, 60, 60] : [L.PLIEGO[0] + dx, L.PLIEGO[1], 60, 60]]) if (P.n !== 'nosueltes') balSombraLargaSK(x, z, h, w, .3 * alba); });
    /* SKI (se lo traga la boca: desaparece en la tragada) */
    const dentro = t >= T.cierra - .1;
    if (!dentro) balSkiSK(put_, t, xS, zS, { anim: an, t0, i, y, dir, expr, doblez: dob, luz, borde, a: bajo(zS) ? .0 : 1 });
    else POS.ski = H * .3;
    /* las bolas de carga y sus escarabajos (huyen en la desbandada; dos bolas se las traga la Vieja) */
    L.BOLAS.forEach(([bx, bz], k) => { const tragada = (k === 0 || k === 1) && t >= T.cierra - .05; if (tragada) return;
      const rodando = t < T.para, giro = (bx + dx) / 80, empuj = t < T.huye; let ox = 0, oz = 0, yb = 0;
      if (t >= T.olaLlega - .2 && t < T.planta) { const u = balSegSK(t, T.olaLlega - .2, T.olaLlega + .8); ox = -60 * Math.sin(u * PI) * (k % 2 ? 1 : -1); yb = 40 * Math.sin(u * PI); }
      const vib = t >= S.vibra && t < S.aleta + 2 ? Math.sin(t * 60 + k) * 3 : 0;
      balBolaSK(put_, t, bx + dx + ox + vib, bz + oz, { r: 80, giro: giro + vib * .01, y: yb });
      /* el escarabajo: empuja, y en la desbandada sale rodando por su lado */
      const hx = bx + dx - 102, hz = bz + 4, fu = [[1, -1], [1, 1], [-1, 1], [-1, -1]][k], h = balSegSK(t, T.huye, T.huye + 3.4);
      if (t < T.huye) balMonSK(put_, t, 'escarabajo', hx, hz, { anim: empuj && rodando ? ['empuja', 'rueda', 'andar'] : 'reposo', var: k, dir: 1, pos: false, luz, borde });
      else if (h < 1) balMonSK(put_, t, 'escarabajo', hx + fu[0] * 1400 * h, hz + fu[1] * 900 * h, { anim: ['desbandada', 'huye', 'correr', 'andar'], t0: T.huye, var: k, dir: fu[0], pos: false, luz, borde, rot: (h * 9) % TAU * (k % 2 ? 1 : -1) });
      else if (t > S.boca + 6) { /* nunca: los escarabajos no vuelven en esta escena */ } });
    /* la Patrona, Aguijón, Pliego y Brusca */
    const caida = (z) => t >= T.olaLlega - .15 && t < T.planta + .6 && Math.abs(olaZ - z) < 400;
    const xP = L.PATRONA[0] + dx, xA = L.AGUIJON[0] + dx, xL = L.PLIEGO[0] + dx, xB = L.BRUSCA[0] + dx;
    if (P.n !== 'nosueltes') {   /* en el último plano están en la loma (más abajo) */
      balMonSK(put_, t, 'patrona', xP, L.PATRONA[1], { anim: anda ? ['empuja', 'andar'] : t >= T.huye && t < T.olaLlega ? ['grita', 'hablar', 'reposo'] : 'reposo', t0: T.huye, dir: 1, luz, borde, rot: caida(L.PATRONA[1]) ? Math.sin(t * 9) * .8 : 0 });
      balMonSK(put_, t, 'aguijon', xA, L.AGUIJON[1], { anim: anda ? 'andar' : 'reposo', dir: 1, luz, borde, rot: caida(L.AGUIJON[1]) ? Math.sin(t * 8) * .7 : 0 }); }
    const enBola = t >= T.planta, xPl = enBola ? L.BOLAS[3][0] + 95 : xL, zPl = enBola ? L.BOLAS[3][1] + 40 : L.PLIEGO[1], habla = t >= S.clausula && t < S.clausulaE;
    balMonSK(put_, t, 'pliego', xPl, zPl, { anim: anda ? 'andar' : habla ? ['hablar', 'reposo'] : t >= S.vibra && t < T.planta ? ['asustado', 'cerrado'] : enBola ? 'reposo' : 'reposo', t0: S.clausula, dir: enBola ? 1 : -1, expr: habla ? 'enfado' : t >= S.vibra ? 'miedo' : 'pedante', luz, borde, rot: caida(zPl) ? t * 8 : 0, y: caida(zPl) ? 60 * Math.abs(Math.sin(t * 5)) : 0 });
    balMonSK(put_, t, 'brusca', xB, L.BRUSCA[1], { anim: anda ? 'andar' : 'masticar', t0: 0, dir: 1, luz, borde, rot: caida(L.BRUSCA[1]) ? Math.sin(t * 7) : 0 });
    /* la duna de Aguijón (lejos, a la izquierda) */
    put_(L.DUNA[1] + 3, () => { balDunaSK(L.DUNA[0], L.DUNA[1], L.DUNA[2], 2200);
      if (P.n === 'nosueltes') for (const [qx, r] of [[L.DUNA[0] + 80, 100], [L.DUNA[0] - 150, 48]]) { const c = PJ(qx, -balLomaAltoSK(qx) + 3, L.DUNA[1]), s = PS(L.DUNA[1]); ctx.fillStyle = 'rgba(110,56,100,.42)'; ctx.beginPath(); ctx.ellipse(c[0] - 14 * s, c[1], r * s, 9 * s, 0, 0, TAU); ctx.fill(); } });
    /* LA ARENA QUE VIBRA: granos que saltan alrededor (y la bola que tiembla) */
    if (t >= S.vibra && t < S.desbandada + 1) { const kv = sm(balSegSK(t, S.vibra, S.vibra + .8)) * (1 - balSegSK(t, S.desbandada, S.desbandada + 1)); put_(sz0 - 50, () => { ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0);
      for (let k = 0; k < 160; k++) { const h = q => hsh(k, q + 70), x = xS - 500 + h(1) * 1400, z = sz0 - 200 + h(2) * 700, per = .12 + h(3) * .1, u = ((t + h(4) * per) % per) / per, yy = -Math.sin(u * PI) * (4 + 10 * h(5)) * kv; if (z - CAM.z < 20) continue;
        const q = toPx(PJ(x, yy, z)), c = Math.max(1, Math.round(1.6 * PS(z) * U)); ctx.fillStyle = h(6) < .5 ? 'rgb(255,226,200)' : 'rgb(214,160,140)'; ctx.fillRect(Math.round(q[0]), Math.round(q[1]), c, c); } ctx.restore(); T0(); }); }
    /* LA ALETA: viene por la arena hacia la caravana y se hunde */
    if (t >= T.al0 - .2 && t < T.alHunde + .6) { const u = balSegSK(t, T.al0, T.al1), x = lerp(T.alX0, T.alX1, u), h = 380 * sm(balSegSK(t, T.al0 - .2, T.al0 + .5)) * (1 - sm(balSegSK(t, T.al1, T.alHunde))); balVieSK('aletaSK', put_, t, x, lerp(2900, sz0 + 420, u), { h, dir: -1, vel: 1 }); }
    /* EL SALTO (en los planos que lo ven desde abajo) y la caída: una explosión de arena */
    if (t >= T.s0 - .1 && t < T.s1 + .2 && P.n !== 'sombra') balVieSK('saltoSK', put_, t, L.SALTO.x0, L.SALTO.z, { t0: T.s0, t1: T.s1, x0: L.SALTO.x0, x1: L.SALTO.x1, alto: L.SALTO.alto, contraluz: .25, k: BAL_VIE_K_SK });
    if (t >= T.cae - .5 && t < T.cae + 5) balVieSK('estornudoSK', put_, t, L.SALTO.x1, L.SALTO.z - 60, { t0: T.cae - .4, alto: 1900, dur: 1.1, cabeza: false, ancho: 520 });
    if (t >= T.s0 - .05 && t < T.s0 + 3) put_(L.SALTO.z - 40, () => { balChorroSK(t, T.s0, { x0: L.SALTO.x0 - 600, x1: L.SALTO.x0 + 400, z0: L.SALTO.z - 200, z1: L.SALTO.z + 200 }, { n: 160, v: 1600, abre: 1.1, life: 2.6, gr: 900, cm: 9, dur: .4 }); balNubeSK(t, T.s0, L.SALTO.x0, L.SALTO.z - 50, { r: 700, n: 10, vida: 5, a: .7 }); });
    if (t >= T.cae - .05 && t < T.cae + 6) put_(L.CAE[1] - 40, () => { balChorroSK(t, T.cae, { x0: L.SALTO.x1 - 1200, x1: L.SALTO.x1 + 1200, z0: L.SALTO.z - 300, z1: L.SALTO.z + 300 }, { n: 240, v: 2000, abre: 1.4, life: 2.8, gr: 900, cm: 10, dur: .3 }); balNubeSK(t, T.cae, L.SALTO.x1, L.SALTO.z - 100, { r: 1100, n: 12, vida: 7, a: .8 }); });
    /* LA OLA DE ARENA: un frente que avanza hacia la cámara, con la cresta que rompe */
    if (olaH > 2 && olaZ - CAM.z > 20) put_(olaZ, () => { const s = PS(olaZ), P2 = new Path2D(), x0 = CAM.x - 6000, x1 = CAM.x + 6000; for (let i = 0; i <= 160; i++) { const xx = lerp(x0, x1, i / 160), hh = olaH * (.74 + .18 * Math.sin(xx * .004 + t * 3) + .1 * Math.sin(xx * .0061 - t * 5)), p = PJ(xx, -hh, olaZ); i ? P2.lineTo(p[0], p[1]) : P2.moveTo(p[0], p[1]); }
      const e = PJ(x1, 0, olaZ + 300), b = PJ(x0, 0, olaZ + 300); P2.lineTo(e[0], e[1]); P2.lineTo(b[0], b[1]); P2.closePath(); const top = PJ(0, -olaH, olaZ), bot = PJ(0, 0, olaZ), g = ctx.createLinearGradient(0, top[1], 0, bot[1]); g.addColorStop(0, 'rgb(255,228,200)'); g.addColorStop(.05, 'rgb(216,142,130)'); g.addColorStop(.25, 'rgb(140,80,106)'); g.addColorStop(1, 'rgb(84,44,82)');   /* a contraluz: oscura, con el filo encendido */
      /* su sombra por delante (el sol está detrás) y el muro */ if (olaZ - 520 - CAM.z > 30) { const Sh = poly3([[x0, -.4, olaZ], [x1, -.4, olaZ], [x1, -.4, olaZ - 520], [x0, -.4, olaZ - 520]]); if (Sh) { ctx.fillStyle = 'rgba(92,40,92,.3)'; ctx.fill(Sh); } }
      ctx.fillStyle = g; ctx.fill(P2); ctx.strokeStyle = 'rgba(255,236,214,.85)'; ctx.lineWidth = Math.max(1 / U, 7 * s); ctx.lineJoin = 'round'; ctx.beginPath(); for (let i = 0; i <= 160; i++) { const xx = lerp(x0, x1, i / 160), hh = olaH * (.74 + .18 * Math.sin(xx * .004 + t * 3) + .1 * Math.sin(xx * .0061 - t * 5)), p = PJ(xx, -hh, olaZ); i ? ctx.lineTo(p[0], p[1]) : ctx.moveTo(p[0], p[1]); } ctx.stroke();
      balChorroSK(t, Math.floor(t * 6) / 6, { x0: x0, x1: x1, z0: olaZ - 40, z1: olaZ, y: -olaH }, { n: 260, v: 460, ang: -PI / 2 - .6, abre: 1.2, life: .6, gr: 600, cm: 8 }); });
    /* EL LOMO que sube detrás de las bolas (planta / eh) y LA CABEZA con EL OJO */
    if (t >= T.lomo0 && t < S.ojo) balVieSK('lomoSK', put_, t, L.CABEZA[0] - 200, L.CABEZA[1] + 260, { k: 1.35, L: 2600, t0: T.lomo0, h: 440 * sm(balSegSK(t, T.lomo0, T.lomo0 + 1.6)), desliza: (t - T.lomo0) * 40 });
    if (t >= S.ojo - .2 && t < T.fin0) balVieSK('ojoSK', put_, t, L.CABEZA[0], L.CABEZA[1], { R: 170, h: 700 * sm(balSegSK(t, S.ojo - .2, S.ojo + .5)), L: 3000, abre: t < T.ojo ? 0 : sm(balSegSK(t, T.ojo, T.ojo + .7)) * (t >= T.parpa && t < T.parpa + .25 ? .05 : 1), mira: t < S.hola ? -.2 : -.5, enfado: .9 });
    /* EL CLONK: la aleta pasa a ras de SKI (de derecha a izquierda); Ganga rebota con chispas */
    if (t >= T.fin0 && t < T.fin1) { const u = balSegSK(t, T.fin0, T.fin1), x = lerp(sx0 + 1500, sx0 - 1300, u * u * (3 - 2 * u) * .6 + u * .4); balVieSK('aletaSK', put_, t, x, sz0 + 140, { h: 360 * sm(balSegSK(t, T.fin0, T.fin0 + .4)) * (1 - sm(balSegSK(t, T.fin1 - .4, T.fin1))), dir: -1 }); }
    if (t >= T.clonk && t < T.clonk + 1) put_(sz0 + 100, () => balGolpeSK(t, [T.clonk, 'metal', sx0 + 90, 120, sz0 + 100, 'CLONK', 1]));
    /* en enderezar, la aleta da vueltas al fondo, muy digna */
    if (t >= T.fin1 && t < S.cola + .4) { const a = (t - T.fin1) * .9; balVieSK('aletaSK', put_, t, sx0 + Math.cos(a) * 1400, sz0 + 1500 + Math.sin(a) * 500, { h: 300 * sm(balSegSK(t, T.fin1, T.fin1 + .6)) * (1 - sm(balSegSK(t, S.cola, S.cola + .4))), dir: Math.sin(a) > 0 ? -1 : 1 }); }
    /* LA COLA: barre a ras de arena de derecha a izquierda; SKI la salta */
    if (t >= S.cola && t < T.cola1 + 1) balVieSK('colaSK', put_, t, sx0 + 300, sz0 + 160, { t0: T.cola0, t1: T.cola1, x0: sx0 + 1300, x1: sx0 - 1500, h: 280 });
    /* LA BOCA: sube de la arena, se abre (el túnel), y en la tragada se viene encima y se cierra */
    if (t >= T.boca0 && t < T.hunde) { const sube = sm(balSegSK(t, T.boca0, T.boca0 + 1.1)), ab = sm(balSegSK(t, T.boca0 + .5, T.boca1)) * (1 - sm(balSegSK(t, T.traga + .25, T.cierra))), av = sm(balSegSK(t, T.traga, T.traga + .4));
      balVieSK('bocaSK', put_, t, sx0 + 40, L.CABEZA[1] - av * 700, { W: 1700, abre: ab, sube: sube * (1 + .2 * av), traga: T.traga }); }
    if (t >= T.hunde - .1 && t < T.hunde + 4) { const u = balSegSK(t, T.hunde - .1, T.hunde + 1.4); balVieSK('lomoSK', put_, t, sx0 + 200, L.CABEZA[1] + 300, { L: 2400, h: 520 * (1 - sm(u)), desliza: -u * 300 });
      put_(L.CABEZA[1] + 200, () => { balNubeSK(t, T.hunde, sx0 + 200, L.CABEZA[1] + 200, { r: 600, n: 10, vida: 5, a: .6 }); if (balFnSK('dunasSK')) return; /* sin el decorado: el remolino de arena que se cierra */ const c = PJ(sx0 + 200, 0, L.CABEZA[1] + 300), s = PS(L.CABEZA[1] + 300), k = clamp((t - T.hunde) / 3); ctx.strokeStyle = `rgba(150,96,90,${.6 * (1 - k)})`; ctx.lineWidth = Math.max(1 / U, 6 * s);
        for (let i = 0; i < 3; i++) { ctx.beginPath(); ctx.ellipse(c[0], c[1], (300 + i * 260) * s * (1 - k * .5), (40 + i * 30) * s * (1 - k * .5), 0, t * 2 + i, t * 2 + i + 4); ctx.stroke(); } }); }
    /* Aguijón en su duna, gritando (el plano final) */
    if (P.n === 'nosueltes') { balMonSK(put_, t, 'aguijon', L.DUNA[0] + 80, L.DUNA[1] - 1, { sombra: false, anim: t >= S.nosueltes && t < S.nosueltesE + .3 ? ['grita', 'hablar', 'reposo'] : 'reposo', t0: S.nosueltes, dir: 1, y: balLomaAltoSK(L.DUNA[0] + 80), luz, borde });
      balMonSK(put_, t, 'patrona', L.DUNA[0] - 150, L.DUNA[1] - 2, { sombra: false, anim: 'reposo', dir: 1, y: balLomaAltoSK(L.DUNA[0] - 150), luz, borde, pos: false }); }
    /* el polvo que deja todo en el aire */
    if (t >= T.cae) put_(sz0 + 2000, () => balPolvoSK(t, sx0 - 200, -100, sz0 + 2000, { a: .35 * (1 - balSegSK(t, T.cae + 6, T.cae + 14)), n: 8, per: 5, h: 500, r0: 300, r: 900, wx: 300, seed: 31 }));
  };
  const hoyos = [{ t: T.s0, x: L.SALTO.x0, z: L.SALTO.z, r: 760, dur: .5, cierra: T.s0 + 2.5, durCierra: 3 }, { t: T.cae, x: L.SALTO.x1, z: L.SALTO.z, r: 900, dur: .5, cierra: T.cae + 3, durCierra: 4 }, { t: T.hunde, x: sx0 + 200, z: L.CABEZA[1] + 300, r: 760, dur: 1, cierra: T.hunde + 1.6, durCierra: 2.4 }];
  const D = balDunasSK(t, { hora: 'amanecer', llanura: true, hundimiento: hoyos, ola: { t: T.cae, x: L.SALTO.x1, z: L.SALTO.z, v: 1500, alto: 340, dura: 2.6, r0: 500 } }, items, { despues: () => { if (t >= T.s0 && t < T.cae) tint([90, 60, 110], .35 * Math.sin(PI * balSegSK(t, S.tapa, T.cae)), 'multiply'); } });
  /* lo que vuela con el viento; la ola que tapa la cámara; la tragada que deja a oscuras */
  balVientoSK(t, { n: 50, a: .3 + (t > T.cae ? .2 : 0), col: '255,226,206' });
  if (P.n === 'ola') { const k = sm(balSegSK(t, T.olaLlega + .3, S.planta - .05)); fadeTo('rgb(226,176,150)', .82 * k); }
  if (P.n === 'planta') fadeTo('rgb(226,176,150)', .82 - .82 * balSegSK(t, S.planta, S.planta + .5));
  if (P.n === 'traga') fadeTo('#000', sm(balSegSK(t, T.traga + .35, T.cierra)) * (t < T.hunde - .1 ? 1 : 0));
  if (P.n === 'sombra') { const k = Math.sin(PI * balSegSK(t, S.tapa + 2.1, S.cae)); fadeTo('rgb(40,20,40)', .45 * k); }
  /* los bocadillos: quien habla fuera de plano, arriba */
  if (P.n === 'clausula') POS.ski = H * .2; if (P.n === 'boca' || P.n === 'traga' || P.n === 'hunde') POS.pliego = H * .2;
  if (P.n === 'nosueltes' && POS.aguijon == null) POS.aguijon = H * .3;
  if (P.n === 'cae' || P.n === 'ola' || P.n === 'aleta') balBandasSK(.6);
  balGrimrSK(); fadeTo('#000', 1 - balSegSK(t, S.A, S.A + .4)); fadeTo('#000', balSegSK(t, S.END - .5, S.END)); }

/* ===================================================================== 7 · DENTRO DE LA BALLENA (SKDEN) =====================================================================
   SKI cae tumbado junto a la entrada (z 1250); el jugo le salpica la mano derecha y el éter la cubre; la Vieja traga, el suelo se inclina y
   SKI resbala boca abajo hacia el fondo hasta la campanilla, clava a Ganga y se queda colgando; la barriga se contrae, tiembla y estornuda
   (todo sale disparado hacia la cámara, que es la boca). */
let BAL_DENT_SK = null;
function balDenTSK() { if (BAL_DENT_SK) return BAL_DENT_SK; const S = SKDEN, Q = BAL_SK.BA, T = {};
  T.levanta = S.algas + 1.2; T.luz0 = S.algas + .1; T.gota0 = S.jugo + .05; T.gota = S.jugo + .7; T.eter = S.eter + .05; T.eterDur = 2.6;
  T.traga = S.traga + .1; T.resbala = S.resbala + .1; T.llega = S.clava + .25; T.clava = S.clava + .45; T.contrae = S.contrae + .05; T.temblor = S.temblor + .05; T.aaa = S.estornudo; T.achis = S.estornudo + .7;
  T.tiembla = [[T.traga, .5, 2.0], [T.resbala, .3, 2.6], [T.clava, .45], [T.contrae, .5, 2.2], [T.temblor, 1.0], [T.temblor + .6, .8], [T.aaa, .4, .7], [T.achis, 1.5], [T.achis + .1, 1, 1.2]];
  T.x0 = Q.SKI[0]; T.z0 = Q.SKI[1]; T.xC = Q.CAMPANILLA[0] - 30; T.zC = Q.CAMPANILLA[1] - 70;
  return (BAL_DENT_SK = T); }
/* la luz de las algas: a oscuras, luego se encienden de cerca a lejos */
const balAlgasSK = t => { const S = SKDEN, T = balDenTSK(); return t < T.luz0 ? .0 : sm(balSegSK(t, T.luz0, T.luz0 + 2.8)); };
/* el balanceo de la barriga (rad): al tragar se inclina hacia el fondo; al estornudar, latigazo */
function balRolloSK(t) { const T = balDenTSK(); let r = 0; if (t >= T.traga) r += .12 * Math.sin(PI * clamp((t - T.traga) / 2.2)) * Math.sin((t - T.traga) * 3 + 1);
  if (t >= T.temblor) r += .05 * Math.sin((t - T.temblor) * 26) * Math.exp(-(t - T.temblor) * 2); return r; }
/* gira el cuadro entero (el canvas sobre sí mismo), con un poco de zoom para que no se vean las esquinas */
function balGiraCuadroSK(r) { if (Math.abs(r) < .002) return; const cv = ctx.canvas; ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.translate(W / 2, H / 2); ctx.rotate(r); const k = 1 + Math.abs(r) * 1.4; ctx.scale(k, k); ctx.drawImage(cv, -W / 2, -H / 2); ctx.restore(); T0(); }
function sceneDentroSK(t) { T_TP = t; SHX = 0; SHY = 0; const S = SKDEN, T = balDenTSK(), Q = BAL_SK.BA, luz = balAlgasSK(t);
  const P = balPlanoSK(t, [[S.A, 'oscuro'], [S.algas, 'algas'], [S.cosas, 'cosas'], [S.empunadura, 'empu'], [S.buena - .15, 'buena'], [S.normal - .15, 'normal'], [S.mia - .15, 'mia'], [S.jugo, 'jugo'], [S.eter + .9, 'eter'],
    [S.mano - .15, 'mano'], [S.dedo - .15, 'dedo'], [S.entera - .15, 'entera'], [S.traga, 'traga'], [S.resbala, 'resbala'], [S.clava, 'clava'], [S.nolasuelto - .1, 'nolasuelto'], [S.contrae, 'contrae'], [S.temblor, 'temblor'], [S.estornudo, 'estornudo']]);
  /* SKI: tumbado, se levanta, mira la empuñadura, la mano; resbala boca abajo; cuelga de Ganga */
  let xS = T.x0, zS = T.z0, an = 'reposo', t0 = 0, i, y = 0, dir = 1, expr, rot = 0;
  if (t < T.levanta) { an = 'caida'; i = 3; expr = 'dolor'; } else if (t < T.levanta + .9) { an = 'levantarse'; t0 = T.levanta; }
  if (t >= S.empunadura) { expr = 'triste'; }
  if (t >= S.mia && t < S.miaE + .2) expr = 'triste';
  if (t >= T.gota && t < T.eter + 1.2) expr = 'dolor';
  if (t >= S.mano) expr = t >= S.dedo && t < S.dedoE ? 'alarma' : 'neutro';
  if (t >= T.traga) { an = 'guardia'; expr = 'alarma'; xS = T.x0 + Math.sin((t - T.traga) * 5) * 25; }
  if (t >= T.resbala) { const u = balSegSK(t, T.resbala, T.llega); an = 'arrastrado'; t0 = T.resbala; xS = lerp(T.x0, T.xC, sm(u)); zS = lerp(T.z0, T.zC, u * u); dir = 1; expr = 'alarma'; }
  if (t >= T.clava) { an = 'colgar'; t0 = T.clava; xS = T.xC; zS = T.zC; y = 60 + 10 * Math.sin((t - T.clava) * 4); expr = t >= S.nolasuelto && t < S.nolasueltoE ? 'dolor' : 'alarma'; rot = Math.sin((t - T.clava) * 3.2) * .08 * (1 + 2 * balContraeSK(t, T.contrae) * 7); }
  const mano = t >= T.eter + T.eterDur * .8, dob = t < T.clava ? .08 : .08 + .4 * balSegSK(t, T.clava, T.clava + .4);
  /* el estornudo: todo sale volando hacia la cámara (−z) */
  const vuela = t >= T.achis ? (t - T.achis) : 0; if (vuela > 0) { zS -= 2600 * vuela * vuela + 300 * vuela; y += 200 * vuela; an = 'caida'; i = 1; rot = vuela * 8; }
  const hx = T.x0 + 34, hz = T.z0 - 3, hy = 64;   /* la mano derecha (de pie, en reposo): aprox. */
  const C = {
    oscuro: [[T.x0 + 10, T.z0, 6.4, -14, 40, T.z0 - 220, -30], [T.x0 + 10, T.z0, 6.8, -14, 40, T.z0 - 220, -30]],
    algas: [[0, 2000, .5, -380, 40, -300, -160], [0, 2000, .58, -380, 40, 0, -160]],
    cosas: [[-620, 1900, 1.25, -80, 90, 600, -110], [520, 1900, 1.25, -80, 90, 600, -110], (u) => u],
    empu: [[Q.ESPADA[0], Q.ESPADA[1], 7.5, -8, 60, Q.ESPADA[1] - 180, -40], [Q.ESPADA[0] + 6, Q.ESPADA[1], 8.2, -8, 60, Q.ESPADA[1] - 180, -40]],
    buena: [[T.x0 + 120, T.z0, 3.2, -70, 60, T.z0 - 380, -110], [T.x0 + 120, T.z0, 3.4, -70, 60, T.z0 - 380, -110]],
    normal: [[T.x0 + 30, T.z0, 5.6, -112, -10, T.z0 - 250, -112], [T.x0 + 30, T.z0, 5.9, -112, -10, T.z0 - 250, -112]],
    mia: [[T.x0 + 20, T.z0, 6.3, -116, -20, T.z0 - 230, -114], [T.x0 + 20, T.z0, 6.8, -116, -20, T.z0 - 230, -114]],
    jugo: [[hx, hz, 9, -hy, 80, hz - 160, -hy - 20], [hx, hz, 9.6, -hy, 80, hz - 160, -hy - 20]],
    eter: [[hx, hz, 9.6, -hy, 60, hz - 160, -hy - 20], [hx, hz, 10.4, -hy, 60, hz - 160, -hy - 20]],
    mano: [[T.x0 + 40, T.z0, 3.6, -80, 60, T.z0 - 330, -100], [T.x0 + 40, T.z0, 3.8, -80, 60, T.z0 - 330, -100]],
    dedo: [[T.x0 + 20, T.z0, 6.2, -116, -20, T.z0 - 230, -114], [T.x0 + 20, T.z0, 6.5, -116, -20, T.z0 - 230, -114]],
    entera: [[hx + 10, hz, 5.2, -80, 40, hz - 240, -90], [hx + 10, hz, 5.8, -80, 40, hz - 240, -90]],
    traga: [[T.x0 + 100, T.z0, 1.5, -100, 120, T.z0 - 900, -130], [T.x0 + 100, T.z0, 1.6, -100, 120, T.z0 - 900, -130]],
    resbala: (tt, Pp) => { const zz = lerp(T.z0, T.zC, Math.pow(balSegSK(tt, T.resbala, T.llega), 2)); return [[xS, zz, 1.9, -60, 160, zz - 520, -40], [xS, zz, 1.9, -60, 160, zz - 520, -40]]; },
    clava: [[T.xC + 40, T.zC, 1.7, -160, 40, T.zC - 640, -90], [T.xC + 40, T.zC, 1.8, -160, 40, T.zC - 640, -90]],
    nolasuelto: [[T.xC + 30, T.zC, 3.0, -170, -20, T.zC - 360, -150], [T.xC + 30, T.zC, 3.2, -170, -20, T.zC - 360, -150]],
    contrae: [[T.xC, T.zC, .9, -320, 40, T.zC - 1400, -260], [T.xC, T.zC, .82, -320, 40, T.zC - 1400, -260]],
    temblor: [[T.xC + 20, T.zC, 2.2, -170, 0, T.zC - 500, -140], [T.xC + 20, T.zC, 2.4, -170, 0, T.zC - 500, -140]],
    estornudo: [[T.xC + 20, T.zC, 1.6, -170, 0, T.zC - 1600, -140], [T.xC + 20, T.zC, 1.5, -170, 0, T.zC - 1600, -140]] };
  balCamSK(t, P, C); balEmpujeSK(t, [[T.clava, .5], [T.achis, 1]]); balTiembleSK(t, T.tiembla);
  if (P.n === 'estornudo' && t < T.achis) { const u = balSegSK(t, T.aaa, T.achis); CAM.zoom *= 1 - .08 * sm(u); }
  const items = (put_, D) => {
    const lz = { col: [110, 230, 150], a: .05 + .1 * luz, modo: 'screen' }, borde = luz > .1 ? [{ col: [150, 255, 180], a: .6 * luz, lado: 'arriba', grosor: 1 }, { col: [150, 255, 180], a: .4 * luz, lado: 'izq', grosor: 1 }] : undefined;
    /* colgado: con la barriga de E2, la punta de Ganga (SKI.ANCLA.colgar.punta) va donde se clava en su campanilla, que se balancea */
    let xH = xS, zH = zS, yH = y, rH = rot; if (t >= T.clava && vuela <= 0 && D && D.campanilla && SKI.ANCLA && SKI.ANCLA.colgar) { const Cc = D.campanilla(t), [px, py] = SKI.ANCLA.colgar.punta; xH = Cc.clava[0] - px * SKI.cell; yH = -Cc.clava[1] - py * SKI.cell; zH = Cc.clava[2] + 2; rH = 0; }
    const R = balSkiSK(put_, t, xH, zH, { anim: an, t0, i, y: yH, dir, expr, rot: rH, doblez: dob, mano, luz: lz, borde, sombra: yH < 30 });
    /* la empuñadura vieja, en un charco de jugo (la coge al hablar de ella: la sostiene junto al pecho) */
    if (t < S.traga) balEmpunaduraSK(put_, t, Q.ESPADA[0], 1, Q.ESPADA[1], { ang: PI / 2 + .2, k: 1.2 });
    else if (t < T.achis) balEmpunaduraSK(put_, t, Q.ESPADA[0] + Math.sin(t * 3) * 40, 1, Q.ESPADA[1] + (t - S.traga) * 200, { ang: PI / 2 + t, k: 1.2 });
    /* las dos bolas recién tragadas, humeando, y lo demás */
    Q.BOLAS.forEach(([bx, bz], k) => { const tr = t >= T.traga ? (t - T.traga) * 300 : 0, vv = vuela > 0 ? 2400 * vuela * vuela : 0; balBolaSK(put_, t, bx + Math.sin(t * 2 + k) * 10 * (t >= T.traga), bz + Math.min(tr, 600) - vv, { r: 80, giro: k + (t >= T.traga ? (t - T.traga) * 2 : 0) + vuela * 9, y: vuela * 300 }); });
    balCosasSK(put_, t, { tr: t >= T.traga && t < T.achis ? 1 : 0 });
    /* LA GOTA DE JUGO: cae del techo a la mano, PLOF, y chisporrotea */
    if (t >= T.gota0 && t < T.gota + 1.4) { const u = balSegSK(t, T.gota0, T.gota), gy = lerp(520, hy, u * u); put_(hz - 2, () => { if (t < T.gota) { const p = PJ(hx, -gy, hz - 2), s = PS(hz); ctx.fillStyle = 'rgb(190,230,90)'; ctx.beginPath(); ctx.ellipse(p[0], p[1], 3 * s, 5 * s, 0, 0, TAU); ctx.fill(); ctx.fillStyle = 'rgba(240,255,200,.8)'; ctx.fillRect(p[0] - s, p[1] - 3 * s, 1.4 * s, 1.4 * s); }
      else { balChorroSK(t, T.gota, { x0: hx - 4, x1: hx + 4, z0: hz - 2, z1: hz - 1, y: -hy }, { n: 16, v: 120, abre: 2.4, life: .5, gr: 500, cm: 1.2, cols: [[190, 230, 90], [230, 255, 170]] }); balOnoSK('PLOF', t, T.gota, hx, hy + 10, hz - 2, { col: '#d8ff9a', dur: .8 });
        for (let k = 0; k < 6; k++) { const a = (t - T.gota - k * .15); if (a < 0 || a > .8) continue; const p = PJ(hx + (hsh(k, 1) - .5) * 10, -(hy + 6 + a * 30), hz - 3), s = PS(hz); ctx.strokeStyle = `rgba(230,255,200,${.6 * (1 - a / .8)})`; ctx.lineWidth = Math.max(1 / U, .8 * s); ctx.beginPath(); ctx.arc(p[0], p[1], (2 + a * 6) * s, 0, TAU); ctx.stroke(); } } }); }
    /* EL ÉTER: cubre la mano derecha (frío y negro) */
    if (t >= T.eter - .05 && P.n !== 'oscuro' && t < S.traga && typeof eterFxSK === 'function') put_(hz - 4, () => eterFxSK(hx, hy, hz - 4, T.eter, { t, r: 5, dur: T.eterDur, k: 1 }));
    /* el clavo: CHOF en la campanilla */
    if (t >= T.clava && t < T.clava + 1) put_(Q.CAMPANILLA[1] - 20, () => balOnoSK('¡CHOF!', t, T.clava, T.xC + 20, Q.PUNTA + 20, Q.CAMPANILLA[1] - 20, { col: '#ffb0c0', k: 1.2 }));
    /* el estornudo: la arena y el aire que sale de lo hondo, hacia la cámara */
    if (t >= T.achis) put_(T.zC + 200, () => { balChorroSK(t, T.achis, { x0: -700, x1: 700, z0: T.zC + 200, z1: T.zC + 1500, y: -300 }, { n: 300, v: 900, ang: -PI / 2, abre: 3, life: 1.4, gr: 0, cm: 6, vz: -3000 }); });
  };
  const D = balMundoSK(t, 'barrigaSK', balBarrigaFbSK, { luz, traga: T.traga, contrae: T.contrae, estornudo: T.achis }, items, { tono: [200, 255, 214] });
  /* a oscuras: solo los ojos de Grímr (dos brasas ámbar) y una gota que brilla al caer */
  const osc = .97 * (1 - luz); if (osc > 0) { fadeTo('#000', osc); const p = toPx(PJ(xS + 24, -(y + (t < T.levanta ? 20 : 116)), zS - 4)), s = PS(zS) * U, on = .7 + .3 * Math.sin(t * 2.2);
    if (P.n === 'oscuro' || P.n === 'algas') { ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalCompositeOperation = 'lighter'; for (const dx of [-5, 5]) { const g = ctx.createRadialGradient(p[0] + dx * s, p[1], 0, p[0] + dx * s, p[1], 26 * s); g.addColorStop(0, `rgba(255,190,80,${on})`); g.addColorStop(.25, `rgba(255,150,40,${.5 * on})`); g.addColorStop(1, 'rgba(255,120,30,0)'); ctx.fillStyle = g; ctx.fillRect(p[0] + dx * s - 26 * s, p[1] - 26 * s, 52 * s, 52 * s); ctx.fillStyle = `rgba(255,236,170,${on})`; ctx.fillRect(p[0] + dx * s - 1.6 * s, p[1] - 1 * s, 3.2 * s, 2 * s); } ctx.restore(); T0(); } }
  /* la inhalación (AAA…) y el ESTORNUDO: un fogonazo de arena que lo llena todo */
  if (t >= T.aaa && t < T.achis) balOnoPantSK('AAA...', t, T.aaa, .5, .2, { dur: .7, k: 1.4, col: '#ffe0c0' });
  if (t >= T.achis) { balOnoPantSK('¡¡ACHÍS!!', t, T.achis, .5, .45, { dur: 1.2, k: 2.4, col: '#fff2d0', rot: -.12 }); fadeTo('rgb(246,222,176)', sm(balSegSK(t, T.achis + .35, S.END - .1))); }
  balGiraCuadroSK(balRolloSK(t));
  if (P.n === 'jugo' || P.n === 'eter' || P.n === 'empu' || P.n === 'entera') POS.ski = H * .2;
  balGrimrSK(); fadeTo('#000', 1 - balSegSK(t, S.A, S.A + .2)); }

/* ===================================================================== 8 · A MEDIAS (SKMED) =====================================================================
   Fuera, ya de día. El géiser del estornudo en GEISER y lo que suelta, cada cosa con su parábola (sale de lo alto de la columna y cae junto a
   la caravana): la bola entera (rebota), la bola rota (CRAC), la carreta, el cartel (se clava de pie) y SKI (de plancha, con Ganga en la
   mano). La Vieja se hunde y se va resoplando con la aleta muy digna. Luego, de pie, la cuenta de la Patrona y la lección cuatro. */
let BAL_MEDT_SK = null;
function balMedTSK() { if (BAL_MEDT_SK) return BAL_MEDT_SK; const S = SKMED, L = BAL_SK.LL, [gx, gz] = L.GEISER, T = {};
  T.geiser = S.geiser + .2; T.sx = 60; T.sz = 1000;
  /* lo que cae: [nombre, sale (t), cae (t), x, z (donde aterriza), alto de salida] */
  T.cae = { bola1: [S.bola1 - 1.4, S.bola1 + .25, 470, 1420], bola2: [S.bola2 - 1.4, S.bola2 + .3, 880, 1330], carreta: [S.carreta - 1.5, S.carreta + .35, 1320, 1720], cartel: [S.cartel - 1.4, S.cartel + .4, -300, 1420], ski: [S.ski - 1.8, S.ski + .5, T.sx, T.sz] };
  T.hunde = S.vieja_se_va + .1; T.resopla = [S.vieja_se_va + .3, S.vieja_se_va + 1.2]; T.levanta = S.levanta + .1; T.alza = S.ganado + .1;
  T.abaco = S.abaco + .3; T.da = S.diecisieteE - .4; T.toque = S.toque + .35; T.asiente = S.asiente + .15; T.vuelve = S.yaestaE + .2;
  T.tiembla = [[T.geiser, .9], [T.geiser, .6, 3.2], [T.cae.bola1[1], .5], [T.cae.bola2[1], .5], [T.cae.carreta[1], .45], [T.cae.cartel[1], .25], [T.cae.ski[1], .6], [T.hunde, .3, 3.5], [T.toque, .12]];
  T.golpes = [[T.cae.bola1[1], 'arena', 470, 20, 1420, 'PUMBA', .9], [T.cae.bola2[1], 'golpe', 880, 40, 1330, '¡CRAC!', 1], [T.cae.carreta[1], 'golpe', 1320, 40, 1720, '¡CATACRAC!', 1], [T.cae.cartel[1], 'arena', -300, 30, 1420, 'TOC', .5], [T.cae.ski[1], 'arena', T.sx, 20, T.sz, '¡PLAF!', .9], [T.toque, 'metal', T.sx + 60, 70, T.sz - 10, 'TIC', .3]];
  return (BAL_MEDT_SK = T); }
/* la parábola de lo que cae desde lo alto del géiser */
function balCaidaSK(t, F, x0, z0, alto) { const [ts, tc, x1, z1] = F;
  /* con K2: la misma partícula que su géiser (vieTiroSK: sube por el chorro .5 s y vuela hasta donde cae) */
  if (typeof vieTiroSK === 'function') { const R = vieTiroSK(t, { t0: ts, base: [x0, z0], alto, sube: .5, hasta: [x1, z1], vuelo: tc - ts - .5, vueltas: 2, rebota: true }); if (!R) return null;
    return { x: R.x, z: R.z, y: Math.max(0, R.y), u: R.fase === 'suelo' ? 1 : R.k * .999, giro: R.giro }; }
  const u = (t - ts) / (tc - ts); if (u < 0) return null; if (u >= 1) return { x: x1, z: z1, y: 0, u: 1, giro: 0 };
  return { x: lerp(x0, x1, u), z: lerp(z0, z1, u), y: Math.max(0, lerp(alto, 0, u) + alto * .55 * Math.sin(PI * u)), u, giro: u * 9 }; }
function sceneMediasSK(t) { T_TP = t; SHX = 0; SHY = 0; const S = SKMED, T = balMedTSK(), L = BAL_SK.LL, [gx, gz] = L.GEISER, sx = T.sx, sz = T.sz;
  const P = balPlanoSK(t, [[S.A, 'geiser'], [S.bola1 - .5, 'bola1'], [S.carreta - .45, 'carreta'], [S.cartel - .3, 'cartel'], [S.ski - .4, 'ski'], [S.vieja_se_va, 'vieja'], [S.levanta, 'levanta'], [S.ganado - .1, 'ganado'],
    [S.amedias - .12, 'amedias'], [S.amedias_q - .12, 'amedias_q'], [S.rota, 'rota'], [S.abaco, 'abaco'], [S.cincuenta - .12, 'cincuenta'], [S.veinte - .12, 'veinte'], [S.diecisiete - .12, 'diecisiete'], [S.toque - .1, 'toque'],
    [S.leccion4 - .12, 'leccion4'], [S.cual - .12, 'cual'], [S.yaesta - .12, 'yaesta']]);
  const altoG = 3600, xA = sx - 210, zA = sz + 40, xP = sx + 330, zP = sz + 60, xL = sx + 160, zL = sz - 90, xB = sx + 560, zB = sz + 240;
  /* SKI: cae de plancha, se levanta con Ganga más torcida que nunca, la alza; Aguijón le toca la mano */
  const cS = balCaidaSK(t, T.cae.ski, gx, gz, altoG); let an = 'reposo', t0 = 0, i, y = 0, dir = 1, expr, rot = 0, xS = sx, zS = sz;
  if (cS && cS.u < 1) { an = 'caida'; i = 1; xS = cS.x; zS = cS.z; y = cS.y; rot = cS.giro; expr = 'alarma'; }
  else if (t < T.levanta) { an = 'caida'; i = 3; expr = 'dolor'; }
  else if (t < T.levanta + .9) { an = 'levantarse'; t0 = T.levanta; }
  if (t >= T.alza && t < S.amedias) { an = 'alzar'; t0 = T.alza; expr = 'risa'; }
  if (t >= S.amedias && t < S.rota) expr = t >= S.amedias_q ? 'alarma' : 'risa';
  if (t >= S.veinte && t < S.veinteE) expr = 'sarcasmo';
  if (t >= S.diecisiete && t < S.toque) expr = 'triste';
  if (t >= T.toque && t < T.toque + .5) { an = 'guardia'; expr = 'alarma'; }
  if (t >= S.yaesta) expr = t < S.yaestaE ? 'sarcasmo' : 'risa';
  if (!cS) { xS = -9999; }
  const dob = 1;
  const C = {
    geiser: [[gx - 200, gz, .2, -1000, 220, -700, -40], [gx - 200, gz, .2, -2300, 40, -700, -40]],
    bola1: [[470, 1300, 1.1, -120, 90, 300, -120], [470, 1300, 1.15, -120, 90, 300, -120]],
    carreta: [[1050, 1600, .8, -140, 90, 200, -120], [1050, 1600, .84, -140, 90, 200, -120]],
    cartel: [[-475, 1420, 2.2, -150, 40, 1420 - 800, -120], [-475, 1420, 2.35, -150, 40, 1420 - 800, -120]],   /* a la izquierda del cartel: Aguijón y su bola quedan fuera de cuadro */
    ski: [[sx + 120, sz, 1.35, -90, 120, sz - 820, -150], [sx + 120, sz, 1.42, -90, 120, sz - 820, -150]],
    vieja: [[1100, 3700, .46, -330, 100, -1400, -140], [2100, 3700, .44, -330, 100, -1400, -140]],
    levanta: [[sx + 30, sz, 2.6, -80, 80, sz - 450, -60], [sx + 30, sz, 2.75, -80, 80, sz - 450, -60]],
    ganado: [[sx + 20, sz, 2.4, -110, 60, sz - 470, -40], [sx + 20, sz, 2.6, -110, 60, sz - 470, -40]],
    amedias: [[xA + 60, zA, 5.0, -70, 40, zA - 520, -80], [xA + 60, zA, 5.3, -70, 40, zA - 520, -80]],
    amedias_q: [[sx + 20, sz, 6.0, -116, -10, sz - 230, -112], [sx + 20, sz, 6.4, -116, -10, sz - 230, -112]],
    rota: [[sx + 300, 1250, .95, -80, 110, 1250 - 900, -110], [880, 1300, 1.3, -60, 110, 1300 - 700, -110]],
    abaco: [[xP + 20, zP, 4.2, -70, 40, zP - 300, -80], [xP + 20, zP, 4.4, -70, 40, zP - 300, -80]],
    cincuenta: [[xL, zL, 5.5, -40, 60, zL - 240, -50], [xL, zL, 5.8, -40, 60, zL - 240, -50]],
    veinte: [[sx + 20, sz, 6.0, -116, -10, sz - 230, -112], [sx + 20, sz, 6.2, -116, -10, sz - 230, -112]],
    diecisiete: [[(sx + xP) / 2, sz, 2.6, -80, 60, sz - 450, -100], [(sx + xP) / 2, sz, 2.75, -80, 60, sz - 450, -100]],
    toque: [[(sx + xA) / 2, sz, 2.9, -70, 70, sz - 400, -90], [(sx + xA) / 2, sz, 3.1, -70, 70, sz - 400, -90]],
    leccion4: [[xA + 60, zA, 4.8, -70, 40, zA - 520, -80], [xA + 60, zA, 5.1, -70, 40, zA - 520, -80]],
    cual: [[sx + 20, sz, 6.0, -116, -10, sz - 230, -112], [sx + 20, sz, 6.2, -116, -10, sz - 230, -112]],
    yaesta: [[(sx + xA) / 2 + 40, sz, 1.9, -80, 100, sz - 560, -110], [(sx + xA) / 2 + 40, sz, 1.75, -80, 100, sz - 560, -110]] };
  balCamSK(t, P, C); balEmpujeSK(t, [[T.geiser, .5], [T.cae.ski[1], .6]]); balTiembleSK(t, T.tiembla);
  const items = (put_, D) => { const luz = balLuzSK(D, sx, sz);
    if (xS > -9000) balSkiSK(put_, t, xS, zS, { anim: an, t0, i, y, dir, expr, rot, doblez: dob, mano: true, luz });
    /* EL GÉISER */
    balVieSK('estornudoSK', put_, t, gx, gz, { t0: T.geiser, alto: altoG, dur: 7.5, w: 240 });
    /* lo que cae: bola entera, bola rota, la carreta, el cartel */
    const b1 = balCaidaSK(t, T.cae.bola1, gx, gz, altoG); if (b1) { const rb = b1.u >= 1 ? Math.max(0, Math.sin(clamp((t - T.cae.bola1[1]) / .5) * PI)) * 60 * Math.exp(-(t - T.cae.bola1[1]) * 2) : 0; balBolaSK(put_, t, b1.x, b1.z, { r: 80, y: b1.y + rb, giro: b1.giro }); }
    const b2 = balCaidaSK(t, T.cae.bola2, gx, gz, altoG); if (b2) { if (b2.u < 1) balBolaSK(put_, t, b2.x, b2.z, { r: 80, y: b2.y, giro: b2.giro }); else balBolaSK(put_, t, b2.x, b2.z, { r: 80, rota: sm(balSegSK(t, T.cae.bola2[1], T.cae.bola2[1] + .4)) }); }
    const ca = balCaidaSK(t, T.cae.carreta, gx, gz, altoG); if (ca) put_(ca.z, () => balCarretaSK(ca.x, ca.y, ca.z, { giro: ca.u < 1 ? ca.giro : -.18 + .05 * Math.exp(-(t - T.cae.carreta[1]) * 4) * Math.sin((t - T.cae.carreta[1]) * 20), k: 1.7 }));
    const ct = balCaidaSK(t, T.cae.cartel, gx, gz, altoG); if (ct) put_(ct.z, () => balCartelSK(ct.x, ct.y, ct.z, { giro: ct.u < 1 ? ct.giro * .6 : .06 * Math.exp(-(t - T.cae.cartel[1]) * 3) * Math.sin((t - T.cae.cartel[1]) * 16), hunde: 40 }));
    /* las bolas que no se tragó, y los escarabajos que vuelven (de puntillas) a por ellas */
    for (const k of [2, 3]) { if (k === 3 && P.n === 'cartel') continue;   /* en el inserto del cartel, la bola del borde quedaba cortada */
      const [bx, bz] = L.BOLAS[k]; balCargaSK(put_, t, bx + 260, bz + 120, { r: 80, var: k, dir: k === 3 ? -1 : 1, luz, mueve: false }); }
    for (const k of [0, 1]) { const vuelve = balSegSK(t, S.A + 6, S.levanta + 2), xe = (k ? 980 : 520) + (1 - vuelve) * 1400, ze = (k ? 1420 : 1330); balMonSK(put_, t, 'escarabajo', xe, ze, { anim: vuelve < 1 ? ['andar', 'rueda'] : 'reposo', var: k, dir: -1, pos: false, luz }); }
    /* la Patrona (ábaco), Aguijón, Pliego y Brusca */
    const hP = t >= S.siete && t < S.sieteE || t >= S.diecisiete && t < S.diecisieteE;
    balMonSK(put_, t, 'patrona', xP, zP, { anim: t < S.vieja_se_va ? ['grita', 'hablar', 'reposo'] : t >= T.da && t < T.da + 1.6 ? ['da', 'hablar'] : t >= T.abaco && t < S.diecisieteE ? (hP ? ['hablar', 'abaco'] : ['abaco', 'reposo']) : hP ? 'hablar' : 'reposo', t0: t >= T.da ? T.da : T.abaco, dir: -1, luz, ...(t >= T.abaco && t < S.diecisieteE ? { lleva: 'abaco', cuentas: Math.min(5, Math.floor((t - T.abaco) * 1.4)) } : {}) });
    if (t >= T.abaco && !balKSK('patrona')) put_(zP - 30, () => balAbacoSK(xP - 40, 60, zP - 30, { cuenta: Math.floor((t - T.abaco) * 3) % 21, k: 1 }));
    const hA = t >= S.amedias && t < S.amediasE || t >= S.leccion4 && t < S.leccion4E || t >= S.yaesta && t < S.yaestaE;
    const anA = t >= T.toque - .2 && t < T.toque + .6 ? ['toque', 'reposo'] : t >= T.asiente && t < T.asiente + .9 ? ['asiente', 'reposo'] : hA ? ['hablar', 'reposo'] : t >= T.vuelve ? ['andar', 'reposo'] : 'reposo';
    const xAg = t >= T.vuelve ? xA - (t - T.vuelve) * 60 : xA;
    balMonSK(put_, t, 'aguijon', xAg, zA, { anim: anA, t0: t >= T.vuelve ? T.vuelve : t >= T.asiente ? T.asiente : T.toque - .2, dir: t >= T.vuelve ? -1 : 1, luz });
    const hL = t >= S.cincuenta && t < S.cincuentaE; balMonSK(put_, t, 'pliego', xL, zL, { anim: hL ? ['hablar', 'reposo'] : 'reposo', dir: -1, expr: hL ? 'triste' : t >= S.rota ? 'neutro' : 'sorpresa', luz });
    balMonSK(put_, t, 'brusca', xB, zB, { anim: 'masticar', dir: 1, luz });
    /* LA VIEJA SE VA: el lomo se hunde, resopla dos veces y la aleta, muy digna, se aleja al fondo */
    if (balFnSK('hundeSK') && t >= T.hunde - .3 && t < S.levanta + 4) { const R = balVieSK('hundeSK', put_, t, gx + 200, gz + 300, { t0: T.hunde, dur: 4.6, dir: 1, lejos: 1800, k: 1.3 }) || {}; T.resopla.forEach(r => balResoplaSK(put_, t, r, (R.x ?? gx + 200) - 300, 560, gz + 280)); }
    else if (t >= T.hunde - .3 && t < S.levanta + 3) { const u = balSegSK(t, T.hunde, T.hunde + 1.6); balVieSK('lomoSK', put_, t, gx + 200, gz + 300, { L: 2800, h: 600 * (1 - sm(u)), desliza: u * 200 });
      T.resopla.forEach(r => balResoplaSK(put_, t, r, gx + 500, 600 * (1 - sm(balSegSK(r, T.hunde, T.hunde + 1.6))) + 20, gz + 290));
      const ua = balSegSK(t, T.hunde + 1.2, S.levanta + 3); if (ua > 0) balVieSK('aletaSK', put_, t, gx + 300 + ua * 3200, gz + 600 + ua * 2600, { h: 420 * sm(balSegSK(t, T.hunde + 1.2, T.hunde + 1.8)), dir: 1, vel: .6 }); }
    /* los golpes de lo que cae, y el toque de Aguijón */
    for (const G of T.golpes) if (t >= G[0] && t < G[0] + 1) put_(G[4] - 20, () => balGolpeSK(t, G));
    for (const [k, F] of Object.entries(T.cae)) if (t >= F[1] && t < F[1] + 4) put_(F[3] - 10, () => balNubeSK(t, F[1], F[2], F[3] - 10, { r: k === 'ski' ? 160 : 220, n: 7, vida: 3.5, a: .6 }));
    /* el agua de la bola rota, que la arena se bebe */
    if (t >= T.cae.bola2[1]) put_(1330 + 60, () => { const k = clamp(1 - (t - T.cae.bola2[1]) / 14), c = PJ(880, 0, 1330), s = PS(1330); if (k <= 0) return; ctx.fillStyle = `rgba(150,96,70,${.5 * k})`; ctx.beginPath(); ctx.ellipse(c[0], c[1], 220 * s * (1.2 - k * .2), 40 * s, 0, 0, TAU); ctx.fill(); });
  };
  /* las sombras del sol sobre la arena (las pone el decorado, siguiendo su relieve) de todo lo que está posado */
  const posado = (k, alto, ancho) => t >= T.cae[k][1] ? [[T.cae[k][2], T.cae[k][3], alto, ancho]] : [];
  const actores = [[xP, zP, 110, 80], [t >= T.vuelve ? xA - (t - T.vuelve) * 60 : xA, zA, 80, 120], [xL, zL, 60, 60], [xB, zB, 110, 120], ...[2, 3].map(k => [L.BOLAS[k][0] + 260, L.BOLAS[k][1] + 120, 160, 150]),
    ...posado('bola1', 160, 150), ...posado('bola2', 70, 200), ...posado('carreta', 120, 260), ...posado('cartel', 150, 40), ...posado('ski', t >= T.levanta + .5 ? 140 : 30, t >= T.levanta + .5 ? 50 : 130)];
  balDunasSK(t, { hora: 'dia', llanura: true, actores }, items);
  balVientoSK(t, { n: 46, a: .3 });
  /* los bocadillos de los que no están en plano */
  if (P.n === 'cincuenta') { POS.ski = H * .2; } if (P.n === 'vieja' || P.n === 'geiser') POS.ski = H * .2;
  if (P.n === 'rota') POS.patrona = POS.patrona ?? H * .25;
  balGrimrSK(); fadeTo('rgb(246,222,176)', 1 - balSegSK(t, S.A, S.A + .5)); }

/* ===================================================================== 9 · LO QUE QUEDA (SKQUE) =====================================================================
   Atardecer en el oasis. SKI endereza a Ganga a golpes sobre la piedra (tic… tic…), con mucho cuidado; mira la empuñadura de la espada vieja
   y la clava en la arena como una cruz pequeña, a contraluz del sol en el agua. Pliego, Brusca. «Pero es mía.» Ganga se dobla sola; suspiro;
   vuelta a enderezarla. */
let BAL_QUET_SK = null;
function balQueTSK() { if (BAL_QUET_SK) return BAL_QUET_SK; const S = SKQUE, T = {};
  /* los golpes en la piedra: el cuadro 3 de enderezar (la chispa) cada 1,8 s */
  T.end0 = S.oasis + .9; T.end1 = S.cruz - .2; T.end2 = S.suspira + .9; T.periodo = 6 * .3; T.chispa = 3 * .3;
  T.golpes = []; for (let a = T.end0; a + T.chispa < T.end1; a += T.periodo) T.golpes.push(a + T.chispa); for (let a = T.end2; a + T.chispa < S.END; a += T.periodo) T.golpes.push(a + T.chispa);
  T.coge = S.cruz + .3; T.mira = S.cruz + .8; T.clava = S.cruz + 2.3; T.dobla = S.dobla + .35; T.suspira = S.suspira + .1;
  T.doblez = t => t < T.end0 ? .5 : t < T.end1 ? lerp(.5, .1, sm(balSegSK(t, T.end0, T.end1))) : t < T.dobla ? .1 : t < T.end2 ? lerp(.1, .34, sm(balSegSK(t, T.dobla, T.dobla + .6))) : lerp(.34, .12, sm(balSegSK(t, T.end2, S.END)));
  return (BAL_QUET_SK = T); }
function sceneQuedaSK(t) { T_TP = t; SHX = 0; SHY = 0; const S = SKQUE, T = balQueTSK(), Q = BAL_SK.OA, [px, pz] = Q.PIEDRA, [sx, sz] = Q.SKI, [cx, cz] = Q.CRUZ, [lx, lz] = Q.PLIEGO, [bx, bz] = Q.BRUSCA;
  const P = balPlanoSK(t, [[S.A, 'oasis'], [S.endereza - .15, 'endereza'], [S.cruz, 'mira'], [T.clava - .5, 'cruz'], [S.vender - .12, 'vender'], [S.no - .1, 'no'], [S.peor - .12, 'peor'], [S.mia - .12, 'mia'], [S.dobla, 'dobla'], [S.suspira, 'suspira']]);
  const C = {
    oasis: [[sx + 620, sz + 460, .4, -170, 162, sz - 2200, -150], [sx + 500, sz + 420, .52, -170, 162, sz - 2200, -150]],   /* el general, con SKI y los suyos dentro de cuadro (por encima de la banda) */
    endereza: [[sx + 80, sz, 2.5, -70, 110, sz - 480, -80], [sx + 70, sz, 2.7, -70, 110, sz - 480, -80]],
    mira: [[sx + 40, sz, 5.4, -100, 10, sz - 250, -100], [sx + 40, sz, 5.8, -100, 10, sz - 250, -100]],
    cruz: [[cx + 34, cz, 6.2, -24, 120, cz - 260, -16], [cx + 26, cz, 6.9, -24, 120, cz - 260, -16]],   /* menos encima: la piedra ya no llena medio cuadro de píxeles gordos */
    vender: [[(sx + lx) / 2, sz, 2.4, -70, 90, sz - 500, -90], [(sx + lx) / 2, sz, 2.5, -70, 90, sz - 500, -90]],
    no: [[sx + 20, sz, 6.0, -112, -10, sz - 230, -108], [sx + 20, sz, 6.1, -112, -10, sz - 230, -108]],
    peor: [[lx, lz, 5.0, -50, 40, lz - 240, -60], [lx, lz, 5.2, -50, 40, lz - 240, -60]],
    mia: [[sx + 30, sz, 4.4, -96, 30, sz - 300, -100], [sx + 30, sz, 5.2, -96, 30, sz - 300, -100]],
    dobla: [[sx + 120, sz, 3.8, -50, 60, sz - 320, -60], [sx + 120, sz, 3.9, -50, 60, sz - 320, -60]],
    suspira: [[(sx + lx) / 2 + 60, sz, 2.0, -80, 140, sz - 560, -80], [200, 1900, .42, -120, 190, -1300, -100]] };
  balCamSK(t, P, C); balTiembleSK(t, [[T.dobla, .06]]);
  /* SKI: endereza (en bucle) · coge la empuñadura y la mira · la clava · habla · Ganga se dobla sola · suspira · vuelta a enderezar */
  let an = 'enderezar', t0 = T.end0, loop = true, expr, i;
  if (t < T.end0) { an = 'reposo'; expr = 'triste'; }
  if (t >= T.end1 && t < T.end2) { an = 'reposo'; loop = false; t0 = T.end1; expr = 'neutro'; }
  if (t >= T.coge && t < T.clava + .3) { an = 'guardia'; expr = t < T.clava - .4 ? 'triste' : 'neutro'; }
  if (t >= S.no && t < S.noE) expr = 'neutro'; if (t >= S.mia && t < S.miaE) expr = 'risa';
  if (t >= T.dobla && t < T.suspira) expr = t < T.dobla + .5 ? 'alarma' : 'sarcasmo';
  if (t >= T.suspira && t < T.end2) expr = 'triste';
  if (t >= T.end2) { an = 'enderezar'; t0 = T.end2; loop = true; }
  const dob = T.doblez(t), sol = [255, 170, 96], borde = balBordeSK(1, 'der', [255, 196, 120]);
  /* Ganga tiembla al doblarse sola (boing) */
  const boing = t >= T.dobla && t < T.dobla + .8 ? Math.sin((t - T.dobla) * 40) * Math.exp(-(t - T.dobla) * 5) * .06 : 0;
  const items = (put_, D) => { const luz = balLuzSK(D, sx, sz);
    balSkiSK(put_, t, sx, sz, { anim: an, t0, loop, i, expr, doblez: clamp(dob + boing), mano: true, luz, borde, dir: 1 });
    /* la empuñadura de la espada vieja: en la arena junto a la piedra; en su mano al mirarla; luego clavada (la cruz pequeña) */
    if (t < T.coge) balEmpunaduraSK(put_, t, sx + 70, 4, sz - 60, { ang: PI / 2, k: 1.1 });
    else if (t < T.clava) { const u = sm(balSegSK(t, T.clava - .5, T.clava)); balEmpunaduraSK(put_, t, lerp(sx + 30, cx, u), lerp(70, 18, u), lerp(sz - 20, cz, u), { ang: lerp(-.3, .12, u), k: 1.1 }); }
    else balEmpunaduraSK(put_, t, cx, 0, cz, { ang: .12, k: 1.15 });
    if (t >= T.clava && t < T.clava + 1) put_(cz - 2, () => balGolpeSK(t, [T.clava, 'arena', cx, 4, cz, '', .25]));
    /* las chispas de los golpes en la piedra */
    for (const g of T.golpes) if (t >= g && t < g + .5) put_(sz - 30, () => balGolpeSK(t, [g, 'metal', sx + 110, 34, sz - 20, '', .22]));
    const hL = t >= S.vender && t < S.venderE || t >= S.peor && t < S.peorE;
    balMonSK(put_, t, 'pliego', lx, lz, { anim: hL ? ['hablar', 'reposo'] : 'reposo', dir: -1, expr: hL ? 'neutro' : undefined, luz, borde });
    balMonSK(put_, t, 'brusca', bx, bz, { anim: 'masticar', dir: 1, luz, borde }); };
  const fb = (put_, tt, o) => balOasisFbSK(put_, tt, o);
  const corto = ['mira', 'no', 'mia', 'peor', 'dobla'].includes(P.n);   /* en los primeros planos, menos rayos encima de la cara */
  balMundoSK(t, 'oasisSK', fb, { hora: 'tarde', sol: { az: 10, el: 4 }, rayos: corto ? .3 : .8, actores: [[sx, sz, 120, 50], [lx, lz, 60, 60], [bx, bz, 110, 120]] }, items, { tono: [255, 226, 200] });
  /* la cruz pequeña a contraluz: un halo del sol detrás de la empuñadura clavada */
  if (P.n === 'cruz') { const p = toPx(PJ(cx, -20, cz)); ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalCompositeOperation = 'screen'; const g = ctx.createRadialGradient(p[0], p[1], 0, p[0], p[1], H * .5); g.addColorStop(0, 'rgba(255,190,120,.35)'); g.addColorStop(1, 'rgba(255,190,120,0)'); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H); ctx.restore(); T0(); }
  if (P.n === 'peor') POS.ski = H * .2; if (P.n === 'no' || P.n === 'mia') POS.pliego = H * .2;
  balBandasSK(1); balGrimrSK(); fadeTo('rgb(250,236,206)', 1 - balSegSK(t, S.A, S.A + .4)); }

/* ===================================================================== 10 · EL SIGUIENTE SALTO (SKSAL) =====================================================================
   La arena del oasis brilla en verde; ¡CLAC! Pliego se cierra; Brusca deja de masticar. «Grímr...» «Peligro.» «...playa». Caen (el túnel de
   mundos). Un segundo en el almacén: la balda de los frascos, el nuevo, «Mano dcha.», con su éter vivo; la cámara sigue y pasa sin pararse por
   la cajita «Índice dcho.». Siguen cayendo: el capítulo 4, la ciudad hundida (farolas, peces con corbata haciendo cola en una ventanilla). */
function balSalTSK() { const S = SKSAL; return { brilla: S.brilla + .1, clac: S.cierra + .12, para: S.cierra + .35, cae: S.cae, tunel: S.cae + .1, almacen: S.almacen, caja: S.caja, cae2: S.cae2, ciudad: S.ciudad }; }
/* la balda del almacén (se pinta una vez): los frascos de SKI y el nuevo, «Mano dcha.»; detrás, otra balda con la cajita «Índice dcho.» */
function balBaldaPintaSK() { if (BAL_X_SK.balda) return BAL_X_SK.balda; const w = 2120, h = 460, c = mk(w, h), g = c.getContext('2d');
  /* la balda de delante */
  g.fillStyle = 'rgb(84,58,38)'; g.fillRect(0, 380, w, 28); g.fillStyle = 'rgb(122,88,58)'; g.fillRect(0, 380, w, 5); g.fillStyle = 'rgba(0,0,0,.45)'; g.fillRect(0, 408, w, 34);
  const etiqueta = (cx, ly, lw, fsz, txt, nuevo) => { const lh = fsz * 2.1; g.fillStyle = nuevo ? 'rgb(248,242,224)' : 'rgb(222,208,176)'; g.fillRect(cx - lw / 2, ly, lw, lh); g.strokeStyle = 'rgba(120,96,70,.6)'; g.lineWidth = 2; g.strokeRect(cx - lw / 2, ly, lw, lh);
    g.fillStyle = nuevo ? 'rgb(30,22,40)' : 'rgb(56,42,34)'; g.font = `700 ${fsz}px "Caveat", cursive`; g.textAlign = 'center'; g.textBaseline = 'middle'; const L = txt.split('\n'); L.forEach((s, i) => g.fillText(s, cx, ly + lh * (L.length === 1 ? .5 : .3 + i * .42))); };
  const frasco = (x, fw, fh, liq, txt, fsz, nuevo) => { const y = 380 - fh;
    g.fillStyle = 'rgba(20,14,10,.35)'; g.fillRect(x + 6, 376, fw, 8); g.fillStyle = `rgba(${liq},.55)`; g.fillRect(x, y + fh * .18, fw, fh * .82);
    g.fillStyle = 'rgba(255,255,255,.22)'; g.fillRect(x + fw * .12, y + fh * .2, fw * .08, fh * .7); g.strokeStyle = 'rgba(230,240,240,.5)'; g.lineWidth = 3; g.strokeRect(x, y + fh * .12, fw, fh * .88);
    g.fillStyle = 'rgb(96,70,48)'; g.fillRect(x - 4, y, fw + 8, fh * .13); g.fillStyle = 'rgb(130,100,70)'; g.fillRect(x - 4, y, fw + 8, 4);
    if (txt) etiqueta(x + fw / 2, y + fh * .45, fw * .86, fsz, txt, nuevo); };
  frasco(20, 110, 160, '150,170,120', 'Clavícula', 24);
  frasco(150, 210, 280, '186,160,110', 'Pierna izq.\n(parcial)', 40);
  frasco(380, 170, 230, '96,70,130', 'Hombro izq.', 34);
  /* EL NUEVO (el líquido vivo lo pone el inserto) */
  frasco(580, 230, 290, '70,40,110', 'Mano dcha.', 50, true);
  frasco(840, 110, 150, '170,150,110', 'Oreja dcha.', 22); frasco(970, 130, 210, '140,160,150', 'Riñón\n(otro)', 26);
  frasco(1400, 150, 170, '160,140,120', 'Muela\n(dos)', 26); frasco(1580, 120, 230, '150,120,150', 'Costilla 4', 24); frasco(1730, 200, 190, '170,170,130', 'Rodilla izq.', 30);
  /* LA CAJITA (en la balda, al fondo a la derecha: pequeña, de cartón, con su etiqueta; no se la mira) */
  const bx = 1250, by = 380 - 150; g.fillStyle = 'rgba(20,14,10,.35)'; g.fillRect(bx - 112, 376, 236, 8); g.fillStyle = 'rgb(176,136,92)'; g.fillRect(bx - 115, by, 230, 150); g.fillStyle = 'rgb(206,166,116)'; g.fillRect(bx - 115, by, 230, 18); g.fillStyle = 'rgb(140,104,70)'; g.fillRect(bx + 89, by, 26, 150); g.fillStyle = 'rgba(90,64,40,.5)'; g.fillRect(bx - 115, by + 17, 204, 3); g.fillStyle = 'rgb(226,206,160)'; g.fillRect(bx - 30, by, 34, 18);
  g.strokeStyle = 'rgba(70,50,34,.7)'; g.lineWidth = 2; g.strokeRect(bx - 115, by, 230, 150); etiqueta(bx - 13, by + 48, 184, 38, 'Índice dcho.', true);
  frasco(1960, 130, 190, '150,150,120', 'Tobillo izq.', 24);
  return (BAL_X_SK.balda = c); }
function balInsertoAlmacenSK(t, S, T) { const F = balBaldaPintaSK(), u = balSegSK(t, T.almacen, T.cae2); fill('rgb(14,10,8)');
  ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0);
  /* la penumbra cálida de baldas, desenfocada a mano (que sube: estamos cayendo) */
  for (let i = 0; i < 30; i++) { const x = hsh(i, 1) * W, y = ((hsh(i, 2) * H * 1.4 - u * H * .8) % (H * 1.4) + H * 1.4) % (H * 1.4) - H * .2, r = H * (.03 + hsh(i, 3) * .07); const g = ctx.createRadialGradient(x, y, 0, x, y, r); g.addColorStop(0, `rgba(255,${190 + hsh(i, 4) * 40 | 0},120,${.12 + .1 * hsh(i, 5)})`); g.addColorStop(1, 'rgba(255,200,120,0)'); ctx.fillStyle = g; ctx.fillRect(x - r, y - r, 2 * r, 2 * r); }
  /* la balda pasa: se detiene casi en el frasco nuevo (lento) y luego sigue y pasa la cajita sin pararse; y todo sube despacio (caemos) */
  const fw = W * 1.9 * F.width / 1800, fh = fw * F.height / F.width, xN = 695 / F.width, xC = 1250 / F.width;
  /* la cajita pasa por el centro hacia u ≈ .74 (la marca caja + .25 s), sin frenar */
  const v = u < .8 ? lerp(.62, .5, sm(clamp(u / .55))) : lerp(.5, .1, sm((u - .8) / .2));
  const xf = u < .5 ? lerp(xN - .12, xN + .02, sm(u / .5)) : xN + .02 + (u - .5) * (xC - xN - .02) / .24 * (1 + .3 * Math.max(0, u - .74));
  const fx = W * .5 - fw * xf, fy = H * v - fh * .8;
  ctx.imageSmoothingEnabled = true; ctx.drawImage(F, fx, fy, fw, fh);
  /* el éter del frasco nuevo: remolinos y chispas violetas (función de t) */
  const jx0 = fx + fw * 580 / F.width, jy0 = fy + fh * (380 - 290 * .82) / 460, jw = fw * 230 / F.width, jh = fh * 290 * .82 / 460;
  ctx.save(); ctx.beginPath(); ctx.rect(jx0, jy0, jw, jh); ctx.clip(); ctx.globalCompositeOperation = 'screen';
  for (let i = 0; i < 7; i++) { const cx = jx0 + jw * (.5 + .3 * Math.sin(t * .9 + i * 1.7)), cy = jy0 + jh * (.55 + .3 * Math.cos(t * .7 + i * 2.3)), r = jw * (.25 + .1 * Math.sin(t * 1.3 + i)), g = ctx.createRadialGradient(cx, cy, 0, cx, cy, r);
    g.addColorStop(0, `rgba(${170 + 40 * Math.sin(i)},120,255,.38)`); g.addColorStop(1, 'rgba(120,60,200,0)'); ctx.fillStyle = g; ctx.fillRect(cx - r, cy - r, 2 * r, 2 * r); }
  const px = Math.max(2, Math.round(H / 260)); for (let i = 0; i < 26; i++) { const vv = (t * (.15 + hsh(i, 2) * .25) + hsh(i, 3)) % 1, x = jx0 + jw * (hsh(i, 4) + .08 * Math.sin(t * 2 + i)), y = jy0 + jh * (1 - vv); ctx.fillStyle = `rgba(230,210,255,${.8 * Math.sin(vv * PI)})`; ctx.fillRect(Math.round(x), Math.round(y), px, px); }
  ctx.restore();
  /* la luz violeta del frasco nuevo sobre la balda */
  ctx.globalCompositeOperation = 'screen'; const lg = ctx.createRadialGradient(jx0 + jw / 2, jy0 + jh * .4, 0, jx0 + jw / 2, jy0 + jh * .4, jw * 1.6); lg.addColorStop(0, 'rgba(210,170,255,.3)'); lg.addColorStop(1, 'rgba(210,170,255,0)'); ctx.fillStyle = lg; ctx.fillRect(0, 0, W, H);
  ctx.globalCompositeOperation = 'source-over';
  /* SKI, Pliego y Brusca cruzan cayendo por delante, desenfocados (rayas) al principio */
  const a = t - T.almacen; if (a < .5) { const k = 1 - a / .5; ctx.fillStyle = `rgba(20,14,20,${.85 * k})`; for (const [x0, w0] of [[.3, .12], [.55, .08], [.72, .1]]) ctx.fillRect(W * x0 + Math.sin(x0 * 9) * W * .02, H * (1.2 - a * 4) - H * .7, W * w0, H * .7); }
  ctx.restore(); T0();
  postFx(t, { tone: [255, 236, 230], vig: .8 }); POS.ski = H * .2; POS.grimr = H * .2; POS.pliego = H * .2; }
/* el túnel de mundos y SKI cayendo en él, con Pliego y Brusca dando vueltas detrás */
function balTunelSK(t, t0, o = {}) { if (typeof tunelMundosSK === 'function') tunelMundosSK(t, t0, o); else { fill('rgb(250,248,240)'); }
  const a = t - t0, cell = Math.max(2, Math.round(H / 720 * lerp(3, 7, clamp(a / 1.4)))), ca = SKI.ANIM.tres4.caida;
  if (typeof elencoCanvas === 'function' && typeof ELENCO !== 'undefined' && ELENCO.ski) {
    for (const [k, id] of [[0, 'pliego'], [1, 'brusca']]) { if (!ELENCO[id]) continue; const ang = a * (2.4 + k) + k * 2, px = W * (.5 + .24 * Math.cos(ang)), py = H * (.5 + .2 * Math.sin(ang)), cl = Math.max(2, cell - 1);
      try { const cv = elencoCanvas(id, { anim: id === 'pliego' ? 'cerrado' : 'reposo', i: 0 }); pxBlit(cv, px, py + cv.height * cl * .5, cl, { rot: -a * 1.6 + k }); } catch (e) { } }
    const cv = elencoCanvas('ski', { vista: 'tres4', anim: 'caida', i: Math.floor(a * 6) % 2 ? 0 : Math.min(2, ca.length - 1), expr: 'alarma', parches: 'pecho,brazo', hombro: 1, manoD: 1, espada: 'ganga', doblez: .1 });
    pxBlit(cv, W * .5 + Math.sin(a * 2) * W * .05, H * .55 + cv.height * cell * .5, cell, { rot: a * 2.2 }); }
  POS.ski = H * .25; }
function sceneSaltoSK(t) { T_TP = t; SHX = 0; SHY = 0; const S = SKSAL, T = balSalTSK(), Q = BAL_SK.OA, [sx, sz] = Q.SKI, [lx, lz] = Q.PLIEGO, [bx, bz] = Q.BRUSCA;
  const P = balPlanoSK(t, [[S.A, 'brilla'], [S.cierra - .08, 'cierra'], [S.grimr - .12, 'grimr'], [S.peligro - .1, 'peligro'], [S.playa - .12, 'playa'], [S.cae, 'tunel'], [S.almacen, 'almacen'], [S.cae2, 'tunel2'], [S.ciudad, 'ciudad']]);
  if (P.n === 'almacen') { balInsertoAlmacenSK(t, S, T); return; }
  if (P.n === 'tunel' || P.n === 'tunel2') { balTunelSK(t, P.n === 'tunel' ? T.tunel : T.cae2); if (P.n === 'tunel2') fadeTo('rgb(120,90,200)', .5 * Math.sin(PI * balSegSK(t, S.cae2, S.ciudad))); balGrimrSK(); fadeTo('#fff', 1 - balSegSK(t, P.a, P.a + .25)); return; }
  if (P.n === 'ciudad') { const u = balSegSK(t, S.ciudad, S.END), f = balFnSK('ciudadHundidaSK');
    if (f) { const E = typeof DUN_ENC_SK !== 'undefined' && DUN_ENC_SK.ciudad, A = E && E.cae ? E.cae : [0, 3000, .32, -200, 160, -1400, -1500], B = E && E.general ? E.general : [0, 3000, .42, -300, 60, -900, -260];
      const V = E && E.ventanilla ? E.ventanilla : B; camSet(u < .45 ? balMezSK(cEnc(...A), cEnc(...B), sm(u / .45)) : balMezSK(cEnc(...B), cEnc(...V), sm(clamp((u - .45) / .45)))); fill('#04101c'); const D = f(put, t, {}) || {}; flush(); if (D.fin) D.fin(); else postFx(t, { tone: [200, 230, 255], vig: .8 }); }
    else { balCiudadFbSK(t, u); postFx(t, { tone: [200, 230, 255], vig: .8 }); }
    POS.ski = H * .2; balGrimrSK(); fadeTo('rgb(200,240,255)', 1 - balSegSK(t, S.ciudad, S.ciudad + .5)); fadeTo('#000', balSegSK(t, S.END - .5, S.END)); return; }
  const C = {
    brilla: [[sx + 100, sz, .9, -100, 180, sz - 1100, -120], [sx + 100, sz, 1.05, -100, 180, sz - 1100, -120]],
    cierra: [[(lx + bx) / 2 + 120, sz + 60, 2.0, -70, 140, sz - 560, -80], [(lx + bx) / 2 + 120, sz + 60, 2.05, -70, 140, sz - 560, -80]],
    grimr: [[sx + 20, sz, 6.0, -112, -10, sz - 230, -108], [sx + 20, sz, 6.3, -112, -10, sz - 230, -108]],
    peligro: [[sx + 20, sz, 7.0, -118, -40, sz - 200, -114], [sx + 20, sz, 7.6, -118, -40, sz - 200, -114]],
    playa: [[sx + 20, sz, 6.0, -112, -10, sz - 230, -108], [sx + 20, sz, 6.1, -112, -10, sz - 230, -108]] };
  balCamSK(t, P, C); balTiembleSK(t, [[T.clac, .12], [S.cae - .4, .5, .5]]);
  /* la luz: la de la tarde, como en la escena anterior (un velo verde encima del morado de SKI lo dejaba gris); el brillo de la arena le llega como un filo verde desde abajo */
  const items = (put_, D) => { const luz = balLuzSK(D, sx - 2400, sz), kb = sm(balSegSK(t, T.brilla, T.brilla + 1.2)), borde = [...balBordeSK(1, 'der', [255, 196, 120]), { col: [170, 255, 210], a: .38 * kb, lado: 'abajo', grosor: 1 }];
    const ex = t < S.grimr ? 'alarma' : t < S.playa ? 'alarma' : 'sarcasmo';
    balSkiSK(put_, t, sx, sz, { anim: t < S.cierra ? 'reposo' : 'guardia', expr: ex, doblez: .12, mano: true, luz, borde });
    balMonSK(put_, t, 'pliego', lx, lz, { anim: t < T.clac ? 'reposo' : t < T.clac + .4 ? ['cerrar', 'cerrado'] : 'cerrado', t0: T.clac, dir: -1, luz, borde });
    balMonSK(put_, t, 'brusca', bx, bz, { anim: t < T.para ? 'masticar' : ['mirar', 'reposo'], t0: T.para, dir: 1, luz, borde });
    if (t >= T.clac && t < T.clac + 1) put_(lz - 30, () => balOnoSK('¡CLAC!', t, T.clac, lx, 120, lz - 30, { dur: .9 }));
    /* la arena que tiembla y se hunde un poco al final */
    if (t > S.cae - .6) for (let i = 0; i < 20; i++) { const a = t - (S.cae - .6), r = q => hsh(i, q + 71), p = [sx - 300 + r(1) * 700, 0, sz - 200 + r(2) * 500]; put_(p[2], () => { const q = PJ(p[0], -a * 60 * r(3), p[2]), s = PS(p[2]); ctx.fillStyle = 'rgba(170,255,200,.8)'; ctx.fillRect(q[0], q[1], 3 * s, 3 * s); }); } };
  const fb = (put_, tt, o) => balOasisFbSK(put_, tt, o);
  const cortoS = P.n === 'grimr' || P.n === 'peligro' || P.n === 'playa', b0 = Q.BRILLA || [sx + 80, sz + 20], bE = cortoS ? [b0[0] + 900, b0[1]] : b0;   /* en los primeros planos el foco del brillo queda fuera de cuadro: que no le lave la cara */
  balMundoSK(t, 'oasisSK', fb, { hora: 'tarde', rayos: cortoS ? .3 : .8, brilla: T.brilla, brillaEn: bE, brillaX: bE[0], brillaZ: bE[1], brilla2: balSegSK(t, S.peligro, S.cae) }, items, { tono: [236, 255, 236] });
  if (P.n === 'cierra') POS.ski = H * .2;
  balBandasSK(1); balGrimrSK(); fadeTo('#fff', balSegSK(t, S.cae - .25, S.cae)); }

/* ===================================================================== 11 · SE ANOTA (SKFIN) =====================================================================
   la losa tallada (sus runas ámbar se encienden alrededor) · ÉTER: 7 % (la talla se llena de luz) · Se anota. · los créditos (Las desventuras de
   SKI · 3 · La espada barata · Almagre Studios). Portada de la del capítulo 2, con ayudas bal… */
function balRunaSK(sd) { const L = [[[.5, 0], [.5, 1.6]]], r = hsh(sd, 1);
  if (r < .25) L.push([[.5, .2], [1, .6]], [[.5, .7], [1, 1.1]]); else if (r < .5) L.push([[.5, .3], [0, .8]], [[.5, .3], [1, .8]]); else if (r < .75) L.push([[0, .2], [1, 1.2]], [[1, .2], [0, 1.2]]); else L.push([[.5, .1], [1, .5]], [[1, .5], [.5, .9]], [[.5, .9], [1, 1.5]]);
  return L; }
function balMascaraSK(cx, cy, cell, on, o = {}) { if (typeof SKI_MASCARA === 'undefined' || typeof SKI_PAL === 'undefined') return; const M = SKI_MASCARA, w = M[0].length, h = M.length, x0 = Math.round(cx - w * cell / 2), y0 = Math.round(cy - h * cell / 2), P = SKI_PAL;
  ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = o.a ?? 1;
  ctx.fillStyle = 'rgb(20,16,26)'; for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) if (M[y][x] !== '.') ctx.fillRect(x0 + x * cell - cell, y0 + y * cell - cell, cell * 3, cell * 3);
  for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) { const ch = M[y][x]; if (ch === '.') continue; let c = P[ch] || P.M; if ('RGO'.includes(ch)) c = mixc(ch === 'R' ? [40, 30, 40] : [14, 10, 18], P[ch], on); ctx.fillStyle = cssc(c); ctx.fillRect(x0 + x * cell, y0 + y * cell, cell, cell); }
  ctx.restore(); T0(); }
function balLosaPintaSK() { if (BAL_X_SK.losa) return BAL_X_SK.losa; const w = 320, h = 180;
  const c = balPixSK(w, h, (x, y) => { const n = FBM(x * .04, y * .06, 4), m = FBM(x * .12 + 9, y * .12, 2), v = clamp(.45 + n * .5 + m * .15 - Math.pow(Math.abs(x - w / 2) / (w / 2), 4) * .3);
    const R = [[18, 20, 28], [30, 34, 46], [46, 52, 66], [66, 74, 90], [92, 100, 116]]; return R[Math.min(4, Math.floor(v * 5))]; });
  const g = c.getContext('2d'); g.strokeStyle = 'rgba(8,8,14,.8)'; g.lineWidth = 1; for (let i = 0; i < 9; i++) { let x = hsh(i, 11) * w, y = hsh(i, 12) * h; g.beginPath(); g.moveTo(x, y); for (let k = 0; k < 5; k++) { x += (hsh(i, k + 13) - .5) * 30; y += (hsh(i, k + 19) - .5) * 20; g.lineTo(x | 0, y | 0); } g.stroke(); }
  g.fillStyle = 'rgba(8,8,14,.7)'; g.fillRect(10, 10, w - 20, 2); g.fillRect(10, h - 12, w - 20, 2); g.fillRect(10, 10, 2, h - 20); g.fillRect(w - 12, 10, 2, h - 20);
  g.fillStyle = 'rgba(140,150,170,.35)'; g.fillRect(10, 12, w - 20, 1); g.fillRect(12, 10, 1, h - 20);
  return (BAL_X_SK.losa = c); }
function balTalladoSK(txt, cx, cy, size, k, a = 1, pul = 1) { ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = a; ctx.font = `700 ${size}px "Cinzel", serif`; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.fillStyle = 'rgba(150,160,180,.35)'; ctx.fillText(txt, cx, cy + size * .05); ctx.fillStyle = 'rgb(10,10,16)'; ctx.fillText(txt, cx, cy);
  if (k > 0) { const w = ctx.measureText(txt).width, x0 = cx - w / 2; ctx.save(); ctx.beginPath(); ctx.rect(x0 - 4, cy - size, (w + 8) * k, size * 2); ctx.clip();
    ctx.shadowColor = `rgba(255,150,50,${.9 * pul})`; ctx.shadowBlur = size * .4; ctx.fillStyle = 'rgb(255,186,84)'; ctx.fillText(txt, cx, cy); ctx.shadowBlur = 0; ctx.fillStyle = 'rgba(255,240,200,.6)'; ctx.fillText(txt, cx, cy - size * .03); ctx.restore(); }
  ctx.restore(); T0(); }
function sceneFinSK(t) { T_TP = t; SHX = 0; SHY = 0; const S = SKFIN, L = balLosaPintaSK(); fill('#000');
  const cred = balSegSK(t, S.creditos - .2, S.creditos + .8);
  if (cred < 1) { ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.imageSmoothingEnabled = false; const z = lerp(1.04, 1, sm(balSegSK(t, S.A, S.creditos))); ctx.globalAlpha = 1 - cred; ctx.drawImage(L, W / 2 - W * z / 2, H / 2 - H * z / 2, W * z, H * z);
    const n = 22, u = balSegSK(t, S.piedra, S.eter7 + .3);
    for (let i = 0; i < n; i++) { const kk = clamp(u * n * 1.2 - i), side = i < n / 2, j = side ? i : i - n / 2, x = W * (.1 + .8 * (j + .5) / (n / 2)), y = side ? H * .1 : H * .9, R = balRunaSK(290 + i), s = H * .03;
      ctx.lineWidth = Math.max(2, H / 240); ctx.strokeStyle = kk > 0 ? `rgba(255,${160 + 70 * kk},70,${.3 + .7 * kk})` : 'rgba(6,6,12,.8)'; ctx.beginPath(); for (const [p, q] of R) { ctx.moveTo(x - s / 2 + p[0] * s, y - s * .8 + p[1] * s); ctx.lineTo(x - s / 2 + q[0] * s, y - s * .8 + q[1] * s); } ctx.stroke(); }
    ctx.restore(); T0();
    const pul = .85 + .15 * Math.sin(t * 3);
    balTalladoSK('ÉTER: 7 %', W / 2, H * .45, H * .13, sm(balSegSK(t, S.eter7, S.eter7 + 1.4)), 1 - cred, pul);
    balTalladoSK('Se anota.', W / 2, H * .64, H * .08, sm(balSegSK(t, S.seanota, S.seanota + .9)), 1 - cred, pul);
    lightsBegin(); T0(); LGF(0, -H * .08 / U, H * .9 / U, '255,160,60', .22 * sm(balSegSK(t, S.eter7, S.eter7 + 1.4)) * (1 - cred)); lightsComp(1); }
  if (cred > 0) { const a1 = sm(balSegSK(t, S.creditos + .3, S.creditos + 1.3)), a2 = sm(balSegSK(t, S.creditos + 1.2, S.creditos + 2.2)), a3 = sm(balSegSK(t, S.creditos + 2.6, S.creditos + 3.6));
    if (a1 > 0) balMascaraSK(W / 2, H * .2, Math.max(2, Math.round(H / 720 * 5)), .55 + .45 * Math.sin(t * 2.4) ** 2, { a: a1 });
    ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    ctx.globalAlpha = a1; ctx.fillStyle = 'rgb(236,232,226)'; ctx.font = `700 ${H * .075}px "Cinzel", serif`; ctx.fillText('Las desventuras de SKI', W / 2, H * .38);
    ctx.globalAlpha = a2; ctx.fillStyle = 'rgb(255,186,90)'; ctx.font = `${H * .042}px "Cinzel", serif`; ctx.fillText('3  ·  La espada barata', W / 2, H * .49);
    ctx.globalAlpha = a3; ctx.fillStyle = 'rgb(170,166,176)'; ctx.font = `${H * .03}px "Space Mono", monospace`; ctx.fillText('Almagre Studios', W / 2, H * .68);
    ctx.restore(); T0(); }
  postFx(t, { tone: [236, 232, 240], vig: .8 }); POS.grimr = H * .8;
  fadeTo('#000', 1 - balSegSK(t, S.A, S.piedra + .2)); }

/* ===================================================================== LOS TIEMPOS PARA EL SONIDO =====================================================================
   balTiemposSK(): lo que suena en mis escenas, por escena (como huiTiemposSK del capítulo 2). C (65_musica.js) lo lee con guarda.
   golpes = [[t, tipo, fuerza], …] (tipos: metal, arena, golpe); tiembla = [[t, fuerza, dur], …] (los retumbos: rugido grave de la Vieja). */
function balTiemposSK() { const V = balVieTSK(), D = balDenTSK(), M = balMedTSK(), Q = balQueTSK(), Z = balSalTSK(), r = x => +x.toFixed(2);
  const golpes = L => (L || []).map(g => [r(g[0]), g[1], g[6] ?? 1]);
  return {
    SKVIE: { golpes: [[r(V.cae), 'arena', 1.3], [r(V.planta), 'arena', .6], [r(V.clonk), 'metal', 1], [r(V.salto), 'arena', .8], [r(V.cierra), 'golpe', .9]], tiembla: V.tiembla.map(([a, f, d]) => [r(a), f, d ?? 0]), vibra: r(SKVIE.vibra), aleta: [r(V.al0), r(V.al1)], aletaHunde: r(V.alHunde), desbandada: r(V.huye),
      salto: r(V.s0), tapa: r(SKVIE.tapa), cae: r(V.cae), ola: [r(V.ola0), r(V.olaLlega)], lomo: r(V.lomo0), planta: r(V.planta), ojo: r(V.ojo), parpadeo: r(V.parpa),
      clonk: r(V.clonk), endereza: [r(V.end0), r(V.end1)], cola: [r(V.cola0), r(V.cola1)], coletazo: r(V.salto), rueda: r(V.rueda), levanta: r(V.levanta),
      boca: [r(V.boca0), r(V.boca1)], traga: r(V.traga), cierra: r(V.cierra), hunde: r(V.hunde) },
    SKDEN: { golpes: [[r(D.gota), 'agua', .3], [r(D.clava), 'golpe', .6]], tiembla: (D.tiembla || []).map(([a, f, d]) => [r(a), f, d ?? 0]), levanta: r(D.levanta), gota: r(D.gota), eter: { t0: r(D.eter), dur: D.eterDur },
      traga: r(D.traga), resbala: r(D.resbala), llega: r(D.llega), clava: r(D.clava), contrae: r(D.contrae), temblor: r(D.temblor), aaa: r(D.aaa), achis: r(D.achis) },
    SKMED: { golpes: golpes(M.golpes), tiembla: M.tiembla.map(([a, f, d]) => [r(a), f, d ?? 0]), geiser: r(M.geiser), caen: Object.fromEntries(Object.entries(M.cae).map(([k, F]) => [k, [r(F[0]), r(F[1])]])),
      hunde: r(M.hunde), resoplidos: M.resopla.map(r), levanta: r(M.levanta), alza: r(M.alza), abaco: r(M.abaco), da: r(M.da), toque: r(M.toque), asiente: r(M.asiente), /* el tambor de Aguijón: el cuadro 2 de cada gesto (toque .1 s/cuadro con t0 = toque − .2; asiente .14 s/cuadro) */ tambor: { toque: r(M.toque), asiente: r(M.asiente + .28) }, vuelve: r(M.vuelve) },
    SKQUE: { golpes: Q.golpes.map(g => [r(g), 'metal', .35]), clava: r(Q.clava), coge: r(Q.coge), dobla: r(Q.dobla), suspira: r(Q.suspira) },
    SKSAL: { brilla: r(Z.brilla), clac: r(Z.clac), paraMasticar: r(Z.para), cae: r(Z.tunel), almacen: r(Z.almacen), caja: r(Z.caja), cae2: r(Z.cae2), ciudad: r(Z.ciudad) },
    SKFIN: { losa: SKFIN.piedra, eter: SKFIN.eter7, creditos: SKFIN.creditos } }; }

/* ===================================================================== LA CARGA =====================================================================
   Se pinta todo una vez (los sitios de E si existen) y se calienta un cuadro de cada plano */
LOAD_SK.push(['Despertando a la Vieja…', () => { balSitiosSK(); BAL_VIET_SK = BAL_DENT_SK = BAL_MEDT_SK = BAL_QUET_SK = null;
  for (const f of [balBolaPintaSK, balCartelPintaSK, balCarretaPintaSK, balBarrigaPintaSK, balOasisPintaSK, balBaldaPintaSK, balLosaPintaSK]) try { f(); } catch (e) { }
  /* un cuadro por escena y los de las partes grandes de la Vieja (lo demás se pinta al pasar) */
  const P0 = POS, L = [SKVIE.A + .4, SKVIE.salta + 1, SKVIE.ojo + 1, SKVIE.boca + 1, SKDEN.algas + .5, SKMED.geiser + 1, SKQUE.oasis + .2, SKSAL.almacen + .2, SKFIN.piedra + .2];
  for (const t of L) { try { POS = {}; drawSeqSK(t); } catch (e) { /* el barrido lo dirá */ } } POS = P0; }]);
