/* =====================================================================
   SOLO PARA TUS VOTOS · SE VOTA y EL RECUENTO (agente G)
   sceneDiaSV (SVDIA): el viernes, a las ocho. La cola del reloj de fichar, que hoy hace de urna: un becario, un ¡CLAC!, y al ascensor. La
     papeleta (sin marcar). Dos de la cola hablan mientras avanzan («¿A quién votas?» «En blanco»: ¡CLAC!); Severino, desde su mostrador.
     Madame Dúplex, la última de la cola, vota dos veces, una con cada cara. Don Tarifa, junto a su peaje (la barrera bajada y nadie): se
     registra el cajetín, vacío. La Copia: tac, tac, ¡CLAC! Y, con el vestíbulo ya vacío, el becario sin nombre, solo ante el reloj, con la
     papeleta: el boli va de la casilla en blanco a RAMIRO LAGOS y vuelve; ¡CLAC! (no se ve qué marca; la papeleta se queda asomando).
   sceneRecuentoSV (SVREC): a las seis. La pizarra en su caballete y Severino subido a una caja, con un puntero largo y una tiza en la punta.
     «Un voto. Y una copia»; «Cero» (y a Tarifa se le cae una moneda: le sale a devolver). La carrera en el marcador: 1.499 a 1.499. Silencio:
     en la ranura queda una. Severino la saca despacio, la lee… y se le caen las manecillas: «...Ramiro Lagos». Confeti; los becarios aúpan al
     Ramiro de verdad («Yo no»). Tac, tac, tac: la Copia cruza por delante y la fiesta se apaga uno a uno; se planta debajo de su columna.
     «¡Protesto!» «Compulsada. La compulsé yo… Es legal. Doy fe. ...Y no me gusta» (cada línea, más cerca). Y junto al reloj, Blas y Alba:
     «La última era la mía». Ramiro pasa por detrás de su copia y entra en el plano: «Ese no soy yo». «...¿Y entonces quién es?». Negro.
   Todo es función de t. Los instantes de cada golpe son los de la música (SON_SV: se leen al dibujar, nunca en la carga) y, si no existe, las
   mismas cuentas desde las marcas. Lo de otros módulos se llama con guarda.
   Ojo con el vestíbulo: el arco (z 520) y su máquina (z 600…650) dibujan basura si la cámara los deja atrás y tapan el fondo si quedan en
   medio: todas las cámaras van en z ≤ 420 y, las del rincón del reloj y de la pizarra, en escorzo o lo bastante cerradas para no verlos.
   Y el suelo (hplane) deja cuñas negras a la izquierda si la cámara mira a su derecha más de media pantalla: una cámara a la izquierda del
   encuadre no puede quedar fuera de él ((centro − cx) · ps < 880); a la derecha no hay límite.
   ===================================================================== */
/* ---------- ayudas de cámara y de puesta en escena (de las dos escenas) ---------- */
/* una cámara que encuadra el punto (x, z) del suelo: ps = unidades de pantalla por cm a esa profundidad; pie = dónde cae ese suelo en pantalla
   (unidades, + hacia abajo); o.cx, o.cz (dónde está la cámara: por defecto de frente, en z 420), o.alt (su altura en cm) */
const diaCamSV = (x, z, ps, pie, o = {}) => cEncXCB(x, z, ps, 0, pie, o.cx ?? x, o.cz ?? 420, -(o.alt ?? 80));
/* hacia dónde mira: los de cartón se dibujan mirando a la izquierda y los patos a la derecha */
const diaMiraSV = (id, x, hacia) => id === 'ramiro' || id === 'copia' ? hacia < x : hacia > x;
/* el respingo de quien se vuelve de golpe en t0 */
const diaBoteSV = (t, t0, h = 7) => Math.sin(seg(t, t0, t0 + .22) * PI) * h;
/* la caja de diálogo, arriba (o abajo): se llama al final de la escena */
function diaCajaSV(abajo) { for (const k of ['becarioA', 'becario', 'lina', 'severino', 'ramiro', 'duplex', 'tarifa', 'blas', 'copia', 'b48']) POS[k] = abajo ? 0 : H; }
/* un valor de una tabla con índice fraccionario */
const diaTablaSV = (X, a) => { const n = Math.max(0, Math.min(X.length - 2, Math.floor(a))); return lerp(X[n], X[n + 1], clamp(a - n)); };
/* los instantes de los golpes de las dos escenas */
let DIA_T_SV = null;
function diaTiemposSV() { if (DIA_T_SV) return DIA_T_SV; const Z = typeof SON_SV !== 'undefined' ? SON_SV : {}, I = SVDIA, R = SVREC;
  const dup = Z.clacsDuplex || [I.duplexvota + .55, I.duplexvota + 1.55]; let cola = Z.clacsDia ? Z.clacsDia.filter(c => c < dup[0] - .3) : null;
  if (!cola) { cola = []; for (let k = 0; I.cola + .4 + k * .92 < I.numtresE - .3; k++) cola.push(I.cola + .4 + k * .92); }
  const tacsDia = Z.tacsDia || [I.copiavota + .3, I.copiavota + .9], clacCopia = Z.clacCopia ?? I.copiavota + 1.5, clacBlas = Z.clacBlas ?? I.ultimo + 3.6;
  const votos = Z.votos || Array.from({ length: 28 }, (_, k) => R.carrera + .2 + (R.queda - .8 - R.carrera) * k / 27), vit = Z.vitores || [R.vitores + .1, R.tacrec + 1.9];
  return DIA_T_SV = { cola, dup, tacsDia, clacCopia, clacBlas, todos: cola.concat(dup, [clacCopia, clacBlas]),
    tizas: Z.tizas || [R.rduplex + 2.15, R.rtarifa + 1.7], votos, papeleta: Z.papeleta ?? R.saca + .25, redoble: Z.redoble || [R.saca + .15, R.gana - .2], ultima: Z.ultima ?? R.gana + 1.5,
    vit0: vit[0], vit1: vit[1], tacs: Z.tacsRec && Z.tacsRec.length >= 5 ? Z.tacsRec : [0, 1, 2, 3, 4].map(k => R.tacrec + .2 + k * .6) }; }
/* la fase del balanceo de la Copia y su avance a tirones (los de 10_personajes.js, si están) */
const diaFaseSV = (t, L) => typeof copiaFaseSV === 'function' ? copiaFaseSV(t, L) : clamp((t - L[0]) / .6 + 1, 0, L.length);
const diaAvanceSV = f => typeof copiaAvanceSV === 'function' ? copiaAvanceSV(f) : f;
/* Lina, observadora, con su paraguas rosa cerrado en la mano (o.sinParaguas: lo lleva la escena) */
function diaLinaSV(put_, t, f, x, z, o = {}) { obsSV(put_, t, 'lina', f, x, z, { ...o, after: () => { if (!o.sinParaguas && z - CAM.z > 30 && typeof nocParaguasRR === 'function') nocParaguasRR(x + (o.flip ? 10 : -10), o.y ?? 0, z, !o.flip, o.flip ? .12 : -.12); if (o.after) o.after(); } }); }
/* Alba (la 48, con su lazo) */
function diaAlbaSV(put_, t, f, x, z, o = {}) { vecTP(put_, t, 'b48', { lazo: true, sinCorbata: true, ...f }, x, z, o); }
/* una papeleta pequeña en el mundo, vista por detrás (la cartulina de fichar, sin nada: no se ve qué se ha marcado): la base en (x, altura y, z);
   o.h (cm que se ven desde arriba: lo demás sigue dentro de la ranura), o.rot, o.a, o.k */
