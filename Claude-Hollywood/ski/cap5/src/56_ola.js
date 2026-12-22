/* =====================================================================
   SKI · capítulo 5 «Los Huecos» · 56_ola.js (prefijo ola) · el escenario de la ola: la nave a contraluz
   Para el clímax: la misma nave, vista de canto o en escorzo, con la niebla encendida por detrás (hielo y turquesa) y todo lo que importa delante,
   en silueta con su filo de luz. El montón es el de E2 (domLlegaSK) GIRADO: olaGiroSK(phi) da la vuelta al mundo de la vista B alrededor de la base
   de la estantería de SKI (350, 300). phi 0 = la vista B; phi PI/2 = de canto (las estanterías llegan por la derecha y caen hacia la izquierda);
   entre medias, escorzo: la fila de los diez se va hacia el fondo con la estantería inclinada encima.
   · olaFondoSK(t, o)            el fondo, el suelo y los haces (se pinta el primero, con la cámara puesta)
   · olaEscenaSK(t, cam, o, fn)  una escena entera: fondo, fn(put_, t, D), haces de delante, grado
   · olaMontonSK(t, cam, o)      el montón girado con SKI y los Huecos
   · olaHuecoSK / olaGolpeSK / olaRayasSK / olaPolvoSK / olaAstillasSK / olaOnoSK   piezas
   Todo es función de t.
   ===================================================================== */
const OLA_SK = {};
const OLA_COL_SK = { NIEBLA: [122, 166, 190], MEDIO: [46, 78, 118], ARRIBA: [10, 15, 34], FILO: [196, 238, 255], HAZ: [176, 226, 255], AMBAR: [255, 196, 120] };
/* una pared de estanterías que sube hasta perderse (tesela de 900 × 2400 cm a 5 cm por píxel): madera, frascos (algunos encendidos), una escalera de mano y un
   pasillo abierto por donde entra la luz de detrás. nb 0…1: lo comida que está por la niebla */
function olaMuroPintaSK(sem, nb, abre = 5) { const C = OLA_COL_SK, M = almRampaSK('viejo'), MH = almRampaSK('hielo');
  return decTexSK(decPixSK(180, 480, (x, y) => { const X = x * 5, Y = 2400 - y * 5, tr = Math.floor(X / 150), a = X % 150, f = Math.floor(Y / 88), b = Y % 88, h = q => hsh(tr * 7 + f * 13 + sem * 31, q);
    if (tr === abre) return null; const oscu = clamp((Y - 520) / 1000) * .9, sale = c => mixc(mixc(c, C.NIEBLA, nb * (1 - .35 * oscu)), C.ARRIBA, oscu * .92), mad = v => mixc(decRampaSK(M, v, x, y), decRampaSK(MH, v, x, y), .45);
    /* la luz del pasillo abierto se cuela por el canto de las dos vecinas */ const luzL = tr === (abre + 5) % 6 ? Math.exp(-(150 - a) / 26) : tr === (abre + 1) % 6 ? Math.exp(-a / 26) : 0;
    let c; if (a < 10) c = mad(a < 5 ? .62 : .44); else if (b < 9) c = mad(b >= 5 ? .74 : .34);
    else { c = mad(.14 + .05 * (Math.floor(a / 14) % 2) - (b > 74 ? .08 : 0)); const s = Math.floor((a - 10) / 35), du = (a - 10) % 35, q = hsh(tr * 11 + f * 17 + s, sem + 3), w = 10 + 6 * hsh(s + f, tr + 2), al = 20 + 36 * hsh(s + f * 3, tr + sem), e = Math.abs(du - 17);
      if (q < .74 && e < w && b < 9 + al) { const tapa = b > 9 + al - 7; if (q < .5) { const enc = q < .13 ? 1 : 0, liq = q % .1 < .04 ? [255, 190, 104] : q % .1 < .07 ? [104, 226, 206] : [164, 150, 255]; if (tapa) c = e < w * .7 ? mad(.6) : c; else { const lleno = b < 9 + al * .62; c = lleno ? mixc(mixc([70, 96, 116], liq, .35), liq, enc) : [92, 120, 138]; if (enc && lleno && e < w * .5) c = mixc(liq, [255, 255, 240], .5); if (e > w - 5 && du < 17) c = mixc(c, [210, 236, 250], .4); } }
        else { c = mad(.36 + .16 * hsh(s, f + 5)); if (Math.abs(b - 9 - al * .5) < 5 && e < w * .5) c = [212, 204, 182]; } } }
    if (sem !== 1 && tr === 2 && Math.abs(a - 60) < 40 && Y < 1100) { const la = Math.abs(a - 60); if (la > 33) c = mad(.85); else if (Y % 34 < 5) c = mad(.7); }
    return mixc(sale(c), [214, 244, 255], luzL * .6 * (1 - oscu)); }), 5); }
