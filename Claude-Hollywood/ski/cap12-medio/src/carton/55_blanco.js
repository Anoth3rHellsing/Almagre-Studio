/* =====================================================================
   CARTÓN · SKBCO · EN BLANCO (la escena central). Sin mapa, sin nubes: papel. SKI corre casi borrado, se le doblan las piernas y el brazo no pesa.
   Luego, un plic: un confeti con un cucurucho; la cola que da la vuelta a la página; las veintiuna gotas (vuelvenSK), cada una de alguien y cada una a su sitio; Don Secante.
   Todo es función de t. BCO_S es donde se sienta SKI; lo demás se mide desde ahí.
   La gente: bcoGrupo (los cuatro que viajan con él) · bcoAnillo (la cola alrededor de la página) · bcoCorro (los que echan) · bcoVuelta (los que ya han echado y se quedan mirándolo) · bcoGotas (la tinta que corre y se bebe el papel)
   ===================================================================== */
const BCO_T = SKBCO, BCO_S = [0, 170], bcoEntre = (a, z, n) => Array.from({ length: n }, (_, i) => a + (z - a) * i / (n - 1));
/* ---------- los instantes ----------
   los bocadillos asoman .12 s antes de su marca: los planos que empiezan hablando se cortan BCO_K antes, y lo que cambia de sitio con el corte, también */
const BCO_K = .14, BCO_QP = BCO_T.quepasa - BCO_K, BCO_QE = BCO_T.queporella - BCO_K, BCO_PQ = BCO_T.porque - BCO_K;
const BCO_CARRERA = [[BCO_T.corre - .02, -520, 190], [BCO_T.corre + .8, -230, 250], [BCO_T.c26 - .55, 80, 430], [BCO_T.c26 - .1, 210, 560]], BCO_VIENE = [[BCO_T.c26 - BCO_K, 160, 740], [BCO_T.c26 + 1.0, 190, 560], [BCO_T.c26 + 2.1, 90, 360], [BCO_T.dobla, BCO_S[0], BCO_S[1]]];
const BCO_PASITO = [BCO_T.plic + .35, ...bcoEntre(BCO_T.cucurucho + .1, BCO_T.caidoesto - .15, 10)], BCO_AVANZA = bcoEntre(BCO_T.cola + .7, BCO_T.queporella - .5, 5), BCO_CHOF = [.35, .95, 1.55, 2.15].map(s => BCO_T.secante + s);
TMK.bco = { plic: BCO_T.plic + .35, cucurucho: BCO_PASITO.slice(1), cola: BCO_AVANZA, chof: BCO_CHOF, mano: BCO_T.aprieta + .45, tinta: BCO_T.aprieta + 1.7 };
{ /* los pasos de SKI, por la distancia: una zancada cada 68 cm */ const L = []; let r0 = 0; for (let t = BCO_T.corre; t < BCO_T.dobla; t += .01) { const P = t < BCO_T.c26 - BCO_K ? BCO_CARRERA : BCO_VIENE, r = Math.floor(ruta(t, P).rec / 68); if (r !== r0) { if (!L.length || t - L[L.length - 1] > .12) L.push(t); r0 = r; } } TMK.bco.pasos = L; }

