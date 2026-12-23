/* =====================================================================
   SKI · CAPÍTULO 10 «HACE FRÍO» · 9 LA ESPALDA (SKLOM) y 10 EL DESHIELO (SKDSH) · director de escenas D28 · prefijo esp / ESP_
   9 · LA ESPALDA · la idea: EL ÚNICO QUE SE QUEDA DE PIE NO ES DE AQUÍ. Dice que se va mientras clava los pies. Hace de tranca. La nube la ve el público, no él.
       Se va el sonido. El golpe no se enseña: se enseña lo que sale. Y luego, en silencio, una gorra que se guarda y una espalda que se pone al lado; y otra; y otra.
       Nadie da las gracias: hablan del tiempo.
   10 · EL DESHIELO · la idea: «¿POR QUÉ NO SE FUE?» NO TIENE CHISTE. Lo traen como una tabla y no cabe por la puerta; gotea; y cuando le preguntan, abre la boca,
       no le sale nada gracioso y mira a la niña. Lo demás son cosas pequeñas: un arenque, una línea en un libro, un viejo que ronca, una niña que le habla al fuego.
   Cómo está hecho: cada escena tiene su lista de planos (espPlanosSK / espDesPlanosSK: [desde, nombre, encuadre, encuadre al que llega, opciones]). La cámara está quieta casi siempre: el paso
   se guarda en una capa y los sprites no cambian de tamaño. Los «Ins» y los «Pp» son planos a pantalla completa de K15 y K17. Los instantes finos, para la música: espTiemposSK() (al final).
   Los sitios de la gente: ESP_GENTE_SK (cada uno, su sitio en el portón y a qué hora pone la espalda). SKI va donde diga D.sitios.ski: el golpe lo empuja.
   Lo de otros: E12 senPasoSK, senPuebloSK · E11 farViejoSK · L1 la luz · K14 ski10SK, pliego10SK, brusca10SK · K15 las morsas · K16 Candil y Borrego · K17 utdAbanicoSK, la página y el arenque.
   ===================================================================== */
const espU = (t, a, b) => clamp((t - a) / Math.max(1e-3, b - a)), espEn = (t, a, b) => t >= a && t < b, espS = u => { u = clamp(u); return u * u * (3 - 2 * u); }, espMz = (a, b, u) => a + (b - a) * u;
const espLineaSK = (who, t, cola = .2) => { for (const d of DLG) if (d.who === who && t >= d.t - .05 && t < (d.end ?? d.t + 1) + cola) return d; return null; };
const espHablaSK = (who, t) => { for (const d of DLG) if (d.who === who && t >= d.t && t < d.t + (d.tw ?? Math.max(.4, (d.end ?? d.t + 1) - d.t - .3))) return true; return false; };
function espGrimrSK(t) { let h = 0; for (const d of DLG) if (d.who === 'grimr') { const z = d.end ?? d.t + 1; if (t >= d.t - .1 && t < z + .35) h = Math.max(h, espU(t, d.t - .1, d.t + .1) * (1 - espU(t, z, z + .35))); } return h; }
function espPlanoSK(t, L, fin) { let i = 0; while (i < L.length - 1 && t >= L[i + 1][0]) i++; const [a, n, A, B, o] = L[i], b = i < L.length - 1 ? L[i + 1][0] : fin; return { n, a, b, A, B, i, u: espU(t, a, b), e: t - a, ...(o || {}) }; }
/* el lado de los bocadillos: abajo, salvo que el plano diga otra cosa */
const espLadoSK = P => { const y = P.lado === 'arriba' ? H : 0; for (const w of ['ski', 'grimr', 'pliego', 'brusca', 'amarra', 'morsa', 'morsa2', 'borrego', 'candil', 'boya']) POS[w] = y; };
/* la luz de los faroles del paso sobre cada uno, sin el parpadeo (y a saltos de 60 cm): si cambia un pelo en cada cuadro, cada morsa se vuelve a hornear en cada cuadro */
const ESP_FOCOS_SK = [-272, 272].map(x => ({ m: [x, 466, 640, 330], k: .62, tine: true, act: 1, col: [255, 204, 126] })), ESP_LUZ_SK = new Map();
function espLuzSK(x, z) { const X = Math.round(x / 60) * 60, Z = Math.round(z / 60) * 60, k = X + '|' + Z; let q = ESP_LUZ_SK.get(k); if (!q) { const F = LUZ_SK.F; LUZ_SK.F = ESP_FOCOS_SK; try { q = luzActorSK(X, Z, 0); } finally { LUZ_SK.F = F; } ESP_LUZ_SK.set(k, q); } return q; }
/* y la del Faro Viejo, con la estufa a pleno */
const espOpcSK = (S, x, z, ex = {}) => farOpcSK(0, x, z, ex, [[S.sitios.lumbre, 0, 300], [S.sitios.estufa, 1, 360]], [[S.sitios.fuera, .5, 150]]);
/* SKI con la cara de su línea y los ojos de Grímr encendidos cuando habla */
const ESP_PARED_SK = 930, ESP_JAMBA_SK = 66;   /* medio hueco de la puerta del Faro Viejo, más media piedra */
function espSkiSK(put_, t, x, z, D, o = {}) { const fr = o.vista !== 'espalda', q = { ...skiEstadoSK(t), y: D.alto ? D.alto(x, z) : 0, ...(D.puerta && D.pesos ? espOpcSK(D, x, z) : { ...D.opcSK(x, z), ...espLuzSK(x, z) }), ...o }; if (q.expr === undefined) { const d = espLineaSK('ski', t, .25); if (d && d.face && d.face.expr) q.expr = d.face.expr; } if (!q.expr) delete q.expr;
  const R = ski10SK(put_, t, x, z, q), g = espGrimrSK(t); if (g > .01 && R && R.cara && fr && z - CAM.z > 15) { const s = PS(z), pul = g * (.75 + .25 * Math.sin(t * 17)), p = PJ(R.cara[0], -R.cara[1], z); put_(z - 1, () => { LGF(p[0], p[1], Math.max(14, Math.min(300, 36 * s)), '255,170,70', .42 * pul); LGF(p[0], p[1], Math.max(6, Math.min(110, 12 * s)), '255,236,170', .4 * pul); }); }
  return R; }

