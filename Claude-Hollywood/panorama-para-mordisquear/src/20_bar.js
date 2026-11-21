/* =====================================================================
   PANORAMA PARA MORDISQUEAR · EL BAR TEQUILA (agente B): la plaza a las horas, la fachada del local y el bar por dentro en cine negro
   Todo lo público lleva el sufijo MQ; las ayudas internas empiezan por «bar». En las firmas, `y` y `h` son ALTURAS en cm (hacia arriba).

   LA PLAZA
   · plazaMQ(t, o) → { local, parada: { poste, bus, puerta }, banco, sitios: BAR_MQ }. La Plaza Mayor de Almagre (plazaNC sin San Valentín,
       como plazaMT) a la hora o.hora (10 de serie; vale cualquier hora entre 10 y 22, con decimales: 10 + 5 / 60 son las diez y cinco). La luz
       se interpola entre 10, 11, 14, 16 (de día: el sol se mueve y las sombras con él), 18 (la tarde cae: cielo dorado, sombras largas),
       21 y 22 (noche: farolas, ventanas, el neón). El reloj de la torre marca esa hora. Lleva: la parada del siete con su banco (o.banco:
       [x, z] | false), EL LOCAL en su casa (o.local: el estado, una cadena o el objeto de opciones de localMQ), el puesto de Carmen (o.puesto:
       de serie solo antes de la una), gorriones de día, o.bus ({ x, z, puerta, luces, dentro, v, dir, encima }: el siete; de serie en
       MQV.PARADA.bus: con él parado, tapa la planta baja del local y solo asoma el neón), o.gente (0…1), o.items(put_, t), o.fx(t), o.kiosco,
       o.wet, o.emite (false: de noche no repinta el neón ni la luz de las lamas encima de todo; hazlo si alguien se pone delante del local). Después, la escena: postFx(t, tonoPlazaMQ(o.hora)).
       Ej.: const R = plazaMQ(t, { hora: 11, local: { estado: 'persiana', persiana: SON_MQ.MQONCE.persiana }, items: put_ => { … } });
            postFx(t, tonoPlazaMQ(11));
   · tonoPlazaMQ(hora) → { tone, vig } (para postFx).

   EL LOCAL (la fachada del Bar Tequila: el bajo de una casa de dos plantas, de 340 de ancho, detrás de la parada, al otro lado de donde para el siete)
   · localMQ(t, x, z, o) → { puerta, escaparate, neon, escalera, brocha, acera } (todo [x, y, z] de mundo, y = altura). (x, z): el centro del pie
       de la fachada (de serie, MQV.BAR.fachada). Se llama dentro de un put_ (plazaMQ ya lo hace, por z). Pinta la casa con su volumen, la del
       vecino, la acera y lo que diga el estado:
       o.estado: 'vacio' (persiana bajada, cartel SE TRASPASA) → 'persiana' (sube) → 'pintado' (BAR en el cristal) → 'lamas' (cortinas de lamas
         por dentro) → 'neon' (el letrero TEQUILA sobre la puerta). Lo de antes del estado está hecho (1); el estado mismo vale o[estado] ?? 1.
       Cada paso también se puede dar suelto: o.persiana (0…1 o [t0, t1]: sube entre esos dos instantes, con polvo), o.pintado (0…1 o [t0, t1]:
         se pinta B, A, R con la brocha; R.brocha dice dónde está la punta), o.lamas (0…1 o [t0, t1]: bajan desde arriba), o.letrero (0…1: el
         neón colgado, apagado; .5 a medio subir), o.neon (0…1 de letras encendidas, o la lista de instantes en que se enciende cada letra:
         SON_MQ.MQBAR.neon; cada una chisporrotea al prender), o.parpadeo (instante o lista: todo el letrero parpadea una vez), o.chispa
         (instante: con el neón apagado, un chisporroteo: la prueba de las cuatro), o.zumba (1: tiembla un poco la luz), o.abierta (0…1: la
         puerta), o.luzDentro (0…1: la luz de dentro por las rendijas de las lamas; sola de noche), o.noche (0…1; plazaMQ la pasa),
         o.texto ('TEQUILA'), o.sub (una línea pequeña debajo del neón: '(a las diez)'), o.subNeon (igual que o.neon, para esa línea).
   · barNeonMQ(t, x, h, z, o) → { x0, x1, h0, h1 }: un letrero de neón rojo de letras de mano, centrado en (x, h) sobre el plano z.
       o.texto, o.ancho (cm), o.alto (cm), o.neon (0…1 o [t…]), o.parpadeo, o.chispa, o.zumba, o.col ([255, 52, 64]), o.k (brillo), o.espejo
       (visto del revés, desde dentro), o.marco (false: sin la regleta negra).

   EL BAR POR DENTRO (cine negro: blanco y negro con contraste; el color, solo lo que se repinta)
   · barMQ(t, o) → { barra: { x0, x1, z, alto, frente }, tequila: [x, y, z] (sobre su tarima), taburetes: [[x, 62, z]…], ramiro: [x, 62, z],
       recortes: { x0, x1, h0, h1, z }, lampara: [x, y, z] (la boca), reloj: [x, y, z], piano: [x, y, z], ventana: { x0, x1, h0, h1, z },
       mesas: [[x, z]…], sillas: [[x, y, z]…], tono }. Pone ella el gris (o.gris, 1 de serie: con menos, el bar «se va apagando» al entrar).
       o.items(put_, t): lo que va en gris con el decorado (Tequila, Ramiro, la gente; ordenado por z). o.color(put_, t): lo que se repinta EN
       COLOR después del gris (el vaso, el agave, una cara); su put_ pinta en el acto, por delante de todo lo gris. o.lampara (0…1: la lámpara
       del interrogatorio: un cono de luz dura sobre la barra; o [t0, …]: se enciende en t0 con clic y zumbido), o.lamas (1: las rayas de luz),
       o.ventilador (1), o.humo (1), o.lleno (0…1: dos mesitas con sus sillas y más taburetes, para el pueblo), o.bus (0…1: por la ventana, el
       siete con las luces encendidas), o.neon (1: el neón de la fachada, del revés, en la ventana; en color), o.fx(t). El reloj está siempre parado a las diez.
       Después, la escena: postFx(t, BAR_MQ.tono).
       Ej.: const R = barMQ(t, { lampara: SON_MQ.MQNUEVE.lampara, items: put_ => { tequilaMQ(put_, t, {}, ...R.tequila…) } });
   · BAR_MQ: los sitios y las cámaras probadas (cEnc(...BAR_MQ.cam.general)).

   Nada guarda estado: todo es función de t. Sin ctx.filter por cuadro (el brillo del neón, el humo y la sombra del ventilador se desenfocan
   una vez, en la carga). Lo que se pinta una vez vive en BARX_MQ.
   ===================================================================== */
const BARX_MQ = {};

/* ===================================================================== AYUDAS ===================================================================== */
const barOpMQ = (v, d) => v == null ? d : v === true ? 1 : v === false ? 0 : Array.isArray(v) ? 1 : typeof v === 'object' ? 1 : +v;
/* un valor 0…1 que puede ser un número o un tramo [t0, t1] (sube suave entre los dos) */
const barTramoMQ = (v, t, d = 0) => v == null ? d : Array.isArray(v) ? (v.length > 1 ? sm((t - v[0]) / Math.max(.01, v[1] - v[0])) : (t >= v[0] ? 1 : 0)) : barOpMQ(v, d);
/* el último instante de v (número o lista) que ya pasó; null si ninguno */
function barUltimoMQ(v, t) { if (v == null || v === false) return null; if (typeof v === 'number') return t >= v ? v : null; let r = null; if (Array.isArray(v)) for (const q of v) if (typeof q === 'number' && t >= q && (r == null || q > r)) r = q; return r; }
/* dibuja sobre el plano vertical z (de cara a la cámara) en centímetros: el origen en (x, 0, z), +x a la derecha, +y hacia ABAJO (la altura h
   es −h). f(g, s): s = unidades de pantalla por cm. Los planos de cara a la cámara se proyectan con una afinidad: cabe un lienzo normal */
function barPlanoMQ(x, z, f) { if (z - CAM.z < 12) return; const s = PS(z), p = PJ(x, 0, z); ctx.save(); ctx.translate(p[0], p[1]); ctx.scale(s, s); ctx.lineJoin = 'round'; ctx.lineCap = 'round'; f(ctx, s); ctx.restore(); T0(); }
/* ¿cae algo de [x0, x1] × [h0, h1] en el plano z dentro de la pantalla? */
function barVeMQ(x0, x1, h0, h1, z) { if (z - CAM.z < 12) return false; const a = PJ(x0, -h1, z), b = PJ(x1, -h0, z); return b[0] > -SW / 2 - 4 && a[0] < SW / 2 + 4 && b[1] > -504 && a[1] < 504; }
/* el cierre convexo de puntos [x, z] (cadena monótona) */
function barCierreMQ(P) { const S = P.slice().sort((a, b) => a[0] - b[0] || a[1] - b[1]); if (S.length < 3) return S; const cr = (o, a, b) => (a[0] - o[0]) * (b[1] - o[1]) - (a[1] - o[1]) * (b[0] - o[0]), lo = [], hi = [];
  for (const p of S) { while (lo.length >= 2 && cr(lo[lo.length - 2], lo[lo.length - 1], p) <= 0) lo.pop(); lo.push(p); }
  for (let i = S.length - 1; i >= 0; i--) { const p = S[i]; while (hi.length >= 2 && cr(hi[hi.length - 2], hi[hi.length - 1], p) <= 0) hi.pop(); hi.push(p); }
  lo.pop(); hi.pop(); return lo.concat(hi); }
/* un lienzo con contexto: [c, g] */
function barLienzoMQ(w, h) { const c = mk(w, h); return [c, c.getContext('2d')]; }

/* ===================================================================== LOS SITIOS ===================================================================== */
/* EL LOCAL: la casa del bar, centrada en x 1590, con la fachada en z 840 (detrás de donde para el siete, que tapa su planta baja mientras
   está parado: el neón asoma por encima). La puerta, a la derecha del escaparate. EL BAR POR DENTRO: ver la cabecera de barMQ */
const BAR_MQ = {
  /* el bajo de la fila de fachadas, a la derecha del Teatro Principal (después del portal con escalinata de la casa de ladrillo, antes del Colmado):
     fila = solo la planta baja y el neón sobre la fachada de la plaza (z 2260), sin casa propia */
  casa: { x: 2360, z: 2254, ancho: 340, fondo: 300, alto: 730, fila: true },
  /* (en coordenadas de la casa: lx desde su centro, h altura) */
  esc: { lx0: -146, lx1: 18, h0: 54, h1: 250 }, pue: { lx0: 34, lx1: 132, h0: 0, h1: 250 }, per: { lx0: -154, lx1: 140, h1: 262 }, neonH: [292, 366], neonLx: [-142, 130],
  dentro: { X0: -600, X1: 560, Z1: 960, TECHO: 300, barra: { x0: -260, x1: 260, z0: 680, z1: 730, alto: 100 }, tarima: 72, tequila: [40, 790],
    taburetes: [[-170, 640], [-20, 640], [130, 640]], asiento: 62, recortes: { x0: -585, x1: -235, h0: 118, h1: 262 }, botellas: { x0: -190, x1: 230 },
    ventana: { x0: 300, x1: 520, h0: 104, h1: 250 }, reloj: [20, 262], lampara: [-20, 172, 705], piano: { x0: -560, x1: -400, z: 900 }, ventilador: [-40, 600],
    mesas: [[-300, 470], [270, 470]] },
  tono: { tone: [232, 232, 232], vig: .8 },
  /* las cámaras probadas: cEnc(...BAR_MQ.cam.general). Plaza: banco (Ramiro sentado), bancoLocal (el banco y el local a la vez), fachada, neon,
     escaparate (Tequila pinta BAR), escalera (Tequila colgando el neón), general (la plaza con la casa del bar a la derecha). Dentro: general,
     lleno (más atrás: las dos mesitas entran), barra (la barra de frente: Tequila detrás, Ramiro en su taburete), ramiro, tequila, recA → recB
     (la panorámica de la pared de los recortes, de izquierda a derecha), lampara, reloj, ventana (el neón del revés y el siete) */
  cam: { banco: [1290, 566, 3.2, -44, 80, 150, -110], bancoLocal: [1820, 2254, .46, 0, 150, -300, -150], fachada: [2360, 2254, 2.2, -190, 0, 1714, -150], neon: [2354, 2254, 5.2, -330, 0, 1814, -200],
    escaparate: [2300, 2254, 4, -150, 0, 1864, -150], escalera: [2330, 2254, 2.6, -200, 0, 1764, -160], plaza: [640, 1000, .62, -420, 40, -900, -260],
    general: [-30, 900, 2.1, -140, 30, -100, -130], lleno: [-20, 900, 1.6, -140, 20, -500, -140], barra: [0, 720, 3.4, -118, 110, 150, -125], ramiro: [-20, 640, 6.2, -86, 60, 330, -105], tequila: [40, 790, 7, -118, 50, 400, -125],
    recA: [-500, 960, 4.4, -190, 0, 450, -190], recB: [-320, 960, 4.4, -190, 0, 450, -190], lampara: [-20, 705, 4.6, -140, 60, 280, -150], reloj: [20, 960, 9, -262, 0, 700, -230], ventana: [410, 960, 5, -177, 0, 650, -170] } };

/* ===================================================================== LA PLAZA A LAS HORAS ===================================================================== */
/* la luz de cada hora: [hora, noche, ventanas encendidas, gente, tono, vig, sombra { dx, dz (cm de sombra por cm de alto), a }].
   plazaNC da el cielo: 'manana' (sin pintar), 'tarde' (dorado, desde las 17,5) y 'noche' (desde las 20,5) */
const BAR_HORAS_MQ = [
  [10, 0, 0, .67, [255, 250, 240], .38, [-1.7, .8, .28]],
  [11, 0, 0, .67, [255, 251, 242], .38, [-1.05, .85, .28]],
  [14, 0, 0, .6, [255, 252, 244], .36, [.3, .9, .3]],
  [16, 0, 0, .6, [255, 244, 228], .4, [1.25, .75, .28]],
  [18, .12, .3, .45, [255, 230, 200], .46, [3.2, .55, .22]],
  [21, .62, .5, 0, [238, 236, 255], .52, [0, 0, 0]],
  [22, .72, .45, 0, [236, 234, 255], .54, [0, 0, 0]]];
