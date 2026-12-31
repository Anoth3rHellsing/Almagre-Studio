/* =====================================================================
   ALTA VOZ · JORNADA IDÉNTICA, LOS TÍTULOS y LA MAÑANA DE ALMAGRE (agente D1)
   sceneProAV (AVPRO): Ciudad Rejilla, jueves, 5:59. Frío y miedo.
     NEGRO: solo el piloto verde de una bocina que se enciende con el clic del micrófono y late con la voz («Buenos días»).
     LA TORRE (travelling de abajo arriba): el vestíbulo a oscuras, la cámara sube por el reloj de fichar (¡CLAC!: las 6:00) y la bocina;
       atraviesa el techo y sube planta a planta (las losas pasan, cada vez más deprisa, con su número estarcido y la bajante de cables de
       la voz) hasta frenar en la PLANTA 60: la sala de la Junta vacía, los tres sillones, y el teléfono de baquelita que suena cuatro
       veces y nadie coge. El cuarto timbre se corta.
     EL ARCHIVO GENERAL (corte seco al primer cajonazo): la pared de cajones del búnker con sus bombillas rojas en jaula; los cajones
       abiertos se cierran solos, uno detrás de otro, cada vez más cerca y más deprisa. «Treinta y siete.»: el 37 se cierra en plano.
       Un cajón se abre solo: dentro, tumbada sobre las carpetas, una figura de papel con forma de pato, planchada y con las dobleces
       marcadas, y una etiqueta atada a la pata (EXP. 13 · COPIA DE ATAQUE N.º 3 · ARCHIVADA · SIN MOJAR). «Causa: una.»: abre el ojo.
       La cámara sube al pilar: el recorte de El Eco con Ramiro. Una sombra de papel le pasa por encima.
     EL LATIGAZO: la cámara sube de golpe por el hueco de la Torre (150 plantas en medio segundo) y cae en la PLANTA 100.
     LA PLANTA 100 (cienMT, gris; el clavel y el agave en color): la Copia junto a la mesa, el ascensor cerrado. «Dirección: dos.»: el
       indicador del ascensor cuenta desde −50 y llega a 100 con el ding. Se abre: LA COPIA 3 (copia3AV, de K). «...Cuec.» «Cuec» (en tóner,
       kitCuecAV). Va a saltos hasta la mesa. «Expediente trece…»: su ficha (inserto). «Vale la que no cambia.» La firma: de un salto le
       arranca a la Copia el boli del celo, sube a la mesa de otro y firma; la orden en pantalla (las fases se escriben con la voz; la
       tercera, DESTRUCCIÓN CERTIFICADA, cae como un sello). «¿Por qué?»: la Copia, desde abajo; la Copia 3, desde la mesa. La bocina.
       «Expulsada.»: la barra de luz de una fotocopiadora pasa por la Copia y le deja DUPLICADO · EXPULSADA. Mira el clavel, salta y coge
       el vaso; el agave se queda. Se va al ascensor a tacs; las puertas se cierran. La Copia 3 se queda en la mesa, sola, de espaldas.
     LA CALLE (6:05, lluvia): detrás de la Torre, el camión gris ARCHIVO GENERAL · REJILLA con el motor en marcha, Titular y Portada en la
       cabina. «¿Almagre? ¿Otra vez?» «Nosotros nos encargamos.» Arranca. La cámara va con la caja: las cajas vacías con nombre (ROSA
       MIJARES (ORIGINAL), TEO CAZORLA (ORIGINAL), PIPA COPETE (ORIGINAL)…) y, entre ellas, una esquina plastificada que se mete dentro con
       el clavel. El camión se pierde en la lluvia.
   sceneTitulosAV (AVTTL) y sceneMananaAV (AVMAN): ver sus cabeceras, más abajo.
   LO QUE USO DE OTROS (siempre con guarda y respaldo): copia3AV, kitCuecAV, camionDestruAV (K, 10_kit.js); SON_AV (C, 65_musica.js);
     de las películas anteriores: vestibuloMN, relojFicharMN, bocinaMN, drawJuntaAP, cienMT, copiaMT, vasoMT, agaveMQ, drawRJ, camionDN,
     y las ayudas del prólogo de «Dr. No Consta» (proAscensorDN, proPorTacsDN, proCopiaDN, proVasoDN, proEnDN, proPapelDN, proSelloDN).
   LO QUE PUBLICO: IMG_AV (los instantes de la imagen que suenan, por escena: para que C los case con la música si no publica los suyos)
     y PRO_AV (los sitios).
   Todo es función de t; lo que se pinta una vez va en LOAD_AV; nunca ctx.filter. Ayudas: «pro» (prólogo), «tit» (títulos), «man» (mañana).
   ===================================================================== */
/* ---------- ayudas comunes ---------- */
/* un instante (o una lista) de la tabla de la música, SON_AV[escena][clave], o el de reserva. SON_AV se declara después: solo se lee al dibujar */
const proSonAV = (esc, k, def) => { let Z = null; try { Z = typeof SON_AV !== 'undefined' ? SON_AV : null; } catch (e) { Z = null; } const E = Z ? Z[esc] : null, v = E && E[k] != null ? E[k] : null;
  return v != null && (!Array.isArray(v) || v.length) ? v : def; };
const proSonListoAV = esc => { try { return typeof SON_AV !== 'undefined' && !!SON_AV && !!SON_AV[esc]; } catch (e) { return false; } };
const proR2AV = v => Math.round(v * 100) / 100;
const proListaAV = v => Array.isArray(v) ? v : [v];
/* el plano que toca: K = [[t0, 'nombre', empuje], …] → { n, a, b, k, i }; y su cámara (C[n]: argumentos de cEncXCB, una función de (t, P) o un
   objeto de cámara), con un empuje lento hasta el corte siguiente */
function proCorteAV(t, K) { let i = 0; while (i < K.length - 1 && t >= K[i + 1][0]) i++; return { n: K[i][1], a: K[i][0], b: i < K.length - 1 ? K[i + 1][0] : K[i][0] + 6, k: K[i][2] ?? 1.03, i }; }
function proCamAV(t, P, C) { let c0 = C[P.n]; if (typeof c0 === 'function') c0 = c0(t, P); const c = Array.isArray(c0) ? cEncXCB(...c0) : c0, k = lerp(1, P.k, sm(seg(t, P.a, P.b)));
  return { ...c, zoom: c.zoom * k, ty: (c.ty ?? 0) * k, tx: (c.tx ?? 0) * k }; }
/* mezcla de dos cámaras (u 0…1) */
function proMezclaCamAV(A, B, u) { const e = sm(u); return { x: lerp(A.x, B.x, e), y: lerp(A.y, B.y, e), z: lerp(A.z, B.z, e), zoom: lerp(A.zoom, B.zoom, e), tx: lerp(A.tx ?? 0, B.tx ?? 0, e), ty: lerp(A.ty ?? 0, B.ty ?? 0, e) }; }
/* un recorrido: K = [[t, x, z, y?], …] → { x, z, y, mueve, dir } (suave entre cada dos puntos) */
function proRutaAV(t, K) { if (t <= K[0][0]) return { x: K[0][1], z: K[0][2], y: K[0][3] ?? 0, mueve: false, dir: 0 };
  for (let i = 0; i < K.length - 1; i++) { const a = K[i], b = K[i + 1]; if (t < b[0]) { const u = sm((t - a[0]) / Math.max(.01, b[0] - a[0])), d = Math.hypot(b[1] - a[1], b[2] - a[2], (b[3] ?? 0) - (a[3] ?? 0));
    return { x: lerp(a[1], b[1], u), z: lerp(a[2], b[2], u), y: lerp(a[3] ?? 0, b[3] ?? 0, u), mueve: d > 1, dir: Math.sign(b[1] - a[1]) }; } }
  const L = K[K.length - 1]; return { x: L[1], z: L[2], y: L[3] ?? 0, mueve: false, dir: 0 }; }
/* ¿está hablando `who` en t? (alguna de sus líneas en curso) */
function proHablaAV(who, t) { if (typeof DLG === 'undefined') return false; for (const d of DLG) if (d.who === who && t >= d.t && t < (d.end ?? d.t + (d.tw ?? 1))) return true; return false; }
/* el instante en que empieza una palabra de la línea que empieza en la marca k (con los tiempos de letra de bocPrep: d.rev) */
function proPalabraAV(S, k, w) { const t0 = S[k]; if (typeof DLG === 'undefined') return t0; const d = DLG.find(q => Math.abs(q.t - t0) < .03); if (!d) return t0; const i = d.txt.indexOf(w); if (i < 0) return t0;
  return d.rev && d.rev[i] != null ? t0 + d.rev[i] : t0 + i / 14; }
/* el pulso de la voz: 0…1 mientras habla la megafonía (late con las sílabas) */
function proVozAV(t) { if (!proHablaAV('megafonia', t)) return 0; return .55 + .45 * Math.abs(Math.sin(t * 17)) * (.6 + .4 * Math.sin(t * 5.3)); }
/* temblor de cámara (px) que se apaga: lista de golpes [t0, fuerza] */
function proTiemblaAV(t, L, k = 1) { let x = 0, y = 0; for (const [t0, f] of L) { const a = t - t0; if (a < 0 || a > .5) continue; const e = Math.exp(-a * 9) * f * k * H / 720; x += Math.sin(a * 83 + t0) * e * 3; y += Math.cos(a * 71 + t0 * 2) * e * 4; } SHX = x; SHY = y; T0(); }
/* un rectángulo de pantalla (px) en el que recortar */
function proClipAV(y0, y1) { ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.beginPath(); ctx.rect(0, Math.max(0, y0), W, Math.max(0, Math.min(H, y1) - Math.max(0, y0))); ctx.clip(); T0(); }
/* oscurece (y enfría) todo el cuadro, con un alfa */
function proVeloAV(col, a) { if (a <= .003) return; ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = clamp(a); ctx.fillStyle = col; ctx.fillRect(0, 0, W, H); ctx.restore(); T0(); }

/* =====================================================================
   LOS SITIOS Y LOS INSTANTES DEL PRÓLOGO
   ===================================================================== */
/* VEST: el reloj de fichar (MNV.RELOJ) y la bocina del vestíbulo · ARC: EL ARCHIVO GENERAL (la pared de cajones en z ZW, de X0 a X1; bancos de
   COLS columnas × FILAS filas de cajones DW × DH, separados por pilares de PIL; el primer cajón a Y0 del suelo; techo a TECHO), FIG: el cajón de
   la figura ([columna global, fila]), BOMB: las bombillas en jaula [x, z, altura] · CIEN: los sitios de la planta 100 (la mesa del Club: CLB.MESA,
   centro (380, 760), tablero a 75; el núcleo del ascensor: PRO_DN.ASC) · CALLE: el camión (centro de la caja) y la cámara */
const PRO_AV = {
  ARC: { ZW: 900, X0: -1060, X1: 1060, COLS: 3, FILAS: 7, DW: 52, DH: 38, PIL: 46, Y0: 12, TECHO: 330, BOMB: [[-330, 660, 246], [300, 720, 238], [-20, 590, 262], [-760, 760, 240], [700, 640, 250]] },
  CIEN: { COPIA: [520, 640], C3_0: [-165, 850], C3_PUERTA: [-150, 760], C3_ANTE: [150, 690], C3_FRENTE: [400, 634], C3_JUNTO: [474, 636], C3_MESA: [396, 724], VASO: [442, 708],
    SALE: [[520, 640], [300, 700], [-60, 770], [-165, 842]], BOCINA: [-262, 248, 799] },
  CALLE: { X: 0, Z: 930, CAJAS: [[-210, -40, 0, 'ROSA MIJARES (ORIGINAL)'], [-130, -40, 0, 'TEO CAZORLA (ORIGINAL)'], [-50, -40, 0, 'PIPA COPETE (ORIGINAL)'], [30, -40, 0, 'LINA (ORIGINAL)'],
    [-210, 40, 0, 'PRÓSPERO COPETE (ORIGINAL)'], [-130, 40, 0, 'FERMÍN ARRIETA (ORIGINAL)'], [-50, 40, 0, 'VALERIA OCAMPO (ORIGINAL)'], [30, 40, 0, 'SEVERINO MANSILLA (ORIGINAL)'],
    [-170, 0, 1, 'CARMEN (ORIGINAL)'], [-90, 0, 1, 'TITO MIMBRE (ORIGINAL)'], [-10, 0, 1, 'LOLA FRECUENCIA (ORIGINAL)']] },
};
/* LOS INSTANTES: los de la música (SON_AV.AVPRO, de C: manda ella) y, si no está, las mismas cuentas (copiadas de su tabla, con sus nombres).
   IMG_AV.AVPRO guarda los que se usan (para que se vean en las pruebas). Los que son solo de la imagen: subeA (empieza la subida), latigo */
const IMG_AV = {};
let PRO_T_AV = null;
function proTiemposAV() { if (PRO_T_AV) return PRO_T_AV; const S = AVPRO, r2 = proR2AV, G = (k, d) => proSonAV('AVPRO', k, d), L = (k, d) => proListaAV(G(k, d)), mas = (t0, l) => l.map(d => r2(t0 + d)), cada = (t0, n, q) => Array.from({ length: n }, (_, k) => r2(t0 + k * q));
  const junta = G('junta', r2(S.reloj + 5.5)), tels = L('telefono', [r2(junta + .45), r2(junta + 2.25), r2(junta + 4.05)]);
  const anda = []; { let x = S.anda + .1, k = 0; while (x < S.exp13 - .2) { const h = hsh(k, 31); if (h > .18) anda.push(r2(x)); if (h > .78) anda.push(r2(x + .07)); x += .34 + (h > .9 ? .2 : 0); k++; } }
  const T = { clic: G('clic', r2(S.negro + .55)), clac: G('clac', r2(S.reloj + 1.6)), plantas: L('plantas', mas(S.reloj, [3.1, 3.9, 4.6, 5.2])), junta, timbres: tels, cuelga: G('cuelga', r2(tels[tels.length - 1] + .75)),
    cajones: L('cajones', mas(S.cajones, [.5, 1.6, 2.7, 3.5])), abre: G('abre', r2(S.cajones + 4.9)), figura: G('figura', r2(S.figura + .15)), recorte: G('recorte', r2(S.recorte + .25)),
    ascensor: G('ascensor', r2(S.ascensor + .2)), puertas: L('puertas', [r2(S.ascensor + .35), r2(S.ascensor + 1.1)]), pasos3: L('pasos3', cada(r2(S.ascensor + 1.3), 3, .42)), cuec3: G('cuec3', r2(S.cuec3 + .05)),
    anda: L('anda', anda), celo: G('celo', r2(S.firma + .45)), garabato: L('garabato', [r2(S.firma + 1.1), r2(S.firma + 2.7)]), destruccion: G('destruccion', S.destruccion),
    sello: G('sello', r2(proPalabraAV(S, 'expulsada', 'Expulsada'))), vaso: G('vaso', r2(S.clavel + 1.0)), tacsSale: L('tacsSale', cada(r2(S.sale + .3), 4, .6)), puerta: G('puerta', r2(S.sale + 2.8)),
    arranca: G('arranca', r2(S.arranca + .1)), esquina: G('esquina', r2(S.cajas + 1.0)), etiquetas: G('etiquetas', r2(S.cajas + 2.3)) };
  T.subeA = r2(T.plantas[0] - .45); T.latigo = r2(S.cien - .62); T.subeMesa = r2(T.celo + .22); T.junto = r2(T.celo - .38);
  IMG_AV.AVPRO = T; if (proSonListoAV('AVPRO')) PRO_T_AV = T; return T; }

/* =====================================================================
   LA COPIA 3 (copia3AV de K, o la de reserva: el Ramiro de cuac-fu pasado a papel gris oscuro con una cuadrícula de dobleces)
   ===================================================================== */
const PRO_C3C_AV = new Map();
/* el lienzo de reserva para una postura: en gris oscuro, el contorno duro y las dobleces (una cuadrícula de pliegues claros con su sombra) */
function proC3LienzoAV(f) { const id = ELENCO.ramiroKF ? 'ramiroKF' : 'ramiro', key = id + '|' + JSON.stringify(f); let c = PRO_C3C_AV.get(key); if (c) return c;
  const s = elencoCanvas(id, f); c = mk(s.width, s.height); const g = c.getContext('2d'); g.drawImage(s, 0, 0); const D = g.getImageData(0, 0, c.width, c.height), d = D.data, w = c.width;
  for (let y = 0; y < c.height; y++) for (let x = 0; x < w; x++) { const i = (y * w + x) * 4; if (d[i + 3] < 20) continue; const l = (d[i] * .3 + d[i + 1] * .59 + d[i + 2] * .11) / 255;
    let v = l < .12 ? 10 : 56 + l * 70; const pl = (x + 2) % 5 === 0, pf = (y + 1) % 6 === 0, so = (x + 1) % 5 === 0 || y % 6 === 0;
    if (l >= .12) { if (pl || pf) v += 34; else if (so) v -= 14; if (hsh(x * 7 + y * 13, 2.1) > .9) v -= 14; v = Math.max(30, v); }
    d[i] = d[i + 1] = v; d[i + 2] = Math.min(255, v + 6); d[i + 3] = 255; }
  g.putImageData(D, 0, 0); c.foot = s.foot; PRO_C3C_AV.set(key, c); return c; }
/* LA COPIA 3 en (x, z), de pie a la altura o.y: o.f (postura de ramiroKF: 'stand', 'walk0', 'walk1', 'reach', 'chop'…), o.flip, o.k, o.anda (t0
   del paso a saltos), o.firma (con el boli), o.eye. Devuelve { cabeza: [x, y, z], mano: [x, y, z] } */
function proCopia3AV(put_, t, x, z, o = {}) { const y = o.y ?? 0, k = o.k ?? 1, R = { cabeza: [x, y + 44 * k, z], mano: [x + (o.flip ? -14 : 14) * k, y + 22 * k, z] };
  if (typeof copia3AV === 'function') { const { f, ...r0 } = o, r = copia3AV(put_, t, x, z, { ...r0, p: f ?? 'stand' }); return r && r.cabeza ? r : R; }
  const f = { p: o.f ?? 'stand', coat: 1, hat: 1, eye: o.eye ?? 'f' };
  put_(o.zs ?? z - .3, () => { if (z - CAM.z < 15) return; const id = ELENCO.ramiroKF ? 'ramiroKF' : 'ramiro', c = proC3LienzoAV(f), cell = pxCell(id, z, k), [fx, fy] = pxFoot(x, y, z);
    if (o.sombra !== false) pxShadow(id, x, z, y, { a: .4 }); pxBlit(c, fx, fy, cell, { flip: o.flip, a: o.a });
    if (o.firma) proEnDN(R.mano[0], R.mano[1] + 2, z - 1, { rot: o.flip ? .9 : -.9 }, g => { g.fillStyle = 'rgb(40,60,140)'; g.fillRect(-.9, -7, 1.8, 13); g.fillStyle = 'rgb(220,220,226)'; g.fillRect(-.9, -8.5, 1.8, 2); }); });
  return R; }
/* «Cuec» en letra de tóner (kitCuecAV de K, o el de reserva: la palabra granulada, negra, que se imprime de una pasada de izquierda a derecha) */
let PRO_CUEC_AV = null;
function proCuecAV(t, t0, x, y, z, o = {}) { if (typeof kitCuecAV === 'function') return kitCuecAV(t, t0, x, y, z, o); const a = t - t0, dur = o.dur ?? 1.6; if (a < 0 || a > dur || z - CAM.z < 15) return;
  if (!PRO_CUEC_AV) { const w = 420, h = 150, c = mk(w, h), g = c.getContext('2d'); g.font = '700 120px "Space Mono", monospace'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillStyle = '#000'; g.fillText('Cuec', w / 2, h / 2 + 6);
    const D = g.getImageData(0, 0, w, h), d = D.data, r = mulberry32(77); for (let i = 0; i < d.length; i += 4) { if (d[i + 3] < 10) continue; const n = r(); d[i] = d[i + 1] = d[i + 2] = 14 + n * 26; d[i + 3] = n > .2 ? 240 : 0; }
    g.putImageData(D, 0, 0); for (let i = 0; i < 260; i++) { g.fillStyle = `rgba(16,16,20,${.3 + r() * .5})`; g.fillRect(r() * w, r() * h, 1 + r() * 2, 1 + r() * 2); } PRO_CUEC_AV = c; }
  const p = toPx(PJ(x, -y, z)), s = PS(z) * U * (o.k ?? 1), w = 70 * s, h = w * 150 / 420, rev = clamp(a / .22), al = clamp((dur - a) / .3);
  ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = al; ctx.beginPath(); ctx.rect(p[0] - w / 2, p[1] - h / 2, w * rev, h); ctx.clip();
  ctx.drawImage(PRO_CUEC_AV, p[0] - w / 2 + (a < .3 ? (hsh(Math.floor(t * 30), 2) - .5) * 4 : 0), p[1] - h / 2, w, h);
  if (rev < 1) { ctx.fillStyle = 'rgba(200,255,224,.85)'; ctx.fillRect(p[0] - w / 2 + w * rev - 2, p[1] - h * .6, 4, h * 1.2); } ctx.restore(); T0(); }

/* =====================================================================
   NEGRO · el piloto de la bocina
   ===================================================================== */
