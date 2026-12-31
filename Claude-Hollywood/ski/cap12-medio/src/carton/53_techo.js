/* =====================================================================
   CARTÓN · SKTEC · DE TECHO, y pasar la página (agente TEC)
   La lluvia · el tejado (SKI, Brusca y la grulla debajo) · la letra del contrato que se corre · la hoja en blanco que Pliego dobla y se guarda · la primera gota de tinta ·
   la esquina que no sale, el mordisco, y el mundo entero que se levanta con todos colgando del borde · resbalan por la página nueva, la grulla la primera · ¡CLAC!
   Todo es función de t. SITIOS: el tejado anda de TEC_A a TEC_B (los pies de SKI); en el borde, Pliego −260, Brusca −88, SKI 60, Doblez 190, de pie en la cubierta (y −15).
   TMK.tec: lo que la música espera (apoya, pasos, corre, dobla, tira, muerde, agarra, posan) y lo demás con su nombre (resbalon, flap, sueltan, pop, tirones: los tres de «todos a una»).
   PARA LOS DEMÁS (SKPAL): tormentaSK(k, x, z), la luz · chaparronSK(t, D, k), la lluvia fina · tecClaro(t), a quién alumbra el claro. Son de aquí, pero se pueden llamar desde cualquier módulo cuando ya se está pintando.
   ===================================================================== */
const tecT = SKTEC, tecP = PASAN_SK()[0], TEC_A = [-180, 125], TEC_B = [55, -28], TEC_BORDE = { pliego: -260, brusca: -88, ski: 60, doblez: 190 }, TEC_CY = -15, TEC_CZ = -102;
/* ---------- 1 · CUÁNDO ---------- */
/* los pasos del tejado: los tres a la vez, un empujoncito y una parada */
const TEC_PASOS = [...Array.from({ length: 17 }, (_, i) => tecT.andan + .1 + i * .59), ...Array.from({ length: 4 }, (_, i) => tecT.guarda + .12 + i * .6)], TEC_LARGO = Math.hypot(TEC_B[0] - TEC_A[0], TEC_B[1] - TEC_A[1]), TEC_ALZA = tecT.bajando - .12;
function tecAnda(t) { let n = 0, mueve = false; for (const a of TEC_PASOS) { if (t <= a) break; const u = clamp((t - a) / .42); n += sm(u); mueve = u < 1; } const u = n / TEC_PASOS.length; return { n, mueve, rec: u * TEC_LARGO, x: lerp(TEC_A[0], TEC_B[0], u), z: lerp(TEC_A[1], TEC_B[1], u) }; }
const tecU = t => t < TEC_ALZA ? viaRampaTecho(t - tecT.techo) : 1 - sm((t - TEC_ALZA) / .4);
/* colgados: cuándo se suelta cada uno y cuándo se para en la arena (la grulla, la primera; la caja, la tercera: así lo toca la música) */
const TEC_ORDEN = ['doblez', 'brusca', 'pliego', 'ski'], TEC_SUELTA = { doblez: tecP.t1 + .08, brusca: tecP.t1 + .34, pliego: tecP.t1 + .56, ski: tecP.t1 + .82, pelusa: tecP.t1 + .46 }, TEC_POSA = { doblez: tecP.cae - .45, brusca: tecP.cae, pliego: tecP.cae + .22, ski: tecP.cae + .45, pelusa: tecP.cae + .3 }, TEC_FIN = { pliego: [-260, 50], brusca: [-88, 44], ski: [60, 40], doblez: [190, 46], pelusa: [-176, 34] }, TEC_POP = { doblez: tecT.clac + .02, brusca: tecT.clac + .1, pliego: tecT.clac + .06, ski: tecT.clac + .16 };
/* ---------- 2 · LA LLUVIA QUE LES CAE A ELLOS: se suma a la de la página, así suena y deja su cerco como las demás ---------- */
const TEC_GOTAS = (() => { const L = [], pon = (t, x, z, r = 40, f = .7) => L.push({ t, x, z, r, f, c: 2000 + L.length });
  /* sobre la grulla, y a su alrededor, hasta que tiene techo */ pon(tecT.A + .42, -72, 92, 50, .9); pon(tecT.A + .86, -132, 130, 40, .8); pon(tecT.A + 1.3, -196, 150, 44); pon(tecT.A + 1.75, -88, 128, 38, .8); pon(tecT.A + 2.1, -20, 60, 46); pon(tecT.A + 2.5, -118, 132, 42, .8); pon(tecT.A + 2.95, -60, 60, 44); pon(tecT.techo + .42, -150, 134, 42, .8);
  /* sobre el tejado, mientras anda */ let k = 0; for (let t = tecT.techo + .8; t < TEC_ALZA - .1; t += .33 + .3 * hsh(k, 531), k++) { const w = tecAnda(t), q = hsh(k, 532); if (q < .5) pon(t, w.x + 8 + hsh(k, 533) * 200, w.z + 6 - hsh(k, 534) * 10, 32 + hsh(k, 535) * 14, .8); else pon(t, w.x - 130 + hsh(k, 533) * 420, Math.max(-62, w.z + (q < .76 ? 70 + hsh(k, 534) * 120 : -44 - hsh(k, 534) * 46)), 32 + hsh(k, 535) * 18, .6); }
  /* la que corre la letra */ pon(tecT.clausula + 1.32, -198, 40, 46, .9);
  /* SKI de pie, y no se quita */ for (const [d, x, z] of [[.75, 62, -30], [1.7, 128, -22], [2.5, 48, -30], [3.3, 196, 20], [4.3, 66, -28], [5.35, 57, -30], [6.1, 52, -28], [6.75, 150, -60], [7.05, 64, -30]]) pon(tecT.bajando + d, x, z, 42, .8);
  /* en la cubierta */ for (const [d, x, z] of [[.3, 196, -104], [.75, -20, -112], [1.2, 14, -104], [1.65, 236, -96], [2.05, -170, -60], [2.5, 186, -104], [2.95, 130, -50], [3.4, 40, -104], [3.9, -300, -100], [4.4, 200, -104], [4.9, -40, -110]]) pon(tecT.esquina + d, x, z, 42, .8); return L; })();
{ const G = PUE_GOTAS(); G.push(...TEC_GOTAS); G.sort((a, b) => a.t - b.t); }
/* dónde rompen: el tejado de tres aguas (la espalda de SKI, su capucha, el lomo de Brusca), cada uno cuando va suelto, y la cubierta, más baja que la página */
PUE.techo = t => {
  if (t < tecT.A) return null; const R = [[-660, 660, -140, -71, TEC_CY]], c = (x, z, r, y, y0 = 0) => R.unshift([x - r, x + r, z - 40, z + 40, y0 + y]);
  if (t < tecT.techo + .3) { c(-110, 130, 52, 88); return R; }
  if (t < TEC_ALZA + .1) { const { x, z } = tecAnda(t), T = (a, b, y) => R.unshift([x + a, x + b, z - 40, z + 46, y]); T(-30, 14, 40); T(14, 48, 86); T(48, 112, 132); T(112, 206, 92); T(206, 240, 120); if (t > tecT.clausula) c(-200, 66, 37, 72); return R; }
  if (t < tecT.esquina) { c(55, -28, 24, 156); c(187, -23, 40, 72); c(210, -14, 40, 92); return R; } c(60, TEC_CZ, 26, 120, TEC_CY); c(190, TEC_CZ, 50, 80, TEC_CY); c(-260, TEC_CZ, 38, 72, TEC_CY); return R; };

/* LA LUZ DE TORMENTA, para quien la quiera (SKPAL también): tormentaSK(k, x, z) → { post, foco }. post va en la toma ({ post: tormentaSK(1).post }); foco, en lo que se ve (D.luz(tormentaSK(1, x, z).foco)): el claro frío que cae sobre quien esté en [x, z]. k: 0 el buen tiempo de siempre … 1 lo peor */
function tormentaSK(k = 1, x = 0, z = 100) { const m = (a, b) => a + (b - a) * k; return { post: { expo: m(.94, .47), cont: m(.1, .34), sat: m(1.1, 1.3), tono: [m(1, .92), m(1, .97), m(1, 1.08)], vin: m(.3, 1), flor: m(.35, .7) }, foco: { en: [x - 80, 150, z - 620], col: [232, 238, 255], k: 17 * k, radio: 1500, dir: [.13, -.13, 1], cono: 60 } }; }
/* EL CHAPARRÓN: la lluvia fina que cae por detrás y por delante de las gotas como cabezas. Una sola malla y dos triángulos por gota; rompe donde digan los techos (PUE.techo) y no suena por separado. k: 0…1 cuánta (número o función de t: cada gota mira la de cuando salió). chaparronSK(t, D, k) */
const TEC_CHA_N = 520, tecChaMalla = unaVez(() => { const P = new Px(64, 26), a = [[62, 84, 112], [104, 134, 162], [150, 180, 204], [224, 238, 248]];
  for (let y = 0; y < 26; y++) { const f = y / 25; P.pon(1, y, f > .8 ? a[3] : a[2]); if (f > .35) P.pon(2, y, a[f > .8 ? 2 : 1]); }   // la raya
  const G = ['...o...', '...o...', '..obo..', '..obo..', '.obcbo.', '.obccbo', 'obwccbo', 'obwccbo', 'obwcbbo', '.obbbo.', '..ooo..']; G.forEach((f, y) => [...f].forEach((c, x) => { if (c !== '.') P.pon(6 + x, y, a['obcw'.indexOf(c)]); }));   // la gorda
  [[[5, 5], [8, 5], [4, 4], [9, 4], [6, 6], [7, 6]], [[3, 3], [10, 3], [6, 1], [1, 5], [12, 5], [5, 6], [8, 6], [7, 4]], [[1, 2], [12, 3], [5, 0], [9, 1], [0, 6], [13, 6]]].forEach((L, k) => L.forEach(([x, y], i) => { P.pon(16 + k * 16 + x, y, a[3 - (i & 1)]); if (k < 2) P.pon(16 + k * 16 + x, y + 1, a[1]); }));   // cómo rompe, en tres cuadros
  const q = P.acaba(1); return pueMalla(material({ c: q.c, w: q.c.width, h: q.c.height }, { alfa: 'mezcla', op: .9, rug: 1, brillo: 0, doble: true, sombra: false, repite: false, pixel: true, emite: [150, 176, 204], emiteK: .3 }), TEC_CHA_N); });
