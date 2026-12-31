/* =====================================================================
   ALTA VOZ · EL CAMIÓN (8:12) · agente D3
   sceneCamionAV (AVCAM): la carretera de Rejilla, un jueves de febrero a las 8:12, con el sol bajo, los plátanos pelados de tronco encalado,
     la escarcha en las cunetas y la neblina en el río. El camión de ARCHIVO GENERAL corre hacia Rejilla (la nube gris, al fondo) con los de
     Almagre en cajas. Ramiro cae del cielo (el aire del Barón). De un folio que vuela se levanta un Ramiro gris de ataque que le copia todo UNA
     NEGRA DESPUÉS: la pelea (la A), la devuelta que lo tumba, y el gris se tira solo al suelo (lo copia); «¡Deja de copiarme!» desde el suelo, el
     gris abre el pico callado y luego «CUEC.»; la B; LA REVERENCIA: el gris la copia una negra tarde y se come la voladora; vuela por la trasera al
     charco de la cuneta (cámara quieta: ¡CHOF!, el camión se va). Tres latigazos de gabardina (dos cajas vacías y Fermín); Fermín abre en
     cadena, temblando (Lina, Teo, Pipa, Próspero con la chistera chafada); la última, Rosa: «Llegas tarde.» «Llego.» LA PUERTA (el inserto de K):
     la música se para y el plano se enfría. Rosa a Ramiro, los dos solos en la trasera. La cabina (Ramiro colgado boca abajo en la ventanilla),
     el freno de mano (inserto), el derrape recto y EL TROMPO: un cuarto de vuelta y el morro a un palmo del puente de la Ribera (inserto),
     mirando a Rejilla. Silencio. Titular y Portada ante la puerta; las tarjetas en el salpicadero (inserto); el ala; la grúa que sube.
   Planos (camCorteAV): llegada · aterriza · gris · peleaA–D · suelo · grisSuelo · levantan · peleaE–G · reve · charco · mira · cajas · fermin ·
     salen · chistera · ultima · rosa · ramiro · puerta · [la letra] · rosaLee · pipa · teo · rosaMira · matar · salta · ventana · [freno] · lurch ·
     trompo · [palmo] · silencio · letraP · papa · [tarjetas] · ala · estoy · fin. Los planos «dentro» (D) ponen la cámara pasada la barandilla
     de acá, entre dos postes, a la altura de un pato.
   Lo de otros se llama con guarda y con respaldo: el kit (ramiroGrisAV, kitCuecAV, camionDestruAV, camionPuertaAV, ramiroVuelaAV), la música
   (SON_AV.AVCAM: golpes, golpesGris, aterriza, chof, freno, parada…), el camión y la pelea de «Dr. No Consta» (camionDN, peleaDN, copiaAtaqueDN…).
   Las ayudas de este archivo empiezan por «cam» y acaban en AV. Todo es función de t; sin ctx.filter por cuadro (lo borroso se pinta en la carga).
   ===================================================================== */

/* ---------- la geografía (cm; la cámara mira hacia +z; el camión quieto en x 0 y es el mundo el que corre hacia la izquierda) ----------
   la calzada de z 470 a 1110 (raya en 790; el camión va por el carril de acá, en z 700) · el arcén de acá 300–470 y la hierba 0–300 · el arcén
   de allá 1110–1250, con los plátanos de tronco encalado en 1190 · el prado 1250–1560 · el río 1560–2120 · la otra orilla con los chopos ·
   EL PUENTE DE LA RIBERA: sale de la carretera hacia +z (un cruce en T) en x = XB − D, de z 1140 a 2260 · REJILLA, al fondo, en la línea del
   puente · ALMAGRE (las colinas, los tejados y la torre del reloj), detrás, a la izquierda */
const CAMI_AV = { VEL: 820, Z: 700, Z1: 790, ROAD: [470, 1110], RAYA: 790, ARC: [300, 470], ARC2: [1110, 1250], ARBOL: 1190, ARBOL_P: 1150, PRADO: [1250, 1560], RIO: [1560, 2120],
  PUENTE: { z0: 1140, z1: 2240, hw: 230, alto: 70 }, PALMO: 22, REJ_Z: 90000,
  /* las cajas de la caja de carga: [u, w, nivel, etiqueta, quien]. Detrás (w 58) la fila de los de Almagre (Fermín, y a su derecha Lina, Teo,
     una vacía y Próspero: la cadena que abre temblando; Pipa no tiene caja: se metió de un salto en la de Rosa, en la plaza); en la trasera, dos vacías (las de los latigazos); delante, junto a la cabina, la pila con la de
     Rosa encima (la última) */
  CAJAS: [[-290, -40, 0, 'CARMEN (ORIGINAL)', null], [-290, 58, 0, 'SEVERINO (ORIGINAL)', null], [-228, 58, 0, 'FERMÍN ARRIETA (ORIGINAL)', 'fermin'], [-166, 58, 0, 'LINA (ORIGINAL)', 'linaI'],
    [-104, 58, 0, 'TEO CAZORLA (ORIGINAL)', 'teo'], [-42, 58, 0, 'TITO MIMBRE (ORIGINAL)', null], [20, 58, 0, 'D. PRÓSPERO (ORIGINAL)', 'prospero'], [82, 58, 0, 'VALERIA (ORIGINAL)', null],
    [82, -38, 0, 'ANSELMO (ORIGINAL)', null], [82, -38, 1, 'ROSA MIJARES (ORIGINAL)', 'rosa']],
  /* los tres latigazos de la gabardina (C: SON_AV.AVCAM.cajas) y la cadena de Fermín (salen) */
  LATIGO: ['CARMEN (ORIGINAL)', 'SEVERINO (ORIGINAL)', 'FERMÍN ARRIETA (ORIGINAL)'], CADENA: ['linaI', 'teo', null, 'prospero'], CADENA_ETQ: ['LINA (ORIGINAL)', 'TEO CAZORLA (ORIGINAL)', 'TITO MIMBRE (ORIGINAL)', 'D. PRÓSPERO (ORIGINAL)'],
  /* los de la pelea, a lo largo (u) de la franja libre (w −46) */
  W: -20 };
let CAM_T_AV = null;
/* un instante (o una lista) de SON_AV.AVCAM[k] (65_musica.js, de C: se declara después; solo se lee al dibujar) o el de reserva */
function camSonAV(k, def) { let Z = null; try { Z = typeof SON_AV !== 'undefined' && SON_AV ? SON_AV.AVCAM : null; } catch (e) { Z = null; }
  const v = Z && Z[k] != null ? Z[k] : null; return v != null && (!Array.isArray(v) || v.length) ? v : def; }
const camNumAV = L => (Array.isArray(L) ? L : [L]).map(s => typeof s === 'number' ? s : Array.isArray(s) ? s[0] : s && s.t).filter(Number.isFinite).sort((a, b) => a - b);
const camR2AV = v => Math.round(v * 100) / 100;

/* ---------- LOS INSTANTES (una vez; los de C si están, y si no la misma rejilla) ----------
   q, cp (la negra y el compás de LA PELEA GORDA, ♩ = 168) · aterriza (Ramiro toca la caja) · aparece (los papeles que vuelan: el gris se levanta de
   un folio) · p1, p2 ([t, tipo, devuelta]: los golpes de Ramiro en la A y en la B; el gris los devuelve una negra después) · tumba (la devuelta que
   lo tumba: la última de la A) · reve (la reverencia de Ramiro), reveGris (la del gris, una negra después), patada (LA VOLADORA), chof (el charco) ·
   cajas [3] (los latigazos de la gabardina), fermin (asoma), salen [4] (la cadena), rosa (su caja) · freno (la carraca), parada · tarjetas [2] */
function camTiemposAV() { if (CAM_T_AV) return CAM_T_AV; const S = AVCAM, r2 = camR2AV, G = camSonAV, go = G('gorda', null);
  const q = go && go.q ? go.q : 60 / 168, cp = go && go.compas ? go.compas : 4 * q, g0 = go && go.a0 ? go.a0 : S.pelea;
  const gA = [2, 5, 8, 10, 13, 16, 18, 21, 24, 26, 29].map(k => r2(g0 + k * q)), gB = [42, 45, 48, 50, 53, 56, 58, 61, 64, 66, 69].map(k => r2(g0 + k * q));
  const patada = +G('patada', r2(g0 + 74 * q)), chof = +G('chof', r2(patada + .55));
  /* LOS GOLPES DE RAMIRO (los de C) y su tipo: 0 canto o puño · 1 voladora · 2 giro · 3 aletazo doble · 4 cabezazo · 5 barrido de pata ·
     6 fedora bumerán · 7 agarra y rasga (golpesK; nunca dos iguales seguidos). LO QUE DEVUELVE EL GRIS: golpesDevuelta (paralela a golpes: la
     devuelta de cada uno o null): las dos primeras de la A y EL CHOQUE (los dos se dan un cabezazo a la vez, justo antes de «¡Deja de copiarme!»).
     En la B el gris ya no devuelve nada: Ramiro lo desmonta. Sin los de C, la misma rejilla de reserva */
  const gD = [2, 5, 8, 10, 13, 16, 18, 21, 24, 26, 29].map(k => r2(g0 + k * q)).concat([42, 45, 48, 50, 53, 56, 58, 61, 64, 66, 69].map(k => r2(g0 + k * q)));
  const gAll = camNumAV(G('golpes', gD.concat([patada]))), kAll = G('golpesK', null), dAll = G('golpesDevuelta', null), nuevo = Array.isArray(kAll) && kAll.some(k => k >= 3) && Array.isArray(dAll);
  const kDef = [0, 1, 3, 4, 5, 0, 6, 2, 7, 1, 4, 5, 3, 0, 7, 2, 4, 6, 0, 1, 3, 2, 5], kDe = i => { const k = nuevo && kAll[i] != null ? +kAll[i] : kDef[i % kDef.length]; return k >= 0 && k < 8 ? k : 0; };
  const A0 = gAll.map((t, i) => ({ t, i })).filter(g => g.t > S.pelea + .2 && g.t < S.dejadecopiarme - .4), B0 = gAll.map((t, i) => ({ t, i })).filter(g => g.t > S.pelea2 - .4 && g.t < patada - .5);
  const choque = +G('choque', A0.length ? A0[A0.length - 1].t : r2(S.dejadecopiarme - .9)), grK = G('golpesGrisK', []);
  const dev = (g, j) => nuevo ? (dAll[g.i] ?? null) : j < 2 ? r2(g.t + q) : null;
  let nG = 0; const p1 = A0.map((g, j) => { const tg = Math.abs(g.t - choque) < .05 ? choque : dev(g, j); const kg = tg != null ? (grK[nG++] ?? kDe(g.i)) : null; return { t: g.t, k: kDe(g.i), tg, kg, choque: Math.abs(g.t - choque) < .05 }; });
  const p2 = B0.map(g => ({ t: g.t, k: kDe(g.i) }));
  /* ¡RAS! (cada golpe que acierta y los trozos que se le caen solos) y su tipo (0 tira, 1 esquina, 2 agujero) · el gag: se queda con un trozo
     de sí mismo en la mano · la reverencia (la de Ramiro y la del gris, que la copia tarde) · la fedora bumerán: [sale, da, vuelve] */
  const rasgas = camNumAV(G('rasgas', A0.filter(g => !(Math.abs(g.t - choque) < .05)).map(g => g.t).concat(B0.map(g => g.t)))), rasgasTipo = G('rasgasTipo', rasgas.map((t, i) => i % 3));
  const fedoraC = G('fedora', null), fedora = Array.isArray(fedoraC) && fedoraC.length ? fedoraC : p1.concat(p2).filter(g => g.k === 6).map(g => [r2(g.t - .54), g.t, r2(g.t + .54)]);
  const reve = +G('reverencia', r2(patada - 3 * q)), gag = +G('gag', p2.length ? r2(p2[p2.length - 1].t + 2) : null);
  const freno = +G('freno', r2(S.derrape + .05)), dr = G('derrape', null), parada = +G('parada', r2((Array.isArray(dr) ? dr[1] : freno + 5) + .1));
  return CAM_T_AV = { q, cp, g0, aterriza: +G('aterriza', r2(S.cae + 1.1)), aparece: +G('aparece', r2(g0 - 2 * cp)), p1, p2, tumba: choque, mutuo: true, rasgas, rasgasTipo, trozo: gag, fedora, rasgasKit: [1, 3, 5, 8, 11, 14].map(i => rasgas[i]).filter(Number.isFinite), finB: p2.length ? r2(p2[p2.length - 1].t + .7) : r2(S.pelea2 + 1),
    reve, reveGris: +G('reverenciaGris', r2(reve + q)), patada, chof, vuelo: Math.max(.3, chof - patada),
    cajas: camNumAV(G('cajas', [.3, 1.2, 2.1].map(d => r2(S.cajas + d)))), fermin: +G('fermin', r2(S.abro - .25)), salen: camNumAV(G('salen', [.2, .8, 1.5, 2.2].map(d => r2(S.salen + d)))),
    rosa: +G('rosa', r2(S.ultima + .3)), freno, parada, tarjetas: camNumAV(G('tarjetas', [.6, 1.4].map(d => r2(S.tarjetas + d)))) }; }
/* LO RECORRIDO: a VEL hasta el freno; del freno a la parada, frenando con la curva suave (integrada a mano) → { d, v } */
function camRecorridoAV(t, T) { const V = CAMI_AV.VEL, t0 = AVCAM.A, tf = T.freno, df = Math.max(.6, T.parada - T.freno), G = u => u * u * u - u * u * u * u / 2, F = u => u - G(u);
  if (t <= tf) return { d: V * (t - t0), v: V }; const u = clamp((t - tf) / df); return { d: V * (tf - t0) + V * df * F(u), v: V * (1 - sm(u)) }; }
/* dónde está el puente (x relativa al camión) en t: a la parada, justo delante */
const camPuenteXAV = (t, T) => camRecorridoAV(T.parada + 9, T).d - camRecorridoAV(t, T).d;
/* EL TROMPO: primero derrapa recto coleando (las ruedas bloqueadas); en el último tramo, el freno de mano lo hace girar: un cuarto de vuelta, y
   se queda con el morro hacia el puente. → { yaw (rad: π/2 = mirando a +z), z, u (0…1 del frenazo), gira (0…1 del giro) } */
function camTrompoAV(t, T) { const u = seg(t, T.freno, T.parada), gira = sm(seg(u, .42, 1)), e = 1 - Math.pow(1 - gira, 1.8), cola = .11 * Math.sin(u * 17) * sm(u / .12) * (1 - sm(seg(u, .35, .55)));
  const re = t > T.parada ? Math.exp(-(t - T.parada) * 4.5) * Math.sin((t - T.parada) * 15) * .03 : 0;
  return { yaw: PI / 2 * e + cola + re, z: lerp(CAMI_AV.Z, CAMI_AV.Z1, sm(gira)), u, gira }; }

/* =========================== EL DECORADO: SE PINTA UNA VEZ =========================== */
const CAMX_AV = {};
/* una textura de suelo y su versión corrida (el barrido de la velocidad, pintado una vez: la copia arrastrada en x, con la vuelta) */
function camCorreAV(T, L = 70, n = 9) { const c = mk(T.c.width, T.c.height), g = c.getContext('2d'), px = L * T.d;
  for (let i = 0; i < n; i++) { const dx = (i / (n - 1) - .5) * px; g.globalAlpha = 1 / (i + 1); for (const k of [-1, 0, 1]) g.drawImage(T.c, dx + k * T.c.width, 0); }
  g.globalAlpha = 1; return { ...T, c, g }; }
