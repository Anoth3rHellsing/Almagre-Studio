/* =====================================================================
   OPERACIÓN TÓNER · DOS PATOS. UNA COPISTERÍA. (agente F) · sceneDueloTN (TNDUE, 201,6–285,3 s)
   El primer cara a cara de Ramiro con su copia plastificada, y Ramiro pierde. La Copia no pega: DEVUELVE. Cada intercambio se cuenta igual,
   para que se entienda sin sonido: el golpe de Ramiro (perfil) · rebota · un compás quieto · la barra del escáner le imprime ESE golpe (plano
   corto de los dos: él lo ve venir) · la cartulina da el mismo golpe (perfil) · Ramiro, más lejos y más cansado cada vez.
     entra    la Copia en la puerta, a contraluz (tac, tac) · Ramiro se cala el sombrero: «Dos patos. Una copistería.» · «Dos patos.» (espejado)
     guardia  general con los que miran · la barra le imprime la guardia · perfil · Lina y Dúplex
     golpe1   canto de ala: ¡BOING! · el ala le tiembla · escáner · el mismo canto: dos pasos atrás
     golpe2   patada voladora: la cartulina se va atrás sobre su esquina, casi cae, vuelve · escáner · la misma patada: contra el palé de folios ·
              «¡Cuac!» · «Cuec.» (y Ramiro, que pasa corriendo por detrás, hacia el dispensador)
     agua     arranca la garrafa de un salto · se la echa entera: ¡CHOF!: resbala todo · salta de espaldas, dentro del charco, y espera · la Copia
              entra en el charco: tac, tac. Nada. «Una copia no se moja» · Dúplex, de espaldas
     goma     Lina la lanza por encima de la Copia · Ramiro la caza al vuelo y frota: ¡ÑIIIC!: la goma se gasta hasta ser una miga y el sello sigue ahí
     scan3    la barra copia el frotar: la Copia le frota el ala del sombrero con una esquina: ñic. No pasa nada. «...Solo copias.»
     tercera  la grulla · la patada giratoria, que lo lleva por encima de ella: la cartulina gira como una peonza y queda mirándolo · escáner ·
              la misma patada: Ramiro vuela, pierde el sombrero y da contra el frente de la plastificadora · la Copia va tras él: tac, tac, tac
     esquina  plano corto, quieto y sin marcador: junto a la boca caliente de la máquina, la esquina de la funda se despega · la Copia retrocede
              dos tacs y la aprieta contra lo único liso y frío que hay a dos tacs: el costado del dispensador · Dúplex y Lina lo han visto
     rodilla  Ramiro se arrastra hacia su sombrero y no llega: rodilla en tierra · tac. tac. · contrapicado: la barra pasa una vez más, sin
              sonido… y lo que queda impreso es el pato de pie de siempre: lo que ve ahora no lo copia. «Ese no soy yo».
   Desde el agua hasta la tercera Ramiro queda a la DERECHA de la Copia (el dispensador está a ese lado) y ella mira a la derecha; la patada
   giratoria lo devuelve a la izquierda, que es donde acaban (TNV.DUE.RF y CF).
   Los instantes son los de la música (SON_TN, leída al dibujar y con guarda); si falta, dueTiemposTN hace las mismas cuentas desde las marcas.
   Todo es función de t: dónde está cada uno sale de dueRamTN(t) y dueCopTN(t); los golpes paran la imagen un instante (dueStopTN) sin
   desajustar nada. El decorado (dueSalaTN) es la copistería completa con TNV, para que las escenas de antes y de después empalmen:
   dueRestosTN() da cómo queda todo al acabar. La caja de diálogo va siempre abajo (arriba está el marcador).
   ===================================================================== */
/* quién acaba dónde (lo que no está en TNV.DUE): Z2, la línea del agua y de la goma; ESTANTE, lo ya conservado, contra la pared del fondo;
   PUERTA → UMBRAL, los dos tacs de la entrada; G1X, desde donde Ramiro da el canto de ala (G1B: adonde lo echa el golpe devuelto); G2A (coge
   carrerilla), G2X (donde pega la patada), G2B (donde cae tras rebotar), G2C (adonde se arrima otra vez); C0B, CUEC, AGUA, DENTRO: la Copia tras
   la patada, cuando dice «Cuec.», cuando recibe el agua y dentro del charco; PALE_R, PALE_P: Ramiro tumbado en el palé y de pie entre los
   folios; DISP_R, al pie del dispensador; TIRA (desde donde echa el agua), SALTO (adonde salta de espaldas), GARRAFA (donde queda la garrafa
   vacía: [x, altura del centro, z]); FROTA y MIGA; GRULLA, G3X (donde pega la giratoria), CAE3 (donde aterriza, ya a la izquierda), MAQ
   (sentado contra el frente de la plastificadora); SOMB (donde queda la fedora: [x, y, z, giro]); PARED (la Copia, con la esquina contra el
   costado del dispensador), VUELVE (de camino a CF); RF0 (hasta donde se arrastra Ramiro); ALC: el alcance de cada golpe devuelto; VIDA: la
   barra de Ramiro tras cada golpe que recibe (el canto, la patada, el palé, la giratoria, la máquina) */
const DUE_TN = { Z2: 600, ESTANTE: [-520, 952], TONO: [232, 236, 244], VIG: .42, PUERTA: [745, 344], UMBRAL: [691, 344],
  G1X: 97, G1B: 28, G2A: -95, G2X: 110, G2B: 46, G2C: 88, C0B: [130, 440], CUEC: [60, 552], AGUA: [60, 600], DENTRO: [114, 600],
  PALE_R: [-300, 14, 580], PALE_P: [-285, 575], DISP_R: [222, 742], TIRA: 185, SALTO: 212, GARRAFA: [345, 14, 700], FROTA: 160, MIGA: 195,
  GRULLA: 290, G3X: 160, CAE3: 40, MAQ: [40, 752], SOMB: [-85, 0, 560, .12], PARED: [198, 750], VUELVE: [124, 610], RF0: [-22, 622],
  ALC: [34, 40, 44], VIDA: [1, .74, .46, .4, .12, 0] };

/* ---------- los instantes ---------- */
/* los de SON_TN (65_musica.js) si está; si no, las mismas cuentas desde las marcas de TNDUE. Y los que son solo de la imagen: w1 (los cuatro
   tacs con que la Copia va hacia el palé), giro (se vuelve hacia el dispensador), w2 (dos tacs más, hasta el sitio del agua), off1 y off2 (lo
   que anda fuera de plano), arrastra (Ramiro, de la máquina a su sombrero), scanFin (la última barra, muda) y paradas ([instante, duración]) */
