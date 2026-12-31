/* =====================================================================
   SKI · LA CASA DE MUÑECAS (capítulo 6, «Paga doble») · agente E3
   La Casa por fuera del tabique, en mundos 2.5D del motor: 1 · casPraderaSK (la alfombra, el cielo de papel pintado, la Durmiente en la
   claraboya y la lámpara del techo), 2 · casCampamentoSK (el Regimiento, en la misma alfombra), 3 · casEscaleraSK (la escalera y el
   montaplatos), 4 · casSalonSK (el Salón de Té) y 5 · casPasilloSK (el pasillo y el agujero del rodapié).
   EL CONTRATO (el mismo de 26_almacen.js):
     camSet(casCamSK(CAS_ENC_SK.pradera.general));           ← la escena pone la cámara (o casCamSK(a, b, u) para moverla entre dos encuadres)
     const D = casPraderaSK(put, t, o);                       ← pinta el fondo y mete sus piezas en la lista
     skiSK(put, t, x, z, { ...est, ...D.opcSK(x, z) });       ← los personajes, con las opciones de luz (y su o.y: el alto del suelo ahí)
     flush(); D.fin();                                        ← el velo de la noche, las luces que quedan y el postFx
   o en una llamada: casPraderaSK(put, t, { ...o, items: (put_, t, D) => { … } }).
   Todos: o.dia (0…1; 1 de serie: la lámpara encendida, ámbar; 0: noche azul), o.clic (t0: la lámpara cambia de estado con su parpadeo),
   o.motas, o.post, o.grado (cuánto velo de noche). D = { fin, luz, luzSK, opcSK, dia, …los sitios de cada uno } (ver cada sección).
   Lo horneado: en la carga del capítulo 6 (typeof SKENR) o perezoso al primer uso: en los capítulos 1 a 5 este archivo no pinta nada.
   Prueba: cap6/pruebas/casa.js (casPruebaSK) → cap6/pruebas/out/hoja_casa.png.
   ===================================================================== */
const CAS_SK = {};                                   /* lo pintado (en la carga del capítulo 6 o la primera vez que se usa) */
const casEsCap6SK = () => typeof SKENR !== 'undefined';
const casSegSK = (t, a, b) => clamp((t - a) / Math.max(1e-6, b - a));
/* la lana de la alfombra (cinco colores de juguete antiguo, saturados pero gastados), la madera barnizada, la madera oscura del rodapié y de los
   muebles, la hojalata, el latón y el cartón */
const CAS_HEBRA_SK = [
  [[52, 8, 16], [92, 14, 24], [134, 24, 32], [172, 38, 40], [202, 60, 52], [226, 98, 80]],            /* 0 rojo (el campo) */
  [[30, 6, 18], [54, 10, 28], [82, 16, 38], [110, 26, 48], [138, 40, 60], [166, 64, 82]],             /* 1 granate */
  [[104, 80, 56], [146, 118, 84], [184, 156, 114], [212, 190, 146], [232, 216, 178], [246, 236, 208]], /* 2 crema */
  [[12, 28, 46], [20, 46, 70], [30, 68, 96], [44, 94, 122], [64, 122, 146], [96, 154, 172]],          /* 3 azul petróleo */
  [[74, 44, 12], [114, 72, 18], [152, 102, 26], [188, 134, 40], [212, 164, 64], [232, 192, 102]]];    /* 4 ocre */
const CAS_MADERA_SK = [[40, 20, 12], [66, 36, 18], [96, 54, 26], [128, 76, 36], [160, 102, 50], [190, 130, 68], [214, 162, 96], [236, 198, 140]];
const CAS_NOGAL_SK = [[18, 10, 8], [34, 18, 12], [54, 28, 18], [78, 42, 24], [104, 60, 34], [132, 82, 48], [164, 110, 70], [200, 150, 104]];
const CAS_ACERO_SK = [[38, 42, 54], [76, 82, 98], [122, 128, 144], [170, 174, 186], [212, 214, 220], [244, 244, 240]];
const CAS_LATON_SK = [[70, 44, 14], [112, 78, 22], [156, 116, 36], [196, 156, 58], [228, 194, 92], [250, 230, 150]];
const CAS_CARTON_SK = [[70, 54, 40], [102, 82, 60], [134, 110, 82], [162, 138, 106], [186, 164, 130], [208, 190, 158]];
const CAS_LUZ_SK = { DIA: [255, 214, 150], NOCHE: [156, 182, 255], VELO: [70, 92, 170], BRUMA: [214, 194, 166], VELA: [255, 196, 110] };

/* =====================================================================
   LA LUZ · EL DÍA Y LA NOCHE. El sol de la Casa es la lámpara del techo, que se enciende y se apaga con un clic.
   Todos los decorados admiten  o.dia (0…1; de serie 1: lámpara encendida, ámbar; 0: noche azul, con la luna de porcelana)  y  o.clic (t0): en ese
   instante la lámpara CAMBIA al otro estado (de o.dia a 1 − o.dia): al encenderse, un parpadeo de filamento (0,1 s) y sube; al apagarse cae de
   golpe y el filamento se queda un segundo en rojo. casDiaSK(t, o) → 0…1 lo da sin pintar nada (para la luz de un inserto o de la música).
   La noche es UN VELO azul que multiplica todo el cuadro en D.fin() (personajes incluidos: por eso D.opcSK da luz 1 y solo un borde de luz), y
   encima van las luces que quedan (el halo de la Durmiente, las velas). El tono del postFx solo tiene dos valores (día / noche): no se anima.
   ===================================================================== */
function casDiaSK(t, o = {}) { const d0 = clamp(o.dia ?? 1); if (o.clic == null || t < o.clic) return d0; const a = t - o.clic, d1 = 1 - d0;
  return lerp(d0, d1, d1 > d0 ? (a < .04 ? .85 : a < .1 ? .2 : .8 + .2 * sm((a - .1) / .5)) : .84 * clamp(a / .04) + .16 * sm(a / 1)); }
function casLuzSK(t, o) { const dia = casDiaSK(t, o); return { dia, noche: 1 - dia, col: mixc(CAS_LUZ_SK.NOCHE, CAS_LUZ_SK.DIA, dia), sombra: dia >= .5 ? '44,14,10' : '6,8,26' }; }
function casCierreSK(o, L, def = {}) { const { antesLuz: suyo, ...resto } = o;
  return decCierreSK(resto, { tono: L.dia >= .5 ? [255, 238, 212] : [206, 216, 255], vig: def.vig ?? .7, antesLuz: () => { if (suyo) suyo(); if (L.noche > .01) tint(CAS_LUZ_SK.VELO, .8 * L.noche * (o.grado ?? 1)); if (def.luces) { T0(); def.luces(); } } }); }
/* la cámara de un encuadre: CAS_ENC_SK[sitio][plano] = [x, z, ps, yc, sy, cz, cy (, tx)] (los argumentos de cEnc y, de octavo, el desplazamiento lateral
   del punto de fuga). casCamSK(e) → la cámara para camSet; casCamSK(a, b, u) → entre dos encuadres (u 0…1): mezcla LAS CÁMARAS (posición, zum en
   escala logarítmica y horizonte), no los argumentos, así que vale para ir de un plano de la pradera al cielo sin que el zum haga barriga.
   casSubeSK(e, alto) → el mismo encuadre SUBIDO `alto` cm (la cámara y el punto encuadrado): el plano de la cesta que sube con ella. */
function casCamSK(e, b, u) { const cam = q => { if (!Array.isArray(q)) return q; const c = cEnc(q[0], q[1], q[2], q[3], q[4], q[5], q[6]); c.tx = q[7] || 0; return c; }, A = cam(e); if (!b) return A; const B = cam(b), k = u ?? 0;
  return { x: lerp(A.x, B.x, k), y: lerp(A.y, B.y, k), z: lerp(A.z, B.z, k), zoom: Math.exp(lerp(Math.log(A.zoom), Math.log(B.zoom), k)), tx: lerp(A.tx || 0, B.tx || 0, k), ty: lerp(A.ty, B.ty, k) }; }
/* un motivo que se repite (createPattern) y una banda de pared frontal pintada con él: a z, de a0 a a1 cm de alto, a `cm` por píxel; la textura
   se ancla en x = o.x0 (0) y su borde de arriba en a1. o.xa / o.xb: solo entre esas x */
function casPatSK(key, c) { return CAS_SK['pat' + key] || (CAS_SK['pat' + key] = ctx.createPattern(c, 'repeat')); }
function casBandaSK(pat, z, a0, a1, cm, o = {}) { if (z - CAM.z < 20) return; const s = PS(z), k = s * cm, p = PJ(o.x0 || 0, -a1, z), yT = Math.max(p[1], -520), yB = Math.min(PJ(0, -a0, z)[1], 520); if (yB <= yT) return;
  const xl = o.xa != null ? Math.max(-SW / 2 - 2, PJ(o.xa, 0, z)[0]) : -SW / 2 - 2, xr = o.xb != null ? Math.min(SW / 2 + 2, PJ(o.xb, 0, z)[0]) : SW / 2 + 2; if (xr <= xl) return;
  ctx.save(); ctx.imageSmoothingEnabled = k * U < 1; if (o.a != null) ctx.globalAlpha = o.a; ctx.translate(p[0], p[1]); ctx.scale(k, k); ctx.fillStyle = pat; ctx.fillRect((xl - p[0]) / k, (yT - p[1]) / k, (xr - xl) / k, (yB - yT) / k); ctx.restore(); }
/* un rectángulo liso en una pared frontal (x0…x1, de a0 a a1 de alto, a z) */
function casRectSK(x0, x1, a0, a1, z, col) { if (z - CAM.z < 12) return; const p = PJ(x0, -a1, z), q = PJ(x1, -a0, z); ctx.fillStyle = col; ctx.fillRect(p[0], p[1], q[0] - p[0], q[1] - p[1]); }
/* una mancha de luz en pantalla (aditiva), para lo que brilla después del velo de la noche */
function casBrilloSK(x, y, z, R, col, a) { if (a < .01 || z - CAM.z < 20) return; const p = PJ(x, y, z), r = R * PS(z); if (p[0] + r < -SW / 2 || p[0] - r > SW / 2 || p[1] + r < -520 || p[1] - r > 520) return; ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.globalAlpha = clamp(a); ctx.imageSmoothingEnabled = true; ctx.drawImage(almBlobSK(col), p[0] - r, p[1] - r, r * 2, r * 2); ctx.restore(); }

/* =====================================================================
   EL PAPEL PINTADO: florecitas repetidas (un ramillete con su rosa, tres hojas, un capullo y cuatro nomeolvides, a tresbolillo) sobre crema
   envejecido con rayas finas. Un azulejo de 256 px que se repite: a 8 cm por píxel es EL CIELO de la pradera (lejísimos); a 2 cm por píxel es la
   pared del Salón, de la escalera y del pasillo (cada rosa, tan grande como SKI).
   ===================================================================== */
function casPapelPintaSK() { if (CAS_SK.papel) return CAS_SK.papel; const N = 256, BASE = [[190, 170, 128], [210, 192, 150], [226, 210, 170], [238, 226, 190]], ROSA = [[146, 54, 78], [186, 80, 98], [214, 120, 126], [234, 162, 158], [246, 204, 192]], HOJA = [[66, 92, 68], [96, 126, 86], [134, 158, 108]];
  const dmod = (a, c) => { let d = (((a - c) % N) + N) % N; return d > N / 2 ? d - N : d; }, AH = [2.5, -.4, .9], FX = [-46, -34, 40, 52], FY = [34, 48, 44, 30];
  return (CAS_SK.papel = decPixSK(N, N, (x, y) => {
    const v = .58 + .1 * Math.sin(x * TAU / N * 2 + Math.sin(y * TAU / N) * 2) * Math.sin(y * TAU / N * 3 + 1) + (hsh(x, y) - .5) * .12 - (x % 32 === 0 ? .2 : x % 32 === 16 ? .1 : 0);
    let col = decRampaSK(BASE, v, x, y);
    for (let k = 0; k < 2; k++) { const cx = k ? 192 : 64, cy = k ? 192 : 64, dx = dmod(x, cx), dy = dmod(y, cy), r = Math.hypot(dx, dy); if (r > 66) continue; const an = Math.atan2(dy, dx);
      for (let h = 0; h < 3; h++) { const ah = AH[h] + k * .8, ca = Math.cos(ah), sa = Math.sin(ah), ux = (dx - ca * 30) * ca + (dy - sa * 30) * sa, uy = -(dx - ca * 30) * sa + (dy - sa * 30) * ca; if ((ux / 22) ** 2 + (uy / 9) ** 2 < 1) col = Math.abs(uy) < 1 ? HOJA[0] : decRampaSK(HOJA, .5 + uy / 9 * .5, x, y); }
      const R = 24 * (.86 + .14 * Math.cos(an * 5 + k)); if (r < R) col = decRampaSK(ROSA, r < 4 ? .1 : .3 + (Math.sin(r * .62 - an + k * 2) * .5 + .5) * .5 + (dx + dy < 0 ? .16 : -.06) - (r > R - 2 ? .3 : 0), x, y);
      const bx = dmod(x, cx + 44), by = dmod(y, cy - 40), rb = Math.hypot(bx, by); if (rb < 8) col = decRampaSK(ROSA, .35 + (bx + by < 0 ? .35 : 0) - (rb > 6 ? .25 : 0), x, y);
      for (let q = 0; q < 4; q++) { const fx = dmod(x, cx + FX[q]), fy = dmod(y, cy + FY[q]), rf = Math.hypot(fx, fy); if (rf < 4.2) col = rf < 1.3 ? [236, 206, 110] : fx + fy < 0 ? [150, 176, 206] : [98, 126, 170]; } }
    return col; })); }
/* una pared de papel pintado a z, de a0 a a1 de alto (cm: 2 de serie); o.bruma: cuánto se la come el aire (el cielo de la pradera) */
function casPapelSK(z, a0, a1, cm = 2, o = {}) { casBandaSK(casPatSK('papel', casPapelPintaSK()), z, a0, a1, cm, o); }
/* el rodapié: madera oscura barnizada con sus molduras arriba (un azulejo de 512 × alto/4 px, a 4 cm por píxel) */
function casRodapiePintaSK(alto) { const key = 'roda' + alto; if (CAS_SK[key]) return CAS_SK[key]; const M = CAS_NOGAL_SK, h = Math.round(alto / 4);
  return (CAS_SK[key] = decPixSK(512, h, (x, y) => { const Y = alto - y * 4 - 2, d = alto - Y, per = Math.sin(x * TAU / 512 * 3 + Math.sin(x * TAU / 512) * 2);
    let v = .46 + per * .05 + N2(x * .9, Y * .012 + Math.sin(x * TAU / 512) * 2) * .12 - (Math.abs((Y * .02 + per * 1.4) % 1 - .5) < .03 ? .1 : 0);
    if (d < 14) v = .86 - d * .012; else if (d < 34) v = .3 + (d - 14) * .016; else if (d < 52) v = .7 - (d - 34) * .014; else if (d < 60) v = .22; else if (d < 96) v += .1 - (d - 60) * .004; else if (d < 104) v = .26;
    if (Y < 26) v = Y < 8 ? .14 : .3 + (Y - 8) * .008; return decRampaSK(M, v, x, y); })); }
function casRodapieSK(z, alto, o = {}) { casBandaSK(casPatSK('roda' + alto, casRodapiePintaSK(alto)), z, 0, alto, 4, o); }
/* tablas barnizadas A LO LARGO DE X (cada tabla es un surco de `ancho` cm en z), con la veta como surcos, nudos y juntas. R = {x0, x1, z0, z1};
   se repite en x cada (x1 − x0) (dos copias mezcladas: sin costura). ex(X, Z) → [dv, [r, g, b], mezcla] */
function casTablasPintaSK(R, cm, ancho, ex) { const M = CAS_MADERA_SK, w = Math.round((R.x1 - R.x0) / cm), h = Math.round((R.z1 - R.z0) / cm), per = R.x1 - R.x0;
  const pix = (X, Z, x, y) => { const tb = Math.floor((Z + 9000) / ancho), u = ((Z + 9000) % ancho) / ancho, off = hsh(tb, 3) * 4000, lar = 2600 + hsh(tb, 8) * 1800, vx = ((X + 20000 + off) % lar) / lar, seg = Math.floor((X + 20000 + off) / lar);
    const veta = N2(X * .0016 + seg * 3, (u + tb * 7) * 5.5 + N2(X * .0007, tb) * 2.2), surco = Math.abs(veta - .5) < .035 ? -.16 : Math.abs(veta - .46) < .02 ? .08 : 0;
    const nx = (hsh(tb, seg + 5) - .5) * .6, nz = .2 + hsh(tb + 3, seg) * .6, dn = Math.hypot((vx - .5 - nx) * lar / 150, (u - nz) * ancho / 60), nudo = dn < 1 ? -.3 * (1 - dn) - (Math.abs(dn - .6) < .08 ? .1 : 0) : 0;
    let v = .5 + (hsh(tb, seg) - .5) * .2 + (veta - .5) * .2 + surco + nudo + (u < .5 ? .05 : -.02) - (u < 16 / ancho ? .34 : u < 30 / ancho ? .12 : 0) + (u > 1 - 14 / ancho ? .1 : 0) - (vx < 10 / lar ? .3 : 0);
    const q = ex ? ex(X, Z) : null; if (q) v += q[0]; const c = decRampaSK(M, v, x, y); return q && q[1] ? mixc(c, q[1], q[2]) : c; };
  return decTexSK(decPixSK(w, h, (x, y) => { const X = R.x0 + (x + .5) * cm, Z = R.z1 - (y + .5) * cm; return mixc(pix(X, Z, x, y), pix(X - per, Z, x, y), (X - R.x0) / per); }), cm); }
/* un suelo que se repite a lo ancho: la textura T mide `paso` en x; cubre de z0 a z1 a la altura y */
function casSueloSK(T, paso, x00, z0, z1, y = 0) { const s = PS(z1), xa = CAM.x + (-SW / 2 - CAM.tx) / s, xb = CAM.x + (SW / 2 - CAM.tx) / s, k0 = Math.floor((xa - x00) / paso), k1 = Math.floor((xb - x00) / paso);
  decNitSK(() => { for (let k = k0; k <= k1; k++) negPlanoSK(T, { x0: x00 + k * paso, x1: x00 + (k + 1) * paso, z0, z1 }, y, 10); }); }

/* =====================================================================
   EL CIELO DE LA PRADERA (casCieloSK): la pared del fondo de la habitación, a 140 metros de soldadito (z 14000). Papel pintado con florecitas
   repetidas, comido por el aire; abajo, el RODAPIÉ como una cordillera (1250 de alto); arriba a la izquierda, LA CLARABOYA DEL DESVÁN con la cara
   de porcelana de la Durmiente (del tamaño de una luna: 1550 de ancho) mirando hacia abajo, con UN OJO ABIERTO; y arriba a la derecha, colgando de
   su cable, LA LÁMPARA DEL TECHO, que es el sol.
     la claraboya: centro en (−3100, alto 4300, z 14000), 2640 × 1980. o.ojo 0…1 (de serie 1: abierto), o.cierra (t0: el párpado cae de golpe: CLIC;
       el clic suena en t0), o.abre (t0), o.mira [dx, dy] (−1…1: adónde mira; de serie hacia abajo a la derecha, a la alfombra).
     la lámpara: (2500, alto 4700, z 11000), pantalla de tela con flecos de 1500 de ancho. Encendida con el día (L.dia).
   La cara sale de 27_domino.js (domPorcelanaPintaSK: la misma del final del capítulo 5); si no está, una cara sencilla de respaldo.
   De noche, después del velo, la claraboya da su halo (lo pinta el cierre). De día la cara sigue ahí, más apagada.
   ===================================================================== */
const CAS_CIELO_SK = { Z: 14000, RODA: 1250, CLARA: { x: -3100, alto: 4300, w: 2640, h: 1980 }, LAMP: { x: 2500, alto: 4700, z: 11000, w: 1500, h: 950 } };
function casCieloPintaSK() { if (CAS_SK.cielo) return CAS_SK.cielo; const W6 = 440, H6 = 330, M = CAS_NOGAL_SK;
  /* el hueco de la claraboya: el cielo de fuera, de noche siempre (es el desván), con cuatro estrellas */
  const fondo = decPixSK(W6, H6, (x, y) => { const v = y / H6; if (hsh(x * 3, y * 7) > .9985) return [226, 232, 255]; return mixc([14, 18, 44], [44, 56, 104], clamp(v + (decDitSK(x, y) - .5) * .12)); });
  /* el marco, la cruz de los junquillos y el brillo del cristal */
  const marco = decPixSK(W6, H6, (x, y) => { const e = Math.min(x, W6 - 1 - x, y, H6 - 1 - y), cx = Math.abs(x - W6 / 2), cy = Math.abs(y - H6 / 2);
    if (e < 14) return decRampaSK(M, e < 2 ? .16 : e < 5 ? .7 : e > 11 ? .2 : .46 + N2(x * .05, y * .4) * .1, x, y); if (cx < 3 || cy < 3) return decRampaSK(M, cx < 1 || cy < 1 ? .62 : .3, x, y);
    const d = (x + y * .8) % 190; if (d > 150 && d < 162) return [220, 230, 255, 26]; if (d > 166 && d < 170) return [220, 230, 255, 18]; if (e < 20) return [8, 10, 26, 110 - (e - 14) * 14]; return null; });
  /* la cara de respaldo: un óvalo de porcelana con colorete, un ojo cerrado (una raya con pestañas) y el otro, un hueco */
  let cara = null, P = null; if (typeof domPorcelanaPintaSK === 'function' && typeof DOM_PORC_SK !== 'undefined') { try { P = domPorcelanaPintaSK(); } catch (e) { P = null; } }
  if (!P) cara = decPixSK(300, 336, (x, y) => { const u = (x - 150) / 150, v = (y - 168) / 168, q = 1 - u * u - v * v; if (q <= 0) return null; const ox = x - 207, oy = y - 163; if ((ox / 29) ** 2 + (oy / 21) ** 2 < 1) return null;
    let c = mixc([150, 142, 170], [250, 244, 236], clamp(.35 + Math.sqrt(q) * .7 - u * .12)); if (Math.hypot(Math.abs(x - 150) - 70, y - 215) < 34) c = mixc(c, [236, 150, 150], .4 * (1 - Math.hypot(Math.abs(x - 150) - 70, y - 215) / 34));
    if (Math.abs(y - 166 - ((x - 93) / 29) ** 2 * 8) < 1.6 && Math.abs(x - 93) < 30) c = [70, 44, 52]; if (Math.abs(x - 150) < 16 && Math.abs(y - 252 + ((x - 150) / 16) ** 2 * 5) < 4) c = [176, 50, 70]; return c; });
  const lamp = casLampPintaSK();
  return (CAS_SK.cielo = { fondo, marco, cara, P, W6, H6, lamp, bruma: decLienzoSK(2, 64, (g, w, h) => { const gr = g.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, cssc(CAS_LUZ_SK.BRUMA, .2)); gr.addColorStop(.7, cssc(CAS_LUZ_SK.BRUMA, .34)); gr.addColorStop(1, cssc(CAS_LUZ_SK.BRUMA, .56)); g.fillStyle = gr; g.fillRect(0, 0, w, h); }) }); }