function camPintaAV() { const X = CAMX_AV; if (X.listo) return X; const r = mulberry32(5401);
  /* LA CALZADA: asfalto viejo de carretera comarcal, con parches, la grava que asoma, las rayas de los bordes y la discontinua del centro
     (la textura va de z 1110, arriba, a z 470, abajo: 640 cm) */
  { const T = matAsphalt(1200, 640, { line: false, c: [86, 88, 94], seed: 5402 }), g = T.g;
    for (let i = 0; i < 26; i++) { const x = r() * 1200, y = r() * 640, w = 30 + r() * 160, h = 10 + r() * 50; g.fillStyle = `rgba(${r() < .5 ? '64,66,72' : '112,114,120'},${.25 + r() * .3})`; g.fillRect(x, y, w, h); }
    /* las rodadas (más oscuras, aceite) en el carril de acá y en el de allá */
    for (const y0 of [250, 400, 470, 590]) { const gr = g.createLinearGradient(0, y0 - 16, 0, y0 + 16); gr.addColorStop(0, 'rgba(40,40,46,0)'); gr.addColorStop(.5, 'rgba(40,40,46,.22)'); gr.addColorStop(1, 'rgba(40,40,46,0)'); g.fillStyle = gr; g.fillRect(0, y0 - 16, 1200, 32); }
    /* las grietas */ g.strokeStyle = 'rgba(30,30,34,.5)'; g.lineWidth = 1; for (let i = 0; i < 30; i++) { let x = r() * 1200, y = r() * 640; g.beginPath(); g.moveTo(x, y); for (let k = 0; k < 6; k++) { x += 6 + r() * 16; y += (r() - .5) * 10; g.lineTo(x, y); } g.stroke(); }
    /* las rayas: los bordes (continuas, gastadas) y la del centro (300 de raya, 300 de hueco) */
    const raya = (x, y, w, h) => { g.fillStyle = 'rgba(238,234,220,.86)'; g.fillRect(x, y, w, h); for (let i = 0; i < w * h / 30; i++) { g.fillStyle = `rgba(90,90,96,${r() * .5})`; g.fillRect(x + r() * w, y + r() * h, 1.4, 1.4); } };
    raya(0, 18, 1200, 12); raya(0, 612, 1200, 12); raya(40, 314, 300, 12); raya(640, 314, 300, 12);
    X.asf = T; X.asfB = camCorreAV(T, 90, 11); }
  /* los arcenes: grava con hierba seca y escarcha en la sombra (el de acá, 300–470; el de allá, 1110–1250) y la hierba de acá (−1500–300) */
  { const A = matGravel(1200, 170, { seed: 5403, c: [150, 136, 110], dens: 7, leaves: 1400 }), g = A.g;
    for (let i = 0; i < 700; i++) { g.fillStyle = `rgba(236,240,246,${r() * .35})`; g.fillRect(r() * 1200, 110 + r() * 60, 1.2, 1.2); }   // la escarcha, abajo (junto a la cuneta)
    X.arc = A; X.arcB = camCorreAV(A, 110, 11); }
  X.arc2 = matGravel(1200, 140, { seed: 5404, c: [146, 132, 106], dens: 9, leaves: 900 });
  { const C = matGrass(1200, 1800, { seed: 5405, c: [104, 130, 70], d: .6 }), g = C.g;
    for (let i = 0; i < 1600; i++) { g.fillStyle = `rgba(${r() < .6 ? '214,220,206' : '170,150,100'},${r() * .4})`; g.fillRect(r() * 1200, r() * 1800, 1.6, 1.6); }   // escarcha y hierba seca
    for (let i = 0; i < 40; i++) { const x = r() * 1200, y = r() * 1800; g.fillStyle = 'rgba(206,40,40,.8)'; g.beginPath(); g.arc(x, y, 3, 0, TAU); g.fill(); }   // alguna amapola temprana (de Almagre)
    X.cesped = C; X.cespedB = camCorreAV(C, 130, 11); }
  /* EL PLÁTANO DE LA CARRETERA, sin hojas (febrero): tronco encalado hasta 1,1 m, la corteza a placas y la copa de ramas desnudas. Tres */
  X.arbol = [0, 1, 2].map(k => { const S = spr([-320, -980, 320, 12], .42), g = S.g, rr = mulberry32(5410 + k);
    const tr = (x0, y0, x1, y1, w0, w1) => { g.lineCap = 'round'; const n = 6; for (let i = 0; i < n; i++) { const a = i / n, b = (i + 1) / n; g.lineWidth = lerp(w0, w1, a); g.beginPath(); g.moveTo(lerp(x0, x1, a), lerp(y0, y1, a)); g.lineTo(lerp(x0, x1, b), lerp(y0, y1, b)); g.stroke(); } };
    g.strokeStyle = 'rgb(122,112,96)'; tr(0, 0, 8, -420, 34, 24);
    /* las ramas: cada una se abre en dos, tres veces */
    const rama = (x, y, an, L, w, d) => { const x1 = x + Math.cos(an) * L, y1 = y + Math.sin(an) * L; g.strokeStyle = d > 1 ? 'rgb(118,104,90)' : 'rgb(104,92,84)'; tr(x, y, x1, y1, w, w * .62); if (d > 0) for (const s of [-1, 1]) rama(x1, y1, an + s * (.28 + rr() * .3), L * (.62 + rr() * .2), w * .62, d - 1); };
    for (const an of [-1.95, -1.55, -1.2, -2.3]) rama(8, -400, an + (rr() - .5) * .2, 170 + rr() * 60, 15, 4);
    g.globalAlpha = .5; for (let i = 0; i < 120; i++) { const x = (rr() - .5) * 520, y = -560 - rr() * 380 + Math.abs(x) * .4; g.strokeStyle = 'rgba(96,86,80,.6)'; g.lineWidth = 1.4; g.beginPath(); g.moveTo(x, y); g.lineTo(x + (rr() - .5) * 40, y - 20 - rr() * 40); g.stroke(); } g.globalAlpha = 1;
    /* la corteza a placas (pardo, verde y crema) y la cal */
    for (let i = 0; i < 30; i++) { g.fillStyle = cssc(pick3(rr, [[150, 140, 110], [176, 170, 140], [110, 110, 90], [196, 190, 160]]), .8); const y = -110 - rr() * 300; g.beginPath(); g.ellipse((rr() - .5) * 22, y, 5 + rr() * 6, 8 + rr() * 12, 0, 0, TAU); g.fill(); }
    g.fillStyle = 'rgb(240,238,230)'; g.beginPath(); g.moveTo(-18, 0); g.lineTo(18, 0); g.lineTo(16, -110 - rr() * 10); g.lineTo(-16, -112); g.closePath(); g.fill();
    g.fillStyle = 'rgba(150,150,160,.35)'; g.fillRect(4, -112, 14, 112);   // la cal en sombra (el sol, por la izquierda)
    g.strokeStyle = 'rgba(160,150,140,.5)'; g.lineWidth = 2; g.beginPath(); g.moveTo(-16, -112); g.lineTo(16, -108); g.stroke();
    wcTex(g, S.c.width, S.c.height, .25, .2); return S; });
  /* el chopo pelado de la otra orilla (un pincel de ramitas gris plata) y el junco seco (febrero: ocre) */
  X.chopo = [0, 1].map(k => { const S = spr([-140, -1400, 140, 8], .22), g = S.g, rr = mulberry32(5420 + k); g.strokeStyle = 'rgb(150,146,136)'; g.lineWidth = 18; g.beginPath(); g.moveTo(0, 0); g.lineTo(0, -1150); g.stroke();
    for (let i = 0; i < 90; i++) { const y = -220 - rr() * 1100, w = 70 * Math.sin(clamp((-y - 150) / 1200) * PI) + 10, s = rr() < .5 ? -1 : 1; g.strokeStyle = cssc(pick3(rr, [[168, 162, 150], [140, 132, 122], [186, 178, 164]]), .7); g.lineWidth = 3; g.beginPath(); g.moveTo(0, y); g.quadraticCurveTo(s * w * .5, y - 40, s * w * (.6 + rr() * .5), y - 120 - rr() * 80); g.stroke(); }
    return S; });
  X.junco = [0, 1].map(k => { const S = spr([-170, -240, 170, 4], .7), g = S.g, rr = mulberry32(5430 + k);
    for (let i = 0; i < 34; i++) { const x = (rr() - .5) * 300, h = 100 + rr() * 130, b = (rr() - .5) * 50; g.strokeStyle = cssc(pick3(rr, [[196, 170, 110], [170, 144, 92], [212, 190, 130]])); g.lineWidth = 2.6; g.beginPath(); g.moveTo(x, 0); g.quadraticCurveTo(x + b * .3, -h * .5, x + b, -h); g.stroke();
      if (rr() < .3) { g.fillStyle = 'rgb(112,80,52)'; g.beginPath(); g.ellipse(x + b, -h + 14, 5, 17, b * .004, 0, TAU); g.fill(); } } return S; });
  /* las colinas de detrás, con Almagre: los tejados en la ladera y la torre del reloj del Ayuntamiento (a la izquierda: de allí vienen) */
  { const S = spr([-30000, -3200, 30000, 40], .03), g = S.g, rr = mulberry32(5440);
    for (const [base, c, amp, f] of [[-1700, [160, 178, 196], 1100, .00021], [-900, [128, 150, 120], 700, .00033], [-350, [116, 136, 92], 380, .0006]]) { g.fillStyle = cssc(c); g.beginPath(); g.moveTo(-30000, 40);
      for (let x = -30000; x <= 30000; x += 300) g.lineTo(x, base - amp * (.5 + .5 * Math.sin(x * f + base)) * (.6 + .4 * Math.sin(x * f * 2.7 + 1))); g.lineTo(30000, 40); g.closePath(); g.fill(); }
    /* Almagre: casitas de colores en la ladera de la izquierda y la torre del reloj */
    const casas = []; for (let i = 0; i < 90; i++) { const x = -21000 + rr() * 9000, y = -900 - rr() * 500, w = 260 + rr() * 300, h = 220 + rr() * 200; casas.push([x, y, w, h, pick3(rr, [[240, 220, 190], [236, 196, 150], [230, 230, 220], [220, 180, 160], [210, 120, 90]]), pick3(rr, [[170, 80, 60], [150, 70, 54], [180, 100, 70]])]); }
    casas.sort((a, b) => a[1] - b[1]); for (const [x, y, w, h, c, tc] of casas) { g.fillStyle = cssc(c); g.fillRect(x, y - h, w, h + 300); g.fillStyle = cssc(tc); g.beginPath(); g.moveTo(x - 30, y - h); g.lineTo(x + w / 2, y - h - 120); g.lineTo(x + w + 30, y - h); g.fill(); g.fillStyle = 'rgba(60,60,80,.45)'; g.fillRect(x + w * .3, y - h + 70, 50, 60); }
    g.fillStyle = 'rgb(236,198,146)'; g.fillRect(-16800, -2700, 420, 1600); g.fillStyle = 'rgb(130,74,60)'; g.beginPath(); g.moveTo(-16860, -2700); g.lineTo(-16590, -3150); g.lineTo(-16320, -2700); g.fill();
    g.fillStyle = 'rgb(252,248,236)'; g.beginPath(); g.arc(-16590, -2420, 130, 0, TAU); g.fill();
    wcTex(g, S.c.width, S.c.height, .25, .2); X.colinas = S; }
  /* REJILLA, al fondo: las torres grises, la Torre Sinergia con su planta 100 y, encima, su nube de siempre con la lluvia (lo único gris del día) */
  { const S = spr([-6000, -5200, 6000, 40], .05), g = S.g, rr = mulberry32(5450);
    for (let i = 0; i < 60; i++) { const x = (rr() - .5) * 8400, y = -3700 - rr() * 1000 + Math.abs(x) * .08, R = 500 + rr() * 700, c = 104 + rr() * 26, gr = g.createRadialGradient(x, y, 0, x, y, R);
      gr.addColorStop(0, `rgba(${c},${c + 4},${c + 14},.5)`); gr.addColorStop(.6, `rgba(${c},${c + 4},${c + 14},.25)`); gr.addColorStop(1, `rgba(${c},${c + 4},${c + 14},0)`); g.fillStyle = gr; g.fillRect(x - R, y - R, 2 * R, 2 * R); }
    for (let i = 0; i < 160; i++) { const x = (rr() - .5) * 7600, y0 = -3500 + rr() * 400, gr = g.createLinearGradient(0, y0, 0, -100); gr.addColorStop(0, 'rgba(126,132,148,.22)'); gr.addColorStop(1, 'rgba(126,132,148,0)'); g.strokeStyle = gr; g.lineWidth = 16 + rr() * 26; g.beginPath(); g.moveTo(x, y0); g.lineTo(x - 260, -100); g.stroke(); }
    for (let i = 0; i < 40; i++) { const x = (rr() - .5) * 9000, w = 300 + rr() * 500, h = 600 + rr() * 1600; g.fillStyle = cssc(shc([134, 138, 150], (rr() - .5) * .2)); g.fillRect(x, -h, w, h + 40); g.fillStyle = 'rgba(200,206,220,.25)'; for (let yy = -h + 60; yy < -40; yy += 90) g.fillRect(x + 30, yy, w - 60, 24); }
    g.fillStyle = 'rgb(120,124,136)'; g.fillRect(-500, -4300, 1000, 4340); g.fillStyle = 'rgb(150,156,170)'; g.fillRect(-500, -4300, 1000, 260); g.fillStyle = 'rgba(214,220,236,.6)'; for (let yy = -3900; yy < -60; yy += 120) g.fillRect(-440, yy, 880, 26);
    g.fillStyle = 'rgb(104,108,120)'; g.fillRect(-90, -4800, 180, 520);   // la antena
    X.rejilla = S; }
  /* el letrero de fin de poblado: ALMAGRE tachado en rojo (blanco, con su marco negro) y, enfrente, la flecha de REJILLA */
  { const T = tex(120, 60, 4), g = T.g; g.fillStyle = 'rgb(246,244,238)'; g.fillRect(0, 0, 120, 60); g.strokeStyle = 'rgb(30,30,34)'; g.lineWidth = 3; g.strokeRect(4, 4, 112, 52);
    g.fillStyle = 'rgb(30,30,34)'; g.font = '700 24px "Josefin Sans", sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('ALMAGRE', 60, 32, 100);
    g.strokeStyle = 'rgb(200,36,40)'; g.lineWidth = 7; g.beginPath(); g.moveTo(10, 52); g.lineTo(110, 8); g.stroke(); X.finAlmagre = T; }
  { const T = tex(150, 40, 4), g = T.g; g.fillStyle = 'rgb(236,238,242)'; g.beginPath(); g.moveTo(0, 0); g.lineTo(130, 0); g.lineTo(150, 20); g.lineTo(130, 40); g.lineTo(0, 40); g.closePath(); g.fill(); g.strokeStyle = 'rgb(40,42,52)'; g.lineWidth = 2.5; g.stroke();
    g.fillStyle = 'rgb(40,42,52)'; g.font = '30px "Bebas Neue", sans-serif'; g.textAlign = 'left'; g.textBaseline = 'middle'; g.fillText('REJILLA  4', 10, 22, 118); X.flecha = T; }
  /* la piedra del puente (sillería con líquenes) para los pretiles */
  X.sillar = matAshlar(600, 90, { seed: 5460, bw: 46, bh: 22, d: .9, c: [184, 172, 150] });
  X.listo = true; return X; }
LOAD_AV.push(['Asfaltando la carretera de Rejilla…', () => { camPintaAV(); camCieloPintaAV(); }], ['Echando el freno de mano…', () => { camFrenoFondoAV(); camPalmoFondoAV(); }]);

/* =========================== EL DECORADO: CADA CUADRO =========================== */
/* lo de muy lejos (colinas, Rejilla) se dibuja con la cámara corrida: casi no se mueve */
function camLejosAV(dx, fn) { const cx = CAM.x; CAM.x = cx + dx; try { fn(); } finally { CAM.x = cx; } }
/* una franja de suelo en tramos de L cm que corren con el recorrido d (T: textura; Tb: la corrida, si va deprisa) */
function camFranjaAV(T, Tb, d, z0, z1, rapido, L = 1200, ext = 5200) { const m = ((d % L) + L) % L, X = rapido && Tb ? Tb : T;
  for (let k = Math.floor((CAM.x - ext + m) / L) - 1; (k * L - m) < CAM.x + ext; k++) { const a = k * L - m; hplane(X, a, a + L, z0, z1, 0); } }
/* el sol (bajo, por la izquierda, un poco por detrás de los árboles de allá) en pantalla y su halo */
/* el cielo de febrero a las 8:12: una tira de degradado, el halo del sol y tres nubes, pintados una vez (así cada cuadro solo estira y copia) */
const CAM_TONO_AV = { tone: [255, 246, 232], vig: .44 };   /* el único tono de postFx de la escena (cambiarlo en un corte rehace su lienzo: un tirón) */
function camCieloPintaAV() { const X = CAMX_AV; if (X.cielo) return X;
  { const c = mk(4, 512), g = c.getContext('2d'), gr = g.createLinearGradient(0, 0, 0, 512); gr.addColorStop(0, 'rgb(106,150,206)'); gr.addColorStop(.62, 'rgb(176,200,222)'); gr.addColorStop(1, 'rgb(246,226,196)'); g.fillStyle = gr; g.fillRect(0, 0, 4, 512); X.cielo = c; }
  { const c = mk(256, 256), g = c.getContext('2d'), h = g.createRadialGradient(128, 128, 0, 128, 128, 128); h.addColorStop(0, 'rgba(255,236,190,.75)'); h.addColorStop(.12, 'rgba(255,220,170,.35)'); h.addColorStop(1, 'rgba(255,220,170,0)'); g.fillStyle = h; g.fillRect(0, 0, 256, 256); X.halo = c; }
  X.nubes = [0, 1, 2].map(k => { const c = mk(320, 120), g = c.getContext('2d'), r = mulberry32(5470 + k); for (let i = 0; i < 9; i++) { const x = 60 + r() * 200, y = 50 + (r() - .5) * 30, R = 30 + r() * 34, gr = g.createRadialGradient(x, y, 0, x, y, R);
    gr.addColorStop(0, 'rgba(255,255,255,.5)'); gr.addColorStop(.6, 'rgba(255,255,255,.24)'); gr.addColorStop(1, 'rgba(255,255,255,0)'); g.fillStyle = gr; g.fillRect(x - R, y - R, 2 * R, 2 * R); } return c; });
  return X; }
function camCieloAV(t, o) { const X = camCieloPintaAV(), hz = toPx(PJ(0, 0, 60000))[1], hb = Math.max(H * .3, hz); ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0);
  ctx.drawImage(X.cielo, 0, 0, 4, 512, 0, 0, W, hb); if (hb < H) { ctx.fillStyle = 'rgb(246,226,196)'; ctx.fillRect(0, hb - 1, W, H - hb + 1); }
  const sp = toPx(PJ(CAM.x - 60000, -9000, 60000 + CAM.z)), sx = clamp(sp[0], -W * .3, W * .35), sy = Math.min(sp[1], hz - H * .05), R = H * .9; ctx.globalAlpha = o.k ?? 1; ctx.drawImage(X.halo, sx - R, sy - R, 2 * R, 2 * R);
  /* las nubes: tres, que derivan despacio (en pantalla, como las de nubesVivas) */ ctx.globalAlpha = .8; for (let i = 0; i < 3; i++) { const w = H * (.42 + hsh(i, 54) * .2), x = ((hsh(i, 55) * (W + w) + t * H * .012 * (1 + hsh(i, 56))) % (W + w)) - w, y = H * (.04 + hsh(i, 57) * .12); ctx.drawImage(X.nubes[i], x, y, w, w * .375); }
  ctx.restore(); T0(); }
/* EL PUENTE DE LA RIBERA (piedra: tablero, pretiles con su albardilla, los tajamares en el agua y el arco), en x = xb, hacia +z */
function camPuenteAV(t, xb, put_) { const P = CAMI_AV.PUENTE, X = CAMX_AV, R = CAMI_AV.RIO, hw = P.hw, piedra = [176, 164, 142];
  if (Math.abs(xb - CAM.x) > 9000) return;
  /* el tablero (el camino de tierra apisonada sobre la piedra) y la boca del cruce (el asfalto que se abre en curva) */
  put_(P.z1 + 400, () => { const Q = poly3([[xb - hw, 0, P.z0 - 30], [xb + hw, 0, P.z0 - 30], [xb + hw, 0, P.z1], [xb - hw, 0, P.z1]]); if (Q) { ctx.fillStyle = 'rgb(150,136,112)'; ctx.fill(Q); }
    const Q2 = poly3([[xb - hw - 160, 0, CAMI_AV.ROAD[1] - 4], [xb + hw + 160, 0, CAMI_AV.ROAD[1] - 4], [xb + hw, 0, P.z0 - 20], [xb - hw, 0, P.z0 - 20]]); if (Q2) { ctx.fillStyle = 'rgb(90,92,98)'; ctx.fill(Q2); }
    /* las rodadas del camino */ for (const dx of [-80, 80]) { const Qr = poly3([[xb + dx - 16, -.2, P.z0], [xb + dx + 16, -.2, P.z0], [xb + dx + 16, -.2, P.z1], [xb + dx - 16, -.2, P.z1]]); if (Qr) { ctx.fillStyle = 'rgba(110,96,76,.6)'; ctx.fill(Qr); } } });
  /* el agua bajo el puente: el arco (la boca negra y su reflejo) en la cara de acá del tajamar no se ve desde la carretera; se ven los pretiles */
  for (const sd of [-1, 1]) { const x = xb + sd * hw, z0 = P.z0, z1 = P.z1;
    put_(z0 + 2, () => { if (z0 - CAM.z < 20) return;
      /* el pretil: una pared de sillería de 70 cm, con la albardilla clara encima; los extremos, con el poste de arranque */
      const cara = sd * (CAM.x - x) < 0 ? -1 : 1, xi = x - sd * 26;
      if (X.sillar) { vplane(X.sillar, [cara > 0 ? x : xi, z1], [cara > 0 ? x : xi, z0], -P.alto, 0, { n: 24 }); }
      const A = poly3([[xi, -P.alto, z0], [x, -P.alto, z0], [x, -P.alto, z1], [xi, -P.alto, z1]]); if (A) { ctx.fillStyle = 'rgb(214,206,188)'; ctx.fill(A); }
      const F = poly3([[xi, -P.alto - 4, z0 - 1], [x, -P.alto - 4, z0 - 1], [x, 0, z0 - 1], [xi, 0, z0 - 1]]); if (F) { ctx.fillStyle = cssc(shc(piedra, -.08)); ctx.fill(F); ctx.strokeStyle = 'rgba(90,80,66,.5)'; ctx.lineWidth = Math.max(.5 / U, 1.2 * PS(z0)); ctx.stroke(F); }
      /* el poste de arranque (un sillar más alto con su bola) */ const pc = PJ(x - sd * 13, -P.alto - 30, z0 + 8), ps = PS(z0); ctx.fillStyle = cssc(shc(piedra, .04)); ctx.fillRect(pc[0] - 15 * ps, pc[1], 30 * ps, 30 * ps); ctx.fillStyle = 'rgb(206,198,180)'; ctx.beginPath(); ctx.arc(pc[0], pc[1] - 8 * ps, 12 * ps, 0, TAU); ctx.fill(); }); }
  /* el letrero de fin de poblado (a la derecha de la boca) y la flecha de REJILLA en su poste (a la izquierda) */
  const lx = xb + hw + 90, lz = P.z0 - 40;
  put_(lz, () => { if (lz - CAM.z < 20) return; cil3([lx, 0, lz], [lx, -190, lz], 3.4, [140, 142, 150], { shine: .6 }); if (X.finAlmagre) vplane(X.finAlmagre, [lx - 60, lz - 2], [lx + 60, lz - 2], -250, -190); });
  const fx = xb - hw - 70, fz = P.z0 - 60;
  put_(fz, () => { if (fz - CAM.z < 20) return; cil3([fx, 0, fz], [fx, -210, fz], 3.4, [140, 142, 150], { shine: .6 }); if (X.flecha) vplane(X.flecha, [fx - 30, fz - 2], [fx + 120, fz - 2], -245, -205); }); }