let DUE_T_TN = null;
function dueTiemposTN() { if (DUE_T_TN) return DUE_T_TN; const D = TNDUE, C = TNCOP, Z = (typeof SON_TN !== 'undefined' && SON_TN) || {}, q = Z.tac ?? .6, bar = Z.compas ?? q * 4, r2 = x => Math.round(x * 100) / 100;
  const g0 = Z.rejilla ?? r2(D.guardia + .2), B = k => r2(g0 + k * bar), G = n => r2(g0 + n * q), nG = t => Math.ceil((t - g0) / q - 1e-6), enG = t => G(nG(t)), par = t => 2 * Math.ceil((t - g0) / (2 * bar) - 1e-6);
  const cambio = (k, dc) => { const ida = B(k); return { ida, boing: r2(ida + .08), scan: [r2(ida + 2 * q), r2(ida + 3.5 * q)], vuelta: r2(ida + bar), cae: r2(ida + bar + dc) }; };
  const g1 = Z.golpe1 || cambio(par(D.golpe1 + .6), .45), g2 = Z.golpe2 || cambio(par(D.golpe2 + .9), .42), x3 = cambio(par(D.tercera + 1.8), .55);
  const g3 = { ...x3, grulla: r2(x3.ida - 2 * q), tacs: [q, 2 * q, 3 * q].map(d => r2(x3.vuelta + d)), sombrero: r2(x3.cae + .45), ...(Z.tercera || {}) };
  const coge = enG(D.agua + .3), agua = { coge, lanza: r2(coge + .8), chof: r2(coge + 2 * q), garrafaCae: r2(coge + 2 * q + .5), salta: r2(coge + 4 * q), pisa: r2(coge + 5 * q), entra: r2(coge + 6 * q), tacs: [r2(coge + 6 * q), r2(coge + 7 * q)], ...(Z.agua || {}) };
  const f0 = r2(D.goma + .28), goma = { lanza: r2(D.lagoma + .45), coge: enG(D.goma - .45), frotes: [[f0, 1.5], [r2(f0 + 1.75), 1.6]], frota: [f0, r2(f0 + 3.35)], miga: r2(f0 + 3.75), ...(Z.goma || {}) };
  const s3 = enG(D.scan3 + .15), scan3 = Z.scan3 || [s3, r2(s3 + 1.5 * q)], nic3 = Z.nic3 ?? r2(scan3[0] + 2 * q), tic = r2(g3.ida + 2 * bar + q + .12);
  const esq = { calor: r2(g3.vuelta + 3 * q), tic, quieta: r2(tic + 1.1), tacs: [r2(tic + 1.2), r2(tic + 1.95)], pared: r2(tic + 2.55), ...(Z.esquina || {}) };
  const pulsoRod = Z.pulsoRod ?? r2(D.rodilla + .2), tacsRod = Z.tacsRod || [r2(pulsoRod + 2 * q), r2(pulsoRod + 4 * q)], t6 = C.tac + .3 + 6 * q;
  const nW = nG(g2.cae + .15), w1 = [0, 1, 2, 3].map(i => G(nW + i)), nV = nG(D.cuecCE + .15), giro = G(nV), w2 = [G(nV + 1), G(nV + 2)];
  return DUE_T_TN = { q, bar, g0, tacsEntra: Z.tacsEntra || [r2(t6), r2(t6 + q)], callaEntra: Z.callaEntra ?? r2(t6 + q + .5), sombrero: Z.sombrero ?? r2(D.entra + 1.4), guardia: Z.guardia || [g0, r2(g0 + 2 * q)],
    g1, g2, g3, agua, goma, scan3, nic3, esq, pulsoRod, tacsRod, calla: Z.calla ?? r2(D.nosoyyo - .5), w1, giro, w2,
    off1: [r2(D.entra + 1.15), r2(D.dospatosE - .1)], off2: [r2(D.esquinaL - .1), r2(D.rodilla + .05)], arrastra: [r2(D.visto + .4), r2(D.rodilla + .1)], scanFin: [r2(tacsRod[1] + .1), r2(Math.min(tacsRod[1] + 1.0, D.nosoyyo - .15))],
    paradas: [[g1.ida, .05], [g1.vuelta, .1], [g2.ida, .06], [g2.vuelta, .1], [g3.ida, .1], [g3.vuelta, .14]] }; }
/* LA PARADA DE IMAGEN de cada golpe: el tiempo de la acción se queda clavado un instante justo después del golpe (con la estrella ya abierta)
   y luego corre un poco más deprisa hasta alcanzar al reloj (un cuarto de segundo): nada se desajusta */
function dueStopTN(t, T) { for (const [h0, h] of T.paradas) { const a = h0 + .035; if (t > a && t < a + h + .25) return t < a + h ? a : a + (t - a - h) * (h + .25) / .25; } return t; }

/* ---------- ayudas de cámara y de dibujo ---------- */
/* una cámara que encuadra el punto (x, z) del suelo: ps = unidades de pantalla por cm a esa profundidad; pie = dónde cae el suelo en pantalla
   (unidades, + hacia abajo); o.d (a qué distancia está la cámara), o.alt (su altura en cm), o.dx (desplazada a un lado) */
const dueCamTN = (x, z, ps, pie = 200, o = {}) => cEncXCB(x, z, ps, 0, pie, x + (o.dx ?? 0), z - (o.d ?? 400), -(o.alt ?? 55));
/* acercar (k > 1) sin mover el centro, y acercarse despacio de a a b */
const duePushTN = (c, k) => ({ ...c, zoom: c.zoom * k, ty: (c.ty ?? 0) * k, tx: (c.tx ?? 0) * k });
const dueLentoTN = (c, a, b, k) => t2 => duePushTN(c, lerp(1, k, seg(t2, a, b)));
/* el temblor de cámara de los golpes: L = [[instante, fuerza]…] */
function dueTiemblaTN(c, t, L) { let a = 0; for (const [h, f] of L) { const d = t - h; if (d >= 0 && d < .5) a += f * Math.exp(-d * 8); } if (a < .01) return c; const k = Math.floor(t * 40); return { ...c, tx: (c.tx ?? 0) + (hsh(k, 1) - .5) * 16 * a, ty: (c.ty ?? 0) + (hsh(k, 2) - .5) * 12 * a }; }
/* un camino recto por tramos: K = [[t, x, z]…] (sin frenar en cada punto) */
function dueRutaTN(t, K) { if (t <= K[0][0]) return { x: K[0][1], z: K[0][2] }; for (let i = 0; i < K.length - 1; i++) { const a = K[i], b = K[i + 1]; if (t < b[0]) { const u = (t - a[0]) / (b[0] - a[0]); return { x: lerp(a[1], b[1], u), z: lerp(a[2], b[2], u) }; } } const e = K[K.length - 1]; return { x: e[1], z: e[2] }; }
/* un arco entre dos puntos [x, altura, z] con h cm de más en el medio */
const dueArcoTN = (a, b, u, h = 0) => [lerp(a[0], b[0], u), lerp(a[1], b[1], u) + Math.sin(clamp(u) * PI) * h, lerp(a[2], b[2], u)];
/* de 0 a 1 con un rebote (la esquina que salta) */
const dueSaltaTN = u => { u = clamp(u); return 1 - (1 - u) * (1 - u) * Math.cos(u * 7.5); };
/* LA COPIA ANDA A «TACS» de a a b ([x, z]): L = los instantes de cada tac; desde = cuándo empieza a levantar la esquina para el primero (sin dar,
   0,55 s antes). Devuelve dónde está, la fase del balanceo y si se balancea */
function duePasoTN(t, L, a, b, desde) { const n = L.length, f = desde != null && t < L[0] ? seg(t, desde, L[0]) : typeof copiaFaseSV === 'function' ? copiaFaseSV(t, L) : clamp((t - L[0]) / .55 + 1, 0, n), av = typeof copiaAvanceSV === 'function' ? copiaAvanceSV(f) : f, u = av / n;
  return { x: lerp(a[0], b[0], u), z: lerp(a[1], b[1], u), fase: f, anda: t > (desde ?? L[0] - .55) && t < L[n - 1] + .04 ? 1 : 0 }; }
/* LÍNEAS DE VELOCIDAD (pantalla): rayas blancas a lo ancho que cambian treinta veces por segundo. k = cuánto (0…1), dir = hacia dónde corren */
function dueLineasTN(t, k, dir = -1) { if (k <= .02) return; const q = Math.floor(t * 30); ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.lineCap = 'round';
  for (let i = 0; i < 18; i++) { const y = H * (.2 + .56 * hsh(i, q * 1.3 + 2)), L = W * (.1 + .3 * hsh(i, q + 5)), x = W * hsh(i, q * .7 + 9);
    ctx.strokeStyle = `rgba(255,255,255,${k * (.2 + .5 * hsh(i, q + 1))})`; ctx.lineWidth = Math.max(1, H / 360 * (1 + 2 * hsh(i, 3))); ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x + dir * L, y); ctx.stroke(); }
  ctx.restore(); T0(); }
/* dónde lleva Ramiro el sombrero: [cm por delante de sus pies, altura del ala] (para dibujar la fedora suelta justo encima de su cabeza) */
function dueAlaTN() { const E = ELENCO.ramiro, c = elencoCanvas('ramiro', { spy: true, feet: true }); return [(10 - ((c.foot ?? E.foot ?? c.width / 2) + .5)) * E.cell, (c.height - 7) * E.cell]; }
/* una onomatopeya de la pelea (la de 10_duelo.js), con guarda */
function dueOnoTN(s, t, t0, x, y, z, o = {}) { if (typeof peleaOnoTN === 'function') peleaOnoTN(s, t, t0, x, y, z, o); else if (typeof ono === 'function') ono(s, t, t0, x, y, z, o.col || '#fff', o.dur ?? .7); }

