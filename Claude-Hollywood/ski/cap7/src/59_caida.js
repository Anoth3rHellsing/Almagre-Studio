/* =====================================================================
   SKI · capítulo 7 «La Compañía Gris» · director D13 · 59_caida.js (prefijo cai / CAI_, sufijo SK)
   · sceneCaidaSK(t)  SKCAI 664,4–713,5  LA CAÍDA, CALLADA: sin música y sin chiste. El agujero visto desde abajo (la luz de la Fragua que se aleja,
                      Pim asomado con la tapa en la mano, Brusca y Pliego cayendo detrás), el túnel de mundos casi a oscuras (psrCaidaSK de E6) y la
                      conversación con Grímr en planos cada vez más cerrados; «Hace frío» (el golpe de runas) y «No. Esa ya no vale.»; la cámara se va
                      sola hacia atrás y los tres quedan en lo negro («mucho rato»); la máscara a oscuras («...No era el siguiente.»), una luz
                      cálida que sube; ATERRIZAN en el almacén (polvo, estanterías), la ventanilla ABIERTA, el timbre, y el plano general con la
                      nave apagándose: solo la ventanilla encendida («Tengo una petición.»). Negro.
   · sceneFinSK(t)    SKFIN 713,5–731,8  la losa tallada de los capítulos 1 a 6: ÉTER: 17 % · Se anota. · EN SECO (SKFIN.silencio: nada; la talla
                      deja de respirar) · los créditos (7 · La Compañía Gris)
   · caiTiemposSK()   los instantes finos para el sonido ({ SKCAI, SKFIN })
   · CAI_SK           los sitios (dónde caen y dónde quedan los tres delante de la ventanilla: el capítulo 8 empieza ahí)
   Decorados: psrCaidaSK (24_pasarela.js, E6), venVentanillaSK y VEN_ENC_SK (../src/32_ventanilla.js, E7; si falta, psrLlegadaSK con su respaldo),
   almPolvoSK (../src/26_almacen.js). SKI con ski7SK (K7: cae, aterriza); Brusca (monstruoSK: saltaTarro, masticar) y Pliego (seresSK: cerrado, abrir).
   Todo es función de t; sin ctx.filter; lo pintado (la losa) se pinta una vez.
   ===================================================================== */
const caiTSK = (t, a, b) => clamp((t - a) / Math.max(1e-3, b - a));
const caiEnSK = (t, a, b) => t >= a && t < b;
function caiPlanoSK(t, K) { let i = 0; while (i < K.length - 1 && t >= K[i + 1][0]) i++; const a = K[i][0], b = i < K.length - 1 ? K[i + 1][0] : a + 6;
  return { n: K[i][1], a, b, k: K[i][2] ?? 1.03, i, u: clamp((t - a) / Math.max(.01, b - a)) }; }
function caiVeloSK(a, col = '4,3,8') { if (a < .005) return; ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.fillStyle = `rgba(${col},${Math.min(1, a)})`; ctx.fillRect(0, 0, W, H); ctx.restore(); T0(); }
let CAI_X_SK = {};

/* =====================================================================
   LOS SITIOS
   tunel (cm, con la cámara mirando hacia abajo por el túnel, en el eje de la caída): SKI en el centro, a 600; Brusca y Pliego, que saltaron
     detrás de él, más cerca de la cámara (más arriba) y a los lados.
   almacen (las coordenadas de la nave del capítulo 5, ALM_NAVE_SK / VEN_V_SK: la pared de la ventanilla en z 1650, la ventanilla en x 1010, el
     canto del mostrador en z 1610): donde caen, que es donde se quedan, de cara a la ventanilla. [x, z, dir]. El capítulo 8 (SKHUE) los recoge
     aquí: SKI da dos pasos y se sienta en VEN_V_SK.SITIOS.huelga.ski (985, 1588).
   caen: segundos después de SKCAI.aterrizan en que toca el suelo cada uno (SKI, Brusca, Pliego).
   ===================================================================== */
const CAI_SK = {
  tunel: { ski: [0, 40, 600], brusca: [-205, 70, 400], pliego: [215, 10, 455] },
  almacen: { ski: [962, 1452, 1], brusca: [1096, 1474, -1], pliego: [858, 1428, 1] },
  caen: { ski: .17, brusca: .52, pliego: .84 },
};
function caiCaenSK() { const A = SKCAI.aterrizan, C = CAI_SK.caen; return { ski: A + C.ski, brusca: A + C.brusca, pliego: A + C.pliego }; }

/* =====================================================================
   1 · EL AGUJERO, DESDE ABAJO (el primer plano: mirando hacia arriba mientras cae)
   La piedra de la cornisa por debajo, con el agujero que deja la luz de la Fragua (naranja; arriba, el rosa del alba); el borde que todavía brilla
   morado (lo que abrió Grímr) y se apaga; Pim asomado con la tapa del tarro en la mano; Brusca y Pliego, a contraluz, cayendo detrás. El túnel
   de mundos se va cerrando alrededor (los anillos se alejan hacia el agujero, al revés que en psrCaidaSK).
   ===================================================================== */