/* ---------- LA TINTA: cuadriláteros sueltos en una sola malla ---------- */
const BCO_NEGRO = [40, 27, 62], BCO_BRILLO = [150, 128, 206], bcoMalla = unaVez(() => pueMalla(liso([255, 255, 255], { rug: .8, doble: true, sombra: false }), 760)), BCO_UV = [[0, 0], [1, 0], [1, 1], [0, 1]];
/* un disco (12 lados) tumbado en el papel o de cara a la cámara */
function bcoDisco(L, c, r, o = {}) { const n = 12, col = o.col || BCO_NEGRO, rx = r * (o.ax || 1), rz = r * (o.az || 1), P = i => { const a = i / n * TAU, k = 1 + (o.rota ? (hsh(i, o.rota) - .5) * .34 : 0), u = Math.cos(a) * rx * k, v = Math.sin(a) * rz * k; return o.pie ? [c[0] + u, c[1] + v, c[2]] : [c[0] + u, c[1], c[2] + v]; }; for (let i = 0; i < n; i += 2) L.push([[c, P(i), P(i + 1), P(i + 2)], o.pie ? [0, .5, -.85] : [0, 1, 0], BCO_UV, col]); }
/* un hilo por los puntos Q (cm del mundo), de s0 a s1 cm, con el grueso g(u) */
function bcoHilo(L, Q, s0, s1, g) {
  const S = [0]; for (let i = 1; i < Q.length; i++) S.push(S[i - 1] + v3.largo(v3.menos(Q[i], Q[i - 1]))); const T_ = S[S.length - 1], ojo = CAMU ? CAMU.ojo : [0, 200, -400], pt = s => { s = clamp(s, 0, T_); let i = 1; while (i < S.length - 1 && S[i] < s) i++; return v3.mez(Q[i - 1], Q[i], (s - S[i - 1]) / Math.max(.01, S[i] - S[i - 1])); }; if (s1 - s0 < .5) return pt(s1);
  const n = clamp(Math.ceil((s1 - s0) / 7), 2, 18), P = []; for (let i = 0; i <= n; i++) { const s = lerp(s0, s1, i / n), a = pt(s - 1.5), b = pt(s + 1.5), c = pt(s), d = v3.uni(v3.menos(b, a)), w = v3.uni(v3.cruz(d, v3.menos(ojo, c))), k = g(i / n, s / T_) / 2; P.push([v3.mas(c, w, k), v3.mas(c, w, -k)]); }
  for (let i = 0; i < n; i++) L.push([[P[i][0], P[i + 1][0], P[i + 1][1], P[i][1]], [0, .8, -.6], BCO_UV, BCO_NEGRO]); return pt(s1);
}
/* de la boca del cucurucho a su sitio. A: de dónde cae · B: dónde da en el papel · Z: la parte de SKI. Da en el papel (o en la capucha) justo en g.t */
const BCO_CAE = .36, BCO_CORRE = .62;
function bcoGota(L, t, g, A, B, Z, arriba) {
  const s = t - g.t, sb = s - (g.queda || 0), recta = g.recta || 0; if (s < -BCO_CAE || sb > 2.2) return;   // sb: el reloj de lo que se bebe el papel
  if (s < 0) { const u = 1 + s / BCO_CAE, c = v3.mez(A, B, u); c[1] = lerp(A[1], B[1] + 2, u * u) + (arriba ? 0 : 10 * Math.sin(PI * u)); bcoDisco(L, c, 4.4, { pie: true, az: 1.15 }); L.push([[[c[0] - 3, c[1] + 2.6, c[2] - .1], [c[0], c[1] + 11, c[2] - .1], [c[0], c[1] + 11, c[2] - .1], [c[0] + 3, c[1] + 2.6, c[2] - .1]], [0, .5, -.85], BCO_UV, BCO_NEGRO]); bcoDisco(L, [c[0] - 1.4, c[1] + 1.2, c[2] - .4], 1.1, { pie: true, col: BCO_BRILLO }); return; }
  /* la corona y la mancha, que el papel se bebe */
  if (s < .26) for (let i = 0; i < 7; i++) { const a = i / 7 * TAU + g.i, v = s / .26, r = 5 + v * 13, y = 15 * v * (1 - v) * 2.4; bcoDisco(L, [B[0] + Math.cos(a) * r, B[1] + 1 + y, B[2] + Math.sin(a) * r * .7], 1.9 * (1 - v * .6), { pie: true }); }
  if (arriba) { const k = clamp(1 - s / .5); if (k > .02) bcoDisco(L, [B[0], B[1] + 1, B[2]], 5 * k, { pie: true, ax: 1.7, az: .5 }); return; }
  const m = s < .12 ? s / .12 : 1 - sm(clamp((sb - .5) / 1.3)); if (m > .02) bcoDisco(L, [B[0], .5 + g.i * .012, B[2]], (9.5 + recta * 2.5) * m, { rota: g.i + 1, az: .8 });
  /* el hilo: corre haciendo una curva, se afina y sube */
  const C = recta ? [lerp(BCO_S[0], B[0], .05), .8, BCO_S[1] - 12] : [lerp(Z[0], B[0], .16), .8, Math.min(Z[2] - 4, BCO_S[1] - 14)], d = [C[0] - B[0], C[2] - B[2]], l = Math.hypot(...d) || 1, q = (hsh(g.i, 3) < .5 ? -1 : 1) * Math.min(16, l * .16) * (1 - recta * .62), Q = [[B[0], .8, B[2]]]; for (let i = 1; i <= 7; i++) { const u = i / 7, w = Math.sin(u * PI * 1.6) * q * (1 - u * .4); Q.push([B[0] + d[0] * u - d[1] / l * w * (i < 7 ? 1 : 0), .8, B[2] + d[1] * u + d[0] / l * w * (i < 7 ? 1 : 0)]); } if (!recta) Q.push([lerp(C[0], Z[0], .6), Math.max(1, Z[1] * .55), C[2] + .5], [Z[0], Math.max(1.6, Z[1]), Z[2] - 5]);
  let T_ = 0; for (let i = 1; i < Q.length; i++) T_ += v3.largo(v3.menos(Q[i], Q[i - 1])); const h = T_ * sm(clamp((s - .02) / BCO_CORRE) * .5) * 2, h1 = Math.min(T_, h), h0 = T_ * Math.pow(clamp((sb - .4) / 1.25), 1.4); if (h0 < T_ - .6) { const p = bcoHilo(L, Q, h0, h1, (u, v) => lerp(1.4, 5.4, Math.pow(u, .7)) * lerp(1.1, .75, v) * (1 + recta * .8) * (h1 >= T_ ? clamp((T_ - h0) / 22 + .15) : 1)); if (h1 < T_ - 1) { const enS = h1 < T_ - 30; bcoDisco(L, [p[0], p[1] + .3, p[2] - .3], 4.2, enS ? { ax: 1.25 } : { pie: true }); bcoDisco(L, [p[0] - 1.2, p[1] + .8, p[2] - .8], 1, { col: BCO_BRILLO, pie: !enS }); } }
}
/* la del dragón, que no cabe en un cucurucho: una gota gorda con su brillo */
const bcoGotaQ = unaVez(() => { const P = new Px(13, 17), R = rampa(BCO_NEGRO, 5, .8); P.bola(6.5, 10, 5.6, 5.4, R, {}); for (let y = 1; y < 6; y++) P.rect(6 - (y >> 1), y, 1 + (y >> 1) * 2, 1, R[2]); P.rect(4, 7, 2, 2, [196, 176, 246]); P.pon(8, 13, [104, 82, 164]); return P.acaba(1.7, [6, 9]); });
const bcoGarra = (D, t, p, e = 1) => D.matriz(lamina(bcoGotaQ(), { grosor: .8 }), m4.pon({ en: [p[0] + 4, p[1] + 6 + Math.sin(t * 5) * .8, p[2] - 8], esc: e, alabeo: Math.sin(t * 3.1) * 5 }), 'gotaDragon');
/* pisada negra de Don Secante: se la bebe la página */
function bcoPisada(L, x, z, s, k) { if (s < 0 || s > 2.6) return; const m = (s < .08 ? s / .08 : 1) * (1 - sm(clamp((s - .7) / 1.9))); bcoDisco(L, [x, .5, z], 17 * m, { rota: k + 40, az: .62 }); if (s < .3) for (let i = 0; i < 6; i++) { const a = PI + i / 5 * PI, v = s / .3, r = 12 + v * 26; bcoDisco(L, [x + Math.cos(a) * r, 2 + 30 * v * (1 - v) * 1.5, z + Math.sin(a) * r * .5 - 4], 2.4 * (1 - v * .6), { pie: true }); } }

