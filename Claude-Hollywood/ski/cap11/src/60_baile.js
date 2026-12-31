/* =====================================================================
   SKI · CAPÍTULO 11 «ETIQUETA» · EL BAILE EN LA BARRA (agente D35) · prefijo bai / BAI_
   sceneBaileSK (SKBRR) · baiTiemposSK (para la música) · baiPiernaPintaSK (inserto: los pies en la barra)
   Prueba: SK_TAG=d35 node pruebas/bai.js → pruebas/out/hoja_bai*.png

   LO QUE CUENTAN LOS PLANOS Y NADIE DICE
     LA PIERNA. SKI va siempre del lado de la luz: cada vez que pasa por la raya, destello, humo y un trozo menos de cuero. Se ve tres veces en los pies: en la primera solo la puntera es negra;
     en la segunda, media caña; en la última se va lo que queda, y ese paso, por primera vez, no tiembla. A la ida el paso se le acorta (valsCorto); a la vuelta baila perfecto (vals11).
     LA MANO. Al empezar la tiende él; en el borde es ella la que tira de la suya, hacia dentro.
     EL VELO sale de esa misma pierna, se abre detrás de los dos y se cierra cuando se vuelven.
   LOS SITIOS: la pareja va por la barra (z 1000 en el perfil): el centro, en baiXSK(t), avanza un poco en cada tiempo del compás, con los pies. El giro es baiAngSK(t): el de giroSK, que en el borde
     acaba la vuelta en π (él, de espaldas a la luz; ella, mirándola por encima de su hombro). Con la última nota vuelve a caer en π.
   La cámara está quieta en todos los planos.
   ===================================================================== */
const baiClSK = (v, a = 0, b = 1) => v < a ? a : v > b ? b : v, baiTrSK = (t, a, b) => b11Tr(t, a, b);
const baiHablaSK = (q, t) => DLG.some(d => d.who === q && t >= d.t && t < d.t + (d.tw ?? 1));
/* los segundos en que la rejilla del vals para y arranca: el borde (compás 23) y la vuelta (compás 44) */
let BAI_REJ_SK = null;
function baiRejSK() { if (BAI_REJ_SK) return BAI_REJ_SK; const v = valsesSK()[2], B = SKBRR, n1 = Math.ceil((B.borde - v.t0) / v.compas) | 1, n2 = Math.round((B.volvemosE - v.t0) / v.compas) & ~1; return BAI_REJ_SK = { t0: v.t0, c: v.compas, fin: v.t0 + n1 * v.compas, otra: v.t0 + n2 * v.compas, t1: v.t1, n1, n2 }; }
/* cuántos tiempos han dado (con el avance dentro de cada uno, que se para cuando el pie está en la barra) */
const baiTpoSK = (t, a, c) => { const q = Math.max(0, (t - a) / c * 3 + 1e-6), n = Math.floor(q); return n + b11Su((q - n) * 1.5); };
function baiXSK(t) { const R = baiRejSK(); if (t <= R.t0) return 0; if (t < R.fin) return 1200 * baiTpoSK(t, R.t0, R.c) / ((R.fin - R.t0) / R.c * 3); if (t < R.otra) return 1200; if (t < R.t1) return 1200 - 840 * baiTpoSK(t, R.otra, R.c) / ((R.t1 - R.otra) / R.c * 3); return 360; }
function baiAngSK(t) { const R = baiRejSK(); if (t < R.t0) return 0; return t < R.fin ? giroSK(t) : t < R.otra ? Math.PI : t < R.t1 ? giroSK(t) : Math.PI; }
/* cuánto cuero queda, en el inserto (0 todo … 1 nada): un salto con cada destello */
const baiCueroSK = t => { const D = destellosSK(); return b11Keys([[D[1] - .02, .05], [D[1] + .35, .17], [D[7] - .02, .4], [D[7] + .4, .52], [D[11] - .02, .62], [D[11] + .55, 1]], t); };

/* =====================================================================
   1 · LOS PLANOS: [desde, nombre, encuadre, opciones]. `arriba`: el bocadillo va arriba
   ===================================================================== */
