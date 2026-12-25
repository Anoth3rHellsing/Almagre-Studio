/* =====================================================================
   SKI · CAPÍTULO 13 «EL DESAGÜE» · 7 · HASTA CUÁNDO (sceneHastaSK, SKHAS) y 8 · LA CADENA (sceneCadenaSK, SKCAD) (D48) · cadTiemposSK() · prefijo cad / CAD_
   EN LA ORILLA el engaño se descubre leyendo: la vara por una cara baja y por la otra sube; el rastro de ella llega hasta la cadena y su huella mide lo mismo que el ojo del remolino. Nadie lo dice.
   Luego SKI deja de hablar y hace: el tarro, Merma, la capa, Ganga, el aire.
   BAJO EL AGUA, SKI no puede hablar: cada gesto, en un plano limpio y con su sitio. La decisión no tiene cara: postura, manos y la máscara encendida. Después, una burbuja y nada más.
   QUEDA PARA LOS SIGUIENTES: Ganga en la boca de Brusca, la capa por encima del tarro grande (cadCapaTarroSK) y Merma dentro, asomada.
   ===================================================================== */
const CAD_SK = { pl: {}, T: {} };
const cadClSK = (v, a = 0, b = 1) => v < a ? a : v > b ? b : v, cadSuSK = u => { u = cadClSK(u); return u * u * (3 - 2 * u); }, cadTrSK = (t, a, b) => cadSuSK((t - a) / Math.max(1e-6, b - a)), cadMzSK = (a, b, u) => a + (b - a) * u;
/* los sitios (cm): el tarro grande y quien se queda con él */
const CAD_TARRO_SK = [190, 120], CAD_HUELLA_SK = [322, 268], CAD_BRUSCA_SK = [14, 104], CAD_PLIEGO_SK = [300, 104];

/* =====================================================================
   1 · LOS PLANOS: [desde, nombre]
   ===================================================================== */
function cadPlanosSK(q) { if (CAD_SK.pl[q]) return CAD_SK.pl[q]; const H = SKHAS, C = SKCAD; return CAD_SK.pl[q] = q === 'has' ? [
  /* la vara */ [H.A, 'sale'], [H.A + 2.3, 'llega'], [H.vara, 'vara'], [H.rayas + 2.5, 'dedo'], [H.futuro + .7, 'futuro'], [H.todavia - .4, 'todavia'],
  /* con qué */ [H.hastacuando - .15, 'cuando'], [H.gira - .1, 'gira'], [H.gira + 1.8, 'cadena'], [H.cartel, 'cartel'], [H.cartel + 1.95, 'conque'], [H.nadie - .05, 'huella'], [H.nadie + 1.35, 'ojo'],
  /* sin hablar */ [H.cuna, 'rueda'], [H.cuna + 1.75, 'acuesta'], [H.cuna + 3.5, 'cojin'], [H.notoca - .12, 'notoca'], [H.capa - .36, 'capa'], [H.capa + 1.62, 'ganga'], [H.loscuide - .15, 'cuide'], [H.aeso - .2, 'aeso'], [H.coge - .1, 'coge']] : [
  /* bajar */ [C.A, 'entra'], [C.A + 2.5, 'moneda'], [C.cosas - .05, 'corona'], [C.cosas + 2.05, 'zapato'], [C.veinte - .1, 'manos'], [C.veinte + 2.75, 'piano'], [C.corriente - .15, 'corriente'], [C.aro, 'picado'],
  /* ella */ [C.ella, 'asoma'], [C.ella + 1, 'vertigo'], [C.paraarriba - .15, 'paraarriba'], [C.senala - .05, 'senala'], [C.justo - .12, 'justo'], [C.muneca - .1, 'muneca'], [C.mentir - .12, 'mentir'], [C.mentir + 3.55, 'escucha'],
  /* la que no llega y la que no va */ [C.estira - .1, 'estira'], [C.estira + 1.6, 'negra'], [C.ahora - .12, 'ahora'], [C.nosube - .2, 'nosube'], [C.herida - .12, 'herida'], [C.herida + 3.1, 'nada'],
  /* el palo */ [C.palo - .1, 'arriba'], [C.palo + 1.45, 'abajo'], [C.parte - .1, 'parte'], [C.entiende, 'entiende'], [C.masabajo - .12, 'masabajo'], [C.corazon - .1, 'corazon'], [C.pormi - .15, 'pormi'], [C.suelta, 'suelta'], [C.oscuro, 'oscuro'],
  /* la burbuja */ [C.burbuja, 'burbuja'], [C.quieta + .95, 'cenital'], [C.quieta + 2.2, 'ras'], [C.pop + 1.15, 'lodelaire'], [C.lodelaireE + .3, 'orilla']]; }
function cadPlanoSK(t) { const q = t < SKCAD.A ? 'has' : 'cad', L = cadPlanosSK(q); let i = 0; while (i < L.length - 1 && t >= L[i + 1][0]) i++; const a = L[i][0], b = i < L.length - 1 ? L[i + 1][0] : (q === 'has' ? SKHAS : SKCAD).END; return { n: L[i][1], q, i, a, b, e: t - a, u: (t - a) / (b - a) }; }
const cadNombrePlanoSK = t => cadPlanoSK(t).n;

/* =====================================================================
   2 · LO QUE SE PINTA AQUÍ: el rastro de ella en el barro y la capa sobre el tarro
   ===================================================================== */