/* =====================================================================
   9 · LA ESPALDA
   ===================================================================== */
/* LA REJILLA DEL PUEBLO («Frío hace», 65_musica.js): los compases van de que Amarra lo dice a la última piedra. Aquí se calcula igual que allí (la música lee espTiemposSK, así que no se le puede preguntar
   al revés sin dar vueltas); esp.js comprueba que coinciden. espT(k, n): compás k, negra n */
const espRejaSK = () => { const t0 = SKLOM.h1 + 1.16, B = (SKLOM.toc - t0) / 11; return { t0, B, q: B / 4 }; }, espT = (k, n = 0) => { const R = espRejaSK(); return R.t0 + k * R.B + n * R.q; };
/* lo que abre la boca la voz v del coro (su número en M10_CORO_SK): 0 si calla. Cada frase son dos notas */
function espCantaSK(v, t) { if (v === undefined || typeof m10FrioTiemposSK !== 'function' || t < SKLOM.h1) return 0; const M = m10FrioTiemposSK(), R0 = espRejaSK(); t = M.pueblo.t0 + (t - R0.t0) * M.pueblo.B / R0.B;   /* hasta que se monta la partitura (filmEventsSK), la música lleva la rejilla de las marcas: se pasa de una a otra, y el cuadro es el mismo antes y después */
  for (const f of M.frases) { if (t < f.t || t > f.t + f.q * 3.8 || (f.corta && t > f.corta) || f.vocal === 'm' || !f.voces.includes(v)) continue; const n = (t - f.t) / f.q, R = FRIO_SK.ritmo[f.papel]; for (let j = 0; j < 2; j++) if (n >= R[j][0] && n < R[j][0] + R[j][1] - .12) return FRIO_SK.vocales[f.papel][j] === 'a' ? .9 : .55; } return 0; }
/* el empujón a compás: desde que cantan cuatro, todas las botas caen en la negra 0 y en la 2 (la bota de `espalda` cae en el .78 de su ciclo) */
const espPisaSK = t => { if (t < espT(3) || t > SKLOM.toc) return undefined; const R = espRejaSK(), u = (t - R.t0) / (2 * R.q) + .78; return u - Math.floor(u); };
const espTcSK = () => { const L = SKLOM; return { empuja: [L.A + .5, L.A + 1.5, L.A + 2.5], pies: L.mevoy + .2, clonc: L.clonc, pierna: L.brazos + 1.1, brazos: L.brazos + 1.9, brazo: L.brazos + 2.9, agachan: L.agachan + .2, golpe: L.golpe, crac: L.crac, resbala: L.ojos + 2.1, gorra: L.gorra + 1.6,
  amarra: L.gorra + 4.05, uno: L.uno + .15, dos: [espT(2, 2), espT(2, 3), espT(3), espT(3, 2), espT(3, 3)], todos: [espT(5, 3), espT(6, 2)], candil: espT(6), borrego: espT(7), cria: espT(9), toc: L.toc }; };
/* el pueblo: q quién (ficha de K15) · voz: cuál es en el coro (M10_CORO_SK) · x sitio en el portón · dz fila (0, contra la madera; −, delante, contra los otros) · t0 cuándo tiene ya la espalda puesta: justo antes
   de su primera nota · de: x de donde viene corriendo · lado: empuja de costado. La cría (voz 11) es una morsa a la mitad */
let ESP_GENTE_SK = null;
function espGenteSK() { if (ESP_GENTE_SK) return ESP_GENTE_SK; const T = espTcSK(); return ESP_GENTE_SK = [
  { q: 'amarra', voz: 0, x: 180, dz: 0, t0: T.amarra }, { q: 1, voz: 2, x: -178, dz: 0, t0: T.uno, quien: 'morsa2' }, { q: 4, voz: 1, x: 296, dz: 0, t0: T.dos[0], quien: 'morsa' }, { q: 7, voz: 3, x: -294, dz: 0, t0: T.dos[1] },
  { q: 6, voz: 5, x: 240, dz: -96, t0: T.dos[2], de: 400 }, { q: 3, voz: 4, x: -238, dz: -96, t0: T.dos[3], de: -400 }, { q: 9, voz: 6, x: 362, dz: -112, t0: T.dos[4], de: 500 }, { q: 10, voz: 9, x: -360, dz: -112, t0: T.todos[0], de: -520 },
  { q: 5, voz: 10, x: 446, dz: -70, t0: T.todos[1], de: 640, lado: true }, { q: 8, voz: 11, x: -146, dz: -118, t0: T.cria, de: -640, k: .5 }]; }
