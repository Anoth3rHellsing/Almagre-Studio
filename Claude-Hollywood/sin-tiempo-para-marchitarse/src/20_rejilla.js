/* =====================================================================
   SIN TIEMPO PARA MARCHITARSE · CIUDAD REJILLA, DE NOCHE Y EN GRIS (agente B)
   Los decorados de Rejilla envueltos para esta película. Todo lleva el sufijo MT; las ayudas internas de este archivo empiezan por «rej».
   En las firmas públicas, `y` es la ALTURA en cm (hacia arriba). Todo es función de `t`.

   CÓMO VA EL COLOR. Cada decorado pinta su mapa con los `items(put_, t)` de la escena (ordenados por z, como siempre), aplica EL GRIS
   (`o.gris`, .9 de serie: grisMT) y DESPUÉS repinta lo que cambia: su agua (azul claro), el clavel, el piloto, el letrero del siete… y lo que
   la escena le pase en `color(put_, t)`. OJO: el `put_` de `color` PINTA EN EL ACTO, en el orden en que se le llama (su z no ordena nada):
   lo que se repinta en color queda por delante de todo lo gris. Que no haya nadie gris delante de lo que se repinta, o saldrá tapado.
   Después del decorado la escena llama a postFx(t, TONO_MT.xxx) y a sus letreros.

   · cienMT(t, o)      — la planta 100 de noche (drawClubCB + el ventanal a la ciudad + la silla de Dirección + la orden sin firmar).
       o.vaso: 'mesa' (MTV.CIEN.vasoMesa; de serie) | 'suelo' (MTV.CIEN.suelo.vaso) | [x, y, z] | false · o.clavel: las opciones de vasoMT
       (nivel, mustio, endereza, tallo, petalos, fino, gota…) · o.vasoColor: false (no lo repinta en color: lo hace la escena) ·
       o.petalosMesa: n (pétalos caídos junto al vaso) · o.caja: true | [x, z] (la caja de archivo de Blas) · o.orden: false ·
       o.silla: false | { x, z, giro } (la de Dirección) · o.sillasClub: [1, 2] (qué sillas del Club se quedan: la 0, la de (240, 600), se quita de serie porque queda detrás de Blas; []: ninguna) ·
       o.luzSuelo 0…1 (una claridad en la moqueta, delante de la mesa: .6 con el vaso en el suelo) ·
       o.lluvia 0…1 (1) · o.luces 0…1 (las lucecitas de Almagre, a lo lejos) · o.lamp · o.items, o.color, o.fx, o.gris.
       Devuelve { vaso: [x, y, z], flor: [x, y, z], boca: [x, y, z], orden: [x, y, z], mesa: { x, z, r, top }, caja: [x, y (su tapa), z] }.
   · treintaMT(t, o)   — la oficina de la planta 30 a las dos y media: a oscuras, sin nadie. La ventana plastificada (ventanaPlastTN) con la
       lluvia por fuera, el agujerito y sus gotas, LA ESQUINA QUE SE LEVANTA y EL CHORRO; la cafetera con su piloto; las dos cajas; el charco.
       o.ventana = { lluvia: 1, agujero: 1, gotas: [t…] (cada instante es cuando la gota TOCA abajo: se forma .8 s antes y cae),
         plic: [x, y, z] (dónde toca: la boca del vaso; sin él, el alféizar), esquina: 0…1, chorro: 0…1, desde: t0 (el segundo en que empieza
         a entrar el agua: el hilo baja con su frente), hasta: [x, y, z] (algo lo recoge antes del suelo), hincha, viento, avion }
       o.cafetera = { piloto: 0…1 (1), vapor: 0…1, sirve: 0…1 } · o.cajas: true | [x, z] | false · o.charco 0…1 · o.luz 0…1.5 (1: la luz de
       la calle) · o.noche (.84: lo oscura que está) · o.mesas: false (ninguna) · o.libres: [[x, z]…] (además de las dos que ya se quitan) ·
       o.hour (2.5) · o.items, o.color, o.fx, o.gris.
       Devuelve { agujero, esquina, derrame (de dónde cae el hilo: el canto del alféizar), cae (dónde da en el suelo), charco, cajas (su tapa),
         cafetera (donde se pone el vaso), piloto }, todos [x, y, z].
   · paradaMT(t, o)    — la calle de Rejilla de madrugada, lloviendo (drawRJ), con la marquesina (con techo de verdad y su goteo) y el siete.
       o.bus = { x (el centro; sin él, parado con la puerta en REJ_MT.BUS.puerta), llega: 0…1 (entra por la izquierda y frena), sale: 0…1 (se va por
         la derecha), puerta: 0…1, luces (1), dentro (.62), v, z, encima(G) (se pinta con el autobús: G = lo que devuelve en `bus`) } · sin `bus`, la calle sola
       o.letrero: '7  REJILLA' | false (en ámbar: se repinta en color) · o.lluvia 0…1.5 (1) · o.charcos 0…1 (.7) · o.items, o.color, o.fx, o.gris.
       Devuelve { escalon: [x, y, z] (ahí va la fuente), puerta: [x, 0, z] (el bordillo, delante de la puerta), marquesina: [x, 0, z],
         bus: { x, z, x0, L, frente, puerta, ventanilla: [x, y, z] } | null }.
   · torreMT(t, o)     — la Torre por fuera. PONE ELLA LA CÁMARA (o.cam: una cámara, o nada). o.planta: 100 (su banda encendida) | 30 (la ventana
       del plástico, pálida, y la Torre a oscuras) · o.hora: 'noche' | 'alba' · o.lluvia 0…1.5 (1) · o.luces · o.k · o.items, o.color, o.fx, o.gris (.8).
       Devuelve { ventana: [x, y] } (en pantalla, 0…1: dónde queda la planta que importa).
   · chorroMT(t, de, a, o) — EN EL MUNDO (dentro de un put_): un hilo de agua de `de` a `a` ([x, y, z]). o.caudal 0…1, o.salpica 0…1 (1: gotas
       que saltan donde da; 0: nada), o.anillo: false (sin la onda en el suelo), o.desde: t0 (el frente baja desde t0), o.corta: t1 (se corta: la
       cola baja), o.vaiven (1), o.arco 0…1 (0 recto; 1 sale de lado y cae: una parábola), o.a, o.col. Devuelve { fin: [x, y, z], llega: bool }.
   · gotaMT(t, tg, de, a, o) — EN EL MUNDO: una gota que se forma en `de`, cae y toca `a` en el segundo tg. o.forma (.8 s), o.plic: false.
   · charcoMT(t, x, z, k, o) — EN EL MUNDO: un charquito azul en el suelo (k 0…1: lo que ha crecido). o.rx (26), o.rz (10), o.onda: [x, z] (donde le cae algo).
   · TONO_MT.cien | .treinta | .parada | .torre → { tone, vig } para postFx.
   NOTAS DE USO
   · La planta 30: se quitan siempre las mesas (−600, 840) y (−600, 620), que quedan entre la cámara y la ventana (o.libres añade más; o.mesas: false
     las quita todas, pero en la moqueta quedan sus sombras, que están horneadas). El hilo cae por x = MTV.TREINTA.cae[0] (−652), a la derecha de las
     cajas, y da en el suelo en z 966 (por delante del convector, que llega a z 978); el charco queda entre x −664 y −612, z 947…967: QUE NADIE GRIS SE
     PONGA DELANTE (z < 947) NI ENCIMA, porque el agua se repinta después del gris; la Copia, debajo del hilo, en z ≥ 968. Con Blas en las cajas (−700, 960),
     su flor tapa la oreja del plástico si mira a la derecha: en el plano de la esquina, que lleve la flor al otro lado (flip).
     Lo que hay delante de la ventana (Blas, el vaso en alto) no se pisa: el paño, la lluvia, la esquina y la mancha de luz van en la lista, antes del velo.
   · La gota del agujerito cae en línea recta del agujero a `plic`: en un plano de frente da igual que el vaso esté 40 cm más cerca de la cámara.
   · La parada: quien espera «bajo la marquesina» va POR DELANTE del banco (z ≈ 600; la marquesina de drawRJ es un dibujo plano en z 620); la puerta del
     siete queda a su derecha (x 1680), el escalón a 44 cm.
   CÁMARAS PROBADAS (dist/b_treinta.js y dist/b_otros.js; hojas en dist/capturas/b_*.jpg)
   · planta 30: general cEncXCB(-560, 930, 1.75, -92, 40, -450, 150, -170) · la ventana y las cajas cEncXCB(-700, 1000, 3.1, -140, -40, -690, 560, -150) ·
     dos en el suelo cEncXCB(-640, 960, 4.4, -62, 60, -640, 560, -120) · el chorro, las cajas y la Copia cEncXCB(-636, 968, 5.6, -62, 40, -640, 600, -110) ·
     Blas en las cajas cEncXCB(-690, 960, 6.4, -96, 0, -690, 640, -120) · el vaso en el suelo cEncXCB(-610, 940, 13, -12, 60, -610, 720, -50) ·
     la esquina cEncXCB(-676, 1000, 9.5, -122, 0, -676, 760, -128) · el agujero cEncXCB(-707, 1000, 12, -120, 0, -711, 760, -122) · la cafetera cEncXCB(-800, 870, 4.6, -92, 0, -790, 520, -112)
   · planta 100: las del contrato y, para la moqueta, cEncXCB(395, 565, 4.2, -30, 60, 395, 130, -70); el vaso en el suelo cEncXCB(410, 560, 13, -12, 60, 410, 330, -46)
   · parada: general cEnc(1500, 700, 1.25, -150, 0, 60, -150) · la marquesina y la puerta cEnc(1530, 700, 2.0, -110, 0, 150, -130) ·
     Blas ante la puerta cEncXCB(1640, 760, 4.2, -62, 40, 1640, 300, -84) · el escalón cEncXCB(1672, 820, 8, -56, 30, 1672, 440, -72)
   COSTE (1280 × 720, sin GPU, rasterizado forzado, con los dos personajes y postFx): la planta 30, 21–25 ms (la oficina sola, 10; el gris, 2,5);
   la planta 100, 37–39 (el Club solo, 33); la parada, 34–38 (drawRJ solo, 30); la Torre, 12–15.
   ===================================================================== */