/* EL RASTRO: de la puerta de la casa a la orilla vieja, 91 cm de ancho, mojado; acaba en la huella redonda de quien se sentó ahí a pensárselo, al lado de la cadena. Una textura en el plano del suelo (1 px = 1,3 cm) */
function cadRastroTexSK() { if (CAD_SK.T.rastro) return CAD_SK.T.rastro; const X0 = -420, X1 = 400, Z0 = 196, Z1 = 340, e = 1.3, w = Math.round((X1 - X0) / e), h = Math.round((Z1 - Z0) / e), c = mk(w, h), g = c.getContext('2d'), im = g.createImageData(w, h), D = im.data, [hx, hz] = CAD_HUELLA_SK, BA = [0, 8, 2, 10, 12, 4, 14, 6, 3, 11, 1, 9, 15, 7, 13, 5];
  const cz = x => 262 + 16 * Math.sin(x * .012 + 1.2) * cadClSK((hx - x) / 200) + (hz - 262) * cadTrSK(x, hx - 160, hx);
  for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) { const x = X0 + (i + .5) * e, z = Z1 - (j + .5) * e, k = (j * w + i) * 4, by = (BA[(j & 3) << 2 | i & 3] + .5) / 16 - .5, on = 1.6 * Math.sin(x * .09 + z * .05) + 1.2 * Math.sin(x * .031 - 2); let r = null;
    const dh = Math.hypot(x - hx, z - hz) + on * .3, dc = x < hx ? Math.abs(z - cz(x)) + on : 1e9, v = (z - cz(x));
    if (dh < 47) { /* la huella: hundida. La luz viene del lago (de arriba): la pared de allá, en sombra; la de acá, clara; en el piso, las ondas de su faldón */ const a = Math.atan2(z - hz, x - hx), q = dh / 45.5, ry = Math.sin(a * 22) * cadClSK((q - .3) * 2), pared = q > .8 ? Math.sin(a) : 0; if (dh > 43.4) r = hsh(Math.round(a * 14), 4) > .2 && by > -.4 ? [198, 246, 230, 235] : [104, 112, 146, 220]; else { const l = .42 - .5 * pared + .13 * ry * (q < .8 ? 1 : .4) - .14 * (z - hz) / 45 + by * .22; r = l > .8 ? [150, 186, 200, 228] : l > .58 ? [98, 108, 146, 222] : l > .34 ? [66, 68, 106, 222] : l > .14 ? [46, 46, 78, 228] : [30, 28, 54, 234]; if (Math.abs(z - hz + 20 + 2 * Math.sin(x * .2)) < 1.2 && Math.abs(x - hx - 6) < 13 && by > -.3) r = [206, 246, 236, 220]; } }
    else if (dc < 45.5) { const lej = .5 + .5 * cadClSK((x + 420) / 460), st = Math.sin(v * .34 + 1.1 * Math.sin(x * .017) + 3) * .5 + .5, br = hsh(Math.floor(x / 13), Math.floor(v / 5)); if (dc > 42.8) r = br > .22 ? [150, 214, 206, 170 * lej] : null; else if (st > .93 && br > .62) r = [150, 206, 206, 130 * lej]; else r = [40, 44, 82, (62 + 30 * (by > 0 ? 1 : 0) + 34 * st) * lej]; if (dh < 51) r = [120, 116, 156, 150]; }
    if (r) { D[k] = r[0]; D[k + 1] = r[1]; D[k + 2] = r[2]; D[k + 3] = r[3]; } }
  g.putImageData(im, 0, 0); return CAD_SK.T.rastro = { T: { c, g, w: X1 - X0, h: Z1 - Z0, d: 1 / e }, X0, X1, Z0, Z1 }; }
function cadRastroSK(put_, t) { put_(8.95e4, () => { const R = cadRastroTexSK(); if (R.Z1 - CAM.z < 30) return; ctx.save(); ctx.imageSmoothingEnabled = false; hplane(R.T, R.X0, R.X1, R.Z0, R.Z1, 0); ctx.restore(); }); }
/* el borde de la huella, encendido: se queda en la vista al cortar al remolino, encima del ojo. Es del tamaño exacto */
function cadAroHuellaSK(put_, C, k) { if (k <= .02) return; put_(8.9e4, () => { ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); const px = Math.max(1, Math.round(H / 360)); for (let i = 0; i < 132; i++) { const a = i / 132 * TAU, p = toPx(PJ(C[0] + 45.5 * Math.cos(a), 0, C[1] + 45.5 * Math.sin(a))); ctx.globalAlpha = k * (.6 + .4 * hsh(i, 5)); ctx.fillStyle = '#c8fae8'; ctx.fillRect(Math.round(p[0] / px) * px - px, Math.round(p[1] / px) * px - px, 2 * px, 2 * px); } ctx.restore(); }); }
/* LA CAPA DE SKI sobre el tarro, echada como una manta: la capucha vacía se ha quedado hecha un bulto a la izquierda, con el broche; por delante cuelga corta y torcida (se ven el cristal, el cojín y «SK…») y a la derecha, larga, con su bocado.
   Cada pliegue: el hueco, casi negro; su filo, violeta claro; y se apaga hacia el siguiente. La luz, de arriba y de la izquierda, como en él. modo 0: tapa la boca · 1: la misma, con la boca abierta, para que Merma se asome. En sus píxeles (2,6 cm); horneada una vez */
const CAD_CAPA_SK = { w: 56, h: 64, cx: 27, yt: 15, R: 15.6,      /* yt: la fila de la boca del tarro (120 cm) */
  hem: [[-21, 15], [-17, 17.5], [-12, 14.5], [-7, 12], [-2, 13], [3, 17], [7, 23.5], [10, 28], [14, 30], [19, 30.5], [23, 28]],      /* hasta dónde cuelga: [X, filas bajo la boca] */
  val: [[-12.6, -.05, 5], [-6.6, -.02, 8], [-1, .03, 5], [5, .08, 9], [10.6, .12, 4]],      /* los huecos: [X en la boca, lo que se tuerce, fila en que empieza] */
  pal: [[21, 15, 33], [31, 25, 47], [47, 41, 68], [66, 60, 94], [101, 93, 144], [156, 146, 218], [206, 200, 250]] };