/* LA CARRETERA DE REJILLA (ver la cabecera). o: { d (recorrido), v (velocidad), xb (el puente), items(put_), charco: [x, z, rx, rz] | null, fx(t) } */
function camCarreteraAV(t, o) { const Q = CAMI_AV, X = camPintaAV(), d = o.d, rap = (o.v ?? 0) > 250, xb = o.xb;
  camCieloAV(t, { k: 1 });
  /* lo lejano: Rejilla en la línea del puente (casi quieta) y las colinas con Almagre (a la izquierda) */
  camLejosAV(-xb * .985, () => { if (X.rejilla) bill(X.rejilla, 0, 0, Q.REJ_Z, { a: .92 }); });
  camLejosAV(d * .02, () => { if (X.colinas) bill(X.colinas, 0, 0, 60000); });
  /* la neblina del horizonte (una banda clara sobre las colinas) */
  { const a = PJ(0, -300, 40000)[1], b = PJ(0, 0, 40000)[1]; ctx.save(); const g = ctx.createLinearGradient(0, a - 60, 0, b + 4); g.addColorStop(0, 'rgba(244,236,224,0)'); g.addColorStop(1, 'rgba(244,236,224,.65)'); ctx.fillStyle = g; ctx.fillRect(-SW, a - 60, SW * 2, b - a + 70); ctx.restore(); }
  /* los campos de la otra orilla (verde de invierno, en bandas que se van) y su linde */
  const campo = (z0, z1, c) => { const P = poly3([[CAM.x - 90000, 0, z1], [CAM.x + 90000, 0, z1], [CAM.x + 90000, 0, z0], [CAM.x - 90000, 0, z0]]); if (P) { ctx.fillStyle = cssc(c); ctx.fill(P); } };
  campo(9000, 40000, [150, 166, 120]); campo(4800, 9000, [128, 152, 92]); campo(3000, 4800, [140, 150, 86]); campo(2120, 3000, [118, 142, 80]);
  /* surcos del campo cercano (corren) */ { const L = 260, m = ((d % L) + L) % L; ctx.strokeStyle = 'rgba(84,104,60,.35)'; ctx.lineWidth = Math.max(.6 / U, 1.4 * PS(3400)); ctx.beginPath(); for (let x = Math.floor((CAM.x - 9000) / L) * L - m; x < CAM.x + 9000; x += L) { const a = PJ(x, 0, 2400), b = PJ(x + 900, 0, 4600); ctx.moveTo(a[0], a[1]); ctx.lineTo(b[0], b[1]); } ctx.stroke(); }
  /* el río: el agua fría con el cielo, la corriente y la neblina que sube */
  { const R = Q.RIO, P = poly3([[CAM.x - 90000, 0, R[1]], [CAM.x + 90000, 0, R[1]], [CAM.x + 90000, 0, R[0]], [CAM.x - 90000, 0, R[0]]]);
    if (P) { const a = PJ(0, 0, R[1])[1], b = PJ(0, 0, R[0])[1]; ctx.save(); ctx.clip(P); const g = ctx.createLinearGradient(0, a, 0, b); g.addColorStop(0, 'rgb(176,198,214)'); g.addColorStop(1, 'rgb(110,140,150)'); ctx.fillStyle = g; ctx.fillRect(-SW, a - 4, SW * 2, b - a + 8);
      ctx.strokeStyle = 'rgba(236,244,250,.45)'; for (let i = 0; i < 40; i++) { const z = R[0] + 20 + hsh(i, 1) * (R[1] - R[0] - 40), Lx = 9000, x = CAM.x - 4500 + (((hsh(i, 2) * Lx - d + t * 70) % Lx) + Lx) % Lx, p = PJ(x, 0, z), q2 = PJ(x + 80 + hsh(i, 3) * 140, 0, z); ctx.lineWidth = Math.max(.5 / U, 1.6 * PS(z)); ctx.beginPath(); ctx.moveTo(p[0], p[1]); ctx.lineTo(q2[0], q2[1]); ctx.stroke(); }
      ctx.restore(); } }
  /* la otra orilla: los chopos pelados (corren despacio por la distancia) y los juncos de las dos orillas */
  const per = (P0, x0, fn, ext = 9000) => { const m = ((d % P0) + P0) % P0; for (let k = Math.floor((CAM.x - ext + m) / P0) - 1; k * P0 - m < CAM.x + ext; k++) fn(k * P0 + x0 - m, k); };
  per(520, 0, (x, k) => { const z = 2260 + hsh(k, 3) * 220; put(z, () => { if (X.chopo) bill(X.chopo[k & 1], x + hsh(k, 4) * 200, 0, z, { k: .8 + hsh(k, 5) * .5 }); }); }, 14000);
  per(620, 0, (x, k) => { if (hsh(k, 11) < .3) return; const z = Q.RIO[1] + 30; put(z, () => { if (X.junco) bill(X.junco[k & 1], x + hsh(k, 6) * 200, 0, z, { k: .55 + hsh(k, 12) * .2 }); }); });
  per(900, 60, (x, k) => { if (hsh(k, 13) < .45) return; const z = Q.RIO[0] + 10; put(z, () => { if (X.junco) bill(X.junco[(k + 1) & 1], x + hsh(k, 7) * 300, 0, z, { k: .5 + hsh(k, 14) * .25 }); }); });
  /* el prado de acá del río y los arcenes, la calzada y la hierba de acá */
  campo(Q.PRADO[0], Q.PRADO[1], [124, 144, 84]);
  camFranjaAV(X.arc2, null, d, Q.ARC2[0], Q.ARC2[1], rap);
  camFranjaAV(X.asf, X.asfB, d, Q.ROAD[0], Q.ROAD[1], rap);
  camFranjaAV(X.arc, X.arcB, d, Q.ARC[0], Q.ARC[1], rap);
  if (CAM.z < Q.ARC[0] - 10) camFranjaAV(X.cesped, X.cespedB, d, Math.max(-1500, CAM.z + 14), Q.ARC[0], rap, 1200, 4200);
  /* la neblina sobre el río (dos franjas bajas que derivan) */
  if (typeof brumaSuelo === 'function') put(Q.RIO[0] - 5, () => brumaSuelo(t, { x0: CAM.x - 5000, x1: CAM.x + 5000, z0: Q.RIO[0], z1: Q.RIO[1] }, { a: .26, n: 5, y: 10, col: [244, 244, 246], seed: 541 }));
  /* EL CHARCO de la cuneta (viaja con el suelo) */
  if (o.charco && typeof charcoPx === 'function') { const [cx, cz, rx, rz] = o.charco; if (Math.abs(cx - CAM.x) < 5000) put(cz + rz + 2, () => charcoPx(t, [cx, cz, rx, rz], { sky: [[150, 186, 222], [236, 228, 214]], rain: 0, glint: .6, wet: .5 })); }
  /* LOS PLÁTANOS de allá (cada 11,5 m) con su sombra larga sobre la calzada (el sol bajo, por detrás: las sombras vienen hacia acá) */
  per(Q.ARBOL_P, 300, (x, k) => { const z = Q.ARBOL + (hsh(k, 8) - .5) * 30, S = X.arbol ? X.arbol[((k % 3) + 3) % 3] : null;
    put(Q.ROAD[1] + 2, () => { const P = poly3([[x - 12, -.3, z], [x + 12, -.3, z], [x + 340, -.3, Q.ARC[0] - 60], [x + 300, -.3, Q.ARC[0] - 60]]); if (P) { ctx.fillStyle = 'rgba(40,46,70,.16)'; ctx.fill(P); } });
    put(z, () => { if (S) { sombraContacto(x - 16, x + 16, z - 14, z + 14, { round: true, r: 16, a: .4 }); bill(S, x, 0, z, { k: .95 + hsh(k, 9) * .15 }); } }); }, 7000);
  /* los postes del tendido (madera, cada 26 m) con sus dos cables combados, al otro lado del río */
  { const P0 = 2600, m = ((d % P0) + P0) % P0, z = 1500, xs = []; for (let k = Math.floor((CAM.x - 9000 + m) / P0) - 1; k * P0 - m < CAM.x + 9000; k++) xs.push(k * P0 - m + 900);
    put(z, () => { if (z - CAM.z < 40) return; for (const x of xs) cil3([x, 0, z], [x, -720, z], 9, [104, 86, 66], { shine: .3 }); ctx.strokeStyle = 'rgba(40,40,48,.55)'; ctx.lineWidth = Math.max(.5 / U, 1.2 * PS(z));
      ctx.beginPath(); for (let i = 0; i < xs.length - 1; i++) for (const dy of [700, 660]) { const a = PJ(xs[i], -dy, z), b = PJ(xs[i + 1], -dy, z), c = PJ((xs[i] + xs[i + 1]) / 2, -dy + 90, z); ctx.moveTo(a[0], a[1]); ctx.quadraticCurveTo(c[0], c[1], b[0], b[1]); } ctx.stroke(); }); }
  /* los hitos de la cuneta de acá (blancos con la banda negra), cada 50 m: cruzan el cuadro de un latigazo */
  per(5000, 2000, (x, k) => { const z = Q.ARC[0] - 40; put(z, () => { if (z - CAM.z < 30) return; const st = (o.v ?? 0) / 50;
    for (let gh = rap ? 3 : 0; gh >= 0; gh--) { ctx.save(); ctx.globalAlpha = gh ? .16 / gh : 1; cil3([x + gh * st, 0, z], [x + gh * st, -100, z], 9, [240, 240, 236], { shine: .5 }); ctx.restore(); }
    const a = PJ(x - 9, -78, z - 9), b = PJ(x + 9, -66, z - 9); ctx.fillStyle = 'rgb(30,30,34)'; ctx.fillRect(a[0], a[1], b[0] - a[0], b[1] - a[1]); }); }, 7000);
  camPuenteAV(t, xb, put);
  if (o.items) o.items(put, t);
  flush();
  if (o.fx) o.fx(t); }

/* =========================== EL CAMIÓN =========================== */
/* la puerta de atrás de reserva (mientras K no publique camionDestruAV): la trampilla de chapa, con ARCHIVO GENERAL · REJILLA y debajo, en letra
   pequeña, DESTRUCCIÓN CERTIFICADA · PLANTA 60 · TRIZAS (220 × 130 cm; una vez) */
function camPuertaTexAV() { const X = CAMX_AV; if (X.puerta) return X.puerta; const w = 220, h = 130, T = tex(w, h, 6), g = T.g;
  g.fillStyle = 'rgb(128,132,142)'; g.fillRect(0, 0, w, h);
  for (let x = 8; x < w; x += 18) { g.fillStyle = 'rgba(255,255,255,.12)'; g.fillRect(x, 0, 2, h); g.fillStyle = 'rgba(0,0,0,.16)'; g.fillRect(x + 2, 0, 2, h); }   // las costillas de la chapa
  g.fillStyle = 'rgba(0,0,0,.25)'; g.fillRect(0, h - 6, w, 6); g.fillStyle = 'rgba(255,255,255,.2)'; g.fillRect(0, 0, w, 2);
  for (const [x, y] of [[6, 6], [w - 6, 6], [6, h - 10], [w - 6, h - 10], [w / 2, 6]]) { g.fillStyle = 'rgb(84,86,96)'; g.beginPath(); g.arc(x, y, 1.6, 0, TAU); g.fill(); g.fillStyle = 'rgba(255,255,255,.4)'; g.beginPath(); g.arc(x - .4, y - .4, .6, 0, TAU); g.fill(); }
  /* la placa con el rótulo grande */ g.fillStyle = 'rgb(238,240,244)'; g.fillRect(20, 18, 180, 34); g.strokeStyle = 'rgb(54,56,66)'; g.lineWidth = 1.2; g.strokeRect(21, 19, 178, 32);
  g.fillStyle = 'rgb(40,42,52)'; g.font = '27px "Bebas Neue", sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('ARCHIVO GENERAL · REJILLA', 110, 36.5, 170);
  /* LA LETRA PEQUEÑA, en una tira de vinilo blanco, debajo */ g.fillStyle = 'rgb(232,234,238)'; g.fillRect(40, 58, 140, 9); g.fillStyle = 'rgb(46,48,58)'; g.font = '700 5.4px "Space Mono", monospace'; g.fillText('DESTRUCCIÓN CERTIFICADA · PLANTA 60 · TRIZAS', 110, 62.8, 134);
  /* el sello de Sinergia y las bandas reflectantes */ g.fillStyle = 'rgb(60,62,74)'; g.fillRect(186, 80, 16, 16); g.fillStyle = 'rgb(236,238,242)'; g.fillRect(189, 83, 4, 4); g.fillRect(195, 89, 4, 4);
  for (let x = 0; x < w; x += 20) { g.fillStyle = (x / 20) % 2 ? 'rgb(236,236,236)' : 'rgb(200,40,44)'; g.fillRect(x, h - 22, 20, 10); }
  /* los cierres */ for (const x of [30, w - 30]) { g.fillStyle = 'rgb(70,72,80)'; g.fillRect(x - 3, 70, 6, 34); g.fillStyle = 'rgb(160,164,172)'; g.fillRect(x - 2, 72, 2, 30); }
  return X.puerta = T; }
/* una tira de textura en un cuadrilátero del camión (cuatro puntos del mundo: arriba-izq, arriba-der, abajo-izq; en n tiras verticales) */
function camPanelAV(T, A, B, C, D, n = 10) { for (let i = 0; i < n; i++) { const f0 = i / n, f1 = (i + 1) / n, L = (P, Q, f) => [lerp(P[0], Q[0], f), lerp(P[1], Q[1], f), lerp(P[2], Q[2], f)];
    const a = L(A, B, f0), b = L(A, B, f1), c = L(C, D, f0); if (Math.min(a[2], b[2], c[2]) - CAM.z < 12) continue; texStrip(T, f0, f1, 0, 1, PJ(...a), PJ(...b), PJ(...c)); } }
/* LA PUERTA DE ATRÁS de reserva, en el canto de atrás de la caja (u0), de la altura del chasis a la de la barandilla, mirando hacia atrás */
function camPuertaCamAV(put_, R) { const K = typeof PEL_CAM_DN !== 'undefined' ? PEL_CAM_DN : { U0: -330, PISO: 118, AN: 110, BARANDA: 74 }, u = K.U0 - .5, v0 = 60, v1 = K.PISO + K.BARANDA - 4, an = K.AN;
  const c = R.W3(u, (v0 + v1) / 2, 0); put_(c[2] - 2 * Math.sin(R.yaw), () => { const T = camPuertaTexAV(), w3 = (w, v) => R.W3(u, v, w), sg = R.fl > 0 ? 1 : -1;
    /* se ve desde detrás (la cara mira hacia −u): de cerca a lejos según el lado */ const n = [-Math.cos(R.yaw) * R.fl, 0, -Math.sin(R.yaw) * R.fl], vis = (CAM.x - c[0]) * n[0] + (CAM.z - c[2]) * n[2] > 0;
    if (vis) camPanelAV(T, w3(-an * sg, v1), w3(an * sg, v1), w3(-an * sg, v0), w3(an * sg, v0), 14);
    else { const P = poly3([w3(-an, v1), w3(an, v1), w3(an, v0), w3(-an, v0)]); if (P) { ctx.fillStyle = 'rgb(112,116,126)'; ctx.fill(P); } }
    /* el canto de arriba (claro) */ const Q = poly3([w3(-an, v1), w3(an, v1), R.W3(u + 5, v1, an), R.W3(u + 5, v1, -an)]); if (Q) { ctx.fillStyle = 'rgb(176,180,188)'; ctx.fill(Q); } }); }
/* TITULAR Y PORTADA en la cabina, de reserva: detrás del cristal de la ventanilla de acá (Portada delante, Titular al volante, detrás) */
function camCabinaGenteAV(put_, t, R, o = {}) { if (typeof pelCamTexDN !== 'function' || typeof PEL_CAM_DN === 'undefined') return; const K = PEL_CAM_DN, X = pelCamTexDN(), V = X.ventana, u0 = K.UC0, u1 = K.UC1, uL = f => R.fl > 0 ? u0 + f : u1 - f;
  const vT = 292 - V[2] * (246 / 240), vB = 292 - V[3] * (246 / 240), wv = -K.AN + 3, a = R.W3(uL(V[0]), vT, wv), b = R.W3(uL(V[1]), vT, wv), cc = R.W3(uL(V[1]), vB, wv), d = R.W3(uL(V[0]), vB, wv);
  if (a[2] - CAM.z < 20) return; const n = [Math.sin(R.yaw), 0, -Math.cos(R.yaw)]; if ((CAM.x - a[0]) * n[0] + (CAM.z - a[2]) * n[2] < 0) return;
  put_(Math.min(a[2], d[2]) - 3.2, () => { const P = poly3([a, b, cc, d]); if (!P) return; ctx.save(); ctx.clip(P);
    ctx.fillStyle = 'rgb(46,52,62)'; ctx.fill(P);   /* el interior en penumbra */
    const um = uL((V[0] + V[1]) / 2), habla = w => typeof hablaTP === 'function' && hablaTP(w, t);
    for (const [id, du, w, vy, f] of [['titular', 18, 40, 150, o.titular || {}], ['portada', -14, -50, 168, o.portada || {}]]) { if (!ELENCO[id]) continue; const p = R.W3(um + du, vy, w), cell = pxCell(id, p[2]), c = elencoCanvas(id, { blink: blinkAt(t, w), talk: habla(id), ...f }), q = toPx(PJ(p[0], p[1], p[2]));
      ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.imageSmoothingEnabled = false; ctx.globalAlpha = id === 'titular' ? .82 : .95; ctx.translate(Math.round(q[0]), Math.round(q[1])); ctx.scale(R.fl, 1); ctx.drawImage(c, -(c.foot + .5) * cell, -c.height * cell, c.width * cell, c.height * cell); ctx.restore(); T0(); }
    /* las tarjetas de Sinergia, en el salpicadero (bajo el borde de la ventanilla) */
    if (o.tarjetas != null && t > o.tarjetas) for (let i = 0; i < 2; i++) { const e = clamp((t - o.tarjetas - i * .5) / .5), p = R.W3(uL(V[0] + 20 + i * 30), lerp(vB + 50, vB + 6, sm(e)), wv + 6), s = PS(p[2]), q = PJ(...p); if (e <= 0) continue;
      ctx.save(); ctx.translate(q[0], q[1]); ctx.rotate(-.2 + i * .3); ctx.fillStyle = 'rgb(240,242,246)'; ctx.fillRect(-7 * s, -4.5 * s, 14 * s, 9 * s); ctx.fillStyle = 'rgb(60,62,74)'; ctx.fillRect(-6 * s, -3.5 * s, 4 * s, 4 * s); ctx.fillStyle = 'rgb(200,40,44)'; ctx.fillRect(-1 * s, -3 * s, 7 * s, 1.2 * s); ctx.restore(); }
    /* el reflejo del cielo en el cristal */ const g0 = toPx(PJ(...a)), g1 = toPx(PJ(...cc)); ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); const gr = ctx.createLinearGradient(g0[0], g0[1], g1[0], g1[1]); gr.addColorStop(0, 'rgba(230,240,255,.32)'); gr.addColorStop(.4, 'rgba(230,240,255,.04)'); gr.addColorStop(.55, 'rgba(230,240,255,.16)'); gr.addColorStop(1, 'rgba(230,240,255,0)'); ctx.fillStyle = gr; ctx.fillRect(Math.min(g0[0], g1[0]), Math.min(g0[1], g1[1]), Math.abs(g1[0] - g0[0]), Math.abs(g1[1] - g0[1])); ctx.restore(); T0();
    ctx.restore(); }); }
/* LA PUERTA DE ATRÁS DE K, otra vez y encima, cuando el camión enseña la trasera a la cámara (después del trompo): la de K va en el orden de la
   vista de lado y las cajas de la caja de carga se le pondrían delante */
function camPuertaEncimaAV(put_, R) { if (typeof kitCamTexAV !== 'function' || typeof PEL_CAM_DN === 'undefined') return; const K = PEL_CAM_DN, X2 = kitCamTexAV(), hP = 60, AN = K.AN, q = (w, up) => R.W3(K.U0, K.PISO + up, w), c = q(0, hP / 2);
  if (c[2] - CAM.z < 30) return; put_(c[2] - 40, () => { const P = poly3([q(-AN, 0), q(AN, 0), q(AN, hP), q(-AN, hP)]); if (P) { ctx.fillStyle = 'rgb(108,112,122)'; ctx.fill(P); }
    const n = 14, wl = R.fl > 0 ? AN : -AN; for (let i = 0; i < n; i++) { const a0 = lerp(wl, -wl, i / n), a1 = lerp(wl, -wl, (i + 1) / n), A = q(a0, hP), B = q(a1, hP), C = q(a0, 0); texStrip(X2.puerta, i / n, (i + 1) / n, 0, 1, PJ(...A), PJ(...B), PJ(...C)); }
    const top = poly3([q(-AN, hP), q(AN, hP), R.W3(K.U0 + 4, K.PISO + hP, AN), R.W3(K.U0 + 4, K.PISO + hP, -AN)]); if (top) { ctx.fillStyle = 'rgb(150,154,162)'; ctx.fill(top); } }); }
/* EL CAMIÓN: camionDestruAV (K) si está; si no, camionDN con la puerta de atrás y Titular y Portada de reserva. o: { x, z, d, v, yaw, frena,
   tarjetas, caras: { titular, portada }, items(put_, t, R) } → R */
function camCamionAV(t, put_, o) { const yaw = o.yaw ?? 0, x = o.x ?? 0, z = o.z ?? CAMI_AV.Z, K = typeof camionDestruAV === 'function', tp = o.titular !== false;
  const items = (pp, tt, R) => { if (K && Math.abs(yaw) > 1.1) camPuertaEncimaAV(pp, R); if (!K) { camPuertaCamAV(pp, R); if (tp) camCabinaGenteAV(pp, tt, R, { titular: (o.caras || {}).titular, portada: (o.caras || {}).portada, tarjetas: o.tarjetas }); } if (o.items) o.items(pp, tt, R); };
  const opc = { put_, anda: o.v ?? 0, recorrido: o.d ?? 0, frena: o.frena, cajas: [], rosa: false, conductor: false, tarjetas: o.tarjetas, caras: o.caras, titular: tp, ralenti: true, humo: o.humo,
    ...(Math.abs(yaw) > 1e-4 ? { derrapa: t - 2.5, derrapaAng: yaw / .35 } : {}), items };
  if (K) return camionDestruAV(t, x, z, opc);
  if (typeof camionDN === 'function') return camionDN(t, x, z, opc);
  return null; }

/* =========================== LOS PERSONAJES =========================== */
/* un vecino del elenco con su parpadeo y su boca (habla cuando le toca), recortado por una línea de pantalla (o.corte: la y en px del borde de su
   caja: así se ve dentro) · o.flip, o.k, o.tiembla (0…1), o.rot, o.a, o.zs, o.who */
function camVecAV(put_, t, id, f, x, y, z, o = {}) { if (!ELENCO[id]) id = 'teo'; const ff = { blink: blinkAt(t, x * .013 + z * .007 + id.length), talk: typeof hablaTP === 'function' && hablaTP(o.who ?? id, t), ...f };
  put_(o.zs ?? z - .3, () => { if (z - CAM.z < 15) return; const c = elencoCanvas(id, ff), cell = pxCell(id, z, o.k), jx = o.tiembla ? Math.round(Math.sin(t * 61 + x) * 1.2 * o.tiembla) * cell * .5 : 0, [fx, fy] = pxFoot(x, y, z);
    let crop; if (o.corte != null) { crop = Math.ceil((o.corte - (fy - c.height * cell)) / cell); if (crop <= 0) return; if (crop >= c.height) crop = undefined; }
    if (o.shadow !== false && o.corte == null) pxShadow(id, x, z, y); pxBlit(c, fx + jx, fy, cell, { flip: o.flip, a: o.a, rot: o.rot, crop }); if (o.after) o.after(fx + jx, fy, cell, c); }); }