/* uno del pueblo en t. Antes del clonc empujan; luego miran a SKI; en agachan se agachan; en su t0 se levantan y ponen la espalda */
function espVecinoSK(put_, t, i, D, o = {}) { const G = espGenteSK()[i], L = SKLOM, T = espTcSK(), z0 = D.sitios.puerta(clamp(G.x, -290, 290)) - 16, lado = G.x > 0 ? 1 : -1, lejos = Math.abs(G.dz) > 1; let x = G.x, z = z0 + G.dz, q = { sem: i, ...o };
  if (t < L.clonc + .25) { q = { ...q, anim: 'empuja', fase: i * .37 }; if (lejos) z = z0 - 84; const e = t - L.A - ESP_CRUZA_SK, a = espS(espU(e, -.06, .14)) * (1 - espU(e, .95, 1.65)); if (a > 0) { x += lado * 62 * a; if (e < .95) q = { ...q, anim: 'reposo', dir: -lado, mira: [e < .3 ? .2 : lado > 0 ? -.5 : .8, .1] }; else q = { ...q, anim: 'anda', dir: -lado, paso: 62 * (1 - a) }; } }
  else if (t < T.agachan + .03 * i) { q = { ...q, anim: 'reposo', dir: -lado, mira: [.4, -.35] }; if (lejos) { x = G.de; z = z0 - 130; } }
  else if (t < G.t0 - (lejos ? Math.abs(G.de - G.x) / 120 + .85 : .95)) { q = { ...q, anim: 'agacha', t0: T.agachan + .06 * i, luego: 'agachada', dir: -lado }; if (lejos) { x = G.de; z = z0 - 130; } }
  else if (lejos) { const v = G.k ? 120 : 150, x1 = G.de, d = Math.abs(x1 - G.x), sale = G.t0 - d / v; if (t < sale) { x = x1; z = z0 - 130; q = { ...q, anim: 'levanta', t0: sale - .8, dir: -lado, luego: 'reposo', antes: 'agachada' }; } else if (t < G.t0) { const u = espU(t, sale, G.t0); x = espMz(x1, G.x, u); z = espMz(z0 - 130, z, u); q = { ...q, anim: 'corre', dir: -lado, paso: d * u }; } else q = { ...q, anim: G.lado ? 'empujaLado' : 'espalda', ...(G.lado ? { dir: -lado } : {}) }; }
  else q = { ...q, anim: 'levanta', antes: 'agachada', luego: 'espalda', t0: G.t0 - .95 };
  if (i === 0 && t >= T.gorra) q.gorra = false; if (t >= T.toc + .1 && t < SKLOM.calma + 1.2 + i * .13) q = { ...q, anim: 'apoyada', antes: undefined, luego: undefined, t0: undefined, mira: [(i % 3 - 1) * .3, .7] }; else if (t >= G.t0 + (lejos ? .02 : .15)) { const u = espPisaSK(t), c = espCantaSK(G.voz, t); if (u !== undefined) q = G.lado ? { ...q, anim: 'empujaLado', u } : { ...q, anim: 'espalda', antes: undefined, luego: undefined, t0: undefined, u }; if (c) q.boca = c; }
  if (G.k) { q.k = G.k; if (t < L.farolillos && t < G.t0 - 6) return null; }
  if (o.quien) q.quien = o.quien; else if (G.quien) q.quien = G.quien; if (q.quien && espHablaSK(q.quien, t)) q.habla = true;
  if (q.habla) delete q.boca; return morPoneSK(put_, t, G.q, x, z, { y: D.alto(x, z), ...espLuzSK(x, z), ...q, ...(o.fijo || {}) }); }
/* Borrego (sin abrigo) y Candil (dormido) llegan los últimos y se meten en los huecos, a los lados de SKI */
function espChicosSK(put_, t, D, o = {}) { const T = espTcSK(), z = D.sitios.ski[1] - 56; if (t >= T.borrego - 5) { const x1 = -76, tl = T.borrego, v = vecVelSK('borrego', 'anda'), x = t < tl ? x1 - (tl - t) * v : x1; vecBorregoSK(put_, t, x, z, { y: D.alto(x, z), ...espLuzSK(x, z), anim: t < tl ? 'anda' : 'empuja', dir: 1, habla: espHablaSK('borrego', t) || espCantaSK(7, t) > 0, ...(t < tl ? { paso: (t - tl) * v + 900 } : {}), ...(o.borrego || {}) }); }
  if (t >= T.candil - 9) { const x1 = 74, tl = T.candil, v = vecVelSK('candil', 'anda'), x = t < tl ? x1 + (tl - t) * v : x1; vecCandilSK(put_, t, x, z - 10, { y: D.alto(x, z), ...espLuzSK(x, z), anim: t < tl ? 'anda' : 'empujaDormido', dir: -1, ojos: 0, ...(t < tl ? { paso: (tl - t) * v } : {}), ...(o.candil || {}) }); } }

/* LA LLEGADA: el trineo (Pliego, con SKI sentado encima, y Brusca detrás) abre de golpe los portones y entra. e: segundos desde el principio. ESP_CRUZA_SK: cuándo pasa por la rendija; ESP_BAJA_SK: cuándo salta SKI */
const ESP_CRUZA_SK = .8, ESP_BAJA_SK = 1.06, ESP_LADO_SK = { pliego: [236, 524], brusca: [334, 536], empuja: [160, 566] };
const espTrineoSK = e => { const K = [[0, -4, 1500], [ESP_CRUZA_SK, -8, 712], [ESP_BAJA_SK, 14, 566], [1.4, 130, 455], [1.95, 360, 350]]; let i = 0; while (i < K.length - 2 && e >= K[i + 1][0]) i++; const [a, x0, z0] = K[i], [b, x1, z1] = K[i + 1], u = (e - a) / (b - a); return [espMz(x0, x1, u), espMz(z0, z1, u)]; };
const espAbreSK = (t, auto) => { const e = t - SKLOM.A - ESP_CRUZA_SK, k = espS(espU(e, -.1, .04)) * (1 - espS(espU(e, .5, 1.25))); return Math.max(auto, 62 * (1 - espU(e, .5, 1))) * (1 - k) + 250 * k; };
/* la nieve que levanta algo que va por pos(e) entre e0 y e1: cada copo nace donde estaba, sale hacia los lados y cae */
function espNieveSK(put_, e, pos, e0, e1, D, o = {}) { const n = o.n ?? 90, L = []; for (let i = 0; i < n; i++) { const h = j => hsh(i * 3.7 + (o.sem ?? 0), j), b = e0 + (e1 - e0) * (i + h(1)) / n, a = e - b, vida = .4 + .45 * h(2); if (a < 0 || a > vida) continue; const [x, z] = pos(b), sg = h(3) < .5 ? -1 : 1, X = x + sg * (16 + (60 + 190 * h(4)) * a) * (o.ancho ?? 1), Y = D.alto(x, z) + Math.max(0, (90 + 260 * h(5)) * (o.alto ?? 1) * a - 420 * a * a), Z = z - 26 * h(6); L.push([X, Y, Z, a / vida, 5 + 10 * h(7), i % 4 === 0, a]); }
  /* lo recién levantado, por delante; las nubes que va dejando, por detrás */ const [, z1] = pos(clamp(e, e0, e1)), de = q => o.zs !== undefined || (q[5] ? !o.limpio && q[6] < .07 : q[6] < .22);
  for (const [zz, F] of [[o.zs ?? z1 - 3, L.filter(de)], [z1 + (o.atras ?? 60), L.filter(q => !de(q))]]) if (F.length) put_(zz, () => { ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); const px = Math.max(1, Math.round(H / 240)); const N = senBocasSK(); ctx.imageSmoothingEnabled = false; F.forEach(([X, Y, Z, u, d, nube], i) => { if (Z - CAM.z < 40) return; const q = toPx(PJ(X, -Y, Z)); if (nube) { const R = (16 + 44 * u) * (.7 + d / 20) * (o.alto ?? 1) * PS(Z) * U; ctx.globalAlpha = .8 * (1 - u); ctx.drawImage(N[i % 8], Math.round(q[0] - R), Math.round(q[1] - R), Math.round(2 * R), Math.round(2 * R)); return; } const r = Math.max(px, Math.round(d * (1 - .5 * u) * PS(Z) * U / px) * px); ctx.globalAlpha = 1 - u * u; ctx.fillStyle = i % 3 ? '#ffffff' : '#cfdefa'; ctx.fillRect(Math.round(q[0] / px) * px - (r >> 1), Math.round(q[1] / px) * px - (r >> 1), r, r); }); ctx.restore(); T0(); }); }