function chaparronSK(t, D, k = 1) {
  const R = (PUE.techo && PUE.techo(t)) || [], q = FILM.tomas[tomaEn(t)], c = q && q.escena === 'libro' ? (typeof q.camara === 'function' ? q.camara(t, clamp((t - q.t0) / 3), t - q.t0) : q.camara).ojo : [0, 0, -9999], L = [], N = [0, .3, -1], B = 560, [xg, zg] = tecClaro(t), alza = t < tecT.clac && uHoja(t, 1) > 0;
  for (let i = 0; i < TEC_CHA_N; i++) { const g = i % 7 === 0, v = g ? 800 : 1300, T = B / v + .2, s0 = t / T + hsh(i, 701), n = Math.floor(s0), s = (s0 - n) * T, j = i + (n % 4096) * 613, K = typeof k === 'function' ? k(t - s) : k; if (hsh(j, 702) >= K) continue;
    const x = lerp(-650, 650, hsh(j, 703)), z = lerp(-132, 700, Math.pow(hsh(j, 704), 1.25)); if (Math.hypot(x - c[0], z - c[2]) < 150 || (z < zg + 12 && (hsh(j, 706) < .6 || Math.abs(x - xg - 20) < 170))) continue; let y0 = z < PZ0[0] ? TEC_CY : alza ? puntoHoja(t, 1, LOMO - z).y : 0; for (const r of R) if (x > r[0] && x < r[1] && z > r[2] && z < r[3]) { y0 = r[4]; break; }
    const cae = (B - y0) / v; let w, h, y, x1 = x, U;
    if (s < cae) { y = B - s * v; x1 = x + (y - y0) * .1; const e = 1.5 + hsh(j, 705) * .6; if (g) { w = 6.6 * e / 1.7; h = 11 * e * 1.05; U = [6, 0, 13, 11]; } else { w = 1.5 * e; h = 26 * e * 1.3; U = [0, 0, 3, 26]; } }
    else { const f = Math.floor((s - cae) / .055); if (f > 2) continue; const e = g ? 1.5 : 1; y = y0; w = 13 * e; h = 14 * e; U = [16 + f * 16, 0, 30 + f * 16, 8]; }
    const d = s < cae ? h * .1 : 0, [u0, v0, u1, v1] = U; L.push([[[x1 - w, y, z], [x1 + w, y, z], [x1 + w + d, y + h, z], [x1 - w + d, y + h, z]], N, [[u0, v1], [u1, v1], [u1, v0], [u0, v0]], z < zg + 12 ? [150, 156, 164] : [255, 255, 255]]); }
  if (L.length) D.pon(tecChaMalla().pon(L), {});
}
/* cuánta cae: arrecia mientras corren a taparla, y para cuando la hoja se levanta */
const tecLlueve = t => lerp(.45, 1, clamp((t - tecT.A) / 2.6)) * (1 - sm((t - tecT.sube - .3) / .8));

/* ---------- 3 · PIEZAS SUYAS ---------- */
/* el contrato: 56 × 43 cm, cuelga del labio de Pliego (el pie está arriba). k 0 recién escrito … 10 en blanco: la letra baja corrida y se destiñe */
const TEC_HW = 112, TEC_HH = 86, TEC_HOJAS = new Map(), tecTexto = unaVez(() => { const c = mk(TEC_HW, TEC_HH), g = c.getContext('2d'), N = '#3a2c5c'; pxText(g, 'CONTRATO', 9, 7, 2, N); g.fillStyle = N; g.fillRect(9, 23, 94, 1); pxText(g, 'SKI PASA LA HOJA.', 6, 29, 1, N); pxText(g, 'NO COBRA NADA.', 6, 40, 1, N); pxText(g, 'NO PAGA NADA.', 6, 51, 1, N); g.fillRect(48, 76, 54, 1); g.strokeStyle = '#241838'; g.lineWidth = 2; g.beginPath(); for (let i = 0; i < 40; i++) g.lineTo(54 + i, 70 - Math.sin(i * .62) * (6 - i * .1) - i * .08); g.stroke(); pxText(g, 'X', 40, 69, 1, '#b8403c'); return c; });
function tecHoja(k) {
  k = clamp(Math.round(k), 0, 10); let q = TEC_HOJAS.get(k); if (q) return q; const w = TEC_HW, h = TEC_HH, u = k / 10, c = mk(w, h), g = c.getContext('2d'), im = g.createImageData(w, h), d = im.data, T = tecTexto().getContext('2d').getImageData(0, 0, w, h).data;
  for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) { const i = (y * w + x) * 4, on = Math.sin(x * .09 + 1) * 1.6 * u + Math.sin(x * .23) * u; if (y > h - 3 + on - 2 * u || (x < 2 && hsh(y >> 2, 7) < u * .7) || (x > w - 3 && hsh(y >> 2, 8) < u * .7)) continue; const v = Math.sin(x * .07 + y * .05) * 5 * u + (hsh(x >> 1, y >> 1) - .5) * 7 - (x > w - 4 ? 12 : 0) - (y < 5 ? 14 : 0), b = mixc([250, 243, 222], [232, 228, 222], u); for (let e = 0; e < 3; e++) d[i + e] = b[e] + v; d[i + 3] = 255; }
  const mez = (x, y, col, a) => { if (x < 0 || y < 0 || x >= w || y >= h) return; const i = (y * w + x) * 4; if (d[i + 3]) for (let e = 0; e < 3; e++) d[i + e] = lerp(d[i + e], col[e], clamp(a)); };
  for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) { const i = (y * w + x) * 4; if (T[i + 3] < 90) continue; const col = [T[i], T[i + 1], T[i + 2]], s0 = .15 + .85 * hsh(x >> 1, 41), L = Math.round(Math.pow(u, 1.2) * (10 + 58 * s0)), baja = Math.round(u * u * 16 * s0); mez(x, y, col, Math.pow(1 - u, 1.35)); mez(x, y + baja, col, (1 - u) * .8); for (let s = 1; s < L; s++) mez(x + Math.round(Math.sin(s * .16 + x) * u * 1.2), y + s, mixc(col, [112, 104, 170], .3 + .4 * s / L), (1 - s / L) * .5 * (u < .75 ? 1 : (1 - u) * 3.2 + .008)); }
  g.putImageData(im, 0, 0); q = { c, cell: .5, pie: [w / 2, 0], caja: [-w / 4, -h / 2, w / 4, 0], p: {} }; TEC_HOJAS.set(k, q); return q;
}
/* un trozo de la hoja, de la fila f0 a la f1 (0…1), con el pie arriba */
const TEC_TROZOS = new Map(); function tecTrozo(k, f0, f1) { k = clamp(Math.round(k), 0, 10); const a = Math.round(f0 * TEC_HH), b = Math.round(f1 * TEC_HH), key = [k, a, b].join(); let q = TEC_TROZOS.get(key); if (!q) { const s = tecHoja(k), c = mk(TEC_HW, Math.max(1, b - a)); c.getContext('2d').drawImage(s.c, 0, -a); TEC_TROZOS.set(key, q = { c, cell: .5, pie: [TEC_HW / 2, 0], caja: [-TEC_HW / 4, -(b - a) / 2, TEC_HW / 4, 0], p: {} }); } return q; }
/* la mancha de tinta en el papel: tres tamaños (se va abriendo) y la gota que cae */
const tecMancha = [0, 1, 2].map(k => unaVez(() => { const n = 21, r0 = [3.6, 5.6, 7][k], P = new Px(n, n); for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) { const a = Math.atan2(y - 10, x - 10), r = Math.hypot(x - 10, y - 10), m = r0 * (1 + .16 * Math.sin(a * 5 + 1) + .1 * Math.sin(a * 9 + 2)); if (r < m - 1) P.pon(x, y, r < m * .5 && x < 10 && y < 9 && r > m * .3 ? [44, 32, 76] : [16, 11, 28]); else if (r < m) P.pon(x, y, [62, 50, 92]); } for (const [x, y] of [[2, 6], [17, 4], [18, 14], [5, 17]]) if (k) { P.pon(x, y, [22, 15, 38]); if (k > 1) P.pon(x + 1, y, [40, 30, 66]); } return P.acaba(1.9, [10.5, 10.5]); }));
const tecGota = unaVez(() => { const P = new Px(7, 10); P.bola(3.5, 6.2, 3, 3.2, [[10, 7, 20], [18, 12, 34], [30, 20, 56], [78, 54, 140]]); P.rect(3, 1, 1, 3, [14, 9, 26]); P.pon(2, 5, [190, 176, 255]); return P.acaba(1.3, [3.5, 10]); });
/* pedacitos de papel del mordisco */
const tecMiga = [0, 1, 2, 3].map(k => unaVez(() => { const P = new Px(9, 8), c = [[248, 243, 230], [236, 226, 204], [255, 252, 244], [226, 214, 190]][k]; for (let y = 0; y < 8; y++) for (let x = 0; x < 9; x++) if (Math.hypot((x - 4) / 4.4, (y - 3.5) / 3.8) + (hsh(x + k * 9, y) - .5) * .7 < .86) P.pon(x, y, mixc(c, [255, 255, 255], hsh(x, y + k) * .3).map(Math.round)); return P.acaba(1.9, [4.5, 4]); }));
/* la esquina que se riza con el agua y que SKI pela: un pico de papel con la bisagra en la página. a: grados. Da la punta */
const tecLabioP = unaVez(() => pueMalla(liso([252, 246, 232], { rug: 1, doble: true, emite: [255, 246, 226], emiteK: .16 }), 8));
function tecLabio(D, a, tira = 0) { if (a < .4) return; const L = [], n = 7, l = 82, X = f => [lerp(94, 98 - 20 * tira * f, f), lerp(188, 112 - 20 * tira * f, f)]; let y = .6, z = PZ0[0] + l; for (let i = 0; i < n; i++) { const q = a * (.35 + 1.5 * (i + 1) / n) * RAD, y1 = y + Math.sin(q) * l / n, z1 = z - Math.cos(q) * l / n, [a0, b0] = X(i / n), [a1, b1] = X((i + 1) / n), N = [0, Math.cos(q), Math.sin(q)]; L.push([[[a0, y, z], [b0, y, z], [b1, y1, z1], [a1, y1, z1]], N, [[0, 0], [1, 0], [1, 1], [0, 1]], i & 1 ? [255, 255, 255] : [250, 250, 248]]); y = y1; z = z1; } D.pon(tecLabioP().pon(L), {}); return [105, y, z]; }