/* la cabeza de alguien en pantalla (px): la y que va en POS[who] (el bocadillo sube si está en la mitad de abajo) */
const camCabezaAV = (x, y, z, alto) => toPx(PJ(x, -(y + alto), z))[1];
/* RAMIRO (el de cuac-fu, con gabardina y fedora): ramDueloTN; o.p, o.eye, o.flip, o.rot, o.tumbado, o.hat… */
function camRamAV(put_, t, x, y, z, o = {}) { if (typeof ramDueloTN === 'function') return ramDueloTN(put_, t, x, y, z, o); if (typeof ramiroPeleaDN === 'function') return ramiroPeleaDN(put_, t, { x, y, z, p: o.p, dir: o.flip ? -1 : 1, eye: o.eye }, o); return null; }
/* EL RAMIRO GRIS DE ATAQUE: ramiroGrisAV (K) o copiaAtaqueDN */
function camGrisAV(put_, t, x, y, z, o = {}) { if (typeof ramiroGrisAV === 'function') return ramiroGrisAV(put_, t, x, z, { ...o, y, f: o.p }); if (typeof copiaAtaqueDN === 'function') return copiaAtaqueDN(put_, t, x, y, z, { who: 'gris', ...o }); return null; }
/* LA CHISTERA APLASTADA de Don Próspero: los píxeles del sombrero de su propio sprite, chafados como un acordeón y torcidos */
function camChisteraAV() { const X = CAMX_AV; if (X.chistera) return X.chistera; const A = elencoCanvas('prospero', { sash: true }), B = elencoCanvas('prospero', { sash: true, noHat: true }), dh = A.height - B.height + 3, c = mk(A.width, dh), g = c.getContext('2d');
  g.drawImage(A, 0, 0, A.width, dh, 0, 0, A.width, dh); c.foot = A.foot; return X.chistera = c; }
function camProsperoAV(put_, t, x, y, z, o = {}) { const f = { sash: true, noHat: true, ...(o.f || {}) };
  camVecAV(put_, t, 'prospero', f, x, y, z, { ...o, after: (fx, fy, cell, c) => { const H0 = camChisteraAV(), sq = o.aplasta ?? .3, hh = H0.height * cell * sq, top = fy - c.height * cell, ancho = 1.16;
    if (o.corte != null && top - hh > o.corte) return; ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.imageSmoothingEnabled = false; const cx = (H0.foot + .5) * cell;
    ctx.translate(Math.round(fx), Math.round(top + cell)); ctx.rotate((o.flip ? 1 : -1) * .12); ctx.translate(0, 2 * cell); ctx.scale((o.flip ? -1 : 1) * ancho, 1); ctx.drawImage(H0, -cx, -hh, H0.width * cell, hh);
    /* las arrugas del fuelle */ ctx.fillStyle = 'rgba(255,255,255,.2)'; for (let i = 1; i < 4; i++) ctx.fillRect(-cx + 5 * cell, -hh + hh * i / 4.2, (H0.width - 10) * cell, Math.max(1, Math.round(cell * .5)));
    ctx.restore(); T0(); } }); }

/* =========================== LA COREOGRAFÍA =========================== */
/* un recorrido: K = [[t, u, w, dy?], …] → { u, w, y, mueve, dir, salta } (suave entre cada dos puntos; un saltito si cambia la altura) */
function camRutaAV(t, K) { if (t <= K[0][0]) return { u: K[0][1], w: K[0][2], y: K[0][3] ?? 0, mueve: false, dir: 0 };
  for (let i = 0; i < K.length - 1; i++) { const a = K[i], b = K[i + 1]; if (t < b[0]) { const v = sm((t - a[0]) / Math.max(.01, b[0] - a[0])), d = Math.hypot(b[1] - a[1], b[2] - a[2]), dy = Math.abs((b[3] ?? 0) - (a[3] ?? 0)) > 5;
    return { u: lerp(a[1], b[1], v), w: lerp(a[2], b[2], v), y: lerp(a[3] ?? 0, b[3] ?? 0, v) + (dy ? Math.sin(v * PI) * 26 : 0), mueve: d > 1, dir: Math.sign(b[1] - a[1]) || 0, salta: dy }; } }
  const L = K[K.length - 1]; return { u: L[1], w: L[2], y: L[3] ?? 0, mueve: false, dir: 0 }; }
const camPasoAV = (t, f = 10) => Math.floor(t * f) % 2 ? 'walk1' : 'walk0';
/* LOS GOLPES (una vez): Ramiro pega en la música (golpes); el gris le devuelve el mismo golpe una negra después (golpesGris). En la A, la última
   devuelta lo tumba; en la B, se lo devuelve todo hasta la reverencia */
let CAM_G_AV = null;
const CAM_K_AV = { base: ['puno', 'voladora', 'giro', 'canto', 'puno', 'patada', 'canto', 'puno'], ono: [null, null, null, '¡FLAP-FLAP!', '¡TOC!', '¡FIUUU!', '¡TOC!', '¡RAS!'] };
function camGolpesAV(T) { if (CAM_G_AV) return CAM_G_AV; const L = [], L2 = [], K = CAM_K_AV;
  /* un golpe de Ramiro: el gris (de papel) recula mucho; el barrido lo tumba y se levanta; la fedora va sola (Ramiro no arremete) */
  const de = ({ t, k }, i) => ({ t, kt: k, quien: 'ramiro', a: 'gris', tipo: k === 0 ? (i % 2 ? 'canto' : 'puno') : K.base[k], ...(K.ono[k] ? { ono: K.ono[k] } : {}),
    ...(k === 5 ? { cae: true, lejos: 30, alto: 22, vueltas: 0, final: 'levanta', levanta: .3 } : { cae: false, empuje: k === 1 || k === 2 ? 44 : 34 }), ...(k === 6 ? { max: 0 } : {}) });
  T.p1.forEach((g, i) => { const r = de(g, i);
    if (g.choque) { L.push({ ...r, tipo: 'puno', ono: '¡TOC!', cae: true, lejos: 22, alto: 22, vueltas: 0, final: 'tumba', empuje: undefined });
      L.push({ t: g.tg, kt: 4, quien: 'gris', a: 'ramiro', tipo: 'puno', ono: '¡TOC!', cae: true, lejos: 50, alto: 24, vueltas: 0, final: 'tumba' }); return; }
    L.push(r); if (g.tg != null) { const kg = g.kg ?? g.k; L.push({ t: g.tg, kt: kg, quien: 'gris', a: 'ramiro', tipo: kg === 0 ? 'puno' : CAM_K_AV.base[kg], ...(CAM_K_AV.ono[kg] ? { ono: CAM_K_AV.ono[kg] } : {}), cae: false, empuje: 22 }); } });
  T.p2.forEach((g, i) => L2.push(de(g, i)));
  return CAM_G_AV = { A: L, B: L2 }; }
/* ¿el kit ya rasga al gris y le pone el trozo en la mano? (si no, las tiras y el trozo los pinta esta escena) */
let CAM_KIT_RAS_AV = null;
const camKitRasAV = () => CAM_KIT_RAS_AV ?? (CAM_KIT_RAS_AV = typeof ramiroGrisAV === 'function' && /rasgas/.test(String(ramiroGrisAV)));
/* dónde está cada uno de la pelea (u), en la A y en la B */
const camBaseRamAV = t => t < AVCAM.pelea2 ? -92 : -118;
const camBaseGrisAV = t => t < AVCAM.pelea2 ? -202 : -232;

/* =========================== LOS PLANOS =========================== */
/* cada plano: [t0, nombre, empuje]; la cámara de cada uno (argumentos de cEnc o función de t) y un empuje lento hasta el corte siguiente */
function camCorteAV(t, K) { let i = 0; while (i < K.length - 1 && t >= K[i + 1][0]) i++; return { n: K[i][1], a: K[i][0], b: i < K.length - 1 ? K[i + 1][0] : K[i][0] + 6, k: K[i][2] ?? 1.03 }; }
function camCamAV(t, P, C) { const c0 = C[P.n], c = typeof c0 === 'function' ? c0(t) : Array.isArray(c0) ? cEnc(...c0) : c0, k = lerp(1, P.k, sm(seg(t, P.a, P.b))); return { ...c, zoom: c.zoom * k, ty: (c.ty ?? 0) * k, tx: (c.tx ?? 0) * k }; }

/* =========================== LOS GOLPES NUEVOS Y EL PAPEL QUE SE RASGA =========================== */
/* la pose de cada golpe nuevo (sobre el estado de peleaDN): aletazo doble (las dos alas, dos veces), cabezazo, barrido de pata, la fedora que se
   lanza, agarrar y rasgar */
function camPoseKAV(S, k, t, t0) { const a = S.fase === 'ant';
  if (k === 3) S.p = a ? 'flap2' : Math.floor((t - t0 + .2) * 16) % 2 ? 'flap' : 'flap2';
  else if (k === 4) { S.p = a ? 'stand' : 'bowDeep'; if (!a) S.rot = (S.rot || 0) + (S.dir || 1) * .12; }
  else if (k === 5) { S.p = 'crouch'; S.rot = (S.rot || 0) - (S.dir || 1) * .18; S.y -= 6; }
  else if (k === 6) S.p = a ? 'tie' : 'reach';
  else if (k === 7) S.p = a ? 'reach' : 'chopDn'; }
/* las rasgaduras que ya lleva el gris en t (para ramiroGrisAV: o.rasgas, o.trozo); sin el kit, al tercer ¡RAS! pierde la fedora */
function camRasgaOpcAV(t, T) { const K = camKitRasAV(), L = (K ? T.rasgasKit : T.rasgas).filter(r => r <= t + .01); return { rasgas: L, trozo: T.trozo != null && t >= T.trozo ? T.trozo : undefined, hat: K ? 1 : L.length >= 3 ? 0 : 1 }; }
/* el papel que pierde le estrecha un poco la silueta (de reserva: con el kit, lo pinta él) */
const camFlacoAV = (t, T) => camKitRasAV() ? 1 : 1 - Math.min(.14, T.rasgas.filter(r => r <= t).length * .011);
/* el trozo en la mano del gris (de reserva): un pedazo de papel gris con su raya de tóner, que mira */
function camTrozoManoAV(pp, t, T, Sg) { if (camKitRasAV() || T.trozo == null || t < T.trozo || t > T.reve || Sg.fase === 'vuela') return; const d = Sg.dir || 1, x = Sg.x + d * 15, y = Sg.y + 40, z = Sg.z - 2;
  pp(z - .5, () => { const p = PJ(x, -y, z), s = PS(z), a = Math.sin((t - T.trozo) * 5) * .2; ctx.save(); ctx.translate(p[0], p[1]); ctx.rotate(a); ctx.fillStyle = 'rgb(196,198,204)'; ctx.beginPath(); ctx.moveTo(-6 * s, -7 * s); ctx.lineTo(5 * s, -8 * s); ctx.lineTo(7 * s, 3 * s); ctx.lineTo(1 * s, 8 * s); ctx.lineTo(-7 * s, 5 * s); ctx.closePath(); ctx.fill();
    ctx.strokeStyle = 'rgba(30,30,36,.8)'; ctx.lineWidth = Math.max(1, 1.4 * s); ctx.beginPath(); ctx.moveTo(-4 * s, -2 * s); ctx.lineTo(4 * s, -3 * s); ctx.stroke(); ctx.restore(); }); }
/* LAS TIRAS que saltan con cada ¡RAS! y se van quedando en el piso de la caja de carga (de reserva: el kit las pinta con o.rasgas) */
function camTirasAV(pp, t, R, T) { if (t < (T.rasgas[0] ?? 1e9)) return; const W0 = CAMI_AV.W, K = camKitRasAV();
  T.rasgas.forEach((r, i) => { if (t < r || (K && T.rasgasKit.includes(r))) return; const ug = camBaseGrisAV(r) + 6; for (let j = 0; j < 3; j++) { const h = q => hsh(i * 7 + j, q + 61), dur = .45 + h(1) * .3, e = clamp((t - r) / dur), u1 = ug - 20 - h(2) * 70, w1 = W0 + (h(3) - .5) * 60;
    const u = lerp(ug, u1, e), w = lerp(W0, w1, e), yy = lerp(30 + h(4) * 20, .4, e) + Math.sin(e * PI) * (40 + h(5) * 30), p = R.en(u, w), z = p[2];
    pp(z - .2, () => { if (z - CAM.z < 15) return; const q = PJ(p[0], -(p[1] + yy), z), s = PS(z), rot = e < 1 ? (t - r) * (8 + h(6) * 8) : h(7) * 6; ctx.save(); ctx.translate(q[0], q[1]); ctx.rotate(rot); ctx.scale(1, e < 1 ? Math.cos(rot * 1.3) : .45);
      const tp = (T.rasgasTipo || [])[i] ?? i % 3; ctx.fillStyle = h(8) < .5 ? 'rgb(214,216,222)' : 'rgb(184,186,194)'; ctx.strokeStyle = 'rgba(70,72,84,.7)'; ctx.lineWidth = Math.max(.6, .6 * s);
      if (tp === 0) { ctx.fillRect(-(5 + h(9) * 6) * s, -1.4 * s, (10 + h(9) * 12) * s, 2.8 * s); ctx.fillStyle = 'rgba(30,30,36,.7)'; ctx.fillRect(-3 * s, -.5 * s, 7 * s, 1 * s); }   /* una tira */
      else if (tp === 1) { ctx.beginPath(); ctx.moveTo(-6 * s, -5 * s); ctx.lineTo(6 * s, -5 * s); ctx.lineTo(-6 * s, 6 * s); ctx.closePath(); ctx.fill(); ctx.stroke(); }   /* una esquina */
      else { ctx.beginPath(); ctx.arc(0, 0, (2 + h(9) * 2.4) * s, 0, TAU); ctx.fill(); ctx.stroke(); }   /* el redondel de un agujero */
      ctx.restore(); }); } }); }

/* =========================== LOS DE LA CAJA DE CARGA =========================== */
/* cuándo se abre cada caja (las de los latigazos; la de Fermín, con el tercero; las de la cadena; la de Rosa, la última) y cuándo asoma quien
   va dentro (Fermín, un poco después de que se abra la suya) */
function camAbreCajaAV(etq, quien, T) { const Q = CAMI_AV, i = Q.LATIGO.indexOf(etq); if (i >= 0) return T.cajas[i] ?? null; const j = quien ? Q.CADENA.indexOf(quien) : Q.CADENA_ETQ.indexOf(etq); if (j >= 0) return T.salen[j] ?? null; return quien === 'rosa' ? T.rosa : null; }
const camSaleAV = (quien, T) => quien === 'fermin' ? T.fermin : quien === 'pipa' ? T.rosa + .08 : camAbreCajaAV(null, quien, T);
/* la cara de cada uno en t */
function camCaraAV(id, t, T) { const S = AVCAM, w = (a, b) => t >= a && t < b, frena = w(T.freno, T.parada + 1.2), sal = camSaleAV(id, T) ?? 0;
  if (id === 'fermin') return { wide: w(T.fermin, S.abroE + .3) || w(S.letra, S.cabina) || frena };
  if (id === 'prospero') return { sad: w(S.chistera - .5, S.ultima + 1) || t > S.letra, wide: w(sal, sal + .5) || frena };
  if (id === 'pipa') return { wide: w(sal, sal + .7) || w(S.queesdes - .4, S.nada + .5) || frena, sad: w(S.nada + .5, S.cabina + 2) };
  if (id === 'teo') return { wide: w(sal, sal + .8) || w(S.puerta, S.archivo) || frena, sad: w(S.archivo, S.cabina + 3) };
  if (id === 'linaI') return { happy: w(sal + .3, S.puerta), wide: w(S.puerta, S.archivo) || frena, sad: w(S.archivo, S.cabina + 3) };
  if (id === 'rosa') return { wide: w(T.rosa, T.rosa + .45) || w(S.puerta + .9, S.archivo) || frena, sad: w(S.archivo, S.matarE + .8), happy: w(S.llegoE + .05, S.puerta + .4) };
  return {}; }
/* RAMIRO EN LA CAJA, fuera de la pelea: { u, w, y, p, eye, flip, rot, tumbado, latigo, objetivo } (y: sobre el piso de la caja) */
function camRamiroCajaAV(t, T) { const S = AVCAM, q = T.q, W0 = CAMI_AV.W, B1 = camBaseRamAV(S.pelea), B2 = camBaseRamAV(S.pelea2 + 1), p2a = T.p2.length ? T.p2[0].t : S.pelea2 + .7;
  /* A · LA LLEGADA: cae agachado; se levanta; se coloca la fedora; mira los papeles que vuelan; se da la vuelta (¡ahí está!) y se pone en guardia */
  if (t < S.pelea - .2) { const a = T.aterriza, u0 = -92, vuelta = t >= T.aparece + 2.2;
    if (t < a + .4) return { u: u0, w: W0, y: 0, p: 'crouch', eye: 'f', flip: false };
    const u = lerp(u0, B1, sm(seg(t, S.pelea - .95, S.pelea - .45))), papeles = t > T.aparece + .1 && t < T.aparece + 2.2;
    return { u, w: W0, y: 0, p: t > a + .75 && t < a + 1.15 ? 'tie' : vuelta ? (t > T.aparece + 2.75 ? 'guard' : 'stand') : papeles && t > T.aparece + .9 && t < T.aparece + 1.5 ? 'reach' : 'stand',
      eye: vuelta ? (t < T.aparece + 2.75 ? 'w' : 'f') : papeles ? 'w' : 'o', flip: vuelta || (u < u0 - 1) }; }
  /* B · LA PAUSA: tumbado; se incorpora para gritar; se levanta cuando el gris dice «Cuec» y vuelve a su sitio */
  if (t >= T.tumba + .7 && t < p2a - .75) { const x0 = B1 + 50, lv0 = S.cuecGris + .1;
    if (t < lv0) { const sube = sm(seg(t, S.dejadecopiarme - .45, S.dejadecopiarme - .15)); return { u: x0, w: W0, y: 0, p: sube > .5 ? 'sit' : 'tuck', eye: t > S.dejadecopiarme - .4 ? 'f' : 's', flip: true, tumbado: 1 - .9 * sube }; }
    const lv = seg(t, lv0, lv0 + .4), va = seg(t, lv0 + .45, lv0 + 1.0), u = lerp(x0, B2, sm(va));
    if (lv < 1) return { u: x0, w: W0, y: 0, p: 'crouch', eye: 'f', flip: true, tumbado: .38 * (1 - sm(lv)) };
    return { u, w: W0, y: 0, p: va < 1 ? camPasoAV(t) : 'guard', eye: 'f', flip: true }; }
  /* C0 · DESPUÉS DE LA B: Ramiro, en guardia y luego tranquilo, mira cómo al gris se le van cayendo los trozos (se coloca la fedora) */
  if (t >= T.finB && t < T.reve - .2) { const g = T.trozo ?? 1e9; return { u: B2, w: W0, y: 0, p: t < T.finB + .5 ? 'guard' : t > g + .9 && t < g + 1.35 ? 'tie' : 'stand', eye: t > g - .1 && t < g + .9 ? 'w' : 'o', flip: true }; }
  /* C · LA REVERENCIA Y LA VOLADORA: se inclina (una negra), se agacha (carga), salta y pega en T.patada; cae y mira hacia atrás */
  if (t >= T.reve - .2 && t < S.cajas) { const gx = camBaseGrisAV(T.patada) + 34, a = T.reve + q, b = T.reve + 1.55 * q, c = T.patada;
    if (t < a) return { u: B2, w: W0, y: 0, p: t < T.reve ? 'guard' : 'bowDeep', eye: 's', flip: true };
    if (t < b) return { u: B2, w: W0, y: 0, p: 'crouch', eye: 'f', flip: true };
    if (t < c + .1) { const v = seg(t, b, c); return { u: lerp(B2, gx, sm(v)), w: W0, y: Math.sin(clamp(v * 1.1) * PI) * 46 + (v > .9 ? 18 : 0), p: v < .2 ? 'crouch' : 'kick', eye: 'f', flip: true, rot: -.25 * Math.sin(v * PI) }; }
    const v = seg(t, c + .1, c + .5); if (v < 1) return { u: gx - 40 * sm(v), w: W0, y: 40 * (1 - v) * (1 - v), p: 'tuck', eye: 'f', flip: true, rot: TAU * sm(v) };
    return { u: gx - 40, w: W0, y: 0, p: t < c + .9 ? 'crouch' : 'stand', eye: t < T.chof + .6 ? 'f' : 'o', flip: true }; }
  /* D · LAS CAJAS: tres latigazos de la gabardina (dos vacías; en la tercera, Fermín); mira la cadena; va a la caja de Rosa y la abre con el ala */
  if (t >= S.cajas && t < S.puerta + .2) { const u0 = camBaseGrisAV(T.patada) + 34 - 40, c2 = T.cajas[2] ?? S.cajas + 2.1, ch = Math.min(S.chistera - .3, T.rosa - 1.9);
    const r = camRutaAV(t, [[S.cajas, u0, W0], [S.cajas + .28, -236, W0], [c2 - .55, -236, W0], [c2 - .3, -200, W0], [c2 + .35, -168, W0], [ch, -168, W0], [T.rosa - .55, 20, W0]]);
    let lat = 0, obj = null; T.cajas.forEach((tc, i) => { const v = seg(t, tc - .3, tc + .06); if (v > 0 && v < 1) { lat = v; obj = CAMI_AV.LATIGO[i]; } });
    const coge = seg(t, T.rosa - .38, T.rosa + .28), latSide = t < c2 + .3, mira = r.mueve ? r.dir < 0 : latSide ? true : t < ch ? false : false;
    const p = r.mueve ? camPasoAV(t, 11) : lat > 0 ? (lat < .5 ? 'chopUp' : 'chopDn') : coge > 0 && coge < 1 ? 'reach' : 'stand';
    return { u: r.u, w: r.w, y: 0, p, eye: t > T.rosa - .1 ? 'o' : 'f', flip: mira, latigo: lat, objetivo: obj }; }
  /* E · LA PUERTA: con Rosa a la trasera; se sube a la caja de CARMEN para ver por encima de la puerta; «Esto no es copiar…»; salta de la caja,
     corre por la caja de carga y salta al techo de la cabina */
  if (t >= S.puerta + .2 && t < S.cabina + 1.3) { const r = camRutaAV(t, [[S.puerta + .55, 20, W0], [S.letra - .8, -244, W0], [S.letra - .4, -288, -40, 52], [S.nadaE + .2, -288, -40, 52], [S.nadaE + .6, -184, W0 + 4, 0], [S.cabina + .1, -184, W0 + 4, 0],
      [S.cabina + .4, -236, W0, 0], [S.cabina + 1.0, 70, W0, 0], [S.cabina + 1.3, 196, W0, 174]]);
    const reac = t > S.letra - .3 && t < S.cabina + .1, p = r.salta ? 'tuck' : r.mueve ? camPasoAV(t, t > S.cabina ? 15 : 10) : 'stand';
    return { u: r.u, w: r.w, y: r.y, p, eye: reac ? (t > S.matar - .2 ? 'o' : 'w') : 'f', flip: r.mueve ? r.dir < 0 : t < S.cabina, rot: r.salta && t > S.cabina + 1.0 ? -TAU * seg(t, S.cabina + 1.0, S.cabina + 1.3) : 0 }; }
  return null; }