/* AGUA: el azul claro del agua que entra · LIBRES: las dos mesas de la planta 30 que se quitan siempre (las que quedan entre la cámara y la ventana) ·
   CAE_Z: el hilo da en el suelo por delante del convector (que llega hasta z 978) y del charco · BUS: dónde para el siete (su z y la x del centro de su puerta: a la derecha de la marquesina, que si no su anuncio la tapa) */
const REJ_MT = { AGUA: [150, 208, 250], LUZ: [234, 247, 255], HONDO: [46, 102, 180], LIBRES: [[-600, 840], [-600, 620]], CAE_Z: 966, BUS: { z: 820, puerta: 1680 }, v30: null };
const TONO_MT = { cien: { tone: [222, 222, 232], vig: .66 }, treinta: { tone: [224, 228, 240], vig: .6 }, parada: { tone: [214, 220, 244], vig: .55 }, torre: { tone: [216, 220, 238], vig: .7 } };
const rejPMT = (x, y, z) => PJ(x, -(y || 0), z);
/* un número de verdad (ni NaN ni infinito), o su valor de serie */
const rejNMT = (v, d) => Number.isFinite(v) ? v : d;
const rejLwMT = (cm, s, min = 1) => Math.max(min / U, cm * s);
function rejGrisMT(a) { if (a <= .01) return; if (typeof grisMT === 'function') return grisMT(a); ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalCompositeOperation = 'saturation'; ctx.globalAlpha = clamp(a); ctx.fillStyle = 'rgb(128,128,128)'; ctx.fillRect(0, 0, W, H); ctx.restore(); T0(); }
/* la pasada de color: lo del decorado (antes) y lo de la escena (o.color). El put_ pinta en el acto */
function rejColorMT(t, o, antes) { const put_ = (z, f) => { const fn = typeof z === 'function' ? z : f; ctx.save(); fn(); ctx.restore(); T0(); ctx.globalAlpha = 1; ctx.globalCompositeOperation = 'source-over'; }; if (antes) put_(0, antes); if (o.color) o.color(put_, t); }

/* =========================== EL AGUA =========================== */
/* UN HILO DE AGUA en el mundo, de `de` a `a` (ver la cabecera). Fino: un hilo, no una cascada; baja con un poco de vaivén y salpica donde da */
function chorroMT(t, de, a, o = {}) { const q = clamp(rejNMT(o.caudal, 1)), A = (o.a ?? 1) * clamp(q * 3), R = { fin: a.slice(), llega: false }; if (q <= .01 || A <= .01 || Math.min(de[2], a[2]) - CAM.z < 15) return R;
  const h = Math.max(1, de[1] - a[1]), e0 = o.desde != null ? t - o.desde : 9, e1 = o.corta != null ? t - o.corta : -1; if (e0 <= 0) return R;
  const front = clamp(490 * e0 * e0 / h), cola = e1 > 0 ? clamp(490 * e1 * e1 / h) : 0, col = o.col || REJ_MT.AGUA, vv = o.vaiven ?? 1, arco = clamp(o.arco ?? 0), N = 16;
  const pt = uu => { const k = lerp(uu, Math.sqrt(uu), arco), sw = (Math.sin(t * 8.6 + uu * 6.5) * .5 + Math.sin(t * 14.7 + uu * 12.3) * .28) * uu * vv; return [lerp(de[0], a[0], k) + sw, lerp(de[1], a[1], uu), lerp(de[2], a[2], k)]; };
  R.llega = front >= 1 && cola < 1; R.fin = pt(front);
  if (cola < front) { const P = [], sm_ = PS((de[2] + a[2]) / 2), w = lerp(.45, 1.15, q); for (let i = 0; i <= N; i++) { const p = pt(lerp(cola, front, i / N)); P.push(rejPMT(p[0], p[1], p[2])); }
    const traza = () => { ctx.beginPath(); P.forEach((p, i) => i ? ctx.lineTo(p[0], p[1]) : ctx.moveTo(p[0], p[1])); };
    ctx.save(); ctx.lineCap = 'round'; ctx.lineJoin = 'round';
    traza(); ctx.strokeStyle = cssc(REJ_MT.HONDO, .5 * A); ctx.lineWidth = rejLwMT(w + .5, sm_, 2.6); ctx.stroke();
    traza(); ctx.strokeStyle = cssc(col, .95 * A); ctx.lineWidth = rejLwMT(w, sm_, 1.7); ctx.stroke();
    ctx.translate(-rejLwMT(w * .2, sm_, .3), 0); traza(); ctx.strokeStyle = cssc(REJ_MT.LUZ, .8 * A); ctx.lineWidth = rejLwMT(w * .3, sm_, .7); ctx.stroke(); ctx.translate(rejLwMT(w * .2, sm_, .3), 0);
    /* los brillos que bajan con el agua */
    for (let j = 0; j < 5; j++) { const uu = ((t * 1.9 + j / 5 + hsh(j, 31) * .1) % 1); if (uu < cola || uu > front) continue; const p = pt(uu), c = rejPMT(p[0], p[1], p[2]), r = rejLwMT(w * .8, PS(p[2]), 1.5); ctx.fillStyle = cssc(col, .95 * A); ctx.beginPath(); ctx.ellipse(c[0], c[1], r * .9, r * 2.6, 0, 0, TAU); ctx.fill(); ctx.fillStyle = cssc(REJ_MT.LUZ, .95 * A); ctx.beginPath(); ctx.ellipse(c[0] - r * .2, c[1], r * .35, r * 1.5, 0, 0, TAU); ctx.fill(); }
    ctx.restore(); }
  /* donde da: gotas que saltan y la onda */
  const sp = clamp(o.salpica ?? 1); if (R.llega && sp > .01) { const s = PS(a[2]), c0 = rejPMT(a[0], a[1], a[2]);
    if (o.anillo !== false) { ctx.lineWidth = rejLwMT(.3, s, 1); for (let j = 0; j < 2; j++) { const u = ((t * 2.1 + j * .5) % 1); ctx.strokeStyle = cssc(REJ_MT.LUZ, .7 * (1 - u) * A * sp); ctx.beginPath(); ctx.ellipse(c0[0], c0[1], (1.5 + u * 8) * s, (.5 + u * 2.4) * s, 0, 0, TAU); ctx.stroke(); } }
    for (let i = 0; i < 9; i++) { const ph = (t * (2.3 + hsh(i, 41) * 1.2) + hsh(i, 42)) % 1, cyc = Math.floor(t * (2.3 + hsh(i, 41) * 1.2) + hsh(i, 42)), e = ph * .34, vx = (hsh(i + cyc * 3.1, 43) - .5) * 70 * sp, vy = (38 + hsh(i + cyc * 5.3, 44) * 60) * (.6 + .4 * sp), yy = vy * e - 490 * e * e; if (yy < 0) continue;
      const p = rejPMT(a[0] + vx * e, a[1] + yy, a[2] - .5), r = rejLwMT(.42 + hsh(i, 45) * .3, s, 1.1); ctx.fillStyle = cssc(REJ_MT.HONDO, .45 * A); ctx.beginPath(); ctx.ellipse(p[0] + r * .2, p[1] + r * .25, r, r * 1.2, 0, 0, TAU); ctx.fill(); ctx.fillStyle = cssc(i % 3 ? col : REJ_MT.LUZ, .95 * A); ctx.beginPath(); ctx.ellipse(p[0], p[1], r * .85, r * 1.1, 0, 0, TAU); ctx.fill(); } }
  return R; }
