/* =====================================================================
   SKI · CAPÍTULO 5 «LOS HUECOS» · ESCENAS 1 A 3 (director D1) · prefijo inv, sufijo SK
   sceneInventarioSK (SKINV)  Donde lo dejó el capítulo 4: el pasillo de los frascos (almFrascosSK), SKI de pie con la huella DENEGADO recién puesta,
     Brusca y Pliego detrás; nada brilla. Con t < SKINV.A pinta su primer cuadro, quieto (el iris de la cabecera se abre sobre él). Grímr: «Cerrado por
     inventario»; Pliego abre la tapa, encantado. SKI mira alrededor por primera vez y da dos pasos (otra huella); el plano de los CINCO recipientes
     detrás de él, enfocados para el público, mientras él mira hacia el otro lado. CONTRAPLANO: la sala de las baldas vacías (almVaciasSK): Brusca
     arranca una etiqueta en blanco y se la come; «Para lo que falta» sobre la calle de estanterías que se pierde en la niebla; SKI se apoya con
     chulería en el canto de la primera estantería, CLAC, el susto, y EL DOMINÓ (domCaeSK): el plano de la escena es desde detrás de los cuatro,
     viendo cómo se van hacia la niebla; después, desde arriba, las caras; la nube de polvo que les llega; las pelusas que ya asoman.
   scenePartidaSK (SKPAR)     En la misma sala, con la fila caída detrás: el recuento como en el sastre (SKI en cruz; Grímr canta; Pliego toca cada
     partida con la punta de la lengua: pliegoLenguaSK 'mide' con chispa en cada «Presente.»); el ping-pong Grímr/Pliego; SKI contándose los dedos;
     los dos «Silencio.» a la vez; SKI se mira el pie y, en inserto, la suela (suelaSK); la pisada deja otra huella; Pliego con la pluma en alto
     (la pausa); SKI, agachado desde hace rato, no ha oído nada; «Hace frío» con el golpe de runas en plano corto; la baba: el rastro brillante
     sale de sus pies y se va por el pasillo hacia la derecha (el dominó se fue hacia el fondo); echan a andar.
   scenePaseoSK (SKPAS)       Travelling por las baldas vacías siguiendo a SKI, con sus huellas DENEGADO detrás y el rastro al lado; las pelusas
     asoman bajo las baldas; una sale, huele una huella, la lee (respingo) y la rodea (huePelHueleSK). CORTE a las cajas con runas (almCajasSK):
     llegan en travelling; SKI abre una caja (la de K1 en el suelo, en R.sitio.caja, por detrás de él: se le ven las manos), el inserto de dentro
     (bota, cuchara, papel); Pliego prueba el papel con la lengua; el contrato de mercenario; Brusca estira el cuello y SKI le pone la mano
     («Ese no.»); se miran; guarda el papel y cierra; Brusca, digna, se come la etiqueta de la caja. Por encima del hombro de SKI, al fondo de la
     calle, la figura negra en la balda alta (o.hueco); «Hace frío». SKI se para y escucha (plano corto): el clac suena ahora POR DELANTE: al fondo
     del pasillo, muy lejos, una nube de polvo en cada clac.
   Lo de otros: E1 (26_almacen.js: almFrascosSK, almVaciasSK, almCajasSK, ALM_ENC_SK, almCamSK, almPolvoSK) · E2 (27_domino.js: domCaeSK) · K1
   (16_huecos.js: huePelusaSK, huePelHueleSK, hueUtilSK, hueInsertoPintaSK) · K2 (skiSK, monstruoSK 'brusca', seresSK 'pliego', pliegoLenguaSK,
   suelaSK, huellaSK, recRastroSK) · continuidad: skiEstadoSK, dominoSK (05_base.js). Todo con guarda (typeof) donde la pieza es de otro.
   Los instantes para la música y el sonido: invTiemposSK() (al final del archivo).
   ===================================================================== */
const invTSK = (t, a, b) => clamp((t - a) / Math.max(1e-3, b - a));
/* el plano que toca: K = [[t0, 'nombre', empuje], …] → { n, a, b, k, u } */
function invPlanoSK(t, K) { let i = 0; while (i < K.length - 1 && t >= K[i + 1][0]) i++; const a = K[i][0], b = i < K.length - 1 ? K[i + 1][0] : a + 6;
  return { n: K[i][1], a, b, k: K[i][2] ?? 1.03, i, u: clamp((t - a) / Math.max(.01, b - a)) }; }
/* la cámara del plano: C[n] = encuadre de E1 ([x, z, ps, yc, sy, cz, cy (, tx)]), una función (t, P) que lo da, o una cámara; con un empuje lento hasta el corte */
function invCamSK(t, P, C) { let c0 = C[P.n]; if (typeof c0 === 'function') c0 = c0(t, P); const c = Array.isArray(c0) ? almCamSK(c0) : c0, k = lerp(1, P.k, sm(P.u));
  return { ...c, zoom: c.zoom * k, ty: (c.ty ?? 0) * k, tx: (c.tx ?? 0) * k }; }
/* la línea de DLG que se está diciendo (con su cola), si se está escribiendo y cuánto brilla Grímr (0…1) */
function invLineaSK(who, t, cola = .2) { for (const d of DLG) if (d.who === who && t >= d.t - .05 && t < (d.end ?? d.t + 1) + cola) return d; return null; }
function invHablaSK(who, t) { for (const d of DLG) if (d.who === who && t >= d.t && t < d.t + (d.tw ?? 1)) return true; return false; }
function invGrimrSK(t) { let h = 0; for (const d of DLG) if (d.who === 'grimr' && t >= d.t - .1 && t < (d.end ?? d.t + 1) + .35) h = Math.max(h, invTSK(t, d.t - .1, d.t + .1) * (1 - invTSK(t, d.end ?? d.t + 1, (d.end ?? d.t + 1) + .35))); return h; }
/* lo que anda cada uno en un segundo (cm), al paso de su animación */
function invVelSK(id, anim, def) { const d = typeof pasoSK === 'function' ? pasoSK(id, anim, 1) : 0; return d > 1 ? d : def; }
/* una onomatopeya en letra pixel, en un punto del mundo (x, alto, z): sube un poco y se va */
function invOnoSK(s, t, t0, x, h, z, o = {}) { const a = t - t0, dur = o.dur ?? .8; if (!s || a < 0 || a > dur || z - CAM.z < 15 || typeof pxText !== 'function') return; const p = toPx(PJ(x, -(h + a * (o.sube ?? 22)), z)), u = PS(z) * U;
  const px = Math.max(Math.max(2, Math.round(H / 180 * (o.k ?? 1))), Math.min(Math.round(H / 46 * (o.max ?? 1)), Math.round(u * 2.1 * (o.k ?? 1) * (1 + .6 * Math.exp(-a * 12))))), w = s.length * 6 * px - px;
  ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = clamp((dur - a) / .18) * clamp(a / .03) * (o.a ?? 1); ctx.translate(Math.round(clamp(p[0], w / 2 + 8, W - w / 2 - 8)), Math.round(Math.max(p[1], 9 * px))); ctx.rotate(o.rot ?? -.08);
  for (let pas = 0; pas < 2; pas++) for (let i = 0; i < s.length; i++) { if (s[i] === ' ') continue; const by = Math.round((hsh(i, Math.floor(t * 20)) - .5) * 1.4) * px * (a < .25 ? 1 : 0), xx = -w / 2 + i * 6 * px, yy = by - 7 * px;
    if (!pas) for (const [dx, dy] of [[1, 1], [-1, 0], [1, 0], [0, -1], [0, 1]]) pxText(ctx, s[i], xx + dx * px, yy + dy * px, px, o.sombra ?? '#1a1a22'); else pxText(ctx, s[i], xx, yy, px, o.col ?? '#f4efe2'); }
  ctx.restore(); T0(); }
