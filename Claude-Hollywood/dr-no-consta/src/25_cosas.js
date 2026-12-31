/* =====================================================================
   DR. NO CONSTA · LAS COSAS: la utilería y los insertos de pantalla (agente H)
   Todo lleva el sufijo DN; las ayudas internas empiezan por «cos» (cos…DN) y lo que se guarda, en COS_DN. Reutiliza las ayudas de «Sin tiempo
   para marchitarse» (cosEnMT, cosInsMT, cosAbreMT, cosVeloMT, cosPapelMT, cosSelloMT, cosPlasticoMT, cosOpMT, cosGiraMT, COS_LIGA_MT), las de
   «Solo para tus votos» (urCartonSV, urTintaSV, urBoliSV, urCeloSV, LIGA_SV), las de «Operación Tóner» (plFundaTN, plTumbadoTN, plFaseTN) y el
   cubo de cinc del puesto (cosRamosMT().vacio). En el mundo, `y` es la ALTURA en cm (hacia arriba) y (x, y, z) es el punto de apoyo (el centro
   de la base); `o.k` escala, `o.a` alfa. Quien no lleva `t` en la firma lee el tiempo de `o.t` o de T_TP. Todo es función de t; nada guarda
   estado entre cuadros. Sin ctx.filter, sin capas de luz, sin multiply. Lo que se pinta una vez (la orden, la ficha, el frente de la caja, el
   ramo prensado, las tintas corridas, la fedora, los sellos, las firmas) se pinta en la carga (LOAD_MO).

   LOS INSERTOS (después de postFx; k = H / 1000; o.x, o.y: el centro, 0…1; o.k: tamaño (o o.w: ancho en milésimas del alto); o.rot; o.a;
   o.t0: entra en ese instante, en tres décimas; o.velo 0…1: oscurece lo de detrás). Devuelven su caja { x, y, w, h, rot, a } en px.
   · ordenPantDN(t, o) → la caja más { u, firma: [x, y] (el centro de la línea de firma, px), escrito: [x, y] (el centro de lo escrito a mano),
       punta: [x, y] | null (la del boli, mientras escribe) }. LA IMAGEN CLAVE: la orden de servicio en papel de Sinergia (A4 apaisado),
       plastificada: SINERGIA S.A. · ORDEN N.º 1 · DIRECCIÓN · ORDEN DE SERVICIO · «OPERACIÓN TÓNER» · «Trabajo en cola n.º 1: COPIAR ALMAGRE»
       (a máquina) · «(1 copia. Gris. Ordenada. Sin sonrisas.)» · las casillas EFECTO [JUEVES 18] [8:00] y PRIORIDAD ☒ INMEDIATA ☐ NORMAL ·
       «SE LANZA CON LA FIRMA DE DIRECCIÓN. SIN FIRMA, ESPERA.» · la línea de firma con la firma de la Reserva (a boli negro: «Dr.» y un garabato
       que se queda plano) y su sello gris «DIRECCIÓN DE RESERVA · 9 FEB».
       o.firmada (0…1: la Reserva firmando; 1 de serie; con 1 está también el sello) ·
       o.blanca (0…1): la firma y el sello se quedan en blanco desde dentro, de golpe: hasta .28 tiemblan y se desdoblan como una fotocopia mala;
         de .28 a .62 una barra de luz de fotocopiadora los borra de izquierda a derecha; desde .62, en blanco (solo queda el surco del boli, muy
         flojo). Lo que escribe la Copia después va SOBRE el plástico, en azul ·
       o.tacha (instante, o { t0, dur: .55 }): una raya de boli, ida y vuelta, sobre «COPIAR ALMAGRE» ·
       o.escribe ([tA, tB], o tA): debajo, a mano, con letra torpe de quien escribe por primera vez, «COPIAR ALMAGRE:» (empieza en tA) y «LAS
         TORRIJAS» (empieza en tB), letra a letra (o.cps: 4.4 letras por segundo). Sin dar, tA = fin de la tachadura + .35 y tB = cuando acaba la
         primera parte + .7. o.texto (['COPIAR ALMAGRE:', 'LAS TORRIJAS']) ·
       o.firma2 (instante, o { t0, dur: 1.3, txt: 'Dirección', sello: .3 (lo que tarda el sello después de la firma; false: sin sello) }): la firma
         nueva, «Dirección», en azul, y el sello morado COMPULSADA, que cae de golpe donde estaba el de la Reserva. o.sello2 (instante: el sello,
         suelto) · o.boli (false: sin bolígrafo) · o.plastico (false) · o.brillo · o.fondo (true | 0…1: la mesa gris detrás, opaca).
       Ej. (el prólogo, `mesa`): ordenPantDN(t, { t0: S.mesa + .4, velo: .5 })
       Ej. (el epílogo): ordenPantDN(t, { t0: S.tacha - .6, velo: .5, blanca: 1, tacha: S.tacha, escribe: [S.tacha + 1, S.torrijas], firma2: S.firma })
       Ej. (la firma que se borra, si se quiere ver): ordenPantDN(t, { blanca: seg(t, S.mira, S.mira + 1) })
   · fichaPantDN(t, o). La hermana de la de Tequila (fichaPantMQ): la ficha de Rejilla, gris, plastificada: SINERGIA S.A. · CIUDAD REJILLA ·
       MOD. EX-1 · N.º 2.048 · la FOTO de la Copia en pixel (su cartulina, salida doble: es un duplicado) · «DUPLICADO» en grande · «Interesada:
       Ramiro Lagos (copia)» · «Motivo: no pueden constar dos» · «Observaciones: el clavel no consta» · «Destino: el siete (sale 6:30)» · y el
       sello EXPULSADA. o.sello (instante: el sello cae de golpe y la ficha da un respingo; sin dar, ya está; false: sin sello), o.velo, o.brillo.
       Ej.: fichaPantDN(t, { t0: S.sello - .5, sello: S.sello + .3, velo: .5 })

   LA UTILERÍA EN EL MUNDO (se leen a plano medio, 3–5 px por cm)
   · folioDN(t, x, y, z, o) → { x, y, z, posado, visible }. Un folio (21 × 29,7 cm × k) en el suelo, de plano. o.cae (instante: cae desde o.alto
       (150 cm) planeando, de lado a lado, en o.dur (1,5 s), y se posa; antes no se ve, salvo con o.antes) · o.moja (instante: en o.mojaDur (1 s)
       se empapa: se oscurece, se transparenta, la tinta del que era la copia se le corre en chorretones y aureolas y se arruga; deja el suelo
       mojado alrededor) · o.mojado (0…1, fijo) · o.arruga (0…1, fijo: el contorno se encoge a picos, facetas y un bulto en medio) · o.tinta
       (false: mojado pero sin tinta) · o.rot (giro sobre el suelo) · o.vaiven (26 cm) · o.seed. Ordénalo por z.
       Ej. (el que cae): folioDN(t, x, 0, z, { cae: S.copia1 - 1.2 })   ·   (el que queda): folioDN(t, x, 0, z, { moja: S.chof })
   · cajaArchivoDN(t, x, y, z, o) → { x, y, z, boca: [x, y, z], abierta }. La caja de ARCHIVO de Rejilla (60 × 52 × 52 cm × k: o.ancho, o.alto,
       o.fondo), de cartón, con «ARCHIVO» ESTARCIDO en negro (con sus puentes y la niebla del spray), la cinta de embalar, «ESTE LADO ARRIBA» y la
       etiqueta «CONTENIDO: CARMEN (ORIGINAL)» con un sellito rojo NO CONSTA (o.etiqueta). o.dentro (true | 0…1: alguien dentro: tiembla a rachas,
       da saltitos, la solapa de delante se levanta y asoma una mano que saluda; o.asoma: 'mano' (de serie) | 'cabeza' (lo de arriba del sprite:
       el brote de Carmen), o.quien ('carmen': de su color sale la mano)) · o.abre (instante: las cuatro solapas se abren en .4 s) · o.cierra
       (instante: se cierran en .35 s, con su porrazo; sin o.abre, antes está abierta) · o.abierta (0…1, fijo) · o.y (en brazos: sin sombra).
       Ordénala por z − 26 × k. Quien sale de dentro lo pinta la escena desde `boca`.
       Ej.: put_(cz - 26, () => cajaArchivoDN(t, cx, 0, cz, { cierra: S.caja + .6, dentro: t > S.caja + 1 && t < S.abre, abre: S.abre }))
   · clavelesPlastDN(x, y, z, o) → { top: [x, y, z] }. El ramo del puesto de Carmen, PLASTIFICADO: siete claveles prensados (rojos, blancos y
       rosas) con su verde y su lazo de rafia, aplastados en una funda (40 × 52 cm × k) sobre cartulina blanca, con la banda de brillo que la
       recorre, dos destellos que titilan y la pegatina «PLASTIFICADO · NO REGAR». De cara a cámara, de pie: (x, y, z) es el pie. o.cubo (true: de
       pie dentro de un cubo de cinc vacío, el del puesto) · o.plastifica (instante: la funda baja sobre el ramo en .6 s) · o.u (0…1, fijo; 1) ·
       o.rot (.04: lo que se inclina) · o.brillo · o.t, o.k, o.a. Ej.: clavelesPlastDN(m[0], m[1], m[2] - 4, { plastifica: S.plastifica + .5, k: .8 })
   · sombreroEspejoDN(x, y, z, o) → { copa: [x, y, z], tapado }. La fedora de Ramiro (la de su sprite, en pixel y con su paleta) boca abajo en
       el suelo, tapando el espejo de bolsillo: (x, y, z) es el espejo. o.tapa (instante: el sombrero baja en .4 s desde o.de ([x, y, z]: la mano
       de Ramiro; de serie, a su lado y a 46 cm) y se posa con un aplastón y un poco de polvo; por debajo del ala se escapa la luz del espejo y
       se apaga en un segundo y medio. Antes de bajar, solo el espejo, tumbado y con su destello; con o.de, el sombrero se ve ya en la mano) ·
       sin o.tapa, el sombrero ya está puesto · o.espejo (false: sin espejo) · o.k. Ej.: sombreroEspejoDN(ex, 0, ez, { tapa: S.tapa })
   · ordenMesaDN(x, y, z, o): la misma orden, tumbada en la mesa (A4 apaisado × k), plastificada, con el boli pegado con celo a su derecha.
       Acepta lo de ordenPantDN (firmada, blanca, tacha, escribe, firma2…) y o.rot (.08), o.boli (false), o.brillo. Para la planta 100:
       cienMT(t, { orden: false, items: put_ => put_(MESA_Z - r - 1, () => ordenMesaDN(ox, top, oz, { k: 1.6, blanca: 1 })) }).
   · tamponDN(x, y, z, o) → { mango: [x, y, z] }. El tampón de la Reserva (8 × 11 cm × k): pomo, cuerpo y goma entintada. (x, y, z) es la goma.
       o.alza (cm por encima del apoyo), o.golpe (instante: baja de golpe y sube), o.tinta ([r, g, b]).

   LO QUE CUESTA: ver el informe del agente H (se mide con dist/h_coste.js → dist/capturas/h_coste.txt).
   ===================================================================== */
const COS_DN = {};
const COS_TIN_DN = { boli: [26, 44, 150], reserva: [30, 32, 44], selloR: [62, 66, 92], morado: [98, 60, 160], expulsa: [62, 64, 78] };

/* ===================================================================== LA LETRA ===================================================================== */
/* lo que le faltaba a la letra ligada (la de urEscribeSV y cosLigaMT) para firmar «Dirección» y «Dr.»: la D, la e, la n y un garabato que se
   queda plano (~). Las tildes y los puntos van al final, como los de las íes */
const COS_LIGA_DN = {
  D: { w: 1.42, p: [[.26, 0], [.24, .9], [.26, 1.86], [.52, 2.04], [.94, 1.86], [1.17, 1.3], [1.12, .6], [.86, .16], [.5, 0], [.2, .06], [.08, .22], [.36, .26], [.86, .12], [1.42, .14]] },
  e: { w: .86, p: [[.1, .36], [.46, .56], [.64, .84], [.5, 1.0], [.26, .86], [.14, .5], [.24, .1], [.48, 0], [.86, .14]] },
  n: { w: 1.02, p: [[.12, .55], [.22, .97], [.27, .5], [.27, .03], [.34, .62], [.52, 1.0], [.68, .56], [.7, .08], [1.02, .14]] },
  '~': { w: 6.6, p: (() => { const P = [[0, .5]]; for (let i = 1; i <= 13; i++) { const f = i / 13, A = .75 * Math.pow(1 - f, 1.3); P.push([f * 4.6, .36 + (i % 2 ? A : -A * .55)]); } P.push([5.6, .3], [6.6, .32]); return P; })() } };