function proNegroAV(t, S, T) { camSet({ x: 0, y: -150, z: 0, zoom: 1, tx: 0, ty: 0 }); fill('#000'); POS.megafonia = H; const a = t - T.clic; if (a < 0) return;
  const k = H / 720, cx = W * .5, cy = H * .6, v = proVozAV(t), on = clamp(a / .06) * (a < .2 ? (Math.floor(a * 40) % 2 ? .4 : 1) : 1), lum = on * (.55 + .45 * v);
  ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0);
  /* la rejilla de la bocina, apenas: aros que recoge el brillo del piloto */
  ctx.globalAlpha = .1 * on + .12 * v; ctx.strokeStyle = 'rgb(120,200,150)'; ctx.lineWidth = 1.2 * k; for (let i = 1; i < 6; i++) { ctx.beginPath(); ctx.arc(cx, cy + 90 * k, (34 + i * 16) * k, PI * 1.16, PI * 1.84); ctx.stroke(); }
  ctx.globalAlpha = 1; const g = ctx.createRadialGradient(cx, cy, 0, cx, cy, 60 * k); g.addColorStop(0, `rgba(120,255,170,${.5 * lum})`); g.addColorStop(1, 'rgba(120,255,170,0)'); ctx.fillStyle = g; ctx.fillRect(cx - 60 * k, cy - 60 * k, 120 * k, 120 * k);
  ctx.fillStyle = `rgba(200,255,214,${lum})`; ctx.beginPath(); ctx.arc(cx, cy, 3.2 * k, 0, TAU); ctx.fill(); ctx.restore(); T0(); }

/* =====================================================================
   LA TORRE · el vestíbulo, el viaje de abajo arriba y la planta 60
   ===================================================================== */
const PRO_LOSA_AV = 150;   /* el grueso de la losa entre dos plantas, en unidades de pantalla (una planta = 1000 + losa) */
/* una planta cualquiera de la Torre, vacía, a oscuras, en la banda de pantalla [y0, y0 + 1000] (unidades): el fondo con los ventanales al alba
   y la lluvia, las filas de mesas y sillas en silueta, el letrero verde de salida; vb = la velocidad (plantas/s: lo que se emborrona) */
function proPlantaAV(n, y0, vb, t, tipo = 'oficina') { const L = -SW / 2 - 4, R = SW / 2 + 4, det = clamp(1.5 - vb / 6), f = 620, cy = y0 + 520, P = (X, Yh, D) => [X * f / D, cy - Yh * f / D];
  ctx.save(); ctx.beginPath(); ctx.rect(L, y0, R - L, 1000); ctx.clip();
  /* el fondo medio (lo que queda cuando todo corre) */ ctx.fillStyle = 'rgb(22,25,34)'; ctx.fillRect(L, y0, R - L, 1000);
  if (det > .02) { ctx.globalAlpha = det; const Dz = 1700, XW = 1100, FL = -165, CE = 190, q = (pts, c) => { ctx.fillStyle = c; ctx.beginPath(); pts.forEach((p, i) => i ? ctx.lineTo(p[0], p[1]) : ctx.moveTo(p[0], p[1])); ctx.closePath(); ctx.fill(); };
    /* el techo, el suelo (moqueta) y las paredes de los lados, en perspectiva */
    q([P(-XW, CE, 60), P(XW, CE, 60), P(XW, CE, Dz), P(-XW, CE, Dz)], 'rgb(30,33,42)'); q([P(-XW, FL, 60), P(XW, FL, 60), P(XW, FL, Dz), P(-XW, FL, Dz)], 'rgb(34,36,44)');
    q([P(-XW, CE, 60), P(-XW, CE, Dz), P(-XW, FL, Dz), P(-XW, FL, 60)], 'rgb(26,28,36)'); q([P(XW, CE, 60), P(XW, CE, Dz), P(XW, FL, Dz), P(XW, FL, 60)], 'rgb(26,28,36)');
    /* la pared del fondo: el ventanal al alba, con la lluvia y la ciudad en sombra */ { const a = P(-XW, CE, Dz), b = P(XW, FL, Dz); ctx.fillStyle = 'rgb(26,30,40)'; ctx.fillRect(a[0], a[1], b[0] - a[0], b[1] - a[1]);
      const wa = P(-XW + 60, CE - 40, Dz), wb = P(XW - 60, FL + 60, Dz), gg = ctx.createLinearGradient(0, wa[1], 0, wb[1]); gg.addColorStop(0, 'rgb(64,78,110)'); gg.addColorStop(1, 'rgb(104,116,142)'); ctx.fillStyle = gg; ctx.fillRect(wa[0], wa[1], wb[0] - wa[0], wb[1] - wa[1]);
      ctx.fillStyle = 'rgb(30,34,46)'; for (let i = 0; i < 9; i++) { const bx = wa[0] + hsh(i + n * 3, 6) * (wb[0] - wa[0]), bw = 10 + hsh(i, n) * 26, bh = 20 + hsh(i + 2, n) * 70; ctx.fillRect(bx, wb[1] - bh, bw, bh); }
      for (let x = wa[0]; x < wb[0]; x += (wb[0] - wa[0]) / 6) ctx.fillRect(x - 1.5, wa[1], 3, wb[1] - wa[1]);
      ctx.fillStyle = 'rgba(200,214,240,.22)'; for (let i = 0; i < 10; i++) { const xx = wa[0] + hsh(i + n * 7, 4) * (wb[0] - wa[0]), yy = wa[1] + ((t * 300 + hsh(i, 5 + n) * 200) % Math.max(1, wb[1] - wa[1])); ctx.fillRect(xx, yy, 1, 10); }
      /* el letrero verde de salida */ const e = P(-XW + 160 + hsh(n, 9) * 600, CE - 20, Dz); ctx.fillStyle = 'rgb(40,180,110)'; ctx.fillRect(e[0], e[1], 26, 11); }
    /* los tubos del techo, apagados */ for (const D of [260, 420, 700, 1100]) for (const X of [-400, 400]) q([P(X - 160, CE - 2, D - 20), P(X + 160, CE - 2, D - 20), P(X + 160, CE - 2, D + 20), P(X - 160, CE - 2, D + 20)], 'rgb(46,50,60)');
    /* lo que hay en la planta: la centralita (los cuadros de clavijas al fondo, con los cordones colgando), la copistería (filas de copiadoras con su
       luz verde de espera) o el sellado (filas de mesas con su sello y su silla) */
    if (tipo === 'centralita') { for (const X of [-760, -380, 0, 380, 760]) { const D = Dz - 40; q([P(X - 170, CE - 50, D), P(X + 170, CE - 50, D), P(X + 170, FL, D), P(X - 170, FL, D)], 'rgb(44,40,36)');
        const a = P(X - 150, CE - 70, D), b = P(X + 150, FL + 90, D); ctx.fillStyle = 'rgb(20,18,16)'; ctx.fillRect(a[0], a[1], b[0] - a[0], b[1] - a[1]); ctx.fillStyle = 'rgba(200,170,110,.6)'; for (let i = 0; i < 6; i++) for (let j = 0; j < 4; j++) ctx.fillRect(a[0] + (i + .5) * (b[0] - a[0]) / 6 - 1, a[1] + (j + .5) * (b[1] - a[1]) / 4 - 1, 2, 2);
        ctx.strokeStyle = 'rgba(30,26,22,.9)'; ctx.lineWidth = 1.4; for (let i = 0; i < 4; i++) { const x0 = a[0] + hsh(i, X) * (b[0] - a[0]); ctx.beginPath(); ctx.moveTo(x0, a[1] + 8); ctx.quadraticCurveTo(x0 + 6, b[1] + 20, x0 + 14, a[1] + 30); ctx.stroke(); } }
      for (const D of [900, 600, 400]) for (let X = -600; X <= 600; X += 400) q([P(X - 30, FL + 45, D + 30), P(X + 30, FL + 45, D + 30), P(X + 30, FL + 45, D - 10), P(X - 30, FL + 45, D - 10)], 'rgb(16,16,20)'); }
    else if (tipo === 'copias') { for (const D of [1400, 1050, 780, 560]) for (let X = -840; X <= 840; X += 280) { const x0 = X - 70, x1 = X + 70, d0 = D - 40, d1 = D + 40, ht = FL + 105;
        q([P(x0, ht, d0), P(x1, ht, d0), P(x1, ht, d1), P(x0, ht, d1)], 'rgb(70,74,82)'); q([P(x0, ht, d0), P(x1, ht, d0), P(x1, FL, d0), P(x0, FL, d0)], 'rgb(36,38,44)'); q([P(x0 + 10, ht + 14, d0 + 10), P(x1 - 10, ht + 14, d0 + 10), P(x1 - 10, ht, d0 + 4), P(x0 + 10, ht, d0 + 4)], 'rgb(52,56,64)');
        const m = P(x1 - 16, ht - 14, d0 - 1); ctx.fillStyle = `rgba(90,230,140,${.6 + .4 * Math.sin(t * 2 + X + D)})`; ctx.fillRect(m[0] - 1.5, m[1] - 1.5, 3, 3); } }
    else for (const D of [1400, 1050, 780, 560, 380]) for (let X = -900; X <= 900; X += 300) { const dx = (hsh(n + D, X) - .5) * 40, x0 = X + dx - 60, x1 = X + dx + 60, d0 = D - 35, d1 = D + 35, ht = FL + 75;
      if (hsh(n * 3 + D, X * .01) < .1) continue;
      q([P(x0, ht, d0), P(x1, ht, d0), P(x1, ht, d1), P(x0, ht, d1)], 'rgb(52,56,66)'); q([P(x0, ht, d0), P(x1, ht, d0), P(x1, FL, d0), P(x0, FL, d0)], 'rgb(18,19,24)');
      q([P(X + dx - 20, ht + 34, d0 - 40), P(X + dx + 20, ht + 34, d0 - 40), P(X + dx + 20, ht - 20, d0 - 40), P(X + dx - 20, ht - 20, d0 - 40)], 'rgb(14,15,19)');
      /* el sello y su almohadilla, en cada mesa */ q([P(X + dx + 16, ht + 12, D - 6), P(X + dx + 24, ht + 12, D - 6), P(X + dx + 24, ht, D - 6), P(X + dx + 16, ht, D - 6)], 'rgb(30,30,34)');
      q([P(X + dx - 30, ht + .5, D - 15), P(X + dx - 6, ht + .5, D - 15), P(X + dx - 6, ht + .5, D + 5), P(X + dx - 30, ht + .5, D + 5)], 'rgb(180,180,176)'); }
    ctx.globalAlpha = 1; }
  if (vb > 3) { ctx.fillStyle = `rgba(40,46,62,${clamp((vb - 3) / 14) * .85})`; ctx.fillRect(L, y0, R - L, 1000); }
  ctx.restore(); }
/* la losa entre dos plantas (su cara de hormigón, el número estarcido de la planta de arriba, n), en [y0, y0 + PRO_LOSA_AV] */
function proLosaAV(n, y0, vb) { const L = -SW / 2 - 4, R = SW / 2 + 4, h = PRO_LOSA_AV, bl = Math.min(900, vb * 30);
  if (bl > 20) { const g = ctx.createLinearGradient(0, y0 - bl / 2, 0, y0 + h + bl / 2), a = h / (h + bl); g.addColorStop(0, 'rgba(36,38,44,0)'); g.addColorStop(.5, `rgba(36,38,44,${Math.min(1, a * 1.6)})`); g.addColorStop(1, 'rgba(36,38,44,0)'); ctx.fillStyle = g; ctx.fillRect(L, y0 - bl / 2, R - L, h + bl); return; }
  const g = ctx.createLinearGradient(0, y0, 0, y0 + h); g.addColorStop(0, 'rgb(84,86,90)'); g.addColorStop(.12, 'rgb(62,64,68)'); g.addColorStop(.85, 'rgb(44,46,50)'); g.addColorStop(1, 'rgb(20,20,24)'); ctx.fillStyle = g; ctx.fillRect(L, y0, R - L, h);
  ctx.fillStyle = 'rgba(0,0,0,.25)'; for (let i = 0; i < 40; i++) ctx.fillRect(L + hsh(i, n) * (R - L), y0 + hsh(i + 9, n) * h, 2 + hsh(i, 3) * 6, 2);
  /* el número de la planta, estarcido */ ctx.fillStyle = 'rgba(216,206,170,.72)'; ctx.font = '700 64px "Bebas Neue", sans-serif'; ctx.textAlign = 'left'; ctx.textBaseline = 'middle'; ctx.fillText(n === 0 ? 'PLANTA BAJA' : n < 0 ? `NIVEL ${n}` : `PLANTA ${n}`, L + 90, y0 + h * .55); }
/* EL VIAJE VERTICAL: de abajo (planta 0 del viaje, un decorado: abajo(off)) a arriba (la planta N, arriba(off)). pos(t): las plantas recorridas
   (0…N); lab(k): el número de la planta k (lo que va estarcido en su losa); tipo(k): lo que hay en ella. off = cuántas unidades de pantalla se
   desplaza hacia abajo ese decorado. Cada decorado se pinta recortado a su banda. La bajante de cables de la voz, a la derecha, en primer término */
function proViajeAV(t, pos, N, lab, tipo, abajo, arriba) { const P0 = pos(t), FH = 1000 + PRO_LOSA_AV, vb = Math.abs(pos(t + .02) - pos(t - .02)) / .04;
  camSet({ x: 0, y: -150, z: 0, zoom: 1, tx: 0, ty: 0 }); fill('#06070a');
  const banda = k => (P0 - k) * FH, y2px = y => y * U + H / 2;
  for (let k = Math.max(0, Math.floor(P0) - 1); k <= Math.min(N, Math.ceil(P0) + 1); k++) { const off = banda(k); if (off - 500 > 500 + PRO_LOSA_AV || off + 500 < -500 - PRO_LOSA_AV) continue;
    if (k === 0 || k === N) { proClipAV(y2px(-500 + off), y2px(500 + off)); try { (k === 0 ? abajo : arriba)(off); } finally { ctx.restore(); T0(); } }
    else proPlantaAV(lab(k), -500 + off, vb, t, tipo(k));
    if (k > 0) proLosaAV(lab(k), -500 - PRO_LOSA_AV + banda(k - 1), vb); }
  /* la bajante: tres tubos grises con abrazaderas, la caja de registro de cada planta */
  { const x0 = SW / 2 - 150; ctx.fillStyle = 'rgb(30,32,38)'; ctx.fillRect(x0, -520, 56, 1040); ctx.fillStyle = 'rgb(62,66,74)'; ctx.fillRect(x0 + 6, -520, 10, 1040); ctx.fillRect(x0 + 22, -520, 10, 1040); ctx.fillRect(x0 + 38, -520, 10, 1040);
    ctx.fillStyle = 'rgba(150,156,170,.35)'; ctx.fillRect(x0 + 8, -520, 2, 1040); ctx.fillRect(x0 + 24, -520, 2, 1040); ctx.fillRect(x0 + 40, -520, 2, 1040);
    const per = FH / 3, sh = ((P0 * FH) % per + per) % per; for (let y = -520 - per + sh; y < 520; y += per) { const bl = Math.min(300, vb * 40); ctx.fillStyle = bl > 30 ? `rgba(110,114,124,${Math.min(.8, 30 / bl)})` : 'rgb(110,114,124)'; ctx.fillRect(x0 - 6, y, 68, 14 + bl); } }
  return { pos: P0, vb }; }
/* la subida de la Torre: un soplo por planta (SON_AV.AVPRO.plantas): en cada uno pasa una losa deprisa; entre medias, la planta se queda y sube despacio */
const PRO_SUBE_AV = { LAB: [0, 20, 30, 50, 60], TIPO: ['', 'centralita', 'oficina', 'copias', ''] };
function proSubePosAV(t, T) { const Pl = T.plantas, n = Pl.length, a = T.subeA, b = T.junta, D = .5; let p = D * clamp((t - a) / (b - a)); for (const w of Pl) p += (n - D) / n * sm(clamp((t - w + .2) / .4)); return p; }
/* EL VESTÍBULO (vestibuloMN, sin cola, a oscuras): el reloj de fichar y la bocina; la cámara sube (cam). off: desplazamiento de pantalla */
function proVestibuloAV(t, T, cam, off = 0) { camSet({ ...cam, ty: (cam.ty ?? 0) + off }); fill('#05060a');
  const clac = seg(t, T.clac - .06, T.clac + .3), hora = t < T.clac ? 5 + 59 / 60 : 6;
  vestibuloMN(t, { cola: 0, reloj: { hour: hora, clac, encendido: 1, lleno: 1 }, bocina: 0, fx: () => {
    proVeloAV('rgb(6,10,24)', .62);
    /* el reloj, con su esfera encendida; la bocina con su piloto; el letrero de salida al fondo */
    const R = MNV.RELOJ, B = MNV.BOCINA, pr = PJ(R.x, -150, R.z - 20), sr = PS(R.z); LGT(pr[0], pr[1], 160 * sr, '190,214,255', .34); LGT(pr[0], pr[1] + 40 * sr, 60 * sr, '255,236,200', .2 + .5 * Math.exp(-Math.max(0, t - T.clac) * 3) * (t >= T.clac ? 1 : 0));
    const pb = PJ(B.x + 14, -B.y + 8, B.z - 3), sb = PS(B.z); LGT(pb[0], pb[1], 40 * sb, '120,255,170', .6); LGF(pb[0], pb[1], 9 * sb, '170,255,200', .9);
    const pe = PJ(-560, -250, 897), se = PS(897); LGT(pe[0], pe[1], 120 * se, '60,220,130', .3); } });
  postFx(t, { tone: [206, 214, 236], vig: .74 }); }
/* LA PLANTA 60 (drawJuntaAP): la sala vacía, los tres sillones y el teléfono de baquelita en la mesa, que suena */
const PRO_TEL_AV = { x: 170, y: 52, z: 360 };
function proTimbreAV(t, T) { if (t >= T.cuelga) return { on: 0 }; for (let i = 0; i < T.timbres.length; i++) { const a = t - T.timbres[i]; if ((a >= 0 && a < .4) || (a >= .6 && a < 1.0)) return { on: 1, a: a < .5 ? a : a - .6, i }; } return { on: 0 }; }
function proTelefonoAV(t, T, x, y, z) { if (z - CAM.z < 15) return; const r = proTimbreAV(t, T), sh = r.on ? Math.sin(t * 90) * .9 : 0, sal = r.on ? Math.abs(Math.sin(t * 46)) * 1.6 : 0;
  proEnDN(x, y, z, {}, g => {
    /* la sombra, la base trapezoidal de baquelita y el disco */
    g.fillStyle = 'rgba(0,0,0,.45)'; g.beginPath(); g.ellipse(2, 1, 17, 3.4, 0, 0, TAU); g.fill();
    g.translate(sh, 0); g.fillStyle = 'rgb(14,13,15)'; g.beginPath(); g.moveTo(-15, 0); g.lineTo(15, 0); g.lineTo(11, -9); g.lineTo(-11, -9); g.closePath(); g.fill();
    g.fillStyle = 'rgba(160,170,200,.35)'; g.fillRect(-10, -8.6, 20, .7);
    g.fillStyle = 'rgb(26,24,28)'; g.beginPath(); g.ellipse(0, -5, 6.4, 3.4, 0, 0, TAU); g.fill(); g.fillStyle = 'rgb(210,206,190)'; g.beginPath(); g.ellipse(0, -5, 2.4, 1.3, 0, 0, TAU); g.fill();
    g.strokeStyle = 'rgba(150,150,160,.5)'; g.lineWidth = .35; for (let i = 0; i < 10; i++) { const an = i / 10 * TAU; g.beginPath(); g.arc(Math.cos(an) * 4.4, -5 + Math.sin(an) * 2.3, .7, 0, TAU); g.stroke(); }
    /* las horquillas y el auricular, que salta con el timbre */
    g.fillStyle = 'rgb(20,19,22)'; g.fillRect(-12, -12, 3, 4); g.fillRect(9, -12, 3, 4); g.save(); g.translate(0, -12 - sal); g.rotate(r.on ? Math.sin(t * 70) * .05 : 0);
    g.fillStyle = 'rgb(12,11,13)'; g.beginPath(); g.roundRect(-16, -3, 32, 4, 2); g.fill(); g.beginPath(); g.ellipse(-14, -1, 5, 3.6, 0, 0, TAU); g.ellipse(14, -1, 5, 3.6, 0, 0, TAU); g.fill();
    g.fillStyle = 'rgba(180,190,220,.4)'; g.fillRect(-10, -2.6, 20, .6); g.restore();
    /* el cordón rizado, hasta el borde de la mesa */ g.strokeStyle = 'rgb(18,17,20)'; g.lineWidth = .9; g.beginPath(); g.moveTo(-15, -4); for (let i = 0; i <= 18; i++) { const xx = -15 - i * 2.2, yy = -3 + i * .6 + Math.sin(i * 2.4) * 1.1 + (r.on ? Math.sin(t * 60 + i) * .5 : 0); g.lineTo(xx, yy); } g.stroke();
    /* las rayitas del timbre */ if (r.on) { g.strokeStyle = `rgba(220,226,240,${.7 * (1 - r.a / 1)})`; g.lineWidth = .7; for (const sd of [-1, 1]) for (let i = 0; i < 3; i++) { const rr = 21 + i * 4 + (r.a * 30 % 4); g.beginPath(); g.arc(0, -10, rr, sd < 0 ? PI * 1.1 : -PI * .32, sd < 0 ? PI * 1.32 : -PI * .1); g.stroke(); } } }); }
function proJuntaAV(t, T, cam, off = 0) { camSet({ ...cam, ty: (cam.ty ?? 0) + off }); fill('#05060a');
  if (typeof drawJuntaAP === 'function') drawJuntaAP(t, { lamp: 0, items: put_ => { put_(PRO_TEL_AV.z - 1, () => proTelefonoAV(t, T, PRO_TEL_AV.x, PRO_TEL_AV.y, PRO_TEL_AV.z)); }, fx: () => {
    /* el alba por el ventanal (fría) y el teléfono, que recoge su luz */
    const p = PJ(PRO_TEL_AV.x, -PRO_TEL_AV.y - 10, PRO_TEL_AV.z), s = PS(PRO_TEL_AV.z); LGT(p[0], p[1], 120 * s, '150,170,220', .3); } });
  else { fill('#120e10'); proTelefonoAV(t, T, PRO_TEL_AV.x, PRO_TEL_AV.y, PRO_TEL_AV.z); }
  postFx(t, { tone: [196, 200, 222], vig: .72 }); }
