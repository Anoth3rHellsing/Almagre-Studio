/* =====================================================================
   NUNCA DIGAS CUAC JAMÁS · LA CARTA, CONTIGO, NO CONSTA y EL CARTEL (agente G)
   sceneCartaNC (NCCAR): A.L.M.A., a las ocho menos veinte, con las bombillas encendidas. Lina, a la máquina (en la silla de Ramiro, con sus
     cojines: teclea con la contera del paraguas); Ramiro, de pie en la silla roja; a su lado, la Copia; la Tetera, en su cajón; Madame Dúplex.
     La Copia dicta lo que Ramiro ha dicho: primero salen las de agente («Esto huele a sinergia.», «Su plan tiene un fallo. Es aburridísimo.»,
     «Con nata, Valeria.») y Lina las tacha con equis; la barra le pasa despacio, y salen las de verdad. Mientras dicta, a la izquierda de la
     pantalla, LA HOJA, que se teclea al dictado (las mismas teclas que suenan); al acabar, la hoja entera. Y a correr: el reloj de la torre, las
     ocho menos uno; el buzón; Severino («Tiene palabras. Consta.»): ¡pam!, y al buzón; Alba: «Pero sigue siendo de usted.»; Ramiro mira a la
     Copia; «Jefe. No.»
   sceneParadaNC (NCPAR): la plaza, a las once de la noche: el siete con la puerta abierta. «Vuelve cuando quieras.»: la barra le pasa una vez,
     despacio, y su letrero conjuga: QUIERAS → QUIER → QUIERO. «...Quiero.» Sube: tac, tac, tac. El siete sale. Rosa y Ramiro, solos:
     «¿De usted o de tú?» «...Contigo.» Rosa le endereza el sombrero.
   sceneEpilogoNC (NCEPI): el espejo del prólogo (50_inicio.js): la Torre; la planta 100, gris, con el clavel en color y mustio. La megafonía pide
     la última palabra registrada; un cursor espera; «No consta.» Blas: «...¿Ha sido bonito?» Otro cursor. «Consta.» Y, con la esquina, endereza
     el clavel: tac. QUERER: CONSTA. Corte a negro.
   sceneCartelNC (NCFIN): el espejo de los títulos: la hoja en el carro: RAMIRO LAGOS VOLVERÁ · ¡ding! · (de tú).
   Todo es función de t. Los instantes de cada golpe son los de la música (SON_NC, de 65_musica.js: se leen al dibujar, con guarda) y, si no
   existe, las mismas cuentas desde las marcas. Lo de otros módulos (10_registro.js, 20_valentin.js) se llama con guarda.
   Prefijos: fin (lo común a las cuatro), car (la carta), par (la parada), epi (el epílogo), crt (el cartel).
   ===================================================================== */
/* ---------- lo común ---------- */
/* un instante de la tabla de la música (SON_NC[escena][clave], o SON_NC[clave] si esc es null), o el de reserva */
const finSonNC = (esc, k, def) => { const Z = typeof SON_NC !== 'undefined' && SON_NC ? SON_NC : null, E = Z ? (esc ? Z[esc] : Z) : null, v = E && E[k] != null ? E[k] : null; return v != null && (!Array.isArray(v) || v.length) ? v : def; };
const finR2NC = v => Math.round(v * 100) / 100;
const finSerieNC = (t0, n, paso) => Array.from({ length: n }, (_, i) => finR2NC(t0 + i * paso));
const finListaNC = (v, def) => Array.isArray(v) && v.length ? v : def;
/* el último instante de una lista que ya ha pasado (o −99) y cuántos han pasado */
const finUltNC = (t, L) => { let u = -99; for (const q of L) if (q <= t && q > u) u = q; return u; };
const finCuantosNC = (t, L) => { let n = 0; for (const q of L) if (q <= t) n++; return n; };
/* la fase de los «tac» de la Copia y lo que ha avanzado con ellos */
const finFaseNC = (t, L) => typeof faseTacSV === 'function' ? faseTacSV(t, L) : clamp((t - L[0]) / .6 + 1, 0, L.length);
const finAvanceNC = f => typeof copiaAvanceSV === 'function' ? copiaAvanceSV(f) : f;
/* hacia dónde hay que volver a cada uno para que mire a `hacia` (los dos patos están dibujados mirando al otro lado) */
const finMiraNC = (id, x, hacia) => id === 'ramiro' || id === 'copia' ? hacia < x : hacia > x;
/* un botecito de `alt` cm que dura `dur` desde t0 */
const finBoteNC = (t, t0, dur, alt) => t >= t0 && t < t0 + dur ? Math.sin((t - t0) / dur * PI) * alt : 0;
/* una cámara que pone el suelo de la profundidad z a `pies` unidades por debajo del centro (la pantalla mide 1000 de alto: la caja de
   diálogo ocupa de 225 a 455 por abajo, o por arriba), a ps unidades por cm; d: a qué distancia está; alto: su altura; tx: lo que se corre */
const finPlanoNC = (x, z, ps, pies, d = 360, alto = 90, tx = 0) => ({ ...cEnc(x, z, ps, 0, pies, z - d, -alto), tx });
/* el plano de ahora: K = [[t0, nombre, empuje], …] → { n, a, b, k, i } */
function finCorteNC(t, K) { let i = 0; while (i < K.length - 1 && t >= K[i + 1][0]) i++; return { n: K[i][1], a: K[i][0], b: i < K.length - 1 ? K[i + 1][0] : K[i][0] + 5, k: K[i][2] ?? 1.04, i }; }
const finCamNC = (t, P, C) => torPushMN(C[P.n], lerp(1, P.k, seg(t, P.a, P.b)));
/* todo a gris de fotocopia (un relleno en `saturation`: nunca ctx.filter) */
function finGrisNC(a) { if (a <= .01) return; ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = clamp(a); ctx.globalCompositeOperation = 'saturation'; ctx.fillStyle = 'rgb(128,128,128)'; ctx.fillRect(0, 0, W, H); ctx.restore(); T0(); }
/* LA COPIA (sin clavel: se quedó en su vaso), RAMIRO (gabardina y fedora) y LINA (con su paraguas rosa cerrado; o.paraguas: false, sin él) */
function finCopiaNC(put_, t, x, z, o = {}) { if (typeof copiaCV === 'function') return copiaCV(put_, t, x, z, o); return typeof copiaDueloTN === 'function' ? copiaDueloTN(put_, t, x, z, { flip: true, ...o }) : null; }
function finRamiroNC(put_, t, x, z, o = {}) { if (typeof ramiroCV === 'function') return ramiroCV(put_, t, x, z, o); vecTP(put_, t, 'ramiro', ramTP(t, { ...(o.f || {}), ...(o.anda ? andarTP(t, .2) : {}) }), x, z, { flip: o.flip, y: o.y, after: o.after }); return null; }
function finLinaNC(put_, t, f, x, z, o = {}) { const izq = !!o.flip, { paraguas, ...r } = o;
  vecTP(put_, t, 'lina', f, x, z, { ...r, after: () => { if (paraguas !== false && z - CAM.z >= 30 && typeof nocParaguasRR === 'function') nocParaguasRR(x + (izq ? 10 : -10), o.y ?? 0, z, !izq, izq ? .12 : -.12); if (o.after) o.after(); } }); }
/* una cosa de utilería en el mundo, dibujada en centímetros (g ya escalado; y hacia abajo): la base en (x, altura y, z) */
function finEnNC(x, y, z, o, f) { if (z - CAM.z < 15) return; const a = o.a ?? 1; if (a <= .01) return; const p = toPx(PJ(x, -(y || 0), z)), u = PS(z) * U * (o.k ?? 1);
  ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.translate(p[0], p[1]); if (o.rot) ctx.rotate(o.rot); ctx.scale(o.flip ? -u : u, u); ctx.globalAlpha = a; ctx.lineCap = 'round'; ctx.lineJoin = 'round'; f(ctx, u); ctx.restore(); T0(); }
/* un sobre en el mundo (sobreNC, de 20_valentin.js, o uno sencillo) */
function finSobreNC(x, y, z, o = {}) { if (typeof sobreNC === 'function') return sobreNC(x, y, z, o);
  finEnNC(x, y, z, o, g => { g.fillStyle = 'rgb(250,247,238)'; g.fillRect(-8, -11, 16, 11); g.strokeStyle = 'rgba(120,110,120,.8)'; g.lineWidth = .3; g.strokeRect(-8, -11, 16, 11); g.beginPath(); g.moveTo(-8, -11); g.lineTo(0, -4.6); g.lineTo(8, -11); g.stroke(); if (o.consta) { g.fillStyle = 'rgba(98,60,160,.8)'; g.fillRect(-5, -7.4, 10, 3); } }); }