/* SKI, siempre con la continuidad del capítulo (skiEstadoSK, que ya trae el golpe de runas de «Hace frío»), la luz del sitio (D.opcSK), la cara de
   su línea y los ojos de Grímr encendidos mientras habla la máscara. Anota POS.ski y POS.grimr. */
function invSkiSK(put_, t, x, z, D, o = {}) { if (typeof skiSK !== 'function') return null; const q = skiEstadoSK(t, D && D.opcSK ? D.opcSK(x, z, o) : o);
  if (q.expr === undefined) { const d = invLineaSK('ski', t, .3); if (d && d.face && d.face.expr) q.expr = d.face.expr; } if (!q.expr) delete q.expr;
  const R = skiSK(put_, t, x, z, q), g = o.sinGrimr ? 0 : invGrimrSK(t);
  if (g > .01 && R && R.cara && z - CAM.z > 15 && (q.vista || 'tres4') !== 'espalda') { const s = PS(z), pul = g * (.75 + .25 * Math.sin(t * 17)), p = PJ(R.cara[0], -R.cara[1], z);
    put_(z - 1, () => { LGF(p[0], p[1], Math.max(14, 36 * s), '255,170,70', .45 * pul); LGF(p[0], p[1], Math.max(6, 12 * s), '255,236,170', .45 * pul); }); }
  if (POS.ski !== undefined) POS.grimr = POS.ski; return R; }
/* Brusca (monstruoSK) y Pliego (seresSK), con la luz del sitio */
function invMonSK(put_, t, id, x, z, D, o = {}) { const f = id === 'pliego' && typeof seresSK === 'function' ? seresSK : typeof monstruoSK === 'function' ? monstruoSK : null; if (!f) return null;
  return f(put_, t, id, x, z, D && D.opcSK ? D.opcSK(x, z, o) : o) || null; }
/* las huellas DENEGADO de la bota izquierda que va dejando SKI al andar en línea recta por z: una cada `paso` cm desde x0 hacia `dir`, cada una con
   su t0 (cuando pasa por ahí, a `vel` cm/s desde t0 en x0). Las de antes de x0 (o.antes) ya estaban. */
function invHuellasSK(put_, t, x0, z, t0, vel, o = {}) { if (typeof huellaSK !== 'function') return; const paso = o.paso ?? 74, dir = o.dir ?? 1, n = o.n ?? 40, antes = o.antes ?? 0;
  for (let k = -antes; k < n; k++) { const x = x0 + dir * k * paso, tk = t0 + k * paso / vel; if (k >= 0 && t < tk) break; if (Math.abs(x - CAM.x) > 1400) continue;
    huellaSK(put_, t, x, z + (k % 2 ? 3 : -2), { largo: 46, ang: dir > 0 ? 0 : PI, a: .85, t0: k >= 0 ? tk : undefined, ...(o.col ? { col: o.col } : {}) }); } }
/* las pelusas que asoman bajo las baldas (D.bajos), cada una a su ritmo; o.desde: a partir de cuándo; o.sin(x): dónde no (una estantería caída) */
function invPelusasSK(put_, t, D, o = {}) { if (typeof huePelusaSK !== 'function' || !D || !D.bajos || t < (o.desde ?? -1)) return; const cada = o.cada ?? 1;
  D.bajos.forEach((p, i) => { if (i % cada || p[2] - CAM.z < 90 || (o.sin && o.sin(p[0]))) return; const per = 6.5 + hsh(i, 3) * 6, f = (((t + hsh(i, 5) * per) % per) + per) % per,
      u = f < .5 ? f / .5 : f < 3.4 ? 1 : f < 3.6 ? 1 - (f - 3.4) / .2 : 0; if (u <= 0) return;
    huePelusaSK(put_, t, p[0] + (hsh(i, 7) - .5) * 16, p[2] - 3, { anim: 'asoma', u, y: p[1], tam: 1 + Math.floor(hsh(i, 9) * 2.4), sem: i + 3, mira: f > 1.6 && f < 2.8 ? (hsh(i, 2) < .5 ? -1 : 1) : 0 }); }); }
/* el inserto de un papel (o de la caja por dentro) sobre el plano oscurecido */
function invInsertoSK(que, a, o = {}) { if (typeof hueInsertoPintaSK !== 'function' || a <= .01) return; ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.fillStyle = `rgba(10,8,12,${.55 * a})`; ctx.fillRect(0, 0, W, H); ctx.restore(); T0();
  hueInsertoPintaSK(que, { x: .5, y: .5, esc: 4, a, ...o }); }
/* el ruido del dominó que vuelve POR DELANTE: muy al fondo del pasillo, una nube pequeña en cada clac (dominoSK lado +1) */
function invClacLejosSK(put_, t, x, z, o = {}) { if (typeof almPolvoSK !== 'function' || typeof clacsSK !== 'function') return;
  for (const c of clacsSK()) { if (c.lado < 0 || c.t > t || t - c.t > 2.2 || c.solo) continue; almPolvoSK(put_, t, x + (hsh(c.t, 1) - .5) * 160, z, { t0: c.t, y: o.y ?? 0, zPut: o.y ? CAM.z + 30 : undefined, r: o.r ?? 90, n: 5, dur: 2.2, a: (o.a ?? .3) * (1 - c.L * .5), sem: Math.floor(c.t * 10), col: o.col }); } }

/* =====================================================================
   1 · CERRADO POR INVENTARIO (SKINV)
   EL PASILLO DE LOS FRASCOS (almFrascosSK; planta de E1): SKI en (76, 760) mirando a la derecha, su huella DENEGADO en (34, 758), Brusca en
   (−150, 470) masticando, Pliego en (−140, 800). En SKINV.mira mira a un lado y a otro y da dos pasos a la izquierda hasta (10, 760), con otra
   huella (INV_FR_SK.huella2); desde ahí, el plano `cinco` (sus cinco recipientes en la balda de detrás) mientras él mira hacia la izquierda, hacia
   las baldas vacías.
   LAS BALDAS VACÍAS (almVaciasSK; planta de E1, la fila r en x = 520·r, la estantería j en z = 760 + 200·j, cara de la primera en z 732):
   Brusca junto a la etiqueta en blanco (−480, 100, 731) → en (−555, 712) mirando a la derecha (su boca en el cuadro 3 de comeEtiqueta: [75, 117]);
   luego va a (−300, 650). Pliego en (190, 640). SKI entra en (150, 560); en SKINV.apoya va al CANTO IZQUIERDO de la primera estantería de la
   fila 0 (x −150) y apoya ahí el codo (`apoyado`, R.sitio.codo = [44, 86] → SKI en (−196, 748), dir 1). El dominó (domCaeSK) cede 1,1 s antes
   del clac: SKI pierde el apoyo (`apoyadoSusto`) y se queda en (−206, 744). Los cuatro miran la fila irse.
   ===================================================================== */
const INV_FR_SK = { ski: [76, 760], ski2: [10, 760], huella: [34, 758], huella2: [-8, 772], brusca: [-150, 470], pliego: [-140, 800] };
const INV_VA_SK = { ski0: [150, 560], ski: [-196, 748], ski2: [-206, 744], brusca0: [-555, 712], brusca: [-300, 650], pliego: [120, 640],
  get mira() { return SKINV.mira; }, get pasos() { return [SKINV.mira + 1.2, SKINV.mira + 2.2]; }, get tHuella() { return SKINV.mira + 2.0; },
  get arranca() { return SKINV.come + .42; }, get bruVa() { return [SKINV.falta - .2, SKINV.falta + 1.8]; }, get apoyo() { return [SKINV.apoya, SKINV.apoya + 1.15]; },
  get cede() { return SKINV.clac - 1.1; }, get polvo() { return SKINV.clac + 2.6; } };
