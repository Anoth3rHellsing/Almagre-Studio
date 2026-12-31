/* =====================================================================
   SKI · CAPÍTULO 4 · ESCENAS 9–11 (agente D5, prefijo que): LO QUE QUEDA (SKQUE) · EL SIGUIENTE SALTO (SKSAL) · SE ANOTA (SKFIN)
   Todo sale de las marcas de 07_dialogos.js. Decorados: bordeSK (E1, 24_bajamar.js) y almacenSK con dePie/polvo/pieIzq/hueco (E2, 25_negociados.js).
   Reparto: skiSK con skiEstadoSK (K2), Brusca y Pliego (monstruoSK), los insertos de papel (K1), huellaSK y recRastroSK (K2), negHuecoSK (E2).
   Publica queTiemposSK() para la música.
   ===================================================================== */
const queSegSK = (t, a, b) => clamp((t - a) / Math.max(1e-3, b - a));
/* el plano que toca: K = [[t0, 'nombre'], …] → { n, a, b, u, i } */
function quePlanoSK(t, K) { let i = 0; while (i < K.length - 1 && t >= K[i + 1][0]) i++; const a = K[i][0], b = i < K.length - 1 ? K[i + 1][0] : a + 4; return { n: K[i][1], a, b, u: clamp((t - a) / (b - a)), i }; }
const queMezSK = (A, B, u) => ({ x: lerp(A.x, B.x, u), y: lerp(A.y, B.y, u), z: lerp(A.z, B.z, u), zoom: A.zoom * Math.pow(B.zoom / A.zoom, u), tx: lerp(A.tx ?? 0, B.tx ?? 0, u), ty: lerp(A.ty ?? 0, B.ty ?? 0, u) });
const queEncSK = c => Array.isArray(c) ? cEnc(...c) : c;
/* C[n] = [A, B, ease?] (A y B: argumentos de cEnc) o unos argumentos de cEnc */
function queCamSK(t, P, C) { const c = C[P.n]; let cam;
  if (Array.isArray(c) && Array.isArray(c[0])) cam = queMezSK(queEncSK(c[0]), queEncSK(c[1] || c[0]), (c[2] || sm)(P.u)); else cam = queEncSK(c);
  camSet(cam); return cam; }
const queGrimrSK = () => { POS.grimr = POS.ski ?? H * .3; };
const QUE_X_SK = {};

/* ===================================================================== 9 · LO QUE QUEDA (SKQUE) =====================================================================
   El borde de Bajamar (bordeSK). SKI, sentado en el lomo de la farola-rape (D.asiento: sube y baja con el ronquido), con la etiqueta del lote 31 en la
   mano y Ganga tumbada detrás, ondeando; Brusca pasta en la pradera de cintas y Pliego hace cuentas.
   abismo (el borde, de lejos) · mira · inserto (la etiqueta y la tasación con sus ceros) · ski («¿Cuánto vale un mercenario?») · pliego («Dos sellos.») ·
   tres («Como Brusca.») · ofendida · caro («lo único caro que tengo es lo que no es mío») · mascara («Correcto.» / «No era una pregunta.») ·
   silencio (SKI pequeño contra el abismo: el plano que se queda) · dobla (plano corto: la dobla en dos y se la mete bajo la esclavina; el brazo es el de queAnimSK) ·
   tenazas («Que no se entere Tenazas.») · ondea (Ganga, sola). */
let QUE_QUET_SK = null;
function queQueTSK() { if (QUE_QUET_SK) return QUE_QUET_SK; const S = SKQUE, T = {};
  T.mira = S.etiqueta - 1.5; T.inserto = S.etiqueta - .3; T.ski = S.cuanto - .2; T.pliego = S.consulta - .15; T.tres = S.brusca - .15; T.para = S.bruscaE + .1; T.ofendida = S.ofendida - .1;
  T.caro = S.caro - .15; T.mascara = S.correcto - .2; T.silencio = S.silencio; T.pasta2 = S.silencio + 1.6; T.dobla0 = S.silencio + 2.9; T.dobla1 = T.dobla0 + .35; T.dobla2 = T.dobla1 + .35; T.guarda = T.dobla2 + .55; T.tenazas = S.tenazas - .12; T.pasta0 = T.para - 7 * .18 - 14 * 1.44; T.guardado = T.guarda + .4; T.ondea = S.ondea - .1;
  return (QUE_QUET_SK = T); }
/* EL BRAZO QUE DOBLA Y GUARDA: sentadoBalda no mueve el brazo lejano (el del papel). Aquí se añade a la tabla de SKI una animación propia, «queGuarda»: los cuatro
   cuadros de sentadoBalda (mismas piernas, misma capa, misma Ganga tumbada detrás) por seis posturas de ese brazo: 0 con el papel delante · 1 aprieta el doblez ·
   2, 3, 4, 5 la mano sube al pecho y se mete bajo la esclavina (el brazo lejano se pinta detrás del torso: desaparece solo). Cuadro = postura × 4 + el de sentadoBalda */
const QUE_BRAZO_SK = [[[2, 6], [5, 10]], [[2, 6], [5, 9]], [[2, 5], [4, 7]], [[1, 5], [2, 5]], [[1, 4], [0, 4]], [[0, 4], [-2, 4]]];
function queAnimSK() { const A = SKI.ANIM.tres4; if (A.queGuarda) return; const B = A.sentadoBalda, L = [];
  for (const [el, ha] of QUE_BRAZO_SK) for (const f of B) L.push({ ...f, bL: { el, ha } });
  A.queGuarda = L; SKI.ANIM_T.tres4.queGuarda = SKI.ANIM_T.tres4.sentadoBalda; if (SKI.SENTADO && !SKI.SENTADO.includes('queGuarda')) SKI.SENTADO.push('queGuarda'); }
/* el papel doblado en la mano lejana: (x, alto) es la esquina de abajo a la izquierda del papel (donde lo pinza la mano), en cm; d1 y d2 (0…1) son los dos dobleces
   (de 7 × 8 celdas a 7 × 4 y a 4 × 4); xc (cm) es el canto de la esclavina: lo que queda a su izquierda ya está debajo y no se pinta */