const baiEnSK = (x, alto, ancho, ty = 0) => renEncSK(x, alto, ancho, { ty });
let BAI_PL_SK = null;
function baiPlanosSK() { if (BAI_PL_SK) return BAI_PL_SK; const B = SKBRR, R = baiRejSK(), X = t => baiXSK(t); return BAI_PL_SK = [
  [B.corre, 'corre', [-190, 1320, 2.2, -86, 40, 400, -140]],
  [B.corre + 2.0, 'manga', REN_ENC_SK.trepa.manga],
  [B.corre + 3.35, 'hombro', { x: 150, y: 140, z: 1000 - 1155 * .36, zoom: 1, tx: 0, ty: 0 }, { arriba: 1 }],
  [B.tira + .95, 'brusca', [-250, 1130, 4.0, -58, 0, 300, -90]],
  [B.barra, 'sola', baiEnSK(70, 100, 420, 40)],
  [B.barra + 1.7, 'llega', baiEnSK(-60, 105, 860, 60)],
  [B.tiende, 'tiende', baiEnSK(-24, 98, 540, 122), { arriba: 1 }],
  [B.pieaire - .02, 'pie', baiEnSK(24, 20, 200, 20)],
  [B.medio - .16, 'medio', null, { arriba: 1 }],
  [B.mala - .2, 'mala', baiEnSK(-24, 98, 540, 122), { arriba: 1 }],
  [B.damano - .05, 'mano', baiEnSK(-2, 52, 190, 0)],
  [B.damano + 1.9, 'grillos', [1080, 1420, 2.5, -110, 40, 400, -150]],
  [B.musica - .17, 'condesa', [-270, 1476, 3.4, -126, -50, 500, -145]],
  [B.vals - .04, 'empieza', baiEnSK(520, 170, 1640, 80)],
  [R.t0 + 3 * R.c, 'lejos', { x: 0, y: -270, z: -220, zoom: 1, tx: 0, ty: -20 }],
  [B.quema - .18, 'quema', baiEnSK(X(B.quema + 1.2), 98, 556, 125), { arriba: 1 }],
  [B.parar + 1.25, 'pierna', null, { arriba: 1 }],
  [B.siparo - .3, 'siparo', baiEnSK(X(B.siparo + 1), 100, 560, 125), { arriba: 1 }],
  [B.vueltas, 'vueltas', baiEnSK(X(B.vueltas + 1.5), 125, 900, 70)],
  [R.t0 + 14 * R.c - .5, 'contraluz', { x: 0, y: -112, z: 480, zoom: 2.69, tx: 0, ty: 40 }],
  [B.mucho - .18, 'charla', baiEnSK(X(B.mucho + 1.8), 98, 628, 133), { arriba: 1 }],
  [B.sele - .18, 'charla', baiEnSK(X(B.sele + 1.9), 100, 540, 125), { arriba: 1 }],
  [B.nervios - .18, 'pierna', null, { arriba: 1 }],
  [B.borde - .02, 'borde', baiEnSK(1110, 120, 760, 60)],
  [R.fin + .35, 'blanco', REN_ENC_SK.fuera.borde],
  [B.demasiada - .17, 'cerrados', null, { arriba: 1 }],
  [B.velo - .02, 'sale', baiEnSK(1140, 105, 460, 40)],
  [B.velo + 2.4, 'abre', { x: 0, y: -150, z: 1120, zoom: 1, tx: 0, ty: 40 }],
  [B.velo + 4.4, 'ambar', baiEnSK(1090, 150, 900, 60)],
  [B.bombilla, 'fuera', { x: 0, y: -115, z: 976, zoom: .72, tx: 0, ty: 0 }],
  [B.bombilla + 1.7, 'bombilla', REN_ENC_SK.fuera.bombilla],
  [B.hilo - .17, 'ojos', null, { arriba: 1 }],
  [B.solohilo - .17, 'hilo', REN_ENC_SK.fuera.hilo],
  [B.esperabas - .17, 'dos', baiEnSK(1140, 104, 440, 95), { arriba: 1 }],
  [B.mira + .35, 'mira', baiEnSK(1060, 130, 800, 70)],
  [B.precioso - .17, 'precioso', null, { arriba: 1 }],
  [B.tiraun - .1, 'tira', baiEnSK(1110, 98, 480, 90), { arriba: 1 }],
  [R.otra, 'vuelven', { x: 0, y: -185, z: 780, zoom: 1, tx: 0, ty: 30 }, { arriba: 1 }],
  [R.otra + 2 * R.c, 'vuelta', baiEnSK(X(R.otra + 2.6 * R.c), 105, 620, 60)],
  [B.ocho, 'ocho', baiEnSK(880, 160, 1240, 70)],
  [B.ocho + 3 * R.c, 'ultima', null],
  [B.ocho + 5 * R.c, 'final', { x: 0, y: -150, z: 300, zoom: 1.18, tx: 0, ty: 70 }],
  [B.ultima, 'nota', baiEnSK(800, 130, 1180, 90)],
  [B.clonc, 'oscuro', baiEnSK(368, 100, 470, 60)],
  [B.reverencia + 2.28, 'mirapierna', null],
  [B.reverencia + 3.3, 'negra', null],
  [B.cae, 'cae', baiEnSK(350, -95, 960, 0)]]; }
function baiPlanoSK(t) { const L = baiPlanosSK(); let i = 0; while (i < L.length - 1 && t >= L[i + 1][0]) i++; const [a, n, q, o] = L[i], b = i < L.length - 1 ? L[i + 1][0] : SKBRR.END; return { n, q, a, b, i, e: t - a, u: baiClSK((t - a) / Math.max(.01, b - a)), ...(o || {}) }; }
const baiNombrePlanoSK = t => baiPlanoSK(t).n;

/* =====================================================================
   2 · LAS PIEZAS
   ===================================================================== */
/* EL HUMO de la bota: sale donde estaba el pie cuando salió, así que se queda atrás, por la barra. k: cuánto */
function baiHumoSK(put_, t, k, o = {}) { if (k <= 0) return; const cada = .07, n0 = Math.floor(t / cada), z = REN_BARRA_SK.Z - 6; put_(z, () => { const D = destellosSK(), c = Math.max(1, Math.round(SKI.cell * PS(z) * U)); ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0);
    for (let j = 0; j < 24; j++) { const i = n0 - j, tb = i * cada, e = t - tb, v = 1.0 + .6 * hsh(i, 311); if (e > v || tb < (o.desde ?? SKBRR.quema - .3)) continue; let g = .35; for (const d of D) if (tb >= d - .02 && tb < d + .6) g = 1; if (hsh(i, 312) > k * g) continue; const u = e / v, an = baiAngSK(tb), x = baiXSK(tb) - 26 * Math.cos(an) + (hsh(i, 313) - .5) * 16 + 9 * Math.sin(u * 5 + i), y = 5 + 60 * u * (.6 + .6 * hsh(i, 314)), p = toPx(PJ(x, -y, z)), r = Math.round(1 + 3.2 * u) * c; ctx.globalAlpha = .55 * Math.sin(Math.PI * Math.min(1, u * 1.1 + .08)); ctx.fillStyle = i % 3 ? '#8f84ac' : '#d2c8ea'; ctx.fillRect(Math.round(p[0] / c) * c - (r >> 1), Math.round(p[1] / c) * c - (r >> 1), r, r); }
    ctx.restore(); T0(); }); }
