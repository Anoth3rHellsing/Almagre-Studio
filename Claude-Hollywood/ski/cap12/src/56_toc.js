/* =====================================================================
   SKI · CAPÍTULO 12 «EL ANTERIOR» · 5 TOC, TOC (SKTOC, 120 s) · director de escenas D40 · prefijo toc / TOC_
   La idea: LA MANO LO SABE Y ÉL NO. Tres partes, y en cada una manda algo que no habla:
     1 · la mano. Se levanta sola, se para (como quien se acuerda) y cruza. SKI se queda atrás, mirándola ir: es de otro. Los dos golpes se ven enteros en la concha; la cara de Doña Calma se entera medio segundo tarde,
         como todo aquí, y desde ahí no se corta hasta que se cierra «Está abierto». El comedor parado se enseña después, de lejos: una mano negra tendida y nadie que respire.
     2 · la cuchara. SKI confiesa y la cámara no le mira a él: mira la cuchara en la mesa y a quien le escucha. Nadie se enfada.
     3 · la plata. A pantalla completa. Del dibujo se sale a la mesa de verdad (es la misma, y nadie ha empezado), a la mano de SKI en la garganta (del embozo para abajo: la cara, no) y a Doña Calma, que la ve y no dice nada.
   Cómo está hecho: una lista de planos (tocPlanosSK: [desde, nombre, encuadre, opciones]) y la cámara quieta. Los que empiezan por mayúscula son a pantalla completa: de K23 (caras), K25 (insertos) y K26 (la plata).
   SKI, sentado en su taburete (el puesto 7); Doña Calma, enfrente. Desde la plata, los dos de pie junto a la pared oscura: él, siempre con la cal detrás.
   Los instantes finos, para la música: tocTiemposSK() (al final).
   ===================================================================== */
const tocU = (t, a, b) => clamp((t - a) / Math.max(1e-3, b - a)), tocEn = (t, a, b) => t >= a && t < b, tocS = u => { u = clamp(u); return u * u * (3 - 2 * u); };
const tocGolpesSK = () => toquesSK().filter(q => q.sitio === 'calma').map(q => q.t);
const TOC_TARDE_SK = .98;   /* cuánto tarda la cara en enterarse, desde el primer golpe: el corte cae ,06 antes */
const TOC_PARED_SK = [-41, -330, 420, 520, 3.3, -168, 0, -150], TOC_OYEN_SK = [-14, -60, 440, 420, 3, -112, 30, -120];
function tocPlanosSK() { const T = SKTOC, g = tocGolpesSK()[0]; return [
  [T.A, 'aire', 'comedor.tocCerca'],
  [T.sube - .1, 'sube', [-152, 252, -78, 340, 5, -100, 20, -116], { sin: 'calma', brazo: 1 }],
  [T.sube + 2.25, 'cruza', [-90, 236, 6, 290, 4.3, -108, 30, -122], { brazo: 1 }],
  [g - 1.35, 'Espera'],
  [g - .62, 'Nudillos'],
  [g + TOC_TARDE_SK - .06, 'Abierto'],
  [T.abiertoE + .3, 'parada', [-88, 236, 10, 460, 2.7, -110, 40, -140], { brazo: 1 }],
  [T.recoge + .55, 'Recoge'],
  [T.nose - .2, 'nose', [-150, 246, -84, 340, 3.5, -92, 30, -116], { sin: 'calma' }],
  [T.sabe - .1, 'sabe', 'comedor.calmaCerca', { sin: 'ski' }],
  [T.cuchara - .65, 'saca', 'comedor.toc'],
  [T.cuchara + .45, 'Cuchara'],
  [T.nosoyyo - .15, 'nosoyyo', [0, 240, -30, 260, 5.8, -78, 62, -132], { sin: 'ski' }],
  [T.porlasopa - .2, 'Escucha'],
  [T.porlasopaE + .15, 'nadie', 'comedor.quietos'],
  [T.dedonde - .2, 'dedonde', 'comedor.toc'],
  [T.yel - .2, 'Yel'],
  [T.tarda - .1, 'tarda', [-150, 246, -84, 340, 3.5, -92, 30, -116], { sin: 'calma' }],
  [T.depie - .2, 'depie', [-12, 226, 98, 340, 4, -116, -30, -128], { sin: 'ski' }],
  [T.solo - .2, 'solo', [-86, 236, 0, 460, 2.35, -112, 10, -140]],
  [T.buenoE + .06, 'Endereza'],
  [T.lagente - .15, 'Gente'],
  [T.plata - .18, 'plata', TOC_PARED_SK],
  [T.plata + 2.1, 'Nina', null, { lado: 'arriba' }],
  [T.cuantotiempo - .2, 'cuanto', TOC_OYEN_SK],
  [T.unatarde - .2, 'tarde', TOC_PARED_SK, { lado: 'arriba' }],
  [T.orillas - .15, 'Hombre'],
  [T.mesaplata - .1, 'mesa', [-14, 40, 0, 430, 2.4, -84, 40, -330]],
  [T.ledolia - .2, 'dolia', TOC_OYEN_SK],
  [T.sinruido - .2, 'Dijo'],
  [T.sinruido + 2.6, 'garganta', [-14, -34, 440, 420, 4.3, -100, 30, -120]],
  [T.garganta + .15, 'Garganta'],
  [T.garganta + 2.3, 'Ve'],
  [T.sefue - .2, 'sefue', [-41, -330, 420, 520, 3.3, -168, -56, -150]],
  [T.sefue + 3.2, 'Seva']]; }