function cadCapaTexSK(modo) { const id = 'capa' + modo; if (CAD_SK.T[id]) return CAD_SK.T[id]; const { w, h, cx, yt, R, hem, val, pal } = CAD_CAPA_SK, c = mk(w, h), g = c.getContext('2d'), im = g.createImageData(w, h), D = im.data, N = new Int8Array(w * h).fill(-1), A = (x, y) => x >= 0 && y >= 0 && x < w && y < h ? N[y * w + x] : -1;
  const cuelga = X => { let i = 0; while (i < hem.length - 2 && X > hem[i + 1][0]) i++; return cadMzSK(hem[i][1], hem[i + 1][1], cadSuSK((X - hem[i][0]) / (hem[i + 1][0] - hem[i][0]))); };
  for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) { const X = x + .5 - cx, r = y + .5 - yt, q = Math.max(0, r), arco = Math.sqrt(Math.max(0, 1 - (X / R) ** 2)), canto = 2.3 * arco, f0 = r - canto; let n = -1;
    /* la tela: del filo de atrás de la boca al vuelo */
    const iz = -(R + .9 + 2.4 * Math.pow(q / 25, 1.2) + .5 * Math.sin(q * .55)), de = R + .9 + 4 * Math.pow(q / 32, .9) + .6 * Math.sin(q * .42 + 1);
    if (r > -2.6 * arco - .4 && X > iz && X < de) { let k = -1; for (let i = 0; i < val.length; i++) if (X >= val[i][0] + val[i][1] * q + .5 * Math.sin(q * .3 + i)) k = i; const V = i => val[i][0] + val[i][1] * q + .5 * Math.sin(q * .3 + i), a = k < 0 ? iz : V(k), b = k + 1 < val.length ? V(k + 1) : de, d = X - a, s = cadClSK(d / Math.max(1, b - a)), f = r - canto;      /* f: lo que baja desde el canto de delante */
      if (r <= cuelga(X) + 2 * Math.sin(s * Math.PI) - 1 && Math.hypot(X - 17.2, r - 31.4) > 2.5) {
        if (f < -.5) n = r < -2.6 * arco + .9 ? 5 : Math.abs(X - 3 - r * 2) < 1 || Math.abs(X - 10 + r) < .8 ? 3 : 4;      /* lo de encima: le da el cielo */
        else if (f < .6) n = 6;      /* el canto: debajo hay algo redondo */
        else if (f < 1.7) n = (x * 7) % 5 ? 2 : 3;
        else { const on = k < 0 || f > val[k][2] - 2, an = f > 15 ? 2 : 1.05, p = on && k >= 0 ? an : 0; n = on && d < p ? (f > val[k < 0 ? 0 : k][2] ? 0 : 1) : on && d < p + 1.05 ? 5 : on && d < p + 2.3 ? 4 : s > .8 ? 2 : 3;
          /* la arruga de abajo: la tela tira del broche y vuelve a marcar la redondez */ const ar = f - 4.6 - 1.4 * Math.sin((X + 3) * .16); if (X > -1 && X < 13.5 && n > 1) { if (Math.abs(ar) < .55) n = 5; else if (ar > 0 && ar < 1.6) n = 2; } } } }
    /* la boca abierta */ if (modo && n >= 0 && (X / (R - 1.4)) ** 2 + (r / 2.2) ** 2 < 1) n = -1; if (modo && n >= 0 && f0 < -.5) n = -1;
    /* la capucha, vacía, volcada sobre el filo */
    { const hx = X + 10.2, hy = r + 3.2, ro = .3, u = hx * Math.cos(ro) + hy * Math.sin(ro), v = hy * Math.cos(ro) - hx * Math.sin(ro), e = Math.min(Math.pow(Math.abs(u / 8.6), 2.4) + Math.pow(Math.abs(v / 5.3), 2.4), Math.hypot((u + 3) / 5.2, (v + 2.6) / 5) ** 2), U = u - 1.4, o = Math.hypot(U / 5.9, (v - .9 - .05 * U * U + .9) / 2.7), arr = v + 3.1 + .06 * (u + 1) ** 2;
      if (e < 1) n = o < .78 ? (v > 1.2 ? 1 : 0) : o < 1.12 ? (v > 1 ? 4 : 5) : e > .74 && v < 1.5 ? (v < -3.2 ? 6 : 5) : o < 1.5 && v < 1 ? 2 : Math.abs(arr) < .5 && u > -6 ? 2 : Math.abs(arr + 1) < .5 && u > -6 ? 4 : u < -5.4 && Math.abs(v - .4 * u - 3.4) < .6 ? 2 : v > 3 ? 2 : 3; else if (e < 1.36 && f0 > .4 && n > 0) n = 1; }
    N[y * w + x] = n; }
  /* el broche, donde se cerraba el cuello */ const bx = cx - 4, by = yt + 4; const BR = ['.oooo.', 'oWWmoo', 'oWmmdo', 'ommddo', '.oddo.', '..oo..'], BC = { o: [21, 15, 33], W: [246, 246, 255], m: [184, 188, 212], d: [122, 122, 156] };
  /* el vuelo, con su grueso: claro donde le da la luz */ const M = N.slice(); for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) if (M[y * w + x] > 1 && y > yt + 6 && (y + 1 >= h || M[(y + 1) * w + x] < 0)) N[y * w + x] = 4;
  const P = (x, y, q) => { const k = (y * w + x) * 4; D[k] = q[0]; D[k + 1] = q[1]; D[k + 2] = q[2]; D[k + 3] = 255; };
  for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) { const n = N[y * w + x]; if (n >= 0) P(x, y, pal[n]); else if (modo && y < yt + 1.5 && x > cx - 3 && x < cx + 14) continue; else if (A(x - 1, y) >= 0 || A(x + 1, y) >= 0 || A(x, y + 1) >= 0 || A(x, y - 1) >= 0) P(x, y, pal[0]); }
  BR.forEach((f, j) => [...f].forEach((q, i) => { if (BC[q]) P(bx + i - 2, by + j - 2, BC[q]); }));
  g.putImageData(im, 0, 0); return CAD_SK.T[id] = c; }
/* (x, alto, z): el pie del tarro. o: { modo, u 0…1 (cómo cae: 1, ya puesta), zs, luz } */
function cadCapaTarroSK(put_, t, x, alto, z, o = {}) { const u = o.u ?? 1; if (u <= 0) return; put_(o.zs ?? z - .6, () => { const c = cadCapaTexSK(o.modo ? 1 : 0), e = 2.6 * PS(z) * U, r = 1 - Math.pow(1 - cadClSK(u), 2), bo = u < 1 ? 0 : 0, sy = .5 + .5 * r, sx = 1.32 - .32 * r + bo, p = toPx(PJ(x, -(alto + 120 + CAD_CAPA_SK.yt * 2.6 + 46 * (1 - r)), z)), k = Math.max(1, Math.round(e)), W_ = c.width * e * sx, H_ = c.height * e * sy * 1; ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.imageSmoothingEnabled = false; if (o.apaga) { const id = 'ap' + (o.modo ? 1 : 0); let q = CAD_SK.T[id]; if (!q) { q = CAD_SK.T[id] = mk(c.width, c.height); const g = q.getContext('2d'); g.drawImage(c, 0, 0); g.globalCompositeOperation = 'source-atop'; g.fillStyle = 'rgba(96,100,160,.2)'; g.fillRect(0, 0, q.width, q.height); } ctx.drawImage(q, Math.round(p[0] - W_ * CAD_CAPA_SK.cx / CAD_CAPA_SK.w), Math.round(p[1]), W_, H_); } else ctx.drawImage(c, Math.round(p[0] - W_ * CAD_CAPA_SK.cx / CAD_CAPA_SK.w), Math.round(p[1]), W_, H_); ctx.restore(); }); }