/* cuando habla Grímr, el ámbar en los ojos de la máscara */
function baiGrimrSK(R, t) { if (!R || !R.cara || R.cara[2] - CAM.z < 40) return; let g = 0; for (const d of DLG) if (d.who === 'grimr') g = Math.max(g, baiTrSK(t, d.t - .05, d.t + .15) * (1 - baiTrSK(t, d.end ?? d.t + 1, (d.end ?? d.t + 1) + .3))); if (g > .02) { const p = PJ(R.cara[0], -R.cara[1], R.cara[2]), s = PS(R.cara[2]); LGF(p[0], p[1], 30 * s, '255,170,70', .36 * g); } }
/* las cuatro, sentadas en la barra, detrás */
function baiChicasSK(t, D, o = {}) { [0, 1, 2, 3].forEach((q, i) => { const x = -168 - i * 100; damChicaSK(put, t, q, x, REN_BARRA_SK.Z, { ...D.opcSK(x, REN_BARRA_SK.Z), pos: false, sem: q * 3, dir: 1, da: 18 - i * 6, anim: 'sentadaBalcon', palida: true, ant: -.7, ...o }); }); }
/* a oscuras: un filo frío, para que se vea la pierna negra sobre lo negro */
const baiFiloSK = { luz: [{ col: [70, 60, 110], a: .3, modo: 'multiply' }], borde: [{ col: [150, 136, 226], a: .75, lado: 'izq', fuera: true }, { col: [150, 136, 226], a: .5, lado: 'arriba', fuera: true }] };
/* LA PAREJA, con su paso, su humo y su destello. o.ella, o.ski: opciones de más */
function baiParejaSK(t, D, o = {}) { const R0 = baiRejSK(), baila = t >= R0.t0 && t < R0.fin || t >= R0.otra && t < R0.t1, ida = t < R0.fin, an = baiAngSK(t) + (o.fondo ? Math.PI / 2 : 0), { fondo, humo, ...r } = o;
  const R = D.pareja({ ang: an, anim: baila ? 'vals' : 'agarrada', ...r, ski: { anim: baila ? (ida ? 'valsCorto' : 'vals11') : 'valsQuieto', pos: false, ...o.ski }, ella: { pos: false, ...(baila ? {} : { ojos: t < SKBRR.velo + 10 && t > R0.fin ? 'cierra' : undefined }), ...o.ella } });
  if (!fondo && R && R.ski) { if (t > SKBRR.quema && t < SKBRR.velo) baiHumoSK(put, t, humo ?? .9); baiGrimrSK(R.ski, t); } if (R && R.ski && R.ski.pieI) luzDestelloSK(R.ski.pieI[0], 8, R.ski.pieI[2] - 3, t, { r: 60 }); return R; }
/* EL VELO, desde la bota: detrás de los dos y delante de la luz */
function baiVeloSK(t, R, D, o = {}) { const p = R && R.ski && R.ski.pieI, u = veloSK(t); if (!p || u < .004) return; sk11VeloSK(put, t, p[0] + 6, p[2], { y: p[1], alto: 250, esc: .5, tuerce: .5, tono: undefined, luz: { x: REN_BARRA_SK.XR - p[0], y: 150, r: 90 }, zs: REN_BARRA_SK.Z + 60, ...o }); }
/* de la bota, antes que el velo, suben unos hilos de éter: por eso se sabe de dónde sale. u 0…1 */
function baiHilosSK(t, R, u) { const p = R && R.ski && R.ski.pieI; if (!p || u < .02) return; put(REN_BARRA_SK.Z + 3, () => { const c = Math.max(1, Math.round(SKI.cell * PS(p[2]) * U * .8)); ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0);
    for (let k = 0; k < 9; k++) { const s = (k - 2.5) / 6, al = 175 * baiClSK(u * 1.5 - .06 * hsh(k, 61)) * (.7 + .3 * hsh(k, 62)); for (let y = 0; y < al; y += 2.6) { const v = y / 175, x = p[0] + 6 + s * 74 * Math.pow(v, .7) + 5 * Math.sin(v * 7 + k * 2 - t * 3), q = toPx(PJ(x, -(p[1] + 3 + y), p[2])), punta = y > al - 12; ctx.globalAlpha = (punta ? 1 : .8 - .5 * v) * Math.min(1, u * 5); ctx.fillStyle = punta ? '#f0e6ff' : k % 3 === 0 ? '#b894ff' : k % 3 === 1 ? '#6a40c4' : '#2a1650'; ctx.fillRect(Math.round(q[0] / c) * c, Math.round(q[1] / c) * c, c * (v < .45 ? 3 : 2), c); } }
    ctx.restore(); T0(); }); }
