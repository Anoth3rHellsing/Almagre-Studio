/* =====================================================================
   NUNCA DIGAS CUAC JAMÁS · EL REGISTRO y QUERER (agente E)
   sceneRegistroNC (NCEST): el estanque del parque, a la una. Ramiro ensaya en la orilla delante de tres patos del estanque, como el año pasado:
     «Rosa.» «Yo...» «...Cuac.». Los patos se miran, se dan la vuelta y se van. Tac, tac, tac, tac: la Copia, por su espalda, hasta pararse a un
     palmo; él se vuelve y da un salto atrás. «Has vuelto.» «Vuelve cuando quieras.» Lo que ve ella (CONDICIÓN: QUERER · QUERER: NO CONSTA).
     Llegan Madame Dúplex, Lina y Alba: «No copié solo el pato. Copié la cuenta». «Lo que le he dicho a Rosa.»: y EL REGISTRO, que es el número
     cómico: plano fijo de los dos; ella, quieta, con la barra bajándole por la cartulina en cada frase, y a su derecha la columna de fichas
     (registroNC); él se va encogiendo ficha a ficha, con el sombrero cada vez más calado. «La quiero mucho. Muchísimo.» (la ficha, en ámbar):
     «¡Eso no!»: salta y le planta el sombrero encima de la cartulina… y ella sigue: «Más que al estanque. Y más que al sombrero.». Se lo vuelve
     a poner, torcido (y torcido lo lleva hasta que Rosa se lo endereza en la escena siguiente). LA CUENTA (cuentaNC) junto a la cara de Ramiro:
     A ROSA 115 · CUAC 25 · DE USTED 115 · DE TÚ 0. «Todas son de usted.» «...¿Desde Reyes?» «De tú: no consta.»
   sceneQuererNC (NCQUE): la Plaza Mayor, a las cinco. Ramiro y la Copia, uno al lado del otro, miran. Cuatro viñetas, cada una con su plano (las
     tres primeras son lo que ve ella: sus corchetes y una caja sobre la cosa) y su definición con interrogación (quererNC): Fermín le lleva a
     Lina su café («Sin azúcar. Como dijiste.»: ¿ACORDARSE?); en el velador, Valeria le dibuja un corazón a Teo en la taza (¿DIBUJAR?); la
     chistera del alcalde da contra la marquesina de la radio (¡toc!) y Doña Clemencia se la agacha («Agáchate, cariño.»: ¿AGACHAR?); y Rosa
     cruza por detrás con una bandeja y, sin pararse, le endereza el sombrero a Ramiro («Torcido, Lagos.»: ¿ENDEREZAR?). La suma: 4 DEFINICIONES ·
     NO COINCIDEN. «Nunca coinciden.» Y el altavoz: «Y falta la de cierto pato. Literal.»
   Todo es función de t. Los instantes de cada golpe son los de la música (SON_NC.NCEST y SON_NC.NCQUE: se leen al dibujar, nunca en la carga) y,
   si no está, las mismas cuentas desde las marcas. Lo de otros módulos (10_registro.js, 20_valentin.js) se llama con guarda.
   Las cámaras se dan por lo que se ve (estCamNC: de x = L a x = R en el plano z): así cada plano dice quién cabe y quién queda fuera.
   ===================================================================== */
/* ---------- ayudas de las dos escenas ---------- */
const estR2NC = v => Math.round(v * 100) / 100;
/* un instante de la tabla de la música (SON_NC[escena][clave], o SON_NC[clave] si esc es null), o el de reserva */
const estSonNC = (esc, k, def) => { const Z = typeof SON_NC !== 'undefined' && SON_NC ? SON_NC : null, E = Z ? (esc ? Z[esc] : Z) : null, v = E && E[k] != null ? E[k] : null; return v != null && (!Array.isArray(v) || v.length) ? v : def; };
/* la fase de los «tac» (cuántos lleva dados, con decimales) y lo que ha avanzado con ellos */
const estFaseNC = (t, L) => typeof faseTacSV === 'function' ? faseTacSV(t, L) : clamp((t - L[0]) / .6 + 1, 0, L.length);
const estAvanceNC = f => typeof copiaAvanceSV === 'function' ? copiaAvanceSV(f) : f;
/* UNA CÁMARA POR LO QUE VE: de x = L a x = R en el plano z (el ancho de pantalla); la altura yc (cm, hacia arriba) cae a `alt` del alto de la
   pantalla (0 arriba … 1 abajo); la cámara, a d cm de ese plano y a `alto` cm del suelo */
function estCamNC(L, R, z, yc = 30, alt = .52, d = 320, alto = 80) { return cEnc((L + R) / 2, z, SW / (R - L), -yc, (alt - .5) * 1000, z - d, -alto); }
/* de una cámara a otra (para un barrido): u = 0…1 */
const estEntreNC = (a, b, u) => ({ x: lerp(a.x, b.x, u), y: lerp(a.y, b.y, u), z: lerp(a.z, b.z, u), zoom: lerp(a.zoom, b.zoom, u), tx: lerp(a.tx ?? 0, b.tx ?? 0, u), ty: lerp(a.ty ?? 0, b.ty ?? 0, u) });
/* dónde va la caja de diálogo en este plano: arriba (true) o abajo, para todos los que hablan en estas dos escenas */
function estCajaNC(arriba) { for (const k of ['ramiro', 'copia', 'duplex', 'lina', 'b48', 'fermin', 'clemencia', 'prospero', 'rosa', 'lola']) POS[k] = arriba ? H : 0; }
/* LA COPIA (sin clavel: se quedó en su vaso) */
function estCopiaNC(put_, t, x, z, o = {}) { if (typeof copiaCV === 'function') return copiaCV(put_, t, x, z, o); return typeof copiaDueloTN === 'function' ? copiaDueloTN(put_, t, x, z, { flip: true, ...o }) : null; }
/* LINA, con su paraguas rosa cerrado (a la espalda) */
function estLinaNC(put_, t, f, x, z, o = {}) { const izq = !!o.flip; vecTP(put_, t, 'lina', f, x, z, { ...o, after: () => { if (z - CAM.z >= 30 && typeof nocParaguasRR === 'function') nocParaguasRR(x + (izq ? 10 : -10), o.y ?? 0, z, !izq, izq ? .12 : -.12); if (o.after) o.after(); } }); }
/* la fedora de Ramiro, suelta, con el centro del ala en (x, altura y, z). o.rot, o.flip, o.cae (0 | 1 | 2: el ala caída), o.a */
function estSombNC(x, y, z, o = {}) { if (z - CAM.z < 15 || typeof regSombNC !== 'function') return; const S = regSombNC(o.cae ?? 0), cell = pxCell('ramiroKF', z), [fx, fy] = pxFoot(x, y, z);
  ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.imageSmoothingEnabled = false; ctx.globalAlpha = o.a ?? 1; ctx.translate(Math.round(fx), Math.round(fy)); ctx.scale(o.flip ? -1 : 1, 1); if (o.rot) ctx.rotate(o.rot); ctx.drawImage(S, -7 * cell, -5 * cell, 14 * cell, 7 * cell); ctx.restore(); T0(); }
