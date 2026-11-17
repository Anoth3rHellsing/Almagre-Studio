/* =====================================================================
   SIN TIEMPO PARA MARCHITARSE · EL BECARIO Y LA COPIA EN LO QUE TIENEN DE NUEVO, Y DOS LETREROS (agente A)
   EN EL MUNDO (dentro de los `items` de un decorado; y es la altura en cm, hacia arriba):
   · blasMT: Blas (el sprite `blas`, 56 cm) con su nombre y SU FLOR PLASTIFICADA EN LA DIADEMA (la misma florecita, dentro de una funda con su
     canto blanco y su brillo: plFundaTN). El calor le levanta una esquina a la funda (florEsquina) y él la aprieta (aprieta). Lleva cosas
     (lleva: café con vapor, el vaso del clavel, el clavel solo, la fuente, el avión, una torrija, una caja) y las alza por encima de la cabeza (alza); escribe,
     muerde y mastica, huele, duerme (de pie y sentado), anda, salta, se sube a algo (y). Blas no tiene brazos en su sprite: aquí le salen dos
     tiras de cartón del canto de la caja, en la misma cuadrícula.
   · copiaMT: la Copia (copiaCV con todas sus opciones) y además: endereza (se alza y alarga la esquina de arriba hasta un punto: tac), corta
     (de canto, la esquina como una cuchilla, en bies: ¡tac!), CANAL (inclinada 25° bajo el chorro: el agua le entra por la esquina alta, le
     corre por el plástico en una lámina que brilla y sale por la esquina baja: un canalón), mojada (gotas y regueros quietos), atras (un tac
     atrás). copiaCanalMT da las esquinas del canalón SIN dibujar (para decirle al chorro de la ventana dónde tiene que caer).
   EN PANTALLA (después de postFx; x, y de pantalla 0…1; los tamaños con insK()):
   · aguaMT: AGUA: 9 % y su barrita · quererMT: la lista QUERER: de «Nunca digas cuac jamás», con líneas que dudan, se tachan o se afirman.
   EL COLOR (Rejilla va en gris y solo tiene color lo que cambia): las dos funciones del mundo aceptan `capa`:
     sin darla → lo pintan todo · 'gris' → todo menos lo que va en color · 'color' → SOLO lo que va en color (el agua de la Copia; el vaso del
     clavel, la fuente o la torrija que lleva Blas). La receta: la misma llamada dos veces, en `items` (tal cual) y en `color` (con capa: 'color').
   Lo que dibujan otros módulos (vasoMT, fuenteMT, torrijaMT, cafeVasoMT, avionMT de H; chorroMT de B) se llama con guarda y tiene su reserva.
   Todo es función de t. Lo que se pinta una vez vive en BEC_MT.
   ===================================================================== */
const BEC_MT = { CM: 1.65, NC: 34, NF: 38, PIE: 16.5, PIV: .45, flor: null,
  /* la flor de la diadema (la del sprite), con dos filas de tallo */
  FLOR: ['.YY.YY.', 'YYYYYYY', '.YOOYy.', 'YYOOYyy', 'YYyyyyy', '.yG.yy.', '..G....', '..Gg...'],
  PF: { Y: [253, 216, 64], y: [228, 172, 40], O: [238, 138, 36], G: [98, 164, 86], g: [64, 128, 70] },
  /* la funda de la flor, en celdas del sprite: ancho, alto, dónde se mete en la diadema (columna, fila) y lo que se vence hacia fuera */
  FW: 10.6, FH: 12.6, FX: 25.2, FY: 5.7, FROT: .09,
  /* el agua: el cuerpo (azul claro), la luz y la sombra */
  AGUA: '120,192,248', AGUAC: '228,245,255', AGUAS: '52,120,204',
  /* lo que se inclina la Copia para hacer de canalón (25°) */
  CANAL: .44, COLOR: { vaso: 1, fuente: 1, torrija: 1, clavel: 1 } };

/* =========================== AYUDAS =========================== */
/* la flor de Blas, en celdas, con su contorno: una vez */
function becFlorMT() { if (BEC_MT.flor) return BEC_MT.flor; const F = BEC_MT.FLOR, w = 7, h = F.length, c = mk(w + 2, h + 2), g = c.getContext('2d'), pal = BEC_MT.PF, lleno = (i, j) => j >= 0 && j < h && i >= 0 && i < w && F[j][i] !== '.';
  for (let j = -1; j <= h; j++) for (let i = -1; i <= w; i++) { if (lleno(i, j)) g.fillStyle = cssc(pal[F[j][i]]); else if (lleno(i - 1, j) || lleno(i + 1, j) || lleno(i, j - 1) || lleno(i, j + 1)) g.fillStyle = cssc(PXK); else continue; g.fillRect(i + 1, j + 1, 1, 1); }
  return BEC_MT.flor = c; }
/* algo pequeño dibujado en cm, con el origen donde apoya (x, altura y, z) y la y del lienzo hacia abajo */
function becEnMT(x, y, z, k, a, fn) { if (z - CAM.z < 15 || a <= .01) return; const p = toPx(PJ(x, -(y || 0), z)), u = PS(z) * U * k; ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.translate(p[0], p[1]); ctx.scale(u, u); ctx.globalAlpha = a; ctx.lineCap = 'round'; ctx.lineJoin = 'round'; fn(ctx, u); ctx.restore(); T0(); }
/* EL VAPOR de un vaso de café: cinco hilos que suben culebreando desde p = [x, y, z] (la boca del vaso). v = 0…1.
   o.hacia = [x, y, z]: el vapor se va hacia ese punto (la esquina de la funda de la flor), o.alto (cm que sube: 34), o.k */
function becVaporMT(t, p, v, o = {}) { const [x, y, z] = p; if (z - CAM.z < 15 || v <= .02) return; const u = PS(z) * U * (o.k ?? 1), P0 = toPx(PJ(x, -y, z)), Hc = o.hacia, alto = Hc ? Math.max(12, (Hc[1] - y) * 1.3) : o.alto ?? 34;
  ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.lineCap = 'round'; ctx.lineJoin = 'round';
  for (let i = 0; i < 5; i++) { const ph = ((t * .4 + i * .2 + hsh(i, 4.4) * .11) % 1 + 1) % 1, al = v * Math.sin(ph * PI) * .6; if (al < .02) continue; ctx.beginPath();
    for (let j = 0; j <= 7; j++) { const q = Math.max(0, ph - .3 + .3 * j / 7), der = Hc ? (Hc[0] - x) * sm(clamp(q / .77)) : 0, xx = Math.sin(q * 6.5 + i * 2.1 + t * .9) * (.6 + 3.2 * q) + (i - 2) * .8 * (1 - q * .6) + der, X = P0[0] + xx * u, Y = P0[1] - q * alto * u; if (j) ctx.lineTo(X, Y); else ctx.moveTo(X, Y); }
    ctx.strokeStyle = `rgba(52,56,72,${al * .22})`; ctx.lineWidth = Math.max(1.5, (1.5 + 2 * ph) * u); ctx.stroke(); ctx.strokeStyle = `rgba(244,247,252,${al})`; ctx.lineWidth = Math.max(1, (1 + 1.6 * ph) * u); ctx.stroke(); }
  ctx.restore(); T0(); }
/* las zetas del que duerme: tres, que suben desde p = [x, y, z] hacia `lado` y crecen */
function becZzzMT(t, p, a, lado = 1, k = 1) { const [x, y, z] = p; if (z - CAM.z < 15 || a <= .02) return; const u = PS(z) * U * k, P0 = toPx(PJ(x, -y, z)), Z = ['XXXX', '..X.', '.X..', 'XXXX']; ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0);
  for (let i = 0; i < 3; i++) { const ph = ((t * .36 + i / 3) % 1 + 1) % 1, c = Math.max(1, Math.round((.75 + ph * .85) * u)), X = Math.round(P0[0] + lado * (3 + ph * 15) * u + Math.sin(ph * 5 + i) * 1.4 * u), Y = Math.round(P0[1] - (2 + ph * 21) * u), al = a * Math.sin(ph * PI);
    for (let p2 = 0; p2 < 2; p2++) { ctx.fillStyle = p2 ? `rgba(243,236,220,${al})` : `rgba(30,24,28,${al * .8})`; for (let j = 0; j < 4; j++) for (let q = 0; q < 4; q++) if (Z[j][q] === 'X') { if (p2) ctx.fillRect(X + q * c, Y + j * c, c, c); else ctx.fillRect(X + q * c - 1, Y + j * c - 1, c + 2, c + 2); } } }
  ctx.restore(); T0(); }
/* el aire que entra por la nariz: tres rayitas curvas que van hacia n = [x, y, z] desde delante. a = 0…1 */
function becSnifMT(t, n, a, lado, k = 1) { const [x, y, z] = n; if (z - CAM.z < 15 || a <= .02) return; const u = PS(z) * U * k; ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.lineCap = 'round';
  for (let i = 0; i < 3; i++) { const ph = ((t * 1.5 + i / 3) % 1 + 1) % 1, d = (11 - 9 * ph), p = toPx(PJ(x + lado * d, -(y - 3 + i * 3.2 - (1 - ph) * 2), z)), r = (1.6 + .5 * i) * u; ctx.strokeStyle = `rgba(240,243,250,${a * Math.sin(ph * PI) * .9})`; ctx.lineWidth = Math.max(1, .5 * u);
    ctx.beginPath(); if (lado > 0) ctx.arc(p[0], p[1], r, -1.1, 1.1); else ctx.arc(p[0], p[1], r, PI - 1.1, PI + 1.1); ctx.stroke(); }
  ctx.restore(); T0(); }