/* LOS FONDOS QUE ENTRAN EN UN CORTE: colocar la ropa del armario cuesta un tirón, así que cada plano se coloca en la carga y aquí se repone (una copia) */
const BAI_BUF_SK = new Map(), BAI_SITIO_SK = { lejos: 'fondo', contraluz: 'fondo', abre: 'fondo', vuelven: 'fondo', final: 'fondo', blanco: 'fuera', fuera: 'fuera', bombilla: 'fuera', hilo: 'fuera', manga: 'trepa', hombro: 'trepa' }, BAI_CAMPOS_SK = ['A', 'S', 'F', 'P', 'fog'];
function baiReponeSK(n, i) { const G = BAI_BUF_SK.get(i); if (!G) return; const B = renBufSK(G.q); if (B.clave === G.clave || B.rw !== G.rw || B.rh !== G.rh || G.cam !== renClaveSK()) return; for (const k of BAI_CAMPOS_SK) B[k].set(G[k]); if (G.bom) { B.bom = G.bom; B.bombi = G.bombi; } B.clave = G.clave; }
function baiGuardaSK() { baiPlanosSK().forEach(([a, n, q], i) => { if (!q || Array.isArray(q)) return; const s = BAI_SITIO_SK[n] || 'perfil', t = a + .05; camSet(q); (s === 'fondo' ? renHaciaSK : s === 'fuera' ? renFueraSK : s === 'trepa' ? renTrepaSK : renBarraSK)(put, t, { items: () => {} }); const B = renBufSK(s), G = { q: s, clave: B.clave, cam: renClaveSK(), rw: B.rw, rh: B.rh }; for (const k of BAI_CAMPOS_SK) G[k] = B[k].slice(); if (s === 'fuera') { G.bom = B.bom; G.bombi = B.bombi; } BAI_BUF_SK.set(i, G); }); }
/* el salón: camSet, la luz y los personajes. f(D, A): A(x, z), la luz de cada uno */
function baiSalaSK(t, cam, f) { camSet(salCamSK(cam)); salSalonSK(put, t, { items: (p, q, D) => f(D, (x, z) => luzActorSK(x, z, t, { alto: 90 + D.suelo(x, z) })) }); }
/* los del salón, como los ha dejado «Se queman»: medio salón por el suelo y el resto mirando hacia arriba */
const baiGenteSK = () => typeof queDominoSK === 'function' ? queDominoSK() : nobReparteSK(SAL_NOBLES_SK).map(g => ({ ...g, anim: 'reposo' }));

/* =====================================================================
   3 · EL INSERTO: LOS PIES EN LA BARRA (320 × 180). La derecha ya era negra; la izquierda es de cuero, y el negro sube. t manda en todo; el un, el dos y el tres, los de valsSK
   ===================================================================== */
const BAI_BOTA_SK = { y: 118, esc: 1.12, w: 190, h: 180, x: 80 };
const baiBotaSK = (negra, tl) => uteBotaLzSK('bai|' + negra + tl, { ...BAI_BOTA_SK, talon: tl }, { ...UTE_AMB_SK.frio, ...(negra ? { negra: true, filoEter: .5 } : {}) });
function baiFondoLzSK(osc) { return uteCacheSK('baiFondo' + (osc ? 'O' : ''), () => { const [c, G] = uteLzSK(320, 180), N = [[8, 7, 16], [14, 12, 28], [24, 20, 42], [40, 34, 62], [66, 58, 92], [112, 104, 146], [176, 176, 214], [238, 244, 255]];
  /* la ropa colgada, borrosa, y la luz que entra por la derecha */
  utePixSK(G, 0, 0, 320, 180, (x, y) => { const d = 320 - x, pr = Math.floor((x + 18) / 46), dx = (x + 18) % 46 - 23, cae = y > 26 + Math.abs(dx) * .55 + 6 * hsh(pr, 3), tela = cae && Math.abs(dx) < 20 ? .1 + .09 * hsh(pr, 4) + .05 * Math.sin(dx * .7 + pr) : 0; return uteRampaSK(N, .1 + tela + (osc ? .04 : .72 * Math.exp(-d / 34) + .26 * Math.exp(-d / 150)) - .05 * Math.abs(y - 90) / 90, x, y, .9); });
  /* la barra: un tubo de latón */
  utePixSK(G, 0, 147, 320, 24, (x, y) => { const v = y >= 100 ? (y - 147) / 24 : y / 24, l = .16 + .62 * Math.exp(-Math.pow((v - .2) / .13, 2)) + .18 * Math.exp(-Math.pow((v - .8) / .1, 2)) - .18 * v + (osc ? -.2 : .34 * Math.exp(-(320 - x) / 70)); return uteRampaSK([[30, 18, 28], [66, 42, 40], [112, 76, 50], [166, 122, 66], [218, 178, 104], [250, 230, 180], [255, 252, 244]], l, x, y, .8); });
  /* los ganchos, y el cuello de los abrigos de debajo */ for (const x of [38, 122, 214, 290]) { G.fillStyle = '#2a2436'; G.fillRect(x, 142, 5, 31); G.fillRect(x - 1, 141, 7, 3); G.fillStyle = '#8c86a4'; G.fillRect(x + 3, 143, 1, 28); G.fillStyle = '#0c0a16'; G.fillRect(x - 26, 176, 58, 4); } return c; }); }
