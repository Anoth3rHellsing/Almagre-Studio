/* =====================================================================
   SKI · CAPÍTULO 12 «EL ANTERIOR» · EL PEREJIL Y LA BLANCA (D42) · scenePerejilSK (SKPER) · sceneBlancaSK (SKBLA) · blcTiemposSK()
   SKPER: después de tanto blanco, verde. Prisa, encantada; los dos toques en el aire; «Eyvind», con cuidado; y detrás, un horizonte que ya no está.
   SKBLA: un solo velo, SKI siempre oscuro contra claro. El viento entra por la DERECHA; el brazo izquierdo, que es el que se va, queda de ese lado.
     De frente, la cámara anda con él (viene hacia nosotros). De tres cuartos, la cámara está quieta y él cruza contra el viento, con el pie clavado.
   ===================================================================== */
const BLC_SK = { pl: {}, nada: () => {} };
const blcClSK = (v, a = 0, b = 1) => v < a ? a : v > b ? b : v, blcSuSK = u => { u = blcClSK(u); return u * u * (3 - 2 * u); }, blcTrSK = (t, a, b) => blcSuSK((t - a) / Math.max(1e-6, b - a));

/* =====================================================================
   1 · LOS PLANOS: [desde, nombre]
   ===================================================================== */
function blcPlanosSK(q) { if (BLC_SK.pl[q]) return BLC_SK.pl[q]; const P = SKPER, B = SKBLA; return BLC_SK.pl[q] = q === 'per' ? [
  [P.A, 'verde'], [P.orilla + 2.9, 'caracol'], [P.cesto - .2, 'llega'], [P.mucho - .25, 'tardado'], [P.mucho + 1.95, 'unpoco'], [P.unpocoE + .2, 'lasal'], [P.lasalE + .1, 'ya'], [P.enfadada - .2, 'enfadada'], [P.norecogido - .2, 'norecogido'], [P.antenas - .05, 'antenas'],
  [P.senoralto - .15, 'alli'], [P.asi - .3, 'asi'], [P.quieto - .2, 'quieto'], [P.nosabe - .1, 'bota'], [P.sellamaba - .25, 'sellamaba'], [P.eyvind - .2, 'eyvind'], [P.runas - .1, 'runas'], [P.horizonte - .1, 'horizonte']] : [
  [B.A, 'seQueda'], [B.carga + 2.3, 'sale'], [B.nota - .1, 'nota'], [B.llega, 'llega'], [B.llega + 2.6, 'encima'], [B.pica - .2, 'pica'], [B.gira - .1, 'gira'], [B.brazo - .2, 'brazo'], [B.todavia - .15, 'avisando'], [B.quele - .15, 'sopa'], [B.sigue - .15, 'sigue'],
  [B.manga, 'manga'], [B.manga + 3.1, 'negro'], [B.nove, 'nove'], [B.pordonde - .2, 'pordonde'], [B.nolose - .1, 'nolose'], [B.ojos - .1, 'ojos'], [B.piernas, 'pies'], [B.piernas + 2.7, 'piernas'], [B.sombra - .3, 'sombra'], [B.mano - .1, 'mano'], [B.toc - .75, 'toc'], [B.toc + 1.95, 'colgada'],
  [B.dentro, 'dentro'], [B.dentro + 2.7, 'cuchara'], [B.nosevuelve - .1, 'nosevuelve'], [B.rendija - .1, 'rendija'], [B.masrapido - .15, 'masrapido'], [B.enseguida - .15, 'enseguida'], [B.enseguidano - .15, 'enseguidano'], [B.bandeja - .2, 'bandeja'], [B.abierta - .1, 'abierta']]; }
function blcPlanoSK(t) { const q = t < SKBLA.A ? 'per' : 'bla', L = blcPlanosSK(q); let i = 0; while (i < L.length - 1 && t >= L[i + 1][0]) i++; const a = L[i][0], b = i < L.length - 1 ? L[i + 1][0] : (q === 'per' ? SKPER : SKBLA).END; return { n: L[i][1], q, i, a, b, e: t - a, u: (t - a) / (b - a) }; }
const blcNombrePlanoSK = t => blcPlanoSK(t).n;

/* =====================================================================
   2 · SKI, CARGADO
   ===================================================================== */