/* la pantalla de la lámpara (150 × 110 px, a 10 cm por píxel): apagada y encendida */
function casLampPintaSK() { const w = 150, h = 110, forma = (x, y) => { const v = y / 84, half = 30 + 44 * Math.pow(clamp(v), .8), dx = Math.abs(x - 75); if (y < 0) return 0; if (y < 84) return dx < half ? 1 : 0; const fl = 84 + 8 + ((x >> 2) % 2 ? 6 : 0) + (hsh(x >> 1, 4) > .5 ? 3 : 0); return dx < 74 && y < fl && x % 2 === 0 ? 2 : 0; };
  const una = on => decPixSK(w, h, (x, y) => { const f = forma(x, y); if (!f) return null; const dx = (x - 75) / 74, v = y / 84, plie = Math.sin(x * .5 + Math.sin(y * .05) * 2) * .5 + .5;
    if (f === 2) return on ? [255, 214, 130] : [96, 60, 44]; if (y < 5 || (y > 78 && y < 84)) return on ? [255, 190, 96] : [88, 44, 34];
    return on ? mixc([255, 176, 84], [255, 250, 214], clamp(.3 + v * .6 - dx * dx * .5 + plie * .16)) : mixc([70, 40, 36], [150, 96, 70], clamp(.36 + plie * .3 - dx * .26 - v * .1)); });
  return { off: una(false), on: una(true) }; }
function casCieloSK(t, L, o = {}) {
  const Q = CAS_CIELO_SK, A = casCieloPintaSK(), z = Q.Z, s = PS(z), yb = PJ(0, 0, z)[1];
  /* el papel, con el aire por delante; la cordillera del rodapié; la tarima hasta la alfombra */
  casPapelSK(z, 0, 30000, 8); ctx.save(); ctx.imageSmoothingEnabled = true; const yt = PJ(0, -6200, z)[1]; ctx.drawImage(A.bruma, -SW / 2 - 2, Math.max(-560, yt), SW + 4, Math.max(1, yb - Math.max(-560, yt))); ctx.restore();
  { const yr = PJ(0, -Q.RODA, z)[1], h = yb - yr, c = (v, q = .42) => cssc(mixc(decRampaSK(CAS_NOGAL_SK, v, 0, 0), CAS_LUZ_SK.BRUMA, q)); ctx.fillStyle = c(.5); ctx.fillRect(-SW / 2 - 2, yr, SW + 4, h + 1);
    ctx.fillStyle = c(.86, .5); ctx.fillRect(-SW / 2 - 2, yr, SW + 4, Math.max(1 / U, h * .016)); ctx.fillStyle = c(.26); ctx.fillRect(-SW / 2 - 2, yr + h * .05, SW + 4, Math.max(1 / U, h * .02)); ctx.fillRect(-SW / 2 - 2, yr + h * .1, SW + 4, Math.max(1 / U, h * .012)); ctx.fillStyle = c(.18, .36); ctx.fillRect(-SW / 2 - 2, yb - h * .035, SW + 4, h * .035 + 1);
    ctx.fillStyle = cssc(mixc([150, 100, 56], CAS_LUZ_SK.BRUMA, .4)); ctx.fillRect(-SW / 2 - 2, yb, SW + 4, 540 - yb); }
  /* la claraboya y la Durmiente */
  { const C = Q.CLARA, k = s * 6, p = PJ(C.x - C.w / 2, -(C.alto + C.h / 2), z), w = C.w * s, h = C.h * s;
    if (p[0] < SW / 2 && p[0] + w > -SW / 2 && p[1] < 520 && p[1] + h > -520) { let ab = clamp(o.ojo ?? 1); if (o.abre != null) { const q = t - o.abre; ab = q < 0 ? 0 : q < .08 ? 1 - Math.pow(1 - q / .08, 2) : 1 + .1 * Math.exp(-(q - .08) * 16) * Math.cos((q - .08) * 42); }
      if (o.cierra != null && t >= o.cierra) { const q = t - o.cierra; ab *= q < .07 ? Math.pow(1 - q / .07, 2) : .06 * Math.exp(-(q - .07) * 14) * Math.abs(Math.cos((q - .07) * 40)); }
      const mira = o.mira || [.5, .85]; ctx.save(); ctx.imageSmoothingEnabled = k * U < 1; ctx.translate(p[0], p[1]); ctx.scale(k, k); ctx.drawImage(A.fondo, 0, 0);
      ctx.translate(94, 14); ctx.scale(.9, .9);
      if (A.P) { const P = A.P, D = DOM_PORC_SK, ox = D.FW / 2 + D.OJO[0], oy = D.FH / 2 + D.OJO[1], gx = Math.round(mira[0] * 6.5), gy = Math.round(mira[1] * 5.5);
        ctx.drawImage(P.globo, ox - D.OW - 1, oy - D.OA - 1); ctx.drawImage(P.iris, ox - P.IR + gx, oy - P.IR + gy); ctx.fillStyle = 'rgba(255,255,255,.92)'; ctx.fillRect(ox - 8, oy - 10, 4, 5); ctx.fillRect(ox - 3, oy - 10, 2, 5);
        ctx.fillStyle = 'rgba(30,26,60,.34)'; ctx.fillRect(ox - D.OW - 1, oy - D.OA - 1, D.OW * 2 + 2, Math.round(7 + (1 - Math.min(1, ab)) * 30)); ctx.drawImage(P.lid, ox - D.OW - 1, Math.round(oy - D.OA - 1 - Math.min(1.1, ab) * (D.OA + D.OB + 2))); ctx.drawImage(P.cara, 0, 0);
        const q = o.cierra != null ? t - o.cierra : -1; if (q >= 0 && q < .3) { const kk = 1 - q / .3, Ld = Math.round(3 + 9 * kk); ctx.fillStyle = `rgba(255,255,255,${kk})`; ctx.fillRect(ox - 6 - Ld, oy + 6, Ld * 2 + 1, 1); ctx.fillRect(ox - 6, oy + 6 - Ld, 1, Ld * 2 + 1); } }
      else { ctx.fillStyle = 'rgb(236,240,244)'; ctx.fillRect(178, 142, 58, 42); ctx.fillStyle = 'rgb(40,70,110)'; ctx.fillRect(196 + mira[0] * 8, 152 + mira[1] * 6, 22, 22); ctx.fillStyle = 'rgb(232,214,208)'; ctx.fillRect(178, 142, 58, Math.round(42 * (1 - Math.min(1, ab)))); ctx.drawImage(A.cara, 0, 0); }
      ctx.setTransform(1, 0, 0, 1, 0, 0); T0(); ctx.translate(p[0], p[1]); ctx.scale(k, k); ctx.drawImage(A.marco, 0, 0);
      /* de día, el desván queda a contraluz: un velo del color de la pared */ if (L.dia > .02) { ctx.fillStyle = cssc([226, 206, 176], .3 * L.dia); ctx.fillRect(14, 14, A.W6 - 28, A.H6 - 28); }
      ctx.restore(); } }
  /* la lámpara del techo (el sol): el cable, la pantalla y la bombilla */
  { const Lm = Q.LAMP, sz = PS(Lm.z), bal = Math.sin(t * .31) * 40, c = PJ(Lm.x + bal, -Lm.alto, Lm.z), top = PJ(Lm.x, -30000, Lm.z), w = Lm.w * sz, h = w * 110 / 150, on = clamp(L.dia);
    if (c[0] - w < SW / 2 && c[0] + w > -SW / 2 && c[1] - h < 520) { ctx.save(); ctx.strokeStyle = 'rgb(70,50,44)'; ctx.lineWidth = Math.max(1 / U, 26 * sz); ctx.beginPath(); ctx.moveTo(top[0], Math.max(-540, top[1])); ctx.lineTo(c[0], c[1] - h * .5); ctx.stroke();
      ctx.imageSmoothingEnabled = w / 150 * U < 1; ctx.drawImage(A.lamp.off, c[0] - w / 2, c[1] - h * .5, w, h); if (on > .01) { ctx.globalAlpha = on; ctx.drawImage(A.lamp.on, c[0] - w / 2, c[1] - h * .5, w, h); ctx.globalAlpha = 1; }
      /* la bombilla, que asoma por debajo, y el filamento que se queda rojo al apagarse */ const rb = w * .09, by = c[1] + h * .3; ctx.fillStyle = cssc(mixc([120, 110, 104], [255, 252, 226], on)); ctx.beginPath(); ctx.arc(c[0], by, rb, 0, TAU); ctx.fill();
      const fil = o.clic != null && t >= o.clic && L.dia < .5 ? clamp(1 - (t - o.clic) / 1.2) : 0; if (fil > 0) { ctx.fillStyle = cssc([255, 120, 50], fil); ctx.fillRect(c[0] - rb * .4, by - rb * .15, rb * .8, rb * .3); }
      if (on > .01) { ctx.globalCompositeOperation = 'lighter'; ctx.imageSmoothingEnabled = true; const R = w * 2.6; ctx.globalAlpha = .62 * on; ctx.drawImage(almBlobSK([255, 220, 160]), c[0] - R, by - R, R * 2, R * 2); const r2 = w * .8; ctx.globalAlpha = .7 * on; ctx.drawImage(almBlobSK([255, 244, 214]), c[0] - r2, by - r2, r2 * 2, r2 * 2); }
      ctx.restore(); } }
}
/* lo que brilla de noche, después del velo: el halo de la claraboya */
function casCieloLuzSK(L) { const C = CAS_CIELO_SK.CLARA; if (L.noche > .02) { casBrilloSK(C.x + 100, -C.alto, CAS_CIELO_SK.Z, 2300, [150, 176, 255], .5 * L.noche); casBrilloSK(C.x + 100, -C.alto, CAS_CIELO_SK.Z, 1050, [214, 226, 255], .34 * L.noche); } }

/* =====================================================================
   1 · LA PRADERA DE ALFOMBRA (casPraderaSK) y 2 · EL CAMPAMENTO DEL REGIMIENTO (casCampamentoSK): EL MISMO MUNDO (el campamento está 36 metros
   a la derecha de donde caen), así que las dos funciones pintan lo mismo y solo cambian los sitios de D.suelo.
   LA ESCALA: SKI mide 158. LA LANA le llega POR LA CINTURA: hebras gruesas (16 de ancho) de 66 de alto (D.alto), con las puntas hasta 76.
   Planta (cm; x a la derecha, z hacia el fondo, y hacia abajo; «alto» = cm por encima del suelo):
     LA TARIMA (tablas barnizadas, la veta como surcos) de z −1450 a 600; LOS FLECOS de la alfombra, tumbados sobre la tarima, de z 400 a 600;
     LA ALFOMBRA de z 600 a 10200 y de x −6000 a 6000: una cenefa (crema, azul, rombos ocre sobre granate, ocre, crema: hasta z 1690) y el campo
       rojo con flores enormes (cada 2400 × 2000) y rombos sueltos: desde dentro, manchas de color. Detrás, tarima hasta la pared del fondo (z 14000).
     DONDE CAEN: SKI (150, 1300), Brusca (−70, 1390), Pliego (340, 1340) (D.suelo). Todos PISAN EL SUELO (y 0): la lana los tapa sola hasta
       la cintura, porque cada fila de hebras se pinta a su z en la lista de profundidad (delante de quien esté más al fondo que ella).
       D.lana(x, z) → el alto de la lana en ese punto (66; 16 donde está pisada; menos donde algo la aplasta).
     LA PATA DE LA SILLA, como una torre: en (−1500, 2300), torneada, 300 de ancho y 3000 de alto hasta el asiento (las otras tres, al fondo).
     EL DEDAL, como un pozo, boca arriba: (760, 1420), 190 de ancho, la boca a 150 de alto (D.dedal).
     UN BOTÓN PERDIDO, de nácar, como un escudo (88 de diámetro), apoyado en las hebras: (−300, 1210) (D.boton). UN ALFILER clavado, con cabeza de
       cristal rojo a 430 de alto: (−640, 1180) (D.alfiler). UNA CERILLA tumbada en las puntas, junto al borde: (−1100, 780) (D.cerilla).
     EL CAMINO DE LA CANICA (la dibuja K3): D.canica(u) → { x, z, alto (del centro), r (190), d (380: el o.d de jugCanicaSK), giro (rad) }, u 0…1,
       de (2700, 2050) a (−2900, 1250): pasa a 390 por detrás de donde están. jugCanicaSK(put_, t, c.x, c.z, { d: c.d, giro: c.giro }).
       EL DEDAL: con o.dedal: false no se pinta el mío (190 de ancho, la boca a 150) y se puede poner jugUtilSK(put_, 'dedal', ...D.dedal) en su sitio. Con o.canica: u la lana SE APLASTA debajo y se va levantando por detrás, y con o.tiembla 0…1
       tiembla toda (el rumor, antes de que llegue).
     EL CAMPAMENTO (centro en x 3600):
       LA CALLE DEL DESFILE: lana pisada (16 de alto: se les ven los pies) de x 1300 a 5600, z 1400…1620 (D.desfile: z 1510).
       EL PATIO DE ARMAS (pisado): x 2500…4700, z 1700…2280. LA FILA DE LA REVISTA: doce sitios, x 3105 + 90·i, z 2080 (D.fila[i]; el de SKI es
         D.filaSki = D.fila[6]). El Coronel pasa por z 1900 (D.revista).
       EL CUARTEL: una caja de zapatos, x 2800…4400, la cara en z 2300, 640 de alto, con su puerta recortada (x 3520…3680), CUARTEL GENERAL
         pintado encima, dos ventanas y la etiqueta de la zapatería. En la cara, EL CLAVO, vacío, con la silueta limpia de la Llave debajo:
         D.clavo = [3180, 360, 2299] (x, alto, z).
       EL TAMBOR de hojalata (2980, 1840), EL CARRO de los parados, una caja de cerillas con ruedas de botón (4300, 1870): D.carro
         { x, z, alto: 96 (el fondo de la caja), pila(i) → [x, alto, z] del i-ésimo soldado tumbado (0…10) } (o.carro: false no lo pinta).
       LAS TIENDAS de papel de periódico doblado (cuatro) y LOS BANDERINES de palillo.
   o: { dia, clic, ojo, cierra, abre, mira (la Durmiente), canica (u), tiembla, dedal (false: sin el mío), aplasta: [{x, z, r, k (0…1: cuánto queda de alto) | t0 (se hunde en
        t0 y se levanta sola en 2 s)}], pisan: [[x, z]…] (alguien anda por ahí: las hebras de al lado se apartan y se mecen), campamento (false: no
        lo pinta), carro, sombras (1), motas (1), items, post, grado }
   D: { fin, luz, luzSK, altoSK → 0, opcSK(x, z, ex), alto (66), lana(x, z), suelo {ski, brusca, pliego…}, pata {x, z, ancho, alto}, dedal {x, z,
        alto, boca [x, alto, z]}, boton [x, alto, z], alfiler {x, z, cabeza [x, alto, z]}, cerilla [x, alto, z], canica(u), claraboya [x, alto, z],
        lampara [x, alto, z], borde (z 600), desfile {x0, x1, z, ancho}, patio {x0, x1, z0, z1}, fila[12], filaSki, revista (z), cuartel {x0, x1,
        z, alto, puerta [x, z]}, clavo [x, alto, z], tambor [x, z], carro {…}, tiendas [[x, z]…], aparte {coronel, ski}, dia (0…1) }
   ===================================================================== */
const CAS_PRA_SK = { X0: -6000, X1: 6000, Z0: 600, Z1: 10200, CEL: 16, PASO: 32, ALTO: 66, TIP: 76, TW: 256, TH: 38, TARIMA: -1448, BRUMA: [206, 172, 150],
  SUELO: { ski: [150, 1300], brusca: [-70, 1390], pliego: [340, 1340] }, PATA: { x: -1500, z: 2300, ancho: 300, alto: 3000, dx: -2400, dz: 2800 }, DEDAL: { x: 760, z: 1420, alto: 150 },
  BOTON: [-300, 52, 1210], ALFILER: { x: -640, z: 1180, dx: 150, alto: 430 }, CERILLA: [-1100, 62, 780], CANICA: { a: [2700, 2050], b: [-2900, 1250], r: 190 },
  PISADO: [{ x0: 1300, x1: 5600, z0: 1400, z1: 1620, k: .22 }, { x0: 2500, x1: 4700, z0: 1700, z1: 2290, k: .22 }, { x0: 2180, x1: 2580, z0: 2380, z1: 2620, k: .3 }, { x0: 1950, x1: 2350, z0: 2830, z1: 3070, k: .3 }, { x0: 4580, x1: 4980, z0: 2400, z1: 2640, k: .3 }, { x0: 4850, x1: 5250, z0: 2860, z1: 3100, k: .3 }],
  CAMP: { x: 3600, CAJA: { x0: 2800, x1: 4400, z0: 2300, z1: 3200, alto: 640 }, CLAVO: [3180, 360], PUERTA: [3600, 160, 230], TAMBOR: [2980, 1840], CARRO: [4300, 1870], FILA: { x0: 3105, paso: 90, z: 2080, n: 12 }, REVISTA: 1900, DESFILE: { x0: 5400, x1: 1500, z: 1510, ancho: 220 },
    TIENDAS: [[2380, 2500], [2150, 2950], [4780, 2520], [5050, 2980]], BANDERINES: [[1620, 1650, 0], [2240, 1650, 1], [2500, 1690, 2], [4700, 1690, 0], [5040, 1650, 1], [5540, 1650, 2], [2500, 2290, 1], [4700, 2290, 2], [1360, 1380, 2]],
    SUELO: { ski: [3360, 1880], brusca: [3180, 1960], pliego: [3520, 1960], coronel: [3640, 1880] }, APARTE: { coronel: [2640, 2000], ski: [2790, 2000] } } };
const casPraBrumaSK = z => Math.pow(clamp((z - 2400) / 7800), 1.25) * .66;
/* el dibujo de la alfombra: (X, Z) → 0 rojo · 1 granate · 2 crema · 3 azul · 4 ocre */
function casPatronSK(X, Z) { const P = CAS_PRA_SK, bz = Z - P.Z0, bx = P.X1 - Math.abs(X), b = Math.min(bz, bx);
  if (b < 130) return 2; if (b < 250) return 3;
  if (b < 870) { const u = (((bz < bx ? X : Z) % 640) + 640) % 640 - 320, d = Math.abs(u) / 300 + Math.abs(b - 560) / 270; return d < .32 ? 2 : d < .66 ? 4 : d < 1 ? 3 : 1; }
  if (b < 980) return 4; if (b < 1090) return 2;
  const fz = Math.round((Z - 3000) / 2000), cx = Math.round((X - (fz & 1 ? 1200 : 0)) / 2400) * 2400 + (fz & 1 ? 1200 : 0), dx = X - cx, dz = (Z - (fz * 2000 + 3000)) * 1.1, r = Math.hypot(dx, dz), an = Math.atan2(dz, dx), pet = 560 + 150 * Math.cos(an * 8);
  if (r < 120) return 4; if (r < 290) return 2; if (r < pet) return r < pet - 120 ? 1 : 3;
  const u2 = (((X + (fz & 1 ? 0 : 1200)) % 2400) + 2400) % 2400 - 1200, d2 = Math.abs(u2) / 250 + Math.abs(dz) / 190; if (d2 < 1) return d2 < .42 ? 2 : 4;
  const v3 = (((Z - 2000) % 2000) + 2000) % 2000 - 1000, u3 = (((X + 600) % 1200) + 1200) % 1200 - 600, d3 = Math.abs(u3) / 110 + Math.abs(v3) / 150; if (d3 < 1) return d3 < .5 ? 4 : 1;
  return 0; }