/* UNA GOTA en el mundo: se forma en `de` (cuelga y engorda desde tg − o.forma), se suelta, cae y TOCA `a` en tg: ¡plic! (dos gotitas que saltan) */
function gotaMT(t, tg, de, a, o = {}) { const forma = o.forma ?? .8, e = t - tg; if (e < -forma || e > .45 || de[2] - CAM.z < 15) return; const h = Math.max(1, de[1] - a[1]), tf = clamp(Math.sqrt(2 * h / 981), .1, forma * .7), s0 = PS(de[2]), A = o.a ?? 1;
  const gota = (x, y, z, r, larga) => { const p = rejPMT(x, y, z), s = PS(z), rr = rejLwMT(r, s, 1.5); ctx.fillStyle = cssc(REJ_MT.HONDO, .55 * A); ctx.beginPath(); ctx.ellipse(p[0] + rr * .18, p[1] + rr * .2, rr * 1.05, rr * (1.2 + larga) * 1.05, 0, 0, TAU); ctx.fill();
    ctx.fillStyle = cssc(REJ_MT.AGUA, A); ctx.beginPath(); ctx.moveTo(p[0], p[1] - rr * (1.5 + larga * 2)); ctx.quadraticCurveTo(p[0] + rr * 1.15, p[1] - rr * .1, p[0] + rr * .8, p[1] + rr * .55); ctx.quadraticCurveTo(p[0], p[1] + rr * 1.5, p[0] - rr * .8, p[1] + rr * .55); ctx.quadraticCurveTo(p[0] - rr * 1.15, p[1] - rr * .1, p[0], p[1] - rr * (1.5 + larga * 2)); ctx.fill();
    ctx.fillStyle = cssc(REJ_MT.LUZ, .95 * A); ctx.beginPath(); ctx.ellipse(p[0] - rr * .3, p[1] + rr * .1, rr * .28, rr * .42, .3, 0, TAU); ctx.fill(); };
  if (e < -tf) { const u = (e + forma) / (forma - tf), g = sm(u); gota(de[0], de[1] - (.5 + 1.5 * g * g), de[2], .35 + 1.0 * g, .25 * g * g); return; }
  if (e < 0) { const u = (e + tf) / tf, k = u * u; gota(lerp(de[0], a[0], k), lerp(de[1] - 2, a[1], k), lerp(de[2], a[2], k), 1.25, .5 + u * .6);
    /* la estela */ const p = rejPMT(lerp(de[0], a[0], k), lerp(de[1] - 2, a[1], k), lerp(de[2], a[2], k)), q = rejPMT(lerp(de[0], a[0], k * .8), lerp(de[1] - 2, a[1], Math.max(0, k - .22 * u)), lerp(de[2], a[2], k)); ctx.strokeStyle = cssc(REJ_MT.AGUA, .45 * A); ctx.lineWidth = rejLwMT(.4, s0, 1); ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(p[0], p[1]); ctx.lineTo(q[0], q[1]); ctx.stroke(); return; }
  if (o.plic === false) return; const s = PS(a[2]);
  for (let i = 0; i < 4; i++) { const vx = (i - 1.5) * 16 + (hsh(i, tg) - .5) * 8, vy = 46 + hsh(i, tg + 1) * 30, yy = vy * e - 490 * e * e; if (yy < 0) continue; const p = rejPMT(a[0] + vx * e, a[1] + yy, a[2]), r = rejLwMT(.4, s, 1.1); ctx.fillStyle = cssc(i % 2 ? REJ_MT.AGUA : REJ_MT.LUZ, A); ctx.beginPath(); ctx.ellipse(p[0], p[1], r * .85, r * 1.1, 0, 0, TAU); ctx.fill(); }
  if (e < .32) { const u = e / .32, c = rejPMT(a[0], a[1], a[2]); ctx.strokeStyle = cssc(REJ_MT.LUZ, .8 * (1 - u) * A); ctx.lineWidth = rejLwMT(.25, s, 1); ctx.beginPath(); ctx.ellipse(c[0], c[1], (1 + u * 4.5) * s, (.35 + u * 1.3) * s, 0, 0, TAU); ctx.stroke(); } }
/* UN CHARQUITO AZUL en el suelo (en el mundo): k 0…1 lo que ha crecido; o.onda: [x, z], donde le cae el hilo (ondas) */
function charcoMT(t, x, z, k, o = {}) { k = clamp(rejNMT(k, 0)); if (k <= .02 || z - CAM.z < 20) return; const g = Math.sqrt(k), rx = (o.rx ?? 26) * g, rz = (o.rz ?? 10) * g, A = o.a ?? 1, n = 22, y = .35;
  const borde = f => Array.from({ length: n }, (_, i) => { const an = i / n * TAU, w = 1 + .14 * Math.sin(an * 3 + 1.3) + .09 * Math.sin(an * 5 + .4) + .05 * Math.sin(an * 2 - t * .5); return [x + Math.cos(an) * rx * w * f, -y, z + Math.sin(an) * rz * w * f]; });
  const Q = poly3(borde(1)); if (!Q) return; const a = rejPMT(x, y, z + rz), b = rejPMT(x, y, z - rz), s = PS(z), gr = ctx.createLinearGradient(0, a[1], 0, b[1]); gr.addColorStop(0, cssc([92, 150, 214], .62 * A)); gr.addColorStop(1, cssc([150, 208, 250], .8 * A)); ctx.fillStyle = gr; ctx.fill(Q);
  ctx.strokeStyle = cssc(REJ_MT.HONDO, .6 * A); ctx.lineWidth = rejLwMT(.5, s, 1); ctx.stroke(Q);
  ctx.save(); ctx.clip(Q); ctx.strokeStyle = cssc(REJ_MT.LUZ, .8 * A); ctx.lineCap = 'round'; ctx.lineWidth = rejLwMT(.7, s, 1.1);
  for (let j = 0; j < 2; j++) { const p = rejPMT(x - rx * (.42 - j * .5), y, z - rz * (.25 - j * .45)), w = rx * (.3 - j * .1) * s; ctx.beginPath(); ctx.moveTo(p[0] - w, p[1]); ctx.lineTo(p[0] + w, p[1]); ctx.stroke(); }
  if (o.onda) { const [ox, oz] = o.onda; ctx.lineWidth = rejLwMT(.35, s, 1); for (let j = 0; j < 3; j++) { const u = ((t * 1.5 + j / 3) % 1), c = rejPMT(ox, y, oz); ctx.strokeStyle = cssc(REJ_MT.LUZ, .75 * (1 - u) * A); ctx.beginPath(); ctx.ellipse(c[0], c[1], (2 + u * rx * .9) * s, (.6 + u * rz * .8) * s * .5, 0, 0, TAU); ctx.stroke(); } }
  ctx.restore(); }
/* hilos de lluvia que bajan a tirones y gotas quietas por una pared que mira a la cámara (el plano z; x0…x1, y0…y1 en alturas): grises, por fuera */
function rejLluviaParedMT(t, x0, x1, y0, y1, z, n, A) { if (A <= .02 || z - CAM.z < 30) return; const s = PS(z), a = rejPMT(x0, y1, z), b = rejPMT(x1, y0, z); ctx.save(); ctx.beginPath(); ctx.rect(a[0], a[1], b[0] - a[0], b[1] - a[1]); ctx.clip(); ctx.lineCap = 'round';
  ctx.strokeStyle = `rgba(226,234,250,${.6 * A})`; ctx.lineWidth = rejLwMT(.6, s, 1); ctx.beginPath(); const G = [];
  for (let i = 0; i < n; i++) { const v = .1 + hsh(i, 192) * .22, ph = t * v + hsh(i, 193), u = ph % 1, cyc = Math.floor(ph), x = lerp(x0 + 3, x1 - 3, hsh(i + cyc * 3.7, 194)), uu = Math.floor(u * 6) / 6 + sm(clamp((u * 6 % 1) * 1.7)) / 6, y = lerp(y1, y0, uu), len = 7 + hsh(i, 195) * 22, p = rejPMT(x, y, z), q = rejPMT(x + Math.sin(i * 2.3) * 1.4, Math.min(y1, y + len), z);
    ctx.moveTo(p[0], p[1]); ctx.lineTo(q[0], q[1]); G.push(p); }
  ctx.stroke(); ctx.fillStyle = `rgba(244,248,255,${.95 * A})`; ctx.beginPath(); for (const p of G) { ctx.moveTo(p[0], p[1]); ctx.ellipse(p[0], p[1], rejLwMT(.75, s, .9), rejLwMT(1.15, s, 1.2), 0, 0, TAU); } ctx.fill();
  ctx.fillStyle = `rgba(226,236,255,${.5 * A})`; ctx.beginPath(); for (let i = 0; i < n * 1.4; i++) { const p = rejPMT(lerp(x0, x1, hsh(i, 197)), lerp(y0, y1, hsh(i, 198)), z); ctx.rect(p[0], p[1], rejLwMT(.6, s, 1), rejLwMT(.95, s, 1)); } ctx.fill(); ctx.restore(); }

/* =========================== LA PLANTA 30 =========================== */
/* LA ESQUINA DEL PLÁSTICO (la de abajo a la derecha), levantada y doblada hacia la sala como una oreja: e 0…1. Se pinta encima de ventanaPlastTN:
   el hueco que deja (la noche de verdad, sin el velo lechoso, y la lluvia), la sombra de la oreja, la oreja (el revés del plástico, con la cinta
   que se ha llevado pegada, el brillo y el canto blanco) y el pliegue. V = MTV.TREINTA.ventana */