function tocPlanoSK(t) { const L = tocPlanosSK(); let i = 0; while (i < L.length - 1 && t >= L[i + 1][0]) i++; const [a, n, A, o] = L[i]; return { n, a, b: i < L.length - 1 ? L[i + 1][0] : SKTOC.END, A, i, e: t - a, ...(o || {}) }; }

/* ---- quién está y qué hace ---- */
/* la mano (0…1): tiembla, sube, se para a la altura de los ojos de SKI (de quién es) y cruza la mesa sin prisa */
const tocManoUSK = t => { const s = SKTOC.sube; return b12Keys([[s, 0], [s + .45, .14], [s + .75, .12], [s + 1.65, .52], [s + 2.35, .55], [s + 3.75, 1]], t); };
function tocSkiSK(P, t, D) { const T = SKTOC, S = D.sitios, g = tocGolpesSK(), mesa = t < T.plata - .5, [x, z] = mesa ? D.v(236, -86) : tocLugSK(D, 'ski'), hacia = mesa ? S.calma : D.v(...TOC_LUG_SK.mira), dir = hacia[0] >= x ? 1 : -1, AL = 66; let q = { anim: 'sentado12', dir };
  if (t < T.sube) q = { anim: 'cogeAire', dir, t0: T.A + .35 };
  else if (t < g[0] - .35) q = { anim: 'manoSube', dir, manoU: tocManoUSK(t), alcance: AL };
  else if (t < T.recoge) q = { anim: 'toca', dir, alcance: AL };
  else if (t < T.cuchara - .65) q = { anim: 'recogeMano', dir, t0: T.recoge + .9, alcance: AL };
  else if (t < T.cuchara + 1.6) q = { anim: 'ponCuchara', dir, t0: T.cuchara - .6 };
  else if (tocEn(t, T.tarda - .2, T.depie - .2)) q = { anim: 'miraArriba', dir };
  if (!mesa) q = tocEn(t, T.sinruido + 2.6, T.sefue + 40) ? { anim: 'garganta', sentado: 0, dir, t0: T.sinruido + 3.7 } : { anim: 'reposo', dir };
  const R = ski12SK(P, t, x, z, { ...skiEstadoSK(t), ...D.opcSK(x, z), ...q }); if (R && R.cara && typeof luzCaraSK === 'function') luzCaraSK(R, t, { k: .35 }); return R; }