function casPraderaPintaSK() {
  if (CAS_SK.pra) return CAS_SK.pra; const P = CAS_PRA_SK, C = P.CEL, R = CAS_HEBRA_SK, w = (P.X1 - P.X0) / C, h = (P.Z1 - P.Z0) / C, idx = new Uint8Array(w * h), TW = P.TW, TH = P.TH;
  for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) idx[y * w + x] = casPatronSK(P.X0 + (x + .5) * C, P.Z1 - (y + .5) * C);
  /* la alfombra vista desde arriba: cada píxel es una hebra (16 cm); gastada por sitios, y comida por el aire al fondo */
  const tapiz = decTexSK(decPixSK(w, h, (x, y) => { const Z = P.Z1 - (y + .5) * C, X = P.X0 + (x + .5) * C, v = .36 + (hsh(x, y) - .5) * .3 + (FBM(X * .0012, Z * .0012) - .5) * .24; return mixc(decRampaSK(R[idx[y * w + x]], v, x, y), P.BRUMA, casPraBrumaSK(Z)); }), C);
  /* cada fila de hebras (cada 32 cm): qué color lleva en cada tramo */
  const NJ = Math.floor((P.Z1 - P.Z0) / P.PASO), runs = []; for (let j = 0; j < NJ; j++) { const y = Math.min(h - 1, Math.max(0, Math.floor((P.Z1 - (P.Z0 + j * P.PASO + 8)) / C))), L = []; let prev = -1; for (let x = 0; x < w; x++) { const i = idx[y * w + x]; if (i !== prev) { L.push([P.X0 + x * C, i]); prev = i; } } runs.push(L); }
  /* las hebras de frente (un azulejo de 512 × 76 cm a 2 cm por píxel): cada hebra, un cordón retorcido de 16 de ancho con la punta redonda.
     Dos variantes de pie y una pisada (tumbada y más oscura), por color */
  const hebra = (ramp, va) => decPixSK(TW, TH, (x, y) => { const pis = va === 2, xx = pis ? x + y * .9 : x + (va ? 3 : 0), i = (((Math.floor(xx / 8)) % 32) + 32) % 32, u = ((xx % 8) + 8) % 8, top = Math.floor(hsh(i, 7 + va) * 6) + (u < 1 || u >= 7 ? 2 : u < 2 || u >= 6 ? 1 : 0); if (y < top) return null; const d = y - top;
    let v = .58 + (hsh(i, 3 + va) - .5) * .18 - Math.abs(u - 3) * .045 + (u >= 1 && u < 3 ? .09 : 0) - (u >= 7 ? .22 : 0) - y / TH * .36 + (d < 3 ? .15 : 0) - (((x + y) & 3) === 0 ? .08 : 0); if (pis) v -= .12; return decRampaSK(ramp, v, x, y); });
  const hebras = R.map(r => [hebra(r, 0), hebra(r, 1), hebra(r, 2)]);
  /* los flecos (x −6000…6000 a 6 cm por píxel, 200 de fondo): cordones crema tumbados sobre la tarima, con su nudo junto a la alfombra */
  const flecos = decTexSK(decPixSK(2000, 34, (x, y) => { const i = Math.floor(x / 4), u = x % 4, lar = 22 + Math.floor(hsh(i, 2) * 11), des = Math.round(Math.sin(i * .7) * 1.2 * (y / 34)); if (y > lar || ((x + des) % 4) === 3) return null;
    if (y < 3) return decRampaSK(R[2], .3 + (u === 1 ? .3 : 0), x, y); return decRampaSK(R[2], .52 + (hsh(i, 5) - .5) * .2 + (u === 0 ? .14 : u === 2 ? -.14 : 0) - y / 34 * .1 + (((x + y) & 3) === 0 ? -.08 : 0), x, y); }), 6);
  /* la tarima de delante (x se repite cada 6144; z −1448…600 a 8 cm por píxel), con la sombra del borde de la alfombra */
  const tarima = casTablasPintaSK({ x0: 0, x1: 6144, z0: P.TARIMA, z1: P.Z0 }, 8, 620, (X, Z) => [Z > 380 ? -.16 * clamp((Z - 380) / 60) : 0]);
  return (CAS_SK.pra = { tapiz, runs, NJ, hebras, flecos, tarima, cosas: casCosasPintaSK() }); }
/* las cosas de la pradera y del campamento (sprites) */
function casCosasPintaSK() { const MN = CAS_NOGAL_SK, AC = CAS_ACERO_SK, K = {};
  /* la pata torneada de la silla (3 cm por píxel; 396 × 3000): el pie de bola, anillos, la caña que engorda y el dado de arriba */
  { const PR = [[0, 96], [40, 138], [110, 150], [180, 130], [215, 100], [250, 126], [275, 126], [300, 98], [420, 108], [900, 132], [1500, 146], [1850, 136], [1900, 160], [1940, 160], [1975, 124], [2020, 164], [2075, 164], [2100, 190], [3000, 190]];
    const rad = h => { let i = 0; while (i < PR.length - 2 && h > PR[i + 1][0]) i++; const a = PR[i], b = PR[i + 1]; return lerp(a[1], b[1], sm((h - a[0]) / (b[0] - a[0]))); };
    K.pata = decSprSK(decPixSK(132, 1000, (x, y) => { const h = 3000 - y * 3 - 1.5, r = rad(h), dx = (x - 66) * 3 + 1.5; if (Math.abs(dx) > r) return null; const nx = dx / r, dado = h > 2100, pend = (rad(h + 6) - rad(h - 6)) / 12;
      let v = dado ? .5 + (nx > .72 ? -.2 : nx < -.9 ? .16 : 0) + N2(x * .5, h * .004) * .1 : .46 + nx * .2 - nx * nx * .34 + (Math.abs(nx - .42) < .07 ? .26 : 0) + (Math.abs(nx + .7) < .05 ? .07 : 0) - pend * .2 + N2(x * .35 + Math.sin(h * .003) * 3, h * .006) * .1;
      if (Math.abs(nx) > .95) v -= .2; if (dado && Math.abs(h - 2104) < 4) v = .2; return decRampaSK(MN, v + clamp((h - 600) / 2400) * -.1, x, y); }), 3, .5); }
  /* el dedal, boca arriba (2 cm por píxel; 200 × 168): hoyuelos abajo, la banda lisa, el labio y la boca oscura */
  K.dedal = decSprSK(decPixSK(100, 84, (x, y) => { const h = 168 - y * 2 - 1, dx = (x - 50) * 2 + 1, hw = 80 + 14 * clamp(h / 150) + (h > 136 && h < 152 ? 4 : 0), enBoca = ((dx / 94) ** 2 + ((h - 150) / 15) ** 2) < 1;
      if (h > 150 && !enBoca) return null; if (h <= 150 && Math.abs(dx) > hw) return null; const nx = dx / hw;
      if (enBoca && h > 144 - (1 - (dx / 94) ** 2) * 6) { const dentro = ((dx / 86) ** 2 + ((h - 150) / 11) ** 2) < 1; return dentro ? (h > 152 ? decRampaSK(AC, .34 + nx * .12, x, y) : [16, 16, 24]) : decRampaSK(AC, .9 - Math.abs(nx) * .3, x, y); }
      let v = .5 - nx * .16 - nx * nx * .3 + (Math.abs(nx + .38) < .13 ? .3 : 0) + (Math.abs(nx - .62) < .04 ? .18 : 0);
      if (h < 100) { const th = Math.asin(clamp(nx, -1, 1)), fi = Math.floor(h / 12), uu = (th * 4.4 + (fi & 1) * .5) % 1, hu = (h % 12) / 12, d = Math.hypot(((uu + 1) % 1 - .5) * 1.5, hu - .5); if (d < .32) v += hu > .5 ? -.26 : .12; } else if (Math.abs(h - 106) < 2 || Math.abs(h - 132) < 2) v -= .22; else if (h > 136) v += .14;
      const c = decRampaSK(AC, v, x, y); return h < 46 ? mixc(c, [150, 40, 40], .3 * (1 - h / 46)) : c; }), 2, .5);
  /* el botón de nácar (2 cm por píxel; 88 de diámetro), un poco de canto */
  K.boton = decSprSK(decPixSK(46, 40, (x, y) => { const dx = (x - 22.5) / 22, dy = (y - 19.5) / 19, r = Math.hypot(dx, dy); if (r > 1) return null; for (let q = 0; q < 4; q++) if (Math.hypot(x - 22.5 - (q & 1 ? 5 : -5), y - 19.5 - (q & 2 ? 4.4 : -4.4)) < 2.2) return [30, 14, 20];
      const iris = Math.sin(Math.atan2(dy, dx) * 2 + r * 4); let c = mixc([236, 228, 214], iris > 0 ? [214, 226, 240] : [244, 218, 212], Math.abs(iris) * .6); c = shc(c, r > .86 ? -.3 : r > .7 ? .12 : r < .46 ? -.1 : 0); return shc(c, (-dx - dy) * .1); }), 2, .5);
  /* la cerilla (2 cm por píxel; 560 × 30) */
  K.cerilla = decSprSK(decPixSK(280, 15, (x, y) => { if (x > 252) { const r = Math.hypot((x - 266) / 14, (y - 7) / 7.5); return r < 1 ? mixc([120, 24, 30], [214, 70, 60], clamp(.7 - r * .5 + (y < 6 ? .3 : 0))) : null; } if (y < 3 || y > 11) return null; return decRampaSK(CAS_HEBRA_SK[2], .62 + (y < 5 ? .2 : y > 9 ? -.24 : 0) + N2(x * .06, y) * .1, x, y); }), 2, .5);
  /* la caja de zapatos (2 cm por píxel; 1600 × 640): cartón, la tapa encima, la puerta y dos ventanas recortadas, CUARTEL GENERAL a brocha, la
     etiqueta de la zapatería, y el clavo con la silueta limpia de la Llave */
  { const CT = CAS_CARTON_SK, c = decPixSK(800, 320, (x, y) => { const X = x * 2 + 1, Y = 640 - y * 2 - 1, dp = X - 800;
      if (Math.abs(dp) < 80 && (Y < 190 || Math.hypot(dp, Y - 190) < 80)) return Y < 6 ? [60, 30, 24] : [16, 12, 12];                                   /* la puerta */
      for (const vx of [120, 1450]) if (Math.abs(X - vx) < 55 && Math.abs(Y - 390) < 55) return Math.abs(X - vx) > 49 || Math.abs(Y - 390) > 49 ? decRampaSK(CT, .2, x, y) : [22, 16, 16];   /* las ventanas */
      const ond = Math.abs((Y * .5 + Math.sin(X * .01) * 2) % 6 - 3) < .7 ? -.05 : 0; let v = .56 + ond + N2(X * .01, Y * .01) * .12 + (hsh(x, y) - .5) * .06 - (Y < 30 ? (30 - Y) * .008 : 0);
      if (Y > 548) { v += .08 + (Y < 556 ? -.3 : 0) + (Y > 632 ? .14 : 0); if (Math.abs(X - 800) < 70 && Y > 574 && Y < 616) return decRampaSK(CAS_HEBRA_SK[2], .7 + (hsh(x, y) - .5) * .1, x, y); }                /* la tapa y su etiqueta */
      if (Math.abs(dp) < 88 && (Y < 198 || Math.hypot(dp, Y - 190) < 88)) v -= .2;                                                                       /* el canto del recorte */
      /* la etiqueta de la zapatería */ if (X > 1100 && X < 1400 && Y > 300 && Y < 540) { const e = Math.min(X - 1100, 1400 - X, Y - 300, 540 - Y); if (e < 6) return [150, 40, 40]; if (Y > 500) return [150, 40, 40]; return decRampaSK(CAS_HEBRA_SK[2], .82 + (hsh(x, y) - .5) * .08, x, y); }
      /* la silueta de la Llave (más limpia: ahí no dio el polvo) debajo del clavo: el ojo de mariposa, la caña y los dientes */
      { const kx = X - 380, ky = Y; const ojo = (Math.hypot((Math.abs(kx) - 26) / 30, (ky - 300) / 36) < 1 && Math.hypot((Math.abs(kx) - 26) / 14, (ky - 300) / 18) > 1), cana = Math.abs(kx) < 9 && ky > 130 && ky < 270, dientes = kx > 0 && kx < 40 && ((ky > 136 && ky < 156) || (ky > 170 && ky < 184));
        if (ojo || cana || dientes) v += .16; if (Math.hypot(kx, ky - 360) < 7) return Math.hypot(kx + 2, ky - 362) < 3 ? [214, 214, 220] : [70, 70, 80]; if (Math.abs(kx - 3) < 3 && ky < 356 && ky > 344) return [50, 40, 36]; }
      return decRampaSK(CT, v, x, y); });
    const g = c.getContext('2d'); if (typeof pxText === 'function') { pxText(g, 'CUARTEL GENERAL', 800 / 2 - 15 * 9, 320 - 290 / 2 - 34, 3, 'rgb(120,28,30)'); pxText(g, 'CALZADOS', 558, 56, 2, 'rgb(60,40,36)'); pxText(g, 'N.º 38', 578, 82, 2, 'rgb(150,40,40)'); pxText(g, 'LA LLAVE', 164, 262, 1, 'rgb(70,50,40)'); }
    /* el zapato de la etiqueta, a línea */ g.strokeStyle = 'rgb(60,40,36)'; g.lineWidth = 2; g.beginPath(); g.moveTo(566, 126); g.lineTo(566, 108); g.quadraticCurveTo(590, 104, 604, 118); g.quadraticCurveTo(640, 122, 686, 130); g.quadraticCurveTo(694, 138, 686, 142); g.lineTo(566, 142); g.closePath(); g.stroke(); g.fillStyle = 'rgb(60,40,36)'; g.fillRect(566, 142, 22, 6);
    K.caja = decTexSK(c, 2); }
  /* una tienda de papel de periódico doblado (2 cm por píxel; 380 × 300) */
  K.tienda = decSprSK(decPixSK(190, 150, (x, y) => { const Y = 150 - y, dx = Math.abs(x - 95), lim = 95 * (1 - Y / 150); if (dx > lim) return null; const der = x > 95, boca = dx < 26 * (1 - Y / 96) && Y < 96; if (boca) return [26, 20, 22];
      let v = (der ? .56 : .86) + (hsh(x, y) - .5) * .06 - (lim - dx < 1.5 ? .3 : 0); const lin = ((Y + (der ? 2 : 0)) % 7) < 2 && hsh(Math.floor((x + (der ? -1 : 1) * Y * .6) / 3), Math.floor(Y / 7)) > .28 && dx > 30 && lim - dx > 8, tit = Y > 96 && Y < 108 && lim - dx > 10 && dx > 6;
      if (lin) v -= .34; if (tit && hsh(x >> 2, 3) > .2) v -= .5; return decRampaSK([[60, 56, 54], [120, 114, 104], [176, 168, 150], [214, 206, 184], [236, 230, 210]], v, x, y); }), 2, .5);
  /* el tambor de hojalata litografiada (2 cm por píxel; 176 × 136): aros dorados, triángulos rojos y azules, la pintura saltada y dos cerillas de baquetas */
  K.tambor = decSprSK(decPixSK(88, 68, (x, y) => { const Y = 136 - y * 2 - 1, dx = (x - 44) * 2 + 1, nx = dx / 84; if (Y > 122) { const e = (dx / 84) ** 2 + ((Y - 122) / 13) ** 2; if (e > 1) return null; return e > .84 ? decRampaSK(CAS_LATON_SK, .7, x, y) : mixc([206, 196, 170], [236, 228, 204], clamp(.5 - nx * .4)); }
      if (Math.abs(dx) > 84 || Y < 4 - (1 - nx * nx) * 4) return null; const som = -nx * .16 - nx * nx * .3 + (Math.abs(nx + .4) < .1 ? .22 : 0); if (Y > 106 || Y < 18) return decRampaSK(CAS_LATON_SK, .56 + som + (Y % 6 < 2 ? -.12 : 0), x, y);
      const th = Math.asin(clamp(nx, -1, 1)) * 2.4, u = ((th % 1) + 1) % 1, tri = Math.abs(u - .5) * 2 < (Y - 18) / 88; if (hsh(x * 3, y * 5) > .965 || (hsh(x >> 2, y >> 2) > .93 && Y < 50)) return decRampaSK(CAS_ACERO_SK, .4 + som, x, y);
      return shc(tri ? [172, 38, 40] : (Math.floor(th) & 1 ? [36, 70, 122] : [226, 214, 176]), som * 1.2); }), 2, .5);
  /* el carro de los parados: el cajón de una caja de cerillas sobre cuatro botones (2 cm por píxel; 380 × 150) */
  K.carro = decSprSK(decPixSK(190, 75, (x, y) => { const X = x * 2 + 1, Y = 150 - y * 2 - 1; for (const wx of [78, 302]) { const r = Math.hypot(X - wx, Y - 46); if (r < 46) { if (Math.hypot(Math.abs(X - wx) - 9, Math.abs(Y - 46) - 9) < 5) return [20, 14, 16]; return shc(wx < 100 ? [36, 70, 122] : [172, 38, 40], r > 38 ? -.3 : r > 30 ? .16 : (X - wx - Y + 46) * -.004); } }
      if (X > 26 && X < 354 && Y > 58 && Y < 144) { const e = Math.min(X - 26, 354 - X, Y - 58, 144 - Y); if (Y > 132) return decRampaSK(CAS_CARTON_SK, .2, x, y); return e < 5 ? decRampaSK(CAS_CARTON_SK, .8, x, y) : mixc(decRampaSK(CAS_CARTON_SK, .56 + N2(X * .02, Y * .1) * .1, x, y), [46, 70, 130], Math.abs(Y - 100) < 22 && X > 50 && X < 330 ? .7 : 0); }
      if (X <= 26 && Math.abs(Y - 96 - (26 - X) * .5) < 4) return decRampaSK(CAS_HEBRA_SK[2], .5, x, y); return null; }), 2, .5);
  return K; }