/* LA HOJA EN EL CARRO, en pantalla: hojaPantNC (20_valentin.js) o la de reserva de 50_inicio.js */
function finHojaNC(t, o = {}) { return typeof hojaPantNC === 'function' ? hojaPantNC(t, o) : typeof iniHojaReservaNC === 'function' ? iniHojaReservaNC(t, o) : null; }
/* los instantes de un texto que se teclea: uno por carácter (espacios incluidos); K: los de la música, o nada (a `paso` s la tecla desde t0) */
function finTeclasNC(txt, K, t0, paso) { const n = [...txt].length; return K && K.length >= n ? K.slice(0, n) : finSerieNC(t0, n, paso); }
/* el ¡ding! del carro, en pantalla (como el de los títulos): en (x, y) px */
function finDingNC(t, t0, x, y, px = 46) { const e = t - t0; if (e < 0 || e >= .55) return; const k = insK(); ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = clamp((.55 - e) / .2); ctx.fillStyle = 'rgb(206,60,56)';
  ctx.font = `700 ${px * k * (1 + .4 * Math.exp(-e * 10))}px "Space Mono", monospace`; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText('¡ding!', x, y - e * 50 * k); ctx.restore(); T0(); }
/* las rayitas de un sombrero que se endereza (en el mundo): sobre (x, altura y, z), desde t0 */
function finToqueNC(t, t0, x, y, z) { if (t < t0 || t >= t0 + .4 || z - CAM.z <= 30) return; const e = (t - t0) / .4, p = PJ(x, -y, z), s2 = PS(z); ctx.lineCap = 'round';
  for (const [col, w] of [[`rgba(40,34,50,${.55 * (1 - e)})`, 2.2], [`rgba(255,255,255,${1 - e})`, 1.1]]) { ctx.strokeStyle = col; ctx.lineWidth = Math.max(1 / U, w * s2); ctx.beginPath();
    for (const sg of [-1, 1]) for (const k2 of [0, 1]) { ctx.moveTo(p[0] + sg * (10 + e * 4) * s2, p[1] - (1 + k2 * 5) * s2); ctx.lineTo(p[0] + sg * (15 + e * 8) * s2, p[1] - (3 + k2 * 8 + e * 3) * s2); } ctx.stroke(); }
  ctx.lineCap = 'butt'; }
/* un cursor de la Copia, solo (un bloque verde), en (x, y) px, de px de alto */
function finCursorNC(x, y, px, a) { if (a <= .01) return; const V = typeof PAT_CV !== 'undefined' ? PAT_CV.VERDE : '190,255,214'; ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.fillStyle = `rgba(8,14,11,${.6 * a})`; ctx.fillRect(x - px * .16, y - px * .6, px * .82, px * 1.2);
  ctx.fillStyle = `rgba(${V},${a})`; ctx.fillRect(x, y - px * .46, px * .5, px * .92); ctx.restore(); T0(); }

/* =====================================================================
   LA CARTA · A.L.M.A., a las ocho menos veinte; y la plaza, a las ocho menos uno
   Planos (A.L.M.A.): el grupo · Lina, a la máquina: «Rosa:»; «Dicte, jefe.» · Ramiro y la Copia: «Lo que he dicho. Lo bueno.» · [con LA HOJA a
   la izquierda] la Copia dicta la primera; Lina: «No.» y la tacha; la segunda; la Tetera: «Tampoco, cielo.»; la tercera; Lina: «¡Esa es de
   otra!» · Ramiro: «Las de verdad.» · la Copia: la barra le pasa despacio · [con LA HOJA] las cuatro de verdad · Lina: «...Esas sí.» · Madame
   Dúplex: «¿Y la firma, querido?» · [con LA HOJA] «Lagos. Ramiro Lagos.» · LA HOJA, entera; ¡ding!; la sacan · Lina, con el sobre.
   Planos (la plaza): el reloj de la torre: las ocho menos uno · llegan corriendo al buzón (la Copia, la última: tac, tac, tac) · Severino,
   Lina y el sobre · EL SOBRE: ¡pam!: CONSTA · al buzón, por los aires; CERRADO · Alba, junto al buzón · Ramiro y Lina · Ramiro y la Copia: la
   mira · los tres: «Jefe. No.»
   ===================================================================== */
/* A.L.M.A.: LINA, en la silla azul de Ramiro (la de los cojines), a las teclas; RAM, de pie en la silla roja (almaSillaPleg en (130, 640),
   asiento a 30); COP, la Copia, a su derecha; DUP, Madame Dúplex. PANEL: el ancho (0…1) de la franja de la hoja; PK: su tamaño; ARRIBA: dónde
   empieza el texto en la franja; PX: dónde cae la hoja (asoma su mitad izquierda); PAN: lo que sube para las líneas buenas; K2 y ARRIBA2: la
   hoja entera, a toda pantalla. La plaza, respecto al buzón (NCV.BUZON): Severino, en su sitio (NCV.NOTARIO, a la derecha del
   buzón); LIN2, RAM2 y COP2, adonde llegan (por la derecha: a la izquierda del buzón está el velador, que los taparía); ALB, Alba, al otro
   lado del buzón */
const CAR_NC = { LINA: [-44, 600], RAM: [130, 639], COP: [246, 640], DUP: [-262, 650], PANEL: .42, PK: .75, ARRIBA: 227, PX: -.241, PAN: .11, K2: .86, ARRIBA2: 195,
  LIN2: [240, -6], RAM2: [360, -10], COP2: [485, -10], ALB: [-122, 0],
  TXT: { cabecera: 'Rosa:', m1: 'Esto huele a sinergia.', m2: 'Su plan tiene un fallo. Es aburridísimo.', m3: 'Con nata, Valeria.', c1: 'Aquí no pasa nada. Es lo mejor que tiene.', c2: 'Yo me mojo.', c3: 'Para eso sí.', c4: 'Todos los días.', firma: 'Lagos. Ramiro Lagos.' } };
let CAR_T_NC = null;
function carTiemposNC() { if (CAR_T_NC) return CAR_T_NC; const S = NCCAR, r2 = finR2NC, G = (k, d) => finSonNC('NCCAR', k, d), ult = L => L[L.length - 1], lista = finListaNC;
  const tx = { ...CAR_NC.TXT, ...(G('textos', null) || {}) }, dic = (t0, txt) => finSerieNC(t0 + .2, [...txt].length, 1 / 12), M0 = G('malas', {}), C0 = G('carta', {}), X0 = G('tachones', {});
  const cabecera = lista(G('cabecera', null), finSerieNC(S.dicta + 1, [...tx.cabecera].length, .11)),
    malas = { m1: lista(M0.m1, dic(S.sinergia, tx.m1)), m2: lista(M0.m2, dic(S.aburrido, tx.m2)), m3: lista(M0.m3, dic(S.connata, tx.m3)) },
    tachones = { m1: lista(X0.m1, finSerieNC(S.no1 + .15, 8, .065)), m2: lista(X0.m2, finSerieNC(S.tampoco + .2, 10, .065)), m3: lista(X0.m3, finSerieNC(S.deotra + .12, 9, .055)) },
    carta = { c1: lista(C0.c1, dic(S.c1, tx.c1)), c2: lista(C0.c2, dic(S.c2, tx.c2)), c3: lista(C0.c3, dic(S.c3, tx.c3)), c4: lista(C0.c4, dic(S.c4, tx.c4)), firma: lista(C0.firma, dic(S.c5, tx.firma)) };
  const dings = lista(G('dings', null), ['c1', 'c2', 'c3', 'c4'].map(k => r2(ult(carta[k]) + .2))), retornos = lista(G('retornos', null), [r2(ult(cabecera) + .22)].concat(['m1', 'm2', 'm3'].map(k => r2(ult(tachones[k]) + .12)), dings.map(q => r2(q + .13))));
  const teclas = lista(G('teclasLina', null), [].concat(cabecera, malas.m1, tachones.m1, malas.m2, tachones.m2, malas.m3, tachones.m3, carta.c1, carta.c2, carta.c3, carta.c4, carta.firma).sort((a, b) => a - b)), pam = G('pam', r2(S.pam + .3));
  /* los renglones de la hoja, en orden: [texto, sus teclas, sus equis, el retorno de carro, el salto de línea (en altos de letra)]. Las dos
     frases largas ocupan dos renglones (se parten en el espacio de después del punto: esa tecla hace de retorno) */
  const ren = [], fila = {}, pon = (k, txt, ts, xs, ret, gap) => { const i = txt.indexOf('. '), N = [...txt].length;
    if (i > 0 && N >= 30 && ts.length >= N) { const nx = xs ? Math.ceil(xs.length / 2) : 0; ren.push([txt.slice(0, i + 1), ts.slice(0, i + 1), xs ? xs.slice(0, nx) : null, ts[i + 1], gap], [txt.slice(i + 2), ts.slice(i + 2), xs ? xs.slice(nx) : null, ret, 1.45]); }
    else ren.push([txt, ts, xs, ret, gap]); fila[k] = ren.length - 1; };
  pon('cabecera', tx.cabecera, cabecera, null, retornos[0], 0); pon('m1', tx.m1, malas.m1, tachones.m1, retornos[1], 2.1); pon('m2', tx.m2, malas.m2, tachones.m2, retornos[2], 1.45); pon('m3', tx.m3, malas.m3, tachones.m3, retornos[3], 1.45);
  pon('c1', tx.c1, carta.c1, null, retornos[4], 1.9); pon('c2', tx.c2, carta.c2, null, retornos[5], 1.45); pon('c3', tx.c3, carta.c3, null, retornos[6], 1.45); pon('c4', tx.c4, carta.c4, null, retornos[7], 1.45); pon('firma', tx.firma, carta.firma, null, null, 2.1);
  return CAR_T_NC = { tx, ren, fila, teclas, dings, hoja: G('hoja', r2(S.dicta + .4)), barra: lista(G('barra', null), [r2(S.barra + .3), r2(S.barra + 2.5)]), dingCarta: G('dingCarta', r2(S.carta + .28)), saca: G('saca', r2(S.carta + 1.7)), dobla: G('dobla', r2(S.carta + 2.1)),
    corren: G('corren', r2(S.corren + .1)), campana: G('campana', r2(S.corren + .8)), llegan: G('llegan', r2(S.corren + 2.6)), pam, buzon: G('buzon', r2(pam + .75)), idea: G('idea', r2(S.mirala + .8)) }; }