const COS_TILDE_DN = { 'ó': 'o', 'í': 'i', 'é': 'e', 'á': 'a' };
/* el trazo de un texto con esa letra: { T: [{ S: [[x, y]…], L: largo acumulado }], marcas: [[x, y, 'i' | 'a' (tilde) | 'p' (punto)]], w, len } */
function cosLigaDN(txt) { const K = COS_DN.liga || (COS_DN.liga = {}); if (K[txt]) return K[txt]; const T = [], marcas = []; let cur = null, x = 0, alto = false;
  const G = ch => COS_LIGA_DN[ch] || (typeof COS_LIGA_MT !== 'undefined' && COS_LIGA_MT[ch]) || (typeof LIGA_SV !== 'undefined' && LIGA_SV[ch]) || null, cierra = () => { if (cur && cur.length > 1) T.push(cur); cur = null; };
  for (const c0 of txt) { const ch = COS_TILDE_DN[c0] || c0;
    if (ch === '.') { cierra(); marcas.push([x + .16, .08, 'p']); x += .46; alto = false; continue; }
    const gl = G(ch); if (!gl) { cierra(); x += .62; alto = false; continue; }
    if (gl.suelto) { cierra(); cur = gl.p.map(([px, py]) => [x + px + py * .2, py]); cierra(); x += gl.w; alto = false; continue; }
    let pts = gl.p; if (alto && cur) { let i = 0; while (i < pts.length - 2 && pts[i][1] < .6) i++; pts = pts.slice(i); } if (!cur) cur = [];
    for (const [px, py] of pts) cur.push([x + px + py * .2, py]);
    if (COS_TILDE_DN[c0]) marcas.push([x + gl.w * .42 + 1.32 * .2, 1.32, 'a']); else if (ch === 'i') marcas.push([x + .33 + 1.52 * .2, 1.52, 'i']);
    x += gl.w; alto = !!gl.alto; }
  cierra(); let len = 0; const R = T.map(P => { const S = [], n = P.length; for (let i = 0; i < n - 1; i++) { const p0 = P[Math.max(0, i - 1)], p1 = P[i], p2 = P[i + 1], p3 = P[Math.min(n - 1, i + 2)];
      for (let j = 0; j < 8; j++) { const u = j / 8, u2 = u * u, u3 = u2 * u, q = d => .5 * (2 * p1[d] + (p2[d] - p0[d]) * u + (2 * p0[d] - 5 * p1[d] + 4 * p2[d] - p3[d]) * u2 + (3 * p1[d] - p0[d] - 3 * p2[d] + p3[d]) * u3); S.push([q(0), q(1)]); } }
    S.push(P[n - 1]); const L = [len]; for (let i = 1; i < S.length; i++) { len += Math.hypot(S[i][0] - S[i - 1][0], S[i][1] - S[i - 1][1]); L.push(len); } return { S, L }; });
  return K[txt] = { T: R, marcas, w: x + .2, len }; }
/* firma txt hasta la fracción u desde x, con la línea base en y y la altura de la x en `em`; el último 7 %, las marcas. o.col, o.lw, o.alfa,
   o.temblor (px: un pulso que duda). Devuelve la punta [x, y, alto] */
function cosFirmaDN(g, txt, x, y, em, u = 1, o = {}) { const T = cosLigaDN(txt), nm = T.marcas.length, fr = nm ? .93 : 1, d = clamp(u / fr) * T.len, lw = o.lw ?? Math.max(1, em * .085), tb = o.temblor ?? 0; let tip = [x, y, 0];
  const pt = (S, i) => [x + S[i][0] * em + (tb ? Math.sin(i * .37 + S[i][0] * 3.1) * tb : 0), y - S[i][1] * em + (tb ? Math.cos(i * .29 + S[i][1] * 2.3) * tb : 0)];
  g.save(); g.lineCap = 'round'; g.lineJoin = 'round'; g.strokeStyle = g.fillStyle = cssc(o.col || COS_TIN_DN.reserva, o.alfa ?? .95); g.lineWidth = lw;
  for (const { S, L } of T.T) { if (L[0] >= d) break; let q = pt(S, 0); g.beginPath(); g.moveTo(q[0], q[1]); tip = [q[0], q[1], 0];
    for (let i = 1; i < S.length; i++) { const p = pt(S, i); if (L[i] > d) { const f = (d - L[i - 1]) / (L[i] - L[i - 1] || 1); tip = [lerp(q[0], p[0], f), lerp(q[1], p[1], f), 0]; g.lineTo(tip[0], tip[1]); break; } g.lineTo(p[0], p[1]); q = p; tip = [p[0], p[1], 0]; }
    g.stroke(); }
  if (nm && u > fr) { const e = clamp((u - fr) / (1 - fr)) * nm;
    T.marcas.forEach(([mx, my, tipo], i) => { const f = clamp((e - i) / .7); if (f <= 0) return; const X = x + mx * em, Y = y - my * em;
      if (tipo === 'a') { g.beginPath(); g.moveTo(X, Y); g.lineTo(X + .3 * em * f, Y - .38 * em * f); g.stroke(); } else { g.beginPath(); g.arc(X, Y, lw * .7, 0, TAU); g.fill(); }
      if (f < 1) tip = [X, Y, Math.sin(f * PI) * em * .4]; }); }
  g.restore(); return tip; }
/* LA LETRA TORPE de la Copia, que escribe a mano por primera vez: mayúsculas de boli, cada una con su cuerpo, su giro y su sitio (unas suben,
   otras bajan, y la línea se le cae hacia la derecha) y alguna repasada dos veces. La composición va en caché por texto y cuerpo */
function cosTorpeLayDN(txt, px) { const K = COS_DN.torpe || (COS_DN.torpe = {}), key = txt + '|' + px; if (K[key]) return K[key];
  const g = COS_DN.medir || (COS_DN.medir = mk(4, 4).getContext('2d')), L = [], sd = txt.length * 7 + 3; let x = 0;
  [...txt].forEach((ch, i) => { const f = Math.round(px * (1 + (hsh(i, sd) - .5) * .28)); g.font = `700 ${f}px "Caveat", cursive`; const w = g.measureText(ch).width;
    L.push({ ch, f, x, dy: (hsh(i, sd + 1) - .5) * px * .17 + i * px * .012, rot: (hsh(i, sd + 2) - .5) * .24, w, re: ch !== ' ' && hsh(i, sd + 3) < .17 });
    x += w * (1 + (hsh(i, sd + 4) - .4) * .24) + px * .05; });
  return K[key] = { L, w: x }; }
/* escribe txt con esa letra; rev(i) (0…1) es lo que lleva escrito la letra i. o.centro, o.max, o.rot, o.gordo. Devuelve { punta, ult, w } (ult: el
   final de la última letra entera) */
function cosTorpeDN(g, txt, x, y, px, rev, col, o = {}) { const Ly = cosTorpeLayDN(txt, px), kx = o.max ? Math.min(1, o.max / Ly.w) : 1, x0 = o.centro ? x - Ly.w * kx / 2 : x; let punta = null, ult = null;
  g.save(); g.lineJoin = 'round'; g.lineCap = 'round'; g.textBaseline = 'alphabetic'; g.textAlign = 'left'; g.fillStyle = g.strokeStyle = cssc(col, .93);
  Ly.L.forEach((q, i) => { if (q.ch === ' ') return; const f = clamp(rev(i)); if (f <= 0) return; const X = x0 + q.x * kx, Y = y + q.dy;
    g.save(); g.translate(X, Y); g.rotate(q.rot + (o.rot ?? 0)); g.scale(kx, 1); g.font = `700 ${q.f}px "Caveat", cursive`;
    if (f < 1) { g.beginPath(); g.rect(-q.f * .25, -q.f * 1.25, q.f * .25 + q.w * f, q.f * 1.7); g.clip(); }
    g.lineWidth = q.f * (o.gordo ?? .04); g.fillText(q.ch, 0, 0); g.strokeText(q.ch, 0, 0); if (q.re && f >= 1) { g.globalAlpha *= .5; g.fillText(q.ch, q.f * .035, -q.f * .025); }
    g.restore(); if (f < 1) punta = [X + q.w * kx * f, Y - q.f * .28]; else ult = [X + q.w * kx, Y - q.f * .1]; });
  g.restore(); return { punta, ult, w: Ly.w * kx, x0 }; }
/* un sello de dos líneas (doble recuadro, las dos en gordo y una raya entre ellas), pintado una vez */
function cosSelloDN(l1, l2, col) { const K = COS_DN.sellos || (COS_DN.sellos = {}), key = l1 + '|' + l2 + '|' + col.join(); if (K[key]) return K[key]; const w = 640, h = 250, c = mk(w, h), g = c.getContext('2d'), r = mulberry32(l1.length * 131 + l2.length * 17 + col[2]);
  const pinta = () => { g.lineJoin = 'round'; g.strokeStyle = g.fillStyle = cssc(col, .93); g.lineWidth = h * .05; g.beginPath(); g.roundRect(h * .05, h * .05, w - h * .1, h * .9, h * .08); g.stroke(); g.lineWidth = h * .016; g.beginPath(); g.roundRect(h * .13, h * .13, w - h * .26, h * .74, h * .035); g.stroke();
    g.textAlign = 'center'; g.textBaseline = 'middle'; const lin = (s, yy, px) => { g.font = `${px}px "Bebas Neue", sans-serif`; const tw = g.measureText(s).width, kx = Math.min(1.15, (w - h * .5) / tw); g.save(); g.translate(w / 2, yy); g.scale(kx, 1); g.fillText(s, 0, 0); g.restore(); };
    lin(l1, h * .37, h * .29); g.fillRect(w * .22, h * .545, w * .56, h * .014); lin(l2, h * .7, h * .27); };
  g.save(); g.globalAlpha = .2; g.translate(h * .012, -h * .014); pinta(); g.restore(); pinta(); if (typeof urTintaSV === 'function') urTintaSV(g, w, h, r, 1);
  return K[key] = c; }
/* un sello que cae de golpe en (x, y) del contexto: e = (t − t0); llega grande, se asienta y rebota un pelo */
function cosGolpeSelloDN(g, S, x, y, tw, rot, ag, al = .92) { if (ag < 0) return; const e = clamp(ag / .12), sc = lerp(1.8, 1, e * e) * (1 + (ag > .12 && ag < .3 ? Math.sin((ag - .12) / .18 * PI) * .03 : 0)), th = tw * S.height / S.width;
  g.save(); g.translate(x, y); g.rotate(rot); g.scale(sc, sc); g.globalAlpha *= clamp(e * 2.4) * al; g.drawImage(S, -tw / 2, -th / 2, tw, th); g.restore(); }

/* ===================================================================== LA ORDEN ===================================================================== */
/* EL PAPEL DE LA ORDEN (1400 × 990: un A4 apaisado, el de la circular de Sinergia), pintado una vez. c.tacha = { x0, x1, y, px } (lo de a máquina),
   c.escrito = { x, y, px } (donde se escribe a mano), c.firma = [x0, x1, y] (la línea), c.sello = [x, y] */