function barHoraMQ(hora) { const L = BAR_HORAS_MQ, h = clamp(hora ?? 10, L[0][0], L[L.length - 1][0]); let i = 0; while (i < L.length - 2 && h > L[i + 1][0]) i++;
  const A = L[i], B = L[i + 1], u = clamp((h - A[0]) / (B[0] - A[0])), mezcla = k => lerp(A[k], B[k], u);
  return { hora: h, night: mezcla(1), lit: mezcla(2), gente: mezcla(3), tono: mixc(A[4], B[4], u), vig: mezcla(5), sombra: [0, 1, 2].map(k => lerp(A[6][k], B[6][k], u)),
    nc: h >= 20.5 ? 'noche' : h >= 17.5 ? 'tarde' : 'manana' }; }
const tonoPlazaMQ = hora => { const H_ = barHoraMQ(hora); return { tone: H_.tono.map(Math.round), vig: +H_.vig.toFixed(2) }; };
/* las sombras del sol en el adoquín (la casa del bar y la del vecino, el banco, el poste, las farolas y los naranjos), en la dirección de la hora */
function barSombrasMQ(Hh, banco, poste, conCasa) { const [dx, dz, a] = Hh.sombra; if (a < .01 || Hh.night > .3) return; const col = `rgba(52,34,60,${a})`, al = 1 - Hh.night * 2;
  ctx.save(); ctx.globalAlpha = clamp(al); ctx.fillStyle = col;
  const caja = (x0, x1, z0, z1, h) => { const P = [[x0, z0], [x1, z0], [x0, z1], [x1, z1]], Q = P.map(([x, z]) => [x + dx * h, z + dz * h]), C = barCierreMQ(P.concat(Q)), Pl = poly3(C.map(([x, z]) => [x, -.3, z])); if (Pl) ctx.fill(Pl); };
  const palo = (x, z, w, h) => { const Pl = poly3([[x - w, -.3, z], [x + w, -.3, z], [x + dx * h + w, -.3, z + dz * h], [x + dx * h - w, -.3, z + dz * h]]); if (Pl) ctx.fill(Pl); };
  if (conCasa && !BAR_MQ.casa.fila) { const C = BAR_MQ.casa; caja(C.x - C.ancho / 2, C.x + C.ancho / 2 + 200, C.z, C.z + C.fondo, 760); }
  if (banco) { caja(banco[0] - 60, banco[0] + 60, banco[1] - 14, banco[1] + 14, 30); palo(banco[0], banco[1] + 12, 58, 64); }
  if (poste) palo(poste[0], poste[1], 3, 250);
  if (Hh.nc !== 'tarde') { for (const [x, z] of PZ.LAMPS) palo(x, z, 5, 420); for (const [x, z] of PZ.TREES) { palo(x, z, 9, 200); const cx = x + dx * 380, cz = z + dz * 380, Pl = poly3(Array.from({ length: 16 }, (_, i) => { const an = i / 16 * TAU; return [cx + Math.cos(an) * (140 + Math.abs(dx) * 60), -.3, cz + Math.sin(an) * (90 + dz * 40)]; })); if (Pl) ctx.fill(Pl); } }
  ctx.restore(); }
/* LA PLAZA MAYOR A LA HORA QUE SE LE DIGA (ver la cabecera) */
function plazaMQ(t, o = {}) { const Hh = barHoraMQ(o.hora ?? 10), hora = Hh.hora, P = MQV.PARADA, Bk = o.banco === false ? null : (o.banco || P.banco), C = BAR_MQ.casa, lx = C.x, lz = C.z, N = Hh.night;
  const bus = o.bus ? { x: P.bus[0], z: P.bus[1], ...o.bus } : null, Lb = typeof SSX !== 'undefined' && SSX.busL ? SSX.busL.L : 1100, db = bus && bus.dir > 0 ? 1 : -1;
  const lo = typeof o.local === 'string' ? { estado: o.local } : { ...(o.local || {}) }; if (lo.noche == null) lo.noche = N;
  const pu = o.puesto === false ? null : o.puesto === true ? PLAZA_MT.puesto : Array.isArray(o.puesto) ? o.puesto : (hora < 13 && typeof PLAZA_MT !== 'undefined' ? PLAZA_MT.puesto : null);
  const R = { local: { ...barSitiosLocalMQ(lx, lz), brocha: barBrochaMQ(t, lx, lz, barEstadoMQ(t, lo).pintado), estado: barEstadoMQ(t, lo) }, parada: { poste: P.poste, bus: bus ? [bus.x, bus.z] : P.bus, puerta: bus ? [bus.x + db * (Lb / 2 - 86), bus.z - 30] : [P.bus[0] - (Lb / 2 - 86), P.bus[1] - 30] },
    banco: Bk && typeof cosBancoSitiosMT === 'function' ? cosBancoSitiosMT(Bk[0], Bk[1]) : null, sitios: BAR_MQ, hora: Hh };
  const dentro = (put_, tt) => {
    put_(1850, () => barSombrasMQ(Hh, Bk, P.poste, true));
    put_(lz + .5, () => localMQ(t, lx, lz, lo));
    if (Bk && typeof bancoParadaMT === 'function') put_(Bk[1] + 16, () => bancoParadaMT(Bk[0], Bk[1]));
    if (pu && typeof puestoFloresMT === 'function') put_(pu[1] - 62, () => puestoFloresMT(t, pu[0], pu[1], { dia: 'martes' }));
    if (N < .2 && o.gorriones !== false && typeof cosGorrionesMT === 'function') cosGorrionesMT(put_, t + 40, [[-420, 560], [-250, 600], [760, 620], [1060, 600]]);
    if (o.items) o.items(put_, tt); };
  if (typeof plazaNC === 'function') plazaNC(t, { hora: Hh.nc, hour: hora, night: N, lit: Hh.lit, gente: o.gente ?? Hh.gente, buzon: false, corazones: false, altavoces: false, velador: false, parada: o.parada ?? true, bus, kiosco: o.kiosco, wet: o.wet, fx: o.fx, items: dentro });
  else { fill('#8aa4c0'); drawPlaza(t, { ren: 1, hour: hora, night: N, items: dentro, fx: o.fx }); }
  /* lo que brilla de noche va después del velo: el neón y la luz de dentro por las lamas */
  /* (si el siete está parado delante, tapa el escaparate: entonces solo brilla el neón, que asoma por encima) */
  if (N > .05 && o.emite !== false) barEmiteMQ(t, lx, lz, lo, N, !!bus && Math.abs(bus.x - lx) < Lb / 2 + C.ancho / 2 && bus.z < lz);
  return R; }

/* ===================================================================== LA CASA DEL BAR (texturas, una vez) ===================================================================== */
/* la fachada (340 × 760: u = lx + 170, v = 760 − h): estuco ocre con zócalo de piedra, la planta baja en negro (la pinta localMQ en cada cuadro),
   el friso con el rótulo fantasma de la relojería que hubo, la imposta, el piso con dos balcones (contraventanas verdes, geranios), la cornisa y el alero */
function barCasaPaintMQ() { const Wc = 340, Hc = 760, T = matPlaster(Wc, Hc, { c: [228, 198, 150], seed: 3701, d: 1.4 }), g = T.g, r = mulberry32(3702), V = h => Hc - h, X = lx => lx + 170;
  /* el zócalo de piedra */ g.fillStyle = 'rgb(150,136,118)'; g.fillRect(0, V(42), Wc, 42); for (let x = 0; x < Wc; x += 34 + r() * 20) { g.fillStyle = `rgba(${r() < .5 ? '170,156,136' : '132,120,104'},.7)`; g.fillRect(x, V(40), 30 + r() * 18, 38); }
  g.fillStyle = 'rgba(255,240,210,.35)'; g.fillRect(0, V(42), Wc, 2); g.fillStyle = 'rgba(40,30,30,.35)'; g.fillRect(0, V(42) + 2, Wc, 2);
  /* el hueco de la planta baja (se pinta encima en cada cuadro) */ g.fillStyle = 'rgb(30,28,30)'; g.fillRect(X(-162), V(286), 162 + 152, 286);
  /* el friso y el rótulo fantasma */ g.save(); g.font = 'italic 700 34px "Playfair Display", serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillStyle = 'rgba(120,80,50,.16)'; g.fillText('RELOJERÍA  LA  PUNTUAL', X(-6), V(330), 300); g.restore();
  for (let i = 0; i < 6; i++) { g.fillStyle = `rgba(160,120,80,${.06 + r() * .06})`; g.fillRect(X(-150) + r() * 280, V(360) + r() * 60, 20 + r() * 40, 2 + r() * 3); }
  /* la imposta */ g.fillStyle = 'rgb(240,222,188)'; g.fillRect(0, V(386), Wc, 12); g.fillStyle = 'rgba(60,40,30,.32)'; g.fillRect(0, V(374), Wc, 8); g.fillStyle = 'rgba(255,250,240,.5)'; g.fillRect(0, V(386), Wc, 2);
  /* los dos balcones del piso */
  for (const cx of [-90, 90]) { const x0 = X(cx) - 34, x1 = X(cx) + 34, y0 = V(620), y1 = V(404);
    g.fillStyle = 'rgb(236,220,190)'; g.fillRect(x0 - 8, y0 - 10, 84, 10); g.fillStyle = 'rgba(70,50,40,.3)'; g.fillRect(x0 - 8, y0, 84, 4);   // el guardapolvo
    g.fillStyle = 'rgb(36,38,44)'; g.fillRect(x0, y0, 68, y1 - y0); g.fillStyle = 'rgba(160,190,210,.3)'; g.fillRect(x0 + 6, y0 + 8, 24, y1 - y0 - 16); g.fillRect(x0 + 38, y0 + 8, 24, y1 - y0 - 16);   // el vidrio
    g.fillStyle = 'rgb(244,236,220)'; g.fillRect(x0 + 32, y0, 4, y1 - y0);
    /* las contraventanas verdes, abiertas contra la pared */ for (const sd of [-1, 1]) { const sx = sd < 0 ? x0 - 36 : x1 + 2; g.fillStyle = 'rgb(58,104,78)'; g.fillRect(sx, y0, 34, y1 - y0); g.fillStyle = 'rgba(20,50,34,.5)'; for (let y = y0 + 6; y < y1 - 4; y += 7) g.fillRect(sx + 4, y, 26, 2.5); g.fillStyle = 'rgba(255,255,255,.15)'; g.fillRect(sx, y0, 2, y1 - y0); }
    /* la losa y la barandilla */ g.fillStyle = 'rgb(214,200,176)'; g.fillRect(x0 - 16, y1, 100, 9); g.fillStyle = 'rgba(40,30,30,.4)'; g.fillRect(x0 - 16, y1 + 9, 100, 6);
    g.strokeStyle = 'rgb(34,34,38)'; g.lineWidth = 2.4; g.strokeRect(x0 - 14, y1 - 86, 96, 86); g.lineWidth = 1.3; g.beginPath(); for (let x = x0 - 8; x < x1 + 16; x += 7) { g.moveTo(x, y1 - 86); g.lineTo(x, y1); } g.stroke();
    g.beginPath(); for (let i = 0; i < 4; i++) { const xx = x0 - 2 + i * 24; g.moveTo(xx, y1 - 60); g.bezierCurveTo(xx - 8, y1 - 46, xx + 20, y1 - 46, xx + 12, y1 - 60); } g.stroke();
    /* los geranios */ for (let k = 0; k < 2; k++) { const px = x0 - 6 + k * 64; g.fillStyle = 'rgb(178,96,60)'; g.fillRect(px, y1 - 98, 22, 14); g.fillStyle = 'rgb(70,128,70)'; for (let i = 0; i < 9; i++) { g.beginPath(); g.arc(px + 3 + r() * 16, y1 - 102 - r() * 10, 4 + r() * 2, 0, TAU); g.fill(); } g.fillStyle = 'rgb(222,44,56)'; for (let i = 0; i < 6; i++) { g.beginPath(); g.arc(px + 2 + r() * 18, y1 - 108 - r() * 9, 2.4 + r(), 0, TAU); g.fill(); } } }
  /* la cornisa y el alero de teja */ g.fillStyle = 'rgb(236,220,188)'; g.fillRect(0, V(706), Wc, 22); g.fillStyle = 'rgba(60,40,30,.35)'; g.fillRect(0, V(684), Wc, 6); g.fillStyle = 'rgba(255,250,236,.5)'; g.fillRect(0, V(706), Wc, 3);
  g.fillStyle = 'rgb(150,76,52)'; g.fillRect(0, 0, Wc, V(706)); for (let x = -6; x < Wc; x += 15) { g.fillStyle = r() < .5 ? 'rgb(178,96,64)' : 'rgb(164,84,58)'; g.beginPath(); g.ellipse(x + 7, V(712), 7.5, 14, 0, 0, TAU); g.fill(); g.fillStyle = 'rgba(40,20,14,.45)'; g.fillRect(x + 14, V(730), 1.5, 24); }
  /* una bajante y su abrazadera, a la derecha */ g.fillStyle = 'rgb(110,106,100)'; g.fillRect(Wc - 9, V(706), 6, 706 - 42); for (let h = 120; h < 700; h += 140) { g.fillStyle = 'rgb(70,66,62)'; g.fillRect(Wc - 11, V(h), 10, 3); }
  texDesgaste(T, { ao: [10, 30, 6, 6], mugre: 60, mugreA: .35, regueros: 7, regY: Hc - 610, manchas: 6, manchaR: 50, seed: 3703, grano: .15 });
  BARX_MQ.casa = T;
  /* el costado (300 de fondo): estuco liso, la misma cornisa, una ventanita con reja */
  const L = matPlaster(300, 760, { c: [214, 184, 140], seed: 3704, d: .7 }), gl = L.g; gl.fillStyle = 'rgb(140,126,108)'; gl.fillRect(0, 718, 300, 42); gl.fillStyle = 'rgb(226,210,178)'; gl.fillRect(0, 54, 300, 22); gl.fillStyle = 'rgb(150,76,52)'; gl.fillRect(0, 0, 300, 54);
  gl.fillStyle = 'rgb(232,214,180)'; gl.fillRect(0, 374, 300, 12); gl.fillStyle = 'rgb(38,38,42)'; gl.fillRect(150, 230, 50, 70); gl.strokeStyle = 'rgb(20,20,22)'; gl.lineWidth = 2; for (let x = 156; x < 200; x += 9) { gl.beginPath(); gl.moveTo(x, 230); gl.lineTo(x, 300); gl.stroke(); }
  texDesgaste(L, { ao: [0, 20, 30, 0], mugre: 70, mugreA: .4, regueros: 5, regY: 80, seed: 3705, grano: .15 }); BARX_MQ.costado = L;
  /* la casa del vecino (200 × 980): azul gris, tres plantas, cochera cerrada y una ventana con reja; balcones con las persianas bajadas */
  const Vc = matPlaster(200, 980, { c: [184, 196, 200], seed: 3706, d: 1.0 }), gv = Vc.g, Y2 = h => 980 - h; gv.fillStyle = 'rgb(140,134,124)'; gv.fillRect(0, Y2(40), 200, 40);
  { const T2 = matWood(84, 236, { seed: 3707, c: [92, 72, 56], plank: 12 }); gv.drawImage(T2.c, 18, Y2(240), 84, 236); gv.strokeStyle = 'rgb(46,36,30)'; gv.lineWidth = 3; gv.strokeRect(18, Y2(240), 84, 236); gv.fillStyle = 'rgb(214,206,190)'; gv.fillRect(12, Y2(250), 96, 10); }
  gv.fillStyle = 'rgb(40,42,48)'; gv.fillRect(128, Y2(220), 52, 96); gv.strokeStyle = 'rgb(24,24,28)'; gv.lineWidth = 2.5; for (let x = 134; x < 180; x += 9) { gv.beginPath(); gv.moveTo(x, Y2(220)); gv.lineTo(x, Y2(124)); gv.stroke(); }
  for (const h0 of [420, 700]) for (const cx of [56, 146]) { gv.fillStyle = 'rgb(226,218,204)'; gv.fillRect(cx - 34, Y2(h0 + 214), 68, 10); gv.fillStyle = 'rgb(120,130,124)'; gv.fillRect(cx - 28, Y2(h0 + 204), 56, 194); gv.fillStyle = 'rgba(40,50,46,.35)'; for (let y = Y2(h0 + 200); y < Y2(h0 + 12); y += 6) gv.fillRect(cx - 26, y, 52, 2);
    gv.fillStyle = 'rgb(206,198,184)'; gv.fillRect(cx - 40, Y2(h0 + 2), 80, 8); gv.strokeStyle = 'rgb(34,34,38)'; gv.lineWidth = 1.6; gv.strokeRect(cx - 38, Y2(h0 + 78), 76, 76); gv.beginPath(); for (let x = cx - 32; x < cx + 38; x += 8) { gv.moveTo(x, Y2(h0 + 78)); gv.lineTo(x, Y2(h0 + 2)); } gv.stroke(); }
  gv.fillStyle = 'rgb(226,218,204)'; gv.fillRect(0, Y2(400), 200, 10); gv.fillRect(0, Y2(680), 200, 10); gv.fillStyle = 'rgb(232,226,214)'; gv.fillRect(0, Y2(960), 200, 22); gv.fillStyle = 'rgb(150,76,52)'; gv.fillRect(0, 0, 200, 20);
  texDesgaste(Vc, { ao: [10, 30, 8, 4], mugre: 70, mugreA: .4, regueros: 9, regY: 60, manchas: 5, seed: 3708, grano: .15 }); BARX_MQ.vecino = Vc;
  /* la persiana metálica (294 × 262): lamas onduladas de chapa galvanizada, con óxido, una pintada, el cartel SE TRASPASA y la barra de abajo */
  const Pw = 294, Ph = 262, D = 2.2, [pc, pg] = barLienzoMQ(Pw * D, Ph * D), pr = mulberry32(3709); pg.scale(D, D);
  for (let y = 0; y < Ph; y += 6.5) { const gr = pg.createLinearGradient(0, y, 0, y + 6.5); gr.addColorStop(0, 'rgb(176,182,184)'); gr.addColorStop(.45, 'rgb(150,156,160)'); gr.addColorStop(.8, 'rgb(112,118,124)'); gr.addColorStop(1, 'rgb(80,84,90)'); pg.fillStyle = gr; pg.fillRect(0, y, Pw, 6.5); }
  for (let i = 0; i < 26; i++) { const x = pr() * Pw, y = pr() * Ph * .9, gr = pg.createLinearGradient(0, y, 0, y + 30 + pr() * 60); gr.addColorStop(0, 'rgba(150,84,46,.4)'); gr.addColorStop(1, 'rgba(150,84,46,0)'); pg.fillStyle = gr; pg.fillRect(x, y, 2 + pr() * 4, 90); }
  { const gr = pg.createLinearGradient(0, Ph - 50, 0, Ph); gr.addColorStop(0, 'rgba(70,60,50,0)'); gr.addColorStop(1, 'rgba(70,60,50,.45)'); pg.fillStyle = gr; pg.fillRect(0, Ph - 50, Pw, 50); }
  /* la pintada (un pato, mal hecho) */ pg.strokeStyle = 'rgba(40,90,170,.75)'; pg.lineWidth = 2.2; pg.beginPath(); pg.ellipse(236, 196, 16, 10, 0, 0, TAU); pg.moveTo(248, 190); pg.arc(254, 182, 7, PI * .8, PI * 2.6); pg.moveTo(260, 182); pg.lineTo(268, 184); pg.lineTo(260, 186); pg.stroke();
  pg.font = '700 13px "Caveat", cursive'; pg.fillStyle = 'rgba(40,90,170,.75)'; pg.fillText('CUAC', 222, 226);
  /* el cartel */ pg.save(); pg.translate(84, 116); pg.rotate(-.025); pg.fillStyle = 'rgba(30,24,20,.25)'; pg.fillRect(-58, -32, 120, 68); pg.fillStyle = 'rgb(250,246,232)'; pg.fillRect(-60, -34, 120, 68);
  pg.fillStyle = 'rgb(200,40,40)'; pg.font = '28px "Bebas Neue", sans-serif'; pg.textAlign = 'center'; pg.textBaseline = 'middle'; pg.fillText('SE TRASPASA', 0, -10, 110); pg.fillStyle = 'rgb(50,46,44)'; pg.font = '700 9px "Space Mono", monospace'; pg.fillText('RAZÓN: AYUNTAMIENTO', 0, 14, 110); pg.fillText('(PREGUNTEN POR PRÓSPERO)', 0, 25, 110);
  pg.fillStyle = 'rgba(220,210,170,.8)'; for (const [x, y] of [[-60, -34], [52, -34], [-60, 26], [52, 26]]) pg.fillRect(x, y, 8, 8); pg.restore();
  pg.fillStyle = 'rgb(70,74,80)'; pg.fillRect(0, Ph - 9, Pw, 9); pg.fillStyle = 'rgb(200,204,206)'; pg.fillRect(0, Ph - 9, Pw, 1.5); pg.fillStyle = 'rgb(40,40,44)'; for (const x of [40, Pw - 48]) { pg.fillRect(x, Ph - 7, 8, 5); pg.fillStyle = 'rgb(150,120,60)'; pg.beginPath(); pg.arc(x + 4, Ph - 4.5, 2.4, 0, TAU); pg.fill(); pg.fillStyle = 'rgb(40,40,44)'; }
  BARX_MQ.persiana = { c: pc, w: Pw, h: Ph }; }