function caiAnillosSK(t, cx, cy, fase, osc, R0) {
  if (typeof decTunelPaintSK === 'function') decTunelPaintSK(); const K = typeof DEC_SK !== 'undefined' && DEC_SK.tunel; if (!K) return; const N = 12;
  ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.imageSmoothingEnabled = false;
  for (let i = N; i >= 0; i--) { const d = (i - (((fase % 1) + 1) % 1) + 1) / N * 3.2 + .05, d2 = d + 3.2 / N, r1 = R0 / d, r0 = R0 / d2; if (r0 > R0 * 3) continue;
    const mi = (((Math.floor(fase) - i) % 7) + 7) % 7, rot = t * .05 + i * .19, fog = clamp((d - .9) / 2.2), k = clamp(osc + (1 - osc) * fog * .9); if (k > .975) continue;
    ctx.save(); ctx.beginPath(); ctx.arc(cx, cy, r1 * 1.005, 0, TAU); ctx.arc(cx, cy, r0, 0, TAU, true); ctx.clip(); ctx.translate(cx, cy); ctx.rotate(rot); ctx.globalAlpha = 1 - k; ctx.drawImage(K[mi], -r1, -r1, r1 * 2, r1 * 2); ctx.restore(); }
  ctx.restore(); T0(); }
/* el borde de piedra del agujero (un polígono con muescas, fijo: semilla) */
function caiBordeSK(cx, cy, r, sem = 0) { const P = []; for (let k = 0; k < 40; k++) { const an = k / 40 * TAU, e = 1 + (hsh(k, 7 + sem) - .5) * .14 + Math.sin(an * 3 + 1.2) * .05 + Math.sin(an * 7) * .025; P.push([cx + Math.cos(an) * r * e, cy + Math.sin(an) * r * e * .92]); } return P; }
function caiPoliSK(P) { ctx.beginPath(); P.forEach((p, i) => i ? ctx.lineTo(p[0], p[1]) : ctx.moveTo(p[0], p[1])); ctx.closePath(); }
/* Pim asomado al borde, a contraluz: la cabeza con el casco, los ojos (por una vez se le ven), el brazo y la tapa del tarro */
function caiPimSilSK(cx, cy, r, a) { if (a <= 0) return; const s = r * .2, hx = cx + r * .08, hy = cy - r * .74;
  ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = a; ctx.fillStyle = 'rgb(22,12,12)';
  ctx.beginPath(); ctx.ellipse(hx, hy - s * .25, s * 1.05, s * .9, 0, 0, TAU); ctx.fill();                                    /* la cabeza */
  ctx.beginPath(); ctx.ellipse(hx, hy - s * .75, s * 1.3, s * .62, 0, PI, TAU); ctx.fill(); ctx.fillRect(hx - s * 1.38, hy - s * .8, s * 2.76, s * .22);   /* el casco, con su ala */
  ctx.fillRect(hx - s * .1, hy - s * 1.6, s * .2, s * .32);                                                                    /* el pincho del casco */
  ctx.beginPath(); ctx.ellipse(hx - s * 1.0, hy - s * .1, s * .32, s * .2, -.3, 0, TAU); ctx.fill();                            /* la oreja */
  ctx.beginPath(); ctx.moveTo(hx + s * .7, hy + s * .1); ctx.lineTo(hx + s * 2.2, hy - s * .1); ctx.lineWidth = s * .34; ctx.strokeStyle = 'rgb(22,12,12)'; ctx.stroke();   /* el brazo */
  ctx.beginPath(); ctx.ellipse(hx + s * 2.6, hy - s * .25, s * 1.0, s * .34, -.18, 0, TAU); ctx.fill();                         /* la tapa del tarro */
  ctx.globalCompositeOperation = 'lighter'; ctx.strokeStyle = 'rgba(255,150,70,.55)'; ctx.lineWidth = Math.max(1, s * .09);
  ctx.beginPath(); ctx.ellipse(hx, hy - s * .75, s * 1.3, s * .62, 0, PI * 1.05, TAU * .98); ctx.stroke(); ctx.beginPath(); ctx.ellipse(hx + s * 2.6, hy - s * .25, s * 1.0, s * .34, -.18, PI * 1.1, TAU * .97); ctx.stroke();
  ctx.fillStyle = 'rgba(255,236,200,.9)'; const e = Math.max(1, Math.round(s * .2)); ctx.fillRect(Math.round(hx - s * .42), Math.round(hy + s * .02), e, e); ctx.fillRect(Math.round(hx + s * .2), Math.round(hy + s * .02), e, e);   /* los ojos */
  ctx.restore(); T0(); }