/* la punta del ala de delante en una postura de cuac-fu, respecto a los pies: [hacia delante, hacia arriba] (cm) */
function estPuntaNC(p) { if (typeof patJuntasCV !== 'function') return [26, 34]; const J = patJuntasCV({ p, coat: 1, hat: 0 }).tipN; return [(J[0] - KFS.FOOT) * J[3], (J[2] - J[1]) * J[3]]; }
/* la postura de tapar: las patas abiertas y el ala estirada hacia arriba y hacia delante, con el sombrero en la punta (lo pinta estPatoNC) */
if (typeof KFPOSE !== 'undefined') Object.assign(KFPOSE, { estTapaNC: { legs: 'wide', wn: [-.62, 10] } });
/* RAMIRO, CON EL SOMBRERO SUELTO (para llevarlo calado, torcido o en el ala). Es el cuadro de cuac-fu con gabardina y sin sombrero, y la fedora
   encima (como ramiroTeclaNC): con todo a cero queda píxel a píxel como el de siempre.
   o.f (la cara: wide, angry, blink, quack, shades) u o.eye ('o' 's' 'w' 'f' 'x'), o.flip (mira a la izquierda), o.y, o.dx, o.sx, o.sy (se encoge
   desde los pies), o.anda / o.fase (los pasos), o.pose (una de KFPOSE), o.sombrero ('puesto' | 'no'), o.torcido (0…1: echado hacia atrás y
   ladeado), o.cala (celdas que se lo cala), o.bote (celdas que le salta), o.cae (el ala caída), o.tapa (true: lo lleva en la punta del ala:
   con o.pose 'estTapaNC'), o.zs, o.shadow, o.after. Devuelve { punta: [x, altura] } (la punta del ala). Registra posMark('ramiro') */
function estPatoNC(put_, t, x, z, o = {}) { x += o.dx ?? 0; const y = o.y ?? 0, dir = o.flip ? -1 : 1, fo = o.f || {}, tor = clamp(o.torcido ?? 0), zs = o.zs ?? z - .3, sx = o.sx ?? 1, sy = o.sy ?? 1;
  if (typeof flanAplasta !== 'function' || typeof regSombNC !== 'function' || typeof KFPOSE === 'undefined' || !ELENCO.ramiroKF) { if (typeof ramiroCV === 'function') ramiroCV(put_, t, x, z, { f: fo, flip: o.flip, y, anda: o.anda, fase: o.fase, zs: o.zs, after: o.after }); else vecTP(put_, t, 'ramiro', ramTP(t, fo), x, z, { flip: o.flip, y }); return { punta: [x + dir * 26, y + 34] }; }
  const paso = o.anda ? ((Math.floor(o.fase ?? t / .2) % 2) + 2) % 2 === 1 : false, pose = o.pose && KFPOSE[o.pose] ? o.pose : paso ? 'walk1' : 'stand', P = KFPOSE[pose], suelto = (o.sombrero ?? 'puesto') !== 'no' && !o.tapa && !P.sombCV;
  const eye = o.eye ?? (fo.shades ? 'x' : fo.angry ? 'f' : fo.wide ? 'w' : (fo.blink ?? blinkAt(t, 1)) ? 's' : 'o'), f = { p: pose, coat: 1, hat: 0, eye }; if (fo.quack ?? hablaTP('ramiro', t)) f.beak = 1;
  const J = estPuntaNC(pose), punta = [x + dir * J[0] * sx, y + J[1] * sy];
  put_(zs, () => { if (z - CAM.z < 15) return; const c = elencoCanvas('ramiroKF', f), cell = pxCell('ramiroKF', z), cx = (c.foot ?? c.width / 2) + .5, hd = P.head || [0, 0];
    if (o.shadow !== false) pxShadow('ramiroKF', x, z, Math.max(0, y));
    flanAplasta('ramiroKF', f, x, y, z, sx, sy, { flip: o.flip, rot: o.rot });
    posMark('ramiro', x, y, z, 46);
    if (suelto) { const S = regSombNC(o.cae ?? (tor >= .7 ? 1 : 0)), [fx, fy] = pxFoot(x, y, z), ang = -(tor * .36) + tor * .03 * Math.sin(t * 7.3), hx = (KFS.PAD + 10 + hd[0] - cx - 2.3 * tor) * cell, hy = -(c.height - 7 - hd[1]) * cell - Math.round((o.bote ?? 0) * cell) + Math.round((.9 * tor + (o.cala ?? 0)) * cell);
      ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.imageSmoothingEnabled = false; ctx.translate(Math.round(fx), Math.round(fy)); if (o.rot) ctx.rotate(o.rot); ctx.scale(sx * dir, sy); ctx.translate(Math.round(hx), hy); if (ang) ctx.rotate(ang); ctx.drawImage(S, -7 * cell, -5 * cell, 14 * cell, 7 * cell); ctx.restore(); T0(); }
    if (o.tapa) estSombNC(punta[0] + dir * 9, punta[1] - 7, z, { flip: o.flip, rot: dir * .06 });
    if (o.after) o.after(); });
  return { punta }; }
/* unas rayitas de golpe (blancas, con su sombra) alrededor de (x, altura y, z): se abren y se van en `dur` s desde t0 */
function estRayasNC(t, t0, x, y, z, dur = .4, k = 1) { const e = (t - t0) / dur; if (e < 0 || e > 1 || z - CAM.z < 30) return; const p = PJ(x, -y, z), s = PS(z) * k; ctx.lineCap = 'round';
  for (const [col, w] of [[`rgba(60,44,40,${.55 * (1 - e)})`, 2.2], [`rgba(255,255,255,${1 - e})`, 1.1]]) { ctx.strokeStyle = col; ctx.lineWidth = Math.max(1 / U, w * s); ctx.beginPath(); for (const sg of [-1, 1]) for (const k2 of [0, 1]) { ctx.moveTo(p[0] + sg * (10 + e * 4) * s, p[1] - (1 + k2 * 5) * s); ctx.lineTo(p[0] + sg * (15 + e * 8) * s, p[1] - (3 + k2 * 8 + e * 3) * s); } ctx.stroke(); } }

/* =====================================================================
   EL REGISTRO · el estanque del parque, a la una
   Planos: el estanque · Ramiro y sus tres patos («Rosa.» «Yo...» «...Cuac.»; se van) · la orilla: tac, tac, tac, tac, y el salto · los dos ·
   la Copia y su letrero · todos (llegan Dúplex, Lina y Alba) · Ramiro · las tres · todos · las tres · EL REGISTRO (los dos, fijo, con la
   columna de fichas a la derecha) · Lina y Alba (la columna sigue) · EL REGISTRO: la ficha en ámbar, «¡Eso no!», el sombrero, y la última ·
   Lina y Alba · LA CUENTA y la cara de Ramiro · la cuenta y Alba · las tres · Ramiro: «...¿Desde Reyes?» · la Copia: «De tú: no consta.»
   ===================================================================== */
/* En la orilla (z 742; el agua empieza en 780): RAM y COP, donde quedan Ramiro y la Copia (a 130); ENSAYO, donde ensaya él (a un palmo de
   donde se para ella: por eso salta); LLEGA, lo que anda ella con sus cuatro «tac». A la izquierda, las que miran: DUP, LINA y ALBA (la farola
   del parque está en x ≈ 1100, delante de quien se ponga ahí, y los juncos en x ≈ 1450 y 1790: Alba queda justo a su izquierda). PATOS: los tres del estanque, en el agua, de cara a él.
   FICHAS: [marca de la frase, la frase, episodio, número de registro] (lo que Ramiro le ha dicho a Rosa: PRODUCCION.md) */