function cosOrdenDN() { if (COS_DN.orden) return COS_DN.orden; const Wc = 1400, Hc = 990, [c, g] = cosPapelMT(Wc, Hc, [236, 237, 234], 4040), tin = 'rgb(48,50,62)', gris = 'rgb(116,118,130)', r = mulberry32(4041);
  const BEB = px => `${px}px "Bebas Neue", sans-serif`, MONO = (px, b = true) => `${b ? '700 ' : ''}${px}px "Space Mono", monospace`;
  g.textBaseline = 'alphabetic'; g.textAlign = 'left'; g.fillStyle = tin; g.font = BEB(88); g.fillText('SINERGIA S.A.', 64, 122); g.font = MONO(21); g.fillText('TORRE CENTRAL · CIUDAD REJILLA', 67, 154);
  g.lineWidth = 5; g.strokeStyle = tin; g.strokeRect(1004, 52, 332, 102); g.textAlign = 'center'; g.font = MONO(33); g.fillText('ORDEN N.º 1', 1170, 104, 304); g.font = MONO(17, false); g.fillStyle = gris; g.fillText('EN COLA: 1 DE 1', 1170, 136, 304);
  g.fillStyle = tin; g.fillRect(64, 180, 1272, 6);
  g.font = MONO(30); g.fillText('D I R E C C I Ó N', 700, 232); g.font = MONO(22, false); g.fillStyle = gris; g.fillText('O R D E N   D E   S E R V I C I O', 700, 270); g.fillStyle = tin;
  { const s = 'OPERACIÓN TÓNER'; g.font = BEB(100); const px = Math.min(134, 1180 / g.measureText(s).width * 100); g.font = BEB(px); g.fillText(s, 700, 404); }
  g.fillRect(64, 420, 1272, 6); g.fillRect(64, 432, 1272, 2);
  g.textAlign = 'left'; g.font = MONO(22); g.fillText('Trabajo en cola n.º 1:', 96, 478);
  /* a máquina: cada letra con su altura y su carga de tinta (la misma máquina que en «Operación Tóner») */
  const TP = { s: 'COPIAR ALMAGRE', px: 62, y: 540 }; g.font = MONO(TP.px); const cw = g.measureText('M').width, tx0 = 700 - cw * TP.s.length / 2; { let xx = tx0; for (const ch of TP.s) { g.fillStyle = `rgba(36,38,52,${.8 + r() * .2})`; g.fillText(ch, xx + (r() - .5) * 1.6, TP.y + (r() - .5) * 2.8); if (r() < .3) { g.fillStyle = 'rgba(36,38,52,.3)'; g.fillText(ch, xx + .9, TP.y + .6); } xx += cw; } }
  g.textAlign = 'center'; g.fillStyle = gris; g.font = MONO(19, false); g.fillText('(1 copia. Gris. Ordenada. Sin sonrisas.)', 700, 580, 1100);
  /* las casillas */ g.textAlign = 'left'; g.fillStyle = tin; g.font = MONO(22); g.fillText('EFECTO:', 96, 738);
  const casilla = (x, y, w, h, txt) => { g.strokeStyle = tin; g.lineWidth = 2.6; g.strokeRect(x, y, w, h); g.font = MONO(28); g.fillStyle = 'rgba(36,38,52,.92)'; g.textAlign = 'center'; g.fillText(txt, x + w / 2 + (r() - .5) * 2, y + h * .72, w - 12); g.textAlign = 'left'; };
  casilla(224, 700, 250, 52, 'JUEVES 18'); casilla(490, 700, 124, 52, '8:00');
  g.fillStyle = tin; g.font = MONO(22); g.fillText('PRIORIDAD:', 700, 738);
  const cruz = (x, y, s, on, txt) => { g.strokeStyle = tin; g.lineWidth = 2.6; g.strokeRect(x, y, s, s); if (on) { g.lineWidth = 4; g.strokeStyle = 'rgba(36,38,52,.9)'; g.beginPath(); g.moveTo(x + 6, y + 6); g.lineTo(x + s - 6, y + s - 6); g.moveTo(x + s - 6, y + 6); g.lineTo(x + 6, y + s - 6); g.stroke(); } g.fillStyle = tin; g.font = MONO(21); g.fillText(txt, x + s + 10, y + s - 6); };
  cruz(860, 712, 30, true, 'INMEDIATA'); cruz(1080, 712, 30, false, 'NORMAL');
  g.textAlign = 'center'; g.fillStyle = gris; g.font = MONO(17); g.fillText('SE LANZA CON LA FIRMA DE DIRECCIÓN. SIN FIRMA, ESPERA.', 700, 788, 1240);
  g.fillStyle = tin; g.fillRect(64, 804, 1272, 5);
  g.textAlign = 'left'; g.font = MONO(29); g.fillText('Firma de Dirección:', 96, 896); g.fillRect(444, 900, 560, 3.6); g.font = MONO(16, false); g.fillStyle = gris; g.fillText('(firma y sello de quien manda)', 560, 926);
  g.fillStyle = tin; g.font = MONO(18, false); g.fillText('Mod. O-2 · Cúmplase · NO DOBLAR', 96, 962);
  /* unas motas de fotocopia y el canto */ for (let i = 0; i < 80; i++) { g.fillStyle = `rgba(40,42,54,${.05 + r() * .12})`; g.fillRect(r() * Wc, r() * Hc, 1 + r() * 2.2, 1 + r() * 1.6); } g.fillStyle = 'rgba(40,42,54,.05)'; g.fillRect(0, 0, 9, Hc);
  c.tacha = { x0: tx0, x1: tx0 + cw * TP.s.length, y: TP.y, px: TP.px }; c.escrito = { x: 700, y: 656, px: 68 }; c.firma = [444, 1004, 900]; c.sello = [1180, 858];
  return COS_DN.orden = c; }
const COS_ORDEN_DN = { firma: 'Dr. ~', em: 33 };
/* lo del PAPEL (debajo del plástico): la firma de la Reserva y su sello, que con o.blanca se quedan en blanco. En px del lienzo de la orden */
function cosOrdenPapelDN(g, t, o, C) { const fi = clamp(cosOpMT(o.firmada, 1)), b = clamp(cosOpMT(o.blanca, 0)); if (fi <= 0) return;
  const fx = C.firma[0] + 30, fy = C.firma[2] - 8, em = COS_ORDEN_DN.em, F = COS_ORDEN_DN.firma, [sx, sy] = C.sello;
  const tinta = (dx, dy, al) => { g.save(); g.translate(dx, dy); cosFirmaDN(g, F, fx, fy, em, fi, { col: COS_TIN_DN.reserva, lw: 3.6, alfa: .95 * al }); if (fi >= 1) { const S = cosSelloDN('DIRECCIÓN DE RESERVA', '· 9 FEB ·', COS_TIN_DN.selloR), tw = 300, th = tw * S.height / S.width; g.translate(sx, sy); g.rotate(-.09); g.globalAlpha *= al * .92; g.drawImage(S, -tw / 2, -th / 2, tw, th); } g.restore(); };
  if (b <= 0) { tinta(0, 0, 1); return; }
  /* tiembla y se desdobla, como una fotocopia mal hecha */ if (b < .28) { const q = Math.sin(b / .28 * PI * .5), j = (Math.sin(t * 93) * .5 + .5 * Math.sign(Math.sin(t * 31))) * 18 * q, k = Math.cos(t * 71) * 6 * q; tinta(j, k * .5, .55); tinta(-j * .7, -k, .55); return; }
  /* la barra de luz de la fotocopiadora la borra de izquierda a derecha */ if (b < .62) { const p = (b - .28) / .34, xw = lerp(fx - 60, sx + 190, sm(p)); g.save(); g.beginPath(); g.rect(xw, fy - 170, 2000, 280); g.clip(); tinta(0, 0, 1); g.restore();
    const gr = g.createLinearGradient(xw - 120, 0, xw + 20, 0); gr.addColorStop(0, 'rgba(214,250,226,0)'); gr.addColorStop(.7, 'rgba(214,252,228,.7)'); gr.addColorStop(.86, 'rgba(250,255,252,1)'); gr.addColorStop(1, 'rgba(250,255,252,0)'); g.fillStyle = gr; g.fillRect(xw - 120, fy - 168, 140, 278); return; }
  /* en blanco: solo queda el surco del boli, que no se borra */ g.save(); g.translate(1.4, 1.6); cosFirmaDN(g, F, fx, fy, em, 1, { col: [255, 255, 255], lw: 3.4, alfa: .42 }); g.restore(); cosFirmaDN(g, F, fx, fy, em, 1, { col: [110, 112, 122], lw: 2.2, alfa: .07 }); }
/* lo de BOLI (sobre el plástico): la tachadura, lo escrito, la firma nueva y el sello COMPULSADA. Devuelve la punta del boli (px del lienzo) o null */
function cosOrdenBoliDN(g, t, o, C) { const az = COS_TIN_DN.boli; let punta = null;
  const T = o.tacha == null || o.tacha === false ? null : typeof o.tacha === 'object' ? o.tacha : { t0: o.tacha }, tDur = T ? T.dur ?? .55 : 0;
  if (T && t >= T.t0) { const e = clamp((t - T.t0) / tDur), { x0, x1, y, px } = C.tacha, xa = x0 - 22, xb = x1 + 24, yy = y - px * .34, n = 32, ne = Math.max(1, Math.round(n * e));
    g.save(); g.lineCap = 'round'; g.lineJoin = 'round'; g.strokeStyle = cssc(az, .95); g.lineWidth = 7.5; g.beginPath();
    for (let i = 0; i <= ne; i++) { const f = Math.min(e, i / n), ida = f < .62, ff = ida ? f / .62 : (f - .62) / .38, X = ida ? lerp(xa, xb, ff) : lerp(xb, xa + 46, ff), Y = yy + (ida ? -5 + ff * 8 : 7 + ff * 6) + Math.sin(f * 23) * 2.4; i ? g.lineTo(X, Y) : g.moveTo(X, Y); if (i === ne && e < 1) punta = [X, Y]; }
    g.stroke(); g.restore(); }
  /* lo escrito debajo, a mano, letra a letra */ let E = o.escribe; if (E == null && T) E = T.t0 + tDur + .35;
  if (E != null && E !== false) { const tx = o.texto || ['COPIAR ALMAGRE:', 'LAS TORRIJAS'], cps = o.cps ?? 4.4, tA = Array.isArray(E) ? E[0] : E, n1 = tx[0].replace(/ /g, '').length, tB = Array.isArray(E) && E.length > 1 ? E[1] : tA + n1 / cps + .7, st = [];
    let tt = tA; for (const ch of tx[0]) { st.push(tt); tt += ch === ' ' ? .5 / cps : 1 / cps; } st.push(Math.min(tt, tB)); tt = Math.max(tB, tt); for (const ch of tx[1]) { st.push(tt); tt += ch === ' ' ? .5 / cps : 1 / cps; }
    const fin = st[st.length - 1] + .8 / cps;
    if (t >= tA) { const Q = cosTorpeDN(g, tx.join(' '), C.escrito.x, C.escrito.y, C.escrito.px, i => (t - st[i]) * cps / .8, az, { centro: true, max: 1190, rot: .012 }); if (t < fin) punta = Q.punta || Q.ult || punta; } }
  /* la firma nueva y el sello */ const F2 = o.firma2 == null || o.firma2 === false ? null : typeof o.firma2 === 'object' ? o.firma2 : { t0: o.firma2 }, fDur = F2 ? F2.dur ?? 1.3 : 0;
  if (F2 && t >= F2.t0) { const f = clamp((t - F2.t0) / fDur), tp = cosFirmaDN(g, F2.txt ?? 'Dirección', C.firma[0] + 44, C.firma[2] - 8, 34, f, { col: az, lw: 3.8, temblor: 1.2 }); if (f > 0 && f < 1) punta = [tp[0], tp[1] - (tp[2] || 0)]; }
  const ts2 = o.sello2 != null ? o.sello2 : F2 && F2.sello !== false ? F2.t0 + fDur + (F2.sello ?? .3) : null;
  if (ts2 != null && ts2 !== false && t >= ts2) cosGolpeSelloDN(g, cosSelloMT('COMPULSADA', COS_TIN_DN.morado), C.sello[0] - 6, C.sello[1] - 6, 330, -.06, t - ts2, .95);
  return punta; }