function olaPintaSK() { if (OLA_SK.hecho) return OLA_SK; const C = OLA_COL_SK;
  OLA_SK.cielo = decPixSK(8, 180, (x, y) => { const u = y / 179; return u < .5 ? mixc(C.ARRIBA, C.MEDIO, sm(u / .5)) : mixc(C.MEDIO, C.NIEBLA, sm(clamp((u - .5) / .34))); });
  OLA_SK.muros = [olaMuroPintaSK(1, .74, 1), olaMuroPintaSK(2, .5, 4), olaMuroPintaSK(3, .2, 5)];
  /* el suelo: tablas que se van a la niebla, con el brillo de la luz de detrás */
  OLA_SK.suelo = almSueloPintaSK({ x0: 0, x1: 880, z0: -900, z1: 2700 }, 5, almRampaSK('hielo'), (X, Z) => { const n = clamp((Z + 100) / 2300), br = N2(X * .02, Z * .006); return [.02 + .1 * br, C.NIEBLA, clamp(Math.pow(n, .8) * .95 + br * .1 * n)]; }, 880);
  OLA_SK.haz = decPixSK(64, 128, (x, y) => { const v = y / 127, w = .3 + .2 * v, d = Math.abs(x / 63 - .5) / w; if (d >= 1) return null; return [255, 255, 255, 255 * Math.pow(1 - d, 1.5) * (.9 - .65 * v)]; });
  OLA_SK.hecho = true; return OLA_SK; }
/* un haz inclinado de pantalla (x, ancho y largo en fracciones del cuadro), que respira despacio */
function olaHazSK(t, x, w, l, rot, a, i = 0) { const img = OLA_SK.hazT || (OLA_SK.hazT = decLienzoSK(64, 128, g => { g.drawImage(OLA_SK.haz, 0, 0); g.globalCompositeOperation = 'source-in'; g.fillStyle = cssc(OLA_COL_SK.HAZ); g.fillRect(0, 0, 64, 128); }));
  ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalCompositeOperation = 'lighter'; ctx.imageSmoothingEnabled = true; ctx.globalAlpha = clamp(a * (.8 + .2 * Math.sin(t * .6 + i * 2))); ctx.translate(x * W, -H * .08); ctx.rotate(rot + .02 * Math.sin(t * .23 + i)); ctx.drawImage(img, -w * W / 2, 0, w * W, l * H); ctx.restore(); T0(); }
const SH_OLA = () => H / U / 2 + 20;
/* una pasarela de tablas con su barandilla, de estantería a estantería: es un almacén, no una ciudad */
function olaPasarelaSK(z, alto, x0, x1, i) { const s = PS(z), C = OLA_COL_SK, a = PJ(x0, -alto, z), an = SW + 8, o = mixc([30, 34, 48], C.NIEBLA, i ? .34 : .6), l = mixc([92, 96, 104], C.NIEBLA, i ? .3 : .6); ctx.fillStyle = cssc(o); ctx.fillRect(-SW / 2 - 4, a[1], an, 16 * s); ctx.fillRect(-SW / 2 - 4, a[1] - 74 * s, an, 6 * s); ctx.fillStyle = cssc(l); ctx.fillRect(-SW / 2 - 4, a[1] - 2 * s, an, 4 * s); ctx.fillStyle = cssc(o);
  for (let k = Math.floor(x0 / 110); k <= Math.ceil(x1 / 110); k++) { const p = PJ(k * 110, -alto, z); ctx.fillRect(p[0], p[1] - 74 * s, 6 * s, 74 * s); if (k % 4 === 0) { ctx.fillRect(p[0] - 3 * s, p[1], 12 * s, 44 * s); ctx.fillStyle = cssc([255, 214, 150], i ? .95 : .7); ctx.fillRect(p[0] - 4 * s, p[1] + 44 * s, 14 * s, 16 * s); ctx.fillStyle = cssc(o); } } }