function quePapelSK(put_, x, alto, z, d1, d2, xc) { put_(z - 3, () => { if (z - CAM.z < 15) return; const c = SKI.cell, w = Math.round(lerp(7, 4, sm(d2))), h = Math.round(lerp(8, 4, sm(d1))), s = PS(z), q = c * s;
    const p = PJ(x, -(alto + h * c), z), pc = PJ(xc, 0, z);
    const R = (i, j, ww, hh, col) => { ctx.fillStyle = col; ctx.fillRect(p[0] + i * q, p[1] + j * q, ww * q + .4 / U, hh * q + .4 / U); };
    ctx.save(); ctx.beginPath(); ctx.rect(pc[0], p[1] - 3 * q, 40 * q, (h + 6) * q); ctx.clip();
    R(-1, 0, w + 2, h, '#374042'); R(0, -1, w, h + 2, '#374042'); R(0, 0, w, h, '#f6f0dc'); R(0, h - 1, w, 1, '#ccc2a8'); R(w - 1, 0, 1, h, '#ccc2a8');
    if (d1 < .5) for (let k = 0; k < 3; k++) R(1, 1 + k * 2, w - (k === 1 ? 4 : 3), 1, '#4c4658'); else { R(0, 0, w - 1, 1, '#fffdf2'); if (d2 >= .5) R(w - 2, 1, 1, h - 2, '#ccc2a8'); }
    ctx.restore(); }); }
/* un banco de peces lejano que cruza el abismo (siluetas): la vida de los planos generales del borde */
function quePecesSK(put_, t, o = {}) { const n = o.n ?? 11, z = o.z ?? 3400, per = o.per ?? 46, x0 = o.x0 ?? 3600, x1 = o.x1 ?? 300, y0 = o.y ?? 420; put_(z, () => { const s = PS(z); ctx.save(); ctx.globalAlpha = o.a ?? .5;
    for (let i = 0; i < n; i++) { const h = q => hsh(i, q + 931), u = (((t + (o.fase ?? 0)) / per + h(1) * .16) % 1 + 1) % 1, x = lerp(x0, x1, u) + (h(2) - .5) * 300, y = y0 + (h(3) - .5) * 260 + Math.sin(t * .7 + i) * 18, p = PJ(x, y, z), L = (26 + h(4) * 22) * s, a = Math.max(1.5 / U, L * .34), co = Math.sin(t * 5 + i * 2) * a * .3;
      ctx.fillStyle = 'rgb(20,58,92)'; ctx.fillRect(p[0], p[1] - a / 2, L, a); ctx.fillRect(p[0] + L, p[1] - a * .8 + co, L * .3, a * 1.6); ctx.fillStyle = 'rgb(46,104,140)'; ctx.fillRect(p[0] + L * .1, p[1] - a / 2, L * .7, Math.max(1 / U, a * .3)); }
    ctx.restore(); }); }
const QUE_CANTO_SK = 7.5;   /* el canto de la esclavina, en celdas desde el asiento */
function sceneQuedaSK(t) { T_TP = t; SHX = 0; SHY = 0; queAnimSK(); const S = SKQUE, T = queQueTSK(), B = BAJ_BORDE_SK, [bx, bz] = B.BRUSCA, [lx, lz] = B.PLIEGO, [ax0, ay0, az] = B.ASIENTO;
  const P = quePlanoSK(t, [[S.A, 'abismo'], [T.mira, 'mira'], [T.inserto, 'inserto'], [T.ski, 'ski'], [T.pliego, 'pliego'], [T.tres, 'tres'], [T.ofendida, 'ofendida'], [T.caro, 'caro'], [T.mascara, 'mascara'], [T.silencio, 'silencio'], [T.dobla0, 'dobla'], [T.tenazas, 'tenazas'], [T.ondea, 'ondea']]);
  const ya = -ay0, yk = -(ay0 + 64), zc = az - 580;   /* el asiento, la cara y la cámara de los planos medios */
  const C = {
    abismo: [[430, az, .7, -110, 0, -300, -560], [390, az, .76, -130, 0, -300, -560]],
    mira: [[ax0 + 20, az, 4.2, ya - 20, 60, zc, ya - 60], [ax0 + 20, az, 4.5, ya - 20, 60, zc, ya - 60]],
    inserto: [[ax0 + 20, az, 4.5, ya - 20, 60, zc, ya - 60], [ax0 + 20, az, 4.6, ya - 20, 60, zc, ya - 60]],
    ski: [[ax0 + 50, az, 2.9, ya, 120, zc - 120, ya - 30], [ax0 + 40, az, 3.3, ya, 130, zc - 120, ya - 30]],
    pliego: [[-150, lz, 2.8, -60, 150, 930, -80], [-146, lz, 3.0, -60, 150, 930, -80]],
    tres: [[-130, az, 1.4, -230, 0, 930, -90], [-126, az, 1.44, -230, 0, 930, -90]],
    ofendida: [[bx + 74, bz, 4.2, -66, 30, bz - 170, -70], [bx + 70, bz, 4.8, -66, 30, bz - 170, -70]],
    caro: [[ax0 + 30, az, 5.0, ya, 230, zc + 100, ya - 50], [ax0 + 26, az, 5.5, ya, 240, zc + 100, ya - 50]],
    mascara: [[ax0 + 10, az, 8.0, yk, -60, zc + 200, yk], [ax0 + 10, az, 8.6, yk, -60, zc + 200, yk]],
    silencio: [[800, az, .5, 240, 0, -300, -500], [840, az, .45, 300, 0, -300, -500], x => x],
    dobla: [[ax0 + 21, az, 9.8, ya - 34, 0, zc + 100, ya - 34], [ax0 + 21, az, 10.4, ya - 34, 0, zc + 100, ya - 34], x => x],
    tenazas: [[ax0 + 30, az, 5.4, ya - 22, 110, zc + 100, ya - 40], [ax0 + 30, az, 5.8, ya - 22, 110, zc + 100, ya - 40]],
    ondea: [[ax0 - 50, az, 5.0, ya - 30, 60, zc, ya + 90], [ax0 - 80, az, 5.8, ya - 26, 60, zc, ya + 90], x => x] };
  queCamSK(t, P, C);
  const general = P.n === 'abismo' || P.n === 'silencio';
  const items = (put_, tt, D) => { const [ax, ay, azz] = D.asiento;
    const expr = t < T.ski ? 'triste' : P.n === 'caro' || P.n === 'mascara' ? (t >= S.correcto - .05 && t < S.correctoE + .1 ? 'brillo' : t < S.pregunta - .2 ? 'triste' : 'sarcasmo') : t >= T.silencio && t < T.tenazas ? (t >= T.guarda + .2 && t < T.guardado + .1 ? 'parpadeo' : 'triste') : undefined;
    /* el doblez y el guardado: la postura del brazo lejano (queAnimSK) y el papel, pinzado en esa mano */
    const g = queSegSK(t, T.guarda, T.guardado), aprieta = (t >= T.dobla1 && t < T.dobla1 + .16) || (t >= T.dobla2 && t < T.dobla2 + .16);
    const pose = P.n !== 'dobla' ? 0 : t < T.guarda ? (aprieta ? 1 : 0) : t < T.guardado ? 2 + Math.min(3, Math.floor(g * 4)) : t < T.guardado + .07 ? 3 : 2;
    const conPapel = t < T.dobla1, c = SKI.cell, [hx, hy] = QUE_BRAZO_SK[pose][1];
    skiSK(put_, t, ax, azz, { ...skiEstadoSK(t), ...D.opcSK(ax, azz), y: ay, anim: P.n === 'dobla' ? 'queGuarda' : 'sentadoBalda', i: P.n === 'dobla' ? pose * 4 + Math.floor(t / .45) % 4 : undefined, dir: 1, expr, papel: conPapel ? 1 : false,
      onda: P.n === 'ondea' ? lerp(.5, 1, queSegSK(t, T.ondea, T.ondea + 1.2)) : .25 });
    if (P.n === 'dobla' && !conPapel && t < T.guardado) quePapelSK(put_, ax + (5.5 + hx) * c, ay + (14.75 - hy) * c, azz, queSegSK(t, T.dobla1, T.dobla1 + .3), queSegSK(t, T.dobla2, T.dobla2 + .3), ax + QUE_CANTO_SK * c);
    const ofe = t >= T.para && t < T.pasta2;
    monstruoSK(put_, t, 'brusca', bx, bz, { ...D.opcSK(bx, bz), anim: ofe ? 'ofendida' : 'pasta', alga: 1, t0: ofe ? T.para : t < T.para ? T.pasta0 : T.pasta2, dir: 1 });
    monstruoSK(put_, t, 'pliego', lx, lz, { ...D.opcSK(lx, lz), anim: t >= S.dossellos - .1 && t < S.dossellosE + .15 ? 'hablar' : 'cuentas', dir: 1 });
    if (general) { quePecesSK(put_, t, { fase: 11 }); quePecesSK(put_, t, { fase: 31, z: 5200, y: 900, n: 7, per: 70, a: .35 }); } };
  bordeSK(put, t, { items });
  if (P.n === 'inserto') { const k = sm(queSegSK(t, P.a, P.a + .3)), fl = Math.sin(t * 1.3) * .006; fadeTo('rgb(4,14,30)', .7 * k);
    rep4InsertoPintaSK('tasacion', { x: .665, y: .5 + (1 - k) * .08 + fl, esc: 4, a: k }); rep4InsertoPintaSK('etiqueta', { x: .225, y: .42 + (1 - k) * .12 - fl, esc: 3, a: k }); }
  if (general) POS.ski = H * .2; if (P.n === 'tres') POS.ski = H * .9;
  queGrimrSK(); fadeTo('#000', 1 - queSegSK(t, S.A, S.borde + .3)); }