/* las líneas de la hoja para hojaPantNC: las tres primeras frases, tachadas con equis */
function carLineasNC(T) { return T.ren.map(([txt, ts, xs, , gap], i) => ({ txt, ts, ...(xs ? { tachaTs: xs } : {}), ...(i ? { gap } : {}) })); }
/* la máquina, en la mesa: cuánta hoja asoma, por dónde va el carro y lo que lleva escrito */
function carMaquinaNC(t, T) { let nr = 0, carro = 0; const texto = [];
  for (const [txt, ts, xs, ret] of T.ren) { const n = finCuantosNC(t, ts); if (!n) break; const N = [...txt].length, nx = xs ? finCuantosNC(t, xs) : 0;
    texto.push(nx > 0 ? 'x'.repeat(Math.round(nx / xs.length * N)) + txt.slice(Math.round(nx / xs.length * N), n) : txt.slice(0, n));
    carro = (nx > 0 ? nx / xs.length : n / N) * (ret != null ? 1 - sm(seg(t, ret, ret + .22)) : 1); if (ret != null && t >= ret) nr++; }
  const mete = sm(seg(t, T.hoja, T.hoja + .3)), saca = sm(seg(t, T.saca, T.saca + .18));
  return { hoja: (.3 + .055 * nr) * mete * (1 - saca), carro: clamp(carro), tecla: T.teclas, texto: t < T.saca ? texto : [] }; }
/* la caja de la cocina de Brasa y Bruma que dejó Rosa en la mesa (maqCajaNC, de 50_inicio.js, o una igual de sencilla) */
function carCajaNC(x, y, z) { if (typeof maqCajaNC === 'function') return maqCajaNC(x, y, z);
  finEnNC(x, y, z, {}, g => { g.fillStyle = 'rgb(196,150,98)'; g.fillRect(-13, -15, 26, 15); g.fillStyle = 'rgb(214,170,116)'; g.fillRect(-13, -15, 26, 3.4); g.fillStyle = 'rgba(236,222,190,.85)'; g.fillRect(-2.2, -15, 4.4, 15); g.strokeStyle = 'rgba(110,76,44,.8)'; g.lineWidth = .3; g.strokeRect(-13, -15, 26, 15); }); }
/* el paraguas de Lina, que hace de dedo: del ala (mano) a la tecla; golpe 0…1 (1: la contera en la tecla) */
function carParaguasNC(mano, tecla, golpe) { if (tecla[2] - CAM.z < 30) return; const a = pxFoot(mano[0], mano[1], mano[2]), b = pxFoot(tecla[0], tecla[1], tecla[2]), s = PS(tecla[2]) * U, L = Math.hypot(b[0] - a[0], b[1] - a[1]), ang = Math.atan2(b[1] - a[1], b[0] - a[0]) - .3 * (1 - golpe);
  ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.translate(a[0], a[1]); ctx.rotate(ang); const w = 3.6 * s;
  ctx.fillStyle = 'rgba(30,24,34,.3)'; ctx.fillRect(-7 * s, -w / 2 + .8 * s, L + 7 * s, w); ctx.fillStyle = 'rgb(232,110,150)'; ctx.fillRect(-7 * s, -w / 2, L + 7 * s - 2.4 * s, w); ctx.fillStyle = 'rgba(255,255,255,.28)'; ctx.fillRect(-7 * s, -w / 2, L + 4.6 * s, w * .3);
  ctx.fillStyle = 'rgb(180,70,110)'; ctx.fillRect(-9 * s, -w / 2 - .4 * s, 3.4 * s, w + .8 * s); ctx.fillStyle = 'rgb(70,60,70)'; ctx.fillRect(L - 2.4 * s, -w * .22, 2.4 * s, w * .44); ctx.restore(); T0(); }
/* LA HOJA, en su franja (a la izquierda): se teclea al dictado */
function carPanelNC(t, T) { const Q = CAR_NC, k = insK(), pw = Math.round(W * Q.PANEL);
  ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.beginPath(); ctx.rect(0, 0, pw, H); ctx.clip();
  { const g = ctx.createLinearGradient(0, 0, 0, H); g.addColorStop(0, 'rgb(30,28,32)'); g.addColorStop(1, 'rgb(14,13,17)'); ctx.fillStyle = g; ctx.fillRect(0, 0, pw, H); }
  const R = finHojaNC(t, { lineas: carLineasNC(T), k: Q.PK, x: Q.PX, y: -Q.PAN * sm(seg(t, NCCAR.deverdad, NCCAR.barra)), arriba: Q.ARRIBA, carro: .05, fondo: false, a: 1 });
  ctx.restore(); T0();
  /* el canto de la franja: una sombra sobre la sala y un filo claro */
  ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); { const g = ctx.createLinearGradient(pw, 0, pw + 46 * k, 0); g.addColorStop(0, 'rgba(8,6,10,.55)'); g.addColorStop(1, 'rgba(8,6,10,0)'); ctx.fillStyle = g; ctx.fillRect(pw, 0, 46 * k, H); }
  ctx.fillStyle = 'rgb(10,9,12)'; ctx.fillRect(pw - 5 * k, 0, 7 * k, H); ctx.fillStyle = 'rgba(255,236,204,.5)'; ctx.fillRect(pw + 2 * k, 0, Math.max(1, 1.6 * k), H); ctx.restore(); T0();
  /* el ¡ding! de cada línea buena */
  if (R && R.lineas) T.dings.forEach((d, i) => { const Ln = R.lineas[T.fila['c' + (i + 1)]]; if (Ln) finDingNC(t, d, pw * .84, Ln.y - 52 * k, 36); }); }
/* EL SOBRE, grande, en pantalla (el de sobreNC, visto de frente): a 0…1 */
function carSobrePantNC(t, T, a) { if (a <= .01) return; fadeTo('#000', .56 * a); const w = 760 * (.86 + .14 * a), kk = w / 16, c0 = { x: CAM.x, y: CAM.y, z: CAM.z, zoom: CAM.zoom, tx: CAM.tx, ty: CAM.ty };
  /* (con la cámara en el origen y a z = FOC, un cm del mundo es una unidad de pantalla: el sobre, de 16 × 11, apoyado en su borde de abajo) */
  camSet({ x: 0, y: 0, z: 0, zoom: 1, tx: 0, ty: 0 }); finSobreNC(0, -(170 + 40 * (1 - a)), FOC, { k: kk, rot: -.05, a }); camSet(c0);
  if (typeof selloPantNC === 'function') selloPantNC(t, { t0: T.pam, x: .5, y: .41, k: 1.05, rot: -.13, a }); }