function rejEsquinaMT(t, V, e) { e = clamp(rejNMT(e, 0)); if (e <= .01 || V.z - CAM.z < 30) return; const z = V.z - .7, s = PS(z), Cx = V.x1 + 2, Cy = V.y0 + .6, la = 33 * e, lb = 27 * e, P = (x, y) => rejPMT(x, y, z);
  const tie = (Math.sin(t * 6.3) * .6 + Math.sin(t * 10.7 + 1) * .4) * e, A1 = [Cx - la, Cy], B1 = [Cx, Cy + lb], dx = B1[0] - A1[0], dy = B1[1] - A1[1], L2 = dx * dx + dy * dy || 1, f = ((Cx - A1[0]) * dx + (Cy - A1[1]) * dy) / L2, F = [A1[0] + dx * f, A1[1] + dy * f];
  /* la punta: la esquina, reflejada en el pliegue (no del todo: se queda abombada, y le pesa la cinta) */
  const k = .6 + .04 * tie, T = [F[0] + (F[0] - Cx) * k - 1.2 * e, F[1] + (F[1] - Cy) * k - 3.4 * e + .5 * tie], a1 = P(...A1), b1 = P(...B1), c = P(Cx, Cy), tp = P(...T), nx = -(b1[1] - a1[1]), ny = b1[0] - a1[0], nl = Math.hypot(nx, ny) || 1, ux = nx / nl, uy = ny / nl, sg = (tp[0] - a1[0]) * ux + (tp[1] - a1[1]) * uy > 0 ? 1 : -1;
  ctx.save(); ctx.lineJoin = 'round'; ctx.lineCap = 'round';
  /* 1 · el hueco: el marco y, dentro, la noche y la lluvia que entra */
  ctx.save(); ctx.beginPath(); ctx.moveTo(a1[0], a1[1]); ctx.lineTo(c[0], c[1]); ctx.lineTo(b1[0], b1[1]); ctx.closePath(); ctx.clip();
  ctx.fillStyle = 'rgb(58,62,76)'; ctx.fillRect(a1[0] - 2, b1[1] - 2, c[0] - a1[0] + 4, c[1] - b1[1] + 4);
  { const h0 = P(V.x0 + 4, V.y1), h1 = P(V.x1 - 4, V.y0), g = ctx.createLinearGradient(0, b1[1], 0, c[1]); g.addColorStop(0, 'rgb(8,10,24)'); g.addColorStop(1, 'rgb(22,26,50)'); ctx.fillStyle = g; ctx.fillRect(h0[0], h0[1], h1[0] - h0[0], h1[1] - h0[1]);
    ctx.save(); ctx.beginPath(); ctx.rect(h0[0], h0[1], h1[0] - h0[0], h1[1] - h0[1]); ctx.clip();
    /* dos ventanas encendidas, lejos, y la lluvia, de verdad */
    ctx.fillStyle = 'rgba(214,226,255,.8)'; for (let i = 0; i < 5; i++) { const p = P(Cx - 7 - hsh(i, 61) * 24, Cy + 2 + hsh(i, 62) * 20); ctx.fillRect(p[0], p[1], 1.5 * s, 1.1 * s); }
    ctx.strokeStyle = 'rgba(226,236,255,.75)'; ctx.lineWidth = rejLwMT(.35, s, 1); ctx.beginPath(); for (let i = 0; i < 14; i++) { const u = ((t * (2.2 + hsh(i, 65) * 1.1) + hsh(i, 66)) % 1), x = Cx - 4 - hsh(i, 67) * la * 1.1 + u * 3, y = Cy + lb * 1.2 * (1 - u), p = P(x, y), q = P(x + 1.2, y - 6); ctx.moveTo(p[0], p[1]); ctx.lineTo(q[0], q[1]); } ctx.stroke(); ctx.restore();
    /* el canto del marco, que ahora se ve */
    ctx.fillStyle = 'rgba(150,156,172,.9)'; ctx.fillRect(h1[0], b1[1] - 2, rejLwMT(.9, s, 1), c[1] - b1[1] + 4); ctx.fillRect(a1[0] - 2, h1[1] - rejLwMT(.9, s, 1), c[0] - a1[0] + 4, rejLwMT(.9, s, 1)); }
  ctx.restore();
  /* 2 · la oreja: su camino (los dos bordes libres, curvos) */
  const mid = (p, q, bo) => [(p[0] + q[0]) / 2 + ux * sg * bo * s, (p[1] + q[1]) / 2 + uy * sg * bo * s], m1 = mid(a1, tp, 1.5 * e), m2 = mid(b1, tp, 1.0 * e);
  const oreja = (ox = 0, oy = 0) => { ctx.beginPath(); ctx.moveTo(a1[0] + ox, a1[1] + oy); ctx.quadraticCurveTo(m1[0] - 1.1 * s * e + ox, m1[1] + .8 * s * e + oy, tp[0] + ox, tp[1] + oy); ctx.quadraticCurveTo(m2[0] + .6 * s * e + ox, m2[1] - 1.2 * s * e + oy, b1[0] + ox, b1[1] + oy); ctx.closePath(); };
  const libres = () => { ctx.beginPath(); ctx.moveTo(a1[0], a1[1]); ctx.quadraticCurveTo(m1[0] - 1.1 * s * e, m1[1] + .8 * s * e, tp[0], tp[1]); ctx.quadraticCurveTo(m2[0] + .6 * s * e, m2[1] - 1.2 * s * e, b1[0], b1[1]); };
  /* la sombra que echa en el plástico */
  oreja(-2.2 * s * e, 2.4 * s * e); ctx.fillStyle = 'rgba(10,14,34,.42)'; ctx.fill();
  /* el revés del plástico: lechoso, más claro hacia la punta */
  { const g = ctx.createLinearGradient((a1[0] + b1[0]) / 2, (a1[1] + b1[1]) / 2, tp[0], tp[1]); g.addColorStop(0, 'rgba(150,164,196,.92)'); g.addColorStop(.25, 'rgba(214,224,242,.94)'); g.addColorStop(1, 'rgba(252,253,255,.97)'); oreja(); ctx.fillStyle = g; ctx.fill(); }
  ctx.save(); oreja(); ctx.clip();
  /* la cinta que se ha llevado pegada (por sus dos bordes libres) y el brillo, paralelo al pliegue */
  libres(); ctx.strokeStyle = 'rgba(206,196,160,.6)'; ctx.lineWidth = 7.6 * s * Math.min(1, e * 1.4); ctx.stroke(); libres(); ctx.strokeStyle = 'rgba(120,110,84,.5)'; ctx.lineWidth = rejLwMT(.3, s, .8); ctx.setLineDash([3 * s, 2.2 * s]); ctx.stroke(); ctx.setLineDash([]);
  { const d = Math.hypot(tp[0] - F[0], tp[1] - F[1]) || 1, bx = (a1[0] + b1[0]) / 2 + ux * sg * la * s * (.2 + .03 * tie), by = (a1[1] + b1[1]) / 2 + uy * sg * la * s * (.2 + .03 * tie), hx = (b1[0] - a1[0]) * .34, hy = (b1[1] - a1[1]) * .34;
    ctx.strokeStyle = 'rgba(255,255,255,.9)'; ctx.lineWidth = rejLwMT(1.3, s, 1.2); ctx.beginPath(); ctx.moveTo(bx - hx, by - hy); ctx.lineTo(bx + hx, by + hy); ctx.stroke();
    ctx.strokeStyle = 'rgba(255,255,255,.5)'; ctx.lineWidth = rejLwMT(.5, s, 1); ctx.beginPath(); ctx.moveTo(bx - hx * .7 + ux * sg * 2.6 * s, by - hy * .7 + uy * sg * 2.6 * s); ctx.lineTo(bx + hx * .7 + ux * sg * 2.6 * s, by + hy * .7 + uy * sg * 2.6 * s); ctx.stroke(); }
  ctx.restore();
  /* el canto: un filo oscuro y el canto blanco; y el pliegue (una raya de luz y su sombra) */
  libres(); ctx.strokeStyle = 'rgba(10,16,40,.55)'; ctx.lineWidth = rejLwMT(1.25, s, 2.4); ctx.stroke(); libres(); ctx.strokeStyle = 'rgb(255,255,255)'; ctx.lineWidth = rejLwMT(.9, s, 1.6); ctx.stroke();
  ctx.strokeStyle = 'rgba(14,20,44,.55)'; ctx.lineWidth = rejLwMT(.8, s, 1.6); ctx.beginPath(); ctx.moveTo(a1[0] - ux * sg * .7 * s, a1[1] - uy * sg * .7 * s); ctx.lineTo(b1[0] - ux * sg * .7 * s, b1[1] - uy * sg * .7 * s); ctx.stroke();
  ctx.strokeStyle = 'rgba(244,248,255,.92)'; ctx.lineWidth = rejLwMT(.45, s, 1.1); ctx.beginPath(); ctx.moveTo(a1[0], a1[1]); ctx.lineTo(b1[0], b1[1]); ctx.stroke();
  /* el destello de la punta */
  { const r = rejLwMT(1.1, s, 1.6) * (1 + .25 * tie); ctx.fillStyle = 'rgba(255,255,255,.95)'; ctx.beginPath(); ctx.moveTo(tp[0] - r * 2.2, tp[1]); ctx.lineTo(tp[0], tp[1] - r * .55); ctx.lineTo(tp[0] + r * 2.2, tp[1]); ctx.lineTo(tp[0], tp[1] + r * .55); ctx.closePath(); ctx.fill(); ctx.beginPath(); ctx.moveTo(tp[0], tp[1] - r * 2.2); ctx.lineTo(tp[0] + r * .55, tp[1]); ctx.lineTo(tp[0], tp[1] + r * 2.2); ctx.lineTo(tp[0] - r * .55, tp[1]); ctx.closePath(); ctx.fill(); }
  ctx.restore(); }
