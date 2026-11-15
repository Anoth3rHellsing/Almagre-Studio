/* =====================================================================
   SOLO PARA TUS VOTOS · ¿QUÉ ES VOTAR? y CANDIDATURAS (agente E)
   sceneVotarSV (SVVOT): el vestíbulo, martes a las ocho. Llegan Lina, Ramiro, Alba y Severino con su cartera; dos becarios portavoces
     («No consta»); Severino se sube al mostrador y cuelga su rótulo; Don Próspero se queda delante del arco, que se pone en rojo
     («Por exceso de amabilidad»); «Votar es decidir juntos. Uno por uno» (la cola lo repite a saltitos, uno por uno); las tres reglas, con
     su tablero; todas las cabezas hacia Ramiro, que le iba a dar una patada al arco y baja la pata.
   sceneCandidatosSV (SVCAN): la mesa de candidaturas, a las diez y media. Todo pasa en una fila, de izquierda a derecha: Severino en el
     mostrador, el turno, la cola, el hueco y los observadores (Ramiro, Lina, Alba). Dúplex y sus dos caras; Don Tarifa, que no cabe en
     ningún plano; el becario que se equivocó de cola (y, al volverse, ya tiene tres detrás; admitido, se va al ascensor); y, tac, tac, tac,
     la Copia plastificada, que pasa por delante del original sin mirarlo, escribe «Ramiro Lagos», se tumba en el mostrador como un carné,
     se planta al lado de Ramiro para el cotejo (uno mate y otro brillante; Severino, con su lupa) y se lleva el sello COMPULSADA.
     La pata de Ramiro sube; el paraguas de Lina, delante; baja. Y la cartulina se vuelve hacia ellos, de canto: «...Observan».
   Todo es función de t. Los instantes de cada golpe son los de la música (SON_SV, en 65_musica.js: se leen al dibujar, nunca en la carga)
   y, si no existe, las mismas cuentas desde las marcas. Lo de otros módulos (copiaPlastSV, los insertos de 22_urnas.js, arcoRojoSV…) se
   llama con guarda y tiene aquí un dibujo de reserva sencillo.
   Ojo con el vestíbulo: el arco (z 520) y su máquina (z 600…650) dibujan basura si la cámara los deja atrás: todas las cámaras van por
   delante de z 300. La caja de diálogo va siempre arriba (canCajaSV): las cabezas de quien habla quedan por debajo de y −240. Solo la
   primera línea de cada escena va abajo, para no pisar el rótulo de la hora.
   ===================================================================== */
/* ---------- ayudas de cámara y de puesta en escena (de las dos escenas) ---------- */
/* una cámara que encuadra el punto (x, z) del suelo: ps = unidades de pantalla por cm a esa profundidad; pie = dónde cae el suelo en
   pantalla (unidades, + hacia abajo); o.d (a qué distancia está la cámara), o.alt (su altura en cm), o.dx (desplazada a un lado: escorzo) */
const canCamSV = (x, z, ps, pie = 330, o = {}) => cEncXCB(x, z, ps, 0, pie, x + (o.dx ?? 0), z - (o.d ?? 380), -(o.alt ?? 70));
/* hacia dónde mira: los de cartón (becarios, Lina, Alba, Blas) se dibujan mirando a la izquierda y los patos a la derecha */
const canMiraSV = (id, x, hacia) => id === 'ramiro' || id === 'copia' ? hacia < x : hacia > x;
/* el respingo de quien se vuelve de golpe en t0 */
const canBoteSV = (t, t0, h = 7) => Math.sin(seg(t, t0, t0 + .22) * PI) * h;
/* la caja de diálogo, siempre arriba (o abajo, mientras el rótulo de la hora sigue en pantalla): se llama al final de la escena */
function canCajaSV(abajo) { for (const k of ['becarioA', 'becario', 'lina', 'severino', 'prospero', 'ramiro', 'duplex', 'tarifa', 'blas', 'copia', 'b48']) POS[k] = abajo ? 0 : H; }
/* los instantes de los golpes: los de la música si está; si no, las mismas cuentas desde las marcas */
let CAN_T_SV = null;
function canTiemposSV() { if (CAN_T_SV) return CAN_T_SV; const Z = typeof SON_SV !== 'undefined' ? SON_SV : {}, V = SVVOT, C = SVCAN, tacs = [];
  for (let k = 0; k < 5; k++) tacs.push(C.tac + .15 + k * .6);
  return CAN_T_SV = { clacs: (Z.clacsVot || [V.vestibulo + .5, V.vestibulo + 2.2, V.archivoE + .2, V.notarioE + .18, V.juntaE + .2]).concat([V.viernesE + .35]), arco: Z.arco ?? V.arco + .3, cartera: Z.cartera ?? V.reglas + .3, cuac: Z.cuac ?? V.cuac + .3,
    reglas: Z.reglas || [V.regla1 + .42, V.regla2 + .42, V.regla3 + .45], pams: Z.pams || [C.pam1 + .5, C.pam2 + .5, C.pam3 + .8, C.pam4 + .65], tacs: Z.tacsCan && Z.tacsCan.length ? Z.tacsCan : tacs, plaf: Z.plaf ?? C.tiende + .9,
    tacsCot: Z.tacsCot || [0, 1, 2, 3].map(k => C.coteja2 + .45 + k * .6), vistos: Z.vistos || [.39, 1.45, 2.6].map(d => C.coincide + d), coincide: Z.coincide ?? C.coincide + 3.67, patada: Z.patada ?? C.patada + .3, baja: Z.baja ?? C.baja + .4 }; }
/* un velo oscuro para los insertos y una onomatopeya de sello */
const canVeloSV = a => torVeloMN(a, '16,18,26');
/* Lina, observadora, con su paraguas rosa cerrado en la mano (o.sinParaguas: lo lleva la escena) */
function canLinaSV(put_, t, f, x, z, o = {}) { obsSV(put_, t, 'lina', f, x, z, { ...o, after: () => { if (!o.sinParaguas && z - CAM.z > 30 && typeof nocParaguasRR === 'function') nocParaguasRR(x + (o.flip ? 10 : -10), o.y ?? 0, z, !o.flip, o.flip ? .12 : -.12); if (o.after) o.after(); } }); }
/* Alba (la 48, con su lazo) */
function canAlbaSV(put_, t, f, x, z, o = {}) { vecTP(put_, t, 'b48', { lazo: true, sinCorbata: true, ...f }, x, z, o); }
/* una fila de becarios por el camino de la cola del reloj (MNV.COLA), uno a uno: o.avance (cm que ha avanzado la fila: un paso por ¡CLAC!), o.mira (x hacia la que miran todos;
   si no, hacia el reloj), o.bote(i) (cm que salta el i), o.f(i) (cara), o.tarjeta (a qué altura lleva la tarjeta el primero), o.tope (hasta dónde llega la fila) */
function canColaSV(put_, t, o = {}) { const P = MNV.COLA, paso = 78, n0 = Math.floor((o.avance ?? 0) / paso + 1e-6), av = (o.avance ?? 0) - n0 * paso, hop = Math.max(0, Math.sin(av / paso * PI)) * 5;
  for (let i = 0; (i + 1) * paso - av <= (o.tope ?? 568); i++) { const j = i + n0, a = clamp(((o.tope ?? 568) - (i + 1) * paso + av) / 40), [x, z, k] = torCaminoMN(P, (i + 1) * paso - av), dx = P[k - 1][0] - P[k][0], fl = Math.abs(dx) > 1 ? dx > 0 : P[k - 1][1] - P[k][1] < 0, id = canQuienSV(j), y = hop + (o.bote ? o.bote(i) : 0);
    vecTP(put_, t + j * .37, id, { talk: false, ...(o.f ? o.f(i) : {}) }, x, z, { y, flip: o.mira != null ? canMiraSV(id, x, o.mira) : fl, noMark: true, a, shadow: a > .6, after: i === 0 && o.tarjeta ? () => relTarjetaMN(x, y, z, o.tarjeta) : null }); } }