/* A.L.M.A. */
function carAlmaNC(t, S, T) { const Q = CAR_NC, N = NCV.ALMA, [mx, mz] = N.mesa, top = N.alto ?? 50, [lx, lz] = Q.LINA, [rx, rz] = Q.RAM, [cx, cz] = Q.COP, [dx, dz] = Q.DUP, [tx, tz] = N.tetera, zMesa = AL.T1.z - AL.T1.d / 2 - 1, KEY = [mx + 8.5, top + 8, mz + 12];
  const tIns = S.carta, tFin = T.saca + .3, inserto = t >= tIns && t < T.saca, des = Q.PANEL / 2 * W / U;
  /* ----- las cámaras (las que acaban en P dejan a la izquierda la franja de la hoja) ----- */
  const C = { grupo: cEnc(50, 530, 2.3, -62, 50, 110, -92), maq: cEnc(-14, 560, 5.4, -66, 40, 230, -92), dos: finPlanoNC((rx + cx) / 2, 640, 5.6, 235, 340, 90), dosP: finPlanoNC((rx + cx) / 2, 640, 4.6, 232, 340, 90, des),
    linP: { ...cEnc(-22, 560, 5.2, -66, 40, 230, -92), tx: des }, tetP: { ...cuTP('tetera', tx, tz, 1.05, { y: 82, d: 300, dx: 90 }), tx: des + 90 * 330 * 1.05 / altoTP('tetera') }, ramC: cEnc(rx - 26, 640, 8, -58, 30, 300, -100), copC: cEnc(cx, 640, 9, -30, 20, 300, -70),
    copP: { ...cEnc(cx, 640, 6.4, -30, 30, 300, -80), tx: des }, linC: cEnc(-60, 560, 7, -72, 30, 230, -95), dupC: finPlanoNC(-130, 645, 3.8, 260, 345, 96) };
  const P = finCorteNC(t, [[S.A, 'grupo', 1.05], [S.dicta + .93, 'maq'], [S.lobueno - .16, 'dos'], [S.sinergia - .14, 'dosP', 1.03], [S.no1 - .12, 'linP', 1.02], [S.aburrido - .1, 'dosP', 1.03], [S.tampoco - .11, 'tetP', 1.02], [S.connata - .13, 'dosP', 1.03], [S.deotra - .12, 'linP', 1.02],
    [S.deverdad - .12, 'ramC', 1.05], [S.barra - .1, 'copC', 1.07], [S.c1 - .12, 'dosP', 1.04], [S.c2 - .12, 'copP', 1.04], [S.c4 - .12, 'dosP', 1.03], [S.esassi - .12, 'linC', 1.04], [S.firma - .12, 'dupC', 1.03], [S.c5 - .13, 'dosP', 1.03], [tIns, 'maq', 1]]), panel = /P$/.test(P.n);
  camSet(finCamNC(t, P, C)); fill('#000');
  /* (mientras la hoja llena la pantalla, la sala no se pinta) */
  if (!inserto) {
    /* Lina teclea: da con la contera en cada tecla; se queda con el paraguas en alto mientras no hay un silencio largo */
    const ult = finUltNC(t, T.teclas), golpe = clamp(1 - (t - ult) / .09), teclea = t < T.saca && T.teclas.some(q => q > t - .7 && q < t + .4), yL = 30 + 16.8 + 1.5 * golpe + finBoteNC(t, S.deotra, .32, 7) + finBoteNC(t, S.dicte, .26, 4) + finBoteNC(t, T.dobla, .3, 8), listo = t >= T.saca;
    /* Ramiro: mira a la Copia; cuando no puede más, a la hoja */
    const rMira = t < S.lobueno - .35 || win(t, S.aburrido + 1.7, S.connata - .15) || win(t, S.esassi - .2, S.c5 - .3) || listo, rF = { ...(win(t, S.sinergia + .5, S.no1E) || win(t, S.connata + .7, S.deotraE) || listo ? { wide: true } : {}), ...(win(t, S.aburrido + 1.9, S.tampocoE - .2) ? { blink: true } : {}) };
    const M = carMaquinaNC(t, T), escan = win(t, T.barra[0], T.barra[1] + .02);
    const items = put_ => {
      /* Lina, en la silla de Ramiro, sobre sus cojines */
      put_(lz + .2, () => { if (typeof regCojinesNC === 'function') regCojinesNC(lx - 1.5, 30, lz, 3, {}); });
      finLinaNC(put_, t, { happy: t < S.sinergia || win(t, S.esassi - .15, tIns) || listo, wide: win(t, S.connata + .8, S.deotraE + .15), blush: win(t, S.c4, S.firma) }, lx, lz, { y: yL, flip: true, paraguas: !teclea });
      if (teclea) put_(zMesa - .6, () => carParaguasNC([lx + 17, yL + 21, lz], [KEY[0] - .5, KEY[1] + 1.5, KEY[2]], golpe));
      /* la hoja que sacan y el sobre */
      if (listo) put_(zMesa - .7, () => { const e = t - T.dobla; if (e < 0) finEnNC(lx + 27, yL + 22, lz - 3, { rot: -.1 }, g => { g.fillStyle = 'rgb(247,245,237)'; g.fillRect(-7, -19, 14, 19); g.strokeStyle = 'rgba(120,112,104,.7)'; g.lineWidth = .3; g.strokeRect(-7, -19, 14, 19); g.fillStyle = 'rgba(40,36,46,.6)'; for (let i = 0; i < 6; i++) g.fillRect(-5, -16.4 + i * 2.2, i === 0 ? 4 : 9 - (i % 3) * 2, .6); });
        else finSobreNC(lx + 27, yL + 22, lz - 3, { rot: -.08, k: 1 + .5 * Math.exp(-e * 12) }); });
      /* Ramiro, de pie en la silla roja; la Copia, a su lado: la barra le pasa despacio */
      finRamiroNC(put_, t, rx, rz, { y: 30 + finBoteNC(t, S.connata + .9, .3, 5) + finBoteNC(t, T.dobla, .3, 6), flip: rMira, f: rF });
      finCopiaNC(put_, t, cx, cz, { flip: true, ...(escan ? { poseDe: 'stand', pose: 'stand', scan: seg(t, T.barra[0], T.barra[1]) } : {}) });
      /* la Tetera, en su cajón; Madame Dúplex */
      vecTP(put_, t, 'tetera', { happy: win(t, S.tampoco - .1, S.connata) || t >= S.c2 }, tx, tz, { y: 82, flip: true });
      duplexNC(put_, t, dx, dz, { flip: true });
      /* la caja que trajo Rosa a mediodía (la de «Dos cintas»): sigue en la mesa */
      put_(zMesa - .5, () => carCajaNC(mx - 48, top, mz - 22));
    };
    if (typeof almaNC === 'function') almaNC(t, { hora: 'anochece', hour: 19 + 40 / 60 + (t - S.A) / 3600, cintas: true, papelera: true, maquina: M, libres: [Q.RAM, Q.COP, Q.DUP], items });
    else drawAlma(t, { mode: 'madrugada', board: 0, hour: 19.67, lamps: 1, rain: 0, sign: true, tables: true, cellOpen: 1, items });
    postFx(t, { tone: [255, 236, 214], vig: .5 });
    if (panel) carPanelNC(t, T);
  }
  /* LA HOJA, entera; ¡ding!; y la sacan del carro (un tirón hacia arriba) */
  if (t >= tIns && t < tFin) { const R = finHojaNC(t, { lineas: carLineasNC(T), k: Q.K2, arriba: Q.ARRIBA2, a: 1 - seg(t, T.saca + .06, tFin), y: -.7 * seg(t, T.saca, tFin) ** 2 }), Lf = R && R.lineas ? R.lineas[T.fila.firma] : null; if (Lf) finDingNC(t, T.dingCarta, R.x + R.w - 150 * insK(), Lf.y, 50); }
  /* la caja de diálogo: abajo mientras dura el rótulo de la hora */
  if (t < S.dicteE + .3) POS.lina = 0;
  /* con la franja de la hoja, siempre abajo (arriba taparía el rodillo) */
  if (panel) for (const q of ['copia', 'lina', 'tetera']) POS[q] = 0; }