/* LO QUE LLEVA BLAS EN LA MANO, apoyado en (x, altura y, z): lo pinta H (con guarda) o, si su módulo no está, una reserva sencilla.
   que: 'cafe' | 'vaso' | 'clavel' | 'fuente' | 'avion' | 'torrija' | 'cajas'. O = las opciones de la función de H (llevaO). Devuelve lo que devuelva ella */
function becCosaMT(t, que, x, y, z, O = {}, k = 1, a = 1) { if (z - CAM.z < 15 || a <= .01) return null; const oo = { t, ...O, k: (O.k ?? 1) * k, a: (O.a ?? 1) * a };
  if (que === 'cafe') { if (typeof cafeVasoMT === 'function') return cafeVasoMT(x, y, z, { lleno: 1, ...oo, vapor: 0 });
    becEnMT(x, y, z, oo.k, oo.a, g => { const cuerpo = () => { g.beginPath(); g.moveTo(-3.7, -9.4); g.lineTo(3.7, -9.4); g.lineTo(2.7, 0); g.lineTo(-2.7, 0); g.closePath(); };
      cuerpo(); g.fillStyle = 'rgb(246,244,238)'; g.fill(); g.save(); cuerpo(); g.clip(); g.fillStyle = 'rgb(172,118,72)'; g.fillRect(-4, -6.6, 8, 4); g.fillStyle = 'rgba(40,30,40,.2)'; g.fillRect(1.2, -10, 3, 10); g.restore();
      cuerpo(); g.strokeStyle = 'rgba(40,32,40,.85)'; g.lineWidth = .45; g.stroke(); g.fillStyle = 'rgb(232,230,226)'; g.strokeStyle = 'rgba(40,32,40,.85)'; g.beginPath(); g.roundRect(-4.2, -10.6, 8.4, 1.6, .6); g.fill(); g.stroke(); }); return null; }
  if (que === 'vaso') { if (typeof vasoMT === 'function') return vasoMT(x, y, z, oo); if (typeof valVasoNC === 'function') return valVasoNC(x, y, z, { mustio: .55, ...oo }); if (typeof vasoClavelCV === 'function') vasoClavelCV(x, y, z, oo); return null; }
  /* el clavel solo, cogido por el tallo a O.agarra cm del cabo (12): el cabo cuelga por debajo de la mano */
  if (que === 'clavel') { const rot = O.rot ?? 0, ag = (O.agarra ?? 12) * oo.k, cx = x - Math.sin(rot) * ag, cy = y - Math.cos(rot) * ag; if (typeof clavelMT === 'function') return clavelMT(cx, cy, z, oo);
    if (typeof clavelMustioNC === 'function') clavelMustioNC(cx + Math.sin(rot) * 20, cy + Math.cos(rot) * 20, z, { ...oo, mustio: oo.mustio ?? .2 }); return null; }
  if (que === 'fuente') { if (typeof fuenteMT === 'function') return fuenteMT(x, y, z, oo); if (typeof torrijasCV === 'function') torrijasCV(x, y + 2, z, { n: 6, ...oo }); return null; }
  if (que === 'avion') { const ka = (O.k ?? .7) * k; if (typeof avionMT === 'function') return avionMT(x, y + 10.5 * ka, z, { rot: -.05, ...oo, k: ka }); if (typeof avionPlastTN === 'function') avionPlastTN(x, y + 6.5, z, .58 * oo.k, { rot: O.rot ?? -.06, a: oo.a, brillo: O.brillo }); return null; }
  if (que === 'torrija') { if (typeof torrijaMT === 'function') return torrijaMT(x, y, z, oo);
    becEnMT(x, y, z, oo.k, oo.a, g => { const m = clamp(O.mordida ?? 0, 0, 2), w = 9.4 - 2.6 * m; g.fillStyle = 'rgb(168,98,38)'; g.beginPath(); g.roundRect(-4.7, -3.6, w, 3.6, 1); g.fill(); g.fillStyle = 'rgb(232,166,62)'; g.beginPath(); g.roundRect(-4.3, -3.3, w - .8, 2.5, .8); g.fill();
      g.fillStyle = 'rgb(250,214,128)'; g.fillRect(-3.8, -3.1, w - 2, .8); g.fillStyle = 'rgba(255,255,255,.9)'; for (let i = 0; i < 5; i++) if (-3.4 + i * 1.5 < w - 5.4) g.fillRect(-3.4 + i * 1.5, -2 + (i % 2) * .7, .5, .5);
      if (m > 0) { g.fillStyle = 'rgb(246,226,170)'; g.beginPath(); for (let i = 0; i < 3; i++) g.arc(-4.7 + w, -3 + i * 1.2, .75, 0, TAU); g.fill(); } }); return null; }
  if (que === 'cajas') { becEnMT(x, y, z, oo.k, oo.a, g => { const n = clamp(O.n ?? 1, 1, 2) | 0; for (let i = 0; i < n; i++) { const y1 = -i * 26, w = 44 - i * 2; g.fillStyle = 'rgb(224,220,208)'; g.strokeStyle = 'rgba(40,36,44,.9)'; g.lineWidth = .55; g.beginPath(); g.rect(-w / 2 + i, y1 - 26, w, 26); g.fill(); g.stroke();
        g.fillStyle = 'rgb(240,236,226)'; g.beginPath(); g.rect(-w / 2 + i, y1 - 26, w, 4.4); g.fill(); g.stroke(); g.fillStyle = 'rgba(40,36,60,.12)'; g.fillRect(w / 2 + i - 6, y1 - 21.6, 6, 21.6);
        g.fillStyle = 'rgb(60,96,150)'; g.fillRect(-13 + i, y1 - 17, 26, 8.4); g.fillStyle = 'rgb(240,240,236)'; g.font = '700 5.2px "Space Mono", monospace'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('A4 · 500', i, y1 - 12.6); } }); return null; }
  return null; }

/* =========================== BLAS =========================== */
/* BLAS en (x, z): SIEMPRE POR AQUÍ en este episodio. El sprite `blas` con su nombre en la pegatina y, EN LA DIADEMA, SU FLOR PLASTIFICADA.
   Sin `flip` mira a la izquierda (como en las películas anteriores); con `flip`, a la derecha. «Delante» es hacia donde mira.
   f: las caras del sprite (talk, blink, wide, happy, sad, blush); habla solo (hablaTP('blas')) y parpadea solo.
   o.y (subido a algo: la altura de lo que pisa; su sombra se queda ahí), o.flip, o.zs, o.a, o.k, o.rot, o.shadow
   o.anda (0…1: mueve las patas y bota; la x la mueve la escena; o.paso: segundos por paso, .3) · o.salta (0…1: un salto; o.saltaAlto: 14 cm)
   LA FLOR: o.florEsquina (0…1: la esquina de arriba de la funda, levantada por el calor), o.aprieta (0…1: sube la mano de ese lado y se la
     aprieta: la esquina baja sola con el gesto), o.tocaFlor (0…1: se la toca: la funda se menea), o.florBrillo (0…1: dónde va la banda de
     brillo; false: sin banda; sin darlo pasa sola cada 4,4 s), o.flor: false (sin flor)
   LO QUE LLEVA: o.lleva = 'cafe' | 'vaso' | 'clavel' | 'fuente' | 'avion' | 'torrija' | 'cajas' | null; o.llevaO = las opciones de la función
     que lo pinta (vasoMT: nivel, mustio, tallo, petalos…; fuenteMT: n, pano, notas; torrijaMT: mordida; el clavel solo —clavelMT—, DERECHO,
     cogido por el tallo a `agarra` cm del cabo (12), que le cuelga por debajo de la mano para que se lo corten: rot, agarra, tallo, mustio…). Con una mano lo lleva A UN LADO, fuera de
     la caja (o.lado: 1 = delante, donde mira, por defecto; −1 = detrás, bajo la flor; los valores intermedios lo pasan por delante del
     pecho: así se cambia el café de mano); la fuente y las cajas, con las dos, delante.
     o.alza (0…1: lo sube por encima de la cabeza a brazo estirado: apoya a 70 cm, 14 por encima de la diadema), o.alzaDx (cm hacia delante
     —o hacia atrás, negativos— de donde lo deja arriba: 0)
     o.vapor (0…1: el café humea), o.vaporA ('flor': el vapor se va a la esquina de la funda; o [x, y, z])
   o.escribe (0…1: se pone lo que lleva —el avión— delante del pecho y escribe con un boli en la otra mano)
   o.muerde (0…1: se lleva a la boca lo que tiene en la mano —la torrija—: el mordisco, en .5) · o.come (0…1: mastica: carrillos)
   o.huele (0…1: se vence hacia delante y adelanta la nariz: snif; en lo más alto cierra los ojos)
   o.duerme (0…1: ojos cerrados y cabeceo; o.zzz: false quita las zetas) · o.sentado (0…1: en el suelo, contra algo: las suelas hacia cámara)
   o.capa: sin darla, todo · 'color': solo lo que lleva, si va en color (vaso, fuente, torrija) · 'gris': todo menos eso
   Devuelve { x, y (dónde pisa, ya con el bote), mano: [x, y, z] (donde apoya lo que lleva: ahí se pinta), flor: [x, y, z] (el centro de la
     funda), florEsquina: [x, y, z], nariz: [x, y, z], boca, cabeza (la coronilla), cabo ([x, y, z] del cabo del clavel que lleva, o null),
     cosa (lo que devuelve lo que lleva: se rellena al pintar) }.
   Registra posMark('blas'). */