/* dos cajas de folios, una encima de otra (finCajasTN) */
function rejCajasMT(x, z, h) { if (typeof finCajasTN === 'function') return finCajasTN(x, z, h); if (z - 20 - CAM.z < 20) return; for (let k = 0; k < 2; k++) box3({ x0: x - 24 + k * 2, x1: x + 24 + k * 2, y0: -h * (k + 1) / 2, y1: -h * k / 2, z0: z - 20, z1: z + 20 }, { front: [224, 220, 208], top: [240, 236, 226], left: [188, 184, 172], right: [196, 192, 180] }); }
/* LA LUZ DE LA CALLE QUE ENTRA POR EL PLÁSTICO, en tres trozos. Lo que puede quedar detrás de alguien se pinta EN LA LISTA, antes del velo de la noche
   (más fuerte, porque el velo se lo come): el paño, que es lo más claro de la sala (rejPanoMT), y la mancha de la ventana en la moqueta (rejManchaMT:
   solo el trozo de ventana que no tapa la cafetera). Después del velo, lo que es aire: los halos y el polvo que flota en el haz (rejLuzTreintaMT) */
const REJ_HAZ_MT = [.42, 1.5, -1];
function rejPanoMT(V, k) { if (k <= .02 || V.z - CAM.z < 40) return; const a = rejPMT(V.x0 + 4, V.y1, V.z), b = rejPMT(V.x1 - 4, V.y0, V.z), g = ctx.createLinearGradient(0, a[1], 0, b[1]); g.addColorStop(0, `rgba(120,132,170,${Math.min(1, .48 * k)})`); g.addColorStop(1, `rgba(170,182,214,${Math.min(1, .72 * k)})`);
  ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.fillStyle = g; ctx.fillRect(a[0], a[1], b[0] - a[0], b[1] - a[1]); ctx.restore(); }
function rejManchaMT(V, k, xIzq) { if (k <= .02) return; const d = REJ_HAZ_MT, xa = Math.max(V.x0 + 4, xIzq), xb = V.x1 - 4, k1 = V.y1 / d[1], k0 = V.y0 / d[1], F = [[xa + d[0] * k0, -.35, V.z + d[2] * k0], [xb + d[0] * k0, -.35, V.z + d[2] * k0], [xb + d[0] * k1, -.35, V.z + d[2] * k1], [xa + d[0] * k1, -.35, V.z + d[2] * k1]], Qf = poly3(F); if (!Qf) return;
  const p = PJ(...F[0]), q = PJ(...F[3]), g = ctx.createLinearGradient(0, p[1], 0, q[1]); g.addColorStop(0, `rgba(168,180,214,${Math.min(1, .24 * k)})`); g.addColorStop(1, `rgba(168,180,214,${Math.min(1, .07 * k)})`); ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.fillStyle = g; ctx.fill(Qf); ctx.restore(); }
function rejLuzTreintaMT(t, V, k, xIzq) { if (k <= .02 || V.z - CAM.z < 40) return; const s = PS(V.z), a = rejPMT(V.x0 + 4, V.y1, V.z), b = rejPMT(V.x1 - 4, V.y0, V.z), zk = Math.min(1, 3.4 / Math.max(.5, s)), d = REJ_HAZ_MT, xa = Math.max(V.x0 + 4, xIzq), xb = V.x1 - 4;
  ctx.save(); ctx.globalCompositeOperation = 'lighter';
  const halo = (x, y, r, al) => { const g = ctx.createRadialGradient(x, y, 0, x, y, r); g.addColorStop(0, `rgba(170,182,214,${al})`); g.addColorStop(.45, `rgba(170,182,214,${al * .42})`); g.addColorStop(1, 'rgba(170,182,214,0)'); ctx.fillStyle = g; ctx.fillRect(x - r, y - r, 2 * r, 2 * r); };
  /* un solo halo, bajo la ventana (cada degradado radial grande cuesta unos 3 ms sin GPU) */
  { const p = rejPMT(V.x1 - 50, 50, V.z - 40); halo(p[0], p[1], 200 * s, .3 * k * zk); }
  ctx.fillStyle = `rgba(206,216,240,${.5 * Math.min(1, k)})`; ctx.beginPath(); for (let i = 0; i < 24; i++) { const u = hsh(i, 1.7), v = hsh(i, 2.9), w = (hsh(i, 3.3) + t * .012 * (hsh(i, 4.1) - .5) + 1) % 1, yy = lerp(V.y0, V.y1, v), kk = yy / d[1] * w, x = lerp(xa, xb, u) + d[0] * kk + Math.sin(t * .4 + i) * 6, y = yy - d[1] * kk + Math.sin(t * .3 + i * 2) * 4, z = V.z - 3 + d[2] * kk; if (z - CAM.z < 30) continue;
    if (.5 + .5 * Math.sin(t * 2.1 + i * 1.7) < .35) continue; const p = rejPMT(x, y, z), r = rejLwMT(.55, PS(z), 1); ctx.rect(p[0] - r / 2, p[1] - r / 2, r, r); } ctx.fill(); ctx.restore(); }