function caiAgujeroSK(t) {
  const Z = SKCAI, a = Math.max(0, t - Z.A), cx = W * .5 + Math.sin(a * .5) * W * .012, cy = H * .44 + Math.cos(a * .4) * H * .01, r = H * .36 / (1 + .62 * a + .22 * a * a);
  fill('rgb(3,2,6)'); caiAnillosSK(t, cx, cy, -a * .3, .84, Math.hypot(W, H) * .6);
  /* la piedra de abajo de la cornisa, alrededor del agujero: negra, con el canto encendido por la luz que entra */
  ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0);
  const g0 = ctx.createRadialGradient(cx, cy, r * .9, cx, cy, r * 2.6); g0.addColorStop(0, 'rgba(120,46,24,.95)'); g0.addColorStop(.25, 'rgba(40,16,12,.9)'); g0.addColorStop(1, 'rgba(8,4,6,0)');
  ctx.fillStyle = g0; ctx.beginPath(); ctx.arc(cx, cy, r * 2.6, 0, TAU); ctx.fill();
  /* el agujero: la luz de la Fragua (naranja) y, arriba del todo, la boca del cráter, ya rosa (el alba) */
  const P = caiBordeSK(cx, cy, r, 3); caiPoliSK(P); ctx.save(); ctx.clip();
  const g1 = ctx.createRadialGradient(cx, cy - r * .2, 0, cx, cy, r * 1.1); g1.addColorStop(0, 'rgb(255,214,160)'); g1.addColorStop(.45, 'rgb(250,150,84)'); g1.addColorStop(1, 'rgb(170,62,36)');
  ctx.fillStyle = g1; ctx.fillRect(cx - r * 1.3, cy - r * 1.3, r * 2.6, r * 2.6);
  const g2 = ctx.createLinearGradient(0, cy - r, 0, cy + r * .2); g2.addColorStop(0, 'rgba(255,170,190,.55)'); g2.addColorStop(1, 'rgba(255,170,190,0)'); ctx.fillStyle = g2; ctx.fillRect(cx - r * 1.3, cy - r * 1.3, r * 2.6, r * 1.6);
  /* las motas de ceniza que caen detrás de él, por la luz */
  for (let k = 0; k < 18; k++) { const h = q => hsh(k, q + 31), u = (a * (.25 + .2 * h(1)) + h(2)) % 1, an = h(3) * TAU, d = r * (.1 + .9 * h(4)) * (1 - .3 * u);
    ctx.fillStyle = `rgba(60,24,16,${.6 * (1 - u)})`; const s = Math.max(1, Math.round(r * .025 * (1 + u))); ctx.fillRect(Math.round(cx + Math.cos(an) * d), Math.round(cy + Math.sin(an) * d + u * r * .3), s, s); }
  ctx.restore();
  /* el canto de la piedra, al rojo de luz, y lo que queda del brillo de Grímr (morado) apagándose */
  caiPoliSK(P); ctx.lineWidth = Math.max(2, r * .05); ctx.strokeStyle = 'rgb(60,22,14)'; ctx.stroke(); ctx.lineWidth = Math.max(1, r * .02); ctx.strokeStyle = 'rgba(255,170,90,.8)'; ctx.stroke();
  const kb = 1 - sm(caiTSK(t, Z.A, Z.A + 1.8)); if (kb > .01) { ctx.globalCompositeOperation = 'lighter'; caiPoliSK(P); ctx.lineWidth = Math.max(2, r * .12); ctx.strokeStyle = `rgba(150,90,230,${.55 * kb})`; ctx.stroke(); ctx.lineWidth = Math.max(1, r * .04); ctx.strokeStyle = `rgba(230,200,255,${.6 * kb})`; ctx.stroke(); ctx.globalCompositeOperation = 'source-over'; }
  ctx.restore(); T0();
  caiPimSilSK(cx, cy, r, 1 - caiTSK(t, Z.A + 2.2, Z.A + 2.9));
  /* Brusca y Pliego, que saltaron detrás de él: a contraluz, un poco más grandes que el agujero cuando ya es pequeño (van más cerca) */
  camSet(cEnc(0, 1000, 1, 0, 0, 0, 0)); lightsBegin(); T0();
  const sx = (cx - W / 2) / U, sy = (cy - H / 2) / U, kk = .62 + a * .06, sil = { luz: .12, borde: [{ col: [255, 160, 80], a: .7, lado: 'arriba' }], sombra: false, pos: false };
  if (typeof monstruoSK === 'function') monstruoSK(put, t, 'brusca', sx - 120 * kk + Math.sin(a * .9) * 8, 1000, { ...sil, anim: 'saltaTarro', i: 2 + (Math.floor(a * 2.5) % 2), y: -(sy + 70 * kk) - 40, k: .9 * kk, dir: 1 });
  const fP = typeof seresSK === 'function' ? seresSK : typeof monstruoSK === 'function' ? monstruoSK : null;
  if (fP) fP(put, t, 'pliego', sx + 140 * kk + Math.cos(a * .8) * 8, 1000.5, { ...sil, anim: 'cerrado', i: 0, y: -(sy - 20 * kk) - 30, k: .8 * kk, dir: -1 });
  flush(); postFx(t, { tone: [232, 214, 222], vig: .9, paper: .03 }); }

/* =====================================================================
   2 · EL TÚNEL (psrCaidaSK de E6, CALLADO) con la cámara de cada plano: SKI cae boca arriba ('cae'), sin aspavientos
   ===================================================================== */
/* la cámara mirando al punto p = [x, alto, z] del túnel con ps unidades por cm, puesto en (sx, sy) de pantalla (unidades: alto 1000) */
function caiCamTunelSK(p, ps, sx = 0, sy = 0) { const c = cEnc(p[0], p[2], ps, -p[1], sy, 0, -p[1]); c.tx = sx; return c; }
/* SKI en el túnel: un vaivén lento; o.luz (0…1), o.borde (a del borde morado), o.runas, o.calido (0…1: la luz del almacén que sube) */
function caiSkiTunelSK(put_, t, o = {}) {
  const a = t - SKCAI.cae, C = CAI_SK.tunel.ski, x = C[0] + Math.sin(a * .5) * 6, y = C[1] + Math.sin(a * .7) * 4, kc = o.calido || 0;
  const luz = [o.luz ?? .92]; if (kc > .01) luz.push({ col: [255, 190, 120], a: .4 * kc, modo: 'screen' });
  return ski7SK(put_, t, x, C[2], { anim: o.anim || 'cae', dir: o.dir ?? 1, y, sombra: false, luz, borde: [{ col: [150, 110, 220], a: o.borde ?? .85, lado: 'arriba' }].concat(kc > .01 ? [{ col: [255, 200, 140], a: .5 * kc, lado: 'izq' }] : []), runas: o.runas || 0, lento: 1.4 }); }