/* ===================================================================== 10 · EL SIGUIENTE SALTO (SKSAL) =====================================================================
   El fondo del abismo se enciende (bordeSK con o.brilla) · Pliego se cierra, Brusca traga, SKI cierra los ojos · «Ni lo digas.» «Playa.» «¿En serio?» «Era una broma.»
   · caen (el túnel de siempre) · el frasco nuevo, «Pie izq.» · y esta vez aterrizan, de pie, en el pasillo del almacén (almacenSK con dePie, polvo, pieIzq y hueco) ·
   «¿Y el siguiente?» · nadie contesta · un paso: la huella DENEGADO · el rastro de la Recolectora · y, sin que la cámara se pare, un Hueco en una balda alta. */
let QUE_SALT_SK = null;
function queSalTSK() { if (QUE_SALT_SK) return QUE_SALT_SK; const S = SKSAL, T = {};
  T.tres = S.cierra - .35; T.clac = S.cierra + .1; T.traga = S.cierra + .45; T.cerca = S.nilodigas + .5; T.playa = S.playa - .12; T.enserio = S.enserio - .12; T.broma = S.broma - .12; T.broma2 = S.broma + 3.0; T.nobien = S.nobien - .12; T.seanota = S.seanota - .12;
  T.tunel = S.cae; T.frasco = S.almacen; T.pasillo = S.aterriza; T.pies = S.aterriza + .45; T.brusca = T.pies + .3; T.pliego = T.pies + .6; T.abre = S.pasillo + .2; T.mira1 = S.pasillo + 1.1; T.mira2 = S.pasillo + 2.3;
  T.siguiente = S.siguiente - .15; T.nocontesta = S.nocontesta; T.alto = S.nocontesta + 1.7; T.paso = S.paso; T.anda = S.paso + .1; T.pisa = S.paso + .55; T.sigue = T.pisa + .22; T.quieto = T.sigue + .36; T.huella = S.paso + 1.55; T.rastro = S.rastro; T.hueco = S.hueco;
  return (QUE_SALT_SK = T); }
/* el temblor sin estado (px): L = [[t0, fuerza, dur?], …]; los largos (dur) son un retumbo que crece y se va */
function queTiembleSK(t, L) { let k = 0; for (const [t0, f, d] of L) { const a = t - t0; if (a < 0) continue; if (d) { if (a < d) k += f * Math.sin(PI * a / d) ** .6; } else if (a < .9) k += f * Math.exp(-a * 6); }
  k = Math.min(1.5, k) * H / 720; SHX += Math.sin(t * 91) * 9 * k + Math.sin(t * 37) * 4 * k; SHY += Math.cos(t * 77) * 7 * k; }
/* la onomatopeya pegada al mundo (letra de píxel, con su golpe de tamaño) */
function queOnoSK(s, t, t0, x, y, z, o = {}) { const a = t - t0, dur = o.dur ?? .8; if (a < 0 || a > dur || z - CAM.z < 15) return; const p = toPx(PJ(x, -(y + a * 18), z)), u = PS(z) * U;
  const px = Math.max(2, Math.min(Math.round(H / 60), Math.round(u * 2.1 * (o.k ?? 1) * (1 + .6 * Math.exp(-a * 12))))), w = s.length * 6 * px - px;
  ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = clamp((dur - a) / .16) * clamp(a / .03); ctx.translate(Math.round(p[0]), Math.round(p[1])); ctx.rotate(o.rot ?? -.1);
  for (let pas = 0; pas < 2; pas++) for (let i = 0; i < s.length; i++) { if (s[i] === ' ') continue; const xx = -w / 2 + i * 6 * px, yy = -7 * px;
    if (!pas) for (const [dx, dy] of [[1, 1], [-1, 0], [1, 0], [0, -1], [0, 1]]) pxText(ctx, s[i], xx + dx * px, yy + dy * px, px, '#101828'); else pxText(ctx, s[i], xx, yy, px, o.col ?? '#fff'); }
  ctx.restore(); T0(); }
