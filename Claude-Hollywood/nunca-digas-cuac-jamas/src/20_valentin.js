/* =====================================================================
   NUNCA DIGAS CUAC JAMÁS · SAN VALENTÍN: LOS DECORADOS ENVUELTOS Y LA UTILERÍA (agente B)
   Todo lleva el sufijo NC; las ayudas internas de este archivo empiezan por «val». En las firmas públicas, `y` es la ALTURA en cm (hacia arriba).
   Quien no lleva `t` en la firma lee el tiempo de T_TP (la escena lo pone al entrar) o de o.t.

   LOS DECORADOS (se llaman en lugar del decorado de base; después, la escena llama a postFx)
   · plazaNC(t, o) — la Plaza Mayor un domingo de San Valentín (plazaRR sin Carnaval). o.hora: 'manana' (11:00) | 'tarde' (17:00: el sol bajo, cielo
       dorado, sombras largas) | 'anochece' (19:59: el cielo malva, las farolas encendiéndose) | 'noche' (23:00). Es la misma plaza a las cuatro
       horas: lo que cambia es la luz. Lleva puesto: el buzón (en NCV.BUZON; o.buzon: false lo quita; o.traga, o.lleno, o.cerrado → buzonNC), los dos
       altavoces de Radio Medialuna en las farolas de delante (NCV.ALTAVOCES; o.suena 0…1: vibran y sueltan ondas; o.altavoces: false), la guirnalda
       de corazones de papel de farola a farola (o.corazones: false), el velador (o.velador: true | false | { sombrilla, tazas, encima }: terrazaCV),
       el poste de la parada (o.parada) y o.bus ({ x, z, puerta 0…1, luces, dentro, v, dir, encima(x0, dir) }: el siete, con ssBus; por defecto en
       CVV.PARADA.bus). o.gente (0…1: dos o tres vecinos que pasean por el fondo; 0 de noche) · o.items(put_, t) · o.fx(t) · o.hour (el reloj de la
       torre marca EXACTAMENTE esa hora y no corre: de serie 11:00 / 17:00 / 19:59 / 23:00; si la escena quiere que ande, que le pase la hora en
       cada cuadro) · o.night, o.lit (para afinar) · o.cielo: false (sin el cielo pintado de la tarde y del anochecer) · o.kiosco, o.wet.
       El postFx de cada hora: postFx(t, tonoPlazaNC(o.hora)).
   · almaNC(t, o) — A.L.M.A. con la mesa de Ramiro preparada. o.hora: 'mediodia' | 'anochece' (19:40: `madrugada` sin lluvia, bombillas encendidas).
       Sobre T1: la máquina de escribir (o.maquina: false | { hoja, carro, tecla, texto, flip, x, z }: maquinaNC), el taco de folios, dos carretes
       de cinta gastados (o.cintas) y unas bolas; alrededor, LA MONTAÑA DE BOLAS DE PAPEL (o.bolas 0…1: 1 a mediodía, .7 al anochecer; crece desde
       el suelo) y la papelera rebosando (o.papelera); delante de cada sitio de NCV.ALMA (y de los [x, z] de o.libres) el suelo queda despejado. o.items(put_, t), o.fx(t), o.hour (el reloj), y lo de drawAlma (board, lamps, sign, cellOpen,
       rain, shaft). Devuelve { maquina: [x, y, z], teclado: [x, y, z] (donde pica el pico), dir, zMesa (la clave de orden de lo de encima de T1) }.
   · terrazaNC(t, o) — la terraza de Brasa y Bruma sobre el mar, de noche (drawBruma sin sus mesas de serie). o.hour (20.4: ver VAL_TERRAZA_NC),
       o.items(put_, t), o.fx(t), o.mantel (0…1: Rosa lo levanta por su lado), o.platos (2 | 3; con decimales, el tercero aparece), o.vela (0…1),
       o.suena (0…1: el altavoz del poste), o.luna (0…1), o.debajo(put_) y o.encima(put_) (lo que se dibuja debajo de la mesa del fondo, antes del
       mantel, y lo que va por delante del mantel: ver mesaFondoNC) · o.copia (true | { barra, habla, esquina }: si no hay o.debajo, pinta a la
       Copia debajo de la mesa con copiaBajoNC y apuntaNC, o con un dibujo de reserva) · o.parejas: false (sin las tres mesas de las parejas).
       Devuelve { top, ramiro: [x, y, z], rosa: [x, y, z], copia: [x, y, z], agarre: [x, y, z], zs, asientos: { lina: [x, y, z], … } }.
       EL ORDEN EN LA TARIMA: la tarima se pinta entera en BRU.TER.z0; quien está encima va con `zs: zsTerrazaNC(z)` (por delante de la tarima y
       ordenado por su z con las mesas); quien se sienta a una mesa, con el `zs` que devuelve la mesa (zsTerrazaNC(z) + .0005: detrás del mantel,
       delante de su silla). Con el `zs: BRU.TER.z0 - 1` del contrato también sale bien para los sentados y para los que no pasan por delante de
       una mesa.
   · mesaFondoNC(x, z, o) — LA MESA DEL FONDO (dentro de un put_): redonda (r 40), con mantel blanco hasta el suelo, el tablero a 76 sobre la tarima
       (debajo cabe la Copia de pie), dos sillas de forja (la de Ramiro, a la izquierda, con tres cojines), vela, dos copas y platos. o.mantel (0…1:
       levantado por la derecha, como una cortina que se recoge: deja ver lo de debajo), o.platos (2 | 3), o.vela (0…1), o.luz (0…1: el charco de
       luz cálida; 1), o.debajo(put_) (se dibuja debajo, antes del mantel; put_ pinta en el acto) y o.encima(put_) (después del mantel: la esquina
       que asoma), o.parte ('sillas' | 'mesa': para meter a los sentados entre las dos; sin él, todo), o.t.
       Devuelve { top (altura del tablero: 106), ramiro: [x, y, z], rosa: [x, y, z], copia: [x, y, z], agarre: [x, y, z], zs }.
   · cabinaNC(t, o) — la cabina de Lola (cabinaPlazaMO) con el saco del buzón sobre la mesa: o.saco (0…1: lleno), o.carta ('tarjeta' | 'dibujo' |
       'hoja' | null: la que tiene en la mano), o.oyentes, o.onAir, o.items(put_, t), o.fx, o.lola: false (la pone la escena), o.f (su cara).
   · cienNC(t, o) — la planta 100 en domingo (drawClubCB + el ventanal): la mesa con la orden sin firmar y EL VASO CON EL CLAVEL, un poco mustio.
       o.mustio (0…1: la cabeza se dobla; .55), o.petalo (t0 de un pétalo que cae a la mesa), o.petalos (los que ya hay caídos), o.endereza (0…1:
       derecho otra vez), o.gris (0…1: todo a gris de fotocopia, como el epílogo anterior, y el vaso otra vez en color encima; o.vasoColor: false
       para no repintarlo), o.fino (el clavel dibujado fino, para el plano corto), o.items(put_, t), o.fx(t), o.orden: false, o.silla ({ giro } |
       false), o.luces (0…1: las ventanas de la ciudad). Devuelve { vaso: [x, y, z], flor: [x, y, z], orden: [x, y, z] }.

   LA UTILERÍA, en el mundo (dentro de un put_; (x, y, z) es el punto de apoyo: el centro de la base; o.k tamaño, o.rot, o.a)
   · buzonNC(x, z, o) (o.traga: instante o lista de instantes: da un saltito; o.lleno 0…1; o.cerrado; devuelve { ranura: [x, y, z] })
   · altavozNC(x, y, z, lado, vib) · selloNC(x, y, z, o) (el tampón: o.sube cm, o.marca 0…1, o.soloMarca, o.txt)
   · sobreNC (o.corazon, o.consta 0…1) · sobreGrandeNC (o.doblado 0…1) · tarjetaLinaNC (o.otra 0…1) · tazaCorazonNC (o.dibuja 0…1, o.vapor,
     o.plato) · cafeNC (o.corazon, o.vapor) · maquinaNC (o.hoja, o.carro, o.tecla, o.texto, o.flip; devuelve { teclado, hoja }) · bolaPapelNC
     (o.vuela: { t0, de, a, dur, alto }, o.seed) · hojasNC (o.alto, o.sueltas, o.escrita) · clavelMustioNC ((x, y, z): el cabo del tallo; o.mustio,
     o.endereza, o.fino, o.lado; devuelve { flor: [x, y, z] })
   EN PANTALLA (después de postFx)
   · hojaPantNC(t, o) — LA HOJA EN EL CARRO: papel con el rodillo y la guía arriba; el texto se teclea letra a letra. o.lineas = [{ txt, t0, cps,
       ts, px, centro, y, tacha, tachaTs, fijo, rojo, gap }] (ts: los instantes de cada tecla: uno por carácter, o uno por carácter que no sea
       espacio; sin ts, desde t0 a cps teclas por segundo; fijo o cps: 0 = entera desde t0), o.tachado ([i, …] o [[i, t0], …]: tachadas con equis),
       o.titulo (letras grandes y centradas), o.a, o.y (fracción del alto: la hoja entra desde abajo con y de 1 a 0), o.k, o.x, o.arriba (dónde
       empieza el texto), o.pie (un pie impreso, abajo), o.carro (cuánto se corre el carro con cada tecla: .1), o.fondo: false.
       Devuelve { x, w, px, lineas: [{ x, y, px, n }] }.
   · selloPantNC(t, o) — ¡pam!: o.t0, o.txt ('CONSTA'), o.x, o.y (0…1), o.k, o.rot, o.dur, o.a.

   CÁMARAS PROBADAS (dist/capturas/b_*.jpg; pruebas en dist/b_*.js)
   · terraza: general cEnc(1160, 1250, 1.1, -100, 160, 560, -170); la mesa del fondo cEnc(1620, 1335, 3.2, -96, 40, 900, -132); plano de dos
     cEnc(1620, 1335, 4.6, -112, 40, 950, -140); corto de Ramiro cEnc(1560, 1335, 7.2, -122, 30, 1000, -138); corto de Rosa cEnc(1690, 1335, 5.6,
     -128, 30, 980, -142); a ras de tarima (la rendija) cEnc(1620, 1335, 6.4, -52, 150, 1010, -50); las parejas cEnc(1000, 1250, 1.9, -90, 80, 620, -150).
   · plaza: las de PRODUCCION.md y, además: el buzón cEnc(-250, 700, 2.4, -66, 60, 180, -120); la cola cEnc(-460, 700, 1.7, -70, 60, 80, -130).
   · A.L.M.A.: las de PRODUCCION.md y, además: la máquina cEnc(0, 542, 9, -66, 30, 250, -100); Ramiro a la máquina cEnc(-14, 560, 5.4, -66, 40, 230, -92).

   Nada guarda estado: todo es función de t. Sin ctx.filter. Lo que se pinta una vez (las bolas de papel, la montaña, el papel, el sello, los
   claveles mustios) vive en VALX_NC, con el cielo de la tarde y del anochecer (un lienzo que solo depende de la cámara). No hay capas de luz
   nuevas: de día la plaza no enciende ninguna; el charco de la mesa del fondo escribe en LGT, que la terraza de noche ya compone.
   Lo que cuesta, a 1280 × 720 y sin GPU (alternando cuadro a cuadro con el decorado pelado; mínimos): la plaza, +1…3 ms a cualquier hora (el cielo
   pintado es una copia opaca); A.L.M.A., +3…5 (la montaña son ~370 copias pequeñas); la terraza, +1 en el general y +4 en los planos de la mesa
   (los degradados del mantel y el charco de luz); hojaPantNC, 9 ms a pantalla completa.
   ===================================================================== */
const VALX_NC = {};
/* las cuatro horas del domingo: lo que se le pasa a la plaza; tono y vig son para el postFx de la escena */
const VAL_HORAS_NC = {
  manana: { hour: 11, night: 0, lit: 0, gente: .67, tono: [255, 251, 240], vig: .4 },
  tarde: { hour: 17, night: 0, lit: 0, gente: .67, cielo: true, tono: [255, 232, 198], vig: .46 },
  anochece: { hour: 19 + 59 / 60, night: .4, lit: .6, gente: .34, cielo: true, tono: [250, 228, 236], vig: .5 },
  noche: { hour: 23, night: .7, lit: .45, gente: 0, tono: [255, 244, 228], vig: .52 } };
const tonoPlazaNC = hora => { const h = VAL_HORAS_NC[hora] || VAL_HORAS_NC.manana; return { tone: h.tono, vig: h.vig }; };
/* el cielo pintado de la tarde (sol bajo de febrero) y del anochecer (malva): [parada, color] de arriba abajo, las nubes y el resplandor */
const VAL_CIELO_NC = {
  tarde: { g: [[0, [136, 164, 214]], [.26, [186, 188, 206]], [.5, [236, 208, 178]], [.78, [252, 216, 160]], [1, [255, 232, 180]]], nube: ['rgba(250,226,204,.75)', 'rgba(255,242,224,.8)'], sol: [.22, '255,248,222', .7] },
  anochece: { g: [[0, [84, 78, 150]], [.4, [140, 106, 176]], [.68, [214, 136, 176]], [.87, [255, 172, 140]], [1, [255, 212, 158]]], nube: ['rgba(130,96,156,.75)', 'rgba(255,176,160,.8)'], sol: [.18, '255,220,180', .6], estrellas: true } };
/* la terraza: la hora elegida tras probar (a las 21 queda oscura; a las 20,4 quedan el malva del horizonte, la luna y los farolillos), el tono para
   el postFx de la escena y las mesas de las parejas (quién se sienta con quién y con cuántos cojines) */
const VAL_TERRAZA_NC = { hour: 20.4, tono: [255, 234, 214], vig: .42, parejas: [['teo', 'valeria', 0, 0], ['lina', 'fermin', 2, 2], ['prospero', 'clemencia', 0, 0]], asiento: 46, cojin: 7, top: 76, r: 40 };

/* ===================================================================== AYUDAS ===================================================================== */
const valOpNC = (v, d) => v == null ? d : v === true ? 1 : v === false ? 0 : typeof v === 'object' ? 1 : +v;
/* el último instante de v (un número o una lista de números) que ya ha pasado en t; null si ninguno */
function valUltimoNC(v, t) { if (v == null) return null; if (typeof v === 'number') return t >= v ? v : null; let r = null; for (const q of v) if (typeof q === 'number' && t >= q && (r == null || q > r)) r = q; return r; }
/* dibuja alrededor de un punto del mundo (x, altura y, z), en centímetros: dentro de f(g, u) el origen es ese punto, +y va hacia abajo y una unidad es
   1 cm × o.k (u: px por cm, para los grosores mínimos). o.rot, o.flip, o.a */
function valEnNC(x, y, z, o, f) { if (z - CAM.z < 15) return; const a = o.a ?? 1; if (a <= .01) return; const p = toPx(PJ(x, -(y || 0), z)), u = PS(z) * U * (o.k ?? 1);
  if (p[0] < -260 * u || p[0] > W + 260 * u || p[1] < -260 * u || p[1] > H + 260 * u) return;
  ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.translate(p[0], p[1]); if (o.rot) ctx.rotate(o.rot); ctx.scale(o.flip ? -u : u, u); ctx.globalAlpha = a; ctx.lineCap = 'round'; ctx.lineJoin = 'round'; f(ctx, u); ctx.restore(); T0(); }
/* una línea entre dos puntos del mundo ([x, y del motor, z]), de w cm de grosor */
function valLineaNC(A, B, w, col) { if (A[2] - CAM.z < 20 || B[2] - CAM.z < 20) return; const p = PJ(A[0], A[1], A[2]), q = PJ(B[0], B[1], B[2]); ctx.strokeStyle = col; ctx.lineWidth = Math.max(.7 / U, w * PS((A[2] + B[2]) / 2)); ctx.beginPath(); ctx.moveTo(p[0], p[1]); ctx.lineTo(q[0], q[1]); ctx.stroke(); }
/* el trazado de un corazón de ancho s, centrado en (cx, cy) */
function valCorazonNC(g, cx, cy, s) { g.beginPath(); g.moveTo(cx, cy + s * .46); g.bezierCurveTo(cx - s * .78, cy - s * .04, cx - s * .44, cy - s * .64, cx, cy - s * .22); g.bezierCurveTo(cx + s * .44, cy - s * .64, cx + s * .78, cy - s * .04, cx, cy + s * .46); g.closePath(); }
/* el corazón, en puntos (para trazarlo poco a poco): n puntos de una curva cerrada de ancho s */
function valCorazonPtsNC(cx, cy, s, n = 30) { const P = []; for (let i = 0; i <= n; i++) { const a = i / n * TAU + PI, X = 16 * Math.sin(a) ** 3, Y = 13 * Math.cos(a) - 5 * Math.cos(2 * a) - 2 * Math.cos(3 * a) - Math.cos(4 * a); P.push([cx + X * s / 32, cy - (Y + 2.5) * s / 32]); } return P; }
/* un put_ que pinta en el acto (para lo que una pieza dibuja «por dentro»: lo de debajo del mantel) */
const valPut1NC = (z, f) => { f(); T0(); ctx.globalAlpha = 1; ctx.globalCompositeOperation = 'source-over'; };
/* el vaho de una taza: tres volutas que suben (dentro de valEnNC) */
function valVahoNC(g, t, x, y, a, seed = 0) { if (a <= .02) return; for (let i = 0; i < 3; i++) { const u = (((t * .45 + i / 3 + seed) % 1) + 1) % 1; g.fillStyle = `rgba(250,250,250,${.34 * a * Math.sin(u * PI)})`; g.beginPath(); g.arc(x + Math.sin(u * 5 + i * 2 + seed) * 1.6, y - 1 - u * 9, .8 + u * 1.6, 0, TAU); g.fill(); } }