/* ---------- LOS CUATRO ---------- */
const bcoRuta = (t, P, o) => ruta(t, P, { giro: -90, ...o });
function bcoGrupo(t, D, o = {}) {
  const B = BCO_T, ay = t >= B.noherida && t < B.brazo, tras = t >= B.brazo;
  /* Brusca: frena, lo huele, y se aparta */
  if (o.brusca !== false) { if (t < BCO_QP) { const r = bcoRuta(t, [[B.c26 + .5, -260, 730], [B.dobla + .7, -240, 300]]); D.viaBrusca({ ...r, pos: r.anda ? 'anda' : 'mira' }); } else if (!tras) { const r = bcoRuta(t, [[B.noherida - .5, -300, 262], [B.noherida + 1.1, -128, 196]]); D.viaBrusca({ ...r, pos: r.anda ? 'anda' : 'huele' }); } else D.viaBrusca({ en: o.brusca || [-262, 330], pos: t < B.echan ? 'quieta' : t < B.porque ? 'mira' : 'quieta', id: 'brusca' }); }
  if (o.pliego !== false) { const r = bcoRuta(t, [[B.c26 + .9, -420, 725], [B.dobla + 1.3, -372, 330]]); D.viaPliego({ en: r.en, anda: r.anda, rec: r.rec, giro: r.anda ? -30 : -36, ojos: t < B.quepasa ? 'neutro' : t < B.cola ? 'triste' : t < B.c49 ? 'arriba' : t < B.porque ? 'feliz' : 'neutro', id: 'pliego', ...(o.pliego ? { en: o.pliego } : {}) }); }
  if (o.pelusa !== false) { const r = bcoRuta(t, [[B.c26 + .7, -120, 728], [B.dobla + 1, -205, 236]]); D.viaPelusa({ en: o.pelusa || r.en, pos: r.anda ? 'anda' : 'quieta', rec: r.rec, tam: .85, mira: 1 }); }
  if (o.doblez !== false) {
    if (t < BCO_QP) { const r = bcoRuta(t, [[B.c26 + .6, 10, 735], [B.c26 + 1.7, -60, 520], [B.dobla + 1.1, -150, 262]]); D.doblez({ ...r, postura: r.anda ? 'reposo' : 'asombro' }); }
    else if (t < B.brazo) D.doblez({ en: [t < B.noherida - BCO_K ? -250 : -196, 128], giro: -90, guion: [[B.quepasa, 'asombro'], [B.noherida + .5, 'mira', .5], [B.noherida + 2.9, 'miraAla', .7], [B.noherida + 4.1, 'disimula', .35]] });
    else if (t < B.secante) D.doblez({ en: o.doblez || [-205, 250], giro: -90, guion: [[B.brazo, 'mira'], [B.plic + .5, 'alza', .4], [B.cola + 2, 'reposo', .6], [B.essuya, 'mira', .5], [B.grimrcalla, 'alza', .5]] });
    else if (t < BCO_PQ) D.doblez({ en: o.doblez || [-215, 262], giro: -90, guion: [[B.secante, 'asombro'], [B.estono, 'mira', .5], [B.dedos + 1.2, 'aletea', .2], [B.dedos + 1.5, 'alza', .25], [B.dedos + 2.4, 'reposo', .5], [B.c49 + 3.6, 'aletea', .2], [B.c49 + 3.9, 'alza', .3], [B.c49 + 5, 'reposo', .6]] });
    else D.doblez({ en: [-150, 150], giro: -90, guion: [[B.porque - 1, 'mira'], [B.callan - .5, 'reposo', .5], [B.END - 1.05, 'cuello', .5]] });
  }
}

/* ---------- SKI ---------- */
function bcoSki(t, D, o = {}) { const B = BCO_T, R = t >= B.c49 && t < B.porque ? Math.max(...[0, 1.6, 3.4].map(k => viaRunas(t, B.c49 + k, B.c49 + k + .7))) : 0, r = Math.max(viaRunas(t, B.noherida, B.noheridaE - .4), viaRunas(t, B.eseter, B.eseterE - .3), R, .5 * viaRunas(t, B.porque, B.porqueE - .4), .6 * viaRunas(t, B.grimrcalla + .15, B.grimrcalla + .2)), c = {}; if (r > 0 && !o.cerca) { c.cara = { ...viaPoseBco(t).cara, runas: r }; } return D.viaBlanco({ en: BCO_S, ...c, ...o }); }