/* EL RESPLANDOR A MI RITMO. bordeSK enciende el suyo en 3,5 s fijos desde o.brilla (y lo echa por encima de todo: luces, tinte). Para que suba despacio y no
   lave a los personajes le doy, en cada instante, el t0 que produce el nivel K que quiero: K = sm((t − t0) / 3,5)  →  t0 = t − 3,5 · sm⁻¹(K) */
function queBrillaT0SK(t, K) { K = clamp(K); return t - 3.5 * (.5 - Math.sin(Math.asin(1 - 2 * K) / 3)); }
/* y la luz que sube de lo hondo va DETRÁS de los personajes: un ítem del mundo (z: detrás de la farola), pintado en pantalla y en modo screen.
   k 0…1 · cx, cy: el centro, en fracciones de la pantalla (debajo del cuadro, del lado del vacío) · r: el radio en altos de pantalla */
function queFondoBrillaSK(put_, t, z, k, cx, cy, r) { if (k <= .01) return; put_(z, () => { const late = .9 + .1 * Math.sin(t * 2.3) * Math.sin(t * .9 + 1), X = W * cx, Y = H * cy, R = H * r; ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalCompositeOperation = 'screen';
    const g = ctx.createRadialGradient(X, Y, 0, X, Y, R); const a = Math.min(1, k * 1.7) * late; g.addColorStop(0, `rgba(244,255,255,${a})`); g.addColorStop(.28, `rgba(214,250,255,${.85 * a})`); g.addColorStop(.55, `rgba(150,226,248,${.42 * a})`); g.addColorStop(.8, `rgba(110,196,240,${.12 * a})`); g.addColorStop(1, 'rgba(100,180,236,0)');
    ctx.fillStyle = g; ctx.fillRect(0, 0, W, H); ctx.restore(); T0(); }); }
/* el resplandor que sube del abismo (en pantalla, modo screen): k 0…1; x0 es desde dónde, en fracción del ancho (a la derecha está el vacío) */
function queResplandorSK(t, k, o = {}) { k *= o.k ?? 1; if (k <= .01) return; const late = .88 + .12 * Math.sin(t * 2.3) * Math.sin(t * .9 + 1), y0 = H * (o.y ?? .3); ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalCompositeOperation = 'screen';
  const g = ctx.createLinearGradient(0, y0, 0, H); g.addColorStop(0, 'rgba(196,246,255,0)'); g.addColorStop(.55, `rgba(196,246,255,${.3 * k * late})`); g.addColorStop(1, `rgba(236,255,255,${.85 * k * late})`); ctx.fillStyle = g; ctx.fillRect(W * (o.x0 ?? 0), y0, W, H - y0); ctx.restore(); T0(); }
/* el túnel entre mundos, como en los capítulos 1 a 3 (tunelMundosSK), con SKI cayendo (esta vez, resignado), Pliego cerrado y Brusca dando vueltas */
function queTunelSK(t, t0, dur) { tunelMundosSK(t, t0, { dur }); const a = t - t0, k = lerp(1.3, 2.6, clamp(a / 1.4)); camSet(cEnc(0, 1000, 1, 0, 0, 0, 0)); SHX = 0; SHY = 0;
  for (const [j, id] of [[0, 'pliego'], [1, 'brusca']]) { const ang = a * (2.4 + j) + j * 2; monstruoSK(put, t, id, 420 * Math.cos(ang), 1000 + j, { anim: id === 'pliego' ? 'cerrado' : 'reposo', i: 0, y: -200 * Math.sin(ang) - 40, k: k * .8, rot: -a * 1.6 + j, sombra: false, pos: false, alga: 0 }); }
  skiSK(put, t, Math.sin(a * 2) * 90, 1002, { ...skiEstadoSK(t), anim: 'caida', i: Math.floor(a * 6) % 2, expr: 'sarcasmo', y: -150 * k * .5 - 30, k, rot: a * 2.2, sombra: false, pos: false });
  flush(); POS.ski = H * .25; }
/* el suelo del pasillo visto desde arriba (para el inserto de la huella): tablas viejas bajo el polvo; se pinta una vez, la primera que hace falta */
function queSueloPintaSK() { if (QUE_X_SK.suelo) return QUE_X_SK.suelo; const w = 320, h = 180;
  return (QUE_X_SK.suelo = decPixSK(w, h, (x, y) => { const tab = Math.floor(y / 30), junta = y % 30 === 0 || (x + tab * 97) % 190 === 0, n = FBM(x * .05 + tab * 7, y * .16, 3), m = N2(x * .5, y * .5), polvo = clamp(.5 + FBM(x * .02 + 40, y * .02, 3) * .5 + m * .1);
    const mad = junta ? [14, 10, 10] : mixc([44, 32, 28], [70, 52, 42], clamp(.5 + n * .6)), c = mixc(mad, [150, 142, 150], polvo * .62), v = 1 - Math.pow(Math.hypot((x - w * .5) / (w * .62), (y - h * .5) / (h * .62)), 2.4) * .8; return [c[0] * v, c[1] * v, c[2] * v]; })); }