/* la x de SKI en el pasillo de los frascos y hacia dónde mira */
function invFrSkiSK(t) { const V = INV_VA_SK, [p0, p1] = V.pasos, u = invTSK(t, p0, p1);
  const x = lerp(INV_FR_SK.ski[0], INV_FR_SK.ski2[0], u), anda = u > 0 && u < 1, dir = t < V.mira ? 1 : t < V.mira + .6 ? -1 : t < p0 ? 1 : -1;
  return { x, z: 760, dir, anim: anda ? 'andar' : 'reposo', t0: anda ? p0 : 0 }; }
/* SKI en la sala de las baldas vacías: entra, va a apoyarse, el susto */
function invVaSkiSK(t) { const V = INV_VA_SK, S = SKINV, [a0, a1] = V.apoyo, u = invTSK(t, a0, a1);
  if (t < a0) return { x: V.ski0[0], z: V.ski0[1], dir: -1, anim: 'reposo' };
  if (t < a1) return { x: lerp(V.ski0[0], V.ski[0], sm(u)), z: lerp(V.ski0[1], V.ski[1], u), dir: -1, anim: 'andar', t0: a0 };
  if (t < V.cede) return { x: V.ski[0], z: V.ski[1], dir: 1, anim: 'apoyado' };
  if (t < V.cede + .54) return { x: lerp(V.ski[0], V.ski2[0], invTSK(t, V.cede, V.cede + .54)), z: lerp(V.ski[1], V.ski2[1], invTSK(t, V.cede, V.cede + .54)), dir: 1, anim: 'apoyadoSusto', t0: V.cede, expr: 'alarma' };
  return { x: V.ski2[0], z: V.ski2[1], dir: 1, anim: 'reposo', expr: t < S.parara ? 'alarma' : undefined }; }
function invVaBruscaSK(t) { const V = INV_VA_SK, S = SKINV, [b0, b1] = V.bruVa, u = invTSK(t, b0, b1);
  if (t < S.come) return { x: V.brusca0[0], z: V.brusca0[1], dir: 1, anim: 'mirar' };
  if (t < S.come + 1.4) return { x: V.brusca0[0], z: V.brusca0[1], dir: 1, anim: 'comeEtiqueta', t0: S.come };
  if (t < b0) return { x: V.brusca0[0], z: V.brusca0[1], dir: 1, anim: 'masticar' };
  if (t < b1) return { x: lerp(V.brusca0[0], V.brusca[0], u), z: lerp(V.brusca0[1], V.brusca[1], u), dir: 1, anim: 'andar', t0: b0 };
  return { x: V.brusca[0], z: V.brusca[1], dir: 1, anim: t > S.clac && t < S.clac + .5 ? 'mirar' : 'masticar' }; }
/* el dominó de la ida, en la fila 0 de las baldas vacías (se pinta en todas las escenas que pasan en esta sala, de SKINV a SKPAS) */
function invDominoSK(put_, t, D) { if (typeof domCaeSK !== 'function' || !D.fila) return null; const f = D.fila(0, 0);
  return domCaeSK(put_, t, { x: f.x, z: f.z, hacia: f.hacia, ancho: f.ancho, tono: f.tono, n: 14, apoya: INV_VA_SK.apoyo[1], niebla: (x, z) => D.niebla(z), nieblaCol: D.nieblaCol }); }