/* ---------- LA COPIA: dónde está y qué hace en cada instante ---------- */
/* Devuelve { x, z, o (las opciones de copiaDueloTN), dir (hacia dónde mira: −1 izquierda), canto (la x de su canto de delante) } */
function dueCopTN(t, T) { const K = DUE_TN, V = TNV.DUE, g1 = T.g1, g2 = T.g2, g3 = T.g3, E = T.esq;
  /* el camino: tramos a «tacs» y tramos que hace fuera de plano (deslizando) */
  const tramos = [[T.tacsEntra, K.PUERTA, K.UMBRAL], [T.off1, K.UMBRAL, V.C0, 1], [[g2.vuelta + .1, g2.vuelta + .45], V.C0, K.C0B, 1], [T.w1, K.C0B, K.CUEC], [T.w2, K.CUEC, K.AGUA], [T.agua.tacs, K.AGUA, K.DENTRO],
    [g3.tacs, K.DENTRO, V.CALOR], [E.tacs, V.CALOR, K.PARED, 0, E.quieta], [T.off2, K.PARED, K.VUELVE, 1], [T.tacsRod, K.VUELVE, V.CF]];
  let x = K.PUERTA[0], z = K.PUERTA[1], anda = 0, fase = 0;
  for (const [L, a, b, desliza, desde] of tramos) { if (desliza) { if (t < L[0]) break; const u = sm(seg(t, L[0], L[1])); x = lerp(a[0], b[0], u); z = lerp(a[1], b[1], u); anda = 0; }
    else { if (t < (desde ?? L[0] - .56)) break; const w = duePasoTN(t, L, a, b, desde); x = w.x; z = w.z; anda = w.anda; fase = w.fase; } }
  /* lo impreso: cada barra de escáner cambia la postura por la que acaba de ver; la última la devuelve a la de siempre */
  let pose = 'stand', poseDe = 'stand', scan = null;
  for (const [[a, b], p] of [[T.guardia, 'guard'], [g1.scan, 'chop'], [g2.scan, 'kick'], [T.scan3, 'reach'], [g3.scan, 'spinK'], [T.scanFin, 'stand']]) if (t >= a) { poseDe = pose; pose = p; scan = t < b ? seg(t, a, b) : null; }
  /* hacia dónde mira: a la izquierda, hacia Ramiro; se vuelve cuando él corre al dispensador, y la peonza de la tercera la deja otra vez mirándolo */
  const flip = t < T.giro || t >= g3.ida + .53, dir = flip ? -1 : 1, o = { flip, pose, poseDe, anda, fase }; if (scan != null) o.scan = scan;
  /* los tres golpes devueltos: cada uno pega justo en `vuelta` */
  [g1, g2, g3].forEach((g, i) => { const D = .9; if (t > g.vuelta - D / 2 && t < g.vuelta + D / 2) { o.golpe = (t - (g.vuelta - D / 2)) / D; o.alcance = K.ALC[i]; } });
  /* lo que le hacen: el rebote (tiembla), la patada (se va atrás sobre su esquina, casi cae y vuelve), la giratoria (una peonza) */
  let vib = 0, rot = 0; for (const g of [g1, g2, g3]) if (t > g.ida && t < g.ida + 1.3) vib = Math.max(vib, Math.exp(-(t - g.ida) * 4));
  { const u = t - T.agua.chof; if (u > 0 && u < .8) vib = Math.max(vib, .45 * Math.exp(-u * 5)); }
  { const u = t - g2.ida; if (u > 0 && u < 1.5) { const sube = sm(clamp(u / .28)), baja = sm(clamp((u - .62) / .4)); vib *= .35;
      rot = .46 * sube * (1 - baja) + (u > .28 && u < .62 ? .035 * Math.sin((u - .28) * 26) : 0) + (u > 1.02 ? -.05 * Math.sin((u - 1.02) * 22) * Math.exp(-(u - 1.02) * 9) : 0); } }
  { const u = seg(t, g3.ida, g3.ida + .9); if (u > 0 && u < 1) { o.peonza = 2 * sm(u); rot = .12 * Math.sin(u * PI); } }
  { const u = seg(t, T.giro - .16, T.giro + .16); if (u > 0 && u < 1) o.peonza = .25 * (1 - Math.abs(2 * u - 1)); }
  /* lo que hace ella: frotarle el ala del sombrero con una esquina (lo que acaba de ver); y lo único que no ha visto hacer a nadie: apretar la esquina contra el dispensador */
  { const n = T.nic3, fr = sm(seg(t, n - .3, n)) * (1 - sm(seg(t, n + .55, n + .95))); if (fr > .001) { o.frota = fr; rot += dir * .42 * fr; } }
  rot += .13 * sm(seg(t, E.pared - .22, E.pared)) * (1 - sm(seg(t, E.pared + 1.5, E.pared + 2.1)));
  const es = t < E.tic ? 0 : t < E.pared ? .8 * dueSaltaTN((t - E.tic) / .5) : lerp(.8, .15, sm(seg(t, E.pared, E.pared + .45)));
  const gotas = seg(t, T.agua.chof, T.agua.chof + .25) * (1 - seg(t, T.agua.chof + 2.4, T.agua.chof + 6.5));
  if (rot) o.rot = rot; if (vib > .01) o.vibra = vib; if (es > 0) o.esquina = es; if (gotas > .01) o.gotas = gotas;
  return { x, z, o, dir, canto: x + dir * 27.5 }; }

/* ---------- RAMIRO: dónde está y qué hace en cada instante ---------- */
/* Devuelve { x, y, z, p, eye, can (cansado), flip, hat, rot, sx, sy, tiembla, tumbado, zs } y, cuando toca: cala (0…1: tiene el sombrero levantado
   para calárselo), garrafa ({ rot, lleno }: la lleva en las alas), frota (está frotando), vuela ([t0, a, b, o]: sale despedido: para la estela), lineas (líneas de velocidad) */