/* lo que lleva encima. En la Blanca, poca sal: con toda, las botas y la capucha se le hacen blancas y sobre blanco es un hueco. El brazo, en cuatro escalones (cada uno se hornea) */
function blcEstSK(t, o = {}) { const u = brazoSK(t), e = skiEstadoSK(t, { sal: t < SKBLA.A ? .375 : .125 }); if (u > 0) e.brazoIU = u < .3 ? .125 : u < .6 ? .5 : u < .9 ? .75 : 1; return { ...e, ...o }; }
/* cuánto lleva andado (cm) en la Blanca, seguido: 44 cm cada ,74 s; con las piernas solas, 60 cada ,9 */
function blcAndadoSK(t) { const B = SKBLA, a = B.carga + .6, b = B.nove + 1.6, c = B.piernas, d = B.mano + .4; return 59.5 * (blcClSK(t, a, b) - a) + 66.7 * (blcClSK(t, c, d) - c); }
/* con la niña a la espalda. q: { x, z, vista, anim, prisa (su anim), t0, u … } → { ski, prisa } */
function blcCargaSK(P, t, D, q) { const v = q.vista || 'frente', tapa = t > SKBLA.gira + 2 || q.tapada, { prisa, pr, vista, x, z, ...r } = q, R = ski12SK(P, t, x, z, { ...blcEstSK(t), ...D.opcSK(x, z), dir: 1, ...r, vista: v, ...(tapa ? { sinCapa: 1 } : {}) }); if (!R) return { ski: R };
  const N = calACuestasSK(P, t, R, { vista: v, anim: prisa || (tapa && v !== 'espalda' ? 'escondida' : 'aCuestas'), ...(v === 'frente' ? { lado: -1, dx: -10 } : {}), ...D.opcSK(x, z), ...(tapa ? { tapada: 1 } : {}), ...pr });
  /* la bota del otro, colgada del cinto por los cordones */ if (P !== BLC_SK.nada && v !== 'espalda' && R.cintura) { const c = R.cintura; utlBotaSK(P, c[0] + (v === 'frente' ? -13 : -20), c[1] - 27 + 1.5 * Math.sin(t * 8.5), c[2], { k: .72, sal: .3, sombra: false, rot: .12 * Math.sin(t * 8.5 + 1), zs: (q.zs ?? z) - .6 }); }
  return { ski: R, prisa: N }; }

/* =====================================================================
   3 · LAS TOMAS DE LA BLANCA. e: el encuadre (nombre de SLR_ENC_SK.fondo o su ficha) · s: la huella en la que empieza · v 'frente' (la cámara anda con él) | 'tres4' (él cruza; x: dónde está a mitad del plano) · k: cuánto velo · cl: claro · cu: radio limpio a su alrededor · hu: se ven las huellas
   ===================================================================== */
const BLC_TOMA_SK = {
  sale: { e: { ps: 1.6, hc: 190, pie: 300 }, s: 606, v: 'tres4', x: -30, anim: 'carga', k: .5, pal: 'o' },
  nota: { e: { ps: 3.2, hc: 150, pie: 450 }, s: 596, v: 'tres4', x: 30, anim: 'carga', k: .5, pal: 'o' },
  llega: { e: 'vueltaLejos', s: 588, v: 'frente', anim: 'carga', hu: 1, k: 1 },
  encima: { e: 'vuelta', s: 570, v: 'frente', anim: 'carga', hu: 1, tx: -190 },
  pica: { e: { ps: 3.2, hc: 150, pie: 470 }, s: 560, v: 'tres4', x: 10, anim: 'cargaQuieto', prisa: 'pica' },
  gira: { e: { ps: 3.2, hc: 150, pie: 450 }, s: 556, v: 'tres4', x: 34, anim: 'tapaPrisa' },
  brazo: { e: { ps: 2.67, hc: 160, pie: 430 }, s: 540, v: 'frente', anim: 'carga', hu: 1, tx: 150 },
  avisando: { e: { ps: 2.14, hc: 165, pie: 380 }, s: 520, v: 'tres4', x: 0, anim: 'carga', tx: 290 },
  sopa: { e: 'vueltaCerca', s: 500, v: 'frente', anim: 'carga' },
  sigue: { e: { ps: 2.67, hc: 160, pie: 430 }, s: 480, v: 'tres4', x: 0, anim: 'carga' },
  manga: { e: { ps: 8.53, hc: 90, pie: 284 }, s: 470, v: 'frente', anim: 'carga', dx: 18, cu: 90 },
  negro: { e: 'vueltaCerca', s: 460, v: 'frente', anim: 'carga' },
  nove: { e: { ps: 1.6, hc: 190, pie: 330 }, s: 430, v: 'tres4', x: 0, anim: 'ciego', tx: -330 },
  pordonde: { e: 'vuelta', s: 420, v: 'frente', anim: 'cargaQuieto', tx: 170 },
  nolose: { e: { ps: .8, hc: 260, pie: 190 }, s: 420, v: 'frente', anim: 'cargaQuieto', cl: .8 },
  ojos: { e: { ps: 2.67, hc: 160, pie: 430 }, s: 420, v: 'frente', anim: 'flojo' },
  pies: { e: { ps: 6.4, hc: 70, pie: 130 }, s: 420, v: 'frente', anim: 'solas' },
  piernas: { e: { ps: 1.6, hc: 200, pie: 300 }, s: 416, v: 'tres4', x: -30, anim: 'solas' },
  sombra: { e: { ps: 2.14, hc: 170, pie: 400 }, s: 400, v: 'frente', anim: 'solas', cl: .9, dx: -30, k: .55 },
  mano: { e: 'vueltaCerca', s: 396, v: 'frente', anim: 'llamaNada', k: .6, tx: 160 },
  colgada: { e: { ps: 1.6, hc: 200, pie: 290 }, s: 396, v: 'frente', anim: 'llamaNada', k: .7, tx: 60 },
  masrapido: { e: { ps: 2.67, hc: 160, pie: 430 }, s: 390, v: 'frente', anim: 'espera12', calido: 1 },
  enseguidano: { e: { ps: 2.14, hc: 165, pie: 390 }, s: 390, v: 'tres4', x: 0, anim: 'espera12', calido: 1 } };