/* el rastro de la Recolectora en las baldas vacías: sale de donde se agacha SKI (SKPAR) y se va por el pasillo hacia la derecha */
/* en el polvo gris de las baldas vacías la huella se lee más oscura (la tabla limpia debajo) */
const INV_HUELLA_COL_SK = [92, 86, 96];
const INV_RASTRO_SK = [[-120, 590], [-20, 540], [140, 480], [420, 440], [820, 420], [1350, 445], [2000, 425], [2800, 440], [3800, 430]];
function invRastroSK(put_, t, a = .42) { if (typeof recRastroSK === 'function') recRastroSK(put_, t, INV_RASTRO_SK, { ancho: 90, a }); }
function invFrascosSK(t) { const S = SKINV, F = INV_FR_SK, s = invFrSkiSK(t), xs = s.x;
  const C = {
    general: ALM_ENC_SK.frascos.general,
    ski: tt => { const q = invFrSkiSK(tt); return [q.x + (q.dir > 0 ? 18 : -18), 760, 3.4, -92, 40, 760 - 520, -108]; },
    mask: tt => { const q = invFrSkiSK(tt); return [q.x + q.dir * 6, 760, 6.6, -122, 30, 760 - 300, -122]; },
    todos: [-50, 700, 1.75, -95, 60, 700 - 660, -112],
    pliego: [-132, 800, 5.0, -40, 70, 800 - 330, -55],
    dos: [-40, 790, 2.7, -78, 40, 790 - 560, -100],
    mira: tt => cEnc(lerp(-20, 40, invTSK(tt, S.mira, S.mira + 2.4)), 1000, 1.0, -200, -80, 100, -64),
    cinco: [-170, 760, 3.7, -138, 0, 330, -175, -1225],
  };
  Object.assign(C, apeCamsSK(t));
  const P = invPlanoSK(t, apePlanosSK()), n = P.n, cerca = n === 'mask' || n === 'ojos' || n === 'ski' || n === 'bota' || n === 'perfil';
  camSet(invCamSK(t, P, C)); fill('#120c0a');
  almFrascosSK(put, t, { polvo: 1, tono: [255, 236, 214],
    items: (put_, tt, D) => {
      apeLuzSK(put_, t, xs, s.z, n); if (t >= S.cerrado) apeCartelSK(put_, t, n); if (n === 'todos') apeAlguienSK(put_, t);
      if (typeof huellaSK === 'function') { huellaSK(put_, t, F.huella[0], F.huella[1], { largo: 46, ang: 0, a: .85 }); if (t >= INV_VA_SK.tHuella) huellaSK(put_, t, F.huella2[0], F.huella2[1], { largo: 46, ang: PI, a: .85, t0: INV_VA_SK.tHuella }); }
      invSkiSK(put_, t, xs, s.z, D, { anim: s.anim, t0: s.t0, dir: s.dir, sinGrimr: n === 'cartel' || n === 'todos' || n === 'mira' || n === 'alto', ...apeSkiSK(t) });
      if (!cerca && n !== 'dos' && n !== 'pliego') invMonSK(put_, t, 'brusca', F.brusca[0], F.brusca[1], D, { anim: 'masticar', dir: 1 });
      if (!cerca) { const enc = t >= S.tapa && t < S.tapa + .45, ha = invHablaSK('pliego', t);
        invMonSK(put_, t, 'pliego', F.pliego[0], F.pliego[1], D, { anim: enc ? 'encantado' : ha ? 'hablar' : t >= S.tapa && t < S.correctoE + .6 ? 'emocionado' : 'reposo', t0: enc ? S.tapa : 0, dir: 1 }); }
    } });
  apeOnoSK(t, n);
  if (n === 'pliego') POS.ski = POS.grimr = H * .25;
  if (n === 'cartel') POS.ski = POS.grimr = H * .25; if (n === 'alto') POS.ski = POS.grimr = H * .75;
  if (n === 'cinco') POS.ski = POS.grimr = H * .2;
}
function invVaciasSK(t) { const S = SKINV, V = INV_VA_SK, s = invVaSkiSK(t), b = invVaBruscaSK(t);
  const C = {
    etiq: [-505, 712, 4.0, -72, 60, 712 - 420, -96],
    gen: [40, 700, 1.6, -100, 60, 700 - 700, -118],
    ski: tt => { const q = invVaSkiSK(tt); return [q.x - 10, q.z, 3.6, -92, 40, q.z - 500, -108]; },
    mask: tt => { const q = invVaSkiSK(tt); return [q.x + q.dir * 6, q.z, 6.6, -122, 30, q.z - 300, -122]; },
    calle: tt => cEnc(lerp(-250, -280, invTSK(tt, S.falta, S.apoya)), 2400, .8, -110, 0, 420, -120, 0),
    apoyo: [-130, 748, 2.9, -88, 50, 748 - 560, -100],
    domino: tt => cEnc(-60, 1700, lerp(.84, .9, invTSK(tt, S.clac, S.miran)), -110, 10, 270, -118),
    caras: [-60, 720, 1.9, -60, 150, 720 - 620, -300],
    lejos: tt => cEnc(0, 2600, lerp(.78, .84, invTSK(tt, S.noacaba, S.varias)), -40, 60, 640, -250),
    alto: tt => { const c = almCamSK(ALM_ENC_SK.vacias.alto), k = lerp(1, 1.05, invTSK(tt, S.varias, S.END)); return { ...c, zoom: c.zoom * k, ty: c.ty * k }; },
    fin: ALM_ENC_SK.vacias.general,
  };
  const P = invPlanoSK(t, [[S.come, 'etiq', 1.04], [S.vacias - .1, 'gen', 1.02], [S.essitio - .1, 'mask', 1.05], [S.paraque - .1, 'ski', 1.03], [S.falta - .1, 'calle', 1], [S.apoya, 'apoyo', 1.03],
    [S.clac + .4, 'domino', 1], [S.domino + 1.35, 'carrera', 1], [S.miran, 'caras', 1.02], [S.parara - .1, 'mask', 1.04], [S.noacaba - .1, 'lejos', 1], [S.varias - .1, 'alto', 1], [S.lejos, 'fin', 1.02]]), n = P.n;
  if (n === 'carrera') { apeCarreraSK(t, P.a, P.b); POS.ski = POS.grimr = H * .3; return; }
  camSet(invCamSK(t, P, C)); fill('#8a909c');
  let DC = null;
  almVaciasSK(put, t, { sinFila: 0, arrancada: V.arranca,
    items: (put_, tt, D) => {
      DC = invDominoSK(put_, t, D); invRastroSK(put_, t, .34);
      invPelusasSK(put_, t, D, { desde: S.miran - 1, sin: x => Math.abs(x) < 170 });
      if (n !== 'etiq' && n !== 'calle' && n !== 'lejos') invSkiSK(put_, t, s.x, s.z, D, { anim: s.anim, t0: s.t0, dir: s.dir, expr: s.expr, vista: n === 'domino' ? 'espalda' : undefined, sinGrimr: n === 'domino' || n === 'alto' || n === 'fin' });
      if (n !== 'mask' && n !== 'ski' && n !== 'calle') invMonSK(put_, t, 'brusca', b.x, b.z, D, { anim: b.anim, t0: b.t0 ?? 0, dir: b.dir });
      if (n !== 'mask' && n !== 'ski' && n !== 'etiq') invMonSK(put_, t, 'pliego', V.pliego[0], V.pliego[1], D, { anim: invHablaSK('pliego', t) ? 'hablar' : 'reposo', dir: -1 });
      /* la etiqueta en blanco, de la balda a la boca de Brusca (y masticada) */
      if (t >= V.arranca && t < V.arranca + .5 && typeof hueUtilSK === 'function') { const u = invTSK(t, V.arranca, V.arranca + .35); hueUtilSK(put_, t, 'blanca', lerp(-480, b.x + 75, u), lerp(100, 112, u), lerp(731, 711, u), { rot: u * .6, sombra: false }); }
      /* la nube de polvo del dominó, que llega hasta ellos (integración: la mitad de bocanadas y más densas; cada una es un drawImage grande y doce + diez costaban ~20 ms por cuadro sin GPU) */
      if (t >= V.polvo && typeof almPolvoSK === 'function') { almPolvoSK(put_, t, -60, 780, { t0: V.polvo, r: 230, n: 6, dur: 4.2, largo: 360, a: .6, sem: 7 }); almPolvoSK(put_, t, -20, 1300, { t0: V.polvo - 1.2, r: 300, n: 5, dur: 4.6, a: .5, sem: 8 }); }
    } });
  if (n === 'apoyo' || n === 'domino') invOnoSK('CLAC.', t, S.clac, 40, 210, 900, { k: 1.4, max: 1.6, dur: .9, rot: -.06 });
  if (n === 'fin') invOnoSK('clac...', t, S.lejos + .5, 120, 80, 2300, { k: .5, max: .55, dur: 1.2, rot: .03, a: .7 });
  if (n === 'etiq' || n === 'calle' || n === 'lejos') POS.ski = POS.grimr = H * .78;
  INV_VA_SK._DC = DC;
}
function sceneInventarioSK(t) { t = Math.max(t, SKINV.A); T_TP = t; SHX = 0; SHY = 0;
  if (t < SKINV.come) invFrascosSK(t); else invVaciasSK(t);
  POS.grimr = POS.grimr ?? POS.ski; }

/* =====================================================================
   2 · PARTIDA DOBLE (SKPAR) · en las baldas vacías, con la fila 0 caída detrás
   Sitios: SKI en (−20, 560) mirando a la derecha (en cruz); Pliego en (92, 585) mirando a la izquierda (la lengua le llega a unos 120 cm);
   Brusca en (−240, 590) masticando. La huella nueva de la pisada, en (26, 546): un paso por delante, para que se lea.
   Las partidas: la lengua (pliegoLenguaSK 'mide') sale 0,4 s, se queda en la partida y chispea en cada «Presente.» (toque).
   ===================================================================== */
const INV_PA_SK = { ski: [-20, 560], pliego: [92, 585], brusca: [-240, 590], huella: [26, 546],
  get toques() { const S = SKPAR; return [
    { a: S.pierna + 1.4, b: S.presente1E + .25, t: S.presente1 + .05, que: 'pierna' },
    { a: S.indice + .6, b: S.indice + 2.0, t: S.indice + 1.25, que: 'indice' },
    { a: S.indice + 2.0, b: S.alto + .2, t: S.indice + 2.55, que: 'mano' }]; },
  get pie() { return [SKPAR.columna + .3, SKPAR.columna + 1.0, SKPAR.columnaE - .15]; },   /* se mira el pie; el inserto de la suela; la pisada */
  get pisa() { return SKPAR.nocolumna - .35; },
  get agacha() { return SKPAR.partida + 1.6; }, get senala() { return [SKPAR.baba, SKPAR.rastro + .9]; }, get levanta() { return SKPAR.siguelo - .45; },
  get anda() { const a = SKPAR.andar; return { ski: a, brusca: a + .55, pliego: a + 1.1 }; } };
function invPaSkiSK(t) { const S = SKPAR, Q = INV_PA_SK, [s0, s1] = Q.senala, A = Q.anda, [p0, , p2] = Q.pie;
  const v = invVelSK('ski', 'andar', 95), x = Q.ski[0] + Math.max(0, t - A.ski) * v;
  if (t >= A.ski) return { x, z: Q.ski[1], dir: 1, anim: 'andar', t0: A.ski };
  if (t >= Q.levanta) return { x, z: Q.ski[1], dir: 1, anim: 'reposo' };
  if (t >= s0 && t < s1) return { x, z: Q.ski[1], dir: 1, anim: 'agachadoSenala' };
  if (t >= Q.agacha) return { x, z: Q.ski[1], dir: 1, anim: 'agachado' };
  if (t >= p0 && t < Q.pisa + .3) return { x, z: Q.ski[1], dir: 1, anim: 'miraPie' };
  const cu = t >= S.sobra && t < S.silencio ? 1 + Math.floor((t - S.sobra) * 2.6) % 5 : undefined;
  return { x, z: Q.ski[1], dir: 1, anim: 'cruz', cuenta: cu, i: cu ? 0 : undefined, expr: t >= S.silencio && t < S.silencioE ? 'alarma' : undefined }; }