/* ---------- 4 · CADA UNO ---------- */
const tecCara = t => { const r = Math.max(viaRunas(t, tecT.c48 - .1, tecT.c48E), viaRunas(t, tecT.porciento, tecT.porcientoE), viaRunas(t, tecT.noposible, tecT.noposibleE), viaRunas(t, tecT.c47, tecT.c47E)); return r ? { runas: r } : {}; };
/* SKI y el tejado. Da { doblez: [x, z] } mientras está de techo */
function tecSki(t, D) {
  const T = tecT, u = tecU(t), w = tecAnda(t), c = tecCara(t);
  if (t < T.techo) { const a = T.A + .75, r = ruta(t, [[a, 400, 112], [a + 1.28, -60, 60], [a + 1.74, ...TEC_A]], { giro: -90 }); return viaSki(t, D, 'corre', { ...r, expr: 'alarma' }); }   // llega corriendo por la derecha, pasa por delante de ella y se pone detrás
  if (u > .001 || t < TEC_ALZA) { const r = D.viaTecho({ en: [w.x, w.z], modo: 'lado', u, anda: w.mueve, rec: w.n * 24, brusca: false, vence: 1.6 * Math.sin(t * 1.3), cara: c, ...(w.mueve ? {} : { i: Math.floor(t / .7) % 6 }) }); return r; }
  if (t < T.esquina) { const v = T.c47 + 1.5, z = T.esquina - .5; if (t < T.c47 + 1.1) return viaSki(t, D, 'miraBrazo', { en: TEC_B, giro: -90, t0: TEC_ALZA + .4, ...c }); if (t < z) return viaSki(t, D, t < v + .5 ? 'miraArriba' : 'rie', { en: TEC_B, giro: -90, ...c }); return viaSki(t, D, 'anda', { ...ruta(t, [[z, ...TEC_B], [z + .5, 62, -86]], { giro: 0 }), ...c }); }
  return tecSkiBorde(t, D);
}
/* LA PELEA CON LA ESQUINA. La agarra con la izquierda, la levanta y tira: a la primera se le escapa; a la segunda tira de verdad, los pies le resbalan, y se cae de culo. TEC_COGE: de cuándo a cuándo la tiene en la mano */
const TEC_E = tecT.esquina, TEC_TIRA = [TEC_E + .32, TEC_E + 1.12], TEC_CULO = TEC_E + 1.9, TEC_ZAS = TEC_E + .72, TEC_TODOS = tecT.agarra + .5, TEC_CORTE = tecT.sube + 1.3, TEC_COGE = [[TEC_E + .08, TEC_ZAS], [TEC_E + .9, TEC_CULO], [tecT.agarra + .36, TEC_CORTE]];
/* todos a una: e, cuánto tiran (menos de 0: se agachan a coger impulso); ceja, cuánto cede la hoja antes de levantarse; pies, lo que les resbalan */
const tecTiron = t => claves(t, [0, .12, -.3, .32, 1, .52, .85, .66, .1, .78, -.35, 1, 1.15, 1.2, 1, 1.34, .3, 1.46, 0, 1.7, 1.25, 2.3, 1.5].reduce((L, v, i, A) => (i ? i & 1 && L.push([TEC_TODOS + v, A[i + 1]]) : L.push([TEC_TODOS, 0]), L), [])), tecCede = t => claves(t, [[.16, 0], [.36, .034], [.52, .028], [.7, 0], [.82, 0], [1.04, .066], [1.2, .058], [1.38, .018], [1.48, .016], [1.74, .058], [1.92, .064]].map(([a, v]) => [TEC_TODOS + a, v])), tecPies = t => claves(t, [[.3, 0], [.54, 1], [.66, .1], [.74, 0], [.98, 0], [1.22, 1.3], [1.32, .2], [1.66, 0], [1.88, 1], [1.95, .1], [2.18, 1.1], [2.26, .2]].map(([a, v]) => [TEC_TODOS + a, v]));
{ const f = pasaSK; pasaSK = (t, n) => n === 1 && t > TEC_TODOS && t < tecT.sube + 1.2 ? Math.max(f(t, n), tecCede(t)) : f(t, n); }   // la hoja de verdad cede y vuelve con cada tirón; en cuanto se levanta, manda la de siempre
/* cómo está SKI tirando: { n, i (postura), x, y (los pies), al (cuánto se echa atrás) } */
function tecLucha(t) {
  const E = TEC_E, X = 62, Y = TEC_CY, tie = f => f > .6 ? Math.sin(t * 41) * 1.1 : 0, alza = a => ({ n: 'alza', i: Math.round(5 * clamp((t - a) / .14)), x: X, y: Y, al: 0 });
  if (t >= TEC_TODOS) { const e = tecTiron(t), f = clamp(e, 0, 1.5), b = puntoHoja(t, 1, 830).y; return e < 0 ? { n: 'alza', i: Math.round(4 + e * 6), x: X, y: Y, al: 0 } : { n: 'tira', i: Math.round(Math.min(1, f) * 4), x: X + 15 * tecPies(t), y: Y + Math.max(0, b - 34), al: 13 * f + 6 * tecPies(t) + tie(f) }; }
  if (t < E + .16) return { n: 'agarra', i: t < E + .07 ? 1 : 3, x: X, y: Y, al: 0 }; if (t < TEC_TIRA[0]) return alza(E + .16);
  if (t < TEC_ZAS) { const f = claves(t, [[TEC_TIRA[0], 0], [TEC_TIRA[0] + .16, .8], [TEC_TIRA[0] + .28, .6], [TEC_ZAS, 1]]); return { n: 'tira', i: Math.round(f * 4), x: X, y: Y, al: 12 * f + tie(f) }; }
  if (t < E + .84) { const s = (t - TEC_ZAS) / .12; return { n: 'tira', i: 4, x: X - 12 * sm(s), y: Y + 5 * Math.sin(clamp(s) * PI), al: 18 - 12 * s }; }
  if (t < E + .98) { const s = sm((t - E - .84) / .1); return { n: 'agarra', i: s < .6 ? 1 : 3, x: X - 12 * (1 - s), y: Y, al: 0 }; } if (t < TEC_TIRA[1]) return alza(E + .98);
  const p = claves(t, [[TEC_TIRA[1] + .1, 0], [TEC_TIRA[1] + .3, 9], [TEC_TIRA[1] + .36, 2], [TEC_TIRA[1] + .56, 13], [TEC_TIRA[1] + .61, 5], [TEC_CULO, 26]]), f = claves(t, [[TEC_TIRA[1], 0], [TEC_TIRA[1] + .2, .9], [TEC_TIRA[1] + .36, .7], [TEC_TIRA[1] + .56, 1.15], [TEC_CULO, 1.5]]); return { n: 'tira', i: Math.round(Math.min(1, f) * 4), x: X + p, y: Y, al: 14 * f + p * .3 + tie(f) };
}
const tecManoSki = t => { const o = tecLucha(t), h = viaPieza(t, o.n, { i: o.i }).p.manoI, a = o.al * RAD; return [o.x + h[0] * Math.cos(a) - h[1] * Math.sin(a), o.y + h[0] * Math.sin(a) + h[1] * Math.cos(a), -88]; };
function tecSkiBorde(t, D) {
  const T = tecT, Z = -88, X = TEC_BORDE.ski, XT = 62;
  if (t < TEC_CULO || (t >= TEC_TODOS && t < TEC_CORTE)) { const o = tecLucha(t); return viaSki(t, D, o.n, { i: o.i, en: [o.x, o.y, Z], giro: -90, alabeo: o.al, fijo: true, vuela: true }); }
  if (t < T.agarra + .1) { const s = t - TEC_CULO, k = sm(clamp(s / .16)); return viaSki(t, D, s < .16 ? 'sienta' : t < T.muerde + .3 ? 'sentado' : 'sentadoAbajo', { en: [lerp(XT + 20, X, k), TEC_CY + Math.sin(clamp(s / .3) * PI) * 9, Z], giro: -90, ...(s < .16 ? { u: .6 } : {}), alabeo: s < .5 ? 16 * Math.exp(-s * 7) : 0 }); }
  if (t < TEC_TODOS) { const s = (t - T.agarra - .1) / .4; return viaSki(t, D, 'agarra', { en: [lerp(X, XT, sm(s)), TEC_CY, Z], giro: -90, i: s < .4 ? 1 : 3, fijo: true }); }
  return tecDibuja(t, D, 'ski');
}
/* el pico de papel, en t: { p (dónde está su punta), k (0 suelto … 1 en la mano) } */
function tecPunta(t, S) {
  const R = [104, 9, -69]; let p = R, k = 0; for (const [a, z] of TEC_COGE) { if (t < a) break; if (t < z) { k = sm((t - a) / .08); p = v3.mez(p, S && S.punto ? S.punto('manoI') : tecManoSki(t), k); p[2] += 2.6 * k; } else { const s = t - z, m = z < TEC_CORTE ? tecManoSki(z - .02) : R, e = Math.exp(-s * 7) * Math.cos(s * 21); k = 0; p = [lerp(R[0], m[0], e), Math.max(1.5, lerp(R[1], m[1], e)), lerp(R[2], m[2], Math.abs(e))]; } }
  return { p, k };
}
/* un pellizco de la hoja estirado hasta un punto: base [x0, x1] en la hoja, a l cm de su borde (r0: dónde está ese borde), y la punta en p. tensa 0…1. k: con la punta doblada por encima de quien la agarra */
const tecPicoP = unaVez(() => pueMalla(liso([255, 250, 238], { rug: 1, doble: true, emite: [255, 248, 232], emiteK: .12 }), 120));
function tecPico(t, L, p, { x: [x0, x1], l = 82, w = 11, r0 = ALTO, tensa = 0, k = 0 }) {
  const n = 9, xb = (x0 + x1) / 2, dz = Math.sqrt(Math.max(100, l * l - (p[1] - 2) ** 2 - ((p[0] - xb) * .6) ** 2)), zh = clamp(p[2] + dz, LOMO - r0 + 5, LOMO - r0 + l), P0 = z => { const h = puntoHoja(t, 1, LOMO - z); return [xb, h.y + .9, h.z]; }, a = P0(zh), b0 = P0(lerp(zh, LOMO - r0, .7)), b = v3.mez([lerp(xb, p[0], .25), b0[1], b0[2]], v3.mez(a, p, .5), tensa * .7), Q = u => [0, 1, 2].map(e => (1 - u) * (1 - u) * a[e] + 2 * u * (1 - u) * b[e] + u * u * p[e]), an = u => lerp((x1 - x0) / 2, w / 2, Math.pow(u, .8)), N = [0, .35, -1], T4 = [[0, 0], [1, 0], [1, 1], [0, 1]], cinta = (A, B, wa, wb, c, da = 0, db = 0) => L.push([[[A[0] - wa + da, A[1], A[2]], [A[0] + wa + da, A[1], A[2]], [B[0] + wb + db, B[1], B[2]], [B[0] - wb + db, B[1], B[2]]], N, T4, c]);
  const h1 = P0(LOMO - r0 + .5); if (p[1] - h1[1] > 14) cinta([xb, h1[1] + .3, h1[2]], [xb, a[1] + .2, a[2]], (x1 - x0) * .34, (x1 - x0) / 2, [120, 108, 104]);   // lo que deja debajo
  for (let i = 0; i < n; i++) { const u = i / n, v = (i + 1) / n, A = Q(u), B = Q(v), g = Math.round(206 + 49 * Math.min(1, v * 1.5)); cinta(A, B, an(u), an(v), [g, g - 3, g - 10]); for (const s of [-1, 1]) cinta([A[0], A[1], A[2] - .5], [B[0], B[1], B[2] - .5], .9, .9, [112, 92, 88], s * an(u), s * an(v)); }
  if (k > .5) { const c = [p[0] - .5, p[1] + 3.6, p[2] - 5], d = [p[0] - 3, p[1] + 15, p[2] - 5]; cinta(c, d, 4.6, 1, [255, 252, 244]); for (const s of [-1, 1]) cinta([c[0], c[1], c[2] - .3], [d[0], d[1], d[2] - .3], .7, .7, [112, 92, 88], s * 4.6, s); }   // la hoja entra por detrás del puño y la punta le asoma por arriba
}
function tecDoblez(t, D, techo) {
  const T = tecT, w = tecAnda(t), sac = w.mueve ? Math.sin(((t * 1) % 1) * PI) : 0;
  if (t < T.techo) return D.doblez({ en: [-110, 124], giro: -90, guion: [[0, 'plegada'], [T.A + .3, 'tapa', .22], [T.A + 1.2, 'mira', .25], [T.A + 2.05, 'tapa', .25]] });
  if (t < T.esquina) { const n = w.n % 1, h = w.mueve ? Math.sin(n * PI) : 0, vaA = ruta(t, [[TEC_ALZA + 3.2, w.x + 132, w.z - 5], [T.c47 + .2, w.x + 132, w.z - 5], [T.c47 + 1.1, 138, -34], [T.esquina - .1, 205, -56]], { giro: -90 }), suelta = t > T.c47 + .2;
    return D.doblez({ ...(suelta ? vaA : { en: [w.x + 70 + 62 * sm((t - TEC_ALZA - .9) / .3), h * 2.6 + (t > TEC_ALZA + .9 ? Math.sin(clamp((t - TEC_ALZA - .9) / .3) * PI) * 9 : 0), w.z - 5], giro: t > TEC_ALZA + .9 ? lerp(-90, 90, sm((t - TEC_ALZA - .9) / .3)) : -90, alabeo: h * -3 }), guion: [[0, 'tapa'], [T.techo + .55, 'gacha', .45], [T.quehace - .15, 'tecArriba', .4], [T.detechoE, 'gacha', .5], [T.nadiepormi - .3, 'tecArriba', .5], [T.nadiepormi + .9, 'tecCobijo', .6], [T.unpoco + .7, 'tecArriba', .5], [T.clausula + .5, 'gacha', .6], [T.mojado + 1.2, 'tecAtras', .5], [T.novale + .5, 'gacha', .5], [T.novale + 2, 'tecArriba', .7], [T.oye + 1, 'disimulaT', .5], [T.yaque + 1.5, 'tecArriba', .6], [T.guarda + .6, 'gacha', .5], [T.hilo + 2.3, 'tecArriba', .25], [T.c48 + 1.5, 'tecCobijo', .5], [T.c48que + .5, 'gacha', .5], [TEC_ALZA + .3, 'tecArriba', .3], [TEC_ALZA + .8, 'tapa', .2], [T.noposible + .25, 'mira', .4], [T.noposible + 1.05, 'tecArriba', .35], [T.plic2 + .5, 'asombro', .15], [T.c47 + .3, 'mira', .3]].map(([a, p, d]) => [a, TEC_POSES[p] || p, d]) }); }
  if (t < T.agarra + .5) return D.doblez({ en: [lerp(222, TEC_BORDE.doblez, sm((t - T.agarra - .15) / .3)), TEC_CY, TEC_CZ], giro: lerp(90, -90, sm((t - T.agarra - .15) / .3)), guion: [[0, 'mira'], [T.esquina + .95, 'lado', .2], [T.esquina + 1.35, 'mira', .2], [TEC_CULO + .1, 'asombro', .15], [T.muerde + .3, 'gacha', .3], [T.agarra - .3, 'reposo', .3]] });
  return tecDibuja(t, D, 'doblez');
}
/* posturas de la grulla que faltaban, siempre bajas: caben debajo de SKI */
const TEC_POSES = {
  tecArriba: { ...DOB_POSES.gacha, na: 62, nb: -4, ha: 34, largo: 46, py: 1, grande: .4 },                    // le mira desde abajo
  tecCobijo: { ...DOB_POSES.gacha, na: 66, nb: -30, ha: -24, largo: 46, ojo: .45, feliz: 0, ax: -34, ay: 46 },   // se arrebuja
  tecAtras: { ...DOB_POSES.gacha, na: 74, nb: -6, ha: 4, largo: 46, hf: -1, py: 0, grande: .4 },               // mira hacia atrás, a Pliego
  disimulaT: { ...DOB_POSES.gacha, na: 58, nb: 6, ha: 40, largo: 48, py: 1, ojo: .5, grande: 0, px: 1 } };       // mira a otro lado, muy educada