const EST_NC = { RAM: [1600, 742], COP: [1730, 742], ENSAYO: 1680, LLEGA: 250, DUP: [1170, 730], LINA: [1280, 715], ALBA: [1390, 715], PATOS: [[1456, 812], [1576, 838], [1632, 808]],
  FICHAS: [['r1', 'Lagos. Ramiro Lagos.', 4, 3], ['r2', 'Un secamanos con rencor.', 7, 19], ['r3', 'Cuatrocientos buñuelos.', 22, 71], ['r4', 'Soy un pato.', 26, 88], ['r5', 'Del estanque.', 29, 104], ['r6', 'La quiero mucho. Muchísimo.', 26, 96], ['r7', 'Más que al estanque. Y más que al sombrero.', 26, 97]],
  LETRERO: ['CONDICIÓN: QUERER', 'QUERER: NO CONSTA'], CUENTA: [['A ROSA', 115], ['CUAC', 25], ['DE USTED', 115], ['DE TÚ', 0]], DETU: 'DE TÚ: NO CONSTA' };
let EST_T_NC = null;
function estTiemposNC() { if (EST_T_NC) return EST_T_NC; const S = NCEST, r2 = estR2NC, E = 'NCEST', q = estSonNC(null, 'tac', typeof TEMACOP_SV !== 'undefined' ? TEMACOP_SV.q : .6), t0 = r2(S.tac + .3), ks = EST_NC.FICHAS.map(F => F[0]);
  const T = { q, cuac: estSonNC(E, 'cuac', r2(S.cuac + .35)), patos: estSonNC(E, 'patos', r2(S.sevan + .3)), tacs: estSonNC(E, 'tacs', [0, 1, 2, 3].map(i => r2(t0 + i * q))), letrero: estSonNC(E, 'letrero', [r2(S.letrero + .2), r2(S.letrero + 1.2)]),
    scan: estSonNC(E, 'scan', [r2(S.registro + .3), r2(S.registro + 1.8)]), fichas: estSonNC(E, 'fichas', ks.map(k => r2(S[k] - .05))), alarma: estSonNC(E, 'alarma', r2(S.r6 + .4)), tapa: estSonNC(E, 'tapa', r2(S.esono + .1)),
    cuenta: estSonNC(E, 'cuenta', [0, .65, 1.3, 1.95].map(d => r2(S.cuenta + .4 + d))), cero: estSonNC(E, 'cero', r2(S.cuenta + 2.75)), detu: estSonNC(E, 'detu', r2(S.detu + .2)) };
  /* las fichas, con la frase tal como está en el guion; y las pasadas de la barra: la primera (arranca el registro) y una por frase, mientras la dice */
  T.F = EST_NC.FICHAS.map(([k, txt, ep, n], i) => { const d = DLG.find(g => g.who === 'copia' && Math.abs(g.t - S[k]) < .02); return { t0: T.fichas[i] ?? r2(S[k] - .05), txt: d ? d.txt : txt, ep, n }; });
  T.pasadas = [[T.scan[0], T.scan[1]]].concat(ks.map((k, i) => [T.F[i].t0 + .1, S[k + 'E'] - .12]));
  return EST_T_NC = T; }