/* EL BRAZO, POR ENCIMA DE LA MESA: el tablero se pinta entero por delante de quien está detrás de su borde, y se comía la mano. Se vuelve a pintar a SKI, solo lo que queda más alto que el mantel */
function tocBrazoSK(P, t, D) { const [x, z] = D.v(236, -54), p = pxFoot(x, D.altoMesa + 5, z), dir = D.sitios.calma[0] >= D.sitios.ski[0] ? 1 : -1; tocSkiSK((zz, f) => D.putMesa(zz, () => { ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.beginPath(); ctx.rect(dir > 0 ? p[0] : 0, 0, dir > 0 ? W - p[0] : p[0], p[1]); ctx.clip(); T0(); f(); ctx.restore(); }), t, D); }
const TOC_LUG_SK = { ski: [-20, 430], calma: [-170, 400], mira: [-420, 440] };   /* junto a la pared de la plata, en la planta */
const tocLugSK = (D, k) => D.v(...TOC_LUG_SK[k]);
function tocCalmaSK(P, t, D, o = {}) { const T = SKTOC, S = D.sitios, g = tocGolpesSK(), mesa = t < T.plata - .5, [x, z] = mesa ? S.calma : tocLugSK(D, 'calma'), hacia = mesa ? S.ski : D.v(...TOC_LUG_SK.mira), dir = hacia[0] >= x ? 1 : -1; let q = { anim: 'esperaRespuesta', dir };
  if (tocEn(t, g[0], T.abierto)) q = { anim: 'inmovil', t0: g[0], dir }; else if (tocEn(t, T.abierto, T.sabe - .1)) q = { anim: 'abierto', dir }; else if (tocEn(t, T.sabe - .1, T.cuchara + 1)) q = { anim: 'miraMano', t0: T.sabe - .1, dir };
  else if (tocEn(t, T.cuchara + 1, T.dedonde)) q = { anim: 'sabida', dir }; else if (t < T.endereza && t >= T.dedonde) q = { anim: calHablaTocSK(t) ? 'hablaMesa' : 'sentada', dir }; else if (mesa && t >= T.endereza) q = { anim: 'sabida', dir };
  if (!mesa) q = { anim: 'dibuja', dir, ...(o.mano ? { mano: o.mano } : { i: 3 }) };
  return calmaSK(P, t, o.x ?? x, o.z ?? z, { ...D.opcSK(x, z), ...q, ...(o.q || {}) }); }
const calHablaTocSK = t => DLG.some(d => d.who === 'calma' && t >= d.t && t < d.t + (d.tw ?? 1));
/* el dibujo, en su pared */
const tocMuralSK = (P, t, D) => { let M = null; for (const d of [-.6, .6]) M = plaMuralSK(P, t, { a: D.plata.a, b: D.plata.b, z: D.plata.z, alto: 172 + d, ancho: D.plata.ancho, luz: d > 0 }); return M; };
/* la cuchara, en su hueco: delante del sitio de SKI */
const tocCucharaSK = D => { const [x, z] = D.v(246, -34); utlCucharaSK((a, f) => D.putMesa(a, f), x, D.altoMesa + 3, z, { ang: TOC_ANG_SK }); }, TOC_ANG_SK = .12;
/* los de la casa: del fondo de la mesa, y de charla hasta el primer golpe. Después, ni un pelo */
const TOC_CASA_SK = [[-236, 128, 3], [-168, 150, 11], [-101, 130, 7], [-34, 152, 24], [-338, -20, 9]];
function tocCasaSK(P, t, D, o = {}) { const g = tocGolpesSK()[0], L = TOC_CASA_SK.map(([x, z, q], i) => { const [X, Z] = D.v(x, z), [hx, hz] = D.v(...(o.hacia || [236, 0])); return { q, x: X, z: Z, dir: hx >= X ? 1 : -1, hacia: [hx, hz], anim: t < g ? 'charla' : 'para', sem: i }; }).filter(q => q.z - CAM.z > 300); hspGenteSK(P, t, L, { actor: (x, z) => D.opcSK(x, z) });
  const [hx, hz] = D.sitios.huesped; if (hz - CAM.z > 400) hspHuespedSK(P, t, hx, hz, { ...D.opcSK(hx, hz), anim: 'mira', dir: D.v(236, 0)[0] >= hx ? 1 : -1 }); }