/* ---------- LA COLA, QUE DA LA VUELTA A LA PÁGINA ---------- */
const BCO_CAMINO = [[74, 164], [250, 118], [430, 112], [545, 170], [606, 290], [598, 440], [520, 575], [380, 640], [150, 668], [-150, 668], [-380, 640], [-520, 575], [-598, 440], [-606, 290], [-545, 150], [-440, 40], [-290, -26], [-120, -54], [60, -56]];
const BCO_SA = unaVez(() => { const S = [0]; for (let i = 1; i < BCO_CAMINO.length; i++) S.push(S[i - 1] + Math.hypot(BCO_CAMINO[i][0] - BCO_CAMINO[i - 1][0], .5 * (BCO_CAMINO[i][1] - BCO_CAMINO[i - 1][1]))); return S; });
function bcoSitio(d) { const S = BCO_SA(), P = BCO_CAMINO; let i = 1; while (i < S.length - 1 && S[i] < d) i++; const u = (d - S[i - 1]) / (S[i] - S[i - 1]), a = P[i - 1], b = P[i], dx = a[0] - b[0]; return { en: [lerp(a[0], b[0], u), lerp(a[1], b[1], u)], giro: Math.abs(dx) < 40 ? (a[0] > 0 ? 90 : -90) : dx < 0 ? 90 : -90, fuera: d > S[S.length - 1] }; }
/* quién va: d en cm de camino. Los tres grandes piden sitio */
const BCO_FILA = unaVez(() => { const F = vecFila(24, ['confeti', 'vecina', 'confeti']), H = { 13: ['caballero', 150], 17: ['dragon', 470], 21: ['barco', 330] }, L = []; let mas = 0; F.forEach((f, k) => { if (H[k]) { const [id, w] = H[k]; L.push({ id, d: f.d * 1.14 + mas + w / 2 - 20 }); mas += w; } L.push({ ...f, k, d: f.d * 1.14 + mas }); }); return L; });
/* cuánto ha avanzado el que está a d cm: cinco tirones, y cada tirón recorre la fila entera como una ola */
const BCO_TIRON = 34, bcoAvance = (t, d) => { let a = 0, an = false; for (const q of BCO_AVANZA) { const u = clamp((t - q - d * .00034) / .34); a += sm(u); if (u > 0 && u < 1) an = true; } return { falta: (BCO_AVANZA.length - a) * BCO_TIRON, anda: an }; };
function bcoAnillo(t, D, o = {}) {
  const n = o.n ?? 99; for (const f of BCO_FILA()) {
    const v = f.k === 0 ? { falta: 0, anda: false } : bcoAvance(t, f.d), s = bcoSitio(f.d + v.falta); if (s.fuera || (f.k ?? 50) >= n) continue; const c = { en: s.en, giro: s.giro };
    if (f.id === 'dragon') { const dr = casDragon(D, t, { en: [s.en[0], 0, s.en[1] + 46], mira: 1, pose: 'lleva', esc: .72, anda: v.anda, rec: -v.falta }); bcoGarra(D, t, dr.punto('garra'), 1.25); continue; }
    if (f.id === 'caballero') { casCaballero(D, t, { en: [s.en[0], 0, s.en[1]], mira: 1, pose: 'lleva', anda: v.anda, rec: -v.falta }); continue; }
    if (f.id === 'barco') { const b = marBarco(D, { u: 0, en: [s.en[0], Math.sin(clamp(v.falta / BCO_TIRON % 1) * PI) * 5, s.en[1] + 20], esc: .62, lengua: false, quieto: true, abre: 1, t }); D.vecConfeti({ id: 'grumete', en: b.cubierta, col: 1, postura: 'lleva', giro: -90, vuela: true, fase: 5 }); continue; }
    const z = (hsh(f.k, 8) - .5) * 9, r = { id: 'cola' + f.k, en: [c.en[0], c.en[1] + z], giro: c.giro, postura: 'lleva', fase: f.k * 3, tono: f.tono, col: f.col, grosor: .8, anda: v.anda, rec: 900 - v.falta + f.k * 9 };
    if (f.k === 0) bcoPrimero(t, D, r); else if (f.id === 'confeti') D.vecConfeti({ ...r, quien: r.id }); else D.vecino(f.id, { ...r, quien: r.id, postura: f.k < 4 && o.asienten && t > o.asienten + f.k * .22 && t < o.asienten + 1.6 + f.k * .22 ? 'asiente' : 'lleva' });
  }
}
/* dos que llegan corriendo a ponerse los últimos */
function bcoTarde(t, D) { const a = BCO_T.cola; [['nina', 3, 0], ['confeti', 0, .5]].forEach(([id, tono, q], k) => { const F = BCO_FILA(), e = bcoSitio(F[F.length - 1].d + 66 + k * 50 + bcoAvance(t, 2400).falta).en, r = ruta(t, [[a + 2.1 + q, -740, -62], [a + 4.2 + q, e[0], e[1]]], { giro: 90 }), o = { id: 'tarde' + k, quien: 'tarde' + k, ...r, tono, col: 3, postura: 'lleva', grosor: .8, y: 0 }; id === 'confeti' ? D.vecConfeti(o) : D.vecino(id, o); }); }
/* el primer confeti: el que habla. Turquesa, como en el inserto */
const BCO_1 = [70, 160], BCO_PASO = [64, 92];   // BCO_PASO: para decirlo da un paso al frente; luego vuelve a su sitio
function bcoPrimero(t, D, o = {}) { const B = BCO_T, ha = hablandoC('confeti', t); const r = t >= B.aEl - BCO_K && t < B.echan ? ruta(t, [[B.grimrcalla + .1, BCO_PASO[0], BCO_PASO[1]], [B.grimrcalla + 1.1, BCO_1[0], BCO_1[1]]], { giro: 90 }) : { en: BCO_1 }, f = r.anda ? (r.rec / 21) % 1 : 0; return D.vecConfeti({ ...o, en: r.anda ? [r.en[0], Math.sin(f * PI) * 3, r.en[1]] : r.en, fino: t >= BCO_QE, id: 'confeti0', quien: 'confeti', col: 2, giro: 90, anda: false, postura: 'lleva', alabeo: ha ? Math.sin(t * 11) * 2.4 : 0, grosor: .8 }); }
/* la tía Factura no hace cola: se lee la lista por si le toca cobrar algo, y no le toca */
function bcoTia(t, D, o = {}) { return D.vecTia({ en: [62, 276], giro: 90, postura: 'lista', ...o }); }

/* ---------- LOS QUE ECHAN: cada gota de vuelvenSK() tiene su dueño ----------
   a: ángulo alrededor de SKI (0 a la derecha del cuadro, 90 detrás, 180 a la izquierda) · r: cm · sube por el mismo lado en que lo tiene él */
const BCO_ECHAN = [
  { id: 'confeti', a: -16, r: 76, col: 2, primero: true }, { id: 'confeti', a: 12, r: 92, col: 0 }, { id: 'nina', a: 4, r: 146 }, { id: 'confeti', a: 34, r: 96, col: 1 }, { id: 'panadero', a: 24, r: 176 },
  { id: 'confeti', a: 194, r: 78, col: 3 }, { id: 'nino', a: 181, r: 142 }, { id: 'confeti', a: 170, r: 92, col: 5 }, { id: 'cartero', a: 162, r: 182 },
  { id: 'sombrilla', a: 43, r: 152 }, { id: 'confeti', a: 55, r: 100, col: 4 }, { id: 'viejo', a: 50, r: 212 }, { id: 'florista', a: -12, r: 208 },
  { id: 'caballero', a: 54, r: 270 }, { id: 'grumete', a: 128, r: 290 }, { id: 'alcalde', a: 118, r: 172 },
  { id: 'dragon', a: 92, r: 300 }, { id: 'confeti', a: 84, r: 84, col: 1 },
  { id: 'confeti', a: 150, r: 96, col: 2 }, { id: 'vieja', a: 146, r: 156 }, { id: 'vecina', a: 203, r: 126 } ];