/* el bajo del vestido de Gasa y sus dos zapatillas: el paso de ella, contra el de él */
function baiBajoLzSK(f) { return uteCacheSK('baiBajo|' + f, () => { const [c, G] = uteLzSK(130, 150); utePixSK(G, 0, 0, 130, 132, (x, y) => { const v = y / 132, bo = 112 + 7 * Math.sin(x * .11 + f * 1.05) + 4 * Math.sin(x * .23 - f), m = 44 + 18 * v, d = Math.abs(x - 64 - 3 * Math.sin(v * 3 + f * 1.05) * v) / m; if (y > bo || d > 1) return null; const pl = Math.sin(x * .34 / (.6 + .4 * v) + 1.2 * Math.sin(v * 3 + f)), l = .5 + .22 * pl - .3 * d + .2 * (x / 130) + (y > bo - 3 ? .3 : 0); const a = y > bo - 3 ? 235 : y > bo - 22 ? 170 : 222; const q = uteRampaSK([[96, 76, 104], [142, 116, 138], [190, 164, 172], [226, 206, 200], [250, 238, 226], [255, 252, 248]], l, x, y, .8); return [q[0], q[1], q[2], a]; }); return c; }); }
function baiZapLzSK() { return uteCacheSK('baiZap', () => { const [c, G] = uteLzSK(40, 40); utePixSK(G, 0, 0, 40, 40, (x, y) => { const pie = Math.hypot((x - 19) / 17, (y - 34) / 5.5) < 1 && y < 38, tob = Math.abs(x - 28 + (y - 20) * .1) < 4.2 && y < 34; if (!pie && !tob) return null; return pie && y > 31 ? uteRampaSK([[120, 60, 84], [176, 92, 112], [222, 136, 146], [252, 196, 190]], .8 - (y - 30) / 10 + (x > 26 ? .2 : 0), x, y) : uteRampaSK([[120, 96, 120], [182, 156, 166], [230, 212, 206], [255, 246, 238]], .35 + (x - 24) / 14, x, y); }); return c; }); }
function baiPiernaPintaSK(t, o = {}) { const V = valsSK(t) || { n: 0, b: 0, ub: 0 }, D = destellosSK(), cu = baiCueroSK(t), limpia = t > SKBRR.ocho, p = (V.n % 2) * 3 + V.b, q1 = (p + 1) % 6, w = b11Su(V.ub * 1.25), corto = limpia ? 0 : .35 + .5 * cu; let e = 9; for (const d of D) if (t >= d && t - d < e) e = t - d;
  const pie = i => { const M = 'ID'[i] === 'IDIDID'[q1], A = SK11_PASOS_SK[p][i], C = SK11_PASOS_SK[q1][i], k = i ? 1 : 1 - .6 * corto; return { x: (A[0] + (C[0] - A[0]) * (M ? w : V.ub)) * 3.1 * k, up: M ? Math.pow(Math.sin(Math.PI * baiClSK(V.ub * 1.06)), .7) * 17 * (i ? 1 : 1 - .6 * corto) : 0, M }; }, I = pie(0), De = pie(1), osc = !!o.quieta; if (osc) { I.x = -4; I.up = 0; I.M = false; De.x = 0; De.up = 0; De.M = false; }
  uteInsertoSK(t, o, q => { const g = q.g; q.D(baiFondoLzSK(osc), 0, 0); if (!osc) uteGloSK(g, 330, 80, 150, .5 + .05 * Math.sin(t * 9), '214,226,255');
    /* ella, a la izquierda */ const f = osc ? 2 : Math.floor(t * 4 % 6), zx = osc ? 4 : 34 + .7 * De.x, zz = baiZapLzSK(); q.D(zz, zx + 4, 111 - (De.M ? 0 : .5 * I.up)); q.D(zz, zx + 34 - .5 * I.x, 111 - .6 * De.up); q.D(baiBajoLzSK(f), zx - 20, -4);
    const tl = P => uteQSK(baiClSK(P.up / 17) * .55, 5);
    /* la derecha, negra desde hace mucho */ q.D(baiBotaSK(1, tl(De)), 172 + De.x - 80, -De.up - 1);
    /* la izquierda: el cuero, y el negro que le sube */ const tiembla = !limpia && !I.M && V.ub < .7 ? Math.round(Math.sin(t * 70)) : 0, X = Math.round(118 + I.x - 80 + tiembla), Y = Math.round(-I.up), a = tl(I), L = baiBotaSK(0, a), N = baiBotaSK(1, a), y0 = 152 - cu * 172;
    /* sombra en la barra */ g.globalAlpha = .4; g.fillStyle = '#0a0612'; for (const [x, up] of [[118 + I.x, I.up], [172 + De.x, De.up]]) g.fillRect(Math.round(x - 14 + up * .5), 149, Math.round(56 - up), 3); g.globalAlpha = 1;
    const corte = x => y0 + 5 * Math.sin(x * .13 + t * 2.2) + 3.5 * Math.sin(x * .31 - t * 3.1) + 4 * (hsh(x, 5) - .5) - (x > 95 ? 10 * cu : 0);
    if (cu >= .995) q.D(N, X, Y); else for (let x = 0; x < 190; x += 2) { const y = Math.round(Math.max(0, Math.min(180, corte(x)))); if (y > 0) g.drawImage(L, x, 0, 2, y, X + x, Y, 2, y); if (y < 180) g.drawImage(N, x, y, 2, 180 - y, X + x, Y + y, 2, 180 - y); }
    /* el canto que se quema: brasas moradas, solo encima de la bota */ if (cu < .995) { const c = UTE_SK.baiCan || (UTE_SK.baiCan = uteLzSK(190, 180)), G = c[1]; G.globalCompositeOperation = 'source-over'; G.clearRect(0, 0, 190, 180); G.drawImage(N, 0, 0); G.globalCompositeOperation = 'source-in'; G.fillStyle = '#c9b4ff'; G.fillRect(0, 0, 190, 180); for (let x = 0; x < 190; x += 2) { const y = Math.round(corte(x)), h = 1 + (hsh(x, Math.floor(t * 12)) > .6 ? 1 : 0) + (e < .35 ? 2 : 0); if (y > 0 && y < 178) g.drawImage(c[0], x, y, 2, h, X + x, Y + y, 2, h); } }
    /* lo que se desprende: motas de cuero que suben y se vuelven humo */ if (osc) { g.globalCompositeOperation = 'multiply'; g.fillStyle = '#9c8cc0'; g.fillRect(0, 0, 320, 180); g.globalCompositeOperation = 'source-over'; return; } const k = cu >= .995 ? baiClSK(1 - (t - D[11] - .5) / .8) : e < 1.2 ? 1 : .4; for (let j = 0; j < 30; j++) { const vv = .8 + .7 * hsh(j, 21), u = ((t + hsh(j, 22) * 5) % vv) / vv; if (hsh(j, 23) > k) continue; const x = 118 + I.x - 16 + 46 * hsh(j, 24) + 12 * Math.sin(u * 5 + j), y = Math.max(8, y0) - 58 * u + Y, r = u < .3 ? 2 : 2 + Math.round(4 * u); g.globalAlpha = .75 * Math.sin(Math.PI * Math.min(1, u + .1)); q.R(x, y, r, r, u < .3 ? '#6a4c40' : j % 3 ? '#8c82a8' : '#d4cbe8'); } g.globalAlpha = 1;
    if (e < .45) { const bx = 118 + I.x + 40, by = 146 - I.up; if (e < .14) { g.globalAlpha = .55 * (1 - e / .14); g.fillStyle = '#ffffff'; g.fillRect(0, 0, 320, 180); g.globalAlpha = 1; } uteTinkPxSK(q, Math.round(bx), Math.round(by), e, 3.2, ['#ffffff', '#e4d4ff']); } }); }