/* LA ORDEN, EN PANTALLA (ver la cabecera) */
function ordenPantDN(t, o = {}) { const C = cosOrdenDN(), R = cosInsMT(t, o, 1240, C.height / C.width, -.012);
  if (o.fondo) { const af = clamp(typeof o.fondo === 'number' ? o.fondo : 1) * clamp(o.fondoA ?? o.a ?? 1); if (af > .005) { ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = af; ctx.fillStyle = 'rgb(54,56,63)'; ctx.fillRect(0, 0, W, H);
      for (const sx of [0, 1]) { const x0 = sx ? W * .8 : 0, gr = ctx.createLinearGradient(sx ? W : 0, 0, sx ? W * .8 : W * .2, 0); gr.addColorStop(0, 'rgba(12,12,17,.8)'); gr.addColorStop(1, 'rgba(12,12,17,0)'); ctx.fillStyle = gr; ctx.fillRect(x0, 0, W * .2, H); } ctx.restore(); T0(); } }
  const u = R.w / C.width; R.u = u; R.punta = null; R.firma = cosGiraMT(R, ((C.firma[0] + C.firma[1]) / 2 - C.width / 2) * u, (C.firma[2] - C.height / 2) * u); R.escrito = cosGiraMT(R, (C.escrito.x - C.width / 2) * u, (C.escrito.y - C.height / 2) * u); if (R.a <= .01) return R;
  if (o.velo) cosVeloMT(R.a * cosOpMT(o.velo, .5));
  let punta = null; const enPapel = (g, f) => { g.save(); g.scale(u, u); g.translate(-C.width / 2, -C.height / 2); const v = f(g); g.restore(); return v; };
  const dentro = g => { g.fillStyle = 'rgba(14,18,34,.3)'; g.fillRect(-R.w / 2 + R.w * .008, -R.h / 2 + R.w * .011, R.w, R.h); g.drawImage(C, -R.w / 2, -R.h / 2, R.w, R.h); enPapel(g, q => cosOrdenPapelDN(q, t, o, C)); };
  const encima = g => { punta = enPapel(g, q => cosOrdenBoliDN(q, t, o, C)); };
  cosAbreMT(R); const m = R.w * .03;
  if (o.plastico !== false) cosPlasticoMT(ctx, R.w + 2 * m, R.h + 2 * m, { t, a: R.a, sombra: .42, leche: .16, cel: R.w / 40, m, brillo: o.brillo, cada: 6.2, fase: .55, dentro, encima });
  else { ctx.fillStyle = 'rgba(8,8,16,.4)'; ctx.fillRect(-R.w / 2 + 12 * R.k, -R.h / 2 + 16 * R.k, R.w, R.h); dentro(ctx); encima(ctx); }
  if (punta && o.boli !== false && typeof urBoliSV === 'function') enPapel(ctx, q => urBoliSV(q, punta[0], punta[1], .74, 1.35, { alto: 0, L: 430 }));
  ctx.restore(); T0(); if (punta) R.punta = cosGiraMT(R, (punta[0] - C.width / 2) * u, (punta[1] - C.height / 2) * u); return R; }
/* LA ORDEN EN LA MESA (ver la cabecera) */
function ordenMesaDN(x, y, z, o = {}) { const t = o.t ?? T_TP, C = cosOrdenDN(), k = o.k ?? 1, w = 29.7 * k, d = 21 * k, m = 1.4 * k, a = o.a ?? 1; if (a <= .01 || typeof plTumbadoTN !== 'function') return;
  plTumbadoTN(x, (y || 0) + .3, z, w + 2 * m + (o.boli !== false ? 5 * k : 0), d + 2 * m, o.rot ?? .08, (wp, dp, S) => { const fw = (w + 2 * m) * S, u = w * S / C.width; ctx.globalAlpha = a; ctx.save(); ctx.translate(fw / 2, dp / 2);
    const dentro = g => { g.drawImage(C, -w / 2 * S, -d / 2 * S, w * S, d * S); g.save(); g.scale(u, u); g.translate(-C.width / 2, -C.height / 2); cosOrdenPapelDN(g, t, o, C); cosOrdenBoliDN(g, t, o, C); g.restore(); };
    if (typeof plFundaTN === 'function') plFundaTN(ctx, fw, dp, { t, fase: typeof plFaseTN === 'function' ? plFaseTN(x, z) : 0, a, brillo: o.brillo, sombra: .3, cel: 1.1 * k * S, dentro }); else dentro(ctx);
    ctx.restore();
    if (o.boli !== false && typeof urBoliSV === 'function') { const bx = fw + 1.6 * k * S, sc = 15.5 * k * S / 430; urBoliSV(ctx, bx, dp * .82, -PI / 2 + .03, sc); if (typeof urCeloSV === 'function') { urCeloSV(ctx, bx - 1.4 * k * S, dp * .7, 6.4 * k * S, 2 * k * S, .1); urCeloSV(ctx, bx - 1.4 * k * S, dp * .45, 6.4 * k * S, 2 * k * S, -.08); } } }); }

/* ===================================================================== LA FICHA ===================================================================== */
/* LA FICHA DE EXPULSIÓN DE LA COPIA (1100 × 760), en gris: la hermana de la de Tequila (cosFichaMQ). Pintada una vez */
function cosFichaDN() { if (COS_DN.ficha) return COS_DN.ficha; const Wc = 1100, Hc = 760, [c, g] = cosPapelMT(Wc, Hc, [234, 235, 232], 3801), tin = 'rgb(46,48,60)', gris = 'rgb(118,120,132)', r = mulberry32(3802), BEB = px => `${px}px "Bebas Neue", sans-serif`;
  g.textBaseline = 'alphabetic'; g.textAlign = 'left'; g.fillStyle = tin; g.font = BEB(70); g.fillText('SINERGIA S.A.', 54, 100); g.font = '700 19px "Space Mono", monospace'; g.fillText('CIUDAD REJILLA · PLANTA 100', 57, 130);
  g.lineWidth = 4; g.strokeStyle = tin; g.strokeRect(806, 44, 246, 86); g.textAlign = 'center'; g.font = '700 25px "Space Mono", monospace'; g.fillText('MOD. EX-1', 929, 82); g.font = '17px "Space Mono", monospace'; g.fillText('N.º 2.048', 929, 112); g.fillRect(54, 152, 998, 5);
  /* la cuadrícula de fondo, muy suave (es de Rejilla) */ g.strokeStyle = 'rgba(80,84,96,.06)'; g.lineWidth = 1; g.beginPath(); for (let x = 54; x < 1054; x += 28) { g.moveTo(x, 170); g.lineTo(x, 718); } for (let y = 170; y < 720; y += 28) { g.moveTo(54, y); g.lineTo(1052, y); } g.stroke();
  /* la foto de la interesada: su cartulina, con ella en gris y el sellito en la esquina, SALIDA DOBLE (es un duplicado) */ { const fx = 60, fy = 186, fw = 270, fh = 320, F = mk(54, 64), q = F.getContext('2d'); q.fillStyle = 'rgb(188,190,196)'; q.fillRect(0, 0, 54, 64); q.fillStyle = 'rgb(164,166,174)'; q.fillRect(0, 46, 54, 18);
    q.fillStyle = 'rgb(140,142,150)'; q.beginPath(); q.roundRect(9, 9, 40, 54, 4); q.fill(); q.fillStyle = 'rgb(238,239,242)'; q.beginPath(); q.roundRect(7, 7, 40, 54, 4); q.fill(); q.fillStyle = 'rgb(255,255,255)'; q.fillRect(9, 9, 2, 14);
    let S = null; try { S = typeof copiaTonerSV === 'function' ? copiaTonerSV({ spy: true, shades: true }) : typeof copiaCanvas === 'function' ? copiaCanvas({ spy: true, shades: true }, 0) : null; } catch (e) { S = null; }
    if (S && S.width) { const D = S.getContext('2d').getImageData(0, 0, S.width, S.height).data; let x0 = S.width, x1 = 0, y0 = S.height, y1 = 0; for (let y = 0; y < S.height; y++) for (let x = 0; x < S.width; x++) if (D[(y * S.width + x) * 4 + 3] > 10) { if (x < x0) x0 = x; if (x > x1) x1 = x; if (y < y0) y0 = y; if (y > y1) y1 = y; }
      const bw = x1 - x0 + 1, bh = y1 - y0 + 1, s = Math.max(1, Math.floor(Math.min(36 / bw, 48 / bh))), dx = Math.round(27 - bw * s / 2), dy = Math.round(57 - bh * s); q.imageSmoothingEnabled = false;
      q.globalAlpha = .32; q.drawImage(S, x0, y0, bw, bh, dx + 3, dy - 1, bw * s, bh * s); q.globalAlpha = 1; q.drawImage(S, x0, y0, bw, bh, dx, dy, bw * s, bh * s); }
    else { const px = (x, y, w, h, v) => { q.fillStyle = `rgb(${v},${v},${v + 4})`; q.fillRect(x, y, w, h); }; for (const [ox, al] of [[3, .32], [0, 1]]) { q.globalAlpha = al; px(18 + ox, 14, 18, 6, 60); px(14 + ox, 20, 26, 3, 50); px(17 + ox, 23, 20, 14, 170); px(13 + ox, 37, 28, 20, 130); px(31 + ox, 28, 8, 3, 210); } q.globalAlpha = 1; }
    q.fillStyle = 'rgb(84,86,98)'; q.fillRect(35, 52, 10, 4); q.fillStyle = 'rgb(210,212,218)'; q.fillRect(36, 53, 8, 1);
    { const Dd = q.getImageData(0, 0, 54, 64), d = Dd.data; for (let i = 0; i < d.length; i += 4) { const v = d[i] * .3 + d[i + 1] * .59 + d[i + 2] * .11; d[i] = v; d[i + 1] = v; d[i + 2] = v + 3; } q.putImageData(Dd, 0, 0); }
    g.fillStyle = 'rgba(30,30,40,.25)'; g.fillRect(fx + 6, fy + 8, fw, fh); g.imageSmoothingEnabled = false; g.drawImage(F, fx, fy, fw, fh); g.imageSmoothingEnabled = true; g.strokeStyle = tin; g.lineWidth = 3; g.strokeRect(fx, fy, fw, fh);
    g.font = '15px "Space Mono", monospace'; g.fillStyle = gris; g.textAlign = 'center'; g.fillText('FOTO DE LA INTERESADA', fx + fw / 2, fy + fh + 30); }
  /* DUPLICADO */ g.textAlign = 'left'; g.fillStyle = tin; g.font = BEB(178); g.fillText('DUPLICADO', 372, 324, 676);
  /* los campos: a máquina */ const campo = (lab, val, y, px = 44) => { g.font = '24px "Space Mono", monospace'; g.fillStyle = gris; g.fillText(lab, 376, y); const lw = g.measureText(lab).width; g.font = `700 ${px}px "Space Mono", monospace`; g.fillStyle = tin; g.fillText(val, 376 + lw + 16, y + 2, 1040 - (376 + lw + 16)); g.fillStyle = 'rgba(46,48,60,.35)'; g.fillRect(376 + lw + 10, y + 12, 1040 - (376 + lw + 10), 2); };
  campo('Interesada:', 'Ramiro Lagos (copia)', 400, 36); campo('Motivo:', 'no pueden constar dos', 478, 36);
  g.font = '24px "Space Mono", monospace'; g.fillStyle = gris; g.fillText('Observaciones:', 376, 556); g.font = '700 44px "Space Mono", monospace'; g.fillStyle = tin; g.fillText('el clavel no consta', 376, 616, 664); g.fillStyle = 'rgba(46,48,60,.35)'; g.fillRect(376, 628, 664, 2);
  g.fillRect(54, 664, 998, 3); g.font = '700 21px "Space Mono", monospace'; g.fillStyle = tin; g.fillText('Destino:', 60, 708); g.font = '21px "Space Mono", monospace'; g.fillText('el siete (sale 6:30)', 182, 708);
  g.fillStyle = gris; g.font = '16px "Space Mono", monospace'; g.fillText('Mod. EX-1 · Plastifíquese · NO DOBLAR', 60, 740); g.textAlign = 'right'; g.fillText('Expide: Dirección de Reserva', 1046, 740);
  for (let i = 0; i < 60; i++) { g.fillStyle = `rgba(40,42,54,${.05 + r() * .12})`; g.fillRect(r() * Wc, r() * Hc, 1 + r() * 2.2, 1 + r() * 1.6); }
  return COS_DN.ficha = c; }