LOAD_MO.push(['Encalando la casa del Bar Tequila…', () => barCasaPaintMQ()]);

/* ===================================================================== EL NEÓN ===================================================================== */
/* las letras de un texto, cada una en su lienzo (apagada: el tubo de vidrio; encendida: el tubo rojo y su brillo, desenfocado una vez).
   Devuelve { L: [{ off, on, x, w }…], w, h, px }: x, w en px del texto entero, h su alto (px: el cuerpo de la letra) */
function barNeonLetrasMQ(txt, col = [255, 52, 64]) { const K = BARX_MQ.neon || (BARX_MQ.neon = {}), key = txt + '|' + col.join(); if (K[key]) return K[key];
  const px = 150, font = `700 ${px}px "Caveat", cursive`, pad = 46, [mc, mg] = barLienzoMQ(8, 8); mg.font = font; const W_ = Math.ceil(mg.measureText(txt).width), Hh = Math.ceil(px * 1.25), L = [];
  for (let i = 0; i < txt.length; i++) { const ch = txt[i], x = mg.measureText(txt.slice(0, i)).width, w = Math.ceil(mg.measureText(ch).width) + 2 * pad; if (ch === ' ') { L.push(null); continue; }
    const mkL = on => { const [c, g] = barLienzoMQ(w, Hh + 2 * pad); g.font = font; g.textBaseline = 'alphabetic'; const bx = pad, by = pad + px * .98;
      if (on) { g.filter = 'blur(14px)'; g.fillStyle = cssc(col, .95); g.fillText(ch, bx, by); g.fillText(ch, bx, by); g.filter = 'blur(5px)'; g.fillStyle = cssc(shc(col, .2), .9); g.fillText(ch, bx, by); g.filter = 'none';
        g.fillStyle = cssc(shc(col, .08)); g.fillText(ch, bx, by); g.save(); g.globalCompositeOperation = 'source-atop'; g.fillStyle = 'rgba(255,200,200,.3)'; g.translate(-1.5, -2); g.fillText(ch, bx + 3, by + 2); g.restore();
        g.save(); g.globalCompositeOperation = 'source-atop'; g.fillStyle = 'rgba(255,240,240,.22)'; g.fillRect(0, 0, w, by - px * .42); g.restore(); }
      else { g.fillStyle = 'rgba(70,60,62,.55)'; g.fillText(ch, bx + 2, by + 3); g.fillStyle = 'rgb(118,104,108)'; g.fillText(ch, bx, by); g.save(); g.globalCompositeOperation = 'source-atop'; g.fillStyle = 'rgba(255,235,238,.32)'; g.fillRect(0, 0, w, by - px * .5); g.fillStyle = 'rgba(120,100,104,.5)'; g.fillRect(0, by - px * .18, w, px); g.restore(); }
      return c; };
    L.push({ off: mkL(false), on: mkL(true), x: x - pad, w, ch }); }
  /* la palabra entera encendida, en un solo lienzo (cuando todas lucen del todo se pinta de una vez) */
  const [oc, og] = barLienzoMQ(W_ + 2 * pad, Hh + 2 * pad); for (const Lt of L) if (Lt) og.drawImage(Lt.on, Lt.x + pad, 0);
  return K[key] = { L, w: W_, h: Hh, px, pad, todo: oc }; }
/* cuánto luce cada letra de n en t (0…1): o.neon (0…1 de letras o la lista de instantes de cada una), con su chisporroteo al prender,
   o.parpadeo (todo el letrero se apaga y vuelve, una vez), o.zumba (tiembla) */
function barNeonLuzMQ(t, i, n, o) { const v = o.neon; let on, t0 = null;
  if (Array.isArray(v)) { const q = v[Math.min(i, v.length - 1)]; t0 = typeof q === 'number' ? q : null; on = t0 != null && t >= t0 ? 1 : 0; if (v.length < n && i >= v.length) on = 0; }
  else { const u = clamp(barOpMQ(v, 0)) * n; on = u >= i + 1 ? 1 : u > i ? (u - i > .5 ? 1 : 0) : 0; }
  if (!on) return 0; let k = 1;
  if (t0 != null) { const e = t - t0; if (e < .32) k = [1, .15, .9, 0, 1, .35, 1][Math.min(6, Math.floor(e / .046))]; }
  const pp = barUltimoMQ(o.parpadeo, t); if (pp != null) { const e = t - pp; if (e < .5) k *= [1, .1, .1, 1, .3, 1, 1, .2, 1, 1][Math.min(9, Math.floor(e / .05))]; }
  if (o.zumba) k *= .93 + .07 * Math.sin(t * 50 + i * 1.7) * Math.sin(t * 3.1 + i);
  return k; }
/* EL LETRERO DE NEÓN (ver la cabecera). Pinta en el plano z, centrado en (x, h) */
function barNeonMQ(t, x, h, z, o = {}) { const txt = o.texto ?? 'TEQUILA', col = o.col || [255, 52, 64], N = barNeonLetrasMQ(txt, col), aw = o.ancho ?? 260, ah = o.alto ?? 70, sc = Math.min(aw / N.w, ah / (N.px * .95)), w = N.w * sc, R = { x0: x - w / 2, x1: x + w / 2, h0: h - N.px * .5 * sc, h1: h + N.px * .5 * sc };
  if (!barVeMQ(R.x0 - 40, R.x1 + 40, R.h0 - 40, R.h1 + 40, z)) return R; const n = N.L.filter(Boolean).length, kB = o.k ?? 1, ch = barUltimoMQ(o.chispa, t);
  barPlanoMQ(x, z, (g, s) => { if (o.espejo) g.scale(-1, 1); const yb = -h + N.px * .36 * sc;
    /* la regleta negra donde van sujetas las letras, POR ENCIMA de ellas (nunca cruza la palabra), con sus varillas finas hasta los tubos, y el
       transformador a la derecha */ if (o.marco !== false) { const yr = yb - N.px * .82 * sc - 5; g.fillStyle = 'rgb(22,20,22)'; g.fillRect(-w / 2 - 4, yr, w + 8, 3); g.fillStyle = 'rgba(255,255,255,.1)'; g.fillRect(-w / 2 - 4, yr, w + 8, .7);
      g.strokeStyle = 'rgba(22,20,22,.8)'; g.lineWidth = .6; g.beginPath(); for (let i = 0; i <= 5; i++) { const xx = -w / 2 + w * (i + .5) / 6; g.moveTo(xx, yr + 3); g.lineTo(xx, yr + 9); } g.stroke();
      g.fillStyle = 'rgb(22,20,22)'; g.fillRect(w / 2 + 8, yr - 4, 14, 18); g.strokeStyle = 'rgb(20,20,22)'; g.lineWidth = .8; g.beginPath(); g.moveTo(w / 2 + 15, yr + 14); g.quadraticCurveTo(w / 2 + 20, yr + 44, w / 2 + 34, yr + 64); g.stroke(); }
    let k = 0; g.imageSmoothingEnabled = true; const luces = N.L.filter(Boolean).map((_, i) => barNeonLuzMQ(t, i, n, o) * kB), Y0 = yb - (N.pad + N.px * .98) * sc;
    /* todas encendidas del todo y sin chispa: la palabra de una vez (es lo que más se ve: lo barato) */
    if (luces.every(v => v >= .995) && (ch == null || t - ch > .4)) { g.drawImage(N.todo, -w / 2 - N.pad * sc, Y0, N.todo.width * sc, N.todo.height * sc); return; }
    N.L.forEach((Lt, i) => { if (!Lt) return; const lit = luces[k], X = -w / 2 + Lt.x * sc, Y = Y0;
      g.globalAlpha = 1; if (lit < .995) g.drawImage(Lt.off, X, Y, Lt.w * sc, Lt.off.height * sc);
      if (lit > .01) { g.globalAlpha = clamp(lit); g.drawImage(Lt.on, X, Y, Lt.w * sc, Lt.on.height * sc); }
      /* el chisporroteo de la prueba (con todo apagado): saltan chispas de la tercera letra */
      if (ch != null && k === 2 && t - ch < .4) { const e = t - ch, cx = X + Lt.w * sc * .5, cy = Y + (N.pad + N.px * .5) * sc; g.globalAlpha = 1; g.fillStyle = `rgba(255,230,200,${(1 - e / .4)})`;
        for (let j = 0; j < 9; j++) { const an = hsh(j, 41) * TAU, d = e * (40 + 60 * hsh(j, 42)); g.fillRect(cx + Math.cos(an) * d, cy + Math.sin(an) * d + e * e * 80, 1.4, 1.4); }
        if (e < .12) { g.globalAlpha = .9 - e * 6; g.drawImage(Lt.on, X, Y, Lt.w * sc, Lt.on.height * sc); } }
      k++; });
    g.globalAlpha = 1; });
  return R; }