function espLlegaSK(put_, t, D, xf, zf) { const L = SKLOM, e = t - L.A, C = ESP_CRUZA_SK, B = ESP_BAJA_SK, bote = 7 * Math.abs(Math.sin(e * 15)) * (e < B ? 1 : .5), y = (x, z) => D.alto(x, z) + (z > 700 ? 0 : 26 * Math.sin(PI * espU(e, C, B + .1))) + bote; let R = null;
  if (e < 1.95) { const [x, z] = espTrineoSK(e), R0 = pliego10SK(put_, t, x, z, { ...D.opcSK(x, z), y: y(x, z), k: 1.5, anim: 'trineoGrita', dir: 1 });
    const [bx, bz] = espTrineoSK(Math.max(0, e - .1)); brusca10SK(put_, t, bx - 58, bz + (e < .1 ? 150 * (1 - e * 10) + 1 : 1), { ...D.opcSK(bx, bz), y: D.alto(bx, bz) + bote * .7, anim: 'trineo10', dir: 1 });
    if (e < B) R = espSinCeldaSK(() => espSkiSK(put_, t, R0.asiento[0], z - .5, D, { y: R0.asiento[1], anim: 'trineo', dir: 1, expr: 'alarma', sombra: false })); }
  if (e >= B) { /* salta de la tapa, cae de pie y frena patinando hasta su sitio */ const [x0, z0] = espTrineoSK(B), u = espU(e, B, B + .3), f = 1 - Math.pow(1 - espU(e, B + .3, 2.05), 2), xa = -78, za = 616, x = u < 1 ? espMz(x0 - 14, xa, u) : espMz(xa, xf, f), z = u < 1 ? espMz(z0, za, u) : espMz(za, zf, f);
    R = espSkiSK(put_, t, x, z, D, u < 1 ? { y: D.alto(x, z) + 82 * (1 - u) + 46 * Math.sin(PI * u), anim: 'susto', i: Math.min(5, 1 + Math.floor(u * 4)), dir: 1 } : e < 2.05 ? { anim: 'enderezar', i: Math.min(5, Math.floor(espU(e, B + .3, 2.05) * 6)), dir: 1 } : { anim: 'miraArriba', t0: L.A + 2.05, dir: 1 });
    espNieveSK(put_, e, b => { const f = 1 - Math.pow(1 - espU(b, B + .3, 2.05), 2); return [espMz(xa, xf, f) + 14, espMz(za, zf, f)]; }, B + .28, 1.85, D, { n: 60, sem: 40, ancho: .5, alto: .6, atras: 6, limpio: true }); }
  espNieveSK(put_, e, espTrineoSK, 0, 1.8, D, { n: 220, ...(e > B ? { atras: 660 - espTrineoSK(e)[1] } : {}) })   /* cuando SKI ya ha saltado, la estela queda detrás de él */; espNieveSK(put_, e, () => [0, 690], C - .03, C + .1, D, { n: 80, sem: 90, ancho: 1.7, alto: 1.5, zs: e < B ? 600 : 662 });
  return R; }
/* la tabla de tamaños fijos (97_integracion.js) es para cuando está de pie: en el trineo viene de lejos y crece */
function espSinCeldaSK(f) { const C = typeof IG10_CELDA_SK !== 'undefined' ? IG10_CELDA_SK : null, on = C && C.on; if (C) C.on = 0; try { return f(); } finally { if (C) C.on = on; } }
/* y luego se quedan ahí, a la derecha, donde pararon. Cuando empuja el pueblo, Brusca se levanta, va y empuja con la cabeza */
function espLadoTrineoSK(put_, t, D, n) { const L = SKLOM, S = ESP_LADO_SK, op = (x, z) => ({ y: D.alto(x, z), ...espLuzSK(x, z) }), T = espTcSK(); { const [x, z] = S.pliego; pliego10SK(put_, t, x, z, { ...op(x, z), anim: t < L.golpe - 1 ? 'reposo' : t < L.ojos ? 'asustado' : 'reposo', dir: -1 }); }
  const [x0, z0] = S.brusca, [x1, z1] = S.empuja, d = x0 - x1, v = 62, tl = T.borrego + .3, u = espU(t, tl - d / v, tl), x = espMz(x0, x1, u) + (n === 'candil' ? 36 : 0) /* en el plano de Candil, que no lo tape */, z = espMz(z0, z1, u); brusca10SK(put_, t, x, z, { ...op(x, z), dir: -1, ...(u <= 0 ? { anim: 'masticar' } : u < 1 ? { anim: 'andar', paso: d * u } : t < T.toc ? { anim: 'empuja' } : { anim: 'masticaMira' }) }); }