/* ===================================================================== LA PLAZA ===================================================================== */
/* el cielo de la tarde y el del anochecer: un degradado sobre el cielo de la plaza, desde lo alto hasta donde acaba el adoquín. Se pinta en un
   lienzo aparte y se guarda mientras no cambien el tamaño, la hora ni la altura del horizonte (no es estado de la película: depende de la cámara) */
function valCieloNC(hora) { const D = VAL_CIELO_NC[hora]; if (!D) return; const yb = PJ(0, 0, PZ.ZA + 520)[1] + 1; if (yb < -500) return; const hp = Math.min(H, Math.ceil(yb * U + H / 2 + SHY) + 1); if (hp < 2) return;
  const hq = Math.ceil(hp / 8) * 8, CC = VALX_NC.cielo || (VALX_NC.cielo = {}); let C = CC[hora];
  if (!C || C.width !== W || C.hp !== hq) { if (!C || C.width !== W || C.height < hq) C = CC[hora] = mk(W, hq); C.hp = hq; const g = C.getContext('2d'), k = H / 1000, gr = g.createLinearGradient(0, 0, 0, hq);
    for (const [u, c] of D.g) gr.addColorStop(u, cssc(c)); g.fillStyle = gr; g.fillRect(0, 0, W, hq);
    if (D.estrellas) for (let i = 0; i < 26; i++) { const y = hsh(i, 72) * hq * .5; g.fillStyle = `rgba(255,250,236,${(.3 + .6 * hsh(i, 73)) * (1 - y / (hq * .5))})`; g.fillRect(hsh(i, 71) * W, y, 1.8 * k, 1.8 * k); }
    for (let i = 0; i < 3; i++) { const x = W * (.2 + .32 * i + .1 * hsh(i, 51)), y = hq * (.3 + .19 * i), w = (220 + 160 * hsh(i, 53)) * k; g.fillStyle = D.nube[0]; g.beginPath(); g.ellipse(x, y, w, (10 + 5 * hsh(i, 54)) * k, 0, 0, TAU); g.fill(); g.fillStyle = D.nube[1]; g.beginPath(); g.ellipse(x + w * .2, y + 5 * k, w * .55, 6 * k, 0, 0, TAU); g.fill(); }
    const sx = W * D.sol[0], r = 400 * k, rg = g.createRadialGradient(sx, hq, 0, sx, hq, r); rg.addColorStop(0, `rgba(${D.sol[1]},${D.sol[2]})`); rg.addColorStop(1, `rgba(${D.sol[1]},0)`); g.fillStyle = rg; g.fillRect(sx - r, hq - r, r * 2, r); }
  ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.drawImage(C, 0, 0, W, hp, 0, 0, W, hp); ctx.restore(); T0(); }
/* las sombras largas de la tarde (el sol, bajo, a la izquierda): farolas, naranjos, el quiosco, la fuente y lo que se le pase ([x, z, ancho, largo]) */
function valSombrasNC(extra = []) { const col = 'rgba(52,34,60,.16)', tira = (x, z, w, L) => { const Q = poly3([[x, -.3, z - w], [x, -.3, z + w], [x + L, -.3, z + L * .2 + w * 1.6], [x + L, -.3, z + L * .2 - w * 1.6]]); if (Q) { ctx.fillStyle = col; ctx.fill(Q); } };
  for (const [x, z] of PZ.LAMPS) tira(x, z, 5, 760); for (const [x, z] of PZ.TREES) { tira(x, z, 9, 520); pzSombra(x + 520, x + 1180, z + 60, z + 250, { r: 30, a: .16, round: true, col: [52, 34, 60] }); }
  pzSombra(PZ.KI.x + 240, PZ.KI.x + 1000, PZ.KI.z - 150, PZ.KI.z + 330, { r: 40, a: .16, col: [52, 34, 60] }); tira(PZ.FU.x, PZ.FU.z, 22, 560); for (const [x, z, w, L] of extra) tira(x, z, w, L); }
/* LA GUIRNALDA DE CORAZONES DE PAPEL: una cuerda con su comba entre dos puntos ([x, z]) a la altura y (del motor), y n corazones rojos, rosas y
   blancos que se mecen. Poca cosa: cuelga por encima de 3 m y no tapa a nadie */
function valGuirnaldaNC(t, A, B, y, sag, n) { if (Math.min(A[1], B[1]) - CAM.z < 40) return; const P = []; for (let i = 0; i <= n + 1; i++) { const u = i / (n + 1); P.push([lerp(A[0], B[0], u), y + Math.sin(u * PI) * sag, lerp(A[1], B[1], u)]); }
  ctx.strokeStyle = 'rgba(60,50,56,.8)'; ctx.lineWidth = 1 / U; ctx.beginPath(); P.forEach((q, i) => { const p = PJ(q[0], q[1], q[2]); i ? ctx.lineTo(p[0], p[1]) : ctx.moveTo(p[0], p[1]); }); ctx.stroke();
  const C = [[214, 48, 66], [246, 150, 172], [252, 246, 238]];
  for (let i = 1; i <= n; i++) { const q = P[i], p = PJ(q[0], q[1], q[2]); if (p[0] < -SW / 2 - 30 || p[0] > SW / 2 + 30 || p[1] > 540 || p[1] < -540) continue; const s = PS(q[2]), tam = (i % 3 === 1 ? 30 : 24) * s, c = C[i % 3], w = Math.sin(t * 1.5 + i * 1.3) * .13 + (typeof vientoAt === 'function' ? vientoAt(t, q[0]) * .1 : 0);
    ctx.save(); ctx.translate(p[0], p[1]); ctx.rotate(w); ctx.strokeStyle = 'rgba(60,50,56,.7)'; ctx.lineWidth = .8 / U; ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(0, tam * .3); ctx.stroke();
    valCorazonNC(ctx, 0, tam * .78, tam); ctx.fillStyle = cssc(c); ctx.fill(); if (tam > 9 / U) { valCorazonNC(ctx, -tam * .08, tam * .74, tam * .62); ctx.fillStyle = cssc(shc(c, i % 3 === 2 ? -.06 : .14), .7); ctx.fill(); } ctx.restore(); } }
/* dos o tres vecinos que cruzan la plaza por el fondo, despacio (sin gorros: es domingo) */
const VAL_GENTE_NC = [['aguada', 1560, -620, 420, 34, .15], ['tempano', 1480, 380, 1250, 28, .55], ['beige', 1300, 1350, 2100, 30, .8]];
function valGenteNC(put_, t, k) { const n = Math.round(VAL_GENTE_NC.length * clamp(k));
  VAL_GENTE_NC.slice(0, n).forEach(([id, z, xa, xb, v, ph], i) => { if (typeof ELENCO === 'undefined' || !ELENCO[id]) return; const tw = (xb - xa) / v, T = 2 * (tw + 4), ta = (((t / T + ph) % 1) + 1) % 1 * T;
    let x, flip, anda = true; if (ta < tw) { x = xa + v * ta; flip = false; } else if (ta < tw + 4) { x = xb; flip = true; anda = false; } else if (ta < 2 * tw + 4) { x = xb - v * (ta - tw - 4); flip = true; } else { x = xa; flip = false; anda = false; }
    actor(put_, id, { blink: blinkAt(t, 60 + i), ...(anda ? andarTP(t + i * .13, .42) : {}) }, x, 0, z, { flip, noMark: true }); }); }
/* LA PLAZA MAYOR EN SAN VALENTÍN (ver la cabecera). Llama a plazaRR (dia 'siete', sin su atrezo y sin papel picado) y la viste */
function plazaNC(t, o = {}) { const hora = VAL_HORAS_NC[o.hora] ? o.hora : 'manana', Hh = VAL_HORAS_NC[hora], N = clamp(o.night ?? Hh.night), V = typeof CVV !== 'undefined' ? CVV : null, cielo = !!Hh.cielo && o.cielo !== false;
  const suena = clamp(valOpNC(o.suena, 0)), gen = clamp(valOpNC(o.gente, Hh.gente)), bz = o.buzon === false ? null : { traga: o.traga, lleno: o.lleno, cerrado: o.cerrado, ...(typeof o.buzon === 'object' && o.buzon ? o.buzon : {}) }, vel = o.velador ?? true, parada = valOpNC(o.parada, 1) > 0, hr = o.hour ?? Hh.hour;
  /* (el reloj de la torre suma t a la hora que se le da: se le resta aquí para que marque la que es) */
  plazaRR(t, { dia: 'siete', fiesta: false, mesa: false, atril: false, sillitas: false, decretos: 0, cajones: 0, rejilla: 0, silla: null, hour: hr - t / 3600, night: N, lit: o.lit ?? Hh.lit, kiosco: o.kiosco, wet: o.wet, fx: o.fx,
    items: (put_, tt) => { const B = NCV.BUZON, L = PZ.LAMPS;
      if (cielo) put_(1e5, () => valCieloNC(hora));
      if (hora === 'tarde' && cielo) put_(9000, () => valSombrasNC([...(bz ? [[B[0], B[1], 9, 240]] : []), ...(parada && V ? [[V.PARADA.poste[0], V.PARADA.poste[1], 3, 520]] : [])]));
      if (valOpNC(o.corazones, 1) > 0) put_(L[0][1] + 1, () => valGuirnaldaNC(t, L[0], L[1], -372, 66, 21));
      if (valOpNC(o.altavoces, 1) > 0) NCV.ALTAVOCES.forEach(([x, y, z]) => put_(z, () => altavozNC(x, y, z, x < 0 ? 1 : -1, suena)));
      if (bz) put_(B[1], () => buzonNC(B[0], B[1], { t, ...bz }));
      if (vel && V && typeof terrazaCV === 'function') terrazaCV(put_, t, { sombrilla: N < .2, tazas: 0, ...(typeof vel === 'object' ? vel : {}) });
      if (parada && V && typeof paradaPosteCV === 'function') { const P = V.PARADA.poste; put_(P[1], () => paradaPosteCV(P[0], P[1])); }
      if (gen > 0) valGenteNC(put_, t, gen);
      if (o.bus && typeof ssBus === 'function') { const b = o.bus, bx = b.x ?? (V ? V.PARADA.bus[0] : 1430), bzz = b.z ?? (V ? V.PARADA.bus[1] : 720), dir = b.dir ?? -1; put_(bzz, () => { ssBus(t, bx, bzz, { dir, door: b.puerta ?? 0, v: b.v ?? 0, lights: b.luces ?? (N > .5 ? .6 : 0), inside: b.dentro ?? (N > .5 ? .7 : .25), night: N > .5 }); if (b.encima) b.encima(bx - SSX.busL.L / 2, dir); }); }
      if (o.items) o.items(put_, tt); } }); }

/* EL BUZÓN DE SAN VALENTÍN: de columna, rojo, 110 de alto, con su sombrerete, la ranura con visera, la plaquita CARTAS y un corazón blanco pintado.
   El pie, en (x, 0, z). o.traga (instante, o lista de instantes, en que traga una carta: da un saltito y se relame), o.lleno (0…1: asoman sobres
   por la ranura y, desde .6, se le amontonan encima y al pie), o.cerrado (el cartelito colgado: CERRADO · A LAS NUEVE Y MEDIA, POR LA RADIO),
   o.t, o.k. Devuelve { ranura: [x, altura, z] } (por donde entran las cartas) */
function buzonNC(x, z, o = {}) { const k = o.k ?? 1, R = { ranura: [x, 78 * k, z - 1] }; if (z - CAM.z < 30) return R; const t = o.t ?? T_TP, tr = valUltimoNC(o.traga, t), a = tr == null ? 9 : t - tr, hop = a < .4 ? Math.sin(a / .4 * PI) : 0, traga = a < .16 ? 1 - a / .16 : 0, lleno = clamp(valOpNC(o.lleno, 0));
  valEnNC(x, 0, z, o, (g, u) => { const lw = Math.max(.3, .9 / u);
    g.fillStyle = 'rgba(30,24,34,.3)'; g.beginPath(); g.ellipse(4, 0, 28, 6.5, 0, 0, TAU); g.fill();
    /* los sobres que ya no caben, al pie */ if (lleno > .6) for (let i = 0; i < Math.round((lleno - .6) * 10); i++) { g.save(); g.translate(-27 + i * 15 + (i > 1 ? 10 : 0), -1); g.rotate((hsh(i, 91) - .5) * 1.1); valSobreNC(g, u, 0, 0, 13, 9, i === 1); g.restore(); }
    g.translate(0, -5 * hop); g.scale(1 + .05 * traga - .03 * hop, 1 - .05 * traga + .04 * hop);
    /* el zócalo, el fuste y el sombrerete */ g.fillStyle = 'rgb(34,30,34)'; g.beginPath(); g.moveTo(-19.5, -9); g.lineTo(19.5, -9); g.lineTo(19.5, -1); g.quadraticCurveTo(0, 3, -19.5, -1); g.closePath(); g.fill();
    const gr = g.createLinearGradient(-17, 0, 17, 0); gr.addColorStop(0, 'rgb(142,20,34)'); gr.addColorStop(.26, 'rgb(230,50,58)'); gr.addColorStop(.5, 'rgb(206,36,48)'); gr.addColorStop(1, 'rgb(112,14,30)');
    g.fillStyle = gr; g.fillRect(-17, -93, 34, 84.5); g.fillRect(-19.5, -97, 39, 4.5); g.beginPath(); g.ellipse(0, -97, 19.5, 14, 0, PI, TAU); g.fill();
    g.fillStyle = 'rgb(150,22,36)'; g.beginPath(); g.ellipse(0, -110.5, 3.4, 2.6, 0, 0, TAU); g.fill(); g.fillStyle = 'rgba(255,255,255,.2)'; g.fillRect(-11.5, -90, 2.4, 78); g.beginPath(); g.ellipse(-8, -103, 4, 2.4, -.5, 0, TAU); g.fill();
    g.strokeStyle = 'rgba(70,8,20,.75)'; g.lineWidth = lw; for (const yy of [-93, -89.5, -15, -9]) { g.beginPath(); g.moveTo(-17, yy); g.lineTo(17, yy); g.stroke(); }
    /* la ranura, con su visera, y la plaquita */ g.fillStyle = 'rgb(120,14,28)'; g.fillRect(-13.5, -84.5, 27, 3); g.fillStyle = 'rgb(246,62,68)'; g.fillRect(-13.5, -85.2, 27, 1); g.fillStyle = 'rgb(24,14,18)'; g.beginPath(); g.roundRect(-11.5, -81.5, 23, 3.8 + 1.4 * traga, 1.2); g.fill();
    g.fillStyle = 'rgb(246,238,214)'; g.fillRect(-7.5, -74.5, 15, 5); g.fillStyle = 'rgb(120,20,30)'; g.font = '700 4px "Josefin Sans", sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; if (u > 1.4) g.fillText('CARTAS', 0, -71.8);
    /* el corazón, pintado a brocha */ valCorazonNC(g, 0, -47, 23); g.fillStyle = 'rgb(252,248,240)'; g.fill(); g.strokeStyle = 'rgba(255,255,255,.5)'; g.lineWidth = lw * 1.4; g.stroke(); valCorazonNC(g, 1.6, -46, 16); g.fillStyle = 'rgba(236,214,214,.55)'; g.fill();
    /* los sobres que asoman por la ranura y los que se le quedan encima */ const n = Math.round(lleno * 5); for (let i = 0; i < n; i++) { g.save(); g.translate(-8 + i * 4.2, -79.5); g.rotate(-.9 + i * .42 + (hsh(i, 93) - .5) * .3); valSobreNC(g, u, 0, -2, 11, 7.5, i === 2); g.restore(); }
    if (lleno > .6) for (let i = 0; i < 2; i++) { g.save(); g.translate(-7 + i * 12, -109 - i * 1.5); g.rotate(-.25 + i * .5); valSobreNC(g, u, 0, 0, 12, 8, i === 0); g.restore(); }
    /* CERRADO */ if (o.cerrado) { g.strokeStyle = 'rgba(60,50,50,.9)'; g.lineWidth = lw; g.beginPath(); g.moveTo(-11, -72); g.lineTo(0, -94); g.lineTo(11, -72.6); g.stroke(); g.save(); g.translate(0, -66); g.rotate(.035 + Math.sin(t * 1.3) * .012);
      g.fillStyle = 'rgba(40,10,16,.3)'; g.fillRect(-14.2, -6.4, 30, 14.6); g.fillStyle = 'rgb(250,244,226)'; g.fillRect(-15, -7.2, 30, 14.6); g.strokeStyle = 'rgb(176,36,48)'; g.lineWidth = Math.max(lw, .5); g.strokeRect(-13.8, -6, 27.6, 12.2);
      g.fillStyle = 'rgb(176,36,48)'; g.font = '7px "Bebas Neue", sans-serif'; g.fillText('CERRADO', 0, -1.6); if (u > 2.2) { g.fillStyle = 'rgb(70,50,56)'; g.font = '700 1.9px "Josefin Sans", sans-serif'; g.fillText('A LAS NUEVE Y MEDIA,', 0, 2.6); g.fillText('POR LA RADIO', 0, 4.8); } else { g.fillStyle = 'rgba(70,50,56,.6)'; g.fillRect(-10, 2.2, 20, .6); g.fillRect(-7, 4.4, 14, .6); } g.restore(); } });
  return R; }