/* ===================================================================== EL LOCAL ===================================================================== */
/* los sitios del local, en mundo: la puerta (delante, en la acera), el escaparate, el neón, la escalera (bajo el neón, a la izquierda de la
   puerta), la acera (dónde se pone quien mira el escaparate) */
function barSitiosLocalMQ(x, z) { const E = BAR_MQ.esc, P = BAR_MQ.pue, nH = BAR_MQ.neonH; return { puerta: [x + (P.lx0 + P.lx1) / 2, 0, z - 14], escaparate: [x + (E.lx0 + E.lx1) / 2, E.h0, z - 2],
  neon: [x - 6, (nH[0] + nH[1]) / 2, z - 2], escalera: [x - 40, 0, z - 22], brocha: null, acera: [x - 60, 0, z - 40], fachada: { x0: x - BAR_MQ.casa.ancho / 2, x1: x + BAR_MQ.casa.ancho / 2, z } }; }
/* dónde está la punta de la brocha mientras se pinta BAR (u = lo pintado, 0…1): [x, h, z] de mundo; null si no se está pintando */
function barBrochaMQ(t, x, z, u) { if (!(u > .005 && u < .999)) return null; const E = BAR_MQ.esc; if (!BARX_MQ.anchoBar) { const [, g] = barLienzoMQ(4, 4); g.font = '700 74px "Caveat", cursive'; BARX_MQ.anchoBar = g.measureText('BAR').width; }
  const tw = BARX_MQ.anchoBar, bx = (E.lx0 + E.lx1) / 2, by = -(E.h0 + E.h1) / 2 + 14, xa = bx - tw / 2 - 4; return [x + xa + (tw + 8) * u, -(by + Math.sin(t * 9) * 16), z - 2]; }
/* el estado del local → { persiana, pintado, lamas, letrero, neon (lo que le pasa a barNeonMQ) } */
function barEstadoMQ(t, o) { const ord = ['vacio', 'persiana', 'pintado', 'lamas', 'neon'], e = ord.indexOf(o.estado ?? 'vacio'), hecho = k => e > ord.indexOf(k) ? 1 : e === ord.indexOf(k) ? barTramoMQ(o[k], t, 1) : 0;
  const S = { persiana: o.persiana != null ? barTramoMQ(o.persiana, t) : hecho('persiana'), pintado: o.pintado != null ? barTramoMQ(o.pintado, t) : hecho('pintado'), lamas: o.lamas != null ? barTramoMQ(o.lamas, t) : hecho('lamas') };
  S.letrero = o.letrero != null ? barTramoMQ(o.letrero, t) : (e >= ord.indexOf('neon') ? 1 : 0); S.neon = e >= ord.indexOf('neon') ? (o.neon ?? 1) : (o.neon ?? 0); if (o.estado === 'neon' && o.neon == null) S.neon = 1; return S; }
/* EL LOCAL (ver la cabecera). Dentro de un put_ */
function localMQ(t, x, z, o = {}) { const C = BAR_MQ.casa, x0 = x - C.ancho / 2, x1 = x + C.ancho / 2, zB = z + C.fondo, E = BAR_MQ.esc, P = BAR_MQ.pue, Pe = BAR_MQ.per, S = barEstadoMQ(t, o), N = clamp(o.noche ?? 0), R = barSitiosLocalMQ(x, z);
  if (!BARX_MQ.casa) barCasaPaintMQ(); if (z - CAM.z < 20) return R;
  /* la acera de losas delante de las dos casas, con su bordillo */
  { const xa1 = C.fila ? x1 + 10 : x1 + 210, za = z - 52, Q = poly3([[x0 - 10, -.25, za], [xa1, -.25, za], [xa1, -.25, z], [x0 - 10, -.25, z]]); if (Q) { ctx.fillStyle = cssc(mixc([186, 178, 166], [70, 72, 92], N * .9)); ctx.fill(Q); ctx.strokeStyle = 'rgba(70,62,60,.35)'; ctx.lineWidth = Math.max(.6 / U, .8 * PS(z)); ctx.beginPath();
      for (let xx = x0 + 30; xx < xa1; xx += 45) { const a = PJ(xx, -.3, za), b = PJ(xx, -.3, z); ctx.moveTo(a[0], a[1]); ctx.lineTo(b[0], b[1]); } { const a = PJ(x0 - 10, -.3, z - 26), b = PJ(xa1, -.3, z - 26); ctx.moveTo(a[0], a[1]); ctx.lineTo(b[0], b[1]); } ctx.stroke();
      const k = poly3([[x0 - 10, -8, za], [xa1, -8, za], [xa1, 0, za], [x0 - 10, 0, za]]); if (k) { ctx.fillStyle = cssc(mixc([206, 200, 190], [80, 82, 104], N * .9)); ctx.fill(k); } } }
  /* el costado izquierdo y el tejado (si se ven) */
  if (!C.fila) {
  if (CAM.x < x0 && BARX_MQ.costado) vplane(BARX_MQ.costado, [x0, zB], [x0, z], -760, 0);
  if (CAM.y < -730) { const Q = poly3([[x0, -730, zB], [x1 + 200, -730, zB], [x1 + 200, -730, z - 14], [x0, -730, z - 14]]); if (Q) { ctx.fillStyle = 'rgb(160,84,58)'; ctx.fill(Q); } }
  /* la casa del vecino (a la derecha, más alta) y su costado derecho */
  if (CAM.x > x1 + 200) { const Q = poly3([[x1 + 200, -980, z], [x1 + 200, -980, zB], [x1 + 200, 0, zB], [x1 + 200, 0, z]]); if (Q) { ctx.fillStyle = 'rgb(150,162,168)'; ctx.fill(Q); } }
  if (BARX_MQ.vecino) vplane(BARX_MQ.vecino, [x1, z + 2], [x1 + 200, z + 2], -980, 0);
  /* la fachada */ vplane(BARX_MQ.casa, [x0, z], [x1, z], -760, 0); }
  rinconSombra([x0 - 10, z], [C.fila ? x1 + 10 : x1 + 200, z], { h: 26, d: 26, a: .3 });
  /* LA PLANTA BAJA, en el plano de la fachada */
  barPlanoMQ(x, z - .4, (g, s) => { const px = Math.max(.5 / s, .05), dia = 1 - N, luzD = clamp(barOpMQ(o.luzDentro, N > .3 ? 1 : 0)), ab = clamp(barTramoMQ(o.abierta, t)), up = S.persiana, hb = Pe.h1 * up;
    /* el marco de madera del escaparate y de la puerta (verde muy oscuro) */ g.fillStyle = 'rgb(34,50,44)'; g.fillRect(-162, -286, 314, 286); g.fillStyle = 'rgba(255,255,255,.08)'; g.fillRect(-162, -286, 314, 3);
    /* el zócalo bajo el escaparate, de cuarterones */ g.fillStyle = 'rgb(44,62,54)'; g.fillRect(E.lx0, -E.h0, E.lx1 - E.lx0, E.h0); g.strokeStyle = 'rgba(0,0,0,.4)'; g.lineWidth = 1.2; g.strokeRect(E.lx0 + 8, -E.h0 + 8, (E.lx1 - E.lx0) / 2 - 12, E.h0 - 16); g.strokeRect(E.lx0 + (E.lx1 - E.lx0) / 2 + 4, -E.h0 + 8, (E.lx1 - E.lx0) / 2 - 12, E.h0 - 16);
    /* EL CRISTAL DEL ESCAPARATE: de día oscuro y con reflejo; de noche, la luz de dentro (cálida y por rendijas si hay lamas) */
    const cristal = (lx0, lx1, h0, h1, puerta) => { const w = lx1 - lx0, hh = h1 - h0;
      g.fillStyle = luzD > .02 ? cssc(mixc([22, 20, 24], [120, 70, 40], luzD * .55)) : 'rgb(24,26,30)'; g.fillRect(lx0, -h1, w, hh);
      if (S.lamas < .98 && luzD < .5) { /* el local vacío: unas cajas, una silla volcada, telarañas (siluetas) */ g.fillStyle = 'rgba(70,66,64,.55)'; if (!puerta) { g.fillRect(lx0 + 12, -h0 - 40, 46, 40); g.fillRect(lx0 + 24, -h0 - 66, 34, 26); g.fillRect(lx1 - 50, -h0 - 30, 36, 30); }
        g.strokeStyle = 'rgba(200,200,200,.15)'; g.lineWidth = .6; g.beginPath(); g.moveTo(lx0, -h1 + 22); g.quadraticCurveTo(lx0 + 10, -h1 + 10, lx0 + 22, -h1); g.moveTo(lx0, -h1 + 12); g.quadraticCurveTo(lx0 + 6, -h1 + 6, lx0 + 12, -h1); g.stroke(); }
      /* las lamas (bajan desde arriba) */ if (S.lamas > .01) { const yl = -h1 + hh * S.lamas, n = Math.ceil(hh / 7);
        for (let i = 0; i < n; i++) { const y = -h1 + i * 7; if (y > yl) break; g.fillStyle = luzD > .02 ? cssc(mixc([60, 52, 46], [255, 196, 120], luzD), .9) : 'rgb(196,190,178)'; g.fillRect(lx0 + 2, y, w - 4, Math.min(2.6, yl - y)); g.fillStyle = luzD > .02 ? 'rgba(20,12,10,.9)' : 'rgb(150,144,134)'; g.fillRect(lx0 + 2, y + 2.6, w - 4, Math.min(4.4, Math.max(0, yl - y - 2.6))); }
        g.fillStyle = 'rgb(120,116,110)'; g.fillRect(lx0 + 1, -h1, w - 2, 4); g.fillRect(lx0 + 1, yl - 1, w - 2, 2.4); g.strokeStyle = 'rgba(80,76,70,.6)'; g.lineWidth = .5; g.beginPath(); for (const f of [.25, .75]) { g.moveTo(lx0 + w * f, -h1); g.lineTo(lx0 + w * f, yl); } g.stroke(); }
      /* el reflejo del día: el cielo arriba, la plaza abajo, una banda en diagonal */
      if (dia > .05) { const gr = g.createLinearGradient(0, -h1, 0, -h0); gr.addColorStop(0, `rgba(190,206,222,${.42 * dia})`); gr.addColorStop(.45, `rgba(170,180,190,${.16 * dia})`); gr.addColorStop(.62, `rgba(150,140,130,${.1 * dia})`); gr.addColorStop(1, `rgba(120,110,100,${.22 * dia})`); g.fillStyle = gr; g.fillRect(lx0, -h1, w, hh);
        g.save(); g.beginPath(); g.rect(lx0, -h1, w, hh); g.clip(); g.fillStyle = `rgba(255,255,255,${.14 * dia})`; g.beginPath(); g.moveTo(lx0 + w * .2, -h1); g.lineTo(lx0 + w * .42, -h1); g.lineTo(lx0 + w * .1, -h0); g.lineTo(lx0 - w * .12, -h0); g.closePath(); g.fill(); g.restore(); }
      g.strokeStyle = 'rgb(28,40,36)'; g.lineWidth = 3; g.strokeRect(lx0, -h1, w, hh); };
    cristal(E.lx0 + 4, E.lx1 - 4, E.h0, E.h1 - 2, false);
    /* «BAR» pintado a mano en el cristal: crema con filete rojo; se descubre de izquierda a derecha al pintar (R.brocha: la punta) */
    if (S.pintado > .005) { const bx = (E.lx0 + E.lx1) / 2, by = -(E.h0 + E.h1) / 2 + 14; g.save(); g.font = '700 74px "Caveat", cursive'; g.textAlign = 'center'; g.textBaseline = 'middle'; const tw = g.measureText('BAR').width, xa = bx - tw / 2 - 4, u = S.pintado, xr = xa + (tw + 8) * u;
      g.beginPath(); g.rect(xa - 6, by - 60, xr - xa + 6, 120); g.clip(); g.lineWidth = 4; g.strokeStyle = 'rgba(170,34,34,.9)'; g.strokeText('BAR', bx, by); g.fillStyle = 'rgb(250,236,196)'; g.fillText('BAR', bx, by);
      g.restore();
      g.strokeStyle = 'rgba(250,236,196,.9)'; g.lineWidth = 2; g.beginPath(); g.moveTo(xa + 4, by + 30); g.quadraticCurveTo(bx, by + 36, xa + 4 + (tw) * Math.min(1, u * 1.05), by + 30); if (u > .2) g.stroke();
      R.brocha = barBrochaMQ(t, x, z, u); }
    /* LA PUERTA: de madera, con cristal arriba; se abre hacia dentro (bisagra a la derecha) */
    { const w = P.lx1 - P.lx0, hh = P.h1 - P.h0; g.fillStyle = luzD > .02 ? cssc(mixc([10, 8, 10], [90, 40, 30], luzD * .6)) : 'rgb(10,10,12)'; g.fillRect(P.lx0, -P.h1, w, hh);
      if (luzD > .02 && ab > .02) { const gr = g.createLinearGradient(P.lx1, 0, P.lx0, 0); gr.addColorStop(0, `rgba(230,60,60,${.25 * luzD})`); gr.addColorStop(1, 'rgba(230,60,60,0)'); g.fillStyle = gr; g.fillRect(P.lx0, -P.h1, w, hh); }
      const wl = w * (1 - .82 * ab), xl = P.lx1 - wl; g.save(); g.translate(xl, 0);
      g.fillStyle = 'rgb(40,56,48)'; g.fillRect(0, -P.h1, wl, hh); g.fillStyle = 'rgba(255,255,255,.07)'; g.fillRect(0, -P.h1, Math.max(1, wl * .05), hh);
      g.save(); g.scale(wl / w, 1); cristal(10, w - 10, 112, P.h1 - 14, true); g.strokeStyle = 'rgba(0,0,0,.4)'; g.lineWidth = 1.2; g.strokeRect(12, -96, w - 24, 76); g.restore();
      g.fillStyle = 'rgb(190,160,80)'; g.fillRect(wl * .1, -112, 4, 18); g.restore();
      g.fillStyle = 'rgb(120,110,96)'; g.fillRect(P.lx0 - 4, -2, w + 8, 4); }
    /* el montante entre escaparate y puerta, y el dintel */ g.fillStyle = 'rgb(30,44,38)'; g.fillRect(E.lx1, -262, P.lx0 - E.lx1, 262); g.fillRect(-162, -286, 314, 24);
    /* LA PERSIANA (sube enrollándose en su caja) */
    if (up < .999 && BARX_MQ.persiana) { const Pr = BARX_MQ.persiana, hv = Pe.h1 - hb, sw = Pe.lx1 - Pe.lx0; g.imageSmoothingEnabled = true; g.drawImage(Pr.c, 0, (Pr.h - hv) / Pr.h * Pr.c.height, Pr.c.width, hv / Pr.h * Pr.c.height, Pe.lx0, -Pe.h1, sw, hv);
      g.fillStyle = 'rgba(20,20,24,.35)'; g.fillRect(Pe.lx0, -hb, sw, 2.5); g.fillStyle = 'rgb(60,62,66)'; g.fillRect(Pe.lx0 - 4, -Pe.h1, 4, Pe.h1); g.fillRect(Pe.lx1, -Pe.h1, 4, Pe.h1); }
    /* la caja de la persiana */ g.fillStyle = 'rgb(96,100,104)'; g.fillRect(Pe.lx0 - 6, -282, Pe.lx1 - Pe.lx0 + 12, 20); g.fillStyle = 'rgba(255,255,255,.2)'; g.fillRect(Pe.lx0 - 6, -282, Pe.lx1 - Pe.lx0 + 12, 2); g.fillStyle = 'rgba(0,0,0,.25)'; g.fillRect(Pe.lx0 - 6, -264, Pe.lx1 - Pe.lx0 + 12, 2);
    /* el polvo al subir: cae de la caja y se queda en el aire un rato */
    const pT = Array.isArray(o.persiana) ? o.persiana : null; if (pT || (up > .02 && up < .98)) { const e = pT ? t - pT[0] : up * 2.5, dur = pT ? Math.max(.5, pT[1] - pT[0]) + 2.8 : 3; if (e > 0 && e < dur) { const A = clamp(e / .3) * clamp((dur - e) / 1.2);
      for (let i = 0; i < 70; i++) { const s0 = hsh(i, 61) * (dur - 1.4), age = e - s0; if (age < 0 || age > 2.6) continue; const xx = Pe.lx0 + hsh(i, 62) * (Pe.lx1 - Pe.lx0), yy = -262 + age * age * 22 + age * 18 * hsh(i, 63) + Math.sin(age * 3 + i) * 4, rr = .8 + hsh(i, 64) * 2.2;
        g.fillStyle = `rgba(214,200,176,${.65 * A * (1 - age / 2.6)})`; g.beginPath(); g.arc(xx + Math.sin(age * 2 + i) * 6, yy, rr, 0, TAU); g.fill(); }
      for (let i = 0; i < 5; i++) { const age = e - i * .35; if (age < 0 || age > 2.4) continue; const cx = Pe.lx0 + (i + .5) / 5 * (Pe.lx1 - Pe.lx0), r = 14 + age * 26; const gr = g.createRadialGradient(cx, -262 + age * 30, 0, cx, -262 + age * 30, r); gr.addColorStop(0, `rgba(210,196,170,${.35 * A * (1 - age / 2.4)})`); gr.addColorStop(1, 'rgba(210,196,170,0)'); g.fillStyle = gr; g.fillRect(cx - r, -262 + age * 30 - r, 2 * r, 2 * r); } } }
  });
  /* EL NEÓN, sobre la puerta (colgado a medias: más bajo y torcido) */
  if (S.letrero > .01) { const nh = BAR_MQ.neonH, ch = (nh[0] + nh[1]) / 2 - (1 - S.letrero) * 60, lx = (BAR_MQ.neonLx[0] + BAR_MQ.neonLx[1]) / 2;
    const Rn = barNeonMQ(t, x + lx, ch, z - 3, { texto: o.texto, neon: S.neon, parpadeo: o.parpadeo, chispa: o.chispa, zumba: o.zumba, ancho: BAR_MQ.neonLx[1] - BAR_MQ.neonLx[0], alto: (nh[1] - nh[0]) * (o.sub ? .66 : .9) });
    if (o.sub) barNeonMQ(t, x + lx, Rn.h0 - 12, z - 3, { texto: o.sub, neon: o.subNeon ?? S.neon, parpadeo: o.parpadeo, zumba: o.zumba, ancho: 140, alto: 22, marco: false });
    R.neon = [x + lx, ch, z - 3];
    /* de noche (o al atardecer), el rojo en la pared y en la acera */ const kL = barNeonTotalMQ(t, o, S); if (kL > .01) { const p = PJ(x + lx, -ch, z - 3), s = PS(z), aN = .5 + .5 * N; LGT(p[0], p[1], 200 * s, '255,60,70', .5 * kL * aN); LGT(p[0], PJ(x + lx, -10, z - 40)[1], 230 * s, '255,50,60', .32 * kL * aN); } }
  return R; }