const canQuienSV = j => hsh(j, 7) < .2 ? 'becarioA' : 'becario';
/* la cartera del notario (30 × 22 cm): cerrada, o abierta de par en par (abre 0…1) con sus papeles asomando */
function canCarteraSV(x, y, z, abre = 0) { if (z - CAM.z < 20) return; const p = PJ(x, -y, z), s = PS(z), K = 'rgb(40,28,26)', C = 'rgb(134,84,52)', c = 'rgb(104,62,40)';
  ctx.fillStyle = K; ctx.fillRect(p[0] - 16 * s, p[1] - 21 * s, 32 * s, 21 * s); ctx.fillStyle = C; ctx.fillRect(p[0] - 15 * s, p[1] - 20 * s, 30 * s, 19 * s); ctx.fillStyle = c; ctx.fillRect(p[0] - 15 * s, p[1] - 6 * s, 30 * s, 5 * s);
  if (abre > .02) { const h = 19 * s * abre; ctx.fillStyle = 'rgb(246,244,236)'; ctx.fillRect(p[0] - 12 * s, p[1] - 21 * s - h * .55, 24 * s, h * .55 + 2 * s); ctx.fillStyle = 'rgb(150,150,160)'; for (let i = 0; i < 3; i++) ctx.fillRect(p[0] - 9 * s, p[1] - 21 * s - h * .5 + i * 3 * s * abre, 18 * s, .8 * s);
    ctx.fillStyle = K; ctx.fillRect(p[0] - 16 * s, p[1] - 21 * s - h - s, 32 * s, h + s); ctx.fillStyle = c; ctx.fillRect(p[0] - 15 * s, p[1] - 21 * s - h, 30 * s, h - s); }
  else { ctx.fillStyle = K; ctx.fillRect(p[0] - 6 * s, p[1] - 26 * s, 12 * s, 6 * s); ctx.fillStyle = 'rgb(206,206,214)'; ctx.fillRect(p[0] - 4 * s, p[1] - 24 * s, 8 * s, 4 * s); }
  ctx.fillStyle = 'rgb(226,190,90)'; ctx.fillRect(p[0] - 2.5 * s, p[1] - (abre > .02 ? 20 : 15) * s, 5 * s, 4 * s); }
/* el tampón del notario (mango de madera y goma): alto = cuánto está levantado (cm) */
function canTamponSV(x, y, z, alto = 0, k = 1) { if (z - CAM.z < 20) return; const p = PJ(x, -(y + alto), z), s = PS(z) * k; ctx.fillStyle = 'rgb(30,26,32)'; ctx.fillRect(p[0] - 7 * s, p[1] - 6 * s, 14 * s, 6 * s); ctx.fillStyle = 'rgb(112,58,168)'; ctx.fillRect(p[0] - 6 * s, p[1] - 2 * s, 12 * s, 2 * s);
  ctx.fillStyle = 'rgb(30,26,32)'; ctx.fillRect(p[0] - 3.5 * s, p[1] - 17 * s, 7 * s, 12 * s); ctx.fillStyle = 'rgb(170,110,60)'; ctx.fillRect(p[0] - 2.5 * s, p[1] - 16 * s, 5 * s, 10 * s); ctx.fillStyle = 'rgb(206,150,90)'; ctx.fillRect(p[0] - 2.5 * s, p[1] - 16 * s, 2 * s, 10 * s); }
/* ---------- los insertos: los de 22_urnas.js si están; si no, una hoja sencilla con lo mismo ---------- */
function canHojaResSV(o, w0, pinta) { const a = o.a ?? 1; if (a <= .01) return; const k = insK(), w = (o.w ?? w0) * k; ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = a; ctx.translate((o.x ?? .5) * W, (o.y ?? .5) * H); ctx.rotate(o.rot ?? -.03); ctx.textAlign = 'left'; ctx.textBaseline = 'middle'; pinta(w); ctx.restore(); T0(); }
function canTintaResSV(txt, w, u, col = '112,58,168') { if (u <= 0) return; const e = clamp(u), sc = lerp(1.7, 1, sm(e)); ctx.save(); ctx.rotate(-.12); ctx.scale(sc, sc); ctx.globalAlpha *= clamp(e * 3); ctx.strokeStyle = `rgba(${col},.9)`; ctx.fillStyle = `rgba(${col},.92)`; ctx.lineWidth = w * .012; ctx.font = `${w * .13}px "Bebas Neue", sans-serif`; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  const tw = ctx.measureText(txt).width + w * .08; ctx.strokeRect(-tw / 2, -w * .085, tw, w * .17); ctx.fillText(txt, 0, w * .008); ctx.restore(); }
function canReglamentoSV(t, o = {}) { if (typeof reglamentoPantSV === 'function') return reglamentoPantSV(t, o);
  canHojaResSV(o, 620, w => { const h = w * .72, n = o.n ?? 0, R = ['1 · VALE LO QUE PONE EL PAPEL', '2 · LA URNA ES EL RELOJ: UN BECARIO, UN CLAC', '3 · LOS OBSERVADORES OBSERVAN. NO TOCAN'];
    ctx.fillStyle = 'rgb(150,112,74)'; ctx.fillRect(-w / 2, -h / 2, w, h); ctx.fillStyle = 'rgb(248,246,238)'; ctx.fillRect(-w * .46, -h * .44, w * .92, h * .88); ctx.fillStyle = 'rgb(58,60,72)'; ctx.font = `700 ${w * .05}px "Space Mono", monospace`; ctx.fillText('REGLAMENTO ELECTORAL', -w * .42, -h * .32);
    ctx.font = `700 ${w * .031}px "Space Mono", monospace`; R.forEach((r, i) => { const u = clamp(n - i); if (u <= 0) return; ctx.globalAlpha = (o.a ?? 1) * clamp(u * 4); ctx.fillStyle = 'rgb(112,58,168)'; ctx.fillText(r, -w * .42, -h * .12 + i * h * .17); }); }); }
function canFormSV(t, o = {}) { if (typeof formE1PantSV === 'function') return formE1PantSV(t, o);
  canHojaResSV(o, 470, w => { const h = w * 1.3; ctx.fillStyle = 'rgb(248,246,238)'; ctx.fillRect(-w / 2, -h / 2, w, h); ctx.fillStyle = 'rgb(58,60,72)'; ctx.font = `700 ${w * .05}px "Space Mono", monospace`; ctx.fillText('FORMULARIO E-1', -w * .42, -h * .38); ctx.font = `${w * .036}px "Space Mono", monospace`; ctx.fillText('CANDIDATURA A DIRECCIÓN', -w * .42, -h * .31);
    ctx.font = `700 ${w * .045}px "Space Mono", monospace`; ctx.fillText('Nombre:', -w * .42, -h * .14); ctx.fillText('Programa:', -w * .42, h * .02); ctx.fillRect(-w * .16, -h * .12, w * .58, w * .006); ctx.fillRect(-w * .1, h * .04, w * .52, w * .006);
    const nom = o.nombre ?? ''; if (nom === '') { ctx.fillStyle = 'rgba(255,224,110,.5)'; ctx.fillRect(-w * .17, -h * .19, w * .6, h * .08); } else { ctx.fillStyle = 'rgb(38,52,120)'; ctx.font = `700 ${w * .075}px "Caveat", cursive`; ctx.fillText(nom.slice(0, Math.ceil(nom.length * clamp(o.escribe ?? 1))), -w * .14, -h * .155); }
    ctx.translate(w * .06, h * .26); canTintaResSV(o.selloTxt || 'ADMITIDA', w, o.sello ?? 0); }); }