function casPraderaSK(put_, t, o = {}) {
  const P = CAS_PRA_SK, A = casPraderaPintaSK(), K = A.cosas, L = casLuzSK(t, o), Cm = P.CAMP, camp = o.campamento !== false, temb = clamp(o.tiembla ?? 0), FK = FOC * CAM.zoom, kS = o.sombras ?? 1;
  lightsBegin(); T0(); casCieloSK(t, L, o);
  /* la tarima de delante, los flecos y la alfombra vista desde arriba (a la altura de las puntas) */
  const dentro = CAM.y > -(P.ALTO + 8);
  if (CAM.z < P.Z0 - 20) { casSueloSK(A.tarima, 6144, 0, P.TARIMA, P.Z0); decNitSK(() => negPlanoSK(A.flecos, { x0: P.X0, x1: P.X1, z0: 400, z1: 604 }, -3, 6)); }
  if (!dentro) decNitSK(() => negPlanoSK(A.tapiz, { x0: P.X0, x1: P.X1, z0: P.Z0, z1: P.Z1 }, -(P.ALTO - 4), 8)); else { const yh = PJ(0, 0, P.Z1)[1]; ctx.fillStyle = cssc(CAS_HEBRA_SK[0][1]); ctx.fillRect(-SW / 2 - 2, yh, SW + 4, 540 - yh); }
  /* lo pisado (se ve más oscuro desde arriba) */
  const zonas = camp ? P.PISADO : []; if (!dentro) for (const q of zonas) decPolySK([[q.x0, -(P.ALTO - 5), q.z1], [q.x1, -(P.ALTO - 5), q.z1], [q.x1, -(P.ALTO - 5), q.z0], [q.x0, -(P.ALTO - 5), q.z0]], 'rgba(34,6,12,.36)');
  /* lo que aplasta la lana: la canica (con su estela, que se va levantando) y lo que diga la escena */
  const circ = [], CN = P.CANICA, canica = u => { const x = lerp(CN.a[0], CN.b[0], u), z = lerp(CN.a[1], CN.b[1], u); return { x, z, r: CN.r, d: CN.r * 2, alto: CN.r, giro: -u * Math.hypot(CN.b[0] - CN.a[0], CN.b[1] - CN.a[1]) / CN.r }; };
  if (o.canica != null) for (let i = 0; i < 7; i++) { const u = o.canica - i * .04; if (u < -.02 || u > 1.05) continue; const c = canica(u); circ.push({ x: c.x, z: c.z, r: CN.r * (1 - i * .06), k: .2 + i * .12 }); }
  for (const c of o.aplasta || []) { const k = c.t0 != null ? (t < c.t0 ? 1 : lerp(.2, 1, sm((t - c.t0 - .25) / 1.9))) : c.k ?? .3; if (k < .97) circ.push({ x: c.x, z: c.z, r: c.r ?? 90, k }); }
  const VACIO = [], cortes = z => { let Ls = null; for (const q of zonas) if (z >= q.z0 && z <= q.z1) (Ls || (Ls = [])).push([q.x0, q.x1, q.k]); for (const c of circ) { const dz = Math.abs(z - c.z); if (dz < c.r) { const w = Math.sqrt(c.r * c.r - dz * dz); (Ls || (Ls = [])).push([c.x - w, c.x + w, c.k]); } }
    if (!Ls) return VACIO; if (Ls.length === 1) return Ls; const xs = [...new Set(Ls.flatMap(q => [q[0], q[1]]))].sort((a, b) => a - b), R = []; for (let i = 0; i < xs.length - 1; i++) { const m = (xs[i] + xs[i + 1]) / 2; let k = 1; for (const q of Ls) if (m > q[0] && m < q[1] && q[2] < k) k = q[2]; if (k < 1) R.push([xs[i], xs[i + 1], k]); } return R; };
  const lana = (x, z) => { if (x < P.X0 || x > P.X1 || z < P.Z0 || z > P.Z1) return 0; let k = 1; for (const q of zonas) if (x >= q.x0 && x <= q.x1 && z >= q.z0 && z <= q.z1) k = Math.min(k, q.k); for (const c of circ) if (Math.hypot(x - c.x, z - c.z) < c.r) k = Math.min(k, c.k); return P.ALTO * k; };
  /* LAS FILAS DE HEBRAS: una cada 32 cm cerca, cada 64, 128 y 256 más lejos; cada una en su z de la lista. De cada fila solo se pinta la tira que
     asoma por encima de la fila de delante (y entera si la de delante está pisada o la cámara está metida en la lana) */
  const fila = (j, z, s, ys, yBot, a, pzs) => { const xa = Math.max(P.X0, CAM.x + (-SW / 2 - 4 - CAM.tx) / s), xb = Math.min(P.X1, CAM.x + (SW / 2 + 4 - CAM.tx) / s); if (xb <= xa) return;
    ctx.save(); ctx.imageSmoothingEnabled = s * 2 * U < .9; if (a < 1) ctx.globalAlpha = a; const off = ((j * 197) % 512) + Math.sin(t * .9 + j * 1.7) * 1.6 + temb * Math.sin(t * 43 + j * 2.4) * 3.5, va = j & 1, runs = A.runs[j];
    const trozo = (x0, x1, k) => { const hp = P.TIP * k * s, yt = ys - hp - (k < 1 ? 0 : temb * Math.abs(Math.sin(t * 31 + j)) * 2 * s), vis = k < 1 ? 1 : clamp((yBot - yt) / hp), sh = Math.max(1, Math.ceil(P.TH * vis)), dh = sh * 2 * k * s; if (yt > 520 || yt + dh < -520) return;
      let r = 0; for (let X = x0; X < x1 - .01;) { while (r < runs.length - 1 && runs[r + 1][0] <= X) r++; const fin = Math.min(x1, r < runs.length - 1 ? runs[r + 1][0] : 1e9), uu = (((X - off) % 512) + 512) % 512, u = uu > 511.99 ? 0 : uu, Xe = Math.min(fin, X + 512 - u);
        ctx.drawImage(A.hebras[runs[r][1]][k < .7 ? 2 : va], u / 2, 0, Math.max(.5, (Xe - X) / 2), sh, (X - CAM.x) * s + CAM.tx, yt, (Xe - X) * s + .7 / U, dh); X = Xe; } };
    if (!pzs.length) trozo(xa, xb, 1); else { let X = xa; for (const [p0, p1, k] of pzs) { if (p1 <= X || p0 >= xb) continue; if (p0 > X) trozo(X, p0, 1); trozo(Math.max(X, p0), Math.min(xb, p1), k); X = Math.min(xb, p1); } if (X < xb) trozo(X, xb, 1); }
    ctx.restore(); };
  { let prevTop = 1e9, sPrev = 1, prevEntera = true; const j0 = Math.max(0, Math.ceil((CAM.z + 40 - P.Z0) / P.PASO));
    for (let j = j0; j < A.NJ; j++) { const z = P.Z0 + j * P.PASO, d = z - CAM.z, lim = (j & 7) === 0 ? 7600 : (j & 3) === 0 ? 3700 : (j & 1) === 0 ? 1800 : 850; if (d > 7600) break; if (d > lim) continue;
      const s = FK / d, ys = CAM.ty - CAM.y * s, yt = ys - P.TIP * s, a = clamp((lim - d) / (lim * .16)) * clamp((d - 40) / 110) * (1 - clamp(casPraBrumaSK(z) * 1.5)); if (a < .03 || ys < -520) continue; if (yt > 520) { prevTop = yt; sPrev = s; prevEntera = false; continue; }
      const pzs = cortes(z), yBot = prevEntera || dentro ? ys : Math.min(ys, prevTop + 15 * sPrev); put_(z + .2, () => fila(j, z, s, ys, yBot, a, pzs)); prevTop = yt; sPrev = s; prevEntera = pzs.length > 0 || a < .95; } }
  /* las hebras sueltas que se apartan y se mecen donde anda alguien */
  for (const [wx, wz] of o.pisan || []) for (let i = 0; i < 10; i++) { const lado = i & 1 ? 1 : -1, x = wx + lado * (22 + (i >> 1) * 13 + hsh(i, 3) * 6), z = wz + [-14, 12, -30, 26, 4][i >> 1], ang = lado * (.34 - (i >> 1) * .05 + .16 * Math.sin(t * 7 + i * 1.3));
    put_(z + .1, () => { if (z - CAM.z < 30) return; const s = PS(z), p = PJ(x, 0, z), col = casPatronSK(x, z); ctx.save(); ctx.imageSmoothingEnabled = false; ctx.translate(p[0], p[1]); ctx.rotate(ang); ctx.drawImage(A.hebras[col][0], ((i * 5) % 30) * 8, 0, 8, P.TH, -8 * s, -P.TIP * s, 16 * s, P.TIP * s); ctx.restore(); }); }
  /* las sombras largas (de día, las de la lámpara: hacia la izquierda y hacia la cámara; de noche, las de la luna: hacia la derecha) */
  const sombra = (x, z, ancho, largo, alto = P.ALTO - 3) => { for (const [dx, dz, a] of [[-.8, -.6, .3 * L.dia], [.72, -.69, .18 * L.noche]]) { if (a * kS < .02) continue; const px = -dz * ancho / 2, pz = dx * ancho / 2, tx = x + dx * largo, tz = z + dz * largo;
      put_(Math.min(z, tz) - ancho / 2 - 1, () => decPolySK([[x - px, -alto, z - pz], [x + px, -alto, z + pz], [tx + px * .8, -alto, tz + pz * .8], [tx - px * .8, -alto, tz - pz * .8]], `rgba(${dx < 0 ? '40,6,14' : '6,8,30'},${a * kS})`)); } };
  /* LA SILLA: la pata de delante, las otras tres al fondo y el asiento allá arriba */
  { const T = P.PATA, legs = [[T.x, T.z, 1], [T.x + T.dx, T.z, 1], [T.x, T.z + T.dz, .5], [T.x + T.dx, T.z + T.dz, .5]];
    for (const [x, z, k] of legs) { put_(z, () => { if (z - CAM.z < 60) return; decBillSK(K.pata, x, 0, z); const nb = casPraBrumaSK(z) * .8; if (nb > .03) { const a = PJ(x - 200, -T.alto, z), b = PJ(x + 200, 0, z); ctx.fillStyle = cssc(P.BRUMA, nb); ctx.fillRect(a[0], a[1], b[0] - a[0], b[1] - a[1]); } }); if (k === 1) sombra(x, z, 250, 2700); }
    put_(T.z + T.dz + 200, () => { const y = -T.alto, x0 = T.x + T.dx - 200, x1 = T.x + 200, z0 = T.z - 200, z1 = T.z + T.dz + 200; if (z0 - CAM.z < 40) return; decPolySK([[x0, y, z1], [x1, y, z1], [x1, y, z0], [x0, y, z0]], 'rgb(30,16,12)'); });
    put_(T.z - 201, () => { if (T.z - 200 - CAM.z < 40) return; casRectSK(T.x + T.dx - 200, T.x + 200, T.alto, T.alto + 420, T.z - 200, 'rgb(70,38,22)'); casRectSK(T.x + T.dx - 200, T.x + 200, T.alto, T.alto + 26, T.z - 200, 'rgb(38,20,14)'); casRectSK(T.x + T.dx - 200, T.x + 200, T.alto + 396, T.alto + 420, T.z - 200, 'rgb(112,66,38)'); }); }
  /* el dedal, el botón, el alfiler y la cerilla */
  { const Dd = P.DEDAL; if (o.dedal !== false) put_(Dd.z, () => decBillSK(K.dedal, Dd.x, 0, Dd.z)); sombra(Dd.x, Dd.z, 170, 330);
    const B = P.BOTON; put_(B[2], () => decBillSK(K.boton, B[0], -(B[1] - 38), B[2]));
    const Al = P.ALFILER; put_(Al.z, () => { if (Al.z - CAM.z < 30) return; const s = PS(Al.z), a = PJ(Al.x, 0, Al.z), b = PJ(Al.x + Al.dx, -Al.alto, Al.z), r = 27 * s; ctx.save(); ctx.lineCap = 'round'; ctx.strokeStyle = 'rgb(96,102,118)'; ctx.lineWidth = Math.max(1.4 / U, 9 * s); ctx.beginPath(); ctx.moveTo(a[0], a[1]); ctx.lineTo(b[0], b[1]); ctx.stroke(); ctx.strokeStyle = 'rgb(226,230,238)'; ctx.lineWidth = Math.max(.6 / U, 3 * s); ctx.beginPath(); ctx.moveTo(a[0] - 2 * s, a[1]); ctx.lineTo(b[0] - 2 * s, b[1]); ctx.stroke();
      ctx.fillStyle = 'rgb(150,22,34)'; ctx.beginPath(); ctx.arc(b[0], b[1], r, 0, TAU); ctx.fill(); ctx.fillStyle = 'rgb(214,54,60)'; ctx.beginPath(); ctx.arc(b[0] - r * .18, b[1] - r * .18, r * .7, 0, TAU); ctx.fill(); ctx.fillStyle = 'rgba(255,236,230,.9)'; ctx.fillRect(b[0] - r * .5, b[1] - r * .55, r * .34, r * .28); ctx.restore(); }); sombra(Al.x + 40, Al.z, 22, 520);
    const Ce = P.CERILLA; put_(Ce[2], () => decBillSK(K.cerilla, Ce[0], -(Ce[1] - 14), Ce[2])); }
  /* EL CAMPAMENTO */
  const carro = { x: Cm.CARRO[0], z: Cm.CARRO[1], alto: 96, largo: 300, pila: i => [Cm.CARRO[0], 100 + (i >> 1) * 34, Cm.CARRO[1] + (i & 1 ? 24 : -24)] };
  if (camp && CAM.x + (SW / 2 - CAM.tx) / (FK / Math.max(200, 1700 - CAM.z)) > 1200) { const Cj = Cm.CAJA;
    put_(Cj.z1, () => { if (Cj.z0 - CAM.z < 30) return; if (CAM.x < Cj.x0) decPolySK([[Cj.x0, -Cj.alto, Cj.z1], [Cj.x0, -Cj.alto, Cj.z0], [Cj.x0, 0, Cj.z0], [Cj.x0, 0, Cj.z1]], cssc(CAS_CARTON_SK[1])); if (CAM.x > Cj.x1) decPolySK([[Cj.x1, -Cj.alto, Cj.z0], [Cj.x1, -Cj.alto, Cj.z1], [Cj.x1, 0, Cj.z1], [Cj.x1, 0, Cj.z0]], cssc(CAS_CARTON_SK[2]));
      if (CAM.y < -Cj.alto) decPolySK([[Cj.x0, -Cj.alto, Cj.z1], [Cj.x1, -Cj.alto, Cj.z1], [Cj.x1, -Cj.alto, Cj.z0], [Cj.x0, -Cj.alto, Cj.z0]], cssc(CAS_CARTON_SK[4])); decNitSK(() => vplane(K.caja, [Cj.x0, Cj.z0], [Cj.x1, Cj.z0], -Cj.alto, 0)); });
    sombra(Cj.x0 + 300, Cj.z0 + 300, 600, 900, P.ALTO * .22 + 1); sombra(Cj.x1 - 500, Cj.z0 + 100, 1000, 700, P.ALTO * .22 + 1);
    for (const [x, z] of Cm.TIENDAS) { put_(z, () => decBillSK(K.tienda, x, 0, z)); sombra(x, z, 300, 380, 22); }
    { const [x, z] = Cm.TAMBOR; put_(z, () => { decBillSK(K.tambor, x, 0, z); if (z - CAM.z < 30) return; const s = PS(z); ctx.save(); ctx.lineCap = 'round'; for (const sg of [-1, 1]) { const a = PJ(x + sg * 14, -134, z), b = PJ(x + sg * 104, -160 - sg * 8, z); ctx.strokeStyle = 'rgb(226,206,160)'; ctx.lineWidth = Math.max(1 / U, 7 * s); ctx.beginPath(); ctx.moveTo(a[0], a[1]); ctx.lineTo(b[0], b[1]); ctx.stroke(); ctx.fillStyle = 'rgb(172,44,44)'; ctx.beginPath(); ctx.arc(b[0], b[1], 8 * s, 0, TAU); ctx.fill(); } ctx.restore(); }); sombra(x, z, 150, 200, 16); }
    if (o.carro !== false) { put_(carro.z, () => decBillSK(K.carro, carro.x, 0, carro.z)); sombra(carro.x, carro.z, 300, 180, 16); }
    /* los banderines de palillo */
    for (const [x, z, c] of Cm.BANDERINES) put_(z, () => { if (z - CAM.z < 30) return; const s = PS(z), a = PJ(x, 0, z), b = PJ(x + 8, -330, z), on = Math.sin(t * 2.2 + x * .01), col = [[172, 38, 40], [36, 70, 122], [214, 164, 64]][c]; ctx.strokeStyle = 'rgb(214,190,140)'; ctx.lineWidth = Math.max(1 / U, 6 * s); ctx.beginPath(); ctx.moveTo(a[0], a[1]); ctx.lineTo(b[0], b[1]); ctx.stroke();
      ctx.fillStyle = cssc(col); ctx.beginPath(); ctx.moveTo(b[0], b[1] + 6 * s); ctx.lineTo(b[0] + 110 * s, b[1] + (38 + on * 10) * s); ctx.lineTo(b[0] + 4 * s, b[1] + 70 * s); ctx.closePath(); ctx.fill(); ctx.fillStyle = cssc(shc(col, -.25)); ctx.beginPath(); ctx.moveTo(b[0] + 50 * s, b[1] + (22 + on * 5) * s); ctx.lineTo(b[0] + 110 * s, b[1] + (38 + on * 10) * s); ctx.lineTo(b[0] + 50 * s, b[1] + (54 + on * 5) * s); ctx.closePath(); ctx.fill(); }); }
  /* el polvo del aire, en la luz */
  if ((o.motas ?? 1) > 0) almMotasSK(put_, t, { x0: CAM.x - 1500, x1: CAM.x + 1500, y0: -700, y1: -70, z0: CAM.z + 200, z1: CAM.z + 3200 }, { n: Math.round(70 * (o.motas ?? 1)), col: L.dia > .5 ? [255, 232, 190] : [186, 206, 255], tam: 1.6, sem: 8, cerca: 5 });
  const fin = casCierreSK(o, L, { vig: .66, luces: () => casCieloLuzSK(L) });
  const luz = () => ({ k: lerp(.34, .8, L.dia), col: L.col }), F = Cm.FILA, filaS = Array.from({ length: F.n }, (_, i) => [F.x0 + F.paso * i, F.z]), CL = CAS_CIELO_SK;
  const D = { fin, luz, dia: L.dia, altoSK: () => 0, alto: P.ALTO, lana, canica, suelo: o._camp ? Cm.SUELO : P.SUELO, caen: P.SUELO, borde: P.Z0,
    pata: { x: P.PATA.x, z: P.PATA.z, ancho: P.PATA.ancho, alto: P.PATA.alto }, dedal: { x: P.DEDAL.x, z: P.DEDAL.z, alto: P.DEDAL.alto, boca: [P.DEDAL.x, P.DEDAL.alto, P.DEDAL.z] }, boton: P.BOTON, alfiler: { x: P.ALFILER.x, z: P.ALFILER.z, cabeza: [P.ALFILER.x + P.ALFILER.dx, P.ALFILER.alto, P.ALFILER.z] }, cerilla: P.CERILLA,
    claraboya: [CL.CLARA.x, CL.CLARA.alto, CL.Z], lampara: [CL.LAMP.x, CL.LAMP.alto, CL.LAMP.z],
    desfile: Cm.DESFILE, patio: P.PISADO[1], fila: filaS, filaSki: filaS[6], revista: Cm.REVISTA, cuartel: { x0: Cm.CAJA.x0, x1: Cm.CAJA.x1, z: Cm.CAJA.z0, alto: Cm.CAJA.alto, puerta: [Cm.PUERTA[0], Cm.CAJA.z0] }, clavo: [Cm.CLAVO[0], Cm.CLAVO[1], Cm.CAJA.z0 - 1],
    tambor: Cm.TAMBOR, carro, tiendas: Cm.TIENDAS, aparte: Cm.APARTE, campSuelo: Cm.SUELO };
  D.opcSK = (x, z, ex) => ({ y: 0, luz: 1, borde: { col: L.col, a: .22 + .16 * L.dia, lado: 'arriba' }, sombraCol: L.sombra, sombraA: lana(x, z) > 30 ? 0 : .4, ...ex });
  return decConItemsSK(D, put_, t, o);
}
function casCampamentoSK(put_, t, o = {}) { return casPraderaSK(put_, t, { ...o, _camp: true }); }

/* =====================================================================
   3 · LA ESCALERA Y EL MONTAPLATOS (casEscaleraSK). «La escalera es una pared»: siete escalones de 520 de alto (tres SKIs y pico) que suben
   hacia el fondo, con su alfombrilla roja de varillas de latón, del piso de abajo al rellano de arriba (alto 3640). A la izquierda, en el
   hueco, EL MONTAPLATOS de Serrín: una cesta de mimbre colgada de un cordel que pasa por un carrete de hilo enganchado a la viga del techo.
   Planta (cm; x a la derecha, z hacia el fondo; «alto» = cm por encima del suelo de abajo):
     EL SUELO DE ABAJO (tablas barnizadas), alto 0, de z −2000 a 5360 y de x −6000 a 6000.
     LA ESCALERA, de x −1500 a 1500: el escalón k (0…6) tiene la tabica en z 2600 + 460·k, de alto 520·k a 520·(k+1), y la huella encima.
       El 6 es el rellano. D.escalon(k) → { z0, z1, alto }. LA ALFOMBRILLA: x −700…700. Los costados (zancas) en x ±1500, con una moldura por
       escalón: «pisos» que pasan por detrás de la cesta cuando sube.
     LA PARED DE ABAJO (papel pintado y rodapié) en z 5360, de alto 0 a 3440; encima, el canto del forjado (3440…3640).
     EL RELLANO DE ARRIBA, alto 3640, de z 5360 a 7800 y de x −6000 a 6000. Al fondo (z 7800) la pared de arriba, con LA PUERTA DE LA CORTE
       (x −120…120, 420 de alto) y, delante, EL SITIO DEL TENTETIESO (0, 7440) (D.tentetieso). D.llegada: donde se bajan de la cesta.
     EL MONTAPLATOS: la cesta (680 × 400, borde a 110 de alto) en x −2300, z 5100 (a 260 del canto del rellano). Su suelo va de alto 0 (al pie)
       a 3640 (a ras del rellano): D.cestaAlto(u). El carrete (radio 76) cuelga de la viga del techo en (−2224, alto 6600, z 5100): por su
       izquierda baja el cordel de la cesta (a las cuatro esquinas por un aro) y por su derecha el de tirar, que baja hasta la soga de Serrín.
       Dentro: D.cesta = { x, z, alto, ski, brusca, pliego, serrin [x, z] (de pie en el suelo de la cesta: o.y = alto, que ya da D.opcSK),
       serrinDir (−1: mira a la izquierda, con la soga 49 cm por delante, en x −2149: R.soga de jugSerrinSK), soga (x) }.
       Serrín: jugSerrinSK(put_, t, ...D.cesta.serrin, { ...D.opcSK(...D.cesta.serrin), dir: -1, anim: 'tira' }) (D.opcSK ya da o.y = el suelo de la cesta).
       Al pie, antes de subir, D.suelo = { ski, brusca, pliego } en el suelo de abajo, delante de la cesta.
   o: { dia, clic, u (0…1: el viaje; de serie 0), dir (1 sube, −1 baja: el sentido en que gira el carrete y tiembla la cuerda; de serie 1),
        cesta (false: sin cesta ni cordeles), cuerdas (false: sin cordeles), serrin: false (no dibuja la soga de tirar: la pone jugSerrinSK),
        motas, items, post, grado }
   D: { fin, luz, luzSK, opcSK(x, z, ex) (con y = el alto del suelo en ese punto: escalón, rellano o cesta), altoSK(x, z), alto (3640),
        escalon(k), cestaAlto(u), cesta {…}, suelo {…}, llegada {…}, rellano {z0, z1, alto}, puerta [x, alto, z], tentetieso [x, z], polea [x, alto, z],
        viga (alto), dia }
   ===================================================================== */
const CAS_ESC_SK = { X0: -1500, X1: 1500, N: 7, H: 520, RUN: 460, ZE: 2600, ZL: 5360, ZW: 7800, LOSA: 200, ALFOMBRA: 700, PUERTA: { x: 0, w: 240, h: 420 },
  CESTA: { x: -2300, z: 5100, w: 680, d: 400, borde: 110 }, CARRETE: { r: 76, alto: 6600 }, VIGA: 6900, SUELO: { ski: [-1950, 4560], brusca: [-2250, 4680], pliego: [-1700, 4620] },
  LLEGADA: { ski: [-2150, 5600], brusca: [-2450, 5700], pliego: [-1850, 5660] }, TENTE: [0, 7440] };