function diaPapelSV(x, y, z, o = {}) { if (z - CAM.z < 20) return; const p = PJ(x, -y, z), s = PS(z) * (o.k ?? 1), w = 8.6 * s, h = Math.min(19, o.h ?? 19) * s; if (h <= 0) return;
  ctx.save(); ctx.translate(p[0], p[1]); ctx.rotate(o.rot ?? 0); ctx.globalAlpha = o.a ?? 1;
  ctx.fillStyle = 'rgba(20,16,30,.3)'; ctx.fillRect(-w / 2 + .6 * s, -h + .7 * s, w, h); ctx.fillStyle = 'rgb(246,234,202)'; ctx.fillRect(-w / 2, -h, w, h);
  ctx.fillStyle = 'rgba(120,100,70,.28)'; ctx.fillRect(-w / 2, -h, w, .5 * s); ctx.fillRect(-w / 2, -h, .5 * s, h); ctx.fillStyle = 'rgba(0,0,0,.14)'; ctx.fillRect(w / 2 - .9 * s, -h, .9 * s, h);
  /* la esquina cortada y el sello de agua del dorso */
  ctx.fillStyle = 'rgb(206,190,150)'; ctx.beginPath(); ctx.moveTo(w / 2 - 2.6 * s, -h); ctx.lineTo(w / 2, -h); ctx.lineTo(w / 2, -h + 2.6 * s); ctx.closePath(); ctx.fill();
  if (h > 12 * s) { ctx.strokeStyle = 'rgba(150,120,80,.3)'; ctx.lineWidth = Math.max(.5 / U, .5 * s); ctx.strokeRect(-w / 2 + 1.6 * s, -h + 4 * s, w - 3.2 * s, 11 * s); }
  ctx.restore(); }
/* un velo oscuro para los insertos, más espeso por un lado (lado: −1 la izquierda, 1 la derecha, 0 parejo): al otro lado se sigue viendo la escena */
function diaVeloSV(a, lado = 0, col = '16,18,26') { if (a <= .01) return; ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0);
  if (!lado) ctx.fillStyle = `rgba(${col},${a})`; else { const g = ctx.createLinearGradient(lado < 0 ? 0 : W, 0, lado < 0 ? W : 0, 0); g.addColorStop(0, `rgba(${col},${a})`); g.addColorStop(.5, `rgba(${col},${a * .8})`); g.addColorStop(.74, `rgba(${col},${a * .1})`); g.addColorStop(1, `rgba(${col},0)`); ctx.fillStyle = g; }
  ctx.fillRect(0, 0, W, H); ctx.restore(); T0(); }
/* Madame Dúplex dando la vuelta cuando toca: G = [[t0, deEspaldas], …] (cada giro dura 0,3 s: se estrecha y se abre con la otra cara) */
function diaDuplexSV(put_, t, x, z, G, o = {}) { let back = false, tc = -99; for (const [t0, b] of G) if (t >= t0) { back = b; tc = t0; }
  const g = (t - tc) / .3;
  if (g >= 0 && g < 1 && typeof luchador === 'function') { const sx = Math.max(.08, Math.abs(Math.cos(g * PI))), cara = g < .5 ? !back : back; luchador(put_, 'duplex', { blink: false, ...(cara ? { back: true, angry: true } : (o.f || {})) }, x, o.y ?? 0, z, { sx, sy: 1 + (1 - sx) * .04 }); }
  else duplexSV(put_, t, x, z, { back, y: o.y, f: back ? {} : o.f }); }
/* una moneda que cae dando vueltas desde (x, altura y0) en t0 */
function diaMonedaSV(t, t0, x, y0, z, vx = 30) { const e = t - t0; if (e < 0 || e > 1.2 || z - CAM.z < 20) return; const y = y0 + 50 * e - 330 * e * e; if (y < 0) return; const p = PJ(x + e * vx, -y, z), r = 4.6 * PS(z), c = Math.abs(Math.cos(e * 14));
  ctx.fillStyle = 'rgb(60,44,20)'; ctx.beginPath(); ctx.ellipse(p[0], p[1], r * 1.25 * c + r * .3, r * 1.25, 0, 0, TAU); ctx.fill(); ctx.fillStyle = 'rgb(250,210,70)'; ctx.beginPath(); ctx.ellipse(p[0], p[1], r * c + r * .2, r, 0, 0, TAU); ctx.fill(); }

/* =========================== SE VOTA =========================== */
/* quién está dónde: Severino, subido al mostrador (SEV, a SY cm); los observadores y Alba (RAM, LIN, ALB) y, con ella, el becario sin nombre (BLA),
   que deja pasar a todos; URNA, donde se planta quien vota (delante del reloj); DUP, el sitio de Madame Dúplex (a la izquierda del reloj: es muy ancha y lo taparía); el peaje
   de Tarifa (PEAJE: su carril, a la derecha del reloj, con la barrera bajada) y él, al lado (TAR); COP, por donde llega la Copia (dos «tac»).
   JA y JB: los dos de la cola que hablan (el blanco, delante). PASO: lo que avanza la cola con cada ¡CLAC! */
const DIA_SV = { SEV: [-470, 600], SY: 65, RAM: [140, 430], LIN: [245, 450], ALB: [345, 470], BLA: [455, 480], URNA: [-150, 790], DUP: [-222, 792], PEAJE: [50, 810], TAR: [190, 790], COP: [-325, -247, -170], JA: 6, JB: 7, PASO: 78 };
/* quién es quién en la cola (la persona j, no el puesto): los dos que hablan y sus vecinos son fijos */
const diaQuienSV = j => j === DIA_SV.JA ? 'becarioA' : j >= DIA_SV.JA - 3 && j <= DIA_SV.JB + 2 ? 'becario' : hsh(j, 7) < .2 ? 'becarioA' : 'becario';
/* la cola del reloj, por el camino de siempre (MNV.COLA), persona a persona: o.avance (cm), o.n (cuántos son), o.zmin (no dibuja a los que quedan por delante de esa z: los que la cámara tendría encima), o.tarjeta (a qué altura lleva la
   papeleta el primero), o.persona(j, x, z) → { f, flip, y } para los que hacen algo más que esperar */
function diaFilaSV(put_, t, o) { const Q = DIA_SV, P = MNV.COLA, paso = Q.PASO, n0 = Math.floor(o.avance / paso + 1e-6), av = o.avance - n0 * paso, hop = Math.max(0, Math.sin(av / paso * PI)) * 5;
  for (let j = n0; j < o.n; j++) { const [x, z, k] = torCaminoMN(P, (j - n0 + 1) * paso - av); if (z < (o.zmin ?? -1e9)) continue; const dx = P[k - 1][0] - P[k][0], fl = Math.abs(dx) > 1 ? dx > 0 : P[k - 1][1] - P[k][1] < 0, id = diaQuienSV(j), E = (o.persona && o.persona(j, x, z)) || {}, habla = j === Q.JA || j === Q.JB;
    vecTP(put_, t + j * .37, id, { talk: habla ? hablaTP(id, t) : false, ...(E.f || {}) }, x, z, { y: hop + (E.y ?? 0), flip: E.flip ?? fl, noMark: true,
      after: () => { if (habla) posMark(id, x, 0, z, ALTO.becario ?? 56); if (j === n0 && o.tarjeta && z - CAM.z > 30) diaPapelSV(x + 15, hop + o.tarjeta, z - 1); } }); } }
/* el cajetín de las monedas de Don Tarifa, que sale (u 0…1) y está vacío: una telaraña en la esquina */
function diaCajetinSV(x, y, z, u) { if (u <= .01 || z - CAM.z < 20) return; const p = PJ(x, -y, z), s = PS(z) * 1.5, w = 26 * s, h = 13 * s, d = 12 * s * sm(u); ctx.save(); ctx.translate(p[0] + d * .5, p[1] + d);
  ctx.fillStyle = 'rgb(30,32,42)'; ctx.fillRect(-w / 2 - s, -h - s, w + 2 * s, h + 2 * s); ctx.fillStyle = 'rgb(126,134,150)'; ctx.fillRect(-w / 2, -h, w, h); ctx.fillStyle = 'rgb(22,24,32)'; ctx.fillRect(-w / 2 + 2 * s, -h + 2 * s, w - 4 * s, h - 5 * s);
  ctx.strokeStyle = 'rgba(226,232,244,.75)'; ctx.lineWidth = Math.max(.6 / U, .5 * s); ctx.beginPath(); for (let i = 1; i <= 3; i++) { ctx.moveTo(-w / 2 + 2 * s, -h + 2 * s + i * 2.2 * s); ctx.quadraticCurveTo(-w / 2 + (2 + i * 1.2) * s, -h + (2 + i * 1.2) * s, -w / 2 + 2 * s + i * 2.6 * s, -h + 2 * s); } ctx.moveTo(-w / 2 + 2 * s, -h + 2 * s); ctx.lineTo(-w / 2 + 10 * s, -h + 8 * s); ctx.stroke();
  ctx.fillStyle = 'rgb(214,218,230)'; ctx.fillRect(-4 * s, -2.2 * s, 8 * s, 1.4 * s); ctx.restore(); }