/* en los primeros planos ella se sube un poco, para que el bocadillo no le tape la boca; lo que queda debajo es la mesa, desenfocada, en la misma rejilla de 320 × 180 */
let TOC_MANTEL_SK = null;
function tocMantelSK() { if (!TOC_MANTEL_SK) { const c = mk(320, 26), g = c.getContext('2d'), R = [[132, 92, 70], [168, 124, 92], [196, 154, 116], [214, 176, 136]]; for (let y = 0; y < 26; y++) for (let x = 0; x < 320; x++) { const b = [0, 8, 2, 10, 12, 4, 14, 6, 3, 11, 1, 9, 15, 7, 13, 5][(y & 3) * 4 + (x & 3)] / 16, borde = 5 + 3 * Math.pow((x - 160) / 160, 2); if (y < borde - 3 + 3 * b) continue; const v = .9 - Math.abs(x - 96) / 330 - (y - 5) / 46; g.fillStyle = cssc(R[Math.max(0, Math.min(3, Math.floor(v * 3.4 + b)))]); g.fillRect(x, y, 1, 1); } TOC_MANTEL_SK = c; }
  const e = Math.max(1, Math.ceil(Math.max(H / 180, W / 320) - .01)); ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.imageSmoothingEnabled = false; ctx.drawImage(TOC_MANTEL_SK, Math.round(W / 2) - 160 * e, Math.round(H / 2) + 64 * e, 320 * e, 26 * e); ctx.restore(); T0(); }

/* LA MANO EN LA GARGANTA: del embozo para abajo (la cara, no). La izquierda, la de carne, tres dedos donde estaría la voz. Está quieta: él no se ha enterado */
function tocCuelloLzSK() { return utlCacheSK('tocCuello', () => { const [c, g] = utlLzSK(320, 180), N = [[11, 10, 17], [19, 17, 27], [30, 27, 40], [44, 40, 56], [64, 58, 78], [96, 86, 106]], V = [[24, 12, 38], [42, 22, 64], [64, 36, 94], [92, 56, 126], [130, 90, 160]];
  utlPixSK(g, 0, 0, 320, 180, (x, y) => { const X = x - 172, cap = 88 - 26 * Math.pow(y / 58, 2), rui = (hsh(x, y) - .5) * .06;
    if (y < 58 && Math.abs(X) < cap) { const bo = 44 + 10 * (1 - Math.pow(X / 62, 2)); if (y > bo) return N[0]; const v = Math.abs(X) / cap; return utlRampaSK(N, .46 - .3 * X / 88 * .5 + .16 * Math.sin(X * .11 + y * .03) - .1 * v * v + (y > bo - 4 ? .2 : 0) + rui, x, y, .8); }
    if (y >= 50 && y < 92 && Math.abs(X) < 30 + (y - 50) * .5) { const f = Math.sin(y * .42 + Math.abs(X) * .06); return utlRampaSK(V, .34 + .2 * f - X / 260 - (y < 62 ? .24 : 0) + rui, x, y, .8); }
    const ho = 74 + 34 * Math.pow(Math.abs(X) / 120, 1.7); if (y < ho) return null;
    const so = Math.abs(X) - (y - 74) * .42; if (so < 9 && y > 84) return utlRampaSK(V, .3 + .16 * Math.sin(X * .22) - (so < 2 ? .16 : 0) + rui, x, y, .8);
    return utlRampaSK(N, .36 - X / 420 + .17 * Math.sin(X * .075 + y * .02 + Math.sin(y * .03)) + (y - ho < 3 ? .28 : 0) + (so < 13 ? .2 : 0) + rui, x, y, .8); }); return utlContornoSK(c, [8, 6, 14]); }); }
function tocGargantaSK(t) { const u = Math.round(Math.sin(t * 1.3) * .8); utlInsertoSK(t, {}, q => { const g = q.g; q.D(utlFondoLzSK('posada')); q.D(tocCuelloLzSK(), 0, u); utlMotasSK(q, 41, 18, '#ffe8b0', .45);
  const M = utlManoSkiSK('I', 'garganta', 'dorso', { x: 94, y: 134, esc: 1.35, rot: -2.2, f: [.16, .2, .3, .44], ab: .55, pf: .25, pa: 6 }, 'calido'); utlSombPiezaSK(q, M, 0, u, 4); q.D(M, 0, u); }); }