function proTorreAV(t, S, T) {
  /* las cámaras: el vestíbulo sube del pie del reloj a su esfera (el CLAC) y sigue hasta el techo; la planta 60, del techo (llegando) a la mesa */
  const R = MNV.RELOJ, vA = cEncXCB(R.x, R.z, 4.6, -22, 180, R.x + 10, 380, -16), vB = cEncXCB(R.x, R.z, 6.2, -136, 30, R.x, 520, -136), vC = cEncXCB(R.x + 220, R.z, 2.5, -310, -80, R.x + 200, 280, -320);
  const camV = tt => tt < T.clac + .3 ? proMezclaCamAV(vA, vB, seg(tt, S.torre, T.clac - .12)) : proMezclaCamAV(vB, vC, seg(tt, T.clac + .3, T.subeA + .2));
  const jA = cEncXCB(PRO_TEL_AV.x - 80, 520, 1.3, -80, 40, 60, -160, -250), jB = cEncXCB(PRO_TEL_AV.x - 6, PRO_TEL_AV.z, 7.2, -PRO_TEL_AV.y - 12, 90, PRO_TEL_AV.x - 30, 160, -112);
  const camJ = tt => proMezclaCamAV(jA, jB, seg(tt, T.junta - .1, T.cuelga - .3));
  if (t < T.subeA) proVestibuloAV(t, T, camV(t));
  else if (t < T.junta) { const Q = PRO_SUBE_AV, N = Q.LAB.length - 1;
    proViajeAV(t, tt => Math.min(N, proSubePosAV(tt, T)), N, k => Q.LAB[k], k => Q.TIPO[k], off => proVestibuloAV(t, T, camV(T.subeA), off), off => proJuntaAV(t, T, camJ(T.junta), off));
    postFx(t, { tone: [206, 214, 236], vig: .74 }); }
  else proJuntaAV(t, T, camJ(t));
  POS.megafonia = H;
  fadeTo('#000', 1 - seg(t, S.torre, S.reloj + .1)); }

/* =====================================================================
   EL ARCHIVO GENERAL · Planta −50 (decorado propio: la pared de cajones)
   ===================================================================== */
const PRO_ARC_X_AV = {};
/* las columnas de cajones de la pared: [{ x0, x1, banco, col }] y los pilares [{ x0, x1 }] */
function proArcColsAV() { if (PRO_ARC_X_AV.cols) return PRO_ARC_X_AV; const A = PRO_AV.ARC, bw = A.COLS * A.DW, per = bw + A.PIL, cols = [], pils = [];
  /* un pilar en el centro (x −PIL/2…PIL/2) y bancos a los dos lados */
  const nb = Math.ceil((A.X1 - A.PIL / 2) / per) + 1; for (let b = -nb; b < nb; b++) { const x0 = A.PIL / 2 + b * per; if (x0 + bw < A.X0 || x0 > A.X1) continue; for (let c = 0; c < A.COLS; c++) cols.push({ x0: x0 + c * A.DW, x1: x0 + (c + 1) * A.DW, banco: b, col: c }); pils.push({ x0: x0 - A.PIL, x1: x0 }); }
  cols.sort((a, b) => a.x0 - b.x0); PRO_ARC_X_AV.cols = cols; PRO_ARC_X_AV.pils = pils;
  /* el cajón de la figura: la primera columna a la derecha del pilar del centro, fila 1 (el 13); el 37: tres columnas más allá, fila 4 */
  const iF = Math.max(0, cols.findIndex(C => Math.abs(C.x0 - A.PIL / 2) < 1)); PRO_ARC_X_AV.FIG = [iF, 1]; PRO_ARC_X_AV.N37 = [iF + 3, 4]; return PRO_ARC_X_AV; }
/* el número de un cajón (la incidencia): las columnas de izquierda a derecha y las filas de abajo arriba */
const proArcNumAV = (ci, f) => { const X = proArcColsAV(), n = 13 + (ci - X.FIG[0]) * PRO_AV.ARC.FILAS + (f - X.FIG[1]); return n > 0 ? n : n + 900; };
/* las 37 incidencias de las películas anteriores (lo que pone en las etiquetas de los cajones que se ven de cerca) */
const PRO_INC_AV = ['AVIONES DE PAPEL', 'UN RELOJ DESENCHUFADO', 'UNA ESCOBA', 'UN LUNES', 'UNA FIRMA', 'UNA URNA', 'UN VOTO', 'UNA SILLA', 'UNA CIRCULAR', 'VOLVERÉ', 'UN SIETE',
  'GRACIAS', 'UN DOMINGO', 'UNA INVITACIÓN', 'QUERER', 'UNA CARTA', 'UN PÉTALO', 'DOS PÉTALOS', 'UNA TORRIJA', 'DOS TORRIJAS', 'UN DEDO DE TALLO', 'UNA AFIRMACIÓN', 'UNA VENTANA',
  'UNA ESQUINA', 'EL CALOR', 'UN RIEGO', 'UNA PREGUNTA', 'PREGUNTA 443', 'PREGUNTA 444', 'UNA MALETA', 'EXCESO DE PELO', 'UN ESQUEJE', 'UNA NOTA', 'UN MORDISCO', 'UN CLAVEL', 'UNA PLANTA', 'UN AGAVE'];
/* la pared, pintada una vez: los armarios de acero verde gris con sus cajones (tirador, portaetiquetas de latón con su tarjeta), los pilares
   de hormigón con su desconchado y, arriba, el rótulo estarcido ARCHIVO GENERAL · NIVEL −50 */
function proArcPintaAV() { if (PRO_ARC_X_AV.pared) return; const A = PRO_AV.ARC, X = proArcColsAV(), w = A.X1 - A.X0, h = A.TECHO, T = tex(w, h, 1.6), g = T.g, r = mulberry32(5050), Y = y => h - y;
  /* el hormigón */ g.fillStyle = 'rgb(70,70,68)'; g.fillRect(0, 0, w, h); for (let i = 0; i < 1400; i++) { g.fillStyle = `rgba(${r() < .5 ? '20,20,22' : '150,146,136'},${.04 + r() * .08})`; g.fillRect(r() * w, r() * h, 2 + r() * 30, 1 + r() * 8); }
  for (let i = 0; i < 26; i++) { const x = r() * w, y = r() * 80; g.fillStyle = `rgba(30,26,22,${.15 + r() * .2})`; g.fillRect(x, y, 2 + r() * 3, 40 + r() * 140); }
  /* los armarios: el cuerpo, el zócalo y los cajones */
  for (const C of X.cols) { const x0 = C.x0 - A.X0; g.fillStyle = 'rgb(84,96,92)'; g.fillRect(x0, Y(A.Y0 + A.FILAS * A.DH + 6), A.DW, A.FILAS * A.DH + 6); g.fillStyle = 'rgb(32,34,34)'; g.fillRect(x0, Y(A.Y0), A.DW, A.Y0);
    for (let f = 0; f < A.FILAS; f++) proArcCajonPintaAV(g, x0, Y(A.Y0 + (f + 1) * A.DH), A.DW, A.DH, proArcNumAV(X.cols.indexOf(C), f), r); }
  for (const P of X.pils) { const x0 = P.x0 - A.X0; g.fillStyle = 'rgb(92,90,86)'; g.fillRect(x0, 0, A.PIL, h); g.fillStyle = 'rgba(255,255,255,.06)'; g.fillRect(x0, 0, 4, h); g.fillStyle = 'rgba(0,0,0,.3)'; g.fillRect(x0 + A.PIL - 5, 0, 5, h);
    for (let i = 0; i < 30; i++) { g.fillStyle = `rgba(30,28,26,${.1 + r() * .2})`; g.fillRect(x0 + r() * A.PIL, r() * h, 1 + r() * 6, 1 + r() * 10); } }
  /* el rótulo estarcido, encima de los armarios */ g.fillStyle = 'rgba(206,196,160,.7)'; g.font = '700 30px "Bebas Neue", sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle';
  for (const x of [-560, 560]) g.fillText('ARCHIVO GENERAL · NIVEL −50', x - A.X0, Y(A.Y0 + A.FILAS * A.DH + 34));
  g.fillStyle = 'rgba(196,40,40,.75)'; g.fillText('PROTOCOLO 7 · NADIE ENTRA · NADIE SALE', -A.X0 - 300, Y(A.Y0 + A.FILAS * A.DH + 70)); g.fillText('SILENCIO · SE ARCHIVA', -A.X0 + 360, Y(A.Y0 + A.FILAS * A.DH + 70));
  PRO_ARC_X_AV.pared = T;
  /* el suelo de hormigón (con la humedad y las juntas) y el techo con sus manchas */
  const F = tex(1200, 1000, .9), gf = F.g; gf.fillStyle = 'rgb(54,54,54)'; gf.fillRect(0, 0, 1200, 1000); for (let i = 0; i < 900; i++) { gf.fillStyle = `rgba(${r() < .5 ? '16,16,18' : '120,118,110'},${.04 + r() * .07})`; gf.beginPath(); gf.ellipse(r() * 1200, r() * 1000, 4 + r() * 60, 2 + r() * 20, 0, 0, TAU); gf.fill(); }
  gf.strokeStyle = 'rgba(20,20,22,.6)'; gf.lineWidth = 2; for (let x = 0; x <= 1200; x += 300) { gf.beginPath(); gf.moveTo(x, 0); gf.lineTo(x, 1000); gf.stroke(); } for (let y = 0; y <= 1000; y += 250) { gf.beginPath(); gf.moveTo(0, y); gf.lineTo(1200, y); gf.stroke(); }
  PRO_ARC_X_AV.suelo = F;
  const Ce = tex(1200, 1000, .6), gc = Ce.g; gc.fillStyle = 'rgb(34,34,36)'; gc.fillRect(0, 0, 1200, 1000); for (let i = 0; i < 300; i++) { gc.fillStyle = `rgba(10,10,12,${.1 + r() * .2})`; gc.fillRect(r() * 1200, r() * 1000, 10 + r() * 120, 3 + r() * 10); } PRO_ARC_X_AV.techo = Ce; }
/* un frente de cajón (en el lienzo de la pared o encima, en px de ese lienzo): chapa, bisel, tirador, portaetiquetas con su tarjeta */
function proArcCajonPintaAV(g, x, y, w, h, n, r) { g.fillStyle = 'rgb(96,110,104)'; g.fillRect(x + 2, y + 2, w - 4, h - 4); g.fillStyle = 'rgba(255,255,255,.14)'; g.fillRect(x + 2, y + 2, w - 4, 2); g.fillStyle = 'rgba(0,0,0,.35)'; g.fillRect(x + 2, y + h - 4, w - 4, 2); g.fillRect(x + w - 4, y + 2, 2, h - 4);
  if (r && r() < .3) { g.fillStyle = 'rgba(60,40,30,.25)'; g.fillRect(x + 4 + r() * (w - 14), y + 4 + r() * (h - 12), 4 + r() * 8, 2 + r() * 5); }
  g.fillStyle = 'rgb(150,128,70)'; g.fillRect(x + w / 2 - 9, y + 7, 18, 8); g.fillStyle = 'rgb(226,220,200)'; g.fillRect(x + w / 2 - 7.5, y + 8.2, 15, 5.6);
  g.fillStyle = 'rgb(40,40,44)'; g.font = '700 4.6px "Space Mono", monospace'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(String(n).padStart(3, '0'), x + w / 2, y + 11.2);
  g.fillStyle = 'rgb(176,180,184)'; g.fillRect(x + w / 2 - 10, y + h - 15, 20, 4); g.fillStyle = 'rgba(0,0,0,.4)'; g.fillRect(x + w / 2 - 10, y + h - 11, 20, 1.5); }
LOAD_AV.push(['Archivando el nivel −50…', () => { proArcPintaAV(); }]);
/* LOS CAJONES QUE SE CIERRAN: la lista de los abiertos (columna global, fila, cuánto sobresale) con su cajonazo, del fondo de los lados hacia el
   centro y la cámara; el 37, el de la figura. Determinista: sale de hsh */
function proArcAbiertosAV(T) { if (PRO_ARC_X_AV.abiertos && PRO_ARC_X_AV.abiertosT === T.cajones) return PRO_ARC_X_AV.abiertos; const X = proArcColsAV(), A = PRO_AV.ARC, nC = X.cols.length, L = [];
  /* el orden: de los extremos al centro (alternando lados) */
  const tc = T.cajones, cand = []; for (let ci = 0; ci < nC; ci++) for (let f = 0; f < A.FILAS; f++) { const xc = (X.cols[ci].x0 + X.cols[ci].x1) / 2; if (Math.abs(xc) > 540 || (ci === X.FIG[0] && f === X.FIG[1]) || (ci === X.N37[0] && f === X.N37[1])) continue; if (Math.abs(ci - X.N37[0]) < 2 && Math.abs(f - X.N37[1]) < 3) continue; if (hsh(ci * 11 + f, 4.4) < .3) cand.push([ci, f]); }
  cand.sort((a, b) => Math.abs((X.cols[b[0]].x0 + X.cols[b[0]].x1) / 2) - Math.abs((X.cols[a[0]].x0 + X.cols[a[0]].x1) / 2));
  for (let i = 0; i < cand.length; i++) { const j = Math.min(tc.length - 1, Math.floor(i / cand.length * tc.length)), [ci, f] = cand[i];
    L.push({ ci, f, d: 36 + hsh(ci, f) * 40, t: tc[j] + hsh(i, 7) * .09 }); }
  PRO_ARC_X_AV.abiertos = L; PRO_ARC_X_AV.abiertosT = T.cajones; return L; }
/* lo que sobresale un cajón en t (cierra en .2 s acelerando; rebota) */
function proArcDAV(c, t) { const a = t - c.t; if (a < -.2) return c.d; if (a < 0) { const u = (a + .2) / .2; return c.d * (1 - u * u); } if (a < .25) return Math.max(0, Math.sin(a / .25 * PI) * 2.2 * (1 - a / .25)); return 0; }
/* un cajón sacado d cm: la caja (frente, costados, el tablero de arriba abierto con las carpetas colgantes) */
function proArcCajonAV(t, x0, x1, yb, d, n, o = {}) { const A = PRO_AV.ARC, z1 = A.ZW, z0 = A.ZW - d, yt = yb + A.DH - 2; if (d < .3 || z0 - CAM.z < 20) return;
  const col = [96, 110, 104], ins = 2.2;
  box3({ x0: x0 + 1, x1: x1 - 1, y0: -yt, y1: -yb - 1, z0, z1 }, { left: shc(col, -.25), right: shc(col, -.3), top: [16, 18, 18], front: col });
  /* el interior (las carpetas colgantes, de lado: pestañas que asoman) */
  if (CAM.y < -yt) { const P = poly3([[x0 + 1 + ins, -yt - .2, z0 + ins], [x1 - 1 - ins, -yt - .2, z0 + ins], [x1 - 1 - ins, -yt - .2, z1], [x0 + 1 + ins, -yt - .2, z1]]); if (P) { ctx.fillStyle = 'rgb(10,11,12)'; ctx.fill(P); }
    if (!o.vacio) for (let i = 0; i < Math.floor(d / 3); i++) { const zz = z0 + ins + 2 + i * 3; if (zz > z1 - 1) break; const P2 = poly3([[x0 + 4, -yt + 4, zz], [x1 - 4, -yt + 4, zz], [x1 - 4, -yt + .6, zz], [x0 + 4, -yt + .6, zz]]);
      if (P2) { ctx.fillStyle = i % 3 === 1 ? 'rgb(150,124,80)' : 'rgb(124,104,70)'; ctx.fill(P2); } } }
  /* el frente: bisel, portaetiquetas con su número, tirador */
  const s = PS(z0), p = PJ((x0 + x1) / 2, -yb, z0 - .1); if (s * U * (x1 - x0) < 6) return; const w = (x1 - x0) * s, h = (A.DH - 2) * s;
  ctx.fillStyle = 'rgba(255,255,255,.12)'; ctx.fillRect(p[0] - w / 2 + 2 * s, p[1] - h + 1 * s, w - 4 * s, 1.2 * s);
  ctx.fillStyle = 'rgb(150,128,70)'; ctx.fillRect(p[0] - 9 * s, p[1] - h + 6 * s, 18 * s, 8 * s); ctx.fillStyle = 'rgb(226,220,200)'; ctx.fillRect(p[0] - 7.5 * s, p[1] - h + 7.2 * s, 15 * s, 5.6 * s);
  if (s * U > 1.6) { ctx.fillStyle = 'rgb(40,40,44)'; ctx.font = `700 ${4.6 * s}px "Space Mono", monospace`; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText(String(n).padStart(3, '0'), p[0], p[1] - h + 10.2 * s); }
  ctx.fillStyle = 'rgb(176,180,184)'; ctx.fillRect(p[0] - 10 * s, p[1] - 15 * s, 20 * s, 4 * s); }
/* una bombilla en jaula colgada del techo (x, z, altura h), con su cable; se enciende a k */
function proBombillaAV(t, x, z, h, k) { const A = PRO_AV.ARC; if (z - CAM.z < 20) return; const top = PJ(x, -A.TECHO, z), p = PJ(x, -h, z), s = PS(z), sw = Math.sin(t * .9 + x) * 1.5;
  ctx.strokeStyle = 'rgb(14,14,16)'; ctx.lineWidth = Math.max(.6 / U, .8 * s); ctx.beginPath(); ctx.moveTo(top[0], top[1]); ctx.lineTo(p[0] + sw * s, p[1] - 8 * s); ctx.stroke();
  const cx = p[0] + sw * s; ctx.fillStyle = `rgb(${lerp(70, 255, k) | 0},${lerp(20, 90, k) | 0},${lerp(20, 70, k) | 0})`; ctx.beginPath(); ctx.ellipse(cx, p[1], 4.4 * s, 5.4 * s, 0, 0, TAU); ctx.fill();
  ctx.strokeStyle = 'rgb(30,28,28)'; ctx.lineWidth = Math.max(.5 / U, .6 * s); ctx.beginPath(); for (const dx of [-5, -1.6, 1.6, 5]) { ctx.moveTo(cx + dx * .6 * s, p[1] - 8 * s); ctx.quadraticCurveTo(cx + dx * 1.3 * s, p[1], cx + dx * .7 * s, p[1] + 6.5 * s); } ctx.stroke();
  ctx.fillStyle = 'rgb(26,24,24)'; ctx.fillRect(cx - 3 * s, p[1] - 10 * s, 6 * s, 3 * s); }
/* EL DECORADO DEL ARCHIVO: o.parp (0…1 la luz, parpadeos), o.items(put_), o.fx() */
function proArchivoSetAV(t, T, o = {}) { proArcPintaAV(); lightsBegin(); T0(); const A = PRO_AV.ARC, X = proArcColsAV(), Fz = A.ZW, k = o.luz ?? 1;
  hplane(PRO_ARC_X_AV.suelo, A.X0, A.X1, -200, Fz, 0); hplane(PRO_ARC_X_AV.techo, A.X0, A.X1, -200, Fz, -A.TECHO);
  vplane(PRO_ARC_X_AV.pared, [A.X0, Fz], [A.X1, Fz], -A.TECHO, 0);
  /* las paredes de los lados (la misma chapa de cajones, en escorzo) */
  for (const sd of [-1, 1]) { const x = sd < 0 ? A.X0 : A.X1; if (sd < 0 ? CAM.x > x : CAM.x < x) vplane(PRO_ARC_X_AV.pared, sd < 0 ? [x, -200] : [x, Fz], sd < 0 ? [x, Fz] : [x, -200], -A.TECHO, 0, { u0: 0, u1: .55 }); }
  /* las tuberías del techo */ for (const [y, zz, c] of [[-A.TECHO + 18, 700, [60, 58, 56]], [-A.TECHO + 30, 520, [74, 70, 64]], [-A.TECHO + 12, 380, [50, 50, 52]]]) { const a = PJ(A.X0, y, zz), b = PJ(A.X1, y, zz), s = PS(zz); ctx.fillStyle = cssc(c); ctx.fillRect(a[0], a[1] - 5 * s, b[0] - a[0], 10 * s); ctx.fillStyle = 'rgba(255,200,180,.08)'; ctx.fillRect(a[0], a[1] - 4 * s, b[0] - a[0], 2 * s); }
  const ab = proArcAbiertosAV(T);
  /* los cajones abiertos */ for (const c of ab) { const d = proArcDAV(c, t); if (d < .3) continue; const C = X.cols[c.ci]; if (!C) continue; put(Fz - d / 2, () => proArcCajonAV(t, C.x0, C.x1, A.Y0 + c.f * A.DH, d, proArcNumAV(c.ci, c.f), {})); }
  if (o.items) o.items(put, t);
  for (const [bx, bz, bh] of A.BOMB) put(bz, () => proBombillaAV(t, bx, bz, bh, k));
  flush();
  /* la luz roja: un halo por bombilla y su charco en el suelo y en la pared */
  for (const [bx, bz, bh] of A.BOMB) { if (bz - CAM.z < 20) continue; const p = PJ(bx, -bh, bz), s = PS(bz), f = PJ(bx, 0, bz + 60), w = PJ(bx, -bh + 40, Fz);
    LGT(p[0], p[1], Math.min(900, 380 * s), '255,60,40', .5 * k); LGT(w[0], w[1], Math.min(900, 300 * PS(Fz)), '255,50,36', .42 * k); LGT(f[0], f[1], Math.min(900, 260 * s), '255,40,30', .3 * k); LGF(p[0], p[1], 14 * s, '255,140,110', .7 * k); }
  proVeloAV('rgb(10,4,6)', o.velo ?? .5);
  if (o.fx) o.fx();
  lightsComp(0); lightsComp(1); }