function treintaMT(t, o = {}) { const Q = MTV.TREINTA, V = Q.ventana, ve = o.ventana || {}, caf = o.cafetera || {}, gris = rejNMT(o.gris, .9), luz = clamp(rejNMT(o.luz, 1), 0, 1.5), noche = clamp(rejNMT(o.noche, .84));
  const [HX, HY] = Q.agujero, zP = V.z - 1, esq = clamp(rejNMT(ve.esquina, 0)), cho = clamp(rejNMT(ve.chorro, 0)), ag = clamp(rejNMT(ve.agujero, 1)), ll = clamp(rejNMT(ve.lluvia, 1)), vi = rejNMT(ve.viento, .5), kCh = clamp(rejNMT(o.charco, 0)), hC = Q.altoCajas ?? 62;
  const cae = [Q.cae[0], 0, Math.min(Q.cae[1], REJ_MT.CAE_Z)], derrame = [cae[0], 111.4, 985.4], charco = [cae[0] + 14, 0, cae[2] - 9], cajas = o.cajas === false ? null : Array.isArray(o.cajas) ? o.cajas : Q.cajas, KX = OF.CAFE.x, KZ = OF.CAFE.z;
  const R = { agujero: [HX, HY, zP], esquina: [V.x1, V.y0, zP], derrame, cae, charco, cajas: cajas ? [cajas[0], hC, cajas[1]] : null, cafetera: [KX, 62, KZ - 35], piloto: [KX, 110, KZ - 31] };
  const libres = o.mesas === false ? null : REJ_MT.LIBRES.concat(o.libres || []), skip = (x, z) => !libres || libres.some(([a, b]) => a === x && b === z);
  /* con la esquina levantada, la lámina se queda floja */
  const hin = Number.isFinite(ve.hincha) ? ve.hincha : clamp((.2 + .64 * Math.sin(t * .9) + .3 * Math.sin(t * 2.3 + 1) * Math.sin(t * .37 + .5)) * (.45 + vi) * (1 - .35 * ag), -1, 1) * (1 - .8 * esq);
  drawOficina(t, { hour: o.hour ?? 2.5, night: noche, power: 0, screens: 0, emp: 0, pour: clamp(caf.sirve ?? 0), skip, items: put_ => {
    put_(999.6, () => { if (typeof ventanaPlastTN === 'function') ventanaPlastTN(t, { agujero: ag, lluvia: ll, hx: HX, hy: HY, viento: vi, night: 1, avion: ve.avion ?? false, hincha: hin });
      /* la claridad de la calle en el paño y la lluvia, por fuera */ rejPanoMT(V, luz); rejLluviaParedMT(t, V.x0 + 5, V.x1 - 5, V.y0 + 1, V.y1 - 1, V.z - .6, 26, ll); rejEsquinaMT(t, V, esq); });
    put_(998, () => rejManchaMT(V, luz, KX + 46));
    /* las mesas, como las dejaron: los folios y el sello, quietos */
    if (libres) { let i = 0; for (const z of OF.ROWS) for (const x of OF.COLS) { i++; if (skip(x, z)) continue; const n = 4 + (i % 4); put_(z - 36, () => { if (typeof ssPapeles === 'function') ssPapeles(x - 20, 56, z - 2, n); if (typeof ssSello === 'function') ssSello(x + 30, 56, z - 2, 1); }); } }
    if (cajas) put_(cajas[1] + 1, () => rejCajasMT(cajas[0], cajas[1], hC));
    if (o.items) o.items(put_, t);
  }, fx: () => {
    rejLuzTreintaMT(t, V, luz, KX + 46);
    /* el vapor de la cafetera (sale del vasito) */
    { const v = clamp(caf.vapor ?? 0); if (v > .02 && typeof humoSube === 'function') humoSube(t, KX, -68, KZ - 35, { n: 6, per: 2.4, h: 44, r: 11, wx: 7, a: .42 * v, col: [222, 228, 240], seed: 31 }); }
    if (o.fx) o.fx(t); } });
  rejGrisMT(gris);
  /* ----- EN COLOR: el piloto de la cafetera (pequeño), el charco, el agua que entra y las gotas del agujerito ----- */
  rejColorMT(t, o, () => {
    { const p = clamp(caf.piloto ?? 1); if (p > .02 && KZ - 31 - CAM.z > 20) { const c = rejPMT(KX, 110, KZ - 31.4), s = PS(KZ - 31), late = .86 + .14 * Math.sin(t * 2.2) * Math.sin(t * .7 + 1), r = 30 * s;
        ctx.save(); ctx.globalCompositeOperation = 'lighter'; const g = ctx.createRadialGradient(c[0], c[1], 0, c[0], c[1], r); g.addColorStop(0, `rgba(255,60,44,${.34 * p * late})`); g.addColorStop(.4, `rgba(255,50,40,${.1 * p * late})`); g.addColorStop(1, 'rgba(255,50,40,0)'); ctx.fillStyle = g; ctx.fillRect(c[0] - r, c[1] - r, 2 * r, 2 * r); ctx.restore();
        ctx.fillStyle = cssc(mixc([96, 30, 30], [255, 64, 48], p * late)); ctx.beginPath(); ctx.arc(c[0], c[1], rejLwMT(5.2, s, 1.6), 0, TAU); ctx.fill(); ctx.fillStyle = `rgba(255,214,200,${.8 * p})`; ctx.beginPath(); ctx.arc(c[0] - 1.6 * s, c[1] - 1.6 * s, rejLwMT(1.5, s, .7), 0, TAU); ctx.fill(); } }
    const enSuelo = cho > .02 && !ve.hasta, llega = { v: false };
    /* el hilo: del hueco de la esquina, por el alféizar, a su canto; y de ahí, abajo */
    if (cho > .02 && esq > .3) { const s = PS(derrame[2]), a = rejPMT(V.x1 - 9, V.y0 + 1.6, V.z - 1), b = rejPMT(derrame[0] - 3, 112.5, 996), c = rejPMT(derrame[0], 112.2, derrame[2]), e0 = ve.desde != null ? t - ve.desde + .22 : 9;
      if (e0 > 0) { const u = clamp(e0 / .22); ctx.save(); ctx.lineCap = 'round'; ctx.lineJoin = 'round'; const tr = () => { ctx.beginPath(); ctx.moveTo(a[0], a[1]); ctx.quadraticCurveTo(b[0], b[1], lerp(a[0], c[0], u), lerp(a[1], c[1], u)); };
        tr(); ctx.strokeStyle = cssc(REJ_MT.HONDO, .4 * cho); ctx.lineWidth = rejLwMT(.9, s, 2); ctx.stroke(); tr(); ctx.strokeStyle = cssc(REJ_MT.AGUA, .9 * cho); ctx.lineWidth = rejLwMT(.5, s, 1.2); ctx.stroke();
        /* el agua que se remansa en el rincón del hueco */ ctx.fillStyle = cssc(REJ_MT.AGUA, .85 * cho); ctx.beginPath(); ctx.ellipse(a[0] - 1.5 * s, a[1] + .2 * s, 4.2 * s, .7 * s, 0, 0, TAU); ctx.fill(); ctx.fillStyle = cssc(REJ_MT.LUZ, .9 * cho); ctx.beginPath(); ctx.ellipse(a[0] - 2.4 * s, a[1], 1.6 * s, .28 * s, 0, 0, TAU); ctx.fill(); ctx.restore(); }
      const C = chorroMT(t, derrame, ve.hasta || cae, { caudal: cho, desde: ve.desde, salpica: ve.salpica ?? (ve.hasta ? .6 : 1), anillo: !ve.hasta, arco: .5 }); llega.v = C.llega;
      /* lo que salpica el viento por el hueco */
      for (let i = 0; i < 7; i++) { const ph = (t * (1.3 + hsh(i, 81) * .8) + hsh(i, 82)) % 1, e = ph * .5, x = V.x1 - 6 - hsh(i, 83) * 18 - 26 * e, y = V.y0 + 3 + hsh(i, 84) * 12 + 10 * e - 240 * e * e, p = rejPMT(x, y, V.z - 6 - 30 * e), r = rejLwMT(.36, s, 1); ctx.fillStyle = cssc(i % 2 ? REJ_MT.AGUA : REJ_MT.LUZ, .9 * cho * (1 - ph)); ctx.beginPath(); ctx.ellipse(p[0], p[1], r * .8, r * 1.2, .5, 0, TAU); ctx.fill(); } }
    charcoMT(t, charco[0], charco[2], kCh, { onda: enSuelo && llega.v ? [cae[0], cae[2] - 3] : null });
    /* las gotas del agujerito */
    if (ve.gotas && ag > .3) { const de = [HX, HY - 1.2, zP - .5], a = ve.plic || [HX, 112.3, 993]; for (const tg of ve.gotas) if (t > tg - .85 && t < tg + .5) gotaMT(t, tg, de, a, {}); }
  });
  return R; }

/* =========================== LA PLANTA 100 =========================== */
/* el vaso con el clavel: el de H (vasoMT) o, de reserva, el de la película anterior */
function rejVasoMT(x, y, z, o = {}) { if (typeof vasoMT === 'function') return vasoMT(x, y, z, o) || { flor: [x, y + 26, z] };
  if (typeof valVasoNC === 'function' && o.clavel !== false) return valVasoNC(x, y, z, { t: o.t, mustio: o.mustio ?? .55, endereza: o.endereza, fino: o.fino, lado: o.lado, nivel: o.nivel ?? .12, k: o.k, a: o.a });
  if (typeof vasoClavelCV === 'function') vasoClavelCV(x, y, z, { nivel: o.nivel ?? .12 }); return { flor: [x, y + 26, z] }; }
function rejPetalosMT(x, y, z, n) { if (!n) return; if (typeof petalosMT === 'function') return petalosMT(x, y, z, n); if (z - CAM.z < 15) return; const s = PS(z);
  for (let i = 0; i < n; i++) { const p = rejPMT(x + i * 3.6 + hsh(i, 96) * 2, y + .3, z - (i % 2) * 2); ctx.save(); ctx.translate(p[0], p[1]); ctx.rotate(hsh(i, 97) * 3); ctx.fillStyle = 'rgb(206,30,48)'; ctx.beginPath(); ctx.ellipse(0, 0, 1.7 * s, .7 * s, 0, 0, TAU); ctx.fill(); ctx.fillStyle = 'rgba(246,104,110,.8)'; ctx.beginPath(); ctx.ellipse(.2 * s, -.1 * s, .8 * s, .3 * s, 0, 0, TAU); ctx.fill(); ctx.restore(); } }
/* la caja de archivo de Blas (la de H, o una de reserva: cartón gris con su tapa y su etiqueta) */
function rejCajaMT(x, z, alto) { if (typeof cajaBlasMT === 'function') return cajaBlasMT(x, z, { alto }); if (z - 16 - CAM.z < 20) return; if (typeof sombraContacto === 'function') sombraContacto(x - 22, x + 22, z - 16, z + 16, { r: 9, a: .4 });
  box3({ x0: x - 21, x1: x + 21, y0: -(alto - 6), y1: 0, z0: z - 15, z1: z + 15 }, { front: [176, 168, 150], top: [196, 188, 170], left: [150, 142, 126], right: [156, 148, 132] });
  box3({ x0: x - 22.5, x1: x + 22.5, y0: -alto, y1: -(alto - 7), z0: z - 16.5, z1: z + 16.5 }, { front: [150, 142, 124], top: [202, 194, 176], left: [128, 120, 104], right: [134, 126, 110] });
  { const a = PJ(x - 9, -(alto - 12), z - 15.2), b = PJ(x + 9, -(alto - 21), z - 15.2); ctx.fillStyle = 'rgb(236,232,220)'; ctx.fillRect(a[0], a[1], b[0] - a[0], b[1] - a[1]); ctx.fillStyle = 'rgba(70,70,80,.7)'; ctx.fillRect(a[0] + (b[0] - a[0]) * .15, a[1] + (b[1] - a[1]) * .4, (b[0] - a[0]) * .7, Math.max(1 / U, (b[1] - a[1]) * .16)); } }