/* encuadres del paso: cEnc(x, z, zum, alto que se mira (−, arriba), a qué altura del cuadro cae, z de la cámara, alto de la cámara) */
const ESP_ENC_SK = {
  llega: cEnc(0, 690, 1.72, -190, 40, -60, -150), medio: cEnc(0, 688, 2.35, -165, 30, 0, -120), dos: cEnc(40, 640, 3.0, -138, 0, 0, -118), skiGrita: cEnc(-26, 640, 5.0, -88, 0, 0, -100), amarra: cEnc(150, 670, 3.7, -168, -10, 0, -130),
  mevoy: cEnc(0, 688, 4.0, -80, 0, 0, -100), charla: cEnc(84, 688, 2.9, -126, 0, 0, -118), ella: cEnc(168, 670, 4.4, -166, -10, 0, -140), piernas: cEnc(0, 688, 6.4, -70, 30, 0, -80), brazos: cEnc(0, 688, 4.0, -88, 40, 0, -100), cara: cEnc(0, 688, 6.2, -96, 0, 0, -104), nube: cEnc(0, 700, 1.36, -252, 0, 0, -70),
  agachan: cEnc(0, 690, 1.95, -150, 40, 0, -130), nada: cEnc(0, 700, 1.62, -250, 30, 0, -70), ojos: cEnc(0, 688, 4.6, -88, 30, 0, -104), alLado: cEnc(86, 688, 3.0, -118, 10, 0, -118), uno: cEnc(-70, 688, 2.9, -118, 10, 0, -118), dosMas: cEnc(0, 688, 2.1, -120, 60, 0, -124), todos: cEnc(0, 690, 1.8, -130, 90, 0, -140),
  borrego: cEnc(-100, 640, 4.8, -86, 0, 0, -96), candil: cEnc(44, 660, 5.8, -74, 30, 0, -90), quietos: cEnc(0, 690, 1.95, -118, 60, 0, -124), calma: cEnc(0, 690, 1.6, -175, 60, -60, -150), linterna: { x: 1000, y: -760, z: 1200, zoom: 2.7, tx: -270, ty: 850 } };
let ESP_PL_SK = null;
function espPlanosSK() { if (ESP_PL_SK) return ESP_PL_SK; const L = SKLOM, T = espTcSK(), E = ESP_ENC_SK, J = SEN_ENC_TEJ_SK; return ESP_PL_SK = [
  [L.A, 'llega', E.llega], [L.todavia - .06, 'todavia', E.dos], [L.podian - .06, 'grita', E.skiGrita], [L.ultimo - .06, 'ultimo', E.amarra], [L.mevoy - .06, 'mevoy', E.mevoy], [L.clonc - .06, 'clonc', E.medio],
  [L.conque - .1, 'conque', E.charla], [L.ella - .06, 'ella', E.ella], [L.brazos, 'piernas', E.piernas], [L.brazos + 1.75, 'brazos', E.brazos], [L.grimr - .1, 'cara', E.cara], [L.hacefrio - .1, 'nube', E.nube], [L.menosmal - .1, 'cara', E.cara],
  [L.agachan - .02, 'agachan', E.agachan], [L.habla - .04, 'pueblo', J.pueblo], [L.habla + 1.6, 'boya', E.linterna], [L.nada - .04, 'nada', E.nada], [L.golpe - .02, 'golpe', E.medio], [L.crac, 'abanicoIns'],
  [L.ojos, 'ojos', E.ojos], [L.gorra - .04, 'gorraPp'], [T.amarra - 1.05, 'alLado', E.alLado], [L.uno - .1, 'uno', E.uno], [L.dos - .06, 'dosMas', E.dosMas], [L.h2 - .06, 'puertaPp'],
  [L.todos - .04, 'todos', E.todos], [L.h3 - .06, 'borrego', E.borrego], [L.baja, 'candil', E.candil], [L.baja + 1.7, 'baja', E.quietos], [L.toc - .7, 'toc', E.medio], [L.calma, 'calma', E.calma], [L.farolillos, 'bahia', J.bahia]]; }
function sceneEspaldaSK(t) { T_TP = t; SHX = 0; SHY = 0; t = Math.max(t, SKLOM.A); const L = SKLOM, T = espTcSK(), P = espPlanoSK(t, espPlanosSK(), L.END), n = P.n;
  if (n === 'abanicoIns') { utdAbanicoSK(t); espLadoSK(P); return; }
  if (n === 'gorraPp') { morGorraPpSK(t, { t0: L.gorra, dur: 4.1 }); espLadoSK(P); return; }
  if (n === 'puertaPp') { morPuertaPpSK(t, { q: [4, 'amarra', 1], golpe: .12, habla: espHablaSK('morsa', t) ? 0 : espHablaSK('morsa2', t) ? 2 : undefined }); espLadoSK(P); return; }
  camSet(P.B ? casCamSK(P.A, P.B, espS(P.u)) : { ...P.A }); lightsBegin(); T0(); tiembleSK(t, [[L.A + ESP_CRUZA_SK - .04, .55], [T.clonc, .35], [T.golpe, 1.1]]); luzNocheSK({ amb: 'ventisca', faro: n === 'calma' ? .95 : n === 'bahia' ? .2 : .3, faroAng: faroSK(L.calma + 1.6).ang });
  if (n === 'pueblo' || n === 'boya' || n === 'bahia') { senPuebloSK(put, t, { items: () => {} }); espLadoSK(P); return; }
  senPasoSK(put, t, { ...(n === 'llega' ? { abre: espAbreSK(t, senPasoAutoSK(t).abre) } : {}), items: (put_, t_, D) => espItemsSK(put_, t, P, D) }); espLadoSK(P); }