function dueRamTN(t, T) { const S = TNDUE, V = TNV.DUE, K = DUE_TN, g1 = T.g1, g2 = T.g2, g3 = T.g3, A = T.agua, M = T.goma, E = T.esq, [x0, z1] = V.R0, z2 = K.Z2;
  const pasos = (hz = 11) => Math.floor(t * hz) % 2 ? 'walk1' : 'walk0', bote = (hz = 26, h = 2) => Math.abs(Math.sin(t * hz)) * h;
  /* --- entra: se cala el sombrero · guardia --- */
  if (t < S.guardia + .08) { const u = t - T.sombrero, sube = u > -.5 && u < 0 ? (u < -.2 ? sm((u + .5) / .3) : 1 - (u + .2) / .2 * (u + .2) / .2) : 0;
    return { x: x0, y: 0, z: z1, p: u > -.5 && u < .1 ? 'chopUp' : 'stand', eye: u < -.5 ? 'w' : 'f', can: 0, cala: sube > .01 ? sube : 0, sy: u >= 0 && u < .14 ? .93 : 1 }; }
  if (t < g1.ida - .75) return { x: x0, y: 0, z: z1, p: 'guard', eye: 'f', can: 0 };
  /* --- golpe1: avanza, canto de ala, rebota (le tiembla el ala); el mismo canto de vuelta: dos pasos atrás, tambaleándose --- */
  if (t < g1.vuelta) { const u = seg(t, g1.ida - .75, g1.ida - .12), d = t - g1.ida;
    return { x: lerp(x0, K.G1X, sm(u)), y: u > 0 && u < 1 ? bote() : 0, z: z1, p: d < -.12 ? (u > 0 ? pasos(13) : 'guard') : d < 0 ? 'chopUp' : d < .85 ? 'chop' : t < g1.vuelta - .3 ? 'guard' : 'block', eye: d > .1 ? 'w' : 'f', tiembla: d > 0 && d < 1.4 ? Math.exp(-d * 2.4) : 0, can: 0 }; }
  if (t < g1.cae + .55) { const u = seg(t, g1.vuelta, g1.cae), e = 1 - (1 - u) * (1 - u);
    return { x: lerp(K.G1X, K.G1B, e), y: u < 1 ? Math.abs(Math.sin(u * TAU)) * 5 : 0, z: z1, p: u < 1 ? (Math.floor(u * 4) % 2 ? 'walk1' : 'block') : 'crouch', eye: 's', rot: u < 1 ? -.42 * (1 - u) * Math.cos(u * 7) : 0, can: .2 }; }
  /* --- golpe2: carrerilla y patada voladora; rebota y cae de pie; se arrima otra vez… y la misma patada lo manda contra el palé --- */
  if (t < S.cuacRE + .1) { const tA = g1.cae + .55, tB = g2.ida - .85, tC = g2.ida - .45, tD = g2.ida - .22;
    if (t < tB) { const u = seg(t, tA, tB - .05); return { x: lerp(K.G1B, K.G2A, sm(u)), y: u < 1 ? bote(22, 1.5) : 0, z: z1, p: u < 1 ? pasos(10) : 'guard', eye: 'f', can: .2 }; }
    if (t < tC) return { x: K.G2A, y: 0, z: z1, p: 'crouch', eye: 'f', can: .2, sy: 1 - .08 * Math.sin(seg(t, tB, tC) * PI) };
    if (t < tD) return { x: lerp(K.G2A, 14, seg(t, tC, tD)), y: bote(34, 2.5), z: z1, p: pasos(18), eye: 'f', can: .2, lineas: .5 };
    if (t < g2.ida) { const u = seg(t, tD, g2.ida); return { x: lerp(14, K.G2X, u), y: 26 * Math.sin(u * PI * .62), z: z1, p: 'kick', eye: 'f', can: .2, zs: z1 - 1, lineas: .8 }; }
    if (t < g2.ida + .45) { const u = seg(t, g2.ida, g2.ida + .45); return { x: lerp(K.G2X, K.G2B, 1 - (1 - u) * (1 - u)), y: 24 * (1 - u) + 12 * Math.sin(u * PI), z: z1, p: 'tuck', rot: -1.1 * Math.sin(u * PI), eye: 'w', can: .3, zs: z1 - 1 }; }
    if (t < g2.scan[1] - .38) return { x: K.G2B, y: 0, z: z1, p: t < g2.ida + .85 ? 'crouch' : 'guard', eye: 'w', can: .35 };
    if (t < g2.vuelta) { const u = seg(t, g2.scan[1] - .38, g2.scan[1] + .08); return { x: lerp(K.G2B, K.G2C, sm(u)), y: u < 1 ? bote(24, 1.5) : 0, z: z1, p: u < 1 ? pasos(11) : t < g2.vuelta - .16 ? 'guard' : 'chopUp', eye: u < 1 ? 'f' : 'w', can: .35 }; }
    const a = [K.G2C, 8, z1], b = K.PALE_R, vo = { dur: g2.cae - g2.vuelta }, V1 = peleaVueloTN(t, g2.vuelta, a, b, vo), tL = S.cuacR - .75, tP = S.cuacR - .2;
    if (t < g2.cae) return { x: V1.x, y: V1.y, z: V1.z, p: 'tuck', rot: V1.rot, eye: 'w', can: .4, vuela: [g2.vuelta, a, b, vo], lineas: 1 };
    if (t < tL) return { x: b[0], y: b[1], z: b[2], p: 'sit', tumbado: .8, eye: 's', can: .45, vuela: [g2.vuelta, a, b, vo] };
    if (t < tP) { const u = sm(seg(t, tL, tP)); return { x: lerp(b[0], K.PALE_P[0], u), y: b[1] * (1 - u), z: lerp(b[2], K.PALE_P[1], u), p: u < .6 ? 'sit' : 'crouch', tumbado: .8 * (1 - seg(t, tL, tL + .3)), eye: u < .5 ? 's' : 'f', can: .45 }; }
    return { x: K.PALE_P[0], y: 0, z: K.PALE_P[1], p: 'guard', eye: 'f', can: .45 }; }
  /* --- el agua: corre al dispensador (pasa por detrás de la Copia), arranca la garrafa de un salto, se la echa entera, la tira, y salta de espaldas dentro del charco --- */
  if (t < M.coge - .34) { const t0 = S.cuacRE + .1, tJ = A.coge - .31, D = K.DISP_R, tS = A.coge + .25, tT = A.lanza - .14, tF = A.chof + .2;
    if (t < tJ) { const r = dueRutaTN(t, [[t0, ...K.PALE_P], [t0 + .55, -130, 688], [t0 + 1.2, 110, 700], [tJ - .05, ...D]]); return { x: r.x, y: bote(30, 2.5), z: r.z, p: pasos(16), eye: 'f', can: .5 }; }
    if (t < A.coge) { const u = seg(t, tJ, A.coge); return { x: D[0], y: 70 * (1 - (1 - u) * (1 - u)), z: D[1], p: 'tie', eye: 'f', can: .5 }; }
    if (t < tS) { const u = seg(t, A.coge, tS); return { x: D[0], y: 70 * (1 - u * u), z: D[1], p: 'tie', eye: 'f', can: .5, garrafa: { rot: 0, lleno: .9 } }; }
    if (t < tT) { const u = seg(t, tS, tT); return { x: lerp(D[0], K.TIRA, u), y: bote(28, 3), z: lerp(D[1], z2, u), p: 'tie', flip: true, eye: 'f', can: .5, garrafa: { rot: 0, lleno: .9 } }; }
    if (t < tF) { const u = seg(t, tT, A.lanza + .04); return { x: K.TIRA - 6 * Math.sin(u * PI), y: 0, z: z2, p: u < 1 ? 'tie' : 'punchN', flip: true, eye: 'f', can: .5, garrafa: { rot: -1.9 * sm(u), lleno: .9 * (1 - seg(t, A.lanza, A.lanza + .32)) } }; }
    if (t < A.salta) return { x: K.TIRA, y: 0, z: z2, p: 'guard', flip: true, eye: t < A.chof + .9 ? 'f' : 'w', can: .5 };
    if (t < A.pisa) { const u = seg(t, A.salta, A.pisa); return { x: lerp(K.TIRA, K.SALTO, u), y: 18 * Math.sin(u * PI), z: z2, p: 'tuck', flip: true, eye: 'f', can: .5 }; }
    return { x: K.SALTO, y: 0, z: z2, p: t < A.pisa + .22 ? 'crouch' : t < S.nomoja + .5 ? 'guard' : 'stand', flip: true, eye: t < A.tacs[1] + .5 ? 'f' : 'w', can: t < S.lanza ? .5 : .6 }; }
  /* --- la goma: la caza al vuelo, se arrima y frota (dos veces: ¡ÑIIIC!); se queda mirando la miga --- */
  if (t < S.tercera - .3) {
    if (t < M.coge + .22) { const u = seg(t, M.coge - .34, M.coge + .22); return { x: K.SALTO, y: 30 * Math.sin(u * PI), z: z2, p: 'chopUp', flip: true, eye: 'w', can: .6 }; }
    if (t < M.frota[0] - .05) { const u = seg(t, M.coge + .22, M.frota[0] - .1); return { x: lerp(K.SALTO, K.FROTA, sm(u)), y: u < 1 ? bote(24, 1.5) : 0, z: z2, p: u < 1 ? pasos(12) : 'reach', flip: true, eye: 'f', can: .6, zs: z2 - 2 }; }
    if (t < M.frota[1]) { const fr = M.frotes.some(([a, d]) => t >= a && t < a + d); return { x: K.FROTA + (fr ? Math.round(Math.sin(t * 30)) : 0), y: 0, z: z2, p: fr && Math.floor(t * 9) % 2 ? 'punchN' : 'reach', flip: true, eye: fr ? 'f' : 'w', can: .65 + .1 * seg(t, M.frota[0], M.frota[1]), zs: z2 - 2, frota: fr }; }
    if (t < S.scan3 - .2) { const u = seg(t, M.frota[1] + .1, M.miga); return { x: lerp(K.FROTA, K.MIGA, sm(u)), y: 0, z: z2, p: t < S.soloE + .3 ? 'reach' : 'stand', flip: true, eye: t < M.miga ? 'w' : t < S.solo - .1 ? 's' : 'o', can: .7, zs: z2 - 2 }; }
    /* la Copia le frota el ala del sombrero: se encoge, cierra los ojos… y no pasa nada; se toca el sombrero */
    const n = T.nic3, enc = t > n - .25 && t < n + .75; return { x: K.MIGA, y: 0, z: z2, p: t > n + .95 && t < n + 1.6 ? 'tie' : 'stand', flip: true, eye: enc ? 's' : t > T.scan3[0] ? 'w' : 'o', sy: enc ? .93 : 1, can: .7 }; }
  /* --- la tercera: retrocede, respira, la grulla… y la patada giratoria, que rebota y lo lleva por encima de la cartulina, al otro lado --- */
  { const tA = S.tercera - .3, tB = g3.grulla - .28, tS = g3.ida - .38;
    if (t < tB) { const u = seg(t, tA, tB); return { x: lerp(K.MIGA, K.GRULLA, sm(u)), y: u < 1 ? bote(20, 1.5) : 0, z: z2, p: u < 1 ? pasos(9) : 'guard', flip: true, eye: 'f', can: .8 }; }
    if (t < tS) { const u = seg(t, tB, g3.grulla); return { x: K.GRULLA, y: 7 * Math.sin(u * PI), z: z2, p: u < .5 ? 'guard' : 'crane', flip: true, eye: 'f', can: t < g3.grulla + .25 ? .8 : .25 }; }
    if (t < g3.ida) { const u = seg(t, tS, g3.ida); return { x: lerp(K.GRULLA, K.G3X, u), y: 38 * Math.sin(u * PI * .6), z: z2, p: 'spinK', flip: u > .82 || Math.floor(t * 15) % 2 === 0, sx: u > .82 ? 1 : .6 + .4 * Math.abs(Math.cos(t * 47)), eye: 'f', can: .3, zs: z2 - 1, lineas: 1 }; }
    if (t < g3.ida + .6) { const u = seg(t, g3.ida, g3.ida + .6); return { x: lerp(K.G3X, K.CAE3, u), y: 36 * (1 - u) + 50 * Math.sin(u * PI), z: z2, p: 'tuck', rot: -u * TAU, flip: true, eye: 'w', can: .5, zs: z2 - 1 }; }
    if (t < g3.vuelta) { const d = t - (g3.ida + .6); return { x: K.CAE3, y: 0, z: z2, p: d < .45 ? 'crouch' : t < g3.scan[1] - .1 ? 'guard' : 'block', eye: d < .3 ? 's' : 'w', can: .95 }; }
    /* la misma patada: vuela, sin sombrero, hasta el frente de la plastificadora, y se queda sentado contra él */
    const a = [K.CAE3 + 4, 10, z2], b = [K.MAQ[0], 6, K.MAQ[1]], vo = { dur: g3.cae - g3.vuelta, h: 52 }, V3 = peleaVueloTN(t, g3.vuelta, a, b, vo);
    if (t < g3.cae) return { x: V3.x, y: V3.y, z: V3.z, p: 'tuck', rot: -1.45 * sm(V3.u), eye: 'w', hat: 0, can: 1, vuela: [g3.vuelta, a, b, vo], lineas: 1 };
    if (t < T.arrastra[0]) { const d = t - g3.cae; return { x: b[0], y: Math.max(0, 6 - d * 30), z: b[2], p: 'sit', rot: -.22, eye: t > E.tic + .35 ? 'w' : d < 1.3 ? 's' : 'o', hat: 0, can: 1, vuela: d < .5 ? [g3.vuelta, a, b, vo] : null }; }
    /* --- se arrastra hacia su sombrero (fuera de plano), da los dos últimos pasos y cae: rodilla en tierra. Cuando la oye llegar, se vuelve --- */
    if (t < T.arrastra[1]) { const u = seg(t, T.arrastra[0], T.arrastra[1]); return { x: lerp(b[0], K.RF0[0], u), y: 0, z: lerp(b[2], K.RF0[1], u), p: Math.floor(t * 2.2) % 2 ? 'crouch' : 'walk1', flip: true, eye: 'f', hat: 0, can: 1 }; }
    const [fx, fz] = V.RF, tK = T.arrastra[1] + .75, tG = T.tacsRod[0] + .12;
    if (t < tK) { const u = seg(t, T.arrastra[1], tK); return { x: lerp(K.RF0[0], fx, u), y: Math.abs(Math.sin(u * TAU)) * 3, z: lerp(K.RF0[1], fz, u), p: Math.floor(u * 4) % 2 ? 'walk1' : 'reach', rot: .16 * Math.sin(u * 9), flip: true, eye: 'f', hat: 0, can: 1 }; }
    return { x: fx, y: 0, z: fz, p: t < tK + .12 ? 'crouch' : 'seiza', flip: t < tG, sy: 1 - .1 * Math.sin(clamp((t - tK) / .3) * PI), eye: t < tG || (t > T.scanFin[0] && t < T.scanFin[1] + .15) ? 's' : t < S.nosoyyoE ? 'w' : 'o', hat: 0, can: 1 }; } }