/* cuánto luce el letrero entero (para la luz que echa) */
function barNeonTotalMQ(t, o, S) { const txt = o.texto ?? 'TEQUILA', n = txt.replace(/ /g, '').length; let s = 0; for (let i = 0; i < n; i++) s += barNeonLuzMQ(t, i, n, { neon: S.neon, parpadeo: o.parpadeo, zumba: o.zumba }); return s / n; }
/* LO QUE BRILLA DE NOCHE, después del velo: el neón otra vez (encima, con su brillo), la luz cálida por las lamas y el rojo en la acera */
function barEmiteMQ(t, x, z, o, N, tapado) { const S = barEstadoMQ(t, o), luzD = clamp(barOpMQ(o.luzDentro, N > .3 ? 1 : 0)), E = BAR_MQ.esc, P = BAR_MQ.pue, kN = clamp((N - .05) / .4);
  if (luzD > .02 && S.persiana > .5 && !tapado) { barPlanoMQ(x, z - .5, g => { g.save(); g.globalCompositeOperation = 'screen'; const rend = (lx0, lx1, h0, h1) => { const w = lx1 - lx0, hh = h1 - h0;
      if (S.lamas > .5) { g.fillStyle = `rgba(255,170,90,${.55 * luzD * kN})`; for (let y = -h1 + 2.6; y < -h0; y += 7) g.fillRect(lx0 + 2, y, w - 4, 2.2); }
      else { g.fillStyle = `rgba(255,170,90,${.35 * luzD * kN})`; g.fillRect(lx0, -h1, w, hh); } };
    rend(E.lx0 + 4, E.lx1 - 4, E.h0, E.h1 - 2); rend(P.lx0 + 10, P.lx1 - 10, 112, P.h1 - 14); g.restore(); }); }
  if (S.letrero > .01 && kN > .01) { const nh = BAR_MQ.neonH, ch = (nh[0] + nh[1]) / 2 - (1 - S.letrero) * 60, lx = (BAR_MQ.neonLx[0] + BAR_MQ.neonLx[1]) / 2, kL = barNeonTotalMQ(t, o, S);
    if (kL > .01) { ctx.save(); ctx.globalCompositeOperation = 'screen'; ctx.globalAlpha = kN * .55; barNeonMQ(t, x + lx, ch, z - 3, { texto: o.texto, neon: S.neon, parpadeo: o.parpadeo, zumba: o.zumba, marco: false, ancho: BAR_MQ.neonLx[1] - BAR_MQ.neonLx[0], alto: (nh[1] - nh[0]) * (o.sub ? .66 : .9) }); ctx.restore(); T0();
      /* el charco rojo en la acera y el adoquín */ const za = z - 40, s = PS(za); if (za - CAM.z > 20 && !tapado) { const c = PJ(x + lx, 0, za), rx = 260 * s, ry = Math.max(4, rx * clamp((0 - CAM.y) / Math.max(60, za - CAM.z), .05, .6)); ctx.save(); ctx.globalCompositeOperation = 'screen'; ctx.translate(c[0], c[1]); ctx.scale(1, ry / rx); const gr = ctx.createRadialGradient(0, 0, 0, 0, 0, rx); gr.addColorStop(0, `rgba(255,50,60,${.32 * kL * kN})`); gr.addColorStop(1, 'rgba(255,50,60,0)'); ctx.fillStyle = gr; ctx.fillRect(-rx, -rx, 2 * rx, 2 * rx); ctx.restore(); T0(); } } } }

/* ===================================================================== EL BAR POR DENTRO ===================================================================== */
/* PLANTA (cm; la cámara mira hacia +z, desde la calle): la sala va de x −600 a 560; la pared del fondo en z 960, el techo a 300.
   En la pared del fondo, de izquierda a derecha: el corcho de los recortes (x −585…−235, h 118…262) sobre el piano; la botellería con espejo
   (x −190…230) detrás de la barra, con el reloj parado a las diez encima (20, 262); la ventana con lamas (x 300…520, h 104…250), por la que se
   ve la plaza de noche y el neón del revés. La barra, a lo ancho: x −260…260, z 680…730, a 100 de alto; detrás, la tarima de cajas de Tequila
   (72 de alto, z 760…820: tequilaMQ con seca o erguido asoma lo justo). Los taburetes, en z 640 (asiento a 62). El piano, contra el fondo a la izquierda (x −560…−400, z 880…940). En la pared
   derecha, la puerta de la calle (z 300…420). La lámpara del interrogatorio cuelga sobre la barra (−20, boca a 172, z 705); el ventilador, del
   techo, en (−40, z 600). Las rayas de las lamas entran en diagonal desde arriba a la derecha y cruzan la pared, la barra y a quien esté delante */
const BAR_FONDO_MQ = { u0: -600, u1: 560, H: 300 };
/* la pared del fondo entera (1160 × 300; u = x + 600, v = 300 − h): papel pintado de rayas oscuras sobre zócalo de madera, el marco del corcho,
   la botellería (espejo, dos estantes de vidrio y botellas que brillan), el reloj parado a las diez, el marco de la ventana y un cuadro */