function casEscPintaSK() { if (CAS_SK.esc) return CAS_SK.esc; const Q = CAS_ESC_SK, MN = CAS_NOGAL_SK, MD = CAS_MADERA_SK, PAJA = [[96, 64, 26], [140, 100, 44], [182, 140, 70], [214, 178, 104], [236, 210, 146]];
  /* la tabica (256 × 260 px a 2 cm por píxel; se repite a lo ancho): madera barnizada con la veta horizontal, el bocel de la huella arriba y su sombra */
  const tabica = decPixSK(256, Q.H / 2, (x, y) => { const Y = y * 2, per = Math.sin(x * TAU / 256 * 2 + Math.sin(y * .03) * 1.6);
    let v = .5 + N2(x * .02, y * .12 + per) * .16 + (Math.abs((y * .09 + per * .8) % 1 - .5) < .04 ? -.12 : 0) - (x % 128 === 0 ? .26 : 0);
    if (Y < 22) v = .78 - Y * .006 + (Y < 4 ? .1 : 0); else if (Y < 34) v = .16 + (Y - 22) * .02; else if (Y > Q.H - 16) v -= .16; return decRampaSK(MD, v, x, y); });
  /* la cesta de mimbre (2 cm por píxel; 680 × 110 + el borde de rollo): por fuera (de frente) y por dentro (la pared de atrás, en sombra) */
  const mimbre = (dentro) => decPixSK(Q.CESTA.w / 2, Q.CESTA.borde / 2 + 6, (x, y) => { const Y = y - 6, w = Q.CESTA.w / 2;
    if (Y < 0) { const r = Math.abs(Y + 3) / 3.2; return decRampaSK(PAJA, (dentro ? .46 : .74) - r * .36 + (((x + y * 2) >> 1) % 4 === 0 ? -.16 : 0), x, y); }
    const est = x % 9 < 2, fila = Y >> 2, enc = ((x / 9 | 0) + fila) & 1, u = (x % 9) / 9;
    let v = est ? .3 : .6 + (enc ? .14 : -.06) - Math.abs((Y % 4) - 1.5) * .06 + (hsh(x, Y) - .5) * .1 - (u < .3 && !enc ? .1 : 0); if (x < 3 || x > w - 4) v -= .18; if (Y > Q.CESTA.borde / 2 - 4) v -= .2;
    return decRampaSK(PAJA, dentro ? v * .62 : v, x, y); });
  /* la puerta de la Corte (2 cm por píxel; 240 × 420 con el marco): crema con cuarterones, el arco de medio punto, el pomo de latón */
  const P = Q.PUERTA, pw = P.w / 2 + 16, ph = P.h / 2 + 8, puerta = decPixSK(pw, ph, (x, y) => { const cx = pw / 2, X = x - cx, Y = ph - y, ra = pw / 2, enArco = Y > ph - ra ? Math.hypot(X, Y - (ph - ra)) < ra : Math.abs(X) < ra; if (!enArco) return null;
    const ri = ra - 8, dentro = Y > ph - ra ? Math.hypot(X, Y - (ph - ra)) < ri : Math.abs(X) < ri; if (!dentro || Y < 2) return decRampaSK(MN, .62 + (Math.abs(X) > ra - 3 ? -.3 : 0) + N2(x * .3, y * .3) * .1, x, y);
    const CR = [[120, 104, 84], [176, 160, 132], [214, 202, 174], [234, 226, 202], [246, 242, 226]], cua = (x0, x1, y0, y1) => X > x0 && X < x1 && Y > y0 && Y < y1, borde = (x0, x1, y0, y1) => cua(x0, x1, y0, y1) && !cua(x0 + 4, x1 - 4, y0 + 4, y1 - 4);
    let v = .62 + N2(x * .1, y * .02) * .08 - (Math.abs(X) < 1 ? .3 : 0); for (const [x0, x1, y0, y1] of [[-50, -6, 14, 90], [6, 50, -0 + 14, 90], [-50, -6, 104, 176], [6, 50, 104, 176]]) { if (borde(x0, x1, y0, y1)) v = Y < (y0 + y1) / 2 && X > (x0 + x1) / 2 ? .9 : .36; }
    if (Math.hypot(X - 40, Y - 100) < 6) return decRampaSK(CAS_LATON_SK, .8 - Math.hypot(X - 37, Y - 103) * .1, x, y); if (Math.abs(X - 40) < 3 && Math.abs(Y - 88) < 4) return [40, 30, 20]; return decRampaSK(CR, v, x, y); });
  const tablas = casTablasPintaSK({ x0: 0, x1: 6144, z0: 0, z1: 2048 }, 8, 512);
  return (CAS_SK.esc = { tabica, patT: null, dentro: mimbre(true), fuera: mimbre(false), puerta: decSprSK(puerta, 2, .5), tablas }); }
/* el suelo de tablas de un piso entero: la misma textura (6144 × 2048) repetida en x y en z */
function casTablasSueloSK(T, x00, z0, z1, y = 0) { for (let zz = Math.floor(z0 / 2048) * 2048; zz < z1; zz += 2048) { const a = Math.max(z0, zz), b = Math.min(z1, zz + 2048); if (b - CAM.z < 14 || b <= a) continue;
  const s = PS(b), xa = CAM.x + (-SW / 2 - CAM.tx) / s, xb = CAM.x + (SW / 2 - CAM.tx) / s, k0 = Math.floor((xa - x00) / 6144), k1 = Math.floor((xb - x00) / 6144);
  decNitSK(() => { for (let k = k0; k <= k1; k++) negPlanoSK(T, { x0: x00 + k * 6144, x1: x00 + (k + 1) * 6144, z0: zz, z1: zz + 2048 }, y, 10); }); } }
/* un cordel de (x, a0) a (x2, a1) en el plano z (alto en cm), con su grosor */
function casCuerdaSK(x, a0, x2, a1, z, ancho = 7, col = 'rgb(214,196,160)') { if (z - CAM.z < 20) return; const s = PS(z), p = PJ(x, -a0, z), q = PJ(x2, -a1, z); ctx.strokeStyle = col; ctx.lineWidth = Math.max(1 / U, ancho * s); ctx.beginPath(); ctx.moveTo(p[0], p[1]); ctx.lineTo(q[0], q[1]); ctx.stroke(); }
function casEscaleraSK(put_, t, o = {}) {
  const Q = CAS_ESC_SK, A = casEscPintaSK(), L = casLuzSK(t, o), C = Q.CESTA, R = Q.CARRETE, top = Q.N * Q.H, kS = clamp(.55 + .45 * L.dia);
  const escalon = k => ({ z0: Q.ZE + k * Q.RUN, z1: k < Q.N - 1 ? Q.ZE + (k + 1) * Q.RUN : Q.ZW, alto: (k + 1) * Q.H });
  const cestaAlto = u => top * clamp(u), u = clamp(o.u ?? 0), B = cestaAlto(u), dir = o.dir === -1 ? -1 : 1;
  const altoSK = (x, z) => { if (Math.abs(x - C.x) < C.w / 2 && Math.abs(z - C.z) < C.d / 2 && o.cesta !== false) return B; if (z >= Q.ZL - .5) return top; if (x > Q.X0 && x < Q.X1 && z >= Q.ZE) return Math.min(Q.N, Math.floor((z - Q.ZE) / Q.RUN) + 1) * Q.H; return 0; };
  fill(cssc(mixc([40, 26, 20], [20, 22, 40], L.noche))); lightsBegin(); T0();
  /* la pared de arriba (con la puerta y el rodapié) y la viga del techo */
  put_(Q.ZW + 10, () => { casPapelSK(Q.ZW, top, top + 8000, 2); casBandaSK(casPatSK('roda300', casRodapiePintaSK(300)), Q.ZW, top, top + 300, 4); decBillSK(A.puerta, Q.PUERTA.x, -top, Q.ZW - 1);
    if (Q.ZW - CAM.z > 20) { const a = PJ(-6000, -top, Q.ZW), b = PJ(6000, -top, Q.ZW); ctx.fillStyle = 'rgba(30,14,10,.4)'; ctx.fillRect(a[0], a[1] - 18 * PS(Q.ZW), b[0] - a[0], 18 * PS(Q.ZW)); } });
  /* el rellano (la huella del escalón 6 y el suelo de arriba de lado a lado) */
  put_(Q.ZW + 5, () => { if (CAM.y < -top) casTablasSueloSK(A.tablas, 0, Q.ZL, Q.ZW, -top); else decPolySK([[-6000, -top, Q.ZW], [6000, -top, Q.ZW], [6000, -top, Q.ZL], [-6000, -top, Q.ZL]], 'rgb(60,34,20)'); });
  /* la pared de abajo (z 5360) y el canto del forjado */
  put_(Q.ZL + 2, () => { casPapelSK(Q.ZL, 0, top - Q.LOSA, 2, { x0: 37 }); casRodapieSK(Q.ZL, 260); casRectSK(-6000, 6000, top - Q.LOSA, top, Q.ZL, 'rgb(84,48,28)'); casRectSK(-6000, 6000, top - 30, top, Q.ZL, 'rgb(150,100,60)'); casRectSK(-6000, 6000, top - Q.LOSA, top - Q.LOSA + 24, Q.ZL, 'rgb(40,22,14)');
    if (L.dia > .02) casBandaSK(casPatSK('sombraEsc', decLienzoSK(4, 64, (g, w, h) => { const gr = g.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, 'rgba(30,12,8,.55)'); gr.addColorStop(1, 'rgba(30,12,8,0)'); g.fillStyle = gr; g.fillRect(0, 0, w, h); })), Q.ZL, top - Q.LOSA - 1100, top - Q.LOSA, 1100 / 64); });
  /* el suelo de abajo */
  put_(Q.ZL + 1, () => { if (CAM.y < 0) casTablasSueloSK(A.tablas, 0, -2000, Q.ZL, 0); });
  /* LOS ESCALONES: huella y tabica, con la alfombrilla y su varilla; los costados con sus molduras (los «pisos») */
  const madera = (v, d = 0) => cssc(shc(decRampaSK(CAS_MADERA_SK, v, 0, 0), d)), rojo = [150, 26, 34];
  for (let k = 0; k < Q.N; k++) { const E = escalon(k), a0 = k * Q.H, a1 = E.alto;
    if (k < Q.N - 1) put_(E.z0 + 1, () => { if (CAM.y > -a1) return; const y = -a1; decPolySK([[Q.X0, y, E.z1], [Q.X1, y, E.z1], [Q.X1, y, E.z0], [Q.X0, y, E.z0]], madera(.62, -.05 * L.noche));
      decPolySK([[-Q.ALFOMBRA, y - .5, E.z1], [Q.ALFOMBRA, y - .5, E.z1], [Q.ALFOMBRA, y - .5, E.z0], [-Q.ALFOMBRA, y - .5, E.z0]], cssc(rojo)); decPolySK([[-Q.ALFOMBRA + 40, y - 1, E.z1], [Q.ALFOMBRA - 40, y - 1, E.z1], [Q.ALFOMBRA - 40, y - 1, E.z0], [-Q.ALFOMBRA + 40, y - 1, E.z0]], 'rgb(176,40,44)');
      decPolySK([[Q.X0, y - 1, E.z0 + 40], [Q.X1, y - 1, E.z0 + 40], [Q.X1, y - 1, E.z0], [Q.X0, y - 1, E.z0]], madera(.86)); });
    put_(E.z0, () => { if (E.z0 - CAM.z < 20) return; casBandaSK(casPatSK('tabica', A.tabica), E.z0, a0, a1, 2, { xa: Q.X0, xb: Q.X1, x0: k * 61 });
      casRectSK(-Q.ALFOMBRA, Q.ALFOMBRA, a0, a1 - 18, E.z0 - .5, cssc(shc(rojo, -.18))); casRectSK(-Q.ALFOMBRA + 40, Q.ALFOMBRA - 40, a0, a1 - 30, E.z0 - .5, 'rgb(150,30,38)'); casRectSK(-Q.ALFOMBRA + 56, Q.ALFOMBRA - 56, a0 + 30, a1 - 50, E.z0 - .5, 'rgba(214,164,64,.3)');
      /* la varilla de latón en el rincón de abajo, con sus dos grapas */ casRectSK(-Q.ALFOMBRA - 50, Q.ALFOMBRA + 50, a0 + 6, a0 + 30, E.z0 - 1, 'rgb(196,150,58)'); casRectSK(-Q.ALFOMBRA - 50, Q.ALFOMBRA + 50, a0 + 22, a0 + 28, E.z0 - 1, 'rgb(250,226,150)');
      for (const sx of [-1, 1]) casRectSK(sx * (Q.ALFOMBRA + 50) - 24, sx * (Q.ALFOMBRA + 50) + 24, a0, a0 + 40, E.z0 - 1.2, 'rgb(120,86,30)'); });
    for (const lado of [-1, 1]) put_(E.z0 - .6, () => { const x = lado < 0 ? Q.X0 : Q.X1; if (lado < 0 ? CAM.x > x : CAM.x < x) return; const z1 = Math.min(E.z1, Q.ZL), z0 = Math.max(E.z0, CAM.z + 15); if (z1 <= z0) return;
      decPolySK([[x, 0, z0], [x, 0, z1], [x, -a1, z1], [x, -a1, z0]], madera(.34, -.1)); decPolySK([[x, -a1 + 70, z0], [x, -a1 + 70, z1], [x, -a1, z1], [x, -a1, z0]], madera(.18));
      decPolySK([[x, -a1 + 4, z0], [x, -a1 + 4, z1], [x, -a1, z1], [x, -a1, z0]], madera(.8));
      for (let m = 0; m <= k; m++) { const ya = -m * Q.H; if (m > 0) { decPolySK([[x, ya + 14, z0], [x, ya + 14, z1], [x, ya, z1], [x, ya, z0]], madera(.12)); decPolySK([[x, ya, z0], [x, ya, z1], [x, ya - 8, z1], [x, ya - 8, z0]], madera(.62)); }
        const ym = ya - Q.H / 2; if (m < k) decPolySK([[x, ym + 120, z0 + 40], [x, ym + 120, z1 - 40], [x, ym - 120, z1 - 40], [x, ym - 120, z0 + 40]], madera(.3, -.14)); }
      if (k === 0 || E.z0 > CAM.z + 15) decPolySK([[x, 0, E.z0], [x, 0, E.z0 + 14], [x, -a1, E.z0 + 14], [x, -a1, E.z0]], madera(.12)); }); }
  /* LA VIGA, EL CARRETE Y LOS CORDELES; LA CESTA */
  const xr = C.x + R.r, aro = B + C.borde + 420, serrin = [C.x + 200, C.z + 80], soga = serrin[0] - 49;
  put_(C.z + 300, () => { casRectSK(-6000, 6000, Q.VIGA, Q.VIGA + 460, C.z + 300, 'rgb(62,36,22)'); casRectSK(-6000, 6000, Q.VIGA, Q.VIGA + 30, C.z + 300, 'rgb(34,18,12)'); casRectSK(-6000, 6000, Q.VIGA + 420, Q.VIGA + 460, C.z + 300, 'rgb(110,70,40)'); });
  put_(C.z + 220, () => { if (C.z - CAM.z < 30) return; const s = PS(C.z), c = PJ(xr, -R.alto, C.z), r = R.r * s, giro = -dir * B / R.r; ctx.save();
    casCuerdaSK(xr, R.alto, xr, Q.VIGA, C.z, 10, 'rgb(110,110,120)'); ctx.lineWidth = Math.max(1 / U, 8 * s); ctx.strokeStyle = 'rgb(140,140,150)'; ctx.beginPath(); ctx.arc(c[0], c[1] - r * 1.25, r * .3, PI * .1, PI * 1.9); ctx.stroke();
    ctx.fillStyle = cssc(decRampaSK(CAS_MADERA_SK, .62, 0, 0)); ctx.beginPath(); ctx.arc(c[0], c[1], r * 1.18, 0, TAU); ctx.fill(); ctx.fillStyle = 'rgb(160,30,40)'; ctx.beginPath(); ctx.arc(c[0], c[1], r, 0, TAU); ctx.fill();
    ctx.strokeStyle = 'rgba(90,10,20,.7)'; ctx.lineWidth = Math.max(1 / U, 3 * s); for (let i = 0; i < 9; i++) { ctx.beginPath(); ctx.arc(c[0], c[1], r * (.3 + i * .08), giro + i, giro + i + 2.2); ctx.stroke(); }
    ctx.fillStyle = cssc(decRampaSK(CAS_MADERA_SK, .44, 0, 0)); ctx.beginPath(); ctx.arc(c[0], c[1], r * .34, 0, TAU); ctx.fill(); ctx.fillStyle = 'rgb(26,16,12)'; ctx.beginPath(); ctx.arc(c[0], c[1], r * .14, 0, TAU); ctx.fill();
    ctx.fillStyle = 'rgba(255,240,200,.5)'; ctx.beginPath(); ctx.arc(c[0] + Math.cos(giro) * r * .8, c[1] + Math.sin(giro) * r * .8, r * .07, 0, TAU); ctx.fill(); ctx.restore(); });
  if (o.cesta !== false) { const ex = Math.sin(t * 1.7) * (u > .001 && u < .999 ? 1 : .25), x0 = C.x - C.w / 2, x1 = C.x + C.w / 2, zf = C.z - C.d / 2, zb = C.z + C.d / 2, pared = (S, z) => { if (z - CAM.z < 20) return; const s = PS(z), p = PJ(x0, -(B + C.borde + 12), z); ctx.save(); ctx.imageSmoothingEnabled = s * 2 * U < 1; ctx.drawImage(S, p[0], p[1], C.w * s, (C.borde + 12) * s); ctx.restore(); };
    if (o.cuerdas !== false) { put_(C.z + 210, () => { ctx.save(); casCuerdaSK(C.x + ex, aro + 40, C.x, R.alto, C.z, 9); if (o.serrin !== false) casCuerdaSK(soga, B + 160, xr + R.r, R.alto, C.z, 9, 'rgb(196,176,140)');
        for (const [cx, cz] of [[x0 + 30, zb], [x1 - 30, zb]]) casCuerdaSK(cx, B + C.borde, C.x + ex, aro, cz, 6); const p = PJ(C.x + ex, -aro, C.z), s = PS(C.z); ctx.strokeStyle = 'rgb(150,150,160)'; ctx.lineWidth = Math.max(1 / U, 6 * s); ctx.beginPath(); ctx.arc(p[0], p[1], 22 * s, 0, TAU); ctx.stroke(); ctx.restore(); });
      put_(zf - 2, () => { ctx.save(); for (const cx of [x0 + 30, x1 - 30]) casCuerdaSK(cx, B + C.borde, C.x + ex, aro, zf, 6); ctx.restore(); }); }
    put_(zb, () => { if (CAM.y < -B) decPolySK([[x0, -B, zb], [x1, -B, zb], [x1, -B, zf], [x0, -B, zf]], 'rgb(84,56,26)'); pared(A.dentro, zb); });
    /* los costados de mimbre (por dentro o por fuera, según de qué lado esté la cámara) */
    put_(zb - 1, () => { for (const x of [x0, x1]) { if (zf - CAM.z < 20) continue; const fuera = (x === x0) === (CAM.x < x0) || (x === x1 && CAM.x > x1); decPolySK([[x, -B, zb], [x, -B, zf], [x, -B - C.borde, zf], [x, -B - C.borde, zb]], fuera ? 'rgb(176,134,64)' : 'rgb(110,76,34)');
      decPolySK([[x, -B - C.borde + 8, zb], [x, -B - C.borde + 8, zf], [x, -B - C.borde - 10, zf], [x, -B - C.borde - 10, zb]], 'rgb(196,156,84)'); } });
    put_(zf - 1, () => { pared(A.fuera, zf); if (B > 30 && zf - CAM.z > 20) { const p = PJ(x0, -B, zf), q = PJ(x1, -B - 14, zf); ctx.fillStyle = 'rgb(70,44,20)'; ctx.fillRect(p[0], q[1], q[0] - p[0], p[1] - q[1]); } });
    if (B < 4 && L.dia > .1) put_(zf - 3, () => decPolySK([[x0 - 30, -.5, zb], [x1 + 30, -.5, zb], [x1 + 60, -.5, zf - 60], [x0 + 10, -.5, zf - 60]], `rgba(30,12,8,${.3 * L.dia})`)); }
  if ((o.motas ?? 1) > 0) almMotasSK(put_, t, { x0: CAM.x - 1500, x1: CAM.x + 1500, y0: CAM.y - 700, y1: CAM.y + 500, z0: CAM.z + 300, z1: CAM.z + 3000 }, { n: Math.round(50 * (o.motas ?? 1)), col: L.dia > .5 ? [255, 232, 190] : [186, 206, 255], tam: 1.6, sem: 11, cerca: 4 });
  const fin = casCierreSK(o, L, { vig: .7 }), luz = () => ({ k: lerp(.3, .74, L.dia) * kS, col: L.col });
  const D = { fin, luz, dia: L.dia, altoSK, alto: top, escalon, cestaAlto, rellano: { z0: Q.ZL, z1: Q.ZW, alto: top }, puerta: [Q.PUERTA.x, top, Q.ZW], tentetieso: Q.TENTE, polea: [xr, R.alto, C.z], viga: Q.VIGA,
    cesta: { x: C.x, z: C.z, alto: B, ski: [C.x - 170, C.z - 30], brusca: [C.x - 20, C.z + 70], pliego: [C.x + 150, C.z - 90], serrin, serrinDir: -1, soga }, suelo: Q.SUELO, llegada: Q.LLEGADA };
  D.opcSK = (x, z, ex) => ({ y: altoSK(x, z), luz: 1, borde: { col: L.col, a: .2 + .16 * L.dia, lado: 'arriba' }, sombraCol: L.sombra, sombraA: .36, ...ex });
  return decConItemsSK(D, put_, t, o);
}
/* el encuadre e SUBIDO `alto` cm (la cámara y el punto que se encuadra): el plano fijo de la cesta que sube con ella.
   camSet(casCamSK(casSubeSK(CAS_ENC_SK.escalera.cesta, D.cestaAlto(u)))) */
function casSubeSK(e, alto) { return [e[0], e[1], e[2], e[3] - alto, e[4], e[5], e[6] - alto, e[7] || 0]; }