/* la barra de Ramiro en cada instante (para hudDueloTN) */
function dueVidaTN(t, T) { const K = DUE_TN.VIDA, G = [T.g1.vuelta, T.g2.vuelta, T.g2.cae, T.g3.vuelta, T.g3.cae]; let i = 0; while (i < G.length && t >= G[i]) i++;
  return { r: K[i], rAntes: K[Math.max(0, i - 1)], golpesR: G.slice(0, i), golpesC: [T.g1.ida, T.g2.ida, T.agua.chof, T.goma.frotes[0][0], T.goma.frotes[1][0], T.g3.ida].filter(h => t >= h) }; }

/* ---------- LOS QUE MIRAN (TNV.MIRAN): Dúplex, Lina con su paraguas, Alba y Blas con su flor plastificada ---------- */
/* o.mira (la x hacia la que miran), o.sustos ([t…]: cada golpe: dan un respingo y cierran los ojos), o.linaA (Lina mira a Dúplex), o.lanza (el
   instante en que Lina lanza la goma: un brinco), o.pena (0…1: ya no pueden mirar). A quien quede a menos de 60 cm del objetivo no se le dibuja */
function dueMiranTN(put_, t, o = {}) { const M = TNV.MIRAN, mira = o.mira ?? 60; let ult = -99; for (const s of o.sustos || []) if (t >= s && s > ult) ult = s;
  const d = t - ult, susto = d < .75, cierra = susto && d > .08 && d < .6, bote = i => susto ? Math.sin(seg(t, ult + i * .05, ult + i * .05 + .24) * PI) * 6 : 0, cerca = z => z - CAM.z < 60, pena = (o.pena ?? 0) > .5;
  /* Dúplex se da la vuelta sola en sus líneas de BANDEJA 2; fuera de ellas se le fija la cara de delante (si no, da una vuelta de más al empezar su primera línea amable) */
  { const [x, z] = M.duplex, bk = DLG.some(q => q.who === 'duplex' && q.face && q.face.back && t >= q.t - .14 && t < (q.end ?? q.t + 4) + .85); if (!cerca(z)) duplexTN(put_, t, x, z, { flip: mira > x, y: bote(3) * .4, ...(bk ? {} : { back: false }) }); }
  { const [x, z] = M.lina, fl = o.linaA ? false : mira > x, br = o.lanza != null ? Math.sin(seg(t, o.lanza - .18, o.lanza + .2) * PI) * 12 : 0, ap = susto ? Math.sin(t * 46) * .05 * (1 - d / .75) : 0;
    if (!cerca(z)) vecTP(put_, t, 'lina', { wide: susto || !pena, sad: pena, blink: cierra ? true : blinkAt(t, 2.1), angry: o.lanza != null && Math.abs(t - o.lanza) < 1 }, x, z, { y: bote(0) + br, flip: fl,
      after: () => { if (typeof nocParaguasRR === 'function') nocParaguasRR(x + (fl ? 10 : -10), bote(0) + br, z, !fl, (fl ? .12 : -.12) * (susto ? .3 : 1) + ap); } }); }
  { const [x, z] = M.alba; if (!cerca(z)) vecTP(put_, t, 'b48', { lazo: true, sinCorbata: true, wide: susto && !cierra, sad: pena, blink: cierra || (pena && Math.floor(t * .7) % 3 === 0) ? true : blinkAt(t, 3.3) }, x, z, { y: bote(1), flip: mira > x }); }
  { const [x, z] = M.blas, fl = mira > x; if (!cerca(z)) blasTN(put_, t, { flor: false, wide: !pena, sad: pena, blink: cierra ? true : blinkAt(t, 4.7) }, x, z, { y: bote(2), flip: fl,
      after: () => { if (typeof florPlastTN === 'function') florPlastTN(x + (fl ? 13 : -13), 19 + bote(2), z - 1, 1, { rot: fl ? .1 : -.1 }); } }); } }