/* el parque: parqueCV (20_carnaval.js) o, de reserva, drawParque con los personajes apuntados antes */
function estParqueNC(t, o) { if (typeof parqueCV === 'function') return parqueCV(t, o); if (o.items) o.items(put, t); drawParque(t, { teo: () => ({ hide: true }), rings: () => (o.ondas || []).map(w => [w.t0, w.x, w.z, w.k ?? .45]) }); }
function sceneRegistroNC(t) { T_TP = t; SOL.on = 0; const S = NCEST, Q = EST_NC, T = estTiemposNC(), A = S.A, [rx0, rz] = Q.RAM, [cx0, cz] = Q.COP, [dx0, dz] = Q.DUP, [lx0, lz] = Q.LINA, [ax0, az] = Q.ALBA;
  /* ----- los tres patos del estanque: lo miran; cuando dice «...Cuac.», el del medio mira al de al lado; se dan la vuelta, uno tras otro, y se van ----- */
  const patos = Q.PATOS.map(([x, z], i) => { const e = t - (T.patos + i * .26); if (e < 0) return { x, z, dir: i === 1 && t >= S.cuacE + .1 ? -1 : 1 }; const d = Math.min(1500, 70 * e + 26 * e * e), w = clamp((e - 5) / 4);
    return { x: x - d * .93 + Math.sin(t * .21 + i * 2.1) * 30 * w, z: z + d * .34 + Math.cos(t * .17 + i) * 12 * w, dir: w >= 1 && Math.cos(t * .21 + i * 2.1) > 0 ? 1 : -1 }; });
  const ondas = Q.PATOS.map(([x, z], i) => ({ x, z, t0: T.patos + i * .26, k: .4 }));
  /* ----- la Copia: cuatro «tac» por la orilla, desde la derecha, hasta COP; y ahí se queda. La barra, en cada pasada ----- */
  const fase = estFaseNC(t, T.tacs), av = estAvanceNC(fase) / T.tacs.length, llegando = t > T.tacs[0] - T.q && av < 1, cx = lerp(cx0 + Q.LLEGA, cx0, av), hayCopia = t >= T.tacs[0] - T.q - .3;
  let scan = null; for (const [a, b] of T.pasadas) if (t >= a && t < b) scan = (t - a) / (b - a);
  /* ----- Ramiro ----- */
  /* el ensayo; se vuelve cuando ella se para a su espalda, y salta atrás hasta RAM */
  const tG = T.tacs[3] + .06, tH = tG + .08, hop = seg(t, tH, tH + .3);
  /* el registro: se encoge un poco con cada ficha (y se cala el sombrero); con la ficha en ámbar, da un respingo */
  const enc = [0, 1, 2, 3, 4].reduce((s, i) => s + sm(seg(t, T.F[i].t0 + .05, T.F[i].t0 + .5)), 0) / 5, resp = sm(seg(t, T.F[5].t0 + .08, T.F[5].t0 + .26)), chuc = T.F.some(f => t >= f.t0 && t < f.t0 + .3);
  /* «¡Eso no!»: dos zancadas y un salto, el sombrero por delante, contra la cartulina (tapa); ahí se queda, de puntillas, mientras ella dice la
     última; cuando oye «sombrero», lo baja, vuelve a su sitio y se lo encasqueta: torcido */
  const PT = estPuntaNC('estTapaNC'), XT = cx0 - 5 - PT[0], tL0 = S.r6E + .1, lanza = seg(t, tL0, T.tapa), tB = S.r7E - .4, vuelve = seg(t, tB, tB + .55), enTapa = t >= tL0 + .1 && t < tB, torcido = t >= tB + .3 ? .8 + .2 * Math.exp(-(t - tB - .3) * 5) : 0;
  let rx = rx0, ry = 0, rFlip = false, rAnda = false, rEye, rSy = 1, rCala = 0, rBote = 0, rZ = rz, rPose = null, rDx = 0;
  if (t < tH) { rx = Q.ENSAYO; rFlip = t < tG; rSy = t >= T.patos + 1.2 ? 1 - .05 * sm(seg(t, T.patos + 1.2, T.patos + 2.2)) : 1; rEye = win(t, S.cuacE - .15, T.patos + .2, .1, .1) > .5 || win(t, T.patos + 1.6, T.tacs[3], .1, .05) > .5 ? 's' : t >= tG ? 'w' : undefined; }
  else if (hop < 1) { rx = lerp(Q.ENSAYO, rx0, sm(hop)); ry = Math.sin(hop * PI) * 13; rEye = 'w'; }
  else if (t < tL0) { rFlip = win(t, S.nosabe - .12, S.leconsta - .1, .05, .05) > .5; rSy = lerp(1 - .2 * enc, 1.04, resp); rCala = 2.2 * enc * (1 - resp); rBote = 1.6 * Math.sin(resp * PI);
    rEye = resp > 0 ? 'w' : chuc && enc < .99 ? 'w' : enc > .3 ? 's' : undefined; if (t < S.hasvuelto + .1) rEye = 'w'; }
  else if (t < tB) { const u = sm(lanza); rx = lerp(rx0, XT, u); ry = lanza < 1 ? Math.sin(lanza * PI) * 12 + 2 * u : 2; rZ = rz - 8; rPose = enTapa ? 'estTapaNC' : null; rAnda = lanza < .45; rDx = lanza >= 1 ? Math.sin(t * 43) * .5 : 0;
    rEye = win(t, T.F[6].t0, T.F[6].t0 + .5, .05, .05) > .5 ? 'w' : t >= S.r7 + 3.0 ? 's' : 'f'; }
  else { rx = lerp(XT, rx0, sm(vuelve)); rAnda = vuelve > 0 && vuelve < 1; rZ = vuelve < 1 ? rz - 8 : rz; rBote = t < tB + .3 ? 3 * (1 - (t - tB) / .3) : 0; rFlip = win(t, S.desdeReyes - .1, S.detu - .1, .05, .05) > .5;
    rEye = t >= T.cuenta[3] && t < S.deusted ? 'w' : win(t, S.reyes - .1, S.reyesE + .2, .05, .05) > .5 ? 'w' : t < S.cuenta - .2 ? 's' : undefined; }
  const sinSomb = t >= tL0 + .1 && t < tB;
  /* ----- las que miran: llegan por la izquierda mientras la Copia enseña su letrero ----- */
  const tP0 = S.letrero + .9, tP1 = S.nosabe + .15, hayPub = t >= tP0, pub = (x, i) => { const u = seg(t, tP0 + i * .08, tP1 - .16 + i * .08); return { x: x - 330 * (1 - sm(u)), va: u > 0 && u < 1 }; }, DU = pub(dx0, 0), LI = pub(lx0, 1), AB = pub(ax0, 2);
  /* ----- los cortes y las cámaras ----- */
  const c = { ens: S.ensayo + 2.3, llega: S.tac - .1, dos: tH + .34, cop: S.letrero - .1, grupo: S.nosabe - .22, ram: S.tampoco - .12, pub: S.yasondos - .12, grupo2: S.leconsta - .12, pub2: S.todo - .12, reg: S.aRosa - .12, la: S.romantico - .12, reg2: S.r6 - .14,
    la2: S.sombrero - .12, cuenta: S.cuenta - .1, alba: S.deusted - .1, pub3: S.desdeReyes - .12, ram2: S.reyes - .12, fin: S.detu - .12 };
  const gen = cEnc(1590, 900, 1.3, -40, 60, 300, -120), ens = estCamNC(1412, 1762, 760, 26, .55), llega = estCamNC(1568, 2028, rz, 30, .56, 340, 90), dos = estCamNC(1516, 1814, rz, 30, .52), cop = estCamNC(1632, 1832, cz, 28.5, .47, 300, 60),
    grupo = estCamNC(1070, 1810, 735, 45, .56, 360, 110), ram = estCamNC(1510, 1690, rz, 23, .49, 300, 55), pub3 = estCamNC(1060, 1480, 725, 48, .49, 340, 95), reg = estCamNC(1556, 1902, rz, 30, .52), la = estCamNC(1222, 1574, 716, 28, .52),
    ramCu = estCamNC(1571, 1701, rz, 23, .5, 280, 50), albaCu = estCamNC(1310, 1574, 716, 27, .5, 300, 60);
  camSet(planoTP(t, [[A, torLentoMN(gen, A, c.ens, 1.05)], [c.ens, torLentoMN(ens, c.ens, S.sevan, 1.04)], [c.llega, llega], [c.dos, torLentoMN(dos, c.dos, c.cop, 1.04)], [c.cop, torLentoMN(cop, c.cop, c.grupo, 1.04)], [c.grupo, torLentoMN(grupo, c.grupo, c.ram, 1.04)],
    [c.ram, torLentoMN(ram, c.ram, c.pub, 1.04)], [c.pub, torLentoMN(pub3, S.lacuenta, S.lacuentaE, 1.06)], [c.grupo2, grupo], [c.pub2, pub3], [c.reg, reg], [c.la, la], [c.reg2, reg], [c.la2, la], [c.cuenta, ramCu], [c.alba, albaCu], [c.pub3, pub3],
    [c.ram2, torLentoMN(ram, c.ram2, c.fin, 1.05)], [c.fin, torLentoMN(cop, c.fin, S.END, 1.04)]]));
  fill('#000');
  estParqueNC(t, { patos, ondas, palomas: 3, items: put_ => {
    /* Ramiro */
    estPatoNC(put_, t, rx, rZ, { y: ry, dx: rDx, flip: rFlip, anda: rAnda, eye: rEye, sy: rSy, cala: rCala, bote: rBote, pose: rPose, tapa: enTapa, sombrero: sinSomb ? 'no' : 'puesto', torcido });
    /* la Copia */
    if (hayCopia) { estCopiaNC(put_, t, cx, cz, { ...(llegando ? { anda: 1, fase } : {}), ...(scan != null ? { scan } : {}) }); put_(cz, () => posMark('copia', cx, 0, cz, 55)); }
    /* Madame Dúplex, Lina y Alba */
    if (hayPub) { const paso = v => v ? andarTP(t, .24) : {}, bota = (v, i) => v ? Math.abs(Math.sin(t * 9 + i)) * 2 : 0, enReg = t >= T.scan[0] && t < S.cuenta;
      duplexNC(put_, t, DU.x, dz, { y: bota(DU.va, 0), f: { ...paso(DU.va), happy: win(t, S.pidaselo - .2, S.aRosa, .1, .1) > .5 } });
      estLinaNC(put_, t, { ...paso(LI.va), wide: win(t, S.todo - .15, S.pidaselo, .1, .1) > .5 || win(t, T.F[5].t0 + .1, S.sombreroE, .1, .1) > .5 || t >= T.cuenta[3], happy: win(t, S.romantico - .2, T.F[5].t0, .1, .1) > .5 || win(t, S.muchisimo - .2, S.cuenta, .1, .1) > .5 }, LI.x, lz, { y: bota(LI.va, 1) });
      albaNC(put_, t, { ...paso(AB.va), wide: (enReg && t >= T.F[5].t0 + .1) || t >= T.cuenta[3], happy: enReg && t >= T.F[3].t0 && t < T.F[5].t0 }, AB.x, az, { y: bota(AB.va, 2), flip: win(t, S.muchisimo - .15, S.cuenta - .2, .1, .1) > .5 }); }
    /* los golpes: sus «tac» y el sombrero contra la cartulina */
    put_(-300, () => { T.tacs.forEach((q, k) => { if (t >= q && t < q + .4) ono('tac', t, q, lerp(cx0 + Q.LLEGA, cx0, (k + 1) / T.tacs.length) + 46, 8, cz - 4, '#5a6072', .4); });
      if (t >= T.tapa && t < T.tapa + .45) { ono('¡plaf!', t, T.tapa, cx0 - 46, 74, cz - 4, '#fff3c4', .45); estRayasNC(t, T.tapa, cx0 - 4, 52, cz - 4, .35); } });
  } });
  postFx(t, { tone: [255, 249, 232], vig: .4 });
  /* ----- lo de pantalla ----- */
  /* lo que ve la Copia: CONDICIÓN: QUERER · QUERER: NO CONSTA (a su izquierda) */
  if (t >= c.cop && t < c.grupo && typeof letreroNC === 'function') letreroNC(t, { lineas: Q.LETRERO.map((txt, i) => [T.letrero[i], txt]), x: .045, y: .4, px: 36, cursor: true, a: 1 });
  /* EL REGISTRO: la columna de fichas, a la derecha (en los planos del registro todos caben a su izquierda) */
  { const a = seg(t, T.scan[0] + .35, T.scan[0] + .65) * (1 - seg(t, c.cuenta - .35, c.cuenta - .05)); if (a > .01 && typeof registroNC === 'function') registroNC(t, { fichas: T.F, marca: 5, x: .655, w: .33, y: .72, techo: .24, a }); }
  /* LA CUENTA, junto a la cara de Ramiro y, después, junto a Alba, que es la que se da cuenta */
  if (t >= c.cuenta && t < c.pub3 && typeof cuentaNC === 'function') cuentaNC(t, { t0: S.cuenta + .05, ts: T.cuenta, filas: Q.CUENTA, x: .69, y: .44, px: 84, velo: .22, a: 1 - seg(t, c.pub3 - .3, c.pub3 - .04) });
  /* «De tú: no consta.» */
  if (t >= c.fin && typeof letreroNC === 'function') letreroNC(t, { lineas: [[T.detu, Q.DETU, 'ambar']], x: .045, y: .42, px: 40, cursor: true, a: 1 });
  /* la caja de diálogo, siempre abajo: todos quedan por encima */
  estCajaNC(false);
  fadeTo('#000', 1 - seg(t, A + .05, A + .85)); fadeTo('#000', seg(t, S.END - .7, S.END - .06)); }