/* ---- la escena ---- */
function sceneTocSK(t) { const T = SKTOC, P = tocPlanoSK(t), g = tocGolpesSK();
  if (P.n === 'Espera') calAbiertoPpSK(t, { t0: g[0] + TOC_TARDE_SK, ab: T.abierto });
  else if (P.n === 'Abierto') calAbiertoPpSK(t, { t0: g[0] + TOC_TARDE_SK, ab: T.abierto });
  else if (P.n === 'Nudillos') utlNudillosPintaSK(t, { cual: 'calma' });
  else if (P.n === 'Recoge') utlRecogePintaSK(t);
  else if (P.n === 'Cuchara' || P.n === 'Endereza') utlMesaPintaSK(t);
  else if (P.n === 'Escucha') { calLaGentePpSK(t, { k: P.e < 2.6 ? 0 : 1, sube: -52 }); tocMantelSK(); }
  else if (P.n === 'Yel') { calLaTraePpSK(t, { brilla: 1, sube: -52 }); tocMantelSK(); }
  else if (P.n === 'Gente') { calLaGentePpSK(t, { k: 2, sube: -52 }); tocMantelSK(); }
  else if (P.n === 'Dijo') calLaGentePpSK(t, { k: 1 });
  else if (P.n === 'Garganta') tocGargantaSK(t);
  else if (P.n === 'Ve') calLaGentePpSK(t, { k: 0 });
  else if (P.n === 'Nina' || P.n === 'Hombre' || P.n === 'Seva') plaLienzoSK(t);
  else { camSet(cmdCamSK(P.A)); const pared = t >= T.plata - .5;
    cmdComedorSK(put, t, { sinTaburete: pared ? [] : [15], items: (Q, t, D) => {
      if (pared) { if (P.n === 'mesa') { tocCucharaSK(D); tocCasaSK(Q, t, D, { hacia: [-380, 400] }); return; } const M = tocMuralSK(Q, t, D); const [cx, cz] = tocLugSK(D, 'calma'), pu = t < T.plata + 3 && M.punta; tocCalmaSK(Q, t, D, pu ? { x: pu[0] + 62, z: pu[2] - 60, mano: [pu[0] + 4, pu[1]] } : { x: cx, z: cz }); tocSkiSK(Q, t, D); return; }
      if (t >= T.cuchara + 1) tocCucharaSK(D);
      if (P.sin !== 'ski') { tocSkiSK(Q, t, D); if (P.brazo) tocBrazoSK(Q, t, D); } if (P.sin !== 'calma') tocCalmaSK(Q, t, D);
      if (P.n === 'cruza' || P.n === 'parada') { const [x, z] = D.v(-300, -170), quieto = Math.min(t, g[0]); hspEnseguidaSK(Q, quieto, x, z, { ...D.opcSK(x, z), anim: 'bandeja', dir: 1, habla: false }); }
      if (P.n === 'nadie' || P.n === 'parada') { const [x, z] = D.sitios.brusca; brusca12SK(Q, t, x, z, { ...D.opcSK(x, z), anim: 'lumbre', dir: 1 }); } tocCasaSK(Q, t, D); } }); }
  const y = P.lado === 'arriba' ? H : 0; for (const w of ['ski', 'calma', 'grimr']) POS[w] = y; }

/* ---- la carga y los tiempos ---- */
/* tres cuadros de cada plano (decorado, posturas y luz) para que el corte no se note; en los que se mueven, uno cada poco */
function tocCargaSK(de, a) { const pos = POS, cam = { ...CAM }, L = tocPlanosSK(); POS = {}; try { L.forEach((P, i) => { if (i < de || i >= a) return; const b = i + 1 < L.length ? L[i + 1][0] : SKTOC.END, d = b - P[0], n = TOC_MUEVE_SK[P[1]] || 0, F = [.02, .55 * d, .92 * d]; for (let k = 1; k < n; k++) F.push(k / n * d); for (const e of F) { luzEmpiezaSK(P[0] + e); sceneTocSK(P[0] + e); luzCierraSK(P[0] + e); } }); } finally { POS = pos; Object.assign(CAM, cam); luzEmpiezaSK(0); } }
const TOC_MUEVE_SK = { sube: 8, cruza: 7, Nudillos: 8, Abierto: 12, Recoge: 14, Cuchara: 12, Endereza: 8, saca: 5, garganta: 6, plata: 6 };
LOAD_SK.push(['Dejando la cuchara en la mesa…', () => tocCargaSK(0, 14)], ['Limpiando la plata…', () => tocCargaSK(14, 99)]);
/* para 65_musica.js */
function tocTiemposSK() { const T = SKTOC; return { SKTOC: { cuchara: T.cuchara + 1, endereza: T.endereza + .3, mano: [T.plata, T.plata + 2.4] } }; }