/* la lengua de Pliego: hacia qué punto va (o null) y si chispea */
function invPaLenguaSK(t, R) { const Q = INV_PA_SK, [xp, zp] = Q.pliego; if (!R) return null;
  for (const w of Q.toques) { if (t < w.a || t >= w.b) continue; const P = w.que === 'pierna' ? [R.pies ? R.pies[0] + 5 : Q.ski[0] + 5, 44, Q.ski[1] + .5] : R.mano ? [R.mano[0] + (w.que === 'indice' ? 6 : -4), R.mano[1] + (w.que === 'indice' ? 2 : -3), Q.ski[1] + .5] : null; if (!P) return null;
    const e = sm(invTSK(t, w.a, w.a + .4)) * (1 - sm(invTSK(t, w.b - .3, w.b))), B0 = [xp - 22, 36, zp];
    return { B: [lerp(B0[0], P[0], e), lerp(B0[1], P[1], e), lerp(B0[2], P[2], e)], toque: t >= w.t && t < w.t + .4 ? 1 : 0 }; }
  return null; }
function invPaInsertoSueloSK(t) { const e = H / 720;
  ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); const g = ctx.createLinearGradient(0, 0, 0, H); g.addColorStop(0, 'rgb(150,156,170)'); g.addColorStop(1, 'rgb(96,100,112)'); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
  for (let i = 0; i < 40; i++) { const h = q => hsh(i, q + 70), x = (h(1) + Math.sin(t * .25 + i) * .01) * W, y = ((h(2) + t * (.01 + h(3) * .015)) % 1) * H, r = Math.round((1 + h(4) * 2) * e); ctx.fillStyle = `rgba(236,236,244,${.2 + .3 * h(5)})`; ctx.fillRect(Math.round(x), Math.round(H - y), r, r); }
  const k = ctx.createRadialGradient(W * .5, H * .58, 0, W * .5, H * .58, H * .6); k.addColorStop(0, 'rgba(120,96,220,.22)'); k.addColorStop(1, 'rgba(120,96,220,0)'); ctx.fillStyle = k; ctx.fillRect(0, 0, W, H); ctx.restore(); T0();
  if (typeof suelaSK === 'function') suelaSK(null, t, { pantalla: [W * .5, H * .6, H * .9], rot: -1.36 + Math.sin(t * .9) * .012, relieve: 1 });
  ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); const v = ctx.createRadialGradient(W / 2, H / 2, H * .35, W / 2, H / 2, H * .95); v.addColorStop(0, 'rgba(10,10,16,0)'); v.addColorStop(1, 'rgba(10,10,16,.6)'); ctx.fillStyle = v; ctx.fillRect(0, 0, W, H); ctx.restore(); T0();
  POS.ski = POS.grimr = H * .8; POS.pliego = H * .8; }   /* Pliego, arriba como en los planos de antes y de después del inserto */
function scenePartidaSK(t) { T_TP = t; SHX = 0; SHY = 0; const S = SKPAR, Q = INV_PA_SK, [xs, zs] = Q.ski, [xp, zp] = Q.pliego, [xb, zb] = Q.brusca, A = Q.anda, [, p1, p2] = Q.pie;
  if (t >= p1 && t < p2) { invPaInsertoSueloSK(t); return; }
  const C = {
    ojos: [xs + 6, zs, 10.5, -124, 24, zs - 260, -124], bajo: [30, 575, 2.7, -96, 30, 575 - 440, -18], perfil: [xs + 60, zs, 5.2, -92, 40, zs - 380, -96],
    gen: [-20, 590, 2.2, -82, 70, 590 - 640, -100],
    grim: [xs + 6, zs, 6.6, -122, 30, zs - 300, -122],
    lengua: [26, 575, 3.3, -72, 50, 575 - 470, -92],
    pli: [xp + 34, zp, 4.6, -62, 80, zp - 360, -72],
    dedos: [xs + 10, zs, 4.6, -96, 30, zs - 380, -108],
    pisa: [xs + 30, zs, 3.3, -60, 120, zs - 460, -120],
    pluma: [24, 580, 2.9, -60, 70, 580 - 540, -90],
    grimA: [xs + 8, zs, 6.6, -76, 40, zs - 300, -86],
    skiA: [xs + 30, zs, 4.0, -56, 70, zs - 400, -78],
    rastro: tt => cEnc(lerp(330, 430, invTSK(tt, S.rastro, S.siguelo)), 560, 1.5, -10, 140, 60, -190),
    vanse: tt => { const c = almCamSK(ALM_ENC_SK.vacias.general); return { ...c, x: c.x + Math.max(0, tt - A.ski) * 40 }; },
  };
  const P = invPlanoSK(t, [[S.A, 'gen', 1.03], [S.pierna - .1, 'grim', 1.04], [S.presente1 - .55, 'lengua', 1.03], [S.indice - .1, 'grim', 1.04], [S.indice + 1.15, 'lengua', 1.03], [S.alto - .1, 'pli', 1.04],
    [S.asientos - .1, 'grim', 1.04], [S.asientos + 1.7, 'bajo', 1.03], [S.doble - .1, 'pli', 1.04], [S.orden - .1, 'ojos', 1.06], [S.sobra - .1, 'dedos', 1.04], [S.silencio - .1, 'bajo', 1.03], [S.columna - .1, 'pli', 1.03], [p2, 'pisa', 1.02],
    [S.nocolumna - .1, 'grim', 1.04], [S.partida - .1, 'pli', 1.08], [S.partida + 3.4, 'perfil', 1.05], [S.nocontesta - .05, 'pluma', 1.02], [S.frio1 - .1, 'grimA', 1.05], [S.cuello - .1, 'skiA', 1.03],
    [S.consta - .1, 'pli', 1.03], [S.baba - .1, 'skiA', 1.03], [S.rastro - .1, 'rastro', 1], [S.siguelo - .1, 'ojos', 1.04], [S.pagas - .1, 'dedos', 1.03], [S.no - .1, 'ojos', 1.05], [S.paseo - .1, 'bajo', 1.02],
    [S.andar + .3, 'vanse', 1]]), n = P.n;
  camSet(invCamSK(t, P, C)); fill('#8a909c');
  const s = invPaSkiSK(t);
  almVaciasSK(put, t, { sinFila: 0, arrancada: true,
    items: (put_, tt, D) => {
      balIslaSK(put_, n === 'vanse' || n === 'gen' ? s.x + 20 : n === 'pli' ? xp : n === 'rastro' ? 330 : s.x, n === 'rastro' ? 600 : zs, n === 'vanse' ? { a: .55, luz: .3 } : { a: .9 }); invDominoSK(put_, t, D); invRastroSK(put_, t, n === 'rastro' ? .8 : .42); invPelusasSK(put_, t, D, { sin: x => Math.abs(x) < 170, cada: 2 });
      if (t >= Q.pisa && t < Q.pisa + 1.6 && typeof almPolvoSK === 'function') almPolvoSK(put_, t, Q.huella[0], Q.huella[1], { t0: Q.pisa, r: 26, n: 5, dur: 1.1, a: .45, sem: 3 });
      if (typeof huellaSK === 'function') { huellaSK(put_, t, Q.huella[0] - 60, Q.huella[1] - 30, { largo: 46, ang: 0, a: .6, col: INV_HUELLA_COL_SK }); if (t >= Q.pisa) huellaSK(put_, t, Q.huella[0], Q.huella[1], { largo: 46, ang: 0, a: .9, t0: Q.pisa, col: INV_HUELLA_COL_SK }); }
      if (t >= A.ski) invHuellasSK(put_, t, xs + 40, zs + 6, A.ski + .4, invVelSK('ski', 'andar', 95), { col: INV_HUELLA_COL_SK });
      const R = invSkiSK(put_, t, s.x, s.z, D, { anim: s.anim, t0: s.t0 ?? 0, i: s.i, cuenta: s.cuenta, dir: s.dir, expr: s.expr, sinGrimr: n === 'gen' || n === 'vanse' });
      if (n !== 'grim' && n !== 'grimA' && n !== 'dedos' && n !== 'ojos') {
        const L = invPaLenguaSK(t, R), xP = t >= A.pliego ? xp + (t - A.pliego) * invVelSK('pliego', 'saltitos', 68) : xp, plu = t >= S.partidaE - .1 && t < S.frio1E + .4, esc = t >= S.consta && t < S.consta + 1.8;
        if (L && typeof pliegoLenguaSK === 'function') pliegoLenguaSK(put_, t, xp, zp, L.B, { ...D.opcSK(xp, zp), anim: 'mide', dir: -1, toque: L.toque });
        else invMonSK(put_, t, 'pliego', xP, zp, D, { anim: t >= A.pliego ? 'saltitos' : esc ? 'escribir' : plu ? 'pluma' : invHablaSK('pliego', t) ? 'hablar' : 'reposo', t0: t >= A.pliego ? A.pliego : esc ? S.consta : 0, dir: t >= A.pliego ? 1 : -1 });
        const xB = t >= A.brusca ? xb + (t - A.brusca) * invVelSK('brusca', 'andar', 90) : xb;
        invMonSK(put_, t, 'brusca', xB, zb, D, { anim: t >= A.brusca ? 'andar' : 'masticar', t0: t >= A.brusca ? A.brusca : 0, dir: 1 }); }
    } });
  if (n === 'bajo' && t < S.doble) POS.grimr = H * .78;
  if (n === 'pli' || n === 'perfil') POS.ski = POS.grimr = H * .78;
  if (n === 'perfil') POS.pliego = H * .78;
  if (n === 'ojos') POS.ski = POS.grimr = POS.pliego = H * .3;
  if (n === 'grim' || n === 'grimA' || n === 'dedos') POS.pliego = H * .2;
  if (n === 'grim' && t < S.alto) POS.grimr = H * .3;   /* integración: «Pierna izquierda…» e «Índice derecho…» siguen en el plano de la lengua: su caja va abajo desde el principio */
  if (n === 'rastro') POS.ski = POS.grimr = H * .22;
}