function sceneSaltoSK(t) { T_TP = t; SHX = 0; SHY = 0; const S = SKSAL, T = queSalTSK();
  const P = quePlanoSK(t, [[S.A, 'brilla'], [T.tres, 'tres'], [T.cerca, 'nilodigas'], [T.playa, 'playa'], [T.enserio, 'enserio'], [T.broma, 'broma'], [T.broma2, 'broma2'], [T.nobien, 'nobien'], [T.seanota, 'seanota'], [T.tunel, 'tunel'], [T.frasco, 'frasco'],
    [T.pasillo, 'pasillo'], [T.siguiente, 'siguiente'], [T.nocontesta, 'nocontesta'], [T.alto, 'alto'], [T.paso, 'paso'], [T.huella, 'huella'], [T.rastro, 'rastro']]);
  if (P.n === 'tunel') { queTunelSK(t, T.tunel, T.frasco - T.tunel); fadeTo('#fff', 1 - queSegSK(t, P.a, P.a + .3)); return; }
  if (P.i < 9) { /* ---------- el borde: el abismo se enciende ---------- */
    const B = BAJ_BORDE_SK, [bx, bz] = B.BRUSCA, [lx, lz] = B.PLIEGO, [ax0, ay0, az] = B.ASIENTO, ya = -ay0, yk = -(ay0 + 64), zc = az - 580;
    const cerca = [[ax0 + 30, az, 5.0, ya, 230, zc + 100, ya - 50], [ax0 + 26, az, 5.4, ya, 240, zc + 100, ya - 50]], masc = [[ax0 + 10, az, 8.0, yk, -60, zc + 200, yk], [ax0 + 10, az, 8.6, yk, -60, zc + 200, yk]];
    const C = { brilla: [[820, az, .46, 290, 0, -300, -500], [780, az, .5, 300, 0, -300, -500], x => x], tres: [[-126, az, 1.44, -230, 0, 930, -90], [-120, az, 1.5, -230, 0, 930, -90]], nilodigas: cerca, playa: masc,
      enserio: [[ax0 + 40, az, 3.3, ya, 130, zc - 120, ya - 30], [ax0 + 40, az, 3.5, ya, 130, zc - 120, ya - 30]], broma: masc, broma2: [[620, az, .56, 200, 0, -300, -500], [560, az, .66, 150, 0, -300, -500], x => x], nobien: cerca, seanota: [masc[0], [ax0 + 10, az, 9.6, yk, -60, zc + 200, yk], x => x * x] };
    queCamSK(t, P, C); queTiembleSK(t, [[T.clac, .1], [S.seanota, .5, S.cae - S.seanota + .3]]);
    /* el fondo se enciende en 1,2 s (K .2), sube despacio mientras hablan (hasta .4) y solo en el empuje final (desde «Se anota.») se lo come todo */
    const general = P.n === 'brilla' || P.n === 'broma2', empuje = Math.pow(queSegSK(t, S.seanota - .1, S.cae - .15), 1.6);
    const K = .2 * sm(queSegSK(t, S.brilla, S.brilla + 1.2)) + .2 * queSegSK(t, S.brilla + 1.2, S.seanota) + .6 * empuje, sube = .22 * sm(queSegSK(t, S.brilla, S.brilla + 1.5)) + .5 * queSegSK(t, S.brilla + 1.5, S.seanota) + .28 * empuje;
    const grimr = (t >= S.playa - .05 && t < S.playaE + .1) || (t >= S.broma - .05 && t < S.bromaE + .1) || t >= S.seanota - .05;
    const expr = grimr ? 'brillo' : t < S.cierra ? undefined : t < S.playa ? 'parpadeo' : t < S.broma ? 'alarma' : 'sarcasmo';
    const items = (put_, tt, D) => { const [ax, ay, azz] = D.asiento;
      skiSK(put_, t, ax, azz, { ...skiEstadoSK(t), ...D.opcSK(ax, azz), y: ay, anim: 'sentadoBalda', dir: 1, expr, papel: false, onda: .6 });
      monstruoSK(put_, t, 'brusca', bx, bz, { ...D.opcSK(bx, bz), anim: t < T.traga ? 'pasta' : t < T.traga + .9 ? 'traga' : 'mirar', alga: t < T.traga + .5 ? 1 : 0, t0: t < T.traga ? T.traga - 6.5 * .18 - 12 * 1.44 : T.traga, dir: 1 });
      monstruoSK(put_, t, 'pliego', lx, lz, { ...D.opcSK(lx, lz), anim: t < T.clac - .18 ? 'cuentas' : t < T.clac + .06 ? 'cerrar' : 'cerrado', t0: t < T.clac - .18 ? 0 : T.clac - .18, dir: 1 });
      if (t >= T.clac && t < T.clac + 1) put_(lz - 30, () => queOnoSK('¡CLAC!', t, T.clac, lx + 10, 86, lz - 30, { dur: .9, k: 1.3 }));
      if (general) quePecesSK(put_, t, { fase: 11, x0: 300, x1: 3600, per: 9, a: .6 * sm(queSegSK(t, S.brilla, S.brilla + 2)) });
      /* la luz de lo hondo, detrás de todos: en los generales llena el vacío de la derecha; en los planos cortos asoma por debajo, detrás de SKI y de la farola */
      if (general) queFondoBrillaSK(put_, t, 1560, sube, .8, 1.0, .65 + .8 * sube); else if (P.n === 'tres') queFondoBrillaSK(put_, t, 1900, sube, 1.0, .62, .3 + .45 * sube); else queFondoBrillaSK(put_, t, 1560, sube, .86, 1.05, .6 + .7 * sube); };
    const D = bordeSK(put, t, { items, brilla: queBrillaT0SK(t, K) });
    queResplandorSK(t, empuje, general ? { y: .1 } : { y: .3, k: .8 }); tint([196, 246, 255], .22 * empuje, 'screen');
    if (general) POS.ski = H * .2; if (P.n === 'tres') POS.ski = H * .9;
    queGrimrSK(); fadeTo('#fff', queSegSK(t, S.cae - .3, S.cae)); return; }
  /* ---------- el almacén: el frasco nuevo, y esta vez se aterriza ----------
     Los sitios: SKI cae donde dice E2 (D.suelo.ski) y da el paso hacia +x: la huella queda a 64 cm, a su derecha, y el rastro (el de D.rastro, arrimado 50 cm a la
     estantería de la derecha para que no lo pise nadie) pasa al lado. Pliego, detrás a la izquierda; Brusca, delante a la izquierda (fuera de los planos cortos). */
  const N = NEG_ALMACEN_SK, [sx, sz] = N.SKI, hx = sx + 64, hz = sz - 2, [px0, py0, pz0] = N.PIE, bx = -150, bz = 470, lx = -140, lz = 800, pie = SKI.cell * 4.5;
  if (P.n === 'huella') { const L = queSueloPintaSK(), u = queSegSK(t, P.a, P.b), z = lerp(1.0, 1.06, u); ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.imageSmoothingEnabled = false; ctx.drawImage(L, W / 2 - W * z / 2, H / 2 - H * z / 2, W * z, H * z); ctx.restore(); T0();
    /* el rastro, al lado (delante de la puntera: en el inserto, arriba): la misma cinta de recRastroSK, vista desde arriba */
    { const q = Math.max(2, Math.round(H / 180)), yb = H * (.15 - .03 * u), col = (r, al) => `rgba(${176 * r | 0},${226 * r | 0},${204 * r | 0},${al * .5})`, borde = x => Math.round((yb + Math.sin(x * .011 + 1) * H * .014 + Math.sin(x * .037) * H * .005) / q) * q; ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0);
      for (let x = 0; x < W; x += q * 2) { const y = borde(x); ctx.fillStyle = col(.36, .46); ctx.fillRect(x, 0, q * 2, y); ctx.fillStyle = col(.82, .3); ctx.fillRect(x, 0, q * 2, y - q * 2); ctx.fillStyle = col(1.15, .6); ctx.fillRect(x, y - q * 5, q * 2, q * 2); ctx.fillStyle = 'rgba(255,255,255,.25)'; ctx.fillRect(x, y - q * 4, q * 2, q); }
      for (let i = 0; i < 7; i++) { const k = Math.max(0, Math.sin(t * (1.4 + hsh(i, 3)) + i * 2.1)) ** 6; if (k < .05) continue; ctx.fillStyle = `rgba(236,255,244,${.8 * k})`; const x = Math.round(W * hsh(i, 1) / q) * q, y = Math.round(yb * (.1 + .6 * hsh(i, 2)) / q) * q; ctx.fillRect(x, y, q, q); ctx.fillRect(x - q, y, q * 3, q / 2); ctx.fillRect(x, y - q, q / 2, q * 3); }
      ctx.restore(); T0(); }
    huellaSK(null, t, 0, 0, { pantalla: [W * .5, H * .56, H * .72 * z], ang: PI * .5 - .12, a: .92 }); postFx(t, { tone: [255, 238, 214], vig: .85 }); POS.ski = H * .2; queGrimrSK(); return; }
  const u6 = queSegSK(t, S.rastro, S.END), fr = queSegSK(t, T.frasco, T.pasillo), sube = sm(queSegSK(t, S.hueco - 1.2, S.hueco + 1.6));
  const C = { frasco: () => { const y = py0 - 15 - 330 * Math.pow(1 - clamp(fr / .34), 2.2) + 150 * Math.pow(clamp((fr - .8) / .2), 2); return cEnc(px0 - 44, pz0, 5.4, y, 20, pz0 - 290, y + 15); },
    pasillo: [[sx + 10, sz, 1.9, -90, 60, sz - 510, -110], [-10, sz, 1.0, -190, 70, 90, -150], x => sm(queSegSK(t, S.pasillo - .5, T.siguiente))],
    siguiente: [[sx + 30, sz, 2.9, 0, 225, sz - 230, -90], [sx + 30, sz, 3.05, 0, 230, sz - 230, -90]],
    nocontesta: [[sx + 60, sz, 7.2, -112, 0, sz - 230, -124], [sx + 54, sz, 8.0, -114, 0, sz - 230, -124], x => x],
    alto: [[0, sz, .8, -200, 40, -60, -500], [0, sz, .74, -200, 40, -60, -520], x => x],
    paso: [[hx - 16, hz, 4.0, -10, 200, hz - 320, -300], [hx - 4, hz, 4.4, -10, 200, hz - 320, -300]],
    /* el travelling arranca ya por delante de SKI, mirando al rastro, y avanza a paso fijo (85 cm/s); la mirada sube y, al subir, entra el Hueco por arriba
       (hacia hueco + 0,2); la cámara pasa por debajo sin frenar y él sale por arriba antes del negro */
    rastro: () => { const zc = lerp(sz + 40, sz + 585, u6), cy = lerp(-260, -150, sm(queSegSK(u6, .15, .7))); return cEnc(lerp(120, 104, sm(queSegSK(u6, .3, 1))), zc + 450, 1.25, cy, lerp(-390, 230, sube), zc, cy); } };
  const cc = C[P.n]; if (typeof cc === 'function') camSet(cc()); else queCamSK(t, P, C);
  queTiembleSK(t, [[T.pies, .5], [T.brusca, .25], [T.pliego, .12]]);
  /* SKI: cae de pie, flexiona, se endereza; mira a un lado y a otro; da un paso (la bota izquierda pisa la huella) y otro corto para dejarla atrás */
  const cae = (t0, alto = 760, dur = .45) => t < t0 ? alto * Math.pow(clamp((t0 - t) / dur), 1.6) : 0;
  const skx = t < T.anda ? sx : t < T.sigue ? lerp(sx, hx - pie, queSegSK(t, T.anda, T.pisa)) : lerp(hx - pie, hx + 42, sm(queSegSK(t, T.sigue, T.quieto)));
  const anda = (t >= T.anda && t < T.pisa) || (t >= T.sigue && t < T.quieto);
  const sanim = t < T.pies ? 'caida' : t < T.pies + .5 ? 'guardia' : anda ? 'andar' : 'reposo';
  const sdir = t >= T.mira1 && t < T.mira2 ? -1 : 1, sexpr = t < T.pies ? 'sarcasmo' : t < S.pasillo ? 'alarma' : t >= S.nocontesta + 1.0 && t < S.nocontesta + 1.2 ? 'parpadeo' : t >= S.nocontesta && t < T.paso ? 'triste' : undefined;
  const luzA = (D, x, z) => ({ ...D.opcSK(x, z), borde: { col: [255, 226, 180], a: .5, lado: 'arriba' }, sombraCol: '4,3,6', sombraA: .5 });
  const items = (put_, tt, D) => { recRastroSK(put_, t, D.rastro.map(([x, z]) => [Math.min(160, x + 50), z]), { ancho: 90, a: .5 }); if (P.n === 'frasco') return;
    if (t >= T.pasillo - .1) skiSK(put_, t, skx, sz, { ...skiEstadoSK(t), ...luzA(D, skx, sz), y: cae(T.pies), anim: sanim, i: t < T.pies ? 0 : undefined, t0: anda ? (t < T.sigue ? T.anda : T.sigue) : T.pies, dir: sdir, expr: sexpr, sombra: t >= T.pies - .12 });
    monstruoSK(put_, t, 'brusca', bx, bz, { ...luzA(D, bx, bz), y: cae(T.brusca), anim: t < T.brusca + .5 ? 'reposo' : 'mirar', dir: 1, alga: 0, sombra: t >= T.brusca - .12 });
    monstruoSK(put_, t, 'pliego', lx, lz, { ...luzA(D, lx, lz), y: cae(T.pliego) + (t >= T.pliego ? 26 * Math.abs(Math.sin((t - T.pliego) * 9)) * Math.exp(-(t - T.pliego) * 5) : 0), anim: t < T.abre ? 'cerrado' : t < T.abre + .5 ? 'abrir' : 'reposo', t0: T.abre, dir: 1, sombra: t >= T.pliego - .12 });
    if (t >= T.pisa) huellaSK(put_, t, hx, hz, { largo: 46, ang: 0, t0: T.pisa, a: .85 }); };
  almacenSK(put, t, { dePie: true, polvo: 1, pieIzq: T.frasco, hueco: P.n === 'rastro' ? { a: .85, frio: 1.6 } : undefined, aterriza: [T.pies, sx, sz], items });
  if (P.n === 'frasco') { POS.ski = H * .8; fadeTo('#fff', 1 - queSegSK(t, P.a, P.a + .25)); }
  if (P.n === 'alto' || (P.n === 'pasillo' && t < S.pasillo)) POS.ski = H * .2;
  queGrimrSK(); fadeTo('#000', queSegSK(t, S.END - .95, S.END - .15)); }

