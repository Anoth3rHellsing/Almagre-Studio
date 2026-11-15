/* =====================================================================
   UN PATO NUNCA ES SUFICIENTE · EL CARNAVAL: LA PLAZA VESTIDA, EL PARQUE, LA COCINA Y LA UTILERÍA (agente B)
   Todo lleva el sufijo CV; las ayudas internas de este archivo empiezan por «car». En las firmas públicas, `y` es la ALTURA en cm (hacia arriba).

   LOS DECORADOS (se llaman en lugar de plazaRR / drawParque / drawCocina; después, la escena llama a postFx)
   · plazaCV(t, o) — la Plaza Mayor en Martes de Carnaval. o.hora: 'manana' (las diez) | 'mediodia' | 'tarde' (las seis, dorada) | 'noche' (las diez,
       farolillos encendidos). Es la misma plaza a las cuatro horas: cambian la luz, el confeti del suelo, el puesto (que se vacía) y los farolillos.
       o.items(put_, t), o.fx(t) · o.guirnaldas (1) · o.confeti (0…1: el que cae; por hora .5 / .35 / .6 / .2) · o.suelo (0…1: el del suelo; .3 / .5 /
       .8 / 1) · o.farolillos (1) y o.farolillosOn (0…1: encendidos; solo de noche) · o.puesto (1) y o.puestoVacio (tarde y noche) · o.terraza
       (true | false | { sombrilla, tazas }) · o.parada (1: el poste del siete y el mástil de los farolillos) · o.charanga (0…1: en el quiosco; 0 de
       noche; con .1 están pero no tocan) · o.tablado (true | false | { texto, pancarta, escalera }; por defecto, solo por la tarde) · o.gente (0…1:
       cinco vecinos que pasean por el fondo con gorro de cucurucho; o.ramiros: cuántos de ellos llevan fedora de cartón, 0 por defecto, para no
       descabalar la cuenta de Lina) · o.bus ({ x, z, puerta 0…1, luces, dentro, v, dir, encima(x0) }: el siete, con ssBus; por defecto en
       CVV.PARADA.bus) · o.hour, o.night, o.lit (para afinar la hora) · o.cielo: false (sin el cielo dorado de la tarde).
       El postFx de cada hora: postFx(t, tonoPlazaCV(o.hora)).
   · Sus piezas, por si una escena quiere una suelta (se llaman con el put_ del decorado): puestoCV(put_, t, { vacio, luz }), terrazaCV(put_, t, o),
       tabladoCV(put_, t, o), farolillosCV(put_, t, on), guirnaldasCV(put_, t), charangaCV(t, k) (dentro del gancho kiosco),
       paradaPosteCV(x, z), sillaCV(x, z, { dir }), veladorCV(x, y, z, o). CAR_PLAZA_CV: los sitios que añade este archivo a los de CVV.
   · confetiCV(t, x, y, z, o) — un puñado que alguien tira desde (x, y, z) en o.t0 (dentro de un put_): o.n (36), o.fuerza (1), o.dir (−1…1), o.gris.
   · confetiPantCV(t, o) — confeti en pantalla (títulos, cartel): o.gris (0…1: del gris de tóner al color), o.colorDesde (fracción del alto a partir
       de la cual cada pieza coge color al caer, aunque gris sea 1) y o.banda, o.n, o.t0 (empieza a caer entonces), o.posa (se quedan abajo), o.vel,
       o.k, o.a, o.viento, o.seed.
   · parqueCV(t, o) — el parque del estanque de día: o.items(put_, t) (personajes ordenados con el decorado), o.patos ([{ x, z, dir, cria }] | false;
       por defecto, cuatro que nadan solos), o.palomas (3), o.ondas ([{ x, z, t0, k }]), o.fx(t). enAguaCV(put_, z): un put_ que recorta lo que se
       dibuje por la superficie del agua (para quien entra en el estanque). CAR_PARQUE_CV: el banco, la orilla, el nivel del agua.
   · cocinaCV(t, o) — la cocina de Brasa y Bruma a media tarde: o.items(put_, t), o.piloto ({ ojos, happy, k, blink } | false), o.calor (0…1: el aire
       del horno), o.mesa (false para quitar la mesa baja de Rosa) y cualquier opción de drawCocina (door, onRange, fx…). CAR_COCINA_CV: los sitios.
       calorCV(t, x, y, z, { a, k, alto, ancho }): el aire que tiembla, suelto.

   LA UTILERÍA, en el mundo (cada una (x, y, z, o), dentro de un put_; (x, y, z) es el punto de apoyo: el centro de la base; o.k tamaño, o.rot, o.a)
   · bunueloCV (o.mordido, o.n, o.plato: false) · bandejaCV (o.n: 12) · panDuroCV (o.rebanadas) · torrijasCV (o.n: 6, o.vapor) · masaMadreCV (o.sube,
     o.etiqueta: '1937') · clavelCV ((x, y, z): el cabo del tallo; o.rot, o.k, o.flip, o.fino) · vasoClavelCV (o.clavel: false, o.nivel, o.rot,
     o.fino) · premioCV ((x, y, z): el centro; o.n 1, 2 o 3) · veladorCV (o.r, o.alto, o.tazas, o.encima(x, y, z), o.sombrilla).
   En pantalla: clavelPantCV(t, o) (o.x, o.y: 0…1; o.h: alto en px / k; o.rot, o.a, o.sombra).

   CÁMARAS PROBADAS (dist/capturas/b_*.jpg; pruebas en dist/b_plaza.js, b_sitios.js, b_cosas.js, b_confeti.js)
   · plaza: las de PRODUCCION.md (general, corro, terraza, parada) y, además: el tablado entero cEnc(0, 800, 1.12, -130, 30, 40, -165), el tablado en
     plano medio cEnc(0, 800, 2.4, -110, 40, 300, -120), el puesto cEnc(-1210, 900, 2.0, -100, 40, 380, -120), la charanga cEnc(-1500, 1140, 1.9,
     -190, 20, 420, -150), la puerta del autobús cEnc(1150, 640, 1.9, -90, 50, 150, -130), la parada de cerca cEnc(1330, 640, 2.4, -70, 60, 200, -120).
   · parque: el banco cEnc(690, 700, 2.4, -55, 60, 340, -100) (general: cEnc(700, 760, 1.25, -70, 60, 250, -130)); el agua, LEJOS del banco (que la
     tapa): en x ≈ 1400…1800, cEnc(1560, 870, 2.1, -22, 60, 440, -92) (general: cEnc(1500, 900, 1.3, -40, 60, 300, -120)).
   · cocina (la cámara, dentro del pasillo, en z 566): dos patos y Teo cEnc(250, 645, 4.0, -30, 40, 566, -55); el grupo con la mesa de Rosa
     cEnc(330, 650, 2.4, -45, 60, 566, -75); Piloto cEnc(255, 690, 9, -40, 0, 566, -46); la mesa cEnc(486, 678, 5.2, -40, 30, 566, -62).
     Desde fuera del pase (cEnc(60, 430, 1.0, -70, 150, -400, -170)) solo sirve para situar: el pase tapa a todos. Ojo: de la campana cae una gota
     cada 6 s en (230, z 643) y otra en (−150, z 643) (es del decorado).

   Nada guarda estado: todo es función de t (o de T_TP si la firma no lleva t). Sin ctx.filter. Lo que se pinta una vez (los dos claveles) vive en
   CARX_CV, con el cielo de la tarde (un lienzo que solo depende de la cámara) y la caja del autobús del cuadro. Lo que cuesta, a 1280 × 720 y sin GPU
   (medido alternando cuadro a cuadro con plazaRR pelada, ~27 ms): la mañana y el mediodía, +3 ms; la tarde con el tablado, +5; la noche, +4.
   No hay capas de luz nuevas: los farolillos de noche escriben en LGF y sus charcos en LGT, que la plaza en fiesta y de noche ya compone (las
   bombillas del quiosco, las farolas); la tarde no usa `night`: el cielo dorado es una copia opaca y las sombras largas, polígonos; el confeti del
   suelo son rectángulos sueltos sembrados por celdas (más piezas cuanto más cerca). parqueCV y cocinaCV añaden 2–3 ms a su decorado.
   ===================================================================== */
const CARX_CV = {};
const CAR_COL_CV = [[236, 90, 120], [250, 200, 70], [90, 180, 220], [120, 200, 110], [200, 120, 230], [250, 140, 40]];
const CAR_GRIS_CV = [[96, 98, 104], [132, 134, 140], [166, 168, 174], [198, 200, 206], [114, 116, 124], [150, 152, 158]];
/* las cuatro horas del martes: lo que se le pasa a la plaza y lo que lleva puesto por defecto; tono y vig son para el postFx de la escena */
const CAR_HORAS_CV = {
  manana: { hour: 10, night: 0, lit: 0, suelo: .3, confeti: .5, tono: [255, 250, 238], vig: .4 },
  mediodia: { hour: 12.6, night: 0, lit: 0, suelo: .5, confeti: .35, tono: [255, 254, 246], vig: .38 },
  tarde: { hour: 18, night: 0, lit: 0, suelo: .8, confeti: .6, tono: [255, 224, 180], vig: .5 },
  noche: { hour: 22, night: .68, lit: .75, suelo: 1, confeti: .2, tono: [255, 244, 228], vig: .5 } };
const tonoPlazaCV = hora => { const h = CAR_HORAS_CV[hora] || CAR_HORAS_CV.manana; return { tone: h.tono, vig: h.vig }; };
/* LOS SITIOS QUE AÑADE ESTE ARCHIVO (los de CVV, en 30_comun.js, mandan; aquí va lo que hay alrededor de ellos):
   puesto: el mostrador (64 de alto) ocupa x −1360…−1100, z 915…975; Dúplex se pone DELANTE, en CVV.PUESTO (o a su derecha, en `lado`): detrás no se ve;
   terraza: el velador (38 de alto) y el asiento de las sillas (18: quien se sienta va con y: 18); `dir`: hacia dónde mira cada silla de CVV.TERRAZA.sillas;
   mastil: el palo de los farolillos de la parada; charanga: los cuatro músicos en el quiosco (x, z; van subidos a y 96); subida: la escalerita del tablado */
const CAR_PLAZA_CV = {
  puesto: { x0: -1360, x1: -1100, z0: 915, z1: 975, alto: 64, lado: [-1040, 900], cliente: [-1300, 850] },
  terraza: { alto: 38, asiento: 18, dir: ['der', 'frente', 'frente', 'izq'], sombrilla: 150 },
  mastil: [1560, 540],
  charanga: { y: 96, z: 1140, musicos: [['valeria', -1650, 'trompeta'], ['lola', -1550, 'bombo'], ['hortensia', -1450, 'platillos'], ['paz', -1350, 'trompeta']] },
  subida: { x0: -400, x1: -330 } };
/* EL PARQUE (drawParque): el banco de (700, 700) mira a la cámara (el respaldo, detrás, en z 720…731 y hasta 88 de alto; el asiento, a 44: quien se
   sienta va con y: 44 y z 699); la orilla está en z 780 y el agua a 6 cm por debajo del suelo; quien entra en el agua va con y: −14 (o más) y z ≥ 800 */
const CAR_PARQUE_CV = { banco: [700, 700], asiento: 44, respaldo: 88, orilla: 780, agua: -6, fondo: -14 };
/* LA COCINA (drawCocina): el pasillo entre el pase y el fogón (z 566…700) es donde caben los patos; el horno de Piloto es la cuarta puerta del
   fogón (x 210…360); la mesa baja de Rosa (34 de alto) está a la derecha del fogón, al lado del horno */
const CAR_COCINA_CV = { pasillo: [566, 700], horno: { x0: 210, x1: 360, z: 700 }, mesa: { x0: 420, x1: 560, z0: 652, z1: 704, alto: 34 } };

/* ===================================================================== AYUDAS ===================================================================== */
/* dibuja alrededor de un punto del mundo (x, altura y, z), en centímetros: dentro de f(g, u) el origen es ese punto, +y va hacia abajo y una unidad es
   1 cm × o.k (u: px por cm, para los grosores mínimos). o.rot, o.flip, o.a */
function carEnCV(x, y, z, o, f) { if (z - CAM.z < 15) return; const a = o.a ?? 1; if (a <= .01) return; const p = toPx(PJ(x, -(y || 0), z)), u = PS(z) * U * (o.k ?? 1);
  if (p[0] < -200 * u || p[0] > W + 200 * u || p[1] < -200 * u || p[1] > H + 200 * u) return;
  ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.translate(p[0], p[1]); if (o.rot) ctx.rotate(o.rot); ctx.scale(o.flip ? -u : u, u); ctx.globalAlpha = a; ctx.lineCap = 'round'; ctx.lineJoin = 'round'; f(ctx, u); ctx.restore(); T0(); }
const carOpCV = (v, d) => v == null ? d : v === true ? 1 : v === false ? 0 : typeof v === 'object' ? 1 : +v;
/* una línea entre dos puntos del mundo ([x, y del motor, z]), de w cm de grosor */
function carLineaCV(A, B, w, col) { if (A[2] - CAM.z < 20 || B[2] - CAM.z < 20) return; const p = PJ(A[0], A[1], A[2]), q = PJ(B[0], B[1], B[2]); ctx.strokeStyle = col; ctx.lineWidth = Math.max(.7 / U, w * PS((A[2] + B[2]) / 2)); ctx.beginPath(); ctx.moveTo(p[0], p[1]); ctx.lineTo(q[0], q[1]); ctx.stroke(); }
/* el compás de la charanga: SON_CV.compas si existe (un número: lo que dura un compás; o una lista de instantes), o un segundo. Devuelve la fase del
   compás (u, 0…1), la del tiempo (b: dos por compás, pasodoble) y el número de compás */
function carCompasCV(t) { const Z = typeof SON_CV !== 'undefined' && SON_CV ? SON_CV : null, c = Z ? Z.compas : null; let t0 = 0, bar = 1;
  if (typeof c === 'number' && c > .1) bar = c; else if (Array.isArray(c) && c.length > 1 && typeof c[0] === 'number') { let i = 0; while (i < c.length - 2 && t >= c[i + 1]) i++; t0 = c[i]; bar = Math.max(.2, c[i + 1] - c[i]); }
  else if (c && typeof c === 'object' && !Array.isArray(c)) { bar = c.dur ?? c.compas ?? bar; t0 = c.t0 ?? 0; }
  const q = (t - t0) / bar, u = q - Math.floor(q), b = (u * 2) % 1; return { bar, u, b, n: Math.floor(q), k: Math.floor(q * 2) }; }

/* ===================================================================== EL CONFETI ===================================================================== */
/* EL DEL SUELO (k: 0…1): piezas fijas al mundo, sembradas por celdas en tres tamaños de celda (de cerca se ven todas; de lejos, solo las de la
   celda grande), más espesas donde ha habido fiesta. Seis colores, seis rellenos: se pinta como suelo, antes que todo lo demás */
function carSueloCV(k) { if (k <= .01) return; const camH = Math.max(40, -CAM.y), zN = Math.max(PZ.Z0 + 6, CAM.z + 80), zF = 1784, mn = 1.15 / U, P = [[], [], [], [], [], []], S = [];
  for (let L = 0; L < 3; L++) { const c = [30, 60, 120][L], psMin = [1.5, .72, 0][L], zMax = psMin ? Math.min(zF, CAM.z + FOC * CAM.zoom / psMin) : zF, rep = L + 1; if (zMax <= zN) continue;
    for (let iz = Math.ceil(zN / c); iz * c < zMax; iz++) { const z = iz * c, s = PS(z + c / 2), hw = (SW / 2 + 12) / s, xc = CAM.x - CAM.tx / s, i0 = Math.max(Math.ceil((xc - hw) / c) - 1, Math.ceil(-2500 / c)), i1 = Math.min(Math.floor((xc + hw) / c), Math.floor(2500 / c));
      const pitch = clamp(camH / (z + c / 2 - CAM.z), .16, 1), bz = 1 - .55 * sm((z - 1050) / 700);
      for (let ix = i0; ix <= i1; ix++) { const x0 = ix * c, d = k * bz * clamp(.62 + N2(x0 / 420 + 3.1, z / 360) * 1.5, .1, 1) * (1 - .6 * sm((Math.abs(x0) - 1500) / 900));
        for (let j = 0; j < rep; j++) { const h = hsh(ix * 3.1 + L * 71 + j * 13, iz * 5.3 + 11); if (h > d) continue; const x = x0 + hsh(ix + j * 7, iz + L * 9) * c, zz = z + hsh(iz + L + j * 3, ix * 7) * c, p = PJ(x, -.3, zz), w = Math.max(mn, (3 + 2.6 * hsh(ix + 5, iz + j)) * s), hh = Math.max(mn * .75, w * pitch * (.45 + .55 * hsh(iz, ix + 3 + j)));
          P[(((Math.floor(h * 977) + ix + iz * 3) % 6) + 6) % 6].push(p[0] - w / 2, p[1] - hh / 2, w, hh); }
        /* alguna serpentina, de cerca */ if (L === 1 && s > 1 && hsh(ix * 13.7, iz * 17.3) < .05 * k) S.push([x0 + c / 2, z + c / 2, ix + iz]); } } }
  for (let i = 0; i < 6; i++) { const Q = P[i]; ctx.fillStyle = cssc(CAR_COL_CV[i]); for (let j = 0; j < Q.length; j += 4) ctx.fillRect(Q[j], Q[j + 1], Q[j + 2], Q[j + 3]); }   /* (rectángulos sueltos: más barato que seis trazados con cientos de piezas) */
  for (const [x, z, q] of S) { const s = PS(z), pitch = clamp(camH / (z - CAM.z), .16, 1), p = PJ(x, -.3, z), a = hsh(q, 4) * TAU; ctx.strokeStyle = cssc(CAR_COL_CV[((q % 6) + 6) % 6]); ctx.lineWidth = Math.max(mn, 1.5 * s); ctx.lineCap = 'round'; ctx.beginPath();
    for (let i = 0; i <= 14; i++) { const v = i / 14, lx = (v - .5) * 46 + Math.sin(v * 15 + q) * 3, lz = Math.sin(v * 9 + q) * 7, X = p[0] + (lx * Math.cos(a) - lz * Math.sin(a)) * s, Y = p[1] + (lx * Math.sin(a) + lz * Math.cos(a)) * s * pitch; i ? ctx.lineTo(X, Y) : ctx.moveTo(X, Y); } ctx.stroke(); } }