function barFondoPaintMQ() { const D = BAR_MQ.dentro, Wc = BAR_FONDO_MQ.u1 - BAR_FONDO_MQ.u0, Hc = BAR_FONDO_MQ.H, X = x => x - BAR_FONDO_MQ.u0, V = h => Hc - h, r = mulberry32(3801);
  const T = matWallpaper(Wc, Hc, { c: [70, 62, 58], ink: [48, 42, 40], cell: 18, roll: 40, motif: 'rayas', seed: 3802, d: 1.25 }), g = T.g;
  g.fillStyle = 'rgba(30,24,22,.35)'; for (let x = 0; x < Wc; x += 18) g.fillRect(x, 0, 6, Hc);
  /* el zócalo de madera (hasta 100) y su moldura */ const Z = matWood(Wc, 100, { seed: 3803, c: [70, 46, 34], plank: 100 }); g.drawImage(Z.c, 0, V(100), Wc, 100); g.fillStyle = 'rgba(0,0,0,.35)'; for (let x = 10; x < Wc; x += 70) g.strokeRect(x, V(88), 56, 76);
  g.fillStyle = 'rgb(84,58,42)'; g.fillRect(0, V(104), Wc, 6); g.fillStyle = 'rgba(255,230,200,.18)'; g.fillRect(0, V(104), Wc, 1.5);
  /* la cornisa del techo */ g.fillStyle = 'rgb(60,50,46)'; g.fillRect(0, 0, Wc, 10); g.fillStyle = 'rgba(0,0,0,.4)'; g.fillRect(0, 10, Wc, 6);
  /* el marco del corcho (el corcho y los recortes van en su propia textura) */ const Rc = D.recortes; g.fillStyle = 'rgb(46,32,24)'; g.fillRect(X(Rc.x0) - 6, V(Rc.h1) - 6, Rc.x1 - Rc.x0 + 12, Rc.h1 - Rc.h0 + 12); g.fillStyle = 'rgba(0,0,0,.4)'; g.fillRect(X(Rc.x0) - 6, V(Rc.h0) + 6, Rc.x1 - Rc.x0 + 12, 6);
  /* LA BOTELLERÍA: el espejo con marco, dos estantes y las botellas */ const B = D.botellas, bx0 = X(B.x0), bx1 = X(B.x1);
  g.fillStyle = 'rgb(54,38,28)'; g.fillRect(bx0 - 10, V(244), bx1 - bx0 + 20, 150); const mg = g.createLinearGradient(bx0, V(236), bx1, V(104)); mg.addColorStop(0, 'rgb(90,92,100)'); mg.addColorStop(.45, 'rgb(56,58,66)'); mg.addColorStop(.52, 'rgb(84,86,94)'); mg.addColorStop(1, 'rgb(40,40,46)'); g.fillStyle = mg; g.fillRect(bx0, V(236), bx1 - bx0, 132);
  for (let i = 0; i < 30; i++) { g.fillStyle = `rgba(220,226,240,${.03 + r() * .05})`; g.fillRect(bx0 + r() * (bx1 - bx0), V(236), 1.2, 132); }
  for (const sh of [126, 180]) { const lg = g.createLinearGradient(0, V(sh), 0, V(sh + 46)); lg.addColorStop(0, 'rgba(255,244,226,.75)'); lg.addColorStop(.35, 'rgba(255,244,226,.28)'); lg.addColorStop(1, 'rgba(255,244,226,0)'); g.fillStyle = lg; g.fillRect(bx0, V(sh + 46), bx1 - bx0, 46);
    g.fillStyle = 'rgba(20,16,16,.6)'; g.fillRect(bx0 + 4, V(sh) + 2, bx1 - bx0 - 8, 4); g.fillStyle = 'rgba(230,240,246,.7)'; g.fillRect(bx0 + 4, V(sh), bx1 - bx0 - 8, 1.8);
    let x = bx0 + 10; while (x < bx1 - 14) { const bw = 6 + r() * 6, bh = 22 + r() * 18, kind = r(), col = pick3(r, [[150, 110, 60], [70, 110, 80], [200, 190, 160], [110, 60, 40], [60, 60, 70], [220, 170, 90]]), by = V(sh);
      g.fillStyle = cssc(shc(col, -.55), .92); g.beginPath(); if (kind < .4) g.roundRect(x, by - bh, bw, bh, [bw * .3, bw * .3, 1, 1]); else { g.moveTo(x, by); g.lineTo(x, by - bh * .6); g.quadraticCurveTo(x, by - bh * .74, x + bw * .36, by - bh * .8); g.lineTo(x + bw * .36, by - bh); g.lineTo(x + bw * .64, by - bh); g.lineTo(x + bw * .64, by - bh * .8); g.quadraticCurveTo(x + bw, by - bh * .74, x + bw, by - bh * .6); g.lineTo(x + bw, by); g.closePath(); } g.fill();
      if (r() < .75) { g.fillStyle = r() < .5 ? 'rgba(240,230,200,.7)' : 'rgba(30,24,20,.6)'; g.fillRect(x + bw * .12, by - bh * .5, bw * .76, bh * .2); }
      /* el brillo: el canto encendido por la luz de abajo, una raya blanca y un punto (cine negro: las botellas son lo que más brilla) */ g.strokeStyle = 'rgba(255,248,236,.55)'; g.lineWidth = .8; g.stroke(); g.fillStyle = 'rgba(255,250,240,.55)'; g.fillRect(x + 1, by - bh * .3, bw - 2, bh * .3); g.fillStyle = 'rgba(255,255,255,.9)'; g.fillRect(x + bw * .18, by - bh * .86, Math.max(1, bw * .12), bh * .7); g.fillStyle = 'rgba(255,255,255,.95)'; g.fillRect(x + bw * .6, by - bh * .9, 1, 2);
      g.fillStyle = 'rgb(60,52,40)'; g.fillRect(x + bw * .34, by - bh - 2.4, bw * .32, 2.6); x += bw + 2 + r() * 5; } }
  /* EL RELOJ, parado a las diez */ { const [cx, ch] = D.reloj, c = [X(cx), V(ch)], R0 = 19; g.fillStyle = 'rgba(0,0,0,.35)'; g.beginPath(); g.arc(c[0] + 2, c[1] + 3, R0 + 3, 0, TAU); g.fill(); g.fillStyle = 'rgb(44,36,30)'; g.beginPath(); g.arc(c[0], c[1], R0 + 3, 0, TAU); g.fill(); g.fillStyle = 'rgb(236,230,214)'; g.beginPath(); g.arc(c[0], c[1], R0, 0, TAU); g.fill();
    g.fillStyle = 'rgb(40,36,34)'; for (let i = 0; i < 12; i++) { const a = i / 12 * TAU; g.save(); g.translate(c[0] + Math.sin(a) * R0 * .82, c[1] - Math.cos(a) * R0 * .82); g.rotate(a); g.fillRect(-.7, -2.2, 1.4, i % 3 ? 2.6 : 4.4); g.restore(); }
    g.strokeStyle = 'rgb(20,18,18)'; g.lineCap = 'round'; g.lineWidth = 2.2; g.beginPath(); g.moveTo(c[0], c[1]); g.lineTo(c[0] + Math.sin(10 / 12 * TAU) * R0 * .52, c[1] - Math.cos(10 / 12 * TAU) * R0 * .52); g.stroke(); g.lineWidth = 1.4; g.beginPath(); g.moveTo(c[0], c[1]); g.lineTo(c[0], c[1] - R0 * .78); g.stroke(); g.fillStyle = 'rgb(20,18,18)'; g.beginPath(); g.arc(c[0], c[1], 1.6, 0, TAU); g.fill();
    g.fillStyle = 'rgba(255,255,255,.35)'; g.beginPath(); g.ellipse(c[0] - 6, c[1] - 8, 7, 3, -.5, 0, TAU); g.fill(); }
  /* el marco de la ventana (el hueco se pinta en cada cuadro: la noche, el neón del revés, el siete) */ const Vn = D.ventana; g.fillStyle = 'rgb(40,30,24)'; g.fillRect(X(Vn.x0) - 8, V(Vn.h1) - 8, Vn.x1 - Vn.x0 + 16, Vn.h1 - Vn.h0 + 16); g.fillStyle = 'rgb(70,56,46)'; g.fillRect(X(Vn.x0) - 12, V(Vn.h0), Vn.x1 - Vn.x0 + 24, 7);
  /* un cuadro: un pato con sombrero, en sombra (entre la botellería y la ventana) */ g.fillStyle = 'rgb(40,30,24)'; g.fillRect(X(244), V(222), 44, 56); g.fillStyle = 'rgb(150,144,130)'; g.fillRect(X(248), V(218), 36, 48); g.fillStyle = 'rgb(50,46,44)'; g.beginPath(); g.ellipse(X(266), V(186), 9, 7, 0, 0, TAU); g.fill(); g.fillRect(X(257), V(200), 18, 3); g.fillRect(X(261), V(206), 10, 6);
  /* el colgador con una gabardina y un sombrero, a la izquierda del corcho no: a la derecha de la ventana no cabe; junto al piano, abajo */
  texDesgaste(T, { ao: [24, 30, 30, 30], aoA: .5, manchas: 8, manchaR: 70, seed: 3804, grano: .2 });
  BARX_MQ.fondo = T;
  /* EL CORCHO DE LOS RECORTES (350 × 144, 3 px por cm): recortes del Eco de Almagre con su cabecera, titular (manchas de titular), una foto
     pequeña en pixel, columnas de letra; chinchetas; uno, el del roscón, dos veces. El hilo rojo y sus chinchetas van en color (barMQ) */
  const Rw = Rc.x1 - Rc.x0, Rh = Rc.h1 - Rc.h0, Kc = tex(Rw, Rh, 3), gc = Kc.g, rr = mulberry32(3805);
  gc.fillStyle = 'rgb(176,136,92)'; gc.fillRect(0, 0, Rw, Rh); for (let i = 0; i < 2600; i++) { gc.fillStyle = rr() < .5 ? 'rgba(120,84,50,.35)' : 'rgba(214,180,130,.3)'; gc.fillRect(rr() * Rw, rr() * Rh, .4 + rr() * .8, .4 + rr() * .8); }
  const TIT = ['UN PATO DETIENE LA LLUVIA', 'LICENCIA PARA GRAZNAR', 'ALGUIEN SECA ALMAGRE', 'UN CUBITO TALADRA EL ESTANQUE', 'ESTATUA DE ORO PARA RAMIRO', 'TRES DÍAS DE LLUVIA', 'UN ROSCÓN DE TRES METROS',
    'RAMIRO LAGOS CONTRA SU FOTOCOPIA', 'MEDIO PUEBLO SE DISFRAZA DE ÉL', 'ALMAGRE GANA LAS ELECCIONES DE REJILLA', 'LA FOTOCOPIA SE MOJA', 'PRIMER JUICIO EN ALMAGRE', 'UNA CARTA POR VECINO', 'EL OCTAVO VUELVE', 'UN ROSCÓN DE TRES METROS', 'AGUA PROPIA'];
  const pins = []; let k = 0;
  for (let fila = 0; fila < 3; fila++) for (let col = 0; col < 6; col++) { if (k >= TIT.length) break; const w = 40 + rr() * 16, h = 30 + rr() * 14, cx = 14 + col * (Rw - 28) / 5.4 + (rr() - .5) * 10, cy = 10 + fila * (Rh - 20) / 2.6 + (rr() - .5) * 8, rot = (rr() - .5) * .16, tit = TIT[k++];
    gc.save(); gc.translate(cx + w / 2, cy + h / 2); gc.rotate(rot); gc.fillStyle = 'rgba(30,20,10,.35)'; gc.fillRect(-w / 2 + 1, -h / 2 + 1.4, w, h); gc.fillStyle = `rgb(${236 - rr() * 22},${230 - rr() * 22},${210 - rr() * 30})`; gc.fillRect(-w / 2, -h / 2, w, h);
    gc.fillStyle = 'rgb(40,36,34)'; gc.font = '700 3px "Playfair Display", serif'; gc.textAlign = 'left'; gc.textBaseline = 'top'; gc.fillText('El Eco de Almagre', -w / 2 + 2, -h / 2 + 1.5, w - 4); gc.fillRect(-w / 2 + 2, -h / 2 + 5, w - 4, .4);
    gc.font = '5.2px "Bebas Neue", sans-serif'; const L = tit.split(' '); let line = '', ly = -h / 2 + 6.5; for (const wd of L) { const tt = line ? line + ' ' + wd : wd; if (gc.measureText(tt).width > w - 4 && line) { gc.fillText(line, -w / 2 + 2, ly); ly += 5; line = wd; } else line = tt; } gc.fillText(line, -w / 2 + 2, ly); ly += 6;
    const fw = w * .42, fh = Math.max(6, h - (ly + h / 2) - 3); gc.fillStyle = 'rgb(120,116,110)'; gc.fillRect(-w / 2 + 2, ly, fw, fh); gc.fillStyle = 'rgb(60,58,56)'; for (let i = 0; i < 9; i++) gc.fillRect(-w / 2 + 2 + rr() * (fw - 2), ly + rr() * (fh - 2), 2, 2);
    /* un pato en la foto (un borrón con sombrero) */ gc.fillStyle = 'rgb(40,38,36)'; gc.fillRect(-w / 2 + 2 + fw * .35, ly + fh * .4, fw * .3, fh * .4); gc.fillRect(-w / 2 + 2 + fw * .3, ly + fh * .32, fw * .4, 1.2);
    gc.fillStyle = 'rgba(70,66,62,.7)'; for (let yy = ly; yy < h / 2 - 2; yy += 1.6) gc.fillRect(-w / 2 + 4 + fw, yy, w - fw - 6, .55);
    gc.restore(); const pin = [cx + w / 2 + (rr() - .5) * w * .3, cy + 2]; pins.push(pin); gc.fillStyle = 'rgba(0,0,0,.4)'; gc.beginPath(); gc.arc(pin[0] + .6, pin[1] + .8, 1.6, 0, TAU); gc.fill(); gc.fillStyle = 'rgb(200,200,196)'; gc.beginPath(); gc.arc(pin[0], pin[1], 1.5, 0, TAU); gc.fill(); }
  /* dos fotos sueltas y una tarjeta del siete */ for (const [x, y, a] of [[Rw * .5, Rh * .82, .1], [Rw * .82, Rh * .78, -.12]]) { gc.save(); gc.translate(x, y); gc.rotate(a); gc.fillStyle = 'rgb(240,238,230)'; gc.fillRect(-11, -9, 22, 18); gc.fillStyle = 'rgb(90,88,86)'; gc.fillRect(-9, -7, 18, 12); gc.fillStyle = 'rgb(30,30,30)'; gc.fillRect(-3, -4, 6, 6); gc.fillRect(-4, -5, 8, 1.4); gc.restore(); }
  texDesgaste(Kc, { ao: [8, 8, 8, 8], aoA: .4, seed: 3806 }); BARX_MQ.corcho = Kc; BARX_MQ.pins = pins;
  /* las paredes de los lados (900 × 300): el mismo papel y el mismo zócalo; la derecha, con la puerta de la calle (z 300…420) */
  const Ld = matWallpaper(900, 300, { c: [62, 54, 50], ink: [44, 38, 36], cell: 18, roll: 40, motif: 'rayas', seed: 3807, d: .8 }), gl = Ld.g; gl.fillStyle = 'rgba(30,24,22,.35)'; for (let x = 0; x < 900; x += 18) gl.fillRect(x, 0, 6, 300); { const Z2 = matWood(900, 100, { seed: 3808, c: [64, 42, 32], plank: 100, d: .8 }); gl.drawImage(Z2.c, 0, 200, 900, 100); } gl.fillStyle = 'rgb(80,56,40)'; gl.fillRect(0, 196, 900, 5); gl.fillStyle = 'rgb(56,46,42)'; gl.fillRect(0, 0, 900, 10);
  texDesgaste(Ld, { ao: [24, 20, 0, 0], aoA: .5, manchas: 6, seed: 3809, grano: .2 }); BARX_MQ.lado = Ld;
  const Rd = tex(900, 300, .8), gr2 = Rd.g; gr2.drawImage(Ld.c, 0, 0, 900, 300); /* la puerta de la calle: u = z − 200 + … (la pared derecha va de z 960 (u 0) a z 60 (u 900)) */ { const u0 = 960 - 420, u1 = 960 - 300; gr2.fillStyle = 'rgb(30,24,20)'; gr2.fillRect(u0 - 6, 300 - 236, u1 - u0 + 12, 236); gr2.fillStyle = 'rgb(46,40,36)'; gr2.fillRect(u0, 300 - 230, u1 - u0, 230); gr2.fillStyle = 'rgb(90,96,110)'; gr2.fillRect(u0 + 12, 300 - 214, u1 - u0 - 24, 100); gr2.fillStyle = 'rgba(30,26,24,.8)'; for (let y = 300 - 214; y < 300 - 114; y += 6) gr2.fillRect(u0 + 12, y, u1 - u0 - 24, 3); gr2.fillStyle = 'rgb(170,150,90)'; gr2.fillRect(u0 + 10, 300 - 110, 4, 14); }
  BARX_MQ.derecha = Rd;
  /* el suelo: tablas a lo ancho, oscuras y gastadas; el techo: oscuro, con vigas */
  const F = matWood(1200, 900, { seed: 3810, c: [66, 48, 36], plank: 16, d: .9, scratch: 120 }); texDesgaste(F, { manchas: 14, manchaR: 80, seed: 3811, grano: .2 }); BARX_MQ.suelo = F;
  const Tc = tex(1200, 900, .5), gt = Tc.g; gt.fillStyle = 'rgb(40,36,34)'; gt.fillRect(0, 0, 1200, 900); for (let y = 40; y < 900; y += 130) { gt.fillStyle = 'rgb(24,20,18)'; gt.fillRect(0, y, 1200, 24); gt.fillStyle = 'rgba(255,240,220,.07)'; gt.fillRect(0, y + 21, 1200, 3); } BARX_MQ.techo = Tc;
  /* el frente de la barra (520 × 100): madera oscura en cuarterones, con brillo arriba; el tablero: madera pulida */
  const Fb = matWood(520, 100, { seed: 3812, c: [58, 36, 26], plank: 100, d: 1.4 }), gf = Fb.g; for (let x = 8; x < 520; x += 86) { gf.fillStyle = 'rgba(0,0,0,.35)'; gf.fillRect(x, 14, 76, 66); gf.fillStyle = 'rgba(255,230,200,.1)'; gf.fillRect(x + 4, 18, 68, 58); gf.fillStyle = 'rgba(0,0,0,.25)'; gf.fillRect(x + 4, 74, 68, 4); }
  gf.fillStyle = 'rgb(84,58,40)'; gf.fillRect(0, 0, 520, 10); gf.fillStyle = 'rgba(255,240,220,.3)'; gf.fillRect(0, 0, 520, 1.5); gf.fillStyle = 'rgb(30,20,16)'; gf.fillRect(0, 90, 520, 10); texDesgaste(Fb, { mugre: 30, mugreA: .4, rozaduras: { y: 30, h: 30, n: 50 }, seed: 3813 }); BARX_MQ.barraF = Fb;
  const Tb = matWood(520, 50, { seed: 3814, c: [74, 48, 34], plank: 50, d: 1.4 }), gb = Tb.g; const gg = gb.createLinearGradient(0, 0, 520, 0); gg.addColorStop(0, 'rgba(255,255,255,0)'); gg.addColorStop(.48, 'rgba(255,255,255,.22)'); gg.addColorStop(.56, 'rgba(255,255,255,0)'); gb.fillStyle = gg; gb.fillRect(0, 0, 520, 50);
  for (let i = 0; i < 7; i++) { gb.strokeStyle = 'rgba(255,255,255,.12)'; gb.lineWidth = .5; gb.beginPath(); gb.arc(40 + i * 70 + r() * 20, 20 + r() * 14, 4, 0, TAU); gb.stroke(); } BARX_MQ.barraT = Tb;
  /* el humo: una nube blanda, desenfocada una vez */ const [hc, hg] = barLienzoMQ(256, 128); hg.filter = 'blur(18px)'; for (let i = 0; i < 14; i++) { hg.fillStyle = `rgba(255,255,255,${.25 + r() * .2})`; hg.beginPath(); hg.ellipse(50 + r() * 156, 44 + r() * 40, 20 + r() * 30, 10 + r() * 14, 0, 0, TAU); hg.fill(); } hg.filter = 'none'; BARX_MQ.humo = hc;
  /* la sombra del ventilador en la pared: cuatro aspas, desenfocadas una vez */ const [vc, vg] = barLienzoMQ(256, 256); vg.filter = 'blur(6px)'; vg.fillStyle = 'rgba(0,0,0,.9)'; vg.translate(128, 128); for (let i = 0; i < 4; i++) { vg.rotate(TAU / 4); vg.beginPath(); vg.ellipse(56, 0, 50, 13, .12, 0, TAU); vg.fill(); } vg.beginPath(); vg.arc(0, 0, 14, 0, TAU); vg.fill(); vg.filter = 'none'; BARX_MQ.ventSombra = vc; }