/* de una toma y un segundo: la huella de la cámara y lo que hace SKI. Sirve igual para rodar y para hornear */
function blcHaceSK(t, n) { const T = BLC_TOMA_SK[n], B = SKBLA, L = blcPlanosSK('bla'), i = L.findIndex(l => l[1] === n), a = L[i][0], b = L[i + 1][0], fr = T.v === 'frente', quieto = /cargaQuieto|flojo|llamaNada|espera12|tapaPrisa/.test(T.anim), s = T.s - (fr && !quieto ? (blcAndadoSK(t) - blcAndadoSK(a)) / ZANCADA_SK : 0), x = fr || quieto ? T.x || 0 : T.x + (sk12AvanceSK(t).x - sk12AvanceSK((a + b) / 2).x);
  const q = { x, z: s * ZANCADA_SK, vista: T.v, anim: T.anim, prisa: T.prisa };
  if (n === 'gira') q.u = blcClSK((t - B.gira - .35) / 1.9) * .999; if (n === 'ojos') q.t0 = B.ojos + .5; if (n === 'sombra') Object.assign(q, { sombraPared: 60, sombraX: 74, sombraK: 1.3 }); if (n === 'mano') q.u = t < B.mano + .55 ? 0 : 1; if (n === 'colgada') q.despierta = 1.5;
  return { T, s, q }; }
function blcTomaSK(t, n) { const { T, s, q } = blcHaceSK(t, n), E = typeof T.e === 'string' ? SLR_ENC_SK.fondo[T.e] : T.e, b = blancaSK(t); camSet(slrCamSK({ ...E, vista: 'fondo' }, s, { dx: T.dx || 0, tx: T.tx || 0 }));
  const p = toPx(PJ(q.x, -90, q.z)); luzAmbSK({ amb: 'blanca', velo: 0, claro: [p[0] / W, p[1] / H] });
  slrSalarSK(put, t, { vista: 'fondo', s, ...(T.pal ? { pal: T.pal, hora: horaSK(t) } : {}), huellas: !!T.hu, posada: false, sol: false, claro: Math.max(T.cl ?? .45, slrClaroSK(t)), items: (P, tt, D0) => {
    const D = { ...D0, opcSK: (x, z) => blcOscuroSK(x, z, t) }, R = blcCargaSK(P, t, D, q), S = R.ski; if (!S) return; luzCaraSK(S, t, { k: .3 });
    if (T.calido) blcCalidoSK(P, t, S, q.z); if (n === 'colgada') blcHiloSK(P, t, q.z); if (n === 'nota' && R.prisa && R.prisa.abertura) { const a = R.prisa.abertura; luzDestelloSK(a[0], a[1], a[2] - 8, t, { desde: SKBLA.nota + .9, k: .8, r: 16 }); }
    POS.grimr = H * .8;
    if (t > SKBLA.gira + 2.2 && t < SKBLA.nove + 1 && n !== 'avisando') blcMangaSK(P, t, S, n);
    slrBlancaSK(P, t, { k: Math.min(b, T.k ?? .82), claro: Math.max(T.cl ?? .5, slrClaroSK(t)), cuida: [q.x - (T.v === 'tres4' ? 26 : 6), 84, q.z, T.cu ?? 105] }); } }); }
/* la luz de los personajes en la Blanca: nada de niebla ni de filos claros; al revés, un filo oscuro y frío por el lado de la sombra */
const blcOscuroSK = (x, z, t) => { const L = luzActorSK(x, z, t, { niebla: 0, filo: 0 }); return { luz: (L.luz || []).filter(l => l.modo !== 'source-over'), borde: [] }; };