/* Brusca y Pliego en el túnel (más cerca de la cámara: más arriba en la caída), quietos, a oscuras, con el borde morado */
function caiCompaSK(put_, t, o = {}) {
  const a = t - SKCAI.cae, B = CAI_SK.tunel.brusca, P = CAI_SK.tunel.pliego, L = { luz: o.luz ?? .62, borde: [{ col: [150, 110, 220], a: o.borde ?? .75, lado: 'arriba' }], sombra: false, pos: false };
  if (typeof monstruoSK === 'function') monstruoSK(put_, t, 'brusca', B[0] + Math.sin(a * .6 + 1) * 7, B[2], { ...L, anim: 'saltaTarro', i: 2 + (Math.floor(a * 1.6) % 2), y: B[1] + Math.sin(a * .8) * 5, dir: 1 });
  const fP = typeof seresSK === 'function' ? seresSK : typeof monstruoSK === 'function' ? monstruoSK : null;
  if (fP) fP(put_, t, 'pliego', P[0] + Math.cos(a * .5) * 6, P[2], { ...L, anim: 'cerrado', i: 0, y: P[1] + Math.cos(a * .9) * 4, dir: -1 }); }
/* el plano del túnel: el fondo de E6 y, con la cámara del plano, lo que se pinte (o.dibuja(put_, t, D)). → lo que devuelva dibuja */
function caiTunelSK(t, cam, o = {}) { let R = null;
  if (typeof psrCaidaSK !== 'function') { fill('rgb(3,2,6)'); camSet(cam); lightsBegin(); T0(); R = o.dibuja ? o.dibuja(put, t, {}) : null; flush(); postFx(t, { tone: [214, 206, 236], vig: .9, paper: .03 }); return R; }
  psrCaidaSK(t, { oscuro: o.oscuro, items: (put_, tt, D) => { camSet(cam); R = o.dibuja ? o.dibuja(put_, tt, D) : null; } }); return R; }
/* la luz cálida del almacén, que sube desde abajo antes de aterrizar (encima del cuadro) */
function caiCalidoSK(k) { if (k < .01) return; ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalCompositeOperation = 'screen';
  const g = ctx.createLinearGradient(0, H, 0, H * .25); g.addColorStop(0, `rgba(255,196,130,${.32 * k})`); g.addColorStop(1, 'rgba(255,196,130,0)'); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H); ctx.restore(); T0(); }
/* el golpe de runas de «Hace frío»: 1 en el instante y se apaga en 1,3 s (aquí no hace gracia: es lo de siempre y ya no vale) */
function caiRunasSK(t) { const Z = SKCAI, a = t - Z.frio; let r = a >= -.05 && a < 1.6 ? Math.max(0, 1 - Math.max(0, a) / 1.3) : 0;
  const s = caiTSK(t, Z.siguiente - .2, Z.siguiente + .6) * (1 - caiTSK(t, Z.siguienteE, Z.siguienteE + 1.2)); r = Math.max(r, .42 * sm(s));   /* «...No era el siguiente.»: la máscara, lo único que alumbra */
  return r; }

/* =====================================================================
   3 · LA LLEGADA: el almacén, la ventanilla abierta, el timbre
   ===================================================================== */
/* los tres en el almacén: caen del techo (cada uno a su tiempo, caiCaenSK), polvo; SKI se agacha del golpe y se levanta; Brusca mastica su media
   etiqueta; Pliego abre la tapa. En el último plano (o.espalda) SKI de espaldas, mirando la ventanilla. */
function caiReparteSK(put_, t, D, o = {}) {
  const T = caiCaenSK(), Q = CAI_SK.almacen, cae = t0 => t0 - t > 0 ? Math.min(900, 2600 * (t0 - t) * (t0 - t)) : 0, op = (x, z) => (D && D.opcSK ? D.opcSK(x, z, {}) : {}), R = {};
  for (const [id, sem, n, l] of [['ski', 1, 12, 150], ['brusca', 2, 8, 110], ['pliego', 3, 7, 100]]) if (typeof almPolvoSK === 'function' && t >= T[id]) almPolvoSK(put_, t, Q[id][0], Q[id][1], { t0: T[id], largo: l, r: 110, n, sem, a: .45 });
  { const [x, z, dir] = Q.ski, y = cae(T.ski), a = t - T.ski, q = { ...op(x, z), dir };
    if (o.espalda && SKI.ANIM.espalda && SKI.ANIM.espalda.reposo) Object.assign(q, { vista: 'espalda', anim: 'reposo' });
    else if (t < T.ski + 1.15) Object.assign(q, { anim: 'aterriza', i: a < 0 ? 0 : Math.min(5, 1 + Math.floor(a / .1)), y, sombra: y < 60 });
    else Object.assign(q, { anim: t > SKCAI.almacen + .8 ? 'escucha' : 'reposo', t0: SKCAI.almacen + .8 });
    R.ski = typeof ski7SK === 'function' ? ski7SK(put_, t, x, z, q) : null; }
  if (typeof monstruoSK === 'function') { const [x, z, dir] = Q.brusca, y = cae(T.brusca), a = t - T.brusca;
    const q = a < 0 ? { anim: 'saltaTarro', i: 3, y, sombra: y < 60 } : a < .2 ? { anim: 'saltaTarro', i: 4 } : a < .5 ? { anim: 'saltaTarro', i: 5 } : { anim: 'masticar', t0: T.brusca + .5 };
    R.brusca = monstruoSK(put_, t, 'brusca', x, z, { ...op(x, z), dir, ...q }); }
  { const f = typeof seresSK === 'function' ? seresSK : typeof monstruoSK === 'function' ? monstruoSK : null, [x, z, dir] = Q.pliego, y = cae(T.pliego), ab = T.pliego + 1.3;
    if (f) R.pliego = f(put_, t, 'pliego', x, z, { ...op(x, z), dir, y, sombra: y < 60, ...(t < ab ? { anim: 'cerrado', i: 0 } : t < ab + .7 ? { anim: 'abrir', t0: ab } : { anim: 'reposo' }) }); }
  return R; }