/* =====================================================================
   4 · LA ESCENA
   ===================================================================== */
function sceneBaileSK(t) { T_TP = t; SHX = 0; SHY = 0; const B = SKBRR, R0 = baiRejSK(); t = baiClSK(t, B.A, B.END - 1e-3); const P = baiPlanoSK(t), n = P.n, Z = REN_BARRA_SK.Z; if (P.q && !Array.isArray(P.q)) { camSet(P.q); baiReponeSK(n, P.i); }
  for (const w of ['ski', 'grimr', 'condesa', 'gasa']) POS[w] = P.arriba ? H : 0;
  const perfil = (f, o = {}) => { camSet(P.q); renBarraSK(put, t, { xc: baiXSK(t), sombra: 0, ...o, items: (p, q, D) => f(D) }); };
  const uno = (D, x, o) => ski11SK(put, t, x, Z, { ...skiEstadoSK(t), ...D.opcSK(x, Z), pos: false, ...o }), ella = (D, x, o) => damGasaSK(put, t, x, Z, { ...D.opcSK(x, Z), pos: false, dir: 1, ...o });

  /* --- corre --- */
  if (n === 'corre') { const v = 6.5 * SKI.cell / .075, x = 70 - v * P.e, z = 1290; baiSalaSK(t, P.q, (D, A) => { luzSombraSK(put, x, z, t); const R = ski11SK(put, t, x, z, { ...skiEstadoSK(t), ...luzSkiSK(x, z, t), pos: false, anim: 'corre', dir: -1, recorrido: v * P.e }); luzCaraSK(R, t, { k: .42 }); nobGenteSK(put, t, baiGenteSK(), { actor: A, hacia: [x, z] }); damCondesaSK(put, t, -318, 1476, { ...A(-318, 1476), pos: false, dir: x > -318 ? 1 : -1, anim: 'dePie' }); }); return; }
  if (n === 'manga' || n === 'hombro') { camSet(P.q); renTrepaSK(put, t, { items: (p, q, D) => { const largo = 960, ll = B.abrigo + .02, u = n === 'manga' ? .1 + .2 * P.u : .44 + .1 * baiClSK((t - P.a) / (ll - P.a)), c = D.camino(u), z = REN_TREPA_SK.Z - 14, est = { ...skiEstadoSK(t), ...D.opcSK(c.x, z), pos: false, y: c.alto, sombra: false };
      if (n === 'manga' || t < ll) ski11SK(put, t, c.x, z, { ...est, anim: 'trepa', vista: 'espalda', recorrido: u * largo, dir: 1 });
      else ski11SK(put, t, c.x, z, { ...est, dir: 1, ...(t < ll + 1 ? { anim: 'abrigoEncima', t0: ll, dur: 1 } : t < B.tira ? { anim: 'conAbrigo' } : { anim: 'tiraAbrigo', t0: B.tira, dur: .8 }) }); } }); return; }
  if (n === 'brusca') { baiSalaSK(t, P.q, (D, A) => { const x = -250, z = 1130; brusca11SK(put, t, x, z, { ...A(x, z), dir: 1, pos: false, anim: P.e < .4 ? 'reposo' : 'cierraOjos' }); nobGenteSK(put, t, baiGenteSK(), { actor: A, hacia: [x, 3000] }); }); return; }

  /* --- ¿me concede este baile? Ella, en x 28; él viene por detrás de ella, de x −112 --- */
  const xE = 28, xS = b11Keys([[B.barra + 1.9, -122], [B.barra + 3.1, -78], [B.damano + .5, -78], [B.damano + 1.1, -72]], t);
  if (n === 'sola') { perfil(D => { ella(D, xE, { anim: 'enVilo', ala: .9, ojos: 'luz', ant: .8 }); }); return; }
  if (n === 'llega') { perfil(D => { baiChicasSK(t, D); ella(D, xE, { anim: 'enVilo', ala: .9, ojos: 'luz', ant: .8 }); if (t > B.barra + 1.75) uno(D, xS, t < B.barra + 3.1 ? { anim: 'andar', dir: 1, recorrido: xS + 200 } : { anim: 'reposo', dir: 1 }); }); return; }
  if (n === 'tiende') { perfil(D => { const co = t > B.concede + .5; ella(D, xE, { anim: 'enVilo', ala: .9 - .3 * baiTrSK(t, B.concede, B.concede + 1), ojos: co ? 'abiertos' : 'luz', ant: co ? .3 : .8 }); uno(D, xS, t < B.tiende + 1.5 ? { anim: 'estiraCapa', u: baiClSK((t - B.tiende - .1) / 1.35) * .999, dir: 1 } : { anim: 'tiendeMano', u: baiClSK((t - B.tiende - 1.5) / 1.3) * .999, dir: 1 }); }); return; }
  if (n === 'pie') { perfil(D => { ella(D, xE, { anim: 'pieAire', u: 1 - baiTrSK(t, B.pieaire + .45, B.pieaire + 1.7), ala: .5 }); uno(D, xS, { anim: 'tiendeMano', u: .999, dir: 1 }); }); return; }
  if (n === 'medio') { damNingunaPpSK(t, { animo: 'pregunta', dir: -1, fondo: 'barra', luz: [{ col: [150, 160, 220], a: .3, modo: 'multiply' }], borde: [{ col: [244, 248, 255], a: 1, lado: 'izq', grosor: 2 }] }); return; }
  if (n === 'mala') { perfil(D => { ella(D, xE, { anim: 'mira', dir: -1, ala: .3, ant: .1, u: .6, ojos: 'abiertos' }); uno(D, xS, { anim: 'tiendeMano', u: .999, dir: 1 }); }); return; }
  if (n === 'mano') { perfil(D => { ella(D, xE, { anim: 'daMano', atras: true, t0: B.damano + .05, ala: .3 }); uno(D, xS, { anim: 'tiendeMano', u: .999, dir: 1 }); }); return; }
  if (n === 'grillos') { baiSalaSK(t, P.q, (D, A) => { nobOrquestaSK(put, t, D.sitios.grillos, { actor: A, anim: 'miraCondesa', t0: P.a }); }); return; }
  if (n === 'condesa') { baiSalaSK(t, P.q, (D, A) => { damCondesaSK(put, t, -318, 1476, { ...A(-318, 1476), pos: false, dir: 1, ...(t < B.musica + 2.2 ? { anim: 'dePie', mira: [.4, -.8] } : { anim: 'ordena', t0: B.musica + 2.2 }) }); nobGenteSK(put, t, baiGenteSK(), { actor: A, hacia: [-318, 1476] }); }); return; }

  /* --- el vals, de ida --- */
  if (n === 'empieza') { perfil(D => { baiChicasSK(t, D); baiParejaSK(t, D); }, { sombra: 1 }); return; }
  if (n === 'lejos' || n === 'contraluz') { camSet(P.q); renHaciaSK(put, t, { items: (p, q, D) => { baiParejaSK(t, D, { fondo: 1 }); } }); return; }
  if (['quema', 'siparo', 'vueltas', 'charla', 'borde'].includes(n)) { perfil(D => { const f = t >= R0.fin; baiParejaSK(t, D, f ? { anim: 'ojosCerrados' } : {}); }, { sombra: 1 }); return; }
  if (n === 'pierna' || n === 'ultima') { baiPiernaPintaSK(t); return; }

  /* --- el borde: la luz, el velo y la bombilla --- */
  if (n === 'blanco' || n === 'fuera' || n === 'bombilla' || n === 'hilo') { camSet(P.q); renFueraSK(put, t, { velo: n === 'blanco' ? 0 : veloSK(t), items: () => {} }); return; }
  if (n === 'cerrados') { damOjosPpSK(t, { fase: 'cerrados', velo: 0 }); return; }
  if (n === 'ojos') { damOjosPpSK(t, { t0: B.hilo - .1 }); return; }
  if (n === 'precioso') { damOjosPpSK(t, { fase: 'precioso' }); return; }
  if (n === 'abre') { camSet(P.q); renHaciaSK(put, t, { veloLejos: true, items: (p, q, D) => { baiParejaSK(t, D, { fondo: 1, anim: 'ojosCerrados' }); } }); return; }
  if (['sale', 'ambar', 'dos', 'mira'].includes(n)) { perfil(D => { const ab = t > B.hilo; const R = baiParejaSK(t, D, { anim: ab ? 'maravilla' : 'ojosCerrados', ...(ab ? { ella: { ojos: 'hilo' } } : {}) }); if (n === 'sale') baiHilosSK(t, R, Math.pow(baiClSK((t - B.velo - .25) / 2), .8)); baiVeloSK(t, R, D, n === 'ambar' ? { alto: 320 } : n === 'sale' ? { u: Math.pow(veloSK(t), .55), alto: 300, esc: .8, fuerza: 1.5 } : {}); }, { sombra: 1 }); return; }
  /* ella tira de su mano, hacia dentro: el gesto del principio, al revés */
  if (n === 'tira') { perfil(D => { const k = baiTrSK(t, B.tiraun + .5, B.tiraun + 1.5), xs = 1228 - 22 * k, xg = 1172 - 44 * k; const R = uno(D, xs, { anim: 'tiendeMano', u: .999, dir: -1 }); ella(D, xg, { anim: 'tira', t0: B.tiraun + .1, dir: -1 }); baiVeloSK(t, { ski: R }, D); }, { sombra: 1 }); return; }

  /* --- la vuelta a casa --- */
  if (n === 'vuelven' || n === 'final') { camSet(P.q); renHaciaSK(put, t, { veloLejos: true, items: (p, q, D) => { baiParejaSK(t, D, { fondo: 1 }); } }); return; }
  if (['vuelta', 'ocho', 'nota'].includes(n)) { perfil(D => { if (n !== 'vuelta') baiChicasSK(t, D, { ant: -.2 }); const R = baiParejaSK(t, D); baiVeloSK(t, R, D); }, { sombra: 1 }); return; }

  /* --- se cierra. La reverencia, y se cae --- */
  if (n === 'oscuro') { perfil(D => { const xs = 388, da = 40 * baiTrSK(t, B.clonc + .25, B.clonc + 1.2), xg = 332 - da, ve = B.reverencia + 1.2; baiChicasSK(t, D); ella(D, xg, da > 0 && da < 40 ? { anim: 'anda', dir: 1, paso: -da, ala: .3, ant: .6 } : { anim: 'dePie', dir: 1, ala: .2, ant: .6 - .7 * baiTrSK(t, ve + .3, ve + 1), ojos: t > ve ? 'bajo' : 'feliz', mira: t > ve ? [.3, .9] : [.4, 0], gesto: t > ve + .5 ? 'recta' : 'sonrie' });
      uno(D, xs, { ...baiFiloSK, ...(t < B.reverencia ? { anim: 'inmovil', dir: -1 } : { anim: 'reverencia', u: baiClSK((t - B.reverencia) / 2.3) * .999, dir: -1 }) }); }, { velas: .1, rendija: 0 }); return; }
  /* lo ve ella: le mira la pierna y se le caen las antenas. No lo dice nadie */
  if (n === 'mirapierna') { damEducadoPpSK(t, { k: 0, fondo: 'barra', habla: false, dir: 1, luz: [{ col: [150, 128, 190], a: .5, modo: 'multiply' }], borde: [{ col: [150, 136, 226], a: .7, lado: 'der', grosor: 2 }] }); return; }
  if (n === 'negra') { baiPiernaPintaSK(t, { quieta: 1 }); return; }
  /* cae */ perfil(D => { const e = t - B.cae, xs = 388, c = Math.max(0, e - .62), y = -.5 * 2100 * c * c; ella(D, 292, { anim: 'dePie', dir: 1, ala: .15, ant: -.8, ojos: 'triste', mira: [.4, .9] }); baiChicasSK(t, D); uno(D, xs, { ...baiFiloSK, anim: 'seCae', u: baiClSK(e / .95) * .999, dir: -1, y, z: 0, sombra: false, zs: Z - 20 }); }, { velas: .1 });
  { const k = baiTrSK(t, B.END - .42, B.END - .06); if (k > 0) { T0(); ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = k; ctx.fillStyle = '#05040a'; ctx.fillRect(0, 0, W, H); ctx.restore(); T0(); } }
}