/* EL QUE CAE (k: 0…1; poco y lento): dos nubes de piezas fijas al mundo, una por toda la plaza y otra cerca de la cámara, repartidas en la lista de
   profundidad por tramos (pasan por delante y por detrás de la gente). Cada pieza gira y se pone de canto mientras baja */
function carAireCV(put_, t, k) { if (k <= .01) return; const TOP = 520, B = [[], [], [], [], [], []], z0 = CAM.z + 240 + 140 * clamp(CAM.zoom - 1), paso = 330;   /* (en los primeros planos, nada entre la cámara y la cara) */
  const una = (i, x, z, set) => { const h = n => hsh(i + set * 311, n), vy = 34 + 30 * h(1), yy = TOP - ((t * vy + h(2) * TOP) % TOP), q = clamp(Math.floor((z - z0) / paso), 0, 5); B[q].push([x + Math.sin(t * (.9 + h(3)) + i) * 16, yy, z, t * (1.6 + 2.4 * h(4)) + i, Math.cos(t * (3 + 3 * h(5)) + i * 2), i % 6, Math.min(1, (TOP - yy) / 70)]); };
  { const n = Math.round(74 * k), Lx = 3400; for (let i = 0; i < n; i++) { const bx = hsh(i, 21) * Lx; una(i, bx + Lx * Math.round((CAM.x - bx) / Lx), Math.max(z0 + 20, 260 + hsh(i, 22) * 1500), 0); } }
  { const n = Math.round(44 * k), Lx = 1900, Lz = 640; for (let i = 0; i < n; i++) { const bx = hsh(i, 31) * Lx, bz = hsh(i, 32) * Lz; una(i, bx + Lx * Math.round((CAM.x - bx) / Lx), z0 + 10 + (((bz - z0) % Lz) + Lz) % Lz, 1); } }
  B.forEach((L, q) => { if (L.length) put_(z0 + q * paso + paso * .5, () => { for (const [x, y, z, a, f, c, g] of L) { if (z - CAM.z < 40) continue; const s = PS(z), p = PJ(x, -y, z); if (p[0] < -SW / 2 - 20 || p[0] > SW / 2 + 20 || p[1] < -520) continue;
        const w = Math.max(.8 / U, 2.5 * s * g), hh = Math.max(.5 / U, 1.6 * s * g * Math.abs(f)), dx = Math.cos(a) * w, dy = Math.sin(a) * w, ex = -Math.sin(a) * hh, ey = Math.cos(a) * hh;
        ctx.fillStyle = cssc(f > 0 ? CAR_COL_CV[c] : shc(CAR_COL_CV[c], -.22)); ctx.beginPath(); ctx.moveTo(p[0] + dx + ex, p[1] + dy + ey); ctx.lineTo(p[0] + dx - ex, p[1] + dy - ey); ctx.lineTo(p[0] - dx - ex, p[1] - dy - ey); ctx.lineTo(p[0] - dx + ex, p[1] - dy + ey); ctx.fill(); } }); }); }
/* UN PUÑADO DE CONFETI que alguien tira desde (x, altura y, z) en o.t0 (dentro de un put_): sube en abanico, se frena, baja haciendo eses y se queda
   en el suelo. o.n (36), o.fuerza (1), o.dir (−1…1: hacia dónde lo tira), o.gris (0…1: gris de tóner), o.k (tamaño), o.dur (segundos que dura en el
   suelo; sin dar, se queda) */
function confetiCV(t, x, y, z, o = {}) { const a0 = t - (o.t0 ?? 0); if (a0 < 0 || z - CAM.z < 30) return; const n = o.n ?? 36, F = o.fuerza ?? 1, D = o.dir ?? 0, gr = clamp(o.gris ?? 0), kk = o.k ?? 1, K = 2.3, camH = Math.max(40, -CAM.y);
  const fin = o.dur != null ? clamp((3.5 + o.dur - a0) / .6) : 1; if (fin <= 0) return; ctx.globalAlpha = fin;
  for (let i = 0; i < n; i++) { const h = q => hsh(i + 7, q + (o.seed ?? 0) + x * .01), a = a0 - h(1) * .14; if (a < 0) continue; const e = (1 - Math.exp(-K * a)) / K, vt = 36 + 34 * h(2), vx = ((h(3) - .5) * 210 + D * 130) * F, vy = (150 + 190 * h(4)) * F, vz = (h(5) - .5) * 110 * F;
    let py = (y || 0) + (vy + vt) * e - vt * a; const suelo = py <= 0; if (suelo) py = 0; const vuelo = suelo ? 0 : Math.min(1, py / 26), px = x + vx * e + Math.sin(a * (3 + 2 * h(6)) + i) * 9 * vuelo * Math.min(1, a), pz = z + vz * e, s = PS(pz), p = PJ(px, -py - .3, pz);
    const rot = suelo ? h(7) * PI : a * (3 + 5 * h(7)) + i, f = suelo ? clamp(camH / Math.max(60, pz - CAM.z), .16, 1) : Math.cos(a * (5 + 5 * h(8)) + i), w = Math.max(.8 / U, 2.5 * s * kk), hh = Math.max(.5 / U, 1.6 * s * kk * Math.abs(f));
    const dx = Math.cos(suelo ? 0 : rot) * w, dy = Math.sin(suelo ? 0 : rot) * w, ex = -Math.sin(suelo ? 0 : rot) * hh, ey = Math.cos(suelo ? 0 : rot) * hh, c = mixc(CAR_COL_CV[i % 6], CAR_GRIS_CV[i % 6], gr);
    ctx.fillStyle = cssc(f > 0 ? c : shc(c, -.22)); ctx.beginPath(); ctx.moveTo(p[0] + dx + ex, p[1] + dy + ey); ctx.lineTo(p[0] + dx - ex, p[1] + dy - ey); ctx.lineTo(p[0] - dx - ex, p[1] - dy - ey); ctx.lineTo(p[0] - dx + ex, p[1] - dy + ey); ctx.fill(); }
  ctx.globalAlpha = 1; }
/* CONFETI EN PANTALLA (los títulos, el cartel): piezas que caen girando por todo el cuadro. o.gris (0…1: 1 = gris de tóner; 0 = de colores) ·
   o.colorDesde (0…1, fracción del alto: por debajo de esa línea cada pieza coge su color aunque gris sea 1; o.banda (.16): lo que tarda en cogerlo)
   · o.n (130) · o.t0 (empiezan a caer en ese instante, desde arriba; sin él, llueve desde siempre) · o.posa (0…1: esa parte de las piezas no vuelve
   a salir por arriba: se queda posada en el borde de abajo; necesita o.t0) · o.vel (1) · o.k (tamaño) · o.a · o.viento (px/k por segundo) · o.seed */
function confetiPantCV(t, o = {}) { const A = clamp(o.a ?? 1); if (A <= .01) return; const k = H / 1000, n = o.n ?? 130, gr = clamp(o.gris ?? 0), kk = (o.k ?? 1) * k, vel = o.vel ?? 1, sd = o.seed ?? 0, m = 30 * k, R = H + 2 * m, banda = o.banda ?? .16, posa = clamp(o.posa ?? 0);
  ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = A;
  for (let i = 0; i < n; i++) { const h = q => hsh(i + sd * 53, q), v = (150 + 150 * h(1)) * k * vel; let a = o.t0 != null ? t - o.t0 - h(2) * (R / (200 * k * vel)) : t + 40 + h(2) * 60; if (a < 0) continue;
    let y = v * a, quieta = false; if (posa > 0 && o.t0 != null && h(9) < posa) { const yr = R - m - (4 + 46 * h(10) * h(11)) * k; if (y >= yr) { y = yr; quieta = true; a = yr / v; } } else y = y % R; y -= m;
    const x = (((h(3) * W + Math.sin(a * (1.2 + h(4)) + i) * 26 * k + (o.viento ?? 0) * k * a) % W) + W) % W, rot = quieta ? (h(5) - .5) * .5 : a * (1.5 + 3 * h(5)) + i, f = quieta ? 1 : Math.cos(a * (3 + 4 * h(6)) + i * 2), sz = (.9 + .8 * h(7)) * kk;
    const g = gr * (o.colorDesde != null ? 1 - sm((y / H - o.colorDesde) / banda) : 1), c = mixc(CAR_COL_CV[i % 6], CAR_GRIS_CV[(i * 5 + 1) % 6], g), cs = Math.cos(rot) * sz, sn = Math.sin(rot) * sz, ff = Math.abs(f) < .12 ? .12 : f;
    ctx.setTransform(cs, sn, -sn * ff, cs * ff, x, y); ctx.fillStyle = cssc(f > 0 ? c : shc(c, -.25)); if (i % 4 === 3) { ctx.beginPath(); ctx.arc(0, 0, 5, 0, TAU); ctx.fill(); } else ctx.fillRect(-7, -4.2, 14, 8.4); }
  ctx.restore(); T0(); }

/* ===================================================================== LA ROPA DE LA PLAZA ===================================================================== */
/* banderines triangulares en una cuerda entre dos puntos del mundo ([x, y del motor, z]) */
function carBanderinesCV(t, A, B, sag, n, tam) { if (Math.min(A[2], B[2]) - CAM.z < 30) return; const P = []; for (let i = 0; i <= n; i++) { const u = i / n; P.push(PJ(lerp(A[0], B[0], u), lerp(A[1], B[1], u) + Math.sin(u * PI) * sag, lerp(A[2], B[2], u))); }
  ctx.strokeStyle = 'rgb(70,60,56)'; ctx.lineWidth = 1 / U; ctx.beginPath(); P.forEach((p, i) => i ? ctx.lineTo(p[0], p[1]) : ctx.moveTo(p[0], p[1])); ctx.stroke();
  for (let i = 0; i < n; i++) { const p = P[i], q = P[i + 1], s = PS(lerp(A[2], B[2], (i + .5) / n)), w = Math.sin(t * 2.6 + i * 1.3 + A[0] * .01) * tam * .12 * s; ctx.fillStyle = cssc(CAR_COL_CV[(i * 5 + 2) % 6]); ctx.beginPath(); ctx.moveTo(p[0], p[1]); ctx.lineTo(q[0], q[1]); ctx.lineTo((p[0] + q[0]) / 2 + w, (p[1] + q[1]) / 2 + tam * s); ctx.closePath(); ctx.fill(); } }
/* LAS GUIRNALDAS: más papel picado del que ya cuelga drawPlaza (entre las farolas de delante y las del Ayuntamiento), banderines grandes del balcón
   a las farolas y la pancarta de MARTES DE CARNAVAL bajo el balcón. Todo cuelga por encima de 3 m: no tapa a nadie */
function guirnaldasCV(put_, t) { const L = PZ.LAMPS, K = PZ.KI;
  put_(1160, () => { papelPicado(t, L[2], L[0], -384, 64, 18); papelPicado(t, L[1], L[3], -384, 64, 18); papelPicado(t, [K.x + K.r + 26, K.z - 60], L[0], -388, 50, 12); });
  put_(1702, () => { papelPicado(t, L[4], L[5], -392, 70, 20); });
  put_(1698.4, () => { const B = PZ.BAL, Z = 1698; carBanderinesCV(t, [B.x0 + 6, B.y + 2, Z], [L[4][0], -396, Z + 2], 70, 9, 44); carBanderinesCV(t, [B.x1 - 6, B.y + 2, Z], [L[5][0], -396, Z + 2], 70, 9, 44);
    /* la pancarta, colgada del canto del balcón */ const a = PJ(-150, B.y + 12, Z), b = PJ(150, B.y + 66, Z), s = PS(Z), w = b[0] - a[0], h = b[1] - a[1], sw = Math.sin(t * 1.4) * 2 * s;
    ctx.fillStyle = 'rgba(40,30,30,.25)'; ctx.fillRect(a[0] + 3 * s, a[1] + 4 * s, w, h); ctx.fillStyle = 'rgb(250,240,214)'; ctx.beginPath(); ctx.moveTo(a[0], a[1]); ctx.lineTo(b[0], a[1]); ctx.lineTo(b[0] + sw, b[1]); ctx.quadraticCurveTo((a[0] + b[0]) / 2 + sw, b[1] + 5 * s, a[0] + sw, b[1]); ctx.closePath(); ctx.fill();
    ctx.fillStyle = 'rgb(176,44,56)'; ctx.fillRect(a[0], a[1], w, 5 * s); ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.font = `${Math.max(3, 34 * s)}px "Bebas Neue", sans-serif`;
    const T = 'MARTES DE CARNAVAL', tw = ctx.measureText(T).width; let cx = (a[0] + b[0]) / 2 - tw / 2; ctx.textAlign = 'left'; for (let i = 0; i < T.length; i++) { const ch = T[i], cw = ctx.measureText(ch).width; if (ch !== ' ') { ctx.fillStyle = cssc(shc(CAR_COL_CV[(i * 5 + 3) % 6], -.22)); ctx.fillText(ch, cx + sw * .6, (a[1] + b[1]) / 2 + 3.5 * s); } cx += cw; } }); }
/* un farolillo de papel colgado de su alambre en (x, y del motor, z): de día, papel; encendido (on), el papel claro y su halo (en LGF: la plaza en
   fiesta ya compone esa capa por las bombillas del quiosco, así que no cuesta una pasada más) */
function carFarolilloCV(t, x, y, z, i, on) { if (z - CAM.z < 40) return; const s = PS(z), top = PJ(x, y, z); if (top[0] < -SW / 2 - 30 || top[0] > SW / 2 + 30 || top[1] > 540 || top[1] < -560) return;
  const ang = Math.sin(t * 1.6 + i * 1.7 + x * .01) * .09 + (typeof vientoAt === 'function' ? vientoAt(t, x) * .12 : 0), L = 13 * s, r = 13 * s, cx = top[0] + Math.sin(ang) * (L + r), cy = top[1] + Math.cos(ang) * (L + r), col = CAR_COL_CV[i % 6], c = on > .02 ? mixc(col, [255, 244, 206], .32 * on) : col;
  ctx.strokeStyle = 'rgba(40,36,40,.8)'; ctx.lineWidth = Math.max(.6 / U, .6 * s); ctx.beginPath(); ctx.moveTo(top[0], top[1]); ctx.lineTo(cx - Math.sin(ang) * r, cy - Math.cos(ang) * r); ctx.stroke();
  ctx.fillStyle = cssc(c); ctx.beginPath(); ctx.ellipse(cx, cy, r * .86, r, ang * -1, 0, TAU); ctx.fill();
  if (r > 5 / U) { ctx.strokeStyle = cssc(shc(col, -.3), .7); ctx.lineWidth = Math.max(.5 / U, .5 * s); for (const q of [-.5, 0, .5]) { ctx.beginPath(); ctx.ellipse(cx, cy + q * r * 1.1, r * .86 * Math.sqrt(1 - q * q * .9), r * .12, -ang, 0, PI); ctx.stroke(); }
    ctx.fillStyle = 'rgba(255,255,255,.38)'; ctx.beginPath(); ctx.ellipse(cx - r * .3, cy - r * .3, r * .16, r * .42, -ang + .2, 0, TAU); ctx.fill(); ctx.fillStyle = 'rgb(64,52,48)'; ctx.fillRect(cx - r * .36 - Math.sin(ang) * r, cy - r * 1.08, r * .72, r * .2); ctx.fillRect(cx - r * .3 + Math.sin(ang) * r, cy + r * .92, r * .6, r * .16); }
  if (on > .02 && !carTapadoCV(x, y, z)) { const z2 = Math.max(1, CAM.zoom * .8); LGF(cx, cy, r * 2.7 / Math.sqrt(z2), col.join(','), .62 * on); LGF(cx, cy, r * 1.1, '255,236,190', .5 * on); } }