/* ---------- EL DECORADO: la copistería de la planta 50 tal como la deja «Conservación» y como la va dejando el duelo ---------- */
/* dueSalaTN(t, o): drawCopisteria de día con todo lo de TNV: la plastificadora en TNV.PLA, APAGADA (sin piloto: el enchufe está arrancado) y aún
   caliente (el aire tiembla sobre la boca de salida); el enchufe en el suelo; el dispensador; el palé de folios en TNV.DUE.PALE; el estante de
   lo conservado (DUE_TN.ESTANTE); y los que miran en TNV.MIRAN. Opciones (todas con su valor de «antes del duelo»):
     o.items(put_) (lo de la escena) · o.fx(t) · o.miran (opciones de dueMiranTN; false: sin ellos) · o.estante (false: sin él)
     o.enchufe (0…1: arrancado: 1) · o.piloto ('rojo' | 'verde': encendida) · o.calor (0…1: cuánto tiembla el aire: .5)
     o.garrafa (false: el dispensador, sin su garrafa) · o.garrafaSuelo ([x, altura, z, giro]: la garrafa vacía, tirada)
     o.pale (0…1: desmoronado) · o.foliosT0 (el instante en que saltaron los folios: se quedan en el suelo)
     o.charco (true u opciones de charcoTN: el charco de TNV.DUE.CHARCO) · o.sombrero ([x, altura, z, giro]: la fedora, en el suelo)
     o.puerta (0…1: la luz de la puerta sobre la moqueta) · o.sombra ([x, z]: de quién es la sombra larga)
   Para la escena siguiente: dueSalaTN(t, { ...dueRestosTN(), items }) */
function dueSalaTN(t, o = {}) { const V = TNV, [PX, PZ] = V.PLA, D = V.DUE, K = DUE_TN;
  drawCopisteria(t, { night: 0, fx: o.fx, items: put_ => {
    if ((o.puerta ?? 0) > .01 && typeof copCunaSV === 'function') put_(CP5.ZB - 30, () => copCunaSV(o.puerta, o.sombra ? o.sombra[0] : null, o.sombra ? o.sombra[1] : 0));
    put_(PZ + 32, () => { if (typeof plastificadoraSV === 'function') plastificadoraSV(t, PX, PZ, { piloto: o.piloto, calor: 0 }); const cal = o.calor ?? .5; if (cal > .02 && typeof calorTN === 'function') calorTN(t, PX + 126, 86, PZ - 30, .55 + .75 * cal); });
    { const e = V.ENCHUFE; put_(e.z - 1, () => { if (typeof enchufeTN === 'function') { enchufeTN(t, e.x, e.y, e.z, { fuera: o.enchufe ?? 1 }); return; }
        /* de reserva: la base en la pared y la clavija en el suelo */
        const p = PJ(e.x, -e.y, e.z), s = PS(e.z); ctx.fillStyle = 'rgb(236,236,230)'; ctx.fillRect(p[0] - 5 * s, p[1] - 5 * s, 10 * s, 10 * s); ctx.fillStyle = 'rgb(40,40,48)'; ctx.fillRect(p[0] - 1.6 * s, p[1] - 1 * s, 1.2 * s, 2 * s); ctx.fillRect(p[0] + .6 * s, p[1] - 1 * s, 1.2 * s, 2 * s);
        const c = PJ(e.x + 22, -2, e.z - 40); ctx.fillStyle = 'rgb(28,28,34)'; ctx.fillRect(c[0] - 4 * s, c[1] - 4 * s, 8 * s, 4 * s); }); }
    put_(D.DIS[1], () => { if (typeof dispensadorDueloTN === 'function') dispensadorDueloTN(t, ...D.DIS, { garrafa: o.garrafa !== false }); else if (typeof dispensadorSV === 'function') dispensadorSV(t, ...D.DIS, {}); });
    if (o.estante !== false && typeof estanteConservaTN === 'function') put_(K.ESTANTE[1] - 19, () => estanteConservaTN(t, ...K.ESTANTE));
    if (typeof paleTN === 'function') paleTN(...D.PALE, { put_, roto: o.pale ?? 0 }); else if (typeof paleFolios === 'function') put_(D.PALE[1] + 20, () => paleFolios(...D.PALE, 4));
    if (o.foliosT0 != null && typeof foliosVuelanTN === 'function') foliosVuelanTN(t, o.foliosT0, ...D.PALE, 40, { put_, dir: -1 });
    if (o.charco && typeof charcoTN === 'function') put_(995, () => charcoTN(t, ...D.CHARCO, 1, o.charco === true ? {} : o.charco));
    if (o.garrafaSuelo && typeof garrafaTN === 'function') { const g = o.garrafaSuelo; put_(g[2] - 1, () => garrafaTN(g[0], g[1], g[2], 1, { rot: g[3] ?? PI / 2, lleno: 0 })); }
    if (o.sombrero && typeof sombreroTN === 'function') { const s = o.sombrero; put_(s[2] - 1, () => sombreroTN(s[0], s[1], s[2], s[3] ?? 0)); }
    if (o.miran !== false) dueMiranTN(put_, t, o.miran || {});
    if (o.items) o.items(put_);
  } }); }
/* CÓMO QUEDA LA SALA AL ACABAR EL DUELO (opciones de dueSalaTN): el palé roto y los folios por el suelo, el charco, el dispensador sin garrafa
   y la garrafa vacía tirada, la fedora en el suelo. Ramiro: rodilla en tierra en TNV.DUE.RF, sin sombrero; la Copia, de pie en TNV.DUE.CF,
   mirándolo (flip), impresa otra vez de pie y con la esquina un poco levantada (.15) */
function dueRestosTN() { const T = dueTiemposTN(), K = DUE_TN; return { enchufe: 1, garrafa: false, garrafaSuelo: [...K.GARRAFA, PI / 2], pale: 1, foliosT0: T.g2.cae, charco: { crece: 1, ondas: 0 }, sombrero: K.SOMB }; }