/* el decorado de la llegada con la cámara puesta: la ventanilla de E7 (o el respaldo de E6); o.nave (0…1) y o.reparte (false: sin personajes) */
function caiLlegadaSK(t, cam, o = {}) { camSet(cam); let R = {};
  const items = (put_, tt, D) => { if (o.reparte !== false) R = caiReparteSK(put_, tt, D, o); R.D = D; };
  if (typeof venVentanillaSK === 'function') venVentanillaSK(put, t, { nave: o.nave ?? .45, polvo: null, items });
  else if (typeof psrLlegadaSK === 'function') psrLlegadaSK(put, t, { propia: true, polvo: null, items });
  else { fill('rgb(20,18,24)'); lightsBegin(); T0(); items(put, t, {}); flush(); }
  return R; }
const caiVenEncSK = (n, def) => (typeof VEN_ENC_SK !== 'undefined' && VEN_ENC_SK.ventanilla && VEN_ENC_SK.ventanilla[n]) || def;
function caiAlmCamSK(e, b, u) { return typeof almCamSK === 'function' ? almCamSK(e, b, u) : cEnc(e[0], e[1], e[2], e[3], e[4], e[5], e[6]); }

/* =====================================================================
   LOS PLANOS · [inicio, nombre, empuje hasta el corte]
   ===================================================================== */
let CAI_K_SK = null;
function caiPlanosSK() { const Z = SKCAI; return CAI_K_SK || (CAI_K_SK = [
  [Z.A, 'agujero', 1], [Z.cae + 2.8, 'medio', 1.05], [Z.deuda - .25, 'mascara', 1.03], [Z.creia - .25, 'tres', 1.03], [Z.calla - .2, 'mascara2', 1.02],
  [Z.quieres - .25, 'dQuieres', 1.06], [Z.quieres + 1.5, 'medio2', 1.04], [Z.frio - .2, 'frio', 1.02], [Z.novale - .25, 'rato', 1], [Z.siguiente - .25, 'oscuro', 1.05], [Z.que - .1, 'dQue', 1.08],
  [Z.aterrizan, 'aterrizan', 1.02], [Z.almacen, 'almacen', 1.02], [Z.ventanilla, 'ventanilla', 1.04], [Z.timbre, 'timbre', 1.03], [Z.peticion - .35, 'final', 1.03]]); }
/* las cámaras de la llegada (coordenadas de la nave; los encuadres de E7 si están) */
function caiCamLlegadaSK(n) { const V = (k, d) => caiVenEncSK(k, d);
  return { aterrizan: [972, 1450, 1.7, -78, 60, 560, -105], almacen: [900, 1500, .92, -110, 40, -350, -230, -60],
    ventanilla: [1010, 1650, 4.2, -150, 10, 1180, -150], timbre: V('timbre', [1042, 1630, 9, -100, 40, 1494, -112]), final: V('general', [1010, 1650, .78, -150, -60, -520, -170, 460]) }[n]; }
const CAI_POS_SK = { dQuieres: .3, dQue: .3, agujero: .25, medio: .8, mascara: .2, tres: .2, mascara2: .2, medio2: .8, frio: .2, rato: .8, oscuro: .2, aterrizan: .3, almacen: .3, ventanilla: .3, timbre: .3, final: .3 };