/* ¿queda este punto detrás del autobús? (los halos se componen encima de todo: el de un farolillo tapado no debe verse). CARX_CV.tapa: la caja del
   autobús en este cuadro (la pone plazaCV antes de dibujar; no es estado: se rehace en cada llamada) */
function carTapadoCV(x, y, z) { const B = CARX_CV.tapa; if (!B || z <= B.z || B.z - CAM.z < 20) return false; const f = (B.z - CAM.z) / (z - CAM.z), px = CAM.x + (x - CAM.x) * f, py = CAM.y + (y - CAM.y) * f; return px > B.x0 && px < B.x1 && py > B.y0 && py < 0; }
/* una ristra de farolillos entre dos puntos del mundo ([x, z]) a la altura y (del motor), con su comba */
function carRistraCV(t, a, b, y, sag, n, on, i0 = 0, yb = y, charco = false) { const P = []; for (let i = 0; i <= n + 1; i++) { const u = i / (n + 1); P.push([lerp(a[0], b[0], u), lerp(y, yb, u) + Math.sin(u * PI) * sag, lerp(a[1], b[1], u)]); }
  if (Math.min(a[1], b[1]) - CAM.z > 40) { ctx.strokeStyle = 'rgba(40,36,40,.75)'; ctx.lineWidth = 1 / U; ctx.beginPath(); P.forEach((p, i) => { const q = PJ(p[0], p[1], p[2]); i ? ctx.lineTo(q[0], q[1]) : ctx.moveTo(q[0], q[1]); }); ctx.stroke(); }
  for (let i = 1; i <= n; i++) { carFarolilloCV(t, P[i][0], P[i][1], P[i][2], i + i0, on);
    /* de noche, la luz de color que dejan en el adoquín y en quien pasa por debajo (en LGT, que de noche ya usan las farolas) */ if (charco && on > .02 && i % 2 && P[i][2] - CAM.z > 60) { const q = PJ(P[i][0], -20, P[i][2]), s = PS(P[i][2]); if (q[0] > -SW / 2 - 200 * s && q[0] < SW / 2 + 200 * s) LGT(q[0], q[1], 190 * s, CAR_COL_CV[(i + i0) % 6].join(','), .2 * on); } } }
/* LOS FAROLILLOS de la plaza: cuatro ristras entre las farolas (la de delante, la del Ayuntamiento y las dos diagonales del fondo) y la de la parada,
   de la farola de la derecha al mástil. on: 0…1, encendidos */
function farolillosCV(put_, t, on = 0, parada = true) { const L = PZ.LAMPS, M = CAR_PLAZA_CV.mastil;
  put_(606, () => carRistraCV(t, L[0], L[1], -414, 26, 13, on, 0, -414, true));
  put_(1420, () => { carRistraCV(t, L[2], L[4], -408, 56, 9, on, 3); carRistraCV(t, L[5], L[3], -408, 56, 9, on, 1); });
  put_(1704, () => carRistraCV(t, L[4], L[5], -416, 44, 11, on, 4));
  if (parada) put_(M[1] + 2, () => { /* el mástil: un palo pintado a franjas, con su bola, y la ristra que viene de la farola */ const [x, z] = M; if (z - CAM.z < 40) return; pzSombra(x - 8, x + 8, z - 6, z + 6, { r: 8, a: .4, round: true });
    for (let k = 0; k < 8; k++) cil3([x, -k * 46, z], [x, -(k + 1) * 46, z], 3.4, k % 2 ? [236, 228, 210] : [196, 60, 54], { shine: .5 }); const p = PJ(x, -374, z), s = PS(z); ctx.fillStyle = 'rgb(240,196,70)'; ctx.beginPath(); ctx.arc(p[0], p[1], 6 * s, 0, TAU); ctx.fill();
    carRistraCV(t, L[1], M, -404, 30, 6, on, 2, -366, true); }); }
/* la fedora de cartón (la buena es fedoraCartonCV, del agente A; esta es la de reserva): la base en (x, altura y, z) */
function carFedoraCV(x, y, z, o = {}) { if (typeof fedoraCartonCV === 'function') { fedoraCartonCV(x, y, z, o); return; }
  carEnCV(x, y, z, o, (g, u) => { const c = [178, 138, 90]; g.fillStyle = cssc(shc(c, -.2)); g.beginPath(); g.ellipse(0, -1.2, 11.5, 2.6, 0, 0, TAU); g.fill(); g.fillStyle = cssc(c); g.beginPath(); g.ellipse(0, -1.8, 11.5, 2.4, 0, 0, TAU); g.fill();
    g.beginPath(); g.moveTo(-6.6, -2); g.lineTo(-5.6, -9.4); g.quadraticCurveTo(-2.6, -10.6, 0, -8.8); g.quadraticCurveTo(2.6, -10.6, 5.6, -9.4); g.lineTo(6.6, -2); g.closePath(); g.fill(); g.fillStyle = cssc(shc(c, -.28)); g.fillRect(-6.5, -4.4, 13, 1.8);
    g.fillStyle = 'rgba(244,236,200,.8)'; g.save(); g.rotate(-.3); g.fillRect(1.5, -7.6, 5.4, 2); g.restore(); g.strokeStyle = cssc(shc(c, -.4), .6); g.lineWidth = Math.max(.3, 1 / u); g.beginPath(); g.moveTo(-5.6, -9.4); g.quadraticCurveTo(-2.6, -10.6, 0, -8.8); g.quadraticCurveTo(2.6, -10.6, 5.6, -9.4); g.stroke(); }); }
/* EL PUESTO DE MADAME DÚPLEX: «DISFRACES · COPIAS AL MOMENTO». Mostrador de madera con su faldón morado y crema, toldo a rayas con volante y una
   ristra de bombillas, el cartel colgado, la pila de fedoras de cartón, la ristra de picos de cartulina con su goma y, apoyadas en un lado, las cajas
   plegadas de las que salen. o.vacio: no queda ninguna (un cartelito: AGOTADAS) · o.luz (0…1: las bombillas, de noche). Entra entero en la lista por
   delante (z0 − 26): quien está delante se pinta encima; detrás del mostrador no cabe nadie */
function puestoCV(put_, t, o = {}) { const P = CAR_PLAZA_CV.puesto, { x0, x1, z0, z1 } = P, top = -P.alto, cx = (x0 + x1) / 2, vacio = !!o.vacio, lit = clamp(o.luz ?? 0), col = [120, 70, 160], col2 = [240, 232, 250], madera = [128, 90, 58];
  put_(z0 - 26, () => { if (z1 - CAM.z < 40) return; const s = PS(z0), F = z0 - .6, px = 1 / U;
    pzSombra(x0, x1, z0, z1, { r: 20, a: .42 });
    for (const sx of [x0 + 6, x1 - 6]) cil3([sx, 0, z1 - 4], [sx, -226, z1 - 4], 3, [86, 60, 40], { shine: .4 });
    /* las cajas plegadas, apoyadas en el lado derecho */ for (let k = 0; k < 4; k++) { const Q = poly3([[x1 + 8 + k * 5, -66 + k * 4, z0 + 30], [x1 + 44 + k * 5, -70 + k * 4, z0 + 26], [x1 + 50 + k * 5, 0, z0 + 8 - k * 3], [x1 + 14 + k * 5, 0, z0 + 12 - k * 3]]); if (Q) { ctx.fillStyle = cssc(shc([188, 150, 104], -.05 * k)); ctx.fill(Q); ctx.strokeStyle = 'rgba(90,60,36,.55)'; ctx.lineWidth = Math.max(px * .7, .6 * s); ctx.stroke(Q); } }
    box3({ x0, x1, y0: top, y1: 0, z0, z1 }, { front: madera, top: shc(madera, .16), left: shc(madera, -.24), right: shc(madera, -.16) });
    box3({ x0: x0 - 5, x1: x1 + 5, y0: top - 4, y1: top, z0: z0 - 5, z1 }, { front: [172, 126, 84], top: [186, 142, 98], left: [134, 96, 62], right: [134, 96, 62] });
    /* el faldón de tela, a rayas, con la sombra de cada pliegue y la del tablero */ { const n = 10, a = PJ(x0, top + 4, F), b = PJ(x1, -3, F); for (let i = 0; i < n; i++) { const xa = lerp(a[0], b[0], i / n), xb = lerp(a[0], b[0], (i + 1) / n), yb = b[1] + Math.sin(t * 1.3 + i * 1.9) * 1.4 * s; ctx.fillStyle = cssc(i % 2 ? col : col2); ctx.beginPath(); ctx.moveTo(xa, a[1]); ctx.lineTo(xb + px * .5, a[1]); ctx.lineTo(xb + px * .5, yb); ctx.quadraticCurveTo((xa + xb) / 2, yb + 2.4 * s, xa, yb); ctx.closePath(); ctx.fill(); }
      ctx.strokeStyle = 'rgba(30,18,30,.2)'; ctx.lineWidth = Math.max(px * .6, 2.2 * s); ctx.beginPath(); for (let i = 1; i < n; i++) { const xa = lerp(a[0], b[0], i / n) - 1.2 * s; ctx.moveTo(xa, a[1]); ctx.lineTo(xa, b[1] - s); } ctx.stroke();
      const g = ctx.createLinearGradient(0, a[1], 0, a[1] + 15 * s); g.addColorStop(0, 'rgba(20,12,20,.3)'); g.addColorStop(1, 'rgba(20,12,20,0)'); ctx.fillStyle = g; ctx.fillRect(a[0], a[1], b[0] - a[0], 15 * s); }
    /* sobre el mostrador: las pilas de fedoras (o el cartelito de AGOTADAS) y el cartón de los precios */ { const Y = P.alto + 4, zc = z0 + 24;
      if (!vacio) [[x0 + 36, 5], [x0 + 86, 3], [x0 + 134, 2]].forEach(([hx, n], q) => { for (let j = 0; j < n; j++) carFedoraCV(hx + (hsh(j, q + 3) - .5) * 4, Y + j * 6.4, zc + q * 3, { rot: (hsh(j + q * 5, 9) - .5) * .12, sem: (j * 3 + q * 2) % 7, flip: (j + q) % 3 === 1 }); });
      const gr = vacio ? 1.9 : 1, p = PJ(vacio ? x0 + 84 : x1 - 27, -Y, z0 + 10), w = 34 * s * gr, h = 19 * s * gr; ctx.fillStyle = 'rgba(30,20,20,.25)'; ctx.fillRect(p[0] - w / 2 + 2 * s, p[1] - h + 1.5 * s, w, h); ctx.fillStyle = 'rgb(196,158,110)'; ctx.fillRect(p[0] - w / 2, p[1] - h, w, h); ctx.strokeStyle = 'rgba(96,64,40,.6)'; ctx.lineWidth = Math.max(px * .6, .7 * s); ctx.strokeRect(p[0] - w / 2, p[1] - h, w, h);
      ctx.fillStyle = vacio ? 'rgb(170,40,44)' : 'rgb(52,34,26)'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.font = `${Math.max(2.5, (vacio ? 13 : 5.4) * s)}px "Bebas Neue", sans-serif`; if (vacio) { ctx.fillText('AGOTADAS', p[0], p[1] - h * .62); ctx.fillStyle = 'rgb(52,34,26)'; ctx.font = `${Math.max(2.5, 5.6 * s)}px "Bebas Neue", sans-serif`; ctx.fillText('VUELVEN EL AÑO QUE VIENE', p[0], p[1] - h * .22); } else { ctx.fillText('FEDORA DE RAMIRO', p[0], p[1] - h * .68); ctx.fillText('LLEVE DOS · SON IGUALES', p[0], p[1] - h * .3); } }
    for (const sx of [x0 + 6, x1 - 6]) cil3([sx, 0, z0 + 3], [sx, -206, z0 + 3], 3, [86, 60, 40], { shine: .5 });
    /* el toldo en perspectiva (por debajo se ve el envés), el volante de festones y la ristra de bombillas */ const n = 9, TX0 = x0 - 12, TX1 = x1 + 12, ZT = z0 - 24, Yf = -202, Yb = -228, enves = CAM.y > Yf;
    for (let i = 0; i < n; i++) { const xa = lerp(TX0, TX1, i / n), xb = lerp(TX0, TX1, (i + 1) / n), Q = poly3([[xa, Yb, z1], [xb, Yb, z1], [xb, Yf, ZT], [xa, Yf, ZT]]); if (Q) { ctx.fillStyle = cssc(shc(i % 2 ? col2 : col, enves ? -.38 : -.04)); ctx.fill(Q); } }
    for (let i = 0; i < n; i++) { const xa = lerp(TX0, TX1, i / n), xb = lerp(TX0, TX1, (i + 1) / n), sw = Math.sin(t * 1.6 + i) * 1.2, pa = PJ(xa, Yf, ZT), pb = PJ(xb, Yf, ZT), pm = PJ((xa + xb) / 2 + sw, Yf + 19, ZT), pc = PJ(xb, Yf + 11, ZT), pd = PJ(xa, Yf + 11, ZT);
      ctx.fillStyle = cssc(shc(i % 2 ? col : col2, -.1)); ctx.beginPath(); ctx.moveTo(pa[0], pa[1]); ctx.lineTo(pb[0] + px * .5, pb[1]); ctx.lineTo(pc[0] + px * .5, pc[1]); ctx.quadraticCurveTo(pm[0], pm[1], pd[0], pd[1]); ctx.closePath(); ctx.fill(); }
    for (let i = 0; i <= n; i++) { const p = PJ(lerp(TX0, TX1, i / n), Yf + 5, ZT - 1), fl = lit * (.85 + .15 * Math.sin(t * 7 + i * 2.3)); ctx.fillStyle = fl > .05 ? 'rgb(255,240,190)' : 'rgb(214,208,190)'; ctx.beginPath(); ctx.arc(p[0], p[1], Math.max(px * .8, 2.3 * s), 0, TAU); ctx.fill(); if (fl > .05) LGF(p[0], p[1], 15 * s, '255,214,150', .55 * fl); }
    /* los picos de cartulina amarilla, con su goma, en una cuerda */ { const np = vacio ? 1 : 6, Yp = -150, a = PJ(x0 + 10, Yp, ZT + 3), b = PJ(x1 - 10, Yp, ZT + 3); ctx.strokeStyle = 'rgba(50,40,36,.8)'; ctx.lineWidth = px; ctx.beginPath(); ctx.moveTo(a[0], a[1]); ctx.quadraticCurveTo((a[0] + b[0]) / 2, a[1] + 7 * s, b[0], b[1]); ctx.stroke();
      for (let i = 0; i < np; i++) { const u = vacio ? .72 : (i + .6) / 6.2, qx = lerp(a[0], b[0], u), qy = a[1] + Math.sin(u * PI) * 3.5 * s, an = Math.sin(t * 1.8 + i * 2.1) * .14; ctx.save(); ctx.translate(qx, qy); ctx.rotate(an); ctx.strokeStyle = 'rgba(60,50,46,.8)'; ctx.lineWidth = Math.max(px * .6, .4 * s); ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(-3.4 * s, 6.5 * s); ctx.moveTo(0, 0); ctx.lineTo(3.4 * s, 6.5 * s); ctx.stroke();
        ctx.fillStyle = 'rgb(250,200,56)'; ctx.beginPath(); ctx.moveTo(-4.4 * s, 6 * s); ctx.lineTo(4.4 * s, 6 * s); ctx.lineTo(6.6 * s, 11 * s); ctx.lineTo(0, 13.4 * s); ctx.lineTo(-3.4 * s, 10.4 * s); ctx.closePath(); ctx.fill(); ctx.strokeStyle = 'rgb(196,130,30)'; ctx.lineWidth = Math.max(px * .6, .6 * s); ctx.beginPath(); ctx.moveTo(-3.4 * s, 10.2 * s); ctx.lineTo(6 * s, 10.6 * s); ctx.stroke(); ctx.restore(); } }
    /* el cartel, colgado del toldo con dos alambres */ { const p = PJ(cx, -172, ZT - 1), tw = 232 * s, th = 24 * s; ctx.strokeStyle = 'rgba(40,36,36,.8)'; ctx.lineWidth = px; for (const sx of [-1, 1]) { const q = PJ(cx + sx * 100, Yf + 4, ZT); ctx.beginPath(); ctx.moveTo(q[0], q[1]); ctx.lineTo(p[0] + sx * 100 * s, p[1] - th / 2); ctx.stroke(); }
      ctx.fillStyle = 'rgba(20,12,24,.3)'; ctx.fillRect(p[0] - tw / 2 + 2 * s, p[1] - th / 2 + 2.5 * s, tw, th); ctx.fillStyle = 'rgb(250,242,220)'; ctx.fillRect(p[0] - tw / 2, p[1] - th / 2, tw, th); ctx.strokeStyle = cssc(col); ctx.lineWidth = Math.max(px, 2 * s); ctx.strokeRect(p[0] - tw / 2 + 1.5 * s, p[1] - th / 2 + 1.5 * s, tw - 3 * s, th - 3 * s);
      ctx.fillStyle = 'rgb(60,30,80)'; ctx.font = `${Math.max(3, 15.5 * s)}px "Bebas Neue", sans-serif`; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText('DISFRACES · COPIAS AL MOMENTO', p[0], p[1] + 1 * s); } }); }