/* =========================== DOS PATOS. UNA COPISTERÍA. =========================== */
function sceneDueloTN(t) { T_TP = t; SOL.on = 0; const S = TNDUE, T = dueTiemposTN(), K = DUE_TN, V = TNV.DUE, g1 = T.g1, g2 = T.g2, g3 = T.g3, A = T.agua, M = T.goma, E = T.esq, [x0, z1] = V.R0, [c0x] = V.C0, z2 = K.Z2;
  const tf = dueStopTN(t, T), R = dueRamTN(tf, T), P = dueCopTN(tf, T), rd = R.flip ? -1 : 1, en = (a, b) => t >= a && t < b;
  /* ----- los cortes ----- */
  const c = { ram: S.entra + 1.04, cop: S.ecopatos - .2, gen: S.guardia - .13, imp: T.guardia[0] + .52, per: T.guardia[1] + .22, lin: S.todo - .18,
    a1: S.yahechoE + .22, a3: g1.ida + .87, a4: g1.scan[1] + .05, b1: g1.cae + .57, b2: g2.scan[0] - .13, b3: g2.scan[1] + .07, b4: g2.cae - .1, b5: S.cuecC - .11,
    d1: S.cuecCE + .22, d2: A.lanza - .28, d3: A.salta - .13, d4: A.entra - .23, d5: S.nomoja - .13, d6: S.verdad - .18, e1: S.lanza - .2, e2: S.lagoma - .2, e3: S.lagomaE - .29, e4: M.frota[0] - .05, e5: M.frotes[1][0] - .15, e6: M.frota[1] + .1, e7: S.funda - .2,
    f1: S.scan3 - .19, f2: S.ecosolo - .39, h1: S.tercera - .19, h2: g3.grulla - .08, h3: g3.ida - .33, h4: g3.scan[0] - .18, h5: g3.scan[1] + .07, h6: g3.vuelta + .37,
    i1: E.tic - .35, i2: E.quieta - .02, i3: E.pared - .2, i4: S.visto - .14, i5: S.esquinaL - .22, j1: S.rodilla - .16, j2: T.tacsRod[1] + .14 };
  /* ----- las cámaras ----- */
  const cam = dueCamTN, puerta = cEnc(620, 350, 4.6, -32, 130, -70, -66), ramM = cam(x0 + 35, z1, 6.2, 195, { d: 330, alt: 40 }), copM = cam(c0x - 35, z1, 6.2, 195, { d: 330, alt: 40 }),
    gen = cam(-160, z1, 2.1, 250, { d: 560, alt: 95 }), imprime = cam(c0x, z1, 10, 300, { d: 320, alt: 34 }), perfil = cam(50, z1, 3.3, 185, { d: 480, alt: 65 }), miran = cam(-332, 340, 4.5, 215, { d: 330, alt: 62 }),
    ida1 = cam(70, z1, 5.4, 195, { d: 420, alt: 50 }), scan1 = cam(133, z1, 8.5, 200, { d: 330, alt: 36 }), vuelta1 = cam(60, z1, 5.2, 195, { d: 420, alt: 50 }),
    ida2 = cam(52, z1, 5.2, 195, { d: 420, alt: 50 }), scan2 = cam(113, z1, 8.5, 200, { d: 330, alt: 36 }), vuelta2 = cam(30, z1, 4.6, 195, { d: 420, alt: 55 }), pale = cam(-330, 590, 4.6, 205, { d: 230, alt: 62 }), cuec = cam(K.CUEC[0] - 30, K.CUEC[1], 6.2, 195, { d: 200, alt: 40 }),
    disp = cam(215, 745, 4.1, 300, { d: 300, alt: 75 }), agua = cam(125, z2, 5, 200, { d: 230, alt: 52 }), salto = cam(222, z2, 8, 170, { d: 220, alt: 34 }), nomoja = cam(K.DENTRO[0] + 28, z2, 7.5, 195, { d: 220, alt: 40 }),
    dup = cam(-470, 345, 5.6, 215, { d: 320, alt: 62 }), lina = cam(-278, 338, 6, 215, { d: 320, alt: 50 }), caza = cam(150, z2, 5, 205, { d: 230, alt: 48 }), frota = cam(138, z2, 7.6, 200, { d: 225, alt: 40 }), frotaC = cam(136, z2, 11, 300, { d: 220, alt: 32 }), miga = cam(K.MIGA + 31, z2, 10.5, 235, { d: 220, alt: 30 }),
    scan3 = cam(152, z2, 8.5, 200, { d: 225, alt: 36 }), atras = cam(190, z2, 4.6, 200, { d: 230, alt: 50 }), grulla = cam(K.GRULLA - 8, z2, 9, 215, { d: 225, alt: 26 }), ida3 = cam(165, z2, 4.4, 205, { d: 230, alt: 50 }), scan4 = cam(84, z2, 8.5, 200, { d: 225, alt: 36 }), vuelta3 = cam(80, z2, 5, 205, { d: 230, alt: 50 }),
    maquina = cam(85, 740, 4, 240, { d: 330, alt: 75 }), esquina = cEnc(V.CALOR[0] + 23, V.CALOR[1], 32, -51, 0, V.CALOR[1] - 300, -55), retro = cam(135, 745, 5.2, 240, { d: 300, alt: 60 }), pared = cEnc(K.PARED[0] + 22, K.PARED[1], 15, -44, 20, K.PARED[1] - 300, -48),
    rodilla = cam(8, 610, 4.6, 215, { d: 250, alt: 48 }), contra = cam(18, 610, 10, 222, { d: 240, alt: 7 });
  let cm = planoTP(t, [[S.A, dueLentoTN(puerta, S.A, c.ram, 1.07)], [c.ram, dueLentoTN(ramM, c.ram, c.cop, 1.08)], [c.cop, dueLentoTN(copM, c.cop, c.gen, 1.05)], [c.gen, gen], [c.imp, dueLentoTN(imprime, c.imp, c.per, 1.05)], [c.per, perfil], [c.lin, dueLentoTN(miran, c.lin, c.a1, 1.06)],
    [c.a1, ida1], [c.a3, dueLentoTN(scan1, c.a3, c.a4, 1.05)], [c.a4, vuelta1], [c.b1, ida2], [c.b2, dueLentoTN(scan2, c.b2, c.b3, 1.05)], [c.b3, vuelta2], [c.b4, pale], [c.b5, cuec],
    [c.d1, disp], [c.d2, agua], [c.d3, salto], [c.d4, agua], [c.d5, dueLentoTN(nomoja, c.d5, c.d6, 1.06)], [c.d6, dueLentoTN(dup, c.d6, c.e1, 1.05)], [c.e1, dueLentoTN(agua, c.e1, c.e2, 1.06)], [c.e2, lina], [c.e3, caza], [c.e4, frota], [c.e5, dueLentoTN(frotaC, c.e5, c.e6, 1.06)], [c.e6, dueLentoTN(miga, c.e6, c.e7, 1.05)], [c.e7, dueLentoTN(dup, c.e7, c.f1, 1.05)],
    [c.f1, scan3], [c.f2, dueLentoTN(scan3, c.f2, c.h1, 1.06)], [c.h1, atras], [c.h2, dueLentoTN(grulla, c.h2, c.h3, 1.08)], [c.h3, ida3], [c.h4, dueLentoTN(scan4, c.h4, c.h5, 1.05)], [c.h5, vuelta3], [c.h6, maquina],
    [c.i1, esquina], [c.i2, retro], [c.i3, pared], [c.i4, dueLentoTN(dup, c.i4, c.j1, 1.06)], [c.j1, rodilla], [c.j2, dueLentoTN(contra, c.j2, S.END, 1.015)]]);
  cm = dueTiemblaTN(cm, t, [[g1.ida, .3], [g1.vuelta, .6], [g2.ida, .4], [g2.vuelta, .7], [g2.cae, .6], [A.chof, .25], [g3.ida, .6], [g3.vuelta, .9], [g3.cae, .8]]);
  camSet(cm); fill('#000');
  /* ----- la utilería: la garrafa, la goma, el sombrero ----- */
  const tTira = A.chof + .2, gCae = A.garrafaCae, garrafaVuela = tf >= tTira && tf < gCae ? seg(tf, tTira, gCae) : null;
  const garrafaSuelo = tf >= gCae ? [K.GARRAFA[0], K.GARRAFA[1] + 9 * Math.abs(Math.sin((tf - gCae) * 11)) * Math.exp(-(tf - gCae) * 5), K.GARRAFA[2], PI / 2 + .25 * Math.sin((tf - gCae) * 11) * Math.exp(-(tf - gCae) * 5)] : null;
  const sombU = seg(tf, g3.vuelta, g3.sombrero), sombBote = tf - g3.sombrero, sombrero = tf >= g3.sombrero ? [K.SOMB[0], 5 * Math.abs(Math.sin(sombBote * 13)) * Math.exp(-sombBote * 6), K.SOMB[2], K.SOMB[3] + .3 * Math.sin(sombBote * 13) * Math.exp(-sombBote * 6)] : null;
  const cuna = Math.min(1, 1 - seg(t, S.entra + .7, S.entra + 1.5)), enPuerta = tf < T.off1[0];
  /* el charco: crece con el agua; ondas con el ¡CHOF!, con el salto de Ramiro y con cada tac de la Copia dentro */
  const ondaDe = (h, d = 1.1) => tf >= h && tf < h + d ? 1 - (tf - h) / d : 0, oR = ondaDe(A.pisa), oC = Math.max(ondaDe(A.tacs[0], .9), ondaDe(A.tacs[1], 1.4));
  const charco = tf >= A.chof ? { crece: seg(tf, A.chof, A.chof + 1.0), ondas: Math.max(ondaDe(A.chof, 1.6), oR, oC), en: oC > oR ? [P.x, z2] : oR > 0 ? [K.SALTO, z2] : undefined } : null;
  /* los que miran: hacia la pelea; un respingo con cada golpe; al final ya no quieren mirar */
  const sustos = [g1.ida, g1.vuelta, g2.ida, g2.vuelta, g2.cae, A.chof, g3.ida, g3.vuelta, g3.cae];
  const pCalor = en(E.calor - .6, E.pared + .6);
  if (enPuerta && cuna > .02) P.o.encima = (g, w, h) => { g.fillStyle = `rgba(10,12,26,${.5 * cuna})`; g.fillRect(-w / 2, -h, w, h); };
  dueSalaTN(t, { garrafa: tf < A.coge, garrafaSuelo, pale: seg(tf, g2.cae - .05, g2.cae + .5), foliosT0: tf >= g2.cae ? g2.cae : null, charco, sombrero, calor: pCalor ? 1 : .45, puerta: cuna, sombra: enPuerta ? [P.x, P.z] : null,
    miran: { mira: (R.x + P.x) / 2, sustos, linaA: en(S.yahecho - .1, S.yahechoE) || en(S.visto, S.vistoE + .3), lanza: M.lanza, pena: t > g3.cae ? 1 : 0 }, items: put_ => {
    /* la bocina de la megafonía (la pone «Conservación» en el dintel del ventanal: aquí, muda, para que no desaparezca en el corte) */
    if (typeof conBocinaTN === 'function') conBocinaTN(put_, t, 0);
    /* Ramiro */
    if (R.cala) { const [ax, ay] = dueAlaTN(); put_(R.z - .4, () => sombreroTN(R.x + ax - 1.5 * R.cala, R.y + ay + 7 * R.cala, R.z, -.28 * R.cala)); }
    ramDueloTN(put_, tf, R.x, R.y, R.z, { p: R.p, eye: R.eye, hat: R.cala ? 0 : R.hat ?? 1, flip: R.flip, rot: R.rot, sx: R.sx, sy: R.sy, cansado: R.can, tiembla: R.tiembla, tumbado: R.tumbado, zs: R.zs });
    /* la Copia */
    copiaDueloTN(put_, tf, P.x, P.z, P.o);
    /* la garrafa: en sus alas, por el aire (vacía) y en el suelo */
    if (R.garrafa) { const tl = -R.garrafa.rot / 1.9; put_(R.z - 1.4, () => garrafaTN(R.x + rd * (4 + 12 * tl), R.y + 50 - 8 * tl, R.z, 1, R.garrafa)); }
    if (garrafaVuela != null) { const g = dueArcoTN([K.TIRA - 12, 42, z2], K.GARRAFA, garrafaVuela, 34); put_(g[2] - 1, () => garrafaTN(g[0], g[1], g[2], 1, { rot: -1.9 - 2.812 * garrafaVuela, lleno: 0 })); }
    /* la goma: de la mano de Lina a las alas de Ramiro, contra el plástico (se gasta), y la miga */
    { const L = TNV.MIRAN.lina;
      if (tf >= M.lanza && tf < M.coge) { const u = seg(tf, M.lanza, M.coge), g = dueArcoTN([L[0] + 16, 40, L[1]], [K.SALTO - 14, 62, z2], u, 95); put_(g[2] - 2, () => gomaGastaTN(g[0], g[1], g[2], 1.25, 0, { rot: u * 9 })); }
      else if (tf >= M.coge && tf < M.frota[0]) put_(R.z - 2.4, () => gomaGastaTN(R.x - 15, R.y + (tf < M.coge + .22 ? 34 : 27), R.z, 1.25, 0, { rot: PI / 2 }));
      else if (tf >= M.frota[0] && tf < S.soloE + .3) { const u = seg(tf, M.frota[0], M.frota[1]), fr = R.frota, enCarta = tf < M.frota[1] + .1, gx = enCarta ? P.canto - 7 + (fr ? 2.5 * Math.sin(tf * 31) : 0) : R.x - 16, gy = enCarta ? 33 + (fr ? 6 * Math.sin(tf * 19) : 0) : 27;
        put_(R.z - 2.4, () => gomaGastaTN(gx, gy, R.z, enCarta ? 1.25 : 2.2, u, { rot: PI / 2 + (fr ? .18 * Math.sin(tf * 23) : 0), dir: -1 })); } }
    /* la fedora, por el aire */
    if (tf >= g3.vuelta && tf < g3.sombrero) { const [ax, ay] = dueAlaTN(), h = dueArcoTN([K.CAE3 + ax, ay, z2], K.SOMB, sombU, 80); put_(h[2] - 1, () => sombreroTN(h[0], h[1], h[2], -sombU * TAU * 1.5)); }
    /* los efectos, por delante de todo */
    put_(-900, () => { const cz = P.z;
      /* cada golpe de Ramiro rebota: ¡BOING! en el canto de la cartulina */
      for (const g of [g1, g2, g3]) { if (tf < g.ida - .1 || tf > g.ida + 1.2) continue; const dir = g === g3 ? 1 : -1, bx = (g === g3 ? K.DENTRO[0] : c0x) + dir * 27.5, bz = g === g3 ? z2 : z1; boingTN(tf, g.boing, bx, g === g1 ? 34 : 28, bz, g === g3 ? 1.15 : 1); }
      /* el mismo golpe, de vuelta: ese sí llega */
      impactoTN(tf, g1.vuelta, K.G1X + 6, 40, z1, 1, { txt: '¡PAF!' }); impactoTN(tf, g2.vuelta, K.G2C + 6, 30, z1, 1.1, { txt: '¡ZAS!' }); impactoTN(tf, g3.vuelta, K.CAE3 + 8, 30, z2, 1.25, { txt: '¡¡ZAS!!' });
      if (R.vuela) estelaTN(tf, ...R.vuela);
      impactoTN(tf, g2.cae, K.PALE_R[0], 30, K.PALE_R[2], 1.2, { txt: '¡CRAC!', col: '#ffd84a' }); impactoTN(tf, g3.cae, K.MAQ[0], 32, K.MAQ[1], 1.2, { txt: '¡CLONC!', col: '#dfe4ee' });
      /* el agua: toda, en arco, contra el plástico; no moja */
      if (typeof aguaGarrafaTN === 'function') aguaGarrafaTN(tf, A.lanza, [K.TIRA - 26, 46, z2], [K.AGUA[0] + 28, 34, z2], { dur: A.chof - A.lanza, arco: 22 });
      if (tf >= A.chof && tf < A.chof + .7) dueOnoTN('¡CHOF!', tf, A.chof, K.AGUA[0] + 34, 66, z2, { col: '#bfeaff', dur: .7, k: 1.05, rot: -.08, bote: true, sube: 8 });
      /* la goma contra el plástico: ¡ÑIIIC! */
      M.frotes.forEach(([a, d], i) => nicLineasTN(tf, a, K.DENTRO[0] + 21, 30, z2, i ? .6 : 1, { dur: d, dir: -1, txt: '¡ÑIIIC!' }));
      /* la esquina de la Copia contra el ala del sombrero: ñic */
      nicLineasTN(tf, T.nic3, K.MIGA - 10, 38, z2, .8, { dur: .55, dir: 1, txt: 'ñic' });
      /* la esquina: ¡tic! cuando se despega; unas rayitas cuando la aprieta contra el dispensador */
      { const ex = V.CALOR[0] + 27.5; if (tf >= E.tic && tf < E.tic + .8) { dueOnoTN('¡tic!', tf, E.tic, ex + 5, 60, V.CALOR[1], { col: '#eaf6ff', dur: .8, k: .2, rot: -.1, sube: 2 }); nicLineasTN(tf, E.tic, ex - 2, 57, V.CALOR[1], .28, { dur: .3, dir: 1 }); }
        nicLineasTN(tf, E.pared - .02, K.PARED[0] + 34, 55, K.PARED[1], .4, { dur: .4, dir: -1 }); }
      /* junto a la boca caliente de la máquina, el aire tiembla */
      if (pCalor && typeof calorTN === 'function') { const kc = sm(seg(t, E.calor - .6, E.calor + .3)) * (1 - sm(seg(t, E.pared, E.pared + .6))); if (kc > .02) { calorTN(t, V.CALOR[0] + 6, 58, V.CALOR[1] + 2, .9 * kc); calorTN(t, V.CALOR[0] + 34, 50, V.CALOR[1] + 2, .7 * kc); } }
      void cz; });
  } });
  postFx(t, { tone: K.TONO, vig: K.VIG });
  /* ----- líneas de velocidad y marcador ----- */
  if (R.lineas) dueLineasTN(t, R.lineas * .8, R.vuela ? -1 : rd);
  { const a = Math.min(seg(t, S.guardia, S.guardia + .4), 1 - seg(t, c.i1 - .45, c.i1 - .05)) + Math.min(seg(t, S.rodilla, S.rodilla + .4), 1 - seg(t, c.j2 - .4, c.j2 - .04));
    if (a > .01 && typeof hudDueloTN === 'function') hudDueloTN(t, { ...dueVidaTN(t, T), c: 1, a: clamp(a) }); }
  /* la caja de diálogo, siempre abajo: arriba está el marcador */
  for (const k of ['ramiro', 'copia', 'lina', 'duplex', 'b48', 'blas']) POS[k] = 0; }