function cienMT(t, o = {}) { const C = MTV.CIEN, M = CLB.MESA, top = -M.top, gris = rejNMT(o.gris, .9), ll = clamp(rejNMT(o.lluvia, 1)), V = typeof FIN_SV !== 'undefined' ? FIN_SV.V : { x: 699, z0: 608, z1: 1000, y0: 12, y1: 300 };
  const dv = o.vaso === undefined || o.vaso === true ? 'mesa' : o.vaso, pv = !dv ? null : Array.isArray(dv) ? dv : dv === 'suelo' ? [C.suelo.vaso[0], 0, C.suelo.vaso[1]] : [C.vasoMesa[0], top, C.vasoMesa[1]];
  const enMesa = !!pv && Math.abs(pv[1] - top) < 1 && Math.hypot(pv[0] - M.x, pv[2] - M.z) < M.r + 2, zV = !pv ? 0 : enMesa ? M.z - M.r - 1.2 : pv[2] - .4, cj = !o.caja ? null : Array.isArray(o.caja) ? o.caja : C.caja, hCj = C.altoCaja ?? 34;
  const si = o.silla === false ? null : { giro: -.5, x: 655, z: 876, ...(typeof o.silla === 'object' ? o.silla : {}) }, cl = { t, ...(o.clavel || {}) }, ord = [C.orden[0], top, C.orden[1]];
  const R = { vaso: pv, flor: pv ? [pv[0], pv[1] + 26, pv[2]] : null, boca: pv ? [pv[0], pv[1] + 12, pv[2]] : null, orden: ord, mesa: { x: M.x, z: M.z, r: M.r, top }, caja: [(cj || C.caja)[0], hCj, (cj || C.caja)[1]] };
  const vaso = () => { if (!pv) return; const F = rejVasoMT(pv[0], pv[1], pv[2], cl); if (F && F.flor) R.flor = F.flor; if (F && F.boca) R.boca = F.boca; }, petalos = () => { if (pv && o.petalosMesa) rejPetalosMT(pv[0] + 8.5, pv[1], pv[2] - 1, o.petalosMesa); };
  /* las sillas del Club que se quedan (la cuarta nunca está) */
  const S0 = CLB.SILLAS, keep = o.sillasClub === false ? [] : o.sillasClub || [1, 2], lS = clamp(o.luzSuelo ?? (dv === 'suelo' ? .6 : 0)); CLB.SILLAS = S0.filter((_, i) => i < 3 && keep.includes(i));
  try { drawClubCB(t, { lamp: o.lamp ?? 1, barra: o.barra ?? .5, silla: 0, items: put_ => {
    put_(CLB.ZB - 1, () => { if (typeof finVentanalSV === 'function') finVentanalSV(t); if (ll > .02 && typeof finLluviaCristalTN === 'function') { ctx.globalAlpha = ll; finLluviaCristalTN(t, V); ctx.globalAlpha = 1; } if (o.luces != null && typeof proLucesCV === 'function') proLucesCV(t, clamp(o.luces)); });
    if (typeof firHuecoSV === 'function') put_(CLB.ZB - 2, () => firHuecoSV(0));
    if (si && typeof sillaDireccionMN === 'function') put_(si.z + 4, () => sillaDireccionMN(t, si.x, si.z, { giro: si.giro, dir: 1 }));
    if (o.orden !== false) put_(M.z - M.r - 1, () => { if (typeof ordenTonerTN === 'function') ordenTonerTN(ord[0], top, ord[2], 1.6, { rot: .08, brillo: false }); });
    if (cj) put_(cj[1] + 17, () => rejCajaMT(cj[0], cj[1], hCj));
    if (pv) put_(zV, () => { vaso(); petalos(); });
    if (o.items) o.items(put_, t);
  }, fx: () => { /* la luz de la ciudad, que entra por el ventanal */
    if (typeof luzVentana === 'function') luzVentana(t, { pts: [[V.x, -V.y1, V.z0], [V.x, -V.y1, V.z1], [V.x, -V.y0, V.z1], [V.x, -V.y0, V.z0]], dir: [-1, .8, .04], col: [150, 172, 236], a: .1, dust: 30 });
    { const zm = (V.z0 + V.z1) / 2, p = PJ(V.x, -150, zm), s = PS(zm), k = Math.min(1, 1.5 / s); LGT(p[0], p[1], Math.min(640, 300 * s), '150,172,236', .2 * k); }
    /* un poco de claridad en la moqueta, delante de la mesa (donde pasa todo desde las dos de la mañana) */
    if (lS > .02) { const [sx, sz] = C.suelo.vaso, p = PJ(sx - 10, -24, sz + 10), s = PS(sz), r = 250 * s, g = ctx.createRadialGradient(p[0], p[1], 0, p[0], p[1], r), al = .2 * lS * Math.min(1, 3.6 / s); g.addColorStop(0, `rgba(190,196,220,${al})`); g.addColorStop(.5, `rgba(190,196,220,${al * .4})`); g.addColorStop(1, 'rgba(190,196,220,0)'); ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.fillStyle = g; ctx.fillRect(p[0] - r, p[1] - r, 2 * r, 2 * r); ctx.restore(); }
    if (o.fx) o.fx(t); } }); } finally { CLB.SILLAS = S0; }
  rejGrisMT(gris);
  rejColorMT(t, o, () => { if (pv && o.vasoColor !== false) { vaso(); petalos(); } });
  return R; }

/* =========================== LA PARADA =========================== */
/* la lluvia de la calle, en el mundo: una cortina de hilos a la profundidad z (se pinta en su sitio de la lista: lo de delante la tapa) */
function rejLluviaCalleMT(t, k, z, n, sd, A = 1) { if (k <= .02 || z - CAM.z < 60) return; const s = PS(z), xa = CAM.x + (-SW / 2 - CAM.tx) / s - 60, xb = CAM.x + (SW / 2 - CAM.tx) / s + 60, hT = Math.max(200, -(CAM.y + (-520 - CAM.ty) / s)), sp = hT + 80, m = Math.round(n * k);
  ctx.strokeStyle = `rgba(214,222,238,${.3 * A})`; ctx.lineWidth = rejLwMT(.7, s, 1); ctx.lineCap = 'round'; ctx.beginPath();
  for (let i = 0; i < m; i++) { const v = 1000 + hsh(i, sd) * 500, d = t * v + hsh(i, sd + 1) * sp, cyc = Math.floor(d / sp), y = hT - (d % sp), x = lerp(xa, xb, hsh(i + cyc * 7.31, sd + 2)), len = 34 + hsh(i, sd + 3) * 40, p = rejPMT(x, y, z), q = rejPMT(x + len * .14, y + len, z); if (y + len < 0) continue; ctx.moveTo(p[0], p[1]); ctx.lineTo(q[0], q[1]); }
  ctx.stroke(); }
/* las gotas en el suelo: aros que se abren en la acera y en la calzada (entre z0 y z1) */
function rejAnillosMT(t, k, z0, z1, n) { if (k <= .02) return; ctx.lineWidth = Math.max(1 / U, .9); const m = Math.round(n * k);
  for (let i = 0; i < m; i++) { const per = .45 + hsh(i, 171) * .5, ph = t / per + hsh(i, 172), u = ph % 1, cyc = Math.floor(ph); if (u > .7) continue; const e = u / .7, z = lerp(z0, z1, hsh(i + cyc * 7.3, 174)); if (z - CAM.z < 60) continue; const s = PS(z), x = CAM.x + ((hsh(i + cyc * 13.1, 173) - .5) * (SW + 80) - CAM.tx) / s, y = z > RJ.ZR0 && z < RJ.ZR1 ? -8 : 0, p = rejPMT(x, y, z), r = (3 + 9 * e) * s;
    ctx.strokeStyle = `rgba(220,228,244,${.5 * (1 - e)})`; ctx.beginPath(); ctx.ellipse(p[0], p[1], r, r * .3, 0, 0, TAU); ctx.stroke(); } }
/* el techo de la marquesina (la de drawRJ es un dibujo plano): una losa que vuela hacia la cámara, con su canto y el goteo del borde; debajo, seco */
function rejMarquesinaMT(t, x, z, ll) { const w = 214, y = 247, z0 = z - 76; if (z0 - CAM.z < 30) return;
  { const P = poly3([[x - w, -.4, z0 + 6], [x + w, -.4, z0 + 6], [x + w, -.4, z], [x - w, -.4, z]]); if (P) { ctx.fillStyle = 'rgba(210,208,200,.1)'; ctx.fill(P); } }
  box3({ x0: x - w, x1: x + w, y0: -(y + 9), y1: -y, z0, z1: z + 2 }, { front: [84, 88, 98], bottom: [44, 48, 58], left: [70, 74, 84], right: [70, 74, 84], top: [110, 114, 124] });
  { const a = PJ(x - w, -(y + 9), z0), b = PJ(x + w, -(y + 5.4), z0); ctx.fillStyle = 'rgba(214,222,236,.45)'; ctx.fillRect(a[0], a[1], b[0] - a[0], Math.max(1 / U, b[1] - a[1])); }
  if (ll <= .02) return; const s = PS(z0), n = 15; for (let i = 0; i < n; i++) { const per = .6 + hsh(i, 61) * .8, u = ((t / per + hsh(i, 62)) % 1), xx = x - w + 8 + (i + hsh(i, 63) * .6) * (2 * w - 16) / n; if (hsh(i, 64) > ll) continue;
    if (u < .25) { const p = PJ(xx, -(y - 1 - u * 6), z0); ctx.fillStyle = 'rgba(214,228,250,.9)'; ctx.fillRect(p[0] - .7 * s, p[1], 1.4 * s, (1.5 + u * 8) * s); }
    else { const e = (u - .25) / .75, yy = (y - 4) * (1 - e * e); if (e < .94) { const p = PJ(xx, -yy, z0); ctx.fillStyle = 'rgba(214,228,250,.85)'; ctx.fillRect(p[0] - .7 * s, p[1] - 5 * s, 1.4 * s, 6 * s); }
      else { const p = PJ(xx, 0, z0), kk = (e - .94) / .06; ctx.strokeStyle = `rgba(220,232,250,${.7 * (1 - kk)})`; ctx.lineWidth = Math.max(1 / U, .6 * s); ctx.beginPath(); ctx.ellipse(p[0], p[1], (2 + kk * 7) * s, (.7 + kk * 2.2) * s, 0, 0, TAU); ctx.stroke(); } } } }