/* una silla de terraza a la medida del elenco (asiento a 18 cm, respaldo a 42), de hierro verde con el asiento de listones. o.dir: 'frente' (mira a
   la cámara: el respaldo, detrás), 'der' (mira a la derecha: el respaldo, a su izquierda) o 'izq' */
function sillaCV(x, z, o = {}) { if (z - CAM.z < 30) return; const dir = o.dir || 'frente', hi = [56, 104, 86], A = CAR_PLAZA_CV.terraza.asiento, s = PS(z), px = 1 / U;
  pzSombra(x - 9, x + 9, z - 7, z + 7, { r: 7, a: .34, round: true });
  const pata = (dx, dz) => carLineaCV([x + dx, 0, z + dz], [x + dx * .78, -A, z + dz * .78], 1.5, cssc(shc(hi, -.2)));
  pata(-9, 7); pata(9, 7);
  if (dir === 'frente') { for (const sx of [-1, 1]) carLineaCV([x + sx * 8.5, -A, z + 8], [x + sx * 9, -41, z + 10], 1.6, cssc(hi)); const a = PJ(x - 9, -41, z + 10), b = PJ(x + 9, -41, z + 10), m = PJ(x, -46, z + 10); ctx.strokeStyle = cssc(hi); ctx.lineWidth = Math.max(px, 1.8 * s); ctx.beginPath(); ctx.moveTo(a[0], a[1]); ctx.quadraticCurveTo(m[0], m[1], b[0], b[1]); ctx.stroke(); for (const yy of [-27, -34]) carLineaCV([x - 8.6, yy, z + 9], [x + 8.6, yy, z + 9], 1.6, 'rgb(176,132,88)'); }
  else { const sx = dir === 'der' ? -1 : 1; for (const dz of [6, -6]) carLineaCV([x + sx * 9, -A, z + dz], [x + sx * 11, -42, z + dz], 1.6, cssc(shc(hi, dz > 0 ? -.15 : 0))); carLineaCV([x + sx * 11, -42, z + 6], [x + sx * 11, -42, z - 6], 2, cssc(hi)); carLineaCV([x + sx * 10.4, -31, z + 6], [x + sx * 10.4, -31, z - 6], 1.8, 'rgb(176,132,88)'); }
  const P = poly3(ellP(x, z, 12.5, 10, 14).map(([a, b]) => [a, -A, b])); if (P) { ctx.fillStyle = 'rgb(176,132,88)'; ctx.fill(P); ctx.strokeStyle = cssc(hi); ctx.lineWidth = Math.max(px, 1.3 * s); ctx.stroke(P); }
  pata(-9, -7); pata(9, -7); }
/* la sombrilla de la terraza: palo, ocho gajos rojos y crema (de frente o por el envés, según mire la cámara) y el volante */
function carSombrillaCV(x, y, z, o = {}) { if (z - CAM.z < 60) return; const R = o.r ?? 96, Yr = -(y || 0) - (o.alto ?? CAR_PLAZA_CV.terraza.sombrilla), Ya = Yr - 34, ap = [x, Ya, z], rim = [], G = [];
  cil3([x, -(y || 0) - (o.desde ?? 0), z], [x, Ya - 6, z], 1.7, [226, 220, 206], { shine: .5 });
  for (let j = 0; j < 8; j++) { const a = j / 8 * TAU + PI / 8; rim.push([x + Math.cos(a) * R, Yr, z + Math.sin(a) * R]); }
  for (let j = 0; j < 8; j++) { const a = rim[j], b = rim[(j + 1) % 8], ux = b[0] - a[0], uz = b[2] - a[2], vx = ap[0] - a[0], vy = ap[1] - a[1], vz = ap[2] - a[2]; let nx = -uz * vy, ny = uz * vx - ux * vz, nz = ux * vy; if (ny > 0) { nx = -nx; ny = -ny; nz = -nz; }   /* la normal, hacia arriba: si mira a la cámara, se ve el gajo por fuera */
    G.push([(a[2] + b[2]) / 2, j, a, b, nx * (CAM.x - a[0]) + ny * (CAM.y - a[1]) + nz * (CAM.z - a[2]) > 0]); }
  G.sort((p, q) => q[0] - p[0]);
  for (const [, j, a, b, fuera] of G) { const c = j % 2 ? [244, 236, 214] : [206, 62, 56], Q = poly3([a, b, ap]); if (Q) { ctx.fillStyle = cssc(shc(c, fuera ? (a[2] + b[2] < 2 * z ? .02 : -.1) : -.42)); ctx.fill(Q); ctx.strokeStyle = cssc(shc(c, -.5), .35); ctx.lineWidth = .7 / U; ctx.stroke(Q); }
    const V = poly3([a, b, [b[0], b[1] + 9, b[2]], [a[0], a[1] + 9, a[2]]]); if (V) { ctx.fillStyle = cssc(shc(j % 2 ? [206, 62, 56] : [244, 236, 214], fuera ? -.12 : -.4)); ctx.fill(V); } }
  const p = PJ(x, Ya - 8, z); ctx.fillStyle = 'rgb(226,220,206)'; ctx.beginPath(); ctx.arc(p[0], p[1], 2.6 * PS(z), 0, TAU); ctx.fill(); }
/* EL VELADOR: una mesa redonda de terraza a la medida del elenco (tablero de mármol a o.alto = 38 cm, pie de hierro con tres patas). La base, en
   (x, altura y, z). o.r (32), o.tazas (n tazas de café encima), o.encima(x, yTablero, z) (lo que la escena ponga encima), o.sombrilla (la abre encima) */
function veladorCV(x, y, z, o = {}) { if (z - CAM.z < 30) return; const r = o.r ?? 32, alto = o.alto ?? CAR_PLAZA_CV.terraza.alto, Y = -(y || 0), s = PS(z), hierro = [52, 96, 80], px = 1 / U;
  pzSombra(x - r * .8, x + r * .8, z - r * .5, z + r * .5, { y: Y, r: 10, a: .38, round: true });
  for (let k = 0; k < 3; k++) { const a = k / 3 * TAU + .5; carLineaCV([x, Y - 7, z], [x + Math.cos(a) * r * .66, Y, z + Math.sin(a) * r * .66], 2.2, cssc(shc(hierro, -.15))); }
  cil3([x, Y - 5, z], [x, Y - alto + 2, z], 2.4, hierro, { shine: .6 });
  const E = (yy, rr) => poly3(ellP(x, z, rr, rr, 22).map(([a, b]) => [a, yy, b])), C = E(Y - alto + 3.2, r), T = E(Y - alto, r);
  if (C) { ctx.fillStyle = 'rgb(150,146,140)'; ctx.fill(C); } if (T) { ctx.fillStyle = 'rgb(240,236,228)'; ctx.fill(T); ctx.strokeStyle = 'rgba(120,112,104,.7)'; ctx.lineWidth = Math.max(px * .7, .8 * s); ctx.stroke(T);
    ctx.save(); ctx.clip(T); ctx.strokeStyle = 'rgba(150,150,160,.35)'; ctx.lineWidth = Math.max(px * .6, .5 * s); ctx.beginPath(); for (let k = 0; k < 4; k++) { const a = PJ(x - r + hsh(k, 61) * r * 1.6, Y - alto, z - r + hsh(k, 62) * r), b = PJ(x - r + hsh(k, 63) * r * 2, Y - alto, z + hsh(k, 64) * r); ctx.moveTo(a[0], a[1]); ctx.lineTo(b[0], b[1]); } ctx.stroke(); ctx.restore(); }
  for (let k = 0; k < (o.tazas ?? 0); k++) { const a = k * 2.2 + .6; carEnCV(x + Math.cos(a) * r * .5, (y || 0) + alto, z + Math.sin(a) * r * .42, {}, g => { g.fillStyle = 'rgb(226,222,214)'; g.beginPath(); g.ellipse(0, -.4, 5, 1.5, 0, 0, TAU); g.fill(); g.fillStyle = 'rgb(250,248,242)'; g.beginPath(); g.moveTo(-3, -4.4); g.lineTo(3, -4.4); g.lineTo(2.3, -.6); g.lineTo(-2.3, -.6); g.closePath(); g.fill(); g.fillStyle = 'rgb(84,50,30)'; g.beginPath(); g.ellipse(0, -4.4, 3, .9, 0, 0, TAU); g.fill(); g.strokeStyle = 'rgb(236,232,224)'; g.lineWidth = .7; g.beginPath(); g.arc(3.5, -2.8, 1.3, -1.2, 1.4); g.stroke(); }); }
  if (o.encima) o.encima(x, (y || 0) + alto, z);
  if (o.sombrilla) carSombrillaCV(x, y, z, { desde: alto }); }
/* LA TERRAZA: el velador de CVV.TERRAZA con sus cuatro sillas y su sombrilla. o.sombrilla: false · o.tazas (3) · o.encima (ver veladorCV) */
function terrazaCV(put_, t, o = {}) { const T = CVV.TERRAZA, [mx, mz] = T.mesa, D = CAR_PLAZA_CV.terraza.dir;
  T.sillas.forEach(([x, z], i) => put_(z + 10.5, () => sillaCV(x, z, { dir: D[i] || 'frente' })));
  put_(mz, () => veladorCV(mx, 0, mz, { tazas: o.tazas ?? 3, encima: o.encima }));
  if (o.sombrilla !== false) put_(mz - 97, () => carSombrillaCV(mx, 0, mz, { desde: CAR_PLAZA_CV.terraza.alto })); }
/* EL POSTE DE LA PARADA DEL SIETE (como paradaPoste de «Sin sustos»): el disco naranja con el 7 y el cartel ALMAGRE ⇄ REJILLA, con su pie */
function paradaPosteCV(x, z, o = {}) { if (z - CAM.z < 30) return; const b = PJ(x, 0, z), p = PJ(x, -250, z), s = PS(z);
  pzSombra(x - 12, x + 12, z - 7, z + 7, { r: 8, a: .4, round: true }); cil3([x, 0, z], [x, -6, z], 11, [70, 74, 80], { shine: .3 }); cil3([x, -6, z], [x, -252, z], 2.4, [84, 88, 96], { shine: .6 });
  ctx.fillStyle = 'rgb(120,70,30)'; ctx.beginPath(); ctx.arc(p[0], p[1], 24 * s, 0, TAU); ctx.fill(); ctx.fillStyle = 'rgb(232,150,56)'; ctx.beginPath(); ctx.arc(p[0], p[1], 22 * s, 0, TAU); ctx.fill(); ctx.strokeStyle = 'rgb(255,246,226)'; ctx.lineWidth = Math.max(.6 / U, 1.6 * s); ctx.beginPath(); ctx.arc(p[0], p[1], 18.5 * s, 0, TAU); ctx.stroke();
  ctx.fillStyle = 'rgb(255,246,226)'; ctx.font = `700 ${Math.max(4, 26 * s)}px "Bebas Neue", sans-serif`; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText('7', p[0], p[1] + 1.4 * s);
  ctx.fillStyle = 'rgb(120,70,30)'; ctx.fillRect(p[0] - 33 * s, p[1] + 27 * s, 66 * s, 24 * s); ctx.fillStyle = 'rgb(246,236,210)'; ctx.fillRect(p[0] - 31.5 * s, p[1] + 28.5 * s, 63 * s, 21 * s); ctx.fillStyle = 'rgb(120,60,40)'; ctx.font = `700 ${Math.max(3, 8.4 * s)}px "Josefin Sans", sans-serif`; ctx.fillText('ALMAGRE ⇄', p[0], p[1] + 34.5 * s); ctx.fillText('REJILLA', p[0], p[1] + 44 * s);
  /* el horario, en su marco */ ctx.fillStyle = 'rgb(84,88,96)'; ctx.fillRect(p[0] - 13 * s, p[1] + 78 * s, 26 * s, 34 * s); ctx.fillStyle = 'rgb(240,238,230)'; ctx.fillRect(p[0] - 11 * s, p[1] + 80 * s, 22 * s, 30 * s); ctx.fillStyle = 'rgba(60,60,70,.7)'; for (let k = 0; k < 6; k++) ctx.fillRect(p[0] - 8.5 * s, p[1] + (84 + k * 4.2) * s, (10 + hsh(k, 5) * 7) * s, 1.3 * s); }
/* EL TABLADO DEL CONCURSO (CVV.TABLADO: x ±430, z 730…870, 60 de alto; quien sube va con y: 60 y z ≈ 800): tarima de tablas, faldón rojo con su
   galón, dos mástiles con la pancarta «CONCURSO DE DISFRACES» y banderines, y una escalerita a la izquierda (CAR_PLAZA_CV.subida). Entra en la lista en
   dos veces: el cuerpo, por detrás (z1 + .5: después de la fuente y antes de quien esté subido), y el faldón, por delante (z0 − .2: tapa la placa de
   la fuente). o.texto, o.pancarta: false, o.escalera: false */