function canSelloSV(t, txt, o = {}) { if (typeof selloPantSV === 'function') return selloPantSV(t, txt, o); canHojaResSV(o, 620, w => canTintaResSV(txt, w * 1.5, o.u ?? 1)); }
function canCotejoSV(t, o = {}) { if (typeof cotejoPantSV === 'function') return cotejoPantSV(t, o);
  canHojaResSV(o, 720, w => { const h = w * .74, n = o.n ?? 0, voz = o.voz ?? 0; ctx.fillStyle = 'rgb(240,232,206)'; ctx.fillRect(-w / 2, -h / 2, w, h); ctx.fillStyle = 'rgb(58,60,72)'; ctx.fillRect(-w * .003, -h * .46, w * .006, h * .5); ctx.font = `700 ${w * .045}px "Space Mono", monospace`; ctx.textAlign = 'center'; ctx.fillText('ORIGINAL', -w * .25, -h * .4); ctx.fillText('COPIA', w * .25, -h * .4);
    ctx.imageSmoothingEnabled = false; const a = elencoCanvas('ramiro', { spy: true }), b = elencoCanvas('copia', { spy: true, shades: true }), c = w * .014; ctx.drawImage(a, -w * .25 - a.width * c / 2, -h * .33, a.width * c, a.height * c); ctx.drawImage(b, w * .25 - b.width * c / 2, -h * .33, b.width * c, b.height * c);
    ctx.textAlign = 'left'; ['PICO', 'SOMBRERO', 'GABARDINA'].forEach((s, i) => { ctx.fillStyle = 'rgb(58,60,72)'; ctx.fillText(s, -w * .42 + i * w * .27, h * .2); if (n > i + .5) { ctx.fillStyle = 'rgb(40,130,70)'; ctx.fillText('✓', -w * .42 + i * w * .27 + ctx.measureText(s).width + w * .01, h * .2); } });
    if (voz > 0) { ctx.globalAlpha = (o.a ?? 1) * clamp(voz * 3); ctx.fillStyle = 'rgb(58,60,72)'; ctx.fillText('VOZ: CUAC / CUEC', -w * .42, h * .34); if (voz > .6) { ctx.fillStyle = 'rgb(110,110,120)'; ctx.font = `700 ${w * .07}px "Caveat", cursive`; ctx.fillText('casi', w * .12, h * .33); } } }); }
/* la pancarta, el rótulo del mostrador y el arco en rojo, si aún no existen los de 22_urnas.js: lo mínimo para que se entienda */
function canDecoResSV(put_, t, o) {
  if (o.pancarta && typeof pancartaSV !== 'function') put_(VE.ZB - 3, () => { const p = PJ(0, -318, VE.ZB - 2), s = PS(VE.ZB); ctx.font = `700 ${34 * s}px "Caveat", cursive`; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; const w = ctx.measureText(o.pancarta).width + 40 * s; ctx.fillStyle = 'rgb(246,244,236)'; ctx.fillRect(p[0] - w / 2, p[1] - 24 * s, w, 48 * s); ctx.fillStyle = 'rgb(40,60,150)'; ctx.fillText(o.pancarta, p[0], p[1]); });
  if (o.mesa && typeof rotuloMesaSV !== 'function') put_(VE.DESK.z0 - 2, () => { const p = PJ(SVV.MESA.x, -30, VE.DESK.z0 - 1), s = PS(VE.DESK.z0); ctx.font = `700 ${9 * s}px "Space Mono", monospace`; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; const w = ctx.measureText(o.mesa).width + 16 * s; ctx.fillStyle = 'rgb(240,232,206)'; ctx.fillRect(p[0] - w / 2, p[1] - 14 * s, w, 28 * s); ctx.fillStyle = 'rgb(58,60,72)'; ctx.fillText(o.mesa, p[0], p[1]); });
  if (o.arcoRojo && typeof arcoRojoSV !== 'function') put_(VE.ARCO.z - 1, () => { const A = VE.ARCO, p = PJ(A.x, -A.h - 13, A.z - 13.5), s = PS(A.z), on = Math.floor(t * 5) % 2 === 0; ctx.fillStyle = 'rgb(40,12,14)'; ctx.fillRect(p[0] - 58 * s, p[1] - 10 * s, 116 * s, 20 * s); ctx.fillStyle = on ? 'rgb(255,70,60)' : 'rgb(130,30,30)'; ctx.font = `700 ${Math.max(3, 13 * s)}px "Space Mono", monospace`; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText('EXPULSADO', p[0], p[1]); if (on) LGT(p[0], p[1], 150 * s, '255,70,60', .5); }); }

/* =========================== ¿QUÉ ES VOTAR? =========================== */
/* quién está dónde: Severino llega con los demás (SEV0) y se sube al mostrador (SEV, a SY cm); los dos portavoces (BA el blanco, BB), delante de
   la cola; Próspero, delante del arco; Ramiro, Lina y Alba, a la derecha */