/* EL GRIS fuera de la pelea: se levanta de un folio (aparece); copia a Ramiro UNA NEGRA DESPUÉS (la postura, la caída, el grito callado, el
   levantarse); dice «Cuec»; la reverencia (la de Ramiro, una negra después). → { u, w, y, p, eye, flip, tumbado, beak, nace } */
function camGrisCajaAV(t, T) { const S = AVCAM, q = T.q, W0 = CAMI_AV.W, B1 = camBaseGrisAV(S.pelea), B2 = camBaseGrisAV(S.pelea2 + 1), p2a = T.p2.length ? T.p2[0].t : S.pelea2 + .7;
  if (t < S.pelea - .2) { if (t < T.aparece) return null; const R = camRamiroCajaAV(t - q, T), u = lerp(-206, B1, sm(seg(t, S.pelea - .95 + q, S.pelea - .45 + q)));
    return { u, w: W0, y: 0, p: t < T.aparece + 1.4 || !R ? 'guard' : R.p === 'crouch' ? 'stand' : R.p, eye: 'f', flip: false, nace: T.aparece, beak: t > T.aparece + 2.4 && t < T.aparece + 2.7 }; }
  if (t >= T.tumba + .7 && t < p2a - .75) { const x0 = T.mutuo ? B1 - 22 : B1 - 18, tc = T.mutuo ? T.tumba - .4 : T.tumba + q, xr0 = camBaseRamAV(S.pelea) + 50, xr2 = camBaseRamAV(S.pelea2 + 1);
    if (t < tc + .05) return { u: B1, w: W0, y: 0, p: 'guard', eye: 'f', flip: false };
    if (t < S.cuecGris + .1 + q) { const cae = seg(t, tc + .05, tc + .42), sube = sm(seg(t, S.dejadecopiarme - .45 + q, S.dejadecopiarme - .15 + q));
      return { u: lerp(B1, x0, sm(cae)), w: W0, y: Math.sin(cae * PI) * 12, p: sube > .5 ? 'sit' : 'tuck', eye: 's', flip: false, tumbado: cae < 1 ? sm(cae) : 1 - .9 * sube,
        beak: (t > S.dejadecopiarme + q && t < S.dejadecopiarmeE + q) || (t > S.cuecGris && t < S.cuecGris + .28) }; }
    const R = camRamiroCajaAV(t - q, T); if (!R) return { u: B2, w: W0, y: 0, p: 'guard', eye: 'f', flip: false };
    return { u: lerp(x0, B2, clamp((R.u - xr0) / (xr2 - xr0))), w: W0, y: 0, p: R.p, eye: 'f', flip: false, tumbado: R.tumbado }; }
  if (t >= T.finB && t < T.reve - .2) { const gg = T.trozo != null && t >= T.trozo && t < T.trozo + 1.5; return { u: B2, w: W0, y: 0, p: gg ? 'reach' : 'stand', eye: gg ? 'w' : 'f', flip: false, tiembla: gg ? .15 : .45, trozoMano: gg || (T.trozo != null && t >= T.trozo && t < T.reve) }; }
  if (t >= T.reve - .2 && t < T.patada + .02) return { u: B2, w: W0, y: 0, p: t < T.reveGris ? 'guard' : t < T.reveGris + q ? 'bowDeep' : 'bowDeep', eye: 's', flip: false };
  return null; }
/* EL VUELO DEL GRIS (de la caja a la cuneta, en coordenadas del camión: en el aire conserva la marcha del camión; en el charco, se queda con el
   suelo, que corre) */
function camVueloGrisAV(t, T, R) { const u0 = camBaseGrisAV(T.patada), p0 = R ? R.en(u0, CAMI_AV.W) : [u0, 118, 654], xl = u0 - 300, zl = 400, v = seg(t, T.patada, T.chof);
  if (t < T.chof) return { x: lerp(p0[0], xl, v), y: lerp(p0[1], 0, v * v) + Math.sin(v * PI) * 120, z: lerp(p0[2], zl, sm(v)), rot: -TAU * 1.15 * v, vuela: true };
  const M0 = camRecorridoAV(T.chof, T).d, M1 = camRecorridoAV(t, T).d; return { x: xl - (M1 - M0), y: 0, z: zl, rot: 0, vuela: false }; }

/* =========================== LOS INSERTOS (a pantalla completa, en px) =========================== */
/* el asfalto que corre debajo (en px, por tiras borrosas) */
function camAsfaltoPxAV(t, y0, y1, v, a = 1) { const g = ctx.createLinearGradient(0, y0, 0, y1); g.addColorStop(0, 'rgb(70,72,78)'); g.addColorStop(1, 'rgb(96,98,104)'); ctx.fillStyle = g; ctx.fillRect(0, y0, W, y1 - y0);
  for (let i = 0; i < 70; i++) { const y = lerp(y0, y1, hsh(i, 1)), L = W * (.05 + hsh(i, 2) * .25), x = W - (((hsh(i, 3) * 3 * W + t * v * (.5 + (y - y0) / (y1 - y0))) % (3 * W))) + W * .5; ctx.fillStyle = `rgba(${hsh(i, 4) < .5 ? '40,40,46' : '150,152,158'},${(.15 + hsh(i, 5) * .25) * a})`; ctx.fillRect(x, y, L, Math.max(1, H * .004)); } }
/* LA LETRA PEQUEÑA: la puerta de atrás, de lejos a muy cerca. El rótulo grande; la cámara baja hasta la tira de vinilo y se acerca; el
   camión vibra cada vez menos (la música se ha parado: solo el motor) */
function camInsertoPuertaAV(t, a, b) { const S = AVCAM;
  if (typeof camionPuertaAV === 'function') { camionPuertaAV(t, { t0: a + .15, dur: Math.max(1, b - a - .5) }); return; }
  const T = camPuertaTexAV(), u = sm(seg(t, a + .8, b - .5)), k0 = W * .9 / T.w, k1 = W * 2.6 / T.w, k = lerp(k0, k1, u), fx = lerp(110, 110, u), fy = lerp(50, 62.6, u), tw = Math.sin(t * 31) * H * .002 * (1 - u * .7), th = Math.sin(t * 23 + 1) * H * .002;
  ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); camAsfaltoPxAV(t, 0, H, 2400);
  const x0 = W / 2 - fx * k + tw, y0 = H * .5 - fy * k + th; ctx.imageSmoothingEnabled = true; ctx.drawImage(T.c, x0, y0, T.w * k, T.h * k);
  /* la sombra del borde de la caja (arriba) y la luz del sol rasante por la izquierda */ const g = ctx.createLinearGradient(x0, 0, x0 + T.w * k, 0); g.addColorStop(0, 'rgba(255,236,200,.16)'); g.addColorStop(.6, 'rgba(0,0,0,0)'); g.addColorStop(1, 'rgba(20,24,40,.22)'); ctx.fillStyle = g; ctx.fillRect(x0, y0, T.w * k, T.h * k);
  ctx.fillStyle = 'rgba(20,22,30,.45)'; ctx.fillRect(x0, y0 - H * .2, T.w * k, H * .2 + 2 * k);
  /* la sombra de la cabeza de Rosa, que se asoma por encima (con su gorro) */ const ap = sm(seg(t, a + .3, a + 1.4)); if (ap > 0) { ctx.fillStyle = `rgba(20,22,34,${.28 * ap})`; const cx = W * .62, cy = y0 + lerp(-40, 26, ap) * k * .3; ctx.beginPath(); ctx.ellipse(cx, cy, 34 * k * .3, 26 * k * .3, 0, 0, TAU); ctx.fill(); ctx.beginPath(); ctx.ellipse(cx, cy - 26 * k * .3, 26 * k * .3, 20 * k * .3, 0, 0, TAU); ctx.fill(); }
  ctx.restore(); T0(); postFx(t, CAM_TONO_AV); camVeloAV([214, 222, 240], .35); }
/* EL FRENO DE MANO: dentro de la cabina, la palanca con su puño rojo; el ala de Ramiro (la manga beige y las plumas) tira hacia arriba: ¡CRRRAC! */
/* el interior de la cabina para el inserto del freno (se pinta una vez por tamaño): el salpicadero, los dos asientos de escay con su pespunte y
   su brillo, la consola con el fuelle de goma y el sector dentado de la carraca, la luz que entra por la ventanilla */
function camFrenoFondoAV() { const X = CAMX_AV; if (X.freno && X.freno.width === W && X.freno.height === H) return X.freno; const c = mk(W, H), g = c.getContext('2d'), k = H / 1000;
  const fondo = g.createLinearGradient(0, H * .16, 0, H); fondo.addColorStop(0, 'rgb(104,106,116)'); fondo.addColorStop(.3, 'rgb(128,130,138)'); fondo.addColorStop(1, 'rgb(62,64,72)'); g.fillStyle = fondo; g.fillRect(0, 0, W, H);
  g.fillStyle = 'rgb(58,60,68)'; g.fillRect(0, H * .16, W, H * .06); const bd = g.createLinearGradient(0, H * .16, 0, H * .22); bd.addColorStop(0, 'rgba(255,255,255,.25)'); bd.addColorStop(1, 'rgba(255,255,255,0)'); g.fillStyle = bd; g.fillRect(0, H * .16, W, H * .03);
  /* un asiento: escay granate con su volumen (luz arriba a la derecha), el pespunte y las arrugas */
  const asiento = (x, y, w, h) => { const sg = g.createLinearGradient(x, y, x + w, y + h); sg.addColorStop(0, 'rgb(150,74,64)'); sg.addColorStop(.45, 'rgb(122,58,50)'); sg.addColorStop(1, 'rgb(70,30,28)'); g.fillStyle = sg; g.beginPath(); g.roundRect(x, y, w, h, 56 * k); g.fill();
    g.strokeStyle = 'rgba(40,14,12,.45)'; g.lineWidth = 2 * k; g.setLineDash([6 * k, 5 * k]); g.beginPath(); g.roundRect(x + 18 * k, y + 18 * k, w - 36 * k, h - 36 * k, 40 * k); g.stroke(); g.setLineDash([]);
    for (let i = 1; i < 4; i++) { g.strokeStyle = 'rgba(40,14,12,.3)'; g.lineWidth = 3 * k; g.beginPath(); g.moveTo(x + 24 * k, y + h * i / 4); g.quadraticCurveTo(x + w / 2, y + h * i / 4 + 12 * k, x + w - 24 * k, y + h * i / 4); g.stroke(); }
    const br = g.createRadialGradient(x + w * .7, y + h * .12, 0, x + w * .7, y + h * .12, w * .5); br.addColorStop(0, 'rgba(255,220,200,.28)'); br.addColorStop(1, 'rgba(255,220,200,0)'); g.fillStyle = br; g.fillRect(x, y, w, h); };
  asiento(-W * .12, H * .34, W * .33, H * .82); asiento(W * .79, H * .34, W * .35, H * .82);
  /* la consola, el fuelle de goma (anillos) y el sector dentado */ const cg = g.createLinearGradient(W * .3, 0, W * .7, 0); cg.addColorStop(0, 'rgb(40,42,50)'); cg.addColorStop(.5, 'rgb(64,66,74)'); cg.addColorStop(1, 'rgb(34,36,42)'); g.fillStyle = cg; g.beginPath(); g.roundRect(W * .29, H * .64, W * .42, H * .5, 30 * k); g.fill();
  const bx = W * .44, by = H * .86, R0 = 90 * k; for (let i = 5; i >= 0; i--) { g.fillStyle = i % 2 ? 'rgb(24,24,28)' : 'rgb(50,50,56)'; g.beginPath(); g.ellipse(bx, by + i * 6 * k, R0 * (1.25 - i * .04), 30 * k - i * 2 * k, 0, 0, TAU); g.fill(); }
  const sd = g.createLinearGradient(bx - R0, by - R0, bx + R0, by); sd.addColorStop(0, 'rgb(220,224,232)'); sd.addColorStop(.5, 'rgb(140,144,154)'); sd.addColorStop(1, 'rgb(90,94,104)'); g.fillStyle = sd; g.beginPath(); g.arc(bx, by, R0, PI, TAU); g.fill();
  g.fillStyle = 'rgb(46,48,56)'; for (let i = 0; i <= 14; i++) { const a = PI + i / 14 * PI; g.beginPath(); g.moveTo(bx + Math.cos(a) * R0 * .82, by + Math.sin(a) * R0 * .82); g.lineTo(bx + Math.cos(a + .08) * R0 * 1.02, by + Math.sin(a + .08) * R0 * 1.02); g.lineTo(bx + Math.cos(a - .08) * R0 * 1.02, by + Math.sin(a - .08) * R0 * 1.02); g.fill(); }
  /* la luz de la ventanilla: un haz cálido que entra en diagonal */ g.save(); g.globalCompositeOperation = 'screen'; const hz = g.createLinearGradient(W, 0, W * .3, H); hz.addColorStop(0, 'rgba(255,226,180,.34)'); hz.addColorStop(.6, 'rgba(255,226,180,.1)'); hz.addColorStop(1, 'rgba(255,226,180,0)'); g.fillStyle = hz;
  g.beginPath(); g.moveTo(W * .62, H * .16); g.lineTo(W, H * .16); g.lineTo(W * .78, H); g.lineTo(W * .28, H); g.closePath(); g.fill(); g.restore();
  return X.freno = c; }
/* EL FRENO DE MANO: dentro de la cabina, la palanca cromada con su puño rojo; el ala de Ramiro (colgado de la ventanilla, boca abajo: la manga
   de la gabardina baja de arriba) la agarra y tira: ¡CRRRAC! */
function camInsertoFrenoAV(t, t0) { ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); const k = H / 1000, sh = t > t0 && t < t0 + .4 ? (1 - (t - t0) / .4) * 8 * k : 0, jx = Math.sin(t * 57) * sh, jy = Math.cos(t * 49) * sh;
  ctx.translate(jx, jy);
  /* por el parabrisas, arriba: la carretera que corre (los plátanos encalados pasan) */ const s0 = ctx.createLinearGradient(0, 0, 0, H * .2); s0.addColorStop(0, 'rgb(170,198,226)'); s0.addColorStop(1, 'rgb(236,224,200)'); ctx.fillStyle = s0; ctx.fillRect(-20, -20, W + 40, H * .2 + 20);
  for (let i = 0; i < 6; i++) { const x = W * 1.2 - ((t * 1400 * k + i * W * .42) % (W * 1.6)); ctx.fillStyle = 'rgba(120,108,94,.8)'; ctx.fillRect(x, 0, 16 * k, H * .2); ctx.fillStyle = 'rgba(244,242,236,.9)'; ctx.fillRect(x, H * .14, 16 * k, H * .06); }
  ctx.drawImage(camFrenoFondoAV(), 0, H * .16, W, H * .84, 0, H * .16, W, H * .84); const bx = W * .44, by = H * .86;
  /* la palanca: un cilindro cromado (degradado de lado a lado) que va de tumbada a de pie en el tirón */ const u = sm(seg(t, t0 - .1, t0 + .06)), an = lerp(-.4, -1.32, u), L = H * .64, ex = bx + Math.cos(an) * L, ey = by + Math.sin(an) * L, nx = -Math.sin(an), ny = Math.cos(an), rw = 18 * k;
  const cg = ctx.createLinearGradient(bx + nx * rw, by + ny * rw, bx - nx * rw, by - ny * rw); cg.addColorStop(0, 'rgb(90,94,104)'); cg.addColorStop(.35, 'rgb(236,240,246)'); cg.addColorStop(.6, 'rgb(170,174,184)'); cg.addColorStop(1, 'rgb(70,72,80)');
  ctx.fillStyle = cg; ctx.beginPath(); ctx.moveTo(bx + nx * rw, by + ny * rw); ctx.lineTo(ex + nx * rw * .8, ey + ny * rw * .8); ctx.lineTo(ex - nx * rw * .8, ey - ny * rw * .8); ctx.lineTo(bx - nx * rw, by - ny * rw); ctx.closePath(); ctx.fill();
  /* el puño rojo, gordo y estriado, con su brillo */ const g0 = .56, gw = 34 * k, ax = lerp(bx, ex, g0), ay = lerp(by, ey, g0); ctx.save(); ctx.translate(ax, ay); ctx.rotate(an); const pg = ctx.createLinearGradient(0, -gw, 0, gw); pg.addColorStop(0, 'rgb(120,18,22)'); pg.addColorStop(.3, 'rgb(236,70,64)'); pg.addColorStop(.55, 'rgb(196,34,38)'); pg.addColorStop(1, 'rgb(96,12,16)');
  ctx.fillStyle = pg; ctx.beginPath(); ctx.roundRect(0, -gw, L * .46, gw * 2, gw * .9); ctx.fill(); ctx.fillStyle = 'rgba(255,255,255,.42)'; ctx.beginPath(); ctx.roundRect(16 * k, -gw * .72, L * .4, 9 * k, 5 * k); ctx.fill();
  ctx.fillStyle = 'rgba(70,8,12,.55)'; for (let i = 0; i < 8; i++) ctx.fillRect((34 + i * 26) * k, gw * .25, 9 * k, gw * .55); ctx.restore();
  /* EL ALA DE RAMIRO: la manga beige de la gabardina, con su volumen y sus pliegues, la vuelta del puño y las plumas pardas cerradas sobre el
     puño, con el espejuelo azul del ánade */
  const hx = lerp(bx, ex, .8), hy = lerp(by, ey, .8), sx = W * .78, sy = -H * .12, c1 = [W * .8, hy - H * .12], mg = ctx.createLinearGradient(sx - 60 * k, 0, sx + 60 * k, 0); mg.addColorStop(0, 'rgb(170,138,94)'); mg.addColorStop(.4, 'rgb(220,190,138)'); mg.addColorStop(1, 'rgb(150,118,78)');
  ctx.lineCap = 'round'; ctx.strokeStyle = mg; ctx.lineWidth = 124 * k; ctx.beginPath(); ctx.moveTo(sx, sy); ctx.quadraticCurveTo(c1[0], c1[1], hx + 44 * k, hy - 62 * k); ctx.stroke();
  ctx.strokeStyle = 'rgba(110,80,44,.4)'; ctx.lineWidth = 8 * k; for (let i = 0; i < 3; i++) { const yy = lerp(sy + 60 * k, hy - 120 * k, (i + 1) / 4); ctx.beginPath(); ctx.moveTo(lerp(sx, hx + 44 * k, (i + 1) / 4) - 46 * k, yy); ctx.quadraticCurveTo(lerp(sx, hx, (i + 1) / 4), yy + 16 * k, lerp(sx, hx + 44 * k, (i + 1) / 4) + 46 * k, yy - 6 * k); ctx.stroke(); }
  const vg = ctx.createLinearGradient(hx, hy - 130 * k, hx + 110 * k, hy - 40 * k); vg.addColorStop(0, 'rgb(196,160,108)'); vg.addColorStop(1, 'rgb(150,116,74)'); ctx.strokeStyle = vg; ctx.lineWidth = 34 * k; ctx.beginPath(); ctx.moveTo(hx + 112 * k, hy - 124 * k); ctx.lineTo(hx + 8 * k, hy - 32 * k); ctx.stroke();
  for (let i = 0; i < 5; i++) { const fx_ = hx - 32 * k + i * 18 * k, fy_ = hy + i * 4 * k, fg = ctx.createLinearGradient(fx_ - 20 * k, fy_ - 60 * k, fx_ + 20 * k, fy_ + 60 * k); fg.addColorStop(0, i % 2 ? 'rgb(128,116,102)' : 'rgb(156,142,122)'); fg.addColorStop(1, 'rgb(72,64,56)');
    ctx.fillStyle = fg; ctx.beginPath(); ctx.ellipse(fx_, fy_, 24 * k, 68 * k, -.7 + i * .3, 0, TAU); ctx.fill(); ctx.strokeStyle = 'rgba(36,26,20,.65)'; ctx.lineWidth = 2 * k; ctx.stroke(); ctx.strokeStyle = 'rgba(255,240,220,.25)'; ctx.beginPath(); ctx.moveTo(fx_ - 4 * k, fy_ - 50 * k); ctx.lineTo(fx_ + 6 * k, fy_ + 40 * k); ctx.stroke(); }
  ctx.fillStyle = 'rgb(56,110,190)'; ctx.fillRect(hx - 24 * k, hy - 46 * k, 40 * k, 14 * k); ctx.fillStyle = 'rgba(255,255,255,.35)'; ctx.fillRect(hx - 24 * k, hy - 46 * k, 40 * k, 4 * k); ctx.fillStyle = 'rgb(240,240,236)'; ctx.fillRect(hx - 24 * k, hy - 32 * k, 40 * k, 4 * k);
  /* las rayas del tirón y las motas de polvo en el haz */ if (u > 0 && u < 1) { ctx.strokeStyle = `rgba(255,255,255,${.75 * Math.sin(u * PI)})`; ctx.lineWidth = 5 * k; for (let i = 0; i < 4; i++) { ctx.beginPath(); ctx.arc(bx, by, L * (.75 + i * .09), an + .05, an + .55); ctx.stroke(); } }
  for (let i = 0; i < 22; i++) { const yy = H * (.2 + ((hsh(i, 5) + t * .05 * (1 + hsh(i, 6))) % 1) * .8), xx = W * (.45 + hsh(i, 7) * .4) + (yy / H) * W * -.15; ctx.fillStyle = `rgba(255,244,214,${.35 + .4 * hsh(i, 8)})`; ctx.fillRect(xx, yy, 2.4 * k, 2.4 * k); }
  ctx.restore(); T0();
  if (t > t0 - .02) { const a = t - t0; if (a < .75) { ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); const px = Math.round(H / 52 * (1 + .4 * Math.exp(-a * 10))), s = '¡CRRRAC!', w = s.length * 6 * px, x0 = Math.round(Math.max(W * .03, W * .26 - w / 2)), y0 = Math.round(H * .44); ctx.globalAlpha = clamp((.75 - a) / .2);
    pxText(ctx, s, x0 + px, y0 + px, px, '#16121c'); pxText(ctx, s, x0, y0, px, '#ffd24a'); ctx.restore(); T0(); } }
  postFx(t, CAM_TONO_AV); }