/* o: { sol: [x, y, r] (fracciones: el resplandor de detrás), calido (0…1: la lámpara de la mesa, a la izquierda), haces (1) } */
function olaFondoSK(t, o = {}) { const A = olaPintaSK(), C = OLA_COL_SK; lightsBegin(); T0();
  const hy = PJ(0, 0, 6000)[1]; ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.imageSmoothingEnabled = true; const yh = hy * U + H / 2; ctx.fillStyle = cssc(C.ARRIBA); ctx.fillRect(0, 0, W, H); ctx.drawImage(A.cielo, 0, yh - H * 1.05, W, H * 1.1); ctx.fillStyle = cssc(C.NIEBLA); ctx.fillRect(0, yh + H * .04, W, H); ctx.restore(); T0();
  const sol = o.sol || [.55, .42, .62]; ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalCompositeOperation = 'lighter'; const r = sol[2] * H * 1.25; ctx.globalAlpha = .55 * (o.brillo ?? 1); ctx.drawImage(almBlobSK([170, 214, 226]), sol[0] * W - r, sol[1] * H - r * .8, r * 2, r * 1.6); ctx.restore(); T0();
  /* las paredes de estanterías, de lejos a cerca, con su paralaje */
  [[4200, 0], [2900, 1], [2150, 2]].forEach(([z, i]) => { const T = A.muros[i], s = PS(z), x0 = CAM.x + (-SW / 2 - CAM.tx) / s, x1 = CAM.x + (SW / 2 - CAM.tx) / s, paso = 900; decNitSK(() => { for (let k = Math.floor(x0 / paso); k <= Math.floor(x1 / paso); k++) { const X = k * paso + i * 230; if (i === 2 && ((k % 3) + 3) % 3 !== (o.cerca ?? 0)) continue; if (i === 1 && ((k % 3) + 3) % 3 === 1) continue; vplane(T, [X, z], [X + paso, z], -2400, 0); }
      if (i < 2) olaPasarelaSK(z, i ? 610 : 980, x0, x1, i);
      /* arriba se pierden en lo oscuro */ { const y1 = PJ(0, -2392, z)[1], y2 = PJ(0, i === 2 ? -1500 : -1150, z)[1]; if (y2 > -SH_OLA()) { const g = ctx.createLinearGradient(0, y1, 0, y2); g.addColorStop(0, cssc(C.ARRIBA, 1)); g.addColorStop(.45, cssc(C.ARRIBA, .72)); g.addColorStop(1, cssc(C.ARRIBA, 0)); ctx.fillStyle = g; ctx.fillRect(-SW / 2 - 2, -SH_OLA() - 4, SW + 4, y2 + SH_OLA() + 4); } } });
    /* la niebla entre capa y capa */ ctx.save(); const p = PJ(0, 0, z)[1], g = ctx.createLinearGradient(0, p - 330 * s, 0, p); g.addColorStop(0, cssc(C.NIEBLA, 0)); g.addColorStop(1, cssc(C.NIEBLA, i === 2 ? .55 : .8)); ctx.fillStyle = g; ctx.fillRect(-SW / 2, p - 330 * s, SW, 330 * s + 4); ctx.restore(); });
  almSueloSK(A.suelo.c ? { ...A.suelo } : A.suelo, 880, -900, 2700);
  if ((o.haces ?? 1) > 0) { olaHazSK(t, .2, .3, 1.15, .16, .2 * (o.haces ?? 1), 0); olaHazSK(t, .62, .42, 1.2, -.06, .26 * (o.haces ?? 1), 1); olaHazSK(t, .95, .26, 1.1, -.22, .16 * (o.haces ?? 1), 2); }
  if (o.calido) { ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalCompositeOperation = 'lighter'; ctx.globalAlpha = .5 * o.calido; const R = H * .6; ctx.drawImage(almBlobSK([255, 170, 84]), (o.calidoX ?? .06) * W - R, H * .55 - R * .7, R * 2, R * 1.4); ctx.restore(); T0(); } }