/* EL BRAZO: la manga se le va con la sal (hilachas) y lo de dentro es negro, con un brillo que sube del codo al hombro. Ni herida ni sangre */
function blcMangaSK(P, t, S, n) { const B = SKBLA, u = brazoSK(t); if (!S.manoI || !S.hombro) return; const m = S.manoI, h = [m[0] - 2, m[1] + 48, m[2]], c = [(m[0] + h[0]) / 2 + 6, (m[1] + h[1]) / 2 + 4, m[2]], k = n === 'manga' || n === 'negro' ? 1 : .35 + .4 * u; slrJironesSK(P, t, c, k, { n: n === 'manga' ? 54 : 34, zs: m[2] - 8 });
  if (u < .3) return; P(m[2] - 7, () => { const e = PS(m[2]) * U, px = Math.max(1, Math.round(SKI.cell * e)); ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); for (let i = 0; i < 9; i++) { const v = (t * .9 + hsh(i, 5)) % 1, w = Math.floor(t * .9 + hsh(i, 5)), y = c[1] - 14 + v * 34 * u, X = c[0] - 4 + (hsh(i, w) - .5) * 9, p = toPx(PJ(X, -y, m[2])); ctx.globalAlpha = Math.sin(v * PI) * (.55 + .45 * hsh(i, 8)); ctx.fillStyle = i % 3 ? '#8a5cf0' : '#e0d2ff'; ctx.fillRect(Math.round(p[0]), Math.round(p[1]), px, i % 3 ? px : px * 2); } ctx.restore(); T0(); }); }
/* después del segundo golpe, en mitad del blanco: un hilo de luz de miel, alto como una puerta */
function blcHiloSK(P, t, z) { const u = blcTrSK(t, SKBLA.toc + 1.6, SKBLA.toc + 2.9), x = -58; luzFocoSK(x, 105, z - 30, 150, { col: LUZ_COL_SK.ambar, k: .9 * u, aire: .8 * u, actor: 0 }); P(z - 30, () => { const a = toPx(PJ(x, -(105 + 105 * u), z - 30)), b = toPx(PJ(x, -(105 - 105 * u), z - 30)), w = Math.max(3, Math.round(4 * PS(z - 30) * U)); ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = u; ctx.fillStyle = '#ffcf80'; ctx.fillRect(Math.round(a[0]), Math.round(a[1]), w, Math.round(b[1] - a[1])); ctx.fillStyle = '#fff6d8'; ctx.fillRect(Math.round(a[0]), Math.round(a[1]) + 2 * w, Math.max(1, w >> 1), Math.max(0, Math.round(b[1] - a[1]) - 4 * w)); ctx.restore(); T0(); }); }
/* la luz de la rendija, que viene de delante: miel en el suelo y en él */
function blcCalidoSK(P, t, S, z) { const u = .35 + .65 * blcTrSK(puertaSK(t), 0, .34); luzFocoSK(0, 70, z - 40, 190, { col: LUZ_COL_SK.ambar, k: .75 * u, aire: .1, color: .9 });
  P(z + 60, () => { const a = [-30 - 26 * u, z - 260], b = [30 + 26 * u, z - 260], c = [16 + 30 * u, z + 40], d = [-16 - 30 * u, z + 40]; ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.fillStyle = 'rgba(255,196,110,' + (.5 * u).toFixed(3) + ')'; ctx.beginPath(); [a, b, c, d].forEach(([x, y], i) => { const p = toPx(PJ(x, 0, Math.max(CAM.z + 30, y))); i ? ctx.lineTo(p[0], p[1]) : ctx.moveTo(p[0], p[1]); }); ctx.fill(); ctx.restore(); T0(); }); }

/* un primer plano, un poco más arriba, para que el bocadillo no le tape la boca a quien habla. Lo que se descubre por debajo se rellena con la última fila */
function blcSubePpSK(dy, f) { luzAmbSK('horneado'); f({ sube: dy }); const e = Math.max(1, Math.ceil(Math.max(H / 180, W / 320) - .01)), y = Math.round(H / 2) + 90 * e + Math.round(dy / 4) * e - e; if (y >= H) return; ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.imageSmoothingEnabled = false; ctx.drawImage(ctx.canvas, 0, y - e, Math.round(W * .62), e, 0, y, Math.round(W * .62), H - y); ctx.restore(); T0(); }