/* =====================================================================
   QUERER · la Plaza Mayor, a las cinco
   Planos: Ramiro y la Copia, uno al lado del otro («No sé decírtelo. Mira.») · EL CAFÉ (lo que ve ella) · los dos: «Eso.» «Eso.» · LA TAZA (lo
   que ve ella; al lado, la taza en grande) · los dos · LA PUERTA de la radio (lo que ve ella): ¡toc!, «Agáchate, cariño.», «¡Gracias, cariño!» ·
   EL SOMBRERO: los dos, y Rosa, que cruza por detrás · la Copia y su suma · los dos: «Nunca coinciden.» · el altavoz · los dos, y a negro.
   ===================================================================== */
/* RAM y COP: donde miran los dos. EL CAFÉ: LINA espera delante de la fuente; Fermín llega desde FER0 hasta FER. LA TAZA: en el velador
   (CVV.TERRAZA): TEO, sentado en la silla de la izquierda; VAL, de pie al otro lado; TAZA, respecto al centro del velador. LA PUERTA: la de Radio
   Medialuna (la fachada está en z 2220; la puerta, de x −1927 a −1819): M, la marquesina que le he puesto (de x0 a x1, de `bajo` a `alto`, y lo que
   vuela); ALC: por dónde anda el alcalde (z, de x0 hasta el tope, y hasta la puerta); CLE: a cuánto le sigue Doña Clemencia. ROSA: por dónde
   cruza (z), a qué paso llega (v1) y a cuál se va (v2); lleva la bandeja en alto, por encima del sombrero de Ramiro */
const QUE_NC = { RAM: [250, 640], COP: [380, 640], LINA: [-30, 664], FER: [-142, 664], FER0: -345, TEO: [-700, 500], VAL: [-468, 494], TAZA: [-13, -5],
  M: { x0: -1964, x1: -1782, bajo: 168, alto: 196, vuela: 76, z: 2220, p0: -1917, p1: -1829 }, ALC: { z: 2186, x0: -2096, tope: -1983, fin: -1873 }, CLE: 124, ROSA: { z: 674, v1: 150, v2: 40 },
  DEFS: ['¿ACORDARSE?', '¿DIBUJAR?', '¿AGACHAR?', '¿ENDEREZAR?'], SUMA: '4 DEFINICIONES · NO COINCIDEN', copa: null };
let QUE_T_NC = null;
function queTiemposNC() { if (QUE_T_NC) return QUE_T_NC; const S = NCQUE, r2 = estR2NC, E = 'NCQUE';
  return QUE_T_NC = { cafe: estSonNC(E, 'cafe', r2(S.cafe + .3)), cafeDa: estSonNC(E, 'cafeDa', r2(S.cafe + 1.5)), defs: estSonNC(E, 'defs', [r2(S.esoC + .45), r2(S.tambienC + .75), r2(S.gracias + 1), r2(S.torcido + 1)]), corazon: estSonNC(E, 'corazon', [r2(S.taza + .6), r2(S.taza + 2.4)]),
    chistera: estSonNC(E, 'chistera', r2(S.puerta + .9)), agacha: estSonNC(E, 'agacha', r2(S.agachate + .9)), pasosRosa: estSonNC(E, 'pasosRosa', r2(S.sombrero + .3)), endereza: estSonNC(E, 'endereza', r2(S.sombrero + 1.7)), suma: estSonNC(E, 'suma', r2(S.cuatro + .5)), altavoz: estSonNC(E, 'altavoz', r2(S.unahora - .6)) }; }
/* LA CHISTERA DEL ALCALDE, SUELTA: se recorta una vez de su cuadro (desde lo alto hasta el ala) para poder agachársela. { c (el lienzo), w, h
   (celdas), pie (filas desde los pies hasta la base del ala), dx (columnas del centro de la copa al centro de los pies) } o false */