/* LA ESTRELLA (el plano cenital): los mismos, puestos en rueda, [ángulo, radio]. Catorce puntas a ángulos iguales: las siete primeras ya han caído; las siete que caen durante el plano van cada una en medio de dos, saltando de lado a lado.
   Lo que han echado hasta entonces no se lo bebe el papel hasta que acaba el plano. Los siete últimos, que aún no han echado, esperan por fuera */
const BCO_RUEDA = [[347, 146], [38, 150], [292, 224], [196, 142], [241, 252], [141, 150], [90, 214], [268, 158], [164, 226], [64, 240], [221, 138], [13, 230], [325, 244], [116, 262], [124, 460], [33, 340], [84, 420], [77, 150], [25, 192], [150, 340], [182, 330]];
const BCO_RUEDA_A = BCO_T.echan + 2.5, BCO_RUEDA_Z = BCO_T.echan + 5, BCO_TUMBA = 32;
const BCO_ZONA = { piI: ['pieI', 'rodillaI', 'pieI', 'rodillaI', 'rodillaI'], piD: ['rodillaD', 'pieD', 'rodillaD', 'pieD'], brI: ['manoI', 'codoI', 'manoI', 'codoI'], tro: ['pecho', 'pecho', 'pecho'], cab: ['cabeza', 'cabeza'], brD: ['manoD', 'codoD', 'codoD'] };
const bcoPolar = (a, r, kz = .82) => [BCO_S[0] + Math.cos(a * RAD) * r, BCO_S[1] + Math.sin(a * RAD) * r * kz], bcoGotasL = unaVez(() => { const c = {}; return vuelvenSK().map(g => { const n = c[g.parte] = (c[g.parte] ?? -1) + 1; return { ...g, zona: BCO_ZONA[g.parte][n % BCO_ZONA[g.parte].length], queda: g.t < BCO_RUEDA_Z ? Math.max(0, BCO_RUEDA_Z + g.i * .03 - g.t - .4) : 0 }; }); });
/* al volcar: coge aire, se inclina sobre él y vuelve */
const bcoVuelca = s => s < -.62 || s > .75 ? 0 : s < -.34 ? -.3 * sm((s + .62) / .28) : s < -.05 ? lerp(-.3, 1, sm((s + .34) / .29)) : 1 - muelle((s + .05) * 1.3);
function bcoCorro(t, D, S, o = {}) {
  const B = BCO_T, G = bcoGotasL(), L = [], abre = o.abre || 0, fiesta = o.fiesta || 0, rueda = t >= BCO_RUEDA_A && t < BCO_RUEDA_Z;
  BCO_ECHAN.forEach((q0, i) => {
    const q = rueda ? { ...q0, a: BCO_RUEDA[i][0], r: BCO_RUEDA[i][1] } : q0, g = rueda ? { ...G[i], recta: 1 } : G[i], s = t - g.t, k = bcoVuelca(s), va = s > -BCO_CAE, izq = q.a > 95 && q.a < 270, delante = rueda && q.a > 200; let [x, z] = bcoPolar(q.a, q.r, rueda ? .76 : .82); if (abre && q.a > 155) { x -= 120 * abre * (q.a > 175 ? 1 : .5); z += (q.a > 175 ? 150 : 40) * abre; } const dir = izq ? 1 : -1, en = [x + dir * k * 9, z - (q.a > 40 && q.a < 140 ? k * 9 : 0)], base = { id: 'corro' + i, en, giro: izq ? -90 : 90, alabeo: -dir * k * 15, fase: i * 5, grosor: .8, ...(rueda ? { inclina: (izq ? 1 : -1) * BCO_TUMBA } : {}) }, sal = fiesta ? Math.max(0, Math.sin(t * 7.2 + i * 1.7)) * fiesta : 0; let A = null, arriba = false;
    if (q.id === 'dragon') { const r = casDragon(D, t, { en: [x + 66, 0, z], mira: -1, pose: va ? 'aliviado' : 'lleva', esc: .7, aplaude: fiesta > 0, inclina: rueda ? BCO_TUMBA : 0 }); A = r.punto('garra'); arriba = true; if (!va) bcoGarra(D, t, A, 1.2); }
    else if (q.id === 'caballero') { const r = casCaballero(D, t, { en: [x + 14, 0, z], mira: -1, pose: 'lleva', lleva: va ? clamp(1 - (s + BCO_CAE) / .5) : 1, alabeo: k * 9, aplaude: fiesta > 0, inclina: rueda ? -BCO_TUMBA : 0 }); A = r.punto('casco') || r.punto('mano') || [x - 30, 90, z - 6]; }
    else if (q.id === 'grumete') { const b = marBarco(D, { u: 0, en: [x - 20, 0, z + 20], esc: .62, lengua: false, quieto: true, abre: rueda ? .8 : 1, t }); const r = D.vecConfeti({ ...base, id: 'grumete', quien: 'grumete', en: [b.cubierta[0] + k * 8, b.cubierta[1], b.cubierta[2]], col: 1, vuela: true, postura: va ? fiesta ? 'aplaude' : 'vacio' : 'lleva' }); A = r.punto('cono') || r.punto('mano'); }
    else if (q.id === 'confeti') { const ha = q.primero && hablandoC('confeti', t), e = [...en]; const r = D.vecConfeti({ ...base, en: sal ? [e[0], sal * 10, e[1]] : e, quien: q.primero ? 'confeti' : base.id, id: q.primero ? 'confeti0' : base.id, col: q.col, postura: !va ? 'lleva' : delante && s > .8 ? 'espalda' : fiesta && i % 3 ? 'aplaude' : o.mira ? 'mira' : 'vacio' }); A = r.punto('mano'); if (r.q.p.cono) A = r.punto('cono'); else A = [e[0], 44, e[1]]; if (i === 17) arriba = true; }
    else { const r = D.vecino(q.id, { ...base, quien: base.id, en: sal > .5 && i % 2 ? [en[0], sal * 4, en[1]] : en, postura: !va ? 'lleva' : delante && s > .8 ? 'espalda' : fiesta ? (i % 3 === 1 ? 'asiente' : 'aplaude') : o.mira && i % 2 ? 'mira' : 'vacio' }); A = r.punto(r.q.p.cono ? 'cono' : 'mano'); }
    if (S && s > -BCO_CAE && s < 2.2 + g.queda) { const [cx, cz] = BCO_S, dx = cx - en[0], dz = cz - 12 - en[1], l = Math.hypot(dx, dz), Z = S.punto(g.zona), a = [A[0] + dir * 8, A[1] + 6, A[2] - 3], P = rueda ? bcoPolar(q.a, q.r - 30, .76) : q.id === 'grumete' ? [-96, 262] : q.id === 'caballero' ? [84, 214] : [en[0] + dx / l * 26, en[1] + dz / l * 26 - 4]; bcoGota(L, t, g, a, arriba ? [Z[0], Z[1] + 24, Z[2] - 4] : [P[0], .8, P[1]], Z, arriba); }
  });
  return L;
}
const bcoPinta = (D, L) => { if (L.length) D.pon(bcoMalla().pon(L), {}); };