function sceneCaidaSK(t) { T_TP = t; SHX = 0; SHY = 0; const Z = SKCAI, P = caiPlanoSK(t, caiPlanosSK()), n = P.n, push = lerp(1, P.k, sm(P.u)), T = CAI_SK.tunel;
  if (n === 'agujero') caiAgujeroSK(t);
  else if (n === 'dQuieres') dt7SK('skiCara', t, { fondo: 'pozo', ojos: t < Z.quieres + .5 ? 'neutro' : 'triste', mira: [0, t < Z.quieres + .5 ? 2 : 0], zoom: push });
  else if (n === 'dQue') { dt7SK('skiCara', t, { fondo: 'pozo', ojos: 'alarma', mira: [t < Z.que + .9 ? 0 : 3, t < Z.que + .9 ? 0 : 3], zoom: push }); caiCalidoSK(sm(caiTSK(t, Z.que + .3, Z.aterrizan))); }
  else if (n === 'medio' || n === 'medio2' || n === 'tres') {
    const p = [T.ski[0], T.ski[1] + 42, T.ski[2]], cam = n === 'tres' ? caiCamTunelSK(p, 1.75 * push, 40, -30) : caiCamTunelSK(p, (n === 'medio' ? 2.5 : 2.9) * push, n === 'medio' ? -70 : 80, 40);
    caiTunelSK(t, cam, { oscuro: n === 'tres' ? .62 : .6, dibuja: (put_, tt) => { const R = caiSkiTunelSK(put_, tt, { luz: .95, dir: n === 'medio2' ? -1 : 1 }); if (n === 'tres') caiCompaSK(put_, tt); return R; } }); }
  else if (n === 'mascara' || n === 'mascara2' || n === 'frio') {
    const R0 = caiSkiTunelSK(() => { }, t, {}), c = (R0 && R0.cara) || [T.ski[0], T.ski[1] + 55, T.ski[2]];
    caiTunelSK(t, caiCamTunelSK(c, 5.4 * push, n === 'mascara2' ? 60 : -40, -40), { oscuro: n === 'mascara2' ? .72 : .66, dibuja: (put_, tt) => caiSkiTunelSK(put_, tt, { luz: n === 'mascara2' ? .8 : .92, runas: caiRunasSK(tt) }) }); }
  else if (n === 'rato') {   /* «No. Esa ya no vale.» y la cámara se va sola hacia arriba: los tres, cada vez más pequeños, en lo negro */
    const u = sm(caiTSK(t, Z.novaleE - .4, Z.siguiente - .6)), p = [T.ski[0], T.ski[1] + 42, T.ski[2]], ps = lerp(2.4, .3, u) * lerp(1, 1.04, P.u);
    caiTunelSK(t, caiCamTunelSK(p, ps, lerp(-60, 0, u), lerp(40, 0, u)), { dibuja: (put_, tt) => { const R = caiSkiTunelSK(put_, tt, { luz: lerp(.92, .4, u), borde: lerp(.85, .5, u) }); caiCompaSK(put_, tt, { luz: lerp(.62, .32, u) }); return R; } }); }
  else if (n === 'oscuro') {   /* la máscara a oscuras: «...No era el siguiente.» · «¿El siguiente qué?» · la luz cálida del almacén, que sube */
    const kc = sm(caiTSK(t, Z.que + .3, Z.aterrizan)), R0 = caiSkiTunelSK(() => { }, t, {}), c = (R0 && R0.cara) || [T.ski[0], T.ski[1] + 55, T.ski[2]];
    caiTunelSK(t, caiCamTunelSK(c, 4.6 * push, 0, -10), { oscuro: lerp(.94, .9, kc), dibuja: (put_, tt) => caiSkiTunelSK(put_, tt, { luz: lerp(.42, .6, kc), borde: lerp(.6, .5, kc), runas: caiRunasSK(tt), calido: kc }) });
    caiCalidoSK(kc); }
  else { const C = caiCamLlegadaSK(n), e = C.slice();
    if (n === 'almacen') { e[0] += lerp(-30, 30, P.u); }
    const cam = caiAlmCamSK(e); cam.zoom *= push; cam.ty *= push; cam.tx *= push;
    const nave = n === 'final' ? lerp(.45, 0, sm(caiTSK(t, Z.peticion, Z.negro + .4))) : n === 'almacen' ? .5 : .45;
    caiLlegadaSK(t, cam, { nave, espalda: n === 'final', reparte: n !== 'timbre' && n !== 'ventanilla' });
    if (n === 'final') caiVeloSK(sm(caiTSK(t, Z.negro, Z.END - .15)), '0,0,0'); }
  const pos = H * (CAI_POS_SK[n] ?? .3); POS.ski = POS.grimr = pos;
  if (n === 'agujero') caiVeloSK(1 - caiTSK(t, Z.A, Z.A + .35), '0,0,0'); }

/* =====================================================================
   TARJETA FINAL · SE ANOTA (SKFIN) · la losa tallada de los capítulos 1 a 6 (de ../cap6/src/59_rellano.js, con nombres de aquí)
   ÉTER: 17 % · Se anota. · EN SECO: ni martillazo ni clac (SKFIN.silencio: la talla deja de respirar y se enfría un poco) · los créditos
   ===================================================================== */
function caiRunaSK(sd) { const L = [[[.5, 0], [.5, 1.6]]], r = hsh(sd, 1);
  if (r < .25) L.push([[.5, .2], [1, .6]], [[.5, .7], [1, 1.1]]); else if (r < .5) L.push([[.5, .3], [0, .8]], [[.5, .3], [1, .8]]); else if (r < .75) L.push([[0, .2], [1, 1.2]], [[1, .2], [0, 1.2]]); else L.push([[.5, .1], [1, .5]], [[1, .5], [.5, .9]], [[.5, .9], [1, 1.5]]);
  return L; }
function caiMascaraSK(cx, cy, cell, on, o = {}) { if (typeof SKI_MASCARA === 'undefined' || typeof SKI_PAL === 'undefined') return; const M = SKI_MASCARA, w = M[0].length, h = M.length, x0 = Math.round(cx - w * cell / 2), y0 = Math.round(cy - h * cell / 2), P = SKI_PAL;
  ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = o.a ?? 1;
  ctx.fillStyle = 'rgb(20,16,26)'; for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) if (M[y][x] !== '.') ctx.fillRect(x0 + x * cell - cell, y0 + y * cell - cell, cell * 3, cell * 3);
  for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) { const ch = M[y][x]; if (ch === '.') continue; let c = P[ch] || P.M; if ('RGO'.includes(ch)) c = mixc(ch === 'R' ? [40, 30, 40] : [14, 10, 18], P[ch], on); ctx.fillStyle = cssc(c); ctx.fillRect(x0 + x * cell, y0 + y * cell, cell, cell); }
  ctx.restore(); T0(); }