/* el borde del cesto de perejil, desenfocado y por delante, en los dos primeros planos que suben */
function blcMataSK() { const e = Math.max(1, Math.ceil(Math.max(H / 180, W / 320) - .01)), w = Math.ceil(W / e), h = 34; if (!BLC_SK.mata || BLC_SK.mata.width !== w) { const c = BLC_SK.mata = document.createElement('canvas'); c.width = w; c.height = h; const g = c.getContext('2d'), C = ['#1f5a2c', '#2f7a38', '#469444', '#62ac50']; for (let k = 0; k < 4; k++) for (let i = 0; i < 70; i++) { const x = hsh(i, 60 + k) * w, R = 5 + 5 * hsh(i, 70 + k), y = 13 + k * 5 + 4 * Math.sin(x * .07 + k) + 5 * hsh(i, 80 + k), K = C[3 - k]; g.fillStyle = K; for (let b = -R; b <= R; b++) { const m = Math.round(Math.sqrt(R * R - b * b)); g.fillRect(Math.round(x - m), Math.round(y + b), 2 * m, 1); } } }
  ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.imageSmoothingEnabled = false; ctx.drawImage(BLC_SK.mata, 0, H - h * e + 4 * e, w * e, h * e); ctx.restore(); T0(); }

/* =====================================================================
   4 · SKPER · EL PEREJIL
   ===================================================================== */