function espItemsSK(put_, t, P, D) { const L = SKLOM, T = espTcSK(), n = P.n, zS = D.sitios.ski[1], cerca = !/^(nube|nada|llega|agachan|calma|todos|dosMas|baja)$/.test(n); luzVentiscaSK(put_, t, { ...(cerca ? { cerca: 0 } : {}), k: t < L.baja ? 1 : espMz(1, .35, espU(t, L.baja, L.toc)) });
  if (t >= L.grimr - .1) luzFocoSK(0, 105, zS + 6, 150, { col: [206, 222, 255], k: .34, aire: .05, color: .5, actor: 0 });   /* él es oscuro: algo claro detrás */
  /* la avalancha asoma por encima de los portones: la ve el público, y él no */ if (n === 'nube' || n === 'nada') { const a = n === 'nube' ? espMz(980, 1500, P.u) : espMz(1120, 1720, P.u * P.u); put_(1185, () => senAvalanchaSK(null, t, { put: false, z: 1560, y: 180, ancho: 3400, alto: a, n: 64, restos: .5 })); }
  /* SKI */ let R, o = {}, x = 0, z = zS;
  if (n === 'llega') R = espLlegaSK(put_, t, D, -34, 640);
  else if (t < L.mevoy - .06) { x = -34; z = 640; o = { anim: n === 'grita' ? 'grita2' : 'reposo', dir: 1, t0: L.podian, dur: L.podianE - L.podian }; }
  else if (t < L.conque - .1) o = { anim: 'contraPuerta', vista: 'frente' };
  else if (t < L.brazos) o = { anim: 'contraPuerta', vista: 'frente', i: t < L.donde ? 4 : 0 };
  else if (t < T.brazos) o = { anim: 'contraPuerta', vista: 'frente', i: 0, expr: t < T.pierna + .45 ? 'abajo' : 'lado' };   /* se mira las piernas; luego, los brazos */
  else if (t < L.grimr - .1) o = { anim: 'trancaPone', t0: T.brazos, dur: 1.2 };
  else if (t < T.golpe) o = { anim: 'tranca' }   /* trancaCharla lleva ya las placas: es para después del crac */;
  else if (t < L.crac) o = { anim: 'trancaGolpe', t0: T.golpe, dur: .5 };
  else if (t < T.resbala) o = { anim: 'trancaOjos', t0: L.ojos + .3, dur: 1.5 };
  else if (t < T.resbala + 1) o = { anim: 'trancaResbala', t0: T.resbala, dur: 1 };
  else o = { anim: 'trancaAguanta', ...(espEn(t, L.h1 + .5, L.uno) || espEn(t, L.baja, L.baja + 1.7) || espEn(t, L.toc + .1, L.calma + 1) ? { expr: 'lado' } : {}) };
  if (n !== 'llega') R = espSkiSK(put_, t, x, z, D, o); if (R) luzCaraSK(R, t);
  /* los del trineo, a un lado */ if (/^(clonc|nube|agachan|nada|golpe|dosMas|todos|candil|baja|toc|calma)$/.test(n)) espLadoTrineoSK(put_, t, D, n);
  /* el pueblo */ const quien = n === 'cara' || n === 'piernas' ? [] : n === 'grita' ? [0] : n === 'mevoy' ? [0, 1] : [0, 1, 2, 3, 4, 5, 6, 7, 8, 9]; for (const i of quien) { const G = {}; if (i === 0 && t < L.clonc) G.fijo = t < L.todavia - .1 ? {} : { anim: espHablaSK('amarra', t) ? 'habla' : 'empujaLado', dir: -1 }; if (i === 0 && t >= L.clonc + .25 && t < L.agachan) G.fijo = { anim: espHablaSK('amarra', t) ? 'habla' : 'reposo', dir: -1, mira: [.5, -.4] }; espVecinoSK(put_, t, i, D, G); }
  if (t >= L.dos - .1) espChicosSK(put_, t, D); }

/* =====================================================================
   10 · EL DESHIELO
   ===================================================================== */
const espTdSK = () => { const D = SKDSH; return { marco: [D.tabla + .75, D.tabla + 1.65], gira: D.tabla + 2.35, pasa: D.tabla + 2.95, apoya: D.tabla + 4.25, gotas: [D.gotea + .5, D.gotea + 1.3, D.gotea + 2.1, D.espalda + .9, D.espalda + 2.2], entra: [D.entra + .35, D.entra + 1.15, D.entra + 1.95], arenque: D.arenque + 1.1, pagina: D.columna + .4, ronca: D.duerme + .5 }; };
const ESP_SIT_SK = { ski: [66, 940], amarra: [-122, 800], pliego: [-60, 700], boya: [20, 900], boyaFin: [-122, 846], candil: [104, 788] };
let ESP_PD_SK = null;
function espDesPlanosSK() { if (ESP_PD_SK) return ESP_PD_SK; const D = SKDSH, T = espTdSK(); return ESP_PD_SK = [
  [D.A, 'puerta', [-128, 924, 4.3, -112, 30, 0, -118]], [T.pasa + .46, 'tabla', [50, 940, 3.7, -104, 30, 0, -112]], [D.espaldaL - .1, 'cerca', [66, 940, 6.6, -112, 30, 0, -112]], [D.espalda - .04, 'espalda', [66, 940, 6.4, -82, 20, 0, -100]],
  [D.entra, 'entra', [-118, 924, 4.3, -100, 30, 0, -112]], [D.entra + 2.6, 'lumbre', [-84, 880, 5.2, -72, 50, 0, -92]], [D.cumplido - .06, 'cumplido', [-90, 800, 3.9, -160, 0, 0, -130]], [D.nueve - .06, 'nueve', [-104, 700, 7.6, -34, 40, 0, -60]], [D.porque - .06, 'porque', [0, 860, 3.3, -128, 20, 0, -122]],
  [D.busca, 'busca', [66, 940, 6.6, -112, 30, 0, -112]], [D.busca + 1.7, 'boya', [28, 900, 8.2, -62, 40, 0, -72]], [D.haciafrio - .3, 'haciafrio', [66, 940, 6.6, -112, 30, 0, -112]], [D.asiente - .04, 'asiente', [-116, 800, 5.0, -176, 10, 0, -140]], [D.respuesta - .1, 'respuesta', [66, 940, 7.8, -112, 30, 0, -112]],
  [D.arenque - .04, 'arenque', [44, 940, 3.7, -104, 30, 0, -112]], [D.columna, 'columnaIns'], [D.duerme, 'candil', [88, 788, 7.4, -76, 40, 0, -84]], [D.duerme + 1.35, 'duerme', [-52, 860, 5.7, -66, 50, 0, -88]]]; }