/* la luz que cae sobre cada uno: filo de hielo por detrás */
function olaOpcSK(ex) { return { luz: .92, borde: { col: OLA_COL_SK.FILO, a: .5, lado: 'arriba' }, sombraCol: '10,20,40', sombraA: .4, y: 0, ...ex }; }
const olaNieblaSK = (x, z) => clamp((Math.hypot((x - CAM.x) * .8, z - CAM.z) - 900) / 2300) * .93;
/* una escena entera */
/* las caras inclinadas de las estanterías (almCaraSK, 26_almacen.js) se pintan con triángulos recortados: en este escenario, con menos trozos y sin lo que cae fuera del
   cuadro (la fila en primer plano pasaba de 100 ms sin GPU) */
const olaCaraBaseSK = almCaraSK;
almCaraSK = function (T, A, B, C, D, o = {}) { if (!OLA_SK.rapido || Math.min(A[2], B[2], C[2], D[2]) - CAM.z < 12) return olaCaraBaseSK(T, A, B, C, D, o); const pa = PJ(...A), pb = PJ(...B), pc = PJ(...C), pd = PJ(...D), X = [pa[0], pb[0], pc[0], pd[0]], Y = [pa[1], pb[1], pc[1], pd[1]], sh = H / U / 2 + 4; if (Math.max(...X) < -SW / 2 || Math.min(...X) > SW / 2 || Math.max(...Y) < -sh || Math.min(...Y) > sh) return;
  const hs = Math.max(Math.hypot(pd[0] - pa[0], pd[1] - pa[1]), Math.hypot(pc[0] - pb[0], pc[1] - pb[1])), ws = Math.max(Math.hypot(pb[0] - pa[0], pb[1] - pa[1]), Math.hypot(pc[0] - pd[0], pc[1] - pd[1])), iw = T.c.width, ih = T.c.height, nu = clamp(Math.ceil(ws / 330), 1, 2), nv = clamp(Math.ceil(hs / 170), 1, 4), Q = (u, v) => PJ(lerp(lerp(A[0], B[0], u), lerp(D[0], C[0], u), v), lerp(lerp(A[1], B[1], u), lerp(D[1], C[1], u), v), lerp(lerp(A[2], B[2], u), lerp(D[2], C[2], u), v));
  for (let i = 0; i < nu; i++) for (let j = 0; j < nv; j++) { const a = Q(i / nu, j / nv), b = Q((i + 1) / nu, j / nv), c = Q((i + 1) / nu, (j + 1) / nv), d = Q(i / nu, (j + 1) / nv); if (Math.max(a[0], b[0], c[0], d[0]) < -SW / 2 || Math.min(a[0], b[0], c[0], d[0]) > SW / 2 || Math.max(a[1], b[1], c[1], d[1]) < -sh || Math.min(a[1], b[1], c[1], d[1]) > sh) continue;
    const s0 = lerp(o.u0 ?? 0, o.u1 ?? 1, i / nu) * iw, s1 = lerp(o.u0 ?? 0, o.u1 ?? 1, (i + 1) / nu) * iw, t0 = j / nv * ih, t1 = (j + 1) / nv * ih; texTri(T.c, s1, t0, s1, t1, s0, t1, b[0], b[1], c[0], c[1], d[0], d[1], [a, b, c, d]); texTri(T.c, s0, t0, s1, t0, s0, t1, a[0], a[1], b[0], b[1], d[0], d[1]); } };
function olaEscenaSK(t, cam, o, fn) { try { OLA_SK.rapido = true; return olaEscenaPintaSK(t, cam, o, fn); } finally { OLA_SK.rapido = false; } }
function olaEscenaPintaSK(t, cam, o, fn) { camSet(cam); olaFondoSK(t, o); const D = { y: 0, opcSK: (x, z, ex) => olaOpcSK(ex), altoSK: () => 0, niebla: olaNieblaSK, nieblaCol: OLA_COL_SK.NIEBLA };
  const R = fn(put, t, D) || {}; if (o.motas !== 0) almMotasSK(put, t, { x0: CAM.x - 700, x1: CAM.x + 700, y0: -620, y1: -6, z0: CAM.z + 80, z1: CAM.z + 1500 }, { n: 70, col: [220, 240, 255], a: .9, haces: [], sem: 7 }); flush();
  if (o.velo) vueVeloSK(o.velo, '6,12,26'); const fin = decCierreSK({}, { tono: o.tono || [238, 244, 255], vig: o.vig ?? .62 }); fin(); return R; }