/* ===================================================================== 11 · SE ANOTA (SKFIN) =====================================================================
   la losa tallada (sus runas ámbar se encienden alrededor) · ÉTER: 9 % (la talla se llena de luz) · Se anota. · los créditos (Las desventuras de SKI ·
   4 · Precio por kilo · el reparto nuevo · Almagre Studios). La misma tarjeta de los capítulos 1 a 3 (portada de ../cap3/src/60_ballena.js). */
function queRunaSK(sd) { const L = [[[.5, 0], [.5, 1.6]]], r = hsh(sd, 1);
  if (r < .25) L.push([[.5, .2], [1, .6]], [[.5, .7], [1, 1.1]]); else if (r < .5) L.push([[.5, .3], [0, .8]], [[.5, .3], [1, .8]]); else if (r < .75) L.push([[0, .2], [1, 1.2]], [[1, .2], [0, 1.2]]); else L.push([[.5, .1], [1, .5]], [[1, .5], [.5, .9]], [[.5, .9], [1, 1.5]]);
  return L; }
function queMascaraSK(cx, cy, cell, on, o = {}) { if (typeof SKI_MASCARA === 'undefined' || typeof SKI_PAL === 'undefined') return; const M = SKI_MASCARA, w = M[0].length, h = M.length, x0 = Math.round(cx - w * cell / 2), y0 = Math.round(cy - h * cell / 2), P = SKI_PAL;
  ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = o.a ?? 1;
  ctx.fillStyle = 'rgb(20,16,26)'; for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) if (M[y][x] !== '.') ctx.fillRect(x0 + x * cell - cell, y0 + y * cell - cell, cell * 3, cell * 3);
  for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) { const ch = M[y][x]; if (ch === '.') continue; let c = P[ch] || P.M; if ('RGO'.includes(ch)) c = mixc(ch === 'R' ? [40, 30, 40] : [14, 10, 18], P[ch], on); ctx.fillStyle = cssc(c); ctx.fillRect(x0 + x * cell, y0 + y * cell, cell, cell); }
  ctx.restore(); T0(); }