/* LA FICHA, EN PANTALLA (ver la cabecera) */
function fichaPantDN(t, o = {}) { const C = cosFichaDN(), R = cosInsMT(t, { y: .54, ...o }, 800, C.height / C.width, -.02); if (R.a <= .01) return R;
  const ts = o.sello === false ? null : o.sello, sin = o.sello === false, ag = ts == null ? 9 : t - ts;
  /* el respingo del golpe */ if (ag > .1 && ag < .6) R.y += Math.sin((ag - .1) / .5 * PI * 3) * Math.exp(-(ag - .1) * 7) * 5 * R.k;
  if (o.velo) cosVeloMT(R.a * cosOpMT(o.velo, .5));
  cosAbreMT(R); const m = R.w * .035;
  const dentro = g => { g.fillStyle = 'rgba(14,18,34,.3)'; g.fillRect(-R.w / 2 + R.w * .008, -R.h / 2 + R.w * .011, R.w, R.h); g.drawImage(C, -R.w / 2, -R.h / 2, R.w, R.h); };
  const encima = g => { if (sin || ag < 0) return; cosGolpeSelloDN(g, cosSelloMT('EXPULSADA', COS_TIN_DN.expulsa, '★ SINERGIA S.A. · DIRECCIÓN DE RESERVA ★'), R.w * .28, R.h * .405, R.w * .33, -.12, ts == null ? 9 : ag); };
  cosPlasticoMT(ctx, R.w + 2 * m, R.h + 2 * m, { t, a: R.a, sombra: .42, leche: .16, cel: R.w / 40, m, brillo: o.brillo, cada: 5.6, fase: .2, dentro, encima });
  ctx.restore(); T0(); return R; }

/* ===================================================================== EL FOLIO ===================================================================== */
/* la tinta corrida de un folio mojado (210 × 297: un px por mm): lo que era una persona en gris, deshecho en una mancha de cabeza y cuerpo,
   con chorretones, aureolas de agua y motas de tóner. Tres, pintadas una vez */
function cosFolioTintaDN(i) { const K = COS_DN.tinta || (COS_DN.tinta = []); i = ((i % 3) + 3) % 3; if (K[i]) return K[i]; const c = mk(210, 297), g = c.getContext('2d'), r = mulberry32(5100 + i * 7); g.lineCap = 'round';
  const blob = (x, y, rx, ry, al) => { g.save(); g.translate(x, y); g.scale(1, ry / rx); const gr = g.createRadialGradient(0, 0, rx * .1, 0, 0, rx); gr.addColorStop(0, `rgba(70,72,82,${al})`); gr.addColorStop(.7, `rgba(84,86,96,${al * .7})`); gr.addColorStop(1, 'rgba(90,92,102,0)'); g.fillStyle = gr; g.beginPath(); g.arc(0, 0, rx, 0, TAU); g.fill(); g.restore(); };
  const cx = 100 + (r() - .5) * 30; blob(cx, 78, 36, 34, .55); blob(cx + 4, 160, 56, 70, .5); blob(cx - 30, 150, 18, 40, .3); blob(cx + 40, 150, 18, 40, .3);
  /* chorretones */ for (let j = 0; j < 16; j++) { const x = cx + (r() - .5) * 110, y0 = 60 + r() * 120, L = 40 + r() * 110, w = 2 + r() * 6; const gr = g.createLinearGradient(0, y0, 0, y0 + L); gr.addColorStop(0, `rgba(64,66,78,${.35 + r() * .3})`); gr.addColorStop(1, 'rgba(64,66,78,0)'); g.strokeStyle = gr; g.lineWidth = w; g.beginPath(); g.moveTo(x, y0); g.quadraticCurveTo(x + (r() - .5) * 10, y0 + L * .5, x + (r() - .5) * 8, y0 + L); g.stroke(); g.fillStyle = `rgba(64,66,78,${.2 + r() * .2})`; g.beginPath(); g.arc(x, y0 + L * .86, w * .7, 0, TAU); g.fill(); }
  /* las aureolas: el borde donde se secó el agua */ for (let j = 0; j < 5; j++) { g.strokeStyle = `rgba(80,82,96,${.1 + r() * .14})`; g.lineWidth = 1 + r() * 2; g.beginPath(); g.ellipse(cx + (r() - .5) * 60, 130 + (r() - .5) * 120, 40 + r() * 50, 50 + r() * 60, r() * .6, 0, TAU); g.stroke(); }
  /* motas de tóner y las rayas que quedan */ for (let j = 0; j < 220; j++) { g.fillStyle = `rgba(50,52,62,${.1 + r() * .3})`; g.fillRect(r() * 210, r() * 297, 1 + r() * 2.4, 1 + r() * 1.4); } for (let j = 0; j < 7; j++) { g.fillStyle = 'rgba(70,72,84,.12)'; g.fillRect(0, 20 + r() * 260, 210, 2 + r() * 2); }
  return K[i] = c; }
/* el folio en el aire: dos medias hojas que se doblan un poco, giradas, planeando de lado a lado (q: 0…1 de la caída) */
function cosFolioVuelaDN(t, x, Y, z, w, d, q, o, sd) { const alto = o.alto ?? 150, ph = sd * .37, amp = (o.vaiven ?? 26) * (1 - q), h = Y + alto * (1 - q) + Math.sin(q * PI) * 6 * (1 - q), X = x + amp * Math.sin(q * PI * 2.3 + ph), Z = z + (1 - q) * Math.sin(q * PI * 1.7 + ph) * 8;
  const roll = (1 - q) * .95 * Math.cos(q * PI * 2.3 + ph), pitch = (1 - q) * .5 * Math.sin(q * PI * 3.1 + ph * 2), yaw = (o.rot ?? 0) + (1 - q) * 1.2 * Math.sin(ph + q * 2), bend = .2 * Math.sin(q * PI * 4 + ph) * (1 - q * .6);
  const cr = Math.cos(roll), sr = Math.sin(roll), cp = Math.cos(pitch), sp = Math.sin(pitch), cy = Math.cos(yaw), sy = Math.sin(yaw);
  const P = (lx, lz) => { let px = lx, py = Math.abs(lx) / (w / 2) * bend * w * .5, pz = lz; [px, py] = [px * cr - py * sr, px * sr + py * cr]; [py, pz] = [py * cp - pz * sp, py * sp + pz * cp]; [px, pz] = [px * cy - pz * sy, px * sy + pz * cy]; return [X + px, -(h + py), Z + pz]; };
  /* la sombra en el suelo: más nítida cuanto más cerca */ { const hf = clamp((h - Y) / alto), rx = w * .62 * (1 + hf * .8), rz = d * .45 * (1 + hf * .6), Pl = poly3(Array.from({ length: 12 }, (_, i) => { const an = i / 12 * TAU; return [X + Math.cos(an) * rx, -Y - .2, Z + Math.sin(an) * rz]; })); if (Pl) { ctx.fillStyle = `rgba(30,28,40,${.24 * (1 - hf * .75) * (o.a ?? 1)})`; ctx.fill(Pl); } }
  const L = [[P(-w / 2, -d / 2), P(0, -d / 2), P(0, d / 2), P(-w / 2, d / 2)], [P(0, -d / 2), P(w / 2, -d / 2), P(w / 2, d / 2), P(0, d / 2)]].map(Q => ({ Q, z: (Q[0][2] + Q[2][2]) / 2 })).sort((a, b) => b.z - a.z);
  ctx.save(); ctx.globalAlpha = o.a ?? 1; ctx.lineJoin = 'round';
  for (const { Q } of L) { const ux = Q[1][0] - Q[0][0], uy = Q[1][1] - Q[0][1], uz = Q[1][2] - Q[0][2], vx = Q[3][0] - Q[0][0], vy = Q[3][1] - Q[0][1], vz = Q[3][2] - Q[0][2], nx = uy * vz - uz * vy, ny = uz * vx - ux * vz, nz = ux * vy - uy * vx, nl = Math.hypot(nx, ny, nz) || 1;
    const lu = clamp(.42 + .5 * Math.abs(ny / nl) + .12 * (nx / nl)), Pl = poly3(Q); if (!Pl) continue; ctx.fillStyle = cssc(mixc([150, 152, 162], [252, 252, 248], lu)); ctx.fill(Pl); ctx.strokeStyle = 'rgba(70,72,88,.5)'; ctx.lineWidth = Math.max(.6 / U, .35 * PS(Z)); ctx.stroke(Pl); }
  ctx.restore(); return { x: X, y: h, z: Z }; }
/* el contorno del folio en el suelo (px del plano tumbado: wp × dp), encogido a picos con la arruga */
function cosFolioBordeDN(wp, dp, ar, sd) { const n = 20, P = []; for (let i = 0; i < n; i++) { const f = i / n * 4, lado = Math.floor(f), v = f - lado, [bx, by] = lado === 0 ? [v * wp, 0] : lado === 1 ? [wp, v * dp] : lado === 2 ? [(1 - v) * wp, dp] : [0, (1 - v) * dp];
    const tir = ar * (.1 + .22 * hsh(i, sd)) * (i % 2 ? 1 : .45), cx = wp / 2, cy = dp / 2; P.push([lerp(bx, cx, tir), lerp(by, cy, tir)]); } return P; }
/* EL FOLIO (ver la cabecera) */
function folioDN(t, x, y, z, o = {}) { const k = o.k ?? 1, w = 21 * k, d = 29.7 * k, Y = y || 0, sd = o.seed ?? Math.floor(hsh(x * .013 + 3.1, z * .007) * 997), R = { x, y: Y, z, posado: true, visible: true };
  if (o.cae != null) { const dur = o.dur ?? 1.5, q = (t - o.cae) / dur; if (q < 0 && !o.antes) { R.posado = false; R.visible = false; return R; } if (q < 1) { R.posado = false; if (z - CAM.z < 20) return R; const V = cosFolioVuelaDN(t, x, Y, z, w, d, clamp(q), o, sd); R.x = V.x; R.y = V.y; R.z = V.z; return R; } }
  if (z - CAM.z < 20 || typeof plTumbadoTN !== 'function') return R;
  const mj = o.moja != null ? (t >= o.moja ? sm(clamp((t - o.moja) / (o.mojaDur ?? 1))) : 0) : clamp(cosOpMT(o.mojado, 0)), ar = o.arruga != null ? clamp(+o.arruga) : o.moja != null ? .72 * mj : 0, tin = o.tinta !== false && mj > 0, a = o.a ?? 1;
  const papel = mixc([248, 248, 244], [178, 182, 188], mj);
  plTumbadoTN(x, Y + .15, z, w, d, o.rot ?? 0, (wp, dp) => { ctx.globalAlpha = a;
    /* el suelo mojado alrededor */ if (mj > .01) { ctx.fillStyle = `rgba(34,40,58,${.2 * mj})`; ctx.beginPath(); ctx.ellipse(wp / 2, dp / 2, wp * (.5 + .32 * mj), dp * (.5 + .22 * mj), .2, 0, TAU); ctx.fill(); ctx.fillStyle = `rgba(220,232,250,${.1 * mj})`; ctx.beginPath(); ctx.ellipse(wp * .38, dp * .3, wp * .3, dp * .08, -.3, 0, TAU); ctx.fill(); }
    const B = cosFolioBordeDN(wp, dp, ar, sd), path = () => { ctx.beginPath(); B.forEach(([px, py], i) => i ? ctx.lineTo(px, py) : ctx.moveTo(px, py)); ctx.closePath(); };
    ctx.fillStyle = 'rgba(30,28,40,.25)'; ctx.save(); ctx.translate(wp * .03, dp * .03); path(); ctx.fill(); ctx.restore();
    path(); ctx.fillStyle = cssc(papel, 1 - .14 * mj); ctx.fill();
    ctx.save(); path(); ctx.clip();
    /* las facetas de la arruga */ if (ar > .02) for (let i = 0; i < B.length; i++) { const p = B[i], q = B[(i + 1) % B.length], c0 = [wp / 2 + (hsh(i, sd + 9) - .5) * wp * .2, dp / 2 + (hsh(i, sd + 8) - .5) * dp * .2]; ctx.fillStyle = hsh(i, sd + 5) < .5 ? `rgba(255,255,255,${.3 * ar})` : `rgba(70,72,90,${.2 * ar})`; ctx.beginPath(); ctx.moveTo(c0[0], c0[1]); ctx.lineTo(p[0], p[1]); ctx.lineTo(q[0], q[1]); ctx.closePath(); ctx.fill(); }
    if (tin) { ctx.globalAlpha = a * .85 * mj; ctx.drawImage(cosFolioTintaDN(sd), 0, 0, wp, dp); ctx.globalAlpha = a; }
    ctx.restore(); path(); ctx.strokeStyle = `rgba(70,72,88,${.4 + .2 * mj})`; ctx.lineWidth = Math.max(.6, wp * .012); ctx.stroke(); });
  /* el bulto de en medio, de cara: lo arrugado se lee también con la cámara rasante */ if (ar > .2 && typeof cosEnMT === 'function') { const hb = (1.6 + 5.5 * ar) * (1 - .5 * mj), wb = w * (.78 - .22 * ar);
    cosEnMT(x, Y, z, { a, k: 1, rot: 0 }, g => { const n = 9, T = []; for (let i = 0; i <= n; i++) { const f = i / n, e = Math.sin(f * PI); T.push([(f - .5) * wb, -(e * hb * (.65 + .55 * hsh(i, sd + 2))) - .2]); }
      g.beginPath(); g.moveTo(-wb / 2, .4); T.forEach(([px, py]) => g.lineTo(px, py)); g.lineTo(wb / 2, .4); g.closePath(); g.fillStyle = cssc(papel); g.fill();
      for (let i = 0; i < n; i++) { const p = T[i], q = T[i + 1], b = [lerp(p[0], q[0], .5) + (hsh(i, sd + 4) - .5) * 2, .3]; g.fillStyle = i % 2 ? `rgba(255,255,255,${.38 - .2 * mj})` : `rgba(66,70,88,${.22 + .1 * mj})`; g.beginPath(); g.moveTo(p[0], p[1]); g.lineTo(q[0], q[1]); g.lineTo(b[0], b[1]); g.closePath(); g.fill(); }
      if (tin) { g.strokeStyle = `rgba(60,62,76,${.5 * mj})`; g.lineWidth = .45; for (let i = 1; i < n; i += 2) { const p = T[i]; g.beginPath(); g.moveTo(p[0], p[1] + .4); g.lineTo(p[0] + .3, .2); g.stroke(); } }
      g.beginPath(); g.moveTo(-wb / 2, .4); T.forEach(([px, py]) => g.lineTo(px, py)); g.lineTo(wb / 2, .4); g.strokeStyle = 'rgba(70,72,88,.55)'; g.lineWidth = .3; g.stroke(); }); }
  return R; }