/* =====================================================================
   4 · EL SALÓN DE TÉ (casSalonSK). Aquí la escala es la de las muñecas (miden como SKI): una mesa larga puesta con todo (mantel de puntilla,
   tazas con su rosa, tetera, pastas de escayola y dos candeleros), doce sillas al otro lado de la mesa (las doce muñecas miran a cámara), la
   cabecera de la Marquesa a la izquierda, la silla de SKI en la esquina, la de Pliego, y al fondo la pared de papel pintado (cada rosa, como la
   cabeza de SKI), la puerta, la ventana con sus cortinas de retales, el reloj de pared parado (las cuatro y veinte) y la vitrina con EL COJÍN
   DE TERCIOPELO, vacío y roído.
   Planta (cm; x a la derecha, z hacia el fondo; alto = cm sobre el suelo):
     EL SUELO (tablas finas) de z −1500 a 1500 y de x −1800 a 1800. LA PARED DEL FONDO en z 1500 (rodapié de 34, cornisa a 760).
     LA PUERTA (abierta, a oscuras: el rellano) x −1640…−1420, 330 de alto (D.puerta [x, z] es el umbral). D.entrada { ski, brusca, pliego }:
       donde se quedan al entrar («No se quede en la puerta»).
     LA MESA: x −1000…1000, z 760…1040, el tablero a 54 de alto (D.mesa); el mantel cae por delante hasta 8, con puntilla.
     LAS DOCE SILLAS, detrás de la mesa: D.sillas[i] = [x, z, dir] (x −880 + 160·i, z 1130): el formato de jugCorteSK (sitios), con
       D.asiento = 41.6 (o.asiento de jugMunecaSK). Los respaldos asoman por encima de las cabezas.
     LA CABECERA de la Marquesa: D.marquesa = [−1150, 900, 1] (un sillón de respaldo alto, de perfil, mirando a la mesa).
     LA SILLA DE SKI, en la esquina de delante, junto a ella: D.ski = [−830, 650, −1] (sentado: o.y = D.asiento; de pie al lado: D.skiPie).
       Le llega la mano de la Marquesa (están a 320). LA SILLA DE PLIEGO: D.pliego = [330, 650, −1].
     EN LA MESA (alto 54): D.tazas[i] (la de cada muñeca), D.tazaSki, D.tazaMarquesa, D.tetera, D.pastas [[x, alto, z]…], D.servilleta (la de
       SKI: se la come Brusca), D.velas [[x, alto de la llama, z]…]. Con o.tazaSki / o.tetera / o.servilleta en false no se pintan esas, y con
       o.vajilla: false ninguna (para poner las de K3: jugUtilSK(put_, 'taza' | 'tetera' | 'pastas' | 'servilleta', x, z, { y: alto }) en esos sitios).
     LA VENTANA x −900…−500, de 200 a 470 de alto (de día, la luz ámbar del cuarto grande; de noche, azul y la cara de la claraboya).
     EL RELOJ parado: D.reloj = [560, 430, 1499]. LA VITRINA: x 1150…1550, 420 de alto, z 1380…1500; EL COJÍN en la balda del medio:
       D.cojin = [1350, 172, 1381] (en el cristal). o.cojin: false lo quita (si la escena pone el de K3).
   o: { dia, clic, vajilla, tazaSki, tetera, servilleta, cojin, velas (1: encendidas; 0 apagadas), puerta (0…1: la luz del rellano por la puerta), motas, items, post, grado }
   D: { fin, luz, luzSK, opcSK(x, z, ex), mesa {x0, x1, z0, z1, alto}, asiento, sillas[12], marquesa, ski, skiPie, pliego, entrada, puerta,
        tazas[12], tazaSki, tazaMarquesa, tetera, pastas, servilleta, velas, reloj, vitrina {x0, x1, z0, z1, alto}, cojin, ventana [x, alto, z], dia }
   ===================================================================== */
const CAS_SAL_SK = { X0: -1800, X1: 1800, Z0: -1500, ZW: 1500, ALTO: 760, MESA: { x0: -1000, x1: 1000, z0: 760, z1: 1040, alto: 54 }, SILLAS: { x0: -880, paso: 160, z: 1130 }, ASIENTO: 41.6,
  PUERTA: { x0: -1640, x1: -1420, alto: 330 }, VENTANA: { x0: -900, x1: -500, a0: 200, a1: 470 }, RELOJ: [560, 430], VITRINA: { x0: 1150, x1: 1550, z0: 1380, alto: 420 },
  MARQUESA: [-1150, 900, 1], SKI: [-830, 650, -1], PLIEGO: [330, 650, -1], ENTRADA: { ski: [-1430, 1250], brusca: [-1560, 1330], pliego: [-1300, 1300] } };
function casSalPintaSK() { if (CAS_SK.sal) return CAS_SK.sal; const Q = CAS_SAL_SK, MN = CAS_NOGAL_SK, MD = CAS_MADERA_SK, PORC = [[150, 146, 160], [200, 198, 206], [232, 230, 234], [248, 246, 242]], ORO = CAS_LATON_SK, K = {};
  /* el mantel por delante: la caída con su puntilla de festón y calados (1 cm por píxel; 2040 × 50) */
  K.mantel = decSprSK(decPixSK(2040, 50, (x, y) => { const fes = 38 + Math.round(6 * Math.abs(Math.sin(x * PI / 34))); if (y > fes) return null; const calado = y > 30 && y < fes - 3 && Math.hypot(((x % 34) - 17) / 5, (y - 33) / 3) < 1;
    if (calado) return null; const pun = y > 26; let v = pun ? .7 + (((x + y) & 3) === 0 ? -.2 : 0) + (y === 27 ? -.25 : 0) : .82 - y * .006 + (Math.sin(x * .07) > .96 ? -.14 : 0) + (hsh(x >> 1, y >> 1) - .5) * .05;
    return decRampaSK([[150, 140, 124], [200, 190, 170], [230, 222, 204], [246, 240, 226]], v, x, y); }), 1, .5);
  /* la taza con su plato (1 cm por píxel; 22 × 14): porcelana, una rosa, el filo de oro; la tetera (36 × 30); el plato de pastas; el candelero */
  K.taza = decSprSK(decPixSK(22, 14, (x, y) => { if (y >= 11) { const dx = Math.abs(x - 11); return dx < 11 - (y - 11) ? decRampaSK(PORC, y === 11 ? .9 : .5, x, y) : null; } const dx = x - 9;
    if (x >= 16 && x <= 19 && y >= 3 && y <= 8 && !(x >= 17 && x <= 18 && y >= 4 && y <= 7)) return decRampaSK(PORC, .7, x, y); if (Math.abs(dx) > 7 - (y > 7 ? (y - 7) * .7 : 0) || y < 2) return null;
    if (y === 2) return decRampaSK(ORO, .8, x, y); if (Math.hypot(dx + 1, y - 6) < 2.2) return [200, 70, 96]; return decRampaSK(PORC, .82 - dx * .04 - (Math.abs(dx) > 5 ? .2 : 0), x, y); }), 1, .5);
  K.tetera = decSprSK(decPixSK(40, 32, (x, y) => { const cx = 18, dx = x - cx, cuerpo = Math.hypot(dx / 13, (y - 20) / 11) < 1, tapa = Math.abs(dx) < 7 - (8 - y) * .3 && y >= 6 && y < 10, pomo = Math.hypot(dx, y - 4.5) < 2.2;
    const pico = x > 29 && x < 38 && Math.abs(y - (22 - (x - 30) * 1.1)) < 2.2, asa = Math.abs(Math.hypot((x - 5) / 4, (y - 19) / 6) - 1) < .3 && x < 6; if (!(cuerpo || tapa || pomo || pico || asa)) return y >= 30 && Math.abs(dx) < 14 ? decRampaSK(PORC, .4, x, y) : null;
    if (pomo) return decRampaSK(ORO, .8, x, y); if (cuerpo && Math.abs(y - 13) < 1) return decRampaSK(ORO, .66, x, y); if (cuerpo && Math.hypot(dx + 2, y - 21) < 4.5) return Math.hypot(dx + 2, y - 21) < 2 ? [214, 90, 110] : [96, 140, 90];
    return decRampaSK(PORC, .84 - dx * .03 - (y - 20) * .02 - (cuerpo && Math.hypot(dx / 13, (y - 20) / 11) > .86 ? .22 : 0), x, y); }), 1, .5);
  K.pastas = decSprSK(decPixSK(32, 10, (x, y) => { if (y >= 7) return Math.abs(x - 16) < 16 - (y - 7) * 2 ? decRampaSK(PORC, y === 7 ? .9 : .5, x, y) : null; for (const [cx, cy, c] of [[8, 4, 0], [16, 3, 1], [24, 4, 2], [12, 1, 1], [20, 1, 0]]) { const r = Math.hypot((x - cx) / 4.5, (y - cy) / 2.6); if (r < 1) return mixc([[236, 214, 196], [244, 232, 220], [226, 196, 200]][c], [150, 120, 110], r > .8 ? .4 : Math.hypot(x - cx + 1, y - cy + 1) < 1 ? .3 : 0); } return null; }), 1, .5);
  K.candelero = decSprSK(decPixSK(14, 66, (x, y) => { const dx = Math.abs(x - 7); if (y < 34) return dx < 3 && y > 1 ? decRampaSK([[200, 190, 170], [236, 228, 210], [250, 246, 236]], .7 - (x - 7) * .1 - (y < 4 ? .2 : 0), x, y) : null;
    const w = y > 62 ? 7 : y > 58 ? 5 : y < 38 ? 5 - (y - 34) * .5 : 2 + (Math.abs(y - 48) < 3 ? 2 : 0); return dx < w ? decRampaSK(ORO, .66 - (x - 7) * .07, x, y) : null; }), 1, .5);
  /* una silla de la Corte, de frente (el respaldo; 1 cm por píxel; 90 × 176): madera dorada, el copete tallado y el tapizado de raso */
  K.silla = decSprSK(decPixSK(90, 132, (x, y) => { const X = x - 45, Y = 132 - y, cop = Y > 110 && Math.abs(X) < 40 - (Y - 110) * 1.2 + 6 * Math.sin(X * .3) ** 2; if (Y > 110 && !cop) return null; if (Y <= 110 && Math.abs(X) > 42) return null;
    if (Y < 42 && Math.abs(X) < 36 && Y > 6) return null; if (Y < 6) return Math.abs(X) > 34 ? decRampaSK(ORO, .4, x, y) : null; const marco = Math.abs(X) > 33 || Y > 102 || Y < 50;
    return marco ? decRampaSK(ORO, .52 + (X < 0 ? .12 : -.1) + (Y > 110 ? .1 : 0) + N2(x * .4, y * .2) * .1, x, y) : decRampaSK([[110, 40, 60], [150, 64, 84], [186, 96, 112], [214, 138, 150]], .5 + (((x >> 2) + (y >> 2)) & 1 ? .08 : -.04) - Math.abs(X) * .006, x, y); }), 1, .5);
  /* el sillón de la Marquesa y la silla de SKI, de perfil (1 cm por píxel): el asiento a 41, el respaldo atrás (a la izquierda del dibujo) */
  const perfil = (alto, ancho, tap) => decPixSK(ancho, alto, (x, y) => { const Y = alto - y; if (x < 8 && Y > 0) return decRampaSK(ORO, .5 + (x < 3 ? .2 : 0) + (Y > alto - 8 ? .2 : 0), x, y);
    if (x >= 8 && x < 14 && Y > 46 && Y < alto - 10) return decRampaSK(tap, .5 + (Y % 12 < 2 ? -.2 : 0), x, y); if (Y >= 34 && Y <= 44) return Y > 40 ? decRampaSK(tap, .64, x, y) : decRampaSK(ORO, .44, x, y);
    if ((x > ancho - 8 || (x > 8 && x < 14)) && Y < 34) return decRampaSK(ORO, .4 + (x > ancho - 4 ? .2 : 0), x, y); return null; });
  K.sillon = decSprSK(perfil(236, 64, [[70, 24, 40], [110, 36, 60], [150, 54, 82], [196, 96, 120]]), 1, .2); K.sillaSki = decSprSK(perfil(130, 52, [[110, 40, 60], [150, 64, 84], [186, 96, 112], [214, 138, 150]]), 1, .2);
  /* la vitrina (2 cm por píxel; 400 × 420): el mueble de nogal, el cristal con su brillo, porcelanas en las baldas y EL COJÍN de terciopelo rojo,
     con borlas, el hueco donde estuvo la Llave y una esquina roída (los mismos dientes del clavo) */
  K.vitrina = decSprSK(decPixSK(200, 210, (x, y) => { const X = x * 2 + 1, Y = 420 - y * 2 - 1, e = Math.min(X, 400 - X, Y, 420 - Y);
    if (Y > 396) return decRampaSK(MN, .56 + (Y > 412 ? .2 : 0) + (Y < 402 ? -.2 : 0), x, y); const enCojin = Y > 140 && Y < 220 && Math.abs(X - 200) < 140; if (e < 18 || Y < 40 || (Math.abs(X - 200) < 5 && !enCojin)) return decRampaSK(MN, .42 + (e < 6 ? .16 : 0) + N2(x * .2, y * .1) * .1 - (Y < 40 && Y > 30 ? .2 : 0), x, y);
    if (Math.abs(Y - 140) < 4 || Math.abs(Y - 270) < 4) return decRampaSK(MN, Y > 140 && Y < 144 || Y > 270 && Y < 274 ? .7 : .3, x, y);
    /* el cojín (en la balda del medio, Y 144…) */ { const cx = 200, cw = 120, ch = 52, cy = 144 + ch / 2 + 4, dx = (X - cx) / cw, dy = (Y - cy) / (ch / 2), r = Math.pow(Math.abs(dx), 2.6) + Math.pow(Math.abs(dy), 2.2);
      const mord = X > cx + cw * .55 && Y > cy + 2 && Math.hypot(X - (cx + cw * .86), Y - (cy + ch * .4)) < 30 + 6 * Math.sin((Math.atan2(Y - cy, X - cx) * 9) + 1);
      if (r < 1 && !mord) { const hueco = Math.hypot((X - cx) / 50, (Y - cy - 6) / 12) < 1; let v = .5 - dy * .18 - dx * .1 + (hsh(x, y) - .5) * .1 - (r > .8 ? .2 : 0); if (hueco) v = .22 + (Y - cy - 6) * .006;
        if (Math.abs(r - .78) < .05) v += .2; return decRampaSK([[50, 8, 18], [96, 16, 30], [140, 30, 44], [180, 54, 64], [214, 96, 100]], v, x, y); }
      if (mord && r < 1.04) return Math.hypot(X - (cx + cw * .86), Y - (cy + ch * .4)) > 26 ? [230, 214, 190] : null;
      for (const sx of [-1, 1]) { const bx = cx + sx * cw * .98, by = cy - ch * .34; if (Math.abs(X - bx) < 5 && Y < by && Y > by - 26) return decRampaSK(ORO, .6 - (by - Y) * .01, x, y); } }
    /* porcelanas arriba y abajo */ for (const [cx, cy, w] of [[90, 296, 34], [200, 300, 26], [310, 296, 34], [110, 56, 40], [290, 56, 40]]) { const d = Math.hypot((X - cx) / w, (Y - cy) / (w * .9)); if (d < 1 && Y >= cy - 20 && Y < cy + 40) return decRampaSK(PORC, .8 - (X - cx) / w * .2 - (d > .86 ? .3 : 0) + (Math.abs(d - .6) < .06 ? -.3 : 0), x, y); }
    /* el cristal: oscuro dentro, con un brillo en diagonal */ const b = (X * .8 + Y + 120) % 520; if (b > 40 && b < 52) return [230, 240, 255, 54]; if (b > 58 && b < 61) return [230, 240, 255, 36];
    return mixc([34, 26, 30], [70, 54, 56], clamp(Y / 420 + N2(x * .1, y * .1) * .2)); }), 2, .5);
  /* el reloj de pared, parado a las cuatro y veinte (1 cm por píxel; 110 × 250): la caja, la esfera, el péndulo quieto */
  K.reloj = decSprSK(decPixSK(110, 250, (x, y) => { const X = x - 55, Y = y, rc = Math.hypot(X, Y - 55); if (rc < 54) { if (rc > 46) return decRampaSK(MN, .5 + (rc > 52 ? -.2 : rc < 48 ? .2 : 0) - X * .004, x, y);
      if (rc > 44) return decRampaSK(ORO, .7, x, y); const an = Math.atan2(Y - 55, X), h = (an / TAU * 12 + 15) % 12; if (rc > 36 && Math.abs(h - Math.round(h)) < .06) return [40, 30, 30];
      const mano = (ang, L, w) => { const ux = Math.cos(ang), uy = Math.sin(ang), p = X * ux + (Y - 55) * uy, q = Math.abs(-X * uy + (Y - 55) * ux); return p > -4 && p < L && q < w; };
      if (mano((4 + 20 / 60) / 12 * TAU - PI / 2, 24, 2) || mano(20 / 60 * TAU - PI / 2, 36, 1.3) || rc < 3) return [30, 22, 26]; return decRampaSK([[200, 190, 170], [230, 222, 204], [246, 240, 226]], .7 - rc * .006, x, y); }
    if (Y > 104 && Y < 246 && Math.abs(X) < 34 - (Y > 236 ? (Y - 236) * 2 : 0)) { if (Math.abs(X) > 28 || Y > 238) return decRampaSK(MN, .44 + (X < 0 ? .1 : 0), x, y); if (Math.abs(X) < 1.5 && Y < 200) return decRampaSK(ORO, .5, x, y);
      if (Math.hypot(X, Y - 204) < 13) return decRampaSK(ORO, .76 - Math.hypot(X + 4, Y - 200) * .03, x, y); return [30, 22, 26]; } return null; }), 1, .5);
  /* las cortinas de retales (2 cm por píxel; 120 × 320 cada una): cuadros de telas distintas con su pespunte, recogidas con un lazo */
  const TELAS = [[[150, 40, 50], [196, 70, 74]], [[56, 92, 130], [96, 132, 166]], [[196, 160, 70], [226, 198, 110]], [[90, 120, 70], [130, 160, 96]], [[214, 200, 180], [236, 226, 208]], [[120, 70, 110], [160, 106, 146]]];
  const cortina = lado => decPixSK(60, 160, (x, y) => { const Y = y * 2, rec = Y > 190 && Y < 214, cin = Y > 180 && Y < 224 ? .55 + .45 * Math.abs(Y - 202) / 22 : 1, w = 60 * (Y < 180 ? 1 - Y / 180 * .25 : Y < 224 ? .55 + (Y - 180) / 44 * .1 : .65 + (Y - 224) / 96 * .35);
    const xl = lado < 0 ? x : 59 - x; if (xl > w) return null; if (rec) return xl < w - 1 ? decRampaSK([[150, 30, 40], [200, 60, 70], [236, 120, 120]], .5 + (Y % 4 < 2 ? .2 : 0), x, y) : null;
    const u = xl / Math.max(1, w) * 4, cx = Math.floor(u), cy = Math.floor(Y / 40), T = TELAS[(cx * 3 + cy * 5 + (lado > 0 ? 2 : 0)) % TELAS.length], fu = u - cx, fv = (Y % 40) / 40;
    if (fu < .04 || fv < .03) return (Y + x) % 3 === 0 ? [240, 230, 200] : shc(T[0], -.3); const pl = Math.sin(xl * .9) * .5 + .5; return mixc(T[0], T[1], clamp(pl * .7 + (((cx + cy) & 1) && (x + y) % 4 === 0 ? .3 : 0))); });
  K.cortinaI = decSprSK(cortina(-1), 2, .5); K.cortinaD = decSprSK(cortina(1), 2, .5);
  K.suelo = casTablasPintaSK({ x0: 0, x1: 1024, z0: 0, z1: 512 }, 2, 64);
  return (CAS_SK.sal = K); }