function tecBrusca(t, D) {
  const T = tecT, w = tecAnda(t), Y = TEC_CY, X = TEC_BORDE.brusca;
  if (t < T.techo + .02) return D.viaBrusca({ ...ruta(t, [[T.A + .6, -640, 214], [T.A + 1.95, -140, 208], [T.A + 2.65, -20, 136]], { giro: -90 }), pos: 'techo' });
  if (t < T.c47 + 1.2) { const cubre = ruta(t, [[TEC_ALZA + .55, w.x + 160, w.z + 11], [TEC_ALZA + 1.15, 214, -8]], { giro: -90 }), mast = t > T.oye && t < T.guarda; return D.viaBrusca(t > TEC_ALZA + .5 ? { ...cubre, pos: 'techo' } : { en: [w.x + 160, w.z + 11], giro: -90, anda: w.mueve, rec: w.rec, pos: mast ? 'mastica' : 'techo' }); }
  if (t < T.muerde + .05) { /* da la vuelta por detrás, oliendo el borde */ const a = T.c47 + 1.2, r = ruta(t, [[a, 214, -8], [a + .3, 208, 20], [T.esquina, 120, 20], [T.esquina + .7, 40, 8], [T.muerde - .55, X + 46, -40], [T.muerde + .05, X + 46, -40]], { giro: 90 }); return D.viaBrusca({ ...r, pos: t > T.muerde - .55 ? 'huele' : 'quieta', t0: T.muerde - .55 }); }
  if (t < T.agarra + .5) { const s = t - TEC_NAM; return D.viaBrusca({ en: [X + 46 + 10 * sm(clamp(s / .2)), 0, lerp(-40, -18, sm(clamp(s / .2)))], giro: 90, pos: s < 0 ? 'huele' : s < .28 ? 'muerdeBorde' : s > .95 ? 'digna' : 'mastica', t0: TEC_NAM - .1, alabeo: s < 0 ? 0 : -5 * Math.exp(-s * 6) * Math.cos(s * 20) }); }
  return tecDibuja(t, D, 'brusca');
}
const TEC_NAM = tecT.muerde + .5;
/* Pliego: da la vuelta por detrás, les sigue, se para a comprobar una cláusula, y cuando se quedan sin contrato va él solo hasta el borde */
const TEC_PARA = tecT.clausula + .15, TEC_PB = [-200, 66], TEC_HIN = [tecT.clausula + .55, tecT.clausula + 1.05], TEC_CORRE = [tecT.clausula + 1.32, tecT.mojado - .12];
const tecDobleces = t => { const a = tecT.guarda; return { f1: 180 * sm((t - a - .18) / .42), f2: 180 * sm((t - a - .72) / .42), entra: sm((t - a - 1.3) / .32), cierra: a + 1.68 }; };
function tecPliego(t, D) {
  const T = tecT, w = tecAnda(t), Z = tecDobleces(t); let o;
  if (t < T.andan) { const a = T.A + 1.05, r = ruta(t, [[a, 470, 170], [a + 1.8, 110, 246], [a + 3.9, -190, 236], [a + 5.3, -318, 150]], { giro: 0, gira: .25 }); o = { ...r, rec: r.rec * .62, ojos: t < T.techo ? 'susto' : 'neutro' }; }
  else if (t < TEC_PARA) { const u = clamp(w.n / 12.9); o = { en: [lerp(-318, TEC_PB[0], u), lerp(150, TEC_PB[1], u)], giro: -40, anda: w.mueve, rec: w.n * 26, ojos: 'der' }; }
  else if (t < T.guarda + 1.95) { const mir = t > T.quieredecir - .1 && t < T.novale, tr = t > T.oye; o = { en: TEC_PB, giro: lerp(-40, 0, sm((t - TEC_PARA) / .4)), ojos: t < T.clausula + .5 ? 'neutro' : t < T.mojado - .5 ? 'abajo' : t < T.mojado + .3 ? 'susto' : t < T.quieredecir ? 'triste' : mir ? 'der' : t < T.novaleE ? 'triste' : t < Z.cierra ? 'abajo' : 'cierra', tapa: claves(t, [[T.clausula + .3, .05], [T.clausula + .6, .4], [TEC_HIN[1], .26], [Z.cierra - .5, .26], [Z.cierra - .32, .62], [Z.cierra - .08, .55], [Z.cierra, 0]]), mojado: claves(t, [[T.clausula, .12], [T.mojado, .5], [T.guarda, .62]]), aplasta: t > Z.cierra ? .9 * Math.exp(-(t - Z.cierra) * 6) : undefined, tiembla: t > T.mojado - .5 && t < T.mojado + .1 ? .7 : 0 }; }
  else if (t < T.muerde) { const a = T.guarda + 1.95, r = ruta(t, [[a, ...TEC_PB], [a + 2.2, -240, -20], [T.c47, -240, -20], [T.c47 + 1.4, -262, -46], [T.esquina - .05, -262, -46], [T.esquina, TEC_BORDE.pliego, TEC_CZ]], { giro: -34, gira: .2 }); o = { ...r, giro: -34, vuelta: undefined, rec: r.rec * .7, y: t >= T.esquina - .05 ? TEC_CY : 0, ojos: t > TEC_CULO && t < T.muerde ? 'susto' : 'der', mojado: .62 }; }
  else return tecDibuja(t, D, 'pliego');
  const P = D.viaPliego(o); if (t > TEC_HIN[0] && t < Z.cierra - .02) tecPapelPliego(t, D, P, Z); return P;
}
/* la hoja en la boca de Pliego: sale, se destiñe, y se dobla en dos y en cuatro ella sola contra su labio */
function tecPapelPliego(t, D, P, Z) {
  const k = 10 * lin01(t, ...TEC_CORRE), sale = sm((t - TEC_HIN[0]) / (TEC_HIN[1] - TEC_HIN[0])), h = TEC_HH / 2, on = 1 + .6 * k / 10, base = m4.mul(P.m, m4.pon({ en: [0, 50.6 + 7 * Z.entra, -31.5 + 28 * Z.entra], inclina: 1.6 + 1.2 * Math.sin(t * 2.1) })), pon = (q, m) => D.matriz(lamina(q, { grosor: .7 }), m4.mul(base, m), 'contrato');
  if (sale < 1) { const f = 1 - Math.max(1, Math.round(sale * 9)) / 9; pon(tecTrozo(0, f, 1), m4.id()); return; }
  if (Z.f1 <= 0) { /* entera, con una onda: tres tiras */ const n = 4, a = [2, -2.4, 3.4, -4.2].map((v, i) => v * on * (.8 + .5 * Math.sin(t * 2.3 - i * .9))); let m = m4.id(); for (let i = 0; i < n; i++) { m = m4.mul(m, m4.pon({ inclina: a[i] * .8 })); pon(tecTrozo(k, i / n, Math.min(1, (i + 1) / n + .025)), m); m = m4.mul(m, m4.pon({ en: [0, -h / n, 0] })); } return; }
  const q = (a, b) => tecTrozo(10, a, b), H1 = m4.pon({ en: [0, -h / 2, -.5], inclina: Z.f1 * .985 });
  if (Z.f2 <= 0) { pon(q(0, .5), m4.id()); pon(q(.5, 1), H1); return; } pon(q(0, .25), m4.id()); pon(q(.5, .75), m4.pon({ en: [0, 0, -1.2] })); const H2 = m4.pon({ en: [0, -h / 4, -1.6], inclina: Z.f2 * .985 }); pon(q(.25, .5), H2); pon(q(.75, 1), m4.mul(H2, m4.pon({ en: [0, 0, -1] })));
}
/* la pelusa: siempre debajo de alguien */
function tecPelusa(t, D, B, P) {
  const T = tecT, w = tecAnda(t); let o;
  if (t < T.techo) o = { ...ruta(t, [[T.A + .8, -720, 200], [T.A + 2.05, -200, 204], [T.A + 2.8, -26, 130]]), pos: t < T.A + 2.8 ? 'anda' : 'quieta' };
  else if (t < T.c47 + 1.4) { const cu = t > TEC_ALZA + .5 ? lerp(w.x + 152, 206, sm((t - TEC_ALZA - .55) / .6)) : w.x + 152; o = { en: [cu, w.z + 4], pos: w.mueve ? 'anda' : 'quieta', rec: w.n * 34, mira: t > T.hilo + 2 && t < T.c48que ? -1 : 0 }; if (t > T.hilo + 2.1 && t < T.hilo + 3.4) o = { ...o, pos: 'susto', t0: T.hilo + 2.15 }; }
  else if (t < T.agarra + .35) { const a = T.c47 + 1.4, r = ruta(t, [[a, 206, -24], [T.esquina, 120, -40], [T.muerde - .2, -176, -52]]); o = { ...r, pos: r.anda ? 'anda' : 'quieta', mira: 1 }; if (t > TEC_NAM) o = { ...o, pos: 'susto', t0: TEC_NAM }; }
  else if (t < TEC_SUELTA.pelusa) { const q = P && P.punto ? P.punto([-6, 73, 4]) : [-260, 60, -100], s = clamp((t - T.agarra - .35) / .4); o = { en: s < 1 ? [lerp(-176, q[0], sm(s)), lerp(0, q[1], sm(s)) + Math.sin(s * PI) * 34, lerp(-52, q[2], sm(s))] : q, sopla: 1, ojos: t > tecP.t0 + .6 ? 's' : undefined }; }
  else { const a = TEC_SUELTA.pelusa, b = TEC_POSA.pelusa, u = clamp((t - a) / (b - a)), [xf, zf] = TEC_FIN.pelusa, s0 = 26, s = lerp(s0, 892 + 644 - zf, tecCae(u)), G = tobogan(s, t, 1), bo = Math.abs(Math.sin(u * PI * 5)) * 16 * (1 - u); o = { en: [lerp(-262, xf, sm(u)), G[0] + 2 + bo * (s > 760 ? 1 : 0), G[1] - 6 - bo * (s > 760 ? 0 : 1)], ojos: t < T.clac + .5 ? 's' : undefined, sopla: -1, sq: u >= 1 ? Math.exp(-(t - b) * 6) : 0 }; if (t > T.clac) o = { ...o, pos: 'susto', t0: T.clac }; }
  return D.viaPelusa(o);
}