/* ===================================================================== LA CAJA DE ARCHIVO ===================================================================== */
/* el frente de la caja (w × h cm, 8 px por cm): cartón, la cinta de embalar, ARCHIVO estarcido en negro (la niebla del spray y los puentes de la
   plantilla), ESTE LADO ARRIBA y la etiqueta del contenido con su sellito rojo NO CONSTA. Una vez por etiqueta y tamaño */
function cosCajaFrenteDN(etq, w = 60, h = 52) { const K = COS_DN.cajas || (COS_DN.cajas = {}), key = etq + '|' + w + '|' + h; if (K[key]) return K[key]; const D = 8, T = tex(w, h, D), g = T.g, r = mulberry32(etq.length * 37 + 11);
  urCartonSV(g, 0, 0, w, h, 700 + etq.length, [196, 150, 96]);
  g.fillStyle = 'rgba(92,62,30,.3)'; g.fillRect(0, 7.6, w, .35); g.fillStyle = 'rgba(255,236,200,.25)'; g.fillRect(0, 8, w, .3); g.fillStyle = 'rgba(226,210,160,.75)'; g.fillRect(w / 2 - 3.5, 0, 7, 12); g.fillStyle = 'rgba(255,250,226,.3)'; g.fillRect(w / 2 - 3.5, 0, 1.4, 12);
  /* ARCHIVO */ { const L = mk(w * D, h * D), q = L.getContext('2d'), txt = 'ARCHIVO', px = h * .33, yb = h * .6; q.scale(D, D); q.font = `${px}px "Bebas Neue", sans-serif`; q.textBaseline = 'alphabetic'; q.textAlign = 'left';
    const ws = [...txt].map(ch => q.measureText(ch).width), sp = px * .16, tw = ws.reduce((s, v) => s + v, 0) + sp * (txt.length - 1), kx = Math.min(1.25, w * .84 / tw), X0 = w / 2 - tw * kx / 2, xs = []; let xx = X0; ws.forEach(v => { xs.push(xx); xx += (v + sp) * kx; });
    const letras = () => { [...txt].forEach((ch, i) => { q.save(); q.translate(xs[i], yb); q.scale(kx, 1); q.fillText(ch, 0, 0); q.restore(); }); };
    q.fillStyle = 'rgba(26,24,28,.5)'; q.shadowColor = 'rgba(26,24,28,.55)'; q.shadowBlur = px * .22 * D; letras(); q.shadowBlur = 0; q.shadowColor = 'transparent'; q.fillStyle = 'rgba(24,22,26,.92)'; letras();
    /* los puentes de la plantilla */ q.globalCompositeOperation = 'destination-out'; [...txt].forEach((ch, i) => { const cx = xs[i] + ws[i] * kx / 2; if (ch === 'I') q.fillRect(xs[i] - 1, yb - px * .38, ws[i] * kx + 2, px * .07); else q.fillRect(cx - px * .035, yb - px * .8, px * .07, px * .85); });
    /* la niebla, a motas */ q.globalCompositeOperation = 'source-over'; for (let i = 0; i < 700; i++) { const x = X0 + r() * tw * kx, y = yb - px * .85 + r() * px * 1.05; q.fillStyle = `rgba(24,22,26,${.08 + r() * .22})`; q.fillRect(x, y, .15 + r() * .3, .15 + r() * .3); }
    g.globalAlpha = .9; g.drawImage(L, 0, 0, w, h); g.globalAlpha = 1; }
  /* ESTE LADO ARRIBA, impreso */ g.fillStyle = 'rgba(40,30,24,.7)'; g.font = `700 ${h * .04}px "Space Mono", monospace`; g.textAlign = 'right'; g.textBaseline = 'middle'; g.fillText('ESTE LADO ARRIBA', w - 2.6, 10.6); g.beginPath(); g.moveTo(w - 2.2 - h * .4, 9.4); g.lineTo(w - 2.2 - h * .4 + 1.2, 7.6); g.lineTo(w - 2.2 - h * .4 + 2.4, 9.4); g.fill();
  /* la etiqueta */ g.save(); g.translate(w * .4, h * .82); g.rotate(.015); g.fillStyle = 'rgba(60,40,20,.3)'; g.fillRect(-w * .33 + .4, -h * .085 + .4, w * .66, h * .17); g.fillStyle = 'rgb(248,246,238)'; g.fillRect(-w * .33, -h * .085, w * .66, h * .17);
    g.fillStyle = 'rgb(120,122,134)'; g.font = `700 ${h * .032}px "Space Mono", monospace`; g.textAlign = 'left'; g.fillText('CONTENIDO:', -w * .31, -h * .05); g.fillText('SINERGIA S.A. · ARCHIVO GENERAL', -w * .31, h * .065, w * .5);
    g.fillStyle = 'rgb(40,42,56)'; g.font = `700 ${h * .062}px "Space Mono", monospace`; g.textAlign = 'center'; g.fillText(etq, 0, h * .012, w * .62); g.restore();
  /* el sellito rojo */ g.save(); g.translate(w * .86, h * .8); g.rotate(-.2); g.strokeStyle = g.fillStyle = 'rgba(200,40,46,.85)'; g.lineWidth = .45; g.strokeRect(-5.6, -2.3, 11.2, 4.6); g.font = `${h * .07}px "Bebas Neue", sans-serif`; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('NO CONSTA', 0, .3, 10.4); g.restore();
  return K[key] = T; }
/* el color de alguien (el más frecuente de su sprite, sin el contorno ni los ojos), para la mano que asoma */
function cosColorDN(quien) { const K = COS_DN.color || (COS_DN.color = {}); if (K[quien]) return K[quien]; let col = [156, 70, 140];
  try { if (typeof ELENCO !== 'undefined' && ELENCO[quien] && typeof elencoCanvas === 'function') { const c = elencoCanvas(quien, {}), d = c.getContext('2d').getImageData(0, 0, c.width, c.height).data, N = new Map(); for (let i = 0; i < d.length; i += 4) { if (d[i + 3] < 200) continue; const l = d[i] + d[i + 1] + d[i + 2]; if (l < 160 || l > 700) continue; const key = d[i] + ',' + d[i + 1] + ',' + d[i + 2]; N.set(key, (N.get(key) || 0) + 1); } let best = 0; for (const [key, n] of N) if (n > best) { best = n; col = key.split(',').map(Number); } } } catch (e) { /* (el de Carmen) */ }
  return K[quien] = col; }
/* la mano que asoma (9 × 7 px), del color de quien está dentro */
const COS_MANO_DN = ['..K.K.K..', '.KCKCKCK.', '.KCKCKCK.', 'KKCCCCCK.', 'KCKCCCCK.', '.KCCCCK..', '..KCCK...'];
function cosManoDN(quien) { const K = COS_DN.mano || (COS_DN.mano = {}); if (K[quien]) return K[quien]; const C = cosColorDN(quien), pal = { K: typeof PXK !== 'undefined' ? PXK : [30, 24, 28], C }, c = mk(9, 7), g = c.getContext('2d');
  COS_MANO_DN.forEach((row, j) => [...row].forEach((ch, i) => { const col = pal[ch]; if (col) { g.fillStyle = cssc(col); g.fillRect(i, j, 1, 1); } })); g.fillStyle = cssc(shc(C, .25)); g.fillRect(3, 3, 1, 1); c.foot = 4; return K[quien] = c; }
/* lo abierta que está en t: o.abierta, y luego o.cierra (se cierra en .35 s) y o.abre (se abre en .4 s), en el orden en que pasen */
function cosAbiertaDN(t, o) { let ab = clamp(cosOpMT(o.abierta, o.cierra != null && (o.abre == null || o.cierra < o.abre) ? 1 : 0)); const ev = []; if (o.cierra != null) ev.push([o.cierra, 0, .35]); if (o.abre != null) ev.push([o.abre, 1, .4]); ev.sort((a, b) => a[0] - b[0]);
  for (const [t0, v, d] of ev) { if (t < t0) break; ab = lerp(ab, v, sm((t - t0) / d)); } return ab; }