/* un sobre pequeño dentro de un dibujo local (centrado en su base): w × h; con corazón o con sello */
function valSobreNC(g, u, x, y, w, h, corazon, col = [250, 248, 240]) { g.fillStyle = cssc(col); g.fillRect(x - w / 2, y - h, w, h); g.strokeStyle = 'rgba(150,140,130,.8)'; g.lineWidth = Math.max(.2, .7 / u); g.strokeRect(x - w / 2, y - h, w, h);
  g.beginPath(); g.moveTo(x - w / 2, y - h); g.lineTo(x, y - h * .42); g.lineTo(x + w / 2, y - h); g.stroke();
  if (corazon) { valCorazonNC(g, x, y - h * .44, h * .46); g.fillStyle = 'rgb(214,48,66)'; g.fill(); } else { g.fillStyle = 'rgb(196,96,84)'; g.fillRect(x + w / 2 - w * .22, y - h + h * .1, w * .15, h * .22); } }
/* UN ALTAVOZ DE BOCINA de Radio Medialuna, en su abrazadera: (x, altura y, z) es donde se agarra al poste; lado: 1 mira a la derecha, −1 a la
   izquierda; vib (0…1): suena: tiembla y suelta ondas. Unos 50 cm de largo */
function altavozNC(x, y, z, lado = 1, vib = 0) { const t = T_TP, v = clamp(vib);
  valEnNC(x, y, z, {}, (g, u) => { g.scale(lado, 1); g.fillStyle = 'rgb(52,54,64)'; g.fillRect(-7.5, -3.2, 15, 6.4); g.strokeStyle = 'rgb(52,54,64)'; g.lineWidth = 2.2; g.beginPath(); g.moveTo(4, 0); g.lineTo(13, -5); g.stroke();
    g.translate(13, -6); g.rotate(.2); const j = 1 + .05 * v * Math.sin(t * 41); g.scale(j, 2 - j);
    g.fillStyle = 'rgb(90,94,110)'; g.fillRect(-6, -5.5, 13, 11); g.fillStyle = 'rgb(236,112,156)'; g.fillRect(-6, -5.5, 3.2, 11);
    g.fillStyle = 'rgb(172,178,194)'; g.beginPath(); g.moveTo(7, -4.5); g.lineTo(35, -16); g.lineTo(35, 16); g.lineTo(7, 4.5); g.closePath(); g.fill(); g.fillStyle = 'rgb(226,230,240)'; g.beginPath(); g.moveTo(7, -4.5); g.lineTo(35, -16); g.lineTo(35, -8.5); g.lineTo(7, -1.6); g.closePath(); g.fill();
    g.fillStyle = 'rgb(118,122,140)'; g.beginPath(); g.moveTo(7, 2); g.lineTo(35, 9); g.lineTo(35, 16); g.lineTo(7, 4.5); g.closePath(); g.fill();
    g.fillStyle = 'rgb(46,48,62)'; g.beginPath(); g.ellipse(35, 0, 5, 16, 0, 0, TAU); g.fill(); g.strokeStyle = 'rgb(226,230,240)'; g.lineWidth = Math.max(.4, 1 / u); g.stroke(); g.fillStyle = 'rgb(90,94,110)'; g.beginPath(); g.ellipse(35.6, 0, 1.8, 5, 0, 0, TAU); g.fill();
    if (v > .02) { g.lineWidth = Math.max(1.2, 1.4 / u); for (let i = 0; i < 3; i++) { const q = (((t * 1.5 + i / 3) % 1) + 1) % 1; g.strokeStyle = `rgba(246,128,170,${(1 - q) * v * .9})`; g.beginPath(); g.arc(30, 0, 16 + q * 40, -.62, .62); g.stroke(); } } }); }
/* EL SELLO DE SEVERINO: un tampón de mango de madera (9 cm). (x, y, z): donde apoya la goma. o.sube (cm que está levantado), o.rot, o.k,
   o.marca (0…1: la marca que deja debajo: CONSTA en su recuadro, de cara a la cámara), o.soloMarca (solo la marca, para ponerla en un sobre),
   o.txt ('CONSTA') */
function selloNC(x, y, z, o = {}) { const m = clamp(valOpNC(o.marca, 0)), c = valSelloLienzoNC(o.txt || 'CONSTA');
  if (m > .01 || o.soloMarca) valEnNC(x, y, z, { k: o.k, a: (o.a ?? 1) * (o.soloMarca ? (o.marca == null ? 1 : m) : m), rot: o.marcaRot ?? -.12 }, g => { g.drawImage(c, -5.5, -2.3, 11, 11 * c.height / c.width); });
  if (o.soloMarca) return;
  valEnNC(x, (y || 0) + (o.sube ?? 0) * (o.k ?? 1), z, o, (g, u) => { g.fillStyle = 'rgb(98,60,160)'; g.fillRect(-4.6, -.9, 9.2, .9); g.fillStyle = 'rgb(40,36,44)'; g.fillRect(-5, -2.6, 10, 1.8); g.fillStyle = 'rgb(150,104,62)'; g.fillRect(-1.4, -5.6, 2.8, 3.2);
    g.fillStyle = 'rgb(176,124,74)'; g.beginPath(); g.ellipse(0, -7.2, 3, 2.3, 0, 0, TAU); g.fill(); g.fillStyle = 'rgba(255,240,210,.4)'; g.beginPath(); g.ellipse(-1, -7.9, 1.1, .7, -.4, 0, TAU); g.fill(); }); }
/* la marca del sello, pintada una vez por texto: recuadro doble y letras, con la tinta comida a trozos */
function valSelloLienzoNC(txt, col = [98, 60, 160]) { const S = VALX_NC.sellos || (VALX_NC.sellos = {}); if (S[txt]) return S[txt]; const w = 640, h = 270, c = mk(w, h), g = c.getContext('2d'), r = mulberry32(txt.length * 977 + 5);
  g.strokeStyle = g.fillStyle = cssc(col); g.lineWidth = 13; g.beginPath(); g.roundRect(14, 14, w - 28, h - 28, 22); g.stroke(); g.lineWidth = 4; g.beginPath(); g.roundRect(34, 34, w - 68, h - 68, 12); g.stroke();
  g.font = '178px "Bebas Neue", sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; const tw = g.measureText(txt).width, sx = Math.min(1, (w - 110) / tw); g.save(); g.translate(w / 2, h / 2 + 10); g.scale(sx, 1); g.fillText(txt, 0, 0); g.restore();
  g.globalCompositeOperation = 'destination-out'; for (let i = 0; i < 260; i++) { g.fillStyle = `rgba(0,0,0,${.3 + r() * .6})`; g.beginPath(); g.ellipse(r() * w, r() * h, 1 + r() * 5, 1 + r() * 2.4, r() * 3, 0, TAU); g.fill(); }
  for (let i = 0; i < 7; i++) { g.fillStyle = `rgba(0,0,0,${.25 + r() * .3})`; g.fillRect(0, r() * h, w, 1 + r() * 3); } g.globalCompositeOperation = 'source-over'; return S[txt] = c; }
/* ¡PAM!, EN PANTALLA: la marca cae sobre el cuadro (de grande a su tamaño en una décima), con su fogonazo, y se queda. o.t0, o.txt ('CONSTA'),
   o.x, o.y (0…1: el centro; .5, .5), o.k (1: 520 milésimas de ancho), o.rot (−.14), o.dur (segundos que se queda; sin dar, se queda), o.a */
function selloPantNC(t, o = {}) { const a0 = t - (o.t0 ?? 0); if (a0 < 0) return; const fin = o.dur != null ? 1 - sm((a0 - o.dur) / .5) : 1, A = clamp(o.a ?? 1) * fin; if (A <= .01) return;
  const k = H / 1000, c = valSelloLienzoNC(o.txt || 'CONSTA'), u = clamp(a0 / .1), sc = 1 + 1.7 * (1 - u) * (1 - u), w = 520 * k * (o.k ?? 1) * sc, h = w * c.height / c.width, reb = a0 > .1 && a0 < .3 ? Math.sin((a0 - .1) / .2 * PI) * .03 : 0;
  ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); if (a0 < .16) { ctx.globalAlpha = A * .22 * (1 - a0 / .16); ctx.fillStyle = 'rgb(240,232,255)'; ctx.fillRect(0, 0, W, H); }
  ctx.translate((o.x ?? .5) * W, (o.y ?? .5) * H); ctx.rotate(o.rot ?? -.14); ctx.scale(1 + reb, 1 + reb); ctx.globalAlpha = A * u; ctx.imageSmoothingEnabled = true; ctx.drawImage(c, -w / 2, -h / 2, w, h); ctx.restore(); T0(); }

/* ===================================================================== LO QUE SE ECHA AL BUZÓN ===================================================================== */
/* UN SOBRE blanco (16 × 11 cm), de cara. o.corazon (un corazón rojo dibujado en la solapa; sin él, lleva sello), o.consta (0…1: la marca de
   Severino encima), o.tumbado (echado sobre una mesa: (x, y, z) es su centro), o.k, o.rot, o.a, o.col */
function sobreNC(x, y, z, o = {}) { valEnNC(x, y, z, o.tumbado ? { ...o, rot: 0 } : o, (g, u) => { if (o.tumbado) { g.scale(1, .4); g.rotate(o.rot ?? 0); g.translate(0, 5.5); } g.fillStyle = 'rgba(40,30,36,.22)'; g.fillRect(-7.4, -10.4, 16, 11); valSobreNC(g, u, 0, 0, 16, 11, !!o.corazon, o.col);
    g.strokeStyle = 'rgba(170,160,150,.6)'; g.lineWidth = Math.max(.2, .6 / u); g.beginPath(); g.moveTo(-8, 0); g.lineTo(-1.5, -5.4); g.moveTo(8, 0); g.lineTo(1.5, -5.4); g.stroke();
    const m = clamp(valOpNC(o.consta, 0)); if (m > .01) { const c = valSelloLienzoNC('CONSTA'); g.save(); g.globalAlpha *= m; g.translate(0, -5.2); g.rotate(-.14); g.drawImage(c, -6, -2.5, 12, 12 * c.height / c.width); g.restore(); } }); }
/* EL SOBRE DEL ALCALDE (46 × 32 cm, crema, con ribete dorado y lacre): no cabe por la ranura. o.doblado (0…1: de 0 a .5 se dobla por la mitad a lo
   ancho; de .5 a 1, otra vez, a lo alto: queda de 23 × 16 y entra) */