/* ---------- 5 · COLGADOS Y RESBALANDO ---------- */
/* el sitio del borde para algo que cuelga: q cm por debajo; nunca a través del papel. → { y, z, inc } */
function tecBorde(t, r, largo) { const e = puntoHoja(t, 1, r), a = puntoHoja(t, 1, Math.max(0, r - largo)), aire = clamp((e.y - 60) / 90), inc = Math.max(0, Math.atan2(e.z - a.z, Math.max(1, e.y - a.y)) / RAD) * aire, tg = Math.tan(inc * RAD); let d = 0; for (let k = 0; k <= 10; k++) { const p = puntoHoja(t, 1, r - largo * k / 10); if (p.y <= e.y + .5) d = Math.max(d, e.z - (e.y - p.y) * tg - p.z); } return { y: e.y, z: e.z - d, inc, aire }; }
const TEC_SOGA = new WeakMap(); function tecSinSoga(q) { let r = TEC_SOGA.get(q); if (r) return r; const c = mk(q.c.width, q.c.height), g = c.getContext('2d'); g.drawImage(q.c, 0, 0); const im = g.getImageData(0, 0, c.width, c.height), d = im.data; for (let i = 0; i < d.length; i += 4) if (d[i + 3] && d[i] - d[i + 2] > 60) { const x = (i / 4) % c.width; if (x > q.pie[0] + 26) d[i + 3] = 0; } g.putImageData(im, 0, 0); r = { ...q, c }; TEC_SOGA.set(q, r); return r; }
/* el aleteo, en cinco posturas: así son cinco recortes y no uno por cuadro */
const tecAleteo = (t, w) => Math.round(Math.sin(t * w) * 2) / 2, tecAletea = (t0, w) => [-1, -.5, 0, .5, 1].map(v => { let t = t0; while (tecAleteo(t, w) !== v && t < t0 + .7) t += .01; return t; });
/* cómo está cada uno colgado en t: { q (pieza), m (matriz) } o { m, op } para la caja */
const TEC_VUELTA = tecT.sube + 1.9;
function tecCuelga(id, t) {
  const T = tecT, P = tecP, u = clamp((t - P.t0) / (P.t1 - P.t0)), X = TEC_BORDE[id], bal = f => (4 + Math.sin(t * 4.6 + f) * 4.5) * (1 - u * .72);
  if (id === 'ski') { const e = tecBorde(t, 830, 164), h = e.y - TEC_CY, w = clamp((t - TEC_VUELTA) / .5), esp = w < .5, n = !esp || h >= 168 ? 'cuelga' : h < 86 ? 'agarra' : 'alza', i = n === 'agarra' ? (h < 34 ? 2 : h < 58 ? 1 : 0) : n === 'alza' ? (h < 122 ? 0 : h < 150 ? 1 : 2) : undefined, q = viaPieza(t, n, { vista: esp ? 'espalda' : 'tres4', ...(i !== undefined ? { i } : {}) }), ag = 164, y = Math.max(e.y - 1, ag + TEC_CY), g = 180 * sm(w) - (esp ? 0 : 180); return { q, m: m4.mul(m4.mul(m4.pon({ en: [X, y, e.z - 7], inclina: e.inc + bal(0) * e.aire, alabeo: Math.sin(t * 3.1) * 3 * e.aire }), m4.pon({ giro: g })), m4.pon({ en: [0, -ag, 0] })) }; }
  if (id === 'doblez') { const e = tecBorde(t, 830, 96), k = Math.round(sm(clamp((e.y - 12) / 70)) * 5) / 5, al = tecAleteo(t, 11), q = dobQ(dobPose({ ...DOB_BASE, na: 74, nb: 2, ha: 30, grande: 1, py: 1, ax: -6 + al * 26, ay: 96 - al * 14, bx: -50 - al * 8, by: 90 + al * 12, cy: 60 + al * 3 }, { de: 'saluda', u: k }), { mojada: 0 }), b = q.p.pico || [60, 100]; return { q, m: m4.mul(m4.pon({ en: [X + 46, Math.max(e.y + 1, TEC_CY + b[1]), e.z - 6], inclina: e.inc + bal(2) * e.aire, alabeo: (34 + Math.sin(t * 2.9) * 9) * e.aire }), m4.pon({ en: [-b[0], -b[1], 0] })) }; }
  if (id === 'brusca') { const e = tecBorde(t, 781, 130), q = tecSinSoga(viaBruscaQ(t, 'cuelga', {})), b = q.p.boca; return { q, m: m4.mul(m4.mul(m4.pon({ en: [X, Math.max(e.y - 2, TEC_CY + b[1]), e.z - 6], inclina: e.inc + bal(4) * e.aire, alabeo: -(52 + Math.sin(t * 2.6) * 7) * e.aire }), m4.pon({ giro: 180 })), m4.pon({ en: [-b[0], -b[1], 0] })) }; }
  const e = tecBorde(t, 830, 100), y = Math.max(e.y - 96, TEC_CY); return { m: m4.mul(m4.pon({ en: [X, y, e.z - 36], inclina: (e.inc + bal(1)) * e.aire * .7, alabeo: Math.sin(t * 2.4) * 6 * e.aire }), m4.id()), hacia: [X + 34, e.y + 2, puntoHoja(t, 1, 830).z - 3], giro: lerp(-34, -16, e.aire), lengua: sm(clamp((t - T.agarra - .25) / .3)) };
}
/* cuánto lleva resbalado: coge velocidad pared abajo y frena en la arena */
const tecCae = u => u < .5 ? 2 * u * u : 1 - Math.pow(1 - u, 2) * 2;
/* un recorte entero doblado por el tobogán y girando sobre sí mismo como un naipe: centro en (x, s), rot grados. Malla de 4 × 9 */
const TEC_NAIPE = new WeakMap(), TEC_NU = 4, TEC_NV = 9;
function tecNaipe(t, D, id, q, { x, s, rot = 0, alza = 5, c, esp = 1 }) {
  let M_ = TEC_NAIPE.get(q); if (!M_) TEC_NAIPE.set(q, M_ = pueMalla([...lamina(q).G.keys()][0], TEC_NU * TEC_NV)); const [x0, y0, x1, y1] = q.caja, co = Math.cos(rot * RAD), si = Math.sin(rot * RAD), W_ = q.c.width, H_ = q.c.height, k = q.cell, G = [], L = [];
  for (let j = 0; j <= TEC_NV; j++) for (let i = 0; i <= TEC_NU; i++) { const px = esp > 0 ? lerp(x0, x1, i / TEC_NU) : lerp(x1, x0, i / TEC_NU), py = lerp(y0, y1, j / TEC_NV), a = (px - c[0]) * esp, b = py - c[1], X = a * co - b * si, Y = a * si + b * co, [gy, gz, an] = tobogan(s - Y, t, 1), n = [0, Math.sin(an * RAD), -Math.cos(an * RAD)]; G.push({ p: [x + X, gy + n[1] * alza, gz + n[2] * alza], n, t: [px + q.pie[0] * k, q.pie[1] * k - py] }); }
  const w = TEC_NU + 1; for (let j = 0; j < TEC_NV; j++) for (let i = 0; i < TEC_NU; i++) { const F = [G[j * w + i], G[j * w + i + 1], G[(j + 1) * w + i + 1], G[(j + 1) * w + i]]; L.push([F.map(f => f.p), F.map(f => f.n), F.map(f => f.t)]); } D.pon(M_.pon(L), { id });
}
/* las piezas de la bajada */
const tecBaja = (id, t) => id === 'ski' ? viaPieza(t, 'resbala', {}) : id === 'brusca' ? viaBruscaQ(t, 'cuelga', {}) && tecSinSoga(viaBruscaQ(t, 'cuelga', {})) : dobQ({ ...DOB_BASE, na: 82, nb: 0, ha: 14, grande: 1, ax: 20 + tecAleteo(t, 13) * 22, ay: 108, bx: -52, by: 96 + tecAleteo(t, 13) * 9 }, { mojada: 0 });
const tecCentro = q => [(q.caja[0] + q.caja[2]) / 2, (q.caja[1] + q.caja[3]) / 2];
/* TODOS A UNA: cada uno con lo suyo. Dónde coge cada cual la hoja (para el pellizco) y cómo se dibuja hasta el corte de cámara */
const tecAgarres = t => { const e = tecTiron(t), f = Math.max(0, e), b = puntoHoja(t, 1, 830), m = puntoHoja(t, 1, 781); return { doblez: [236 - 4 * f, b.y + 7 + 25 * f, b.z - 14], brusca: [-122 + 9 * f, m.y + 5 + 13 * f, m.z - 8], pliego: [-222 - 6 * f, b.y + 5 + 14 * f, b.z - 14] }; };
const tecPellizcos = t => { const A = tecAgarres(t); return [{ p: A.doblez, x: [206, 262], l: 46, w: 7 }, { p: A.brusca, x: [-160, -92], l: 40, w: 9, r0: 781 }, { p: A.pliego, x: [-252, -196], l: 40, w: 9 }]; };
function tecTira(t, D, id) {
  const e = tecTiron(t), f = clamp(e, 0, 1.5), p = tecAgarres(t)[id], tie = f > .7 ? Math.sin(t * 43 + p[0]) : 0;
  if (id === 'doblez') { const al = tecAleteo(t, 17), q = dobQ({ ...DOB_BASE, na: 66, nb: -26, ha: -28, largo: 60, ojo: f > .7 ? .4 : 1, grande: f > .7 ? 0 : .6, ax: -14 + al * 30, ay: 98 - al * 22, bx: -52 - al * 10, by: 88 + al * 14, cy: 60 }, { mojada: 0 }), b = q.p.pico || [60, 60]; return D.persona(id, q, { en: [0, 0, 0], fijo: true, base: m4.mul(m4.pon({ en: [p[0], Math.max(p[1], TEC_CY + b[1]), p[2] - 3], alabeo: -26 * f + tie * 1.4 }), m4.pon({ en: [-b[0], -b[1], 0] })), vuela: true, quien: id }); }
  if (id === 'brusca') { const q = tecSinSoga(viaBruscaQ(t, 'muerdeBorde', { t0: TEC_TODOS })), b = q.p.boca, d = Math.max(30, b[0] - q.caja[0] - 18), a = Math.asin(clamp((-3 - p[1] + b[1]) / d, -.7, .7)) / RAD; return D.persona(id, q, { en: [0, 0, 0], fijo: true, base: m4.mul(m4.mul(m4.pon({ en: [p[0] + 5 * tecPies(t), p[1], p[2] - 2], alabeo: a + tie * .8 }), m4.pon({ giro: 180 })), m4.pon({ en: [-b[0], -b[1], 0] })), vuela: true, quien: id }); }
  return D.viaPliego({ en: [TEC_BORDE.pliego - 13 * f + 6 * tecPies(t), TEC_CY + (f > .9 ? 2 : 0), TEC_CZ], giro: -34, alabeo: 9 * f + tie, lengua: 1, hacia: p, escrito: false, mojado: .62, ojos: f > .5 ? 'cierra' : 'der', tapa: .22 });
}
function tecDibuja(t, D, id) {
  if (t < TEC_CORTE) return tecTira(t, D, id);
  const T = tecT, a = TEC_SUELTA[id], b = TEC_POSA[id], [xf, zf] = TEC_FIN[id];
  if (t < a) { const C = tecCuelga(id, t); if (id === 'pliego') return D.viaPliego({ en: [0, 0, 0], base: C.m, giro: C.giro, lengua: C.lengua, hacia: C.hacia, escrito: false, mojado: .62, ojos: t < tecP.t0 + .5 ? 'der' : 'susto', tapa: .3 }); return D.persona(id, C.q, { en: [0, 0, 0], fijo: true, base: C.m, vuela: true, quien: id }); }
  const s = t - a, u = clamp(s / (b - a)), z0 = 892 + 644, pop = TEC_POP[id], al = 90 * (1 - muelle((t - pop) * 1.25)), hop = t > pop ? Math.sin(clamp((t - pop) / .34) * PI) * 15 : 0;
  if (id === 'pliego') { const C = tecCuelga(id, a), p0 = m4.pto(C.m, [0, 0, 0]), sf = lerp(ALTO - p0[1], z0 - zf, tecCae(u)), g = tobogan(sf - 34, t, 1), x = lerp(p0[0], xf, sm(u)) + Math.sin(u * PI) * 34, an = g[2]; const B = t < pop ? m4.mul(m4.pon({ en: [x, g[0], g[1]], inclina: an, alabeo: Math.sin(u * PI * 2) * 24 * (1 - u) }), m4.pon({ en: [0, -34, -29 - 6 * (1 - u)] })) : m4.pon({ en: [xf, hop, zf - 4 + 32 * (al / 90)], inclina: al }); return D.viaPliego({ en: [0, 0, 0], base: B, giro: 0, ojos: t < b - .1 ? 'susto' : t < pop ? ((t - b) < .3 ? 'cierra' : 'arriba') : 'susto', tapa: u < 1 ? .5 + .3 * Math.sin(t * 17) : .1, mojado: .62 }); }
  let q = tecBaja(id, Math.min(t, b)), c = tecCentro(q);
  const esp = id === 'brusca' ? -1 : 1;   // la cabra mordió mirando a la izquierda y así sigue hasta el final
  if (u < 1) { const C = tecCuelga(id, a), c0 = tecCentro(C.q), p0 = m4.pto(C.m, [c0[0], c0[1], 0]), up = Math.atan2(-C.m[4], C.m[5]) / RAD, sc = lerp(ALTO - p0[1], z0 - zf - c[1], tecCae(u)), x = lerp(p0[0], xf + c[0] * esp, sm(u)); tecNaipe(t, D, id, q, { x, s: sc, c, esp, alza: 5, rot: id === 'brusca' ? lerp(up, -360, sm(u)) : id === 'doblez' ? lerp(up, 0, sm(clamp(u * 2.2))) + Math.sin(u * PI * 3) * 14 * (1 - u) : lerp(up, 0, u) + Math.sin(u * PI * 2) * -17 * (1 - u) }); const G = tobogan(sc, t, 1); D.actorTec(id, [x - 40, G[0] - 20, G[1] - 30, x + 40, G[0] + 60, G[1]]); return; }
  /* en la arena, planos como una pegatina; y con el CLAC, de pie de golpe como otro desplegable más */
  if (t >= pop + .9) return tecDePie(t, D, id); const bote = Math.exp(-(t - b) * 9) * Math.abs(Math.sin((t - b) * 16)) * 5; if (id === 'ski') q = viaPieza(t, t < b + .22 ? 'resbala' : 'plano', t < b + .22 ? {} : { vista: 'frente', i: t < pop ? ((t - b) % .62 < .1 ? 2 : 0) : 1 });
  return D.persona(id, q, { en: [0, 0, 0], fijo: true, base: m4.mul(m4.pon({ en: [xf, 2 + hop + (t < pop ? bote : 0), zf], inclina: al }), m4.pon({ giro: esp < 0 ? 180 : 0 })), vuela: true, quien: id, grosor: 1.8 });
}
function tecDePie(t, D, id) { const [x, z] = TEC_FIN[id]; if (id === 'ski') return viaSki(t, D, 'mira', { en: [x, z] }); if (id === 'brusca') return D.viaBrusca({ en: [x, z], giro: 90, pos: 'mira' }); return D.doblez({ en: [x, z], giro: 90, postura: 'asombro' }); }
EXTRA_D.push((E, t, R_) => ({ actorTec(id, B) { R_.actores.push({ id, quien: id, en: [(B[0] + B[3]) / 2, B[1], B[2]], giro: 0, alto: B[4] - B[1], B, vuela: true }); } }));