/* =====================================================================
   3 · EN LA ORILLA
   ===================================================================== */
/* enc: un nombre de ORI_ENC_SK o una ficha [x, z, escala, alto, pie, dx] */
function cadOriSK(t, enc, o, f) { lightsBegin(); T0(); const q = { ...o }; if (typeof enc === 'string') q.plano = enc; else { camSet(oriCamSK(enc)); if (!q.vivos) { const x = enc[0] + (enc[5] || 0) * .4; q.vivos = [[x, oriOrillaZSK(x, Math.round(nivelSK(t) * 500) / 500) + 170, 330 + 130 / enc[2], .85]]; } }
  const D = oriOrillaSK(put, t, q); if (q.rastro !== false) cadRastroSK(put, t); if (f) f(D); flush(); lightsComp(1); return D; }
/* SKI en tierra, con su bruma, la máscara y el aliento */
function cadSkiSK(t, D, x, z, o = {}) { const { halo, vaho, merma, ...r } = o; if (halo !== 0) luzHaloSK(put, x, z, t, { k: halo ?? .8 }); const R = ski13SK(put, t, x, z, { ...skiEstadoSK(t), ...D.opcSK(x, z), dir: 1, ...r }); luzCaraSK(R, t); if (vaho !== false) sk13VahoSK(put, t, R, { a: .5 }); if (merma) cadMermaSK(t, R, z, merma === true ? {} : merma); return R; }
/* Merma, dormida y sin brillo en la palma izquierda */
function cadMermaSK(t, R, z, o = {}) { const p = o.p || R.palma || R.manoI; if (!p) return null; const L = luzActorSK(p[0], z, t, { y: p[1], alto: 10 }); luzPequeSK(p[0], p[1] + 8, z, t, 'merma', { duerme: true }); return peqSK(put, t, 'merma', p[0] - 1, z, { y: p[1] - 1.5, anim: 'duerme', vista: 'tres4', dir: -1, ...L, sombra: false, zs: z - 1.4, ...o }); }
/* el tarro grande, con Merma dentro (desde que la suelta) y la capa por encima (desde que se la echa) */
const cadSueltaMSK = () => SKHAS.cuna + 3, cadEchaSK = () => SKHAS.capa + 1.2;
function cadTarroSK(t, o = {}) { const [x, z] = CAD_TARRO_SK, giro = o.giro ?? 0, s = t - cadSueltaMSK(), L = luzActorSK(x, z, t, { alto: 30 }); luzHaloSK(put, x, z, t, { alto: 60, r: 190, k: .55 });
  const T_ = utiTarroSK(put, t, 'ski', x, 0, z, { zs: z, giro, brillo: t < cadEchaSK(), dentro: s > -.01 ? (pp, R) => { const c = Math.min(1, s / .22), y = cadMzSK(R.fondo[1] + 26, R.fondo[1] + 1, c * c); if (!o.asomada) peqSK(pp, t, 'merma', x + 2, z, { y, anim: 'duerme', vista: 'tres4', dir: -1, sombra: false, ...L }); else o.asomada(pp, R); } : undefined });
  if (s > 0) luzPequeSK(x, 26, z, t, 'merma', { duerme: true }); cadCapaTarroSK(put, t, x, 0, z, { u: (t - cadEchaSK()) / .3, modo: o.modo, zs: z - .8 }); return T_; }
/* Brusca y Pliego, donde esperan */
const cadBruscaSK = (t, D, o = {}) => { const { x = CAD_BRUSCA_SK[0], z = CAD_BRUSCA_SK[1], ...r } = o; return brusca13SK(put, t, x, z, { ...luzActorSK(x, z, t), dir: 1, anim: gangaSK(t) === 'brusca' ? 'sujetaGanga' : 'quieta', ...r }); };
const cadPliegoSK = (t, D, o = {}) => { const { x = CAD_PLIEGO_SK[0], z = CAD_PLIEGO_SK[1], ...r } = o; return pliego13SK(put, t, x, z, { ...luzActorSK(x, z, t, { alto: 60 }), dir: -1, anim: 'reposo', ...r }); };
const CAD_GIRO_SK = .62;      /* rodando, el tarro acaba con la etiqueta detrás: así se la ve a ella. En «Ese no se toca.» ya da la cara */
/* lo que ha girado, a `d` cm de su sitio, en doceavos de media vuelta: cada paso es un vidrio nuevo (unos 20 ms), y los doce se hacen en la carga */
const cadGiroSK = d => (Math.round((d / 122 + 4) * 12) / 12 + CAD_GIRO_SK) % 2;
const CAD_PASO_SK = 3.25 * 2.6 / .14;      /* lo que anda SKI en un segundo (cm), sin patinar */