function sceneDiaSV(t) { T_TP = t; SOL.on = 0; const S = SVDIA, Q = DIA_SV, T = diaTiemposSV(), A = S.A, N = T.cola.length, paso = Q.PASO;
  /* la elipsis del final: cuando le toca al último, ya no queda nadie */
  const solo = t >= S.ultimo - .06;
  /* ----- la cola: un paso por ¡CLAC!; quien ha votado se va al ascensor ----- */
  let avance = 0, lift = 0, clac = 0, tarj = 0; const salen = [];
  T.cola.forEach((c, m) => { avance += sm(seg(t, c + .35, c + .7)); const s = (t - c - .7) * 190; if (s >= 0 && s <= 466) { salen.push([m, s]); lift = Math.max(lift, .38 * clamp(Math.min((s - 250) / 90, (480 - s) / 12))); } }); avance *= paso;
  /* la palanca del reloj con cada voto; la papeleta entra y se queda dentro (la del último, asomando: es la que queda por contar) */
  for (const c of T.todos) { const u = (t - c + .16) / .42; if (u > 0 && u < 1) { clac = u; if (u > .5) tarj = 1; } }
  if (t >= T.clacBlas + .05) tarj = .62;
  const votando = clac > 0 && clac < .55 ? 38 + Math.sin(clac / .55 * PI * .5) * 22 : 0;
  /* los dos que hablan: el blanco (JA) se vuelve para contestar y vota nada más decirlo; el otro pregunta si vale mientras se le va la papeleta */
  const tVuelve = S.aquien + .95, tFrente = S.blancoE + .04, tDuda = S.vale + .12;
  const persona = j => j === Q.JA ? { f: { happy: win(t, S.blanco - .15, tFrente + .5) }, flip: win(t, tVuelve, tFrente) ? false : undefined, y: diaBoteSV(t, tVuelve) + diaBoteSV(t, tFrente, 4) }
    : j === Q.JB ? { f: { wide: win(t, S.vale - .1, S.valeE + .6) }, flip: win(t, tDuda, S.valeE + .7) ? false : undefined, y: diaBoteSV(t, tDuda) } : null;
  /* Madame Dúplex, la última de la cola: llega, vota (¡CLAC!), se da la vuelta y vota otra vez con la cara de atrás (¡CLAC!) */
  const dDup = (N + 1) * paso - avance, [qx, qz] = torCaminoMN(MNV.COLA, Math.max(paso, dDup)), uD = sm(clamp((2 * paso - dDup) / paso)), tSale = S.otrocopia + 2.3,
    DS = rutaCB(t, [[tSale, ...Q.DUP], [tSale + 1.0, -230, 700], [tSale + 4, -200, 250]]), dux = t < tSale ? lerp(qx, Q.DUP[0], uD) : DS.x, duz = t < tSale ? lerp(qz, Q.DUP[1], uD) : DS.z, hayDup = t < tSale + 4 && !solo,
    giros = [[T.dup[0] + .3, true], [S.unvoto + .95, false], [S.somosdos + .8, true], [S.somosdosE + .12, false], [S.otrocopia + 1.75, true]], dupVota = T.dup.some(c => t >= c - .2 && t < c + .22);
  /* Don Tarifa, junto a su peaje: se registra el cajetín; no le llega; y se va */
  const TA = rutaCB(t, [[S.permitirE + .15, ...Q.TAR], [S.permitirE + 3.4, 800, 730]]), hayTar = !solo && t < S.permitirE + 3.4, tBusca = S.tarifavota + .55, cajetin = pulsoTP(t, tBusca, S.mecuesta - .1, .22, .25), tiembla = win(t, tBusca + .15, tBusca + .75) ? trem(t, 1.3) : 0;
  /* la Copia: tac, tac, y se queda quieta delante de la ranura: la papeleta le sale sola de la funda. ¡CLAC! */
  const hayCop = t >= S.copiavota - .5 && !solo, fC = diaFaseSV(t, T.tacsDia), cx = diaTablaSV(Q.COP, diaAvanceSV(fC)), cz = 800, subeC = seg(t, T.clacCopia - .42, T.clacCopia - .12);
  /* el último */
  const insD = pulsoTP(t, S.ultimo + 1.12, T.clacBlas - .42, .16, .18), tVota = T.clacBlas - .26, sube = seg(t, tVota, T.clacBlas - .12), [bx, bz] = solo ? Q.URNA : Q.BLA;
  /* ----- las cámaras ----- */
  const x7 = torCaminoMN(MNV.COLA, Math.max(8, (Q.JB + 1) * paso - avance))[0], trX = clamp(x7 + 85, -430, -135);
  const gen = cEncXCB(20, 470, 1.5, -80, 120, -100, -260, -250), par = diaCamSV(trX, 800, 3.6, 185, { cx: trX - 40, alt: 200 }), sevFondo = cEncXCB(-330, 600, 3.2, -100, -30, -330, 300, -100),
    urnaD = diaCamSV(-150, 820, 4.0, 300, { cx: -240, alt: 95 }), dupM = diaCamSV(-185, 800, 5.2, 330, { cx: -240, alt: 85 }), sevCU = diaCamSV(-470, 600, 6.0, 665, { cz: 260, alt: 70 }),
    tarW = diaCamSV(50, 800, 3.4, 410, { cx: 480, alt: 90 }), tarCU = cEncXCB(190, 790, 6.0, -95, 175, 190, 420, -110), copC = diaCamSV(-200, 800, 6.2, 330, { cx: -240, alt: 70 }),
    blasU = diaCamSV(-191, 790, 8, 360, { alt: 70 }), urnaB = diaCamSV(-182, 800, 7, 420, { cx: -240, alt: 100 }), solC = cEncXCB(0, 640, 2.0, -80, 100, -100, -260, -250);
  const cam = planoTP(t, [[A, torLentoMN(gen, A, S.aquien, 1.07)], [S.aquien - .12, par], [S.numtres - .12, sevFondo], [S.duplexvota - .15, urnaD], [S.unvoto - .12, sevFondo], [S.somosdos - .12, torLentoMN(dupM, S.somosdos, S.somosdosE, 1.05)],
    [S.otrocopia - .12, torLentoMN(sevCU, S.otrocopia, S.otrocopiaE, 1.05)], [S.tarifavota - .04, tarW], [S.permitir - .12, torLentoMN(tarCU, S.permitir, S.permitirE, 1.06)], [S.copiavota - .04, torLentoMN(copC, S.copiavota, S.ultimo, 1.05)],
    [S.ultimo - .06, torLentoMN(solC, S.ultimo, S.ultimo + 1.3, 1.07)], [S.ultimo + 1.0, torLentoMN(blasU, S.ultimo + 1, tVota, 1.05)], [tVota - .06, urnaB]]);
  camSet(cam); fill('#000');
  vestibuloSV(t, { cola: 0, urna: true, pancarta: 'SE VOTA', mesa: 'JUNTA ELECTORAL', set: { lift, floor: '0' }, reloj: { encendido: 1, clac, tarjeta: tarj, lleno: .9, hour: 8 + (t - A) / 3600 }, items: put_ => {
    /* el peaje de Tarifa: su carril, a la derecha del reloj. La barrera, bajada; no ha pasado nadie */
    if (typeof peajeSV === 'function') put_(Q.PEAJE[1], () => peajeSV(t, Q.PEAJE[0], Q.PEAJE[1], { sube: 0 }));
    if (!solo) {
      diaFilaSV(put_, t, { avance, n: N, zmin: CAM.z > 300 ? 790 : undefined, tarjeta: avance < N * paso - 1 ? votando : 0, persona });
      for (const [m, s] of salen) { const [x, z] = torCaminoMN(REL_MN.SALE, s), a = clamp((466 - s) / 40); vecTP(put_, t + m, diaQuienSV(m), { talk: false, ...andarTP(t + m * .13, .2) }, x, z, { y: Math.abs(Math.sin(t * 9 + m)) * 1.5, flip: true, a, shadow: a > .6, noMark: true }); } }
    /* Madame Dúplex */
    if (hayDup && !(CAM.z > 300 && duz < 760)) { const mueve = t >= tSale || (uD > 0 && uD < 1) || (avance > 0 && avance % paso > 1 && uD <= 0);
      diaDuplexSV(put_, t, dux, duz, giros, { y: mueve ? Math.abs(Math.sin(t * 12)) * 2 : 0, f: { happy: win(t, T.dup[0] - .6, T.dup[0] + .3) || win(t, S.somosdos - .1, S.otrocopia + 1), print: dupVota, wide: win(t, S.unvoto + .3, S.unvoto + .95) } });
      if (dupVota) { const c = T.dup.find(q => t >= q - .2 && t < q + .22), u = seg(t, c - .2, c - .06); put_(duz - 2, () => diaPapelSV(lerp(dux + 30, Q.URNA[0] + 2, u), lerp(46, 84, u), duz - 2, { a: 1 - seg(t, c - .06, c + .02) })); } }
    /* Don Tarifa */
    if (hayTar) { const x = TA.x + tiembla, z = TA.z; vecTP(put_, t, 'tarifa', { ...(TA.mueve ? andarTP(t, .18) : {}), wide: win(t, S.tarifavota + .1, tBusca + .1) || win(t, tBusca + .8, S.mecuesta - .2), blink: win(t, tBusca + .15, tBusca + .75) || win(t, S.permitir + .3, S.permitir + 1.1) || blinkAt(t, 7) }, x, z,
        { y: TA.mueve ? Math.abs(Math.sin(t * 9)) * 2.5 : 0, rot: cajetin * -.03, after: () => diaCajetinSV(x + 22, 38, z - 2, cajetin) }); }
    /* la Copia */
    if (hayCop) { copiaSV(put_, t, cx, cz, { anda: fC < T.tacsDia.length ? 1 : 0, fase: fC, sello: 1, brillo: win(t, T.clacCopia + .2, T.clacCopia + .95) ? seg(t, T.clacCopia + .2, T.clacCopia + .95) : false });
      if (subeC > 0 && t < T.clacCopia - .1) put_(cz - 3, () => diaPapelSV(lerp(cx + 4, Q.URNA[0], sm(subeC)), lerp(34, 86, sm(subeC)), cz - 3, { a: clamp(subeC * 5) }));
      put_(300, () => { T.tacsDia.forEach((c, i) => { if (t >= c && t < c + .4) ono('TAC', t, c, Q.COP[i + 1] + 34, 14, cz - 4, '#dfe4ee', .4); }); }); }
    /* Severino, en su mostrador, con sus papeles y su tampón */
    { const [x, z] = Q.SEV; vecTP(put_, t, 'severino', { happy: win(t, S.numtres + 2.4, S.numtresE + .3), wide: win(t, T.dup[1] - .1, S.unvoto) || win(t, S.somosdos + .6, S.otrocopia), tired: win(t, S.otrocopia + 1.4, S.otrocopiaE + .4) }, x, z, { y: Q.SY, zs: 555 });
      if (typeof ssPapeles === 'function') put_(554.6, () => { ssPapeles(-545, Q.SY, 578, 9); ssPapeles(-405, Q.SY, 574, 4, { mark: true }); }); }
    /* los observadores y Alba; y, con ella, el que deja pasar a todos, con su papeleta en la mano */
    { const mira = solo ? -400 : t >= S.copiavota - .3 ? -400 : -200, dx = solo ? -75 : 0;
      obsSV(put_, t, 'ramiro', { angry: win(t, S.copiavota, S.ultimo) }, Q.RAM[0] + dx, Q.RAM[1], { flip: diaMiraSV('ramiro', Q.RAM[0], mira) });
      diaLinaSV(put_, t, { sad: solo }, Q.LIN[0] + dx, Q.LIN[1], { flip: diaMiraSV('lina', Q.LIN[0], mira) });
      diaAlbaSV(put_, t, { wide: solo && t < S.ultimo + 1.2 }, Q.ALB[0] + dx, Q.ALB[1], { flip: diaMiraSV('b48', Q.ALB[0], mira) }); }
    { const lee = solo && t < tVota, f = { papeleta: t < tVota + .1, wide: solo && (t < S.ultimo + 1.9 || t >= tVota - .1), sad: lee && t >= S.ultimo + 1.9, blink: win(t, tVota - .34, tVota - .12) || (lee && t >= S.ultimo + 1.9 ? Math.floor((t - S.ultimo) * 1.7) % 3 === 2 : blinkAt(t, 4)) };
      blasSV(put_, t, f, bx, bz, { flip: diaMiraSV('blas', bx, solo ? -150 : -200), y: 0, after: () => { if (sube > 0 && t < T.clacBlas - .1 && bz - CAM.z > 30) diaPapelSV(lerp(bx + 16, Q.URNA[0] + 1, sm(sube)), lerp(30, 86, sm(sube)), bz - 1, { a: clamp((T.clacBlas - .1 - t) * 20) }); } }); }
    /* los ¡CLAC!, pegados al armario */
    put_(MNV.RELOJ.z - 60, () => { for (const c of T.todos) if (t >= c && t < c + .5) ono('¡CLAC!', t, c, MNV.RELOJ.x + 48, CAM.z > 300 ? 100 : 126, MNV.RELOJ.z - 30, c === T.clacBlas ? '#ffffff' : c === T.clacCopia ? '#b8c0d0' : '#dfe4ee', c === T.clacBlas ? .8 : .5); });
  } });
  postFx(t, { tone: solo ? [222, 228, 242] : [230, 234, 242], vig: solo ? .55 : .4 });
  /* ----- los insertos ----- */
  /* la papeleta, tal cual sale de la imprenta: cuatro casillas, y la tercera sin nombre */
  { const a = pulsoTP(t, S.cola + 1.0, S.aquien - .2, .2, .16); if (a > 0 && typeof papeletaPantSV === 'function') { diaVeloSV(a * .62, 1); papeletaPantSV(t, { a, x: .755, y: .535, w: 372, rot: .04, boli: false }); } }
  /* la duda: el boli va de la casilla en blanco a RAMIRO LAGOS y vuelve, sin tocar. A la derecha, su cara */
  if (insD > 0 && typeof papeletaPantSV === 'function') { diaVeloSV(insD * .7, -1); papeletaPantSV(t, { a: insD, x: .3, y: .5, w: 400, rot: -.04, duda: Math.max(.001, seg(t, S.ultimo + 1.25, T.clacBlas - .5)) }); }
  diaCajaSV(t < S.valeE + .15);
  fadeTo('#000', 1 - seg(t, A, A + .5)); if (t > S.END - .85) fadeTo('#000', seg(t, S.END - .85, S.END - .08)); }