const VOT_SV = { SEV: [-470, 600], SY: 65, SEV0: [35, 445], BA: [-310, 480], BB: [-185, 470], PRO: [0, 455], RAM: [150, 440], RAM1: [118, 468], LIN: [275, 450], ALB: [400, 470] };
function sceneVotarSV(t) { T_TP = t; SOL.on = 0; const S = SVVOT, V = VOT_SV, T = canTiemposSV(), A = S.A;
  /* ----- quién está dónde ----- */
  const anda = P => P.mueve ? andarTP(t, .18) : {};
  const LI = rutaCB(t, [[A + .1, 300, 150], [A + 3.0, ...V.LIN]]), RA0 = rutaCB(t, [[A + .3, 200, 130], [A + 3.3, ...V.RAM]]), AL = rutaCB(t, [[A + .5, 440, 140], [A + 3.5, ...V.ALB]]);
  /* Severino: con los demás; «Severino Mansilla.», y al mostrador (el corte lo salta: en el plano del mostrador entra por la derecha y sube de un brinco) */
  const tVa = S.junta + 1.3, tCorte = S.junta + 1.72, tSube = tCorte + .55, tArriba = tSube + .42, tRot = tArriba + .12,
    SE = rutaCB(t, [[A + .7, 70, 120], [A + 3.7, ...V.SEV0], [tVa, ...V.SEV0], [tCorte - .02, -110, 470], [tCorte, -305, 600], [tSube, -326, 600], [tArriba, -410, 600], [tArriba + .5, ...V.SEV]]),
    sube = seg(t, tSube, tArriba), sy = V.SY * sm(sube) + Math.sin(sube * PI) * 24, enMesa = t >= tArriba;
  /* Próspero: llega el último y se para en la raya; el arco se pone en rojo */
  const PR = rutaCB(t, [[S.arco - .9, 60, 150], [T.arco - .08, ...V.PRO]]), hayPro = t >= S.arco - .9, rojo = t >= T.arco, saluda = win(t, S.expulsado, S.expulsadoE) ? Math.abs(Math.sin(t * 7)) * 4 : 0;
  /* Ramiro: el arco le pita a Próspero y a él se le va la pata: se arrima al poste y la levanta; «No tocan»: todos le miran; la baja */
  const tMiran = S.miranR + .08, arrima = sm(seg(t, S.regla2 + 1.6, S.regla3 + 1.2)), pata = sm(seg(t, S.regla3 + 2.0, S.regla3 + 2.9)) - sm(seg(t, S.miranR + .95, S.cuac - .1)),
    rx = t < A + 3.3 ? RA0.x : lerp(V.RAM[0], V.RAM1[0], arrima), rz = t < A + 3.3 ? RA0.z : lerp(V.RAM[1], V.RAM1[1], arrima), miran = t >= tMiran && t < S.viernes - .3;
  /* la cola del reloj ficha de vez en cuando (un paso por ¡CLAC!; el que ha fichado se va al ascensor) y mira a quien habla; con «Uno por uno», un saltito cada uno, por orden */
  let avance = 0, clac = 0; const salen = []; let lift = 0;
  T.clacs.forEach((c, m) => { avance += sm(seg(t, c + .35, c + .7)); const u = (t - c + .16) / .42; if (u > 0 && u < 1) clac = u; const s = (t - c - .7) * 190; if (s >= 0 && s <= 466) { salen.push([m, s]); lift = Math.max(lift, .38 * clamp(Math.min((s - 250) / 90, (480 - s) / 12))); } }); avance *= 78;
  const tUno = S.votar + 1.42, ola = i => Math.sin(seg(t, tUno + i * .13, tUno + i * .13 + .26) * PI) * 9,
    colaMira = miran ? rx : t >= S.reglas - .3 || win(t, S.junta + 1.9, S.arco) || win(t, S.doyfe - .2, S.reglas) ? V.SEV[0] : t >= S.arco + .5 ? V.PRO[0] : t >= S.archivo ? 200 : null;
  /* ----- las cámaras ----- */
  const gen = cEncXCB(20, 470, 1.5, -80, 120, -100, -260, -250), portDos = canCamSV(-247, 475, 5.2, 190, { dx: -150 }), obsG = canCamSV(222, 450, 3.75, 240),
    mesaM = canCamSV(-500, 600, 4.1, 385), proW = canCamSV(-40, 455, 2.4, 290, { alt: 220, d: 420 }), bbCU = canCamSV(-165, 470, 8, 300, { d: 330, dx: 100 }), proM = canCamSV(20, 455, 5, 385, { alt: 40 }),
    proTres = canCamSV(-140, 465, 3.7, 400, { alt: 50, dx: -150 }), proCU = canCamSV(-14, 455, 6.6, 410, { alt: 40 }), sevCU = canCamSV(-470, 600, 6.0, 665, { d: 340 }), regC = canCamSV(-587, 600, 4.6, 400),
    genQ = cEncXCB(-30, 560, 1.55, -80, 110, -100, -220, -260), miranW = canCamSV(27, 455, 2.15, 280, { alt: 220, d: 420 }), ramM = canCamSV(200, 450, 5.4, 320, { alt: 50 });
  const cam = planoTP(t, [[A, torLentoMN(gen, A, S.archivo, 1.05)], [S.archivo - .12, portDos], [S.noconsta - .1, torPushMN(portDos, 1.16)], [S.notario - .12, obsG], [tCorte, mesaM], [S.arco - .02, proW],
    [S.porque - .12, bbCU], [S.amabilidad - .12, proM], [S.sepuede - .12, torPushMN(portDos, 1.12)], [S.vuelva - .12, proTres], [S.pueblo - .12, proCU], [S.votar - .12, torLentoMN(genQ, S.votar, S.votarE, 1.07)],
    [S.sella - .12, portDos], [S.doyfe - .12, sevCU], [S.reglas, regC], [S.miranR, miranW], [S.miranR + .78, ramM], [S.viernes - .12, torLentoMN(mesaM, S.viernes, S.viernesE, 1.06)], [S.viernesE + .12, torLentoMN(gen, S.viernesE, S.END, 1.04)]]);
  camSet(cam); fill('#000');
  const deco = { cola: 0, pancarta: '¿QUÉ ES VOTAR?', mesa: false, arcoRojo: rojo ? 1 : 0 }, cuelga = (1 - sm(seg(t, tRot, tRot + .2))) * 34 - Math.sin(seg(t, tRot + .2, tRot + .42) * PI) * 2.5;
  vestibuloSV(t, { ...deco, set: { lift, floor: '0' }, reloj: { encendido: 1, clac, lleno: .82, hour: 8 + (t - A) / 3600 }, items: put_ => {
    canDecoResSV(put_, t, deco);
    /* el rótulo de la junta: Severino lo deja caer por el canto del mostrador */
    if (t >= tRot) put_(VE.DESK.z0 - 2, () => { if (typeof rotuloMesaSV === 'function') rotuloMesaSV(SVV.MESA.x, cuelga, VE.DESK.z0 - 1, 'JUNTA ELECTORAL'); });
    for (const [m, s] of salen) { const [x, z] = torCaminoMN(REL_MN.SALE, s), a = clamp((466 - s) / 40); vecTP(put_, t + m, canQuienSV(m), { talk: false, ...andarTP(t + m * .13, .2) }, x, z, { y: Math.abs(Math.sin(t * 9 + m)) * 1.5, flip: true, a, shadow: a > .6, noMark: true }); }
    canColaSV(put_, t, { avance, tarjeta: clac > 0 && clac < .8 ? 40 + Math.sin(clac / .8 * PI) * 18 : 0, mira: colaMira, bote: i => ola(i) + (miran ? canBoteSV(t, tMiran + i * .02) : 0), f: i => miran ? { wide: true } : {} });
    /* los portavoces */
    { const hacia = miran ? rx : win(t, S.junta + 1.9, S.arco) || win(t, S.doyfe - .2, S.miranR) || t >= S.viernes - .3 ? V.SEV[0] : 200, bote = miran ? canBoteSV(t, tMiran) : 0;
      vecTP(put_, t, 'becarioA', { happy: win(t, S.vuelva + 1.9, S.vuelvaE + .2), wide: miran || win(t, S.amabilidad + .6, S.sepuedeE) }, V.BA[0], V.BA[1], { y: bote, flip: win(t, S.sepuede - .3, S.sepuedeE + .1) ? true : canMiraSV('becario', V.BA[0], hacia) });
      vecTP(put_, t, 'becario', { wide: miran || win(t, S.porque - .1, S.porqueE + .2) || win(t, S.amabilidad + .6, S.sepuedeE + .2) }, V.BB[0], V.BB[1], { y: bote, flip: canMiraSV('becario', V.BB[0], hacia) }); }
    /* Severino y su cartera */
    { const x = SE.x, z = SE.z, f = { ...(SE.mueve && !enMesa ? andarTP(t, .12) : {}), happy: win(t, S.notario + .3, tVa) || win(t, tRot, S.juntaE + .3) || win(t, S.doyfe - .1, S.reglas + .4), wide: miran && t < S.cuac };
      vecTP(put_, t, 'severino', f, x, z, { y: sy + (SE.mueve && !enMesa ? Math.abs(Math.sin(t * 16)) * 1.5 : 0), zs: enMesa ? 555 : undefined, after: () => { if (!enMesa && sube <= 0) canCarteraSV(x + 30, 6, z - 2); } });
      if (sube > 0) put_(554.6, () => canCarteraSV(lerp(x + 30, -392, sm(seg(t, tSube, tArriba + .4))), enMesa ? V.SY : sy, 580, sm(seg(t, T.cartera, T.cartera + .5)))); }
    /* Próspero */
    if (hayPro) vecTP(put_, t, 'prospero', { happy: !win(t, S.pueblo - .2, S.puebloE + .1), ...(PR.mueve ? andarTP(t, .2) : {}) }, PR.x, PR.z, { y: saluda });
    /* los observadores y Alba */
    { const quieto = t >= A + 3.3, f = quieto ? (pata > .5 ? { kick: true, angry: !miran } : { angry: rojo && t < S.cuac && !miran, ...(arrima > 0 && arrima < 1 ? waddle(t) : {}) }) : waddle(t);
      obsSV(put_, t, 'ramiro', f, rx, rz, { flip: true, y: pata > .5 ? 2 : 0, rot: pata * .22 }); }
    canLinaSV(put_, t, { ...anda(LI), happy: win(t, S.notario - .3, S.junta + .8), wide: miran && t < S.cuacE }, LI.x, LI.z, { y: miran ? canBoteSV(t, tMiran + .05) : 0, flip: !(miran || t < S.notarioE + .2 && t > S.archivo) });
    canAlbaSV(put_, t, { ...anda(AL), wide: miran && t < S.cuac, happy: win(t, S.votar + .5, S.sella) }, AL.x, AL.z, { y: miran ? canBoteSV(t, tMiran + .1) : 0, flip: canMiraSV('b48', AL.x, miran ? rx : t >= S.arco ? V.PRO[0] : -200) });
    /* los ¡CLAC! del reloj, pegados al armario */
    put_(MNV.RELOJ.z - 60, () => { for (const c of T.clacs) if (t >= c && t < c + .5) ono('¡CLAC!', t, c, MNV.RELOJ.x + 46, 150, MNV.RELOJ.z - 30, '#dfe4ee', .5); });
  } });
  postFx(t, { tone: [230, 234, 242], vig: .4 });
  /* ----- el reglamento: el tablero a la izquierda y Severino, que lo canta, a la derecha, en su mostrador ----- */
  { const aR = pulsoTP(t, T.cartera + .55, S.miranR - .05, .2, .12); if (aR > 0) { const n = T.reglas.reduce((m, r) => m + clamp((t - r + .22) / .26), 0);
      canReglamentoSV(t, { a: aR, x: .335, y: .578, w: 1000, n }); T.reglas.forEach((r, i) => { if (t >= r) onomaGO(t, r, '¡PAM!', .6, [.4, .52, .66][i], '236,226,255'); }); } }
  canCajaSV(t < S.archivoE + .2);
  fadeTo('#000', 1 - seg(t, A, A + .5)); if (t > S.END - .4) fadeTo('#000', seg(t, S.END - .4, S.END - .03)); }