/* la plaza, al anochecer */
function carPlazaNC(t, S, T) { const Q = CAR_NC, [BX, BZ] = NCV.BUZON, en = ([a, b]) => [BX + a, BZ + b], [sx, sz] = NCV.NOTARIO, L2 = en(Q.LIN2), R2 = en(Q.RAM2), C2 = en(Q.COP2), [ax, az] = en(Q.ALB);
  /* llegan corriendo (por la derecha): Lina, con el sobre; Ramiro; y la Copia, la última, a «tacs» */
  const tCo = T.llegan + 1.4, LI = rutaCB(t, [[T.corren, L2[0] + 1030, 722], [T.llegan, ...L2]]), RA = rutaCB(t, [[T.corren + .15, R2[0] + 1030, 714], [T.llegan + .35, ...R2]]), CO = rutaCB(t, [[T.corren, C2[0] + 1035, 706], [tCo, ...C2]]);
  /* el sobre: en el ala de Lina; se lo tiende a Severino; ¡pam!; y al buzón, por encima de Severino */
  const up = sm(seg(t, S.consta + 1.3, S.consta + 1.8)), ex = L2[0] - 60, ey = 54, tVu = T.pam + .22, vu = seg(t, tVu, T.buzon), cerrado = t >= T.buzon + .35;
  const sv1 = sm(seg(t, T.pam - .9, T.pam - .35)) * (1 - sm(seg(t, T.pam + .3, T.pam + .7))), baja = seg(t, T.pam - .1, T.pam), sy = Math.sin(seg(t, T.pam, T.pam + .25) * PI) * 2.5;
  /* ----- las cámaras ----- */
  const C = { reloj: cEnc(0, 1798, 1.7, -1640, 0, -900, -260), llega: cEnc(BX + 255, 700, 2, -70, 60, 80, -130), sello: cEnc((BX + R2[0]) / 2, 700, 3.5, -62, 30, 250, -95), alba: finPlanoNC(BX - 82, 700, 5.6, 250, 420, 96),
    dosRL: finPlanoNC((L2[0] + R2[0]) / 2, 692, 6.2, 235, 420, 92), dosRC: finPlanoNC((R2[0] + C2[0]) / 2, 690, 6.4, 235, 420, 92), tres: finPlanoNC((L2[0] + C2[0]) / 2, 691, 4.4, 235, 420, 96) };
  const P = finCorteNC(t, [[S.corren, 'reloj', 1.05], [S.corren + 1.46, 'llega', 1.05], [S.consta - .12, 'sello', 1.05], [S.sigue - .1, 'alba', 1.04], [S.loquehay - .14, 'dosRL', 1.06], [S.mirala - .12, 'dosRC', 1.05], [S.jefeno - .14, 'tres', 1.04]]);
  camSet(finCamNC(t, P, C)); fill('#000');
  const mirala = t >= S.mirala + .3, idea = t >= T.idea, bl = LI.mueve ? Math.abs(Math.sin(t * 15)) * 3 : 0, items = put_ => {
    /* Severino, con su sello: mira el sobre, lo sella y lo echa al buzón sin mirar */
    vecTP(put_, t, 'severino', { wide: win(t, T.llegan - .5, S.consta + .2), happy: win(t, T.pam - .9, T.buzon + 1.4) }, sx, sz, { flip: finMiraNC('severino', sx, vu > 0 && vu < 1 ? BX : L2[0]), y: sy });
    put_(sz - 6, () => { if (typeof selloNC === 'function') selloNC(lerp(sx + 30, ex, sv1), lerp(24, ey + 11, sv1) + sy, sz - 6, { sube: 16 * sv1 * (1 - baja * baja), rot: .25 * sv1 * (1 - baja) }); });
    /* Lina y el sobre */
    finLinaNC(put_, t, { happy: win(t, T.pam, S.sigue), wide: win(t, S.sigue + .6, S.loquehay) || t >= S.jefeno - .2, sad: win(t, S.lacena - .1, S.mirala), ...(LI.mueve ? andarTP(t, .12) : {}) }, LI.x, LI.z,
      { flip: finMiraNC('lina', LI.x, t >= S.lacena - .2 ? R2[0] : BX), y: bl + finBoteNC(t, S.jefeno, .28, 6) + finBoteNC(t, S.jefeno + .34, .28, 4),
        after: () => { if (t < tVu) finSobreNC(LI.x - lerp(24, 60, up), lerp(34, ey, up) + bl, LI.z - 3, { rot: .06, consta: t >= T.pam ? 1 : 0 }); } });
    if (t >= tVu && t < T.buzon) put_(BZ - 12, () => finSobreNC(lerp(ex, BX, vu), lerp(ey, 74, vu) + Math.sin(vu * PI) * 46, BZ - 4, { rot: -vu * 5.2, consta: 1, k: 1 - .4 * vu }));
    /* Ramiro: corre; «Es lo que hay.»; y mira a la Copia (que está a su derecha) */
    finRamiroNC(put_, t, RA.x, RA.z, { anda: RA.mueve, fase: t / .11, flip: !mirala, y: RA.mueve ? Math.abs(Math.sin(t * 14)) * 2.5 : finBoteNC(t, T.idea, .26, 4), f: { ...(idea ? { wide: true } : {}), ...(win(t, S.loquehay - .1, S.lacena) ? { sad: true, blink: true } : {}) } });
    /* la Copia: llega la última; y no dice nada */
    finCopiaNC(put_, t, CO.x, CO.z, { flip: true, ...(CO.mueve ? { anda: 1, fase: (t - T.corren) / .2 } : {}), ...(win(t, T.idea, T.idea + .5) ? { brillo: seg(t, T.idea, T.idea + .5) } : {}) });
    /* Alba, que ya estaba: al otro lado del buzón */
    albaNC(put_, t, { wide: win(t, T.llegan - .6, S.consta + .6), sad: win(t, S.sigue - .1, S.loquehayE) }, ax, az, { flip: finMiraNC('b48', ax, BX + 200) });
    /* los golpes */
    put_(-300, () => { if (t >= T.pam && t < T.pam + .45) ono('¡pam!', t, T.pam, ex - 6, 92, sz - 8, '#d8c4ff', .45); if (t >= T.buzon && t < T.buzon + .4) ono('¡flop!', t, T.buzon, BX + 4, 122, BZ - 6, '#ffd0dc', .4);
      if (P.n === 'llega' && t >= tCo - 1.3) for (let i = 0; i < 6; i++) { const c = tCo - 1.2 + i * .2; if (t >= c && t < c + .3) ono('tac', t, c, lerp(C2[0] + 300, C2[0], (i + 1) / 6) - 40, 10, C2[1] - 6, '#c8cee0', .3); } });
  };
  if (typeof plazaNC === 'function') plazaNC(t, { hora: 'anochece', hour: 19 + 59 / 60, buzon: { traga: T.buzon, lleno: .5, cerrado }, velador: { sombrilla: false }, parada: true, bus: null, items });
  else plazaRR(t, { dia: 'siete', fiesta: false, mesa: false, atril: false, sillitas: false, decretos: 0, cajones: 0, rejilla: 0, silla: null, hour: 19 + 59 / 60 - t / 3600, night: .4, lit: .6, items });
  postFx(t, typeof tonoPlazaNC === 'function' ? tonoPlazaNC('anochece') : { tone: [250, 228, 236], vig: .5 });
  /* la campana de la torre: un toque */
  if (P.n === 'reloj' && t >= T.campana && t < T.campana + .7) { const e = t - T.campana, k = insK(); ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = clamp((.7 - e) / .3); ctx.fillStyle = 'rgb(255,236,190)'; ctx.font = `700 ${50 * k * (1 + .3 * Math.exp(-e * 8))}px "Space Mono", monospace`; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText('¡dong!', W * .7, H * .3 - e * 40 * k); ctx.restore(); T0(); }
  /* EL SOBRE y el sello: ¡pam! */
  carSobrePantNC(t, T, pulsoTP(t, S.pam, T.pam + .6, .12, .12)); }
function sceneCartaNC(t) { T_TP = t; SOL.on = 0; const S = NCCAR, T = carTiemposNC();
  if (t >= S.corren) carPlazaNC(t, S, T); else carAlmaNC(t, S, T);
  fadeTo('#000', 1 - seg(t, S.A, S.A + .7)); fadeTo('#000', seg(t, S.END - .8, S.END - .08)); }

/* =====================================================================
   CONTIGO · la parada del siete, a las once de la noche
   Planos: la parada: el siete, con la puerta abierta, y los cuatro · Ramiro y la Copia: «Querer. Ya lo has visto.» «Nunca coinciden.» «Vuelve
   cuando quieras.» · LA COPIA: la barra, una vez, despacio; su letrero: QUIERAS → QUIER → QUIERO; «...Quiero.» · Madame Dúplex y Rosa: «Lo ha
   conjugado.» · la puerta: tac, tac, tac: sube · el siete sale (la cartulina, en la ventanilla); Madame Dúplex se retira · Rosa y Ramiro:
   «¿Vuelves mañana?» «Todos los días.» «¿De usted o de tú?» · Ramiro: la pausa; «...Contigo.» · los dos: Rosa se acerca y le endereza el sombrero.
   ===================================================================== */
/* delante del morro del autobús (que mira a la izquierda), como en «Un pato nunca es suficiente»: Madame Dúplex, Rosa, Ramiro y la Copia,
   junto a la puerta. ROS2: adonde se acerca Rosa al final. VENT: la ventanilla en la que se queda la Copia (respecto al morro) */
const PAR_NC = { DUP: [500, 688], ROS: [640, 682], RAM: [765, 690], COP: [880, 690], ROS2: [682, 686], VENT: 240 };
let PAR_T_NC = null;
function parTiemposNC() { if (PAR_T_NC) return PAR_T_NC; const S = NCPAR, r2 = finR2NC, G = (k, d) => finSonNC('NCPAR', k, d), q = finSonNC(null, 'tac', .6), L = typeof SSX !== 'undefined' && SSX.busL ? SSX.busL.L : 1100, x0 = CVV.PARADA.bus[0] - L / 2;
  return PAR_T_NC = { L, x0, DX: x0 + 86, scan: finListaNC(G('scan', null), [r2(S.conjuga + .2), r2(S.conjuga + 1.6)]), conjuga: finListaNC(G('conjuga', null), [r2(S.conjuga + 1.9), r2(S.conjuga + 2.25), r2(S.conjuga + 2.65)]),
    tacs: finListaNC(G('tacs', null), [r2(S.sube + .3), r2(S.sube + .3 + q), r2(S.sube + .3 + 2 * q)]), puerta: G('puerta', r2(S.sale - .2)), sale: G('sale', r2(S.sale + .3)), endereza: G('endereza', r2(S.contigoL + 2.3)) }; }