function sobreGrandeNC(x, y, z, o = {}) { const d = clamp(o.doblado ?? 0), d1 = sm(d * 2), d2 = sm(d * 2 - 1), w = 46 * (1 - .5 * d1), h = 32 * (1 - .5 * d2);
  valEnNC(x, y, z, o, (g, u) => { const lw = Math.max(.25, .8 / u); g.fillStyle = 'rgba(40,30,36,.25)'; g.fillRect(-w / 2 + 1, -h + 1, w, h);
    /* (doblado, se le ven los cantos de las capas) */ for (let i = Math.round(d1 + d2); i > 0; i--) { g.fillStyle = 'rgb(214,200,160)'; g.fillRect(-w / 2 + i * .7, -h - i * .6, w, h); }
    g.fillStyle = 'rgb(248,238,208)'; g.fillRect(-w / 2, -h, w, h); g.strokeStyle = 'rgb(206,166,76)'; g.lineWidth = Math.max(lw, .8); g.strokeRect(-w / 2 + 1.4, -h + 1.4, w - 2.8, h - 2.8); g.strokeStyle = 'rgba(150,130,90,.8)'; g.lineWidth = lw; g.strokeRect(-w / 2, -h, w, h);
    if (d1 < .5) { g.beginPath(); g.moveTo(-w / 2, -h); g.lineTo(0, -h * .45); g.lineTo(w / 2, -h); g.stroke(); g.fillStyle = 'rgb(176,30,44)'; g.beginPath(); g.arc(0, -h * .45, 4.4, 0, TAU); g.fill(); g.fillStyle = 'rgba(255,200,190,.5)'; g.beginPath(); g.arc(-1, -h * .45 - 1.2, 1.4, 0, TAU); g.fill();
      if (u > 1.6) { g.fillStyle = 'rgb(110,10,24)'; g.font = '700 5px "Playfair Display", serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('P', 0, -h * .45 + .3); } }
    else { g.strokeStyle = 'rgba(150,130,90,.55)'; g.beginPath(); g.moveTo(-w / 2 + 2, -h * .5); g.lineTo(w / 2 - 2, -h * .5); g.stroke(); } }); }
/* LA TARJETA DE FERMÍN (16 × 11 cm), escrita a mano: «HOLA LINA» y debajo, más pequeño, «OTRA VEZ». o.otra (0…1: lo de debajo), o.k, o.rot */
function tarjetaLinaNC(x, y, z, o = {}) { const otra = clamp(valOpNC(o.otra, 1));
  valEnNC(x, y, z, o, (g, u) => { g.fillStyle = 'rgba(40,30,36,.25)'; g.fillRect(-7.4, -10.4, 16, 11); g.fillStyle = 'rgb(252,246,226)'; g.fillRect(-8, -11, 16, 11); g.strokeStyle = 'rgba(160,140,110,.8)'; g.lineWidth = Math.max(.2, .7 / u); g.strokeRect(-8, -11, 16, 11);
    g.fillStyle = 'rgb(48,56,120)'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.save(); g.translate(0, -6.9); g.rotate(-.04); g.font = '700 4.1px "Caveat", cursive'; g.fillText('HOLA LINA', 0, 0); g.restore();
    if (otra > .01) { g.save(); g.globalAlpha *= otra; g.translate(.6, -2.9); g.rotate(.03); g.font = '700 2.9px "Caveat", cursive'; g.fillText('OTRA VEZ', 0, 0); g.strokeStyle = 'rgb(48,56,120)'; g.lineWidth = Math.max(.2, .5 / u); g.beginPath(); g.moveTo(-4.6, 1.5); g.quadraticCurveTo(0, 2.1, 4.8, 1.3); g.stroke(); g.restore(); } }); }
/* UNA TAZA DE CAFÉ con su plato y un corazón: el de la espuma (visto desde arriba) y el que Valeria dibuja en el lado, con el dedo. o.dibuja
   (0…1: el corazón se va trazando; 1 = entero), o.vapor (0…1), o.plato: false, o.k */
function tazaCorazonNC(x, y, z, o = {}) { const d = clamp(valOpNC(o.dibuja, 1)), t = o.t ?? T_TP;
  valEnNC(x, y, z, o, (g, u) => { const lw = Math.max(.25, .8 / u);
    if (o.plato !== false) { g.fillStyle = 'rgba(40,30,36,.22)'; g.beginPath(); g.ellipse(.6, .3, 8, 2, 0, 0, TAU); g.fill(); g.fillStyle = 'rgb(232,228,220)'; g.beginPath(); g.ellipse(0, -.5, 7.6, 1.9, 0, 0, TAU); g.fill(); g.fillStyle = 'rgb(250,248,242)'; g.beginPath(); g.ellipse(0, -.9, 7.2, 1.6, 0, 0, TAU); g.fill(); }
    g.strokeStyle = 'rgb(240,236,228)'; g.lineWidth = 1.1; g.beginPath(); g.arc(5.2, -5, 2, -1.3, 1.5); g.stroke();
    g.fillStyle = 'rgb(250,248,242)'; g.beginPath(); g.moveTo(-4.7, -8.6); g.lineTo(4.7, -8.6); g.quadraticCurveTo(4.6, -2.2, 2.9, -1); g.lineTo(-2.9, -1); g.quadraticCurveTo(-4.6, -2.2, -4.7, -8.6); g.closePath(); g.fill(); g.fillStyle = 'rgba(150,146,160,.22)'; g.fillRect(2.2, -8.4, 2.3, 7);
    g.fillStyle = 'rgb(226,198,158)'; g.beginPath(); g.ellipse(0, -8.6, 4.7, 1.3, 0, 0, TAU); g.fill(); g.strokeStyle = 'rgb(236,232,224)'; g.lineWidth = lw; g.stroke();
    /* el corazón: en la espuma (aplastado) y en el lado */ const n = Math.max(0, Math.round(30 * d)), traza = (P, col, w) => { if (n < 2) return; g.strokeStyle = col; g.lineWidth = w; g.beginPath(); for (let i = 0; i <= n; i++) i ? g.lineTo(P[i][0], P[i][1]) : g.moveTo(P[i][0], P[i][1]); g.stroke(); };
    traza(valCorazonPtsNC(0, -8.6, 3.2).map(([a, b]) => [a, -8.6 + (b + 8.6) * .3]), 'rgb(250,240,222)', Math.max(lw, .5)); traza(valCorazonPtsNC(-.3, -5.1, 4.6), 'rgb(196,48,62)', Math.max(lw, .75));
    valVahoNC(g, t, 0, -9, clamp(valOpNC(o.vapor, 0)), x * .01); }); }
/* UN CAFÉ PARA LLEVAR: vaso de cartón (11 cm) con su tapa y su faja. o.corazon (un corazón en la faja), o.vapor (0…1), o.k */
function cafeNC(x, y, z, o = {}) { const t = o.t ?? T_TP;
  valEnNC(x, y, z, o, (g, u) => { g.fillStyle = 'rgba(40,30,36,.22)'; g.beginPath(); g.ellipse(.5, .2, 3.6, 1, 0, 0, TAU); g.fill();
    g.fillStyle = 'rgb(248,244,234)'; g.beginPath(); g.moveTo(-3.7, -10.6); g.lineTo(3.7, -10.6); g.lineTo(2.8, 0); g.lineTo(-2.8, 0); g.closePath(); g.fill(); g.fillStyle = 'rgba(120,110,120,.2)'; g.beginPath(); g.moveTo(1.6, -10.6); g.lineTo(3.7, -10.6); g.lineTo(2.8, 0); g.lineTo(1.2, 0); g.closePath(); g.fill();
    g.fillStyle = 'rgb(178,134,90)'; g.beginPath(); g.moveTo(-3.5, -7.6); g.lineTo(3.5, -7.6); g.lineTo(3.1, -3.2); g.lineTo(-3.1, -3.2); g.closePath(); g.fill();
    if (o.corazon) { valCorazonNC(g, 0, -5.4, 2.6); g.fillStyle = 'rgb(196,48,62)'; g.fill(); }
    g.fillStyle = 'rgb(62,46,40)'; g.beginPath(); g.roundRect(-4.1, -12, 8.2, 1.7, .5); g.fill(); g.fillRect(-3.2, -12.9, 6.4, 1); valVahoNC(g, t, .6, -13, clamp(valOpNC(o.vapor, 0)), x * .01 + 3); }); }

/* ===================================================================== LA MÁQUINA DE ESCRIBIR ===================================================================== */
/* LA MÁQUINA DE ESCRIBIR: negra, antigua, vista de perfil y un poco desde arriba (34 cm de ancho, que aquí va hacia el fondo; 30 de largo): las
   cuatro filas de teclas redondas en su rampa, la cesta de tipos, las dos bobinas de la cinta y, arriba, el carro con su rodillo, las perillas,
   la palanca del retorno y la hoja. El que escribe se pone del lado de las teclas: a la IZQUIERDA (con o.flip, a la derecha). (x, y, z): el centro
   de la base. o.hoja (0…1: cuánta hoja asoma; .6), o.carro (0…1: posición del carro: avanza con cada tecla, hacia el fondo, y vuelve con el ¡ding!),
   o.tecla (instante, o lista de instantes, de la última tecla: se hunde una y salta una palanca de tipo), o.texto (lo que lleva escrito la hoja:
   una cadena con \n o una lista de líneas; pequeño: de lejos son rayitas), o.flip, o.k, o.t.
   Devuelve { teclado: [x, y, z] (el centro de las teclas: donde pica el pico), hoja: [x, y, z] (lo alto de la hoja), dir } */
function maquinaNC(x, y, z, o = {}) { const k = o.k ?? 1, dir = o.flip ? -1 : 1, hoja = clamp(valOpNC(o.hoja, .6)), R = { teclado: [x - 13.5 * dir * k, (y || 0) + 8 * k, z], hoja: [x + 12 * dir * k, (y || 0) + (20 + 22 * hoja) * k, z], dir };
  if (z - CAM.z < 15) return R; const t = o.t ?? T_TP, carro = clamp(o.carro ?? .3), tk = valUltimoNC(o.tecla, t), ak = tk == null ? 9 : t - tk, ox = .36, oy = .2, P = (X, Y, D) => [X - 6 + D * ox, -(Y + D * oy)], sh = lerp(-5, 5, carro);
  const txt = o.texto == null ? [] : Array.isArray(o.texto) ? o.texto : String(o.texto).split('\n');
  valEnNC(x, y, z, o, (g, u) => { const lw = Math.max(.25, .8 / u), Q = (pts, col) => { g.beginPath(); pts.forEach((p, i) => i ? g.lineTo(p[0], p[1]) : g.moveTo(p[0], p[1])); g.closePath(); g.fillStyle = col; g.fill(); },
      Ln = (a, b, w, col) => { g.strokeStyle = col; g.lineWidth = w; g.beginPath(); g.moveTo(a[0], a[1]); g.lineTo(b[0], b[1]); g.stroke(); }, D0 = -3 + sh, D1 = 37 + sh, Dc = 17 + sh;
    Q([P(-17, 0, -3), P(17, 0, -3), P(19, 0, 37), P(-15, 0, 37)], 'rgba(20,16,24,.28)');
    /* la perilla del fondo */ { const p = P(12.2, 16.2, D1 + 1.5); g.fillStyle = 'rgb(20,20,24)'; g.beginPath(); g.arc(p[0], p[1], 2.9, 0, TAU); g.fill(); }
    /* el cuerpo: la cara de atrás, las tapas (la rampa del teclado, el escalón y el puente) */
    Q([P(15, 0, 0), P(15, 0, 34), P(15, 11, 34), P(15, 11, 0)], 'rgb(15,15,19)'); Q([P(-15, 3, 0), P(-15, 3, 34), P(1, 9, 34), P(1, 9, 0)], 'rgb(50,50,58)'); Q([P(1, 9, 0), P(1, 9, 34), P(3, 11, 34), P(3, 11, 0)], 'rgb(70,70,80)'); Q([P(3, 11, 0), P(3, 11, 34), P(15, 11, 34), P(15, 11, 0)], 'rgb(38,38,44)');
    /* la cesta de tipos y las dos bobinas */ { const B = []; for (let i = 0; i <= 12; i++) { const a = i / 12 * PI; B.push(P(3.6 + Math.sin(a) * 5, 11, 17 - Math.cos(a) * 9.5)); } Q(B, 'rgb(12,12,16)'); g.strokeStyle = 'rgba(190,194,206,.6)'; g.lineWidth = Math.max(lw * .7, .22); g.beginPath(); const c0 = P(3.8, 11, 17); for (let i = 1; i < 12; i++) { g.moveTo(c0[0], c0[1]); g.lineTo(B[i][0], B[i][1]); } g.stroke(); }
    for (const D of [4.5, 29.5]) { const p = P(8.8, 11.4, D); g.fillStyle = 'rgb(16,16,20)'; g.beginPath(); g.ellipse(p[0], p[1], 2.7, 1.6, -.3, 0, TAU); g.fill(); g.fillStyle = 'rgb(150,32,40)'; g.beginPath(); g.ellipse(p[0], p[1] - .3, 1.7, 1, -.3, 0, TAU); g.fill(); g.fillStyle = 'rgb(190,194,206)'; g.beginPath(); g.arc(p[0], p[1] - .4, .5, 0, TAU); g.fill(); }
    /* las teclas: cuatro filas de diez, la barra espaciadora y la que se hunde */ const pul = ak < .1 ? Math.floor(hsh(tk, 3) * 40) : -1;
    Ln(P(-14.2, 3.6, 7), P(-14.2, 3.6, 27), 1.3, 'rgb(232,226,210)');
    for (let r = 0; r < 4; r++) { const sK = .16 + r * .24, X = lerp(-15, 1, sK), Y = lerp(3, 9, sK) + .9; if (u < 1.5) { Ln(P(X, Y, 3.4), P(X, Y, 31), 1.05, 'rgb(214,208,194)'); continue; }
      for (let j = 0; j < 10; j++) { const p = P(X, Y - (r * 10 + j === pul ? .8 : 0), 3.2 + j * 3.02 + (r % 2) * 1.3); g.fillStyle = 'rgb(18,18,22)'; g.beginPath(); g.ellipse(p[0], p[1], 1.3, .92, 0, 0, TAU); g.fill(); g.fillStyle = 'rgb(240,234,218)'; g.beginPath(); g.ellipse(p[0], p[1] - .12, .98, .64, 0, 0, TAU); g.fill(); } }
    /* la cara de delante (el perfil), con su brillo, su filete dorado y la marca */
    Q([P(-15, 0, 0), P(15, 0, 0), P(15, 11, 0), P(3, 11, 0), P(1, 9, 0), P(-15, 3, 0)], 'rgb(25,25,30)'); g.strokeStyle = 'rgba(255,255,255,.3)'; g.lineWidth = lw; g.beginPath(); [P(-15, 3, 0), P(1, 9, 0), P(3, 11, 0), P(15, 11, 0)].forEach((p, i) => i ? g.lineTo(p[0], p[1]) : g.moveTo(p[0], p[1])); g.stroke();
    Ln(P(-13.6, 1.5, 0), P(13.6, 1.5, 0), Math.max(lw * .8, .3), 'rgba(216,178,92,.8)'); { const p = P(8.4, 6.2, 0); g.strokeStyle = 'rgba(216,178,92,.85)'; g.lineWidth = Math.max(lw * .8, .3); g.beginPath(); g.ellipse(p[0], p[1], 4.2, 1.9, 0, 0, TAU); g.stroke(); g.fillStyle = 'rgba(216,178,92,.85)'; g.fillRect(p[0] - 2.4, p[1] - .3, 4.8, .6); }
    for (const X of [-12.5, 12]) { const p = P(X, 0, 0); g.fillStyle = 'rgb(12,12,14)'; g.fillRect(p[0] - 1.6, p[1] - .3, 3.2, 1); }
    /* la hoja: sale por detrás del rodillo, un poco vencida hacia atrás */
    if (hoja > .02) { const Da = Dc - 10.5, Db = Dc + 10.5, hh = 3 + 22 * hoja, le = .1, a1 = P(13.6 + le * hh, 16.5 + hh, Da); Q([P(13.6, 16.5, Da), P(13.6, 16.5, Db), P(13.6 + le * hh, 16.5 + hh, Db), a1], 'rgb(247,245,237)'); g.strokeStyle = 'rgba(130,126,120,.6)'; g.lineWidth = lw * .8; g.stroke();
      g.save(); g.transform(ox, -oy, -le, 1, a1[0], a1[1]); if (o.flip) { g.translate(21, 0); g.scale(-1, 1); } const letra = u * 1.5 > 5.5;
      if (letra) { g.fillStyle = 'rgba(30,28,36,.9)'; g.font = '700 1.5px "Space Mono", monospace'; g.textAlign = 'left'; g.textBaseline = 'middle'; }
      txt.forEach((s, i) => { const v = 2.8 + i * 2.1; if (v > hh - 2.2 || !s) return; if (letra) g.fillText(s.slice(0, 20), 1.6, v); else { g.fillStyle = 'rgba(40,38,48,.6)'; g.fillRect(1.6, v - .3, Math.min(18, s.length * .9), .55); } }); g.restore(); }
    /* el carro: el carril, el rodillo, la guía del papel con sus dos rodillitos, la perilla de delante y la palanca del retorno */
    Q([P(15.6, 11, D0), P(15.6, 11, D1), P(15.6, 13.6, D1), P(15.6, 13.6, D0)], 'rgb(13,13,17)'); Q([P(9, 13.6, D0), P(9, 13.6, D1), P(15.6, 13.6, D1), P(15.6, 13.6, D0)], 'rgb(48,48,56)'); Q([P(9, 11, D0), P(15.6, 11, D0), P(15.6, 13.6, D0), P(9, 13.6, D0)], 'rgb(22,22,27)');
    g.lineCap = 'butt'; Ln(P(12.2, 16.2, D0 + .5), P(12.2, 16.2, D1 - .5), 5.2, 'rgb(46,46,52)'); Ln(P(11.5, 17.6, D0 + .5), P(11.5, 17.6, D1 - .5), .9, 'rgba(255,255,255,.2)'); g.lineCap = 'round';
    if (hoja > .02) { Ln(P(11, 19.4, Dc - 12), P(11, 19.4, Dc + 12), Math.max(lw, .5), 'rgb(196,200,210)'); for (const dd of [-6, 6]) Ln(P(11, 19.4, Dc + dd - .9), P(11, 19.4, Dc + dd + .9), 1.2, 'rgb(22,22,26)'); }
    { const p = P(12.2, 16.2, D0 - 1.2); g.fillStyle = 'rgb(17,17,21)'; g.beginPath(); g.arc(p[0], p[1], 3.3, 0, TAU); g.fill(); g.strokeStyle = 'rgba(200,204,214,.85)'; g.lineWidth = lw; g.stroke(); g.fillStyle = 'rgb(200,204,214)'; g.beginPath(); g.arc(p[0], p[1], 1, 0, TAU); g.fill(); }
    { const a = P(10.2, 14.4, D0 + 1), b = P(4.8, 17.6, D0 - 1.5); Ln(a, b, .9, 'rgb(198,202,212)'); g.fillStyle = 'rgb(226,230,238)'; g.beginPath(); g.arc(b[0], b[1], 1.15, 0, TAU); g.fill(); }
    /* la palanca de tipo que salta */ if (ak < .09) Ln(P(4.6, 11.4, 17), P(11, 16.8, Dc), Math.max(lw, .45), 'rgba(214,218,228,.95)'); });
  return R; }
/* UN TACO DE FOLIOS tumbado (21 × 29,7 cm): el centro de la base en (x, altura y, z). o.alto (cm de taco: 3), o.rot (giro en planta, rad),
   o.sueltas (n hojas descolocadas encima), o.escrita (la de arriba, con sus renglones), o.k */
function hojasNC(x, y, z, o = {}) { if (z - 20 - CAM.z < 20) return; const k = o.k ?? 1, hw = 10.5 * k, hd = 14.85 * k, alto = (o.alto ?? 3) * k, rot = o.rot ?? .08, Y = -(y || 0);
  const esq = (yy, r2 = 0, off = 0) => { const c2 = Math.cos(rot + r2), s2 = Math.sin(rot + r2); return [[-hw, -hd], [hw, -hd], [hw, hd], [-hw, hd]].map(([a, b]) => [x + off + a * c2 - b * s2, yy, z + a * s2 + b * c2]); }, cara = (pts, col, borde) => { const P = poly3(pts); if (P) { ctx.fillStyle = col; ctx.fill(P); if (borde) { ctx.strokeStyle = borde; ctx.lineWidth = Math.max(.5 / U, .12 * PS(z)); ctx.stroke(P); } } };
  cara(esq(Y - .1, 0, 1.6 * k), 'rgba(30,24,34,.22)'); const b = esq(Y), a = esq(Y - alto);
  cara([b[0], b[1], a[1], a[0]], 'rgb(212,208,198)'); if (CAM.x > x) cara([b[1], b[2], a[2], a[1]], 'rgb(196,192,184)'); else cara([b[3], b[0], a[0], a[3]], 'rgb(196,192,184)');
  for (let i = 1; i < 4; i++) valLineaNC([b[0][0], Y - alto * i / 4, b[0][2]], [b[1][0], Y - alto * i / 4, b[1][2]], .08 * k, 'rgba(150,146,140,.6)');
  cara(a, 'rgb(249,247,240)', 'rgba(150,146,140,.7)'); for (let i = 0; i < (o.sueltas ?? 0); i++) cara(esq(Y - alto - .15 * (i + 1), (hsh(i, 33) - .5) * .7, (hsh(i, 35) - .5) * 5 * k), i % 2 ? 'rgb(252,250,244)' : 'rgb(243,240,232)', 'rgba(150,146,140,.7)');
  if (o.escrita) { const c2 = Math.cos(rot), s2 = Math.sin(rot); for (let i = 0; i < 5; i++) { const dz = hd - 4 * k - i * 3 * k, L = (10 + 6 * hsh(i, 37)) * k; valLineaNC([x - (hw - 2.4 * k) * c2 - dz * s2, Y - alto - .2, z - (hw - 2.4 * k) * s2 + dz * c2], [x + (-hw + 2.4 * k + L) * c2 - dz * s2, Y - alto - .2, z + (-hw + 2.4 * k + L) * s2 + dz * c2], .5 * k, 'rgba(40,38,48,.6)'); } } }
/* las bolas de papel, pintadas una vez: diez arrugadas distintas (96 × 96; la bola, 7,5 cm), con sus caras, sus pliegues y alguna letra a máquina */
function valBolasPaintNC() { if (VALX_NC.bolas) return VALX_NC.bolas; const L = [];
  for (let v = 0; v < 10; v++) { const c = mk(96, 96), g = c.getContext('2d'), r = mulberry32(7100 + v * 37), n = 11, P = []; for (let i = 0; i < n; i++) { const a = i / n * TAU + r() * .3, rr = 33 + r() * 11; P.push([48 + Math.cos(a) * rr, 48 + Math.sin(a) * rr * .94]); }
    const traza = () => { g.beginPath(); P.forEach((p, i) => i ? g.lineTo(p[0], p[1]) : g.moveTo(p[0], p[1])); g.closePath(); }; traza(); g.fillStyle = 'rgb(243,241,233)'; g.fill(); g.save(); g.clip();
    /* las caras: triángulos entre el borde y un punto de dentro, unas en sombra y otras en luz */ for (let i = 0; i < n; i++) { const a = P[i], b = P[(i + 1) % n], q = [48 + (r() - .5) * 34, 48 + (r() - .5) * 34], sh = r(); g.fillStyle = sh < .36 ? `rgba(150,146,160,${.16 + r() * .2})` : sh > .7 ? 'rgba(255,255,255,.55)' : 'rgba(210,206,198,.25)'; g.beginPath(); g.moveTo(a[0], a[1]); g.lineTo(b[0], b[1]); g.lineTo(q[0], q[1]); g.closePath(); g.fill(); }
    g.fillStyle = 'rgba(120,116,140,.22)'; g.beginPath(); g.ellipse(58, 66, 40, 26, .4, 0, TAU); g.fill();
    g.strokeStyle = 'rgba(120,116,124,.55)'; g.lineWidth = 1.6; for (let i = 0; i < 6; i++) { g.beginPath(); g.moveTo(14 + r() * 68, 14 + r() * 68); g.lineTo(14 + r() * 68, 14 + r() * 68); g.lineTo(14 + r() * 68, 14 + r() * 68); g.stroke(); }
    /* lo que ponía */ g.strokeStyle = 'rgba(30,28,40,.6)'; g.lineWidth = 2; for (let i = 0; i < 3; i++) { const x0 = 22 + r() * 34, y0 = 26 + r() * 44, an = (r() - .5) * 1.6; g.beginPath(); g.moveTo(x0, y0); g.lineTo(x0 + Math.cos(an) * (10 + r() * 12), y0 + Math.sin(an) * (10 + r() * 12)); g.stroke(); }
    g.restore(); traza(); g.strokeStyle = 'rgba(128,124,122,.9)'; g.lineWidth = 2; g.stroke(); L.push(c); }
  return VALX_NC.bolas = L; }
/* UNA BOLA DE PAPEL arrugada (7,5 cm): apoyada en (x, altura y, z). o.vuela: { t0, de: [x, y, z], a: [x, y, z], dur (.75), alto (lo que sube
   de más: 38) }: antes de t0 no está (o.antes: true la deja en `de`); sale de `de`, cae en `a`, da un botecito y se queda. o.seed (cuál de las
   diez), o.rot, o.k, o.a, o.sombra: false, o.t */
function bolaPapelNC(x, y, z, o = {}) { const t = o.t ?? T_TP, B = valBolasPaintNC(), V = o.vuela; let rot = o.rot ?? 0, sombra = o.sombra !== false;
  if (V) { const dur = V.dur ?? .75, u = (t - (V.t0 ?? 0)) / dur, de = V.de || [x, y, z], al = V.a || [x, y, z]; if (u < 0) { if (!o.antes) return; [x, y, z] = de; }
    else if (u < 1) { x = lerp(de[0], al[0], u); z = lerp(de[2], al[2], u); y = lerp(de[1], al[1], u) + (V.alto ?? 38) * 4 * u * (1 - u); rot += u * 9; sombra = false; }
    else { [x, y, z] = al; const b = (u - 1) * dur; y += Math.abs(Math.sin(b * 11)) * 7 * Math.exp(-b * 6); rot += 9; } }
  if (z - CAM.z < 15) return; const k = o.k ?? 1, s = PS(z), p = PJ(x, -(y || 0), z), r = 3.75 * k * s; if (p[0] < -SW / 2 - 20 || p[0] > SW / 2 + 20) return;
  if (sombra) { ctx.fillStyle = 'rgba(30,24,34,.22)'; ctx.beginPath(); ctx.ellipse(p[0] + r * .2, p[1], r * 1.05, r * .28, 0, 0, TAU); ctx.fill(); }
  ctx.save(); ctx.globalAlpha = o.a ?? 1; ctx.translate(p[0], p[1] - r); if (rot) ctx.rotate(rot); ctx.imageSmoothingEnabled = true; ctx.drawImage(B[(((o.seed ?? Math.floor(x * 7 + z * 3)) % 10) + 10) % 10], -r * 1.2, -r * 1.2, r * 2.4, r * 2.4); ctx.restore(); }
/* LA MONTAÑA DE BOLAS (una vez): posiciones relativas a la mesa de Ramiro ([dx, altura, dz, cuál, tamaño, orden]): el montón grande delante y a
   la izquierda de la mesa (60 cm: más alto que el tablero, pero a un lado: no tapa al que escribe), otro pequeño a la derecha, las sueltas por
   el suelo y las de encima del tablero. `orden` (0…1) dice cuándo aparece cada una al crecer o.bolas: primero las de abajo */
function valPilaNC() { if (VALX_NC.pila) return VALX_NC.pila; const r = mulberry32(3514), gs = () => (r() + r() + r() + r() - 2) / .58, B = [], enMesa = (dx, dz) => Math.abs(dx) < 70 && dz > -34 && dz < 34, enSilla = (dx, dz) => dx > -64 && dx < 6 && dz > 34 && dz < 104;
  const monton = (cx, cz, sx, sz, hp, n) => { for (let i = 0; i < n; i++) { const dx = cx + clamp(gs(), -2.1, 2.1) * sx, dz = cz + clamp(gs(), -2.2, 2.2) * sz, h = hp * Math.exp(-(((dx - cx) / (sx * 1.3)) ** 2) - ((dz - cz) / (sz * 1.3)) ** 2), q = r(), y = h * (1 - q * q); if (enMesa(dx, dz) || enSilla(dx, dz)) continue; B.push([dx, y, dz, (r() * 10) | 0, .86 + r() * .4, clamp(y / hp * .82 + r() * .18)]); } };
  monton(-78, -54, 31, 15, 62, 230); monton(84, -52, 22, 13, 28, 54);
  for (let i = 0; i < 90; i++) { const dx = (r() - .5) * 660, dz = -180 + r() * 340; if (enMesa(dx, dz) || enSilla(dx, dz) || r() > Math.exp(-((Math.hypot(dx + 20, dz * 1.5) / 300) ** 2))) continue; B.push([dx, 0, dz, (r() * 10) | 0, .86 + r() * .4, r() * .9]); }
  const Z0 = -190, paso = 22, bandas = {}; for (const b of B) { const i = Math.floor((b[2] - Z0) / paso); (bandas[i] || (bandas[i] = [])).push(b); }
  const L = Object.keys(bandas).map(i => ({ dz: Z0 + (+i + .5) * paso, bolas: bandas[i].sort((a, b) => b[2] - a[2] || a[1] - b[1]) }));
  const mesa = [[-60, -20, .1], [-49, -9, .3], [-37, -23, .5], [44, -22, .2], [55, -11, .6], [-27, -13, .8], [-56, 4, .95]].map(([dx, dz, ord], i) => [dx, 0, dz, (i * 3) % 10, 1, ord]);
  return VALX_NC.pila = { bandas: L, mesa }; }
/* una tanda de bolas de la montaña (las que tocan con o.bolas = kb), alrededor de (mx, mz); y0: la altura del suelo o del tablero */
function valBolasNC(L, mx, mz, y0, kb, libres) { const B = valBolasPaintNC(); ctx.imageSmoothingEnabled = true;
  for (const [dx, y, dz, v, kk, ord] of L) { if (ord > kb) continue; const z = mz + dz; if (z - CAM.z < 30) continue;
    /* (delante de los pies de cada uno, el suelo despejado) */ if (libres && y < 14) { let fuera = false; for (const q of libres) if (Math.abs(mx + dx - q[0]) < 36 && z > q[1] - 72 && z < q[1] + 8) { fuera = true; break; } if (fuera) continue; } const s = PS(z), p = PJ(mx + dx, -(y0 + y), z), r = 3.75 * kk * s; if (p[0] < -SW / 2 - 12 * s || p[0] > SW / 2 + 12 * s || p[1] - r > 540) continue;
    if (y < .5) { ctx.fillStyle = 'rgba(30,24,34,.2)'; ctx.beginPath(); ctx.ellipse(p[0] + r * .2, p[1], r * 1.05, r * .28, 0, 0, TAU); ctx.fill(); }
    ctx.drawImage(B[v], p[0] - r * 1.2, p[1] - r * 2.2, r * 2.4, r * 2.4); } }
/* la papelera de rejilla (34 cm), rebosando: el pie en (x, 0, z) */
function valPapeleraNC(x, z, kb) { valEnNC(x, 0, z, {}, (g, u) => { const lw = Math.max(.3, .8 / u); g.fillStyle = 'rgba(30,24,34,.28)'; g.beginPath(); g.ellipse(2, 0, 16, 3.6, 0, 0, TAU); g.fill();
    g.fillStyle = 'rgba(40,44,52,.55)'; g.beginPath(); g.moveTo(-14, -34); g.lineTo(14, -34); g.lineTo(11, 0); g.lineTo(-11, 0); g.closePath(); g.fill(); g.strokeStyle = 'rgb(58,62,72)'; g.lineWidth = lw; g.beginPath(); for (let i = 0; i <= 8; i++) { const q = i / 8; g.moveTo(lerp(-14, 14, q), -34); g.lineTo(lerp(-11, 11, q), 0); } for (const yy of [-8, -17, -26]) { g.moveTo(-11 - 3 * -yy / 34, yy); g.lineTo(11 + 3 * -yy / 34, yy); } g.stroke();
    g.strokeStyle = 'rgb(84,88,100)'; g.lineWidth = Math.max(lw, 1); g.beginPath(); g.ellipse(0, -34, 14, 3, 0, 0, TAU); g.stroke(); });
  if (kb > .05) { const B = valBolasPaintNC(), s = PS(z); ctx.imageSmoothingEnabled = true; for (let i = 0; i < Math.round(7 * Math.min(1, kb * 2)); i++) { const p = PJ(x - 9 + (i % 4) * 6 + (i > 3 ? 3 : 0), -(36 + (i > 3 ? 6 : 0) + (i === 6 ? 5 : 0)), z), r = 4 * s; ctx.drawImage(B[(i * 3 + 1) % 10], p[0] - r * 1.2, p[1] - r * 1.2, r * 2.4, r * 2.4); } } }
/* un carrete de cinta de máquina, gastado (6 cm), tumbado sobre la mesa, con un cabo de cinta suelto que se riza */
function valCintaNC(x, y, z, o = {}) { valEnNC(x, y, z, o, (g, u) => { const s = o.seed ?? 0; g.strokeStyle = 'rgb(28,24,28)'; g.lineWidth = Math.max(.4, .9 / u) * 1.1; g.beginPath(); g.moveTo(2.4, -1.2); g.bezierCurveTo(7, -3.4 - s, 9, 1.4, 12 + s * 2, -.6); g.bezierCurveTo(14 + s, -1.8, 15, 1, 17 + s * 3, .2); g.stroke();
    g.strokeStyle = 'rgb(150,32,40)'; g.lineWidth *= .45; g.beginPath(); g.moveTo(2.4, -1.5); g.bezierCurveTo(7, -3.7 - s, 9, 1.1, 12 + s * 2, -.9); g.stroke();
    g.fillStyle = 'rgba(30,24,34,.25)'; g.beginPath(); g.ellipse(.4, .2, 3.6, 1.3, 0, 0, TAU); g.fill(); g.fillStyle = 'rgb(20,18,22)'; g.beginPath(); g.ellipse(0, -.8, 3.2, 1.25, 0, 0, TAU); g.fill(); g.fillStyle = 'rgb(46,44,50)'; g.beginPath(); g.ellipse(0, -1.5, 3.2, 1.25, 0, 0, TAU); g.fill();
    g.fillStyle = 'rgb(118,30,38)'; g.beginPath(); g.ellipse(0, -1.5, 2.1, .8, 0, 0, TAU); g.fill(); g.fillStyle = 'rgb(190,194,206)'; g.beginPath(); g.ellipse(0, -1.5, .8, .32, 0, 0, TAU); g.fill(); }); }
/* A.L.M.A. CON LA MESA DE RAMIRO (ver la cabecera) */
function almaNC(t, o = {}) { const noche = o.hora === 'anochece', A = NCV.ALMA, [mx, mz] = A.mesa, top = A.alto ?? 50, kb = clamp(valOpNC(o.bolas, noche ? .7 : 1)), mq = o.maquina === false ? null : (typeof o.maquina === 'object' && o.maquina) || {}, zMesa = AL.T1.z - AL.T1.d / 2 - 1;
  const M = [mq && mq.x != null ? mq.x : mx + 22, top, mq && mq.z != null ? mq.z : mz + 12], dir = mq && mq.flip ? -1 : 1, Pl = valPilaNC(), libres = Object.entries(A).filter(([q, v]) => Array.isArray(v) && q !== 'mesa' && q !== 'ramiro').map(([, v]) => v).concat(o.libres || []);
  drawAlma(t, { mode: noche ? 'madrugada' : 'dia', board: o.board ?? 0, hour: o.hour ?? (noche ? 19 + 40 / 60 : 12.03), lamps: o.lamps ?? (noche ? 1 : 0), rain: o.rain ?? 0, sign: o.sign ?? true, tables: true, cellOpen: o.cellOpen ?? 1, shaft: o.shaft, fx: o.fx, items: put_ => {
    /* la montaña: por tandas de fondo (cada una en su profundidad: quien cruza por en medio queda bien ordenado), con su sombra de contacto */
    if (kb > .01) { put_(mz + 40, () => { if (typeof sombraContacto === 'function') { sombraContacto(mx - 128, mx - 30, mz - 78, mz - 36, { y: 0, r: 30, a: .34 * Math.min(1, kb * 1.6), round: true, n: 2 }); if (kb > .3) sombraContacto(mx + 58, mx + 108, mz - 68, mz - 40, { y: 0, r: 20, a: .26, round: true, n: 2 }); } });
      for (const b of Pl.bandas) put_(mz + b.dz, () => valBolasNC(b.bolas, mx, mz, 0, kb, libres)); }
    if (valOpNC(o.papelera, 1) > 0) put_(mz - 88, () => valPapeleraNC(mx - 118, mz - 88, kb));
    /* lo de encima de la mesa: los carretes, el taco de folios, la máquina y unas bolas */
    put_(zMesa, () => { if (valOpNC(o.cintas, 1) > 0) { valCintaNC(mx - 44, top, mz - 2, { seed: 0 }); valCintaNC(mx - 30, top, mz + 16, { seed: .6, flip: true }); }
      hojasNC(mx + 50, top, mz - 6, { alto: 2.4, rot: -.12, sueltas: 1 }); if (mq) maquinaNC(M[0], M[1], M[2], { t, ...mq }); if (kb > .01) valBolasNC(Pl.mesa, mx, mz, top, kb); });
    if (o.items) o.items(put_, t); } });
  return { maquina: M, teclado: [M[0] - 13.5 * dir, top + 8, M[2]], dir, zMesa }; }

/* ===================================================================== LA HOJA EN EL CARRO, EN PANTALLA ===================================================================== */
/* cuántas letras de una línea están ya tecleadas en t, y cuándo cayó la última: { n, tk, ini, fin } */
function valTecleoNC(l, t) { const txt = l.txt || '', N = txt.length, ts = l.ts; if (!N) return { n: 0, tk: null, ini: l.t0 ?? 0, fin: l.t0 ?? 0 };
  if (Array.isArray(ts) && ts.length) { let c = 0, tk = null; for (const q of ts) if (t >= q) { c++; if (tk == null || q > tk) tk = q; } let n, ne = 0; for (const ch of txt) if (ch !== ' ') ne++;
    if (ts.length === N) n = c; else if (ts.length === ne) { n = 0; let q = c; for (let j = 0; j < N && q > 0; j++) { if (txt[j] !== ' ') q--; n = j + 1; } } else n = Math.round(c / ts.length * N);
    return { n: c >= ts.length ? N : n, tk, ini: ts[0], fin: ts[ts.length - 1] }; }
  if (l.cps === 0 || l.fijo) { const t0 = l.t0 ?? -1e9; return { n: t >= t0 ? N : 0, tk: null, ini: t0, fin: t0 }; }
  /* (con un ritmo algo irregular: cada tecla se adelanta o se retrasa un poco) */ const t0 = l.t0 ?? 0, cps = l.cps ?? 9; let n = 0, tk = null; for (let j = 0; j < N; j++) { const tj = t0 + (j + (hsh(j, N) - .5) * .5) / cps; if (t >= tj) { n = j + 1; tk = tj; } else break; }
  return { n, tk, ini: t0, fin: t0 + (N - .75) / cps }; }
/* el grano del papel (una vez): una loseta de 256 × 256 que se repite */
function valPapelNC() { if (VALX_NC.papel) return VALX_NC.papel; const c = mk(256, 256), g = c.getContext('2d'), r = mulberry32(2214); for (let i = 0; i < 1500; i++) { g.fillStyle = r() < .5 ? `rgba(255,255,255,${.1 + r() * .2})` : `rgba(150,140,120,${.04 + r() * .07})`; g.fillRect(r() * 256, r() * 256, 1 + r() * 7, 1); }
  for (let i = 0; i < 40; i++) { g.fillStyle = `rgba(140,130,110,${.05 + r() * .05})`; g.fillRect(r() * 256, r() * 256, 1, 2 + r() * 5); } return VALX_NC.papel = c; }
/* LA HOJA EN EL CARRO (ver la cabecera). Letra de máquina: Space Mono negra, cada letra con su tinta (unas más cargadas, otras a medias), su pequeño
   baile de altura (cada tipo tiene el suyo, siempre el mismo) y el golpe del carro con cada tecla */
function hojaPantNC(t, o = {}) { const A = clamp(o.a ?? 1); if (A <= .01) return null; const tit = !!o.titulo, k = H / 1000, su = k * (o.k ?? 1) * (tit ? 1.36 : 1), L = (o.lineas || []).filter(l => l), PW = 1180 * su, mg = 96 * su, base = (tit ? 78 : 52) * su;
  ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.font = '700 100px "Space Mono", monospace'; const adv1 = (ctx.measureText('MMMMMMMMMM').width / 1000) || .6;
  let mc = 1; for (const l of L) if (l.px == null) mc = Math.max(mc, (l.txt || '').length); const px0 = Math.min(base, (PW - 2 * mg) / (mc * adv1));
  const E = L.map(l => { const K = valTecleoNC(l, t); return { l, txt: l.txt || '', px: l.px != null ? l.px * su : px0, ...K }; });
  /* el tachado de cada línea: cuántas equis lleva */
  const TA = {}; for (const q of (o.tachado || [])) { if (typeof q === 'number') TA[q] = { todo: true }; else if (Array.isArray(q)) TA[q[0]] = { t0: q[1] }; else if (q && q.i != null) TA[q.i] = q; }
  let tkMax = null; E.forEach((e, i) => { const l = e.l, N = e.txt.length, X = l.tacha != null || l.tachaTs ? { t0: l.tacha, ts: l.tachaTs } : TA[i]; e.nx = 0; if (!X || !N) { if (e.tk != null && (tkMax == null || e.tk > tkMax)) tkMax = e.tk; return; }
    if (X.todo) e.nx = e.n >= N ? N : 0; else { const K = valTecleoNC({ txt: 'x'.repeat(N), t0: X.t0 ?? e.fin + .3, cps: X.cps ?? 22, ts: X.ts }, t); e.nx = K.n; if (K.tk != null && (e.tk == null || K.tk > e.tk)) e.tk = K.tk; if (K.n > 0) e.fin = Math.max(e.fin, K.fin); }
    if (e.tk != null && (tkMax == null || e.tk > tkMax)) tkMax = e.tk; });
  /* dónde va cada línea */
  const top0 = (o.y ?? 0) * H, cx0 = W / 2 + (o.x ?? 0) * W; let yy;
  if (tit) { let Hb = 0; E.forEach((e, i) => { Hb += e.px * (i ? (e.l.gap ?? 1.55) : .0); }); yy = (176 * su + H) / 2 - Hb / 2 + (o.arriba ?? 0) * k; } else yy = (o.arriba ?? 300) * su;
  E.forEach((e, i) => { if (i) yy += e.px * (e.l.gap ?? (tit ? 1.55 : 1.9)); e.y = e.l.y != null ? e.l.y * k : yy; const w = e.txt.length * adv1 * e.px; e.x = (e.l.centro ?? tit) ? cx0 - w / 2 : cx0 - PW / 2 + mg + (e.l.sangria ?? 0) * adv1 * e.px; });
  /* el carro: se corre un poco con cada tecla de la línea que se está escribiendo y vuelve al acabarla; y el golpe de la última tecla */
  let act = null; for (const e of E) if (e.txt && t >= e.ini && (e.n > 0 || e.nx > 0)) act = e; const ca = o.carro ?? .1, shift = act ? -act.n * adv1 * act.px * ca * (1 - sm((t - act.fin - .12) / .3)) : 0, ag = tkMax == null ? 9 : t - tkMax, golpe = ag >= 0 && ag < .1 ? 2.6 * su * (1 - ag / .1) ** 2 : 0;
  ctx.globalAlpha = A; if (o.fondo !== false) { const bg = ctx.createLinearGradient(0, 0, 0, H); bg.addColorStop(0, 'rgb(30,28,32)'); bg.addColorStop(1, 'rgb(14,13,17)'); ctx.fillStyle = bg; ctx.fillRect(0, 0, W, H); }
  ctx.translate(shift, top0 + golpe); const x0 = cx0 - PW / 2;
  /* el rodillo (se ve a los lados de la hoja), con sus perillas */
  { const g = ctx.createLinearGradient(0, 30 * su, 0, 136 * su); g.addColorStop(0, 'rgb(20,20,24)'); g.addColorStop(.3, 'rgb(74,74,84)'); g.addColorStop(.55, 'rgb(48,48,56)'); g.addColorStop(1, 'rgb(14,14,18)'); ctx.fillStyle = g; ctx.fillRect(x0 - 190 * su, 30 * su, PW + 380 * su, 106 * su);
    for (const sx of [-1, 1]) { const kx = sx < 0 ? x0 - 250 * su : x0 + PW + 190 * su; ctx.fillStyle = 'rgb(12,12,15)'; ctx.beginPath(); ctx.roundRect(kx, 8 * su, 60 * su, 150 * su, 10 * su); ctx.fill(); ctx.fillStyle = 'rgba(255,255,255,.08)'; for (let i = 0; i < 8; i++) ctx.fillRect(kx + 4 * su, (18 + i * 17) * su, 52 * su, 5 * su); } }
  /* la hoja: su sombra, el papel con su grano, y cómo se curva al salir del rodillo */
  ctx.fillStyle = 'rgba(0,0,0,.4)'; ctx.fillRect(x0 - 5 * su, 20 * su, PW + 18 * su, H);
  ctx.fillStyle = 'rgb(247,244,235)'; ctx.fillRect(x0, -30 * su - Math.max(0, top0), PW, H + 60 * su + Math.abs(top0));
  { const pt = VALX_NC.papelPat || (VALX_NC.papelPat = ctx.createPattern(valPapelNC(), 'repeat')); if (pt) { ctx.save(); ctx.beginPath(); ctx.rect(x0, -30 * su, PW, H + 60 * su); ctx.clip(); ctx.scale(Math.max(1, su * 1.6), Math.max(1, su * 1.6)); ctx.fillStyle = pt; ctx.fillRect(-W, -H, W * 3, H * 3); ctx.restore(); }
    const ge = ctx.createLinearGradient(x0, 0, x0 + PW, 0); ge.addColorStop(0, 'rgba(110,100,90,.2)'); ge.addColorStop(.03, 'rgba(110,100,90,0)'); ge.addColorStop(.97, 'rgba(110,100,90,0)'); ge.addColorStop(1, 'rgba(110,100,90,.24)'); ctx.fillStyle = ge; ctx.fillRect(x0, -30 * su, PW, H + 60 * su);
    const gc = ctx.createLinearGradient(0, 0, 0, 190 * su); gc.addColorStop(0, 'rgba(34,30,40,.5)'); gc.addColorStop(.3, 'rgba(34,30,40,.14)'); gc.addColorStop(.5, 'rgba(255,255,255,.3)'); gc.addColorStop(.74, 'rgba(60,56,66,.16)'); gc.addColorStop(1, 'rgba(60,56,66,0)'); ctx.fillStyle = gc; ctx.fillRect(x0, 0, PW, 190 * su); }
  /* la guía del papel: la varilla cromada con su escala y los dos rodillitos de goma */
  { const y = 150 * su, g = ctx.createLinearGradient(0, y, 0, y + 13 * su); g.addColorStop(0, 'rgb(226,230,238)'); g.addColorStop(.5, 'rgb(150,154,166)'); g.addColorStop(1, 'rgb(92,96,108)'); ctx.fillStyle = 'rgba(30,26,34,.22)'; ctx.fillRect(x0, y + 13 * su, PW, 7 * su); ctx.fillStyle = g; ctx.fillRect(x0 - 150 * su, y, PW + 300 * su, 13 * su);
    ctx.fillStyle = 'rgba(30,30,40,.7)'; for (let i = 0; i <= 58; i++) ctx.fillRect(x0 + (10 + i * 20) * su, y + (i % 5 ? 7 : 3) * su, 1.4 * su, (i % 5 ? 6 : 10) * su);
    for (const q of [.24, .76]) { const rx = x0 + PW * q; ctx.fillStyle = 'rgb(20,20,24)'; ctx.beginPath(); ctx.roundRect(rx - 27 * su, y - 9 * su, 54 * su, 31 * su, 7 * su); ctx.fill(); ctx.fillStyle = 'rgba(255,255,255,.14)'; ctx.fillRect(rx - 23 * su, y - 5 * su, 46 * su, 5 * su); } }
  /* el texto */
  ctx.textAlign = 'left'; ctx.textBaseline = 'middle'; const R = { x: x0 + shift, w: PW, px: px0, lineas: [] };
  E.forEach((e, i) => { R.lineas.push({ x: e.x + shift, y: e.y + top0, px: e.px, n: e.n }); if (!e.txt || (e.n <= 0 && e.nx <= 0)) return; const px = e.px, adv = adv1 * px, rojo = e.l.rojo; ctx.font = `700 ${px}px "Space Mono", monospace`;
    for (let j = 0; j < e.n; j++) { const ch = e.txt[j]; if (ch === ' ') continue; const code = ch.charCodeAt(0), h1 = hsh(i * 57 + j * 13 + 1, code), h2 = hsh(i * 31 + j * 7 + 5, 2), fresca = e.tk != null && j === e.n - 1 && e.nx === 0 && t - e.tk < .07, carg = h2 > .84 || fresca, floja = h2 < .1;
      const x = e.x + j * adv + (hsh(code, 5) - .5) * .035 * px, y = e.y + (hsh(code, 3) - .5) * .07 * px + (h1 - .5) * .02 * px, al = floja ? (tit ? .74 : .6) : carg ? 1 : .82 + .16 * h1;
      ctx.fillStyle = rojo ? `rgba(168,30,40,${al})` : `rgba(28,26,36,${al})`; ctx.fillText(ch, x, y); if (carg) ctx.fillText(ch, x + .028 * px, y + .012 * px); }
    if (e.nx > 0) { const eq = e.l.equis ?? (tit ? 'X' : 'x'); for (let j = 0; j < e.nx; j++) { const h1 = hsh(i * 41 + j * 17 + 3, 9), x = e.x + j * adv + (h1 - .5) * .05 * px, y = e.y + (hsh(j * 3 + i, 4) - .5) * .06 * px; ctx.fillStyle = `rgba(24,22,32,${.86 + .14 * h1})`; ctx.fillText(eq, x, y); ctx.fillText(eq, x + .03 * px, y); } } });
  if (o.pie) { ctx.fillStyle = `rgba(52,48,64,${.9 * clamp(o.pieA ?? 1)})`; ctx.textAlign = 'center'; ctx.font = `700 ${31 * k}px "Josefin Sans", sans-serif`; try { ctx.letterSpacing = `${5 * k}px`; } catch (e) { /* (sin espaciado) */ } ctx.fillText(o.pie, cx0, H - 64 * k - top0); try { ctx.letterSpacing = '0px'; } catch (e) { /* */ } }
  ctx.restore(); T0(); return R; }

/* ===================================================================== LA TERRAZA ===================================================================== */
/* el orden en la tarima (ver la cabecera): por delante de la tarima, ordenado por z */
const zsTerrazaNC = z => BRU.TER.z0 - 1 - (BRU.TER.z1 - z) * .002;
/* (lo que va por detrás de los sentados: las sillas. Entre la tarima, que se pinta en z0, y el `z0 − 1` del contrato) */
const valZaNC = z => BRU.TER.z0 - .5 + (z - BRU.TER.z0) * .001;
/* una silla de forja de la terraza, con sus cojines (desSillaMN, de «El mañana nunca muere») */
function valSillaNC(x, z, lado, coj) { if (typeof desSillaMN === 'function') { desSillaMN(x, z, lado, coj); return; } const y = BRU.TER.y; box3({ x0: x - 18, x1: x + 18, y0: y - 46, y1: y - 41, z0: z - 14, z1: z + 18 }, { front: [58, 60, 66], top: [86, 88, 96], left: [44, 46, 52], right: [44, 46, 52] }); bruVara([x + lado * 17, y - 44, z], [x + lado * 17, y - 100, z], 1.6, [58, 60, 66]); }
/* el cielo de la terraza, encima del de drawBruma: a esta hora todavía pinta el sol poniéndose (un disco fantasma justo detrás de la mesa): se
   repinta ese trozo de cielo, y se ponen unas estrellas, la luna y su reguero sobre el mar (la suya apenas se ve) */
function valLunaNC(t, a, hour) { const hz = PJ(0, 0, 1e6)[1], sh = PJ(0, 0, BRU.SEA)[1], mx = PJ(1600, 0, 40000)[0] - 260, my = hz - 157, r = 27, ss = clamp(1 - Math.abs(hour - 19.2) / 1.7);
  if (ss > .02) { const L = bruLuz(hour); ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); const top = toPx([0, hz])[1], sx = toPx(PJ(1600, 0, 40000))[0], rr = 202 * U, sk = ctx.createLinearGradient(0, 0, 0, top); sk.addColorStop(0, cssc(L.top)); sk.addColorStop(1, cssc(L.bot)); ctx.fillStyle = sk; ctx.fillRect(sx - rr, 0, rr * 2, top + 1); ctx.restore(); T0(); }
  if (a <= .02) return;
  for (let i = 0; i < 34; i++) { const x = (hsh(i, 61) - .5) * SW, y = hz - 40 - hsh(i, 62) * 470; if (y < -510) continue; ctx.fillStyle = `rgba(255,252,238,${a * (.25 + .5 * hsh(i, 63)) * (.65 + .35 * Math.sin(t * (1 + hsh(i, 64) * 2) + i)) * clamp((hz - 60 - y) / 200)})`; ctx.fillRect(x, y, 2.2, 2.2); }
  if (mx < -SW / 2 - 200 || mx > SW / 2 + 200) return;
  const gl = ctx.createRadialGradient(mx, my, 0, mx, my, r * 6); gl.addColorStop(0, `rgba(226,232,255,${.34 * a})`); gl.addColorStop(.3, `rgba(200,210,250,${.12 * a})`); gl.addColorStop(1, 'rgba(200,210,250,0)'); ctx.fillStyle = gl; ctx.fillRect(mx - r * 6, my - r * 6, r * 12, r * 12);
  ctx.fillStyle = `rgba(244,246,255,${a})`; ctx.beginPath(); ctx.arc(mx, my, r, 0, TAU); ctx.fill(); ctx.fillStyle = `rgba(206,212,236,${.6 * a})`; for (const [dx, dy, rr] of [[-8, -6, 6], [9, 4, 4.4], [-3, 11, 3.4], [10, -11, 2.6]]) { ctx.beginPath(); ctx.arc(mx + dx, my + dy, rr, 0, TAU); ctx.fill(); }
  for (let i = 0; i < 15; i++) { const u = i / 14, y = lerp(hz + 3, sh - 5, u * u), w = (8 + u * 70) * (.5 + .5 * Math.sin(t * 1.5 + i * 2.1)); ctx.fillStyle = `rgba(226,232,255,${a * (.5 - u * .3)})`; ctx.fillRect(mx - w / 2 + Math.sin(t * .8 + i) * 7 * u, y, w, Math.max(1 / U, 1 + u * 1.6)); } }
/* UNA MESA REDONDA DE LA TERRAZA sobre la tarima: el tablero a 76; con mantel corto (las de las parejas) o hasta el suelo (la del fondo: o.largo).
   o.r, o.mantel (0…1, solo la larga), o.platos, o.vela, o.luz, o.debajo(put_), o.encima(put_), o.i (qué se cena). Todo en el acto */
function valMesaNC(t, x, z, o = {}) { if (z - 70 - CAM.z < 30) return; const yb = BRU.TER.y, yt = yb - VAL_TERRAZA_NC.top, r = o.r ?? 46, largo = !!o.largo, m = largo ? clamp(o.mantel ?? 0) : 0, s = PS(z), vela = clamp(valOpNC(o.vela, 1)), pl = o.platos ?? 2, px = 1 / U;
  const c = PJ(x, yt, z), ta = PJ(x, yt, z - r), tb = PJ(x, yt, z + r), cx = c[0], cy = (ta[1] + tb[1]) / 2, rx = r * s, ry = Math.max(2.4 * s, Math.abs(ta[1] - tb[1]) / 2), desdeAbajo = CAM.y > yt, pit = clamp(ry / rx, .05, 1);
  if (c[0] + rx * 3 < -SW / 2 || c[0] - rx * 3 > SW / 2) return;
  /* el borde de abajo del mantel: una elipse (a ras de tarima la larga; a 22 cm del tablero la corta) cuyo arco de delante es el dobladillo */
  const rh = r + (largo ? 5 : 1.5), yh = largo ? yb - 2.2 : yt + 22, hc = PJ(x, yh, z), ha = PJ(x, yh, z - rh), hb = PJ(x, yh, z + rh), hx = hc[0], hy = (ha[1] + hb[1]) / 2, hrx = rh * s, hry = Math.max(2.4 * s, Math.abs(ha[1] - hb[1]) / 2), Hc = hy - cy, n = 24, u0 = lerp(.8, -.05, m), pw = lerp(1.6, 5, m);
  const sube = u => m > .005 ? m * Hc * .92 * (1 - (1 - clamp((u - u0) / (1 - u0))) ** pw) : 0, HEM = []; for (let i = 0; i <= n; i++) { const u = i / n, an = PI - u * PI; HEM.push([hx + Math.cos(an) * hrx, hy + Math.sin(an) * hry + (largo ? Math.sin(i * 1.9) * .9 * s : 0) - sube(u)]); }
  const tela = () => { ctx.beginPath(); ctx.moveTo(cx - rx, cy); HEM.forEach(p => ctx.lineTo(p[0], p[1])); ctx.lineTo(cx + rx, cy); ctx.closePath(); };
  if (typeof sombraContacto === 'function') sombraContacto(x - r - 6, x + r + 6, z - 22, z + 22, { y: yb, r: 24, a: .4, round: true, n: 2 });
  /* lo de debajo: el pie y, en la larga, el hueco en sombra (el suelo y el revés del mantel) y lo que la escena meta ahí */
  if (largo) { const f = PJ(x, yb, z), fa = PJ(x, yb, z - rh), fb = PJ(x, yb, z + rh), fy = (fa[1] + fb[1]) / 2, fry = Math.max(2.4 * s, Math.abs(fa[1] - fb[1]) / 2);
    ctx.beginPath(); ctx.moveTo(cx - rx, cy); for (let i = 0; i <= n; i++) { const an = PI - i / n * PI; ctx.lineTo(f[0] + Math.cos(an) * hrx, fy + Math.sin(an) * fry); } ctx.lineTo(cx + rx, cy); ctx.closePath();
    /* (el revés del mantel del otro lado, el suelo en sombra y la sombra del tablero, más cerrada arriba) */
    const gi = ctx.createLinearGradient(0, cy, 0, fy + fry); gi.addColorStop(0, 'rgb(26,24,40)'); gi.addColorStop(.45, 'rgb(62,58,82)'); gi.addColorStop(1, 'rgb(88,82,106)'); ctx.fillStyle = gi; ctx.fill();
    if (m > .02) { ctx.fillStyle = 'rgb(98,76,60)'; ctx.beginPath(); ctx.ellipse(f[0], fy, hrx * .97, fry * .97, 0, 0, TAU); ctx.fill(); ctx.fillStyle = 'rgba(30,26,40,.3)'; ctx.beginPath(); ctx.ellipse(f[0], fy - fry * .2, hrx * .97, fry * .75, 0, 0, TAU); ctx.fill(); bruVara([x, yt + 4, z + 14], [x, yb, z + 14], 3, [34, 32, 42]); }
    if (o.debajo) { ctx.save(); o.debajo(valPut1NC); ctx.restore(); T0(); } }
  else { bruVara([x, yt + 6, z], [x, yb, z], 3, [46, 44, 48]); const b = PJ(x, yb, z); ctx.fillStyle = 'rgb(46,44,48)'; ctx.beginPath(); ctx.ellipse(b[0], b[1], 20 * s, Math.max(1.5 * s, 20 * s * pit * .6), 0, 0, TAU); ctx.fill(); }
  /* el mantel: la caída con sus pliegues y su sombra, y el dobladillo */
  tela(); ctx.fillStyle = 'rgb(238,234,226)'; ctx.fill(); { const g = ctx.createLinearGradient(cx - rx, 0, cx + rx, 0); g.addColorStop(0, 'rgba(104,98,128,.36)'); g.addColorStop(.34, 'rgba(255,255,255,.14)'); g.addColorStop(1, 'rgba(92,86,118,.42)'); ctx.fillStyle = g; ctx.fill();
    if (largo) { const g2 = ctx.createLinearGradient(0, cy, 0, hy + hry); g2.addColorStop(0, 'rgba(70,66,100,0)'); g2.addColorStop(.35, 'rgba(70,66,100,.04)'); g2.addColorStop(1, 'rgba(70,66,100,.3)'); ctx.fillStyle = g2; ctx.fill(); } }
  ctx.lineWidth = Math.max(px * .7, .9 * s); for (let i = 2; i < n - 1; i += largo ? 2 : 3) { const u = i / n, an = PI - u * PI, tx = cx + Math.cos(an) * rx * .985, ty = cy + Math.sin(an) * ry, h = HEM[i], q = (i * 7) % 3; ctx.strokeStyle = `rgba(118,110,140,${.2 + .1 * q})`; ctx.beginPath(); ctx.moveTo(tx, ty); ctx.quadraticCurveTo(lerp(tx, h[0], .5) + (q - 1) * 1.6 * s, lerp(ty, h[1], .5), h[0], h[1]); ctx.stroke();
    if (largo) { ctx.strokeStyle = 'rgba(255,255,255,.3)'; ctx.beginPath(); ctx.moveTo(tx + 1.6 * s, ty); ctx.quadraticCurveTo(lerp(tx, h[0], .5) + (q - 1) * 1.6 * s + 1.6 * s, lerp(ty, h[1], .5), h[0] + 1.6 * s, h[1]); ctx.stroke(); } }
  ctx.strokeStyle = 'rgba(84,78,108,.55)'; ctx.lineWidth = Math.max(px * .7, 1 * s); ctx.beginPath(); HEM.forEach((p, i) => i ? ctx.lineTo(p[0], p[1]) : ctx.moveTo(p[0], p[1])); ctx.stroke();
  /* recogido: el pico del mantel, en un puño de tela, arriba a la derecha */
  if (m > .03) { const e = HEM[n], bx = e[0] + 2 * s, by = e[1]; ctx.fillStyle = 'rgb(232,228,222)'; ctx.beginPath(); ctx.moveTo(bx - 9 * s * m, by - 3 * s); ctx.quadraticCurveTo(bx + 5 * s, by - 8 * s * m, bx + 7 * s * m, by + 2 * s); ctx.quadraticCurveTo(bx + 6 * s * m, by + 20 * s * m, bx - 1 * s, by + 24 * s * m); ctx.quadraticCurveTo(bx - 6 * s * m, by + 12 * s * m, bx - 9 * s * m, by - 3 * s); ctx.closePath(); ctx.fill();
    ctx.strokeStyle = 'rgba(100,94,126,.6)'; ctx.lineWidth = Math.max(px * .7, .9 * s); ctx.stroke(); ctx.beginPath(); ctx.moveTo(bx - 2 * s, by); ctx.lineTo(bx - 1 * s, by + 19 * s * m); ctx.moveTo(bx + 3 * s * m, by + 1 * s); ctx.lineTo(bx + 2 * s * m, by + 15 * s * m); ctx.stroke(); }
  if (o.encima) { ctx.save(); o.encima(valPut1NC); ctx.restore(); T0(); }
  /* el tablero, vestido (desde debajo no se ve: queda el canto) */
  ctx.fillStyle = desdeAbajo ? 'rgb(214,210,206)' : 'rgb(250,247,238)'; ctx.beginPath(); ctx.ellipse(cx, cy, rx, ry, 0, 0, TAU); ctx.fill(); ctx.strokeStyle = 'rgba(150,142,138,.55)'; ctx.lineWidth = Math.max(px * .6, .8 * s); ctx.beginPath(); ctx.ellipse(cx, cy, rx, ry, 0, 0, PI); ctx.stroke();
  const fk = typeof parpadeo === 'function' ? parpadeo(t, x * .013 + z * .007, 'vela') : 1, P = (dx, dz, dy = 0) => PJ(x + dx, yt - dy, z + dz);
  if (!desdeAbajo && vela > .02) { const g = ctx.createRadialGradient(cx, cy, 0, cx, cy, rx * .9); g.addColorStop(0, `rgba(255,214,140,${.3 * fk * vela})`); g.addColorStop(1, 'rgba(255,214,140,0)'); ctx.fillStyle = g; ctx.beginPath(); ctx.ellipse(cx, cy, rx, ry, 0, 0, TAU); ctx.fill(); }
  /* los platos (el tercero, delante, cuando lo ponen) */
  const plato = (dx, dz, a, com) => { if (a <= .02) return; const q = P(dx, dz, 1), w = 12.5 * s, hh = Math.max(1.2 * s, w * pit); ctx.globalAlpha = a; ctx.fillStyle = 'rgba(110,100,110,.28)'; ctx.beginPath(); ctx.ellipse(q[0] + 1.4 * s, q[1] + 1.2 * s, w, hh, 0, 0, TAU); ctx.fill(); ctx.fillStyle = 'rgb(255,255,252)'; ctx.beginPath(); ctx.ellipse(q[0], q[1], w, hh, 0, 0, TAU); ctx.fill();
    ctx.strokeStyle = 'rgba(170,164,160,.6)'; ctx.lineWidth = Math.max(px * .5, .5 * s); ctx.beginPath(); ctx.ellipse(q[0], q[1], w * .68, hh * .68, 0, 0, TAU); ctx.stroke(); if (com) { ctx.fillStyle = cssc(com); ctx.beginPath(); ctx.ellipse(q[0], q[1] - .8 * s, w * .46, Math.max(s, hh * .5), 0, 0, TAU); ctx.fill(); } ctx.globalAlpha = 1; };
  const com = [[220, 170, 80], [196, 96, 60], [150, 170, 90]][(o.i ?? 0) % 3]; plato(-25, 2, 1, com); plato(25, 2, 1, com); plato(2, -27, clamp(pl - 2), null);
  /* las copas y la vela en su vaso */
  for (const dx of [-13, 15]) { const q = P(dx, 16, 0), w = 4 * s; ctx.strokeStyle = 'rgba(226,240,246,.85)'; ctx.lineWidth = Math.max(px, 1.1 * s); ctx.beginPath(); ctx.moveTo(q[0], q[1]); ctx.lineTo(q[0], q[1] - 8 * s); ctx.stroke(); ctx.beginPath(); ctx.ellipse(q[0], q[1], 3 * s, Math.max(.6 * s, 3 * s * pit), 0, 0, TAU); ctx.stroke();
    ctx.fillStyle = 'rgba(214,232,240,.3)'; ctx.beginPath(); ctx.moveTo(q[0] - w, q[1] - 17 * s); ctx.lineTo(q[0] + w, q[1] - 17 * s); ctx.quadraticCurveTo(q[0] + w, q[1] - 8.5 * s, q[0], q[1] - 8 * s); ctx.quadraticCurveTo(q[0] - w, q[1] - 8.5 * s, q[0] - w, q[1] - 17 * s); ctx.closePath(); ctx.fill(); ctx.stroke();
    ctx.fillStyle = 'rgba(150,30,50,.75)'; ctx.beginPath(); ctx.moveTo(q[0] - w * .9, q[1] - 12.5 * s); ctx.lineTo(q[0] + w * .9, q[1] - 12.5 * s); ctx.quadraticCurveTo(q[0] + w * .8, q[1] - 8.6 * s, q[0], q[1] - 8.3 * s); ctx.quadraticCurveTo(q[0] - w * .8, q[1] - 8.6 * s, q[0] - w * .9, q[1] - 12.5 * s); ctx.closePath(); ctx.fill(); ctx.fillStyle = 'rgba(255,255,255,.6)'; ctx.fillRect(q[0] - w * .62, q[1] - 16 * s, 1 * s, 5 * s); }
  { const v = P(0, 6, 0); ctx.fillStyle = 'rgba(220,236,240,.34)'; ctx.fillRect(v[0] - 4.4 * s, v[1] - 11 * s, 8.8 * s, 11 * s); ctx.strokeStyle = 'rgba(226,240,246,.7)'; ctx.lineWidth = Math.max(px * .6, .6 * s); ctx.strokeRect(v[0] - 4.4 * s, v[1] - 11 * s, 8.8 * s, 11 * s); ctx.fillStyle = 'rgb(250,246,236)'; ctx.fillRect(v[0] - 1.9 * s, v[1] - 8.5 * s, 3.8 * s, 8.5 * s);
    if (vela > .02) { const fy = v[1] - 11.4 * s, fx = v[0] + Math.sin(t * 5 + x) * .5 * s; ctx.fillStyle = `rgba(255,196,96,${.75 + .25 * fk})`; ctx.beginPath(); ctx.ellipse(fx, fy, 1.9 * s * vela, (3.2 + fk * 1.3) * s * vela, 0, 0, TAU); ctx.fill(); ctx.fillStyle = 'rgba(255,246,214,.95)'; ctx.beginPath(); ctx.ellipse(fx, fy + .8 * s, .9 * s * vela, 1.7 * s * vela, 0, 0, TAU); ctx.fill();
      /* la luz: la llama y, en la del fondo, el charco cálido que alumbra a los dos (el alfa baja en los planos cortos: una luz aditiva crece con el zoom) */
      const kz = Math.min(1, 2.2 / s), luz = clamp(valOpNC(o.luz, largo ? 1 : 0)); LGT(fx, fy, 60 * s, '255,200,130', (.34 + .1 * fk) * vela);
      if (luz > .02) { const ly = P(0, 0, 16)[1]; LGT(cx, ly, 190 * s, '255,188,120', (.3 + .03 * fk) * vela * luz * (.55 + .45 * kz)); LGT(cx, ly, 96 * s, '255,206,150', .2 * vela * luz * kz); } } } }
/* los sitios de la mesa del fondo puesta en (x, z): alturas y dónde se pone cada uno */
function valFondoSitiosNC(x, z) { const Y = -BRU.TER.y, C = VAL_TERRAZA_NC, T = typeof NCV !== 'undefined' ? NCV.TERRAZA : null, aqui = T && T.fondo[0] === x && T.fondo[1] === z, rx = aqui ? T.ramiro : [x - 60, z], ro = aqui ? T.rosa : [x + 62, z], co = aqui ? T.copia : [x, z - 5];
  return { top: Y + C.top, ramiro: [rx[0], Y + C.asiento + 3 * C.cojin, rx[1]], rosa: [ro[0], Y + C.asiento, ro[1]], copia: [co[0], Y, co[1]], agarre: [x + C.r + 4, Y + C.top - 8, z - C.r * .3], zs: zsTerrazaNC(z) + .0005 }; }
/* LA MESA DEL FONDO (ver la cabecera) */
function mesaFondoNC(x, z, o = {}) { const S = valFondoSitiosNC(x, z), t = o.t ?? T_TP;
  if (o.parte !== 'mesa') { valSillaNC(S.ramiro[0], S.ramiro[2], -1, 3); valSillaNC(S.rosa[0], S.rosa[2], 1, 0); }
  if (o.parte !== 'sillas') valMesaNC(t, x, z, { r: VAL_TERRAZA_NC.r, largo: true, mantel: o.mantel, platos: o.platos ?? 2, vela: o.vela, luz: o.luz, debajo: o.debajo, encima: o.encima, i: 1 });
  return S; }
/* la Copia debajo de la mesa cuando la escena no dice cómo: copiaBajoNC y apuntaNC (del agente A) o, si no existen, un dibujo de reserva */
function valCopiaBajoNC(put_, t, S, m, c) { const [x, y, z] = S.copia, barra = c.barra ?? 0, habla = c.habla ?? barra;
  if (typeof copiaBajoNC === 'function') copiaBajoNC(put_, t, x, z, { barra, mantel: m, zs: S.zs, y });
  else if (typeof copiaCV === 'function') copiaCV(put_, t, x, z, { y, zs: S.zs, flip: false, shadow: false });
  put_(S.zs, () => { if (typeof apuntaNC === 'function') apuntaNC(t, x, y, z, { habla, esquina: c.esquina ?? 0, a: c.a ?? 1 });
    else { const a = PJ(x - 34, -y - .6, z - 44), b = PJ(x + 34, -y - .6, z - 44), s = PS(z); ctx.strokeStyle = `rgba(110,255,170,${.35 + .5 * habla})`; ctx.lineWidth = Math.max(1 / U, 1.6 * s); ctx.beginPath(); ctx.moveTo(a[0], a[1]); ctx.lineTo(b[0], b[1]); ctx.stroke(); LGT((a[0] + b[0]) / 2, a[1], 60 * s, '110,255,170', .12 + .2 * habla); } }); }
/* LA TERRAZA DE BRASA Y BRUMA, DE NOCHE (ver la cabecera) */
function terrazaNC(t, o = {}) { const T = NCV.TERRAZA, C = VAL_TERRAZA_NC, [fx, fz] = T.fondo, S = valFondoSitiosNC(fx, fz), m = clamp(o.mantel ?? 0), Y = -BRU.TER.y, m0 = BRU.MESAS; S.asientos = {};
  for (const [a, b, ca, cb] of C.parejas) { const pa = T.parejas[a], pb = T.parejas[b]; if (pa) S.asientos[a] = [pa[0], Y + C.asiento + ca * C.cojin, pa[1]]; if (pb) S.asientos[b] = [pb[0], Y + C.asiento + cb * C.cojin, pb[1]]; }
  BRU.MESAS = [];
  try { drawBruma(t, { hour: o.hour ?? C.hour, mist: o.mist ?? 0, fx: o.fx, items: put_ => {
    put_(39000, () => valLunaNC(t, clamp(valOpNC(o.luna, 1)), o.hour ?? C.hour));
    /* las mesas de las parejas: las sillas, por detrás de quien se siente; la mesa, por delante */
    if (o.parejas !== false) C.parejas.forEach(([a, b, ca, cb], i) => { const pa = T.parejas[a], pb = T.parejas[b]; if (!pa || !pb) return; const x = (pa[0] + pb[0]) / 2, z = (pa[1] + pb[1]) / 2;
      put_(valZaNC(z), () => { valSillaNC(pa[0], pa[1], -1, ca); valSillaNC(pb[0], pb[1], 1, cb); }); put_(zsTerrazaNC(z), () => valMesaNC(t, x, z, { platos: 2, vela: o.vela, i })); });
    /* la mesa del fondo */
    put_(valZaNC(fz), () => mesaFondoNC(fx, fz, { t, parte: 'sillas' }));
    const deb = o.debajo || (o.copia ? p1 => valCopiaBajoNC(p1, t, S, m, typeof o.copia === 'object' ? o.copia : {}) : null);
    put_(zsTerrazaNC(fz), () => mesaFondoNC(fx, fz, { t, parte: 'mesa', mantel: m, platos: o.platos, vela: o.vela, luz: o.luz, debajo: deb, encima: o.encima }));
    /* el altavoz, en el poste de la esquina */
    if (T.altavoz && valOpNC(o.altavoz, 1) > 0) put_(zsTerrazaNC(T.altavoz[1]) - .0002, () => altavozNC(T.altavoz[0] - 3, Y + 250, T.altavoz[1] - 4, -1, clamp(valOpNC(o.suena, 0))));
    if (o.items) o.items(put_, t); } }); } finally { BRU.MESAS = m0; }
  return S; }

/* ===================================================================== LA CABINA DE LOLA ===================================================================== */
/* el saco del buzón: de lona, con su corazón y su letrero a plantilla; lleno (1), rebosa sobres; vacío (0), se queda arrugado. La base en (x, y, z) */
function valSacoNC(x, y, z, o = {}) { const f = clamp(valOpNC(o.lleno, 1));
  valEnNC(x, y, z, o, (g, u) => { const w = 24, h = 15 + 24 * f, lw = Math.max(.3, .8 / u); g.fillStyle = 'rgba(30,24,34,.3)'; g.beginPath(); g.ellipse(2, 0, w + 5, 3.4, 0, 0, TAU); g.fill();
    /* los sobres que asoman */ const n = Math.round(f * 7); for (let i = 0; i < n; i++) { g.save(); g.translate((i - (n - 1) / 2) * 3.8, -h + 1.5); g.rotate((hsh(i, 82) - .5) * 1.1); valSobreNC(g, u, 0, 0, 10, 7, i % 3 === 1); g.restore(); }
    g.beginPath(); g.moveTo(-w, 0); g.bezierCurveTo(-w - 5, -h * .5, -w * .8, -h * .92, -w * .44, -h); g.lineTo(w * .44, -h); g.bezierCurveTo(w * .8, -h * .92, w + 5, -h * .5, w, 0); g.quadraticCurveTo(0, 2.4, -w, 0); g.closePath();
    const gr = g.createLinearGradient(-w, 0, w, 0); gr.addColorStop(0, 'rgb(166,140,100)'); gr.addColorStop(.36, 'rgb(212,188,146)'); gr.addColorStop(1, 'rgb(150,124,90)'); g.fillStyle = gr; g.fill(); g.strokeStyle = 'rgba(96,74,50,.8)'; g.lineWidth = lw; g.stroke();
    g.strokeStyle = 'rgba(110,88,60,.4)'; for (let i = 0; i < 5; i++) { const xx = -w * .7 + i * w * .35; g.beginPath(); g.moveTo(xx * .5, -h + 1); g.quadraticCurveTo(xx * 1.2, -h * .5, xx, -1); g.stroke(); }
    /* la boca, con su cordón */ g.fillStyle = 'rgb(232,212,172)'; g.beginPath(); g.ellipse(0, -h, w * .44, 2.2, 0, 0, PI); g.fill(); g.strokeStyle = 'rgb(176,40,52)'; g.lineWidth = Math.max(lw, .7); g.beginPath(); g.moveTo(w * .4, -h + 1.6); g.quadraticCurveTo(w * .8, -h + 4, w * .62, -h + 9); g.stroke();
    if (f > .25) { valCorazonNC(g, 0, -h * .52, 10); g.fillStyle = 'rgba(190,40,54,.88)'; g.fill(); g.fillStyle = 'rgba(110,34,40,.85)'; g.font = '5.4px "Bebas Neue", sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('BUZÓN', 0, -h * .52 + 9.6); } }); }
/* la carta que Lola tiene en la mano: 'tarjeta' (la de Fermín), 'dibujo' (el de Teo: una taza con un corazón), 'hoja' (la de Ramiro, a máquina) */
function valCartaManoNC(tipo, x, y, z, o = {}) { if (tipo === 'tarjeta') { tarjetaLinaNC(x, y, z, o); return; }
  valEnNC(x, y, z, o, (g, u) => { g.fillStyle = 'rgba(40,30,36,.25)'; g.fillRect(-6.4, -17.4, 14, 18); g.fillStyle = 'rgb(250,248,240)'; g.fillRect(-7, -18, 14, 18); g.strokeStyle = 'rgba(150,146,140,.8)'; g.lineWidth = Math.max(.2, .7 / u); g.strokeRect(-7, -18, 14, 18);
    if (tipo === 'dibujo') { g.strokeStyle = 'rgb(112,64,38)'; g.lineWidth = Math.max(.3, .7); g.beginPath(); g.moveTo(-3.4, -7.6); g.lineTo(3.4, -7.6); g.lineTo(2.4, -2.6); g.lineTo(-2.4, -2.6); g.closePath(); g.stroke(); g.beginPath(); g.arc(4.2, -5.4, 1.4, -1.2, 1.4); g.stroke(); valCorazonNC(g, 0, -12, 5.4); g.fillStyle = 'rgb(214,48,66)'; g.fill(); }
    else { g.fillStyle = 'rgba(30,28,40,.72)'; [[0, 9], [1, 4], [2, 4.6], [3, 5.4], [5, 7]].forEach(([i, L]) => g.fillRect(-5.2, -15.4 + i * 2.1, L, .62)); } }); }
/* LA CABINA DE LOLA, CON EL SACO DEL BUZÓN (ver la cabecera) */
function cabinaNC(t, o = {}) { const S = CB.SEAT, D = CB.DESK, top = -D.top, f = { phones: true, happy: true, talk: hablaTP('lola', t), ...(o.f || {}) }, saco = clamp(valOpNC(o.saco, 1));
  cabinaPlazaMO(t, { onAir: o.onAir ?? true, listeners: Math.round(o.oyentes ?? 1204), desk: { music: false, spin: false, lines: () => false, noDeck: false, ...(o.desk || {}) }, fx: o.fx, items: put_ => {
    if (o.lola !== false) { put_(S.z + 2, () => stool(S.x, S.z + 4, 46)); vecTP(put_, t, 'lola', f, S.x, S.z, { y: S.y, shadow: false, after: () => { if (o.carta) valCartaManoNC(o.carta, S.x - 38, S.y + 30, S.z - 3, { k: 1.5, rot: -.14 }); } }); }
    /* sobre la mesa: el saco, a la izquierda de Lola, y las cartas ya leídas, a su derecha */
    put_(D.z0 - 2, () => { valSacoNC(S.x - 132, top, D.z0 + 30, { lleno: saco, k: 1.15 }); const n = Math.round((1 - saco) * 6); for (let i = 0; i < n; i++) sobreNC(S.x + 96 + (i % 3) * 13, top + .3 + Math.floor(i / 3) * .6, D.z0 + 16 + (i % 2) * 14, { rot: (hsh(i, 86) - .5) * 1.6, corazon: i % 2 === 0, k: .9, tumbado: true }); });
    if (o.items) o.items(put_, t); } }); }

/* ===================================================================== LA PLANTA 100 Y EL CLAVEL ===================================================================== */
/* los claveles de la película anterior, con la flor algo quemada (para mezclarlos según se pone mustio): una vez */
function valClavelesNC() { if (VALX_NC.clavel) return VALX_NC.clavel; const R = {}; if (typeof carClavelPxCV !== 'function') return VALX_NC.clavel = R;
  const quema = (src, yFlor) => { const c = mk(src.width, src.height), g = c.getContext('2d'); g.drawImage(src, 0, 0); g.globalCompositeOperation = 'source-atop'; g.fillStyle = 'rgba(96,44,36,.42)'; g.fillRect(0, 0, c.width, yFlor); g.fillStyle = 'rgba(120,110,50,.3)'; g.fillRect(0, yFlor, c.width, c.height - yFlor); return c; };
  R.px = carClavelPxCV(); R.pxM = quema(R.px, 6); if (typeof carClavelFinoCV === 'function') { R.fino = carClavelFinoCV(); R.finoM = quema(R.fino, 214); } return VALX_NC.clavel = R; }
/* EL CLAVEL, MUSTIO: el de clavelCV (12 × 19,5 cm × o.k; el cabo del tallo en (x, altura y, z)) con el tallo derecho y la cabeza vencida: se dobla
   por el cuello. o.mustio (0…1: cuánto; con 1 cuelga), o.endereza (0…1: lo deshace), o.lado (1: se vence hacia la derecha; −1), o.rot (la
   inclinación de todo el clavel), o.fino (el dibujo fino, para un plano corto), o.k, o.a. Devuelve { flor: [x, altura, z] } (el centro de la flor) */
function clavelMustioNC(x, y, z, o = {}) { const k = o.k ?? 1, mu = clamp(valOpNC(o.mustio, .55)) * (1 - clamp(valOpNC(o.endereza, 0))), lado = o.lado ?? 1, rot = o.rot ?? 0, dobla = mu * 1.95 * lado, C = valClavelesNC(), a = o.a ?? 1;
  /* (el cuello, a 9,1 cm del cabo; la flor, 5,2 cm más allá) */ const jx = Math.sin(rot) * 9.1 * k, jy = Math.cos(rot) * 9.1 * k, R = { flor: [x + jx + Math.sin(rot + dobla) * 5.6 * k, (y || 0) + jy + Math.cos(rot + dobla) * 5.6 * k, z] };
  if (z - CAM.z < 15 || a <= .01 || !C.px) return R; const [fx, fy] = pxFoot(x, y, z);
  ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.translate(Math.round(fx), Math.round(fy)); ctx.rotate(rot);
  const dos = (c0, c1, pinta) => { ctx.globalAlpha = a; pinta(c0); if (mu > .04 && c1) { ctx.globalAlpha = a * Math.min(1, mu * 1.2); pinta(c1); } };
  if (o.fino && C.fino) { const h = 19.5 * k * PS(z) * U, f = h / 640, w = 400 * f, yc = (632 - 334) * f; ctx.imageSmoothingEnabled = true;
    dos(C.fino, C.finoM, c => ctx.drawImage(c, 0, 330, 400, 310, -w / 2, -302 * f, w, 310 * f)); ctx.translate(-2 * f, -yc); ctx.rotate(dobla); dos(C.fino, C.finoM, c => ctx.drawImage(c, 0, 0, 400, 340, -w / 2 + 2 * f, -334 * f, w, 340 * f)); }
  else { const cell = typeof carCelCV === 'function' ? carCelCV(z, k) : Math.max(1, Math.round(1.3 * k * PS(z) * U)); ctx.imageSmoothingEnabled = false;
    dos(C.px, C.pxM, c => ctx.drawImage(c, 0, 8, 9, 7, -Math.round(4.5 * cell), -7 * cell, 9 * cell, 7 * cell)); ctx.translate(0, -7 * cell); ctx.rotate(dobla); dos(C.px, C.pxM, c => ctx.drawImage(c, 0, 0, 9, 8, -Math.round(4.5 * cell), -8 * cell, 9 * cell, 8 * cell)); }
  ctx.restore(); T0(); return R; }
/* EL VASO DE AGUA CON EL CLAVEL MUSTIO (el vaso de vasoClavelCV: 9 × 12 cm, la base en (x, altura y, z)) y el pétalo: o.mustio, o.endereza,
   o.petalo (t0: se suelta de la flor, baja haciendo eses y se queda en la mesa), o.petalos (n: los que ya había caídos), o.fino, o.nivel, o.k, o.t */
function valVasoNC(x, y, z, o = {}) { const R = { flor: [x, (y || 0) + 26, z] }; if (z - CAM.z < 15) return R; const k = o.k ?? 1, nv = clamp(o.nivel ?? .55), hV = 12, rot = o.rot ?? .1, t = o.t ?? T_TP, cristal = g => { g.beginPath(); g.moveTo(-4.5, -hV); g.lineTo(4.5, -hV); g.lineTo(3.7, 0); g.lineTo(-3.7, 0); g.closePath(); };
  valEnNC(x, y, z, o, g => { g.fillStyle = 'rgba(40,30,36,.24)'; g.beginPath(); g.ellipse(.6, .4, 5, 1.2, 0, 0, TAU); g.fill(); cristal(g); g.fillStyle = 'rgba(220,236,246,.3)'; g.fill();
    g.save(); cristal(g); g.clip(); g.fillStyle = 'rgba(150,200,232,.5)'; g.fillRect(-5, -hV * nv, 10, hV * nv); g.restore(); g.fillStyle = 'rgba(214,238,250,.8)'; g.beginPath(); g.ellipse(0, -hV * nv, 4.1, .8, 0, 0, TAU); g.fill();
    /* el tallo, dentro: quebrado por el agua */ g.save(); g.translate(0, -.8); g.rotate(rot); g.fillStyle = 'rgb(96,156,120)'; g.fillRect(-1.3, -hV * nv, .9, hV * nv); g.fillStyle = 'rgb(74,150,76)'; g.fillRect(-.45, -(hV + 2.5), .9, hV + 2.5 - hV * nv); g.restore(); });
  const F = clavelMustioNC(x + Math.sin(rot) * (hV + 1.7) * k, (y || 0) + .8 * k + Math.cos(rot) * (hV + 1.7) * k, z, { rot, k, fino: o.fino, a: o.a, mustio: o.mustio, endereza: o.endereza, lado: o.lado }); R.flor = F.flor;
  valEnNC(x, y, z, o, (g, u) => { const lw = Math.max(.3, .9 / u); cristal(g); g.strokeStyle = 'rgba(150,186,208,.9)'; g.lineWidth = lw; g.stroke(); g.fillStyle = 'rgba(255,255,255,.6)'; g.beginPath(); g.moveTo(-3.5, -hV + 1.4); g.lineTo(-2.7, -hV + 1.4); g.lineTo(-2.3, -1.6); g.lineTo(-2.9, -1.6); g.closePath(); g.fill(); g.fillStyle = 'rgba(255,255,255,.3)'; g.fillRect(2.5, -hV + 2, .6, hV - 4.4);
    g.strokeStyle = 'rgba(236,246,252,.95)'; g.lineWidth = lw * 1.2; g.beginPath(); g.ellipse(0, -hV, 4.5, .9, 0, 0, PI); g.stroke();
    /* los pétalos: los que ya había en la mesa y el que cae */ const pet = (px, py, r2, ap) => { g.save(); g.translate(px, py); g.rotate(r2); g.scale(1, ap); g.fillStyle = 'rgb(206,30,48)'; g.beginPath(); g.moveTo(-1.5, 0); g.quadraticCurveTo(-1.1, -1.5, .6, -1.1); g.quadraticCurveTo(1.9, -.5, 1.5, .5); g.quadraticCurveTo(.2, 1.3, -1.5, 0); g.closePath(); g.fill(); g.fillStyle = 'rgba(246,104,110,.8)'; g.beginPath(); g.ellipse(.2, -.2, .8, .4, .3, 0, TAU); g.fill(); g.restore(); };
    for (let i = 0; i < (o.petalos ?? 0); i++) pet(7.5 + i * 3.4 + hsh(i, 96) * 2, -.3 + (i % 2) * .5, hsh(i, 97) * 3, .42);
    if (o.petalo != null && t >= o.petalo) { const dur = 1.7, q = clamp((t - o.petalo) / dur), fx0 = (F.flor[0] - x) / k, fy0 = -(F.flor[1] - (y || 0)) / k + 1.5, lx = 9.5 + (o.petalos ?? 0) * 3.4; if (q >= 1) pet(lx, -.3, .5, .42); else { const e = q * q * (3 - 2 * q); pet(lerp(fx0, lx, q) + Math.sin(q * 9) * 2.6 * (1 - q), lerp(fy0, -.3, e * .55 + q * q * .45), q * 5, .5 + .5 * Math.abs(Math.cos(q * 8))); } } });
  return R; }
/* LA PLANTA 100, EN DOMINGO (ver la cabecera). Como el prólogo y el epílogo de «Un pato nunca es suficiente»: drawClubCB con el ventanal a la ciudad */
function cienNC(t, o = {}) { const M = CLB.MESA, top = -M.top, gris = clamp(valOpNC(o.gris, 0)), V = typeof FIN_SV !== 'undefined' ? FIN_SV.V : { x: 699, z0: 608, z1: 1000, y0: 12, y1: 300 }, vx = M.x + 62, vz = M.z - 52, ox = M.x - 20, oz = M.z - 44, si = o.silla === false ? null : { giro: -.5, x: 655, z: 876, ...(typeof o.silla === 'object' ? o.silla : {}) };
  let R = { vaso: [vx, top, vz], flor: [vx, top + 26, vz], orden: [ox, top, oz] };
  const vaso = () => { const F = valVasoNC(vx, top, vz, { t, mustio: o.mustio, endereza: o.endereza, petalo: o.petalo, petalos: o.petalos, fino: o.fino, lado: o.lado }); R.flor = F.flor; };
  drawClubCB(t, { lamp: o.lamp ?? 1, barra: .5, silla: 0, sinCuarta: true, items: put_ => {
    put_(CLB.ZB - 1, () => { if (typeof finVentanalSV === 'function') finVentanalSV(t); if (o.luces != null && typeof proLucesCV === 'function') proLucesCV(t, clamp(o.luces)); }); if (typeof firHuecoSV === 'function') put_(CLB.ZB - 2, () => firHuecoSV(0));
    if (si && typeof sillaDireccionMN === 'function') put_(si.z + 4, () => sillaDireccionMN(t, si.x, si.z, { giro: si.giro, dir: 1 }));
    /* sobre la mesa: la orden, sin firmar, y el vaso con el clavel */
    if (o.orden !== false) put_(M.z - M.r - 1, () => { if (typeof ordenTonerTN === 'function') ordenTonerTN(ox, top, oz, 1.6, { rot: .08, brillo: false }); });
    put_(M.z - M.r - 1.2, vaso);
    if (o.items) o.items(put_, t);
  }, fx: () => { /* la luz de la ciudad, que entra por el ventanal */
    if (typeof luzVentana === 'function') luzVentana(t, { pts: [[V.x, -V.y1, V.z0], [V.x, -V.y1, V.z1], [V.x, -V.y0, V.z1], [V.x, -V.y0, V.z0]], dir: [-1, .8, .04], col: [150, 172, 236], a: .1, dust: 30 });
    { const zm = (V.z0 + V.z1) / 2, p = PJ(V.x, -150, zm), s = PS(zm), k = Math.min(1, 1.5 / s); LGT(p[0], p[1], Math.min(640, 300 * s), '150,172,236', .2 * k); }
    if (o.fx) o.fx(t); } });
  /* gris y quieto, como Rejilla; y una sola cosa de color (un relleno en `saturation`: nunca ctx.filter) */
  if (gris > .01) { ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = gris; ctx.globalCompositeOperation = 'saturation'; ctx.fillStyle = 'rgb(128,128,128)'; ctx.fillRect(0, 0, W, H); ctx.restore(); T0(); if (o.vasoColor !== false) vaso(); }
  return R; }

LOAD_MO.push(['Arrugando hojas y afinando la máquina…', () => { valBolasPaintNC(); valPilaNC(); valPapelNC(); valSelloLienzoNC('CONSTA'); valClavelesNC(); }]);