/* A UN PALMO: de perfil y a ras de suelo, el morro del camión (la chapa con su brillo, la calandria, el faro con el cielo dentro, el parachoques
   cromado y la rueda bloqueada) y, a un palmo, el pilar de sillería del puente con su bola y el letrero de ALMAGRE tachado. Por el palmo pasa el
   sol de la mañana (un haz con motas de polvo) y cae una hoja seca. El camión cabecea y se queda quieto; el humo de goma se va. Una vez se pinta
   el fondo (el cielo, la ribera desenfocada, el suelo de grava, el pilar) y en cada cuadro solo el camión, la luz, el humo y la hoja */
function camPalmoFondoAV() { const X = CAMX_AV; if (X.palmo && X.palmo.width === W && X.palmo.height === H) return X.palmo; const c = mk(W, H), g = c.getContext('2d'), k = H / 1000, r = mulberry32(5490);
  const sk = g.createLinearGradient(0, 0, 0, H * .62); sk.addColorStop(0, 'rgb(128,170,216)'); sk.addColorStop(.7, 'rgb(214,222,226)'); sk.addColorStop(1, 'rgb(246,228,200)'); g.fillStyle = sk; g.fillRect(0, 0, W, H);
  /* la ribera, lejos y desenfocada (se pinta grande y blanda): Rejilla gris, los chopos, el agua con brillos */
  g.save(); g.filter = `blur(${Math.round(6 * k)}px)`; g.fillStyle = 'rgba(126,132,148,.55)'; for (let i = 0; i < 9; i++) { const x = W * (.6 + i * .035), h = H * (.04 + r() * .06); g.fillRect(x, H * .5 - h, W * .022, h); }
  for (let i = 0; i < 16; i++) { const x = W * r(), h = H * (.18 + r() * .14); g.fillStyle = `rgba(${150 + r() * 20},${146 + r() * 16},${136 + r() * 10},.75)`; g.fillRect(x, H * .52 - h, 9 * k, h); g.beginPath(); g.ellipse(x + 4 * k, H * .52 - h * .7, 26 * k, h * .4, 0, 0, TAU); g.fill(); }
  g.fillStyle = 'rgb(130,150,104)'; g.fillRect(0, H * .5, W, H * .07); const ag = g.createLinearGradient(0, H * .55, 0, H * .63); ag.addColorStop(0, 'rgb(186,206,220)'); ag.addColorStop(1, 'rgb(120,150,160)'); g.fillStyle = ag; g.fillRect(0, H * .555, W, H * .07);
  g.fillStyle = 'rgba(255,255,255,.7)'; for (let i = 0; i < 40; i++) g.fillRect(W * r(), H * (.56 + r() * .06), (10 + r() * 30) * k, 2 * k); g.restore();
  /* la neblina sobre el río */ const nb = g.createLinearGradient(0, H * .45, 0, H * .62); nb.addColorStop(0, 'rgba(246,244,240,0)'); nb.addColorStop(.6, 'rgba(246,244,240,.5)'); nb.addColorStop(1, 'rgba(246,244,240,0)'); g.fillStyle = nb; g.fillRect(0, H * .45, W, H * .17);
  /* el suelo: la tierra apisonada de la boca del puente, con grava, en perspectiva (más grano cerca) y las rodadas de goma del frenazo */
  const sg = g.createLinearGradient(0, H * .62, 0, H); sg.addColorStop(0, 'rgb(170,154,126)'); sg.addColorStop(1, 'rgb(132,116,92)'); g.fillStyle = sg; g.fillRect(0, H * .62, W, H * .38);
  for (let i = 0; i < 2600; i++) { const y = H * (.62 + Math.pow(r(), .7) * .38), d = (y - H * .62) / (H * .38), R0 = (.6 + d * 3.2) * k * (.5 + r()); g.fillStyle = cssc(pick3(r, [[196, 184, 160], [120, 106, 86], [160, 146, 120], [210, 200, 182]]), .55 + r() * .4); g.beginPath(); g.ellipse(W * r(), y, R0 * 1.4, R0, 0, 0, TAU); g.fill(); }
  g.fillStyle = 'rgba(40,34,30,.35)'; g.fillRect(0, H * .9, W * .58, H * .025); g.fillRect(0, H * .8, W * .5, H * .015);
  /* EL PILAR DEL PUENTE (a la derecha): sillares con su junta y su relieve, la luz por la izquierda y la sombra a la derecha, líquenes; la albardilla
     y la bola, con su volumen */
  const px = W * .6, pw = W * .17, py = H * .26, pb = H * .9, sill = CAMX_AV.sillar; g.fillStyle = 'rgb(178,166,144)'; g.fillRect(px, py, pw, pb - py);
  if (sill) { g.save(); g.beginPath(); g.rect(px, py, pw, pb - py); g.clip(); for (let yy = py; yy < pb; yy += pw * .3) g.drawImage(sill.c, 0, 0, sill.c.width, sill.c.height * .5, px - ((yy / 7) % 30), yy, pw * 1.3, pw * .3); g.restore(); }
  for (let j = 0; j < 9; j++) { const yy = py + j * (pb - py) / 9; g.fillStyle = 'rgba(70,60,48,.55)'; g.fillRect(px, yy, pw, 3 * k); g.fillStyle = 'rgba(255,248,230,.25)'; g.fillRect(px, yy + 3 * k, pw, 2 * k); const xo = px + (j % 2 ? pw * .45 : pw * .2); g.fillStyle = 'rgba(70,60,48,.5)'; g.fillRect(xo, yy, 3 * k, (pb - py) / 9); }
  const lz = g.createLinearGradient(px, 0, px + pw, 0); lz.addColorStop(0, 'rgba(255,236,200,.35)'); lz.addColorStop(.35, 'rgba(255,236,200,0)'); lz.addColorStop(.75, 'rgba(30,30,50,.1)'); lz.addColorStop(1, 'rgba(30,30,50,.42)'); g.fillStyle = lz; g.fillRect(px, py, pw, pb - py);
  for (let i = 0; i < 14; i++) { g.fillStyle = `rgba(${110 + r() * 40},${130 + r() * 30},${70},.45)`; g.beginPath(); g.ellipse(px + r() * pw, py + (pb - py) * (.5 + r() * .5), (6 + r() * 14) * k, (3 + r() * 6) * k, 0, 0, TAU); g.fill(); }
  const cap = g.createLinearGradient(0, py - 30 * k, 0, py); cap.addColorStop(0, 'rgb(226,218,200)'); cap.addColorStop(1, 'rgb(176,168,150)'); g.fillStyle = cap; g.fillRect(px - 12 * k, py - 30 * k, pw + 24 * k, 32 * k); g.fillStyle = 'rgba(0,0,0,.25)'; g.fillRect(px - 12 * k, py, pw + 24 * k, 8 * k);
  const bx = px + pw / 2, by = py - 30 * k - H * .055, br = H * .06, bg = g.createRadialGradient(bx - br * .4, by - br * .45, br * .1, bx, by, br); bg.addColorStop(0, 'rgb(244,238,222)'); bg.addColorStop(.55, 'rgb(196,186,164)'); bg.addColorStop(1, 'rgb(120,110,94)'); g.fillStyle = bg; g.beginPath(); g.arc(bx, by, br, 0, TAU); g.fill();
  g.fillStyle = 'rgb(170,160,140)'; g.fillRect(bx - br * .5, by + br * .8, br, br * .5);
  /* el letrero de fin de poblado, detrás (con su poste y su sombra en el pilar) */ if (CAMX_AV.finAlmagre) { const T0_ = CAMX_AV.finAlmagre; g.fillStyle = 'rgb(130,134,144)'; g.fillRect(W * .88, H * .2, 12 * k, H * .7); g.fillStyle = 'rgba(255,255,255,.4)'; g.fillRect(W * .88, H * .2, 3 * k, H * .7);
    g.fillStyle = 'rgba(30,30,40,.25)'; g.fillRect(W * .79 + 10 * k, H * .1 + 10 * k, W * .2, W * .1); g.drawImage(T0_.c, W * .79, H * .1, W * .2, W * .1); }
  return X.palmo = c; }
function camInsertoPalmoAV(t, t0) { const k = H / 1000, e = t - t0, reb = Math.exp(-e * 3.2) * Math.sin(e * 9) * 16 * k, cab = Math.exp(-e * 3) * Math.sin(e * 8) * .012; ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0);
  ctx.drawImage(camPalmoFondoAV(), 0, 0);
  /* EL HAZ DE SOL que pasa por el palmo (entre el morro y el pilar), con motas de polvo que flotan */ const gx0 = W * .5 + reb, gx1 = W * .6, sx = (gx0 + gx1) / 2;
  ctx.save(); ctx.globalCompositeOperation = 'screen'; const hz = ctx.createLinearGradient(sx - W * .05, 0, sx + W * .1, H); hz.addColorStop(0, 'rgba(255,230,180,.0)'); hz.addColorStop(.4, 'rgba(255,226,170,.38)'); hz.addColorStop(1, 'rgba(255,220,160,.12)');
  ctx.fillStyle = hz; ctx.beginPath(); ctx.moveTo(gx0 - W * .02, 0); ctx.lineTo(gx1 + W * .04, 0); ctx.lineTo(gx1 + W * .12, H); ctx.lineTo(gx0 + W * .04, H); ctx.closePath(); ctx.fill();
  for (let i = 0; i < 26; i++) { const yy = H * ((hsh(i, 1) + e * .03 * (1 + hsh(i, 2))) % 1), xx = lerp(gx0, gx1, hsh(i, 3)) + (yy / H) * W * .06 + Math.sin(e * 1.3 + i) * 6 * k; ctx.fillStyle = `rgba(255,244,214,${.5 + .5 * hsh(i, 4)})`; ctx.fillRect(xx, yy, 2.2 * k, 2.2 * k); }
  ctx.restore();
  /* EL MORRO DEL CAMIÓN (a la izquierda), con su volumen: la chapa con el brillo largo, la calandria con lamas, el faro, el parachoques, la rueda */
  ctx.save(); ctx.translate(reb, 0); ctx.translate(0, H * .9); ctx.rotate(cab); ctx.translate(0, -H * .9); const mx = W * .5;
  const ch = ctx.createLinearGradient(0, H * .02, 0, H * .62); ch.addColorStop(0, 'rgb(156,160,170)'); ch.addColorStop(.35, 'rgb(136,140,150)'); ch.addColorStop(1, 'rgb(96,100,110)'); ctx.fillStyle = ch; ctx.beginPath(); ctx.moveTo(-20, H * .02); ctx.lineTo(mx - W * .02, H * .02); ctx.quadraticCurveTo(mx + W * .005, H * .03, mx, H * .1); ctx.lineTo(mx, H * .62); ctx.lineTo(-20, H * .62); ctx.closePath(); ctx.fill();
  ctx.fillStyle = 'rgba(255,255,255,.28)'; ctx.fillRect(-20, H * .1, mx - 10 * k, 5 * k); ctx.fillStyle = 'rgba(255,255,255,.12)'; ctx.fillRect(-20, H * .13, mx - 20 * k, 2 * k);
  ctx.fillStyle = 'rgba(40,42,50,.6)'; ctx.fillRect(W * .08, H * .02, 4 * k, H * .6);   /* la junta de la puerta */
  /* la calandria: lamas con su sombra y su canto de luz */ const gx = mx - W * .085; ctx.fillStyle = 'rgb(46,48,56)'; ctx.fillRect(gx, H * .17, W * .08, H * .34);
  for (let j = 0; j < 9; j++) { const yy = H * (.18 + j * .036); const lg = ctx.createLinearGradient(0, yy, 0, yy + H * .02); lg.addColorStop(0, 'rgb(150,154,164)'); lg.addColorStop(1, 'rgb(70,72,80)'); ctx.fillStyle = lg; ctx.fillRect(gx + 4 * k, yy, W * .08 - 8 * k, H * .02); }
  /* el faro: el aro cromado, el cristal con el cielo dentro y su brillo */ const fx = mx - W * .17, fy = H * .3, fr = H * .07; const ar = ctx.createLinearGradient(fx - fr, fy - fr, fx + fr, fy + fr); ar.addColorStop(0, 'rgb(236,238,242)'); ar.addColorStop(.5, 'rgb(120,124,134)'); ar.addColorStop(1, 'rgb(200,204,212)');
  ctx.fillStyle = ar; ctx.beginPath(); ctx.arc(fx, fy, fr, 0, TAU); ctx.fill(); const cr = ctx.createRadialGradient(fx - fr * .3, fy - fr * .3, fr * .05, fx, fy, fr * .8); cr.addColorStop(0, 'rgb(255,252,236)'); cr.addColorStop(.5, 'rgb(220,226,224)'); cr.addColorStop(1, 'rgb(150,170,190)'); ctx.fillStyle = cr; ctx.beginPath(); ctx.arc(fx, fy, fr * .8, 0, TAU); ctx.fill();
  ctx.strokeStyle = 'rgba(120,130,140,.5)'; ctx.lineWidth = 1.5 * k; for (let i = 1; i < 4; i++) { ctx.beginPath(); ctx.arc(fx, fy, fr * .8 * i / 4, 0, TAU); ctx.stroke(); } ctx.fillStyle = 'rgba(255,255,255,.9)'; ctx.beginPath(); ctx.ellipse(fx - fr * .35, fy - fr * .35, fr * .16, fr * .09, -.6, 0, TAU); ctx.fill();
  /* el parachoques cromado: el brillo del cielo arriba y el reflejo del suelo abajo */ const pg = ctx.createLinearGradient(0, H * .6, 0, H * .7); pg.addColorStop(0, 'rgb(236,240,246)'); pg.addColorStop(.35, 'rgb(150,156,166)'); pg.addColorStop(.6, 'rgb(70,72,80)'); pg.addColorStop(1, 'rgb(150,136,112)');
  ctx.fillStyle = pg; ctx.beginPath(); ctx.roundRect(-20, H * .6, mx + W * .018 + 20, H * .1, 10 * k); ctx.fill(); ctx.fillStyle = 'rgba(30,30,36,.55)'; ctx.fillRect(-20, H * .7, mx, H * .015);
  /* la rueda bloqueada: la goma con sus tacos, el flanco, la llanta y las tuercas (y el guardabarros que la tapa arriba) */ const rx = W * .2, ry = H * .8, rr = H * .17;
  const rg = ctx.createRadialGradient(rx, ry, rr * .5, rx, ry, rr); rg.addColorStop(0, 'rgb(44,44,50)'); rg.addColorStop(.85, 'rgb(28,28,32)'); rg.addColorStop(1, 'rgb(16,16,18)'); ctx.fillStyle = rg; ctx.beginPath(); ctx.arc(rx, ry, rr, 0, TAU); ctx.fill();
  ctx.fillStyle = 'rgb(54,54,60)'; for (let i = 0; i < 24; i++) { const a = i / 24 * TAU; ctx.save(); ctx.translate(rx + Math.cos(a) * rr * .93, ry + Math.sin(a) * rr * .93); ctx.rotate(a); ctx.fillRect(-4 * k, -7 * k, 8 * k, 14 * k); ctx.restore(); }
  const ll = ctx.createRadialGradient(rx - rr * .15, ry - rr * .15, rr * .05, rx, ry, rr * .55); ll.addColorStop(0, 'rgb(220,222,228)'); ll.addColorStop(1, 'rgb(110,114,124)'); ctx.fillStyle = ll; ctx.beginPath(); ctx.arc(rx, ry, rr * .55, 0, TAU); ctx.fill();
  ctx.fillStyle = 'rgb(70,72,80)'; for (let i = 0; i < 6; i++) { const a = i / 6 * TAU + .3; ctx.beginPath(); ctx.arc(rx + Math.cos(a) * rr * .3, ry + Math.sin(a) * rr * .3, rr * .05, 0, TAU); ctx.fill(); } ctx.fillStyle = 'rgb(46,48,56)'; ctx.beginPath(); ctx.arc(rx, ry, rr * .1, 0, TAU); ctx.fill();
  ctx.fillStyle = 'rgb(84,86,96)'; ctx.beginPath(); ctx.ellipse(rx, ry - rr * .05, rr * 1.25, rr * 1.1, 0, PI, TAU); ctx.lineTo(rx + rr * 1.25, ry - rr * .05); ctx.fill();
  /* la sombra del camión sobre la grava (larga, hacia la derecha: el sol bajo) */ ctx.restore(); ctx.fillStyle = 'rgba(30,26,30,.35)'; ctx.beginPath(); ctx.moveTo(0, H * .95); ctx.lineTo(mx + reb, H * .95); ctx.lineTo(mx + reb + W * .05, H); ctx.lineTo(0, H); ctx.fill();
  /* el humo de goma que se va, por abajo */ for (let i = 0; i < 9; i++) { const a = clamp(e / 1.4), x = W * (.02 + hsh(i, 3) * .42) + a * 70 * k, y = H * (.9 - a * .22 - hsh(i, 4) * .1), R = (40 + hsh(i, 5) * 60 + a * 90) * k, gs = ctx.createRadialGradient(x, y, 0, x, y, R);
    gs.addColorStop(0, `rgba(232,230,232,${.4 * (1 - a)})`); gs.addColorStop(1, 'rgba(232,230,232,0)'); ctx.fillStyle = gs; ctx.fillRect(x - R, y - R, 2 * R, 2 * R); }
  /* la hoja seca que cae por el palmo, girando, iluminada al pasar por el haz */ const lf = seg(t, t0 + .1, t0 + 1.05), lx = lerp(W * .5, W * .6, .5) + Math.sin(lf * 9) * 16 * k, ly = lerp(H * .05, H * .86, lf), sol = 1 - Math.abs(lf - .5) * 1.6;
  ctx.save(); ctx.translate(lx, ly); ctx.rotate(Math.sin(lf * 7) * .9); ctx.scale(1, .6 + .4 * Math.cos(lf * 11)); const hg = ctx.createLinearGradient(-16 * k, 0, 16 * k, 0); hg.addColorStop(0, 'rgb(170,96,36)'); hg.addColorStop(1, `rgb(${220 + 30 * sol},${150 + 40 * sol},${60})`); ctx.fillStyle = hg;
  ctx.beginPath(); ctx.moveTo(-17 * k, 0); ctx.quadraticCurveTo(0, -11 * k, 17 * k, 0); ctx.quadraticCurveTo(0, 11 * k, -17 * k, 0); ctx.fill(); ctx.strokeStyle = 'rgb(110,60,24)'; ctx.lineWidth = 1.5 * k; ctx.beginPath(); ctx.moveTo(-17 * k, 0); ctx.lineTo(19 * k, 1 * k); ctx.stroke(); ctx.restore();
  ctx.restore(); T0(); postFx(t, CAM_TONO_AV); }
/* LAS TARJETAS: el salpicadero visto desde el asiento; por el parabrisas, el puente y Rejilla al fondo. Dos tarjetas de Sinergia con su cinta
   caen sobre el salpicadero, una detrás de otra (la de Titular y la de Portada, con su foto) */