/* ---------- las piezas ---------- */
/* un Hueco con el filo de luz por detrás (sirve girado): la misma figura en color de luz, un píxel más arriba y a un lado, antes que ella */
function olaTintaSK(c, col) { const k = '_ola' + col.join(','); if (c[k]) return c[k]; const s = mk(c.width, c.height), g = s.getContext('2d'); g.drawImage(c, 0, 0); g.globalCompositeOperation = 'source-in'; g.fillStyle = cssc(col); g.fillRect(0, 0, c.width, c.height); return (c[k] = s); }
function olaFiloSK(put_, i, R, z, o = {}) { const c = hueLienzoSK(i, { lote: o.lote, baba: o.baba }), E = ELENCO[hueIdSK()], dir = o.dir === -1 ? -1 : 1; put_((o.zs ?? z - .3) + .02, () => { if (z - CAM.z < 15) return; const cell = pxCell(hueIdSK(), z, 1), P = pxFoot(R.pies[0], R.pies[1], z), T = olaTintaSK(c, o.filo || OLA_COL_SK.FILO), g = Math.max(1, Math.round(cell * .8));
    ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.imageSmoothingEnabled = false; ctx.globalAlpha = (o.filoA ?? .85) * (o.a ?? 1); ctx.translate(Math.round(P[0]) + g * (o.filoX ?? 1), Math.round(P[1]) - g); ctx.rotate(dir * (R.rot || 0)); ctx.scale(dir, 1); ctx.drawImage(T, -Math.round((E.foot + .5) * cell), -Math.round((E.suelo + 1) * cell), c.width * cell, c.height * cell); ctx.restore(); T0(); }); }
function olaHuecoSK(put_, t, i, x, z, o = {}) { const R = huecoSK(put_, t, i, x, z, { sombraCol: '10,20,40', ...o }); olaFiloSK(put_, i, R, z, o); return R; }
function olaPuntalSK(put_, t, i, xT, yT, z, o = {}) { const R = huePuntalSK(put_, t, i, xT, yT, z, { sombraCol: '10,20,40', ...o }); olaFiloSK(put_, i, R, z, o); return R; }
/* un resplandor de hielo detrás de alguien, para que la silueta negra se lea sobre la madera oscura */
function olaAuraSK(put_, x, alto, z, rx, ry, a, col, zs) { put_(zs ?? z, () => { const p = toPx(PJ(x, -alto, z)), u = PS(z) * U; if (u < .02) return; ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalCompositeOperation = 'lighter'; ctx.globalAlpha = a; ctx.drawImage(almBlobSK(col || [130, 190, 226]), p[0] - rx * u, p[1] - ry * u, rx * u * 2, ry * u * 2); ctx.restore(); T0(); }); }
/* el fogonazo de un golpe: dos cuadros en blanco sobre negro y se va; k 0…1 */
function olaGolpeSK(t, t0, k = 1) { const a = t - t0; if (a < 0 || a > .2) return; ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalCompositeOperation = 'screen'; ctx.fillStyle = `rgba(226,244,255,${.75 * k * Math.pow(1 - a / .2, 2)})`; ctx.fillRect(0, 0, W, H); ctx.restore(); T0(); }
/* las rayas de velocidad o de impacto: radiales desde un punto de pantalla (fracciones) */
function olaRayasSK(t, t0, dur, cx, cy, o = {}) { const a = (t - t0) / dur; if (a < 0 || a > 1) return; const n = o.n ?? 38, f = Math.floor(t * 24), R = Math.hypot(W, H) * .62; ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.translate(cx * W, cy * H); ctx.fillStyle = `rgba(${o.col || '236,248,255'},${(o.a ?? .75) * (1 - a)})`;
  for (let k = 0; k < n; k++) { const an = (k + hsh(k, f) * .8) / n * TAU, r0 = R * (.42 + .3 * hsh(k, f + 5) + .2 * a), w = .006 + .014 * hsh(k, 3); ctx.beginPath(); ctx.moveTo(Math.cos(an) * r0, Math.sin(an) * r0); ctx.lineTo(Math.cos(an - w) * R * 1.2, Math.sin(an - w) * R * 1.2); ctx.lineTo(Math.cos(an + w) * R * 1.2, Math.sin(an + w) * R * 1.2); ctx.fill(); } ctx.restore(); T0(); }