function queCopaNC() { if (QUE_NC.copa != null) return QUE_NC.copa; QUE_NC.copa = false; if (typeof ELENCO === 'undefined' || !ELENCO.prospero) return false;
  const c = elencoCanvas('prospero', { sash: true }), w = c.width, h = c.height, d = c.getContext('2d').getImageData(0, 0, w, h).data, fila = y => { let a = -1, b = -1; for (let x = 0; x < w; x++) if (d[(y * w + x) * 4 + 3] > 0) { if (a < 0) a = x; b = x; } return [a, b]; };
  let y0 = 0; while (y0 < h && fila(y0)[0] < 0) y0++; if (y0 >= h - 8) return false; const [a0, b0] = fila(y0 + 4), ancho = b0 - a0 + 1; let ya = y0 + 4; while (ya < h && fila(ya)[1] - fila(ya)[0] + 1 < ancho + 3) ya++; if (ya >= h - 4) return false;
  /* el ala son dos filas: la de arriba (ya) y la de abajo */
  const y1 = ya + 2, [a1, b1] = fila(ya + 1), s = mk(b1 - a1 + 1, y1 - y0), g = s.getContext('2d'); g.drawImage(c, a1, y0, b1 - a1 + 1, y1 - y0, 0, 0, b1 - a1 + 1, y1 - y0);
  return QUE_NC.copa = { c: s, w: b1 - a1 + 1, h: y1 - y0, pie: h - y1, dx: (a1 + b1 + 1) / 2 - ((c.foot ?? w / 2) + .5) }; }
LOAD_MO.push(['Cepillando la chistera del alcalde…', () => { queCopaNC(); }]);
/* DON PRÓSPERO, CON LA CHISTERA SUELTA: o.copa (rad: cuánto la lleva agachada hacia delante; negativo, hacia atrás); lo demás, de alcaldeNC.
   Devuelve la caja de la chistera en el mundo { x0, x1, y0, y1 } (para enmarcarla) */
function queAlcaldeNC(put_, t, f, x, z, o = {}) { const K = queCopaNC(), ang = o.copa ?? 0, dir = o.flip ? -1 : 1, cm = ELENCO.prospero.cell, y = o.y ?? 0;
  if (!K) { alcaldeNC(put_, t, f, x, z, o); return { x0: x - 22, x1: x + 22, y0: 70, y1: 186 }; }
  alcaldeNC(put_, t, { ...f, noHat: true }, x, z, { ...o, after: () => { if (z - CAM.z >= 30) { const cell = pxCell('prospero', z), [fx, fy] = pxFoot(x, y, z);
    ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.imageSmoothingEnabled = false; ctx.translate(Math.round(fx) + Math.round(dir * K.dx * cell), Math.round(fy) - K.pie * cell); ctx.scale(dir, 1); if (ang) ctx.rotate(ang); ctx.drawImage(K.c, -Math.round(K.w / 2 * cell), -K.h * cell, K.w * cell, K.h * cell); ctx.restore(); T0(); }
    if (o.after) o.after(); } });
  const bx = x + dir * K.dx * cm, by = y + K.pie * cm, L = K.h * cm, sx = Math.sin(ang) * L * dir, cy = Math.cos(ang) * L, hw = K.w * cm / 2;
  return { x0: Math.min(bx, bx + sx) - hw, x1: Math.max(bx, bx + sx) + hw, y0: by - 4, y1: by + Math.max(cy, hw * Math.abs(Math.sin(ang))) + 4 }; }
/* LA PUERTA DE RADIO MEDIALUNA, abierta, y su marquesina con el letrero AL AIRE encendido (Lola está en antena): la chistera no pasa por debajo.
   Va pegada a la fachada (z 2220): la caja vuela hacia la plaza y cuelga de dos tirantes */
function queMarquesinaNC(t) { const M = QUE_NC.M, z1 = M.z - .5, z0 = M.z - M.vuela; if (z0 - CAM.z < 60) return; const s = PS(z0), px = 1 / U;
  /* el hueco de la puerta, abierto: dentro, la penumbra del portal y la luz del estudio al fondo */
  { const P = poly3([[M.p0, -M.bajo, z1], [M.p1, -M.bajo, z1], [M.p1, -1, z1], [M.p0, -1, z1]]); if (P) { const a = PJ(0, -M.bajo, z1), b = PJ(0, 0, z1), g = ctx.createLinearGradient(0, a[1], 0, b[1]); g.addColorStop(0, 'rgb(26,18,26)'); g.addColorStop(.7, 'rgb(46,30,36)'); g.addColorStop(1, 'rgb(96,62,54)'); ctx.fillStyle = g; ctx.fill(P); }
    for (const [xa, xb] of [[M.p0, M.p0 + 7], [M.p1 - 7, M.p1]]) { const H2 = poly3([[xa, -M.bajo, z1], [xb, -M.bajo, z1], [xb, -1, z1], [xa, -1, z1]]); if (H2) { ctx.fillStyle = 'rgb(58,36,28)'; ctx.fill(H2); } } }
  /* los tirantes, de las esquinas de delante a la pared */
  ctx.strokeStyle = 'rgb(40,34,44)'; ctx.lineWidth = Math.max(px, 1.6 * s); ctx.beginPath(); for (const x of [M.x0 + 8, M.x1 - 8]) { const a = PJ(x, -M.alto, z0 + 4), b = PJ(x, -(M.alto + 62), z1); ctx.moveTo(a[0], a[1]); ctx.lineTo(b[0], b[1]); } ctx.stroke();
  /* la caja: morada, como el rótulo de la radio, con su filo dorado */
  box3({ x0: M.x0, x1: M.x1, y0: -M.alto, y1: -M.bajo, z0, z1 }, { front: [46, 22, 60], left: [32, 14, 44], right: [32, 14, 44], bottom: [24, 12, 32], top: [70, 40, 86] });
  { const a = PJ(M.x0, -M.alto, z0), b = PJ(M.x1, -M.bajo, z0), w = b[0] - a[0], h = b[1] - a[1], on = .82 + .18 * Math.sin(t * 5.2); ctx.strokeStyle = 'rgb(255,200,120)'; ctx.lineWidth = Math.max(px, 1.3 * s); ctx.strokeRect(a[0] + 2 * s, a[1] + 2 * s, w - 4 * s, h - 4 * s);
    ctx.fillStyle = `rgba(255,96,110,${on})`; ctx.font = `${h * .66}px "Bebas Neue", sans-serif`; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText('AL AIRE', a[0] + w / 2, a[1] + h * .54);
    ctx.fillStyle = 'rgb(255,226,150)'; for (let i = 0; i < 9; i++) { ctx.beginPath(); ctx.arc(a[0] + w * (.06 + .11 * i), b[1] + 2.2 * s, 2.2 * s, 0, TAU); ctx.fill(); } } }
/* LA TAZA, EN GRANDE, en pantalla (lo que amplía la Copia): una placa de las suyas y, dentro, tazaCorazonNC pintada desde una cámara de frente.
   o.a, o.x, o.y (0…1: el centro de la placa), o.lado (su tamaño, en milésimas del alto), o.dibuja (0…1: el corazón) */