function scenePerejilSK(t) { lightsBegin(); T0(); blcPerSK(t); lightsComp(1); T0(); }
function blcPerSK(t) { const P = SKPER, Q = blcPlanoSK(t), n = Q.n, orilla = (e, items, o = {}) => { const { cam, ...r } = o; camSet({ ...slrCamSK('orilla.' + e, 0), ...(cam || {}) }); slrOrillaSK(put, t, { items: (p, tt, D) => items(D, D.sitios), ...r }); };
  const ski = (D, s, o) => ski12SK(put, t, s[0], s[1], { ...blcEstSK(t), bota: 1, ...D.opcSK(s[0], s[1]), dir: 1, ...o }), ella = (D, s, o) => calPrisaSK(put, t, s[0], s[1], { cesto: true, dir: -1, ...D.opcSK(s[0], s[1]), ...o }), cabra = (D, s, o) => brusca12SK(put, t, s[0], s[1], { anim: 'comePerejil', dir: 1, ...D.opcSK(s[0], s[1]), ...o });
  /* cuatro granos de sal que se le caen al hablar */
  const granos = (R, t0) => { const e = t - t0; if (!R || !R.cabeza || e < 0 || e > 1.6) return; const c = R.cabeza; put(c[2] - 10, () => { const s = PS(c[2]) * U, q = Math.max(1, Math.round(2.6 * s)); ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); for (let i = 0; i < 26; i++) { const f = e - .25 * hsh(i, 4); if (f < 0) continue; const y = c[1] + 14 - 90 * f - 260 * f * f; if (y < 4) continue; const p = toPx(PJ(c[0] - 18 + 40 * hsh(i, 1) + (hsh(i, 2) - .5) * 26 * f, -y, c[2])); ctx.fillStyle = i % 4 ? '#ffffff' : '#c4cee6'; ctx.fillRect(Math.round(p[0]), Math.round(p[1]), q * (i % 5 ? 1 : 2), q); } ctx.restore(); T0(); }); };
  /* los dos toques en el aire, sin ruido: tres rayitas donde pegarían los nudillos */
  const toques = m => { if (!m) return; for (const q of toquesMudosSK()) { const e = t - q.t; if (q.t < P.asi || e < 0 || e > .36) continue; put(m[2] - 20, () => { const p = toPx(PJ(m[0] - 9, -m[1], m[2])), c = Math.max(2, Math.round(1.7 * PS(m[2]) * U)), v = Math.floor(e / .09); ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); for (const k of [-1, 0, 1]) for (let i = v; i < Math.min(5, v + 3); i++) { const X = Math.round(p[0] - (2 + i) * c), Y = Math.round(p[1] + k * (3 + i) * c); ctx.fillStyle = '#4a3a34'; ctx.fillRect(X - c, Y, c * 3, c); ctx.fillRect(X, Y - c, c, c * 3); } for (const k of [-1, 0, 1]) for (let i = v; i < Math.min(5, v + 3); i++) { ctx.fillStyle = '#fffbe6'; ctx.fillRect(Math.round(p[0] - (2 + i) * c), Math.round(p[1] + k * (3 + i) * c), c, c); } ctx.restore(); T0(); }); } };
  const pp = f => { luzAmbSK('horneado'); f(); };

  if (n === 'verde') { orilla('general', (D, s) => { ella(D, s.prisa, { anim: 'mira' }); const x = -760 + 90 * Q.e, z = 830; ski12SK(put, t, x, z, { ...blcEstSK(t), bota: 1, ...D.opcSK(x, z), anim: 'andar', vista: 'lado', dir: 1, recorrido: 90 * Q.e }); cabra(D, [x - 170, z + 30], { anim: 'andar6', recorrido: 90 * Q.e }); }); return; }
  if (n === 'caracol') { orilla('caracol', D => { const a = 90 * Math.min(Q.e, 1.5), an = Q.e < 1.5, x = -790 + a; ski12SK(put, t, x, 1100, { ...blcEstSK(t), bota: 1, ...D.opcSK(x, 1100), anim: an ? 'andar' : 'reposo', vista: an ? 'lado' : 'tres4', dir: 1, recorrido: a }); cabra(D, [-1010 + a * .6, 1060], { anim: an ? 'andar6' : 'comePerejil', recorrido: a * .6 }); }, { cam: { x: -640, y: -260, z: 480, ty: -60 } }); return; }
  if (['llega', 'unpoco', 'norecogido', 'quieto'].includes(n)) { const cerca = n !== 'llega', c = { llega: { x: -110, y: -190, z: 482, ty: 90 }, unpoco: { x: -90, y: -170, z: 700, ty: 30 }, norecogido: { x: -250, y: -165, z: 740, ty: 10 }, quieto: { x: -76, y: -170, z: 700, ty: 30 } }[n];
    orilla('dos', (D, s) => { let S = s.ski, o = { anim: 'sinAire' }; if (n === 'llega') { const u = blcClSK((t - Q.a) / 1.5), x = -420 + 245 * u; if (u < 1) { S = [x, 1190]; o = { anim: 'andar', vista: 'lado', recorrido: 245 * u }; } } else if (n === 'quieto') o = { anim: t > P.quietoE ? 'miraBota' : 'reposo', t0: P.quietoE }; else if (n === 'norecogido') o = { anim: 'reposo' };
      const R = ski(D, S, o); ella(D, s.prisa, { anim: 'cesto', mira: [-.8, .3], ...(n === 'quieto' ? { habla: true, anim: 'habla' } : {}) }); cabra(D, cerca ? [-470, 1240] : [-520, 1150]); luzCaraSK(R, t, { k: .25 }); if (n === 'unpoco') granos(R, P.unpoco + .3); }, { cam: c }); return; }
  if (n === 'tardado') { blcSubePpSK(-68, k => calTardadoPpSK(t, k)); blcMataSK(); return; }
  if (['lasal', 'enfadada', 'asi'].includes(n)) { const c = { lasal: { x: -10, y: -125, z: 850, ty: -20 }, enfadada: { x: -62, y: -145, z: 760, ty: 10 }, asi: { x: 6, y: -96, z: 980, ty: -118 } }[n]; orilla('prisa', (D, s) => { const N = ella(D, s.prisa, n === 'asi' ? { anim: 'asi', t0: P.asi } : { anim: 'habla', mira: [-.8, .4], ojos: n === 'enfadada' ? 'triste' : undefined }); if (n === 'asi') toques(N && N.manoI); if (n === 'enfadada') ski(D, [-150, 1200], { anim: 'reposo' }); }, { cam: c }); return; }
  if (n === 'ya') { orilla('dos', (D, s) => { const R = ski(D, s.ski, { anim: 'reposo' }); granos(R, P.ya + .15); luzCaraSK(R, t, { k: .25 }); cabra(D, [-470, 1240]); }, { cam: { x: -215, y: -150, z: 800, ty: -10 } }); return; }
  if (n === 'antenas') { pp(() => calNinaPpSK(t, { animo: 'tequieren' })); return; }
  if (n === 'eyvind') { blcSubePpSK(-68, k => calEyvindPpSK(t, k)); blcMataSK(); return; }
  if (['bota', 'sellamaba', 'runas'].includes(n)) { const c = { bota: { x: -140, y: -140, z: 830, ty: -20 }, sellamaba: { x: -84, y: -160, z: 730, ty: 15 }, runas: { x: -205, y: -140, z: 860, ty: -20 } }[n]; orilla('dos', (D, s) => { const r = n === 'runas' ? blcTrSK(t, P.runas + .1, P.runas + 1) : 0, R = ski(D, s.ski, { anim: n === 'sellamaba' ? 'reposo' : 'miraBota', t0: n === 'bota' ? P.quietoE : P.runas - 9, ...(r > 0 ? { runas: 1 } : {}) }); luzCaraSK(R, t, { k: .25 }); if (r > 0 && R && R.cara) luzFocoSK(R.cara[0], R.cara[1], R.cara[2], 46, { col: LUZ_COL_SK.ambar, k: .3 * r, aire: .1 * r }); if (n === 'sellamaba') ella(D, s.prisa, { anim: 'mira', mira: [-.8, .4] }); if (n === 'bota') cabra(D, [-470, 1240]); }, { cam: c }); return; }
  /* hacia atrás: la sal, y lo que viene */
  const fin = n === 'horizonte', muro = fin ? .3 + .62 * blcTrSK(t, P.horizonte + .3, P.END - .2) : .22; slrOrillaSK(put, t, { plano: fin ? 'mar.horizonte' : 'mar.espaldas', muro: Math.round(muro * 50) / 50, items: (p, tt, D) => { const s = D.sitios; ski(D, s.ski, { anim: 'quieto12', vista: 'espalda', bota: 0 }); utlBotaSK(put, s.bota[0] + 4, 0, s.bota[1], { sal: .5, k: .9 }); ella(D, s.prisa, { anim: fin ? 'mira' : 'habla', vista: 'espalda', dir: 1 }); if (fin) cabra(D, s.brusca, { anim: 'comePerejil' }); } }); }