function queLosaPintaSK() { if (QUE_X_SK.losa) return QUE_X_SK.losa; const w = 320, h = 180;
  const c = decPixSK(w, h, (x, y) => { const n = FBM(x * .04, y * .06, 4), m = FBM(x * .12 + 9, y * .12, 2), v = clamp(.45 + n * .5 + m * .15 - Math.pow(Math.abs(x - w / 2) / (w / 2), 4) * .3);
    const R = [[18, 20, 28], [30, 34, 46], [46, 52, 66], [66, 74, 90], [92, 100, 116]]; return R[Math.min(4, Math.floor(v * 5))]; });
  const g = c.getContext('2d'); g.strokeStyle = 'rgba(8,8,14,.8)'; g.lineWidth = 1; for (let i = 0; i < 9; i++) { let x = hsh(i, 11) * w, y = hsh(i, 12) * h; g.beginPath(); g.moveTo(x, y); for (let k = 0; k < 5; k++) { x += (hsh(i, k + 13) - .5) * 30; y += (hsh(i, k + 19) - .5) * 20; g.lineTo(x | 0, y | 0); } g.stroke(); }
  g.fillStyle = 'rgba(8,8,14,.7)'; g.fillRect(10, 10, w - 20, 2); g.fillRect(10, h - 12, w - 20, 2); g.fillRect(10, 10, 2, h - 20); g.fillRect(w - 12, 10, 2, h - 20);
  g.fillStyle = 'rgba(140,150,170,.35)'; g.fillRect(10, 12, w - 20, 1); g.fillRect(12, 10, 1, h - 20);
  return (QUE_X_SK.losa = c); }
function queTalladoSK(txt, cx, cy, size, k, a = 1, pul = 1) { ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = a; ctx.font = `700 ${size}px "Cinzel", serif`; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.fillStyle = 'rgba(150,160,180,.35)'; ctx.fillText(txt, cx, cy + size * .05); ctx.fillStyle = 'rgb(10,10,16)'; ctx.fillText(txt, cx, cy);
  if (k > 0) { const w = ctx.measureText(txt).width, x0 = cx - w / 2; ctx.save(); ctx.beginPath(); ctx.rect(x0 - 4, cy - size, (w + 8) * k, size * 2); ctx.clip();
    ctx.shadowColor = `rgba(255,150,50,${.9 * pul})`; ctx.shadowBlur = size * .4; ctx.fillStyle = 'rgb(255,186,84)'; ctx.fillText(txt, cx, cy); ctx.shadowBlur = 0; ctx.fillStyle = 'rgba(255,240,200,.6)'; ctx.fillText(txt, cx, cy - size * .03); ctx.restore(); }
  ctx.restore(); T0(); }