/* la figura de papel, tumbada en su cajón (para el plano de arriba): el lienzo de la Copia 3 girado, de plano sobre las carpetas, y la etiqueta */
let PRO_FIG_AV = null;
function proFiguraAV(t, T, x, yb, z0, z1, ojo) { const A = PRO_AV.ARC, ytop = yb + A.DH - 7;
  /* el lienzo: de pie (como se archivó), en papel oscuro, tumbado de espaldas sobre las carpetas; con el ojo abierto o cerrado */
  let c = null; if (typeof kitC3HojaAV === 'function' && typeof kitCuadroAV === 'function') { try { const C = kitCuadroAV({}, {}); c = kitC3HojaAV(C.id, C.fr); } catch (e) { c = null; } }
  if (!c) c = proC3LienzoAV({ p: 'stand', coat: 1, hat: 1, eye: 'f' }); if (!PRO_FIG_AV || PRO_FIG_AV.c !== c) PRO_FIG_AV = { c, T: { c, w: 1, h: 1, d: 1 } };
  /* «Causa: una.»: se le mueve el papel (dos respingos) */ const tw = ojo === false ? 0 : ojo, re = tw ? Math.exp(-tw * 7) * Math.sin(tw * 40) * 1.6 : 0;
  const xc = x + re, zc = (z0 + z1) / 2 + 1 - Math.abs(re) * .5, hw = 25, hd = hw * c.height / c.width;
  /* la sombra de la figura en las carpetas */ { const P = poly3([[xc - hw + 2, -ytop + .4, zc - hd + 3], [xc + hw + 2, -ytop + .4, zc - hd + 3], [xc + hw + 2, -ytop + .4, zc + hd + 3], [xc - hw + 2, -ytop + .4, zc + hd + 3]]); if (P) { ctx.fillStyle = 'rgba(0,0,0,.35)'; ctx.fill(P); } }
  const sm0 = ctx.imageSmoothingEnabled; ctx.imageSmoothingEnabled = false; hplane(PRO_FIG_AV.T, xc - hw, xc + hw, zc - hd, zc + hd, -ytop, { n: 40 }); ctx.imageSmoothingEnabled = sm0;
  /* la etiqueta de la pata, atada con un cordel */
  const s = PS(zc), e0 = PJ(xc + 4, -ytop - .2, zc - hd + 4), e1 = PJ(xc + 9, -ytop - .2, zc - hd - 3); ctx.strokeStyle = 'rgb(200,190,160)'; ctx.lineWidth = Math.max(.6 / U, .4 * s); ctx.beginPath(); ctx.moveTo(e0[0], e0[1]); ctx.lineTo(e1[0], e1[1]); ctx.stroke();
  const P = poly3([[xc + 2, -ytop - .3, zc - hd - 12], [xc + 22, -ytop - .3, zc - hd - 12], [xc + 22, -ytop - .3, zc - hd - 2], [xc + 2, -ytop - .3, zc - hd - 2]]);
  if (P) { ctx.fillStyle = 'rgb(222,214,190)'; ctx.fill(P); const q = PJ(xc + 12, -ytop - .3, zc - hd - 7); if (s * U > 2) { ctx.fillStyle = 'rgb(40,40,46)'; ctx.font = `700 ${1.7 * s}px "Space Mono", monospace`; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    ctx.fillText('EXP. 13', q[0], q[1] - 2.2 * s); ctx.fillText('COPIA DE ATAQUE N.3', q[0], q[1] - .1 * s); ctx.fillText('ARCHIVADA · SIN MOJAR', q[0], q[1] + 2 * s); } } }
/* EL RECORTE DE EL ECO en el pilar del centro (pintado una vez): la cabecera, la foto de Ramiro en trama y el titular */
let PRO_ECO_AV = null;
function proEcoPintaAV() { if (PRO_ECO_AV) return PRO_ECO_AV; const w = 300, h = 400, c = mk(w, h), g = c.getContext('2d'), r = mulberry32(1987);
  g.fillStyle = 'rgb(224,214,186)'; g.beginPath(); g.moveTo(0, 6); for (let x = 0; x <= w; x += 20) g.lineTo(x, 4 + r() * 6); g.lineTo(w, h - 4); for (let x = w; x >= 0; x -= 20) g.lineTo(x, h - 6 + r() * 6); g.closePath(); g.fill();
  g.fillStyle = 'rgba(150,120,70,.18)'; for (let i = 0; i < 40; i++) g.fillRect(r() * w, r() * h, 6 + r() * 30, 2 + r() * 6);
  g.fillStyle = 'rgb(30,28,30)'; g.font = '700 30px "Playfair Display", serif'; g.textAlign = 'center'; g.fillText('El Eco de Almagre', w / 2, 46); g.fillRect(16, 58, w - 32, 2); g.font = '12px "Space Mono", monospace'; g.fillText('EDICIÓN DE LA MAÑANA · UN ALMADÓLAR', w / 2, 76); g.fillRect(16, 84, w - 32, 1);
  /* la foto, en trama */ g.fillStyle = 'rgb(200,192,170)'; g.fillRect(30, 96, w - 60, 186); const id = 'ramiro', s = elencoCanvas(id, { spy: true }), sc = Math.floor(Math.min((w - 90) / s.width, 170 / s.height)); g.imageSmoothingEnabled = false; g.drawImage(s, w / 2 - s.width * sc / 2, 282 - s.height * sc, s.width * sc, s.height * sc);
  const D = g.getImageData(30, 96, w - 60, 186), d = D.data; for (let y = 0; y < 186; y++) for (let x = 0; x < w - 60; x++) { const i = (y * (w - 60) + x) * 4, l = (d[i] + d[i + 1] + d[i + 2]) / 765, dot = ((x % 4) - 1.5) ** 2 + ((y % 4) - 1.5) ** 2 < (1 - l) * 6 ? 1 : 0, v = dot ? 40 : 214; d[i] = v; d[i + 1] = v - 4; d[i + 2] = v - 18; } g.putImageData(D, 30, 96);
  g.fillStyle = 'rgb(30,28,30)'; g.font = '700 25px "Playfair Display", serif'; g.fillText('El pato que no se', w / 2, 316); g.fillText('deja copiar', w / 2, 344); g.fillStyle = 'rgba(40,38,40,.55)'; for (let i = 0; i < 4; i++) g.fillRect(24 + (i % 2) * 140, 358 + Math.floor(i / 2) * 12, 112, 4);
  return PRO_ECO_AV = c; }
LOAD_AV.push(['Recortando El Eco…', () => { proEcoPintaAV(); }]);
function proEcoAV(t, x, y, z, k = 1) { if (z - CAM.z < 15) return; const c = proEcoPintaAV(), p = PJ(x, -y, z), s = PS(z) * k, w = 30 * s, h = 40 * s;
  ctx.save(); ctx.translate(p[0], p[1]); ctx.rotate(.035); ctx.fillStyle = 'rgba(0,0,0,.35)'; ctx.fillRect(-w / 2 + 1.2 * s, -h + 1.6 * s, w, h); ctx.drawImage(c, -w / 2, -h, w, h);
  ctx.fillStyle = 'rgb(180,30,30)'; ctx.beginPath(); ctx.arc(0, -h + 2.4 * s, 1.3 * s, 0, TAU); ctx.fill(); ctx.fillStyle = 'rgba(255,200,200,.7)'; ctx.beginPath(); ctx.arc(-.4 * s, -h + 2 * s, .4 * s, 0, TAU); ctx.fill(); ctx.restore(); }
function proArchivoAV(t, S, T, off = 0) { const A = PRO_AV.ARC, X = proArcColsAV(), F = X.cols[X.FIG[0]], fx = (F.x0 + F.x1) / 2, fyb = A.Y0 + X.FIG[1] * A.DH, ab = proArcAbiertosAV(T), ojo = S.causa + 1.0, sombra = T.recorte + .3;
  /* el cajón de la figura: se abre solo, a tirones (chirría) */
  const ua = seg(t, T.abre, T.abre + 1.1), dF = 44 * sm(ua < .35 ? ua * .6 / .35 * .5 : ua < .5 ? .3 : lerp(.3, 1, (ua - .5) / .5));
  /* las cámaras: el pasillo (empuje lento hacia la pared) · los cajones de cerca, de lado a lado hasta el 37 · el cajón de la figura desde arriba
     · sube al recorte del pilar */
  const pil = (X.pils.find(P => P.x0 <= 0 && P.x1 >= 0) || { x0: -23, x1: 23 }), ex = (pil.x0 + pil.x1) / 2, ey = 128;
  const C = { pasillo: (tt, P) => proMezclaCamAV(cEncXCB(0, A.ZW, 1.75, -150, 10, 0, 330, -170), cEncXCB(0, A.ZW, 2.05, -146, 10, 0, 450, -160), seg(tt, P.a, P.b)),
    abre: (tt, P) => proMezclaCamAV(cEncXCB(fx - 50, A.ZW, 3.2, -(fyb + 64), 30, fx - 80, A.ZW - 360, -150), cEncXCB(fx - 40, A.ZW, 3.5, -(fyb + 60), 30, fx - 66, A.ZW - 330, -146), seg(tt, P.a, P.b)),
    acerca: (tt, P) => proMezclaCamAV(cEncXCB(fx, A.ZW - 20, 5, -(fyb + 30), 70, fx - 10, A.ZW - 260, -150), cEncXCB(fx, A.ZW - 22, 9, -(fyb + 36), 80, fx, A.ZW - 175, -(fyb + 118)), sm(seg(tt, P.a, P.b))),
    figura: (tt, P) => proMezclaCamAV(cEncXCB(fx, A.ZW - 22, 13, -(fyb + A.DH - 7), 40, fx, A.ZW - 135, -(fyb + 150)), cEncXCB(fx, A.ZW - 22, 16, -(fyb + A.DH - 7), 70, fx, A.ZW - 128, -(fyb + 146)), seg(tt, P.a, P.b)),
    recorte: (tt, P) => proMezclaCamAV(cEncXCB(fx, A.ZW - 22, 16, -(fyb + A.DH - 7), 70, fx, A.ZW - 128, -(fyb + 146)), cEncXCB(ex, A.ZW, 10, -(ey + 20), 0, ex + 6, A.ZW - 160, -(ey + 16)), sm(seg(tt, P.a, P.a + .5))) };
  const P = proCorteAV(t, [[S.cajones, 'pasillo', 1], [proR2AV(T.cajones[T.cajones.length - 1] + .9), 'abre', 1], [S.acumulado, 'acerca', 1], [S.figura, 'figura', 1], [S.recorte, 'recorte', 1]]);
  { const cm = proCamAV(t, P, C); camSet({ ...cm, ty: (cm.ty ?? 0) + off }); } fill('#000');
  /* la luz: parpadea con cada cajonazo cercano */
  let luz = .92 + .08 * Math.sin(t * 7.3) * Math.sin(t * 2.1); for (const c of ab) { const a = t - c.t; if (a >= 0 && a < .16) luz *= .55 + .45 * (Math.floor(a * 50) % 2); }
  const golpes = T.cajones.map((tc, j) => [tc, .5 + .25 * j]);
  proTiemblaAV(t, golpes);
  proArchivoSetAV(t, T, { luz, items: put_ => {
    /* el cajón de la figura, con ella dentro */
    if (dF > .3) put_(A.ZW - dF / 2 - .5, () => proArcCajonAV(t, F.x0, F.x1, fyb, dF, proArcNumAV(X.FIG[0], X.FIG[1]), { vacio: true }));
    /* el polvo que sueltan los cajonazos */
    for (const c of ab) { const a = t - c.t; if (a < 0 || a > 1.4) continue; const Cc = X.cols[c.ci], z = A.ZW - 2; put_(z - 3, () => { const p = PJ((Cc.x0 + Cc.x1) / 2, -(A.Y0 + c.f * A.DH + A.DH / 2), z), s = PS(z);
      for (let i = 0; i < 9; i++) { const an = hsh(i, c.ci) * TAU, v = 20 + hsh(i, c.f) * 40, x = p[0] + Math.cos(an) * v * a * s, y = p[1] + Math.sin(an) * v * a * .5 * s - a * 8 * s; ctx.fillStyle = `rgba(200,170,150,${.35 * (1 - a / 1.4)})`; ctx.fillRect(x, y, 1.6 * s, 1.6 * s); } }); }
    /* el recorte en el pilar; la sombra de papel que le pasa por encima */
    put_(A.ZW - .6, () => { proEcoAV(t, ex, ey, A.ZW - .6);
      const u = seg(t, sombra, sombra + .75); if (u > 0 && u < 1) { const c = proC3LienzoAV({ p: 'stand', coat: 1, hat: 1, eye: 'f' }), id = ELENCO.ramiroKF ? 'ramiroKF' : 'ramiro', z = A.ZW - .7, [fx2, fy2] = pxFoot(ex + 6, lerp(40, 150, sm(u)), z), cell = pxCell(id, z, 2.2);
        ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = .7 * Math.sin(u * PI); ctx.globalCompositeOperation = 'multiply'; ctx.imageSmoothingEnabled = false; const sw = c.width * cell, sh = c.height * cell;
        ctx.fillStyle = 'rgb(20,6,6)'; ctx.beginPath(); ctx.rect(fx2 - sw / 2, fy2 - sh, sw, sh); ctx.clip(); ctx.drawImage(c, fx2 - sw / 2, fy2 - sh, sw, sh); ctx.globalCompositeOperation = 'source-atop'; ctx.fillRect(fx2 - sw / 2, fy2 - sh, sw, sh); ctx.restore(); T0(); } });
  }, fx: () => {
    /* la luz del cajón de la figura: una bombilla justo encima, que se mece */
    if (P.n === 'figura' || P.n === 'recorte' || P.n === 'acerca') { const p = PJ(fx + Math.sin(t * 1.3) * 6, -(fyb + 70), A.ZW - 30), s = PS(A.ZW - 30); LGT(p[0], p[1] + 40 * s, 90 * s, '255,70,50', .22 * luz); } } });
  /* la figura, encima de la luz roja (que no la lave): papel oscuro sobre las carpetas */
  if (dF > .3 && CAM.y < -(fyb + A.DH)) { proFiguraAV(t, T, fx, fyb, A.ZW - dF + 2.2, A.ZW, t >= ojo ? t - ojo : false); proVeloAV('rgba(60,0,0,1)', .06); }
  postFx(t, { tone: [232, 206, 206], vig: .8 }); SHX = SHY = 0; T0();
  POS.megafonia = H;
  /* cortes: un negro seco de dos cuadros a la entrada */
  if (!off && t < S.cajones + .05) fadeTo('#000', 1); }
/* EL LATIGAZO: del recorte (nivel −50) a la planta 100, 150 plantas en lo que queda hasta `cien` */
function proLatigoAV(t, S, T) { const curva = u => u * u * u * (u * (u * 6 - 15) + 10), N = 6, pos = tt => N * curva(clamp((tt - T.latigo) / (S.cien - T.latigo)));
  proViajeAV(t, pos, N, k => -50 + k * 25, k => k % 2 ? 'oficina' : 'copias', off => { proArchivoAV(T.latigo - .001, S, T, off); }, off => { proCienAV(S.cien + .001, S, T, { off }); });
  postFx(t, { tone: [214, 216, 232], vig: .74 }); POS.megafonia = H; }

/* =====================================================================
   LA PLANTA 100 · el Club, que hoy es Dirección
   ===================================================================== */
/* el indicador de planta encima del ascensor, en grande: el número que toca (de −50 a 100 entre `parte` y el ding) */
function proPisoAV(t, S, T) { const t0 = S.parte + .3, u = clamp((t - t0) / (T.ascensor - t0)); if (t < t0) return -50; const e = u < .82 ? u / .82 * .86 : .86 + (u - .82) / .18 * .14; return Math.round(-50 + 150 * clamp(e)); }
function proIndicadorAV(t, S, T) { const Q = PRO_DN.ASC, z = Q.z0 - 1.1, y = Q.alto + 34, n = proPisoAV(t, S, T), a = PJ(Q.puerta - 22, -(y + 10), z), b = PJ(Q.puerta + 22, -(y - 10), z), s = PS(z);
  ctx.fillStyle = 'rgb(16,14,14)'; ctx.fillRect(a[0], a[1], b[0] - a[0], b[1] - a[1]); const llega = n >= 100;
  ctx.fillStyle = llega ? 'rgba(255,236,200,.97)' : 'rgba(255,170,110,.92)'; ctx.font = `700 ${Math.max(3, 14 * s)}px "Space Mono", monospace`; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText(String(n), (a[0] + b[0]) / 2 + 3 * s, (a[1] + b[1]) / 2 + 1 * s);
  /* la flecha que sube */ if (!llega && t >= S.parte + .3) { const x = a[0] + 6 * s, yy = (a[1] + b[1]) / 2; ctx.fillStyle = 'rgba(255,170,110,.92)'; ctx.beginPath(); ctx.moveTo(x - 3.5 * s, yy + 3 * s); ctx.lineTo(x + 3.5 * s, yy + 3 * s); ctx.lineTo(x, yy - 3.5 * s); ctx.closePath(); ctx.fill(); }
  if (s * U > 1) LGF((a[0] + b[0]) / 2, (a[1] + b[1]) / 2, 30 * s, '255,180,120', llega ? .5 : .25); }
/* la ficha de la Copia 3 (inserto): EXPEDIENTE 13; o.sello: instante de SIN MOJAR */
function proFichaC3AV(t, o) { proPapelDN({ a: o.a, x: .5, y: .62, w: 860, h: 560, rot: -.018, color: 'rgb(214,214,210)' }, (g, w, h, k) => { g.fillStyle = 'rgb(48,50,58)'; g.textAlign = 'left'; g.textBaseline = 'middle';
  g.font = `700 ${22 * k}px "Space Mono", monospace`; g.fillText('SINERGIA S.A. · ARCHIVO GENERAL · NIVEL −50', 40 * k, 44 * k); g.fillRect(40 * k, 64 * k, w - 80 * k, 2 * k);
  g.fillStyle = 'rgb(150,152,156)'; g.fillRect(40 * k, 92 * k, 230 * k, 300 * k); const c = proC3LienzoAV({ p: 'stand', coat: 1, hat: 1, eye: 'f' }); g.imageSmoothingEnabled = false; const sc = Math.max(1, Math.floor(Math.min(220 * k / c.width, 280 * k / c.height))); g.drawImage(c, 155 * k - c.width * sc / 2, 386 * k - c.height * sc, c.width * sc, c.height * sc);
  g.fillStyle = 'rgb(48,50,58)'; g.font = `700 ${34 * k}px "Space Mono", monospace`; g.fillText('EXPEDIENTE 13', 300 * k, 118 * k); g.font = `${21 * k}px "Space Mono", monospace`;
  g.fillText('COPIA DE ATAQUE N.º 3', 300 * k, 170 * k); g.fillText('ORIGEN: EL TEJADO', 300 * k, 208 * k); g.fillText('(«¡PUES TRES!»)', 300 * k, 238 * k); g.fillText('ESTADO: ARRUGADA. PLANCHADA.', 300 * k, 286 * k); g.fillText('ARCHIVADA: SÍ', 300 * k, 324 * k);
  g.fillText('MOJADA:', 300 * k, 362 * k);
  if (o.sello != null) proSelloDN(g, w * .7, 450 * k, k, 'SIN MOJAR', { t0: o.sello, col: 'rgb(40,40,48)', px: 36, rot: -.08 }); }); }
/* LA ORDEN DE SERVICIO (inserto): la firma, a boli, se hace en T.garabato; las fases se escriben a máquina con la voz; la tercera cae como un
   sello en el acorde (T.destruccion). o.a */
function proOrdenAV(t, S, T, o) { const fases = [[proPalabraAV(S, 'fases', 'Fase uno'), 'FASE 1: COPIAR.'], [proPalabraAV(S, 'fases', 'Fase dos'), 'FASE 2: ARCHIVAR ORIGINALES.'], [proPalabraAV(S, 'fases', 'Fase tres'), 'FASE 3:']];
  proPapelDN({ a: o.a, x: .5, y: .63, w: 900, h: 600, rot: .012, color: 'rgb(226,226,222)', plastico: false }, (g, w, h, k) => { g.fillStyle = 'rgb(48,50,58)'; g.textAlign = 'center'; g.textBaseline = 'middle';
    g.font = `700 ${18 * k}px "Space Mono", monospace`; g.fillText('SINERGIA S.A. · TORRE CENTRAL · PLANTA 100 · DIRECCIÓN', w / 2, 38 * k); g.fillRect(40 * k, 56 * k, w - 80 * k, 2 * k);
    g.font = `700 ${30 * k}px "Space Mono", monospace`; g.fillText('ORDEN DE SERVICIO', w / 2, 96 * k); g.font = `700 ${50 * k}px "Bebas Neue", sans-serif`; g.fillText('OPERACIÓN TÓNER: COPIAR ALMAGRE', w / 2, 158 * k);
    g.textAlign = 'left'; g.font = `700 ${24 * k}px "Space Mono", monospace`;
    fases.forEach(([t0, txt], i) => { const n = Math.floor(clamp((t - t0) * 16) * txt.length); if (n > 0) g.fillText(txt.slice(0, n), 90 * k, (236 + i * 46) * k); });
    /* la tercera: DESTRUCCIÓN CERTIFICADA cae como un sello */ if (t >= T.destruccion) { const u = clamp((t - T.destruccion) / .14), sc = lerp(1.6, 1, sm(u)); g.save(); g.translate(395 * k, 328 * k); g.rotate(-.04); g.scale(sc, sc); g.globalAlpha *= u;
      g.fillStyle = 'rgb(170,28,36)'; g.font = `700 ${30 * k}px "Space Mono", monospace`; g.fillText('DESTRUCCIÓN CERTIFICADA', 0, 2 * k); g.strokeStyle = 'rgb(170,28,36)'; g.lineWidth = 3 * k; g.strokeRect(-10 * k, -24 * k, g.measureText('DESTRUCCIÓN CERTIFICADA').width + 20 * k, 50 * k); g.restore(); }
    g.font = `${16 * k}px "Space Mono", monospace`; g.fillStyle = 'rgba(48,50,58,.8)'; g.fillText('SE LANZA CON LA FIRMA DE DIRECCIÓN. SIN FIRMA, ESPERA.', 90 * k, 410 * k);
    /* la línea de firma y la firma, a boli negro, de un trazo duro */ g.fillStyle = 'rgb(48,50,58)'; g.fillRect(w * .52, 520 * k, w * .38, 2 * k); g.textAlign = 'center'; g.font = `${15 * k}px "Space Mono", monospace`; g.fillText('DIRECCIÓN', w * .71, 540 * k);
    const fu = clamp((t - T.garabato[0]) / Math.max(.3, (T.garabato[1] ?? T.garabato[0] + 1.6) - T.garabato[0])); if (fu > 0) { g.strokeStyle = 'rgb(16,16,20)'; g.lineWidth = 3.4 * k; g.lineCap = 'round'; g.lineJoin = 'round'; g.beginPath(); const N = 30, m = Math.floor(fu * N);
      for (let i = 0; i <= m; i++) { const xx = w * (.54 + i / N * .34), yy = (506 - Math.sin(i * 1.3) * 22 * (i < 6 ? 1 : .45) - (i % 4 === 1 ? 14 : 0) + (i > 24 ? (i - 24) * 2 : 0)) * k; i ? g.lineTo(xx, yy) : g.moveTo(xx, yy); } g.stroke();
      /* la punta del boli */ if (fu < 1) { const xx = w * (.54 + m / N * .34), yy = (506 - Math.sin(m * 1.3) * 22 * (m < 6 ? 1 : .45) - (m % 4 === 1 ? 14 : 0)) * k; g.save(); g.translate(xx, yy); g.rotate(-.7); g.fillStyle = 'rgb(40,60,140)'; g.fillRect(-4 * k, -70 * k, 8 * k, 66 * k); g.fillStyle = 'rgb(220,220,226)'; g.fillRect(-4 * k, -76 * k, 8 * k, 8 * k); g.fillStyle = 'rgb(30,30,34)'; g.beginPath(); g.moveTo(-4 * k, -4 * k); g.lineTo(4 * k, -4 * k); g.lineTo(0, 4 * k); g.closePath(); g.fill(); g.restore(); } }
    /* la huella gris de quien firma: tóner en el canto */ if (fu >= 1) { g.fillStyle = 'rgba(30,30,34,.25)'; for (let i = 0; i < 30; i++) g.fillRect(w * (.5 + hsh(i, 3) * .42), (470 + hsh(i, 4) * 70) * k, 2 * k, 2 * k); } }); }