/* ---------- DON SECANTE ---------- */
const BCO_SEC = [-104, 196], bcoSecRuta = t => ruta(t, [[BCO_T.secante - .1, -400, 214], [BCO_T.secante + 2.45, BCO_SEC[0], BCO_SEC[1]]], { giro: -90 });
const bcoSecTinta = t => 1 - en01(t, BCO_T.aprieta + .7, BCO_T.aprieta + 2.1);
function bcoSecante(t, D, L, o = {}) { const B = BCO_T, r = bcoSecRuta(t), c = BCO_CHOF.reduce((a, q) => Math.max(a, t >= q ? Math.exp(-7 * (t - q)) * Math.cos(16 * (t - q)) : 0), 0); if (L) BCO_CHOF.forEach((q, k) => { const e = bcoSecRuta(q).en; bcoPisada(L, e[0] + 8, e[1] - 6, t - q, k); });
  return D.vecSecante({ ...r, tinta: bcoSecTinta(t), postura: t < B.aprieta - .5 ? 'reposo' : t < B.aprieta + 2.3 ? 'aprieta' : t < B.c49 ? 'mira' : 'reposo', i: t < B.aprieta ? 0 : 2, esc: [1 + .05 * c, 1 - .07 * c, 1], ...o }); }

/* ---------- LOS QUE YA HAN ECHADO: le hacen sitio, se vuelven y se quedan mirándolo con el cucurucho vacío. Nadie contesta ---------- */
const BCO_LEJOS = [['panadero', 452, 540], ['nina', 382, 500], ['viejo', 316, 590], ['confeti', 262, 556, 0], ['sombrilla', 206, 630], ['cartero', -196, 632], ['confeti', -136, 600, 4], ['nino', -262, 556], ['vieja', -330, 632], ['alcalde', -402, 600], ['florista', 520, 440], ['vecina', 122, 650], ['confeti', 72, 630, 1], ['confeti', 330, 470, 5], ['confeti', -312, 500, 3], ['confeti', -474, 520, 2]];
function bcoVuelta(t, D) {
  const s0 = BCO_T.porque; BCO_LEJOS.forEach(([id, x, z, col], k) => { const r = ruta(t, [[s0 - 1.3, x * .6, z - 175], [s0 + 1.25 + k * .37 % .6, x, z]], { mira: BCO_S, gira: .45 }), o = { id: 'lejos' + k, quien: 'lejos' + k, ...r, postura: r.anda || k % 3 ? 'vacio' : 'reposo', col, fase: k * 4, grosor: .8 }; id === 'confeti' ? D.vecConfeti(o) : D.vecino(id, o); });
  { const r = ruta(t, [[s0 - 1.9, -170, 330], [s0 + .9, 222, 352]], { mira: BCO_S, gira: .5 }); D.vecSecante({ ...r, tinta: 0, postura: 'mira' }); } casDragon(D, t, { en: [470, 0, 694], mira: -1, pose: 'aliviado', esc: .6 }); bcoTia(t, D, { en: [-510, 610], giro: -90, postura: 'reposo' });
}

/* =====================================================================  LOS ACTOS  ===================================================================== */
/* el vacío, con algo dentro: la pelusa lo cruza rodando como una planta del desierto, se para en medio, mira a un lado, mira al otro… y SKI le pasa por detrás y se la lleva de un soplo */
const BCO_PEL = { a: BCO_T.nada + .3, para: BCO_T.nada + 2.1, huye: BCO_T.corre + 1.5, x0: 470, x1: 46, z: 322, vuelta: 2 * PI * 15 };
const bcoPelusaX = t => { const P = BCO_PEL; if (t < P.huye) return lerp(P.x0, P.x1, 1 - Math.pow(1 - lin01(t, P.a, P.para), 1.7)); const s = t - P.huye; return P.x1 + 150 * s + 260 * s * s; };
const BCO_RUEDA_P = (() => { const L = []; let n = null; for (let t = BCO_PEL.a; t < BCO_PEL.para; t += .01) { const k = Math.floor((bcoPelusaX(t) - BCO_PEL.x1) / BCO_PEL.vuelta * 2); if (n !== null && k !== n && bcoPelusaX(t) < 400) L.push(+t.toFixed(2)); n = k; } return L; })(); TMK.bco.rueda = BCO_RUEDA_P; TMK.bco.sopla = BCO_PEL.huye;
actua(BCO_PEL.a, BCO_T.c26 - BCO_K, (t, D) => { const P = BCO_PEL, x = bcoPelusaX(t), d = (x - P.x1) / P.vuelta, va = t < P.para, fin = t >= P.huye, s = t - P.para, as = t > BCO_T.corre + .42;
  D.viaPelusa({ en: [x, P.z], y: va || fin ? Math.abs(Math.sin(d * 2 * PI)) * 7 : 0, rueda: va ? -360 * d % 360 : fin ? -360 * d : 0, sq: va || fin ? -.1 : s < .5 ? .8 * Math.exp(-7 * s) * Math.cos(s * 22) : as ? -.35 : undefined, ojos: as ? 's' : s > 0 && s < .16 ? 'c' : undefined, mira: va ? -1 : as ? -1 : s < .45 ? 0 : s < 1 ? 1 : -1, sopla: va ? 1 : fin ? -1 : undefined }); });