/* la Copia en la parada: junto a Ramiro; tac: al pie de la puerta; tac: sube el escalón; tac: en la puerta; y, antes de que cierre, entra */
function parCopiaNC(t, T) { const Q = PAR_NC, BZ = CVV.PARADA.bus[1], fase = finFaseNC(t, T.tacs), av = finAvanceNC(fase), pie = [T.DX - 24, BZ - 9], tEntra = T.puerta - .62;
  if (t >= tEntra + .4) return { dentro: true };
  if (av <= 0) return { x: Q.COP[0], z: Q.COP[1], y: 0, flip: true };
  if (av < 1) return { x: lerp(Q.COP[0], pie[0], av), z: lerp(Q.COP[1], pie[1], av), y: 0, flip: false, anda: 1, fase };
  if (av < 2) { const u = av - 1; return { x: lerp(pie[0], T.DX, u), z: lerp(pie[1], BZ - 2, u), y: 42 * sm(u) + Math.sin(u * PI) * 5, flip: false, anda: 1, fase, enPuerta: u > .45 }; }
  const e = seg(t, tEntra, tEntra + .4);
  return { x: T.DX + 4 * Math.min(1, av - 2) + 30 * e, z: BZ - 2, y: 42, enPuerta: true, flip: false, ...(av < 3 ? { anda: 1, fase } : e > 0 ? { anda: 1, fase: e } : {}) }; }
const parMNC = (x, ps, pies = 215, d = 520, alto = 86) => cEnc(x, 690, ps, 0, pies, 690 - d, -alto);
function sceneParadaNC(t) { T_TP = t; SOL.on = 0; const S = NCPAR, Q = PAR_NC, T = parTiemposNC(), A = S.A, [BX, BZ] = CVV.PARADA.bus, M = parMNC, [dx0, dz] = Q.DUP, [rx, rz] = Q.RAM;
  const cop = parCopiaNC(t, T);
  /* el siete: espera con la puerta abierta y el motor en marcha; cierra; se va hacia la izquierda, por detrás de ellos */
  const u = seg(t, T.sale, T.sale + 5.4), busX = BX - 3000 * u * u * (.4 + .6 * u), x0 = busX - T.L / 2, door = 1 - sm(seg(t, T.puerta - .1, T.puerta + .4)), hayBus = u < 1, busV = u > 0 ? -520 * Math.min(1, u * 4) : 0;
  /* Madame Dúplex se retira (los deja solos); Rosa se acerca al final y le endereza el sombrero */
  const dx = dx0 - 150 * Math.max(0, t - (T.sale - .1)), hayDup = dx > 180, RO = rutaCB(t, [[S.contigoLE - .45, ...Q.ROS], [S.contigoLE + .1, ...Q.ROS2]]), tq = T.endereza, toque = t >= tq - .14 && t < tq + .12 ? Math.sin((t - tq + .14) / .26 * PI) : 0;
  /* ----- las cámaras ----- */
  const C = { gen: cEnc(700, 690, 1.45, -70, 70, 60, -150), dosRC: M(830, 5.9), copC: { ...M(Q.COP[0], 8.4, 240), tx: -120 }, dupC: M(545, 4.6, 300), sube: M(852, 3.4, 262), sale: M(735, 2.0, 270), dosRR: M(702, 6.2, 255), ramC: M(777, 9, 270), fin: M(722, 6.4, 255) };
  const P = finCorteNC(t, [[A, 'gen', 1.06], [S.visto - .14, 'dosRC', 1.1], [S.conjuga - .1, 'copC', 1.06], [S.conjugado - .14, 'dupC', 1.04], [S.sube - .13, 'sube', 1.04], [T.puerta + .1, 'sale', 1.04], [S.manana - .15, 'dosRR', 1.05], [S.contigo - .1, 'ramC', 1.06], [S.contigoLE - .55, 'fin', 1.05]]);
  camSet(finCamNC(t, P, C)); fill('#000');
  /* hacia dónde miran: a ella; al autobús mientras pasa; y luego, entre ellos */
  const tras = t >= T.sale + 2.2, escan = win(t, T.scan[0], T.scan[1] + .02);
  const ventana = (xa, dir) => { if (!cop.dentro || BZ - CAM.z < 30) return; const wx = xa + Q.VENT, bob = busV ? Math.sin(t * 9) * .8 : 0, a = PJ(wx - 55, -270 + bob, BZ - 1), b = PJ(wx + 55, -190 + bob, BZ - 1);
    ctx.save(); ctx.beginPath(); ctx.rect(a[0], a[1], b[0] - a[0], b[1] - a[1]); ctx.clip(); ctx.fillStyle = 'rgba(255,226,170,.3)'; ctx.fillRect(a[0], a[1], b[0] - a[0], b[1] - a[1]);
    finCopiaNC((z, f) => f(), t, wx + 6, BZ - 1.2, { y: 195 + bob, flip: true, shadow: false, brillo: false }); ctx.restore(); T0(); ctx.fillStyle = 'rgba(200,220,255,.1)'; ctx.fillRect(a[0], a[1], b[0] - a[0], b[1] - a[1]); };
  const items = put_ => {
    if (hayDup) duplexNC(put_, t, dx, dz, { flip: finMiraNC('duplex', dx, t >= T.sale - .1 ? dx - 500 : rx) });
    vecTP(put_, t, 'rosa', { happy: win(t, S.vuelve - .1, S.conjuga) || t >= S.conjugado - .2, blush: t >= S.contigoL + .9, ...(RO.mueve ? andarTP(t, .24) : {}) }, RO.x + 8 * toque, RO.z, { flip: finMiraNC('rosa', RO.x, rx), y: RO.mueve ? Math.abs(Math.sin(t * 9)) * 2 : 7 * toque });
    finRamiroNC(put_, t, rx, rz, { flip: tras, y: finBoteNC(t, tq, .2, 2.5), f: { ...(win(t, T.conjuga[2], S.conjugado) ? { wide: true } : {}), ...(win(t, T.sale + .4, S.manana - .3) ? { sad: true } : {}), ...(win(t, S.contigo + .25, S.contigoL - .15) ? { blink: true } : {}) } });
    /* la Copia: en la acera; en la puerta (recortada por su hueco); dentro, en la ventanilla (la pinta el autobús) */
    if (!cop.dentro) { const co = { y: cop.y, flip: cop.flip, anda: cop.anda, fase: cop.fase, ...(escan ? { poseDe: 'stand', pose: 'stand', scan: seg(t, T.scan[0], T.scan[1]) } : {}) };
      if (cop.enPuerta) put_(BZ - 1, () => { const a = PJ(T.DX - 30, -268, BZ - 1), b = PJ(T.DX + 30, -40, BZ - 1); ctx.save(); ctx.beginPath(); ctx.rect(a[0], a[1] - 40 * PS(BZ), b[0] - a[0], b[1] - a[1] + 40 * PS(BZ)); ctx.clip(); finCopiaNC((z, f) => f(), t, cop.x, cop.z, { ...co, shadow: false }); ctx.restore(); T0(); });
      else finCopiaNC(put_, t, cop.x, cop.z, co); }
    put_(-300, () => { T.tacs.forEach((c, k) => { if (t >= c && t < c + .4) ono('tac', t, c, [T.DX - 40, T.DX - 70, T.DX - 62][k] ?? T.DX - 62, [8, 12, 56][k] ?? 56, BZ - 30, '#c8cee0', .4); });
      if (t >= T.puerta && t < T.puerta + .5) ono('pssh', t, T.puerta, T.DX - 70, 150, BZ - 30, '#d8e0f0', .5);
      finToqueNC(t, tq, rx + 2, 52, rz - 1); });
  }, fx = () => { /* la luz: los faros del siete y la puerta abierta; cuando se va, la de las farolas */
    const p = PJ(740, -40, 690), s = PS(690), k = Math.min(1, 1.5 / s); LGT(p[0], p[1], Math.min(560, 360 * s), '255,226,170', .3 * k);
    if (hayBus && door > .05) { const q = PJ(x0 + 86, -60, BZ - 30); LGT(q[0], q[1], Math.min(300, 150 * s), '255,220,160', .34 * door * k); } };
  const bus = hayBus ? { x: busX, puerta: door, luces: .28, dentro: .8, v: busV, encima: ventana } : null;
  if (typeof plazaNC === 'function') plazaNC(t, { hora: 'noche', gente: 0, buzon: { cerrado: true, lleno: .6 }, parada: true, bus, items, fx });
  else plazaRR(t, { dia: 'siete', fiesta: false, mesa: false, atril: false, sillitas: false, decretos: 0, cajones: 0, rejilla: 0, silla: null, hour: 23 - t / 3600, night: .7, lit: .45, fx, items: put_ => {
    if (bus && typeof ssBus === 'function') put_(BZ, () => { ssBus(t, busX, BZ, { dir: -1, door, v: busV, lights: .28, inside: .8, night: true }); ventana(x0, -1); }); items(put_); } });
  postFx(t, typeof tonoPlazaNC === 'function' ? tonoPlazaNC('noche') : { tone: [255, 244, 228], vig: .52 });
  /* su letrero: QUIERAS → QUIER → QUIERO (arriba, a la derecha: sobre el morro del siete, donde no tapa a nadie) */
  { const a = pulsoTP(t, S.conjuga - .05, S.conjugado - .16, .1, .3);
    if (a > 0) { if (typeof conjugaNC === 'function') conjugaNC(t, { t0: S.conjuga + .05, ts: T.conjuga, x: .62, y: .17, px: 46, a });
      else if (typeof patTxtCV === 'function') { ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); patTxtCV('VUELVE CUANDO ' + (t >= T.conjuga[2] ? 'QUIERO' : t >= T.conjuga[1] ? 'QUIER' : t >= T.conjuga[0] ? 'QUIERA' : 'QUIERAS'), W * .45, H * .17, 46 * insK(), t - S.conjuga, { a }); ctx.restore(); T0(); } } }
  /* la caja de diálogo: abajo mientras dura el rótulo de la hora y mientras está su letrero */
  if (t < S.vistoE + .3) POS.ramiro = 0; if (P.n === 'copC') POS.copia = 0;
  /* Rosa y Ramiro, solos: siempre arriba (abajo les taparía los pies y media cara) */
  if (P.n === 'dosRR' || P.n === 'fin') POS.rosa = POS.ramiro = H;
  fadeTo('#000', 1 - seg(t, A, A + .8)); fadeTo('#000', seg(t, S.END - .72, S.END - .08)); }