/* LA COPIA 3 en la planta 100, en t: { x, z, y, f, flip, mueve } */
function proC3CienAV(t, S, T) { const Q = PRO_AV.CIEN, M = CLB.MESA, P3 = T.pasos3, An = T.anda, A = [...P3, ...An], ruta = [Q.C3_PUERTA, Q.C3_ANTE, Q.C3_FRENTE];
  let k = 0, ult = -9; for (let i = 0; i < A.length; i++) if (t >= A[i]) { k = i + 1; ult = A[i]; }
  let x, z; if (k <= P3.length) { const u = k / P3.length; x = lerp(Q.C3_0[0], Q.C3_PUERTA[0], u); z = lerp(Q.C3_0[1], Q.C3_PUERTA[1], u); }
  else { const u = (k - P3.length) / Math.max(1, An.length), sg = u * (ruta.length - 1), j = Math.min(ruta.length - 2, Math.floor(sg)), v = sg - j; x = lerp(ruta[j][0], ruta[j + 1][0], v); z = lerp(ruta[j][1], ruta[j + 1][1], v); }
  const salta = t - ult < .08 && k > 0 && k < A.length, R = { x, z, y: salta ? 5 : 0, f: k > 0 && k < A.length ? (k % 2 ? 'walk1' : 'walk0') : 'stand', flip: false, mueve: k > 0 && k < A.length };
  if (t >= T.junto) { const j = t < T.subeMesa; R.x = j ? Q.C3_JUNTO[0] : Q.C3_FRENTE[0]; R.z = j ? Q.C3_JUNTO[1] : Q.C3_FRENTE[1]; R.y = t - T.junto < .06 ? 4 : 0; R.f = t >= T.celo - .14 && t < T.celo + .22 ? 'reach' : 'stand'; }
  if (t >= T.subeMesa) { const u = clamp((t - T.subeMesa) / .18); R.x = lerp(Q.C3_JUNTO[0], Q.C3_MESA[0], u); R.z = lerp(Q.C3_JUNTO[1], Q.C3_MESA[1], u); R.y = u < 1 ? lerp(0, -M.top, u) + Math.sin(u * PI) * 26 : -M.top; R.f = u < 1 ? 'tuck' : 'stand'; R.flip = true;
    const g0 = T.garabato[0], g1 = T.garabato[1] ?? g0 + 1.6; if (t >= g0 - .15 && t < g1) R.f = Math.floor(t * 9) % 2 ? 'chop' : 'reach'; if (t >= g1 + .3) R.flip = false; }
  return R; }
function proCienAV(t, S, T, o = {}) { const Q = PRO_AV.CIEN, M = CLB.MESA, top = -M.top, A = PRO_DN.ASC, off = o.off ?? 0;
  /* ----- el ascensor: se abre con el ding; se cierra cuando ha salido la Copia 3; se abre otra vez para la Copia y se cierra con ella dentro ----- */
  const p0 = T.puertas[0], p1 = T.puertas[1] ?? p0 + .75, An = T.anda, tS = T.tacsSale;
  const ab = t < T.anda[0] + .9 ? sm(seg(t, p0, p1)) : t < tS[2] ? 1 - sm(seg(t, An[0] + .9, An[0] + 1.6)) : t < T.puerta - .55 ? sm(seg(t, tS[2] - .1, tS[2] + .5)) : 1 - sm(seg(t, T.puerta - .55, T.puerta));
  const c3 = proC3CienAV(t, S, T), conBoli = t >= T.celo, enMesa = c3.z < 795;
  /* ----- la Copia: quieta junto al canto; salta y coge el vaso; a tacs hasta la cabina (por delante de la mesa) ----- */
  const uV = seg(t, T.vaso - .5, T.vaso + .5), conVaso = t >= T.vaso, mitad = [300, 652], cab = [A.puerta, 842];
  const cP = t < tS[0] - .6 ? { x: Q.COPIA[0], z: Q.COPIA[1], anda: 0, fase: 0 } : t < tS[1] + .05 ? proPorTacsDN(t, tS.slice(0, 2), Q.COPIA, mitad) : proPorTacsDN(t, tS.slice(2), mitad, cab);
  const dentro = t >= tS[tS.length - 1] + .05, vasoY = uV < 1 ? lerp(top + 2, 14, sm(seg(uV, .5, 1))) : 14, cFlip = !dentro, [vx, vz] = Q.VASO, [ax, az] = PRO_DN.AGAVE;
  /* ----- las cámaras ----- */
  const C = {
    sala: (tt, P) => proMezclaCamAV(cEncXCB(240, 720, 1.18, -110, 40, 180, -260, -150), cEncXCB(250, 720, 1.34, -96, 50, 200, -100, -140), seg(tt, P.a, P.b)),
    copia: [Q.COPIA[0] - 40, Q.COPIA[1], 6.6, -34, 150, Q.COPIA[0] - 70, 230, -50],
    indic: (tt, P) => proMezclaCamAV(cEncXCB(A.puerta, A.z0, 7.5, -(A.alto + 34), -90, A.puerta - 20, 470, -(A.alto - 10)), cEncXCB(A.puerta, A.z0, 4.6, -(A.alto - 10), -20, A.puerta + 10, 360, -170), sm(seg(tt, T.ascensor - .5, T.ascensor + .6))),
    asc: (tt, P) => proMezclaCamAV(cEncXCB(A.puerta, A.z0, 3.6, -98, 40, A.puerta + 40, 380, -100), cEncXCB(A.puerta, A.z0, 4.4, -96, 40, A.puerta + 30, 430, -98), seg(tt, P.a, P.b)),
    copC: [Q.COPIA[0] + 10, Q.COPIA[1], 9.6, -28, 170, Q.COPIA[0] - 30, 348, -42],
    c3C: () => cEncXCB(c3.x + 6, c3.z, 9.2, -26 - c3.y, 150, c3.x + 40, c3.z - 300, -40 - c3.y),
    lejos: () => cEncXCB(clamp(c3.x + 70, -100, 330), 700, 3.0, -50, 110, clamp(c3.x + 60, -110, 320), 300, -80),
    dos: [(Q.C3_FRENTE[0] + Q.COPIA[0]) / 2, (Q.C3_FRENTE[1] + Q.COPIA[1]) / 2, 5.6, -34, 150, (Q.C3_FRENTE[0] + Q.COPIA[0]) / 2, 280, -56],
    dosM: [(Q.C3_MESA[0] + Q.COPIA[0]) / 2, (Q.C3_MESA[1] + Q.COPIA[1]) / 2, 4.6, -70, 150, (Q.C3_MESA[0] + Q.COPIA[0]) / 2, 260, -90],
    arranca: [(Q.C3_JUNTO[0] + Q.COPIA[0]) / 2, Q.COPIA[1], 7.6, -30, 160, (Q.C3_JUNTO[0] + Q.COPIA[0]) / 2 - 10, 330, -46],
    mesa: [Q.C3_MESA[0] - 10, Q.C3_MESA[1], 6.4, -100, 130, Q.C3_MESA[0] - 20, 360, -150],
    contra: [Q.COPIA[0] - 30, Q.COPIA[1], 5.4, -40, 150, Q.COPIA[0] - 90, 250, -24],
    coge: [Q.COPIA[0] - 50, Q.COPIA[1] + 30, 4.2, -60, 140, Q.COPIA[0] - 90, 320, -86],
    alta: [Q.C3_MESA[0] + 10, Q.C3_MESA[1], 6.4, -100, 120, Q.C3_MESA[0] + 50, 290, -120],
    bocina: [Q.BOCINA[0], Q.BOCINA[2], 9, -Q.BOCINA[1], -40, Q.BOCINA[0] + 20, 520, -Q.BOCINA[1] + 20],
    vaso: [vx, vz, 11, -86, 120, vx - 10, 410, -96],
    agave: [ax - 30, az, 9, -90, 110, ax - 60, 420, -100],
    vete: () => cEncXCB(clamp(cP.x + 40, -140, 420), 740, 2.6, -50, 110, clamp(cP.x + 60, -120, 400), 330, -80),
    ascF: [A.puerta, A.z0, 4.6, -60, 90, A.puerta + 30, 400, -72] };
  const g0 = T.garabato[0], tI1 = g0 + .5, P = proCorteAV(t, [[S.cien, 'sala', 1], [S.parte - .1, 'copia', 1.03], [S.dos - .12, 'indic', 1], [p0 + .3, 'asc', 1.03], [S.cuec - .1, 'copC', 1.03], [S.cuec3 - .12, 'c3C', 1.03],
    [An[0] - .15, 'lejos', 1.0], [An[An.length - 1] + .5, 'dos', 1.03], [S.regla - .1, 'c3C', 1.04], [proPalabraAV(S, 'regla', 'Vale') - .15, 'copC', 1.03], [S.firma - .05, 'arranca', 1.02], [T.subeMesa - .12, 'mesa', 1.02],
    [proPalabraAV(S, 'fases', 'Fase dos') - .2, 'copC', 1.03], [proPalabraAV(S, 'fases', 'Fase tres') - .3, 'alta', 1.04], [S.porque - .15, 'contra', 1.03], [S.triplicado - .1, 'bocina', 1.04],
    [S.anterior - .1, 'vaso', 1.05], [S.expulsada - .1, 'dosM', 1.02], [S.clavel - .1, 'vaso', 1.03], [T.vaso - .45, 'coge', 1.02], [T.vaso + 1.3, 'agave', 1.04], [tS[0] - 1.25, 'dosM', 1.02], [tS[0] - .1, 'vete', 1.0], [tS[tS.length - 1] - .25, 'ascF', 1.05]]);
  const cam = proCamAV(t, P, C); camSet({ ...cam, ty: (cam.ty ?? 0) + off }); fill('#000');
  const fC = { wide: win(t, T.ascensor, T.ascensor + 1.4) || win(t, T.celo, T.celo + 1) || win(t, T.sello, T.sello + 1) };
  const g1 = T.garabato[1] ?? T.garabato[0] + 1.6, o3 = { f: c3.f, flip: c3.flip, y: c3.y, firma: t >= T.garabato[0] - .15 && t < g1 + .1 ? clamp(lerp(.15, .85, seg(t, T.garabato[0], g1))) : conBoli, contra: c3.z > 795 ? ab * .9 : 0 };
  const items = put_ => {
    proAscensorDN(put_, t, ab);
    put_(A.z0 - 1.2, () => proIndicadorAV(t, S, T));
    /* la bocina de la planta, en la cara del núcleo */ put_(Q.BOCINA[2] - 1, () => { if (typeof bocinaMN === 'function') bocinaMN(t, Q.BOCINA[0], Q.BOCINA[1], Q.BOCINA[2], { suena: proVozAV(t) }); });
    /* la Copia 3 (en la mesa, se repinta encima de la luz: ver `color`) */ if (t >= p0 - .2 && !enMesa) proCopia3AV(put_, t, c3.x, c3.z, o3);
    /* la Copia (con el boli pegado hasta que se lo arrancan; con DUPLICADO desde el sello; el vaso desde que lo coge) */
    if (!(dentro && t > T.puerta)) { const op = { flip: cFlip, anda: cP.anda, fase: cP.fase, boli: !conBoli, duplicado: T.sello + .1, ...(fC.wide ? { f: { wide: true } } : {}),
        ...(uV > 0 && uV < 1 ? { endereza: uV, hasta: [vx + 6, top + 14, Q.COPIA[1]] } : {}), ...(t >= T.celo - .05 && t < T.celo + .3 ? { vibra: 1 } : {}) };
      proCopiaDN(put_, t, cP.x, cP.z, op);
      if (conVaso) put_(cP.z - 3, () => proVasoDN(cP.x - (cFlip ? 18 : -18), vasoY, cP.z - 3, {})); }
    /* el agave, en la mesa */ put_(az, () => { if (typeof agaveMQ === 'function') agaveMQ(ax, top, az, { t }); });
    /* la barra de la fotocopiadora que imprime DUPLICADO · EXPULSADA en la Copia */
    put_(Q.COPIA[1] - 4, () => { const u = seg(t, T.sello - .25, T.sello + .15); if (u <= 0 || u >= 1) return; const yy = lerp(64, -2, u), a = PJ(Q.COPIA[0] - 40, -yy, Q.COPIA[1] - 4), b = PJ(Q.COPIA[0] + 40, -yy, Q.COPIA[1] - 4), s = PS(Q.COPIA[1]);
      ctx.save(); ctx.globalCompositeOperation = 'lighter'; const g = ctx.createLinearGradient(0, a[1] - 14 * s, 0, a[1] + 14 * s); g.addColorStop(0, 'rgba(120,255,190,0)'); g.addColorStop(.5, 'rgba(210,255,230,.9)'); g.addColorStop(1, 'rgba(120,255,190,0)'); ctx.fillStyle = g; ctx.fillRect(a[0], a[1] - 14 * s, b[0] - a[0], 28 * s); ctx.restore(); });
    /* el ¡RIIIP! del celo */ put_(-300, () => { if (typeof onoDN === 'function') onoDN('¡RIIIP!', t, T.celo, Q.COPIA[0] - 10, 70, Q.COPIA[1] - 10, { col: '#e8e8f0', dur: .6 }); });
  };
  const color = put_ => { if (enMesa && t >= p0) proCopia3AV(put_, t, c3.x, c3.z, o3);
    put_(0, () => { if (typeof agaveMQ === 'function') agaveMQ(ax, top, az, { t, fino: P.n === 'vaso' || P.n === 'agave' ? true : undefined }); if (conVaso && !dentro) proVasoDN(cP.x - (cFlip ? 18 : -18), vasoY, cP.z - 3, {}); }); };
  const fx = () => { if (ab > .02) { const c = PJ(A.puerta, -110, A.z0), s = PS(A.z0); LGT(c[0], c[1], Math.min(420, 170 * s), '236,238,226', .55 * ab * Math.min(1, 2.4 / s)); }
    const pb = PJ(Q.BOCINA[0] + 12, -Q.BOCINA[1] - 6, Q.BOCINA[2] - 3), sb = PS(Q.BOCINA[2]); LGF(pb[0], pb[1], 8 * sb, '150,255,190', .4 + .5 * proVozAV(t)); };
  if (typeof cienMT === 'function') cienMT(t, { vaso: conVaso ? false : 'mesa', clavel: { nivel: .8, mustio: .3, lado: 1, petalos: 3, tallo: .8, t, fino: P.n === 'vaso' ? true : undefined }, caja: false, orden: true, lluvia: .9, items, color, fx });
  else fill('#3a3c44');
  postFx(t, typeof TONO_MT !== 'undefined' && TONO_MT.cien ? TONO_MT.cien : { tone: [222, 222, 232], vig: .66 });
  /* dónde están las cabezas (para el bocadillo de la Copia) */ POS.megafonia = H; { const hp = toPx(PJ(cP.x, -32, cP.z)); POS.copia = hp[1]; }
  if (off) return;
  /* el «Cuec» de la Copia 3, en tóner, sobre el plano */
  proCuecAV(t, T.cuec3, c3.x + 18, c3.y + 58, c3.z - 6, { seco: true });
  /* ----- los insertos ----- */
  { const a = pulsoTP(t, S.exp13 + .4, S.sinmojarE + .2, .3, .3); if (a > 0) proFichaC3AV(t, { a, sello: proPalabraAV(S, 'sinmojar', 'Sin mojar') + .1 }); }
  { const a = Math.max(pulsoTP(t, tI1, proPalabraAV(S, 'fases', 'Fase dos') - .2, .25, .2), pulsoTP(t, T.destruccion - .3, S.destruccionE + .15, .2, .3)); if (a > 0) proOrdenAV(t, S, T, { a }); } }
function proCienEscenaAV(t, S, T) { proCienAV(t, S, T);
  /* el latigazo llega: rayas verticales que se apagan */ { const a = t - S.cien; if (a >= 0 && a < .35) { ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = .5 * (1 - a / .35); ctx.fillStyle = 'rgb(20,22,30)'; for (let i = 0; i < 30; i++) ctx.fillRect(hsh(i, 3) * W, 0, 2 + hsh(i, 4) * 8, H); ctx.restore(); T0(); } }
  fadeTo('#000', seg(t, S.calle - .35, S.calle - .02)); }

/* =====================================================================
   LA CALLE · 6:05, lluvia: el camión de ARCHIVO GENERAL detrás de la Torre
   ===================================================================== */
function proCamionAV(t, x, z, o) { if (typeof camionDestruAV === 'function') return camionDestruAV(t, x, z, o); if (typeof camionDN === 'function') return camionDN(t, x, z, o); return null; }
/* LA CALLE QUE CORRE (el plano de las cajas: la cámara va con el camión): un fondo en pantalla que se desplaza con lo andado (d): las fachadas
   lejanas con alguna ventana encendida (paralaje), las farolas de la acera de enfrente que pasan como latigazos de luz, la lluvia */
function proMarchaFondoAV(t, d) { const k = H / 720; ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0);
  const g = ctx.createLinearGradient(0, 0, 0, H); g.addColorStop(0, 'rgb(28,32,44)'); g.addColorStop(.62, 'rgb(44,50,64)'); g.addColorStop(1, 'rgb(22,24,30)'); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
  const bw = 300 * k, sh = d * .55 * k, j0 = Math.floor(sh / bw) - 1;
  for (let j = j0; j < j0 + Math.ceil(W / bw) + 3; j++) { const x = j * bw - sh, top = H * (.02 + .12 * hsh(j, 3)); ctx.fillStyle = hsh(j, 4) < .5 ? 'rgb(36,40,52)' : 'rgb(42,46,58)'; ctx.fillRect(x, top, bw - 8 * k, H * .72 - top);
    for (let r = 0; r < 9; r++) for (let c = 0; c < 5; c++) { const lit = hsh(j * 31 + r * 7 + c, 9) > .88; ctx.fillStyle = lit ? 'rgba(226,206,150,.5)' : 'rgba(76,86,108,.3)'; ctx.fillRect(x + 18 * k + c * 54 * k, top + 20 * k + r * 50 * k, 30 * k, 32 * k); } }
  /* las farolas: pasan deprisa, con su halo */ const lp = 900 * k, ls = d * 2.4 * k, l0 = Math.floor(ls / lp) - 1;
  for (let j = l0; j < l0 + Math.ceil(W / lp) + 3; j++) { const x = j * lp - ls; ctx.fillStyle = 'rgba(20,22,28,.85)'; ctx.fillRect(x - 6 * k, H * .1, 12 * k, H * .62);
    const gg = ctx.createRadialGradient(x, H * .12, 0, x, H * .12, 120 * k); gg.addColorStop(0, 'rgba(255,226,170,.55)'); gg.addColorStop(1, 'rgba(255,226,170,0)'); ctx.fillStyle = gg; ctx.fillRect(x - 120 * k, H * .12 - 120 * k, 240 * k, 240 * k); }
  ctx.restore(); T0(); }