/* astillas y etiquetas que saltan de un punto del mundo */
function olaAstillasSK(put_, t, t0, x, alto, z, o = {}) { const a = t - t0, dur = o.dur ?? 1.1; if (a < 0 || a > dur) return; const n = o.n ?? 18, dx = o.dx ?? 0, f = o.f ?? 1;
  put_(z - 3, () => { const u = PS(z) * U; ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); for (let i = 0; i < n; i++) { const h = q => hsh(i + (o.sem ?? 0) * 19, q), vx = ((h(1) - .5) * 420 + dx) * f, vy = (120 + 260 * h(2)) * f, y = alto + vy * a - 490 * a * a, X = x + vx * a; if (y < 0) continue; const p = toPx(PJ(X, -y, z)), e = Math.max(2, Math.round(u * 2.6)); ctx.save(); ctx.translate(Math.round(p[0]), Math.round(p[1])); ctx.rotate(a * (8 + 10 * h(3)) * (h(4) < .5 ? -1 : 1)); ctx.globalAlpha = clamp((dur - a) / .25);
      const papel = i % 3 === 0; ctx.fillStyle = papel ? 'rgb(236,232,214)' : h(5) < .5 ? 'rgb(150,170,196)' : 'rgb(84,104,136)'; ctx.fillRect(-e * (papel ? 2 : 3), -e / 2, e * (papel ? 4 : 6), papel ? e * 2 : e); ctx.restore(); } ctx.restore(); T0(); }); }
/* un anillo de polvo a ras de suelo donde algo pega con peso */
function olaPolvoSK(put_, t, t0, x, z, o = {}) { almPolvoSK(put_, t, x, z, { t0, r: 90, n: 7, dur: 1.5, a: .55, fuerza: 1.1, col: [214, 232, 240], sem: 3, ...o }); }
/* el sudor del esfuerzo: gotas en arco desde la cabeza */
function olaSudorSK(put_, t, x, alto, z, o = {}) { put_(z - 2, () => { const u = PS(z) * U, e = Math.max(2, Math.round(u * 2.6)); ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); for (let i = 0; i < (o.n ?? 5); i++) { const per = .62, ph = ((t / per + i / 5) % 1), s = i % 2 ? 1 : -1, X = x + s * (12 + 34 * ph), Y = alto + 20 * Math.sin(ph * PI) - 26 * ph * ph, p = toPx(PJ(X, -Y, z)); ctx.globalAlpha = (1 - ph) * (o.a ?? 1); ctx.fillStyle = i % 3 ? 'rgb(150,226,255)' : 'rgb(236,252,255)'; ctx.fillRect(Math.round(p[0]), Math.round(p[1]), e, e * 2); } ctx.restore(); T0(); }); }

/* =====================================================================
   EL MONTÓN GIRADO
   ===================================================================== */