function caiLosaPintaSK() { if (CAI_X_SK.losa) return CAI_X_SK.losa; const w = 320, h = 180;
  const c = decPixSK(w, h, (x, y) => { const n = FBM(x * .04, y * .06, 4), m = FBM(x * .12 + 9, y * .12, 2), v = clamp(.45 + n * .5 + m * .15 - Math.pow(Math.abs(x - w / 2) / (w / 2), 4) * .3);
    const R = [[18, 20, 28], [30, 34, 46], [46, 52, 66], [66, 74, 90], [92, 100, 116]]; return R[Math.min(4, Math.floor(v * 5))]; });
  const g = c.getContext('2d'); g.strokeStyle = 'rgba(8,8,14,.8)'; g.lineWidth = 1; for (let i = 0; i < 9; i++) { let x = hsh(i, 21) * w, y = hsh(i, 22) * h; g.beginPath(); g.moveTo(x, y); for (let k = 0; k < 5; k++) { x += (hsh(i, k + 23) - .5) * 30; y += (hsh(i, k + 29) - .5) * 20; g.lineTo(x | 0, y | 0); } g.stroke(); }
  g.fillStyle = 'rgba(8,8,14,.7)'; g.fillRect(10, 10, w - 20, 2); g.fillRect(10, h - 12, w - 20, 2); g.fillRect(10, 10, 2, h - 20); g.fillRect(w - 12, 10, 2, h - 20);
  g.fillStyle = 'rgba(140,150,170,.35)'; g.fillRect(10, 12, w - 20, 1); g.fillRect(12, 10, 1, h - 20);
  return (CAI_X_SK.losa = c); }
function caiTalladoSK(txt, cx, cy, size, k, a = 1, pul = 1) { ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = a; ctx.font = `700 ${size}px "Cinzel", serif`; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.fillStyle = 'rgba(150,160,180,.35)'; ctx.fillText(txt, cx, cy + size * .05); ctx.fillStyle = 'rgb(10,10,16)'; ctx.fillText(txt, cx, cy);
  if (k > 0) { const w = ctx.measureText(txt).width, x0 = cx - w / 2; ctx.save(); ctx.beginPath(); ctx.rect(x0 - 4, cy - size, (w + 8) * k, size * 2); ctx.clip();
    ctx.shadowColor = `rgba(255,150,50,${.9 * pul})`; ctx.shadowBlur = size * .4; ctx.fillStyle = 'rgb(255,186,84)'; ctx.fillText(txt, cx, cy); ctx.shadowBlur = 0; ctx.fillStyle = 'rgba(255,240,200,.6)'; ctx.fillText(txt, cx, cy - size * .03); ctx.restore(); }
  ctx.restore(); T0(); }