/* =====================================================================
   5 · PARA LA MÚSICA Y LA CARGA
   ===================================================================== */
/* SKBRR: corre (cada zancada, y luego cada agarrón al subir por la manga) · abrigo (le cae encima) · tira (se lo quita) · barra (sus pasos por la barra, hasta ella) · damano (se tocan las manos)
   pasos (cada tiempo del vals, de compás en compás: el un, el dos y el tres, ida y vuelta) · clonc · reverencia (se dobla) · cae (se despega de la barra) */
function baiTiemposSK() { const B = SKBRR, R = baiRejSK(), corre = [], pasos = []; for (let t = B.corre + .1; t < B.corre + 2; t += .225) corre.push(t); for (let t = B.corre + 2.15; t < B.abrigo - .1; t += .34) corre.push(t);
  for (const [a, b] of [[R.t0, R.fin], [R.otra, R.t1]]) for (let k = 0; k < Math.round((b - a) / R.c * 3); k++) pasos.push(a + k * R.c / 3);
  return { SKBRR: { corre, abrigo: B.abrigo + .06, tira: B.tira + .1, barra: [2.05, 2.45, 2.85, 3.2].map(d => B.barra + d), damano: B.damano + .85, pasos, clonc: B.clonc, reverencia: B.reverencia + .25, cae: B.cae + .62 } }; }