const OLA_PIV_SK = [350, 300];
function olaGiroSK(phi) { const c = Math.cos(phi), s = Math.sin(phi); return { phi, c, s, p: (x, z) => { const dx = x - OLA_PIV_SK[0], dz = z - OLA_PIV_SK[1]; return [OLA_PIV_SK[0] + dx * c + dz * s, OLA_PIV_SK[1] - dx * s + dz * c]; }, desde: [s, c] }; }
/* o: { phi, ancho (600: lo que mide la fila que llega; 1200 cuando están los diez), ski (función (t, M) → opciones, además de vueSkiBSK), sinSki, huecos (true), solo: [ids] (solo esos Huecos), niebla…, extra(put_, t, D, R) } */
function olaMontonSK(t, cam, o = {}) { const G = olaGiroSK(o.phi ?? PI / 2);
  return olaEscenaSK(t, cam, o.fondo || {}, (put_, tt, D) => { const R = { D, giro: G };
    const dom = domLlegaSK(put_, tt, { x: OLA_PIV_SK[0], z: OLA_PIV_SK[1], desde: G.desde, ancho: o.ancho ?? 600, fila: VUE_FILA_SK, tono: o.tono || 'hielo', niebla: D.niebla, nieblaCol: D.nieblaCol, sep: o.sep ?? 120, ...(o.phi !== undefined && Math.abs(G.s) < .75 && t > SKVUE.nobasta + 1.8 && !(o.dom && o.dom.levanta) ? { n: 3 } : {}), ...(o.dom || {}) }), M = dom.M; R.dom = dom; R.M = M;
    if (!o.sinSki) { const p = M.ski.pie, q = { ...vueSkiBSK(tt, M) }; delete q.x; delete q.z; const xx = p[0] + (o.skiDx ?? 0), w = { ...q, y: 0, ...(typeof o.ski === 'function' ? o.ski(tt, M) : o.ski || {}) }; const X = w.x ?? xx, Z = w.z ?? p[2]; delete w.x; delete w.z; R.ski = vueSkiSK(put_, tt, X, Z, D, { ...olaOpcSK(), zs: olaZsSK(Z), ...w }); R.skiP = [X, Z, w.dir]; }
    if (o.aura !== 0) { const [ax, az] = [M.ski.pie[0], M.ski.pie[2]], an = (o.ancho ?? 600) > 700; olaAuraSK(put_, ax, 95, az, an ? 520 : 170, an ? 190 : 150, o.aura ?? (an ? .3 : .22), null, an ? 296 : az + 14); if (an) { for (const j of [0, 8]) { const s = M.sitios[j]; olaAuraSK(put_, s.pie[0], 95, s.pie[2], 330, 170, .26, null, 296); } olaAuraSK(put_, ax, 105, az, 96, 104, .34, OLA_COL_SK.AMBAR, 295); } }
    if (o.huecos !== false) olaHuecosSK(put_, tt, D, M, G, R, o);
    if (o.extra) o.extra(put_, tt, D, R); return R; }); }
/* los nueve, de puntal en el montón girado: inclinados con la estantería, cada uno en su sitio */
function olaSitioSK(s, G) { const z = lerp(s.pie[2], s.apoyo[2], .5), x = s.apoyo[0] - (s.apoyo[2] - z) * 0; return { x, alto: -s.apoyo[1], z }; }
const OLA_DIR_SK = [-1, 1, -1, 1, -1, -1, -1, 1, -1];   /* de espaldas a la estantería, como SKI; los que sujetan con la mano, de cara */
const olaZsSK = z => z < 200 ? z : 200 + (z - 200) * .15;      /* la cara de la estantería se pinta en 300: todos, por delante y en su orden */
const OLA_PIE_SK = [0, -26, 14, 34, 0, 0, 0, 8, 0];            /* cuánto se corre el pie de cada uno para que la fila respire (cm) */
function olaHuecosSK(put_, t, D, M, G, R, o = {}) { const L = lotesSK(t); R.huecos = {};
  for (const s of M.sitios) { if (s.quien === 'ski') continue; const id = VUE_ORDEN_SK[s.quien]; if (o.solo && !o.solo.includes(id)) continue; const te = s.t0, d = id === 8 ? .34 : .42; if (t < te - d) continue; const q = olaSitioSK(s, G), gx = huePuntalGeoSK(id, q.alto, { lado: 1, dir: OLA_DIR_SK[id] }); q.x = lerp(q.x, s.pie[0] + (OLA_PIE_SK[id] || 0) + gx.dx, clamp(1.35 - Math.abs(G.s)));
    const u = vueTSK(t, te - d, te), r = olaPuntalSK(put_, t, id, q.x, q.alto, q.z, { zs: olaZsSK(q.z), lado: 1, dir: OLA_DIR_SK[id], u, desde: id === 8 ? [q.x - 420, 90] : [q.x - 60, 420], lote: L[id] ? id + 1 : 0, baba: id === 8 ? Math.round((1 - .65 * vueTSK(t, SKVUE.blup + .8, SKVUE.diez + .3)) * 8) / 8 : undefined });
    R.huecos[id] = r; olaPolvoSK(put_, t, te - .04, r.pie ? r.pie[0] : q.x - 80, q.z - 4, { zPut: olaZsSK(q.z) - 2, r: 60, n: 5, dur: 1.1, sem: id + 5 }); if (id !== 8) olaAstillasSK(put_, t, te - .03, q.x, q.alto, q.z, { n: 9, sem: id + 2, f: .7 }); } }
LOAD_SK.push(['Encendiendo la niebla…', () => { olaPintaSK(); }]);