function camInsertoTarjetasAV(t, t0, t1) { ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); const k = H / 1000;
  /* por el parabrisas: el puente y Rejilla gris */ const g = ctx.createLinearGradient(0, 0, 0, H * .6); g.addColorStop(0, 'rgb(150,186,222)'); g.addColorStop(1, 'rgb(240,230,212)'); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
  ctx.fillStyle = 'rgba(110,116,130,.75)'; for (let i = 0; i < 9; i++) { const x = W * (.4 + i * .025), h = H * (.05 + hsh(i, 1) * .08); ctx.fillRect(x, H * .48 - h, W * .02, h); } ctx.fillStyle = 'rgb(118,124,138)'; ctx.fillRect(W * .5 - W * .012, H * .3, W * .024, H * .18);
  for (let i = 0; i < 9; i++) { const x = W * (.36 + hsh(i, 2) * .28), y = H * (.2 + hsh(i, 3) * .08), R = H * (.06 + hsh(i, 4) * .06), gr = ctx.createRadialGradient(x, y, 0, x, y, R); gr.addColorStop(0, 'rgba(110,114,128,.55)'); gr.addColorStop(1, 'rgba(110,114,128,0)'); ctx.fillStyle = gr; ctx.fillRect(x - R, y - R, 2 * R, 2 * R); }
  ctx.fillStyle = 'rgb(132,150,100)'; ctx.fillRect(0, H * .48, W, H * .1); ctx.fillStyle = 'rgb(176,164,142)'; ctx.beginPath(); ctx.moveTo(W * .38, H * .6); ctx.lineTo(W * .48, H * .48); ctx.lineTo(W * .52, H * .48); ctx.lineTo(W * .62, H * .6); ctx.fill();
  /* el marco del parabrisas y el salpicadero (vinilo gris, con la guantera y el cuentakilómetros) */ ctx.fillStyle = 'rgb(70,72,80)'; ctx.fillRect(0, 0, W, H * .06); ctx.fillRect(0, 0, W * .05, H); ctx.fillRect(W * .95, 0, W * .05, H);
  const d = ctx.createLinearGradient(0, H * .58, 0, H); d.addColorStop(0, 'rgb(96,98,106)'); d.addColorStop(.12, 'rgb(76,78,86)'); d.addColorStop(1, 'rgb(40,42,48)'); ctx.fillStyle = d; ctx.beginPath(); ctx.moveTo(0, H * .64); ctx.quadraticCurveTo(W * .5, H * .56, W, H * .64); ctx.lineTo(W, H); ctx.lineTo(0, H); ctx.fill();
  ctx.fillStyle = 'rgb(30,32,36)'; ctx.beginPath(); ctx.arc(W * .78, H * .82, H * .12, 0, TAU); ctx.fill(); ctx.fillStyle = 'rgb(230,230,220)'; ctx.beginPath(); ctx.arc(W * .78, H * .82, H * .1, 0, TAU); ctx.fill(); ctx.strokeStyle = 'rgb(200,40,40)'; ctx.lineWidth = 4 * k; ctx.beginPath(); ctx.moveTo(W * .78, H * .82); ctx.lineTo(W * .78 - H * .08, H * .82 + H * .01); ctx.stroke();
  /* las dos tarjetas: caen (giran un poco), botan y se quedan; la cinta roja de SINERGIA se enrosca */
  for (const [i, id, nom] of [[0, 'titular', 'TITULAR'], [1, 'portada', 'PORTADA']]) { const tl = Array.isArray(t1) && t1[i] != null ? t1[i] : t0 + .7 + i * .9, a = seg(t, tl - .45, tl); if (a <= 0) continue; const cx = W * (.33 + i * .2), cy = lerp(-H * .1, H * .67 + i * H * .02, sm(a)) - Math.abs(Math.sin(clamp((a - .85) / .15) * PI)) * 10 * k, rot = lerp(.8, -.18 + i * .3, sm(a)), cw = W * .13, ch = cw * .63;
    ctx.save(); ctx.translate(cx, cy); ctx.rotate(rot); ctx.fillStyle = 'rgba(0,0,0,.25)'; ctx.fillRect(-cw / 2 + 4 * k, -ch / 2 + 6 * k, cw, ch); ctx.fillStyle = 'rgb(244,246,250)'; ctx.fillRect(-cw / 2, -ch / 2, cw, ch); ctx.fillStyle = 'rgb(60,62,74)'; ctx.fillRect(-cw / 2, -ch / 2, cw, ch * .2);
    ctx.fillStyle = 'rgb(236,238,242)'; ctx.font = `${ch * .15}px "Bebas Neue", sans-serif`; ctx.textAlign = 'left'; ctx.textBaseline = 'middle'; ctx.fillText('SINERGIA S.A.', -cw / 2 + cw * .05, -ch / 2 + ch * .1);
    if (ELENCO[id]) { const c = elencoCanvas(id, {}), s = ch * .55 / c.height; ctx.imageSmoothingEnabled = false; ctx.drawImage(c, -cw / 2 + cw * .06, -ch / 2 + ch * .28, c.width * s, c.height * s); }
    ctx.fillStyle = 'rgb(40,42,52)'; ctx.font = `700 ${ch * .12}px "Space Mono", monospace`; ctx.fillText(nom, -cw * .02, ch * .05, cw * .5); ctx.font = `${ch * .09}px "Space Mono", monospace`; ctx.fillText('ARCHIVO GENERAL', -cw * .02, ch * .22, cw * .5);
    ctx.strokeStyle = 'rgb(200,40,44)'; ctx.lineWidth = 5 * k; ctx.beginPath(); ctx.moveTo(0, -ch / 2); ctx.bezierCurveTo(cw * .2, -ch * 1.2, -cw * .5, -ch * .9, -cw * .3, -ch * 1.6 * (1 - sm(a)) - ch * .7); ctx.stroke(); ctx.restore(); }
  ctx.restore(); T0(); postFx(t, CAM_TONO_AV); fadeTo('#000', 1 - seg(t, t0, t0 + .2)); }