function sceneHastaSK(t) { const H = SKHAS, Q = cadPlanoSK(t), n = Q.n, e = Q.e, u = Q.u, arriba = w => { POS[w] = cadAltoSK() * .1; }, abajo = w => { POS[w] = cadAltoSK() * .9; };      /* dónde tiene la cabeza quien habla: el bocadillo va al otro lado */
  const para = H.vara - .45, xs = -46 - CAD_PASO_SK * Math.max(0, para - t), anda = t < para;

  /* ---------- la vara ---------- */
  if (n === 'sale' || n === 'llega') { cadOriSK(t, n === 'sale' ? [-40, 140, 1.14, 430, 330, 26] : [-60, 172, 2.7, 116, 400, 78], {}, D => { cadSkiSK(t, D, xs, 172, { anim: anda ? 'conMermaAnda' : 'conMerma', ...(anda ? { recorrido: xs + 600 } : {}), merma: true }); }); return; }
  if (n === 'vara' || n === 'futuro') { luzAmbSK('horneado'); utiVaraPintaSK(t); return; }
  if (n === 'dedo') { cadOriSK(t, [0, 180, 3.7, 120, 440, 6], { vara: { cara: 1 } }, D => { cadSkiSK(t, D, -46, 172, { anim: 'dedoVara', u: .06 + .6 * cadSuSK((e - .1) / .95), merma: true }); }); return; }
  if (n === 'todavia') { cadOriSK(t, [0, 180, 4.27, 150, 612, 30], { vara: { cara: 1 } }, D => { const b = cadTrSK(t, H.todaviaE - .1, H.todaviaE + .5); cadSkiSK(t, D, -46, 172, { anim: 'dedoVara', u: 1 - .72 * b, merma: true }); }); arriba('ski'); return; }

  /* ---------- ¿con qué? ---------- */
  if (n === 'cuando') { const gi = t > H.hastacuandoE - .25; cadOriSK(t, [-116, 140, 2.9, 104, 390, 26], { vara: { cara: 1 } }, D => { cadSkiSK(t, D, -62, 152, { anim: 'conMerma', vista: gi ? 'espalda' : 'tres4', dir: gi ? 1 : -1, merma: gi ? false : true }); cadPliegoSK(t, D, { x: -196, z: 128, dir: 1, anim: t < H.hastacuando + .55 ? 'lame' : 'ofrecer', t0: H.hastacuando - 1.6, ...(t < H.hastacuando + .55 ? {} : { i: 3 }) }); }); return; }
  if (n === 'gira') { cadOriSK(t, 'gira', {}, null); return; }
  if (n === 'cadena') { cadOriSK(t, 'cadena.larga', {}, D => { cadSkiSK(t, D, 206, 150, { anim: 'conMerma', vista: 'espalda' }); }); return; }
  if (n === 'cartel') { luzAmbSK('horneado'); utiCartelPintaSK(t); return; }
  if (n === 'conque') { const mira = t > H.conque + 1.35; cadOriSK(t, [440, 160, 2.7, 124, 400, -64], {}, D => { cadSkiSK(t, D, 350, 152, { anim: 'conMerma', vista: mira ? 'espalda' : 'tres4', merma: !mira }); cadPliegoSK(t, D, { x: 208, z: 130, dir: 1, anim: 'quieto' }); }); return; }
  if (n === 'huella') { cadOriSK(t, [CAD_HUELLA_SK[0], CAD_HUELLA_SK[1], 2.6, 430, 130, 0], {}, D => { cadSkiSK(t, D, CAD_HUELLA_SK[0] - 84, CAD_HUELLA_SK[1] - 6, { anim: 'conMerma', i: 7, merma: true, halo: .4 }); cadAroHuellaSK(put, CAD_HUELLA_SK, cadTrSK(e, .75, 1.25)); }); return; }
  if (n === 'ojo') { cadOriSK(t, [ORI_HOYO_SK[0], ORI_HOYO_SK[1], 2.6, 430, 130, 0], { vivos: [], items: P => cadAroHuellaSK(P, ORI_HOYO_SK, 1 - cadTrSK(e, .15, 1)) }, null); return; }

  /* ---------- sin hablar ---------- */
  if (n === 'rueda') { const v = cadTrSK(e, 0, 1.6), jx = CAD_TARRO_SK[0], x = cadMzSK(jx - 118, jx, 1 - Math.pow(1 - v, 1.3)), rot = .2 * (1 - cadTrSK(e, 1.3, 1.6)); cadOriSK(t, [90, 118, 2.6, 92, 370, 20], {}, D => { luzHaloSK(put, x, 120, t, { alto: 60, r: 200, k: .5 }); utiTarroSK(put, t, 'ski', x - 4, 0, 120, { giro: cadGiroSK(x - jx), rot }); const R = cadSkiSK(t, D, x - 74, 128, { anim: 'ruedaTarro', recorrido: x + 400, merma: true }); cadPliegoSK(t, D, { x: 330, z: 150 }); cadBruscaSK(t, D, { x: -92, z: 150 }); }); return; }
  if (n === 'acuesta') { cadOriSK(t, [172, 120, 3.9, 86, 370, 6], {}, D => { const R = cadSkiSK(t, D, CAD_TARRO_SK[0] - 47, 126, { anim: 'acuesta', t0: cadSueltaMSK() - 7 * .17 }); if (t < cadSueltaMSK()) cadMermaSK(t, R, 126, { zs: 121 }); cadTarroSK(t, { giro: CAD_GIRO_SK }); }); return; }
  if (n === 'cojin') { cadOriSK(t, [190, 120, 8.2, 40, 300, 0], {}, D => { cadTarroSK(t, { giro: CAD_GIRO_SK }); }); return; }
  if (n === 'notoca') { cadOriSK(t, [196, 120, 3.3, 88, 380, 10], {}, D => { cadTarroSK(t); cadSkiSK(t, D, 92, 126, { anim: 'reposo13' }); cadPliegoSK(t, D, { x: 304, z: 116, anim: t < H.notocaE + .1 ? 'reposo' : 'quieto' }); }); abajo('ski'); return; }
  if (n === 'capa') { const q0 = Q.a - .08, ec = cadEchaSK() - .6; cadOriSK(t, [160, 120, 4.3, 82, 372, 0], {}, D => { cadTarroSK(t); cadSkiSK(t, D, 128, 126, t < ec ? { anim: 'quitaCapa', t0: q0 } : { anim: 'echaCapa', t0: ec }); }); return; }
  if (n === 'ganga') { const t0 = H.capa + 2.6 - .9; cadOriSK(t, [70, 116, 3.1, 92, 380, 12], {}, D => { cadTarroSK(t); cadSkiSK(t, D, 116, 118, { anim: 'daGanga', t0, dir: -1 }); cadBruscaSK(t, D, { x: -6, z: 112, dir: 1 }); }); return; }
  if (n === 'aeso') { cadOriSK(t, [92, 116, 4.3, 82, 372, 0], {}, D => { cadTarroSK(t); cadSkiSK(t, D, 96, 128, { anim: 'reposo13' }); cadBruscaSK(t, D, { x: -52, z: 120 }); }); arriba('ski'); return; }
  if (n === 'cuide') { cadOriSK(t, [200, 116, 2.9, 92, 380, -14], {}, D => { cadTarroSK(t); cadSkiSK(t, D, 96, 128, { anim: 'reposo13' }); cadPliegoSK(t, D, { x: 304, z: 116, anim: 'reposo' }); cadBruscaSK(t, D, { x: -52, z: 120 }); }); return; }
  /* la última respiración grande: un solo plano, al borde del agua */
  const k = cadTrSK(t, H.coge + .3, H.coge + 3); cadOriSK(t, [372, 440, 3 + .5 * k, 112, 412 + 14 * k, 44], { poste: false, cartel: false, vara: false }, D => { oriCadenaSK(put, t, {}); cadSkiSK(t, D, 352, 436, { anim: 'cogeAire', halo: 1 }); }); }