/* ---------- 6 · LA TINTA: la gota que cae y la mancha que deja ---------- */
const TEC_TINTA = (() => { const G = gotasSK().filter(g => g.t < tecT.clac); return [[82, 92, -44, 0], [90, 76, -56, 0], [112, 30, -112, TEC_CY], [84, 36, -112, TEC_CY]].map(([x, y, z, y0], i) => ({ t: G[i].t, x, y, z, y0 })); })();
function tecTinta(t, D) { for (const g of TEC_TINTA) { const s = t - g.t, h = g.y, cae = Math.sqrt(h / 480); if (s < -cae - .5 || t > tecP.t0 + .5) continue; if (s < 0) { const v = s < -cae ? 0 : 1 - Math.pow(-s / cae, 2) * 0 - 0, k = s < -cae ? 0 : Math.pow((s + cae) / cae, 2), e = s < -cae ? clamp((s + cae + .5) / .5) : 1; D.cosa(tecGota(), { en: [g.x, g.y0 + h * (1 - k) - 6, g.z - 3], esc: [e * v || e, e * (1 + .4 * k), 1], sombra: false, grosor: .6 }); } else { const k = s < .12 ? 0 : s < .7 ? 1 : 2; D.cosa(tecMancha[k](), { en: [g.x, g.y0 + 1.3, g.z], inclina: 90, sombra: false, grosor: 0 }); } } }
/* migas del mordisco */
function tecMigas(t, D) { const s = t - TEC_NAM; if (s < 0 || s > 1.5) return; for (let i = 0; i < 16; i++) { const v = 90 + hsh(i, 61) * 190, a = (hsh(i, 62) - .5) * 2.4, y = 14 + v * s - 230 * s * s, x = -88 + (hsh(i, 63) - .5) * 150 + Math.sin(a) * v * s * .7, z = -60 - hsh(i, 64) * 60 * s; if (y < TEC_CY + 1) { D.cosa(tecMiga[i & 3](), { en: [x, TEC_CY + 1, Math.max(-130, z - 26)], inclina: 90, giro: i * 40, sombra: false, grosor: .4 }); continue; } D.cosa(tecMiga[i & 3](), { en: [x, y, z], alabeo: s * 400 * (hsh(i, 65) - .5) * 2, giro: s * 500 * hsh(i, 66), grosor: .5 }); } }