function proCalleAV(t, S, T) { const Q = PRO_AV.CALLE, ta = T.arranca, d = t < ta ? 0 : (t - ta < 1.6 ? 600 * (t - ta) * (t - ta) / 3.2 : 600 * .8 + 600 * (t - ta - 1.6)), v = t < ta ? 0 : Math.min(600, 600 * (t - ta) / 1.6), x = Q.X + d;
  /* las cámaras: la calle, de lejos (el camión al ralentí, la Torre detrás) · la cabina · arranca (se queda quieta: el camión se va) · las cajas (va con él) */
  const C = { calle: (tt, P) => proMezclaCamAV(cEncXCB(x + 20, Q.Z, 1.25, -170, 0, x - 60, 80, -150), cEncXCB(x + 40, Q.Z, 1.45, -170, 10, x - 20, 160, -150), seg(tt, P.a, P.b)),
    cabina: [x + 214, Q.Z - 110, 5.0, -212, 40, x + 196, 470, -205],
    arranca: (tt) => cEncXCB(Q.X + 200, Q.Z, 1.35, -150, 0, Q.X + 120, 80, -150),
    cajas: (tt, P) => { const A1 = cEncXCB(x - 170, Q.Z - 46, 7.4, -170, 60, x - 182, Q.Z - 46 - 340, -190), xs = x + lerp(-215, -40, seg(tt, T.etiquetas - .2, S.END)), B1 = cEncXCB(xs, Q.Z - 40, 8.4, -134, 60, xs - 12, Q.Z - 40 - 330, -160);
      return proMezclaCamAV(A1, B1, seg(tt, T.esquina + 1.0, T.etiquetas)); } };
  const P = proCorteAV(t, [[S.calle, 'calle', 1.03], [S.otravez - .2, 'cabina', 1.03], [S.arranca, 'arranca', 1.0], [S.cajas, 'cajas', 1.0]]);
  camSet(proCamAV(t, P, C)); fill('#05060a');
  const cajas = Q.CAJAS.map(([u, w, nivel, txt]) => [u, w, nivel, txt]);
  const R = { cab: null };
  const truck = put_ => { R.cab = proCamionAV(t, x, Q.Z, { put_, anda: v, recorrido: d, cajas, rosa: false, conductor: true, titular: true, portada: true, humo: true, items: (pp, tt, RR) => {
    /* la esquina plastificada que se mete entre las cajas, con el clavel */
    const u = seg(t, T.esquina - .5, T.esquina + 1.4); if (u <= 0 || !RR || !RR.en) return; const q = RR.en(-170, -46); pp(q[2] - 2, () => { const yy = q[1] + lerp(78, 6, sm(u)), xx = q[0] + lerp(-3, 2, sm(u));
      proEnDN(xx, yy, q[2] - 2, { a: 1 - sm(seg(u, .85, 1)) }, g => { const br = .5 + .5 * Math.sin(t * 3 + 1);
        /* la esquina de la cartulina plastificada (con el pato impreso que asoma) y su brillo */ g.fillStyle = 'rgba(232,236,242,.95)'; g.beginPath(); g.moveTo(-13, 0); g.lineTo(13, 0); g.lineTo(13, -24); g.lineTo(-6, -24); g.lineTo(-13, -17); g.closePath(); g.fill();
        g.strokeStyle = 'rgba(255,255,255,1)'; g.lineWidth = 1.1; g.stroke(); g.fillStyle = 'rgba(40,40,48,.75)'; g.fillRect(-4, -18, 9, 3); g.fillRect(-2, -15, 6, 5); g.fillStyle = `rgba(255,255,255,${.5 * br})`; g.beginPath(); g.moveTo(-10, -2); g.lineTo(-4, -2); g.lineTo(6, -22); g.lineTo(0, -22); g.closePath(); g.fill();
        /* el clavel en su vaso, que asoma por detrás */ g.fillStyle = 'rgba(190,220,240,.7)'; g.fillRect(9, -30, 7, 11); g.strokeStyle = 'rgb(50,110,60)'; g.lineWidth = 1.1; g.beginPath(); g.moveTo(12.5, -29); g.lineTo(13, -40); g.stroke(); g.fillStyle = 'rgb(206,30,48)'; g.beginPath(); g.arc(13, -43, 4.4, 0, TAU); g.fill(); g.fillStyle = 'rgb(238,74,90)'; g.beginPath(); g.arc(12, -44, 2, 0, TAU); g.fill(); }); }); } }); };
  if (P.n === 'cajas') { lightsBegin(); T0(); proMarchaFondoAV(t, d); truck(put); flush(); const pf = PJ(x - 330, -70, Q.Z - 100), s = PS(Q.Z); LGT(pf[0], pf[1], 140 * s, '255,40,30', .35); lightsComp(0); lightsComp(1); }
  else if (typeof drawRJ === 'function') drawRJ(t, { night: .86, power: .5, cars: false, walkers: false, wet: .9, rain: 1, bill2: 'no', items: put_ => {
      if (typeof rejLluviaCalleMT === 'function') { put_(1240, () => rejLluviaCalleMT(t, 1, 1240, 150, 11, .8)); put_(Q.Z - 140, () => { rejLluviaCalleMT(t, 1, Q.Z - 140, 110, 21, 1); if (typeof rejAnillosMT === 'function') rejAnillosMT(t, 1, 640, 1080, 34); }); put_(330, () => rejLluviaCalleMT(t, 1, 330, 34, 31, .7)); }
      truck(put_); }, fx: () => {
      /* los faros y las luces de posición */ const pf = PJ(x + 330, -80, Q.Z - 100), s = PS(Q.Z); LGT(pf[0], pf[1], 260 * s, '255,236,190', .5); const pr = PJ(x - 330, -70, Q.Z - 100); LGT(pr[0], pr[1], 120 * s, '255,40,30', .4);
      const pc = PJ(x + 250, -190, Q.Z), sc = PS(Q.Z); LGT(pc[0], pc[1], 90 * sc, '255,220,150', .25); } });
  else fill('#20242c');
  if (typeof lluviaTN === 'function') lluviaTN(t, 1.1, { viento: .22, a: .8 });
  postFx(t, typeof TONO_MT !== 'undefined' && TONO_MT.parada ? TONO_MT.parada : { tone: [214, 220, 244], vig: .55 });
  if (typeof rejGrisMT === 'function') rejGrisMT(.55);
  /* las cabezas de los que hablan (la cabina, arriba a la derecha): el bocadillo abajo */ POS.portada = H * .3; POS.titular = H * .3; POS.megafonia = H;
  fadeTo('#000', 1 - seg(t, S.calle, S.calle + .7)); fadeTo('#000', seg(t, S.END - 1.6, S.END - .05)); }

function sceneProAV(t) { T_TP = t; if (typeof SOL !== 'undefined') SOL.on = 0; const S = AVPRO, T = proTiemposAV();
  if (t < S.torre) return proNegroAV(t, S, T);
  if (t < S.cajones) return proTorreAV(t, S, T);
  if (t < T.latigo) return proArchivoAV(t, S, T);
  if (t < S.cien) return proLatigoAV(t, S, T);
  if (t < S.calle) return proCienEscenaAV(t, S, T);
  return proCalleAV(t, S, T); }

/* =====================================================================
   LOS TÍTULOS · ALTA VOZ, nacido de la onda de una bocina
   Negro. A la izquierda, la bocina de la voz con su piloto verde. Sale la onda: un trazo de puntos de LED fríos que tiembla sin orden (caos).
   Con `ordena` la onda se calma y se hace limpia; con cada nota de `letras` (A L T A V O Z) los puntos de esa letra se sueltan de la onda y
   vuelan a su sitio en la matriz, donde se encienden. En `titulo` (el golpe) el letrero entero destella, una última onda lo cruza y aparece la
   rejilla de LED apagados del panel. «una película de Ramiro Lagos», en pequeño y en cálido (lo único cálido: Almagre). Con `gota`, la gota
   de la serie cae y abre aros en el agua negra de abajo, como si la onda se hiciera agua. Funde a negro en `fin`.
   Los instantes, de SON_AV.AVTTL (C) o las mismas cuentas.
   ===================================================================== */
const TIT_AV = { TXT: 'ALTA VOZ', GLIFOS: { A: ['.###.', '#...#', '#...#', '#####', '#...#', '#...#', '#...#'], L: ['#....', '#....', '#....', '#....', '#....', '#....', '#####'],
  T: ['#####', '..#..', '..#..', '..#..', '..#..', '..#..', '..#..'], V: ['#...#', '#...#', '#...#', '#...#', '#...#', '.#.#.', '..#..'], O: ['.###.', '#...#', '#...#', '#...#', '#...#', '#...#', '.###.'],
  Z: ['#####', '....#', '...#.', '..#..', '.#...', '#....', '#####'] }, LED: [214, 255, 232] };
let TIT_PUNTOS_AV = null;
/* los puntos del letrero: { c, r (columna y fila en la matriz), letra (0…6) }; la matriz mide COLS × 7 */
function titPuntosAV() { if (TIT_PUNTOS_AV) return TIT_PUNTOS_AV; const L = []; let col = 0, k = 0;
  for (const ch of TIT_AV.TXT) { if (ch === ' ') { col += 3; continue; } const G = TIT_AV.GLIFOS[ch]; G.forEach((row, r) => [...row].forEach((c, cc) => { if (c === '#') L.push({ c: col + cc, r, letra: k }); })); col += 6; k++; }
  const cols = col - 1; L.sort((a, b) => a.c - b.c || a.r - b.r); L.forEach((p, i) => { p.i = i; p.u = i / (L.length - 1); }); return TIT_PUNTOS_AV = { L, cols }; }
function titTiemposAV() { const S = AVTTL, r2 = proR2AV, G = (k, d) => proSonAV('AVTTL', k, d), letras = proListaAV(G('letras', Array.from({ length: 7 }, (_, k) => r2(S.A + 3.6 + k * .3))));
  const T = { onda: G('onda', r2(S.A + .1)), caos: proListaAV(G('caos', [r2(S.A + .1), r2(S.A + 2.6)])), ordena: G('ordena', r2(S.A + 2.6)), letras, titulo: G('titulo', r2(letras[6] + .45)), firma: G('firma', r2(letras[6] + 1.7)), gota: G('gota', r2(S.END - 1.9)), fin: G('fin', r2(S.END - .25)) };
  IMG_AV.AVTTL = T; return T; }
function sceneTitulosAV(t) { T_TP = t; if (typeof SOL !== 'undefined') SOL.on = 0; const S = AVTTL, T = titTiemposAV(), P = titPuntosAV(), k = H / 720;
  camSet({ x: 0, y: -150, z: 0, zoom: 1, tx: 0, ty: 0 }); fill('#000');
  /* la matriz: centrada un poco por encima del medio */ const pitch = Math.min(W * .84 / P.cols, H * .3 / 7), mx = W / 2 - (P.cols - 1) * pitch / 2, my = H * .4 - 3 * pitch, rd = pitch * .36;
  /* la bocina, a la izquierda, con su piloto; suena mientras hay onda */ const bx = W * .07, by = H * .4, suena = t >= T.onda && t < T.titulo + .6 ? 1 : 0, golpe = Math.exp(-Math.max(0, t - T.titulo) * 5) * (t >= T.titulo ? 1 : 0);
  const ab = clamp((t - S.A) / .5) * (1 - sm(seg(t, T.letras[0] - .5, T.letras[1])));
  ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0);
  if (ab > .01) { ctx.globalAlpha = ab; ctx.translate(bx - 40 * k * (1 - ab), by); const vib = suena ? Math.sin(t * 70) * 1.2 * k : 0; ctx.translate(vib, 0);
    ctx.fillStyle = 'rgb(58,62,68)'; ctx.beginPath(); ctx.moveTo(-30 * k, -12 * k); ctx.lineTo(10 * k, -12 * k); ctx.lineTo(48 * k, -46 * k); ctx.lineTo(48 * k, 46 * k); ctx.lineTo(10 * k, 12 * k); ctx.lineTo(-30 * k, 12 * k); ctx.closePath(); ctx.fill();
    ctx.fillStyle = 'rgb(90,96,104)'; ctx.fillRect(-30 * k, -12 * k, 40 * k, 4 * k); ctx.fillStyle = 'rgb(20,22,26)'; ctx.beginPath(); ctx.ellipse(48 * k, 0, 8 * k, 46 * k, 0, 0, TAU); ctx.fill();
    ctx.strokeStyle = 'rgb(70,74,80)'; ctx.lineWidth = 1.2 * k; for (let i = 1; i < 5; i++) { ctx.beginPath(); ctx.ellipse(48 * k, 0, 6.5 * k, i * 10 * k, 0, 0, TAU); ctx.stroke(); }
    const lp = .5 + .5 * (suena ? Math.abs(Math.sin(t * 13)) : .3); ctx.fillStyle = `rgba(170,255,200,${lp})`; ctx.beginPath(); ctx.arc(-20 * k, -20 * k, 3 * k, 0, TAU); ctx.fill(); const g = ctx.createRadialGradient(-20 * k, -20 * k, 0, -20 * k, -20 * k, 24 * k); g.addColorStop(0, `rgba(120,255,170,${.4 * lp})`); g.addColorStop(1, 'rgba(120,255,170,0)'); ctx.fillStyle = g; ctx.fillRect(-44 * k, -44 * k, 48 * k, 48 * k);
    ctx.setTransform(1, 0, 0, 1, 0, 0); }
  ctx.globalAlpha = 1;
  /* la onda: en caos (ruido) hasta `ordena`; después, una onda limpia que se va apagando; x de la boca de la bocina al borde derecho */
  const x0 = bx + 56 * k, x1 = W * .97, caos = 1 - sm(seg(t, T.ordena - .3, T.ordena + .9)), amp = (H * .16) * (.4 + .6 * caos) * (1 - seg(t, T.letras[6], T.titulo)) * clamp((t - T.onda) / .6), fase = t * 7;
  const onda = u => { const x = lerp(x0, x1, u), env = Math.sin(clamp(u) * PI) ** .5; let y = Math.sin(u * 26 - fase) * (1 - caos) + (N2(u * 18, t * 6) * 1.6 + N2(u * 60, t * 13) * .8) * caos; return [x, by + y * amp * env]; };
  /* el rastro de la onda (una línea tenue) */ if (amp > 1 && t < T.titulo) { ctx.strokeStyle = `rgba(160,255,200,${.16 + .1 * caos})`; ctx.lineWidth = 1.4 * k; ctx.beginPath(); for (let i = 0; i <= 160; i++) { const [x, y] = onda(i / 160); i ? ctx.lineTo(x, y) : ctx.moveTo(x, y); } ctx.stroke(); }
  /* la rejilla del panel (los LED apagados), desde el golpe */ const rej = sm(seg(t, T.titulo, T.titulo + .5)) * (1 - seg(t, T.fin - .9, T.fin));
  if (rej > .01) { ctx.fillStyle = `rgba(60,80,70,${.28 * rej})`; for (let c = -2; c <= P.cols + 1; c++) for (let r = -1; r <= 7; r++) { ctx.beginPath(); ctx.arc(mx + c * pitch, my + r * pitch, rd * .7, 0, TAU); ctx.fill(); } }
  /* los puntos: cada uno en la onda (con su u) hasta que su letra lo llama; vuela .45 s a su sitio y se enciende */
  const L = TIT_AV.LED, fin = 1 - seg(t, T.fin - .9, T.fin), dest = sm(seg(t, T.gota, T.gota + .12)) * Math.exp(-Math.max(0, t - T.gota - .1) * 4);
  ctx.globalCompositeOperation = 'lighter';
  for (const p of P.L) { const tl = T.letras[p.letra] ?? T.titulo, tv = tl - .45 + p.u * .0 + (p.r / 7) * .08, v = sm(seg(t, tv, tl)), [wx, wy] = onda(p.u * .92 + .04), tx = mx + p.c * pitch, ty = my + p.r * pitch;
    if (t < T.onda) continue; const x = lerp(wx, tx, v), y = lerp(wy, ty, v) - Math.sin(v * PI) * pitch * 1.2, on = v >= 1 ? 1 : .55 + .45 * v, br = (v >= 1 ? 1 + 1.4 * golpe + .6 * Math.exp(-(t - tl) * 6) : .7) * fin * (1 - .6 * dest);
    const barrido = t > T.titulo ? Math.exp(-(((p.c / P.cols) - seg(t, T.titulo + .3, T.titulo + 1.3)) ** 2) * 160) * .7 : 0, a = clamp(on * br + barrido);
    if (a <= .01) continue; const r = (v >= 1 ? rd : rd * .55) * (1 + .25 * golpe);
    const g = ctx.createRadialGradient(x, y, 0, x, y, r * 3.2); g.addColorStop(0, `rgba(${L[0]},${L[1]},${L[2]},${.35 * a})`); g.addColorStop(1, `rgba(${L[0]},${L[1]},${L[2]},0)`); ctx.fillStyle = g; ctx.fillRect(x - r * 3.2, y - r * 3.2, r * 6.4, r * 6.4);
    ctx.fillStyle = `rgba(${L[0]},${L[1]},${L[2]},${Math.min(1, a)})`; ctx.beginPath(); ctx.arc(x, y, r, 0, TAU); ctx.fill(); }
  /* el golpe: una onda que sale de la bocina y barre el letrero */ if (golpe > .02) { const xr = lerp(bx, W * 1.1, 1 - golpe); ctx.strokeStyle = `rgba(200,255,224,${.6 * golpe})`; ctx.lineWidth = 3 * k; ctx.beginPath(); ctx.ellipse(bx, by, Math.max(1, xr - bx), H * .5, 0, -PI / 2, PI / 2); ctx.stroke(); }
  ctx.globalCompositeOperation = 'source-over';
  /* la firma, en cálido */ { const a = sm(seg(t, T.firma, T.firma + .7)) * fin; if (a > .01) { ctx.globalAlpha = a; ctx.fillStyle = 'rgb(255,226,170)'; ctx.font = `italic ${Math.round(32 * k)}px "Playfair Display", serif`; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    ctx.fillText('una película de Ramiro Lagos', W / 2, my + 7 * pitch + 46 * k); ctx.globalAlpha = 1; } }
  /* la gota: cae y abre aros en el agua negra de abajo */ { const yAgua = H * .86, tg = T.gota, a = t - (tg - .55); if (a > 0 && t < T.fin) { const u = clamp(a / .55), y = lerp(-20 * k, yAgua, u * u), gx = W / 2;
    if (u < 1) { ctx.fillStyle = 'rgba(200,230,255,.95)'; ctx.beginPath(); ctx.moveTo(gx, y - 12 * k); ctx.quadraticCurveTo(gx + 6 * k, y + 2 * k, gx, y + 5 * k); ctx.quadraticCurveTo(gx - 6 * k, y + 2 * k, gx, y - 12 * k); ctx.fill(); }
    else { const b = t - tg; for (let i = 0; i < 4; i++) { const bb = b - i * .22; if (bb < 0) continue; const R = bb * 260 * k, al = clamp(1 - bb / 1.4) * fin; ctx.strokeStyle = `rgba(190,220,255,${.55 * al})`; ctx.lineWidth = 1.6 * k; ctx.beginPath(); ctx.ellipse(gx, yAgua, R, R * .16, 0, 0, TAU); ctx.stroke(); }
      if (b < .4) { ctx.fillStyle = `rgba(210,236,255,${.8 * (1 - b / .4)})`; for (let i = 0; i < 7; i++) { const an = -PI * (.1 + .8 * hsh(i, 5)), v = 90 * k * (.5 + hsh(i, 6)); ctx.fillRect(gx + Math.cos(an) * v * b, yAgua + Math.sin(an) * v * b + 300 * k * b * b, 2.4 * k, 2.4 * k); } } } } }
  ctx.restore(); T0();
  POS.megafonia = H;
  fadeTo('#000', 1 - seg(t, S.A, S.A + .3)); fadeTo('#000', seg(t, T.fin, S.END)); }

/* =====================================================================
   LA MAÑANA DE ALMAGRE · 7:30 · lo que hay que perder (Tequila narra)
   Catorce viñetas, una por motivo (SON_AV.AVMAN.motivos), cada una un plano pensado con su gente moviéndose y la luz baja y dorada de las siete
   y media (el sol entra de lado, con su haz y sus sombras largas):
     persiana · el Bar Tequila: Tequila, en la acera, sube la persiana con el gancho (polvo al sol); se vuelve a la plaza y narra.
     cocina · Brasa y Bruma: Rosa amasa en su mesa; Piloto, en la ventanita del horno, crepita al darle los buenos días; Teo entra corriendo
       («¡Llego! ¡Llego!»), se para en seco delante de Rosa.
     molienda · Molienda: Valeria, de pie en el mostrador junto a la Vaporetta; Fermín y Lina en la mesa de la ventana: el cuarto café.
     plaza · la fuente al sol: Severino de pie en el pretil da fe del sol y del pan (su sello hace tictac) y, cansado, se sienta.
     baron · el Barón en su poste (SECADOR PÚBLICO · GRATIS): un patito mojado se para delante, gotea; el piloto del sensor parpadea… nada.
     conde · el Conde junto a su caño: le sirve con gas a un vaso del pretil (¡psst!).
     beige · Beige ordena los helados de su carrito: Avellana, Chocolate, Fresa (un sello por sabor).
     hortensia · Hortensia, con un arbolito en su maceta, delante del hueco quemado del árbol de la plaza: lo deja en el suelo. «...En marzo.»
     pipa · la puerta del Ayuntamiento: Pipa baja corriendo la escalinata con la mochila; Clemencia en la puerta.
     ribera · Tito, en la orilla, con los brazos arriba: «¡Buenos días, río!»
     lola · Radio Medialuna, en la plaza: Lola enciende el micro, AL AIRE.
     hotel · calla · el Hotel Medialuna: Paz teje detrás del mostrador; Artabán, en el timbre, con su bufanda. Ella le habla; él no contesta: mira.
     muelle · el paseo de la Bruma con la bruma de la mañana: el Capitán Niebla, oxidado y quieto, mira el pueblo; las gaviotas. «Cada uno con
       su voz.» · «Algunos, con dos.» (Lola, en antena) · «Algunos, con ninguna.» (Niebla, de cerca). Funde.
   Los instantes, de SON_AV.AVMAN (C) o las mismas cuentas. Ayudas: «man».
   ===================================================================== */