/* =========================== CANDIDATURAS =========================== */
/* la planta, toda en una fila: Severino en el mostrador (SEV, a SY cm: la encimera); el turno (TUR); W0 y W1, donde esperan al principio Tarifa y el
   becario; COLA, los tres becarios que se le ponen detrás; ASC, la puerta del ascensor (adonde se va el becario, ya admitido: sube a su planta); RAM, LIN y
   ALB, los observadores y Alba; MESA, donde se tiende la Copia (el canto de delante de la encimera); CARRIL, la z por la que cruza; COP, su sitio al lado
   de Ramiro para el cotejo; COT, Severino, a su izquierda, con la lupa (la cola ha avanzado un puesto y le deja el hueco) */
const CAN_SV = { SEV: [-470, 600], SY: 65, TUR: [-270, 480], W0: [-95, 470], W1: [40, 470], COLA: [[-150, 470], [-40, 470], [70, 470]], ASC: [350, 868], RAM: [290, 440], LIN: [405, 450], ALB: [520, 470],
  MESA: [-375, 556], CARRIL: 345, COP: [170, 440], COT: [58, 446], XA: [760, 680, 600, 520, 440, 360], XB: [720, 620, 520, 420, 300, 180], XC: [0, 0, 0, 0, -195, -270], XD: [0, 20, 70, 120, 170] };
/* Madame Dúplex: como duplexSV, pero la vuelta de «gira» la da cuando suena (SVCAN.gira + 0,2) y no al empezar a hablar: se gira, un tiempo, y lo dice */
function canDuplexSV(put_, t, x, z, o = {}) { const S = SVCAN, g = (t - S.gira - .2) / .3;
  if (g >= 0 && g < 1) { const sx = Math.max(.08, Math.abs(Math.cos(g * PI))); luchador(put_, 'duplex', { blink: false, ...(g >= .5 ? { back: true, angry: true } : { happy: true }) }, x, o.y ?? 0, z, { sx, sy: 1 + (1 - sx) * .04 }); }
  else duplexSV(put_, t, x, z, { ...o, ...(g >= 1 && t < S.bajare + .25 ? { back: true, f: {} } : {}) }); }
/* la lupa del notario (el aro, el cristal con su brillo y el mango hacia abajo a la derecha): en el mundo */
function canLupaSV(x, y, z, k = 1, rot = .7) { if (z - CAM.z < 20) return; const p = PJ(x, -y, z), s = PS(z) * k, r = 8.5 * s; ctx.save(); ctx.translate(p[0], p[1]); ctx.lineCap = 'round';
  ctx.strokeStyle = 'rgb(30,26,32)'; ctx.lineWidth = 4.6 * s; ctx.beginPath(); ctx.moveTo(Math.cos(rot) * r, Math.sin(rot) * r); ctx.lineTo(Math.cos(rot) * (r + 13 * s), Math.sin(rot) * (r + 13 * s)); ctx.stroke(); ctx.strokeStyle = 'rgb(126,78,46)'; ctx.lineWidth = 2.6 * s; ctx.beginPath(); ctx.moveTo(Math.cos(rot) * (r + 2 * s), Math.sin(rot) * (r + 2 * s)); ctx.lineTo(Math.cos(rot) * (r + 12.4 * s), Math.sin(rot) * (r + 12.4 * s)); ctx.stroke();
  ctx.fillStyle = 'rgba(214,236,250,.34)'; ctx.beginPath(); ctx.arc(0, 0, r, 0, TAU); ctx.fill(); ctx.strokeStyle = 'rgb(30,26,32)'; ctx.lineWidth = 2.6 * s; ctx.stroke(); ctx.strokeStyle = 'rgb(226,190,90)'; ctx.lineWidth = 1.2 * s; ctx.beginPath(); ctx.arc(0, 0, r, 0, TAU); ctx.stroke();
  ctx.strokeStyle = 'rgba(255,255,255,.8)'; ctx.lineWidth = 1.2 * s; ctx.beginPath(); ctx.arc(0, 0, r * .62, -2.5, -1.5); ctx.stroke(); ctx.lineCap = 'butt'; ctx.restore(); }
/* el paraguas rosa de Lina, cerrado y atravesado: de la mano (x0) a la contera (x1), a la altura y; cae (cm que baja la contera) */
function canParaguasSV(x0, x1, y, z, cae = 0) { if (z - CAM.z < 20) return; const a = PJ(x0, -y, z), b = PJ(x1, -(y - cae), z), s = PS(z); ctx.lineCap = 'round'; ctx.strokeStyle = 'rgb(46,26,40)'; ctx.lineWidth = 6.4 * s; ctx.beginPath(); ctx.moveTo(a[0], a[1]); ctx.lineTo(b[0], b[1]); ctx.stroke();
  ctx.strokeStyle = 'rgb(232,110,150)'; ctx.lineWidth = 4.4 * s; ctx.beginPath(); ctx.moveTo(a[0], a[1]); ctx.lineTo(b[0], b[1]); ctx.stroke(); ctx.strokeStyle = 'rgb(250,170,196)'; ctx.lineWidth = 1.2 * s; ctx.beginPath(); ctx.moveTo(a[0], a[1] - 1.2 * s); ctx.lineTo(lerp(a[0], b[0], .8), lerp(a[1], b[1], .8) - 1.2 * s); ctx.stroke();
  ctx.strokeStyle = 'rgb(180,70,110)'; ctx.lineWidth = 4.4 * s; ctx.beginPath(); ctx.moveTo(lerp(a[0], b[0], .9), lerp(a[1], b[1], .9)); ctx.lineTo(b[0], b[1]); ctx.stroke(); ctx.lineCap = 'butt';
  /* el puño, curvo, hacia la mano */ ctx.strokeStyle = 'rgb(46,26,40)'; ctx.lineWidth = 3 * s; ctx.beginPath(); ctx.arc(a[0] + (x0 > x1 ? 4 : -4) * s, a[1] + 4 * s, 4 * s, -PI / 2, x0 > x1 ? PI / 2 : -PI * 1.5, x0 <= x1); ctx.stroke(); }