/* =====================================================================
   5 · SKBLA · LA BLANCA
   ===================================================================== */
function sceneBlancaSK(t) { lightsBegin(); T0(); blcBlaSK(t); lightsComp(1); T0(); }
/* los de la casa, de pie y quietos, mirando hacia la puerta: los del fondo y las cabeceras; del lado de la cámara, nadie que tape la mesa */
function blcGenteSK(t, D, o = {}) { const m = D.v(0, 0)[1], pu = D.sitios.puerta, L = []; D.gente.forEach(([x, z], i) => { if (z < m + 40 || (o.sin || []).includes(i)) return; L.push({ q: (i * 7 + 3) % 30, x, z, sem: i }); }); return hspGenteSK(put, t, L, { actor: (x, z) => luzActorSK(x, z, t), anim: 'dePieQuietos', hacia: [pu[0], pu[1]] }); }
function blcSalaSK(t, e, f, o = {}) { camSet(cmdCamSK(e)); cmdComedorSK(put, t, { items: (p, tt, D) => f(D, D.sitios), ...o }); }
function blcBlaSK(t) { const B = SKBLA, Q = blcPlanoSK(t), n = Q.n; if (BLC_TOMA_SK[n]) { blcTomaSK(t, n); return; }
  /* Brusca se queda: la boca llena, y ellos dos, cada vez más pequeños */
  if (n === 'seQueda') { slrOrillaSK(put, t, { plano: 'mar.espaldas', muro: .92, items: (p, tt, D) => { const [x, z] = D.sitios.ski; brusca12SK(put, t, x - 60, z - 40, { anim: 'perejilBoca', dir: 1, ...D.opcSK(x, z) }); const a = blcAndadoSK(t), zz = z + 330 + a; blcCargaSK(put, t, { opcSK: D.opcSK }, { x: x + 150, z: zz, vista: 'espalda', anim: 'alejarse' }); } }); return; }
  if (n === 'toc') { luzAmbSK('horneado'); utlNudillosPintaSK(t, { cual: 'puerta' }); return; }
  /* --- dentro --- */
  const calma = (D, o) => { const [x, z] = D.sitios.calma; return calmaSK(put, t, x, z, { anim: 'deEspaldas', dir: -1, ...luzActorSK(x, z, t), ...o }); };
  if (n === 'dentro') { blcSalaSK(t, 'comedor.quietos', D => { blcGenteSK(t, D); calma(D); }); return; }
  if (n === 'cuchara') { blcSalaSK(t, 'comedor.calma', D => { blcGenteSK(t, D); calma(D); }); return; }
  if (n === 'nosevuelve') { blcSubePpSK(-28, k => calSinVolversePpSK(t, { t0: B.nosevuelve + .2, luz: .25, ...k })); return; }
  if (n === 'enseguida') { blcSalaSK(t, 'comedor.calma', D => { blcGenteSK(t, D); calma(D, { habla: true }); }); return; }
  if (n === 'bandeja') { blcSalaSK(t, 'comedor.mesa', D => { blcGenteSK(t, D); calma(D); const [x, z] = D.v(-10, -118), t0 = B.bandeja - .35; hspEnseguidaSK(put, t, x, z, { anim: t < t0 + 2.5 ? 'dejaBandeja' : 'sePone', t0: t < t0 + 2.5 ? t0 : t0 + 2.5, dir: 1, ...luzActorSK(x, z, t) }); if (t >= t0 + 1.1) { const [bx, bz] = D.v(66, -52); utlBandejaSK(put, t, bx, D.altoMesa, bz, { k: 1.25, zs: Math.min(bz, D.zMesa) - .4, tiembla: 1 - blcTrSK(t, t0 + 1.1, t0 + 1.8) }); } }); return; }
  /* --- la puerta, en mitad del blanco --- */
  if (n === 'rendija') { camSet(cmdCamSK([0, -20, 0, 640, 1.7, -160, 40, -150])); cmdPuertaBlancaSK(put, t, { vista: 'fuera', velo: { k: .7, cuida: [-34, 110, -60, 165], claro: .75 }, items: (p, tt, D) => { const x = -118, z = -230; blcCargaSK(put, t, { opcSK: () => ({ luz: [], borde: [{ col: [255, 190, 104], a: .2 + .35 * blcTrSK(t, B.rendija + .6, B.rendija + 3), lado: 'der', grosor: 1, fuera: true }] }) }, { x, z, vista: 'espalda', anim: 'quieto12' }); luzFocoSK(46, 100, -60, 210, { col: LUZ_COL_SK.ambar, k: .7 * blcTrSK(t, B.rendija + .4, B.rendija + 4), aire: .25, actor: 0 }); } }); return; }
  /* --- por fin --- */
  blcSalaSK(t, 'comedor.umbral', (D, s) => { const [x, z] = s.umbral, p = D.puerta, a = toPx(PJ(p.x - p.ancho / 2, -p.alto, p.z)), b = toPx(PJ(p.x + p.ancho / 2, 0, p.z)), corta = (zz, f) => put(zz, () => { ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.beginPath(); ctx.rect(a[0], a[1], b[0] - a[0], b[1] - a[1] + 60 * U); ctx.clip(); T0(); f(); ctx.restore(); T0(); }), R = blcCargaSK(corta, t, D, { x: x + 12, z, vista: 'frente', anim: 'espera12' }); luzCaraSK(R.ski, t, { k: .35 }); }); }