function manTiemposAV() { const M = AVMAN, r2 = proR2AV, G = (k, d) => proSonAV('AVMAN', k, d), L = (k, d) => proListaAV(G(k, d)), mas = (t0, l) => l.map(d => r2(t0 + d)), cada = (t0, n, q) => Array.from({ length: n }, (_, k) => r2(t0 + k * q));
  const T = { persiana: L('persiana', [r2(M.persiana + .25), r2(M.persiana + 2.1)]), puerta: G('puerta', r2(M.llego - .55)), pasosTeo: L('pasosTeo', cada(r2(M.llego - .45), 6, .11)), tazas: L('tazas', mas(M.molienda, [.6, 2.6, 7.4])),
    doyfe: L('doyfe', [M.sol, M.pan, M.cansado]), patito: G('patito', r2(M.baron + 1.3)), gotas: L('gotas', mas(M.baron, [1.7, 2.4, 3.3, 4.6])), sensor: G('sensor', r2(M.baron + 2.6)), sifon: G('sifon', r2(M.congasE + .1)),
    sellos: L('sellos', [proPalabraAV(M, 'sabores', 'Avellana'), proPalabraAV(M, 'sabores', 'Chocolate'), proPalabraAV(M, 'sabores', 'Fresa')]), maceta: G('maceta', r2(M.hortensia + .8)), radio: G('radio', r2(M.lola + .2)),
    agujas: L('agujas', [M.hotel, M.calla]), calla: L('calla', [M.calla, M.muelle]), gaviotas: L('gaviotas', mas(M.muelle, [.6, 4.2, 9.1, 12.0])), oxido: L('oxido', mas(M.muelle, [1.8, 6.5])) };
  IMG_AV.AVMAN = T; return T; }
/* un vecino (vecTP), sin marcar POS (la cabeza la pongo yo: manCabezaAV) */
function manVecAV(put_, t, id, f, x, z, o = {}) { if (typeof vecTP === 'function' && ELENCO[id]) vecTP(put_, t, id, f || {}, x, z, { noMark: true, ...o }); }
/* la y en pantalla (px) de la cabeza de un personaje: para el bocadillo */
function manCabezaAV(id, x, y, z, k = 1) { const h = (typeof ALTO !== 'undefined' && ALTO[id]) || 70; return toPx(PJ(x, -((y || 0) + h * .86 * k), z))[1]; }
/* la luz de las siete y media: un haz dorado que entra de lado (en pantalla), con motas; a: cuánto; x0: dónde nace (0…1 del ancho) */
function manHazAV(t, a = 1, x0 = .1, ang = .5) { if (a <= .01) return; ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalCompositeOperation = 'lighter';
  const w = W * .32, cx = W * x0, g = ctx.createLinearGradient(cx, 0, cx + w, 0); g.addColorStop(0, 'rgba(255,214,150,0)'); g.addColorStop(.5, `rgba(255,214,150,${.12 * a})`); g.addColorStop(1, 'rgba(255,214,150,0)');
  ctx.translate(cx, 0); ctx.transform(1, 0, Math.tan(ang), 1, 0, 0); ctx.translate(-cx, 0); ctx.fillStyle = g; ctx.fillRect(cx - w * .2, 0, w * 1.4, H);
  ctx.fillStyle = `rgba(255,236,200,${.5 * a})`; for (let i = 0; i < 26; i++) { const u = (hsh(i, 2) + t * (.01 + .02 * hsh(i, 3))) % 1, v = (hsh(i, 4) + t * .03 * (hsh(i, 5) - .5) + 1) % 1; ctx.fillRect(cx + u * w, v * H, 1.6 * H / 720, 1.6 * H / 720); }
  ctx.restore(); T0(); }
const MAN_TONO_AV = { tone: [255, 240, 214], vig: .42 };
/* la plaza (la de D2, plaPlazaAV, con el reloj a la hora; o plazaMQ) */
function manPlazaAV(t, o) { if (typeof plaPlazaAV === 'function') return plaPlazaAV(t, { reloj: 7.5 + (t - AVMAN.A) / 3600, hora: 10, ...o }); if (typeof plazaMQ === 'function') return plazaMQ(t, { hora: 10, ...o }); fill('#9ab0c8'); if (typeof drawPlaza === 'function') drawPlaza(t, { ren: 1, hour: 7.5, items: o.items, fx: o.fx }); return null; }
const MAN_AV = { TEQ: [2296, 2150], POSTE: [470, 610], SEV: [-130, 780, 50], CONDE: [262, 760], VASO: [214, 50, 776], CARRITO: [-1140, 830], BEIGE: [-1160, 760], HORT: [820, 980], HUECO: [600, 1000],
  AYTO: { puerta: [0, 1760], escal: [[0, 1700, 28], [0, 1660, 0]], pipa0: [10, 1740, 30], pipa1: [96, 1590], clem: [-40, 1752, 30] }, TITO: [-320, 1170], NIEBLA: [1520, 720], VAL: [150, 700, 105], FER: [-250, 470], LINA: [-130, 470] };
/* EL HUECO DEL ÁRBOL QUEMADO: el alcorque vacío, la tierra oscura con ceniza, el tocón carbonizado y una cinta de obra (x, z) */
function manHuecoAV(t, x, z) { if (z - CAM.z < 20) return; const r = 55, P = poly3([[x - r, -.3, z - r * .7], [x + r, -.3, z - r * .7], [x + r, -.3, z + r * .7], [x - r, -.3, z + r * .7]]);
  if (P) { ctx.fillStyle = 'rgb(150,140,124)'; ctx.fill(P); } const P2 = poly3([[x - r + 8, -.4, z - r * .7 + 6], [x + r - 8, -.4, z - r * .7 + 6], [x + r - 8, -.4, z + r * .7 - 6], [x - r + 8, -.4, z + r * .7 - 6]]); if (P2) { ctx.fillStyle = 'rgb(52,40,32)'; ctx.fill(P2); }
  const s = PS(z), p = PJ(x, 0, z); ctx.fillStyle = 'rgba(150,150,150,.4)'; for (let i = 0; i < 18; i++) ctx.fillRect(p[0] + (hsh(i, 1) - .5) * 80 * s, p[1] + (hsh(i, 2) - .5) * 20 * s, 3 * s, 1.5 * s);
  /* el tocón */ ctx.fillStyle = 'rgb(26,20,18)'; ctx.beginPath(); ctx.moveTo(p[0] - 14 * s, p[1]); ctx.lineTo(p[0] - 11 * s, p[1] - 26 * s); ctx.lineTo(p[0] - 4 * s, p[1] - 32 * s); ctx.lineTo(p[0] + 3 * s, p[1] - 22 * s); ctx.lineTo(p[0] + 9 * s, p[1] - 30 * s); ctx.lineTo(p[0] + 14 * s, p[1]); ctx.closePath(); ctx.fill();
  ctx.fillStyle = 'rgba(255,120,60,.25)'; ctx.fillRect(p[0] - 6 * s, p[1] - 20 * s, 3 * s, 2 * s); ctx.fillStyle = 'rgba(90,80,70,.6)'; ctx.fillRect(p[0] - 10 * s, p[1] - 12 * s, 18 * s, 2 * s); }
/* UN GANCHO DE PERSIANA: del ala de Tequila (a) a la barra de la persiana (b), en el mundo ([x, y, z], y = altura) */
function manGanchoAV(a, b) { const p = PJ(a[0], -a[1], a[2]), q = PJ(b[0], -b[1], b[2]), s = PS(a[2]); ctx.strokeStyle = 'rgb(70,62,50)'; ctx.lineWidth = Math.max(1 / U, 1.6 * s); ctx.beginPath(); ctx.moveTo(p[0], p[1]); ctx.lineTo(q[0], q[1]); ctx.stroke();
  ctx.strokeStyle = 'rgb(150,140,120)'; ctx.lineWidth = Math.max(1 / U, 1 * s); ctx.beginPath(); ctx.arc(q[0] - 3 * s, q[1], 3 * s, -PI * .2, PI * .9); ctx.stroke(); }
/* las viñetas ----------------------------------------------------------------------------------------------------------------------------- */
/* la persiana del bar sin el cartel de SE TRASPASA (desde «Panorama» el bar está abierto): una copia de BARX_MQ.persiana con las lamas de abajo
   pegadas encima del cartel (las lamas van cada 6,5: se copian doce más abajo) */
let MAN_PERS_AV = null;
function manPersianaLienzoAV() { if (MAN_PERS_AV) return MAN_PERS_AV; if (typeof BARX_MQ === 'undefined' || !BARX_MQ.persiana) return null; const P = BARX_MQ.persiana, D = P.c.width / P.w, c = mk(P.c.width, P.c.height), g = c.getContext('2d');
  g.drawImage(P.c, 0, 0); g.drawImage(P.c, 20 * D, 160 * D, 130 * D, 72 * D, 20 * D, 82 * D, 130 * D, 72 * D); return MAN_PERS_AV = { ...P, c }; }
function manPersianaAV(t, S, T) { const [tx, tz] = MAN_AV.TEQ, p0 = T.persiana[0], p1 = T.persiana[1] ?? p0 + 1.9, up = sm(seg(t, p0, p1)), Fz = 2254, hb = 18 + 244 * up, vuelve = t >= S.nadie - .6;
  const C = { fachada: (tt, P) => proMezclaCamAV(cEncXCB(2330, 2234, 2.2, -150, 30, 2330, 1560, -140), cEncXCB(2320, 2234, 2.5, -140, 40, 2320, 1640, -130), seg(tt, P.a, P.b)),
    teq: (tt, P) => proMezclaCamAV(cuTP('tequila', tx + 20, tz, .9, { d: 300, sy: 40 }), cuTP('tequila', tx + 14, tz, 1.0, { d: 300, sy: 50 }), seg(tt, P.a, P.b)) };
  const P = proCorteAV(t, [[S.A, 'fachada', 1], [S.nadie - .5, 'teq', 1]]); camSet(proCamAV(t, P, C)); fill('#9cb4cc');
  const P0 = typeof BARX_MQ !== 'undefined' ? BARX_MQ.persiana : null, Pn = manPersianaLienzoAV(); if (Pn) BARX_MQ.persiana = Pn;
  try { manPlazaAV(t, { local: { estado: 'neon', persiana: [p0, p1], neon: 0 }, items: put_ => {
    const ff = { happy: vuelve }; if (typeof tequilaMQ === 'function') tequilaMQ(put_, t, ff, tx, tz, { flip: vuelve, delantal: true }); else manVecAV(put_, t, 'tequila', ff, tx, tz, { flip: vuelve });
    if (!vuelve) put_(tz - 2, () => manGanchoAV([tx + 12, 22, tz - 2], [2330 + (t - p0) * 0, hb, Fz - 6])); },
    fx: () => { const p = PJ(2100, -300, 2000), s = PS(2000); LGT(p[0], p[1], 900 * s, '255,214,160', .25); } }); } finally { if (P0) BARX_MQ.persiana = P0; }
  manHazAV(t, .8, .05, .5); postFx(t, MAN_TONO_AV); POS.tequila = manCabezaAV('tequila', tx, 0, tz); }
function manCocinaAV(t, S, T) { const [px, py, pz] = [260, 40, 690], R0 = [600, 676], TE = [[T.puerta - .1, 640, 860], [T.pasosTeo[T.pasosTeo.length - 1] + .05, 430, 660]], tr = proRutaAV(t, TE), dentro = t >= T.puerta - .1;
  const crep = proHablaAV('octavo', t) ? 1 : 0;
  const C = { ancha: (tt, P) => proMezclaCamAV(cEnc(420, 684, 3.3, -44, 110, 566, -62), cEnc(424, 684, 3.6, -44, 110, 566, -60), seg(tt, P.a, P.b)),
    piloto: [px, pz, 8.5, -py - 4, 30, px - 6, 566, -py - 10], rosa: () => cEnc(R0[0] - 30, R0[1], 6.2, -60, 40, 566, -70), teo: () => cEnc(500, 668, 3.4, -50, 120, 566, -64) };
  const P = proCorteAV(t, [[S.cocina, 'ancha', 1], [S.buenosRosa - .15, 'piloto', 1.04], [T.puerta - .3, 'teo', 1], [S.tarde - .1, 'rosa', 1.03]]); camSet(proCamAV(t, P, C)); fill('#e8e0d4');
  const items = put_ => { const amasa = !(t >= S.tarde - .2 && t < S.tardeE); manVecAV(put_, t, 'rosa', { happy: t < S.buenosPilE + .3, ...(amasa ? { chop: Math.floor(t * 2.2) % 2 === 0 } : {}) }, R0[0], R0[1], { flip: t < S.llego || t > S.tarde - .2 ? true : false });
    if (dentro) manVecAV(put_, t, 'teo', { wide: true, ...(tr.mueve ? andarTP(t, .12) : {}) }, tr.x, tr.z, { flip: true, y: tr.mueve ? Math.abs(Math.sin(t * 24)) * 3 : 0 }); };
  if (typeof cocinaCV === 'function') cocinaCV(t, { items, piloto: { happy: true, k: 1.25 + .15 * crep }, fx: () => { const p = PJ(px, -py - 6, pz - 2), s = PS(pz); LGT(p[0], p[1], 120 * s, '255,170,90', .35 + .25 * crep); LGF(p[0], p[1], 26 * s, '255,200,120', .45 + .3 * crep); }, calor: .25 + .2 * crep, door: tt => 1.6 * sm(seg(tt, T.puerta - .15, T.puerta + .15)) * (1 - sm(seg(tt, T.puerta + .9, T.puerta + 1.4))) });
  else if (typeof drawCocina === 'function') drawCocina(t, { items });
  manHazAV(t, .55, .65, -.45); postFx(t, { tone: [255, 236, 210], vig: .4 }); POS.rosa = manCabezaAV('rosa', R0[0], 0, R0[1]); POS.teo = manCabezaAV('teo', tr.x, 0, tr.z); POS.octavo = toPx(PJ(px, -py - 18, pz))[1]; }
function manMoliendaAV(t, S, T) { if (typeof terrazaCV !== 'function' || typeof CVV === 'undefined' || !CVV.TERRAZA) return manMoliendaDentroAV(t, S, T);
  /* LA TERRAZA DE MOLIENDA, en la plaza: el velador con su sombrilla; Fermín y Lina sentados; Valeria llega con la bandeja y se queda de pie */
  const Tz = CVV.TERRAZA, [mx, mz] = Tz.mesa, Si = Tz.sillas, fx = Si[1][0], fz = Si[1][1], lx = Si[2][0], lz = Si[2][1], vr = proRutaAV(t, [[S.molienda + .3, mx + 320, mz + 40], [S.despacio - .3, mx + 120, mz + 20]]), vx = vr.x, vz = vr.z;
  const C = { ancha: (tt, P) => proMezclaCamAV(cEncXCB(mx + 40, mz + 40, 2.6, -60, 90, mx + 60, mz - 400, -100), cEncXCB(mx + 40, mz + 40, 2.9, -60, 90, mx + 50, mz - 380, -98), seg(tt, P.a, P.b)),
    valeria: () => cuTP('valeria', vx, vz, .9, { d: 320, sy: 40 }), mesa: () => cEncXCB((fx + lx) / 2, mz, 4.6, -55, 110, (fx + lx) / 2 - 10, mz - 300, -70) };
  const P = proCorteAV(t, [[S.molienda, 'ancha', 1], [S.despacio - .1, 'valeria', 1.03], [S.tomar - .12, 'mesa', 1.03]]); camSet(proCamAV(t, P, C)); fill('#9cb4cc');
  manPlazaAV(t, { items: put_ => { terrazaCV(put_, t, { tazas: t >= T.tazas[T.tazas.length - 1] ? 4 : 3 });
    manVecAV(put_, t, 'valeria', { happy: true, ...(vr.mueve ? andarTP(t, .14) : {}) }, vx, vz, { flip: true, y: vr.mueve ? Math.abs(Math.sin(t * 18)) * 2 : 0 });
    manVecAV(put_, t, 'fermin', { blush: t >= S.cuarto - .1, happy: t >= S.cuarto }, fx, fz + 4, { flip: false, y: 34, zs: fz - 2 }); manVecAV(put_, t, 'linaI', { happy: t >= S.azucar }, lx, lz + 4, { flip: true, y: 34, zs: lz - 2 }); } });
  manHazAV(t, .8, .05, .5); postFx(t, MAN_TONO_AV); POS.valeria = manCabezaAV('valeria', vx, 0, vz); POS.fermin = manCabezaAV('fermin', fx, 34, fz); POS.linaI = manCabezaAV('linaI', lx, 34, lz); }
function manMoliendaDentroAV(t, S, T) { const [vx, vz, vy] = MAN_AV.VAL, [fx, fz] = MAN_AV.FER, [lx, lz] = MAN_AV.LINA;
  const C = { ancha: (tt, P) => proMezclaCamAV(cEncXCB(0, 600, 1.3, -110, 50, -20, 40, -130), cEncXCB(-20, 600, 1.45, -104, 50, -30, 120, -126), seg(tt, P.a, P.b)),
    valeria: () => cuTP('valeria', vx, vz, .95, { y: vy, d: 300, sy: 40 }), mesa: () => cEncXCB((fx + lx) / 2, fz, 4.6, -42, 110, (fx + lx) / 2 - 10, fz - 280, -60) };
  const P = proCorteAV(t, [[S.molienda, 'ancha', 1], [S.despacio - .1, 'valeria', 1.03], [S.tomar - .12, 'mesa', 1.03]]); camSet(proCamAV(t, P, C)); fill('#3a2a22');
  const items = put_ => { manVecAV(put_, t, 'valeria', { happy: true }, vx, vz, { y: vy, flip: true });
    manVecAV(put_, t, 'fermin', { blush: t >= S.cuarto - .1, happy: t >= S.cuarto }, fx, fz, { flip: false }); manVecAV(put_, t, 'linaI', { happy: t >= S.azucar }, lx, lz, { flip: true });
    /* las tazas en la mesa: la cuarta llega */ put_(fz - 30, () => { for (let i = 0; i < 4; i++) { if (i === 3 && t < T.tazas[T.tazas.length - 1]) continue; const p = PJ(fx + 30 + i * 18, -62, fz - 30), s = PS(fz); ctx.fillStyle = 'rgb(240,236,226)'; ctx.fillRect(p[0] - 4 * s, p[1] - 6 * s, 8 * s, 6 * s); ctx.fillStyle = 'rgb(90,56,34)'; ctx.fillRect(p[0] - 3.4 * s, p[1] - 5.6 * s, 6.8 * s, 1.2 * s); } }); };
  if (typeof MOX !== 'undefined' && !MOX.floor && typeof cafePaint === 'function') cafePaint();
  if (typeof drawCafe === 'function') drawCafe(t, { items, noGrinder: true }); else fill('#5a4030');
  manHazAV(t, .7, .02, .55); postFx(t, { tone: [255, 236, 210], vig: .4 }); POS.valeria = manCabezaAV('valeria', vx, vy, vz); POS.fermin = manCabezaAV('fermin', fx, 0, fz); POS.linaI = manCabezaAV('linaI', lx, 0, lz); }
function manPlazaSevAV(t, S, T) { const [sx, sz, sy] = MAN_AV.SEV, sienta = sm(seg(t, S.cansado + .4, S.cansado + 1.2)), tic = Math.floor(t * 2) % 2;
  const C = { ancha: (tt, P) => proMezclaCamAV(cEncXCB(0, 1000, .95, -150, 30, 0, -260, -170), cEncXCB(-40, 1000, 1.15, -140, 40, -40, -100, -160), seg(tt, P.a, P.b)),
    sev: (tt, P) => proMezclaCamAV(cuTP('severino', sx, sz, .9, { y: sy, d: 320, sy: 30 }), cuTP('severino', sx, sz, 1.05, { y: sy - 10 * sienta, d: 300, sy: 40 }), seg(tt, P.a, P.b)) };
  const P = proCorteAV(t, [[S.plaza, 'ancha', 1], [S.sol - .15, 'sev', 1]]); camSet(proCamAV(t, P, C)); fill('#9cb4cc');
  manPlazaAV(t, { items: put_ => { manVecAV(put_, t, 'severino', { sad: t >= S.cansado, happy: t < S.cansado && t >= S.sol, ...(sienta > .5 ? { sit: true } : {}) }, sx, sz, { y: sy - 8 * sienta });
    /* las palomas que pican delante de la fuente */ for (let i = 0; i < 3; i++) put_(700 - i * 30, () => { const x = -340 + i * 120 + Math.sin(t * .7 + i) * 20, z = 700 - i * 30, p = PJ(x, 0, z), s = PS(z), pk = Math.max(0, Math.sin(t * 5 + i * 2)) > .7 ? 3 : 0; ctx.fillStyle = 'rgb(130,134,146)'; ctx.beginPath(); ctx.ellipse(p[0], p[1] - 6 * s, 9 * s, 5 * s, 0, 0, TAU); ctx.fill(); ctx.fillStyle = 'rgb(104,108,122)'; ctx.beginPath(); ctx.arc(p[0] + 7 * s, p[1] - (11 - pk) * s, 3.4 * s, 0, TAU); ctx.fill(); }); } });
  manHazAV(t, .9, .0, .5); postFx(t, MAN_TONO_AV); POS.severino = manCabezaAV('severino', sx, sy, sz); }