/* =====================================================================
   3 · EL PASEO (SKPAS)
   LAS BALDAS VACÍAS, de SKPAS.A a SKPAS.cajas: el grupo anda por el pasillo hacia +x (SKI en z 470, Brusca detrás en z 500, Pliego a saltitos en
   z 452); la cámara les sigue (SKI siempre a la derecha del cuadro, sus huellas detrás). Pelusas: la que huele la huella de x −518 (INV_PS_SK.huele).
   LAS CAJAS CON RUNAS (almCajasSK), desde SKPAS.cajas: el grupo llega por la izquierda. La caja que se abre es la de K1 (hueUtilSK 'caja'), en el
   suelo, en (−388, 603): SKI a su derecha en (−346, 600) mirando a la izquierda (R.sitio.caja = [42, 0]) y la caja 3 cm por detrás de él, para que
   se le vean las manos; Brusca a la izquierda de la caja en (−457, 598) mirando a la derecha (comeEtiquetaBaja: boca [59, 14]); Pliego detrás de
   SKI en (−250, 590), mirando a la izquierda (prueba el papel con la lengua por encima de él). La calle de la izquierda (x −310) se abre justo
   detrás: al fondo, la figura sentada en la balda alta (D.hueco).
   ===================================================================== */
const INV_PS_SK = { z: { ski: 470, brusca: 500, pliego: 452 }, x0: { ski: -820, brusca: -980, pliego: -1110 },
  caja: [-388, 603], ski: [-346, 600], brusca: [-457, 598], brusca0: [-540, 596], pliego: [-250, 590],
  get huele() { const x = this.x0.ski + 20 + 4 * 74, z = this.z.ski + 4; return { t0: SKPAS.pelusas + .4, A: [x + 50, 734], H: [x, z], B: [x - 120, 736] }; },
  get abre() { return [SKPAS.abre, SKPAS.abre + 2.4]; }, get inserto() { return [SKPAS.abre + 1.25, SKPAS.prueba]; },
  get mano() { return SKPAS.eseno - .32; }, get guarda() { return [SKPAS.guarda, SKPAS.guarda + 1.5]; }, get come() { return SKPAS.guarda + 1.55; },
  get llegan() { return [SKPAS.cajas, SKPAS.abre - .25]; } };
/* dónde va cada uno andando por las baldas vacías */
function invPsAndaSK(t, id) { const Q = INV_PS_SK, v = id === 'pliego' ? invVelSK('pliego', 'saltitos', 68) : invVelSK(id, 'andar', id === 'ski' ? 95 : 90), x0 = Q.x0[id] + (id === 'pliego' ? -40 : 0);
  return { x: x0 + (t - SKPAS.A) * v * (id === 'ski' ? 1 : id === 'brusca' ? 1 : 1.15), z: Q.z[id], v }; }
function invPsVaciasSK(t) { const S = SKPAS, Q = INV_PS_SK, sk = invPsAndaSK(t, 'ski'), br = invPsAndaSK(t, 'brusca'), pl = invPsAndaSK(t, 'pliego'), HU = Q.huele;
  const C = {
    sigue: tt => { const q = invPsAndaSK(tt, 'ski'); return [q.x - 110, 520, 2.5, -88, 40, 520 - 560, -40]; },
    pies: [HU.H[0] + 20, HU.H[1] + 40, 5.6, -10, 170, HU.H[1] - 300, -120],
  };
  const P = invPlanoSK(t, [[S.A, 'sigue', 1], [S.pelusas, 'pies', 1.03]]), n = P.n;
  camSet(invCamSK(t, P, C)); fill('#8a909c');
  almVaciasSK(put, t, { sinFila: 0, arrancada: true,
    items: (put_, tt, D) => {
      balIslaSK(put_, n === 'pies' ? HU.H[0] + 20 : sk.x - 60, n === 'pies' ? HU.H[1] + 40 : sk.z, n === 'pies' ? { a: .75, zs: 640, alto: 20 } : { a: .85, rx: 260, zs: 560 }); invDominoSK(put_, t, D); invRastroSK(put_, t, .42); invPelusasSK(put_, t, D, { sin: x => Math.abs(x) < 170 || Math.abs(x - HU.A[0]) < 60 });
      invHuellasSK(put_, t, Q.x0.ski + 20, Q.z.ski + 6, S.A + .2, sk.v, { antes: 6, col: INV_HUELLA_COL_SK });
      if (typeof huePelHueleSK === 'function') huePelHueleSK(put_, t, HU.t0, HU.A, HU.H, HU.B, { lento: .62, tam: 1, sem: 5 });
      if (n === 'sigue') invSkiSK(put_, t, sk.x, sk.z, D, { anim: 'andar', t0: S.A, dir: 1, sinGrimr: true });
      invMonSK(put_, t, 'brusca', br.x, br.z, D, { anim: 'andar', t0: S.A, dir: 1 });
      invMonSK(put_, t, 'pliego', pl.x, pl.z, D, { anim: 'saltitos', t0: S.A, dir: 1 });
    } });
}
/* SKI en las cajas: llega, abre, sostiene el papel, la mano a Brusca, lo guarda, mira la figura, escucha, señala */
function invPsSkiSK(t) { const S = SKPAS, Q = INV_PS_SK, [l0, l1] = Q.llegan, [a0, a1] = Q.abre, [g0, g1] = Q.guarda, [xs, zs] = Q.ski;
  if (t < l1) { const u = invTSK(t, l0, l1); return { x: lerp(-900, xs, u), z: lerp(610, zs, u), dir: 1, anim: u < 1 ? 'andar' : 'reposo', t0: l0 }; }
  if (t < a0) return { x: xs, z: zs, dir: -1, anim: 'reposo' };
  if (t < a1) return { x: xs, z: zs, dir: -1, anim: 'abreCaja', u: invTSK(t, a0, a1) };
  if (t >= Q.mano && t < S.nose - .1) return { x: xs, z: zs, dir: -1, anim: 'mano', t0: Q.mano, expr: t >= S.sorpresa ? 'alarma' : undefined };
  if (t < g0) return { x: xs, z: zs, dir: -1, anim: 'abreCaja', u: 1 };
  if (t < g1) return { x: xs, z: zs, dir: -1, anim: 'guardaPapel', u: invTSK(t, g0, g1) };
  if (t >= S.escucha && t < S.pordelante + 1.3) return { x: xs, z: zs, dir: 1, anim: 'escucha' };
  if (t >= S.pordelante + 1.3 && t < S.pordelante + 2.1) return { x: xs, z: zs, dir: 1, anim: 'senalaAtras', t0: S.pordelante + 1.3 };
  if (t >= S.pordelante + 2.1 && t < S.pordelanteE + .3) return { x: xs, z: zs, dir: 1, anim: 'senala', t0: S.pordelante + 2.1 };
  return { x: xs, z: zs, dir: 1, anim: 'reposo' }; }