/* el claro de la tormenta: a quién alumbra, y cuánto. Se va cuando la página nueva trae la suya */
const tecClaro = t => { const w = tecAnda(t), k = 1 - sm((t - tecT.sube) / 2.2); return t < tecT.techo ? [-100, 126, k] : t < tecT.esquina ? [w.x + 40, w.z, k] : [40, -80, k]; };

/* ---------- 7 · LO QUE PASA ---------- */
actua(tecT.A, tecT.END, (t, D) => {
  const S = tecSki(t, D); tecDoblez(t, D); const B = tecBrusca(t, D), P = tecPliego(t, D); tecPelusa(t, D, B, P); tecTinta(t, D); tecMigas(t, D); if (t < tecT.sube + 1.7) chaparronSK(t, D, tecLlueve); { const [x, z, k] = tecClaro(t); if (k > .02) D.luz(tormentaSK(k, x, z).foco); }
  if (t > tecT.oye && t < TEC_E) tecLabio(D, claves(t, [[tecT.guarda, 19], [tecT.guarda + .5, 0], [TEC_E - .5, 0], [TEC_E - .1, 7]]) * muelle((t - tecT.oye - .25) / .8) * (1 + .12 * Math.sin(t * 2.3)));
  else if (t >= TEC_E && t < TEC_CORTE) { const L = [], e = Math.max(0, tecTiron(t)), q = tecPunta(t, S); tecPico(t, L, q.p, { x: [94, 188], tensa: q.k * clamp((q.p[1] - 20) / 40), k: q.k }); if (t > TEC_TODOS) for (const o of tecPellizcos(t)) tecPico(t, L, o.p, o); D.pon(tecPicoP().pon(L), {}); }
});