/* =========================== EL RECUENTO =========================== */
/* quién está dónde (una sola fila, de izquierda a derecha, al pie de la pared del fondo): Don Tarifa y Madame Dúplex, detrás del mostrador (TAR, DUP);
   el reloj-urna; Blas y Alba, a su derecha (BLA, ALB); la pizarra en su caballete (SVV.PIZARRA); Severino, subido a una caja (CAJA, de CY cm), con
   el puntero; Ramiro y Lina (RAM, LIN); y tres becarios al fondo (BEC: su sitio, adónde van a celebrarlo y con qué «tac» se les acaba la fiesta).
   URNA: donde se pone Severino para sacar la última; COPX/COPZ: el paseo de la Copia, de «tac» en «tac», hasta debajo de su columna; RAM2: donde se
   planta Ramiro al final, al lado de Alba. PATA: Ramiro levanta la pata con «no se toca» y la baja con «Ni un observador» */
const REC_SV = { TAR: [-520, 835], DUP: [-335, 810], BLA: [-100, 805], ALB: [15, 800], CAJA: [335, 800], CY: 34, RAM: [465, 790], LIN: [580, 795], URNA: [-215, 805], RAM2: [112, 792],
  COPX: [680, 590, 500, 410, 320, 235], COPZ: [700, 700, 700, 705, 740, 786], BEC: [[428, 872, 382, 800, 2], [522, 872, 438, 806, 1], [640, 872, 492, 806, 1]], PATA: true };
/* la caja de cartón a la que se sube el notario */
function recCajaSV(x, z, h) { if (z - 20 - CAM.z < 20) return; sombraContacto(x - 24, x + 24, z - 18, z + 18, { r: 10, a: .4 });
  box3({ x0: x - 23, x1: x + 23, y0: -h, y1: 0, z0: z - 18, z1: z + 18 }, { front: [196, 156, 106], top: [216, 180, 130], left: [160, 122, 78], right: [150, 114, 72] });
  const a = PJ(x - 23, -h, z - 18.2), b = PJ(x + 23, 0, z - 18.2), s = PS(z - 18); ctx.fillStyle = 'rgba(226,206,150,.9)'; ctx.fillRect(a[0] + (b[0] - a[0]) * .44, a[1], (b[0] - a[0]) * .12, b[1] - a[1]);
  ctx.fillStyle = 'rgba(92,62,30,.55)'; ctx.font = `700 ${Math.max(2, 5.4 * s)}px "Space Mono", monospace`; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText('FOLIOS', (a[0] + b[0]) / 2 - 11 * s, a[1] + 9 * s); ctx.fillText('A4', (a[0] + b[0]) / 2 + 13 * s, a[1] + 9 * s); }