/* =====================================================================
   NO CONSTA · la planta 100 de la Torre, domingo, un minuto antes de medianoche (el espejo del prólogo)
   Planos: la Torre, de lejos · la sala: la megafonía hace el parte; la Copia, junto a la mesa, mirando el clavel; Blas, despierto · los dos y la
   mesa · LA COPIA y su letrero: ÚLTIMA PALABRA REGISTRADA: y un cursor que espera; «No consta.» · la megafonía: «...No consta.» · Blas ·
   la Copia: «No consta.» · Blas: «...¿Ha sido bonito?» · la Copia: un cursor, solo; «Consta.» · EL VASO: con la esquina, endereza el clavel:
   tac; en su lista, ¿ENDEREZAR? pierde la interrogación; QUERER: CONSTA · negro.
   ===================================================================== */
/* COP: la Copia, de pie junto al canto de la mesa, al lado del vaso (el vaso está en (M.x + 62, M.z − 52): a 35 cm del canto); mira el clavel.
   La silla de Dirección, donde la deja cienNC (detrás). ENDEREZA: cuánto lo endereza (no del todo: sigue mustio). BLAS: por delante de la silla del Club de (240, 600), que lo
   taparía. ALZA, VENCE y ARRIMA: lo que se estira para llegar con la esquina (cm, rad y cm) */
const EPI_NC = { COP: [510, 712], BLAS: [318, 588], MUSTIO: .55, ENDEREZA: .8, ALZA: 44.5, VENCE: .5, ARRIMA: 7, DEFS: ['¿ACORDARSE?', '¿DIBUJAR?', '¿AGACHAR?', '¿ENDEREZAR?'], LETRERO: 'ÚLTIMA PALABRA REGISTRADA:', PX: 36, X: .045, Y: .4 };
let EPI_T_NC = null;
function epiTiemposNC() { if (EPI_T_NC) return EPI_T_NC; const S = NCEPI, r2 = finR2NC, G = (k, d) => finSonNC('NCEPI', k, d), cur = r2(S.cursor + .2), pips = finListaNC(G('cursorPips', null), finSerieNC(cur, 4, .55));
  return EPI_T_NC = { ding: G('ding', r2(S.parte - 1.45)), pips, cada: pips.length > 1 ? pips[1] - pips[0] : .55, endereza: G('endereza', r2(S.endereza + .7)), consta: G('consta', r2(S.endereza + 1.4)), corte: G('corte', r2(S.END - .28)) }; }
/* (1) LA TORRE, de lejos: como en el prólogo */
function epiTorreNC(t, a, b) { const u = seg(t, a, b);
  if (typeof finTorreSV === 'function' && typeof TORRE_MN !== 'undefined') finTorreSV(t, TORRE_MN.enc(TORRE_MN.X + 150, lerp(-3170, -3120, sm(u)), lerp(.135, .13, u), 0, -10), { vig: .7, k: 1.1 });
  else { camSet({ x: 0, y: -150, z: 0, zoom: 1, tx: 0, ty: 0 }); fill('#000'); ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.fillStyle = 'rgb(14,16,34)'; ctx.fillRect(0, 0, W, H); ctx.fillStyle = 'rgb(30,34,52)'; ctx.fillRect(W * .43, H * .14, W * .14, H * .86); ctx.fillStyle = 'rgb(255,226,150)'; ctx.fillRect(W * .43, H * .14, W * .14, H * .025); ctx.restore(); T0(); postFx(t, { tone: [214, 218, 240], vig: .7 }); }
  finGrisNC(.8); }