const cadAltoSK = () => H;      /* en sceneHastaSK, H son las marcas */

/* =====================================================================
   4 · BAJO EL AGUA
   ===================================================================== */
/* SKI en la cadena, con cualquier encuadre de 'baja' o 'embudo'. o: las del encuadre · s: las de SKI (false: no está) · r: las de ella (sin r, no está) */
function cadAguaSK(t, plano, o, s, r) { lightsBegin(); T0(); let R = null; const f = /^baja/.test(plano) ? honBajaSK : honEmbudoSK;
  const D = f(put, t, { plano, ...o, items: (P, tt, D) => { const [x] = D.cadena(D.pies + 80);
    if (s !== false) R = D.en([x, D.pies, 0], (q, X, Z, y) => { luzHaloSK(q, X, Z, t, { y, k: 2.4, r: 210, zs: Z + 60, col: [96, 116, 176] }); const { palo, ...ss } = s, R_ = ski13SK(q, t, X, Z, { ...skiEstadoSK(t), ...D.opcSK(x, D.pies + 90, 0), dir: 1, ...ss, y, cadena: X }); if (palo) cadPaloSK(q, t, R_, Z); return R_; });
    if (r) D.en([0, 0, 0], (q, X, Z, y) => reco13SK(q, t, X, Z, { ...D.opcSK(0, 60, 0, { ski: false }), dir: -1, ...r, y })); } }); flush(); lightsComp(1); return { D, R }; }
/* EL PALO QUE NO EXISTE: lo que flota en el agua se queda en fila entre los dos puños, y con el crac salta */
function cadPaloSK(q, t, R, Z) { const p = R && R.palo; if (!p || !p.a || !p.b) return; const e = t - SKCAD.parte, c = e - 1.4, k = cadTrSK(e, .35, .7) * (1 - cadTrSK(e, 2.2, 3)); if (k <= .02) return; const a = p.a, b = p.b, dx = b[0] - a[0], dy = b[1] - a[1], L = Math.hypot(dx, dy) || 1, ux = dx / L, uy = dy / L, n = 25;
  q(Z - 3, () => { ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); const px = Math.max(1, Math.round(H / 360)); for (let i = 0; i < n; i++) { const s = -26 + (L + 52) * i / (n - 1), h1 = hsh(i, 41), h2 = hsh(i, 43); let x = a[0] + ux * s, y = a[1] + uy * s, al = k * (.7 + .3 * h1); if (c > 0) { const m = 1 - Math.abs(s / L - .5) * 1.5, v = Math.max(0, m) * (1 - Math.exp(-c * 3.5)); x += (26 * (h1 - .5) + 6) * v; y += (20 + 40 * h2) * v * (i % 2 ? 1 : -.7) - 6 * c * v; al *= m > .25 ? Math.exp(-c * 1.1) : 1; } const P = toPx(PJ(x, -y, Z)), w = (h2 > .5 ? 3 : 2) * px; ctx.globalAlpha = al; ctx.fillStyle = h1 > .5 ? '#e8f6ff' : '#a8d4e8'; ctx.fillRect(Math.round(P[0] / px) * px, Math.round(P[1] / px) * px, w, w); } ctx.restore(); }); }
/* el corazón, en el borde del cuadro: se cierra un poco con cada latido */
function cadPulsoSK(t, k) { const l = latidoSK(t) * k; if (l < .03) return; luzBrillaSK(() => { ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); const n = Math.round(l * 12) / 12, g = ctx.createRadialGradient(W / 2, H / 2, H * (.5 - .08 * n), W / 2, H / 2, W * .6); g.addColorStop(0, 'rgba(8,4,22,0)'); g.addColorStop(1, `rgba(8,4,22,${.62 * n})`); ctx.globalCompositeOperation = 'source-over'; ctx.fillStyle = g; ctx.fillRect(0, 0, W, H); ctx.restore(); }); }
/* mientras habla Grímr se le encienden las runas; al entenderlo, se quedan encendidas y quietas */
function cadRunasSK(t) { const C = SKCAD; if (t > C.entiende && t < C.masabajo + .1) return 1; let v = 0; for (const d of DLG) if (d.who === 'grimr' && d.t > C.A && d.t < C.END) v = Math.max(v, Math.min(cadTrSK(t, d.t - .15, d.t + .1), 1 - cadTrSK(t, d.end, d.end + .4))); return v; }

/* LA PIEDRA de los encuadres del embudo. La memoria de honEmbudoGSK guarda 27 y entre todos preparamos 33: los del embudo, que son los primeros, se perdían antes de llegar aquí y cada corte costaba 130–180 ms. Se guardan aparte, fuera de esa cuenta, y se devuelven al entrar en la escena */
const CAD_PIEDRA_SK = new Map();
function cadPiedraSK(plano, o) { const M = HON_SK.G; honPreparaSK(plano, SKCAD.ella, o); const k = [...M.keys()].pop(); if (k !== undefined) { CAD_PIEDRA_SK.set(k, M.get(k)); M.delete(k); } }
function cadPonPiedraSK() { const M = HON_SK.G; for (const [k, G] of CAD_PIEDRA_SK) if (!M.has(k)) M.set(k, G); }