function casSalonSK(put_, t, o = {}) {
  const Q = CAS_SAL_SK, K = casSalPintaSK(), L = casLuzSK(t, o), M = Q.MESA, V = Q.VENTANA, VT = Q.VITRINA, velas = clamp(o.velas ?? 1);
  fill(cssc(mixc([30, 18, 16], [12, 14, 30], L.noche))); lightsBegin(); T0();
  const sillas = Array.from({ length: 12 }, (_, i) => [Q.SILLAS.x0 + Q.SILLAS.paso * i, Q.SILLAS.z, 1]), tazas = sillas.map(([x]) => [x + 8, M.alto, 990]);
  const tazaSki = [Q.SKI[0] - 50, M.alto, 800], tazaMarquesa = [-960, M.alto, 880], tetera = [-40, M.alto, 900], pastas = [[-430, M.alto, 900], [400, M.alto, 900], [760, M.alto, 920]], servilleta = [Q.SKI[0] + 10, M.alto, 790], vel = [[-620, M.alto + 64, 890], [620, M.alto + 64, 890]];
  /* la pared del fondo: papel pintado (1 cm por píxel), rodapié, cornisa; la puerta, la ventana, el reloj y la vitrina */
  put_(Q.ZW + 20, () => { const z = Q.ZW; casPapelSK(z, 34, Q.ALTO + 600, 1); casRectSK(Q.X0 - 4000, Q.X1 + 4000, 0, 34, z, 'rgb(70,40,26)'); casRectSK(Q.X0 - 4000, Q.X1 + 4000, 28, 34, z, 'rgb(150,104,64)');
    casRectSK(Q.X0 - 4000, Q.X1 + 4000, Q.ALTO - 10, Q.ALTO + 26, z, 'rgb(226,214,190)'); casRectSK(Q.X0 - 4000, Q.X1 + 4000, Q.ALTO + 26, Q.ALTO + 2000, z, cssc(mixc([60, 44, 40], [20, 22, 40], L.noche))); casRectSK(Q.X0 - 4000, Q.X1 + 4000, Q.ALTO - 10, Q.ALTO - 4, z, 'rgb(150,132,110)');
    /* la puerta abierta: el rellano a oscuras, con su luz */ const P = Q.PUERTA; casRectSK(P.x0 - 14, P.x1 + 14, 0, P.alto + 14, z, 'rgb(226,214,190)'); casRectSK(P.x0, P.x1, 0, P.alto, z - .5, cssc(mixc([60, 40, 30], [14, 16, 34], L.noche)));
    if ((o.puerta ?? 1) > 0) casRectSK(P.x0, P.x1, 0, P.alto, z - .6, `rgba(255,200,130,${.18 * (o.puerta ?? 1) * L.dia})`);
    /* la ventana: de día, la luz ámbar del cuarto grande; de noche, azul, con la cara de la claraboya allá lejos */ casRectSK(V.x0 - 12, V.x1 + 12, V.a0 - 16, V.a1 + 12, z, 'rgb(226,214,190)');
    if (z - CAM.z > 20) { const a = PJ(V.x0, -V.a1, z), b = PJ(V.x1, -V.a0, z), g = ctx.createLinearGradient(0, a[1], 0, b[1]); g.addColorStop(0, cssc(mixc([30, 40, 90], [255, 214, 150], L.dia))); g.addColorStop(1, cssc(mixc([60, 70, 130], [255, 236, 196], L.dia))); ctx.fillStyle = g; ctx.fillRect(a[0], a[1], b[0] - a[0], b[1] - a[1]);
      if (L.noche > .05) { const c = PJ((V.x0 + V.x1) / 2 + 60, -(V.a1 - 70), z), r = 22 * PS(z); ctx.fillStyle = cssc([236, 232, 226], L.noche); ctx.beginPath(); ctx.arc(c[0], c[1], r, 0, TAU); ctx.fill(); ctx.fillStyle = cssc([90, 70, 90], L.noche); ctx.fillRect(c[0] + r * .2, c[1] - r * .1, r * .3, r * .08); }
      const s = PS(z); ctx.fillStyle = 'rgb(214,202,178)'; const cx = PJ((V.x0 + V.x1) / 2, 0, z)[0], cy = PJ(0, -(V.a0 + V.a1) / 2, z)[1]; ctx.fillRect(cx - 4 * s, a[1], 8 * s, b[1] - a[1]); ctx.fillRect(a[0], cy - 4 * s, b[0] - a[0], 8 * s); }
    casRectSK(V.x0 - 20, V.x1 + 20, V.a0 - 24, V.a0 - 10, z - .5, 'rgb(240,232,214)');
    decBillSK(K.cortinaI, V.x0 - 20, -(V.a1 + 30 - 320), z - 1); decBillSK(K.cortinaD, V.x1 + 20, -(V.a1 + 30 - 320), z - 1); casRectSK(V.x0 - 90, V.x1 + 90, V.a1 + 26, V.a1 + 40, z - 1.2, cssc(CAS_LATON_SK[3]));
    decBillSK(K.reloj, Q.RELOJ[0], -(Q.RELOJ[1] + 55 - 250), z - 1); });
  put_(VT.z0 + 1, () => { decBillSK(K.vitrina, (VT.x0 + VT.x1) / 2, 0, VT.z0); if (o.cojin === false && VT.z0 - CAM.z > 20) casRectSK(1350 - 124, 1350 + 124, 146, 204, VT.z0 - .5, 'rgb(40,30,32)');
    if (CAM.x < VT.x0) decPolySK([[VT.x0, -VT.alto, VT.z0], [VT.x0, -VT.alto, Q.ZW], [VT.x0, 0, Q.ZW], [VT.x0, 0, VT.z0]], 'rgb(40,22,16)'); });
  /* el suelo */
  put_(Q.ZW + 10, () => { if (CAM.y >= 0) return; for (let zz = Q.Z0; zz < Q.ZW; zz += 512) { const a = zz, b = Math.min(Q.ZW, zz + 512); if (b - CAM.z < 14) continue; const s = PS(b), xa = CAM.x + (-SW / 2 - CAM.tx) / s, xb = CAM.x + (SW / 2 - CAM.tx) / s;
      decNitSK(() => { for (let k = Math.floor(xa / 1024); k <= Math.floor(xb / 1024); k++) negPlanoSK(K.suelo, { x0: k * 1024, x1: (k + 1) * 1024, z0: a, z1: b }, 0, 6); }); }
    if (L.dia > .05) { const p = [[V.x0 - 40, -.4, Q.ZW - 20], [V.x1 + 40, -.4, Q.ZW - 20], [V.x1 + 300, -.4, 300], [V.x0 + 120, -.4, 300]], P = poly3(p); if (P) { ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.fillStyle = `rgba(120,80,30,${.22 * L.dia})`; ctx.fill(P); ctx.restore(); } } });
  /* las doce sillas (los respaldos, detrás de las muñecas) */
  for (const [x, z] of sillas) put_(z + 30, () => decBillSK(K.silla, x, 0, z + 30));
  /* LA MESA: las patas, el tablero, el mantel y lo que hay encima */
  for (const [x, z] of [[M.x0 + 40, M.z1 - 30], [M.x1 - 40, M.z1 - 30], [M.x0 + 40, M.z0 + 30], [M.x1 - 40, M.z0 + 30]]) put_(z, () => { if (z - CAM.z < 20) return; const a = PJ(x - 7, -24, z), b = PJ(x + 7, 0, z); ctx.fillStyle = 'rgb(70,40,24)'; ctx.fillRect(a[0], a[1], b[0] - a[0], b[1] - a[1]); const c = PJ(x - 10, -4, z); ctx.fillStyle = cssc(CAS_LATON_SK[2]); ctx.fillRect(c[0], c[1], (b[0] - a[0]) * 1.4, 4 * PS(z)); });
  put_(M.z1, () => { if (CAM.y < -M.alto) { decPolySK([[M.x0 - 20, -M.alto, M.z1 + 20], [M.x1 + 20, -M.alto, M.z1 + 20], [M.x1 + 20, -M.alto, M.z0 - 20], [M.x0 - 20, -M.alto, M.z0 - 20]], 'rgb(236,228,210)');
      for (let i = 0; i < 9; i++) { const x = M.x0 + 110 + i * 220; decPolySK([[x - 60, -M.alto - .3, M.z1 - 30], [x + 60, -M.alto - .3, M.z1 - 30], [x + 60, -M.alto - .3, M.z0 + 30], [x - 60, -M.alto - .3, M.z0 + 30]], 'rgba(200,186,160,.25)'); } } });
  put_(M.z0 - 20, () => decBillSK(K.mantel, 0, -(M.alto - 50 + 4), M.z0 - 20));
  const enMesa = (S, p, dz = 0) => put_(p[2] + dz, () => decBillSK(S, p[0], -p[1], p[2]));
  const vaj = o.vajilla !== false; if (vaj) { for (const p of tazas) enMesa(K.taza, p); enMesa(K.taza, tazaMarquesa); for (const p of pastas) enMesa(K.pastas, p); } if (vaj && o.tazaSki !== false) enMesa(K.taza, tazaSki); if (vaj && o.tetera !== false) enMesa(K.tetera, tetera);
  if (vaj && o.servilleta !== false) put_(servilleta[2], () => { if (CAM.y > -M.alto) return; const y = -M.alto - .5, [x, , z] = servilleta; decPolySK([[x - 22, y, z + 16], [x + 22, y, z + 18], [x + 26, y, z - 14], [x - 20, y, z - 16]], 'rgb(246,242,232)'); decPolySK([[x - 22, y - .2, z + 16], [x + 2, y - .2, z + 17], [x + 4, y - .2, z - 15], [x - 20, y - .2, z - 16]], 'rgb(220,212,196)'); });
  for (const [x, a, z] of vel) { put_(z, () => decBillSK(K.candelero, x, -M.alto, z)); if (velas > .01) put_(z - .5, () => { if (z - CAM.z < 20) return; const s = PS(z), p = PJ(x, -a, z), fl = 1 + .12 * Math.sin(t * 13 + x) + .06 * Math.sin(t * 31); ctx.save(); ctx.fillStyle = `rgba(255,190,90,${velas})`; ctx.beginPath(); ctx.ellipse(p[0], p[1], 3 * s, 7 * s * fl, 0, 0, TAU); ctx.fill(); ctx.fillStyle = `rgba(255,250,220,${velas})`; ctx.beginPath(); ctx.ellipse(p[0], p[1] + 2 * s, 1.4 * s, 3.4 * s, 0, 0, TAU); ctx.fill(); ctx.restore(); }); }
  /* la cabecera y las sillas de SKI y de Pliego (de perfil) */
  put_(Q.MARQUESA[1] + 12, () => decBillSK(K.sillon, Q.MARQUESA[0] - 40, 0, Q.MARQUESA[1] + 12));
  for (const S of [Q.SKI, Q.PLIEGO]) put_(S[1] + 10, () => decBillSK(K.sillaSki, S[0] + 34, 0, S[1] + 10, { sx: -1 }));
  if ((o.motas ?? 1) > 0) almMotasSK(put_, t, { x0: CAM.x - 900, x1: CAM.x + 900, y0: -500, y1: -20, z0: Math.max(CAM.z + 150, -500), z1: 1450 }, { n: Math.round(36 * (o.motas ?? 1)), col: L.dia > .5 ? [255, 232, 190] : [186, 206, 255], tam: 1.2, sem: 14, cerca: 3 });
  const fin = casCierreSK(o, L, { vig: .74, luces: () => { if (velas > .01) for (const [x, a, z] of vel) { const f = velas * (1 + .08 * Math.sin(t * 9 + x)); casBrilloSK(x, -a, z, 260, [255, 180, 90], (.18 + .34 * L.noche) * f); casBrilloSK(x, -a, z, 50, [255, 236, 190], .5 * f); } } });
  const luz = (x, y, z) => { let k = lerp(.32, .72, L.dia); if (velas > .01) for (const [vx, , vz] of vel) k += velas * .5 * L.noche * Math.exp(-Math.hypot(x - vx, z - vz) / 500); return { k: clamp(k), col: L.noche > .5 ? [255, 196, 130] : L.col }; };
  const D = { fin, luz, dia: L.dia, mesa: { ...M }, asiento: Q.ASIENTO, sillas, marquesa: Q.MARQUESA, ski: Q.SKI, skiPie: [Q.SKI[0] + 90, Q.SKI[1] - 40], pliego: Q.PLIEGO, entrada: Q.ENTRADA, puerta: [(Q.PUERTA.x0 + Q.PUERTA.x1) / 2, Q.ZW],
    tazas, tazaSki, tazaMarquesa, tetera, pastas, servilleta, velas: vel, reloj: [Q.RELOJ[0], Q.RELOJ[1], Q.ZW - 1], vitrina: { x0: VT.x0, x1: VT.x1, z0: VT.z0, z1: Q.ZW, alto: VT.alto }, cojin: [1350, 172, 1381], ventana: [(V.x0 + V.x1) / 2, (V.a0 + V.a1) / 2, Q.ZW] };
  D.opcSK = (x, z, ex) => { const l = luz(x, -80, z); return { y: 0, luz: 1, borde: { col: l.col, a: .16 + .3 * l.k, lado: 'arriba' }, sombraCol: L.sombra, sombraA: .34, ...ex }; };
  return decConItemsSK(D, put_, t, o);
}

/* =====================================================================
   5 · EL PASILLO Y EL RODAPIÉ (casPasilloSK). Otra vez la escala de la casa grande: un pasillo larguísimo de tablas barnizadas de 512 de ancho
   (la veta, como surcos), entre dos paredes de papel pintado con un rodapié de 1800 (once SKIs), un rastro de botones por el suelo (cada uno,
   un escudo) y al final, en el rodapié de la pared del fondo, EL AGUJERO: un arco roído, oscuro, con la madera clara de los mordiscos y
   corriente (la pelusa entra rodando).
   Planta (cm): el suelo de x −3000 a 3000 y de z −1500 a 24000; las paredes en x ±3000 (rodapié de 0 a 1800, papel encima); la pared del fondo
     en z 24000. EL AGUJERO en (0, 24000): 1100 de ancho y 1250 de alto (D.agujero { x, z, ancho, alto, boca [x, alto, z] (el centro) }).
     DONDE EMPIEZAN: D.suelo { ski (120, 1200), brusca (−260, 1320) (olfateando), pliego (420, 1150) }. DELANTE DEL AGUJERO: D.antes { ski, brusca, pliego }.
     EL RASTRO: D.rastro = [[x, z, r, color]…] (24 botones, de z 1500 a 23400, en zigzag); D.camino(u) → [x, z]: el camino que sigue el rastro (u 0…1).
   o: { dia, clic, rastro (false: sin botones; o un número: cuántos quedan, desde el fondo), pelusa (1: la que entra con la corriente), motas, items, post, grado }
   D: { fin, luz, luzSK, opcSK(x, z, ex), suelo, antes, rastro, camino(u), agujero, fondo (z 24000), ancho (x ±3000), rodapie (1800), dia }
   ===================================================================== */
const CAS_PAS_SK = { X: 3000, Z0: -1500, ZF: 24000, RODA: 1800, HUECO: { w: 1100, h: 1250 }, SUELO: { ski: [120, 1200], brusca: [-260, 1320], pliego: [420, 1150] },
  ANTES: { ski: [-160, 23000], brusca: [200, 23150], pliego: [380, 22900] }, BRUMA: [196, 170, 140] };
function casPasPintaSK() { if (CAS_SK.pas) return CAS_SK.pas; const Q = CAS_PAS_SK, MN = CAS_NOGAL_SK, K = {};
  /* las tablas, a lo largo del pasillo: la textura de tablas en x (6144 × 2048) girada (2048 de ancho × 6144 de largo) */
  { const T = casTablasPintaSK({ x0: 0, x1: 6144, z0: 0, z1: 2048 }, 8, 512, (X, Z) => [Math.abs(((Z % 512) + 512) % 512 - 256) > 246 ? -.14 : 0]); const c = decLienzoSK(T.c.height, T.c.width, g => { g.translate(T.c.height, 0); g.rotate(PI / 2); g.drawImage(T.c, 0, 0); }); K.suelo = decTexSK(c, 8); }
  /* el agujero (4 cm por píxel; 1300 × 1400 con el borde roído): el arco negro con su degradado, el filo mordido de madera clara y astillas */
  { const W = 1300 / 4, H = 1400 / 4, hw = Q.HUECO.w / 2, hh = Q.HUECO.h; K.hueco = decSprSK(decPixSK(W, H, (x, y) => { const X = x * 4 + 2 - 650, Y = 1400 - y * 4 - 2, an = Math.atan2(Y - (hh - hw), X), mord = 26 * Math.abs(Math.sin(an * 11 + 1)) + 18 * hsh(Math.round(an * 40), 3) + 12 * Math.sin(an * 37);
      const R = Y > hh - hw ? Math.hypot(X, Y - (hh - hw)) : Math.abs(X), lim = hw + (Y > 40 ? mord : mord * Y / 40); if (R > lim + 70) return null;
      if (R < lim) { const d = (lim - R) / hw, v = .03 + .07 * clamp(1 - d * 2.5) + (Y < 30 ? .05 : 0); return mixc([4, 3, 6], [44, 30, 26], v / .15); }
      const e = R - lim; if (e < 30) return decRampaSK([[150, 110, 70], [196, 156, 106], [226, 194, 146], [244, 222, 180]], .7 - e * .012 + (hsh(x, y) - .5) * .3 + (Math.sin(an * 60 + e * .3) > .7 ? -.25 : 0), x, y);
      if (hsh(Math.round(an * 30), Math.round(e / 12)) > .82 && e < 60) return decRampaSK(MN, .2, x, y); return null; }), 4, .5); }
  /* la pelusa (64 × 64 a 4 cm por píxel): una bola gris de hilos */
  K.pelusa = decSprSK(decPixSK(64, 64, (x, y) => { const dx = x - 32, dy = y - 34, r = Math.hypot(dx, dy * 1.15), an = Math.atan2(dy, dx), lim = 22 + 3 * Math.sin(an * 5) + 2 * Math.sin(an * 11 + 2) + 2 * hsh(Math.round(an * 24), 1);
    if (r > lim) { const e = r - lim; return e < 5 && hsh(x, y) > .35 + e * .12 ? [160, 156, 160, Math.round(150 - e * 26)] : null; } return decRampaSK([[70, 66, 74], [110, 106, 114], [150, 146, 152], [190, 186, 190]], .6 - r / lim * .3 + (hsh(x, y) - .5) * .4 - dy * .01, x, y); }), 4, .5);
  /* el rastro de botones: dónde, cuánto y de qué color (semilla fija) */
  const COL = [[172, 38, 40], [36, 70, 122], [236, 228, 214], [30, 26, 30], [214, 164, 64], [70, 120, 80], [150, 90, 50]], rastro = [];
  for (let i = 0; i < 24; i++) { const z = 1500 + i * 950 + (hsh(i, 5) - .5) * 300, x = Math.sin(i * .9) * 700 + (hsh(i, 9) - .5) * 400; rastro.push([Math.round(x), Math.round(z), 38 + Math.round(hsh(i, 2) * 14), COL[i % COL.length], hsh(i, 4) > .5 ? 4 : 2]); }
  K.rastro = rastro; return (CAS_SK.pas = K); }
/* una pared lateral (x = X, de z0 a z1, de alto a0 a a1) pintada con un motivo que se repite (pat, a cm por píxel), en tiras casi afines */
function casLadoSK(pat, X, z0, z1, a0, a1, cm, col) { const zm = Math.max(z0, CAM.z + 30); if (zm >= z1) return; const n = 36, r = Math.pow(z1 / Math.max(1, zm - CAM.z + 1), 1 / n);
  let za = zm; for (let i = 0; i < n && za < z1; i++) { const zb = Math.min(z1, CAM.z + (za - CAM.z) * Math.max(1.06, r)); const A = PJ(X, -a1, za), B = PJ(X, -a1, zb), C2 = PJ(X, -a0, za), Dd = PJ(X, -a0, zb);
    if (Math.max(A[0], B[0]) < -SW / 2 - 4 && Math.max(C2[0], Dd[0]) < -SW / 2 - 4 || Math.min(A[0], B[0]) > SW / 2 + 4 && Math.min(C2[0], Dd[0]) > SW / 2 + 4) { za = zb; continue; }
    ctx.save(); ctx.beginPath(); ctx.moveTo(A[0], A[1]); ctx.lineTo(B[0], B[1]); ctx.lineTo(Dd[0], Dd[1]); ctx.lineTo(C2[0], C2[1]); ctx.closePath(); if (col) { ctx.fillStyle = col; ctx.fill(); }
    if (pat) { ctx.clip(); const du = (zb - za) / cm, ex = [(B[0] - A[0]) / du, (B[1] - A[1]) / du], ey = [(C2[0] - A[0]) / ((a1 - a0) / cm), (C2[1] - A[1]) / ((a1 - a0) / cm)], u0 = za / cm;
      ctx.transform(ex[0], ex[1], ey[0], ey[1], A[0] - ex[0] * u0, A[1] - ex[1] * u0); ctx.imageSmoothingEnabled = PS(za) * cm * U < 1; ctx.fillStyle = pat; ctx.fillRect(u0, 0, du + 1, (a1 - a0) / cm + 1); }
    ctx.restore(); za = zb; } }