actua(BCO_T.A, BCO_T.dobla, (t, D) => { const B = BCO_T; if (t < B.corre - .02) return; const r = t < B.c26 - BCO_K ? ruta(t, BCO_CARRERA, { corre: true }) : ruta(t, BCO_VIENE, { corre: true, giro: 0 }); viaSki(t, D, 'corre', { ...r, anda: true, ...(t >= B.c26 - BCO_K ? { vista: 'frente', giro: 0, vuelta: undefined } : {}) }); });
actua(BCO_T.dobla, BCO_T.cucurucho, (t, D) => { const B = BCO_T, cerca = t >= B.brazo && t < B.silencio + 1.9; bcoSki(t, D, { cerca }); if (t < B.silencio + 1.9) bcoGrupo(t, D); });
actua(BCO_T.c26 + .4, BCO_T.dobla, (t, D) => bcoGrupo(t, D));
/* silencio: ellos, quietos y juntos; y un puntito que asoma */
actua(BCO_T.silencio + 1.9, BCO_T.cucurucho, (t, D) => { bcoGrupo(t, D, { doblez: [-330, 300], brusca: [-430, 430], pliego: [-520, 320], pelusa: [-280, 236] }); const s = t - (BCO_T.plic + .35); if (s > 0) D.vecConfeti({ id: 'confeti0', quien: 'confeti', col: 2, giro: 90, postura: 'lleva', ...ruta(t, [[BCO_T.plic + .3, 560, 400], [BCO_T.cucurucho + .2, 420, 400]], { giro: 90 }) }); });
actua(BCO_T.cucurucho, BCO_T.caidoesto - .14, (t, D) => { bcoSki(t, D, { cerca: true }); const r = ruta(t, [[BCO_T.cucurucho - .1, 262, 380], [BCO_T.caidoesto - .15, BCO_1[0], BCO_1[1]]], { giro: 90 }), f = (r.rec / 21) % 1; D.vecConfeti({ id: 'confeti0', quien: 'confeti', col: 2, fino: true, postura: 'lleva', ...r, en: [r.en[0], r.anda ? Math.sin(f * PI) * 3.4 : 0, r.en[1]], alabeo: r.anda ? Math.sin(r.rec / 21 * PI) * 6 : 0 }); });
actua(BCO_T.cola, BCO_T.echan, (t, D) => { const B = BCO_T; bcoSki(t, D); if (t < BCO_QE) bcoTarde(t, D); bcoAnillo(t, D, { n: t < BCO_QE ? 99 : 13, asienten: t < B.aEl ? B.essuya + .5 : B.aEl + .7 }); bcoTia(t, D, t >= B.grimrcalla ? { postura: 'mira' } : t > B.eseter + 1.4 && t < B.aEl ? { postura: 'mira' } : {}); bcoGrupo(t, D); });
actua(BCO_T.echan, BCO_PQ, (t, D) => { const B = BCO_T, dedos = t >= B.dedos - .3 && t < B.c49 - BCO_K, rueda = t >= BCO_RUEDA_A && t < BCO_RUEDA_Z, S = bcoSki(t, D, { cerca: dedos || t < B.echan + 2.5, ...(rueda ? { inclina: BCO_TUMBA - 6 } : {}) }), se = t >= B.secante - .1, fi = t >= B.c49 ? en01(t, B.c49, B.c49 + .5) * (1 - .6 * en01(t, B.c49 + 5, B.porque)) : 0, L = bcoCorro(t, D, S, { abre: se ? 1 : 0, fiesta: fi, mira: se && t < B.c49 }); if (se) bcoSecante(t, D, L); bcoPinta(D, L); if (!dedos && !rueda) { bcoTia(t, D, { en: [212, 280], postura: t < B.c49 ? 'lista' : 'aplaude' }); bcoGrupo(t, D, { doblez: [-250, 250], brusca: [-330, 340], pliego: [-430, 330], pelusa: t < B.secante ? [-300, 190] : [-150, 118] }); } });
actua(BCO_PQ, BCO_T.END, (t, D) => { bcoSki(t, D); bcoVuelta(t, D); bcoGrupo(t, D, { brusca: [-486, 404], pliego: [-334, 232], pelusa: [-250, 190] }); });
/* de qué lado sale cada bocadillo: arriba, si lo que importa está en el suelo; abajo, si está en una cara. Se dice con una voz puesta en el eje de la cámara */
const BCO_BOCA = [[BCO_T.c26, -1], [BCO_T.caidoesto, 0], [BCO_T.queporella, -1], [BCO_T.essuya, 1], [BCO_T.eseter, -1], [BCO_T.aEl, 1], [BCO_T.grimrcalla, -1], [BCO_T.caracter, 1], [BCO_T.estono, -1], [BCO_T.aprieta, 0], [BCO_T.c49, -1]];
actua(BCO_T.c26 - BCO_K, BCO_T.END, (t, D) => { let l = 0; for (const [a, v] of BCO_BOCA) if (t >= a - BCO_K) l = v; if (l && CAMU) { const c = CAMU, e = v3.mas(c.ojo, v3.uni(v3.menos(c.mira, c.ojo)), 100); D.insVoz([e[0], e[1] + l * 9, e[2]], 0); } });