function paradaMT(t, o = {}) { const P = MTV.PARADA, B = REJ_MT.BUS, L = typeof SSX !== 'undefined' && SSX.busR ? SSX.busR.L : 1100, ll = clamp(rejNMT(o.lluvia, 1), 0, 1.5), gris = rejNMT(o.gris, .88), b = o.bus || null, [mx, mz] = P.marquesina;
  /* el siete: parado, con el centro de su puerta en B.puerta; llega por la izquierda frenando; se va por la derecha */
  const bz = b && b.z != null ? b.z : B.z, xP = B.puerta - L / 2 + 86, uL = b ? clamp(rejNMT(b.llega, 1)) : 1, uS = b ? clamp(rejNMT(b.sale, 0)) : 0;
  const bx = !b ? xP : b.x != null ? b.x : xP - 1900 * (1 - uL) * (1 - uL) + 2700 * uS * uS * (.4 + .6 * uS), anda = b ? b.v ?? ((uL < 1 || uS > 0) ? 480 : 0) : 0, x0 = bx - L / 2, frente = x0 + L, px = x0 + L - 86, bob = anda ? Math.sin(t * 9) * .8 : 0, door = b ? clamp(rejNMT(b.puerta, 0)) : 0;
  const G = b ? { x: bx, z: bz, x0, L, frente, puerta: px, bob, ventanilla: [frente - 235, 231, bz - 1.2] } : null, txt = o.letrero === undefined ? '7  REJILLA' : o.letrero;
  const letrero = () => { if (G && txt && typeof iniLetreroCV === 'function') iniLetreroCV(x0, bz, L, 1, txt, bob); };
  const R = { escalon: [px, 44, bz - 2], puerta: [px, 0, RJ.ZR0 - 16], marquesina: [mx, 0, mz], bus: G };
  drawRJ(t, { night: 1, power: o.power ?? .6, cars: false, walkers: false, wet: o.charcos ?? .7, rain: clamp(ll), bill2: 'no', items: put_ => {
    /* la lluvia, en tres cortinas: al fondo, sobre la calzada (detrás de la marquesina) y delante de la cámara */
    put_(1240, () => rejLluviaCalleMT(t, ll, 1240, 150, 11, .8)); put_(bz - 46, () => { rejLluviaCalleMT(t, ll, bz - 46, 110, 21, 1); rejAnillosMT(t, ll, 640, 1080, 34); }); put_(300, () => rejLluviaCalleMT(t, ll, 330, 34, 31, .7));
    put_(mz - 36, () => rejMarquesinaMT(t, mx, mz + 40, ll));
    if (G) put_(bz, () => { if (typeof ssBus !== 'function') return; ssBus(t, bx, bz, { dir: 1, door, v: anda, lights: b.luces ?? 1, inside: b.dentro ?? .62, night: true }); letrero();
      /* el escalón: el suelo del autobús, con su canto, y el pasamanos */
      if (door > .05) { const a = PJ(px - 28 * door, -52, bz - 1.2), c = PJ(px + 28 * door, -44, bz - 1.2), s = PS(bz); ctx.fillStyle = 'rgb(112,104,92)'; ctx.fillRect(a[0], a[1], c[0] - a[0], c[1] - a[1]); ctx.fillStyle = 'rgb(226,206,120)'; ctx.fillRect(a[0], c[1] - 1.6 * s, c[0] - a[0], 1.6 * s);
        ctx.fillStyle = 'rgba(30,26,24,.5)'; ctx.fillRect(a[0], a[1] - 1 * s, c[0] - a[0], 1 * s); if (door > .7) { const h0 = PJ(px + 22, -64, bz - 1.2), h1 = PJ(px + 22, -190, bz - 1.2); ctx.strokeStyle = 'rgb(206,198,170)'; ctx.lineWidth = Math.max(1 / U, 1.5 * s); ctx.beginPath(); ctx.moveTo(h0[0], h0[1]); ctx.lineTo(h1[0], h1[1]); ctx.stroke(); } }
      if (b.encima) b.encima(G); });
    if (o.items) o.items(put_, t);
  }, fx: o.fx });
  rejGrisMT(gris);
  rejColorMT(t, o, () => letrero());
  return R; }

/* =========================== LA TORRE =========================== */
/* la ventana de la planta 30 en la fachada (la del plástico): pálida y mate entre los cristales negros; con su cinta. p0, s: el origen y la escala de la pintura de la Torre */
function rejVentana30MT(t, k) { if (typeof TORREX_MN === 'undefined' || !TORREX_MN.G || !TORREX_MN.G.vent) return null; const T = TORRE_MN;
  if (!REJ_MT.v30) REJ_MT.v30 = TORREX_MN.G.vent.find(v => v.f === T.V30[0] - 1 && v.c === T.V30[1]) || TORREX_MN.G.vent[0];
  const v = REJ_MT.v30, p0 = PJ(T.X, 0, T.Z), s = PS(T.Z), X = x => p0[0] + x * s, Y = y => p0[1] + y * s, xl = X(v.p[6]), xr = X(v.p[4]), yt = Y(v.yt), yb = Y(v.yb), w = xr - xl, h = yb - yt, cx = (xl + xr) / 2, cy = (yt + yb) / 2;
  ctx.save(); const g = ctx.createLinearGradient(xl, yt, xr, yb); g.addColorStop(0, `rgba(150,160,186,${.95 * k})`); g.addColorStop(.5, `rgba(196,204,224,${.95 * k})`); g.addColorStop(1, `rgba(128,138,166,${.95 * k})`); ctx.fillStyle = g; ctx.fillRect(xl, yt, w, h);
  if (w * U > 14) { ctx.strokeStyle = `rgba(206,196,160,${.9 * k})`; ctx.lineWidth = Math.max(1 / U, w * .045); ctx.strokeRect(xl, yt, w, h); ctx.strokeStyle = `rgba(255,255,255,${.6 * k})`; ctx.lineWidth = Math.max(1 / U, w * .02); ctx.beginPath(); ctx.moveTo(xl + w * .16, yb - h * .16); ctx.quadraticCurveTo(xl + w * .2, yt + h * .2, xl + w * .56, yt + h * .14); ctx.stroke(); }
  ctx.globalCompositeOperation = 'lighter'; const r = Math.max(w * 2.6, 22), gr = ctx.createRadialGradient(cx, cy, 0, cx, cy, r); gr.addColorStop(0, `rgba(170,184,220,${.34 * k})`); gr.addColorStop(1, 'rgba(170,184,220,0)'); ctx.fillStyle = gr; ctx.fillRect(cx - r, cy - r, 2 * r, 2 * r); ctx.restore();
  const q = toPx([cx, cy]); return [q[0] / W, q[1] / H]; }
function torreMT(t, o = {}) { const planta = o.planta ?? 100, hora = o.hora === 'alba' ? 'alba' : 'noche', ll = clamp(rejNMT(o.lluvia, 1), 0, 1.5), R = { ventana: [.5, .2] }, hay = typeof drawTorreMN === 'function' && typeof TORRE_MN !== 'undefined';
  if (hay) { const T = TORRE_MN, v = T.ventana(T.V30[0], T.V30[1]); camSet(o.cam || (planta === 30 ? T.enc(v[0] - 30, v[1] - 250, .62, 0, 0) : T.enc(T.X + 150, -3120, .13, 0, -10))); fill('#000');
    drawTorreMN(t, { hora, planta100: planta === 100 ? 1 : 0, luces: o.luces ?? (hora === 'alba' ? .06 : 0), items: o.items, fx: () => {
      if (planta === 100) { if (typeof finResplandorSV === 'function') finResplandorSV(t, o.k ?? (hora === 'alba' ? 1.5 : 1.1), 0); if (typeof finPlanta100SV === 'function') { const B = finPlanta100SV(), q = toPx([(B.a[0] + B.b[0]) / 2, (B.a[1] + B.d[1]) / 2]); R.ventana = [q[0] / W, q[1] / H]; } }
      else R.ventana = rejVentana30MT(t, o.k ?? 1) || R.ventana;
      if (o.fx) o.fx(t); } }); }
  else { camSet({ x: 0, y: -150, z: 0, zoom: 1, tx: 0, ty: 0 }); fill('#000'); ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.fillStyle = 'rgb(14,16,34)'; ctx.fillRect(0, 0, W, H); ctx.fillStyle = 'rgb(30,34,52)'; ctx.fillRect(W * .4, H * .12, W * .2, H * .88); ctx.fillStyle = 'rgb(255,226,150)'; ctx.fillRect(W * .4, planta === 30 ? H * .7 : H * .12, W * (planta === 30 ? .02 : .2), H * .03); ctx.restore(); T0(); }
  if (hora === 'alba') { ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.fillStyle = 'rgba(70,80,104,.2)'; ctx.fillRect(0, 0, W, H); ctx.restore(); T0(); }
  if (ll > .02 && typeof lluviaTN === 'function') lluviaTN(t, 1.25 * ll, { viento: .24, a: hora === 'alba' ? 1 : .8 });
  rejGrisMT(rejNMT(o.gris, .8));
  rejColorMT(t, o);
  return R; }

LOAD_MO.push(['Dejando la planta 30 a oscuras…', () => { if (typeof plVentanaPaintTN === 'function' && typeof MTV !== 'undefined') plVentanaPaintTN((typeof TNV !== 'undefined' && TNV.VENTANA) || MTV.TREINTA.ventana, 1); }]);