function invPsBruscaSK(t) { const S = SKPAS, Q = INV_PS_SK, [l0, l1] = Q.llegan, [xb, zb] = Q.brusca;
  if (t < l1 + .4) { const u = invTSK(t, l0, l1 + .4); return { x: lerp(-1120, Q.brusca0[0], u), z: Q.brusca0[1], dir: 1, anim: u < 1 ? 'andar' : 'masticar', t0: l0 }; }
  const [x0, z0] = Q.brusca0, ac = c => lerp(x0, xb, c); /* espera a un paso de la caja; se acerca a estirar el cuello y, luego, a comerse la etiqueta */
  if (t < S.cuello - .5) return { x: x0, z: z0, dir: 1, anim: 'masticar' };
  if (t < S.cuello) return { x: ac(invTSK(t, S.cuello - .5, S.cuello)), z: zb, dir: 1, anim: 'andar', t0: S.cuello - .5 };
  if (t >= S.cuello && t < Q.mano + .5) return { x: xb, z: zb, dir: 1, anim: 'estira', t0: S.cuello };
  if (t >= Q.mano + .5 && t < S.nose) return { x: xb, z: zb, dir: 1, anim: 'mirar' };
  if (t >= S.nose && t < S.nose + .5) return { x: ac(1 - invTSK(t, S.nose, S.nose + .5)), z: zb, dir: 1, anim: 'digna', t0: S.nose };
  if (t >= S.nose + .5 && t < Q.come - .5) return { x: x0, z: z0, dir: 1, anim: 'digna', t0: S.nose };
  if (t >= Q.come - .5 && t < Q.come) return { x: ac(invTSK(t, Q.come - .5, Q.come)), z: zb, dir: 1, anim: 'digna', t0: S.nose };
  if (t >= Q.come && t < Q.come + 1.4) return { x: xb, z: zb, dir: 1, anim: 'comeEtiquetaBaja', t0: Q.come };
  if (t >= Q.come + 1.4 && t < Q.come + 3.4) return { x: xb, z: zb, dir: 1, anim: 'digna', t0: Q.come + 1.4 };
  return { x: xb, z: zb, dir: 1, anim: 'masticar' }; }
function invPsCajasSK(t) { const S = SKPAS, Q = INV_PS_SK, [xc, zc] = Q.caja, [xs, zs] = Q.ski, [xp, zp] = Q.pliego, [a0, a1] = Q.abre, [i0, i1] = Q.inserto;
  const C = {
    llegan: tt => cEnc(lerp(-860, -420, sm(invTSK(tt, S.cajas, S.abre))), 800, 1.15, -125, 30, -180, -118),
    caja: [xc + 14, zc, 4.6, -50, 90, zc - 360, -88],
    grupo: [-372, 596, 2.5, -78, 60, 596 - 580, -100],
    ski: [xs - 6, zs, 4.4, -98, 30, zs - 380, -108],
    pli: [xp + 50, zp, 4.6, -62, 80, zp - 360, -72],
    dos: [-405, 600, 3.7, -72, 50, 600 - 440, -96],
    come: [xc - 20, zc, 4.6, -40, 90, zc - 360, -80],
    hombro: [-262, 2060, .62, -150, -20, 240, -128],
    estatua: tt => { const c = almCamSK(ALM_ENC_SK.cajas.estatua), k = lerp(1, 1.08, invTSK(tt, S.gusto, S.quees)); return { ...c, zoom: c.zoom * k, ty: c.ty * k }; },
    mask: [xs + 6, zs, 6.6, -122, 30, zs - 300, -122],
    escucha: tt => cEnc(xs + 8, zs, lerp(5.6, 6.6, sm(invTSK(tt, S.escucha, S.pordelante))), -116, 20, zs - 300, -118),
    pasillo: tt => cEnc(lerp(-300, -270, invTSK(tt, S.redondo, S.END)), 640, 1.75, -100, 50, -150, -60), trio: [-330, 596, 3.2, -90, 30, 596 - 420, -30],
  };
  const P = invPlanoSK(t, [[S.cajas, 'llegan', 1], [S.abre - .2, 'caja', 1.03], [S.prueba - .05, 'grupo', 1.02], [S.contrato + .1, 'pli', 1.03], [S.otro - .1, 'ski', 1.03], [S.triple - .1, 'pli', 1.04],
    [S.nolodigas - .1, 'ski', 1.04], [S.adelantado - .1, 'pli', 1.05], [S.cuello - .1, 'dos', 1.02], [S.sorpresa - .05, 'dos', 1.05], [S.nose - .1, 'ski', 1.04], [S.guarda - .1, 'grupo', 1.02], [Q.come - .2, 'come', 1.03],
    [S.estatua, 'hombro', 1.02], [S.gusto + 1.1, 'estatua', 1], [S.noestatua - .1, 'mask', 1.04], [S.quees - .1, 'ski', 1.03], [S.frio2 - .1, 'mask', 1.06], [S.frio2E + .1, 'ski', 1.02],
    [S.escucha, 'escucha', 1], [S.pordelante + 1.2, 'grupo', 1.02], [S.redondo - .1, 'pasillo', 1], [S.acababa - .1, 'mask', 1.04], [S.redondos - .1, 'anillo', 1], [S.vuelve - .1, 'anillo', 1],
    [S.tarda - .1, 'ski', 1.04], [S.anotando - .1, 'pasillo', 1.04]]), n = P.n;
  if (n === 'anillo') { balAnilloSK(t, S.redondos - .1, S.tarda - .1, .06, .9); POS.ski = POS.grimr = POS.pliego = H * .2; return; }
  camSet(invCamSK(t, P, C)); fill('#1a1210');
  const s = invPsSkiSK(t), b = invPsBruscaSK(t), etq = t < Q.come + .42, uA = invTSK(t, a0, a1), [g0, g1] = Q.guarda, abre = t < a0 ? 0 : t < g0 ? (uA > .45 ? 1 : uA > .25 ? .5 : 0) : t < g1 ? (invTSK(t, g0, g1) > .72 ? 0 : invTSK(t, g0, g1) > .55 ? .5 : 1) : 0, papel = !(t >= a0 + .62 * (a1 - a0) && t < g0 + .55 * (g1 - g0));
  almCajasSK(put, t, { hueco: true,
    items: (put_, tt, D) => {
      if (n !== 'estatua') { const sx = n === 'pli' ? xp : n === 'pasillo' ? -340 : s.x - 20; olaAuraSK(put_, sx, 100, zs, 200, 160, n === 'llegan' ? .3 : .42, [226, 158, 88], zs + 40); olaAuraSK(put_, sx, 90, zs, 90, 100, .26, [255, 214, 160], zs + 39); decCharcoSK(sx, 0, zs, 220, [255, 190, 110], .34); }
      invPelusasSK(put_, t, D, { cada: 2 });
      invHuellasSK(put_, t, -1500, 612, S.cajas - 4.5, 150, { n: 16 });
      if (n === 'pasillo' || n === 'hombro') invClacLejosSK(put_, t, 930, 2500, { r: 120, a: .34, y: 230, col: [170, 130, 96] });
      if (typeof hueUtilSK === 'function' && t >= a0 - 3) hueUtilSK(put_, t, 'caja', xc, 0, zc, { abre, etiqueta: etq, papel, ...D.opcSK(xc, zc) });
      if (n === 'estatua') return;
      const vista = n === 'hombro' ? 'espalda' : undefined, R = invSkiSK(put_, t, s.x, s.z, D, { anim: s.anim, t0: s.t0 ?? 0, u: s.u, dir: s.dir, expr: s.expr, vista, sinGrimr: n === 'llegan' || n === 'hombro' || n === 'grupo' || n === 'pasillo' });
      if (n !== 'mask' && n !== 'escucha' && n !== 'ski') {
        invMonSK(put_, t, 'brusca', b.x, b.z, D, { anim: b.anim, t0: b.t0 ?? 0, dir: b.dir });
        const pr = t >= S.prueba && t < S.prueba + .95, ha = invHablaSK('pliego', t), [l0, l1] = Q.llegan, ul = invTSK(t, l0, l1 + .6), xP = lerp(-1250, xp, ul);
        if (pr && R && typeof pliegoLenguaSK === 'function') { const m = R.manoI || R.mano || [xs - 30, 90, zs]; pliegoLenguaSK(put_, t, xp, zp, [m[0], m[1] + 4, zs - .5], { ...D.opcSK(xp, zp), anim: 'prueba', t0: S.prueba, dir: -1 }); }
        else invMonSK(put_, t, 'pliego', xP, zp, D, { anim: ul < 1 ? 'saltitos' : ha ? 'hablar' : 'reposo', t0: ul < 1 ? l0 : 0, dir: ul < 1 ? 1 : -1 }); }
    } });
  if (t >= i0 && t < i1) invInsertoSK('caja', invTSK(t, i0, i0 + .15) * (1 - invTSK(t, i1 - .15, i1)), { esc: 3.6, y: .48 });
  if (n === 'pli' || n === 'estatua') POS.ski = POS.grimr = H * .78;
  if (n === 'pasillo') POS.ski = POS.grimr = POS.pliego = H * .25;
  if (n === 'mask' || n === 'escucha' || n === 'ski') POS.pliego = H * .2;
}
function scenePaseoSK(t) { T_TP = t; SHX = 0; SHY = 0; if (t < SKPAS.cajas) invPsVaciasSK(t); else invPsCajasSK(t); POS.grimr = POS.grimr ?? POS.ski; }