function casPasilloSK(put_, t, o = {}) {
  const Q = CAS_PAS_SK, K = casPasPintaSK(), L = casLuzSK(t, o), Z = Q.ZF, HU = Q.HUECO, nRas = o.rastro === false ? 0 : o.rastro == null ? K.rastro.length : clamp(o.rastro, 0, K.rastro.length);
  fill(cssc(mixc([50, 34, 26], [16, 18, 36], L.noche))); lightsBegin(); T0();
  const bruma = z => Math.pow(clamp((z - CAM.z - 3000) / 22000), .9) * .62;   /* el aire del pasillo, por distancia a la cámara */
  /* la pared del fondo (papel, rodapié, el agujero) */
  put_(Z + 20, () => { casPapelSK(Z, Q.RODA, 30000, 2); casRodapieSK(Z, Q.RODA); decBillSK(K.hueco, 0, 0, Z - 1); const b = bruma(Z); if (b > .01 && Z - CAM.z > 20) { const a = PJ(-Q.X, -30000, Z), c = PJ(Q.X, 0, Z); ctx.fillStyle = cssc(Q.BRUMA, b * .8); ctx.fillRect(a[0], Math.max(-560, a[1]), c[0] - a[0], c[1] - Math.max(-560, a[1])); } });
  /* las paredes de los lados: el rodapié (molduras) y el papel pintado */
  put_(Z + 15, () => { const pat = casPatSK('papel', casPapelPintaSK()); for (const X of [-Q.X, Q.X]) { if (Math.abs(X - CAM.x) < 50) continue;
      casLadoSK(pat, X, Q.Z0, Z, Q.RODA, 9000, 2, null); casLadoSK(null, X, Q.Z0, Z, 0, Q.RODA, 4, cssc(decRampaSK(CAS_NOGAL_SK, .42, 0, 0)));
      for (const [a0, a1, v] of [[Q.RODA - 60, Q.RODA, .8], [Q.RODA - 200, Q.RODA - 140, .26], [Q.RODA - 340, Q.RODA - 260, .66], [0, 90, .16]]) casLadoSK(null, X, Q.Z0, Z, a0, a1, 4, cssc(decRampaSK(CAS_NOGAL_SK, v, 0, 0)));
      /* la bruma del fondo, sobre la pared */ casLadoSK(null, X, Q.Z0, Z, Q.RODA, 9000, 4, 'rgba(40,20,14,.3)'); for (let k = 0; k < 6; k++) { const za = CAM.z + 4000 + k * 3400; if (za < Z) casLadoSK(null, X, za, Math.min(Z, za + 3400), 0, 9000, 4, cssc(Q.BRUMA, bruma(za + 1700) * .7)); } } });
  /* el suelo de tablas, con su bruma */
  put_(Z + 10, () => { if (CAM.y >= 0) return; for (let zz = Q.Z0; zz < Z; zz += 6144) { const b = Math.min(Z, zz + 6144); if (b - CAM.z < 14) continue; decNitSK(() => { for (let k = -2; k < 1; k++) negPlanoSK(K.suelo, { x0: k * 2048 + 1024, x1: (k + 1) * 2048 + 1024, z0: zz, z1: zz + 6144 }, 0, 10); }); }
    for (let k = 0; k < 8; k++) { const za = CAM.z + 3000 + k * 2700, zb = Math.min(Z, za + 2700); if (za >= Z) break; decPolySK([[-Q.X, -.3, zb], [Q.X, -.3, zb], [Q.X, -.3, Math.max(za, CAM.z + 20)], [-Q.X, -.3, Math.max(za, CAM.z + 20)]], cssc(Q.BRUMA, bruma(za + 1350))); }
    if (L.dia > .05) for (const sx of [-1, 1]) decPolySK([[sx * Q.X, -.5, Z], [sx * (Q.X - 500), -.5, Z], [sx * (Q.X - 900), -.5, Math.max(CAM.z + 20, Q.Z0)], [sx * Q.X, -.5, Math.max(CAM.z + 20, Q.Z0)]], `rgba(30,14,10,${.25 * L.dia})`); });
  /* el rastro de botones (tumbados: un óvalo con sus agujeros y su brillo) */
  for (let i = K.rastro.length - nRas; i < K.rastro.length; i++) { const [x, z, r, col, nag] = K.rastro[i]; put_(z, () => { const d = z - CAM.z; if (d < 30) return; const s = PS(z), p0 = PJ(x, 0, z), rx = r * s, ry = Math.max(1 / U, r * s * Math.max(.05, -CAM.y) / d), th = 12 * s, p = [p0[0], p0[1] - th + ry * .55];
      if (p[0] + rx < -SW / 2 || p[0] - rx > SW / 2) return; ctx.save(); const b = bruma(z); ctx.fillStyle = cssc(mixc(shc(col, -.45), Q.BRUMA, b)); ctx.beginPath(); ctx.ellipse(p0[0], p0[1], rx, ry, 0, 0, PI); ctx.lineTo(p0[0] - rx, p0[1] - th); ctx.ellipse(p0[0], p0[1] - th, rx, ry, 0, PI, 0, true); ctx.closePath(); ctx.fill();
      ctx.fillStyle = cssc(mixc(col, Q.BRUMA, b)); ctx.beginPath(); ctx.ellipse(p[0], p[1] - ry * .55, rx * .96, ry * .92, 0, 0, TAU); ctx.fill(); ctx.fillStyle = cssc(mixc(shc(col, -.2), Q.BRUMA, b)); ctx.beginPath(); ctx.ellipse(p[0], p[1] - ry * .55, rx * .7, ry * .66, 0, 0, TAU); ctx.fill();
      ctx.fillStyle = cssc(mixc(shc(col, -.6), Q.BRUMA, b)); for (let q = 0; q < nag; q++) { const a = (q / nag) * TAU + .8, hx = Math.cos(a) * rx * .26, hy = Math.sin(a) * ry * .26; ctx.beginPath(); ctx.ellipse(p[0] + hx, p[1] - ry * .55 + hy, rx * .09, ry * .09 + .3, 0, 0, TAU); ctx.fill(); }
      ctx.fillStyle = `rgba(255,250,236,${.5 * (1 - b)})`; ctx.beginPath(); ctx.ellipse(p[0] - rx * .4, p[1] - ry * .9, rx * .18, ry * .14 + .3, -.3, 0, TAU); ctx.fill(); ctx.restore(); }); }
  /* la pelusa que entra con la corriente: rueda hacia el agujero y se la traga lo oscuro */
  if ((o.pelusa ?? 1) > 0) for (let i = 0; i < 5; i++) { const per = 7 + i * 1.3, f = ((t / per + hsh(i, 7)) % 1 + 1) % 1, z = lerp(Z - 3200 + i * 300, Z - 10, Math.pow(f, 1.3)), x = lerp((hsh(i, 3) - .5) * 2400, (hsh(i, 3) - .5) * 300, Math.pow(f, 1.3)), k = .6 + hsh(i, 5) * .9, a = f > .94 ? (1 - f) / .06 : clamp(f * 8);
    put_(z, () => { if (z - CAM.z < 30) return; const s = PS(z), p = PJ(x, -(60 * k), z), r = 60 * k * s; ctx.save(); ctx.globalAlpha = a * (1 - bruma(z) * .6); ctx.translate(p[0], p[1] + r * .5); ctx.rotate(f * 40 + i); ctx.imageSmoothingEnabled = r * U > 64; ctx.drawImage(K.pelusa.c, -r, -r, r * 2, r * 2); ctx.restore(); }); }
  if ((o.motas ?? 1) > 0) almMotasSK(put_, t, { x0: CAM.x - 1600, x1: CAM.x + 1600, y0: CAM.y - 800, y1: -20, z0: CAM.z + 200, z1: CAM.z + 4000 }, { n: Math.round(60 * (o.motas ?? 1)), col: L.dia > .5 ? [255, 232, 190] : [186, 206, 255], tam: 1.6, sem: 17, cerca: 4 });
  const fin = casCierreSK(o, L, { vig: .74 }), luz = (x, y, z) => ({ k: lerp(.3, .7, L.dia) * (1 - bruma(z) * .5), col: L.col });
  const pts = [[Q.SUELO.ski[0], Q.SUELO.ski[1]], ...K.rastro.map(q => [q[0], q[1]]), [0, Z - 300]], camino = u => { const f = clamp(u) * (pts.length - 1), i = Math.min(pts.length - 2, Math.floor(f)), k = f - i; return [lerp(pts[i][0], pts[i + 1][0], k), lerp(pts[i][1], pts[i + 1][1], k)]; };
  const D = { fin, luz, dia: L.dia, suelo: Q.SUELO, antes: Q.ANTES, rastro: K.rastro.slice(K.rastro.length - nRas).map(q => [q[0], q[1], q[2], q[3]]), camino, agujero: { x: 0, z: Z, ancho: HU.w, alto: HU.h, boca: [0, HU.h / 2, Z] }, fondo: Z, ancho: Q.X, rodapie: Q.RODA };
  D.opcSK = (x, z, ex) => { const l = luz(x, -80, z); return { y: 0, luz: clamp(1 - bruma(z) * .4), borde: { col: L.col, a: .18 + .22 * l.k, lado: 'arriba' }, sombraCol: L.sombra, sombraA: .36, ...ex }; };
  return decConItemsSK(D, put_, t, o);
}

/* =====================================================================
   LOS ENCUADRES (CAS_ENC_SK[sitio][plano] = [x, z, ps, yc, sy, cz, cy (, tx)]; se usan con camSet(casCamSK(CAS_ENC_SK.pradera.general)) o, para
   moverla, camSet(casCamSK(a, b, u)))
   ===================================================================== */
const CAS_ENC_SK = {
  pradera: {
    general: [100, 1300, .62, -90, 150, -500, -200],                 /* los tres en la alfombra, la pata de la silla, el dedal y el cielo de papel pintado */
    cielo: [-300, 14000, .125, -3500, 0, -500, -200],                /* el papel pintado, la claraboya y la lámpara: «no es un cielo» */
    durmiente: [-3100, 14000, .34, -4300, 0, -500, -200],            /* la claraboya entera con la cara de porcelana */
    ojo: [-2600, 14000, .8, -4330, 0, -500, -200],                   /* el ojo abierto (inserto) */
    lampara: [2500, 11000, .2, -4500, -40, -500, -200],              /* la lámpara del techo: el clic */
    caen: [150, 1300, 1.0, -90, 130, -300, -170],                    /* donde caen: los tres con la lana por la cintura */
    grupo: [140, 1340, 1.55, -100, 90, 0, -150],                     /* plano de conversación */
    ski: [150, 1300, 2.6, -120, 40, 400, -130],                      /* SKI, de cintura para arriba (lo demás se lo come la lana) */
    silla: [-1300, 2300, .29, -1450, 0, -500, -120],                 /* «¿Eso es… una pata de silla?»: la torre entera hasta el asiento */
    sillaBajo: [-900, 2300, .62, -200, 200, -500, -130],             /* la base de la pata desde donde están */
    dedal: [700, 1420, 1.55, -100, 70, 100, -190],                   /* el pozo */
    canica: [0, 1500, .8, -160, 90, -400, -170],                     /* el camino de la canica, entero por delante de la cámara */
    canicaCerca: [150, 1300, 1.15, -150, 110, -250, -130],           /* la canica pasándoles por detrás */
    borde: [-500, 800, 1.0, -60, 120, -500, -170],                   /* los flecos, la tarima y la cerilla */
    boton: [-430, 1200, 1.9, -150, 60, 200, -160],                   /* el botón perdido y el alfiler */
    ras: [300, 1300, 1.2, -60, 60, 300, -40] },                      /* a ras de lana (la cámara dentro de la pradera) */
  campamento: {
    general: [3600, 2300, .5, -210, 60, 200, -230],                  /* el cuartel, las tiendas, el patio y la calle del desfile */
    desfile: [3200, 1510, .95, -80, 130, 300, -170],                 /* la calle del desfile */
    desfileA: [5000, 1510, 1.1, -80, 120, 400, -150], desfileB: [2000, 1510, 1.1, -80, 120, 400, -150],   /* para acompañarlo: casCamSK(A, B, u) */
    revista: [3600, 2080, 1.05, -90, 110, 700, -160],                /* la fila de la revista delante del cuartel */
    coronel: [3500, 1880, 1.9, -100, 60, 900, -130],                 /* el Coronel y SKI */
    firma: [3450, 1880, 2.6, -90, 40, 1100, -120],                   /* el contrato */
    clavo: [3180, 2299, 2.9, -290, 0, 1500, -300],                   /* el clavo vacío y la silueta de la Llave */
    carro: [4300, 1870, 1.7, -90, 70, 900, -150],                    /* el carro de los parados */
    tambor: [3000, 1840, 1.9, -90, 70, 900, -140],
    aparte: [2720, 2000, 2.1, -100, 60, 1000, -130],                 /* el aparte del Coronel con SKI, junto a la tienda */
    tiendas: [2300, 2700, 1.0, -120, 60, 1100, -200] },
  escalera: {
    general: [-600, 3000, .14, -1900, 0, -3000, -900],               /* la escalera entera desde el pie: la pared de escalones, la cesta al pie y el rellano */
    escalones: [300, 2600, .5, -500, 200, 1000, -120],               /* «la escalera es una pared»: las tabicas desde abajo */
    pie: [-2100, 4800, .9, -100, 120, 3500, -140],                   /* la cesta al pie, con Serrín: «¿Sube o baja?» */
    cesta: [-2150, 5100, 1.05, -130, 80, 4000, -320],                /* el viaje: con casSubeSK(e, D.cestaAlto(u)) la cámara sube con la cesta y los escalones pasan como pisos */
    viaje: [-1900, 5100, .16, -2100, 0, 500, -1800],                 /* fijo: el hueco entero, la cesta sube (o baja) de abajo arriba (los 28 viajes) */
    pasa: [-2050, 5100, .42, -1820, 0, 3000, -1820],                 /* fijo, a media altura: la cesta entra por abajo y sale por arriba (corte seco) */
    arriba: [-1700, 6000, .5, -3800, 140, 3900, -4100],             /* el rellano de arriba: la cesta llegada, la puerta y el Tentetieso */
    puerta: [0, 7440, 1.3, -3770, 80, 6200, -3780],                  /* el Tentetieso delante de la puerta de la Corte */
    polea: [-2224, 5100, .9, -6600, 0, 4200, -6400] },               /* el carrete y la viga */
  salon: {
    general: [0, 1130, .5, -110, 30, -1400, -200],                   /* el salón entero: la mesa, las doce, la cabecera, la puerta, la vitrina */
    mesa: [0, 1130, .62, -120, 20, -900, -130],                      /* la mesa entera con los doce pares de ojos */
    ojos: [0, 1130, 1.0, -125, 0, -400, -125],                       /* la fila de las doce a la altura de los ojos */
    dos: [-990, 780, 2.0, -100, 40, -300, -110],                     /* el dos de la Marquesa y SKI (toc, toc) */
    marquesa: [-1150, 900, 3.2, -120, 30, 0, -120],
    ski: [-830, 650, 3.4, -100, 30, -100, -110],                     /* SKI en su silla (la taza vacía) */
    taza: [-880, 800, 9, -76, 0, 300, -110],                         /* inserto: la taza de SKI */
    pliego: [330, 650, 2.6, -80, 40, -100, -100],                    /* Pliego en su silla (los terrones) */
    puerta: [-1350, 1300, 1.1, -110, 60, -200, -140],                /* entran: «No se quede en la puerta» */
    cojin: [1350, 1381, 2.6, -190, 0, 700, -190],                      /* inserto: el cojín vacío y roído en la vitrina */
    reloj: [560, 1499, 3, -430, 0, 800, -380] },                     /* el reloj parado */
  pasillo: {
    general: [100, 1250, 1.1, -90, 100, -600, -120],                 /* los tres al principio del pasillo, que no se acaba */
    largo: [0, 3000, .35, -300, 160, -1400, -520],                   /* el pasillo desde más alto: las tablas, el rastro y el agujero al fondo */
    rastro: [-220, 1500, 2.4, -60, 80, 700, -80],                    /* Brusca olfatea el primer botón */
    ras: [0, 2500, .8, -40, 80, 600, -35],                           /* a ras de suelo: los botones como escudos */
    agujero: [100, 23000, .55, -500, 60, 21000, -200],               /* delante del agujero: «Peligro. Dentro.» */
    boca: [0, 24000, .5, -650, 0, 22300, -500] },                    /* el arco roído, la corriente y la pelusa */
};

/* =====================================================================
   BANCO DE PRUEBAS (cap6/pruebas/casa.js): casPruebaSK(sitio, t, o). sitio: 'pradera' | 'campamento' | 'escalera' | 'salon' | 'pasillo' | 'vara'
   (una vista del capítulo 5 para medir al lado). o.plano (nombre o encuadre), o.plano2 + o.u, o.sube (cm: casSubeSK), o.ski / o.brusca / o.pliego:
   [[x, z, opciones]…] (o el nombre de un sitio de D: 'suelo', 'cesta'…), o.marcas (los sitios de D, rotulados) y las opciones del decorado
   ===================================================================== */
function casPruebaSK(sitio, t, o = {}) {
  if (sitio === 'vara') { if (typeof almPruebaSK === 'function') almPruebaSK(o.de || 'vacias', t, { plano: o.plano || 'general', ski: [[40, 760, {}]], brusca: [[-150, 700, {}]], pliego: [[200, 800, {}]] }); return; }
  const E = CAS_ENC_SK[sitio] || {}, enc = p => (p && typeof p === 'object') ? p : E[p]; let pl = enc(o.plano) || Object.values(E)[0], pl2 = o.plano2 ? enc(o.plano2) : null;
  const fn = { pradera: casPraderaSK, campamento: casCampamentoSK, escalera: typeof casEscaleraSK === 'function' ? casEscaleraSK : null, salon: typeof casSalonSK === 'function' ? casSalonSK : null, pasillo: typeof casPasilloSK === 'function' ? casPasilloSK : null }[sitio]; if (!fn) return;
  if (o.sube != null && typeof casSubeSK === 'function') pl = casSubeSK(pl, o.sube); if (pl) camSet(casCamSK(pl, pl2, o.u ?? .5));
  const est = typeof skiEstadoSK === 'function' ? skiEstadoSK(o.tEstado ?? 30) : {}, lista = (L, D) => (L || []).map(q => typeof q === 'string' ? [...(q.split('.').reduce((a, k) => a && a[k], D) || [0, 0]), {}] : q);
  fn(put, t, { ...o, items: (put_, tt, D) => {
    if (o.auto && D.suelo) { o = { ...o, ski: [[...D.suelo.ski, { dir: 1 }]], brusca: [[...D.suelo.brusca, {}]], pliego: [[...D.suelo.pliego, {}]] }; }
    for (const [x, z, so = {}] of lista(o.ski, D)) if (typeof skiSK === 'function') skiSK(put_, tt, x, z, { ...est, ...D.opcSK(x, z), ...so });
    for (const [x, z, so = {}] of lista(o.brusca, D)) if (typeof monstruoSK === 'function') monstruoSK(put_, tt, 'brusca', x, z, { ...D.opcSK(x, z), ...so });
    for (const [x, z, so = {}] of lista(o.pliego, D)) if (typeof monstruoSK === 'function') monstruoSK(put_, tt, 'pliego', x, z, { ...D.opcSK(x, z), ...so });
    if (o.canica != null && D.canica && typeof jugCanicaSK === 'function') { const c = D.canica(o.canica); jugCanicaSK(put_, tt, c.x, c.z, { d: c.d, giro: c.giro }); }
    else if (o.canica != null && D.canica) { const c = D.canica(o.canica); put_(c.z, () => { if (c.z - CAM.z < 40) return; const p = PJ(c.x, -c.alto, c.z), r = c.r * PS(c.z); ctx.save(); const g = ctx.createRadialGradient(p[0] - r * .3, p[1] - r * .35, r * .05, p[0], p[1], r); g.addColorStop(0, 'rgba(236,250,255,.95)'); g.addColorStop(.35, 'rgba(96,170,200,.9)'); g.addColorStop(1, 'rgba(18,50,90,.95)'); ctx.fillStyle = g; ctx.beginPath(); ctx.arc(p[0], p[1], r, 0, TAU); ctx.fill();
      ctx.translate(p[0], p[1]); ctx.rotate(c.giro); ctx.strokeStyle = 'rgba(240,120,60,.8)'; ctx.lineWidth = r * .16; ctx.beginPath(); ctx.arc(0, 0, r * .5, .3, 2.6); ctx.stroke(); ctx.strokeStyle = 'rgba(250,240,150,.8)'; ctx.beginPath(); ctx.arc(r * .1, 0, r * .3, 3.4, 5.6); ctx.stroke(); ctx.restore(); }); }
    if (o.tropa && D.fila && typeof jugSoldadoSK === 'function') D.fila.forEach(([x, z], i) => { if (i !== 6) jugSoldadoSK(put_, tt, x, z, { anim: 'firme', sem: i, dir: 1 }); });
    if (o.carroK3 && D.carro && typeof jugCarroSK === 'function') jugCarroSK(put_, tt, D.carro.x, D.carro.z, {});
    /* los juguetes de K3 (si ya existen): o.jug = [['serrin' | 'tentetieso' | 'marquesa' | 'muneca' | 'coronel' | 'soldado', [x, z] o sitio de D, opciones]…]; o.corte: las doce en D.sillas */
    for (const [fnom, q, jo = {}] of o.jug || []) { const f = { serrin: typeof jugSerrinSK === 'function' && jugSerrinSK, tentetieso: typeof jugTentetiesoSK === 'function' && jugTentetiesoSK, marquesa: typeof jugMarquesaSK === 'function' && jugMarquesaSK, muneca: typeof jugMunecaSK === 'function' && jugMunecaSK, coronel: typeof jugCoronelSK === 'function' && jugCoronelSK, soldado: typeof jugSoldadoSK === 'function' && jugSoldadoSK }[fnom], pz = typeof q === 'string' ? q.split('.').reduce((a, k) => a && a[k], D) : q; if (typeof f !== 'function' || !pz) continue; f(put_, tt, pz[0], pz[1], { ...D.opcSK(pz[0], pz[1]), ...jo }); }
    if (o.corte && D.sillas && typeof jugCorteSK === 'function') jugCorteSK(put_, tt, D.sillas, { vista: 'frente', anim: 'sentada', asiento: D.asiento, ...(o.corte === true ? {} : o.corte) });
    if (o.marcas) put_(CAM.z + 20, () => { ctx.save(); ctx.font = '700 15px monospace'; ctx.textAlign = 'center'; const mk_ = (p, s, c) => { if (!p || p[2] - CAM.z < 30) return; const q2 = PJ(p[0], -p[1], p[2]); ctx.fillStyle = c; ctx.fillRect(q2[0] - 3, q2[1] - 3, 6, 6); ctx.fillText(s, q2[0], q2[1] - 8); };
      const rec = (v, nom, n) => { if (!v || n > 2) return; if (Array.isArray(v)) { if (typeof v[0] === 'number') mk_(v.length === 2 ? [v[0], 0, v[1]] : v, nom, v.length === 2 ? '#fff' : '#f66'); else v.forEach((q, i) => rec(q, nom[0] + i, n + 1)); } else if (typeof v === 'object') { if (typeof v.x === 'number' && typeof v.z === 'number') mk_([v.x, v.alto || 0, v.z], nom, '#5ff'); for (const k in v) rec(v[k], k, n + 1); } };
      for (const k in D) if (typeof D[k] !== 'function') rec(D[k], k, 0); ctx.restore(); }); } });
}
/* =====================================================================
   LA CARGA: solo en el capítulo 6 (en los demás, este archivo no pinta nada: todo es perezoso)
   ===================================================================== */
if (typeof LOAD_SERIE_SK !== 'undefined') LOAD_SERIE_SK.push(
  ['Empapelando el cielo (florecitas)…', () => { if (!casEsCap6SK()) return; casPapelPintaSK(); casCieloPintaSK(); }],
  ['Peinando la alfombra, hebra a hebra…', () => { if (!casEsCap6SK()) return; casPraderaPintaSK(); }],
  ['Trenzando la cesta del montaplatos…', () => { if (!casEsCap6SK()) return; casEscPintaSK(); }],
  ['Poniendo la mesa (doce cubiertos)…', () => { if (!casEsCap6SK()) return; casSalPintaSK(); casPasPintaSK(); }]);