LOAD_MO.push(['Bajando las lamas del Bar Tequila…', () => barFondoPaintMQ()]);

/* la ventana del fondo, por dentro: la plaza de noche, la farola, el siete con las luces (o.bus) y el neón del revés; encima, las lamas.
   Se pinta en el plano de la pared, en coordenadas de la pared (x, −h). En color (va después del gris) */
function barVentanaMQ(t, g, o) { const Vn = BAR_MQ.dentro.ventana, w = Vn.x1 - Vn.x0, hh = Vn.h1 - Vn.h0, x0 = Vn.x0, y0 = -Vn.h1, bus = clamp(barOpMQ(o.bus, 0)), neon = clamp(barOpMQ(o.neon, 1));
  g.save(); g.beginPath(); g.rect(x0, y0, w, hh); g.clip();
  const gr = g.createLinearGradient(0, y0, 0, y0 + hh); gr.addColorStop(0, 'rgb(20,24,44)'); gr.addColorStop(.7, 'rgb(34,36,58)'); gr.addColorStop(1, 'rgb(40,36,46)'); g.fillStyle = gr; g.fillRect(x0, y0, w, hh);
  /* la plaza: la torre a lo lejos, una farola, el banco */ g.fillStyle = 'rgb(14,16,28)'; g.fillRect(x0 + w * .18, y0 + hh * .2, w * .16, hh * .6); g.fillStyle = 'rgba(255,230,170,.8)'; g.beginPath(); g.arc(x0 + w * .26, y0 + hh * .32, 4, 0, TAU); g.fill();
  { const fx = x0 + w * .78, fy = y0 + hh * .3, rg = g.createRadialGradient(fx, fy, 0, fx, fy, 60); rg.addColorStop(0, 'rgba(255,214,150,.75)'); rg.addColorStop(1, 'rgba(255,214,150,0)'); g.fillStyle = rg; g.fillRect(fx - 60, fy - 60, 120, 120); g.fillStyle = 'rgb(10,10,14)'; g.fillRect(fx - 1.2, fy, 2.4, hh); g.fillStyle = 'rgb(255,236,190)'; g.fillRect(fx - 4, fy - 5, 8, 8); }
  g.fillStyle = 'rgb(12,12,16)'; g.fillRect(x0, y0 + hh * .86, w, hh * .14);
  /* el siete, parado delante, con las luces encendidas */ if (bus > .01) { const by = y0 + hh * .46, bh = hh * .44; g.globalAlpha = bus; g.fillStyle = 'rgb(120,74,30)'; g.fillRect(x0 - 10, by, w + 20, bh); g.fillStyle = 'rgb(255,214,140)'; for (let i = 0; i < 5; i++) g.fillRect(x0 + 6 + i * 46, by + 8, 36, bh * .36); g.fillStyle = 'rgb(240,226,196)'; g.fillRect(x0 - 10, by + bh * .56, w + 20, 4);
    g.fillStyle = 'rgb(255,250,220)'; g.beginPath(); g.arc(x0 + 10, by + bh * .78, 5, 0, TAU); g.fill(); const lg = g.createRadialGradient(x0 + 10, by + bh * .78, 0, x0 + 10, by + bh * .78, 50); lg.addColorStop(0, 'rgba(255,240,200,.6)'); lg.addColorStop(1, 'rgba(255,240,200,0)'); g.fillStyle = lg; g.fillRect(x0 - 40, by + bh * .78 - 50, 100, 100); g.globalAlpha = 1; }
  /* el neón, del revés, arriba: un resplandor rojo y las letras al revés, cortadas por el marco */
  if (neon > .01) { const z = t, k = neon * (.94 + .06 * Math.sin(z * 50) * Math.sin(z * 3.1)), rg = g.createRadialGradient(x0 + w * .55, y0 + 4, 0, x0 + w * .55, y0 + 4, w * .7); rg.addColorStop(0, `rgba(255,40,56,${.65 * k})`); rg.addColorStop(1, 'rgba(255,40,56,0)'); g.fillStyle = rg; g.fillRect(x0, y0, w, hh);
    const N = barNeonLetrasMQ('TEQUILA'), sc = (w * 1.25) / N.w; g.save(); g.translate(x0 + w * .5, y0 + 22); g.scale(-1, 1); g.globalAlpha = k; g.imageSmoothingEnabled = true; for (const Lt of N.L) if (Lt) g.drawImage(Lt.on, -w * .62 + Lt.x * sc, -(N.pad + N.px * .78) * sc, Lt.w * sc, Lt.on.height * sc); g.restore(); }
  /* LAS LAMAS: listones claros con rendijas por las que pasa el rojo y la noche */
  for (let y = y0; y < y0 + hh; y += 8) { g.fillStyle = 'rgb(150,144,136)'; g.fillRect(x0, y, w, 3.6); g.fillStyle = 'rgba(255,255,255,.35)'; g.fillRect(x0, y, w, .8); if (neon > .01) { g.fillStyle = `rgba(255,70,80,${.4 * neon * clamp(1 - (y - y0) / hh * 1.4)})`; g.fillRect(x0, y, w, 1.2); } }
  g.fillStyle = 'rgba(60,56,52,.8)'; g.fillRect(x0 + w * .3, y0, 1.2, hh); g.fillRect(x0 + w * .7, y0, 1.2, hh); g.restore(); }

/* un taburete de barra: pie cromado, aro para los pies y asiento redondo de cuero (a `alto`) */
function barTabureteMQ(x, z, alto = 62) { if (z - CAM.z < 20) return; const met = [150, 150, 152];
  sombraContacto(x - 20, x + 20, z - 14, z + 14, { r: 8, a: .4, round: true });
  { const P = poly3(Array.from({ length: 14 }, (_, i) => { const a = i / 14 * TAU; return [x + Math.cos(a) * 18, -.4, z + Math.sin(a) * 13]; })); if (P) { ctx.fillStyle = 'rgb(110,110,114)'; ctx.fill(P); } }
  cil3([x, 0, z], [x, -alto + 6, z], 2.6, met, { shine: .9 });
  { const P = Array.from({ length: 20 }, (_, i) => { const a = i / 20 * TAU; return PJ(x + Math.cos(a) * 17, -24, z + Math.sin(a) * 14); }); ctx.strokeStyle = 'rgb(176,176,178)'; ctx.lineWidth = Math.max(.8 / U, 1.6 * PS(z)); ctx.beginPath(); P.forEach((p, i) => i ? ctx.lineTo(p[0], p[1]) : ctx.moveTo(p[0], p[1])); ctx.closePath(); ctx.stroke(); }
  /* el asiento: canto y tapa */ const s = PS(z), c = PJ(x, -alto, z), cb = PJ(x, -alto + 7, z), rx = 19 * s, ry = Math.max(1.5, rx * clamp((-alto - CAM.y) / Math.max(40, z - CAM.z), -.5, .5));
  ctx.fillStyle = 'rgb(34,30,30)'; ctx.fillRect(cb[0] - rx, c[1], rx * 2, cb[1] - c[1]); ctx.beginPath(); ctx.ellipse(cb[0], cb[1], rx, Math.abs(ry), 0, 0, TAU); ctx.fill();
  ctx.fillStyle = 'rgb(58,52,50)'; ctx.beginPath(); ctx.ellipse(c[0], c[1], rx, Math.abs(ry), 0, 0, TAU); ctx.fill(); ctx.fillStyle = 'rgba(255,255,255,.18)'; ctx.beginPath(); ctx.ellipse(c[0] - rx * .3, c[1] - Math.abs(ry) * .2, rx * .4, Math.abs(ry) * .35, 0, 0, TAU); ctx.fill();
  ctx.fillStyle = 'rgba(255,255,255,.22)'; ctx.fillRect(cb[0] - rx * .7, c[1] + 1, rx * .25, cb[1] - c[1] - 1); }
/* el piano vertical, pequeño, negro, contra la pared del fondo (de cara a la cámara): tapa, atril con una partitura, teclado y su banqueta */
function barPianoMQ(x0, x1, z) { const d = 56, zf = z - d / 2, k = [24, 22, 24], hi = [44, 42, 46]; if (zf - CAM.z < 20) return;
  sombraContacto(x0, x1, zf, z + d / 2, { r: 12, a: .5 });
  box3({ x0, x1, y0: -118, y1: 0, z0: zf, z1: z + d / 2 }, { front: k, top: hi, left: [16, 16, 18], right: [16, 16, 18] });
  box3({ x0: x0 - 2, x1: x1 + 2, y0: -124, y1: -118, z0: zf - 2, z1: z + d / 2 }, { front: hi, top: [60, 58, 62], left: k, right: k });
  /* el teclado, que sale hacia delante */ box3({ x0: x0 + 6, x1: x1 - 6, y0: -72, y1: -62, z0: zf - 22, z1: zf }, { front: [20, 20, 22], top: [236, 232, 220] });
  if (CAM.y < -72) { const a = PJ(x0 + 8, -72.2, zf - 20), b = PJ(x1 - 8, -72.2, zf - 6); ctx.fillStyle = 'rgb(20,20,22)'; const n = 22; for (let i = 0; i < n; i++) if (![2, 6, 9, 13, 16, 20].includes(i)) { const xx = lerp(a[0], b[0], (i + .6) / n); ctx.fillRect(xx, a[1], (b[0] - a[0]) / n * .45, (b[1] - a[1]) * .6); } }
  /* el brillo de la laca y la partitura en el atril */ { const a = PJ(x0 + 12, -112, zf - .4), b = PJ(x1 - 12, -80, zf - .4); ctx.fillStyle = 'rgba(255,255,255,.1)'; ctx.fillRect(a[0], a[1], (b[0] - a[0]) * .3, b[1] - a[1]); const c = PJ((x0 + x1) / 2 - 18, -108, zf - 3), e = PJ((x0 + x1) / 2 + 18, -82, zf - 3); ctx.fillStyle = 'rgb(220,214,200)'; ctx.fillRect(c[0], c[1], e[0] - c[0], e[1] - c[1]); ctx.strokeStyle = 'rgba(40,40,40,.6)'; ctx.lineWidth = Math.max(.5 / U, .5 * PS(z)); for (let i = 1; i < 5; i++) { ctx.beginPath(); ctx.moveTo(c[0] + 2, lerp(c[1], e[1], i / 5)); ctx.lineTo(e[0] - 2, lerp(c[1], e[1], i / 5)); ctx.stroke(); } }
  /* la banqueta */ box3({ x0: (x0 + x1) / 2 - 30, x1: (x0 + x1) / 2 + 30, y0: -46, y1: -40, z0: zf - 62, z1: zf - 34 }, { front: [30, 28, 30], top: [46, 44, 48], left: [22, 22, 24], right: [22, 22, 24] });
  for (const sx of [-26, 26]) cil3([(x0 + x1) / 2 + sx, -40, zf - 58], [(x0 + x1) / 2 + sx, 0, zf - 58], 1.6, [26, 26, 28]); }
/* una mesita redonda de velador con dos sillas (para cuando el bar se llena) */
function barMesitaMQ(x, z) { if (z - CAM.z < 30) return; sombraContacto(x - 34, x + 34, z - 24, z + 24, { r: 10, a: .4, round: true }); cil3([x, 0, z], [x, -72, z], 2.4, [40, 38, 40]);
  const s = PS(z), c = PJ(x, -74, z), rx = 34 * s, ry = Math.max(1.5, rx * Math.abs(clamp((-74 - CAM.y) / Math.max(40, z - CAM.z), -.5, .5))); ctx.fillStyle = 'rgb(30,28,28)'; ctx.fillRect(c[0] - rx, c[1], rx * 2, 3 * s); ctx.beginPath(); ctx.ellipse(c[0], c[1] + 3 * s, rx, ry, 0, 0, TAU); ctx.fill(); ctx.fillStyle = 'rgb(200,196,188)'; ctx.beginPath(); ctx.ellipse(c[0], c[1], rx, ry, 0, 0, TAU); ctx.fill(); }
/* la cafetera de la barra (sobre el aparador de atrás) con su hilo de vapor: el humo de café del bar */
function barCafeteraMQ(t, x, h, z) { if (z - CAM.z < 20) return; box3({ x0: x - 22, x1: x + 22, y0: -h - 34, y1: -h, z0: z - 14, z1: z + 14 }, { front: [170, 170, 174], top: [200, 200, 204], left: [120, 120, 124], right: [120, 120, 124] });
  const p = PJ(x - 22, -h - 34, z - 14), q = PJ(x + 22, -h - 4, z - 14); ctx.fillStyle = 'rgba(255,255,255,.3)'; ctx.fillRect(p[0] + (q[0] - p[0]) * .1, p[1], (q[0] - p[0]) * .08, q[1] - p[1]); ctx.fillStyle = 'rgb(40,40,44)'; const a = PJ(x - 8, -h - 14, z - 15); ctx.fillRect(a[0], a[1], 16 * PS(z), 6 * PS(z));
  humoSube(t, x + 6, -h - 34, z, { n: 7, per: 4.5, h: 120, r: 30, wx: -40, a: .22, seed: 7 }); }