function queTazaPantNC(t, o = {}) { const a = clamp(o.a ?? 1); if (a <= .01 || typeof tazaCorazonNC !== 'function') return; const k = insK(), L = (o.lado ?? 330) * k, cx = (o.x ?? .78) * W, cy = (o.y ?? .52) * H, V = typeof PAT_CV !== 'undefined' ? PAT_CV.VERDE : '190,255,214', s = .9 + .1 * sm(a);
  ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = a; ctx.fillStyle = 'rgba(8,14,11,.74)'; ctx.fillRect(cx - L / 2 * s, cy - L / 2 * s, L * s, L * s); ctx.strokeStyle = `rgba(${V},.4)`; ctx.lineWidth = Math.max(1, 1.2 * k); ctx.strokeRect(cx - L / 2 * s, cy - L / 2 * s, L * s, L * s);
  ctx.strokeStyle = `rgba(${V},.95)`; ctx.lineWidth = Math.max(1.4, 2.4 * k); ctx.beginPath(); for (const [sx, sy] of [[-1, -1], [1, -1], [-1, 1], [1, 1]]) { const x = cx + sx * L / 2 * s, y = cy + sy * L / 2 * s, l = 26 * k; ctx.moveTo(x - sx * l, y); ctx.lineTo(x, y); ctx.lineTo(x, y - sy * l); } ctx.stroke(); ctx.restore(); T0();
  /* (a z = FOC, un cm del mundo es una unidad de pantalla: la taza mide 9 cm; la base, en el centro de su plato) */
  const c0 = { x: CAM.x, y: CAM.y, z: CAM.z, zoom: CAM.zoom, tx: CAM.tx, ty: CAM.ty }, kk = L / U / 15.5; camSet({ x: 0, y: 0, z: 0, zoom: 1, tx: 0, ty: 0 });
  tazaCorazonNC((cx - W / 2 - SHX) / U - .5 * kk, -(cy + L * .3 - H / 2 - SHY) / U, FOC, { k: kk, a, dibuja: o.dibuja ?? 1, vapor: .8, t }); camSet(c0); }