/* =====================================================================
   LOS INSTANTES PARA LA MÚSICA Y EL SONIDO: { SKINV: {…}, SKPAR: {…}, SKPAS: {…} }, en segundos de película; solo lo que la imagen fija de verdad.
   SKINV  huella: la segunda huella DENEGADO (dos pasos en el pasillo) · pasos: [echa a andar, llega] · arranca: Brusca arranca la etiqueta en blanco
          (mastica hasta +1,0) · apoya: [va hacia la estantería, apoya el codo] (cruje: domCaeSK lo cabecea) · cede: la estantería empieza a vencerse
          y el codo se le va (apoyadoSusto) · clac: el primer clac (= SKINV.clac; los demás, clacsSK()) · polvo: la nube que les llega
          · cortes: los cortes de plano que marcan un golpe (contraplano a las vacías, el plano del dominó, las caras)
   SKPAR  toques: las chispas de la lengua en cada partida (pierna, índice, mano) · lengua: [sale, se recoge] de cada partida · pie: [se mira el pie,
          inserto de la suela, vuelta al plano] · pisa: la pisada (otra huella) · agacha · senala: [señala el suelo, deja de señalar] · levanta: se pone
          de pie · anda: { ski, brusca, pliego } (echan a andar) · escribe: Pliego escribe en la lengua
   SKPAS  pasos: SKI anda de A a cajas (pasos cada 0,37 s aprox.: avance de su animación) · huele: { va, lee (el respingo), rodea } de la pelusa
          · cajas: el corte a las cajas con runas · abre: [empieza, tapa a media, tapa abierta, saca el papel] · inserto: [entra, sale] (la caja por
          dentro) · prueba: los dos toques de la lengua · mano: SKI pone la mano («Ese no.») · estira: Brusca estira el cuello · guarda: [empieza,
          cierra la tapa] · come: Brusca arranca la etiqueta de la caja · estatua: el plano por encima del hombro · escucha: SKI se para
          · senala: [atrás, adelante] · lejos: las nubes de polvo al fondo del pasillo (los clacs que vuelven por delante, desde SKPAS.escucha)
   ===================================================================== */
function invTiemposSK() { const S = SKINV, R = SKPAR, T = SKPAS, V = INV_VA_SK, Q = INV_PA_SK, Z = INV_PS_SK, r = v => +(+v).toFixed(2), [a0, a1] = Z.abre, [g0, g1] = Z.guarda, HU = Z.huele, lento = .62;
  return {
    SKINV: { huella: r(V.tHuella), pasos: V.pasos.map(r), arranca: r(V.arranca), apoya: V.apoyo.map(r), cede: r(V.cede), clac: r(S.clac), polvo: r(V.polvo), cortes: [r(S.come), r(S.clac + .4), r(S.miran)] },
    SKPAR: { toques: Q.toques.map(w => r(w.t)), lengua: Q.toques.map(w => [r(w.a), r(w.b)]), pie: Q.pie.map(r), pisa: r(Q.pisa), agacha: r(Q.agacha), senala: Q.senala.map(r), levanta: r(Q.levanta),
      anda: { ski: r(Q.anda.ski), brusca: r(Q.anda.brusca), pliego: r(Q.anda.pliego) }, escribe: r(R.consta) },
    SKPAS: { pasos: [r(T.A), r(T.cajas)], huele: { va: r(HU.t0), lee: r(HU.t0 + 2.6 * lento), rodea: r(HU.t0 + 3.3 * lento) }, cajas: r(T.cajas), llegan: Z.llegan.map(r),
      abre: [r(a0), r(a0 + .25 * (a1 - a0)), r(a0 + .45 * (a1 - a0)), r(a0 + .62 * (a1 - a0))], inserto: Z.inserto.map(r), prueba: [r(T.prueba + .22), r(T.prueba + .44)],
      mano: r(Z.mano), estira: r(T.cuello), guarda: [r(g0), r(g0 + .72 * (g1 - g0))], come: r(Z.come + .42), estatua: r(T.estatua), escucha: r(T.escucha),
      senala: [r(T.pordelante + 1.3), r(T.pordelante + 2.1)], lejos: r(T.escucha) } };
}