function sceneDeshieloSK(t) { T_TP = t; SHX = 0; SHY = 0; t = Math.max(t, SKDSH.A); const D = SKDSH, T = espTdSK(), P = espPlanoSK(t, espDesPlanosSK(), D.END), n = P.n;
  if (n === 'columnaIns') { utdFondoSK({ t, lumbre: 1 }); utdEspaldaPaginaPintaSK({ t }); espLadoSK(P); return; }
  camSet(farCamSK(P.A, P.B || undefined, P.B ? espS(P.u) : 0)); if (n === 'puerta') tiembleSK(t, T.marco.map(a => [a, .18]));
  /* el fondo, de un color: en las juntas del decorado (la noche solo se pinta en las ventanas) asomaba el cuadro anterior */
  put(9.5e4, () => { ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.fillStyle = '#2a2230'; ctx.fillRect(0, 0, W, H); ctx.restore(); });
  farViejoSK(put, t, { abre: t < T.apoya ? 1 : t < D.entra ? 1 - espS(espU(t, T.apoya, T.apoya + .5)) : t < T.entra[2] + 1 ? espS(espU(t, D.entra, D.entra + .5)) : 0, silla: false, items: (put_, t_, S) => espDentroSK(put_, t, P, S) }); espLadoSK(P);
  /* el último medio segundo se va a negro (SKFRI empieza desde negro). El aire de los focos se suma después de la escena: hay que apagarlo también */
  const ne = espU(t, D.END - .5, D.END - .04); if (ne > 0) { for (const f of LUZ_SK.F) { f.k *= 1 - ne; f.aire *= 1 - ne; } ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = ne; ctx.fillStyle = '#000'; ctx.fillRect(0, 0, W, H); ctx.restore(); T0(); } }
function espDentroSK(put_, t, P, S) { const D = SKDSH, T = espTdSK(), n = P.n, A = ESP_SIT_SK, op = (x, z, o) => ({ ...espOpcSK(S, x, z), ...o });
  if (n === 'puerta') { /* de frente, con los brazos en cruz: pega en las jambas. Otra vez. Se miran. Lo ponen de canto */ const gol = m => { const e = t - m; return e < 0 ? 0 : -9 * Math.exp(-e * 7) * Math.cos(e * 16); }, ret = t < T.marco[0] ? 80 * (1 - espU(t, D.A, T.marco[0]) ** 2) : t < T.marco[1] ? 55 * Math.sin(Math.PI * espU(t, T.marco[0] + .1, T.marco[1])) : 0, gi = espS(espU(t, T.gira, T.pasa)), pa = espU(t, T.pasa, T.pasa + 1.1), zz = 962 + ret - gol(T.marco[0]) - gol(T.marco[1]) - 150 * pa, x = -172 + 40 * pa;
    /* mientras están detrás de la pared se les ve solo por el hueco (si no, asomaban por las rendijas del corte) */ const pinta0 = put_; put_ = (z, f) => pinta0(z, z < ESP_PARED_SK - 60 ? f : () => { ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); const jm = ESP_JAMBA_SK + 2.4 * Math.max(0, ESP_PARED_SK - z) /* al salir se van descubriendo, no de golpe */, a = toPx(PJ(-172 - jm, 0, 930))[0], b = toPx(PJ(-172 + jm, 0, 930))[0]; ctx.beginPath(); ctx.rect(a, 0, b - a, H); ctx.clip(); T0(); f(); ctx.restore(); T0(); });
    const R = espSkiSK(put_, t, x, zz, S, { anim: 'tabla', y: 26 + 52 * gi + 3 * Math.abs(Math.sin(pa * 9)), k9: { rot: -90 * gi, eje: [22, 34] }, sombra: false });
    morPoneSK(put_, t, 1, x - 70, zz + 26, op(x - 70, zz + 26, { anim: pa > 0 ? 'llevaTabla' : 'sostiene', dir: 1, mira: espEn(t, T.marco[1] + .15, T.gira) ? [.9, .1] : undefined })); morPoneSK(put_, t, 4, x + 70, zz + 27, op(x + 70, zz + 27, { anim: pa > 0 ? 'llevaTabla' : 'sostiene', dir: -1, sem: 3 })); return R; }
  /* SKI, apoyado en la pared */ const [xs, zs] = A.ski, hab = espLineaSK('ski', t, 0), de = n === 'espalda', q = de ? { anim: 'gotea', vista: 'espalda' } : t < T.apoya + .4 ? { anim: 'tablaApoya', t0: T.apoya - .4, dur: .8 } : { anim: hab || n === 'busca' ? 'goteaHabla' : 'gotea' }; if (n === 'busca' && t > D.busca + .9) q.expr = 'abajo';
  const R = espSkiSK(put_, t, xs, zs, S, q);
  if (t >= T.arenque && R && R.brazos) utdArenqueSK(put_, ...R.brazos.centro, { zs: zs - 3, rot: R.brazos.ang });
  if (n === 'tabla' || n === 'arenque') { const e = n === 'tabla' ? t - T.apoya - .3 : 0, x = n === 'tabla' ? -34 - Math.max(0, e) * 60 : -84, z = n === 'tabla' ? 912 : 868; morPoneSK(put_, t, n === 'tabla' ? 1 : 'padre', x, z, op(x, z, n === 'tabla' ? { anim: e > 0 ? 'anda' : 'sostiene', dir: e > 0 ? -1 : 1, paso: e * 60 } : { anim: t < T.arenque ? 'ofrece' : 'asiente', t0: t < T.arenque ? D.arenque : T.arenque, dir: 1 })); }
  if (/cumplido|porque|asiente/.test(n)) { const [x, z] = A.amarra; morAmarraSK(put_, t, x, z, op(x, z, n === 'asiente' ? { anim: 'asienteLento', t0: D.asiente + .2, dir: 1, gorra: false } : { anim: espHablaSK('amarra', t) ? 'habla' : 'reposo', dir: 1, gorra: false })); }
  if (!/duerme|candil|cerca|entra|lumbre|espalda|busca|boya|haciafrio|respuesta|cumplido|porque|asiente/.test(n)) { const [x0, z] = A.pliego, x = n === 'nueve' ? -112 : x0; pliego10SK(put_, t, x, z, op(x, z, { anim: espHablaSK('pliego', t) ? 'hablar' : 'reposo', dir: n === 'nueve' ? -1 : 1 })); }
  /* Boya y su padre: entran de la mano; ella mira la lumbre; luego se mete debajo del brazo de SKI; al final, a contarle cosas al fuego */
  if (n === 'entra' || n === 'lumbre') { const u = espU(t, T.entra[0] - .2, D.entra + 2.6), x = espMz(-172, -196, u), z = n === 'lumbre' ? 880 : espMz(1030, 900, u); morDeLaManoSK(put_, t, x, z, { ...op(x, z, {}), anda: n === 'entra', paso: u * 150, dir: -1, ...(n === 'lumbre' ? { boya: { mira: [t < D.entra + 3.5 ? -.9 : .9, .1] } } : {}) }); }
  else if (t >= D.cumplido - .1) { const fin = n === 'duerme' || n === 'candil', [x, z] = fin ? A.boyaFin : A.boya; if (n !== 'nueve' && n !== 'asiente') morBoyaSK(put_, t, x, z, op(x, z, fin ? { anim: 'hablaLumbre', dir: 1 } : { anim: 'mira', dir: 1, mira: [.5, .9] })); }
  /* la lumbre vive en la boca de la estufa: de su tamaño, pintada justo después de la estufa (el que pase por delante la tapa). Solo asoma cuando Boya le habla, al final */
  if (t >= D.entra) { const as = n === 'duerme' ? espS(espU(t, D.duerme + 1.5, D.duerme + 2.3)) : 0; utdLumbreSK(put_, t, S.sitios.estufa.x, 35, 883, { nivel: 1, k: .46 + .22 * as, zs: 911.5, luz: false, humo: false, chispas: as > 0, ...(as > 0 ? { inclina: -.75 * as } : {}) }); }
  { const [x, z] = A.candil; vecCandilSK(put_, t, x, z, op(x, z, { y: 0, anim: 'silla', dir: -1 })); } }