function tabladoCV(put_, t, o = {}) { const B = CVV.TABLADO, { x0, x1, z0, z1 } = B, h = B.alto, rojo = [176, 44, 56], tabla = [190, 146, 98], pz = z1 - 8, ph = 386, px = 1 / U;
  put_(z1 + .5, () => { if (z1 - CAM.z < 40) return; pzSombra(x0, x1, z0, z1, { r: 28, a: .42 });
    box3({ x0, x1, y0: -h, y1: 0, z0, z1 }, { top: tabla, left: shc(rojo, -.3), right: shc(rojo, -.3) });
    ctx.strokeStyle = 'rgba(84,54,32,.42)'; ctx.lineWidth = Math.max(px * .6, .8 * PS(z0 + 60)); ctx.beginPath(); for (let z = z0 + 17.5; z < z1; z += 17.5) { if (z - CAM.z < 20) continue; const a = PJ(x0, -h, z), b = PJ(x1, -h, z); ctx.moveTo(a[0], a[1]); ctx.lineTo(b[0], b[1]); } ctx.stroke();
    ctx.beginPath(); for (let k = 0; k < 24; k++) { const z = z0 + (k % 8) * 17.5, x = x0 + 40 + hsh(k, 91) * (x1 - x0 - 80); if (z - CAM.z < 20) continue; const a = PJ(x, -h, z), b = PJ(x, -h, z + 17.5); ctx.moveTo(a[0], a[1]); ctx.lineTo(b[0], b[1]); } ctx.stroke();
    for (const mx of [x0 + 14, x1 - 14]) { cil3([mx, -h, pz], [mx, -ph, pz], 3.6, [230, 222, 206], { shine: .5 }); const p = PJ(mx, -ph - 5, pz); ctx.fillStyle = 'rgb(240,196,70)'; ctx.beginPath(); ctx.arc(p[0], p[1], 6.5 * PS(pz), 0, TAU); ctx.fill(); }
    carBanderinesCV(t, [x0 + 14, -ph + 6, pz], [x1 - 14, -ph + 6, pz], 30, 26, 30);
    if (o.pancarta !== false) { const s = PS(pz), a = PJ(-290, -330, pz), b = PJ(290, -266, pz), w = b[0] - a[0], hh = b[1] - a[1], sw = Math.sin(t * 1.2) * 2.4 * s; ctx.strokeStyle = 'rgba(60,50,46,.85)'; ctx.lineWidth = px; ctx.beginPath();
      for (const [mx, sx] of [[x0 + 14, -1], [x1 - 14, 1]]) { const q = PJ(mx, -338, pz), r = PJ(mx, -262, pz); ctx.moveTo(q[0], q[1]); ctx.lineTo(sx < 0 ? a[0] : b[0], a[1]); ctx.moveTo(r[0], r[1]); ctx.lineTo((sx < 0 ? a[0] : b[0]) + sw, b[1]); } ctx.stroke();
      ctx.fillStyle = 'rgb(250,240,214)'; ctx.beginPath(); ctx.moveTo(a[0], a[1]); ctx.lineTo(b[0], a[1]); ctx.lineTo(b[0] + sw, b[1]); ctx.quadraticCurveTo((a[0] + b[0]) / 2 + sw, b[1] + 6 * s, a[0] + sw, b[1]); ctx.closePath(); ctx.fill();
      ctx.strokeStyle = cssc(rojo); ctx.lineWidth = Math.max(px, 3 * s); ctx.strokeRect(a[0] + 5 * s + sw * .5, a[1] + 5 * s, w - 10 * s, hh - 9 * s); ctx.fillStyle = cssc(shc(rojo, -.1)); ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.font = `${Math.max(4, 50 * s)}px "Bebas Neue", sans-serif`; ctx.fillText(o.texto || 'CONCURSO DE DISFRACES', (a[0] + b[0]) / 2 + sw * .5, (a[1] + b[1]) / 2 + 3 * s, w - 30 * s); } });
  put_(z0 - .2, () => { const F = z0 - .4; if (F - CAM.z < 40) return; const s = PS(F), a = PJ(x0, -h, F), b = PJ(x1, 0, F), w = b[0] - a[0], hh = b[1] - a[1], g = ctx.createLinearGradient(0, a[1], 0, b[1]); g.addColorStop(0, cssc(shc(rojo, .06))); g.addColorStop(1, cssc(shc(rojo, -.3))); ctx.fillStyle = g; ctx.fillRect(a[0], a[1], w, hh);
    ctx.strokeStyle = 'rgba(70,10,24,.4)'; ctx.lineWidth = Math.max(px * .7, 2 * s); ctx.beginPath(); for (let x = x0 + 26; x < x1 - 4; x += 26) { const q = PJ(x, 0, F)[0]; ctx.moveTo(q, a[1] + 8 * s); ctx.lineTo(q, b[1]); } ctx.stroke();
    ctx.fillStyle = 'rgb(236,190,80)'; ctx.fillRect(a[0], a[1] + 5 * s, w, 3.4 * s); ctx.fillStyle = cssc(shc(tabla, .12)); ctx.fillRect(a[0] - s, a[1] - 1.5 * s, w + 2 * s, 4.5 * s);
    for (let i = 0, n = 34; i < n; i++) { const xa = a[0] + w * i / n, xb = a[0] + w * (i + 1) / n; ctx.fillStyle = cssc(CAR_COL_CV[(i * 5 + 1) % 6]); ctx.beginPath(); ctx.moveTo(xa, a[1] + 8.4 * s); ctx.lineTo(xb, a[1] + 8.4 * s); ctx.lineTo((xa + xb) / 2, a[1] + 22 * s); ctx.closePath(); ctx.fill(); } });
  if (o.escalera !== false) { const E = CAR_PLAZA_CV.subida; put_(z0 - 36.2, () => { pzSombra(E.x0, E.x1, z0 - 36, z0, { r: 10, a: .32 }); for (let k = 0; k < 2; k++) box3({ x0: E.x0, x1: E.x1, y0: -20 * (k + 1), y1: 0, z0: z0 - 36 + k * 18, z1: z0 - 18 + k * 18 }, { front: shc(tabla, -.28), top: shc(tabla, .04), left: shc(tabla, -.4), right: shc(tabla, -.34) }); }); } }
/* LA CHARANGA, en el quiosco de la música (se llama dentro del gancho `kiosco` de la plaza): un banco corrido y, subidos a él, cuatro vecinos:
   trompeta, bombo, platillos y trompeta. k: 0…1: con k < .15 están, pero con los instrumentos bajados (la charanga se corta). Se mueven con el compás */
function charangaCV(t, k = 1) { const C = CAR_PLAZA_CV.charanga, K = PZ.KI, z = C.z; if (z - CAM.z < 60) return; const toca = k >= .15, M = carCompasCV(t), s = PS(z), px = 1 / U;
  box3({ x0: K.x - 196, x1: K.x + 196, y0: -C.y, y1: -K.h, z0: z - 36, z1: z + 36 }, { front: [196, 60, 54], top: [226, 200, 160], left: [150, 44, 40], right: [150, 44, 40] });
  { const a = PJ(K.x - 196, -C.y + 9, z - 36.5), b = PJ(K.x + 196, -C.y + 13, z - 36.5); ctx.fillStyle = 'rgb(244,232,200)'; ctx.fillRect(a[0], a[1], b[0] - a[0], b[1] - a[1]); }
  C.musicos.forEach(([id, x, que], i) => { if (!ELENCO[id]) return; const flip = i === 0, dir = flip ? -1 : 1, bote = toca ? Math.abs(Math.sin((M.b + (i % 2) * .5) * PI)) * 4 * k : 0, y = C.y + bote, f = { blink: blinkAt(t, 30 + i), happy: toca && que !== 'trompeta' }, c = elencoCanvas(id, f), hc = c.height * ELENCO[id].cell;
    pxDraw(id, f, x, y, z, { flip });
    const g = PJ(x, -y, z - 2), X = dx => g[0] + dx * s, Y = dy => g[1] - dy * s, oro = 'rgb(236,190,70)', oro2 = 'rgb(168,120,34)';
    if (que === 'bombo') { const m = toca ? Math.exp(-7 * M.b) : 0, R = 17 * s * (1 + .05 * m), cx = X(15), cy = Y(hc * .42); ctx.fillStyle = 'rgb(176,44,56)'; ctx.beginPath(); ctx.ellipse(cx - 5 * s, cy, R * .8, R, 0, 0, TAU); ctx.fill(); ctx.fillStyle = 'rgb(250,244,230)'; ctx.beginPath(); ctx.ellipse(cx, cy, R * .78, R * .98, 0, 0, TAU); ctx.fill(); ctx.strokeStyle = 'rgb(214,160,60)'; ctx.lineWidth = Math.max(px, 2 * s); ctx.stroke();
      ctx.fillStyle = 'rgb(176,44,56)'; ctx.font = `${Math.max(3, 15 * s)}px "Bebas Neue", sans-serif`; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText('A', cx, cy + s);
      const mx = cx + R * .2 + (1 - m) * 12 * s, my = cy - R * .2 - (1 - m) * 9 * s; ctx.strokeStyle = 'rgb(120,84,50)'; ctx.lineWidth = Math.max(px, 1.6 * s); ctx.beginPath(); ctx.moveTo(X(3), Y(hc * .5)); ctx.lineTo(mx, my); ctx.stroke(); ctx.fillStyle = 'rgb(236,226,206)'; ctx.beginPath(); ctx.arc(mx, my, 3.4 * s, 0, TAU); ctx.fill(); }
    else if (que === 'platillos') { const off = (M.b + .5) % 1, m = toca ? Math.exp(-7 * off) : 0, d = toca ? (3 + (1 - m) * 13) : 15, cy = Y(hc * (toca ? .56 : .34)); for (const sx of [-1, 1]) { ctx.fillStyle = oro; ctx.beginPath(); ctx.ellipse(X(sx * d), cy, 4 * s, 12 * s, sx * .12, 0, TAU); ctx.fill(); ctx.strokeStyle = oro2; ctx.lineWidth = Math.max(px * .7, .8 * s); ctx.stroke(); ctx.fillStyle = 'rgba(255,250,220,.7)'; ctx.beginPath(); ctx.ellipse(X(sx * d) - s, cy - 3 * s, 1.2 * s, 5 * s, sx * .12, 0, TAU); ctx.fill(); }
      if (m > .45) { ctx.strokeStyle = `rgba(255,244,190,${m})`; ctx.lineWidth = Math.max(px, 1.2 * s); ctx.beginPath(); for (let q = 0; q < 5; q++) { const an = -PI / 2 + (q - 2) * .5; ctx.moveTo(X(0) + Math.cos(an) * 9 * s, cy - 6 * s + Math.sin(an) * 9 * s); ctx.lineTo(X(0) + Math.cos(an) * 17 * s, cy - 6 * s + Math.sin(an) * 17 * s); } ctx.stroke(); } }
    else { const an = toca ? -.2 - .14 * Math.sin((M.u + i * .25) * TAU) : .55, bx = X(dir * 7), by = Y(hc * .5), L = 27 * s, ux = dir * Math.cos(an), uy = Math.sin(an), ex = bx + ux * L, ey = by + uy * L;
      ctx.strokeStyle = oro; ctx.lineWidth = Math.max(px, 3 * s); ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(bx, by); ctx.lineTo(ex, ey); ctx.stroke(); ctx.lineCap = 'butt';
      ctx.fillStyle = oro; ctx.beginPath(); ctx.moveTo(ex - ux * 8 * s, ey - uy * 8 * s); ctx.lineTo(ex - uy * 7.5 * s, ey + ux * 7.5 * s); ctx.lineTo(ex + uy * 7.5 * s, ey - ux * 7.5 * s); ctx.closePath(); ctx.fill();
      ctx.fillStyle = oro2; for (let q = 0; q < 3; q++) { const u = .32 + q * .14; ctx.fillRect(lerp(bx, ex, u) - 1.2 * s, lerp(by, ey, u) - 5.4 * s, 2.4 * s, 4 * s); }
      if (toca && k > .5) for (let q = 0; q < 2; q++) { const a = (M.b + q * .5 + i * .3) % 1, qx = ex + dir * (8 + a * 26) * s + Math.sin(a * 6 + i) * 4 * s, qy = ey - (8 + a * 40) * s; ctx.globalAlpha = 1 - a; ctx.fillStyle = cssc(shc(CAR_COL_CV[(M.k + q + i * 2) % 6], -.15)); ctx.beginPath(); ctx.ellipse(qx, qy, 3.4 * s, 2.6 * s, -.4, 0, TAU); ctx.fill(); ctx.fillRect(qx + 2.2 * s, qy - 11 * s, 1.3 * s, 11 * s); ctx.fillRect(qx + 2.2 * s, qy - 11 * s, 5 * s, 2.2 * s); ctx.globalAlpha = 1; } } }); }
/* LA GENTE DEL FONDO: cinco vecinos que no salen en la historia, paseando despacio por detrás de la fuente, cada uno por su calle, con un gorro de
   cucurucho. ramiros: los n primeros llevan fedora de cartón (disfrazCV, del agente A). [id, z, x de ida, x de vuelta, cm/s, fase] */
const CAR_GENTE_CV = [['brote', 1425, -1120, -330, 36, 0], ['tempano', 1490, 330, 1220, 30, .4], ['aguada', 1612, -520, 520, 42, .7], ['beige', 1285, 1320, 2150, 33, .2], ['botones', 1575, -2360, -1580, 38, .55]];
function carGorroCV(id, f, x, y, z, o, i) { if (z - CAM.z < 15) return; const C = coronaTP(id, f, x, y, z, o), c = C.cell, w = clamp(Math.round(C.w * .42), 3, 8) * c, h = Math.round(w * 1.2), col = CAR_COL_CV[(i * 2) % 6], col2 = CAR_COL_CV[(i * 2 + 3) % 6], bx = Math.round(C.x), by = Math.round(C.y + c);
  ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.beginPath(); ctx.moveTo(bx - w / 2, by); ctx.lineTo(bx + w / 2, by); ctx.lineTo(bx, by - h); ctx.closePath(); ctx.fillStyle = cssc(col); ctx.fill(); ctx.save(); ctx.clip(); ctx.fillStyle = cssc(col2); ctx.fillRect(bx - w, by - h * .42, w * 2, h * .16); ctx.fillRect(bx - w, by - h * .76, w * 2, h * .14); ctx.restore();
  ctx.fillStyle = 'rgb(250,246,236)'; ctx.fillRect(bx - c, by - h - c, c * 2, c * 2); ctx.restore(); T0(); }
function carGenteCV(put_, t, k, ramiros = 0) { const n = Math.round(CAR_GENTE_CV.length * clamp(k));
  CAR_GENTE_CV.slice(0, n).forEach(([id, z, xa, xb, v, ph], i) => { if (!ELENCO[id]) return; const tw = (xb - xa) / v, T = 2 * (tw + 3), ta = (((t / T + ph) % 1) + 1) % 1 * T;
    let x, flip, anda = true; if (ta < tw) { x = xa + v * ta; flip = false; } else if (ta < tw + 3) { x = xb; flip = true; anda = false; } else if (ta < 2 * tw + 3) { x = xb - v * (ta - tw - 3); flip = true; } else { x = xa; flip = false; anda = false; }
    const f = { blink: blinkAt(t, 40 + i), ...(anda ? andarTP(t + i * .13, .38) : {}) };
    if (i < ramiros && typeof disfrazCV === 'function') disfrazCV(put_, t, id, f, x, z, { flip });
    else actor(put_, id, f, x, 0, z, { flip, noMark: true, after: () => carGorroCV(id, f, x, 0, z, { flip }, i) }); }); }
/* la tarde: el cielo dorado (un degradado sobre el cielo de la plaza, desde lo alto hasta donde acaba el adoquín, con el resplandor del sol a la
   izquierda) y las sombras largas de las farolas, los naranjos, el quiosco y la fuente sobre el adoquín */
function carCieloTardeCV() { const yb = PJ(0, 0, PZ.ZA + 520)[1] + 1; if (yb < -500) return; const hp = Math.min(H, Math.ceil(yb * U + H / 2 + SHY) + 1); if (hp < 2) return;
  /* (se pinta en un lienzo aparte y se guarda mientras no cambien el tamaño ni la altura del horizonte: en un plano fijo, cada cuadro es una copia opaca,
     0,4 ms; el degradado directo a media pantalla costaba 2 ms. No es estado de la película: solo depende de la cámara) */
  const hq = Math.ceil(hp / 8) * 8;   /* (de ocho en ocho píxeles: en un empujón de cámara no se repinta en cada cuadro) */
  let C = CARX_CV.cielo; if (!C || C.width !== W || C.hp !== hq) { if (!C || C.width !== W || C.height < hq) { C = CARX_CV.cielo = mk(W, hq); } C.hp = hq; const g = C.getContext('2d'), k = H / 1000, gr = g.createLinearGradient(0, 0, 0, hq); gr.addColorStop(0, 'rgb(132,158,210)'); gr.addColorStop(.45, 'rgb(160,168,204)'); gr.addColorStop(.66, 'rgb(214,182,180)'); gr.addColorStop(.86, 'rgb(250,194,138)'); gr.addColorStop(1, 'rgb(255,228,162)'); g.fillStyle = gr; g.fillRect(0, 0, W, hq);
    /* tres nubes largas, encendidas por debajo, y el resplandor del sol, bajo, a la izquierda */ for (let i = 0; i < 3; i++) { const x = W * (.16 + .34 * i + .1 * hsh(i, 51)), y = hq * (.22 + .2 * i), w = (230 + 150 * hsh(i, 53)) * k; g.fillStyle = 'rgba(244,200,180,.8)'; g.beginPath(); g.ellipse(x, y, w, (11 + 5 * hsh(i, 54)) * k, 0, 0, TAU); g.fill(); g.fillStyle = 'rgba(255,234,208,.8)'; g.beginPath(); g.ellipse(x + w * .2, y - 6 * k, w * .55, 7 * k, 0, 0, TAU); g.fill(); }
    const sx = W * .26, r = 380 * k, rg = g.createRadialGradient(sx, hq, 0, sx, hq, r); rg.addColorStop(0, 'rgba(255,250,222,.75)'); rg.addColorStop(1, 'rgba(255,236,180,0)'); g.fillStyle = rg; g.fillRect(sx - r, hq - r, r * 2, r); }
  ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.drawImage(C, 0, 0, W, hp, 0, 0, W, hp); ctx.restore(); T0(); }
function carSombrasTardeCV() { const col = 'rgba(52,34,60,.17)', tira = (x, z, w, L) => { const Q = poly3([[x, -.3, z - w], [x, -.3, z + w], [x + L, -.3, z + L * .2 + w * 1.6], [x + L, -.3, z + L * .2 - w * 1.6]]); if (Q) { ctx.fillStyle = col; ctx.fill(Q); } };
  for (const [x, z] of PZ.LAMPS) tira(x, z, 5, 760); for (const [x, z] of PZ.TREES) { tira(x, z, 9, 520); pzSombra(x + 520, x + 1180, z + 60, z + 250, { r: 30, a: .17, round: true, col: [52, 34, 60] }); }
  pzSombra(PZ.KI.x + 240, PZ.KI.x + 1000, PZ.KI.z - 150, PZ.KI.z + 330, { r: 40, a: .17, col: [52, 34, 60] }); tira(PZ.FU.x, PZ.FU.z, 22, 560);
  const M = CAR_PLAZA_CV.mastil; tira(M[0], M[1], 4, 700); }