const CAI_REPARTO_SK = ['Brann Hollvard', 'Pim', 'el ogro de la olla', 'Maese Rescoldo', 'Chispa', 'la Compañía Gris'];
function sceneFinSK(t) { T_TP = t; SHX = 0; SHY = 0; const S = SKFIN, L = caiLosaPintaSK(); fill('#000');
  const cred = caiTSK(t, S.creditos - .2, S.creditos + .8), seco = sm(caiTSK(t, S.silencio, S.silencio + 1.2));
  if (cred < 1) { ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.imageSmoothingEnabled = false; const z = lerp(1.04, 1, sm(caiTSK(t, S.A, S.creditos))); ctx.globalAlpha = 1 - cred; ctx.drawImage(L, W / 2 - W * z / 2, H / 2 - H * z / 2, W * z, H * z);
    const n = 22, u = caiTSK(t, S.piedra, S.eter17 + .3);
    for (let i = 0; i < n; i++) { const kk = clamp(u * n * 1.2 - i) * (1 - .35 * seco), side = i < n / 2, j = side ? i : i - n / 2, x = W * (.1 + .8 * (j + .5) / (n / 2)), y = side ? H * .1 : H * .66, R = caiRunaSK(710 + i), s = H * .03;
      ctx.lineWidth = Math.max(2, H / 240); ctx.strokeStyle = kk > 0 ? `rgba(255,${160 + 70 * kk},70,${.3 + .7 * kk})` : 'rgba(6,6,12,.8)'; ctx.beginPath(); for (const [p, q] of R) { ctx.moveTo(x - s / 2 + p[0] * s, y - s * .8 + p[1] * s); ctx.lineTo(x - s / 2 + q[0] * s, y - s * .8 + q[1] * s); } ctx.stroke(); }
    ctx.restore(); T0();
    const pul = lerp(.85 + .15 * Math.sin(t * 3), .78, seco);   /* en el silencio la talla deja de respirar */
    caiTalladoSK('ÉTER: 17 %', W / 2, H * .31, H * .13, sm(caiTSK(t, S.eter17, S.eter17 + 1.4)), 1 - cred, pul);
    caiTalladoSK('Se anota.', W / 2, H * .49, H * .08, sm(caiTSK(t, S.seanota, S.seanota + .9)), 1 - cred, pul);
    lightsBegin(); T0(); LGF(0, -H * .08 / U, H * .9 / U, '255,160,60', .22 * sm(caiTSK(t, S.eter17, S.eter17 + 1.4)) * (1 - .3 * seco) * (1 - cred)); lightsComp(1); }
  if (cred > 0) { const c0 = S.creditos, a1 = sm(caiTSK(t, c0 + .3, c0 + 1.3)), a2 = sm(caiTSK(t, c0 + 1.2, c0 + 2.2)), a3 = sm(caiTSK(t, c0 + 4.4, c0 + 5.4));
    if (a1 > 0) caiMascaraSK(W / 2, H * .17, Math.max(2, Math.round(H / 720 * 5)), .55 + .45 * Math.sin(t * 2.4) ** 2, { a: a1 });
    ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    ctx.globalAlpha = a1; ctx.fillStyle = 'rgb(236,232,226)'; ctx.font = `700 ${H * .075}px "Cinzel", serif`; ctx.fillText('Las desventuras de SKI', W / 2, H * .34);
    ctx.globalAlpha = a2; ctx.fillStyle = 'rgb(255,186,90)'; ctx.font = `${H * .042}px "Cinzel", serif`; ctx.fillText('7  ·  La Compañía Gris', W / 2, H * .445);
    ctx.font = `${H * .027}px "Space Mono", monospace`; ctx.fillStyle = 'rgb(150,196,206)'; ctx.globalAlpha = sm(caiTSK(t, c0 + 2.0, c0 + 2.8)) * .9; ctx.fillText('con', W / 2, H * .56);
    ctx.font = `${H * .032}px "Cinzel", serif`; ctx.fillStyle = 'rgb(214,222,224)'; CAI_REPARTO_SK.forEach((s, i) => { const r = Math.floor(i / 3), j = i % 3; ctx.globalAlpha = sm(caiTSK(t, c0 + 2.3 + i * .32, c0 + 3.0 + i * .32)); ctx.fillText(s, W * (.5 + (j - 1) * .29), H * (.63 + r * .065)); });
    ctx.globalAlpha = a3; ctx.fillStyle = 'rgb(170,166,176)'; ctx.font = `${H * .03}px "Space Mono", monospace`; ctx.fillText('Almagre Studios', W / 2, H * .84);
    ctx.restore(); T0(); }
  postFx(t, { tone: [236, 232, 240], vig: .8 }); POS.grimr = H * .2;   /* el bocadillo, abajo: la talla y sus dos filas de runas quedan por encima */
  fadeTo('#000', 1 - caiTSK(t, S.A, S.piedra + .2)); }

/* =====================================================================
   LOS INSTANTES PARA EL SONIDO (léelos con guarda: typeof caiTiemposSK === 'function'). SKCAI va SIN MÚSICA.
   SKCAI: cae (empieza la caída) · agujero [t0, t1] (el agujero de luz que se aleja; el brillo morado del borde se apaga en 1,8 s) · runas (el golpe de
     «Hace frío») · rato [t0, t1] (la cámara se va: lo negro) · calido [t0, t1] (la luz del almacén que sube) · corte (el corte seco al almacén) ·
     aterrizan [SKI, Brusca, Pliego] (cada uno toca el suelo: polvo) · levanta (SKI se pone de pie) · tapa (Pliego abre la tapa) · masca [t0, t1]
     (Brusca mastica su media etiqueta) · ventanilla · timbreVisto (el plano del timbre: NADIE LO TOCA; lo toca SKI en el capítulo 8 y no viene
     nadie) · apaga [t0, t1] (la nave se apaga: solo la ventanilla) · negro [t0, t1]
   SKFIN: losa · talla [t0, t1] (se enciende ÉTER: 17 %) · seanota · silencio [t0, t1] (nada) · creditos
   ===================================================================== */
function caiTiemposSK() { const Z = SKCAI, F = SKFIN, r = v => +(+v).toFixed(2), T = caiCaenSK();
  return {
    SKCAI: { cae: r(Z.cae), agujero: [r(Z.A), r(Z.cae + 2.8)], runas: r(Z.frio), rato: [r(Z.novaleE - .4), r(Z.siguiente - .25)], calido: [r(Z.que + .3), r(Z.aterrizan)], corte: r(Z.aterrizan),
      aterrizan: [r(T.ski), r(T.brusca), r(T.pliego)], levanta: r(T.ski + .3), tapa: r(T.pliego + 1.3), masca: [r(T.brusca + .5), r(Z.END)], ventanilla: r(Z.ventanilla), timbreVisto: r(Z.timbre),
      apaga: [r(Z.peticion), r(Z.negro + .4)], negro: [r(Z.negro), r(Z.END - .15)] },
    SKFIN: { losa: r(F.piedra), talla: [r(F.eter17), r(F.eter17 + 1.4)], seanota: r(F.seanota), silencio: [r(F.silencio), r(F.creditos)], creditos: r(F.creditos) } }; }

if (typeof LOAD_SK !== 'undefined' && typeof SKRUE !== 'undefined') LOAD_SK.push(['La caída…', () => { CAI_K_SK = null; try { caiLosaPintaSK(); } catch (e) { }
  const P0 = POS; for (const t of [SKCAI.A + .5, SKCAI.tu + .5, SKCAI.aterrizan + 1.2, SKCAI.ventanilla + .5, SKCAI.peticion + 1]) { try { POS = {}; drawSeqSK(t); } catch (e) { /* el barrido lo dirá */ } } POS = P0; }]);