function blasMT(put_, t, f, x, z, o = {}) { const B = BEC_MT, k = o.k ?? 1, CM = B.CM * k, flip = !!o.flip, sx = flip ? -1 : 1, mira = flip ? 1 : -1, A = o.a ?? 1, capa = o.capa, P = ELENCO.blas.pal;
  const due = clamp(o.duerme ?? 0), sen = sm(clamp(o.sentado ?? 0)), hue = sm(clamp(o.huele ?? 0)), com = clamp(o.come ?? 0), esc = sm(clamp(o.escribe ?? 0)), anda = clamp(o.anda ?? 0), toca = sm(clamp(o.tocaFlor ?? 0)), apr = sm(clamp(o.aprieta ?? 0));
  const mue = o.muerde == null ? 0 : Math.sin(clamp(o.muerde) * PI), sal = clamp(o.salta ?? 0), que = o.lleva || null, O = o.lleva === 'clavel' ? { rot: -mira * .1, mustio: .12, lado: -mira, agarra: 12, ...(o.llevaO || {}) } : o.llevaO || {}, dos = que === 'fuente' || que === 'cajas', conFlor = o.flor !== false;
  /* ----- el cuerpo: dónde pisa y cuánto se vence. El cabeceo del que duerme: se va venciendo y da un respingo ----- */
  const per = o.paso ?? .3, bote = anda > 0 ? Math.abs(Math.sin(t * PI / per)) * 1.3 * anda : 0, aire = sal > 0 ? Math.sin(sal * PI) * (o.saltaAlto ?? 14) : 0, y0 = o.y ?? 0, n5 = Math.round(5 * sen);
  const phc = ((t * .27 + .13) % 1 + 1) % 1, cab = phc < .8 ? sm(phc / .8) : 1 - sm((phc - .8) / .2);
  const rot = (o.rot ?? 0) + mira * (.19 * hue + due * (1 - sen) * (.012 + .065 * cab) + due * sen * .05 * cab - .07 * sen + .04 * esc);
  const X = x + mira * 3 * hue, Y = y0 + bote + aire, hpv = B.NF * B.PIV, rp = B.NF * (1 - B.PIV), cr = Math.cos(rot), sr = Math.sin(rot);
  /* el sprite gira sobre el 45 % de su alto: aquí se le mueve el pie para que gire sobre los pies */
  const xs = X + sr * hpv * CM, ys = Y - n5 * CM - (1 - cr) * hpv * CM;
  /* de (columna, fila) del cuadro del sprite a [x, altura] del mundo */
  const mundo = (c, r) => { const vx = (c - B.PIE) * sx, vy = r - rp; return [xs + (vx * cr - vy * sr) * CM, ys + (hpv - (vx * sr + vy * cr)) * CM]; };
  /* ----- la funda de la flor: se menea si la toca; la esquina baja si la aprieta ----- */
  const rotF = B.FROT + .06 * Math.sin(t * 12) * toca * (1 - apr), esqF = clamp(o.florEsquina ?? 0) * (1 - .94 * apr), cF = Math.cos(rotF), sF = Math.sin(rotF);
  const enFunda = (lx, ly) => [B.FX + lx * cF - ly * sF, B.FY + lx * sF + ly * cF], fC = enFunda(0, -B.FH * .52), fE = enFunda(B.FW / 2 - .6, -B.FH + .8), wF = mundo(fC[0], fC[1]), wE = mundo(fE[0], fE[1]);
  /* ----- lo que lleva: dónde apoya (columna, fila) y los brazos ----- */
  const alza = sm(clamp(o.alza ?? 0)) * (1 - .1 * due * cab), lado = clamp(o.lado ?? 1, -1, 1), adx = (o.alzaDx ?? 0) / B.CM, brazos = []; let hc = B.PIE - 15, hr = 25;
  if (que && dos) { const hw = que === 'fuente' ? 11.4 : 12.5; hc = lerp(B.PIE - 3, B.PIE - adx, alza); hr = lerp(31, -6.8, alza); const rs = lerp(27, 13, alza);
    brazos.push([lerp(3, 2.6, alza), rs, lerp(hc - hw, Math.min(hc - hw, 3), alza), hr + 1.3], [lerp(30, 30.6, alza), rs, lerp(hc + hw, Math.max(hc + hw, 30.2), alza), hr + 1.3]); }
  else if (que) { const c0 = lerp(B.PIE - lado * 15, B.PIE - 4, esc), r0 = lerp(25 - (1 - Math.abs(lado)) * .5, 27.5, esc); hc = lerp(c0, B.PIE - lado * 15.5 - adx, alza); hr = lerp(r0, -4.4, alza);
    hc = lerp(hc, B.PIE - 4.2, mue); hr = lerp(hr, 20.6, mue); const del = lado >= 0 || apr > .02 || toca > .02 || esc > .02, rs = lerp(22.5, 14, Math.max(alza, mue * .5));
    brazos.push([del ? 3 : 30, rs, hc + (del ? .6 : -.6) * (1 - alza), hr + 1.3]); }
  /* la otra mano: escribe con un boli, o se toca la flor, o se aprieta la esquina de la funda */
  let boli = null, manoFlor = null;
  if (esc > .02) { const e = esc, bx = hc + 3.2 + Math.sin(t * 17) * 1.1 + ((t * .9) % 1) * 3.4, by = hr - 3.6 + Math.sin(t * 23) * .5 + (Math.floor(t * .9) % 3) * .8; boli = [lerp(31, bx, e), lerp(24, by, e)]; brazos.push([30, lerp(22.5, 21, e), boli[0] + 1.6, boli[1] - 2.2]); }
  else if (conFlor && (apr > .02 || toca > .02)) { const e = Math.max(apr, toca), tg = apr >= toca ? [fE[0] + .9, fE[1] + .6] : enFunda(B.FW / 2 + .4, -B.FH * .36); manoFlor = [lerp(31.5, tg[0], e), lerp(24, tg[1], e)]; brazos.push([30.4, lerp(22.5, 13, e), manoFlor[0] + .7, manoFlor[1] + 1.2]); }
  const hW = mundo(hc, hr), mano = [hW[0], hW[1], z - 2], nz = mundo(4.2, 17.5), bc = mundo(B.PIE - 1.5, 18.5), cz = mundo(B.PIE, 4);
  const R = { x: X, y: Y, mano, flor: [wF[0], wF[1], z - 1], florEsquina: [wE[0], wE[1], z - 1], nariz: [nz[0], nz[1], z - 1], boca: [bc[0], bc[1], z - 1], cabeza: [cz[0], cz[1], z], cosa: null,
    cabo: que === 'clavel' ? [hW[0] - Math.sin(O.rot) * O.agarra * k, hW[1] - Math.cos(O.rot) * O.agarra * k, z - 2] : null };
  if (z - CAM.z < 15 || A <= .01) return R;
  /* ----- la cara ----- */
  const habla = hablaTP(o.who ?? 'blas', t), F = { nombre: true, sinFlor: true, blink: blinkAt(t, x * .013 + z * .007), talk: habla, ...(anda > .5 ? andarTP(t, per) : {}), ...(sal > .06 && sal < .94 ? { legL: 1, legR: 1 } : {}), ...(f || {}) };
  if (due > .5) { F.blink = true; F.wide = false; F.happy = false; } if (hue > .82 || mue > .8) F.blink = true;
  const enColor = !!(que && B.COLOR[que]), pintaCosa = que && (capa === 'color' ? enColor : capa === 'gris' ? !enColor : true);
  put_(o.zs ?? z - .3, () => { const cb = Math.max(1, Math.round(3.3 * k * PS(z) * U)), cel = cb / 2, [fx, fy] = pxFoot(xs, ys, z);
    if (capa !== 'color') {
      /* la sombra, en lo que pisa */
      if (o.shadow !== false) { const cs = pxCell('becario', z, k), [px, py] = pxFoot(X, y0, z), lift = clamp(1 - aire / 60), w = Math.round(14 * (.5 + .5 * lift)) * cs; ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.fillStyle = `rgba(46,30,40,${.32 * lift * A})`; ctx.fillRect(Math.round(px - w / 2), Math.round(py - cs * .5), w, cs * 2); ctx.restore(); T0(); }
      pxDraw('blas', F, xs, ys, z, { flip, a: A, rot: rot || undefined, k, crop: n5 ? B.NF - n5 : undefined });
      /* lo que se le pinta encima, EN SU CUADRÍCULA (el mismo marco que pxBlit: con su giro y su espejo) */
      ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); if (rot) { const px = Math.round(fx), py = Math.round(fy - B.NF * cel * B.PIV); ctx.translate(px, py); ctx.rotate(rot); ctx.translate(-px, -py); }
      ctx.translate(Math.round(fx - B.PIE * cel * sx), Math.round(fy - B.NF * cel)); ctx.scale(sx, 1); ctx.globalAlpha = A; ctx.imageSmoothingEnabled = false;
      const cK = cssc(PXK), Rr = (c, r, w, h, col) => { const x0 = Math.round(c * cel), y0_ = Math.round(r * cel); ctx.fillStyle = col; ctx.fillRect(x0, y0_, Math.max(1, Math.round((c + w) * cel) - x0), Math.max(1, Math.round((r + h) * cel) - y0_)); };
      /* sentado: las suelas de los zapatos, hacia cámara */
      if (n5 >= 4) for (const c of [10, 19]) { Rr(c, 28, 5, 5, cK); Rr(c + 1, 29, 3, 3, cssc(P.j)); Rr(c + 1, 31, 3, 1, cssc(P.H)); Rr(c + 2, 29, 1, 1, cssc(P.H)); }
      /* mastica: la boca cerrada se le va de un lado a otro y se le hinchan los carrillos (la cinta de embalar le pasa por la boca) */
      if (com > .02 && !habla && !(F.talk)) { const ph = Math.floor(t / .16) % 4, off = ph === 1 ? -1 : ph === 3 ? 1 : 0; Rr(13, 17, 8, 3, cssc(P.C)); Rr(16, 17, 1, 3, cssc(P.A)); Rr(17, 17, 1, 3, cssc(P.a)); Rr(15 + off, 18, 3, ph % 2 ? 1 : 2, cssc(P.k));
        if (com > .4) { if (ph <= 1) { Rr(6, 16, 3, 3, cssc(P.E)); Rr(6, 16, 1, 1, cssc(P.S)); } else { Rr(25, 16, 3, 3, cssc(P.E)); Rr(27, 16, 1, 1, cssc(P.S)); } } }
      /* los brazos: tiras de cartón, con su contorno; la mano, más clara */
      const brazo = ([c0, r0, c1, r1]) => { const n = Math.max(1, Math.ceil(Math.hypot(c1 - c0, r1 - r0) / .7)); for (let p = 0; p < 2; p++) for (let i = 0; i <= n; i++) { const u = i / n, c = lerp(c0, c1, u) - 1, r = lerp(r0, r1, u) - 1; if (!p) Rr(c - 1, r - 1, 4, 4, cK); else { Rr(c, r, 2, 2, cssc(i >= n - 2 ? P.S : P.C)); if (i < n - 2) Rr(c + 1, r + 1, 1, 1, cssc(P.c)); } } };
      brazos.forEach(brazo);
      /* LA FLOR PLASTIFICADA: la funda, metida en la diadema (que se repinta por delante) */
      if (conFlor) { const c = becFlorMT(), wp = B.FW * cel, hp = B.FH * cel; ctx.save(); ctx.translate(B.FX * cel, B.FY * cel); ctx.rotate(rotF); ctx.translate(0, -hp / 2);
        const dentro = g => { g.imageSmoothingEnabled = false; g.drawImage(c, Math.round(-c.width * cel / 2), Math.round(-c.height * cel / 2 - .25 * cel), c.width * cel, c.height * cel); };
        if (typeof plFundaTN === 'function') plFundaTN(ctx, wp, hp, { t, fase: .31, a: A, brillo: o.florBrillo, sombra: .2, leche: .34, cel: cel * .82, esquina: esqF, dentro });
        else { ctx.fillStyle = 'rgba(226,236,248,.5)'; ctx.fillRect(-wp / 2, -hp / 2, wp, hp); dentro(ctx); ctx.strokeStyle = 'rgba(255,255,255,.95)'; ctx.lineWidth = Math.max(1, .2 * cel); ctx.strokeRect(-wp / 2, -hp / 2, wp, hp); }
        /* dos destellos fijos, de plástico, arriba a la izquierda (y uno corto abajo) */
        { ctx.lineCap = 'round'; ctx.strokeStyle = `rgba(255,255,255,${.92 * A})`; ctx.lineWidth = Math.max(1, .3 * cel); ctx.beginPath(); ctx.moveTo(-wp * .37, -hp * .2); ctx.lineTo(-wp * .19, -hp * .39); ctx.stroke(); ctx.lineWidth = Math.max(1, .18 * cel); ctx.beginPath(); ctx.moveTo(-wp * .37, -hp * .08); ctx.lineTo(-wp * .3, -hp * .155); ctx.moveTo(wp * .3, hp * .1); ctx.lineTo(wp * .37, hp * .02); ctx.stroke(); }
        ctx.restore(); ctx.globalAlpha = A; ctx.imageSmoothingEnabled = false;
        Rr(19, 3, 7, 1, cK); Rr(26, 4, 3, 1, cK); Rr(29, 5, 1, 1, cK); Rr(30, 6, 1, 2, cK); Rr(19, 4, 7, 1, cssc(P.H)); Rr(19, 5, 9, 1, cssc(P.h)); Rr(28, 5, 1, 1, cssc(P.h)); Rr(29, 6, 1, 2, cssc(P.h)); }
      /* la mano en la flor; el boli */
      if (manoFlor) { Rr(manoFlor[0] - 1.5, manoFlor[1] - 1.5, 4, 4, cK); Rr(manoFlor[0] - .5, manoFlor[1] - .5, 2, 2, cssc(P.S)); }
      if (boli) { for (let i = 0; i < 5; i++) { Rr(boli[0] + i * .7 - .5, boli[1] - i * .9 - .5, 2, 2, cK); } for (let i = 0; i < 5; i++) Rr(boli[0] + i * .7, boli[1] - i * .9, 1, 1, i ? 'rgb(62,104,196)' : 'rgb(236,238,244)'); }
      ctx.restore(); T0(); }
    /* lo que lleva (y, si es el café, su vapor) */
    if (pintaCosa) R.cosa = becCosaMT(t, que, mano[0], mano[1], mano[2], O, k, A);
    if (capa !== 'color') { const va = clamp(o.vapor ?? 0); if (que === 'cafe' && va > .02) becVaporMT(t, [mano[0], mano[1] + 10.4 * k, mano[2]], va * A, { k, hacia: o.vaporA === 'flor' ? R.florEsquina : Array.isArray(o.vaporA) ? o.vaporA : null });
      if (hue > .3) becSnifMT(t, R.nariz, (hue - .3) / .7 * A, mira, k);
      if (due > .3 && o.zzz !== false) { const p = mundo(9, 3.5); becZzzMT(t, [p[0], p[1], z - 1], (due - .3) / .7 * A, mira, k); }
      if (!o.noMark) posMark(o.who ?? 'blas', X, Y - n5 * CM, z, 56 * k); if (o.after) o.after(R); } });
  return R; }