/* =====================================================================
   6 · PARA LA MÚSICA Y LA CARGA
   ===================================================================== */
/* SKPER: cesto (la primera vez que se la ve de cerca) · antenas · runas · SKBLA: gira (se pone del lado del viento) · manga [desde, hasta] · fuera (los planos de fuera, con la puerta abriéndose) · bandeja (la deja) · seabre */
function blcTiemposSK() { const P = SKPER, B = SKBLA; return { SKPER: { cesto: P.cesto + .4, antenas: P.antenas + .5, runas: P.runas + .15 }, SKBLA: { gira: B.gira + .7, manga: [B.manga, B.manga + 5.8], fuera: [[B.rendija - .1, B.enseguida - .15], [B.enseguidano - .15, B.bandeja - .2], [B.abierta - .1, B.END]], bandeja: B.bandeja + .75, seabre: B.abierta } }; }
/* cada pose con la que se rueda la Blanca (el mismo reloj, la misma sal y el mismo brazo), una vez en la carga */
function blcHornoSK() { const D = { opcSK: () => ({}) }, L = blcPlanosSK('bla'), z = CAM.z + 500; for (let i = 0; i < L.length - 1; i++) { const n = L[i][1]; if (!BLC_TOMA_SK[n]) continue; for (let t = L[i][0] + .01; t < L[i + 1][0]; t += .045) { const { q } = blcHaceSK(t, n), c = [q.vista, q.anim, sk12PasoSK(t) ? Math.floor(sk12PasoSK(t).f * 8) + sk12PasoSK(t).pie : Math.floor(t / .1), brazoSK(t) > 0 ? blcEstSK(t).brazoIU : 0, q.u !== undefined ? Math.floor(q.u * 10) : 0].join(); if ((BLC_SK.vis || (BLC_SK.vis = new Set())).has(c)) continue; BLC_SK.vis.add(c); blcCargaSK(BLC_SK.nada, t, D, { ...q, z, pos: false, sombraLarga: 0, pr: { pos: false } }); } } }
/* y cada plano, unos instantes: fondos, encuadres y personajes que entran en corte */
function blcPintaCargaSK(q) { const guarda = POS, cam = { ...CAM }, L = blcPlanosSK(q), fin = q === 'per' ? SKPER.END : SKBLA.END, f = q === 'per' ? scenePerejilSK : sceneBlancaSK; try { L.forEach((x, i) => { const a = x[0] + .02, z = i < L.length - 1 ? L[i + 1][0] : fin; for (const t of BLC_TOMA_SK[x[1]] ? [a] : [a, a + .3 * (z - a), a + .6 * (z - a), a + .9 * (z - a)]) { POS = {}; luzEmpiezaSK(t); f(t); luzCierraSK(t); } }); } finally { POS = guarda; Object.assign(CAM, cam); luzEmpiezaSK(0); } }
LOAD_SK.push(['Cogiendo perejil…', () => blcPintaCargaSK('per')], ['Cargándola a la espalda…', () => blcHornoSK()], ['Buscando la puerta…', () => blcPintaCargaSK('bla')]);