/* el vals tal como se ve: SKI con su pierna de cada momento (también el brazo que pinta por delante de ella) y Gasa con las manos en las de él, a la ida, en el borde y a la vuelta */
function baiHornoSK() { const R = baiRejSK(), z = CAM.z + 600, nada = () => {}, paso = R.c / 12, hechos = new Set(); for (let t = R.t0 + paso / 2; t < R.t1; t += paso) { if (t > R.fin && t < R.otra) { t = R.otra - paso / 2; continue; } const ida = t < R.fin, v = valsSK(t), k = [ida, Math.round(piernaSK(t) * 16), t >= SKBRR.quema, v.n % 2, v.b, Math.min(3, Math.floor(v.ub * 4 + 1e-6))].join(); if (hechos.has(k)) continue; hechos.add(k); damParejaSK(nada, t, 'gasa', CAM.x || 0, z, { ang: baiAngSK(t), anim: 'vals', habla: false, luzElla: { ala: .75 }, ski: { anim: ida ? 'valsCorto' : 'vals11', pos: false }, ella: { pos: false } }); }
  for (const anim of ['ojosCerrados', 'maravilla']) for (let i = 0; i < 28; i++) damParejaSK(nada, SKBRR.velo + i * .085, 'gasa', CAM.x || 0, z, { ang: Math.PI, anim, habla: false, luzElla: { ala: .75 }, ski: { anim: 'valsQuieto', pos: false }, ella: { pos: false, ojos: anim === 'maravilla' ? 'hilo' : 'cierra' } }); }
LOAD_SK.push(['Ensayando el vals de la barra…', () => baiHornoSK()],
  ['Colgando la ropa, plano a plano…', () => baiGuardaSK()],
  ['Lustrando la barra…', () => { baiFondoLzSK(); baiFondoLzSK(1); for (let f = 0; f < 6; f++) baiBajoLzSK(f); baiZapLzSK(); for (let k = 0; k <= 5; k++) { const a = uteQSK(k / 5 * .55, 5); baiBotaSK(0, a); baiBotaSK(1, a); } }]);