/* EL BAR POR DENTRO (ver la cabecera) */
function barMQ(t, o = {}) { const D = BAR_MQ.dentro, Bb = D.barra, X0 = D.X0, X1 = D.X1, Z1 = D.Z1, TE = D.TECHO, Rc = D.recortes, Vn = D.ventana, lleno = clamp(barOpMQ(o.lleno, 0)), gris = clamp(o.gris ?? 1);
  if (!BARX_MQ.fondo) barFondoPaintMQ();
  const lt = o.lampara, lT0 = Array.isArray(lt) ? lt[0] : null, lamp = lT0 != null ? (t < lT0 ? 0 : t - lT0 < .2 ? [1, 0, 1, .3, 1][Math.min(4, Math.floor((t - lT0) / .04))] : 1) : clamp(barOpMQ(lt, 0)), amb = 1 - .7 * lamp;
  const sentados = D.taburetes.map(([x, z]) => [x, D.asiento, z]), extra = lleno > .02 ? [[-330, 640], [290, 640]] : [];
  const R = { barra: { x0: Bb.x0, x1: Bb.x1, z: (Bb.z0 + Bb.z1) / 2, alto: Bb.alto, frente: Bb.z0 }, tequila: [D.tequila[0], D.tarima, D.tequila[1]], taburetes: sentados.concat(extra.map(([x, z]) => [x, D.asiento, z])), ramiro: [D.taburetes[1][0], D.asiento, D.taburetes[1][1]],
    recortes: { ...Rc, z: Z1 - 1 }, lampara: [D.lampara[0], D.lampara[1], D.lampara[2]], reloj: [D.reloj[0], D.reloj[1], Z1 - 1], piano: [(D.piano.x0 + D.piano.x1) / 2, 0, D.piano.z], ventana: { ...Vn, z: Z1 - 1 },
    mesas: lleno > .02 ? D.mesas : [], sillas: lleno > .02 ? D.mesas.flatMap(([x, z]) => [[x - 50, 46, z + 6], [x + 50, 46, z + 6]]) : [], tono: BAR_MQ.tono };
  lightsBegin(); T0(); fill('#0c0b0c');
  /* el techo, el suelo y las tres paredes */
  hplane(BARX_MQ.techo, X0, X1, 0, Z1, -TE); hplane(BARX_MQ.suelo, X0, X1, Math.min(0, CAM.z), Z1, 0);
  if (CAM.x > X0) vplane(BARX_MQ.lado, [X0, Z1], [X0, 60], -TE, 0); if (CAM.x < X1) vplane(BARX_MQ.derecha, [X1, 60], [X1, Z1], -TE, 0);
  vplane(BARX_MQ.fondo, [BAR_FONDO_MQ.u0, Z1], [BAR_FONDO_MQ.u1, Z1], -TE, 0);
  rinconSombra([X0, Z1], [X1, Z1], { h: 40, d: 40, a: .45 }); if (CAM.x > X0) rinconSombra([X0, 60], [X0, Z1], { h: 30, d: 30, a: .4 }); if (CAM.x < X1) rinconSombra([X1, Z1], [X1, 60], { h: 30, d: 30, a: .4 });
  /* el corcho y la sombra del ventilador en la pared (gira despacio) */
  if (BARX_MQ.corcho) vplane(BARX_MQ.corcho, [Rc.x0, Z1 - .6], [Rc.x1, Z1 - .6], -Rc.h1, -Rc.h0);
  /* LA LISTA: aparador de atrás, piano, tarima, la barra, los taburetes, la lámpara, el ventilador, el humo y lo de la escena */
  put(Z1 - 22, () => { box3({ x0: D.botellas.x0 - 10, x1: D.botellas.x1 + 10, y0: -96, y1: 0, z0: Z1 - 44, z1: Z1 }, { front: [52, 36, 26], top: [80, 58, 42], left: [36, 26, 20], right: [36, 26, 20] }); barCafeteraMQ(t, 170, 96, Z1 - 24); });
  put(D.piano.z, () => barPianoMQ(D.piano.x0, D.piano.x1, D.piano.z));
  put(D.tequila[1] + 30, () => box3({ x0: D.tequila[0] - 40, x1: D.tequila[0] + 40, y0: -D.tarima, y1: 0, z0: D.tequila[1] - 30, z1: D.tequila[1] + 30 }, { front: [92, 76, 56], top: [118, 98, 72], left: [70, 58, 44], right: [70, 58, 44] }));
  put((Bb.z0 + Bb.z1) / 2, () => { sombraContacto(Bb.x0, Bb.x1, Bb.z0, Bb.z1, { r: 16, a: .55 });
    box3({ x0: Bb.x0, x1: Bb.x1, y0: -Bb.alto, y1: 0, z0: Bb.z0, z1: Bb.z1 }, { front: BARX_MQ.barraF, top: BARX_MQ.barraT, left: [34, 22, 16], right: [34, 22, 16] });
    /* el canto redondeado del tablero y la barra de latón para los pies */ box3({ x0: Bb.x0 - 4, x1: Bb.x1 + 4, y0: -Bb.alto - 4, y1: -Bb.alto + 2, z0: Bb.z0 - 5, z1: Bb.z1 }, { front: [92, 62, 42], top: [104, 72, 50], left: [60, 40, 30], right: [60, 40, 30] });
    cil3([Bb.x0 + 6, -18, Bb.z0 - 10], [Bb.x1 - 6, -18, Bb.z0 - 10], 2, [196, 170, 110], { shine: 1 }); for (const x of [Bb.x0 + 30, 0, Bb.x1 - 30]) cil3([x, -18, Bb.z0 - 10], [x, -18, Bb.z0 - 1], 1.2, [160, 140, 90]); });
  sentados.concat(extra.map(([x, z]) => [x, D.asiento, z])).forEach(([x, , z]) => put(z + 1, () => barTabureteMQ(x, z, D.asiento)));
  if (lleno > .02) D.mesas.forEach(([x, z]) => { put(z, () => barMesitaMQ(x, z)); for (const sx of [-50, 50]) put(z + 7, () => { box3({ x0: x + sx - 18, x1: x + sx + 18, y0: -46, y1: -42, z0: z - 10, z1: z + 22 }, { front: [40, 30, 26], top: [56, 44, 38] }); box3({ x0: x + sx - 18, x1: x + sx + 18, y0: -96, y1: -46, z0: z + 20, z1: z + 23 }, { front: [46, 34, 28] }); for (const dx of [-15, 15]) cil3([x + sx + dx, -42, z - 6], [x + sx + dx, 0, z - 6], 1.2, [30, 26, 24]); }); });
  /* la lámpara del interrogatorio: siempre cuelga; encendida, cono de luz dura y un charco blanco en la barra */
  put(Bb.z0 - 2, () => { const [lx, lh, lz] = D.lampara; lamparaColgante(t, { x: lx, y: -lh, z: lz, y0: -TE, kind: 'cono', r: 17, k: lamp, col: [255, 252, 240], rf: 70, yf: -Bb.alto, vol: .5, glow: 90, metal: [50, 50, 54], shade: [36, 36, 40] });
    if (lamp > .02) { const c = PJ(lx, -Bb.alto - .5, Bb.z0 + 18), s = PS(Bb.z0 + 18), rx = 62 * s, ry = Math.max(2, rx * clamp((-Bb.alto - CAM.y) / Math.max(40, Bb.z0 - CAM.z), .05, .5)); ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.translate(c[0], c[1]); ctx.scale(1, ry / rx); const gr = ctx.createRadialGradient(0, 0, 0, 0, 0, rx); gr.addColorStop(0, `rgba(255,252,240,${.55 * lamp})`); gr.addColorStop(.6, `rgba(255,252,240,${.3 * lamp})`); gr.addColorStop(1, 'rgba(255,252,240,0)'); ctx.fillStyle = gr; ctx.fillRect(-rx, -rx, 2 * rx, 2 * rx); ctx.restore(); T0(); } });
  /* el ventilador del techo: cuatro aspas que giran despacio */
  if (o.ventilador !== false) { const [vx, vz] = D.ventilador; put(vz, () => { if (vz - CAM.z < 30) return; const yv = -TE + 34, a0 = t * 1.4, s = PS(vz); cil3([vx, -TE, vz], [vx, yv, vz], 1.6, [50, 46, 44]);
      for (let i = 0; i < 4; i++) { const a = a0 + i * TAU / 4, P = [[.15, -.08], [1, -.15], [1, .15], [.15, .08]].map(([r, w]) => { const ca = Math.cos(a + w), sa = Math.sin(a + w); return [vx + ca * r * 62, yv, vz + sa * r * 62]; }), Q = poly3(P); if (Q) { ctx.fillStyle = 'rgb(112,86,64)'; ctx.fill(Q); ctx.strokeStyle = 'rgba(20,14,10,.6)'; ctx.lineWidth = Math.max(.6 / U, .8 * s); ctx.stroke(Q); } }
      const c = PJ(vx, yv, vz); ctx.fillStyle = 'rgb(70,66,62)'; ctx.beginPath(); ctx.ellipse(c[0], c[1], 9 * s, 5 * s, 0, 0, TAU); ctx.fill(); }); }
  /* el humo: nubes blandas que se mueven despacio, a varias profundidades */
  if (o.humo !== false && BARX_MQ.humo) for (let i = 0; i < 6; i++) { const z = 520 + i * 70, per = 70 + i * 13, u = (((t / per + hsh(i, 91)) % 1) + 1) % 1, x = lerp(X0 - 200, X1 + 200, u), h = 170 + hsh(i, 92) * 90 + Math.sin(t * .2 + i) * 14;
    put(z - .2, () => { if (z - CAM.z < 40) return; const s = PS(z), p = PJ(x, -h, z), w = (300 + 160 * hsh(i, 93)) * s; ctx.save(); ctx.globalCompositeOperation = 'screen'; ctx.globalAlpha = (.2 + .1 * hsh(i, 94)) * (1 + .5 * lamp); ctx.drawImage(BARX_MQ.humo, p[0] - w / 2, p[1] - w / 4, w, w / 2); ctx.restore(); }); }
  /* LAS RAYAS DE LAS LAMAS, fuertes, en la pared del fondo (en la lista: después del fondo y del aparador, antes de Tequila, la barra y la gente) */
  const kR = amb * barOpMQ(o.lamas, 1); if (kR > .01) put(Z1 - 30, () => barRayasMQ(t, Z1 - 1, kR, o.ventilador !== false));
  if (o.items) o.items(put, t);
  flush();
  /* la lámpara encendida: el resto del bar se hunde en la sombra y el cono se ve en el aire (luz dura) */
  if (lamp > .01) { ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.fillStyle = `rgba(4,4,6,${.5 * lamp})`; ctx.fillRect(0, 0, W, H); ctx.restore(); T0(); const [lx, lh, lz] = D.lampara; conoVol({ x: lx, y: -lh + 13, z: lz, r0: 17, rf: 78, yf: -Bb.alto, col: [255, 252, 240], k: lamp, vol: .55 }); }
  lightsComp(0);
  /* … y suaves encima de todo, para que crucen la barra y a quien esté delante sin apagarle la cara */
  if (kR > .01) barRayasMQ(t, Z1 - 1, kR * .3, false);
  if (o.fx) o.fx(t);
  /* el gris de cine negro (y algo más de contraste) */
  if (typeof grisMT === 'function') grisMT(gris);
  /* EN COLOR, después del gris: la ventana (el neón del revés, el siete), el hilo rojo de los recortes y lo que traiga la escena */
  barPlanoMQ(0, Z1 - 1, g => { barVentanaMQ(t, g, o); barHiloMQ(g); });
  { const p = PJ((Vn.x0 + Vn.x1) / 2, -Vn.h1, Z1 - 1), s = PS(Z1); ctx.save(); ctx.globalCompositeOperation = 'screen'; const r = 260 * s, gr = ctx.createRadialGradient(p[0], p[1], 0, p[0], p[1], r), k = clamp(barOpMQ(o.neon, 1)) * (.94 + .06 * Math.sin(t * 50)); gr.addColorStop(0, `rgba(255,40,56,${.16 * k})`); gr.addColorStop(1, 'rgba(255,40,56,0)'); ctx.fillStyle = gr; ctx.fillRect(p[0] - r, p[1] - r, 2 * r, 2 * r); ctx.restore(); T0(); }
  if (o.color) { const put1 = (z, f) => { const fn = typeof z === 'function' ? z : f; ctx.save(); fn(); ctx.restore(); T0(); ctx.globalAlpha = 1; ctx.globalCompositeOperation = 'source-over'; }; o.color(put1, t); }
  return R; }
/* el hilo rojo del corcho, de chincheta en chincheta (en color), con sus chinchetas rojas */
function barHiloMQ(g) { const Rc = BAR_MQ.dentro.recortes, P = BARX_MQ.pins; if (!P || P.length < 6) return; const pt = i => [Rc.x0 + P[i][0], -Rc.h1 + P[i][1]], L = [0, 7, 3, 9, 14, 5, 12];
  g.strokeStyle = 'rgb(200,28,36)'; g.lineWidth = .7; g.beginPath(); L.forEach((i, k) => { if (i >= P.length) return; const p = pt(i); k ? g.lineTo(p[0], p[1] + 1.2) : g.moveTo(p[0], p[1]); }); g.stroke();
  for (const i of L) { if (i >= P.length) continue; const p = pt(i); g.fillStyle = 'rgb(220,30,40)'; g.beginPath(); g.arc(p[0], p[1], 1.6, 0, TAU); g.fill(); g.fillStyle = 'rgba(255,200,200,.8)'; g.fillRect(p[0] - .7, p[1] - .9, .7, .7); } }
/* las rayas de luz de las lamas: en el plano de la pared del fondo, una mancha de bandas en diagonal (suben hacia la derecha) con el borde blando;
   en luz: «screen» levanta lo oscuro, «overlay» sube el contraste de lo claro. La sombra del ventilador pasa por encima */
function barRayasMQ(t, z, k, ven) { if (k <= .01 || z - CAM.z < 40) return; const Pp = 34, bw = 15, L = 560, deriva = Math.sin(t * .07) * 4;
  barPlanoMQ(-20, z, g => { g.translate(0, -150); g.rotate(-.42); g.scale(1, .5); const P = new Path2D(); for (let b = -12; b <= 12; b++) P.rect(-L, (b * Pp + deriva) * 2, 2 * L, bw * 2);
    const gr = g.createRadialGradient(0, 0, 0, 0, 0, 470); gr.addColorStop(0, `rgba(255,255,255,${.62 * k})`); gr.addColorStop(.55, `rgba(255,255,255,${.4 * k})`); gr.addColorStop(1, 'rgba(255,255,255,0)');
    g.fillStyle = gr; g.globalCompositeOperation = 'overlay'; g.fill(P); g.globalAlpha = .3; g.globalCompositeOperation = 'screen'; g.fill(P); });
  /* la sombra del ventilador, que gira despacio y corta las rayas */
  if (ven && BARX_MQ.ventSombra) barPlanoMQ(120, z - .2, g => { g.translate(0, -232); g.rotate(t * 1.4); g.globalAlpha = .45 * k; g.drawImage(BARX_MQ.ventSombra, -110, -110, 220, 220); }); }