/* LA PLAZA MAYOR EN MARTES DE CARNAVAL (ver la cabecera). Llama a plazaRR (dia 'siete', sin su atrezo) y la viste */
function plazaCV(t, o = {}) { CARX_CV.tapa = o.bus ? { x0: (o.bus.x ?? CVV.PARADA.bus[0]) - 560, x1: (o.bus.x ?? CVV.PARADA.bus[0]) + 560, y0: -312, z: o.bus.z ?? CVV.PARADA.bus[1] } : null; const hora = CAR_HORAS_CV[o.hora] ? o.hora : 'manana', Hh = CAR_HORAS_CV[hora], N = clamp(o.night ?? Hh.night), V = CVV, tarde = hora === 'tarde', noche = hora === 'noche';
  const suelo = clamp(carOpCV(o.suelo, Hh.suelo)), aire = clamp(carOpCV(o.confeti, Hh.confeti)), faOn = clamp(o.farolillosOn ?? sm((N - .25) / .4)), cha = clamp(carOpCV(o.charanga, noche ? 0 : 1)), gen = clamp(carOpCV(o.gente, noche ? .4 : 1)), tab = o.tablado ?? tarde, parada = carOpCV(o.parada, 1) > 0;
  plazaRR(t, { dia: 'siete', mesa: false, atril: false, sillitas: false, decretos: 0, cajones: 0, rejilla: 0, silla: null, hour: o.hour ?? Hh.hour, night: N, lit: o.lit ?? Hh.lit, fiesta: true, kiosco: cha > 0 ? () => charangaCV(t, cha) : o.kiosco, fx: o.fx,
    items: (put_, tt) => {
      if (tarde && o.cielo !== false) put_(1e5, carCieloTardeCV);
      put_(9000, () => { if (tarde && o.cielo !== false) carSombrasTardeCV(); carSueloCV(suelo); });
      if (carOpCV(o.guirnaldas, 1) > 0) guirnaldasCV(put_, t);
      if (carOpCV(o.farolillos, 1) > 0) farolillosCV(put_, t, faOn, parada);
      if (carOpCV(o.puesto, 1) > 0) puestoCV(put_, t, { vacio: o.puestoVacio ?? (tarde || noche), luz: faOn });
      if (carOpCV(o.terraza, 1) > 0) terrazaCV(put_, t, typeof o.terraza === 'object' ? o.terraza : {});
      if (parada) { const P = V.PARADA.poste; put_(P[1], () => paradaPosteCV(P[0], P[1])); }
      if (tab) tabladoCV(put_, t, typeof tab === 'object' ? tab : {});
      if (gen > 0) carGenteCV(put_, t, gen, o.ramiros ?? 0);
      if (o.bus) { const b = o.bus, bz = b.z ?? V.PARADA.bus[1], bx = b.x ?? V.PARADA.bus[0], dir = b.dir ?? -1; put_(bz, () => { ssBus(t, bx, bz, { dir, door: b.puerta ?? 0, v: b.v ?? 0, lights: b.luces ?? (N > .5 ? .6 : 0), inside: b.dentro ?? (N > .5 ? .7 : .25), night: N > .5 }); if (b.encima) b.encima(bx - SSX.busL.L / 2, dir); }); }
      if (aire > 0) carAireCV(put_, t, aire);
      if (o.items) o.items(put_, tt); } }); }

/* ===================================================================== EL PARQUE DEL ESTANQUE ===================================================================== */
/* los patos del estanque cuando la escena no dice dónde están: cuatro (el último, una cría) que dan vueltas despacio delante del banco */
const carPatosCV = t => [0, 1, 2, 3].map(i => { const a = t * (.1 + .03 * i) + i * 1.9; return { x: [520, 900, 860, 320][i] + Math.cos(a) * [150, 120, 190, 110][i], z: [930, 1010, 1180, 1090][i] + Math.sin(a) * 46, dir: Math.sin(a) < 0 ? 1 : -1, cria: i === 3 }; });
/* una paloma del parque, picoteando en su rincón */
function carPalomaCV(t, x0, z0, i) { const ph = t * (.22 + .08 * hsh(i, 4)) + i * 2.3, x = x0 + Math.cos(ph) * 34, z = z0 + Math.sin(ph) * 14, dir = Math.sin(ph) < 0 ? 1 : -1, pica = Math.sin(t * 2.4 + i * 3) > .5; if (z - CAM.z < 30) return;
  const p = PJ(x, 0, z), s = PS(z), c = [[104, 108, 120], [128, 124, 132], [150, 142, 138]][i % 3]; ctx.fillStyle = 'rgba(30,26,34,.28)'; ctx.beginPath(); ctx.ellipse(p[0], p[1], 10 * s, 3 * s, 0, 0, TAU); ctx.fill();
  ctx.fillStyle = cssc(c); ctx.beginPath(); ctx.ellipse(p[0], p[1] - 8 * s, 11 * s, 7 * s, 0, 0, TAU); ctx.fill(); ctx.fillStyle = cssc(shc(c, -.22)); ctx.beginPath(); ctx.moveTo(p[0] - dir * 8 * s, p[1] - 9 * s); ctx.lineTo(p[0] - dir * 17 * s, p[1] - 7 * s); ctx.lineTo(p[0] - dir * 15 * s, p[1] - 3 * s); ctx.closePath(); ctx.fill();
  const hx = p[0] + dir * 9 * s, hy = p[1] - (pica ? 6 : 15) * s; ctx.fillStyle = 'rgb(70,84,112)'; ctx.beginPath(); ctx.arc(hx, hy, 4.2 * s, 0, TAU); ctx.fill(); ctx.fillStyle = 'rgb(230,170,60)'; ctx.fillRect(hx + (dir > 0 ? 3.5 * s : -6.5 * s), hy - .8 * s, 3 * s, 1.6 * s);
  ctx.fillStyle = 'rgb(200,90,70)'; ctx.fillRect(p[0] - 3 * s, p[1] - 2 * s, 1.5 * s, 3 * s); ctx.fillRect(p[0] + 2 * s, p[1] - 2 * s, 1.5 * s, 3 * s); }
/* un put_ que recorta lo que se dibuje por la superficie del agua a la profundidad z (para quien entra en el estanque: va con y negativa, p. ej.
   CAR_PARQUE_CV.fondo): const putA = enAguaCV(put_, 860); copiaCV(putA, t, x, 860, { y: -22 }) */
function enAguaCV(put_, z, yAgua = CAR_PARQUE_CV.agua) { return (zz, f) => put_(zz, () => { const ly = pxFoot(0, yAgua, z ?? zz)[1]; ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.beginPath(); ctx.rect(-10, -10, W + 20, Math.max(0, ly + 10)); ctx.clip(); T0(); f(); ctx.restore(); T0(); }); }
/* EL PARQUE DEL ESTANQUE, de día (drawParque, sin Teo ni Ramiro con sus patitos). La lista de profundidad de drawParque no tiene gancho, pero su
   flush() vacía la lista entera: lo que se apunta ANTES de llamarlo se ordena y se pinta con lo suyo (bancos, farolas, juncos). Así que o.items(put_, t)
   funciona como en cualquier decorado. o.patos: [{ x, z, dir (−1 mira a la izquierda), cria, cuac }] | false (por defecto, cuatro que nadan solos; los
   tres primeros se reflejan en el agua) · o.palomas (3; false o 0 para quitarlas) · o.ondas: [{ x, z, t0, k }] (anillos; duran 4 s) · o.fx(t) */
function parqueCV(t, o = {}) { const lejos = { x: 1e6, z: 880, f: {}, k: 1, flip: false, bob: 0 }, propio = !Array.isArray(o.patos), L = o.patos === false ? [] : propio ? carPatosCV(t) : o.patos;
  const D = i => { const d = L[i]; return d ? { x: d.x, z: d.z, f: { chick: !!d.cria, quack: !!d.cuac, blink: (t * .3 + i * .37) % 1 < .05 }, k: d.k ?? (d.cria ? .55 : 1), flip: (d.dir ?? 1) < 0, bob: Math.sin(t * 2.2 + i * 1.3) } : lejos; };
  const R = []; L.forEach((d, i) => { for (let k = 0; k < 3; k++) { const ts = Math.floor(t / 1.1) * 1.1 - k * 1.1 + i * .3, q = propio ? carPatosCV(ts)[i] : d; R.push([ts, q.x - 18 * (q.dir ?? 1), q.z, d.cria ? .25 : .4]); } });
  for (const w of o.ondas || []) R.push([w.t0, w.x, w.z, w.k ?? .45]);
  for (let i = 3; i < L.length; i++) { const d = D(i); put(d.z, () => { const c = pxCell('ramiro', d.z, d.k), [fx, fy] = pxFoot(d.x, 0, d.z); pxBlit(elencoCanvas('ramiro', d.f), fx, fy + Math.round(d.bob) * c, c, { flip: d.flip, crop: 6 + 11 }); }); }
  const np = o.palomas === false ? 0 : (o.palomas ?? 3); [[430, 520], [1010, 590], [240, 610], [1300, 500], [820, 470]].slice(0, np).forEach(([x, z], i) => put(z, () => carPalomaCV(t, x, z, i)));
  if (o.items) o.items(put, t);
  drawParque(t, { teo: () => ({ hide: true }), duck: (tt, i) => D(i), rings: () => R });
  if (o.fx) o.fx(t); }

/* ===================================================================== LA COCINA DE BRASA Y BRUMA ===================================================================== */
/* EL AIRE CALIENTE QUE TIEMBLA sobre (x, altura y, z): hilos que suben culebreando y un vaho tibio (como calorTN, con fuerza). o.a (0…1), o.k
   (tamaño), o.alto (70 cm), o.ancho (52 cm), o.n (7 hilos). Sin ctx.filter */
function calorCV(t, x, y, z, o = {}) { const A = clamp(o.a ?? 1); if (A <= .01 || z - CAM.z < 15) return; const p = toPx(PJ(x, -(y || 0), z)), u = PS(z) * U * (o.k ?? 1), Hh = (o.alto ?? 70) * u, n = o.n ?? 7, an = (o.ancho ?? 52) * u;
  ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.translate(p[0], p[1]); ctx.lineCap = 'round';
  { const g = ctx.createRadialGradient(0, -Hh * .3, 0, 0, -Hh * .3, Hh * .8); g.addColorStop(0, `rgba(255,206,150,${.2 * A})`); g.addColorStop(1, 'rgba(255,206,150,0)'); ctx.fillStyle = g; ctx.fillRect(-Hh, -Hh * 1.1, Hh * 2, Hh * 1.4); }
  for (let i = 0; i < n; i++) { const x0 = (i - (n - 1) / 2) * an / n, ph = t * (2.4 + hsh(i, 1.3) * 1.2) + i * 1.9, M = 12, pts = []; for (let j = 0; j <= M; j++) { const f = j / M; pts.push([x0 + Math.sin(f * 7.5 - ph * 2.2 + i) * (1.6 + f * 4.6) * u + Math.sin(ph * .7 + i) * 2 * u * f, -f * Hh * (.78 + .22 * hsh(i, 4.4))]); }
    for (let j = 0; j < M; j++) { const f = (j + .5) / M, al = Math.sin(f * PI) * (.5 + .5 * Math.sin(ph * 1.3 + j * .6)) * A; if (al < .04) continue;
      ctx.strokeStyle = `rgba(90,60,40,${.2 * al})`; ctx.lineWidth = Math.max(1, 1.1 * u); ctx.beginPath(); ctx.moveTo(pts[j][0] + 1.2 * u, pts[j][1]); ctx.lineTo(pts[j + 1][0] + 1.2 * u, pts[j + 1][1]); ctx.stroke();
      ctx.strokeStyle = `rgba(255,244,226,${.62 * al})`; ctx.lineWidth = Math.max(1, 1.2 * u); ctx.beginPath(); ctx.moveTo(pts[j][0], pts[j][1]); ctx.lineTo(pts[j + 1][0], pts[j + 1][1]); ctx.stroke(); } }
  ctx.restore(); T0(); }
/* la mesa baja de Rosa (CAR_COCINA_CV.mesa: madera de obrador, 34 cm de alto: a la medida del elenco; el fogón y el pase miden 90 y 95) */
function carMesaCV() { const M = CAR_COCINA_CV.mesa, m = [176, 132, 88]; if (M.z1 - CAM.z < 20) return; if (typeof sombraContacto === 'function') sombraContacto(M.x0, M.x1, M.z0, M.z1, { r: 10, a: .4, n: 1 });
  for (const [px, pz] of [[M.x0 + 6, M.z1 - 5], [M.x1 - 6, M.z1 - 5], [M.x0 + 6, M.z0 + 5], [M.x1 - 6, M.z0 + 5]]) box3({ x0: px - 3, x1: px + 3, y0: -M.alto + 4, y1: 0, z0: pz - 3, z1: pz + 3 }, { front: shc(m, -.3), left: shc(m, -.4), right: shc(m, -.36) });
  box3({ x0: M.x0, x1: M.x1, y0: -M.alto, y1: -M.alto + 5, z0: M.z0, z1: M.z1 }, { front: shc(m, -.16), top: shc(m, .12), left: shc(m, -.3), right: shc(m, -.26), bottom: shc(m, -.5) });
  ctx.strokeStyle = 'rgba(96,64,36,.4)'; ctx.lineWidth = Math.max(1 / U, .6 * PS(M.z0)); ctx.beginPath(); for (let k = 1; k < 3; k++) { const z = lerp(M.z0, M.z1, k / 3), a = PJ(M.x0, -M.alto, z), b = PJ(M.x1, -M.alto, z); ctx.moveTo(a[0], a[1]); ctx.lineTo(b[0], b[1]); } ctx.stroke();
  /* la harina que queda en la tabla */ ctx.fillStyle = 'rgba(250,246,236,.5)'; for (let k = 0; k < 5; k++) { const p = PJ(lerp(M.x0 + 14, M.x1 - 14, hsh(k, 71)), -M.alto - .2, lerp(M.z0 + 8, M.z1 - 8, hsh(k, 72))), s = PS(M.z0 + 20); ctx.beginPath(); ctx.ellipse(p[0], p[1], (6 + hsh(k, 73) * 9) * s, 2 * s, 0, 0, TAU); ctx.fill(); } }
/* LA COCINA DE BRASA Y BRUMA A MEDIA TARDE: drawCocina con el fogón bajo, el reloj en las cinco y pico, Piloto en su ventanita (CVV.COCINA.piloto), el
   resplandor del horno en el cristal de su puerta y el aire que tiembla delante (o.calor), y la mesa baja de Rosa al lado del horno (o.mesa: false).
   o.items(put_, t), o.piloto ({ ojos, happy, k, blink } | false), o.calor (0…1) y cualquier opción de drawCocina (door, onRange, onPass, fx, clock…).
   LOS PATOS MIDEN LA MITAD QUE EL PASE: la escena pasa en el pasillo (z 600…690), con la cámara por dentro (z 566): ver CAR_COCINA_CV */
function cocinaCV(t, o = {}) { const { items, piloto, calor: c0, mesa, ...resto } = o, P = CVV.COCINA.piloto, calor = clamp(c0 ?? 0), pil = piloto === false ? null : (piloto || {}), Hn = CAR_COCINA_CV.horno;
  drawCocina(t, { burner: () => .22, clock: () => [5.2, 12 + t / 60], power: () => ({ fire: .35, hood: .55, s1: 1, s2: 1, p0: 1, p1: 1, p2: 1 }), ...resto, items: (put_, tt) => {
    put_(KI.RANGE.z0 - .3, () => { const z = Hn.z - .6, a = PJ(Hn.x0 + 5, -53, z), b = PJ(Hn.x1 - 5, -7, z), k = .35 + .65 * calor, g = ctx.createLinearGradient(0, a[1], 0, b[1]); g.addColorStop(0, `rgb(${30 + 60 * k | 0},${16 + 20 * k | 0},12)`); g.addColorStop(1, `rgb(${60 + 180 * k | 0},${26 + 84 * k | 0},${14 + 16 * k | 0})`); ctx.fillStyle = g; ctx.fillRect(a[0], a[1], b[0] - a[0], b[1] - a[1]);
      ctx.fillStyle = 'rgba(0,0,0,.3)'; for (const yy of [-42, -26]) { const p = PJ(0, yy, z); ctx.fillRect(a[0], p[1], b[0] - a[0], 1.2 * PS(z)); } ctx.fillStyle = 'rgba(255,255,255,.1)'; ctx.beginPath(); ctx.moveTo(a[0] + (b[0] - a[0]) * .1, a[1]); ctx.lineTo(a[0] + (b[0] - a[0]) * .3, a[1]); ctx.lineTo(a[0] + (b[0] - a[0]) * .18, b[1]); ctx.lineTo(a[0], b[1]); ctx.closePath(); ctx.fill();
      const q = PJ((Hn.x0 + Hn.x1) / 2, -30, z); LGT(q[0], q[1], 150 * PS(z) / Math.max(1, CAM.zoom * .6), '255,150,70', .1 + .22 * calor); });
    if (pil) put_(P[2] - 1, () => { if (typeof pilotoOC === 'function') pilotoOC(t, P[0], P[1], P[2], { ojos: pil.ojos ?? true, k: pil.k ?? (.62 + .38 * calor), happy: pil.happy, blink: pil.blink ?? blinkAt(t, 12) }); posMark('octavo', P[0], -P[1], P[2], 24); const q = PJ(P[0], P[1], P[2]), s = PS(P[2]); LGT(q[0], q[1], 90 * s * Math.min(1, 1.6 / s), '120,170,255', .22 + .2 * calor); });
    if (calor > 0) put_(P[2] - 3, () => calorCV(t, (Hn.x0 + Hn.x1) / 2, 56, Hn.z - 6, { a: calor, alto: 96, ancho: 128, n: 9 }));
    if (mesa !== false) put_(CAR_COCINA_CV.mesa.z0 - .5, carMesaCV);
    if (items) items(put_, tt); } }); }