function sceneCandidatosSV(t) { T_TP = t; SOL.on = 0; const S = SVCAN, Q = CAN_SV, T = canTiemposSV(), A = S.A, [p1, p2, p3, p4] = T.pams;
  const anda = P => P.mueve ? andarTP(t, .16) : {}, pasito = P => P.mueve ? Math.abs(Math.sin(t * 13)) * 2.5 : 0;
  /* ----- quién está dónde ----- */
  /* la cola avanza un puesto cuando el turno queda libre: tras cada sello y, la última vez, cuando la Copia se va con Ramiro */
  const tAv = S.coteja2 + .7, botAv = Math.sin(seg(t, tAv, tAv + .4) * PI) * 6;
  const DU = rutaCB(t, [[p1 + .25, ...Q.TUR], [p1 + .85, -60, 395], [p1 + 5.2, 780, 320]]), hayDu = t < p1 + 5.2;
  const TA = rutaCB(t, [[p1 + .3, ...Q.W0], [p1 + .95, ...Q.TUR], [p2 + .25, ...Q.TUR], [p2 + .9, -30, 385], [p2 + 5.5, 800, 310]]), hayTa = t < p2 + 5.5;
  const BL = rutaCB(t, [[p1 + .35, ...Q.W1], [p1 + 1.0, ...Q.COLA[0]], [p2 + .4, ...Q.COLA[0]], [p2 + 1.0, ...Q.TUR], [p3 + .1, ...Q.TUR], [p3 + .7, -215, 575], [p3 + 2.3, 290, 820], [p3 + 3.0, ...Q.ASC], [p3 + 4.15, ...Q.ASC], [p3 + 4.7, Q.ASC[0], 894]]), hayBl = t < p3 + 4.7, lift = .4 * pulsoTP(t, p3 + 3.55, p3 + 5.2, .4, .4);
  const BEC = Q.COLA.map(([x, z], i) => { const t0 = S.cola + .6 + i * 1.05, P = rutaCB(t, [[t0, 470 + i * 50, 230], [t0 + 1.5, x, z], [tAv, x, z], [tAv + .4, ...(i ? Q.COLA[i - 1] : Q.TUR)]]); return { ...P, hay: t >= t0 }; });
  /* la Copia: cruza (cinco «tac»: el plano general, el travelling por delante de Ramiro y la llegada al mostrador), se sube al canto del mostrador de un
     brinco y se deja caer (¡PLAF!); se pone de pie (el primer «tac» del cotejo) y, tres más, al lado de Ramiro; el sello; y gira la cabeza */
  const fz = (L, tt) => typeof copiaFaseSV === 'function' ? copiaFaseSV(tt, L) : typeof faseTacSV === 'function' ? faseTacSV(tt, L) : clamp((tt - L[0]) / .6 + 1, 0, L.length), avz = f => typeof copiaAvanceSV === 'function' ? copiaAvanceSV(f) : f,
    tabla = (X, a) => { const n = Math.min(X.length - 2, Math.floor(a)); return lerp(X[n], X[n + 1], a - n); };
  const ta = T.tacs[0] + .27, tb = T.tacs[1] + .3, tc = T.tacs[3] + .25, f1 = fz(T.tacs, t), a1 = avz(f1), tH0 = T.plaf - .95, tH1 = T.plaf - .5, salta = seg(t, tH0, tH1), tumbaCae = seg(t, T.plaf - .33, T.plaf), tPie = T.tacsCot[0], tumbaSube = seg(t, tPie - .36, tPie),
    tCot = S.coteja2 + .75, f2 = fz(T.tacsCot, t), a2 = avz(f2), hayCop = t >= S.tac, enMesa = t >= tH1 && t < tCot, cruza = t < T.tacs[4] + .05, alLado = t >= tCot;
  let cx, cz, cy = 0, cFase = 0, cAnda = 0, cTumba = 0, cFlip = true;
  if (cruza) { cx = t < tb ? tabla(Q.XA, a1) : t < tc ? tabla(Q.XB, a1) : tabla(Q.XC, a1); cz = t < tc ? Q.CARRIL : lerp(440, Q.TUR[1], clamp(a1 - 4)); cFase = f1; cAnda = 1; }
  else if (t < tH0) { cx = Q.TUR[0]; cz = Q.TUR[1]; }
  else if (t < tH1) { const u = sm(salta); cx = lerp(Q.TUR[0], Q.MESA[0], u); cz = lerp(Q.TUR[1], Q.MESA[1], u); cy = Q.SY * u + Math.sin(salta * PI) * 30; }
  else if (enMesa) { cx = Q.MESA[0]; cz = Q.MESA[1]; cy = Q.SY; cTumba = t < tPie - .36 ? tumbaCae : 1 - tumbaSube; if (t >= tPie) { cFase = f2; cAnda = 1; } }
  else { const gira = seg(t, S.eco1 - .62, S.eco1 - .3); cx = tabla(Q.XD, Math.max(1, a2)); cz = Q.COP[1]; cFase = f2 + gira; cAnda = f2 < T.tacsCot.length || (gira > 0 && gira < 1) ? 1 : 0; cFlip = t < S.eco1 - .45; }
  const cSello = clamp((t - p4 - .8) / .12);   /* el sello grande de pantalla cae en p4; al irse, queda el suyo en el plástico */
  const cTiembla = enMesa && t >= tH1 && t < T.plaf - .33 ? Math.sin((t - tH1) * 34) * 1.6 * (1 - seg(t, tH1, T.plaf - .33)) : 0;
  /* Severino: en el mostrador; «No se mueva»: baja de un salto y cruza por detrás de la cola, lupa en mano, hasta ponerse a la izquierda de la Copia.
     En «original» mira hacia Ramiro en tres tics, como un segundero (los tres «tic» de la música) */
  const tBaja = S.nosemueva + .1, SE = rutaCB(t, [[tBaja, ...Q.SEV], [tBaja + .42, -300, 590], [T.tacsCot[3] - .45, -70, 552], [T.tacsCot[3] + .2, ...Q.COT]]), baja = seg(t, tBaja, tBaja + .42), sevY = t < tBaja ? Q.SY : Q.SY * (1 - sm(baja)) + Math.sin(baja * PI) * 18, sevMesa = t < tBaja + .2,
    tics = [0, 1, 2].filter(k => t >= S.original + .25 + k * .45).length, sevRot = (t < tBaja ? (tics - (tics ? Math.max(0, 1 - (t - (S.original + .25 + (tics - 1) * .45)) / .1) : 0)) * .09 : 0), sevEnCot = t >= T.tacsCot[3] + .2;
  /* Ramiro: mira a la mesa; se vuelve con los «tac» y sigue a la Copia con el pico; se quiere escabullir («No se mueva»); el cotejo, de perfil, como ella;
     la pata sube con el timbal y baja con el otro */
  const [rx, rz] = Q.RAM, huye = t >= S.algun + 1.5 && t < S.coteja2 + .35, sube = sm(seg(t, T.patada - .3, T.patada)) - sm(seg(t, T.baja - .28, T.baja)), ramFlip = hayCop && cruza ? cx < rx : !huye,
    miran = t >= S.miran + .1 && t < S.documento - .15, miran2 = t >= S.original + 1.2 && t < S.coteja2;
  /* Lina: el paraguas, en la mano; con la patada se arrima y lo atraviesa delante del jefe; con «baja», lo baja con la pata */
  const arrima = sm(seg(t, T.patada + .1, T.patada + .5)) - sm(seg(t, T.baja + .25, T.baja + .8)), lx = Q.LIN[0] - 42 * arrima, lz = Q.LIN[1] - 14 * arrima, barrera = sm(seg(t, T.patada + .22, T.patada + .6)) - sm(seg(t, T.baja + .2, T.baja + .6));
  /* hacia dónde mira la sala */
  const tOye = T.tacs[0] + .08, foco = t >= tOye && cruza ? cx : miran || miran2 ? rx : alLado ? (Q.COP[0] + rx) / 2 : hayCop ? Q.MESA[0] : null, tGiro = t >= S.original + 1.2 ? S.original + 1.2 : t >= S.miran + .1 ? S.miran + .1 : tOye;
  /* ----- las cámaras ----- */
  const gen = cEncXCB(20, 470, 1.5, -80, 120, -100, -260, -250), dupW = canCamSV(-282, 480, 3.4, 185), dupDos = canCamSV(-365, 480, 4.8, 405), dupCU = canCamSV(-285, 480, 6.9, 425, { d: 340, dx: -80 }), sevCU = canCamSV(-470, 600, 6.0, 665, { d: 340 }),
    tarDos = canCamSV(-360, 480, 3.1, 370, { alt: 45 }), tarCU = cEncXCB(-245, 480, 6.2, -140, 120, -245, 80, -120), blaDos = canCamSV(-365, 480, 5.2, 440), blaCU = canCamSV(-280, 480, 8.6, 330, { d: 330 }), fila4 = canCamSV(-112, 475, 3.9, 300),
    entra = canCamSV(470, Q.CARRIL, 3.4, 340, { alt: 130, d: 300 }), track = t2 => canCamSV(lerp(450, 250, seg(t2, tb, tc)), Q.CARRIL, 5.0, 360, { alt: 230 }), copCU = canCamSV(-270, 480, 10, 400, { d: 300 }),
    barrido = t2 => canCamSV(lerp(-330, 345, sm(seg(t2, S.miran + .2, S.miran + 1.8))), 465, 4.2, 330), origW = canCamSV(-20, 450, 2.25, 330, { alt: 120, d: 480 }), obsDos = canCamSV(350, 445, 6.6, 330), ramCU = canCamSV(292, 440, 11.8, 420, { d: 300 }),
    mesaAlta = canCamSV(-425, 585, 3.7, 415, { alt: 300, d: 420 }), tresC = canCamSV(228, 445, 4.0, 330), patosC = canCamSV(230, 440, 6.8, 330, { alt: 40 }), tresS = canCamSV(175, 443, 5.5, 400, { alt: 50 }), sevCot = canCamSV(62, 446, 10.5, 640, { d: 300, alt: 60 }),
    copCU2 = canCamSV(180, 440, 10.8, 395, { d: 300 }), patC = canCamSV(270, 440, 5.6, 330, { alt: 45 });
  const tiembla = win(t, S.nada, S.nadaE - .2) ? Math.sin(t * 61) * 4 : 0, tIns = T.vistos[0] + .2, tInsE = T.coincide - .62;
  const cam = planoTP(t, [[A, torLentoMN(gen, A, S.duplex, 1.05)], [S.duplex - .12, dupW], [S.programa - .12, dupDos], [S.subire - .12, dupCU], [S.cual - .12, sevCU], [S.lasdos - .16, dupDos], [S.tarifa - .1, tarDos], [S.cuesta - .12, tarCU],
    [S.gratis - .12, sevCU], [S.nada - .12, tarDos], [S.cola - .1, blaDos], [S.candidatos - .12, sevCU], [S.ah - .12, blaCU], [S.nosale + .42, fila4], [S.yaque - .15, blaCU], [S.nombre - .12, sevCU], [S.notengo - .12, torPushMN(blaCU, 1.07)], [S.enblanco - .12, blaDos],
    [S.tac - .02, torPushMN(gen, 1.05)], [ta, entra], [tb, track], [tc, blaDos], [S.ramirolagos - .12, copCU], [S.miran, barrido], [S.presentado - .1, obsDos], [S.yono - .1, ramCU], [S.documento - .12, blaDos], [tH0 + .25, mesaAlta],
    [S.coteja - .12, sevCU], [S.algun - .12, torLentoMN(origW, S.algun, S.algunE, 1.06)], [S.nosemueva - .12, obsDos], [S.coteja2, mesaAlta], [tCot, tresC], [S.coincide - .1, patosC], [tInsE, tresC], [S.cuacR - .12, patosC], [S.compulsada - .12, tresS],
    [S.pam4 - .04, copCU2], [S.lomismo - .12, tresS], [S.lomismo + 2.2, torLentoMN(sevCot, S.lomismo + 2.2, S.lomismoE, 1.06)], [S.patada, patC], [S.eco1 - .12, copCU2]]);
  camSet({ ...cam, tx: (cam.tx ?? 0) + tiembla }); fill('#000');
  const deco = { cola: 0, pancarta: 'EL VIERNES SE VOTA', mesa: 'CANDIDATURAS · FORMULARIO E-1' };
  vestibuloSV(t, { ...deco, set: { lift, floor: '0' }, reloj: { encendido: 1, lleno: .9, hour: 10.5 + (t - A) / 3600 }, items: put_ => {
    canDecoResSV(put_, t, deco);
    /* Severino, su tampón y sus formularios (o la lupa) */
    { const f = { ...(SE.mueve && !sevMesa ? andarTP(t, .1) : {}), happy: win(t, p1 - .1, p1 + .9) || win(t, p2 - .1, p2 + .9), wide: win(t, S.cual - .1, S.cualE + .2) || win(t, tOye, S.nombre2 - .3) || win(t, T.plaf, S.escopiaE) || win(t, S.cuacR, S.cuecCE),
        tired: win(t, S.gratis - .1, S.gratisE) || win(t, S.compulsada - .2, S.patada) || win(t, S.casi - .1, S.casiE), mouthO: win(t, T.plaf - .05, T.plaf + .5) };
      const golpe = [p1, p2, p3].map(p => (t - p + .16) / .3).find(u => u > 0 && u < 1), sx = SE.x, sz = SE.z;
      vecTP(put_, t, 'severino', f, sx, sz, { y: sevY + (SE.mueve && !sevMesa ? Math.abs(Math.sin(t * 17)) * 1.5 : 0) + (win(t, T.plaf, T.plaf + .25) ? Math.sin((t - T.plaf) / .25 * PI) * 6 : 0), rot: sevRot, zs: sevMesa ? 555 : undefined,
        after: () => { if (!sevMesa && !sevEnCot) canLupaSV(sx + 34, sevY + 34, sz - 2, 1, 2.4); } });
      put_(554.6, () => { ssPapeles(-545, Q.SY, 578, 9); ssPapeles(-520, Q.SY, 566, 3, { mark: true }); if (sevMesa) canTamponSV(-432 + (golpe !== undefined ? -70 * Math.sin(golpe * PI) : 0), Q.SY, 574, golpe !== undefined ? 16 * Math.abs(Math.cos(golpe * PI)) : 0); else canTamponSV(-432, Q.SY, 574); }); }
    /* los candidatos */
    if (hayDu) canDuplexSV(put_, t, DU.x, DU.z, { y: pasito(DU), f: { happy: win(t, S.duplex, S.gira + .2) || win(t, S.lasdos, p1 + 3) } });
    if (hayTa) vecTP(put_, t, 'tarifa', { angry: win(t, S.nada - .1, p2 - .1), wide: win(t, S.gratis + .6, S.nada - .1), laugh: win(t, p2, p2 + 1.2) }, TA.x + (win(t, S.nada, S.nadaE - .2) ? trem(t, 1.6) : 0), TA.z, { y: pasito(TA) * 1.4 });
    if (hayBl) { const x = BL.x, z = BL.z, vuelto = win(t, S.nosale + .1, S.yaque - .25), f = { ...(BL.mueve ? andarTP(t, .15) : {}), wide: win(t, S.ah - .1, S.ahE + .3) || vuelto || win(t, tOye, S.nombre2) || miran || win(t, p4, p4 + 1.2), sad: win(t, S.notengo - .2, p3 - .2) },
        mira = foco !== null && t >= tOye ? foco : vuelto ? 400 : -600;
      blasSV(put_, t, f, x, z, { y: (BL.mueve ? Math.abs(Math.sin(t * 12)) * 2 : 0) + canBoteSV(t, S.nosale + .1, 5) + (t >= tOye ? canBoteSV(t, tGiro + .09) : 0), flip: canMiraSV('blas', x, mira), a: clamp((p3 + 4.7 - t) / .3), after: () => { if (z - CAM.z > 30 && t < p3 + 4.4) relTarjetaMN(x + 9, 0, z, 20); } }); }
    BEC.forEach((B, i) => { if (!B.hay) return; const girado = t >= tOye && foco !== null;
      vecTP(put_, t + i * .7, i === 1 ? 'becarioA' : 'becario', { talk: false, ...(B.mueve && t < tAv ? andarTP(t + i, .16) : {}), wide: win(t, tOye, S.nombre2) || miran || win(t, T.plaf, T.plaf + 1.5), ...(win(t, S.nosale, S.yaque) ? { blink: false } : {}) }, B.x, B.z,
        { y: (B.mueve && t < tAv ? Math.abs(Math.sin(t * 12 + i)) * 2 : 0) + (t >= tOye ? canBoteSV(t, tGiro + .03 * i) : 0) + (t >= tAv && t < tAv + .4 ? botAv : 0), flip: canMiraSV('becario', B.x, girado ? foco : -600), noMark: true, after: () => { if (B.z - CAM.z > 30) relTarjetaMN(B.x, 0, B.z, 27); } }); });
    /* las dos monedas de Tarifa: salen de su ranura y caen */
    if (hayTa) put_(TA.z - 2, () => { for (let k = 0; k < 2; k++) { const e = t - (S.cuesta + 1.45 + k * .22); if (e < 0 || e > .9) continue; const p = PJ(TA.x + 34 + e * (26 + k * 16), -(118 + 60 * e - 330 * e * e), TA.z - 2), s2 = PS(TA.z), r = 3.4 * s2; if (118 + 60 * e - 330 * e * e < 0) continue;
      ctx.fillStyle = 'rgb(60,44,20)'; ctx.beginPath(); ctx.ellipse(p[0], p[1], r * 1.25 * Math.abs(Math.cos(e * 14)) + r * .3, r * 1.25, 0, 0, TAU); ctx.fill(); ctx.fillStyle = 'rgb(250,210,70)'; ctx.beginPath(); ctx.ellipse(p[0], p[1], r * Math.abs(Math.cos(e * 14)) + r * .2, r, 0, 0, TAU); ctx.fill(); } });
    /* la Copia */
    if (hayCop) copiaSV(put_, t, cx + cTiembla, cz, { flip: cFlip, y: cy, anda: cAnda, fase: cFase, tumba: cTumba, sello: cSello, brillo: win(t, S.ramirolagos + .15, S.ramirolagos + .95) ? seg(t, S.ramirolagos + .15, S.ramirolagos + .95) : win(t, S.eco1E + .3, S.eco1E + 1.0) ? seg(t, S.eco1E + .3, S.eco1E + 1.0) : win(t, tCot, S.coincide) ? ((t - tCot) / 1.6) % 1 : undefined });
    /* los observadores y Alba */
    { const f = sube > .5 ? { kick: true, angry: true } : { angry: win(t, S.yono - .2, S.documento) || win(t, S.cuacR - .2, S.cuacRE + .2) || win(t, p4, T.baja + .6), ...(huye && t < S.nosemueva ? waddle(t, .22) : huye ? { step: 1 } : {}) },
        grita = win(t, S.cuacR, S.cuacRE) ? Math.abs(Math.sin((t - S.cuacR) * 20)) * 5 : 0;
      obsSV(put_, t, 'ramiro', f, rx + (huye ? 18 * (sm(seg(t, S.algun + 1.5, S.algunE)) - sm(seg(t, S.coteja2 - .2, S.coteja2 + .35))) : 0), rz, { flip: ramFlip, y: grita + (t >= tOye && cruza ? canBoteSV(t, tOye + .05) : 0) + canBoteSV(t, p4, 6) + (sube > .5 ? 2 : 0), rot: sube * .2 + (huye ? -.08 : 0) }); }
    { const mira = barrera > .1 ? rx - 100 : foco !== null ? (miran || miran2 ? rx - 100 : foco) : -600, fl = canMiraSV('lina', lx, mira);
      canLinaSV(put_, t, { wide: win(t, tOye, S.ramirolagosE) || miran || win(t, S.nosemueva - .2, tCot + 1) || win(t, p4, p4 + 1.5) }, lx, lz, { y: t >= tOye ? canBoteSV(t, tGiro + .12) : 0, flip: fl, sinParaguas: barrera > .02 });
      if (barrera > .02) put_(rz - 9, () => canParaguasSV(lx - 20, lerp(lx - 34, rx - 30, barrera), lerp(20, 25, barrera), rz - 9, (1 - sube) * 13 * barrera)); }
    canAlbaSV(put_, t, { wide: win(t, tOye, S.nombre2) || miran || win(t, p4, p4 + 1.5) }, Q.ALB[0], Q.ALB[1], { y: t >= tOye ? canBoteSV(t, tGiro + .16) : 0, flip: canMiraSV('b48', Q.ALB[0], foco !== null ? foco : -600) });
    /* la lupa en el cotejo: del pico de una al pico del otro (y luego, en la mano) */
    if (sevEnCot) put_(rz - 6, () => { const L = [[124, 35], [146, 53], [150, 21]], k = T.vistos.filter(v => t >= v - .1).length, a = L[Math.min(2, Math.max(0, k - 1))], b = L[Math.min(2, k)], u = k < 3 && k > 0 ? sm(seg(t, T.vistos[k - 1] + .15, T.vistos[k - 1] + .5)) : 0, baja2 = sm(seg(t, T.coincide - .1, T.coincide + .3)), sale = sm(seg(t, T.tacsCot[3] + .2, T.tacsCot[3] + .45));
      canLupaSV(lerp(lerp(96, lerp(a[0], b[0], u), sale), 76, baja2), lerp(lerp(40, lerp(a[1], b[1], u), sale), 24, baja2), rz - 6, 1.25, lerp(2.35, 1.9, baja2)); });
    /* los golpes, pegados a su sitio */
    put_(300, () => { ono('¡PLAF!', t, T.plaf, Q.MESA[0] + 10, 118, 556, '#ffffff', .7); T.tacs.concat(T.tacsCot).forEach((c, i) => { if (t >= c && t < c + .4 && hayCop) ono('TAC', t, c, cx + (cFlip ? 30 : -30), 16, cz - 4, '#dfe4ee', .4); }); });
  } });
  postFx(t, { tone: t >= S.tac ? [224, 230, 244] : [230, 234, 242], vig: t >= S.tac && t < S.presentado ? .5 : .4 });
  /* ----- los insertos ----- */
  { const form = (p, a0, a1, o) => { const a = pulsoTP(t, a0, a1, .14, .14); if (a <= 0) return; canVeloSV(a * .6); canFormSV(t, { a, w: 540, sello: clamp((t - p + .2) / .24), ...o }); if (t >= p) onomaGO(t, p, '¡PAM!', .8, .7, '236,226,255'); };
    form(p1, S.pam1 + .02, S.tarifa - .1, { nombre: 'Madame Dúplex', programa: 'Las dos cosas', selloTxt: 'ADMITIDA' });
    form(p2, S.pam2 + .02, S.cola - .1, { nombre: 'Don Tarifa', programa: 'Consultar tarifas', selloTxt: 'ADMITIDO' });
    form(p3, S.pam3 + .02, S.tac - .1, { nombre: '', selloTxt: 'ADMITIDO' });
    /* «Ramiro Lagos»: lo que pone el papel */
    form(1e9, S.ramirolagos + 1.25, S.miran + .02, { nombre: 'Ramiro Lagos', escribe: seg(t, S.ramirolagos + 1.35, S.ramirolagosE + .15), sello: 0, w: 440, y: .59 });
    /* el cotejo: los tres vistos; y luego la voz */
    { const a = pulsoTP(t, tIns, tInsE, .12, .12); if (a > 0) { canVeloSV(a * .6); canCotejoSV(t, { a, w: 980, y: .612, n: T.vistos.reduce((m, v) => m + clamp((t - v + .12) / .3), 0), voz: 0 }); }
      const b = pulsoTP(t, S.casi - .08, S.compulsada - .1, .12, .12); if (b > 0) { canVeloSV(b * .6); canCotejoSV(t, { a: b, w: 980, y: .612, n: 3, voz: (2 + clamp((t - S.casi - .35) / .7)) / 3 }); } }
    /* COMPULSADA */
    { const a = pulsoTP(t, p4 - .2, p4 + 1.0, .04, .18); if (a > 0) { canVeloSV(a * .45); canSelloSV(t, 'COMPULSADA', { a, u: clamp((t - p4) / .4 + .5), w: 900 }); } if (t >= p4) onomaGO(t, p4, '¡PAM!', .82, .22, '236,226,255'); } }
  canCajaSV(t < S.duplexE + .2);
  fadeTo('#000', 1 - seg(t, A, A + .45)); if (t > S.END - .6) fadeTo('#000', seg(t, S.END - .6, S.END - .05)); }