/* el puntero del notario: una vara de madera con una tiza sujeta con celo en la punta, de la mano (x0, y0) a la punta (x1, y1), en el plano z */
function recPunteroSV(x0, y0, x1, y1, z) { if (z - CAM.z < 20) return; const a = PJ(x0, -y0, z), b = PJ(x1, -y1, z), s = PS(z), ux = b[0] - a[0], uy = b[1] - a[1], L = Math.hypot(ux, uy) || 1; ctx.lineCap = 'round';
  ctx.strokeStyle = 'rgb(40,28,26)'; ctx.lineWidth = 3 * s; ctx.beginPath(); ctx.moveTo(a[0], a[1]); ctx.lineTo(b[0], b[1]); ctx.stroke(); ctx.strokeStyle = 'rgb(176,128,74)'; ctx.lineWidth = 1.7 * s; ctx.beginPath(); ctx.moveTo(a[0], a[1]); ctx.lineTo(b[0], b[1]); ctx.stroke();
  const t0 = [b[0] - ux / L * 7 * s, b[1] - uy / L * 7 * s]; ctx.strokeStyle = 'rgb(226,214,160)'; ctx.lineWidth = 2.6 * s; ctx.beginPath(); ctx.moveTo(t0[0] - ux / L * 4 * s, t0[1] - uy / L * 4 * s); ctx.lineTo(t0[0], t0[1]); ctx.stroke();
  ctx.strokeStyle = 'rgb(246,246,238)'; ctx.lineWidth = 2.4 * s; ctx.beginPath(); ctx.moveTo(t0[0], t0[1]); ctx.lineTo(b[0], b[1]); ctx.stroke(); ctx.lineCap = 'butt'; }
/* lo que Severino apunta antes de la carrera, columna a columna (las mismas cuentas que pizarraSV, que lo enseña todo a la vez): el palote de Dúplex
   (palo 0…1) y su número; el palote de «la copia», que se apunta y se borra (copia 0…1, borra 0…1); y el cero de Tarifa (cero 0…1) */
function recTizaSV(o) { const P = SVV.PIZARRA, zb = P.z - 4; if (zb - CAM.z < 20) return; const s = PS(zb), p = PJ(P.x - 75, -175, zb), X = bx => p[0] + bx * s, Y = by => p[1] + by * s, tiza = (a = .92) => `rgba(240,240,228,${a})`;
  const palo = (lx, gy, u, a) => { if (u <= 0) return; ctx.strokeStyle = tiza(a); ctx.lineWidth = Math.max(.8 / U, .95 * s); ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(X(lx + .35), Y(gy)); ctx.lineTo(X(lerp(lx + .35, lx - .25, u)), Y(gy + 6.5 * u)); ctx.stroke(); };
  const num = (txt, col, a) => { if (a <= 0) return; ctx.fillStyle = tiza(.95 * a); ctx.font = `700 ${16.5 * s}px "Caveat", cursive`; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText(txt, X(4 + 35.5 * col + 17.75), Y(91.4)); };
  const gx = 7.6 + (hsh(0, 3) - .5) * .8 + (hsh(0, 7) - .5) * .5, gy = 27.4 + (hsh(0, 9) - .5) * .7;
  palo(gx, gy, clamp(o.palo ?? 0), .9); num('1', 0, clamp(((o.palo ?? 0) - .6) * 3));
  { const c = clamp(o.copia ?? 0), b = clamp(o.borra ?? 0); if (c > 0) { ctx.setLineDash([2.2 * s, 1.6 * s]); palo(gx + 4.4, gy + .3, c, .7 * (1 - b)); ctx.setLineDash([]);
      if (b > 0) { ctx.fillStyle = `rgba(226,236,226,${.2 * Math.sin(b * PI) + .07 * b})`; ctx.beginPath(); ctx.ellipse(X(gx + 4.4), Y(gy + 3.4), 4.2 * s, 5 * s, .3, 0, TAU); ctx.fill(); } } }
  num('0', 1, clamp((o.cero ?? 0) * 3)); }
/* las manecillas de Severino (su bigote), que se le caen: encima de su sprite, píxel a píxel. cae 0…1: de las diez y diez a las nueve y cuarto y a las
   siete y veinticinco */
function recBigoteSV(x, y, z, cae) { if (cae <= .2 || z - CAM.z < 20 || !ELENCO.severino) return; const E = ELENCO.severino, cell = pxCell('severino', z), [fx, fy] = pxFoot(x, y, z), x0 = Math.round(fx - ((E.foot ?? 16) + .5) * cell), y0 = Math.round(fy - 36 * cell), px = (c, r, col) => { ctx.fillStyle = col; ctx.fillRect(x0 + c * cell, y0 + r * cell, cell, cell); };
  ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); const cara = cssc(E.pal.T), K = cssc(E.pal.K);
  for (let r = 21; r <= 23; r++) for (let c = 10; c <= 19; c++) px(c, r, cara);
  if (cae < .6) for (let c = 10; c <= 19; c++) px(c, 22, K);
  else for (const [c, r] of [[14, 21], [15, 21], [13, 22], [16, 22], [12, 23], [17, 23], [12, 24], [17, 24], [11, 25], [18, 25]]) px(c, r, K);
  ctx.restore(); T0(); }
/* el bocadillo grande de «¡PROTESTO!» (al estilo de la película de los juicios): de pinchos, con las letras en el rosa de Lina; fx, fy = el centro (0…1) */
function recBocadilloSV(t, t0, t1, txt, fx, fy, tam = 1) { if (t < t0 || t > t1) return; const k = insK(), a = t - t0, pop = a < .14 ? lerp(.3, 1.18, a / .14) : a < .26 ? lerp(1.18, 1, (a - .14) / .12) : 1, out = clamp((t1 - t) / .2), sh = 9 * k * Math.max(0, 1 - a * 2);
  const cx = W * fx + Math.sin(t * 61) * sh, cy = H * fy + Math.cos(t * 47) * sh, rx = 300 * k * tam * pop, ry = 122 * k * tam * pop, n = 15, P = [];
  for (let i = 0; i < n * 2; i++) { const an = i / (n * 2) * TAU, r = i % 2 ? .76 - hsh(i, 7) * .1 : 1 + hsh(i, 8) * .18; P.push([cx + Math.cos(an) * rx * r, cy + Math.sin(an) * ry * r]); }
  const traza = d => { ctx.beginPath(); P.forEach(([x, y], i) => i ? ctx.lineTo(x + d, y + d) : ctx.moveTo(x + d, y + d)); ctx.closePath(); };
  ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = out; ctx.lineJoin = 'miter';
  traza(8 * k); ctx.fillStyle = 'rgba(0,0,0,.45)'; ctx.fill(); traza(0); ctx.fillStyle = 'rgb(255,252,240)'; ctx.fill(); ctx.lineWidth = 9 * k * tam; ctx.strokeStyle = 'rgb(20,16,18)'; ctx.stroke();
  ctx.font = `${98 * k * tam * pop}px "Bebas Neue", sans-serif`; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.translate(cx, cy); ctx.rotate(-.05);
  ctx.lineWidth = 10 * k * tam; ctx.strokeText(txt, 0, 6 * k * tam); ctx.fillStyle = 'rgb(222,58,116)'; ctx.fillText(txt, 0, 6 * k * tam); ctx.fillStyle = 'rgba(255,255,255,.32)'; ctx.fillText(txt, -3 * k, 3 * k);
  ctx.restore(); T0(); }