/* el cursor que espera: late con los pips de la música (y sigue a su paso) */
function epiLateNC(t, T, t0) { const e = t - t0; return e >= 0 && ((e % T.cada) + T.cada) % T.cada < T.cada * .52; }
/* (2) LA PLANTA 100 */
function epiCienNC(t, S, T) { const Q = EPI_NC, M = CLB.MESA, [cx, cz] = Q.COP, [bx, bz] = Q.BLAS, vx = M.x + 62, vz = M.z - 52, tInt = S.cien + 2.5, tV = S.endereza - .12, k = insK();
  /* ----- las cámaras (gen y vaso: las del prólogo) ----- */
  const C = { gen: cEnc(410, 760, 1.4, -92, 60, 168, -150), tres: cEncXCB(405, 690, 3.3, -38, 150, 405, 170, -82), copM: cEncXCB(cx - 46, cz, 5.6, 0, 215, cx + 12, cz - 360, -60), blasC: cEncXCB(bx - 33, bz, 6, 0, 250, bx - 33, bz - 400, -66),
    blasC2: cEncXCB(bx - 20, bz, 7.4, 0, 255, bx - 20, bz - 400, -64), copC: cEncXCB(cx - 34, cz, 6.6, 0, 235, cx + 8, cz - 380, -62), vaso: cEncXCB(vx - 4, vz, 11.5, M.top - 13, 120, vx - 4, vz - 190, M.top - 62) };
  const P = finCorteNC(t, [[tInt, 'gen', 1.05], [S.parte + 2.75, 'tres', 1.04], [S.cursor - .1, 'copM', 1.08], [S.noconstaM - .15, 'tres', 1.03], [S.quepaso - .13, 'blasC', 1.04], [S.noconsta2 - .14, 'copM', 1.04], [S.bonito - .14, 'blasC2', 1.06], [S.piensa - .12, 'copC', 1.07], [tV, 'vaso', 1.05]]);
  camSet(finCamNC(t, P, C)); fill('#000');
  /* la Copia se estira (se alza sobre una esquina y se vence hacia la mesa), da con la de arriba en el clavel, tac, y vuelve; el clavel se endereza (casi) */
  const tT = T.endereza, sube = sm(seg(t, tT - .42, tT - .02)) * (1 - sm(seg(t, tT + .3, tT + .9))), tau = t - tT, end = tau < 0 ? 0 : Q.ENDEREZA * (1 - Math.exp(-9 * tau) * Math.cos(15 * tau)), enVaso = P.n === 'vaso';
  const items = put_ => {
    finCopiaNC(put_, t, cx, cz, { flip: true, brillo: false, ...(sube > 0 ? { y: Q.ALZA * sube, rot: -Q.VENCE * sube, dx: -Q.ARRIMA * sube, shadow: false } : {}), ...(enVaso ? { zs: M.z - M.r - 1.1 } : {}) });
    blasNC(put_, t, { wide: win(t, S.noconstaM - .2, S.quepaso - .1), happy: t >= S.consta + .5, sad: win(t, S.noconsta2 + .5, S.bonito - .1), blink: blinkAt(t, 5) }, bx, bz, { flip: true });
    put_(-300, () => { if (t >= tT && t < tT + .4) ono('tac', t, tT, vx + 16, -M.top + 50, vz - 4, '#aab2c8', .4); });
  }, fx = () => { if (enVaso) return; const c = PJ(cx - 4, -30, cz), sc = PS(cz); LGT(c[0], c[1], Math.min(300, 62 * sc), '210,220,255', .28 * Math.min(1, 2.4 / sc)); const b = PJ(bx, -28, bz), sb = PS(bz); LGT(b[0], b[1], Math.min(280, 74 * sb), '255,236,200', .4 * Math.min(1, 2.4 / sb)); };
  if (typeof cienNC === 'function') cienNC(t, { mustio: Q.MUSTIO, endereza: end, petalos: 1, gris: .94, fino: enVaso, items, fx });
  else { drawClubCB(t, { lamp: 1, barra: .5, silla: 0, sinCuarta: true, items: put_ => { put_(CLB.ZB - 1, () => { if (typeof finVentanalSV === 'function') finVentanalSV(t); }); put_(M.z - M.r - 1.2, () => { if (typeof vasoClavelCV === 'function') vasoClavelCV(vx, -M.top, vz, {}); }); items(put_); }, fx }); finGrisNC(.94); if (typeof vasoClavelCV === 'function') vasoClavelCV(vx, -M.top, vz, {}); }
  postFx(t, { tone: [222, 220, 234], vig: .66 });
  /* ----- lo que ve la Copia ----- */
  /* ÚLTIMA PALABRA REGISTRADA: y un cursor que espera. No escribe nada */
  { const a = P.i === 2 ? pulsoTP(t, S.cursor - .08, S.noconstaE + .22, .12, .3) : 0, px = Q.PX * k, t0 = S.cursor - .06, cps = 44;
    if (a > 0) { if (typeof letreroNC === 'function') letreroNC(t, { lineas: [[t0, Q.LETRERO]], x: Q.X, y: Q.Y, px: Q.PX, cps, cursor: false, a });
      else if (typeof patTxtCV === 'function') { ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); patTxtCV(Q.LETRERO, W * Q.X, H * Q.Y, px, t - t0, { a, cps }); ctx.restore(); T0(); }
      if (t >= t0 + Q.LETRERO.length / cps && epiLateNC(t, T, T.pips[0])) { ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.font = `700 ${px}px "Space Mono", monospace`; const wt = ctx.measureText(Q.LETRERO).width; ctx.restore(); finCursorNC(W * Q.X + wt + px * .34, H * Q.Y, px, a); } } }
  /* «...¿Ha sido bonito?»: un cursor, solo, a su lado */
  if (P.n === 'copC') { const a = pulsoTP(t, S.piensa + .2, S.consta - .04, .1, .08); if (a > 0 && epiLateNC(t, T, S.piensa + .2)) finCursorNC(W * .44, H * .55, Q.PX * k, a); }
  /* su lista: QUERER: … ¿ENDEREZAR? → ENDEREZAR · QUERER: CONSTA */
  if (enVaso) { const tc = T.consta - 1.3;
    if (typeof quererNC === 'function') quererNC(t, { t0: -99, defs: Q.DEFS.map(d => [-99, d]), consta: tc, a: clamp((t - tV) / .2) });
    else if (typeof patTxtCV === 'function' && t >= T.consta) { ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); patTxtCV('QUERER: CONSTA', W * Q.X, H * .3, 42 * k, t - T.consta, { cps: 18, cursor: true }); ctx.restore(); T0(); } }
  /* la megafonía no tiene cara: su caja, arriba (el rótulo de la hora es corto y no llega a pisarla); la de la Copia, abajo: arriba taparía el clavel, que es lo que mira */
  POS.megafonia = H; if (P.n === 'copM' || P.n === 'copC') POS.copia = 0; }
function sceneEpilogoNC(t) { T_TP = t; SOL.on = 0; const S = NCEPI, T = epiTiemposNC(), tInt = S.cien + 2.5;
  /* el hilo musical se corta en seco: negro */
  if (t >= T.corte) { camSet({ x: 0, y: -150, z: 0, zoom: 1, tx: 0, ty: 0 }); fill('#000'); for (const q of ['blas', 'copia', 'megafonia']) POS[q] = H; return; }
  if (t < tInt) { epiTorreNC(t, S.A, tInt); POS.megafonia = 0; fadeTo('#000', 1 - seg(t, S.A + .1, S.A + 1.1)); fadeTo('#000', seg(t, tInt - .22, tInt - .02)); return; }
  epiCienNC(t, S, T); fadeTo('#000', 1 - seg(t, tInt, tInt + .6)); }

/* =====================================================================
   EL CARTEL · «RAMIRO LAGOS VOLVERÁ» (el espejo de los títulos)
   La hoja, en el carro. Una tecla por letra: RAMIRO LAGOS VOLVERÁ · ¡ding! · (retorno) · y debajo, pequeño: (de tú) · la huella.
   ===================================================================== */
const CRT_NC = { TXT: 'RAMIRO LAGOS VOLVERÁ', TXT2: '(de tú)', PIE: 'NUNCA DIGAS CUAC JAMÁS · ALMAGRE STUDIOS' };
let CRT_T_NC = null;
function crtTiemposNC() { if (CRT_T_NC) return CRT_T_NC; const S = NCFIN, r2 = finR2NC, G = (k, d) => finSonNC('NCFIN', k, d), ult = L => L[L.length - 1], txt = G('texto', CRT_NC.TXT), txt2 = G('texto2', CRT_NC.TXT2), tema = G('tema', r2(S.A + .5));
  const t1 = finTeclasNC(txt, G('teclas', null), tema, .15), ding = G('ding', r2(ult(t1) + .45)), t2 = finTeclasNC(txt2, G('teclas2', null), r2(ding + .9), .15);
  return CRT_T_NC = { txt, txt2, t1, t2, ding, retorno: G('retorno', r2(ding + .15)), golpe: G('golpe', r2(ult(t2) + .9)) }; }
/* la firma: una huella de pato, de tampón (la de los títulos): el talón en (x, y) px; s = px por cm */
function crtHuellaNC(x, y, s, rot, a) { if (a <= .01) return; ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.translate(x, y); ctx.rotate(rot); ctx.fillStyle = 'rgb(214,92,38)'; ctx.strokeStyle = 'rgb(214,92,38)'; ctx.lineCap = 'round'; ctx.lineJoin = 'round';
  ctx.globalAlpha = a * .62; ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(-6.4 * s, -9.6 * s); ctx.quadraticCurveTo(-3.6 * s, -9.4 * s, 0, -12.6 * s); ctx.quadraticCurveTo(3.6 * s, -9.4 * s, 6.4 * s, -9.6 * s); ctx.closePath(); ctx.fill();
  ctx.globalAlpha = a * .9; ctx.lineWidth = 1.7 * s; ctx.beginPath(); for (const [dx, dy] of [[-6.4, -9.6], [0, -12.6], [6.4, -9.6]]) { ctx.moveTo(0, 0); ctx.lineTo(dx * s, dy * s); } ctx.stroke(); ctx.beginPath(); ctx.arc(0, .6 * s, 1.5 * s, 0, TAU); ctx.fill();
  ctx.globalAlpha = a * .55; ctx.fillStyle = 'rgb(247,244,235)'; for (let i = 0; i < 16; i++) ctx.fillRect((hsh(i, 12.1) - .5) * 14 * s, -hsh(i, 14.3) * 13 * s, (.5 + hsh(i, 16.7) * 1.6) * s, .35 * s); ctx.restore(); T0(); }
function sceneCartelNC(t) { T_TP = t; SOL.on = 0; const S = NCFIN, T = crtTiemposNC(), k = insK(); camSet({ x: 0, y: -150, z: 0, zoom: 1, tx: 0, ty: 0 }); fill('#000');
  /* la hoja, en el carro; el cartel, tecla a tecla; con el ¡ding!, un salto de línea; y debajo, pequeño, a máquina */
  const R = finHojaNC(t, { titulo: true, a: 1, y: -.04 * sm(seg(t, T.retorno, T.retorno + .26)), lineas: [{ txt: T.txt, ts: T.t1 }, { txt: T.txt2, ts: T.t2, px: 40, gap: 2.3 }], pie: CRT_NC.PIE, pieA: clamp((t - T.golpe - .15) / .7) });
  const L1 = R && R.lineas && R.lineas[0] ? R.lineas[0] : { x: W * .2, y: H * .5, px: 100 * k }, L2 = R && R.lineas && R.lineas[1] ? R.lineas[1] : { x: W * .45, y: H * .62, px: 54 * k }, xd = R ? R.x + R.w : W * .86;
  finDingNC(t, T.ding, xd - 150 * k, L1.y + L1.px * .9, 46);
  /* y, con el último golpe de la música, la firma */
  { const e = t - T.golpe; if (e >= 0) { const u = clamp(e / .09), sc = 1 + 1.4 * (1 - u) * (1 - u); crtHuellaNC(xd - 210 * k, L2.y + 96 * k, 7.4 * k * sc, .3, u); } }
  fadeTo('#000', 1 - seg(t, S.A, S.A + .4)); }