/* =====================================================================  LAS TOMAS  ===================================================================== */
{ const B = BCO_T, S = ([x, y, z]) => [x + BCO_S[0], y, z + BCO_S[1]], cam = (o, m, fov, r) => ({ ojo: S(o), mira: S(m), fov, ...r });
  toma(B.A, 'libro', t => { const u = lin01(t, B.A, B.c26); return { ojo: [-70, 372, lerp(-330, -342, u)], mira: [-34, 44, 400], fov: 34 }; }, { nombre: 'nada', entra: 'corte' });
  toma(B.c26 - BCO_K, 'libro', cam([-16, 92, -350], [-16, 117, 0], 41), { nombre: 'viene corriendo' });
  toma(B.quepasa - BCO_K, 'libro', cam([-40, 104, -330], [4, 78, 0], 31), { nombre: 'las piernas' });
  toma(B.noherida - BCO_K, 'libro', t => travel(t, [[B.noherida, cam([-20, 96, -400], [-70, 84, 10], 32)], [B.noherida + 2.7, cam([-22, 95, -388], [-70, 84, 10], 32)]]), { nombre: 'no es una herida' });
  toma(B.noherida + 2.75, 'libro', { ojo: [-214, 98, -122], mira: [-206, 92, 128], fov: 34 }, { nombre: 'Doblez se mira el ala' });
  toma(B.brazo, 'libro', cam([-30, 66, -200], [1, 31, -12], 21), { nombre: 'EL BRAZO' });
  toma(B.silencio, 'libro', viaCamBco('mano', BCO_S), { nombre: 'blanco sobre blanco' });
  toma(B.silencio + 1.9, 'libro', { ojo: [24, 660, -330], mira: [24, 0, 238], fov: 37 }, { nombre: 'silencio' });
  toma(B.cucurucho, 'libro', cam([58, 17, -132], [74, 32, 20], 34), { nombre: 'un confeti' });
  insToma(B.caidoesto - .14, 'cucurucho', { hasta: B.cola });
  toma(B.cola, 'libro', t => { const u = en01(t, B.cola + .25, B.cola + 3.4), v = Math.pow(u, .8), b = Math.sin(PI * clamp(u / .56)); /* b: primero mira a la derecha, por la cola; SKI no entra en cuadro hasta que la cámara está lejos (su cara, de cerca, nunca) */ return { ojo: [lerp(36, 0, v) + 100 * b, lerp(46, 720, u), lerp(20, -800, v)], mira: [lerp(104, 0, u) + 135 * b, lerp(44, 0, u), lerp(190, 322, u)], fov: lerp(34, 35.5, u) }; }, { nombre: 'LA COLA' });
  toma(B.queporella - BCO_K, 'libro', cam([60, 86, -340], [34, 76, 0], 31), { nombre: '¿qué queréis por ella?' });
  toma(B.essuya - BCO_K, 'libro', { ojo: [58, 32, 46], mira: [72, 25, 160], fov: 24 }, { nombre: 'es suya' });
  toma(B.eseter - BCO_K, 'libro', cam([-24, 112, -370], [46, 92, 10], 32), { nombre: 'es éter' });
  toma(B.aEl - BCO_K, 'libro', { ojo: [44, 14, -54], mira: [44, 17, 92], fov: 24.5 }, { nombre: 'se le ha caído a él' });
  toma(B.grimrcalla, 'libro', cam([10, 128, -420], [24, 62, 30], 32), { nombre: 'Grímr no contesta' });
  toma(B.echan, 'libro', cam([26, 76, -196], [20, 15, -14], 28), { nombre: 'las primeras gotas' });
  toma(B.echan + 2.5, 'libro', t => { const u = lin01(t, B.echan + 2.5, B.echan + 5); return cam([lerp(-7, 7, u), 610, lerp(-232, -222, u)], [0, 0, 8], 31); }, { nombre: 'la estrella' });
  toma(B.echan + 5, 'libro', cam([-40, 98, -330], [-6, 84, 40], 34), { nombre: 'la última es de la vecina' });
  toma(B.secante, 'libro', cam([-96, 84, -330], [-118, 66, 10], 36), { nombre: 'Don Secante' });
  toma(B.caracter - BCO_K, 'libro', { ojo: [-150, 104, -30], mira: [BCO_SEC[0] - 42, 84, BCO_SEC[1]], fov: 34 }, { nombre: 'es mi carácter' });
  toma(B.estono - BCO_K, 'libro', cam([-10, 100, -340], [-50, 86, 6], 36), { nombre: 'pero esto no' });
  insToma(B.aprieta, 'secar', { hasta: B.dedos });
  toma(B.dedos - .15, 'libro', viaCamBco('dedos', BCO_S), { nombre: 'mueve los dedos' });
  toma(B.c49 - BCO_K, 'libro', cam([30, 150, -470], [0, 72, 40], 33), { nombre: 'cuarenta y nueve' });
  toma(B.c49 + 3.4, 'libro', { ojo: [96, 92, -190], mira: [120, 98, 250], fov: 35 }, { nombre: 'los demás' });
  toma(B.porque - BCO_K, 'libro', { ojo: [0, 190, -760], mira: [0, 138, 360], fov: 27.5 }, { nombre: '¿por qué lo devuelven?' });
}
const BCO_ESTRENO = (() => { const B = BCO_T; return [B.corre + .5, B.corre + 1.2, B.c26 + .4, B.dobla + .5, B.dobla + 1.2, B.quepasa + .5, B.noherida + .8, B.noherida + 3.4, B.brazo + .4, B.levanta + 1, B.levanta + 2.4, B.silencio + .5, B.plic + .7, B.cucurucho + 1, B.caidoesto + .6, B.cola + .8, B.cola + 3.5, B.queporella + .6, B.essuya + 1, B.eseter + 1, B.aEl + 1.2, B.echan + .5, B.echan + 1.4, B.echan + 2.55, B.echan + 3.8, B.echan + 4.9, B.echan + 6, B.secante + .8, B.secante + 2, B.caracter + 1.5, B.estono + 1, B.aprieta + .3, B.aprieta + 1.4, B.dedos + .3, B.c49 + 1, B.c49 + 4.6, B.porque + .5, B.porque + 2.4, B.END - .2]; })();