const QUE_REPARTO_SK = ['la Recolectora', 'don Lenguado', 'don Estoque', 'el Negociado 14', 'doña Octavia', 'el burbujero'];
function sceneFinSK(t) { T_TP = t; SHX = 0; SHY = 0; const S = SKFIN, L = queLosaPintaSK(); fill('#000');
  const cred = queSegSK(t, S.creditos - .2, S.creditos + .8);
  if (cred < 1) { ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.imageSmoothingEnabled = false; const z = lerp(1.04, 1, sm(queSegSK(t, S.A, S.creditos))); ctx.globalAlpha = 1 - cred; ctx.drawImage(L, W / 2 - W * z / 2, H / 2 - H * z / 2, W * z, H * z);
    const n = 22, u = queSegSK(t, S.piedra, S.eter9 + .3);
    for (let i = 0; i < n; i++) { const kk = clamp(u * n * 1.2 - i), side = i < n / 2, j = side ? i : i - n / 2, x = W * (.1 + .8 * (j + .5) / (n / 2)), y = side ? H * .1 : H * .66, R = queRunaSK(410 + i), s = H * .03;
      ctx.lineWidth = Math.max(2, H / 240); ctx.strokeStyle = kk > 0 ? `rgba(255,${160 + 70 * kk},70,${.3 + .7 * kk})` : 'rgba(6,6,12,.8)'; ctx.beginPath(); for (const [p, q] of R) { ctx.moveTo(x - s / 2 + p[0] * s, y - s * .8 + p[1] * s); ctx.lineTo(x - s / 2 + q[0] * s, y - s * .8 + q[1] * s); } ctx.stroke(); }
    ctx.restore(); T0();
    const pul = .85 + .15 * Math.sin(t * 3);
    queTalladoSK('ÉTER: 9 %', W / 2, H * .31, H * .13, sm(queSegSK(t, S.eter9, S.eter9 + 1.4)), 1 - cred, pul);
    queTalladoSK('Se anota.', W / 2, H * .49, H * .08, sm(queSegSK(t, S.seanota, S.seanota + .9)), 1 - cred, pul);
    lightsBegin(); T0(); LGF(0, -H * .08 / U, H * .9 / U, '255,160,60', .22 * sm(queSegSK(t, S.eter9, S.eter9 + 1.4)) * (1 - cred)); lightsComp(1); }
  if (cred > 0) { const c0 = S.creditos, a1 = sm(queSegSK(t, c0 + .3, c0 + 1.3)), a2 = sm(queSegSK(t, c0 + 1.2, c0 + 2.2)), a3 = sm(queSegSK(t, c0 + 4.4, c0 + 5.4));
    if (a1 > 0) queMascaraSK(W / 2, H * .17, Math.max(2, Math.round(H / 720 * 5)), .55 + .45 * Math.sin(t * 2.4) ** 2, { a: a1 });
    ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    ctx.globalAlpha = a1; ctx.fillStyle = 'rgb(236,232,226)'; ctx.font = `700 ${H * .075}px "Cinzel", serif`; ctx.fillText('Las desventuras de SKI', W / 2, H * .34);
    ctx.globalAlpha = a2; ctx.fillStyle = 'rgb(255,186,90)'; ctx.font = `${H * .042}px "Cinzel", serif`; ctx.fillText('4  ·  Precio por kilo', W / 2, H * .445);
    /* el reparto nuevo, de uno en uno, en dos renglones */
    ctx.font = `${H * .027}px "Space Mono", monospace`; ctx.fillStyle = 'rgb(150,196,206)'; ctx.globalAlpha = sm(queSegSK(t, c0 + 2.0, c0 + 2.8)) * .9; ctx.fillText('con', W / 2, H * .56);
    ctx.font = `${H * .034}px "Cinzel", serif`; ctx.fillStyle = 'rgb(214,222,224)'; QUE_REPARTO_SK.forEach((s, i) => { const r = Math.floor(i / 3), j = i % 3; ctx.globalAlpha = sm(queSegSK(t, c0 + 2.3 + i * .32, c0 + 3.0 + i * .32)); ctx.fillText(s, W * (.5 + (j - 1) * .25), H * (.63 + r * .065)); });
    ctx.globalAlpha = a3; ctx.fillStyle = 'rgb(170,166,176)'; ctx.font = `${H * .03}px "Space Mono", monospace`; ctx.fillText('Almagre Studios', W / 2, H * .83);
    ctx.restore(); T0(); }
  postFx(t, { tone: [236, 232, 240], vig: .8 }); POS.grimr = H * .2;   /* el bocadillo, abajo: la talla y sus dos filas de runas quedan por encima */
  fadeTo('#000', 1 - queSegSK(t, S.A, S.piedra + .2)); }

/* ===================================================================== LOS TIEMPOS PARA EL SONIDO =====================================================================
   queTiemposSK(): con la forma y las claves que el músico lee (api/api_c.txt): una clave por escena y, dentro, solo lo que la imagen fija de verdad.
   SKQUE  ronca [t…]  cada inhalación de la farola (el ciclo de bajRonquidoSK: empieza a inhalar cuando su fase vuelve a 0)
          masca [t…]  Brusca: el tirón al alga y el primer mordisco de cada vuelta de «pasta», hasta que se para ofendida
          dobla t     el primer doblez de la etiqueta (el segundo, +0,35) · guarda t  se la mete en la túnica
   SKSAL  brilla [t0, t1]  el fondo brilla · cierra t  la tapa de Pliego (¡CLAC!) · traga t  el trago de Brusca · cae [t0, t1]  el túnel y el primer cuadro del almacén
          frasco t  el «Pie izq.» en el centro del cuadro · aterriza [SKI, Brusca, Pliego] · paso t  el pie izquierdo en el polvo
   SKFIN  losa t
   (cortes: los cortes de montaje, por si alguien quiere cortar con ellos; no suena) */
function queTiemposSK() { const Q = queQueTSK(), Z = queSalTSK(), S = SKSAL, r = x => +x.toFixed(2);
  const per = typeof BAJ_RONCA_SK !== 'undefined' ? BAJ_RONCA_SK.per : 3.8, ronca = [], masca = [];
  for (let k = Math.ceil((SKQUE.borde + .2) / per); k * per < SKQUE.END - .6; k++) ronca.push(r(k * per));
  for (let k = 0; k < 16; k++) for (const f of [1, 5]) { const x = Q.pasta0 + k * 1.44 + f * .18; if (x > SKQUE.borde + .3 && x < Q.para - .1) masca.push(r(x)); }
  return {
    SKQUE: { ronca, masca, dobla: r(Q.dobla1), guarda: r(Q.guarda + .15),
      cortes: [Q.mira, Q.inserto, Q.ski, Q.pliego, Q.tres, Q.ofendida, Q.caro, Q.mascara, Q.silencio, Q.dobla0, Q.tenazas, Q.ondea].map(r) },
    SKSAL: { brilla: [r(S.brilla), r(S.cae)], cierra: r(Z.clac), traga: r(Z.traga + .3), cae: [r(Z.tunel), r(Z.frasco)], frasco: r(Z.frasco + .34 * (Z.pasillo - Z.frasco)),
      aterriza: [r(Z.pies), r(Z.brusca), r(Z.pliego)], paso: r(Z.pisa),
      cortes: [Z.tres, Z.cerca, Z.playa, Z.enserio, Z.broma, Z.broma2, Z.nobien, Z.seanota, Z.tunel, Z.frasco, Z.pasillo, Z.siguiente, Z.nocontesta, Z.alto, Z.paso, Z.huella, Z.rastro].map(r) },
    SKFIN: { losa: r(SKFIN.piedra) } }; }

/* ===================================================================== LA CARGA =====================================================================
   Se pintan una vez la losa y el suelo del inserto, y se calienta un cuadro de cada decorado (lo demás se pinta al pasar) */
LOAD_SK.push(['Doblando la etiqueta…', () => { QUE_QUET_SK = QUE_SALT_SK = null; for (const f of [queLosaPintaSK, queSueloPintaSK]) try { f(); } catch (e) { }
  const P0 = POS; for (const t of [SKQUE.etiqueta, SKSAL.cae + .5, SKSAL.pasillo + 1, SKSAL.hueco + 1.5, SKFIN.piedra + .2]) { try { POS = {}; drawSeqSK(t); } catch (e) { /* el barrido lo dirá */ } } POS = P0; }]);