/* ---------- 8 · LAS TOMAS ---------- (de muy lejos, el plano cercano se aleja: si no, el suelo nuevo y el bloque de hojas, a 3 mm, se pelean y parpadean en blanco) */
const tecToma = (t0, nombre, cam, o) => toma(t0, 'libro', cam, { nombre, ...(t0 < tecT.sube ? { post: tormentaSK(1).post } : {}), ...o }), tecVa = (t0, t1, a, b, abre = 1) => t => { const u = en01(t, t0, t1), z = a.ojo[2]; return { ...(z < -700 ? { cerca: z < -1100 ? 500 : 250 } : {}), expo: lerp(1, abre, u), ojo: v3.mez(a.ojo, b.ojo, u), mira: v3.mez(a.mira, b.mira, u), fov: lerp(a.fov, b.fov, u), alabeo: lerp(a.alabeo || 0, b.alabeo || 0, u) }; };
tecToma(tecT.A, 'ella sola, y vienen a taparla', t => travel(t, [[tecT.A, { ojo: [-112, 34, -84], mira: [-108, 60, 130], fov: 36 }], [tecT.A + .8, { ojo: [-112, 36, -98], mira: [-107, 62, 130], fov: 36 }], [tecT.A + 1.75, { ojo: [-78, 116, -385], mira: [-80, 80, 150], fov: 38 }], [tecT.techo + .12, { ojo: [-84, 110, -350], mira: [-88, 78, 150], fov: 38 }]]));
tecToma(tecT.techo + .12, '¿qué hace?', tecVa(tecT.techo, tecT.detecho, { ojo: [-140, 44, -176], mira: [-88, 45, 130], fov: 37 }, { ojo: [-128, 42, -160], mira: [-90, 45, 130], fov: 37 }));
tecToma(tecT.detecho - .06, 'de techo', () => ({ ojo: [-74, 52, -270], mira: [-74, 42, 130], fov: 34 }));
tecToma(tecT.lado, 'de lado es un tejado', tecVa(tecT.lado, tecT.nadiepormi, { ojo: [-80, 120, -640], mira: [-60, 118, 160], fov: 38 }, { ojo: [-50, 112, -590], mira: [-40, 112, 160], fov: 38 }));
tecToma(tecT.nadiepormi - .14, 'nadie por mí', t => { const w = tecAnda(t); return { ojo: [w.x + 112, 30, w.z - 168], mira: [w.x + 100, 31, w.z + 5], fov: 34 }; });
tecToma(tecT.unpoco - .08, 'me he tumbado un poco', t => { const w = tecAnda(t); return { ojo: [w.x + 250, 74, w.z - 330], mira: [w.x + 26, 50, w.z + 20], fov: 40 }; });
tecToma(tecT.clausula, 'una cláusula', tecVa(tecT.clausula, tecT.mojado, { ojo: [-236, 74, -150], mira: [-176, 52, 66], fov: 40 }, { ojo: [-224, 70, -120], mira: [-184, 48, 66], fov: 40 }));
tecToma(tecT.clausula + 1.16, 'la letra se corre', tecVa(tecT.clausula + 1.16, tecT.mojado, { ojo: [-200, 44, -52], mira: [-200, 34, 36], fov: 40 }, { ojo: [-200, 40, -40], mira: [-200, 30, 36], fov: 40 }));
tecToma(tecT.mojado - .14, 'papel mojado', tecVa(tecT.mojado, tecT.quieredecir, { ojo: [-150, 60, -190], mira: [-176, 72, 66], fov: 36 }, { ojo: [-156, 58, -166], mira: [-180, 70, 66], fov: 36 }));
tecToma(tecT.quieredecir - .08, '¿y eso qué quiere decir?', () => ({ ojo: [150, 84, -330], mira: [40, 48, 10], fov: 36 }));
tecToma(tecT.novale - .14, 'ya no nos obliga nada', tecVa(tecT.novale, tecT.oye, { ojo: [-360, 92, -230], mira: [-90, 102, 40], fov: 38 }, { ojo: [-350, 90, -212], mira: [-90, 100, 40], fov: 38 }));
tecToma(tecT.oye, 'la esquina', tecVa(tecT.oye, tecT.oye + 1.2, { ojo: [316, 32, -280], mira: [104, 52, -30], fov: 38 }, { ojo: [290, 28, -254], mira: [106, 48, -34], fov: 38 }));
tecToma(tecT.oye + 1.15, 'mira para otro lado', tecVa(tecT.oye + 1.15, tecT.guarda, { ojo: [56, 62, -310], mira: [92, 45, 0], fov: 37 }, { ojo: [66, 60, -290], mira: [94, 45, 0], fov: 37 }));
tecToma(tecT.guarda, 'se la guarda', tecVa(tecT.guarda, tecT.hilo, { ojo: [-236, 60, -140], mira: [-186, 48, 66], fov: 38 }, { ojo: [-240, 66, -160], mira: [-176, 48, 66], fov: 38 }));
/* el inserto de la gota pasa en el llano y lloviendo: ni casas detrás (ya se han plegado) ni adoquines debajo */
INS.gota.telon = () => insGuarda('gota.llano', () => insHoja(insPixel(460, 400, (x, y) => { const n = insRuido(x, y, 60, 2), v = y / 400; let c = mixc([112, 124, 138], [188, 190, 184], clamp(v * 1.2 + (n - .5) * .5)); for (const f of [150, 262, 330]) if (Math.abs(y - f - (n - .5) * 3) < 1.6 && x % 11 < 6) c = mixc(c, [120, 98, 90], .5); if (insPunto(x, y, .1 + .26 * (1 - v))) c = shc(c, -.05); const r = (x * 4 + y) % 71, k = Math.floor((x * 4 + y) / 71); if (r < 4 && hsh(k, (y + 37 * k) >> 6) > .38) c = mixc(c, r < 2 ? [214, 230, 240] : [150, 172, 192], .62); return shc(c, insBy(x, y) * .035); }), { cell: .8, pie: [230, 372], grosor: 0, sombra: false }));
INS.gota.suelo = () => insGuarda('gota.mojado', () => insHoja(insPixel(480, 300, (x, y) => { const n = insRuido(x, y, 40, 3), n2 = insRuido(x, y, 9, 6); let c = mixc([170, 170, 162], [200, 196, 182], clamp(n * 1.3 - .2)); for (const [a, b, r] of [[96, 90, 44], [150, 214, 62], [352, 96, 56], [408, 226, 40], [236, 40, 30], [300, 246, 34]]) { const d = Math.hypot(x - a, y - b) - r * (1 + (n2 - .5) * .12); if (d < 0) c = d > -2.4 ? mixc(c, [112, 88, 80], .6) : d > -5 ? mixc(c, [120, 98, 90], .3) : shc(c, -.07); } if (insPunto(x, y, .1 + .2 * n2, 6)) c = shc(c, -.05); return shc(c, insBy(x, y) * .04); }), { cell: .7, pie: [240, 190], grosor: 0 }));
insToma(tecT.hilo + .02, 'gota', { hasta: tecT.c48, post: tormentaSK(.5).post });
tecToma(tecT.c48 - .16, 'cuarenta y ocho', () => ({ ojo: [226, 40, -300], mira: [116, 43, -24], fov: 37 }));
tecToma(tecT.c48que - .08, '¿cuarenta y ocho qué?', () => ({ ojo: [50, 74, -540], mira: [50, 50, 0], fov: 36 }));
tecToma(TEC_ALZA - .08, '¿está bajando?', tecVa(TEC_ALZA, tecT.noposible, { ojo: [120, 90, -360], mira: [96, 54, -20], fov: 39 }, { ojo: [108, 88, -334], mira: [92, 54, -20], fov: 39 }));
tecToma(tecT.noposible - .08, 'no es posible (ella)', tecVa(tecT.noposible, tecT.plic2, { ojo: [286, 52, -246], mira: [223, 46, -20], fov: 32 }, { ojo: [282, 52, -236], mira: [221, 46, -20], fov: 32 }));
tecToma(tecT.plic2 - .02, 'otra gota', () => ({ ojo: [104, 62, -210], mira: [100, 28, -30], fov: 36 }));
tecToma(tecT.c47 - .04, 'cuarenta y siete', tecVa(tecT.c47, tecT.esquina, { ojo: [30, 130, -560], mira: [10, 44, 60], fov: 40 }, { ojo: [20, 120, -520], mira: [10, 42, 60], fov: 40 }));
tecToma(tecT.esquina, 'no sale', tecVa(TEC_E, TEC_NAM, { ojo: [150, 50, -376], mira: [116, 55, -84], fov: 36.5 }, { ojo: [146, 48, -354], mira: [112, 50, -84], fov: 36.5 }));
tecToma(TEC_NAM, 'el mordisco', tecVa(TEC_NAM, tecT.agarra + .6, { ojo: [-90, 190, -350], mira: [-60, 16, -60], fov: 38 }, { ojo: [-70, 200, -370], mira: [-50, 18, -60], fov: 38 }));
tecToma(TEC_TODOS, 'todos a una', tecVa(TEC_TODOS, TEC_CORTE, { ojo: [-42, 40, -580], mira: [-38, 80, -60], fov: 39 }, { ojo: [-46, 26, -560], mira: [-40, 96, -60], fov: 41 }));
tecToma(TEC_CORTE, 'el mundo entero se levanta', tecVa(tecT.sube + 1.3, tecT.sube + 2.6, { ojo: [-520, 60, -980], mira: [-20, 200, 120], fov: 40 }, { ojo: [-400, 150, -1080], mira: [-10, 300, 300], fov: 42 }, 1.24), { post: tormentaSK(.6).post });
tecToma(tecT.sube + 2.5, 'cuelgan', t => { const e = puntoHoja(t, 1, 830); return { ojo: [-120, e.y - 150, e.z - 560], mira: [-24, e.y - 84, e.z], fov: 38, alabeo: 2 * Math.sin(t * 1.7), expo: lerp(1, 1.18, clamp((t - tecT.sube - 2.5) / 1.25)) }; }, { post: tormentaSK(.3).post });
tecToma(tecT.sube + 3.75, 'cuatro hormigas', tecVa(tecT.sube + 3.75, tecP.t1 + .1, { ojo: [-160, 420, -1240], mira: [0, 420, 600], fov: 42 }, { ojo: [-120, 430, -1180], mira: [0, 430, 600], fov: 42 }));
tecToma(tecP.t1 + .06, 'la grulla, la primera', t => { const a = tecP.t1; return travel(t, [[a + .06, { ojo: [70, 780, 20], mira: [0, 690, 760], fov: 42 }], [a + .95, { ojo: [90, 640, -20], mira: [40, 470, 760], fov: 42 }], [a + 1.5, { ojo: [80, 600, -90], mira: [40, 190, 700], fov: 43 }], [a + 2.2, { ojo: [50, 560, -200], mira: [20, 0, 330], fov: 43 }], [tecP.cae + .1, { ojo: [-30, 450, -240], mira: [-30, 0, 70], fov: 40 }], [tecT.clac, { ojo: [-30, 420, -215], mira: [-30, 0, 66], fov: 40 }]]); });
tecToma(tecT.clac - .1, '¡clac!', tecVa(tecT.clac - .1, tecT.END, { ojo: [-40, 190, -760], mira: [-20, 150, 240], fov: 42 }, { ojo: [-40, 180, -720], mira: [-20, 146, 240], fov: 42 }));

/* ---------- 9 · PARA LA MÚSICA Y PARA LA CARGA ---------- */
TMK.tec = { apoya: tecT.techo + .45, pasos: TEC_PASOS.map(a => a + .3), hojaSale: TEC_HIN[0], corre: TEC_CORRE, dobla: [tecT.guarda + .5, tecT.guarda + 1.05], cierra: tecDobleces(0).cierra, tira: TEC_TIRA, flap: [TEC_ZAS, TEC_CULO], tirones: [.24, .9, 1.58].map(a => TEC_TODOS + a), resbalon: TEC_CULO + .16, muerde: TEC_NAM, agarra: tecT.agarra + .5, sueltan: TEC_ORDEN.map(k => TEC_SUELTA[k]), posan: TEC_ORDEN.map(k => TEC_POSA[k]), pop: TEC_ORDEN.map(k => TEC_POP[k]) };
const TEC_ESTRENO = [tecT.A + .1, tecT.A + 1.6, tecT.techo + .2, tecT.techo + .8, tecT.andan + .3, tecT.clausula + .7, ...[.05, .2, .35, .5, .65, .8, .95].map(k => lerp(...TEC_CORRE, k)), tecT.mojado + .5, tecT.oye + .8, tecT.guarda + .35, tecT.guarda + .9, tecT.guarda + 1.5, tecT.c48 + .5, TEC_ALZA + .2, TEC_ALZA + 1.05, tecT.plic2 + .4, tecT.plic2 + .7, tecT.c47 + 1.7, tecT.esquina + .1, TEC_TIRA[0] + .2, TEC_ZAS + .06, TEC_TIRA[1] + .5, TEC_CULO + .05, TEC_CULO + .3, TEC_NAM - .3, TEC_NAM + .12, TEC_NAM + .5, tecT.agarra + .3, TEC_TODOS + .1, TEC_TODOS + .45, TEC_TODOS + 1.1, tecT.sube + 1, tecT.sube + 1.6, tecT.sube + 2.2, tecP.t1 + .2, tecP.t1 + .5, tecP.t1 + 1.2, tecP.cae + .3, tecP.cae + .8, tecT.clac + .12, tecT.clac + .5, tecT.clac + 1.15, ...tecAletea(tecT.sube + 2.6, 11), ...tecAletea(TEC_SUELTA.doblez + .05, 13)].sort((a, b) => a - b);