function sceneQuererNC(t) { T_TP = t; SOL.on = 0; const S = NCQUE, Q = QUE_NC, T = queTiemposNC(), A = S.A, [rx, rz] = Q.RAM, [cx, cz] = Q.COP, [lx, lz] = Q.LINA, [fx1, fz] = Q.FER, [tx, tz] = Q.TEO, [vx0, vz] = Q.VAL, M = Q.M, AC = Q.ALC;
  const V = typeof CVV !== 'undefined' ? CVV.TERRAZA.mesa : [-560, 520], alto = typeof CAR_PLAZA_CV !== 'undefined' ? CAR_PLAZA_CV.terraza.alto : 38, asiento = typeof CAR_PLAZA_CV !== 'undefined' ? CAR_PLAZA_CV.terraza.asiento : 18;
  /* ----- los cortes ----- */
  const c = { cafe: S.cafe - .1, dos1: S.eso - .14, taza: S.taza - .1, dos2: S.tambien - .12, puerta: S.puerta - .1, somb: S.sombrero - .1, cuatro: S.cuatro - .1, dos3: S.nunca - .14, alt: T.altavoz - .2, fin: S.unahora + 1.42 };
  const enCafe = t >= c.cafe && t < c.dos1, enTaza = t >= c.taza && t < c.dos2, enPuerta = t >= c.puerta && t < c.somb, enSomb = t >= c.somb && t < c.cuatro, enAlt = t >= c.alt && t < c.fin, pov = enCafe || enTaza || enPuerta;
  /* ----- EL CAFÉ: Fermín llega con el vaso por delante y se lo da ----- */
  const fu = seg(t, T.cafe, T.cafeDa - .12), fx = lerp(Q.FER0, fx1, sm(fu)), fAnda = fu > 0 && fu < 1, fBota = fAnda ? Math.abs(Math.sin(t * 9)) * 1.8 : 0, da = sm(seg(t, T.cafeDa, T.cafeDa + .42)),
    vaso = [lerp(fx + 19, lx - 20, da), lerp(21 + fBota, 23, da) + Math.sin(da * PI) * 7, lerp(fz, lz, da) - 3];
  /* ----- LA TAZA: Valeria se inclina sobre el velador y dibuja; Teo se pone colorado ----- */
  const dib = seg(t, T.corazon[0], T.corazon[1]), inclina = sm(seg(t, T.corazon[0] - .35, T.corazon[0])) - sm(seg(t, T.corazon[1] + .15, T.corazon[1] + .5)), vx = vx0 - 12 * inclina + (dib > 0 && dib < 1 ? Math.sin(t * 16) * .7 : 0), taza = [V[0] + Q.TAZA[0], alto, V[1] + Q.TAZA[1]];
  /* ----- LA PUERTA: el alcalde llega, ¡toc!, se queda mirando la marquesina; Doña Clemencia da un saltito y le agacha la chistera; y pasa ----- */
  const eT = t - T.chistera, eA = t - T.agacha, pasa = sm(seg(t, S.gracias + .2, S.graciasE + .2)), llegaA = seg(t, c.puerta - 1.2, T.chistera),
    ax = eT < 0 ? lerp(AC.x0 - 90, AC.tope, llegaA) : lerp(AC.tope - 13 * (1 - Math.exp(-eT * 9)), AC.fin, pasa), aAnda = eT < 0 || (pasa > 0 && pasa < 1),
    copa = eA >= 0 ? 1.13 * (1 - Math.exp(-eA * 8) * Math.cos(eA * 13)) : eT >= 0 ? -.24 * Math.exp(-eT * 5) * Math.cos(eT * 17) : 0,
    acerca = sm(seg(t, T.agacha - .5, T.agacha - .12)) - sm(seg(t, T.agacha + .25, T.agacha + .7)), clx = (eT < 0 ? lerp(AC.x0 - 90, AC.tope, llegaA) : lerp(AC.tope - 13, AC.fin, pasa)) - Q.CLE + (Q.CLE - 60) * acerca, clY = Math.sin(seg(t, T.agacha - .2, T.agacha + .14) * PI) * 24, clAnda = eT < 0 || (acerca > 0 && acerca < 1) || (pasa > 0 && pasa < 1);
  /* ----- EL SOMBRERO: Ramiro lo lleva torcido desde el estanque; Rosa cruza por detrás, de derecha a izquierda, a buen paso; cuando ya lo ha
     pasado, se echa un momento atrás, se lo endereza y sigue, más despacio: «Torcido, Lagos.» lo dice ya a su izquierda, sin taparse con él ----- */
  const eE = t - T.endereza, rox = rx - 66 - (eE < 0 ? Q.ROSA.v1 * eE : Q.ROSA.v2 * eE + (Q.ROSA.v1 - Q.ROSA.v2) * (1 - Math.exp(-eE * 5)) / 5), hayRosa = enSomb, toque = eE > -.2 && eE < .2 ? Math.cos(eE / .2 * PI / 2) : 0,
    torcido = eE < 0 ? .8 : 0, rBote = eE >= 0 && eE < .3 ? 2.2 * Math.sin(eE / .3 * PI) : 0;
  /* ----- Ramiro y la Copia ----- */
  const miraElla = t < S.mira + 1.0 || win(t, S.nunca - .1, S.nuncaCE + .3, .05, .05) > .5 || t >= S.unahora + 2.6, rEye = eE >= 0 && eE < .9 ? 'w' : win(t, S.unahora + 1.5, S.unahoraE + .5, .05, .05) > .5 ? 'w' : undefined;
  let scan = null; if (t >= T.suma - .35 && t < T.suma + 1.3) scan = (t - T.suma + .35) / 1.65;
  /* ----- las cámaras ----- */
  const dosA = estCamNC(10, 610, rz, 60, .47, 520, 130), dos = estCamNC(190, 450, rz, 30, .5, 420, 85), cafe = estCamNC(-306, 74, lz, 32, .54, 460, 95), tazaC = estCamNC(-800, -350, 505, 62, .52, 440, 110), puerta = estCamNC(-2300, -1730, AC.z, 0, .9, 986, 150),
    somb = estCamNC(30, 584, rz, 46, .56, 480, 105), copC = estCamNC(274, 444, cz, 28.5, .52, 380, 60), alt = estCamNC(830, 1170, 596, 292, .5, 520, 255);
  camSet(planoTP(t, [[A, torLentoMN(dosA, A, c.cafe, 1.07)], [c.cafe, torLentoMN(cafe, c.cafe, c.dos1, 1.04)], [c.dos1, dos], [c.taza, torLentoMN(tazaC, c.taza, c.dos2, 1.04)], [c.dos2, dos], [c.puerta, puerta], [c.somb, somb], [c.cuatro, torLentoMN(copC, c.cuatro, c.dos3, 1.04)], [c.dos3, dos],
    [c.alt, torLentoMN(alt, c.alt, c.fin, 1.05)], [c.fin, torLentoMN(dos, c.fin, S.END, 1.06)]]));
  fill('#000');
  const plaza = typeof plazaNC === 'function' ? plazaNC : (tt, o) => plazaRR(tt, { dia: 'siete', fiesta: false, mesa: false, atril: false, sillitas: false, decretos: 0, cajones: 0, rejilla: 0, silla: null, hour: 17, night: 0, items: o.items });
  let CH = null;
  plaza(t, { hora: 'tarde', hour: 17 + (t - A) / 3600, gente: t >= c.cuatro && t < c.dos3 ? 0 : .34, suena: pulsoTP(t, T.altavoz, S.unahoraE + .2, .15, .4), bus: null, parada: true,
    velador: { tazas: 0, encima: (x, y, z) => { if (typeof tazaCorazonNC === 'function') tazaCorazonNC(x + Q.TAZA[0], y, z + Q.TAZA[1], { dibuja: dib, vapor: .6, k: 1.25, t }); } }, items: put_ => {
    /* Ramiro y la Copia */
    estPatoNC(put_, t, rx, rz, { flip: !miraElla, eye: rEye, torcido, bote: rBote });
    estCopiaNC(put_, t, cx, cz, scan != null ? { scan } : {}); put_(cz, () => posMark('copia', cx, 0, cz, 55));
    /* Lina y Fermín, delante de la fuente */
    estLinaNC(put_, t, { happy: t >= T.cafeDa + .3, wide: win(t, T.cafeDa - .1, T.cafeDa + .5, .05, .1) > .5 }, lx, lz, { flip: true });
    if (t >= c.cafe) vecTP(put_, t, 'fermin', { blush: t >= S.sinazucar + .25, happy: t >= S.sinazucarE - .5, ...(fAnda ? andarTP(t, .22) : {}) }, fx, fz, { y: fBota });
    if (t >= c.cafe) put_(Math.min(fz, lz) - 4, () => { if (typeof cafeNC === 'function') cafeNC(vaso[0], vaso[1], vaso[2], { vapor: .7, k: 1.6, t }); });
    /* Teo, en el velador; Valeria, de pie, con el corazón */
    vecTP(put_, t, 'teo', { blush: t >= T.corazon[1] - .25, happy: t >= T.corazon[1] + .1, mouthO: win(t, T.corazon[0] + .5, T.corazon[1] - .2, .1, .1) > .5 }, tx, tz, { y: asiento });
    vecTP(put_, t, 'valeria', { happy: true, wink: win(t, T.corazon[1] + .15, T.corazon[1] + .8, .05, .05) > .5 }, vx, vz, { flip: true });
    /* la puerta de la radio, el alcalde y Doña Clemencia */
    put_(M.z - 1, () => queMarquesinaNC(t));
    if (enPuerta) { CH = queAlcaldeNC(put_, t, { happy: eA >= .35, wide: eT >= 0 && eA < 0, ...(aAnda ? andarTP(t, .3) : {}) }, ax, AC.z, { copa, y: aAnda ? Math.abs(Math.sin(t * 7)) * 1.5 : 0, flip: win(t, T.chistera + 1.1, T.agacha - .5, .05, .05) > .5 });
      vecTP(put_, t, 'clemencia', { happy: t >= S.agachate - .2, ...(clAnda && !clY ? andarTP(t, .3) : {}) }, clx, AC.z, { y: clY + (clAnda && !clY ? Math.abs(Math.sin(t * 7 + 1)) * 1.5 : 0) });
      put_(-300, () => { if (eT >= 0 && eT < .45) { ono('¡toc!', t, T.chistera, M.x0 - 30, 206, AC.z, '#fff3c4', .45); estRayasNC(t, T.chistera, M.x0 - 6, 176, AC.z, .35, 1.6); } }); }
    /* Rosa, con su bandeja */
    if (hayRosa) { const y = Math.abs(Math.sin(t * 9.5)) * 1.8 + 5 * toque; vecTP(put_, t, 'rosa', { happy: true, ...andarTP(t, .22) }, rox + 14 * toque, Q.ROSA.z, { flip: true, y });
      if (typeof bandejaCV === 'function') put_(Q.ROSA.z - 8.4, () => bandejaCV(rox - 30 + 14 * toque, 62 + y, Q.ROSA.z - 8, { n: 9 }));
      put_(-300, () => estRayasNC(t, T.endereza, rx - 3, 47, rz - 1, .4)); }
  }, fx: () => {} });
  postFx(t, typeof tonoPlazaNC === 'function' ? tonoPlazaNC('tarde') : { tone: [255, 232, 198], vig: .46 });
  /* ----- lo de pantalla: QUERER: y sus definiciones (arriba a la izquierda). En las viñetas, lo que ve ella: sus corchetes y una caja sobre la cosa ----- */
  { const cajas = enCafe ? [{ x0: vaso[0] - 8, x1: vaso[0] + 8, y0: vaso[1] - 2, y1: vaso[1] + 22, z: vaso[2], txt: 'CAFÉ', t0: T.cafe + .25, abajo: true }]
      : enTaza ? [{ x0: taza[0] - 10, x1: taza[0] + 10, y0: taza[1] - 2, y1: taza[1] + 15, z: taza[2], txt: 'TAZA', t0: c.taza + .35, abajo: true }]
      : enPuerta && CH ? [{ ...CH, z: AC.z, txt: 'CHISTERA', t0: c.puerta + .3 }] : null;
    const o = { defs: Q.DEFS.map((txt, i) => [T.defs[i], txt]), suma: { t0: T.suma, txt: Q.SUMA }, t0: S.cafe + .35, a: 1 - seg(t, S.END - 1.1, S.END - .7) };
    if (typeof quererNC === 'function') quererNC(t, pov ? { ...o, cajas: cajas || [], gris: 0 } : { ...o, marco: false }); }
  /* la taza, en grande, mientras Valeria dibuja */
  if (enTaza) queTazaPantNC(t, { a: pulsoTP(t, T.corazon[0] - .3, c.dos2 + .2, .2, .2), x: .53, y: .36, lado: 320, dibuja: dib });
  /* la caja de diálogo: abajo; en la puerta, arriba (el alcalde tiene la cara a ras de suelo) */
  estCajaNC(enPuerta);
  fadeTo('#000', 1 - seg(t, A + .05, A + .75)); fadeTo('#000', seg(t, S.END - .78, S.END - .08)); }