/* =========================== LA COPIA =========================== */
/* LAS ESQUINAS DEL CANALÓN, sin dibujar nada: la Copia en (x, z), inclinada o.canal (0…1) hacia o.canalLado (1 = hacia la derecha de la
   pantalla, −1 = hacia la izquierda; sin darlo, hacia donde mira). Gira sobre su esquina de abajo de ese lado, que no se mueve del suelo.
   Devuelve { entra: [x, y, z] (la esquina ALTA: ahí tiene que caerle el chorro de la ventana), gotea: [x, y, z] (la esquina de arriba que
   queda BAJA: por ahí sale el agua; debajo va el vaso), pivote, rot, lado, caudal }. Con canal: 1 y la Copia mirando a la derecha en (x, z):
   entra ≈ (x + 2, 75), gotea ≈ (x + 51.5, 52): EL VASO, 51 CM A SU DERECHA. */
function copiaCanalMT(x, z, o = {}) { const WC = PAT_CV.WC, HC = PAT_CV.HC, dir = (o.flip ?? true) ? -1 : 1, L = o.canalLado ?? dir, y = o.y ?? 0, cn = clamp(o.canal ?? 1), th = (o.canalAng ?? BEC_MT.CANAL) * sm(clamp(cn / .6)), px = x + (o.dx ?? 0) + L * WC / 2, s = Math.sin(th), c = Math.cos(th);
  return { lado: L, rot: L * th, pivote: [px, y, z], entra: [px + L * (HC * s - WC * c), y + WC * s + HC * c, z], gotea: [px + L * HC * s, y + HC * c, z], caudal: clamp(o.caudal ?? (cn - .6) / .4) }; }