/* las rachas de quien se revuelve dentro: 0…1, a golpes */
const cosRachaDN = (t, sd) => { const f = ((t / 1.35 + sd) % 1 + 1) % 1; return f < .5 ? Math.sin(f / .5 * PI) : 0; };
/* LA CAJA (ver la cabecera) */
function cajaArchivoDN(t, x, y, z, o = {}) { const k = o.k ?? 1, Y = y || 0, W0 = o.ancho ?? 60, H0 = o.alto ?? 52, hw = W0 / 2 * k, hd = (o.fondo ?? 52) / 2 * k, hh = H0 * k, z0 = z - hd, z1 = z + hd;
  const ab = cosAbiertaDN(t, o), dn = clamp(cosOpMT(o.dentro, 0)) * (1 - clamp(ab / .2)), rc = dn > 0 ? cosRachaDN(t, hsh(x * .01, z * .003)) : 0, ci = o.cierra == null ? -9 : t - o.cierra - .3, porrazo = ci >= 0 && ci < .6 ? Math.exp(-ci * 9) * Math.abs(Math.sin(ci * 30)) : 0;
  const sh = dn * rc * Math.sin(t * 47 + x) * 1.6 * k, sube = dn * rc * Math.max(0, Math.sin(t * 29)) * 1.5 * k + porrazo * 1.6 * k, xc = x + sh, Yb = Y + sube;
  const R = { x: xc, y: Y + hh, z, boca: [xc, Y + hh, z], abierta: ab }; if (z0 - CAM.z < 24) return R;
  const T = cosCajaFrenteDN(o.etiqueta ?? 'CARMEN (ORIGINAL)', W0, H0), Yt = -(Yb + hh), lw = Math.max(.6 / U, .3 * PS(z)), sf = Math.sin(ab * 2.2), cf = Math.cos(ab * 2.2);
  const Q = (pts, col) => { const P = poly3(pts); if (P) { ctx.fillStyle = col; ctx.fill(P); ctx.strokeStyle = 'rgba(96,66,36,.55)'; ctx.lineWidth = lw; ctx.stroke(P); } };
  if (Y < 1 && o.sombra !== false) sombraContacto(x - hw, x + hw, z0, z1, { r: 12, a: .42 });
  box3({ x0: xc - hw, x1: xc + hw, y0: Yt, y1: -Yb, z0, z1 }, { front: T, top: mixc([214, 172, 116], [54, 40, 30], ab), left: [160, 118, 72], right: [150, 110, 66], bottom: [120, 88, 54] });
  if (ab < .3 && CAM.y < Yt) { const P = poly3([[xc - 3.5 * k, Yt - .05, z0], [xc + 3.5 * k, Yt - .05, z0], [xc + 3.5 * k, Yt - .05, z1], [xc - 3.5 * k, Yt - .05, z1]]); if (P) { ctx.fillStyle = `rgba(230,214,170,${.9 * (1 - ab / .3)})`; ctx.fill(P); } }
  /* abierta: las solapas de atrás y de los lados, y la de delante, hacia cámara */
  if (ab > .02) { Q([[xc - hw, Yt, z1], [xc + hw, Yt, z1], [xc + hw - 2 * k, Yt - hd * sf, z1 - hd * cf], [xc - hw + 2 * k, Yt - hd * sf, z1 - hd * cf]], 'rgb(226,192,142)');
    for (const sg of [-1, 1]) Q([[xc + sg * hw, Yt, z0 + 1], [xc + sg * hw, Yt, z1 - 1], [xc + sg * (hw - hw * .52 * cf), Yt - hw * .52 * sf, z1 - 5 * k], [xc + sg * (hw - hw * .52 * cf), Yt - hw * .52 * sf, z0 + 5 * k]], sg < 0 ? 'rgb(190,150,98)' : 'rgb(172,132,84)');
    Q([[xc - hw, Yt, z0], [xc + hw, Yt, z0], [xc + hw - 2 * k, Yt - hd * sf, z0 + hd * cf], [xc - hw + 2 * k, Yt - hd * sf, z0 + hd * cf]], cssc(mixc([214, 172, 116], [232, 198, 148], sf))); return R; }
  /* alguien dentro: la solapa de delante se levanta a golpes y asoma una mano (o lo de arriba de la cabeza) */
  if (dn > 0) { const lev = rc * dn, fi = lev * .26;
    if (lev > .06 && typeof pxBlit === 'function') { const quien = o.quien ?? 'carmen', id = typeof ELENCO !== 'undefined' && ELENCO[quien] ? quien : null, cel = (id ? ELENCO[id].cell : 3.3) * k;
      if ((o.asoma ?? 'mano') === 'cabeza' && id) { const c = elencoCanvas(id, { wide: true }), cell = pxCell(id, z, k), peek = lev * 4.5, [fx, fy] = pxFoot(xc, Yb + hh + peek * cel - c.height * cel, z + 2 * k); pxBlit(c, fx, fy, cell, { crop: Math.min(c.height, Math.ceil(peek)) }); }
      else { const M = cosManoDN(quien), km = .6, cm = cel * km, cell = pxCell(id || 'ramiro', z, k * km * (id ? 1 : 3.3 / 2.6)), peek = lev * 8, [fx, fy] = pxFoot(xc - hw * .18 + Math.sin(t * 9) * 1.5 * k, Yb + hh + peek * cm - M.height * cm, z + 2 * k); pxBlit(M, fx, fy, cell, { crop: Math.min(M.height, Math.ceil(peek)), rot: Math.sin(t * 12) * .28 }); } }
    if (fi > .01) Q([[xc - hw, Yt, z0], [xc + hw, Yt, z0], [xc + hw - 2 * k, Yt - hd * Math.sin(fi), z0 + hd * Math.cos(fi)], [xc - hw + 2 * k, Yt - hd * Math.sin(fi), z0 + hd * Math.cos(fi)]], 'rgb(222,184,130)'); }
  return R; }

/* ===================================================================== LOS CLAVELES PLASTIFICADOS ===================================================================== */
/* el ramo prensado (44 × 58 cm, 6 px por cm) sobre su cartulina: siete claveles aplastados, el verde, el lazo de rafia y la pegatina. Una vez */
function cosRamoPlastDN() { if (COS_DN.ramo) return COS_DN.ramo; const D = 6, Wc = 44, Hc = 58, c = mk(Wc * D, Hc * D), g = c.getContext('2d'), r = mulberry32(6060); g.scale(D, D); g.lineCap = 'round'; g.lineJoin = 'round';
  /* la cartulina */ g.fillStyle = 'rgb(246,244,238)'; g.beginPath(); g.roundRect(.6, .6, Wc - 1.2, Hc - 1.2, 1.6); g.fill(); g.strokeStyle = 'rgba(150,150,160,.35)'; g.lineWidth = .25; g.stroke();
  const nudo = [21.5, 47.5], ROJO = [214, 30, 46], BLANCO = [250, 246, 238], ROSA = [240, 128, 160];
  const F = [[12.5, 15, ROJO], [22, 10.5, BLANCO], [31.5, 14.5, ROSA], [8.5, 25.5, ROSA], [18, 21.5, ROJO], [27.5, 22.5, BLANCO], [36, 26.5, ROJO]];
  /* helechos y hojas, por detrás */ for (let i = 0; i < 6; i++) { const an = -.9 + i * .36 + (r() - .5) * .1, L = 30 + r() * 10, tx = nudo[0] + Math.sin(an) * L, ty = nudo[1] - Math.cos(an) * L; g.strokeStyle = i % 2 ? 'rgb(58,120,72)' : 'rgb(84,148,86)'; g.lineWidth = .4; g.beginPath(); g.moveTo(nudo[0], nudo[1]); g.quadraticCurveTo(lerp(nudo[0], tx, .5) - Math.cos(an) * 2, lerp(nudo[1], ty, .5), tx, ty); g.stroke();
    g.lineWidth = .8; for (let j = 3; j < 12; j++) { const f = j / 12, px = lerp(nudo[0], tx, f), py = lerp(nudo[1], ty, f), l = 2.8 * (1 - f * .6); for (const sg of [-1, 1]) { g.beginPath(); g.moveTo(px, py); g.lineTo(px + Math.cos(an) * sg * l + Math.sin(an) * l * .5, py + Math.sin(an) * sg * l - Math.cos(an) * l * .5); g.stroke(); } } }
  /* los tallos, aplastados, y sus hojas estrechas */ for (const [fx, fy] of F) { g.strokeStyle = 'rgb(54,118,68)'; g.lineWidth = .7; g.beginPath(); g.moveTo(nudo[0] + (fx - nudo[0]) * .04, nudo[1]); g.quadraticCurveTo(lerp(nudo[0], fx, .55) + (r() - .5) * 2, lerp(nudo[1], fy, .55), fx, fy + 3); g.stroke();
    const mx = lerp(nudo[0], fx, .45), my = lerp(nudo[1], fy, .45), sg = fx < nudo[0] ? -1 : 1; g.fillStyle = 'rgb(96,152,104)'; g.beginPath(); g.moveTo(mx, my); g.quadraticCurveTo(mx + sg * 3.4, my - 2.4, mx + sg * 6, my - 5.6); g.quadraticCurveTo(mx + sg * 2.4, my - 1.4, mx, my); g.fill(); }
  /* los claveles prensados: rosetas planas, un poco más abiertas que de pie, con algún pétalo suelto aplastado */ const clavel = (cx, cy, rr, col, sd) => { g.fillStyle = 'rgb(84,150,88)'; g.beginPath(); g.moveTo(cx - 1.4, cy + 4.6); g.lineTo(cx + 1.4, cy + 4.6); g.lineTo(cx + 2.2, cy + 1.2); g.lineTo(cx - 2.2, cy + 1.2); g.closePath(); g.fill();
    const capa = (R2, cc, nn, ph) => { g.fillStyle = cssc(cc); g.beginPath(); for (let i = 0; i <= nn * 2; i++) { const an = i / (nn * 2) * TAU + ph, q = R2 * (i % 2 ? .8 : 1.05) * (1 + (hsh(i, sd) - .5) * .12); const px = cx + Math.cos(an) * q, py = cy + Math.sin(an) * q * .9; i ? g.lineTo(px, py) : g.moveTo(px, py); } g.closePath(); g.fill(); };
    const os = col[0] > 245 && col[1] > 240 ? -.28 : -.26; capa(rr, shc(col, os), 10, sd); capa(rr * .8, col, 9, sd + .4); capa(rr * .55, shc(col, .18), 7, sd + .9); capa(rr * .25, shc(col, .34), 4, sd);
    g.strokeStyle = cssc(shc(col, os - .12), .5); g.lineWidth = .18; for (let i = 0; i < 6; i++) { const an = i / 6 * TAU + sd; g.beginPath(); g.moveTo(cx + Math.cos(an) * rr * .3, cy + Math.sin(an) * rr * .27); g.lineTo(cx + Math.cos(an) * rr * .9, cy + Math.sin(an) * rr * .8); g.stroke(); } };
  F.forEach(([fx, fy, col], i) => clavel(fx, fy, 5.2 + r() * .6, col, r() * 6));
  for (let i = 0; i < 4; i++) { const col = F[i * 2 % 7][2], px = 6 + r() * 32, py = 32 + r() * 8; g.fillStyle = cssc(shc(col, -.1), .9); g.beginPath(); g.ellipse(px, py, 1.6, .9, r() * PI, 0, TAU); g.fill(); }
  /* el lazo de rafia */ g.strokeStyle = 'rgb(214,192,140)'; g.lineWidth = 1.1; for (const sg of [-1, 1]) { g.beginPath(); g.ellipse(nudo[0] + sg * 2.6, nudo[1] - .6, 2.6, 1.4, sg * .4, 0, TAU); g.stroke(); g.beginPath(); g.moveTo(nudo[0], nudo[1]); g.quadraticCurveTo(nudo[0] + sg * 1.6, nudo[1] + 3, nudo[0] + sg * 3.2, nudo[1] + 5.4); g.stroke(); } g.fillStyle = 'rgb(196,170,118)'; g.beginPath(); g.ellipse(nudo[0], nudo[1], 1.4, 1.1, 0, 0, TAU); g.fill();
  /* la pegatina de Sinergia */ g.save(); g.translate(34.5, 52.4); g.rotate(-.04); g.fillStyle = 'rgb(232,234,238)'; g.fillRect(-7, -2.4, 14, 4.8); g.strokeStyle = 'rgb(70,72,86)'; g.lineWidth = .3; g.strokeRect(-6.6, -2, 13.2, 4); g.fillStyle = 'rgb(46,48,60)'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.font = '2.2px "Bebas Neue", sans-serif'; g.fillText('PLASTIFICADO', 0, -.7, 12); g.font = '700 1.2px "Space Mono", monospace'; g.fillText('NO REGAR · SINERGIA S.A.', 0, 1.1, 12.4); g.restore();
  return COS_DN.ramo = c; }