function sceneCadenaSK(t) { cadPonPiedraSK(); const C = SKCAD, Q = cadPlanoSK(t), n = Q.n, e = Q.e, u = Q.u, ru = cadRunasSK(t), S = o => ({ ...(ru > .05 ? { runas: ru } : {}), ...o }), arriba = w => { POS[w] = H * .1; }, abajo = w => { POS[w] = H * .9; };
  const baja = (p, o = {}) => cadAguaSK(t, 'baja.' + p, o, S({ anim: 'bajaCadena' }));
  /* ---------- bajar ---------- */
  if (n === 'entra') { baja('entra'); return; }
  if (n === 'moneda' || n === 'corona' || n === 'zapato' || n === 'piano' || n === 'corriente') { baja(n); if (n === 'piano') abajo('grimr'); return; }
  if (n === 'manos') { baja('manos', { da: -44 }); return; }
  if (n === 'picado') { baja('picado'); return; }
  /* ---------- ella ---------- */
  if (n === 'asoma') { cadAguaSK(t, 'embudo.aro', CAD_ENC_SK.asoma, { anim: 'miraAbajo' }); return; }
  if (n === 'vertigo') { cadAguaSK(t, 'embudo.vertigo', {}, false); return; }
  if (n === 'paraarriba') { luzAmbSK('horneado'); rc13CaraSK(t, 'encajada', { t0: C.paraarriba - .3 }); arriba('recolectora'); return; }
  if (n === 'senala') { const a = C.senala + 1.12; cadAguaSK(t, 'embudo.aro', CAD_ENC_SK.dos, t < a ? { anim: 'senala13', t0: C.senala - .15, dur: .9 } : { anim: 'senalaArriba', t0: a, dur: .7 }, { anim: 'encajada' }); return; }
  if (n === 'justo') { luzAmbSK('horneado'); rc13CaraSK(t, 'encajada', { t0: C.justo - .8, sube: 26, pan: 30 }); arriba('recolectora'); return; }
  if (n === 'muneca') { cadAguaSK(t, 'embudo.aro', CAD_ENC_SK.parte, { anim: 'muneca', t0: C.muneca - .05 }, { anim: 'encajada' }); return; }
  if (n === 'mentir') { luzAmbSK('horneado'); rc13CaraSK(t, 'encajada', { t0: C.mentir - .5, pan: -34 }); arriba('recolectora'); return; }
  if (n === 'escucha') { cadAguaSK(t, 'embudo.contra', {}, { anim: 'miraAbajo' }); arriba('recolectora'); return; }      /* desde donde está ella */
  /* ---------- la que no llega, la que no va ---------- */
  if (n === 'estira') { cadAguaSK(t, 'embudo.aro', CAD_ENC_SK.dos, { anim: 'estiraI', t0: C.estira }, { anim: 'encajada' }); return; }
  if (n === 'negra') { cadAguaSK(t, 'embudo.aro', CAD_ENC_SK.parte, { anim: 'mandaNo', t0: Q.a - .12 }, { anim: 'encajada' }); return; }
  if (n === 'ahora') { cadAguaSK(t, 'embudo.contra', {}, S({ anim: 'miraArriba' })); arriba('grimr'); return; }
  if (n === 'nosube') { cadAguaSK(t, 'embudo.picado', {}, S({ anim: 'miraAbajo' }), { anim: 'encajada' }); return; }
  if (n === 'herida') { cadAguaSK(t, 'embudo.aro', CAD_ENC_SK.solo, S({ anim: 'carrillos' })); return; }
  if (n === 'nada') { cadAguaSK(t, 'embudo.aro', CAD_ENC_SK.parte, S({ anim: 'miraAbajo' })); return; }      /* Grímr no puede nada: solo él y la cadena */
  /* ---------- el palo ---------- */
  if (n === 'arriba') { cadAguaSK(t, 'embudo.contra', {}, { anim: 'miraArriba' }); return; }
  if (n === 'abajo') { const a = C.palo + 2.55; cadAguaSK(t, 'embudo.aro', CAD_ENC_SK.parte, t < a ? { anim: 'miraAbajo' } : { anim: 'pecho', t0: a }, { anim: 'encajada' }); return; }
  if (n === 'parte' || n === 'entiende') { const i = b13Keys([[C.parte, 0], [C.parte + .15, 1], [C.parte + .4, 2], [C.parte + .65, 3], [C.parte + 1.15, 4], [C.parte + 1.3, 5], [C.parte + 1.4, 6], [C.parte + 1.6, 7], [C.parte + 1.9, 8], [C.parte + 2.1, 9], [C.parte + 2.3, 10]], t, true); cadAguaSK(t, 'embudo.aro', CAD_ENC_SK[n], S({ anim: 'parte', i: Math.floor(i + .01), palo: 1 }), { anim: 'encajada' }); return; }
  if (n === 'masabajo') { cadAguaSK(t, 'embudo.picado', {}, S({ anim: 'miraAbajo' }), { anim: 'encajada' }); return; }
  if (n === 'corazon') { cadAguaSK(t, 'embudo.vertigo', {}, false); cadPulsoSK(t, 1); return; }      /* lo que hay más abajo */
  if (n === 'pormi') { cadAguaSK(t, 'embudo.aro', CAD_ENC_SK.solo, S({ anim: 'carrillos' })); cadPulsoSK(t, .6); arriba('grimr'); return; }
  if (n === 'suelta') { luzAmbSK('horneado'); utiSueltaPintaSK(t); return; }
  if (n === 'oscuro') { cadCaeSK(t, e); return; }
  /* ---------- la burbuja ---------- */
  if (n === 'burbuja') { lightsBegin(); T0(); honBurbujaSK(put, t); flush(); lightsComp(1); return; }
  if (n === 'cenital') { lightsBegin(); T0(); honSuperficieSK(put, t, { plano: 'superficie.cenital' }); flush(); lightsComp(1); return; }
  if (n === 'ras') { lightsBegin(); T0(); honSuperficieSK(put, t, { plano: 'superficie.ras', items: (P, tt, D) => { const [x, z] = D.sitios.tarro; cadCapaTarroSK(P, t, x, 5, z, { modo: 1, zs: z - 2, apaga: 1 }); } }); flush(); lightsComp(1); return; }
  if (n === 'lodelaire') { peqCaraSK(t, 'pop', { sube: -40 }); return; }
  /* la orilla: los que esperan, mirando el agua */
  cadOriSK(t, [160, 120, 3.05, 96, 376, 14], { rastro: false }, D => { const [x, z] = CAD_TARRO_SK, L = luzActorSK(x, z, t, { y: 110, alto: 20 }); cadTarroSK(t, { modo: 1, asomada: pp => peqSK(pp, t, 'merma', x, z, { y: 119, anim: 'asomada', vista: 'tres4atras', corta: 123, sombra: false, ...L }) }); cadBruscaSK(t, D, { x: -4, z: 128 }); cadPliegoSK(t, D, { x: 300, z: 126, dir: 1, anim: 'quieto' }); }); }