/* el paraguas rosa de Lina, cerrado y apuntando: de la mano (x0) a la contera (x1), a la altura y */
function recParaguasSV(x0, x1, y, z) { if (z - CAM.z < 20) return; const a = PJ(x0, -y, z), b = PJ(x1, -(y + 3), z), s = PS(z); ctx.lineCap = 'round'; ctx.strokeStyle = 'rgb(46,26,40)'; ctx.lineWidth = 6.4 * s; ctx.beginPath(); ctx.moveTo(a[0], a[1]); ctx.lineTo(b[0], b[1]); ctx.stroke();
  ctx.strokeStyle = 'rgb(232,110,150)'; ctx.lineWidth = 4.4 * s; ctx.beginPath(); ctx.moveTo(a[0], a[1]); ctx.lineTo(b[0], b[1]); ctx.stroke(); ctx.strokeStyle = 'rgb(250,170,196)'; ctx.lineWidth = 1.2 * s; ctx.beginPath(); ctx.moveTo(a[0], a[1] - 1.2 * s); ctx.lineTo(lerp(a[0], b[0], .8), lerp(a[1], b[1], .8) - 1.2 * s); ctx.stroke();
  ctx.strokeStyle = 'rgb(180,70,110)'; ctx.lineWidth = 4.4 * s; ctx.beginPath(); ctx.moveTo(lerp(a[0], b[0], .9), lerp(a[1], b[1], .9)); ctx.lineTo(b[0], b[1]); ctx.stroke(); ctx.lineCap = 'butt'; }