/* las gotas y los regueros QUIETOS de la Copia mojada, sobre el plástico (g: el de copiaFundaSV, con el origen en el centro del canto de abajo) */
function becGotasMT(g, w, h, ce, m, a = 1) { const N = 38; g.save(); g.lineCap = 'round';
  for (let i = 0; i < 6; i++) { const al = clamp(m * 7 - i); if (al <= 0) break; const x = (hsh(i, 71.3) * 2 - 1) * (w / 2 - 2.6 * ce), y0 = -h + (1.4 + hsh(i, 72.1) * 7) * ce, len = (3 + hsh(i, 73.7) * 8) * ce, lw = Math.max(1, .26 * ce), q = (hsh(i, 74.9) - .5) * .8 * ce;
    g.globalAlpha = a * al; g.strokeStyle = 'rgba(36,66,110,.26)'; g.lineWidth = lw * 2; g.beginPath(); g.moveTo(x + lw * .6, y0); g.quadraticCurveTo(x + q + lw * .6, y0 + len * .5, x + lw * .6, y0 + len); g.stroke();
    g.strokeStyle = 'rgba(222,240,254,.6)'; g.lineWidth = lw; g.beginPath(); g.moveTo(x, y0); g.quadraticCurveTo(x + q, y0 + len * .5, x, y0 + len); g.stroke();
    const rr = Math.max(1.2, .42 * ce); g.fillStyle = 'rgba(34,60,100,.36)'; g.beginPath(); g.ellipse(x + rr * .15, y0 + len + rr * .3, rr, rr * 1.4, 0, 0, TAU); g.fill(); g.fillStyle = 'rgba(212,234,252,.86)'; g.beginPath(); g.ellipse(x, y0 + len, rr * .9, rr * 1.3, 0, 0, TAU); g.fill(); g.fillStyle = 'rgba(255,255,255,.95)'; g.beginPath(); g.arc(x - rr * .3, y0 + len - rr * .45, Math.max(.6, rr * .3), 0, TAU); g.fill(); }
  for (let i = 0; i < N; i++) { const al = clamp(m * (N + 1) - i); if (al <= 0) break; const rr = Math.max(1, (.18 + hsh(i, 63.1) * hsh(i, 64.3) * .5) * ce), bx = (hsh(i, 61.3) * 2 - 1) * (w / 2 - 1.5 * ce), by = -h + 1.2 * ce + hsh(i, 62.9) * (h - 2.2 * ce);
    g.globalAlpha = a * al; g.fillStyle = 'rgba(34,60,100,.34)'; g.beginPath(); g.ellipse(bx + rr * .14, by + rr * .22, rr, rr * 1.12, 0, 0, TAU); g.fill(); g.fillStyle = 'rgba(210,233,252,.8)'; g.beginPath(); g.ellipse(bx, by, rr * .9, rr, 0, 0, TAU); g.fill();
    g.fillStyle = 'rgba(255,255,255,.95)'; g.beginPath(); g.arc(bx - rr * .32, by - rr * .36, Math.max(.6, rr * .3), 0, TAU); g.fill(); }
  /* las que cuelgan del canto de abajo */
  for (let i = 0; i < 4; i++) { const al = clamp(m * 5 - i - .6); if (al <= 0) break; const bx = (hsh(i, 81.3) * 2 - 1) * (w / 2 - 3 * ce), rr = Math.max(1, (.26 + hsh(i, 82.2) * .16) * ce); g.globalAlpha = a * al; g.fillStyle = 'rgba(212,234,252,.9)'; g.beginPath(); g.ellipse(bx, -rr * .9, rr * .8, rr * 1.25, 0, 0, TAU); g.fill(); g.fillStyle = 'rgba(255,255,255,.95)'; g.beginPath(); g.arc(bx - rr * .25, -rr * 1.2, Math.max(.6, rr * .28), 0, TAU); g.fill(); }
  g.restore(); }
/* un hilo de agua de `de` a `a` ([x, y, z]), que sale de lado y cae: la reserva de chorroMT (B). o.caudal (0…1: primero avanza el frente y
   luego engorda), o.a, o.k. Dentro de un put_ */
function becChorroMT(t, de, a, o = {}) { const cau = clamp(o.caudal ?? 1), A = o.a ?? 1; if (cau <= .01 || de[2] - CAM.z < 15) return; const N = 16, fr = clamp(cau * 2), an = (.55 + .65 * clamp(cau * 1.3 - .3)) * (o.k ?? 1), pt = q => { const z = lerp(de[2], a[2], q), p = toPx(PJ(lerp(de[0], a[0], q), -(de[1] + (a[1] - de[1]) * q * q), z)); return [p[0], p[1], PS(z) * U]; };
  ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.lineCap = 'round'; ctx.lineJoin = 'round'; const u0 = pt(0)[2], linea = () => { ctx.beginPath(); for (let i = 0; i <= N; i++) { const p = pt(fr * i / N); if (i) ctx.lineTo(p[0] + Math.sin(i * 1.3 - t * 14) * .12 * u0, p[1]); else ctx.moveTo(p[0], p[1]); } };
  linea(); ctx.strokeStyle = `rgba(${BEC_MT.AGUAS},${.5 * A})`; ctx.lineWidth = Math.max(2, (an + .55) * u0); ctx.stroke(); linea(); ctx.strokeStyle = `rgba(${BEC_MT.AGUA},${.96 * A})`; ctx.lineWidth = Math.max(1.4, an * u0); ctx.stroke();
  linea(); ctx.strokeStyle = `rgba(${BEC_MT.AGUAC},${.9 * A})`; ctx.lineWidth = Math.max(.8, an * .36 * u0); ctx.stroke();
  /* los bultos que bajan por el hilo, y lo que salpica al llegar */
  for (let i = 0; i < 5; i++) { const q = (((t * 1.7 + i / 5) % 1 + 1) % 1) * fr, p = pt(Math.sqrt(q * fr)); ctx.fillStyle = `rgba(255,255,255,${.7 * A})`; ctx.beginPath(); ctx.ellipse(p[0], p[1], Math.max(.8, an * .5 * p[2]), Math.max(1, an * .9 * p[2]), 0, 0, TAU); ctx.fill(); }
  if (fr >= 1 && o.salpica !== false) { const p = pt(1), u = p[2]; for (let i = 0; i < 5; i++) { const ph = ((t * 2.3 + i / 5 + hsh(i, 9.9) * .3) % 1 + 1) % 1, an2 = -PI / 2 + (hsh(i, 8.1) - .5) * 1.9, v = (4 + 4 * hsh(i, 7.3)) * u; ctx.fillStyle = `rgba(${i % 2 ? BEC_MT.AGUAC : BEC_MT.AGUA},${(1 - ph) * .9 * A * clamp(cau * 2 - 1 + .4)})`; ctx.beginPath(); ctx.arc(p[0] + Math.cos(an2) * v * ph, p[1] + Math.sin(an2) * v * ph + 9 * u * ph * ph, Math.max(.8, (.34 + .26 * hsh(i, 6.7)) * u), 0, TAU); ctx.fill(); } }
  ctx.restore(); T0(); }
/* EL AGUA DEL CANALÓN sobre la Copia (dentro de un put_, después de ella): la que le cae en la esquina alta y salpica, LA LÁMINA que le corre
   por el plástico pegada al canto de arriba (más ancha donde entra, con su lomo de luz, sus destellos que corren y su menisco), los regueros
   que se le escapan cara abajo (bajan a plomo, con su gota, y se sueltan del canto) y el hilo que sale por la esquina baja hasta G.vaso.
   G = lo de copiaCanalMT más { x (el centro de la Copia, ya movida), y, rot (el giro entero), vaso, suelo } */