/* los encuadres propios del embudo: la ficha 'embudo.aro' más cerca. asoma: aún sin ella · parte: de cintura para arriba, las dos manos · entiende: la máscara y las dos mitades · dos: los dos, con lo que les separa · solo: él, con el resto del cuadro vacío */
const CAD_ENC_SK = { asoma: { da: 16 }, dos: { D: 165, dx: 26, da: -138 }, solo: { k: 1.12, dx: 62, da: -22 }, parte: { k: 1.7, dx: -18, da: 12 }, entiende: { k: 2.15, dx: -30, da: 26 } };
/* SKI SE CAE: de espaldas, sin prisa; lo oscuro se lo queda antes de que toque nada, y la luz de ella se apaga con él */
function cadCaeSK(t, e) { lightsBegin(); T0(); const v = e < .5 ? .66 * e * e : .165 + .66 * (e - .5), alto = 262 - 150 * v, os = cadTrSK(e, .8, 2.55);
  honEmbudoSK(put, t, { plano: 'embudo.cae', ella: honEllaLuzSK(t) * (1 - .82 * cadTrSK(e, .9, 2.9)), items: (P, tt, D) => { const [x] = D.cadena(400); if (os < .99) D.en([x + 40 + 26 * v, alto, 0], (q, X, Z, y) => ski13SK(q, t, X, Z, { ...skiEstadoSK(t), ...D.opcSK(x, 330, 0, { oscuro: os }), anim: 'suelta', i: Math.min(13, 4 + Math.floor(e / .26)), dir: 1, y, a: 1 - cadTrSK(e, 2.2, 2.58) }));
    D.en([0, 0, 0], (q, X, Z, y) => reco13SK(q, t, X, Z, { ...D.opcSK(0, 60, 0, { ski: false, oscuro: .9 * cadTrSK(e, .5, 2.2) }), anim: 'encajada', y, dir: -1 })); } }); flush(); lightsComp(1); }

/* =====================================================================
   5 · LOS TIEMPOS (para 65_musica.js) Y LA CARGA
   ===================================================================== */
function cadTiemposSK() { const H = SKHAS, C = SKCAD, P = n => cadPlanosSK('cad').find(q => q[1] === n)[0]; return {
  SKHAS: {
    rayas: [H.rayas + .95, H.rayas + 1.4, H.rayas + 1.85, H.rayas + 2.4, H.futuro + .9, H.futuro + 2, H.futuro + 3.3, H.futuro + 4.8],      /* el dedo, por cada raya: los cuatro nombres (ligeros) y las cuatro del futuro (cada una, más hueca) */
    gira: H.rayas + .1,                     /* la vara da la vuelta */
    rueda: [H.cuna, H.cuna + 1.6],          /* el tarro grande, rodando sobre su canto */
    cojin: H.cuna + 3.2,                    /* Merma toca el cojín */
    quita: H.capa + .04,                    /* se la quita: el vuelo de la tela */
    echa: H.capa + 1.2,                     /* la suelta: cae sobre el cristal en ,3 s */
    ganga: H.capa + 2.6,                    /* los dientes se cierran en la hoja */
    bocanada: [H.coge + .5, H.coge + 2.7],  /* coge aire; desde ahí, lo aguanta */
    huella: H.nadie - .05, ojo: H.nadie + 1.35 },      /* la huella y, encima, el ojo del remolino: el mismo tamaño */
  SKCAD: {
    entra: C.A + .05,
    manos: Array.from({ length: 21 }, (_, i) => +(C.A + 1.1 * i + .5).toFixed(2)).filter(x => x < C.ella),      /* cada mano que se cierra en la cadena (brazadaSK) */
    corona: C.cosas + .78, zapato: C.cosas + 3.13, piano: C.veinte + 4,      /* cada cosa, cuando la tiene al lado (hondoSK = 6, 9 y 13 m) */
    aro: C.aro + .6,                        /* se acaba la cadena */
    frascos: [C.paraarriba + 1.2, C.justo + 1, C.mentir + 1.6],      /* un frasco que se vacía, en cada primer plano */
    senala: C.senala + .4, senalaArriba: C.senala + 1.65,
    muneca: [C.muneca + .67, C.muneca + 1.21],
    estira: C.estira + .8, negra: C.estira + 2.3,      /* la izquierda, a tope · la negra se mira las uñas */
    pecho: C.palo + 3.1,
    coge: C.parte + .2, parte: C.parte + 1.4,          /* agarra el palo · CRAC (no se oye: no hay palo) */
    entiende: C.entiende,                   /* las runas, encendidas y quietas */
    suelta: [C.suelta + .45, C.suelta + .8, C.suelta + 1.15, C.suelta + 1.5, C.suelta + 1.85],      /* cada dedo empieza a abrirse (meñique … pulgar); 0,35 s después está abierto */
    traga: C.oscuro + 2.55,                 /* lo oscuro se lo queda */
    burbuja: C.burbuja + .4,                /* sale */
    pasa: { piano: C.burbuja + 5.4, zapato: C.burbuja + 7.5, corona: C.burbuja + 8.2 },      /* junto a qué va pasando (es silencio: por si hace falta) */
    llega: C.quieta + 1.2, pop: popSK(), orilla: P('orilla') } }; }
LOAD_SK.push(['Quitándose la capa…', () => { cadRastroTexSK(); cadCapaTexSK(0); cadCapaTexSK(1); for (const k in HON_ENC_SK.embudo) if (HON_ENC_SK.embudo[k].piedra) cadPiedraSK('embudo.' + k); for (const k in CAD_ENC_SK) cadPiedraSK('embudo.aro', CAD_ENC_SK[k]); for (let i = 0; i < 13; i++) { const L = []; ctx.save(); utiTarroSK((z, f) => L.push(f), SKHAS.cuna + .5, 'ski', 0, 0, 120, { giro: cadGiroSK(-122 * i / 12), a: 1e-6, sombra: false }); L.forEach(f => f()); ctx.restore(); } }]);