/* =====================================================================
   PARA LA MÚSICA (65_musica.js) · y la carga
   ===================================================================== */
function espTiemposSK() { const T = espTcSK(), D = espTdSK(); return { SKLOM: { empuja: T.empuja, clonc: T.clonc, agachan: T.agachan, golpe: T.golpe, crac: T.crac, resbala: T.resbala, gorra: T.gorra, espaldas: [T.amarra, T.uno, ...T.dos, ...T.todos, T.borrego, T.candil, T.cria].sort((a, b) => a - b), toc: T.toc }, SKDSH: { marco: D.marco, apoya: D.apoya, gotas: D.gotas, entra: D.entra, arenque: D.arenque, pagina: D.pagina, ronca: D.ronca } }; }
/* el ensayo: en la carga se recorre cada plano sin pintar, para que los sprites ya estén horneados cuando toque; y se pinta un cuadro de los que hornean al pintar (el pueblo, la avalancha, los primeros planos) */
function espEnsayaSK(L, fn, fin, dur, paso) { const f0 = flush, l0 = lightsComp, p0 = repPintaSK, pos = POS, cam = { ...CAM }, d0 = DLIST; POS = {}; flush = () => { DLIST = []; }; lightsComp = () => {}; repPintaSK = function (put_, id, f, x, z, o, c) { const R = p0(put_, id, f, x, z, o, c); if (ELENCO[id]) elencoCanvas(id, f); return R; }; ctx.save();
  try { for (let i = 0; i < L.length; i++) { if (/Ins$|Pp$|pueblo|boya|bahia/.test(L[i][1])) continue; const b = i + 1 < L.length ? L[i + 1][0] : fin; for (let t = L[i][0] + .01; t < Math.min(b, L[i][0] + dur); t += paso) { luzEmpiezaSK(t); fn(t); } } } finally { ctx.restore(); flush = f0; lightsComp = l0; repPintaSK = p0; DLIST = d0; POS = pos; Object.assign(CAM, cam); luzEmpiezaSK(0); } }
function espPintaCargaSK(L, fn, n) { const pos = POS, cam = { ...CAM }; POS = {}; try { for (const [a, m] of L) if (!n || n.includes(m)) { luzEmpiezaSK(a + .05); fn(a + .05); luzCierraSK(a + .05); } } finally { POS = pos; Object.assign(CAM, cam); luzEmpiezaSK(0); } }
const ESP_MS_SK = [], espMideSK = f => { const a = performance.now(); f(); ESP_MS_SK.push(Math.round(performance.now() - a)); };
LOAD_SK.push(['Buscando la tranca…', () => espMideSK(() => espEnsayaSK(espPlanosSK(), sceneEspaldaSK, SKLOM.END, 1.8, .15))],
  ['Poniendo la espalda…', () => espMideSK(() => espPintaCargaSK(espPlanosSK(), sceneEspaldaSK))],
  ['Deshelando a SKI…', () => espMideSK(() => { espEnsayaSK(espDesPlanosSK(), sceneDeshieloSK, SKDSH.END, 1.8, .15); espPintaCargaSK(espDesPlanosSK(), sceneDeshieloSK); })]);