function becAguaMT(t, z, G, o = {}) { if (z - CAM.z < 15) return; const k = o.k ?? 1, A = o.a ?? 1, cau = G.caudal, L = G.lado, r = G.rot; if (cau <= .005 || A <= .01) return;
  const cell = pxCell('ramiro', z, k), Bx = copiaCajaSV(), wp = Bx.wc * cell, hp = Bx.hc * cell, u = wp / PAT_CV.WC, [fx0, fy0] = pxFoot(G.x, G.y, z), fx = Math.round(fx0), fy = Math.round(fy0), piv = L * wp / 2;
  const f = clamp(cau / .6), sale = clamp((cau - .6) / .4), AG = BEC_MT.AGUA, AC = BEC_MT.AGUAC, AS = BEC_MT.AGUAS, Xs = s => L * (-wp / 2 + s * wp), dxl = Math.sin(r), dyl = Math.cos(r);
  const grosor = s => Math.max(0, u * ((13 - 6.5 * s) * clamp((f - s) / .1) * (.55 + .45 * clamp(s / .1)) + .9 * Math.sin(s * 13 - t * 6.5) * clamp((f - s) / .1) + .5 * Math.sin(s * 29 - t * 10.3) * clamp((f - s) / .1)));
  const lomo = s => u * (1.5 - .8 * s + .35 * Math.sin(s * 17 - t * 8)) * clamp((f - s) / .06), N = 30, caidas = [];
  ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.translate(fx + piv, fy); ctx.rotate(r); ctx.translate(-piv, 0); ctx.lineCap = 'round'; ctx.lineJoin = 'round';
  ctx.save(); ctx.beginPath(); ctx.roundRect(-wp / 2 - 2.4 * u, -hp - 3 * u, wp + 4.8 * u, hp + 5.4 * u, COPIA_SV.R * cell + 2.4 * u); ctx.clip();
  /* la lámina */
  const arriba = () => { for (let i = 0; i <= N; i++) { const s = f * i / N, X = Xs(s), Y = -hp - lomo(s); if (i) ctx.lineTo(X, Y); else ctx.moveTo(X, Y); } }, abajo = (d = 0, ini = true) => { for (let i = N; i >= 0; i--) { const s = f * i / N, X = Xs(s), Y = -hp + grosor(s) - d; if (i === N && ini) ctx.moveTo(X, Y); else ctx.lineTo(X, Y); } };
  { ctx.beginPath(); arriba(); abajo(0, false); ctx.closePath(); const gr = ctx.createLinearGradient(0, -hp - 2 * u, 0, -hp + 13 * u); gr.addColorStop(0, `rgba(${AC},${.92 * A})`); gr.addColorStop(.15, `rgba(${AG},${.74 * A})`); gr.addColorStop(.6, `rgba(${AG},${.48 * A})`); gr.addColorStop(1, `rgba(${AG},${.4 * A})`); ctx.fillStyle = gr; ctx.fill();
    ctx.beginPath(); abajo(); ctx.strokeStyle = `rgba(${AS},${.46 * A})`; ctx.lineWidth = Math.max(1, .48 * u); ctx.stroke(); ctx.beginPath(); abajo(.7 * u); ctx.strokeStyle = `rgba(255,255,255,${.6 * A})`; ctx.lineWidth = Math.max(1, .3 * u); ctx.stroke();
    ctx.beginPath(); arriba(); ctx.strokeStyle = `rgba(255,255,255,${.96 * A})`; ctx.lineWidth = Math.max(1, .55 * u); ctx.stroke();
    /* una segunda luz, a media lámina, a trozos, que corre con el agua */
    { ctx.strokeStyle = `rgba(255,255,255,${.5 * A})`; ctx.lineWidth = Math.max(1, .34 * u); for (let i = 0; i < N; i++) { const s = f * (i + .5) / N; if (Math.sin(s * 30 - t * 9) < .1) continue; const s1 = f * (i + 1.4) / N; ctx.beginPath(); ctx.moveTo(Xs(s), -hp + grosor(s) * .36); ctx.lineTo(Xs(Math.min(f, s1)), -hp + grosor(Math.min(f, s1)) * .36); ctx.stroke(); } }
    /* los destellos que corren con el agua */
    for (let i = 0; i < 18; i++) { const s = ((t * (.62 + .3 * hsh(i, 8.2)) + hsh(i, 5.1)) % 1 + 1) % 1; if (s > f - .04) continue; const gs = grosor(s), X = Xs(s), Y = -hp + (.14 + .68 * hsh(i, 6.3)) * gs, len = u * (2 + 3 * hsh(i, 7.4));
      ctx.strokeStyle = `rgba(255,255,255,${.9 * Math.sin(s * PI) * A})`; ctx.lineWidth = Math.max(1, (.3 + .22 * hsh(i, 3.3)) * u); ctx.beginPath(); ctx.moveTo(X, Y); ctx.lineTo(X + L * len, Y + .12 * len * Math.sin(i)); ctx.stroke(); } }
  /* los regueros: bajan a plomo (en el plástico inclinado, en diagonal) hasta el canto de abajo o el del lado */
  for (let j = 0; j < 4; j++) { const s0 = .14 + .2 * j + .06 * hsh(j, 31.7), kq = clamp((cau - .3) / .25); if (s0 > f - .06 || kq <= 0) continue; const Pj = 2.6 + 2.6 * hsh(j, 32.3), ph = ((t / Pj + hsh(j, 33.9)) % 1 + 1) % 1, X0 = Xs(s0), Y0 = -hp + grosor(s0) * .86;
    const lxM = Math.abs(dxl) > .001 ? (L * wp / 2 - X0) / dxl : 1e9, Lm = Math.max(0, Math.min((0 - Y0) / dyl, lxM > 0 ? lxM : 1e9) - .5 * u) * (.42 + .5 * hsh(j, 34.6)), baja = ph < .7 ? 1 - (1 - ph / .7) ** 2 : 1, len = Lm * baja, al = (ph < .7 ? 1 : 1 - (ph - .7) / .3) * kq * A, X1 = X0 + dxl * len, Y1 = Y0 + dyl * len, wob = Math.sin(j * 2.3) * .7 * u;
    const traza = () => { ctx.beginPath(); ctx.moveTo(X0, Y0); ctx.quadraticCurveTo((X0 + X1) / 2 + wob * dyl, (Y0 + Y1) / 2 - wob * dxl, X1, Y1); };
    traza(); ctx.strokeStyle = `rgba(${AS},${.3 * al})`; ctx.lineWidth = Math.max(1.2, .8 * u); ctx.stroke(); traza(); ctx.strokeStyle = `rgba(${AG},${.8 * al})`; ctx.lineWidth = Math.max(1, .46 * u); ctx.stroke(); traza(); ctx.strokeStyle = `rgba(255,255,255,${.55 * al})`; ctx.lineWidth = Math.max(.6, .16 * u); ctx.stroke();
    if (ph < .7) { ctx.save(); ctx.translate(X1, Y1); ctx.rotate(-r); ctx.fillStyle = `rgba(${AS},${.5 * al})`; ctx.beginPath(); ctx.ellipse(.15 * u, .2 * u, .95 * u, 1.35 * u, 0, 0, TAU); ctx.fill(); ctx.fillStyle = `rgba(${AG},${.96 * al})`; ctx.beginPath(); ctx.ellipse(0, 0, .85 * u, 1.25 * u, 0, 0, TAU); ctx.fill(); ctx.fillStyle = `rgba(255,255,255,${.95 * al})`; ctx.beginPath(); ctx.arc(-.28 * u, -.45 * u, .3 * u, 0, TAU); ctx.fill(); ctx.restore(); }
    else caidas.push([X1, Y1, (ph - .7) / .3, kq]); }
  ctx.restore();
  /* las gotas que se sueltan del canto y caen */
  for (const [X1, Y1, q, kq] of caidas) { const d = q * q * 26 * u; ctx.fillStyle = `rgba(${AG},${(1 - q) * .95 * kq * A})`; ctx.save(); ctx.translate(X1 + dxl * d, Y1 + dyl * d); ctx.rotate(-r); ctx.beginPath(); ctx.ellipse(0, 0, .6 * u, (1 + q) * u, 0, 0, TAU); ctx.fill(); ctx.restore(); }
  /* donde le cae el chorro: la espuma y lo que salpica (hacia arriba de verdad: el marco está girado) */
  { const ein = clamp(cau / .1), X0 = Xs(0) + L * 2.4 * u, Y0 = -hp - .5 * u; ctx.fillStyle = `rgba(255,255,255,${.92 * ein * A})`; ctx.beginPath(); ctx.ellipse(X0, Y0 - .5 * u, 3.3 * u * (1 + .12 * Math.sin(t * 23)), 1.5 * u * (1 + .15 * Math.sin(t * 17 + 1)), 0, 0, TAU); ctx.fill();
    for (let i = 0; i < 9; i++) { const ph = ((t * 1.9 + i / 9 + hsh(i, 41.2) * .2) % 1 + 1) % 1, an = -PI / 2 + (hsh(i, 42.6) - .5) * 2.4, v = u * (8 + 9 * hsh(i, 43.1)), gx = Math.cos(an) * v * ph, gy = Math.sin(an) * v * ph + u * 24 * ph * ph, lx = gx * dyl + gy * dxl, ly = -gx * dxl + gy * dyl;
      ctx.fillStyle = `rgba(${i % 3 ? AG : AC},${(1 - ph) * .95 * ein * A})`; ctx.beginPath(); ctx.arc(X0 + lx, Y0 + ly, Math.max(.8, u * (.4 + .45 * hsh(i, 44.4)) * (1 - .4 * ph)), 0, TAU); ctx.fill(); } }
  /* la esquina baja: el agua se recoge y dobla hacia abajo */
  if (sale > 0) { const X0 = Xs(1) - L * 1.2 * u, Y0 = -hp + .6 * u; ctx.fillStyle = `rgba(${AG},${.95 * sale * A})`; ctx.beginPath(); ctx.ellipse(X0, Y0, 2.6 * u, 1.7 * u, 0, 0, TAU); ctx.fill(); ctx.fillStyle = `rgba(255,255,255,${.85 * sale * A})`; ctx.beginPath(); ctx.ellipse(X0 - L * .6 * u, Y0 - .6 * u, 1.3 * u, .5 * u, 0, 0, TAU); ctx.fill(); }
  ctx.restore(); T0();
  /* el hilo que sale por la esquina baja y cae al vaso */
  if (sale > 0 && G.vaso !== false) { const de = [G.gotea[0] + L * .6, G.gotea[1] - .4, z - .5], a = G.vaso || [de[0] + L * 7, G.suelo ?? 0, z - .5];
    if (typeof chorroMT === 'function' && o.chorro !== 'reserva') chorroMT(t, de, a, { caudal: sale, salpica: sale > .5 ? .7 : 0, arco: .5, vaiven: .5, anillo: false, ...(o.chorroO || {}) }); else becChorroMT(t, de, a, { caudal: sale, a: A, k, salpica: o.salpica }); } }
/* LA COPIA en (x, z): SIEMPRE POR AQUÍ en este episodio. Es copiaCV (mira a la izquierda por defecto: flip true; pose/poseDe/scan, anda/fase,
   esquina, rot, empuja, gotas, apoyada, y, zs, a, f, brillo, boli, encima…) y además:
   o.endereza (0…1) + o.hasta: [x, y, z]: SE ALZA Y ALARGA LA ESQUINA DE ARRIBA (la de delante) hasta ese punto: se echa atrás (0–.16), sale
     (.16–.5), DA EL «TAC» EN .5, empuja un poco (.5–.62) y vuelve (.62–1). Se vence o.vence rad (.5) y sube lo que haga falta (la mesa mide 75
     y ella 57: sube en el aire; su sombra se queda en el suelo). Ponla a unos 55 cm (en x) del punto. Sin o.hasta: 24 cm por delante, a 85.
   o.corta (0…1) + o.en: [x, y, z]: SE PONE DE CANTO (se ve estrecha, como una hoja de cuchilla), se levanta 24 cm vencida 45° hacia atrás y
     BAJA LA ESQUINA de golpe sobre ese punto: ¡TAC! EN .5 (el canto de abajo queda en bies sobre lo que corta); se queda (.5–.64) y vuelve.
     Sin o.en: 16 cm por delante, en el suelo. o.cortaAlto (24), o.cortaAng (.78)
   o.canal (0…1): EL CANALÓN: de 0 a .6 se inclina 25° hacia o.canalLado (sin darlo, hacia donde mira) sobre su esquina de abajo; de .6 a 1
     corre el agua (o.caudal 0…1 lo manda aparte: de 0 a .6 la lámina avanza desde la esquina alta por el canto de arriba; de .6 a 1 sale el
     hilo por la esquina baja y engorda). o.vaso: [x, y, z] = dónde cae ese hilo (la boca del vaso; sin darlo, al suelo; false: no se pinta:
     lo pone la escena). Las esquinas las da copiaCanalMT sin dibujar. EL AGUA VA EN AZUL CLARO: se repinta después del gris con capa: 'color'.
     Mientras hace de canalón, sin `anda` (el agua no sigue ese balanceo): que llegue a tacs y, ya quieta, se incline.
   o.mojada (0…1): gotas y regueros quietos en el plástico (van con ella: en gris) · o.atras (0…1): un tac atrás: levanta la esquina de
     delante, recula o.paso cm (14) y LA DEJA CAER EN .5; de .5 a 1 se queda ahí (deja atras: 1 para que no vuelva)
   o.capa: sin darla, todo · 'gris': la Copia sin el agua · 'color': SOLO el agua del canalón (para repintarla encima del gris)
   Devuelve lo de copiaCV más { filo: [x, y, z] (la esquina que trabaja: la de arriba de delante; cortando, la de abajo; de canalón, la alta),
     gotea: [x, y, z] (por donde suelta el agua), entra: [x, y, z] | null, sale (0…1: cuánta agua sale ya por la esquina) }. */