/* ===================================================================== LA UTILERÍA ===================================================================== */
/* un plato de papel visto desde arriba y de lado, con su sombra y su borde rizado */
function carPlatoCV(g, u, r) { g.fillStyle = 'rgba(40,28,30,.22)'; g.beginPath(); g.ellipse(.8, .9, r * 1.04, r * .34, 0, 0, TAU); g.fill(); g.fillStyle = 'rgb(226,222,210)'; g.beginPath(); g.ellipse(0, .5, r, r * .32, 0, 0, TAU); g.fill(); g.fillStyle = 'rgb(252,250,244)'; g.beginPath(); g.ellipse(0, 0, r, r * .32, 0, 0, TAU); g.fill();
  g.strokeStyle = 'rgba(170,160,140,.6)'; g.lineWidth = Math.max(.3, .8 / u); g.beginPath(); for (let i = 0; i < 22; i++) { const a = i / 22 * TAU; g.moveTo(Math.cos(a) * r * .8, Math.sin(a) * r * .255); g.lineTo(Math.cos(a) * r * .98, Math.sin(a) * r * .313); } g.stroke(); g.fillStyle = 'rgba(214,206,188,.5)'; g.beginPath(); g.ellipse(0, .1, r * .74, r * .22, 0, 0, TAU); g.fill(); }
/* un buñuelo: una bola de masa frita, dorada, con su azúcar. o.mordido: le falta un bocado (se ve la miga) */
function carBunueloCV(g, cx, cy, r, u, o = {}) { const gr = g.createRadialGradient(cx - r * .35, cy - r * .42, r * .1, cx, cy, r); gr.addColorStop(0, 'rgb(254,220,138)'); gr.addColorStop(.55, 'rgb(228,160,70)'); gr.addColorStop(1, 'rgb(168,100,38)');
  const bx = cx + r * .72, by = cy - r * .6, br = r * (.66 + .2 * (o.mordido === true ? 0 : +o.mordido || 0)), sd = o.seed ?? 0;
  g.save(); if (o.mordido) { g.beginPath(); g.rect(cx - r * 2, cy - r * 2, r * 4, r * 4); g.arc(bx, by, br, 0, TAU, true); g.clip('evenodd'); }
  g.fillStyle = 'rgba(60,34,20,.3)'; g.beginPath(); g.ellipse(cx + r * .1, cy + r * .9, r * .9, r * .22, 0, 0, TAU); g.fill(); g.fillStyle = gr; g.beginPath(); g.arc(cx, cy, r, 0, TAU); g.fill();
  g.fillStyle = 'rgba(150,84,30,.5)'; g.beginPath(); g.ellipse(cx + r * .2, cy + r * .1, r * .2, r * .12, .5, 0, TAU); g.fill(); g.beginPath(); g.ellipse(cx - r * .4, cy + r * .42, r * .14, r * .08, -.4, 0, TAU); g.fill();
  g.fillStyle = 'rgba(255,255,255,.92)'; for (let i = 0; i < 9; i++) { const a = hsh(i + sd * 7, 1) * TAU, d = Math.sqrt(hsh(i + sd * 7, 2)) * r * .82; g.fillRect(cx + Math.cos(a) * d - r * .06, cy + Math.sin(a) * d * .9 - r * .2, Math.max(r * .12, 1 / u), Math.max(r * .12, 1 / u)); }
  g.restore();
  if (o.mordido) { g.save(); g.beginPath(); g.arc(cx, cy, r, 0, TAU); g.clip(); g.strokeStyle = 'rgb(250,236,196)'; g.lineWidth = r * .3; g.beginPath(); g.arc(bx, by, br + r * .12, 0, TAU); g.stroke(); g.strokeStyle = 'rgba(190,130,60,.8)'; g.lineWidth = Math.max(r * .06, .7 / u); g.beginPath(); g.arc(bx, by, br + r * .27, 0, TAU); g.stroke(); g.restore(); } }
/* EL BUÑUELO en su plato de papel: el centro del plato en (x, altura y, z). o.mordido (true o 0…1), o.n (1…3 buñuelos), o.plato: false */
function bunueloCV(x, y, z, o = {}) { carEnCV(x, y, z, o, (g, u) => { const n = clamp(o.n ?? 1, 0, 3) | 0; if (o.plato !== false) carPlatoCV(g, u, 8.6);
    for (let i = 0; i < n; i++) carBunueloCV(g, n === 1 ? 0 : (i - (n - 1) / 2) * 6.6, -4.3 - (i % 2 ? .5 : 0), 4.3, u, { mordido: i === n - 1 ? o.mordido : 0, seed: i }); }); }
/* LA BANDEJA DE ROSA: una bandeja de horno con su papel y un montón de buñuelos. El centro de la base en (x, altura y, z). o.n (12: los que quedan) */
function bandejaCV(x, y, z, o = {}) { carEnCV(x, y, z, o, (g, u) => { const n = clamp(o.n ?? 12, 0, 12) | 0, rx = 20, ry = 5.6;
    g.fillStyle = 'rgba(40,28,30,.22)'; g.beginPath(); g.ellipse(.8, 1.2, rx * 1.03, ry * 1.05, 0, 0, TAU); g.fill(); g.fillStyle = 'rgb(120,124,134)'; g.beginPath(); g.ellipse(0, .8, rx, ry, 0, 0, TAU); g.fill(); g.fillStyle = 'rgb(186,190,200)'; g.beginPath(); g.ellipse(0, 0, rx, ry, 0, 0, TAU); g.fill();
    g.fillStyle = 'rgb(214,218,226)'; g.beginPath(); g.ellipse(0, -.2, rx - 1.6, ry - .8, 0, 0, TAU); g.fill(); g.fillStyle = 'rgb(250,246,236)'; g.beginPath(); g.ellipse(0, -.1, rx - 3.4, ry - 1.5, 0, 0, TAU); g.fill();
    const pos = [[-10.6, -3.1], [-3.5, -3.5], [3.5, -3.5], [10.6, -3.1], [-12.4, -.3], [-6.2, 0], [0, .2], [6.2, 0], [12.4, -.3], [-4.6, -6.2], [3.2, -6.4], [-.6, -9.4]];
    for (let i = 0; i < n; i++) carBunueloCV(g, pos[i][0], pos[i][1] - 3.4, 3.6, u, { seed: i + 3 }); }); }
/* LA BARRA DE AYER: una barra de pan de 34 cm, algo pálida y con una grieta; apoyada en (x, altura y, z) (el centro de la base). o.rot (−.1),
   o.rebanadas (n rebanadas cortadas a su derecha) */
function panDuroCV(x, y, z, o = {}) { carEnCV(x, y, z, { ...o, rot: o.rot ?? -.1 }, (g, u) => { const L = 17, r = 3.3, lw = Math.max(.3, .8 / u);
    g.fillStyle = 'rgba(40,26,20,.24)'; g.beginPath(); g.ellipse(.6, .5, L * 1.02, 1.5, 0, 0, TAU); g.fill();
    const gr = g.createLinearGradient(0, -2 * r - 1, 0, .4); gr.addColorStop(0, 'rgb(232,196,140)'); gr.addColorStop(.6, 'rgb(206,160,104)'); gr.addColorStop(1, 'rgb(160,116,70)'); g.fillStyle = gr;
    g.beginPath(); g.moveTo(-L, -r); g.quadraticCurveTo(-L * .55, -2 * r - .9, 0, -2 * r - .7); g.quadraticCurveTo(L * .55, -2 * r - .9, L, -r); g.quadraticCurveTo(L * .6, .4, 0, .4); g.quadraticCurveTo(-L * .6, .4, -L, -r); g.closePath(); g.fill(); g.strokeStyle = 'rgba(120,78,40,.7)'; g.lineWidth = lw; g.stroke();
    for (let i = 0; i < 4; i++) { const xi = -10.2 + i * 6.8; g.strokeStyle = 'rgb(246,228,190)'; g.lineWidth = 1.5; g.beginPath(); g.moveTo(xi - 1.9, -2 * r + .9); g.lineTo(xi + 2.3, -r * .75); g.stroke(); g.strokeStyle = 'rgba(130,84,44,.7)'; g.lineWidth = lw; g.beginPath(); g.moveTo(xi - 1.3, -2 * r + 1.9); g.lineTo(xi + 2.9, -r * .45); g.stroke(); }
    g.strokeStyle = 'rgba(96,60,34,.8)'; g.lineWidth = lw; g.beginPath(); g.moveTo(6.4, -.2); g.lineTo(7.2, -1.8); g.lineTo(6.6, -2.6); g.lineTo(7.6, -3.6); g.stroke(); g.fillStyle = 'rgba(255,250,240,.5)'; for (let i = 0; i < 12; i++) g.fillRect(-14 + hsh(i, 41) * 28, -2 * r + .6 + hsh(i, 42) * 3, Math.max(.4, 1 / u), Math.max(.4, 1 / u));
    for (let i = 0; i < (o.rebanadas ?? 0); i++) { const cx = L + 5 + i * 4.6; g.fillStyle = 'rgba(40,26,20,.2)'; g.beginPath(); g.ellipse(cx + .4, .4, 3.4, .9, 0, 0, TAU); g.fill(); g.fillStyle = 'rgb(190,140,86)'; g.beginPath(); g.ellipse(cx, -2.7, 3.2, 2.9, .2, 0, TAU); g.fill(); g.fillStyle = 'rgb(246,232,200)'; g.beginPath(); g.ellipse(cx - .2, -2.7, 2.5, 2.2, .2, 0, TAU); g.fill(); } }); }
/* una torrija: una rebanada gorda, dorada, con su canela y su brillo de almíbar */
function carTorrijaCV(g, cx, cy, u, sd) { g.fillStyle = 'rgb(146,82,30)'; g.beginPath(); g.roundRect(cx - 4.5, cy - 1.5, 9, 3, .9); g.fill(); const gr = g.createLinearGradient(0, cy - 3.6, 0, cy - .4); gr.addColorStop(0, 'rgb(236,170,76)'); gr.addColorStop(1, 'rgb(204,124,48)'); g.fillStyle = gr; g.beginPath(); g.roundRect(cx - 4.5, cy - 3.6, 9, 3.2, 1.3); g.fill();
  g.fillStyle = 'rgba(120,62,22,.75)'; for (let i = 0; i < 6; i++) g.fillRect(cx - 3.6 + hsh(i + sd * 9, 51) * 7.2, cy - 3.2 + hsh(i + sd * 9, 52) * 2.2, Math.max(.45, 1 / u), Math.max(.45, 1 / u)); g.fillStyle = 'rgba(255,246,214,.7)'; g.beginPath(); g.ellipse(cx - 1.4, cy - 2.9, 1.9, .42, -.1, 0, TAU); g.fill(); }
/* LA FUENTE DE TORRIJAS: una fuente ovalada de loza con su filete azul y o.n torrijas (6; hasta 8) apiladas. El centro de la base en (x, altura y, z).
   o.vapor (0…1: recién hechas) */
function torrijasCV(x, y, z, o = {}) { carEnCV(x, y, z, o, (g, u) => { const n = clamp(o.n ?? 6, 0, 8) | 0, rx = 19, ry = 5.4, t = o.t ?? T_TP;
    g.fillStyle = 'rgba(40,28,30,.22)'; g.beginPath(); g.ellipse(.8, 1, rx * 1.03, ry * 1.04, 0, 0, TAU); g.fill(); g.fillStyle = 'rgb(206,202,192)'; g.beginPath(); g.ellipse(0, .4, rx, ry, 0, 0, TAU); g.fill(); g.fillStyle = 'rgb(250,248,242)'; g.beginPath(); g.ellipse(0, -1.6, rx, ry, 0, 0, TAU); g.fill();
    g.strokeStyle = 'rgb(76,114,182)'; g.lineWidth = Math.max(.45, .9 / u); g.beginPath(); g.ellipse(0, -1.6, rx - 1, ry - .5, 0, 0, TAU); g.stroke(); g.fillStyle = 'rgb(236,214,170)'; g.beginPath(); g.ellipse(0, -1.3, rx - 2.6, ry - 1.3, 0, 0, TAU); g.fill();
    const pos = [[-9.9, -1.4], [-3.3, -1], [3.3, -1], [9.9, -1.4], [-6.6, -4.2], [0, -4], [6.6, -4.2], [0, -7]]; for (let i = 0; i < n; i++) carTorrijaCV(g, pos[i][0], pos[i][1], u, i);
    const v = clamp(o.vapor ?? 0); if (v > .02) { g.lineWidth = 1.1; for (let i = 0; i < 3; i++) { const ph = t * .5 + i * .37, a = ph % 1, x0 = (i - 1) * 7; g.strokeStyle = `rgba(255,255,255,${.4 * v * Math.sin(a * PI)})`; g.beginPath(); g.moveTo(x0, -8 - a * 10); g.quadraticCurveTo(x0 + 3 * Math.sin(ph * 5), -13 - a * 10, x0 - 1, -18 - a * 10); g.stroke(); } } }); }
/* LA MASA MADRE: un tarro de cristal (11 × 15 cm) con su tela de cuadros y su goma; dentro, la masa, que sube y baja despacio y hace burbujas
   (función de T_TP, o de o.t). Una goma roja marca hasta dónde llegaba ayer, y una etiqueta a mano, el año: 1937 (noventa años). El centro de la
   base en (x, altura y, z). o.sube (0…1: fija lo subida que está), o.etiqueta (texto, o false) */