/* =========================== LA ESCENA =========================== */
function sceneCamionAV(t) { T_TP = t; if (typeof SOL !== 'undefined') SOL.on = 0; const S = AVCAM, T = camTiemposAV(), Q = CAMI_AV, q = T.q, W0 = Q.W, G = camGolpesAV(T);
  /* ----- los insertos ----- */
  if (t >= S.letra && t < S.archivo - .15) { camInsertoPuertaAV(t, S.letra, S.archivo - .15); POS.rosa = H * .25; return; }
  if (t >= T.freno - .42 && t < T.freno + .36) { camInsertoFrenoAV(t, T.freno); POS.ramiro = H * .8; return; }
  if (t >= T.parada + .2 && t < T.parada + 1.3) { camInsertoPalmoAV(t, T.parada + .2); return; }
  if (t >= S.tarjetas && t < S.ala) { camInsertoTarjetasAV(t, S.tarjetas, T.tarjetas); POS.portada = H * .8; POS.titular = H * .8; return; }
  const M = camRecorridoAV(t, T), xb = camPuenteXAV(t, T), TR = camTrompoAV(t, T), parado = t >= T.parada, p2a = T.p2.length ? T.p2[0].t : S.pelea2 + .7;
  const VG = camVueloGrisAV(Math.max(t, T.patada), T, null), charco = [camBaseGrisAV(T.patada) - 300 - (M.d - camRecorridoAV(T.chof, T).d), 400, 150, 58];
  /* ----- las cámaras (cEnc: x, z del sujeto, escala en el sujeto, la y que va a sy, sy, z e y de la cámara). El camión en x 0, z 700; el piso de
     la caja a 118 cm ----- */
  const fijoX = (x0, tt0) => camRecorridoAV(tt0, T).d - M.d + x0;   /* una cámara quieta en la cuneta: el mundo no corre, el camión se va */
  const D = (x, zs, ps, yc, sy, cy) => [x, zs, ps, yc, sy, 606, cy];   /* dentro de la caja: la cámara pasa la barandilla de acá (x lejos de sus postes) */
  const C = { llegada: [-240, 700, 1.45, -250, -10, -700, -285], aterriza: D(-142, 680, 5.0, -152, 40, -162), gris: D(-142, 680, 4.5, -152, 40, -165),
    peleaA: [-165, 680, 3.6, -150, 50, 240, -210], peleaB: D(-142, 680, 5.6, -150, 0, -150), peleaC: D(-142, 680, 4.4, -150, 40, -172), peleaD: D(-142, 680, 4.6, -152, 30, -172),
    suelo: D(-67, 680, 7.4, -136, 80, -136), grisSuelo: D(-205, 680, 6.6, -136, 80, -138), levantan: [-170, 680, 3.6, -150, 50, 240, -210], mira: D(-205, 680, 6.0, -150, 50, -160),
    peleaE: D(-142, 680, 5.2, -150, 0, -150), peleaF: D(-205, 680, 5.4, -150, 30, -168), peleaG: D(-142, 680, 4.4, -152, 30, -170), reve: D(-142, 680, 4.8, -150, 30, -160), gag: D(-205, 680, 7.2, -150, 70, -158),
    charco: tt => cEnc(charco[0] + 110, 420, 3.0, -55, 90, 90, -70),
    cajas: D(-205, 690, 4.6, -165, 40, -174), fermin: [-212, 758, 4.2, -212, 60, 330, -262], salen: [-90, 758, 2.9, -215, 40, 190, -280],
    chistera: D(8, 758, 4.6, -232, 60, -205), ultima: [20, 680, 2.6, -190, 40, 100, -250], rosa: [86, 662, 5.0, -238, 150, 300, -250], ramiro: D(-5, 680, 7.0, -150, 200, -140),
    puerta: [-230, 690, 2.6, -190, 40, 120, -262], rosaLee: D(-217, 680, 6.4, -186, 60, -178), pipa: D(-220, 700, 5.6, -190, 120, -172), teo: D(-80, 758, 4.6, -205, 30, -205),
    rosaMira: D(-217, 680, 5.6, -180, 90, -168), matar: D(-217, 680, 6.2, -185, 80, -165),
    salta: [40, 700, 2.3, -215, 30, -80, -290], ventana: [232, 594, 4.2, -238, 30, 300, -252], lurch: [-100, 700, 2.0, -170, 40, -140, -300],
    trompo: [0, 900, .8, -120, 80, -1500, -1250], silencio: [110, 700, 1.75, -160, 40, -380, -185],
    letraP: [-50, 450, 3.0, -122, 40, 60, -135], papa: [60, 440, 3.3, -108, 50, 100, -118], ala: [228, 372, 4.0, -60, 80, 80, -96], estoy: [226, 370, 5.2, -56, 90, 160, -90],
    fin: tt => { const u = sm(seg(tt, S.estoyE + .35, S.END - .2)), A = [226, 370, 5.2, -56, 90, 160, -90], B = [420, 1300, .5, -260, 70, -1500, -900], v = i => lerp(A[i], B[i], i === 2 ? 1 - Math.pow(1 - u, 2.4) : u);
      return cEnc(v(0), v(1), A[2] * Math.pow(B[2] / A[2], 1 - Math.pow(1 - u, 2.4)), v(3), v(4), v(5), v(6)); } };
  const P0 = camCorteAV(t, [[S.A, 'llegada', 1.03], [T.aterriza - .03, 'aterriza', 1.03], [T.aparece - .25, 'gris', 1.04],
    [S.pelea + .7, 'peleaA', 1.02], [S.pelea + 3.6, 'peleaB', 1.02], [S.pelea + 6.4, 'peleaC', 1.02], [S.pelea + 9.0, 'peleaD', 1.03],
    [T.tumba + .55, 'suelo', 1.05], [S.cuecGris - .55, 'grisSuelo', 1.04], [S.cuecGris + .6, 'levantan', 1.02], [p2a + 1.8, 'peleaE', 1.02], [p2a + 4.6, 'peleaF', 1.02], [p2a + 7.2, 'peleaG', 1.03], ...(T.trozo != null ? [[T.trozo - .35, 'gag', 1.06], [T.trozo + 1.55, 'peleaG', 1.02]] : []),
    [T.reve - .35, 'reve', 1.05], [T.patada + .1, 'charco', 1.0], [T.chof + 1.45, 'mira', 1.04], [S.cajas + .1, 'cajas', 1.03], [T.fermin - .3, 'fermin', 1.03], [S.salen + .1, 'salen', 1.02],
    [S.chistera - .3, 'chistera', 1.04], [S.ultima + .05, 'ultima', 1.02], [S.llegastarde - .2, 'rosa', 1.04], [S.llego - .15, 'ramiro', 1.04], [S.puerta + .1, 'puerta', 1.02],
    [S.archivo - .15, 'rosaLee', 1.05], [S.queesdes - .15, 'pipa', 1.04], [S.nada - .1, 'teo', 1.04], [S.nadaE + .3, 'rosaMira', 1.03], [S.matar - .25, 'matar', 1.07],
    [S.cabina + .05, 'salta', 1.02], [S.cabina + 1.25, 'ventana', 1.03], [T.freno + .36, 'lurch', 1.02], [T.freno + 1.9, 'trompo', 1.0], [T.parada + 1.3, 'silencio', 1.02],
    [S.triturar - .25, 'letraP', 1.03], [S.papa - .2, 'papa', 1.03], [S.ala, 'ala', 1.03], [S.estoy - .25, 'estoy', 1.04], [S.estoyE + .35, 'fin', 1.0]]);
  camSet(camCamAV(t, P0, C)); fill('#000');
  /* ----- lo que pasa en la caja de carga ----- */
  let PEL = null; const cab = {};   /* las cabezas en pantalla de cada uno (para POS) */
  const enPelea = (t >= S.pelea - .2 && t < T.tumba + .7) || (t >= p2a - .75 && t < T.finB), bajan = t >= S.triturar - .25;
  function caja(pp, tt, R) { const en = (u, w) => R.en(u, w), lurch = TR.u > 0 && TR.u < 1 ? Math.sin(TR.u * PI) * 46 : 0, salto = tt > T.aterriza ? Math.exp(-(tt - T.aterriza) * 7) * Math.abs(Math.sin((tt - T.aterriza) * 18)) * 9 : 0;
    /* LAS CAJAS, y quien sale de ellas (recortado por el borde de su caja) */
    for (const [u, w, nv, etq, quien] of Q.CAJAS) { const p = en(u + R.desliza, w), Y = p[1] + nv * 52 + salto * (nv ? 1.4 : 1), ab = camAbreCajaAV(etq, quien, T), tumbo = TR.u > 0 && TR.u < 1 ? Math.sin(TR.u * PI) * (TR.gira > 0 ? .3 : .12) * Math.sin(tt * 9 + u) : 0, sal = quien ? camSaleAV(quien, T) : null, dentro = !!quien && (sal == null || tt < sal);
      pp(p[2] - 26, () => { if (typeof cajaArchivoDN === 'function') cajaArchivoDN(tt, p[0], Y, p[2], { etiqueta: etq, sombra: false, dentro, quien: quien === 'linaI' ? 'lina' : quien, abre: ab, asoma: quien === 'fermin' ? 'cabeza' : 'mano' }); });
      if (!quien || sal == null || tt < sal || bajan || (quien === 'rosa' && tt > S.puerta + .3)) continue;
      const d = quien === 'prospero' ? .9 : quien === 'pipa' ? .3 : quien === 'rosa' ? .6 : quien === 'fermin' ? .25 : .45, r = sm(seg(tt, sal + .02, sal + d)), bote = quien === 'pipa' ? Math.max(0, Math.sin(seg(tt, sal, sal + .7) * PI)) * 26 : 0;
      const hgt = quien === 'prospero' ? 104 : ELENCO[quien] ? elencoCanvas(quien, {}).height * ELENCO[quien].cell : 80, sube = Math.max(0, 52 - .45 * hgt), hunde = (1 - r) * (hgt - 4 + sube) - sube, corte = toPx(PJ(p[0], -(Y + 52), p[2] - 26))[1], zs = p[2] - 26.6;
      const mira = quien === 'rosa' ? (tt > S.puerta - .1) : tt > S.puerta + .5 && tt < S.cabina ? true : tt > S.cabina && tt < T.parada ? false : quien === 'fermin' ? false : hsh(u, 3) > .5;
      const tiem = quien === 'fermin' ? .9 : tt > S.letra && tt < S.cabina ? .25 : 0, lean = quien === 'fermin' && tt > S.salen - .3 && tt < (T.salen[0] ?? S.salen) + .5 ? .2 * Math.sin(seg(tt, S.salen - .3, (T.salen[0] ?? S.salen) + .5) * PI) : 0;
      if (quien === 'prospero') camProsperoAV(pp, tt, p[0], Y - hunde + bote, p[2], { corte, zs, flip: mira, f: camCaraAV('prospero', tt, T), aplasta: .3 });
      else if (quien === 'rosa') { /* LA CAJA DE ROSA: salen las dos; Pipa, pegada a su lado y abrazada a ella (se metió de un salto en la plaza) */
        const pr = sm(seg(tt, sal + .1, sal + .45)), ph = 84, ps = 30, pu = (1 - pr) * (ph - 4 + ps) - ps, bt = Math.max(0, Math.sin(seg(tt, sal + .1, sal + .6) * PI)) * 10, q2 = en(u + R.desliza + 15, w);
        camVecAV(pp, tt, 'pipa', camCaraAV('pipa', tt, T), q2[0], Y - pu + bt, p[2] + .5, { corte, zs: zs - .05, flip: true, rot: -.1 * pr, k: 1 }); cab.pipa = camCabezaAV(q2[0], Y - pu + bt, p[2], ph * .85);
        const rr = (1 - r) * (hgt - 4 + 30) - 30; camVecAV(pp, tt, 'rosa', camCaraAV('rosa', tt, T), p[0] - 11, Y - rr, p[2], { corte, zs: zs - .1, flip: mira, k: 1 }); cab.rosa = camCabezaAV(p[0], Y - rr, p[2], hgt * .85); continue; }
      else camVecAV(pp, tt, quien, camCaraAV(quien, tt, T), p[0], Y - hunde + bote, p[2], { corte, zs, flip: mira, tiembla: tiem, rot: lean + tumbo, k: 1 });
      cab[quien] = camCabezaAV(p[0], Y - hunde + bote, p[2], hgt * .85); }
    /* ROSA, fuera de su caja: baja de un salto, va con Ramiro a la trasera y lee por encima de la puerta; se vuelve hacia él */
    if (!bajan && tt > S.puerta + .3) { const r = camRutaAV(tt, [[S.puerta + .3, 82, -38, 52], [S.puerta + .75, 40, W0 + 2, 0], [S.letra - .3, -236, W0, 0]]), p = en(r.u + lurch * .6, r.w), mira = r.mueve ? r.dir < 0 : tt < S.nadaE + .3;
      camVecAV(pp, tt, 'rosa', { ...camCaraAV('rosa', tt, T), ...(r.mueve && typeof andarTP === 'function' ? andarTP(tt, .2) : {}) }, p[0], p[1] + r.y, p[2], { flip: mira, tiembla: tt > S.matar && tt < S.cabina + 1 ? .35 : 0 }); cab.rosa = camCabezaAV(p[0], p[1] + r.y, p[2], 70); }
    /* PIPA, fuera de la caja: baja detrás de Rosa y se queda pegada a su lado (a su derecha, un poco detrás); pregunta mirando a Teo, en su caja */
    if (!bajan && tt > S.puerta + .3) { const r = camRutaAV(tt, [[S.puerta + .38, 97, -38, 52], [S.puerta + .85, 30, W0 + 10, 0], [S.letra - .2, -214, W0 + 22, 0], [S.queesdes - .45, -214, W0 + 22, 0], [S.queesdes - .1, -200, W0 - 6, 0], [S.nadaE + .3, -200, W0 - 6, 0], [S.nadaE + .7, -214, W0 + 22, 0]]), p = en(r.u + lurch * .6, r.w), mira = r.mueve ? r.dir < 0 : !(tt > S.queesdes - .35 && tt < S.nadaE + .4);
      camVecAV(pp, tt, 'pipa', { ...camCaraAV('pipa', tt, T), ...(r.mueve && typeof andarTP === 'function' ? andarTP(tt, .16) : {}) }, p[0], p[1] + r.y, p[2], { flip: mira, tiembla: tt > S.nada && tt < S.cabina ? .2 : 0 }); cab.pipa = camCabezaAV(p[0], p[1] + r.y, p[2], 72); }
    /* RAMIRO Y EL GRIS: la pelea (peleaDN) o a mano */
    if (enPelea && typeof peleaDN === 'function') { const LG = tt < S.pelea2 ? G.A : G.B; PEL = peleaDN(tt, LG, { ramiro: { tipo: 'ramiro', pos: tt2 => en(camBaseRamAV(tt2), W0), mira: 'gris' }, gris: { tipo: 'ataque', pos: tt2 => en(camBaseGrisAV(tt2), W0), mira: 'ramiro' } });
      const Sr = PEL.de.ramiro, Sg = PEL.de.gris, gR = LG.find(g => g.quien === 'ramiro' && g.t === Sr.golpeT);
      if (gR && gR.kt != null && (Sr.fase === 'ant' || Sr.fase === 'golpe' || Sr.fase === 'pega')) camPoseKAV(Sr, gR.kt, tt, gR.t);
      const fd = (T.fedora || []).find(f => tt >= f[0] && tt <= f[2] + .05), bum = fd ? { t: fd[1], f: fd } : null; if (fd && (tt < fd[0] + .22 || tt > fd[2] - .14)) Sr.p = 'reach';
      const gG = LG.find(g => g.quien === 'gris' && g.t === Sg.golpeT); if (gG && gG.kt != null && (Sg.fase === 'ant' || Sg.fase === 'golpe' || Sg.fase === 'pega')) camPoseKAV(Sg, gG.kt, tt, gG.t);
      if (typeof ramiroPeleaDN === 'function') ramiroPeleaDN(pp, tt, Sr, bum ? { hat: 0 } : {}); cab.ramiro = camCabezaAV(Sr.x, Sr.y, Sr.z, 50);
      /* el gag: el gris copia el «agarra y rasga»… y se rasga a sí mismo; se queda mirando el trozo que tiene en la mano */
      const gag = T.trozo != null && tt >= T.trozo && tt < T.trozo + 1.15 && !['impacto', 'tambalea', 'vuela', 'suelo', 'levanta'].includes(Sg.fase);
      camGrisAV(pp, tt, Sg.x, Sg.y, Sg.z, { ...camRasgaOpcAV(tt, T), p: gag ? 'reach' : Sg.p, eye: gag ? 'w' : Sg.eye, flip: Sg.dir < 0, rot: Sg.rot, sx: (Sg.sx || 1) * camFlacoAV(tt, T), sy: Sg.sy, final: Sg.final, tiembla: Sg.tiembla, ys: Sg.ys });
      cab.gris = camCabezaAV(Sg.x, Sg.y, Sg.z, 50); camTrozoManoAV(pp, tt, T, Sg);
      /* LA FEDORA BUMERÁN: sale de su cabeza, da en la del gris y vuelve */
      if (bum && typeof sombreroTN === 'function') { const t0 = bum.t, u = tt < t0 ? seg(tt, bum.f[0], t0) : 1 - seg(tt, t0, bum.f[2]), A = [Sr.x + (Sr.dir || 1) * 4, Sr.y + 47, Sr.z - 2], Bq = [Sg.x, Sg.y + 46, Sg.z - 2];
        pp(Math.min(A[2], Bq[2]) - 3, () => sombreroTN(lerp(A[0], Bq[0], u), lerp(A[1], Bq[1], u) + Math.sin(u * PI) * 24 * (tt < t0 ? 1 : -.4), lerp(A[2], Bq[2], u) - Math.sin(u * PI) * 20, (tt - t0) * 26, 1)); } }
    else { const r = camRamiroCajaAV(tt, T);
      if (r && tt >= T.aterriza) { const p = en(r.u + lurch, r.w); camRamAV(pp, tt, p[0], p[1] + r.y, p[2], { p: r.p, eye: r.eye, flip: r.flip, rot: r.rot, tumbado: r.tumbado, ...(r.u > 100 ? { zs: Math.min(p[2], CAMI_AV.Z - 140) } : {}) }); cab.ramiro = camCabezaAV(p[0], p[1] + r.y, p[2], 50);
        /* el latigazo de la gabardina: un arco beige que barre de su hombro a la tapa de la caja */
        if (r.latigo > 0 && r.latigo < 1 && r.objetivo) { const B = Q.CAJAS.find(c => c[3] === r.objetivo); if (B) pp(Math.min(p[2], en(B[0], B[1])[2] - 26) - 1, () => { const b = en(B[0], B[1]), a = PJ(p[0] - 6, -(p[1] + 34), p[2]), c = PJ(b[0], -(b[1] + 58), b[2] - 22), s = PS(p[2]), v = r.latigo;
          ctx.save(); ctx.lineCap = 'round'; ctx.strokeStyle = `rgba(206,174,120,${.9 * Math.sin(v * PI)})`; ctx.lineWidth = 8 * s; ctx.beginPath(); ctx.moveTo(a[0], a[1]); ctx.quadraticCurveTo(lerp(a[0], c[0], .5), Math.min(a[1], c[1]) - 40 * s, lerp(a[0], c[0], v), lerp(a[1], c[1], v) - Math.sin(v * PI) * 24 * s); ctx.stroke();
          ctx.strokeStyle = `rgba(255,255,255,${.5 * Math.sin(v * PI)})`; ctx.lineWidth = 2 * s; ctx.stroke(); ctx.restore(); }); } }
      const g = camGrisCajaAV(tt, T); if (g && tt < T.patada + .02) { const p = en(g.u, g.w), tum = g.tumbado ?? 0;
        if (g.trozoMano) camTrozoManoAV(pp, tt, T, { x: p[0], y: p[1] + g.y, z: p[2], dir: g.flip ? -1 : 1 }); const kTum = typeof ramiroGrisAV === 'function' && /o\.tumbado/.test(String(ramiroGrisAV)); camGrisAV(pp, tt, p[0], p[1] + g.y, p[2], { ...camRasgaOpcAV(tt, T), sx: camFlacoAV(tt, T), tiembla: g.tiembla, p: g.p, eye: g.eye, flip: g.flip, beak: g.beak ? (Math.floor(tt * 9) % 2) : 0, nace: g.nace, ...(kTum ? { tumbado: tum } : { rot: tum ? -(g.flip ? -1 : 1) * PI / 2 * tum * .92 : 0 }), ys: p[1] }); cab.gris = camCabezaAV(p[0], p[1] + g.y, p[2], 50 * (1 - tum * .7)); } }
    camTirasAV(pp, tt, R, T);
    /* RAMIRO EN LA CABINA: en el techo, colgado boca abajo delante de la ventanilla; se agarra durante el trompo */
    if (tt >= S.cabina + 1.3 && !bajan) { const dn = sm(seg(tt, S.cabina + 1.3, S.cabina + 1.62)), sw = tt > T.freno ? Math.sin((tt - T.freno) * 7) * .45 * Math.exp(-(tt - T.freno) * .7) : Math.sin(tt * 2.3) * .06, an = typeof PEL_CAM_DN !== 'undefined' ? PEL_CAM_DN.AN : 110, p = R.W3(196, 290, -an - 12), cuelga = dn > .98;
      /* la gabardina, que se le cae hacia abajo (por detrás de él: así se lee que está boca abajo) */
      if (cuelga) pp(p[2] - 5.8, () => { const s2 = PS(p[2]), a0 = toPx(PJ(p[0], p[1] + 14, p[2])), ang = sw * .9 + Math.sin(tt * 3.1) * .05; ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.translate(a0[0], a0[1]); ctx.rotate(-ang); const u2 = s2 * U, gg = ctx.createLinearGradient(-14 * u2, 0, 14 * u2, 0);
        gg.addColorStop(0, 'rgb(150,120,78)'); gg.addColorStop(.5, 'rgb(206,174,120)'); gg.addColorStop(1, 'rgb(140,110,70)'); ctx.fillStyle = gg; ctx.beginPath(); ctx.moveTo(-9 * u2, 0); ctx.lineTo(9 * u2, 0); ctx.lineTo(15 * u2, 44 * u2); ctx.quadraticCurveTo(0, 50 * u2, -15 * u2, 44 * u2); ctx.closePath(); ctx.fill();
        ctx.strokeStyle = 'rgba(60,40,20,.7)'; ctx.lineWidth = Math.max(1, 1.2 * u2); ctx.stroke(); ctx.strokeStyle = 'rgba(110,80,44,.55)'; ctx.beginPath(); ctx.moveTo(-2 * u2, 4 * u2); ctx.lineTo(-4 * u2, 44 * u2); ctx.moveTo(5 * u2, 4 * u2); ctx.lineTo(8 * u2, 43 * u2); ctx.stroke(); ctx.restore(); T0(); });
      camRamAV(pp, tt, p[0], -p[1], p[2], { p: tt > S.freno + .3 && tt < T.freno + .2 ? 'reach' : cuelga ? 'flap2' : 'tuck', eye: tt > T.freno ? 'w' : 'f', flip: true, rot: PI * dn + sw, zs: p[2] - 6 });
      /* el canto del techo, por delante de sus pies (los pies, enganchados por encima) */
      pp(p[2] - 6.4, () => { const A2 = PJ(...R.W3(150, 289, -an - 1)), B2 = PJ(...R.W3(250, 295, -an - 1)); ctx.fillStyle = 'rgb(150,154,164)'; ctx.fillRect(Math.min(A2[0], B2[0]), B2[1], Math.abs(B2[0] - A2[0]), A2[1] - B2[1]); ctx.fillStyle = 'rgba(255,255,255,.35)'; ctx.fillRect(Math.min(A2[0], B2[0]), B2[1], Math.abs(B2[0] - A2[0]), (A2[1] - B2[1]) * .3); });
      cab.ramiro = toPx(PJ(p[0], p[1] + 44 * dn, p[2]))[1]; }
  }
  /* ----- el gris en el aire y en el charco (coordenadas del camión; el suelo corre) ----- */
  function fuera(pp, tt) { if (tt < T.patada) return; const v = VG; if (v.z - CAM.z < 15) return;
    camGrisAV(pp, tt, v.x, v.y, v.z, { p: 'tuck', eye: 'w', flip: false, rot: v.rot, moja: T.chof, hat: v.vuela ? 1 : 0 });
    /* la tinta que corre en el charco (de reserva: ramiroGrisAV ya la pone) */ if (tt > T.chof && typeof ramiroGrisAV !== 'function') pp(v.z + 1, () => { const e = tt - T.chof, s = PS(v.z); for (let i = 0; i < 7; i++) { const a = clamp(e / 1.8), r = (8 + 30 * Math.sqrt(a) * (.6 + hsh(i, 2) * .7)) * s, an = hsh(i, 1) * TAU, c = PJ(v.x + Math.cos(an) * 30 * a, -.6, v.z + Math.sin(an) * 12 * a);
      ctx.fillStyle = `rgba(36,38,50,${.32 * (1 - a * .6)})`; ctx.beginPath(); ctx.ellipse(c[0], c[1], r, r * .3, 0, 0, TAU); ctx.fill(); } }); }
  /* ----- RAMIRO EN EL AIRE: la gabardina hinchada como una vela (el aire del Barón), de arriba a la izquierda a la caja ----- */
  function vuela(pp, tt) { if (tt >= T.aterriza) return; const u = seg(tt, S.A - .3, T.aterriza), x = lerp(-760, -92, 1 - Math.pow(1 - u, 1.5)), y = lerp(560, 118, u * u * (1.5 - .5 * u)), z = lerp(720, 654, u), sw = Math.sin(tt * 3.1) * .2 * (1 - u);
    if (typeof ramiroVuelaAV === 'function') ramiroVuelaAV(pp, tt, x, y, z, { k: 1, flip: false, rot: sw, estela: true });
    else camRamAV(pp, tt, x, y, z, { p: u > .85 ? 'tuck' : 'flap', eye: 'w', flip: false, rot: sw }); cab.ramiro = camCabezaAV(x, y, z, 50); }
  /* ----- los papeles que vuelan por la caja (aparece: el viento los levanta, y de uno se levanta el gris) ----- */
  function papeles(pp, tt, R) { const a = tt - T.aparece; if (a < -.2 || a > 2.6) return; for (let i = 0; i < 14; i++) { const h = j => hsh(i, j + 30), e = a - h(1) * .5; if (e < 0) continue;
    const u = -330 + h(2) * 430 + e * (160 + h(3) * 200), w = -4 + h(4) * 90, y = 30 + Math.sin(e * 3 + h(5) * 6) * 40 + e * 60 * h(6), p = R.en(u, w); if (u > 140) continue;
    pp(p[2], () => { if (p[2] - CAM.z < 70) return; const q2 = PJ(p[0], -(p[1] + y), p[2]), s = PS(p[2]), rr = e * 6 + h(7) * 6; ctx.save(); ctx.translate(q2[0], q2[1]); ctx.rotate(rr); ctx.scale(1, Math.cos(rr * 1.7)); ctx.fillStyle = 'rgb(244,244,238)'; ctx.fillRect(-10 * s, -14 * s, 20 * s, 28 * s);
      ctx.fillStyle = 'rgba(80,82,96,.6)'; for (let k = 0; k < 4; k++) ctx.fillRect(-7 * s, (-9 + k * 5) * s, 13 * s, 1.2 * s); ctx.restore(); }); } }
  /* ----- EL DECORADO, EL CAMIÓN Y LOS DE DENTRO ----- */
  const caras = { titular: { wide: t > S.cabina + 1.2 && t < T.parada + 1 }, portada: { wide: t > S.cabina + 1.2 && t < T.parada + 1 } };
  camCarreteraAV(t, { d: M.d, v: M.v, xb, charco, items: put_ => {
    camCamionAV(t, put_, { x: 0, z: TR.z, d: M.d, v: M.v, yaw: TR.yaw, frena: T.freno, caras, titular: !bajan, items: (pp, tt, R) => { caja(pp, tt, R); papeles(pp, tt, R); }, humo: !parado || t < T.parada + .4 });
    fuera(put_, t); vuela(put_, t);
    /* el humo de goma del trompo (el camión gira de verdad: lo pone esta escena) */
    if (t > T.freno && t < T.parada + 3.5) put_(TR.z - 150, () => { const e = t - T.freno; for (let i = 0; i < 18; i++) { const ag = ((e * 1.1 + i / 18) % 1), born = e - ag / 1.1; if (born < 0 || born > T.parada - T.freno + .2) continue;
      const tr = camTrompoAV(T.freno + born, T), ox = Math.cos(tr.yaw) * -232 + (hsh(i, 1) - .5) * 50, oz = tr.z + Math.sin(tr.yaw) * -232 - 110 + hsh(i, 2) * 220, drift = camRecorridoAV(t, T).d - camRecorridoAV(T.freno + born, T).d;
      const p = PJ(ox - drift - ag * 60, -(10 + ag * 100), oz), r = (18 + ag * 80) * PS(oz); if (oz - CAM.z < 20) continue; ctx.fillStyle = `rgba(222,222,226,${.42 * (1 - ag) * (1 - seg(t, T.parada + .8, T.parada + 3.5))})`; ctx.beginPath(); ctx.arc(p[0], p[1], r, 0, TAU); ctx.fill(); } });
    /* DESPUÉS DEL TROMPO, todos en tierra: Titular y Portada ante la puerta; Rosa y Ramiro; los demás, detrás; al final, Titular y Portada se van
       andando hacia Almagre */
    if (bajan) { const g = (id, f, x, z, o = {}) => { camVecAV(put_, t, id, f, x, 0, z, o); cab[id] = camCabezaAV(x, 0, z, (ELENCO[id] ? elencoCanvas(id, {}).height * ELENCO[id].cell : 80) * .88); };
      const ala = sm(seg(t, S.ala + .6, S.ala + 1.6)), rx = lerp(194, 220, ala), sale = sm(seg(t, S.tarjetas + .2, S.ala + 3)), anda = sale > .01 && sale < .99 && typeof andarTP === 'function' ? andarTP(t, .22) : {}, fin = t > S.estoyE + .3;
      /* Titular y Portada, a los lados de la puerta (él acaba de leer la letra pequeña); se van andando hacia Almagre por delante de la puerta */
      g('titular', { sad: true, wide: t < S.triturarE, ...anda }, lerp(-150, -1300, sale), lerp(410, 440, sale), { flip: sale > .01 }); g('portada', { sad: true, ...anda }, lerp(150, -1180, sale), lerp(418, 450, sale), { flip: true });
      /* Rosa y Ramiro, a la derecha: ella tiembla; él le tiende el ala; ella la coge y se le arrima; al final miran los dos hacia el puente */
      g('rosa', { sad: t < S.estoy + .6, happy: t > S.estoyE }, rx, 372, { flip: fin, tiembla: t < S.ala + 1.2 ? .45 : 0 });
      camRamAV(put_, t, 248, 0, 368, { p: t > S.ala + .25 && t < S.ala + 1.7 ? 'reach' : 'stand', eye: 'o', flip: true }); cab.ramiro = camCabezaAV(248, 0, 368, 50);
      /* los demás, a la izquierda: Teo con Pipa, Lina y Fermín, Próspero con la chistera chafada */
      g('teo', { sad: t < S.ala + 2 }, -470, 340, { flip: false }); g('pipa', { sad: t < S.ala }, -424, 330, { flip: true }); g('linaI', {}, -570, 352, { flip: false }); g('fermin', { wide: true }, -530, 312, { flip: true, tiembla: .8 });
      camProsperoAV(put_, t, -650, 0, 360, { flip: false, f: { sad: true } }); }
  } });
  if (PEL && typeof peleaFxDN === 'function') peleaFxDN(t, PEL, { k: Math.min(1, 3.4 / Math.max(.1, PS(680))) });   /* de cerca, los destellos no se comen el plano */
  /* LAS SOMBRAS DE LOS PLÁTANOS que pasan por encima del camión (en marcha): una banda oscura y blanda que cruza el cuadro cada 1,4 s */
  if (M.v > 120 && P0.n !== 'charco' && P0.n !== 'llegada' && !TR.gira) { const Pp = Q.ARBOL_P, m = ((M.d % Pp) + Pp) % Pp; ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0);
    for (let k = -3; k <= 3; k++) { const xs = k * Pp + 300 - m + 222, a = toPx(PJ(xs, -150, 680)), b = toPx(PJ(xs + 60, -150, 680)), w = Math.max(30, Math.abs(b[0] - a[0])) * 1.6; if (a[0] < -w * 2 || a[0] > W + w * 2) continue;
      const gr = ctx.createLinearGradient(a[0] - w, 0, a[0] + w, 0); gr.addColorStop(0, 'rgba(20,24,44,0)'); gr.addColorStop(.5, `rgba(20,24,44,${.13 * Math.min(1, M.v / 500)})`); gr.addColorStop(1, 'rgba(20,24,44,0)'); ctx.fillStyle = gr;
      ctx.beginPath(); ctx.moveTo(a[0] - w + H * .12, 0); ctx.lineTo(a[0] + w + H * .12, 0); ctx.lineTo(a[0] + w - H * .12, H); ctx.lineTo(a[0] - w - H * .12, H); ctx.closePath(); ctx.fill(); }
    ctx.restore(); T0(); }
  /* ¡PLAF! al caer en la caja; ¡CHOF! en el charco; los «cuec» del gris, en letra de tóner */
  const O = typeof onoDN === 'function' ? onoDN : null, Rr = typeof camionPisoDN === 'function' ? camionPisoDN(t, 0, TR.z, { anda: M.v }) : null, cuec = (t0, g, o) => { if (!g || !Rr) return; const p = Rr.en(g.u, g.w); if (typeof kitCuecAV === 'function') kitCuecAV(t, t0, p[0], p[1] + g.y + 48 * (1 - (g.tumbado ?? 0) * .7), p[2], o); else camCuecAV(t, t0, p[0], p[1] + 60, p[2]); };
  if (O && t > T.aterriza && t < T.aterriza + .8) O('¡PLAF!', t, T.aterriza, -92, 196, 690, { col: '#ffe14a', k: .75, dur: .6, bote: true });
  if (t > T.chof && t < T.chof + 1.1 && typeof ramiroGrisAV !== 'function') { if (typeof pelSalpicaDN === 'function') pelSalpicaDN(t, T.chof, VG.x, 0, VG.z, 1.6); if (O) O('¡CHOF!', t, T.chof + .03, VG.x, 70, VG.z - 4, { col: '#bfe6ff', k: 1.6, dur: .9, bote: true, sube: 16 }); }
  if (t > T.aparece + 2.4 && t < T.aparece + 3.6) cuec(T.aparece + 2.4, camGrisCajaAV(t, T), { k: .5, dur: 1.1, lado: -1 });
  if (t > S.cuecGris - .1 && t < S.cuecGris + 1.7) cuec(S.cuecGris, camGrisCajaAV(t, T), { seco: true, lado: -1, k: .8 });
  /* ----- la luz: la mañana de febrero; cuando se para la música, más fría; al final, templada ----- */
  postFx(t, CAM_TONO_AV);
  if (t >= S.archivo - .2 && t < S.cabina) camVeloAV([206, 218, 242], .42); else if (t >= T.parada) camVeloAV([255, 226, 200], .22);
  /* POS: la y en pantalla de la cabeza de quien habla */
  for (const k in cab) if (Number.isFinite(cab[k])) POS[k] = cab[k];
  if (P0.n === 'ventana') { POS.titular = H * .3; POS.portada = H * .3; POS.ramiro = H * .3; }
  fadeTo('#000', 1 - seg(t, S.A, S.A + .5)); fadeTo('#000', seg(t, S.END - 1.4, S.END - .05)); }
/* un velo de color (multiplica) para teñir el plano sin tocar el tono de postFx */
function camVeloAV(col, a) { if (a <= .005) return; ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalCompositeOperation = 'multiply'; ctx.globalAlpha = a; ctx.fillStyle = cssc(col); ctx.fillRect(0, 0, W, H); ctx.restore(); T0(); }
/* el «Cuec» del gris de reserva (si K no publica kitCuecAV): letra de tóner, negra y granulada, que se imprime de una pasada de izquierda a derecha */
function camCuecAV(t, t0, x, y, z) { const a = t - t0; if (a < 0 || a > 1.6 || z - CAM.z < 15 || typeof pxText !== 'function') return; const p = toPx(PJ(x, -y, z)), px = Math.max(3, Math.round(H / 70)), s = 'Cuec.', w = s.length * 6 * px, pasa = clamp(a / .22);
  ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = clamp((1.6 - a) / .3); ctx.beginPath(); ctx.rect(p[0] - w / 2 - px, p[1] - 8 * px, (w + 2 * px) * pasa, 12 * px); ctx.clip();
  pxText(ctx, s, Math.round(p[0] - w / 2), Math.round(p[1] - 6 * px), px, '#141418');
  ctx.fillStyle = 'rgba(236,236,232,.5)'; for (let i = 0; i < 60; i++) ctx.fillRect(p[0] - w / 2 + hsh(i, 1) * w, p[1] - 6 * px + hsh(i, 2) * 6 * px, Math.max(1, px * .4), Math.max(1, px * .4));
  if (pasa < 1) { ctx.fillStyle = 'rgba(230,240,255,.8)'; ctx.fillRect(p[0] - w / 2 - px + (w + 2 * px) * pasa - px, p[1] - 8 * px, px, 12 * px); }
  ctx.restore(); T0(); }