function copiaMT(put_, t, x, z, o = {}) { const { endereza, hasta, vence, corta, en, cortaAlto, cortaAng, canal, canalLado, canalAng, caudal, vaso, mojada, atras, paso, capa, chorro, chorroO, salpica, ...resto } = o;
  const flip = o.flip ?? true, dir = flip ? -1 : 1, y0 = o.y ?? 0, WC = PAT_CV.WC, HC = PAT_CV.HC, A = o.a ?? 1, zs = o.zs ?? z - .3;
  let rot = o.rot ?? 0, dx = o.dx ?? 0, ay = 0, pz = o.peonza ?? 0, vib = o.vibra ?? 0, filo = null, tacEn = null;
  /* un tac atrás */
  if (atras != null) { const u = clamp(atras); rot += -dir * .13 * (u < .5 ? Math.sin(u / .5 * PI) : 0); dx += -dir * (paso ?? 14) * sm(clamp(u / .5)); }
  /* endereza: la esquina de arriba, hasta el punto */
  if (endereza != null) { const u = clamp(endereza), Hh = hasta || [x + dir * (WC / 2 + 24), y0 + 85, z], alto = Hh[1] - y0, th0 = vence ?? .5, th = alto < HC * Math.cos(th0) ? Math.acos(clamp(alto / HC)) : th0;
    const e = u < .16 ? -.1 * sm(u / .16) : u < .5 ? lerp(-.1, 1, ((u - .16) / .34) ** 2) : u < .62 ? 1 + .05 * Math.sin((u - .5) / .12 * PI) : 1 - sm((u - .62) / .38), ep = Math.max(0, e), ex = Math.min(1, ep);
    rot += dir * th * e; ay += Math.max(0, alto - HC * Math.cos(th)) * ex; dx += (Hh[0] - x - dir * (WC / 2 + HC * Math.sin(th))) * ex + dir * 2.4 * Math.max(0, e - 1) * 20;
    filo = [x + dx + dir * (WC / 2 + HC * Math.sin(th * ep)), y0 + ay + HC * Math.cos(th * ep), z]; if (u >= .5 && u < .6) tacEn = [filo, (u - .5) / .1]; }
  /* corta: de canto, la esquina de abajo como una cuchilla */
  if (corta != null) { const u = clamp(corta), E = en || [x + dir * (WC / 2 + 16), y0, z], s = E[0] >= x ? -1 : 1, vuelve = sm(seg(u, .66, 1)), gira = sm(seg(u, 0, .2)) * (1 - sm(seg(u, .7, .97))), cae = u < .4 ? 0 : u < .5 ? ((u - .4) / .1) ** 2 : 1, col = sm(seg(u, .03, .3)) * (1 - vuelve);
    pz += .212 * gira; rot += s * ((cortaAng ?? .78) * sm(seg(u, .1, .36)) * (1 - vuelve) + 1e-4); ay += ((cortaAlto ?? 24) * sm(seg(u, .1, .38)) * (1 - cae) + (E[1] - y0)) * col; dx += (E[0] - x - s * WC / 2) * col;
    if (u >= .5 && u < .64) vib += .5 * (1 - (u - .5) / .14); filo = [x + dx + s * WC / 2, y0 + ay, z]; if (u >= .5 && u < .62) tacEn = [filo, (u - .5) / .12]; if (u > .4 && u < .5) tacEn = [filo, -(u - .4) / .1]; }
  /* el canalón */
  let G = null; if (canal != null && canal > 0) { G = copiaCanalMT(x, z, { flip, y: y0 + ay, dx, canal, canalLado, canalAng, caudal }); rot += G.rot; filo = G.entra; G.x = x + dx; G.y = y0 + ay; G.rot = rot; G.vaso = vaso; G.suelo = y0; }
  if (!filo) filo = [x + dx + dir * WC / 2, y0 + ay + HC, z];
  let R = {};
  if (capa !== 'color') { const moj = clamp(mojada ?? 0), cz = Math.cos(TAU * pz);
    /* en el aire, la sombra se queda en el suelo (la de copiaCV subiría con ella) */
    if (ay > .5 && o.shadow !== false) put_(zs + .02, () => { const wd = WC / 2 * Math.max(.12, Math.abs(cz)) + 1, xc = x + dx + (pz ? (rot >= 0 ? 1 : -1) * WC / 2 * (1 - Math.abs(cz)) : 0), Ps = poly3([[xc - wd, -y0 - .2, z - 2.5], [xc + wd, -y0 - .2, z - 2.5], [xc + wd, -y0 - .2, z + 2.5], [xc - wd, -y0 - .2, z + 2.5]]); if (Ps) { ctx.fillStyle = `rgba(22,22,36,${.3 * A * clamp(1 - ay / 90, .35, 1)})`; ctx.fill(Ps); } });
    R = copiaCV(put_, t, x, z, { ...resto, flip, y: y0 + ay, rot: rot || undefined, dx: dx || undefined, peonza: pz || undefined, vibra: vib || undefined, ...(ay > .5 ? { shadow: false } : {}),
      ...(moj > 0 ? { encima: (g, w, h, ce) => { becGotasMT(g, w, h, ce, moj, A); if (o.encima) o.encima(g, w, h, ce); } } : {}) }) || {};
    /* el golpe de la esquina: la estela al bajar y tres rayitas al dar */
    if (tacEn) put_(zs - .05, () => { const [p, q] = tacEn; if (p[2] - CAM.z < 15) return; const c = toPx(PJ(p[0], -p[1], p[2])), u = PS(p[2]) * U; ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.lineCap = 'round';
      if (q < 0) { for (let i = 0; i < 3; i++) { ctx.strokeStyle = `rgba(255,255,255,${(.7 - i * .18) * -q * A})`; ctx.lineWidth = Math.max(1, (.9 - i * .2) * u); ctx.beginPath(); ctx.moveTo(c[0] + (i - 1) * 2.6 * u, c[1] - 3 * u); ctx.lineTo(c[0] + (i - 1) * 2.6 * u, c[1] - (3 + 15 * -q) * u); ctx.stroke(); } }
      else { ctx.strokeStyle = `rgba(244,246,255,${.9 * (1 - q) * A})`; ctx.lineWidth = Math.max(1, .7 * u); ctx.beginPath(); for (const an of [-.35, -1.0, -1.57, -2.14, -2.8]) { const r0 = (2.2 + q * 4) * u, r1 = (4.8 + q * 8) * u; ctx.moveTo(c[0] + Math.cos(an) * r0, c[1] + Math.sin(an) * r0 * .8); ctx.lineTo(c[0] + Math.cos(an) * r1, c[1] + Math.sin(an) * r1 * .8); } ctx.stroke(); }
      ctx.restore(); T0(); }); }
  if (G && capa !== 'gris' && G.caudal > 0) put_(zs - .03, () => becAguaMT(t, z, G, { k: o.k, a: A, chorro, chorroO, salpica }));
  return { ...R, filo, entra: G ? G.entra : null, gotea: G ? G.gotea : [x + dx + dir * WC / 2, y0 + ay, z], sale: G ? clamp((G.caudal - .6) / .4) : 0 }; }

/* =========================== LOS LETREROS (pantalla) =========================== */
/* AGUA: 9 %. El letrero del vaso: `AGUA: 9 %` (se escribe solo en o.t0) y, debajo, una barrita que se llena con o.nivel (0…1, lo calcula la
   escena). Debajo puede ir una línea más (o.ritmo = [t0, 'A ESTE RITMO: JUEVES', 'ambar' | 'claro'?]). Al llenarse (o.lleno = el instante; sin
   darlo, cuando o.nivel llega a 1) pone `AGUA: 100 %` EN ÁMBAR, con un destello y un recuadro que se abre.
   o.x, o.y (0…1: el borde izquierdo y la primera línea: .06, .3), o.px (30), o.a, o.cps (28), o.rotulo ('AGUA'),
   o.pulsos ([t…]: en cada instante —una gota— el número y la punta de la barra dan un latido), o.barra: false (sin barrita),
   o.gris, o.marco, o.cabecera, o.cajas: el marco de visionCV (por defecto, sin él) */