function masaMadreCV(x, y, z, o = {}) { const t = o.t ?? T_TP; carEnCV(x, y, z, o, (g, u) => { const w = 5.6, h = 15, sube = clamp(o.sube ?? (.5 + .5 * Math.sin(t * .4))), nv = h * (.44 + .2 * sube) + .12 * Math.sin(t * 2.1), lw = Math.max(.3, .8 / u), tarro = () => { g.beginPath(); g.roundRect(-w, -h, 2 * w, h, [1.4, 1.4, 1.8, 1.8]); };
    g.fillStyle = 'rgba(40,28,30,.24)'; g.beginPath(); g.ellipse(.6, .5, w * 1.1, 1.5, 0, 0, TAU); g.fill(); tarro(); g.fillStyle = 'rgba(214,234,244,.36)'; g.fill();
    g.save(); tarro(); g.clip(); g.fillStyle = 'rgb(236,220,188)'; g.fillRect(-w, -nv, 2 * w, nv); g.fillStyle = 'rgb(250,240,216)'; g.beginPath(); g.ellipse(0, -nv, w, 1.2 + .7 * sube, 0, 0, TAU); g.fill();
    for (let i = 0; i < 11; i++) { const p = (t * (.18 + .2 * hsh(i, 81)) + hsh(i, 82)) % 1, r = (.5 + 1.1 * hsh(i, 83)) * Math.pow(Math.sin(p * PI), .6), bx = (hsh(i, 84) - .5) * 2 * w * .8, by = -nv * (.12 + .8 * hsh(i, 85)); g.fillStyle = 'rgba(255,250,236,.6)'; g.beginPath(); g.arc(bx, by, r, 0, TAU); g.fill(); g.strokeStyle = 'rgba(172,146,104,.75)'; g.lineWidth = lw * .8; g.stroke(); }
    for (let i = 0; i < 3; i++) { const p = (t * (.3 + .1 * i) + i * .41) % 1, r = 1.5 * Math.sin(Math.min(1, p * 1.3) * PI); if (r > .15) { g.fillStyle = 'rgba(255,248,230,.85)'; g.beginPath(); g.ellipse((i - 1) * 3.2, -nv - .3, r, r * .7, 0, PI, TAU); g.fill(); g.strokeStyle = 'rgba(172,146,104,.6)'; g.stroke(); } } g.restore();
    g.strokeStyle = 'rgb(206,50,50)'; g.lineWidth = .9; g.beginPath(); g.ellipse(0, -h * .47, w, .8, 0, 0, PI); g.stroke();
    if (o.etiqueta !== false) { g.save(); g.translate(.4, -h * .25); g.rotate(-.05); g.fillStyle = 'rgb(250,244,226)'; g.fillRect(-3.6, -2, 7.2, 4); g.fillStyle = 'rgb(60,50,96)'; g.font = 'italic 700 3.1px Georgia, serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(o.etiqueta ?? '1937', 0, .2); g.restore(); }
    tarro(); g.strokeStyle = 'rgba(120,156,176,.8)'; g.lineWidth = lw; g.stroke(); g.fillStyle = 'rgba(255,255,255,.55)'; g.fillRect(-w + 1, -h + 3.4, .8, h - 5.4); g.fillStyle = 'rgba(255,255,255,.25)'; g.fillRect(w - 1.6, -h + 3.4, .5, h - 6);
    /* la tela de cuadros, atada con su goma */ const tela = () => { g.beginPath(); g.moveTo(-w - 1.3, -h + 3.2); g.lineTo(-w - .5, -h + .6); g.quadraticCurveTo(0, -h - 2.8, w + .5, -h + .6); g.lineTo(w + 1.3, -h + 3.2); for (let i = 5; i >= 0; i--) g.lineTo(-w - 1.3 + (2 * w + 2.6) * i / 6 + (i % 2 ? .4 : 0), -h + (i % 2 ? 2.4 : 3.4)); g.closePath(); };
    tela(); g.fillStyle = 'rgb(244,240,230)'; g.fill(); g.save(); tela(); g.clip(); g.fillStyle = 'rgba(206,60,60,.6)'; for (let i = -4; i < 5; i++) g.fillRect(i * 1.7 - .42, -h - 3, .85, 7); for (let j = 0; j < 5; j++) g.fillRect(-w - 2, -h - 2 + j * 1.5, 2 * w + 4, .7); g.restore(); tela(); g.strokeStyle = 'rgba(120,90,80,.6)'; g.lineWidth = lw * .8; g.stroke();
    g.strokeStyle = 'rgb(170,124,70)'; g.lineWidth = .8; g.beginPath(); g.moveTo(-w - .6, -h + 1); g.quadraticCurveTo(0, -h + 1.9, w + .6, -h + 1); g.stroke(); }); }
/* el clavel en pixel art (9 × 15 celdas de 1,3 cm: 12 × 19,5 cm): se pinta una vez */
function carClavelPxCV() { if (CARX_CV.clavelPx) return CARX_CV.clavelPx; const F = ['..R.R.R..', '.RLRRRLR.', 'RRLRDRRRR', 'RDRRLRDRD', '.RRDRRRD.', '..DRRRD..', '...GGG...', '...gGg...', '....G....', '....G.g..', '..g.GGg..', '..gGG....', '....G....', '....G....', '....g....'], C = { R: 'rgb(218,36,50)', D: 'rgb(146,16,36)', L: 'rgb(246,104,110)', G: 'rgb(74,150,76)', g: 'rgb(40,104,58)' };
  const c = mk(9, 15), q = c.getContext('2d'); F.forEach((r, j) => r.split('').forEach((ch, i) => { if (C[ch]) { q.fillStyle = C[ch]; q.fillRect(i, j, 1, 1); } })); return CARX_CV.clavelPx = c; }
/* el clavel fino (para el cartel y los planos muy cortos): tallo con sus nudos y dos hojas, el cáliz, y la flor en tres vueltas de pétalos de
   borde dentado. Lienzo de 400 × 640; el cabo del tallo, abajo, en x = 200 */
function carClavelFinoCV() { if (CARX_CV.clavel) return CARX_CV.clavel; const c = mk(400, 640), g = c.getContext('2d'); g.lineCap = 'round'; g.lineJoin = 'round';
  const hoja = (x, y, dx, dy) => { g.beginPath(); g.moveTo(x, y); g.bezierCurveTo(x + dx * .3, y - 26, x + dx * .8, y + dy - 30, x + dx, y + dy); g.bezierCurveTo(x + dx * .6, y + dy + 6, x + dx * .2, y + 2, x, y + 12); g.closePath(); g.fillStyle = 'rgb(62,136,78)'; g.fill(); g.strokeStyle = 'rgb(34,92,56)'; g.lineWidth = 2; g.stroke(); g.beginPath(); g.moveTo(x, y + 5); g.quadraticCurveTo(x + dx * .5, y + dy * .4 - 12, x + dx * .94, y + dy); g.stroke(); };
  hoja(196, 470, -92, -96); hoja(201, 392, 84, -92);
  g.strokeStyle = 'rgb(34,92,56)'; g.lineWidth = 13; g.beginPath(); g.moveTo(200, 632); g.bezierCurveTo(204, 520, 190, 400, 198, 262); g.stroke(); g.strokeStyle = 'rgb(74,150,82)'; g.lineWidth = 8; g.stroke(); g.fillStyle = 'rgb(58,128,74)'; for (const [x, y] of [[196, 472], [200, 394]]) { g.beginPath(); g.ellipse(x, y, 9, 6, 0, 0, TAU); g.fill(); }
  /* los pétalos: de atrás adelante */ const B = [198, 214], petalo = (an, L, hw, col, borde) => { const sx = Math.sin(an), cy = -Math.cos(an), px = cy * -1, py = sx, T = [B[0] + sx * L, B[1] + cy * L], n = 6; g.beginPath(); g.moveTo(B[0], B[1]); g.quadraticCurveTo(B[0] + sx * L * .5 - px * hw * .9, B[1] + cy * L * .5 - py * hw * .9, T[0] - px * hw, T[1] - py * hw);
      for (let i = 1; i <= n * 2; i++) { const v = i / (n * 2), d = (i % 2 ? L * .075 : 0) + Math.sin(v * PI) * L * .06; g.lineTo(T[0] + px * hw * (v * 2 - 1) + sx * d, T[1] + py * hw * (v * 2 - 1) + cy * d); }
      g.quadraticCurveTo(B[0] + sx * L * .5 + px * hw * .9, B[1] + cy * L * .5 + py * hw * .9, B[0], B[1]); g.closePath(); g.fillStyle = col; g.fill(); g.strokeStyle = borde; g.lineWidth = 2.2; g.stroke(); };
  for (let i = 0; i < 9; i++) petalo((i - 4) * .36, 176 - Math.abs(i - 4) * 9, 40, i % 2 ? 'rgb(158,18,38)' : 'rgb(176,22,42)', 'rgb(110,8,26)');
  for (let i = 0; i < 7; i++) petalo((i - 3) * .37 + .05, 150 - Math.abs(i - 3) * 9, 38, i % 2 ? 'rgb(214,34,50)' : 'rgb(202,28,46)', 'rgb(136,12,32)');
  for (let i = 0; i < 5; i++) petalo((i - 2) * .4 - .04, 116 - Math.abs(i - 2) * 9, 36, i % 2 ? 'rgb(232,58,70)' : 'rgb(240,76,86)', 'rgb(164,20,40)');
  for (let i = 0; i < 3; i++) petalo((i - 1) * .42 + .06, 80, 30, 'rgb(246,104,110)', 'rgb(190,36,54)');
  /* el cáliz, con sus puntas */ g.beginPath(); g.moveTo(186, 268); g.lineTo(176, 210); g.lineTo(184, 190); g.lineTo(191, 206); g.lineTo(198, 186); g.lineTo(205, 206); g.lineTo(212, 190); g.lineTo(220, 210); g.lineTo(210, 268); g.quadraticCurveTo(198, 276, 186, 268); g.closePath(); g.fillStyle = 'rgb(84,160,88)'; g.fill(); g.strokeStyle = 'rgb(34,92,56)'; g.lineWidth = 2.4; g.stroke();
  g.fillStyle = 'rgba(255,255,255,.2)'; g.beginPath(); g.ellipse(190, 232, 4, 22, .1, 0, TAU); g.fill();
  /* su silueta, para la sombra */ const sc = mk(400, 640), q = sc.getContext('2d'); q.drawImage(c, 0, 0); q.globalCompositeOperation = 'source-in'; q.fillStyle = 'rgb(24,12,22)'; q.fillRect(0, 0, 400, 640); CARX_CV.clavelS = sc; return CARX_CV.clavel = c; }
const carCelCV = (z, k = 1) => Math.max(1, Math.round(pxCell('ramiro', z) * k / 2));
/* EL CLAVEL: rojo, con su cáliz, su tallo y dos hojas; 12 × 19,5 cm × o.k, en pixel art (como el elenco: se lee a 20 px). El cabo del tallo, en
   (x, altura y, z): en la mano de quien lo lleva o bajo el celo. o.rot (radianes; 0 = derecho; gira sobre el cabo), o.k, o.flip, o.a, o.fino
   (true: la versión dibujada fina, para un plano muy corto) */
function clavelCV(x, y, z, o = {}) { if (z - CAM.z < 15) return; const a = o.a ?? 1; if (a <= .01) return; const [fx, fy] = pxFoot(x, y, z);
  ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = a; ctx.translate(Math.round(fx), Math.round(fy)); if (o.rot) ctx.rotate(o.rot); if (o.flip) ctx.scale(-1, 1);
  if (o.fino) { const c = carClavelFinoCV(), h = 19.5 * (o.k ?? 1) * PS(z) * U, w = h * c.width / c.height; ctx.drawImage(c, -w / 2, -h * 632 / 640, w, h); }
  else { const c = carClavelPxCV(), cell = carCelCV(z, o.k ?? 1); ctx.imageSmoothingEnabled = false; ctx.drawImage(c, -Math.round(4.5 * cell), -15 * cell, 9 * cell, 15 * cell); }
  ctx.restore(); T0(); }
/* EL VASO DE AGUA CON EL CLAVEL (el último plano): un vaso de cristal de 9 × 12 cm con agua hasta o.nivel (.62) y, dentro, el clavel, con el tallo
   quebrado por el agua. El centro de la base en (x, altura y, z). o.clavel: false (el vaso solo), o.rot (.14: lo que se inclina la flor), o.fino, o.k */
function vasoClavelCV(x, y, z, o = {}) { if (z - CAM.z < 15) return; const k = o.k ?? 1, nv = clamp(o.nivel ?? .62), hV = 12, rot = o.rot ?? .14, cristal = g => { g.beginPath(); g.moveTo(-4.5, -hV); g.lineTo(4.5, -hV); g.lineTo(3.7, 0); g.lineTo(-3.7, 0); g.closePath(); };
  carEnCV(x, y, z, o, (g, u) => { g.fillStyle = 'rgba(40,30,36,.24)'; g.beginPath(); g.ellipse(.6, .4, 5, 1.2, 0, 0, TAU); g.fill(); cristal(g); g.fillStyle = 'rgba(220,236,246,.3)'; g.fill();
    g.save(); cristal(g); g.clip(); g.fillStyle = 'rgba(150,200,232,.5)'; g.fillRect(-5, -hV * nv, 10, hV * nv); g.restore(); g.fillStyle = 'rgba(214,238,250,.8)'; g.beginPath(); g.ellipse(0, -hV * nv, 4.1, .8, 0, 0, TAU); g.fill(); });
  if (o.clavel !== false) { const u = PS(z) * U * k, cell = o.fino ? Math.max(1, .9 * u) : carCelCV(z, k), [fx, fy] = pxFoot(x, y, z), Lw = hV * nv * u, Lt = (hV + 2.5) * u;
    ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = o.a ?? 1; ctx.translate(Math.round(fx), Math.round(fy - .8 * u)); ctx.rotate(rot); ctx.fillStyle = 'rgb(96,156,120)'; ctx.fillRect(Math.round(-cell * 1.5), -Math.round(Lw), cell, Math.round(Lw)); ctx.fillStyle = 'rgb(74,150,76)'; ctx.fillRect(Math.round(-cell * .5), -Math.round(Lt), cell, Math.round(Lt - Lw)); ctx.restore(); T0();
    clavelCV(x + Math.sin(rot) * (hV + 1.7) * k, (y || 0) + .8 * k + Math.cos(rot) * (hV + 1.7) * k, z, { rot, k, fino: o.fino, a: o.a }); }
  carEnCV(x, y, z, o, (g, u) => { const lw = Math.max(.3, .9 / u); cristal(g); g.strokeStyle = 'rgba(150,186,208,.9)'; g.lineWidth = lw; g.stroke(); g.fillStyle = 'rgba(255,255,255,.6)'; g.beginPath(); g.moveTo(-3.5, -hV + 1.4); g.lineTo(-2.7, -hV + 1.4); g.lineTo(-2.3, -1.6); g.lineTo(-2.9, -1.6); g.closePath(); g.fill(); g.fillStyle = 'rgba(255,255,255,.3)'; g.fillRect(2.5, -hV + 2, .6, hV - 4.4);
    g.strokeStyle = 'rgba(236,246,252,.95)'; g.lineWidth = lw * 1.2; g.beginPath(); g.ellipse(0, -hV, 4.5, .9, 0, 0, PI); g.stroke(); g.strokeStyle = 'rgba(150,186,208,.7)'; g.lineWidth = lw; g.beginPath(); g.ellipse(0, -hV, 4.5, .9, 0, PI, TAU); g.stroke(); }); }
/* EL PREMIO: una escarapela de papel plisado con sus dos cintas y su número. El centro en (x, altura y, z). o.n: 1 (dorada), 2 (azul plata), 3 (cobre) */
function premioCV(x, y, z, o = {}) { const n = clamp(o.n ?? 1, 1, 3) | 0, C = [[[240, 186, 46], [255, 228, 132], [176, 44, 56]], [[132, 164, 220], [218, 230, 248], [48, 70, 136]], [[212, 120, 68], [242, 184, 138], [112, 50, 30]]][n - 1];
  carEnCV(x, y, z, o, (g, u) => { for (const sx of [-1, 1]) { g.fillStyle = cssc(sx < 0 ? C[0] : shc(C[0], -.16)); g.beginPath(); g.moveTo(sx * .6, 3); g.lineTo(sx * 5.2, 3); g.lineTo(sx * 8.2, 18); g.lineTo(sx * 5.4, 15.6); g.lineTo(sx * 3, 18.4); g.closePath(); g.fill(); g.fillStyle = cssc(C[2], .7); g.beginPath(); g.moveTo(sx * 2.6, 4); g.lineTo(sx * 3.4, 4); g.lineTo(sx * 6, 16.4); g.lineTo(sx * 5.3, 15.8); g.closePath(); g.fill(); }
    const N = 20; for (let i = 0; i < N; i++) { const a = i / N * TAU, b = (i + 1) / N * TAU, m = (a + b) / 2; g.fillStyle = cssc(i % 2 ? C[0] : C[1]); g.beginPath(); g.moveTo(0, 0); g.lineTo(Math.cos(a) * 8.6, Math.sin(a) * 8.6); g.lineTo(Math.cos(m) * 9.6, Math.sin(m) * 9.6); g.lineTo(Math.cos(b) * 8.6, Math.sin(b) * 8.6); g.closePath(); g.fill(); }
    g.fillStyle = 'rgb(252,248,236)'; g.beginPath(); g.arc(0, 0, 5.4, 0, TAU); g.fill(); g.strokeStyle = cssc(C[2]); g.lineWidth = Math.max(.6, 1 / u); g.stroke(); g.fillStyle = cssc(C[2]); g.font = '8.4px "Bebas Neue", sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(String(n) + '.º', .2, .7); }); }
/* EL CLAVEL, EN PANTALLA (para el cartel): el dibujo fino, con el cabo del tallo en (o.x, o.y) (fracciones del cuadro; .5 y .78 por defecto).
   o.h (alto en px / k, con k = H / 1000; 420), o.rot (0 = derecho), o.a, o.sombra (0…1: la sombra que deja en el suelo, .3) */
function clavelPantCV(t, o = {}) { const a = clamp(o.a ?? 1); if (a <= .01) return; const k = H / 1000, c = carClavelFinoCV(), h = (o.h ?? 420) * k, w = h * c.width / c.height, sh = o.sombra ?? .3;
  ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.translate((o.x ?? .5) * W, (o.y ?? .78) * H); ctx.rotate(o.rot ?? 0);
  if (sh > 0) { ctx.globalAlpha = a * sh; ctx.drawImage(CARX_CV.clavelS, -w / 2 + h * .03, -h * 632 / 640 + h * .035, w, h); }
  ctx.globalAlpha = a; ctx.drawImage(c, -w / 2, -h * 632 / 640, w, h); ctx.restore(); T0(); }
LOAD_MO.push(['Recortando confeti y un clavel…', () => { carClavelPxCV(); carClavelFinoCV(); }]);