/* un destello de cuatro puntas, centrado en (x, y), de radio s px */
function cosDestelloDN(g, x, y, s, al) { if (al <= .02) return; g.save(); g.translate(x, y); g.fillStyle = `rgba(255,255,255,${al})`; g.beginPath(); for (let i = 0; i < 8; i++) { const an = i / 8 * TAU, rr = i % 2 ? s * .16 : s; i ? g.lineTo(Math.cos(an) * rr, Math.sin(an) * rr) : g.moveTo(Math.cos(an) * rr, Math.sin(an) * rr); } g.closePath(); g.fill(); g.beginPath(); g.arc(0, 0, s * .22, 0, TAU); g.fill(); g.restore(); }
/* LOS CLAVELES PLASTIFICADOS (ver la cabecera) */
function clavelesPlastDN(x, y, z, o = {}) { const t = o.t ?? T_TP, k = o.k ?? 1, Y = y || 0, a = o.a ?? 1, R = { top: [x, Y + 60 * k, z] }; if (a <= .01 || z - CAM.z < 20) return R;
  const S = o.cubo && typeof cosRamosMT === 'function' ? cosRamosMT().vacio : null, kc = .84 * k; let base = Y, clipY = null;
  if (S) { const p0 = PJ(x, -Y, z), sc = PS(z) * kc / S.D; ctx.save(); ctx.globalAlpha = a; ctx.imageSmoothingEnabled = true; ctx.drawImage(S, p0[0] - S.ax * sc, p0[1] - S.ay * sc, S.width * sc, S.height * sc); ctx.restore(); base = Y + S.alto * kc - 9 * k; clipY = toPx(PJ(x, -(Y + S.alto * kc), z))[1] + 12 * .26 * kc * PS(z) * U; R.top[1] = base + 58 * k; }
  const p = toPx(PJ(x, -base, z)), s = PS(z) * U * k, w = 44 * s, h = 58 * s, m = 1.4 * s; if (p[0] < -w * 2 || p[0] > W + w * 2 || p[1] < -h * 2 || p[1] > H + h * 2) return R;
  const u = o.plastifica == null ? clamp(cosOpMT(o.u, 1)) : sm(clamp((t - o.plastifica) / .6)), C = cosRamoPlastDN(), rot = o.rot ?? .04, fase = typeof plFaseTN === 'function' ? plFaseTN(x, z) : 0;
  ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = a; ctx.imageSmoothingEnabled = true; if (clipY != null) { ctx.beginPath(); ctx.rect(0, 0, W, clipY); ctx.clip(); }
  ctx.translate(p[0], p[1]); ctx.rotate(rot); ctx.translate(0, -h / 2 - m);
  const dentro = g => g.drawImage(C, -w / 2, -h / 2, w, h);
  if (typeof plFundaTN !== 'function') dentro(ctx);
  else if (u >= 1) plFundaTN(ctx, w + 2 * m, h + 2 * m, { t, fase, a, brillo: o.brillo, sombra: .25, leche: .2, cel: 1.3 * s, dentro });
  else { ctx.fillStyle = 'rgba(18,20,36,.22)'; ctx.fillRect(-w / 2 + .6 * s, -h / 2 + .8 * s, w, h); dentro(ctx); if (u > .01) { const hu = (h + 2 * m) * u; ctx.save(); ctx.translate(0, -(h + 2 * m) / 2 + hu / 2); plFundaTN(ctx, w + 2 * m, hu, { t, fase, a, brillo: lerp(-.2, .3, u), leche: .2, cel: 1.3 * s }); ctx.restore(); } }
  /* los destellos del plástico, que titilan */ if (u >= 1) [[-.3, -.33], [.31, .08], [.06, .38]].forEach(([fx, fy], i) => cosDestelloDN(ctx, fx * w, fy * h, Math.max(2.5, 3.2 * s), Math.pow(Math.max(0, Math.sin(t * 1.7 + i * 2.1 + fase * 6)), 10) * .95));
  ctx.restore(); T0(); return R; }

/* ===================================================================== EL SOMBRERO SOBRE EL ESPEJO ===================================================================== */
/* la fedora de Ramiro boca abajo en el suelo, vista un poco desde arriba (16 × 9 px, con la paleta de su sprite: F la copa, f la cinta, H el brillo) */
const COS_SOMBRERO_DN = ['.....KKKKKK.....', '....KHHFdFFK....', '....KHFFFFFK....', '.KKKKffffffKKKK.', 'KHHHKffffffKFFFK', 'KHHFFKKKKKKFFFdK', 'KHFFFFFFFFFFFFdK', '.KKFFFFFFFFFFKK.', '...KKKKKKKKKK...'];
function cosSombreroDN() { if (COS_DN.sombrero) return COS_DN.sombrero; const P = (typeof ELENCO !== 'undefined' && ELENCO.ramiro && ELENCO.ramiro.pal) || {}, F = P.F || [74, 64, 60], pal = { K: P.K || [30, 24, 28], F, f: P.f || [28, 24, 28], H: shc(F, .34), d: shc(F, -.3) }, G = COS_SOMBRERO_DN, c = mk(G[0].length, G.length), g = c.getContext('2d');
  G.forEach((row, j) => [...row].forEach((ch, i) => { const col = pal[ch]; if (col) { g.fillStyle = cssc(col); g.fillRect(i, j, 1, 1); } })); c.foot = 7.5; return COS_DN.sombrero = c; }
/* el espejo de bolsillo tumbado en el suelo (el de «Desde Rejilla con amor»: aro de latón y cristal azulado), con su destello */
function cosEspejoSueloDN(t, x, y, z, k, brillo) { const r = 10 * k, a = PJ(x - r, -y, z), b = PJ(x + r, -y, z), f = PJ(x, -y, z - r), bk = PJ(x, -y, z + r), cx = (a[0] + b[0]) / 2, cy = (f[1] + bk[1]) / 2, rx = (b[0] - a[0]) / 2, ry = Math.max(rx * .1, Math.abs(f[1] - bk[1]) / 2);
  ctx.fillStyle = 'rgba(30,26,40,.3)'; ctx.beginPath(); ctx.ellipse(cx + rx * .08, cy + ry * .3, rx * 1.05, ry * 1.1, 0, 0, TAU); ctx.fill();
  ctx.fillStyle = 'rgb(150,120,58)'; ctx.beginPath(); ctx.ellipse(cx, cy + ry * .18, rx, ry, 0, 0, TAU); ctx.fill(); ctx.fillStyle = 'rgb(206,174,92)'; ctx.beginPath(); ctx.ellipse(cx, cy, rx, ry, 0, 0, TAU); ctx.fill();
  const gr = ctx.createLinearGradient(cx - rx, cy - ry, cx + rx, cy + ry); gr.addColorStop(0, 'rgb(226,242,255)'); gr.addColorStop(.5, 'rgb(146,178,210)'); gr.addColorStop(1, 'rgb(214,232,250)'); ctx.fillStyle = gr; ctx.beginPath(); ctx.ellipse(cx, cy, rx * .8, ry * .8, 0, 0, TAU); ctx.fill();
  ctx.strokeStyle = 'rgba(255,255,255,.75)'; ctx.lineWidth = Math.max(.6 / U, rx * .08); ctx.beginPath(); ctx.moveTo(cx - rx * .45, cy - ry * .1); ctx.lineTo(cx - rx * .1, cy - ry * .5); ctx.stroke();
  if (brillo > .02) { const al = brillo * (.55 + .45 * Math.pow(Math.max(0, Math.sin(t * 2.3)), 4)); ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); const p = toPx([cx - rx * .3, cy - ry * .4]); cosDestelloDN(ctx, p[0], p[1], Math.max(4, rx * U * .55), al); ctx.restore(); T0(); } }
/* EL SOMBRERO SOBRE EL ESPEJO (ver la cabecera) */
function sombreroEspejoDN(x, y, z, o = {}) { const t = o.t ?? T_TP, k = o.k ?? 1, Y = y || 0, cm = ((typeof ELENCO !== 'undefined' && ELENCO.ramiro) ? ELENCO.ramiro.cell : 2.6) * k, R = { copa: [x, Y + 9 * cm, z], tapado: true }; if (z - CAM.z < 15) return R;
  const t0 = o.tapa, baja = .4, q = t0 == null ? 1 : clamp((t - (t0 - baja)) / baja), espejo = o.espejo !== false;
  if (espejo && q < 1) cosEspejoSueloDN(t, x, Y, z, k, 1);
  if (t0 != null && q <= 0 && !o.de) { R.tapado = false; R.copa = null; return R; }
  const de = o.de || [x + 26 * k, Y + 46 * k, z - 6], e = sm(q), X = lerp(de[0], x, e), Hh = lerp(de[1], Y, e) + Math.sin(q * PI) * 8 * k, Z = lerp(de[2], z, e), rot = (1 - e) * -.5, ag = t0 == null ? 9 : t - t0;
  const sq = ag >= 0 && ag < .5 ? 1 - .16 * Math.exp(-ag * 9) * Math.cos(ag * 30) : 1, C = cosSombreroDN(), cell = pxCell('ramiro', Z, k), [fx, fy] = pxFoot(X, Hh, Z);
  /* la sombra en el suelo */ { const [sx, sy] = pxFoot(X, Y, Z), lift = clamp(1 - (Hh - Y) / 60), wpx = Math.round(14 * (.5 + .5 * lift)) * cell; ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.fillStyle = `rgba(30,26,40,${.34 * lift})`; ctx.fillRect(Math.round(sx - wpx / 2), Math.round(sy - cell * .5), wpx, cell * 2); ctx.restore(); T0(); }
  pxBlit(C, fx, fy, cell, { rot, sq });
  /* la luz del espejo, que se escapa por debajo del ala y se apaga */ if (espejo && ag >= 0 && ag < 1.6) { const al = .8 * Math.exp(-ag * 2.6); ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.fillStyle = `rgba(230,246,255,${al})`; const wpx = 10 * cell; ctx.fillRect(Math.round(fx - wpx / 2), Math.round(fy - cell * .2), wpx, Math.max(1, Math.round(cell * .6))); ctx.restore(); T0(); }
  /* el polvo del aterrizaje */ if (ag >= 0 && ag < .45) { const f = ag / .45; ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.fillStyle = `rgba(170,168,176,${.8 * (1 - f)})`; for (let i = 0; i < 6; i++) { const sg = i % 2 ? 1 : -1, dx = sg * (8 + f * (10 + i * 3)) * cell, dy = -(1 + f * (2 + (i >> 1)) - f * f * 2) * cell; ctx.fillRect(Math.round(fx + dx), Math.round(fy + dy), cell, cell); } ctx.restore(); T0(); }
  R.copa = [X, Hh + 9 * cm * sq, Z]; R.tapado = q >= 1; return R; }

/* ===================================================================== EL TAMPÓN ===================================================================== */
/* EL TAMPÓN (ver la cabecera) */
function tamponDN(x, y, z, o = {}) { const t = o.t ?? T_TP, k = o.k ?? 1, ag = o.golpe == null ? 9 : t - o.golpe, al = o.alza ?? 0, lift = ag < -.1 || ag > .45 ? al : ag < 0 ? al * sm(-ag / .1) : ag < .25 ? 0 : al * sm((ag - .25) / .2), Y = (y || 0) + lift, R = { mango: [x, Y + 11 * k, z] }; if (typeof cosEnMT !== 'function') return R;
  const tin = o.tinta || COS_TIN_DN.selloR, sq = ag >= 0 && ag < .2 ? 1 - .08 * Math.sin(ag / .2 * PI) : 1;
  cosEnMT(x, Y, z, { k, a: o.a }, g => { g.scale(1, sq); g.fillStyle = cssc(tin); g.fillRect(-4, -.8, 8, .8); g.fillStyle = 'rgb(40,40,46)'; g.fillRect(-4.3, -3.4, 8.6, 2.6); g.fillStyle = 'rgba(255,255,255,.18)'; g.fillRect(-4.3, -3.4, 8.6, .5);
    g.fillStyle = 'rgb(56,56,64)'; g.fillRect(-1, -7, 2, 3.6); g.fillStyle = 'rgb(66,66,76)'; g.beginPath(); g.arc(0, -8.8, 2.3, 0, TAU); g.fill(); g.fillStyle = 'rgba(255,255,255,.3)'; g.beginPath(); g.arc(-.7, -9.5, .7, 0, TAU); g.fill(); });
  return R; }

LOAD_MO.push(['Estarciendo cajas de archivo y plastificando claveles…', () => { cosOrdenDN(); cosFichaDN(); cosCajaFrenteDN('CARMEN (ORIGINAL)', 60, 52); cosRamoPlastDN(); for (let i = 0; i < 3; i++) cosFolioTintaDN(i); cosSombreroDN();
  cosSelloDN('DIRECCIÓN DE RESERVA', '· 9 FEB ·', COS_TIN_DN.selloR); cosSelloMT('COMPULSADA', COS_TIN_DN.morado); cosSelloMT('EXPULSADA', COS_TIN_DN.expulsa, '★ SINERGIA S.A. · DIRECCIÓN DE RESERVA ★'); cosLigaDN(COS_ORDEN_DN.firma); cosLigaDN('Dirección');
  cosTorpeLayDN('COPIAR ALMAGRE: LAS TORRIJAS', 68); cosManoDN('carmen'); }]);