function aguaMT(t, o = {}) { const A = clamp(o.a ?? 1); if (A <= .01) return; if (typeof regMarcoNC === 'function') regMarcoNC(t, o, A, false);
  const k = insK(), V = PAT_CV.VERDE, AM = REG_NC.AMBAR, CL = REG_NC.CLARO, px = (o.px ?? 30) * k, x = (o.x ?? .06) * W, y = (o.y ?? .3) * H, t0 = o.t0 ?? -99, cps = o.cps ?? 28, e0 = t - t0; if (e0 < 0) return;
  const nv = clamp(o.nivel ?? 0), lleno = o.lleno != null ? t >= o.lleno : nv >= .999, pct = lleno ? 100 : Math.min(99, Math.round(nv * 100)), txt = `${o.rotulo ?? 'AGUA'}: ${pct} %`, col = lleno ? AM : V, lat = lleno && o.lleno != null ? Math.exp(-(t - o.lleno) * 3) : 0;
  let pul = 0; for (const q of o.pulsos || []) if (t >= q) pul = Math.max(pul, Math.exp(-(t - q) * 7));
  ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.font = `700 ${px}px "Space Mono", monospace`; const cw = ctx.measureText('M').width || px * .6, wt = patTxtCV(txt, x, y, px, e0, { a: A, cps, col, placa: .66 });
  /* el número, que late con cada gota */
  if ((pul > .03 || lat > .03) && e0 > txt.length / cps) { const s = String(pct), xn = x + (txt.length - 2 - s.length) * cw; ctx.textAlign = 'left'; ctx.textBaseline = 'middle'; ctx.fillStyle = `rgba(255,255,255,${Math.max(pul, lat) * .85 * A})`; ctx.fillText(lleno ? txt : s, lleno ? x : xn, y); }
  /* la barrita: un marco, veinte rayas de fondo y lo lleno */
  const eb = e0 - txt.length / cps; if (o.barra !== false && eb > 0) { const bw = Math.max(wt, cw * 11) * sm(clamp(eb / .25)), bh = px * .5, by = y + px * .98, g1 = Math.max(1.5, 2.2 * k), m = g1 * 1.6, fw = (bw - 2 * m) * (lleno ? 1 : nv);
    ctx.fillStyle = `rgba(8,14,11,${.66 * A})`; ctx.fillRect(x - px * .36, by - px * .2, bw + px * .72, bh + px * .46); ctx.strokeStyle = `rgba(${col},${.9 * A})`; ctx.lineWidth = g1; ctx.strokeRect(x, by, bw, bh);
    ctx.fillStyle = `rgba(${col},${.26 * A})`; for (let i = 1; i < 20; i++) ctx.fillRect(x + m + (bw - 2 * m) * i / 20 - g1 * .3, by + m, g1 * .6, bh - 2 * m);
    if (fw > .5) { ctx.fillStyle = `rgba(${col},${.95 * A})`; ctx.fillRect(x + m, by + m, Math.max(g1, fw), bh - 2 * m); ctx.fillStyle = `rgba(${CL},${Math.max(pul, lat, .25) * A})`; ctx.fillRect(x + m + Math.max(g1, fw) - g1 * 1.4, by + m, g1 * 1.4, bh - 2 * m); }
    else if (Math.floor(t * 2.4) % 2 === 0) { ctx.fillStyle = `rgba(${col},${.9 * A})`; ctx.fillRect(x + m, by + m, g1, bh - 2 * m); }
    if (lat > .03) { ctx.strokeStyle = `rgba(${AM},${lat * .9 * A})`; ctx.lineWidth = Math.max(1, 2.4 * k); const rr = px * (.3 + (1 - lat) * .9); ctx.strokeRect(x - rr, y - px * .5 - rr, bw + rr * 2, by + bh - y + px * .5 + rr * 2); } }
  /* la previsión */
  if (o.ritmo && t >= o.ritmo[0]) { const [tr, tx, tono] = o.ritmo; patTxtCV(tx, x, y + px * 2.5, px * .86, t - tr, { a: A, cps, cursor: !lleno, col: tono === 'ambar' ? AM : tono === 'claro' ? CL : undefined }); }
  ctx.restore(); T0(); }

/* QUERER: LA LISTA, CON SUS DUDAS. Es la de quererNC («Nunca digas cuac jamás»: `QUERER:` y debajo sus definiciones, que se escriben solas)
   y a cada línea le puede pasar algo:
   o.defs = [[t0, 'TXT', { duda, tacha, firme, tono }], …] (t0 = −99: ya estaba escrita)
     duda: true (parpadea desde que se escribe) | t (desde ese instante) | [t0, t1] (entre los dos)
     tacha: t1 → una raya la tacha de izquierda a derecha y la línea se apaga a medias
     firme: t2 → PIERDE LA INTERROGACIÓN: primero la de cerrar y luego la de abrir (un bloque macizo un instante cada una), y se queda más
       clara, con un latido. Para una que ya la perdió ayer (ENDEREZAR): firme: −99, o escribirla sin interrogaciones (se alinea sola)
     tono: 'ambar' | 'claro'
   o.x, o.y (0…1: dónde va `QUERER:`; sin darlos, arriba a la izquierda), o.px (32), o.a, o.titulo ('QUERER:'), o.t0 (cuándo se escribe el
   título: .9 s antes de la primera línea), o.cursor (false: sin cursor en la última línea)
   o.marco (false: sin los corchetes y la cabecera de visionCV, que aquí van de serie como en quererNC), o.gris, o.cabecera, o.barra, o.cajas */
function quererMT(t, o = {}) { const A = clamp(o.a ?? 1); if (A <= .01) return; if (typeof regMarcoNC === 'function') regMarcoNC(t, o, A, true);
  const k = insK(), m = 30 * k, V = PAT_CV.VERDE, AM = REG_NC.AMBAR, CL = REG_NC.CLARO, D = o.defs || [], px = (o.px ?? 32) * k, lh = px * 1.46, x = o.x != null ? o.x * W : m + 26 * k, y0 = o.y != null ? o.y * H : m + 46 * k;
  const t0 = o.t0 ?? (D.length ? Math.min(...D.map(d => d[0])) - .9 : 0); if (t < t0) return; let ult = -1, tu = -1e9; D.forEach((d, i) => { if (t >= d[0] && d[0] >= tu) { ult = i; tu = d[0]; } }); const xi = x + px * 1.1;
  ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.font = `700 ${px}px "Space Mono", monospace`; const cw = ctx.measureText('M').width || px * .6;
  patTxtCV(o.titulo ?? 'QUERER:', x, y0, px * 1.14, t - t0, { a: A, cursor: ult === -1 && o.cursor !== false });
  D.forEach(([td, txt0, q], i) => { if (t < td) return; q = q || {}; const txt = String(txt0), sinQ = !/^¿/.test(txt), y = y0 + lh * (i + 1) + px * .12, e = t - td, ef = q.firme != null ? t - q.firme : -1, et = q.tacha != null ? t - q.tacha : -1, escrita = e >= txt.length / 28; let s = sinQ ? ' ' + txt : txt;
    if (ef >= .35) s = s.replace(/\?$/, ''); if (ef >= .8) s = s.replace(/^¿/, ' ');
    const du = q.duda, duda = du === true ? escrita : typeof du === 'number' ? t >= du : Array.isArray(du) ? t >= du[0] && t < du[1] : false, apag = duda && et < 0 && ef < 0 && Math.floor(t * 2.6) % 2 === 1;
    const firme = ef >= 1.25, lat = firme ? Math.exp(-(ef - 1.25) * 3.2) : 0, col = firme ? CL : q.tono === 'ambar' ? AM : q.tono === 'claro' ? CL : V, a = A * (et >= 0 ? lerp(1, .62, sm(clamp(et / .4))) : apag ? .22 : 1);
    const wt = patTxtCV(s, xi, y, px, e, { a, col, cursor: i === ult && o.cursor !== false && et < 0 && ef < 0 && !duda, placa: firme ? .74 : undefined });
    /* el borrado de la interrogación: la letra que se va es un instante un bloque macizo */
    if (ef >= 0 && ef < 1.25) { const pos = ef < .35 ? txt.length : ef < .8 ? txt.length - 1 : 0, blo = (ef >= .35 && ef < .47) || (ef >= .8 && ef < .92), par = blo || Math.floor(ef * 5) % 2 === 0; if (par) { ctx.fillStyle = `rgba(${blo ? CL : V},${A})`; ctx.fillRect(xi + pos * cw + (blo ? 0 : px * .08), y - px * .46, blo ? cw : px * .5, px * .92); } }
    if (lat > .03) { ctx.strokeStyle = `rgba(${V},${lat * .85 * A})`; ctx.lineWidth = Math.max(1, 2.4 * k); const rr = px * (.3 + (1 - lat) * .7); ctx.strokeRect(xi - rr, y - px * .5 - rr, wt + rr * 2, px + rr * 2); }
    /* la tachadura */
    if (et >= 0) { const L = (txt.length + (sinQ ? 1 : 0)) * cw + px * .4, w = L * sm(clamp(et / .32)), g1 = Math.max(2, px * .1); ctx.fillStyle = `rgba(4,8,6,${.8 * A})`; ctx.fillRect(xi - px * .2 + g1 * .5, y + g1 * .5, w, g1); ctx.fillStyle = `rgba(${q.tono === 'ambar' ? AM : CL},${A})`; ctx.fillRect(xi - px * .2, y - g1 * .3, w, g1); } });
  ctx.restore(); T0(); }

LOAD_MO.push(['Plastificando la flor de Blas…', () => { becFlorMT(); if (ELENCO.blas) { elencoCanvas('blas', { nombre: true, sinFlor: true }); elencoCanvas('blas', { nombre: true, sinFlor: true, espejo: true }); } }]);