function manBaronAV(t, S, T) { const [bx, bz] = MAN_AV.POSTE, xa = bx + 260, xs = bx + 6, pt = proRutaAV(t, [[T.patito - .9, xa, bz + 20], [T.patito, xs, bz + 20]]), llega = t >= T.patito, sensor = t >= T.sensor && t < T.sensor + .5 ? (Math.floor((t - T.sensor) * 12) % 2) : 0;
  const C = { ancha: (tt, P) => proMezclaCamAV(cEncXCB(bx + 60, bz, 3.0, -110, 60, bx + 80, bz - 420, -100), cEncXCB(bx + 40, bz, 3.4, -110, 60, bx + 60, bz - 400, -96), seg(tt, P.a, P.b)), baron: [bx, bz, 5, -170, 40, bx - 10, bz - 330, -160] };
  const P = proCorteAV(t, [[S.baron, 'ancha', 1], [S.nihoy - .25, 'baron', 1.03]]); camSet(proCamAV(t, P, C)); fill('#9cb4cc');
  manPlazaAV(t, { items: put_ => { if (typeof baronLanzaAV === 'function') baronLanzaAV(put_, t, bx, bz, { f: { sad: t >= S.nihoy - .2 } }); else manVecAV(put_, t, 'secamanos', { sad: t >= S.nihoy - .2 }, bx, bz, { y: 150 });
    if (t >= T.patito - .9) { const f = { chick: true, wet: true, ...(pt.mueve ? andarTP(t, .1) : {}) }; manVecAV(put_, t, 'patitoKF', f, pt.x, pt.z, { flip: true, y: pt.mueve ? Math.abs(Math.sin(t * 20)) * 2 : 0 });
      /* las gotas que caen del patito */ put_(pt.z - 1, () => { for (const tg of T.gotas) { const a = t - tg; if (a < 0 || a > .5) continue; const p = PJ(pt.x - 2, -lerp(10, 0, a / .5), pt.z - 1), s = PS(pt.z); ctx.fillStyle = 'rgba(170,210,240,.9)'; ctx.fillRect(p[0] - 1 * s, p[1] - 2 * s, 2 * s, 3 * s); if (a > .42) { ctx.strokeStyle = 'rgba(170,210,240,.7)'; ctx.lineWidth = Math.max(1 / U, .5 * s); ctx.beginPath(); ctx.ellipse(p[0], PJ(pt.x - 2, 0, pt.z)[1], 6 * s * (a - .4) * 8, 1.5 * s, 0, 0, TAU); ctx.stroke(); } } }); }
    /* el piloto del sensor: parpadea una vez y nada */ put_(bz - 4, () => { const p = PJ(bx + 22, -168, bz - 4), s = PS(bz); ctx.fillStyle = sensor ? 'rgba(255,60,50,1)' : 'rgba(110,30,30,.8)'; ctx.beginPath(); ctx.arc(p[0], p[1], 1.6 * s, 0, TAU); ctx.fill(); if (sensor) LGF(p[0], p[1], 8 * s, '255,80,60', .6); }); } });
  manHazAV(t, .7, .2, .45); postFx(t, MAN_TONO_AV); POS.secamanos = manCabezaAV('secamanos', bx, 140, bz) ; }
function manCondeAV(t, S, T) { const [cx, cz] = MAN_AV.CONDE, [gx, gy, gz] = MAN_AV.VASO, ps = t >= T.sifon && t < T.sifon + .6;
  const C = { conde: (tt, P) => proMezclaCamAV(cuTP('conde', cx, cz, .8, { d: 380, sy: 40 }), cuTP('conde', cx - 10, cz, .9, { d: 360, sy: 40 }), seg(tt, P.a, P.b)) };
  const P = proCorteAV(t, [[S.conde, 'conde', 1]]); camSet(proCamAV(t, P, C)); fill('#9cb4cc');
  manPlazaAV(t, { items: put_ => { manVecAV(put_, t, 'conde', { happy: true }, cx, cz, { flip: true });
    put_(gz, () => { const p = PJ(gx, -gy, gz), s = PS(gz); ctx.fillStyle = 'rgba(200,226,240,.75)'; ctx.fillRect(p[0] - 4 * s, p[1] - 12 * s, 8 * s, 12 * s); ctx.fillStyle = 'rgba(255,255,255,.8)'; ctx.fillRect(p[0] - 3 * s, p[1] - 11 * s, 1.2 * s, 10 * s);
      const lleno = clamp((t - T.sifon) / .6); if (lleno > 0) { ctx.fillStyle = 'rgba(170,210,236,.85)'; ctx.fillRect(p[0] - 3.4 * s, p[1] - 10 * lleno * s, 6.8 * s, 10 * lleno * s); }
      if (ps) { ctx.strokeStyle = 'rgba(210,236,250,.9)'; ctx.lineWidth = Math.max(1 / U, 1.4 * s); ctx.beginPath(); const q = PJ(cx - 20, -110, cz); ctx.moveTo(q[0], q[1]); ctx.quadraticCurveTo((q[0] + p[0]) / 2, q[1] - 10 * s, p[0], p[1] - 12 * s); ctx.stroke(); }
      for (let i = 0; i < 6; i++) { const b = ((t * 1.3 + hsh(i, 3)) % 1), bp = PJ(gx + (hsh(i, 4) - .5) * 6, -(gy + 2 + b * 9), gz - .2); if (t > T.sifon) { ctx.fillStyle = 'rgba(255,255,255,.7)'; ctx.fillRect(bp[0], bp[1], 1 * s, 1 * s); } } });
    if (typeof cartelCondeCB === 'function') put_(cz + 40, () => cartelCondeCB(cx + 70, 150, cz + 40, 1, {})); } });
  manHazAV(t, .8, .1, .5); postFx(t, MAN_TONO_AV); POS.conde = manCabezaAV('conde', cx, 0, cz); }
function manBeigeAV(t, S, T) { const [kx, kz] = MAN_AV.CARRITO, [bx, bz] = MAN_AV.BEIGE, sab = ['AVELLANA', 'CHOCOLATE', 'FRESA'], cols = [[196, 150, 100], [92, 58, 40], [236, 140, 160]];
  const C = { carro: (tt, P) => proMezclaCamAV(cEncXCB(kx - 20, kz, 3.4, -100, 60, kx - 40, kz - 380, -110), cEncXCB(kx - 20, kz, 3.9, -104, 60, kx - 36, kz - 360, -110), seg(tt, P.a, P.b)) };
  const P = proCorteAV(t, [[S.beige, 'carro', 1]]); camSet(proCamAV(t, P, C)); fill('#9cb4cc');
  manPlazaAV(t, { items: put_ => { if (typeof cartDraw === 'function' && typeof NX !== 'undefined' && NX.cart) put_(kz, () => cartDraw(t, kx, kz)); else put_(kz, () => box3({ x0: kx - 80, x1: kx + 80, y0: -100, y1: -20, z0: kz - 40, z1: kz + 40 }, { front: [250, 244, 230], top: [236, 230, 214], left: [220, 214, 200], right: [220, 214, 200] }));
    const sella = T.sellos.findIndex(s => t >= s - .1 && t < s + .25); manVecAV(put_, t, 'beige', { ...(sella >= 0 ? { stamp: true, chop: true } : {}) }, bx, bz, { flip: false });
    /* las tres tarrinas, en fila, con su etiqueta sellada */ put_(kz - 42, () => { T.sellos.forEach((ts, i) => { const x = kx - 40 + i * 40, p = PJ(x, -104, kz - 42), s = PS(kz), u = clamp((t - ts) / .12), puesta = t >= ts - .4;
      if (!puesta) return; ctx.fillStyle = cssc(cols[i]); ctx.beginPath(); ctx.ellipse(p[0], p[1] - 6 * s, 13 * s, 7 * s, 0, 0, TAU); ctx.fill(); ctx.fillStyle = 'rgb(236,232,222)'; ctx.fillRect(p[0] - 14 * s, p[1] - 4 * s, 28 * s, 10 * s);
      if (u > 0) { ctx.save(); ctx.globalAlpha = u; ctx.fillStyle = 'rgb(160,40,46)'; ctx.font = `700 ${Math.max(3, 3.4 * s)}px "Space Mono", monospace`; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText(sab[i], p[0], p[1] + 1 * s); ctx.restore(); } }); }); } });
  manHazAV(t, .7, .3, .5); postFx(t, MAN_TONO_AV); POS.beige = manCabezaAV('beige', bx, 0, bz); }
function manHortensiaAV(t, S, T) { const [hx, hz] = MAN_AV.HORT, [qx, qz] = MAN_AV.HUECO, deja = sm(seg(t, T.maceta - .4, T.maceta));
  const C = { dos: (tt, P) => proMezclaCamAV(cEncXCB((hx + qx) / 2, hz, 3.0, -60, 70, (hx + qx) / 2 + 30, hz - 380, -96), cEncXCB((hx + qx) / 2 + 10, hz, 3.4, -60, 70, (hx + qx) / 2 + 30, hz - 360, -92), seg(tt, P.a, P.b)) };
  const P = proCorteAV(t, [[S.hortensia, 'dos', 1]]); camSet(proCamAV(t, P, C)); fill('#9cb4cc');
  manPlazaAV(t, { items: put_ => { put_(qz, () => manHuecoAV(t, qx, qz)); manVecAV(put_, t, 'hortensia', { sad: t >= S.marzo - .3 }, hx, hz, { flip: true });
    put_(hz - 6, () => { const y = lerp(42, 0, deja), x = lerp(hx - 22, hx - 46, deja); if (typeof macetaMQ === 'function') macetaMQ(x, y, hz - 6, { t, k: 1.1 }); else { const p = PJ(x, -y, hz - 6), s = PS(hz); ctx.fillStyle = 'rgb(180,96,60)'; ctx.fillRect(p[0] - 6 * s, p[1] - 10 * s, 12 * s, 10 * s); ctx.fillStyle = 'rgb(70,140,70)'; ctx.beginPath(); ctx.arc(p[0], p[1] - 22 * s, 9 * s, 0, TAU); ctx.fill(); } }); } });
  manHazAV(t, .8, .45, .5); postFx(t, MAN_TONO_AV); POS.hortensia = manCabezaAV('hortensia', hx, 0, hz); }
function manPipaAV(t, S, T) { const A = MAN_AV.AYTO, [cx, cz, cy] = A.clem, pr = proRutaAV(t, [[S.pipa + .3, A.pipa0[0], A.pipa0[1], A.pipa0[2]], [S.pipa + 1.4, 40, 1640, 0], [S.viernes + .4, A.pipa1[0], A.pipa1[1], 0], [S.jueves - .2, A.pipa1[0] + 14, A.pipa1[1] - 6, 0]]), vuelta = t >= S.viernes - .1 && t < S.juevesE + .3;
  const C = { puerta: (tt, P) => proMezclaCamAV(cEncXCB(40, 1700, 2.6, -90, 60, 90, 1290, -110), cEncXCB(70, 1650, 2.9, -80, 70, 110, 1300, -100), seg(tt, P.a, P.b)), pipa: () => cuTP('pipa', pr.x, pr.z, .9, { y: pr.y, d: 300, sy: 50 }) };
  const P = proCorteAV(t, [[S.pipa, 'puerta', 1], [S.jueves - .15, 'puerta', 1.0]]); camSet(proCamAV(t, P, C)); fill('#9cb4cc');
  manPlazaAV(t, { items: put_ => { manVecAV(put_, t, 'clemencia', { happy: true }, cx, cz, { y: cy });
    const fl = vuelta ? false : pr.dir > 0 ? false : true, yb = pr.y + (pr.mueve ? Math.abs(Math.sin(t * 22)) * 3 : 0);
    manVecAV(put_, t, 'pipa', { happy: true, ...(pr.mueve ? andarTP(t, .12) : {}) }, pr.x, pr.z, { y: yb, flip: fl });
    /* la mochila (roja, con su correa), a la espalda */ put_(pr.z - .5, () => { const sd = fl ? 1 : -1, p = PJ(pr.x + sd * 15, -(yb + 30), pr.z - .5), s = PS(pr.z); ctx.fillStyle = 'rgb(196,52,60)'; ctx.beginPath(); ctx.roundRect(p[0] - 8 * s, p[1] - 11 * s, 16 * s, 20 * s, 3 * s); ctx.fill();
      ctx.fillStyle = 'rgb(150,30,40)'; ctx.fillRect(p[0] - 8 * s, p[1] + 1 * s, 16 * s, 2 * s); ctx.fillStyle = 'rgb(240,200,80)'; ctx.fillRect(p[0] - 2 * s, p[1] - 3 * s, 4 * s, 3 * s); ctx.strokeStyle = 'rgb(120,24,32)'; ctx.lineWidth = Math.max(1 / U, 1.4 * s); ctx.beginPath(); ctx.moveTo(p[0] - sd * 8 * s, p[1] - 9 * s); ctx.lineTo(p[0] - sd * 15 * s, p[1] + 4 * s); ctx.stroke(); }); } });
  manHazAV(t, .8, .1, .5); postFx(t, MAN_TONO_AV); POS.pipa = manCabezaAV('pipa', pr.x, pr.y, pr.z); POS.clemencia = manCabezaAV('clemencia', cx, cy, cz); }
function manRiberaAV(t, S, T) { const [x, z] = MAN_AV.TITO, brazos = t >= S.rio - .2;
  camSet(proMezclaCamAV(cEnc(-320, 1170, 2.4, -20, 60, 900, -70), cEnc(-320, 1170, 2.7, -24, 60, 920, -70), seg(t, S.ribera, S.lola))); fill('#a8c4dc');
  if (typeof drawRibera === 'function') drawRibera(t, { items: put => { manVecAV(put, t, 'tito', { happy: true, ...(brazos ? { arms: true, cheer: true, wide: true } : {}) }, x, z, { flip: false, y: brazos ? Math.abs(Math.sin((t - S.rio) * 9)) * 4 * clamp(1 - (t - S.rio) / 1.4) : 0 }); } });
  manHazAV(t, .9, .55, -.4); postFx(t, MAN_TONO_AV); POS.tito = manCabezaAV('tito', x, 0, z); }
function manLolaAV(t, S, T, o = {}) { const B = typeof CB !== 'undefined' ? CB : { SEAT: { x: 20, z: 620, y: 46 } }, on = t >= T.radio;
  const wide = cEnc(0, 620, 1.05, -120, 40, 50, -150), cl = cuTP('lola', B.SEAT.x, B.SEAT.z, .95, { y: B.SEAT.y, d: 230 });
  camSet(o.cerca ? cl : proMezclaCamAV(wide, cl, sm(seg(t, S.holi - .6, S.holi + .6)))); fill('#2a2230');
  const f = { phones: true, happy: true, wide: on && t < T.radio + .6 };
  if (typeof cabinaPlazaMO === 'function') cabinaPlazaMO(t, { onAir: on, listeners: 1204, desk: { music: false, spin: false, lines: () => false, noDeck: false }, items: put_ => { put_(B.SEAT.z + 2, () => { if (typeof stool === 'function') stool(B.SEAT.x, B.SEAT.z + 4, 46); }); manVecAV(put_, t, 'lola', f, B.SEAT.x, B.SEAT.z, { y: B.SEAT.y, shadow: false }); } });
  manHazAV(t, .6, .05, .5); postFx(t, { tone: [255, 234, 222], vig: .45 }); POS.lola = manCabezaAV('lola', B.SEAT.x, B.SEAT.y, B.SEAT.z); }
function manHotelAV(t, S, T) { const HP = typeof HL !== 'undefined' ? HL.PAZ : { x: 120, z: 660, y: 62 }, RY = typeof HOT_MN !== 'undefined' ? HOT_MN.REY : [30, 580, 89.5], teje = t < T.agujas[1] ?? S.calla;
  const C = { duo: (tt, P) => proMezclaCamAV(cEnc(74, RY[1], 6.6, -104, 10, 330, -112), cEnc(74, RY[1], 7.2, -104, 10, 340, -110), seg(tt, P.a, P.b)), rey: (tt, P) => proMezclaCamAV(cEncXCB(RY[0], RY[1], 16, -(RY[2] + 10), 40, RY[0] + 6, RY[1] - 260, -(RY[2] + 12)), cEncXCB(RY[0], RY[1], 21, -(RY[2] + 9), 40, RY[0] + 4, RY[1] - 250, -(RY[2] + 10)), seg(tt, P.a, P.b)) };
  const P = proCorteAV(t, [[S.hotel, 'duo', 1], [S.calla, 'rey', 1]]); camSet(proCamAV(t, P, C)); fill('#3a2420');
  const mira = t >= S.calla + .9;
  if (typeof drawHotel === 'function') drawHotel(t, { outside: [255, 220, 170], items: put_ => { manVecAV(put_, t, 'paz', { happy: true, ...(teje ? { knit: true, ph: Math.floor(t * 6) % 4 } : {}) }, HP.x, HP.z, { y: HP.y, flip: true });
    manVecAV(put_, t, 'rey', { blink: mira ? false : blinkAt(t, 13) }, RY[0], RY[1], { y: RY[2], flip: mira, shadow: false });
    /* el punto de Paz y la bufanda rosa del Rey (la tira llega a su cuello) */ put_(HP.z - 2, () => { if (typeof epiPuntoRR === 'function') epiPuntoRR(HP.x - 16, HP.y + 34, HP.z - 2, teje ? t : T.agujas[1] ?? S.calla, [RY[0] + 1, RY[2] + 10, RY[1] - .5]); });
    put_(RY[1] - .6, () => { const p = PJ(RY[0], -(RY[2] + 10), RY[1] - .6), s = PS(RY[1]); ctx.fillStyle = 'rgb(240,136,176)'; ctx.fillRect(p[0] - 3.4 * s, p[1] - 1.2 * s, 6.8 * s, 2.4 * s); ctx.fillRect(p[0] + 1.4 * s, p[1], 1.8 * s, 4.6 * s); }); } });
  else fill('#5a3a30');
  manHazAV(t, .6, .02, .5); postFx(t, { tone: [255, 232, 206], vig: .46 }); POS.paz = manCabezaAV('paz', HP.x, HP.y, HP.z); POS.rey = manCabezaAV('rey', RY[0], RY[2], RY[1]); }
/* EL MUELLE: el mismo sitio y el mismo encuadre que la alarma de la plaza (D2: PLA_NIEBLA_AV, la punta del muelle de la playa, drawPlaya):
   Niebla quieto y apagado (nieblaAlarmaAV antes de su t0: oxidado, con todo lo que robó colgado y callado), mirando el pueblo; las gaviotas
   y el crujido del óxido (SON_AV.AVMAN.oxido) */
function manMuelleAV(t, S, T) { const N = typeof PLA_NIEBLA_AV !== 'undefined' ? PLA_NIEBLA_AV : [-1700, 120, 3360], [nx, ny, nz] = N, cruje = T.oxido.reduce((h, c) => Math.max(h, t > c && t < c + .5 ? Math.sin((t - c) / .5 * PI) : 0), 0);
  const C = { muelle: (tt, P) => proMezclaCamAV(cEnc(-1680, 3340, 1.5, -220, 50, 1300, -240), cEnc(-1690, 3340, 1.65, -215, 55, 1380, -236), seg(tt, P.a, P.b)),
    niebla: (tt, P) => proMezclaCamAV(cEnc(-1700, nz, 3.6, -(ny + 60), 70, 2700, -(ny + 70)), cEnc(-1696, nz, 4.6, -(ny + 56), 50, 2820, -(ny + 62)), seg(tt, P.a, P.b)) };
  const P = proCorteAV(t, [[S.muelle, 'muelle', 1], [S.ninguna - .2, 'niebla', 1]]); camSet(proCamAV(t, P, C)); fill('#9cc4e0'); let cab = [nx, ny + 70, nz];
  const items = (put_, tt) => { const x = nx + Math.sin(t * 40) * 1.4 * cruje;
    if (typeof nieblaAlarmaAV === 'function') { const R = nieblaAlarmaAV(put_, t, x, nz, { t0: 1e9, k: 1, y: ny, rust: 1, f: { sad: true } }); if (R && R.cabeza) cab = R.cabeza; }
    else manVecAV(put_, t, 'capitan', { rust: true, sad: true, blink: blinkAt(t, 3) }, x, nz, { y: ny, flip: true, k: 1.4 });
    /* las gaviotas que cruzan por encima del mar (una por graznido) */
    for (let i = 0; i < T.gaviotas.length; i++) { const a = t - T.gaviotas[i] + 1.2; if (a < 0 || a > 6) continue; const z = nz + 900 + i * 300; put_(z, () => { const xx = nx - 1500 + a * 650 + i * 240, y = -(ny + 420 + i * 50) + Math.sin(a * 2) * 30, p = PJ(xx, y, z), s = PS(z), w = Math.sin(t * 9 + i) * 6 * s;
      ctx.strokeStyle = 'rgba(244,244,240,.92)'; ctx.lineWidth = Math.max(1, 2 * s); ctx.beginPath(); ctx.moveTo(p[0] - 14 * s, p[1] - w); ctx.quadraticCurveTo(p[0] - 6 * s, p[1] - 6 * s, p[0], p[1]); ctx.quadraticCurveTo(p[0] + 6 * s, p[1] - 6 * s, p[0] + 14 * s, p[1] - w); ctx.stroke(); }); } };
  if (typeof drawPlaya === 'function') drawPlaya(t, { ren: 1, sunset: 0, items }); else { fill('#9cc4e0'); items(put, t); flush(); }
  manHazAV(t, .6, .6, -.4); postFx(t, { tone: [255, 240, 216], vig: .46 }); POS.capitan = toPx(PJ(cab[0], -cab[1], cab[2]))[1]; POS.tequila = H; }
function sceneMananaAV(t) { T_TP = t; if (typeof SOL !== 'undefined') SOL.on = 0; const S = AVMAN, T = manTiemposAV();
  if (t < S.cocina) manPersianaAV(t, S, T);
  else if (t < S.molienda) manCocinaAV(t, S, T);
  else if (t < S.plaza) manMoliendaAV(t, S, T);
  else if (t < S.baron) manPlazaSevAV(t, S, T);
  else if (t < S.conde) manBaronAV(t, S, T);
  else if (t < S.beige) manCondeAV(t, S, T);
  else if (t < S.hortensia) manBeigeAV(t, S, T);
  else if (t < S.pipa) manHortensiaAV(t, S, T);
  else if (t < S.ribera) manPipaAV(t, S, T);
  else if (t < S.lola) manRiberaAV(t, S, T);
  else if (t < S.hotel) manLolaAV(t, S, T);
  else if (t < S.muelle) manHotelAV(t, S, T);
  else if (t >= S.dos - .15 && t < S.ninguna - .2) manLolaAV(t, S, T, { cerca: true });
  else manMuelleAV(t, S, T);
  if (POS.tequila == null) POS.tequila = H;
  fadeTo('#000', 1 - seg(t, S.A, S.A + .7)); fadeTo('#000', seg(t, S.END - 1.4, S.END - .03)); }
/* lo que la mañana necesita pintado de antes (los decorados que la película no carga por su cuenta): Molienda y el paseo de la Bruma */
LOAD_AV.push(['Moliendo el café de las siete y media…', () => { if (typeof MOX !== 'undefined' && !MOX.floor && typeof cafePaint === 'function') cafePaint(); if (typeof BRX !== 'undefined' && !BRX.deck && typeof brumaPaint === 'function') brumaPaint(); manPersianaLienzoAV(); }]);