/* cuántos votos lleva una columna: n golpes dados (el último, en tl) de 14; el número rueda hasta su sitio en un cuarto de segundo */
function recCuentaSV(t, L) { let n = 0, tl = -99; for (const v of L) if (t >= v) { n++; tl = v; } const V = k => Math.round(1499 * k / L.length); return n ? Math.round(lerp(V(n - 1), V(n), sm(clamp((t - tl) / .26)))) : 0; }
function sceneRecuentoSV(t) { T_TP = t; SOL.on = 0; const S = SVREC, Q = REC_SV, T = diaTiemposSV(), A = S.A, P = SVV.PIZARRA, RJ = MNV.RELOJ;
  /* ----- la cuenta ----- */
  const carrera = t >= S.carrera, vB = recCuentaSV(t, T.votos.filter((v, i) => i % 2 === 0)), vR = recCuentaSV(t, T.votos.filter((v, i) => i % 2 === 1)) + (t >= T.ultima ? 1 : 0), tension = t < S.queda ? seg(t, S.carrera + 1, S.queda - .4) : 0, gana = seg(t, T.ultima + .2, T.ultima + .85);
  /* ----- Severino: en su caja, con el puntero; al trote hasta el reloj por la que queda; la saca, la lee; y de vuelta a su caja, despacio, contra la fiesta ----- */
  const tBaja = S.queda + .42, tLlega = S.quedauna - .12, tVuelve = T.vit0 + 3.3, tSube = tVuelve + 3.0,
    SE = rutaCB(t, [[tBaja, ...Q.CAJA], [tBaja + .28, Q.CAJA[0] - 36, 752], [tLlega - .3, -165, 748], [tLlega, ...Q.URNA], [tVuelve, ...Q.URNA], [tVuelve + .5, -165, 748], [tSube - .4, Q.CAJA[0] - 36, 752], [tSube, ...Q.CAJA]]),
    baja = seg(t, tBaja, tBaja + .28), sube = seg(t, tSube - .4, tSube), enCaja = t < tBaja || t >= tSube, sevY = t < tBaja ? Q.CY : t < tBaja + .28 ? Q.CY * (1 - sm(baja)) + Math.sin(baja * PI) * 12 : t < tSube - .4 ? 0 : Q.CY * sm(sube) + Math.sin(sube * PI) * 16, enUrna = t >= tLlega && t < tVuelve;
  /* la última: sale de la ranura temblando; en la mano; le da la vuelta y la lee (no la vemos); y se le caen las manecillas */
  const tSaca = T.papeleta, saca = seg(t, tSaca, tSaca + 1.15), enMano = t >= tSaca + 1.15, tCae = S.saca + 2.62, cae = seg(t, tCae, tCae + .36), ranura = t < tSaca ? .62 : .62 * (1 - saca);
  /* ----- la fiesta: van hacia Ramiro, lo aúpan (y lo mantean), y se apagan uno a uno con cada «tac» ----- */
  const tUp = T.vit0 + 1.15, tAbajo = T.tacs[1], enAlto = t >= tUp && t < tAbajo + .36, manteo = t >= tUp + .3 && t < tAbajo ? Math.abs(Math.sin((t - tUp - .3) * PI / .62)) * 30 * (1 - sm(seg(t, S.yono2 - .45, S.yono2 - .15))) : 0,
    ramY = t < tUp ? 0 : t < tUp + .3 ? 58 * sm(seg(t, tUp, tUp + .3)) + Math.sin(seg(t, tUp, tUp + .3) * PI) * 14 : t < tAbajo ? 58 + manteo : 58 * (1 - sm(seg(t, tAbajo, tAbajo + .36)));
  const BEC = Q.BEC.map(([hx, hz, fx, fz, k], i) => { const tGo = T.vit0 + .12 + i * .1, tStop = T.tacs[k], R = rutaCB(t, [[tGo, hx, hz], [tGo + .75, fx, fz], [tStop + .45, fx, fz], [tStop + 1.4, hx, hz]]); return { ...R, i, fiesta: t >= tGo + .75 && t < tStop, parado: t >= tStop, tGo, tStop, porta: i === 1 || i === 2 }; });
  /* ----- la Copia: cinco «tac» por delante de la fiesta, hasta debajo de su columna ----- */
  const hayCop = t >= T.tacs[0] - .62, fC = diaFaseSV(t, T.tacs), aC = diaAvanceSV(fC), copX = diaTablaSV(Q.COPX, aC), copZ = diaTablaSV(Q.COPZ, aC), copAnda = hayCop && fC < T.tacs.length;
  /* ----- el final: Ramiro va hacia ellos, pasa por detrás de su copia y entra en el plano; Alba le hace sitio ----- */
  const tVa = S.elsi + .5, tCopia = S.elsiE - .5, tTres = S.nosoy2 - .12,
    RA = rutaCB(t, [[tVa, ...Q.RAM], [tCopia, 300, 766], [tCopia + .3, 268, 796], [tTres, 150, 796], [tTres + .3, ...Q.RAM2]]), albZ = lerp(Q.ALB[1], 836, sm(seg(t, tCopia - .1, tTres)));
  /* la pata: sube con «no se toca» y baja con «Ni un observador» */
  const pata = Q.PATA ? sm(seg(t, S.nosetoca + 1.5, S.nosetoca + 2.1)) - sm(seg(t, S.nosetoca + 3.5, S.nosetoca + 4.0)) : 0;
  /* hacia dónde mira la sala */
  const foco = t >= tVa ? -100 : t >= S.blasmira ? null : t >= S.compulse - .15 ? Q.CAJA[0] : hayCop ? copX : t >= T.vit0 ? Q.RAM[0] : t >= S.queda + .5 ? RJ.x : P.x + 60;
  /* ----- las cámaras ----- */
  const pan = t2 => cEncXCB(lerp(-330, 290, sm(seg(t2, A + .1, S.rduplex - .5))), 800, 2.5, 0, 250, 480, 420, -300), sevPiz = diaCamSV(240, 800, 4.6, 403, { alt: 85 }),
    dupC = cEncXCB(-295, 810, 5.6, -55, 70, -335, 420, -220), tarC = cEncXCB(-545, 835, 6, -75, 195, -520, 420, -185), sevIns = diaCamSV(250, 800, 7, 540, { cx: 310, alt: 90 }),
    dosBA = diaCamSV(-50, 802, 6.9, 345, { cx: 480, alt: 85 }), dosRL = diaCamSV(522, 792, 6.2, 330, { alt: 75 }), urnaCU = cEncXCB(-140, 820, 7.5, -62, -40, -190, 420, -90), urnaM = diaCamSV(-145, 805, 6.4, 350, { cx: -175, alt: 85 }),
    sevUrna = diaCamSV(-164, 805, 8.5, 455, { cx: -190, alt: 80 }), fiesta = diaCamSV(450, 800, 3.6, 300, { cx: 520, alt: 150 }), aupa = diaCamSV(470, 800, 4.4, 335, { alt: 80 }), ramCU = diaCamSV(482, 806, 6.4, 445, { alt: 80 }),
    apaga = diaCamSV(370, 800, 3, 330, { cx: 520, alt: 130 }), sevCop = diaCamSV(280, 795, 5.9, 420, { alt: 85 }), cuatro = diaCamSV(395, 795, 3.8, 370, { cx: 420, alt: 85 }),
    sevB = cEncXCB(341, 800, 12, -74, 150, 560, 420, -95), sevC = cEncXCB(339, 800, 15, -76, 150, 560, 420, -95),
    blasW = diaCamSV(-100, 802, 5.2, 330, { cx: -262, alt: 85 }), blasCU = diaCamSV(-110, 805, 9.5, 400, { cx: -200, alt: 70 }), blasCU2 = diaCamSV(-108, 805, 11, 440, { cx: -185, alt: 68 }), blasECU = diaCamSV(-106, 805, 13, 575, { cx: -170, alt: 65 }),
    copCU = diaCamSV(205, 786, 9, 400, { cx: 430, alt: 75 }), tresC = diaCamSV(62, 800, 4.5, 350, { cx: 480, alt: 85 });
  const tLee = S.saca + 2.0;
  const cam = planoTP(t, [[A, pan], [S.rduplex - .14, sevPiz], [S.encontra - .12, torLentoMN(dupC, S.encontra, S.encontraE, 1.05)], [S.rtarifa - .12, sevPiz], [S.devolver - .12, tarC], [S.carrera - .05, torLentoMN(sevPiz, S.carrera, S.carrera + 1.5, 1.04)],
    [S.carrera + 1.45, dosBA], [S.carrera + 2.4, dosRL], [S.rblanco - .14, torLentoMN(sevIns, S.rblanco, S.queda, 1.05)], [S.queda + .78, torLentoMN(urnaCU, S.queda + .78, S.quedauna, 1.08)], [S.quedauna - .58, urnaM], [S.saca - .02, torLentoMN(urnaM, S.saca, S.saca + 1.4, 1.1)],
    [S.saca + 1.38, torLentoMN(dosRL, S.saca + 1.38, tLee, 1.05)], [tLee, torLentoMN(sevUrna, tLee, S.ganaE, 1.05)], [S.vitores - .02, torLentoMN(fiesta, S.vitores, S.elpato, 1.05)], [S.elpato - .12, aupa], [S.yono2 - .12, ramCU],
    [S.tacrec - .04, torLentoMN(apaga, S.tacrec, S.protesto, 1.05)], [S.protesto - .1, dosRL], [S.compulse - .12, sevCop], [S.nosetoca - .12, cuatro], [S.legal - .12, sevB], [S.nomegusta - .12, torLentoMN(sevC, S.nomegusta, S.nomegustaE, 1.04)],
    [S.blasmira - .02, torLentoMN(blasW, S.blasmira, S.lamia, 1.04)], [S.lamia - .12, blasCU], [S.tambien - .12, dosBA], [S.alque - .12, torLentoMN(blasCU2, S.alque, S.alqueE, 1.04)], [S.elsi - .12, dosBA], [tCopia, copCU], [tTres, tresC],
    [S.quienes - .14, torLentoMN(blasECU, S.quienes, S.END, 1.06)]]);
  camSet(cam); fill('#000');
  /* la pizarra: en blanco con sus cabeceras; lo que se apunta a mano; y, desde la carrera, las cuatro columnas */
  const paloD = clamp((t - T.tizas[0] + .08) / .2), tCop = S.rduplex + 3.25, piz = carrera ? { v: [1, 0, vB, vR], gana } : {};
  vestibuloSV(t, { cola: 0, urna: true, pancarta: 'SE VOTA', mesa: 'JUNTA ELECTORAL', pizarra: piz, set: { floor: '0' }, reloj: { encendido: 1, tarjeta: ranura, lleno: .08, hour: 18 + (t - A) / 3600 }, items: put_ => {
    if (!carrera) put_(P.z - 4.5, () => recTizaSV({ palo: paloD, copia: clamp((t - tCop) / .2), borra: clamp((t - tCop - .45) / .4), cero: clamp((t - T.tizas[1] + .06) / .25) }));
    /* la última papeleta, saliendo de la ranura (tiembla: la saca muy despacio) */
    if (t >= tSaca && !enMano) put_(RJ.z - 26, () => diaPapelSV(RJ.x + Math.sin(t * 43) * .35, 80, RJ.z - 25, { h: 13 + 6 * saca }));
    /* Don Tarifa y Madame Dúplex, detrás del mostrador */
    { const [x, z] = Q.TAR; vecTP(put_, t, 'tarifa', { wide: win(t, S.rtarifa + .9, S.devolver) || win(t, T.ultima, S.elpato), blink: win(t, S.devolver + .95, S.devolverE + .3) || blinkAt(t, 7) }, x + (win(t, S.devolver + .85, S.devolver + 1.05) ? trem(t, 1.2) : 0), z, { after: () => diaMonedaSV(t, S.devolver + 1, x + 30, 84, z - 2) }); }
    duplexSV(put_, t, Q.DUP[0], Q.DUP[1], { f: { happy: win(t, A, S.rduplex + 1.4), wide: win(t, T.ultima, S.elpato) } });
    /* Blas y Alba, junto al reloj */
    { const [x, z] = Q.BLA, fin = t >= S.blasmira - .3, mira = t >= tTres - .2 && t < S.quienes - .1 ? 200 : fin ? -400 : foco ?? 300,
        f = { wide: win(t, S.queda + .7, S.gana) || win(t, T.tacs[0], S.protestoE) || t >= S.quienes - .1, happy: win(t, S.gana + 1.2, T.tacs[0] - .2), sad: t >= S.compulse && t < S.quienes - .1, blink: win(t, S.lamiaE - .1, S.lamiaE + .35) || win(t, S.elsi + 1.5, S.elsi + 1.8) || blinkAt(t, 4) };
      blasSV(put_, t, f, x, z, { flip: diaMiraSV('blas', x, mira), y: diaBoteSV(t, S.queda + .7, 5) + diaBoteSV(t, tTres - .2, 4) }); }
    { const [x] = Q.ALB, mira = t >= S.blasmira - .3 ? (t >= tTres + .9 && t < S.quienes ? 200 : -400) : foco ?? 300;
      diaAlbaSV(put_, t, { wide: win(t, S.queda + .7, S.gana) || win(t, T.tacs[0], S.protestoE) || win(t, S.tambien - .2, S.tambienE + .3), sad: win(t, S.gana + 1.3, T.tacs[0]) || t >= S.alque + 1 }, x, albZ, { flip: diaMiraSV('b48', x, mira), y: diaBoteSV(t, S.tambien - .2, 5) }); }
    /* Severino: su caja, su puntero; la papeleta en la mano; las manecillas */
    { const x = SE.x, z = SE.z, anda = SE.mueve && !enCaja, lee = enUrna && enMano, y = sevY + (anda ? Math.abs(Math.sin(t * 19)) * 2 : 0),
        f = { ...(anda ? andarTP(t, t < tVuelve ? .07 : .17) : {}), happy: cae <= 0 && (win(t, S.rduplex + .2, S.rduplex + 1.3) || win(t, S.rblanco - .2, S.rblanco + 1)), wide: cae <= 0 && (win(t, S.rtarifa + 1.2, S.rtarifaE + .3) || win(t, S.queda + .05, tLee + .3)),
          tired: cae > 0 && !win(t, S.protesto - .1, S.protesto + .7), blink: lee && cae <= 0 ? Math.floor((t - tLee) * 3.2) % 3 === 2 : cae > 0 && win(t, S.nomegusta + .9, S.END) ? true : blinkAt(t, 9) };
      put_(Q.CAJA[1] + 1, () => recCajaSV(Q.CAJA[0], Q.CAJA[1], Q.CY));
      vecTP(put_, t, 'severino', f, x, z, { y, after: () => { recBigoteSV(x, y, z, cae);
        if (t < tBaja) { /* el puntero: en reposo, hacia la pizarra; a la marca con cada golpe de tiza; y, en la carrera, de columna a columna */
          const g0 = pulsoTP(t, T.tizas[0] - .32, T.tizas[0] + .5, .26, .3), g1 = pulsoTP(t, T.tizas[1] - .32, T.tizas[1] + .5, .26, .3), gc = pulsoTP(t, tCop - .25, tCop + .95, .22, .25), k = carrera ? T.votos.filter(v => t >= v).length : 0, tv = k ? T.votos[k - 1] : 0, gv = carrera ? Math.max(.25, 1 - (t - tv) * 3) : 0, col = (k % 2 ? 196 : 232);
          let px = 262, py = 126; if (g0 > 0) { px = lerp(px, 112, sm(g0)); py = lerp(py, 142, sm(g0)); } if (gc > 0) { px = lerp(px, 116, sm(gc)); py = lerp(py, 142 + Math.sin(clamp((t - tCop - .45) / .4) * PI * 3) * 3, sm(gc)); } if (g1 > 0) { px = lerp(px, 164, sm(g1)); py = lerp(py, 86, sm(g1)); }
          if (carrera) { px = lerp(258, col, .5 + .5 * gv); py = 150 - gv * 6; }
          recPunteroSV(x - 14, y + 30, px, py, P.z - 6); }
        else if (enMano && t < tVuelve + 3.2) { const gira = sm(seg(t, tLee - .5, tLee - .1)); diaPapelSV(x + 26, y + 26 + (anda ? Math.sin(t * 19) * 1.5 : 0), z - 1, { rot: lerp(.3, -.1, gira) + (cae > 0 && cae < 1 ? Math.sin(cae * PI) * .12 : 0) }); } } }); }
    /* Ramiro: lo aúpan; «Yo no»; lo bajan; la pata; y, al final, hacia Blas, por detrás de su copia */
    { const fin = t >= tVa, x = fin ? RA.x : Q.RAM[0], z = fin ? RA.z : enAlto ? 807 : Q.RAM[1], mira = fin ? -200 : enAlto ? 300 : foco ?? 300, anda = fin && RA.mueve,
        f = pata > .5 ? { kick: true, angry: true } : { ...(anda ? waddle(t, .17) : {}), wide: win(t, S.gana + .2, tUp + 1.2), sad: win(t, S.yono2 - .5, T.tacs[0]) || fin, angry: win(t, T.tacs[0], S.blasmira) };
      obsSV(put_, t, 'ramiro', f, x, z, { flip: diaMiraSV('ramiro', x, mira), y: ramY + diaBoteSV(t, T.tacs[0] + .05, 5) + (pata > .5 ? 2 : 0), rot: pata * .2 + (enAlto && manteo > 0 ? Math.sin((t - tUp) * 5) * .1 : 0), shadow: ramY < 20 }); }
    /* Lina: no lo celebra; «¡Protesto!», con el paraguas por delante; y, con la pata de Ramiro, el paraguas atravesado */
    { const grita = win(t, S.protesto - .05, S.protestoE), apunta = pulsoTP(t, S.protesto - .05, S.compulse + .4, .12, .3), barrera = pata, x = Q.LIN[0] - 30 * barrera, z = Q.LIN[1] - 6 * barrera, mira = foco ?? 300;
      diaLinaSV(put_, t, { wide: win(t, S.gana + .2, T.vit0 + 1.5) || win(t, T.tacs[0], S.protesto - .1), angry: win(t, S.protesto - .1, S.compulseE) || win(t, S.nosetoca, S.legal), sad: win(t, T.vit0 + 1.5, T.tacs[0]) || t >= S.legal }, x, z,
        { flip: diaMiraSV('lina', x, mira), y: (grita ? Math.abs(Math.sin((t - S.protesto) * 18)) * 5 : 0) + diaBoteSV(t, T.tacs[0] + .1, 5), sinParaguas: apunta > .05 || barrera > .05 });
      if (apunta > .05) put_(z - 6, () => recParaguasSV(x - 18, x - 18 - 44 * apunta, 26 + 6 * apunta, z - 6));
      else if (barrera > .05) put_(Q.RAM[1] - 9, () => recParaguasSV(x - 18, lerp(x - 34, Q.RAM[0] - 28, barrera), 24, Q.RAM[1] - 9)); }
    /* los becarios del fondo: la fiesta, y cómo se apaga */
    for (const b of BEC) { const id = b.i === 2 ? 'becarioA' : 'becario', habla = b.i === 0, salta = b.fiesta ? Math.abs(Math.sin((t - b.tGo) * PI / (b.porta ? .62 : .34))) * (b.porta ? 3 : 11) : 0, mira = b.mueve && t < b.tStop ? Q.RAM[0] : foco ?? 300,
        f = { talk: habla ? hablaTP('becario', t) : false, ...(b.mueve ? andarTP(t + b.i, .14) : {}), happy: t >= T.ultima + .3 && t < b.tStop, wide: win(t, S.queda + .7, S.gana + 1) || win(t, b.tStop, S.compulse) };
      vecTP(put_, t + b.i * .7, id, f, b.x, b.z, { y: salta + diaBoteSV(t, b.tStop + .02, 4) + (b.mueve ? Math.abs(Math.sin(t * 12 + b.i)) * 2 : 0), flip: diaMiraSV(id, b.x, b.x === mira ? 0 : mira), noMark: !habla }); }
    /* la Copia, con su sello */
    if (hayCop) { copiaSV(put_, t, copX, copZ, { flip: true, anda: copAnda ? 1 : 0, fase: fC, sello: 1, brillo: win(t, T.tacs[4] + .15, T.tacs[4] + .95) ? seg(t, T.tacs[4] + .15, T.tacs[4] + .95) : win(t, tCopia, tTres) ? seg(t, tCopia + .05, tTres - .05) : win(t, S.compulse + .5, S.compulse + 1.3) ? seg(t, S.compulse + .5, S.compulse + 1.3) : copAnda ? undefined : false });
      put_(300, () => { T.tacs.forEach((c, i) => { if (t >= c && t < c + .4) ono('TAC', t, c, Q.COPX[i + 1] - 34, 14, Q.COPZ[i + 1] - 4, '#dfe4ee', .4); }); }); }
  } });
  postFx(t, { tone: t >= S.blasmira ? [226, 214, 208] : hayCop ? [230, 220, 212] : [240, 226, 206], vig: t >= S.blasmira ? .62 : .5 });
  /* ----- el confeti de formularios: cae con los vítores y se acaba con los «tac» ----- */
  if (typeof confetiFormSV === 'function' && t >= T.vit0) confetiFormSV(t, T.vit0, { n: 190, dur: T.tacs[2] - T.vit0, a: 1 - seg(t, T.tacs[0], T.tacs[3]) * .7 });
  /* ----- el marcador ----- */
  if (typeof marcadorPantSV === 'function') {
    /* la carrera: primero solo; luego, a la izquierda, con Severino cantándolo a la derecha */
    { const a = pulsoTP(t, S.carrera + .1, S.carrera + 1.4, .15, .1); if (a > 0) { diaVeloSV(a * .62); marcadorPantSV(t, { a, b: vB, r: vR, tension: .15, w: 1240, y: .53 }); } }
    { const a = pulsoTP(t, S.rblanco - .1, S.queda + .3, .14, .2); if (a > 0) { diaVeloSV(a * .66, -1); marcadorPantSV(t, { a, b: vB, r: vR, tension, x: .375, y: .585, w: 1060 }); } }
    /* la última: 1.499 a 1.500, y un redondel de tiza */
    { const a = pulsoTP(t, T.ultima - .22, S.vitores - .05, .12, .12); if (a > 0) { diaVeloSV(a * .66, 1); const R = marcadorPantSV(t, { a, b: 1499, r: vR, tension: 0, x: .625, y: .6, w: 1040 });
        if (gana > 0 && R) { ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.translate(R.x, R.y); ctx.rotate(R.rot); ctx.globalAlpha = a; ctx.strokeStyle = 'rgba(244,244,232,.92)'; ctx.lineWidth = R.w * .0075; ctx.lineCap = 'round'; ctx.beginPath(); const cx = R.w * .262, cy = R.h * .09, rx = R.w * .205, ry = R.h * .27;
          for (let i = 0, n = Math.ceil(64 * gana); i <= n; i++) { const an = -2.3 + i / 64 * TAU * 1.07, wob = 1 + .03 * Math.sin(i * .7) + i / 64 * .04, px = cx + Math.cos(an) * rx * wob, py = cy + Math.sin(an) * ry * wob; i ? ctx.lineTo(px, py) : ctx.moveTo(px, py); } ctx.stroke(); ctx.restore(); T0(); } } } }
  /* ----- «¡PROTESTO!» ----- */
  { const a = t - S.protesto; if (a > -.02 && a < .32) { ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = clamp(1 - a / .32) * .55; ctx.fillStyle = '#fff'; ctx.fillRect(0, 0, W, H); ctx.restore(); T0(); }
    recBocadilloSV(t, S.protesto, S.protestoE + .12, '¡PROTESTO!', .32, .5, 1.02); }
  diaCajaSV(t < S.rduplexE + .2 || win(t, S.rtarifa - .2, S.rtarifaE + .25));
  fadeTo('#000', 1 - seg(t, A, A + .5)); if (t > S.quienesE + .08) fadeTo('#000', seg(t, S.quienesE + .08, S.quienesE + .58)); }
