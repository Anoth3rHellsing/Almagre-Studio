/* =====================================================================
   SKI · CAPÍTULO 10 «HACE FRÍO» · D24 · «En tres» (SKNVE) y «Frío hace» (SKMUL) · prefijo tre / TRE_
     sceneTresSK(t)     16,8–64,12   la caída en fila, los cuatro agujeros, «Metros.», «Peligro.», y el viento que se para para oír «Hace frío.»
     sceneMuelleSK(t)   64,12–136    las estibadoras, doña Amarra, Boya, las doce que miran arriba a la vez, y el contrato
     treTiemposSK()     los instantes finos para la música (claves de 65_musica.js y algunas más, comentadas)
     treNombrePlanoSK(t)   el nombre del plano (para las hojas de pruebas/tre.js)
   Cada plano es una línea de su lista: [desde, nombre, encuadre, encuadre final | null, dónde va el bocadillo].
   Encuadre (el de pueCamSK): [x, z, ps (unidades por cm; el cuadro mide 1000 de alto), y que se centra, a qué altura, z y y de la cámara].
   ===================================================================== */
const treU = (t, a, b) => clamp((t - a) / Math.max(1e-3, b - a)), treS = (t, a, b) => { const u = treU(t, a, b); return u * u * (3 - 2 * u); }, treEn = (t, a, b) => t >= a && t < b;
/* cuándo se escribe un trozo de una frase */
function treFraseSK(S, k, trozo) { const d = DLG.find(q => Math.abs(q.t - S[k]) < .02); if (!d) return S[k]; const i = d.txt.indexOf(trozo); return i <= 0 ? d.t : d.rev && d.rev[i] !== undefined ? d.t + d.rev[i] : lerp(S[k], S[k + 'E'], i / d.txt.length * .85); }
const treHablaSK = (who, t) => { for (const d of DLG) if (d.who === who && t >= d.t && t < d.t + (d.tw ?? Math.max(.4, (d.end ?? d.t + 1) - d.t - .5))) return true; return false; };
const treCaraSK = t => { for (const d of DLG) if (d.who === 'ski' && t >= d.t - .05 && t < (d.end ?? d.t + 1) + .25) return d.face && d.face.expr; };
function trePlanoSK(t, L) { let i = 0; while (i < L.length - 1 && t >= L[i + 1][0]) i++; const [a, n, A, B, lado] = L[i], b = i < L.length - 1 ? L[i + 1][0] : a + 4; return { n, a, b, A, B, lado: lado || 'abajo', i, u: clamp((t - a) / Math.max(.01, b - a)), e: t - a }; }
function treCamSK(P, sac = 0) { const c = pueCamSK(P.A, P.B, P.u * P.u * (3 - 2 * P.u)); if (sac) c.ty += sac; camSet(c); lightsBegin(); T0(); }
/* el bocadillo: arriba si la cabeza está en la mitad de abajo, y al revés */
function treLadoSK(P) { const y = P.lado === 'arriba' ? H : 0; for (const w of ['ski', 'grimr', 'pliego', 'brusca', 'amarra', 'morsa', 'morsa2', 'boya']) POS[w] = y; }
/* la sacudida de un golpe en t0 */
const treGolpeSK = (t, t0, k) => { const a = t - t0; return a >= 0 && a < .4 ? Math.sin(a * 62) * 14 * k * Math.pow(1 - a / .4, 2) : 0; };
/* los actores, con la luz de la noche */
function treSkiSK(t, x, z, o = {}) { const q = { ...skiEstadoSK(t), ...luzActorSK(x, z, t), ...o }; if (q.expr === undefined) q.expr = treCaraSK(t); if (!q.expr) delete q.expr; const R = ski10SK(put, t, x, z, q); if (o.cara !== false) luzCaraSK(R, t, { k: o.caraK ?? .5 }); return R; }
const treBruSK = (t, x, z, o = {}) => brusca10SK(put, t, x, z, { ...luzActorSK(x, z, t), ...o });
const trePliSK = (t, x, z, o = {}) => pliego10SK(put, t, x, z, { ...luzActorSK(x, z, t), ...o });
const treMorSK = (t, q, x, z, o = {}) => morPoneSK(put, t, q, x, z, { ...luzActorSK(x, z, t), ...o });
/* una onomatopeya en letra de píxel, en un punto del mundo */
function treOnoSK(s, t, t0, x, h, z, o = {}) { const a = t - t0, dur = o.dur ?? .7; if (a < 0 || a > dur || z - CAM.z < 15) return; if (LUZ_SK.on && !o.ya) return void luzBrillaSK(() => treOnoSK(s, t, t0, x, h, z, { ...o, ya: 1 })); const p = toPx(PJ(x, -(h + a * (o.sube ?? 18)), z)), px = Math.max(1, Math.round(H / 180 * (o.k ?? 1) * (1 + .5 * Math.exp(-a * 14)))), w = s.length * 6 * px - px;
  ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = clamp((dur - a) / .16) * clamp(a / .03); ctx.translate(Math.round(clamp(p[0], w / 2 + 8, W - w / 2 - 8)), Math.round(Math.max(p[1], 9 * px))); ctx.rotate(o.rot ?? -.08);
  for (let pas = 0; pas < 2; pas++) for (let i = 0; i < s.length; i++) { const by = Math.round((hsh(i, Math.floor(t * 20)) - .5) * 1.4) * px * (a < .25 ? 1 : 0), xx = -w / 2 + i * 6 * px, yy = by - 7 * px; if (!pas) for (const [dx, dy] of [[1, 1], [-1, 0], [1, 0], [0, -1], [0, 1]]) pxText(ctx, s[i], xx + dx * px, yy + dy * px, px, o.sombra ?? '#16202c'); else pxText(ctx, s[i], xx, yy, px, o.col ?? '#f4efe2'); }
  ctx.restore(); T0(); }
/* un montoncito de nieve encima de algo: en píxeles de 2,6 cm, por encima de la noche para que sea lo más blanco del cuadro. w: ancho en cm; n: filas */
function treNieveSK(x, alto, z, w, n) { luzBrillaSK(() => { const e = Math.max(1, Math.round(2.6 * PS(z) * U)), p = toPx(PJ(x, -alto, z)).map(Math.round), N = Math.max(1, Math.round(w / 5.2)), an = j => Math.round(N * Math.sqrt(1 - j / n)); ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.fillStyle = '#1b2748'; for (let j = 0; j < n; j++) ctx.fillRect(p[0] - (an(j) + 1) * e, p[1] - j * e, (2 * an(j) + 3) * e, e); ctx.fillRect(p[0] - an(n - 1) * e, p[1] - n * e, (2 * an(n - 1) + 1) * e, e); for (let j = 0; j < n; j++) { const m = an(j); ctx.fillStyle = j === 0 && n > 1 ? '#8fa9d6' : j < n - 1 ? '#c6d8f1' : '#e8f1fc'; ctx.fillRect(p[0] - m * e, p[1] - j * e, (2 * m + 1) * e, e); } ctx.restore(); T0(); }); }
/* LA MÁSCARA DE CERCA, por el pintor grande de K17. Es cuando habla (o mira) Grímr: los ojos se encienden. o: R, cx, cy, mx, my, ab, nieve (0…1 en la capucha), fondo(q) */
function treMascaraSK(t, o = {}) { const R = o.R ?? 70, cx = o.cx ?? 160, cy = o.cy ?? 74; let h = 0; for (const d of DLG) if (d.who === 'grimr') { const z = d.end ?? d.t + 1; h = Math.max(h, treU(t, d.t - .12, d.t + .1) * (1 - treU(t, z, z + .35))); }
  const par = Math.abs((t + (o.par ?? 0)) % 3.7 - 3.5) < .06 ? .12 : 1; utdInsertoSK(t, {}, q => { const g = q.g; q.D(utdFondoLzSK('noche')); if (o.fondo) o.fondo(q); q.D(utdRostroLzSK(R, cx, cy, 'frio', [-.4, -.55, .75], 1)); if (h > 0) utdGloSK(g, cx, cy, R * 1.5, .3 * h * (.8 + .2 * Math.sin(t * 17)), '255,150,60'); utdOjosPxSK(q, t, R, cx, cy, { ab: (o.ab ?? 1) * par, mx: o.mx || 0, my: o.my || 0, luz: .55 + .45 * h });
    if (o.delante) o.delante(q); /* los copos, de lado: caen derechos cuando no hay viento */ const w = vientoSK(t), T = o.quieto ?? t; for (let i = 0; i < 60; i++) { const v = 26 + 40 * hsh(i, 5), x = (hsh(i, 1) * 360 + T * (18 + 70 * w) * (.6 + hsh(i, 6))) % 360 - 20, y = (hsh(i, 2) * 200 + T * v) % 200 - 10, e = i % 7 === 0 ? 3 : i % 3 === 0 ? 2 : 1; q.R(x, y, e + (w > .2 ? e : 0), e, i % 2 ? '#dbe8fa' : '#f6faff'); } }); }

/* =====================================================================
   1 · «EN TRES» (SKNVE)
   ===================================================================== */
const TRE_T_SK = { get plof() { const p = SKNVE.plof; return { ski: p, brusca: p + .28, pliego: p + .56, pelusa: SKNVE.agujeros + 1.2 }; }, get trepa() { return SKNVE.sale - .15; }, get pliegoSale() { return SKNVE.sale + 2.55; }, get deja() { return SKNVE.para + 1.95; } };
/* sitios en la nieve, ya fuera de los agujeros */
const TRE_N_SK = { ski: [-190, 640], brusca: [40, 640], pliego: [225, 640] };
/* hasta que el diálogo no tiene sus letras puestas en hora (d.rev), los cortes que caen a mitad de frase son aproximados: la lista no se guarda */
const treListoSK = () => DLG.some(d => d.rev);
let TRE_NVE_SK = null;
function treNvePlanosSK() { if (TRE_NVE_SK) return TRE_NVE_SK; const N = SKNVE, [sx, sz] = TRE_N_SK.ski, [bx, bz] = TRE_N_SK.brusca, [px, pz] = TRE_N_SK.pliego; const L = [
  [N.A, 'fila', [-10, 620, 1.95, -66, 20, 0, -60], [-10, 620, 1.95, -66, -10, 0, -60], 'abajo'],
  [N.aviso - .14, 'mascara', null, null, 'abajo'],
  [N.deque - .15, 'deque', [-120, 620, 3.3, -84, -30, 0, -60], [-120, 620, 3.45, -84, -30, 0, -60], 'abajo'],
  [N.suelo - .15, 'suelo', [0, 620, 1.75, -66, -40, 0, -60], [0, 620, 1.62, -66, -40, 0, -60], 'abajo'],
  [N.tresque - .15, 'tresque', [-150, 620, 4.1, -92, -60, 0, -60], [-165, 620, 4.1, -92, -60, 0, -60], 'abajo'],
  [N.plof - .1, 'plof', [-50, 700, 1.62, 0, 60, -800, -1500]],
  [N.agujeros + .12, 'pelusa', [330, 700, 2.7, 0, 60, -800, -1100]],
  [N.agujeros + 1.65, 'cuatro', [-20, 700, 1.72, 0, 10, -800, -1500]],
  [N.metros - .15, 'metros', [-365, 700, 3.1, 0, -70, -800, -1500], [-365, 700, 3.3, 0, -70, -800, -1500], 'abajo'],
  [N.sale - .15, 'manos', [-340, 590, 4.6, -46, 40, -200, -200]],
  [N.sale + 2.05, 'sale', [-85, 700, 2.15, -66, 90, 0, -230]],
  [N.quehay - .15, 'quehay', [sx + 40, sz, 3.5, -76, -50, -300, -120], null, 'abajo'],
  [N.peligro - .12, 'peligro', null, null, 'abajo'],
  [N.cual - .12, 'cual', [60, 700, .5, -60, 200, -900, -330], null, 'arriba'],
  [N.todavia - .12, 'todavia', [sx + 30, sz, 5.4, -96, -70, -300, -110], [sx + 30, sz, 5.4, -96, -70, -300, -110], 'abajo'],
  [N.comoque - .12, 'comoque', [sx + 30, sz, 4.1, -86, -60, -300, -110], null, 'abajo'],
  [N.mira, 'mira', [sx + 20, sz, 5.6, -92, -20, -300, -120]],
  [N.mira + 1, 'lengua', [px - 20, pz, 5, -44, 0, -300, -80]],
  [N.frio1 - .15, 'frio1', [sx + 90, sz, 2.7, -70, -60, -300, -140], [sx + 90, sz, 2.85, -70, -60, -300, -140], 'abajo'],
  [N.para, 'para', [20, 700, 1.9, -70, 90, 0, -200]],
  [N.para + 1.62, 'masca', [bx + 38, bz, 5.2, -72, 0, -300, -90]],
  [N.quehas - .12, 'quehas', [sx + 40, sz, 4.7, -88, -70, -300, -110], null, 'abajo'],
  [N.frio2 - .15, 'frio2', null, null, 'abajo'],
  [N.nueve - .15, 'nueve', [10, 640, 2.35, -66, -60, -300, -140], [10, 640, 2.45, -66, -60, -300, -140], 'abajo'],
  [treFraseSK(N, 'nueve', 'había'), 'oyen', [bx + 95, bz, 3.9, -48, -60, -300, -100], null, 'abajo'],
  [N.hoyes - .14, 'hoyes', null, null, 'abajo'],
  [N.hoyes + 1.35, 'helados', [bx + 95, bz, 3.4, -50, -50, -300, -110], null, 'abajo'],
  [N.ya - .14, 'ya', [sx + 40, sz, 4.4, -86, -60, -300, -110], null, 'abajo'],
  [N.yaE + .05, 'andando', [600, 700, 1.7, -80, 100, 0, -240]]]; if (treListoSK()) TRE_NVE_SK = L; return L; }
/* --- el túnel: los cuatro caen en fila, con mucha dignidad; ya saben --- */
function treTunelSK(t, P) { const N = SKNVE, e = t - N.A;
  if (P.n === 'mascara') { treMascaraSK(t, { R: 72, cx: 160, cy: 72, my: .1, fondo: q => { q.g.fillStyle = 'rgba(250,250,255,.55)'; q.g.fillRect(0, 0, 320, 180); for (let i = 0; i < 40; i++) { const l = 20 + 50 * hsh(i, 32), y = 190 - ((t * (300 + 300 * hsh(i, 33)) + hsh(i, 34) * 300) % 280); q.R(hsh(i, 31) * 320, y, 1 + i % 2, l, i % 3 ? '#ffffff' : '#c9b8ff'); } } }); return; }
  treCamSK(P); tunelMundosSK(t, N.A - .6, { dur: 20, vel: .9, cy: .46 }); T0();
  /* el suelo: un blanco que crece en el punto de fuga desde que la máscara avisa */
  { const u = treU(t, N.suelo, N.plof - .1), a = t - N.A + .6, cx = Math.sin(a * 1.3) * SW * .03, cy = -40 + Math.cos(a * 1.1) * 30, R = u <= 0 ? 0 : 20 * Math.pow(60, Math.pow(u, 2.6)); if (R > 0) { for (const [k, c] of [[1.5, 'rgba(214,230,252,.45)'], [1.22, 'rgba(230,240,254,.7)'], [1, 'rgb(246,250,255)']]) { ctx.fillStyle = c; ctx.beginPath(); ctx.arc(cx, cy, R * k, 0, TAU); ctx.fill(); } } }
  ctx.save(); for (let i = 0; i < 30; i++) { const x = (hsh(i, 31) - .5) * SW, l = 90 + hsh(i, 32) * 200, y = 560 - ((t * (1500 + hsh(i, 33) * 1500) + hsh(i, 34) * 1500) % 1500); ctx.fillStyle = `rgba(255,255,255,${.25 + hsh(i, 35) * .35})`; ctx.fillRect(x, y, 2 + hsh(i, 36) * 3, l); } ctx.restore();
  /* los tres, a la misma altura y con el mismo vaivén */
  const z = 620, y = 18 + Math.sin(e * 1.9) * 7, B = { sombra: false, borde: [{ col: [255, 252, 240], a: .8, lado: 'arriba', fuera: true }, { col: [240, 240, 255], a: .5, lado: 'der', fuera: true }] }, n = P.n, abajo = n === 'suelo' && t > N.suelo + .5;
  const d = treHablaSK('ski', t); ski10SK(put, t, -215, z, { ...skiEstadoSK(t), ...B, y, dir: 1, ...(n === 'tresque' ? (t < treFraseSK(N, 'tresque', '¿Tres qué') ? { anim: 'charla10', expr: 'risa' } : { anim: 'reposo', i: 0, expr: 'alarma' }) : n === 'deque' && d ? { anim: 'charla10' } : { anim: 'caeFila', expr: n === 'suelo' ? 'neutro' : undefined }) });
  brusca10SK(put, t, -20, z, { ...B, y, dir: 1, anim: abajo ? 'olfatea' : 'quieta', pelusa: abajo ? { anim: 'susto', t0: N.suelo + .5 } : undefined }); pliego10SK(put, t, 190, z, { ...B, y, dir: 1, ...(abajo ? { anim: 'asustado' } : { anim: 'reposo' }) });
  flush(); lightsComp(1); if (t > N.plof - .22) fadeTo('rgb(240,246,254)', treU(t, N.plof - .22, N.plof - .12)); }
/* --- los ojos de SKI en lo hondo del agujero: dos ascuas que se encienden cuando habla la máscara --- */
function treOjosHondoSK(t) { const N = SKNVE, u = treU(t, N.metros - .05, N.metros + .1) * (t > N.metrosE + .1 && t < N.metrosE + .2 ? .1 : 1), par = Math.abs(t - N.metrosE + .1) < .07 ? .15 : 1; if (u <= 0) return; luzBrillaSK(() => { const e = Math.max(1, Math.round(H / 180)), p = toPx(PJ(-365, 0, 742)), s = PS(742) * U; ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); for (const d of [-1, 1]) { const x = p[0] + d * 13 * s, r = 8.5 * s; ctx.globalCompositeOperation = 'lighter'; const G = ctx.createRadialGradient(x, p[1], 0, x, p[1], r * 4.5); G.addColorStop(0, `rgba(255,150,50,${.55 * u})`); G.addColorStop(1, 'rgba(255,120,30,0)'); ctx.fillStyle = G; ctx.fillRect(x - r * 5, p[1] - r * 5, r * 10, r * 10); ctx.globalCompositeOperation = 'source-over'; for (const [k, c] of [[1, '#e8862c'], [.72, '#ffc04c'], [.4, '#fff2b8']]) for (let yy = -r * k * par; yy <= r * k * par; yy += e) { const w = Math.sqrt(Math.max(0, r * r * k * k - (yy / par) * (yy / par))); ctx.globalAlpha = u; ctx.fillStyle = c; ctx.fillRect(Math.round((x - w) / e) * e, Math.round((p[1] + yy) / e) * e, Math.max(e, Math.round(2 * w / e) * e), e); } } ctx.restore(); T0(); }); }
function sceneTresSK(t) { treAdelantaSK(t); treNvePintaSK(t); }
function treNvePintaSK(t) { const N = SKNVE, P = trePlanoSK(t, treNvePlanosSK()), n = P.n, T = TRE_T_SK, F = T.plof; treLadoSK(P);
  if (P.i < 5) { treTunelSK(t, P); treLadoSK(P); return; }
  const [sx, sz] = TRE_N_SK.ski, [bx, bz] = TRE_N_SK.brusca, [px, pz] = TRE_N_SK.pliego;
  if (n === 'peligro') { treMascaraSK(t, { R: 74, cx: 160, cy: 70, par: 1.2 }); return; }
  if (n === 'frio2') { /* sin viento: la nieve cae derecha. Está seria de verdad */ treMascaraSK(t, { R: 84, cx: 160, cy: 70, par: 2, my: 0 }); return; }
  if (n === 'hoyes') { const R = 54, cx = 160, cy = 82, V = R * .95; treMascaraSK(t, { R, cx, cy, par: .4, delante: q => { for (let x = -66; x <= 66; x++) { const c = Math.pow(Math.abs(x / R / 1.5), 2.1); if (c > .82) continue; const y0 = Math.round(cy + V * (-.06 - 1.46 * Math.sqrt(1 - c))), h = Math.round(11 * Math.sqrt(1 - c / .82) + 2 * hsh(x >> 2, 3)); if (h < 1) continue; const g = Math.min(5, h >> 1); q.R(cx + x, y0 - h, 1, h + g, x < 18 ? '#f4f9ff' : '#cfdff4'); q.R(cx + x, y0 + g, 1, 1, '#8ea8d6'); } } }); return; }
  /* en la nieve */
  let sac = 0; if (n === 'plof') for (const [q, k] of [['ski', 1.4], ['brusca', 1], ['pliego', .8]]) sac += treGolpeSK(t, F[q], k); treCamSK(P, sac); luzNocheSK({ amb: 'ventisca', k: P.i > 4 && P.i < 9 ? 1.45 : 1.28 });
  const cen = n === 'plof' || n === 'pelusa' || n === 'cuatro' || n === 'metros', cerca = P.A[2] > 2.2 || cen;
  const D = pueAgujerosSK(put, t, { cae: F, post: false }); luzVentiscaSK(put, t, { dir: 1, cerca: cerca ? 0 : .5, suelo: cen ? false : 0 });
  if (cen) { /* caen desde la cámara: una sombra que se junta y el golpe */
    for (const q in F) { const e = t - F[q], du = q === 'pelusa' ? 1.1 : .2; if (e > .02 || e < -du) continue; const u = 1 + e / du, X = PUE_FILA_SK[q][0], Z = PUE_FILA_SK[q][1], r = PUE_AGU_SK[q].w * .4; put(Z + 5, () => { const p = PJ(X, 0, Z), s = PS(Z); ctx.fillStyle = `rgba(60,84,140,${.35 * u})`; ctx.beginPath(); ctx.ellipse(p[0], p[1], r * s * (1.5 - .6 * u), r * s * .8 * (1.5 - .6 * u), 0, 0, TAU); ctx.fill(); });
      const y = (q === 'pelusa' ? 170 : 620) * (1 - u); if (q === 'ski') treSkiSK(t, X, Z, { anim: 'caeFila', i: 0, y, sombra: false, expr: 'alarma' }); else if (q === 'brusca') treBruSK(t, X, Z, { anim: 'quieta', y, sombra: false, pelusa: false }); else if (q === 'pliego') trePliSK(t, X, Z, { anim: 'asustado', y, sombra: false }); else huePelusaSK(put, t, X + Math.sin(u * 9) * 26 * (1 - u), Z, { y, tam: 1, sem: 5, ojos: 'c', sq: -1, sombra: false, mira: 1 }); }
    if (n === 'metros') treOjosHondoSK(t); flush(); lightsComp(1);
    if (n === 'plof') { treOnoSK('¡PLOF!', t, F.ski, -365, 40, 860, { k: 2.4, rot: -.1, dur: .9 }); treOnoSK('¡PLOF!', t, F.brusca, -60, 40, 860, { k: 1.9, rot: .06, dur: .8 }); treOnoSK('¡PLOF!', t, F.pliego, 230, 40, 840, { k: 1.6, rot: -.05, dur: .8 }); if (t < F.ski) fadeTo('rgb(240,246,254)', 1 - treU(t, P.a, F.ski)); }
    if (n === 'pelusa') treOnoSK('plif', t, F.pelusa, 382, 30, 760, { k: 1, rot: 0, dur: .5, sube: 30 }); return; }
  if (n === 'cual') { /* la llanura vacía, y él en guardia */ treSkiSK(t, sx, sz, { anim: 'guardia', dir: Math.floor((t - P.a) / .38) % 2 ? -1 : 1 }); treBruSK(t, bx, bz, { anim: 'quieta', dir: 1 }); trePliSK(t, px, pz, { anim: 'reposo', dir: 1 }); flush(); lightsComp(1); return; }
  let S = { anim: 'reposo', dir: 1 }, B = { anim: 'quieta', dir: 1 }, L = { anim: 'reposo', dir: 1 }; const mira = { anim: 'mirar', dir: -1 };
  if (n === 'manos' || n === 'sale') { const tr = D.trepa; treSkiSK(t, tr.ski[0], 570, { sombra: n === 'sale', anim: 'agujero', u: treU(t, T.trepa, T.trepa + 3.06) * .999, dir: 1, expr: undefined });
    const R = treBruSK(t, bx, bz, { anim: 'quieta', dir: -1 }); treNieveSK(R.lomo[0] + 22, R.lomo[1] - 11, bz, 34, 3);
    const u = treU(t, T.pliegoSale, T.pliegoSale + .5), x = lerp(tr.pliego[0], px, u); if (u > 0) trePliSK(t, x, lerp(tr.pliego[1], pz, u), { anim: u < 1 ? 'saltitos' : 'reposo', y: u < 1 ? Math.sin(u * Math.PI) * 60 - 30 * (1 - u) : 0, sombra: u >= 1, dir: 1 }); flush(); lightsComp(1); if (u > 0 && u < .2) treOnoSK('hop', t, T.pliegoSale, 215, 80, 600, { k: 1, dur: .5 }); return; }
  if (n === 'quehay') S = t < N.quehay + .35 ? { anim: 'sacude', dir: 1 } : { anim: 'reposo', dir: Math.floor((t - N.quehay) / .5) % 2 ? 1 : -1 };
  else if (n === 'todavia') S = { anim: 'quieto10', dir: Math.floor((t - P.a) / .45) % 2 ? 1 : -1, expr: 'lado' };
  else if (n === 'comoque') { S = { anim: 'bizquea', dir: 1, expr: undefined, cara: true }; }
  else if (n === 'mira') { S = { anim: 'miraNieve', dir: 1, expr: 'abajo' }; }
  else if (n === 'lengua') L = { anim: 'lenguaTiesa', dir: -1 };
  else if (n === 'frio1') { S = { anim: 'sacude', dir: 1, expr: 'neutro' }; L = { anim: 'lenguaTiesa', dir: -1 }; }
  else if (n === 'para' || n === 'masca') { S = { anim: 'quieto10', i: 0, dir: 1, expr: 'alarma' }; B = t < T.deja ? { anim: 'quieta', dir: -1 } : { anim: 'quieta', i: 1, dir: -1 }; L = t < N.para + .85 ? { anim: 'abrir', i: 99, dir: -1 } : { anim: 'cerrar', t0: N.para + .85, loop: false, dir: -1 }; }
  else if (n === 'quehas') { S = { anim: 'quieto10', dir: 1, expr: 'alarma' }; B = { ...mira }; L = { anim: 'cerrado', dir: -1 }; }
  else if (n === 'nueve' || n === 'oyen') { S = { anim: 'charla10', dir: 1 }; B = { anim: 'quieta', dir: -1 }; L = { anim: 'asiente', dir: -1 }; }
  else if (n === 'helados') { const q = Math.floor(t * 15) % 2 ? 1 : -1; B = { anim: 'quieta', i: 1, dir: -1, dx: q * 1.6 }; L = { anim: 'cerrado', dir: -1, dx: -q * 1.6 }; }
  else if (n === 'ya') S = { anim: 'sarcasmo10', dir: 1 };
  else if (n === 'andando') { const e = t - P.a, v = 96, x = 330 + e * v; S = { anim: 'andar', recorrido: x, dir: 1, dx: x - sx }; B = { anim: 'andar', dir: 1, dx: x + 170 - bx }; L = { anim: 'saltitos', dir: 1, dx: x + 330 - px }; }
  const po = q => { const { dx, ...r } = q; return [dx || 0, r]; }, [a1, o1] = po(S), [a2, o2] = po(B), [a3, o3] = po(L); if (n !== 'lengua') treSkiSK(t, sx + a1, sz, o1); const RB = treBruSK(t, bx + a2, bz, o2), RL = trePliSK(t, px + a3, pz, o3);
  if (n === 'helados') { /* la prueba: van cubiertos de nieve */ treNieveSK(RB.lomo[0] + 8, RB.lomo[1] - 8, bz, 62, 5); treNieveSK(RB.nariz[0] + 7, RB.nariz[1] - 1, bz, 16, 2); treNieveSK(px + a3, 46, pz, 50, 5); }
  flush(); lightsComp(1); }

/* =====================================================================
   2 · «FRÍO HACE» (SKMUL)
   ===================================================================== */
const TRE_M_SK = { ski: [-180, 520], pliego: [-60, 522], brusca: [85, 530], amarra: [-405, 575], boya: [-520, 540] };
const TRE_B_SK = { get cae() { return SKMUL.baja + .06; }, get toca() { return SKMUL.baja + .06 + 1.7 * .52; }, get nudos() { return SKMUL.asienten + .15; }, get mira() { return SKMUL.arriba; } };
let TRE_MUL_SK = null;
function treMulPlanosSK() { if (TRE_MUL_SK) return TRE_MUL_SK; const M = SKMUL, f = (k, s) => treFraseSK(M, k, s); const L = [
  [M.A, 'llegan', [-190, 640, .98, -190, 0, -900, -170], null, 'arriba'],
  [M.cruce1, 'cruce1', [-55, 520, 2.25, -92, 0, -300, -120], null, 'abajo'],
  [M.cruce2 + .85, 'cruce2', [-45, 520, 2.0, -100, -10, -300, -110], null, 'abajo'],
  [M.metidos - .14, 'metidos', [-120, 520, 4.0, -74, -60, -300, -100], [-120, 520, 4.0, -74, -60, -300, -100], 'abajo'],
  [M.saber - .1, 'saber', [-60, 560, 2.3, -104, -20, -300, -120], null, 'abajo'],
  [M.mirag, 'mirag', null, null, 'abajo'],
  [M.baja - .1, 'baja', [-380, 590, 1.55, -130, 70, -300, -120]],
  [M.hablar - .2, 'hablar', [-300, 560, 2.5, -158, -90, -250, -60], null, 'abajo'],
  [M.pregunta - .12, 'pregunta', [-150, 520, 4.4, -86, -60, -300, -110], null, 'abajo'],
  [M.sabe - .12, 'sabe', [-90, 520, 4.2, -52, -60, -300, -80], null, 'abajo'],
  [M.faro - .15, 'faro', [-385, 575, 3.2, -176, -100, -300, -150], null, 'abajo'],
  [f('faro', 'Sin él'), 'barcos', [-1465, 560, 2.7, -96, -90, -60, -170], null, 'abajo'],
  [f('faro', 'Hay que'), 'llevar', [-320, 560, 2.3, -128, -90, -300, -100], null, 'abajo'],
  [M.ustedes - .15, 'ustedes', [-40, 560, 2.35, -116, -60, -300, -130], null, 'abajo'],
  [M.nosomos - .12, 'nosomos', [-385, 575, 3.0, -170, -90, -300, -150], null, 'abajo'],
  [M.asienten - .12, 'asienten', [-20, 600, 1.55, -118, 50, -900, -150]],
  [M.trampa - .12, 'trampa', null, null, 'abajo'],
  [f('trampa', '¿Dónde') + .3, 'gag', [-20, 600, 1.55, -118, 50, -900, -150], null, 'abajo'],
  [M.arriba + .95, 'gagpp'],
  [M.arriba + 1.72, 'gag', [-20, 600, 1.55, -118, 50, -900, -150], null, 'abajo'],
  [M.clara - .1, 'clara', [-110, 540, 2.75, -108, -70, -300, -130], null, 'abajo'],
  [M.hayuna - .1, 'tapa', null, null, 'arriba'],
  [M.aleta + 1.0, 'notrampa', [-330, 560, 2.1, -118, -50, -300, -110], null, 'abajo'],
  [M.contrato - .14, 'redacta', [-60, 520, 4.6, -46, -60, -300, -80], null, 'abajo'],
  [f('contrato', 'de un'), 'papel', null, null, 'abajo'],
  [M.solouno - .12, 'solouno', [-120, 520, 3.7, -72, -60, -300, -100], null, 'abajo'],
  [M.grande - .12, 'grande', [-385, 575, 2.7, -160, -80, -300, -140], null, 'abajo'],
  [M.cumplo - .12, 'cumplo', [-150, 520, 4.8, -90, -60, -300, -110], null, 'abajo'],
  [M.firma - .05, 'pluma', null, null, 'abajo'],
  [M.END - 2.28, 'sacude', null, null, 'abajo']]; if (treListoSK()) TRE_MUL_SK = L; return L; }
/* las que trabajan al fondo: [quién, x, z, qué, dir] y las que pasan [quién, x0, vel, z, qué] */
const TRE_TAJO_SK = [[3, -880, 660, 'clava', 1], [7, -1080, 640, 'charla', 1], [5, -960, 670, 'charla', -1], [4, 330, 665, 'clava', -1], [0, 560, 672, 'silba', -1], [9, 740, 660, 'charla', 1], [1, 860, 640, 'charla', -1]], TRE_PASAN_SK = [[2, 420, -82, 690, 'fardo'], [6, -760, 82, 700, 'fardo'], [8, 1000, -92, 640, 'anda'], [10, 1240, -82, 690, 'fardo'], [11, -1300, 104, 640, 'tablones']];
/* DOS MANOS DE CERCA, con la máscara detrás mirándolas. La izquierda cuenta: uno, dos, tres (cada dedo, con su palabra), y se queda mirando los tres.
   La derecha, la de éter, se ha quedado cerrada con la forma de la pluma: la pluma se cae y la mano no se entera; la sacude, y por fin se abre */
const TRE_HELADA_SK = { cae: .2, sacude: .92, abre: 1.52 };
function treDedoLzSK(n) { /* n: 0…6, medios dedos */ const k = i => 1 - clamp(n / 2 - i), q = [k(0), k(1), k(2)]; return utdManoLzSK('treD|' + n, { x: 92, y: 150, esc: 1.3, rot: Math.PI + .06, palma: true, esp: true, f: [.04 + .92 * q[0], .03 + .94 * q[1], .05 + .92 * q[2], .98], ab: .8 + .1 * n, pa: 26, pf: 1.3, pz: .9 }, UTD_AMB_SK.frio, { luz: UTD_LUZ_SK.noche }); }
function treDedosSK(t) { const M = SKMUL, T = [M.trampa + .12, treFraseSK(M, 'trampa', 'andar y'), treFraseSK(M, 'trampa', 'dejarla')]; let n = 0, ult = 0; for (const z of T) { if (t >= z) { n += 1; ult = z; } if (t >= z + .07) n += 1; } const L = treDedoLzSK(n), g = t - ult, y = n ? -Math.round(4 * Math.exp(-g * 9) * Math.cos(g * 26)) : 0, mira = t > T[2] + .75 ? Math.sin((t - T[2] - .75) * 9) * .12 : 0;
  treMascaraSK(t, { R: 62, cx: 224, cy: 70, mx: -.95 + mira, my: .12, par: 1.55, delante: q => { utdSombPiezaSK(q, L, 0, y, 8); q.D(L, 0, y); } }); }
function treHeladaLzSK(n) { /* n: 0 cerrada … 5 abierta */ const u = n / 5, m = (a, b) => a + (b - a) * u; return utdManoLzSK('treH|' + n, { x: 266, y: 146, esc: 1.45, rot: 2.3, esp: true, f: [m(.64, .02), m(.59, 0), m(.73, .02), m(.84, .05)], ab: m(.7, 2.5), pf: m(.5, -.1), pa: m(-12, -34), pz: m(.8, .1) }, { ...UTD_AMB_SK.frio, negra: true, escarcha: .6 }, { luz: UTD_LUZ_SK.noche }); } /* cerrada: la misma postura que en utdPlumaPintaSK */
function treHeladaSK(t, a) { const K = TRE_HELADA_SK, e = t - a, s = e - K.sacude, d = e - K.abre, n = d < 0 ? 0 : Math.min(5, 1 + Math.floor(d / .055)), L = treHeladaLzSK(n), P = utdPlumaLzSK(), A = treHeladaLzSK(0).tips, nib = [(A[0][0] + A[4][0]) / 2 - 11, Math.max(A[0][1], A[4][1]) + 9], sa = s > 0 && d < 0 ? 1 : 0, dx = sa ? Math.round(Math.sin(s * 34) * 9) : 0, dy = sa ? Math.round(Math.cos(s * 47) * 4) : d > 0 ? -Math.round(5 * Math.exp(-d * 9)) : 0, c = Math.max(0, e - K.cae), pc = c * c * 620;
  treMascaraSK(t, { R: 62, cx: 92, cy: 72, mx: .95, my: sa ? .2 + .3 * Math.sin(s * 34) : e < K.cae + .1 ? .2 : e < K.cae + .4 ? .85 : .2, par: 3.5 - (a + K.abre + .42) % 3.7 + 3.7, delante: q => { if (pc < 220) q.D(P, nib[0] - 4 + dx, nib[1] - 116 + pc); utdSombPiezaSK(q, L, dx, dy, 8); q.D(L, dx, dy);
    /* el hielo que salta: poco al sacudirla, mucho al abrirse */ for (let i = 0; i < 34; i++) { const z = i < 12 ? s - i * .045 : d - .02 * hsh(i, 3); if (z < 0 || z > .75) continue; const x0 = 214 + (hsh(i, 5) - .5) * 60, y0 = 78 + 40 * hsh(i, 6), vx = (hsh(i, 7) - .5) * (i < 12 ? 130 : 210), vy = -50 - 70 * hsh(i, 8), w = 1 + (i % 3 === 0 ? 1 : 0) + (i > 26 ? 1 : 0); q.R(x0 + vx * z, y0 + vy * z + 260 * z * z, w, w, i % 2 ? '#eaf4ff' : '#9cc4ec'); } } }); }
/* EL COMPÁS: la canción de las morsas (m10FrioTiemposSK) manda en los pies y en el martillo. q: la negra; T0: un tiempo fuerte. Sin la música, null y cada una va a lo suyo.
   La canción para y vuelve con otra cuenta: cada plano lleva la de la última frase que ha empezado al abrirse, y así solo se cambia de paso en los cortes */
function treCompasSK(t) { if (typeof m10FrioTiemposSK !== 'function') return null; const L = m10FrioTiemposSK().frases.filter(z => z.bus === 'muelle' && z.q > 0), a = trePlanoSK(t, treMulPlanosSK()).a + .3, f = L.filter(z => z.t <= a).pop() || L[0]; return f ? { T0: f.t, q: f.q } : null; }
/* andar a compás: un pie en cada negra (el derecho en las botas fuertes). av: lo que avanza el ciclo de dos pasos; la velocidad sale de ahí, y así no patinan */
function trePasoSK(t, anim, v0) { const C = treCompasSK(t), av = MOR_ANIM_SK[anim].av; if (!C) return null; const v = av / (2 * C.q); return { v: Math.sign(v0) * v, paso: av * 60 + v * (t - C.T0) }; }
/* el martillo: un golpe por compás, con el gancho (la cuarta negra). Recoge, espera, sube despacio, aguanta arriba y cae */
const TRE_CLAVA_SK = [[0, 5], [.14, 6], [.28, 7], [.56, 0], [1.12, 1], [1.4, 2], [1.99, 3], [2.055, 4]];
function treClavaSK(t) { const C = treCompasSK(t); if (!C) return undefined; const B = 4 * C.q, s = (((t - C.T0 - 3 * C.q) % B + B) % B) * 2.125 / B; let i = 5; for (const [a, k] of TRE_CLAVA_SK) if (s >= a) i = k; return i; }
/* lo que canta quien tiene la boca libre: «Hace» corto y «frío» largo, o al revés cuando contestan. null: no se canta */
function treCantaSK(t) { if (typeof m10CantanSK !== 'function' || !treCompasSK(t) || m10CantanSK(t) < .12) return null; const f = m10FrioTiemposSK().frases.find(z => z.bus === 'muelle' && t >= z.t && t < z.t + 3.7 * z.q); if (!f) return null; const b = (t - f.t) / f.q, c = f.papel === 'responde' ? 2 : 1; return b < c - .14 ? 5 : b < c ? 6 : b < 3.45 ? 7 : 8; }
function treTajoSK(t, o = {}) { const e = t - SKMUL.A, C = treCompasSK(t), ca = treCantaSK(t);
  for (const [q, x, z, anim, dir] of TRE_TAJO_SK) if (!o.sin || !o.sin.includes(q)) treMorSK(t, q, x, z, { anim, dir, sem: q, ...(anim === 'clava' ? { i: treClavaSK(t) } : anim === 'silba' && C ? { t0: C.T0, vel: morDuraSK('silba', q) / (4 * C.q) } : anim === 'charla' && ca !== null ? { i: ca } : {}) });
  if (o.pasan !== false) for (const [q, x0, v0, z, anim] of TRE_PASAN_SK) { if (o.sin && o.sin.includes(q)) continue; const K = trePasoSK(t, anim, v0), v = K ? K.v : v0, x = ((x0 + v * e + 1500) % 3000 + 3000) % 3000 - 1500; treMorSK(t, q, x, z, { anim, dir: v < 0 ? -1 : 1, paso: K ? K.paso : Math.abs(x0 + v * e) + 4000, sem: q }); } }
/* la fila para el gag: once y doña Amarra (x −405), doce; las de atrás asoman entre las de delante y en medio queda un hueco claro para SKI. Todas miran a la derecha, que es donde está la Señora (y donde SKI no mira) */
const treFilaSK = () => [[8, -500, 672], [0, -318, 672], [10, -150, 672], [3, 200, 672], [1, 385, 672], [6, 560, 672], [5, -590, 600], [4, -238, 600], [9, 112, 600], [7, 294, 600], [2, 470, 600]].map(([q, x, z]) => ({ q, x, z, dir: 1, cae: q === 2 }));
function sceneMuelleSK(t) { treAdelantaSK(t); treMuellePintaSK(t); }
function treMuellePintaSK(t) { const M = SKMUL, P = trePlanoSK(t, treMulPlanosSK()), n = P.n, B = TRE_B_SK, [sx, sz] = TRE_M_SK.ski, [px, pz] = TRE_M_SK.pliego, [bx, bz] = TRE_M_SK.brusca, [ax, az] = TRE_M_SK.amarra, gorra = B.mira + 2.48; const cierra = () => { flush(); lightsComp(1); treLadoSK(P); };
  treLadoSK(P);
  if (n === 'mirag') { /* el dios de la guerra, a las morsas que pasan por delante */ const T = t - P.a, m = i => -60 + (T * 250 + i * 0) - i * 330, mx = clamp(Math.sin((T / 1.15) * Math.PI - Math.PI / 2)); treMascaraSK(t, { R: 74, cx: 160, cy: 78, mx, my: .15, par: 1, delante: q => { for (const [t0, d] of [[.15, 1], [1.3, -1]]) { const u = (T - t0) / .95; if (u < 0 || u > 1) continue; const x = d > 0 ? lerp(-90, 410, u) : lerp(410, -90, u), C = treCompasSK(t), y = 86 + Math.round(Math.abs(Math.sin(C ? (t - C.T0) / C.q * Math.PI : u * 9)) * 4), g = q.g; for (let j = 0; j < 110; j++) { const w = j < 26 ? 34 * Math.sqrt(1 - Math.pow(1 - j / 26, 2)) : j < 40 ? 36 : Math.min(62, 36 + (j - 40) * 1.6); q.R(x - w, y + j, 2 * w, 1, '#080c1c'); } q.R(x - 35, y + 8, 70, 5, '#101830'); q.R(x - 28, y + 1, 50, 1, '#3d5488'); } } }); treLadoSK(P); return; }
  if (n === 'gagpp') { morArribaPpSK(t, { t0: B.mira }); treLadoSK(P); return; }
  if (n === 'tapa') { morTapaPpSK(t, { t0: M.aleta }); treLadoSK(P); return; }
  if (n === 'trampa') { treDedosSK(t); treLadoSK(P); return; }
  if (n === 'sacude') { treHeladaSK(t, P.a); treLadoSK(P); return; }
  if (n === 'papel') { utdFondoSK({ t }); utdContratoPintaSK({ t, y: .4 }); treLadoSK(P); return; }
  if (n === 'pluma') { /* el tink, en su sitio; la rúbrica, de un tirón, para dejarle sitio a la mano */ const T = M.firma + 1.9; utdPlumaPintaSK(t < T + .02 ? t : T + .02 + (t - T - .02) * (1.7 / Math.max(.2, P.b - T - .06))); treLadoSK(P); return; }
  treCamSK(P, n === 'baja' ? treGolpeSK(t, B.toca, 1.8) : 0); luzNocheSK({ amb: 'ventisca', k: n === 'gag' || n === 'asienten' ? 1.42 : 1.25 }); const ps = P.A[2], bota = n === 'baja' || n === 'gag' ? 1 : 0, a = t - B.toca, sal = a > 0 && a < .32 ? Math.sin(a / .32 * Math.PI) * 16 : 0;
  pueMuelleSK(put, t, { post: false }); luzVentiscaSK(put, t, { dir: 1, cerca: ps > 1.9 ? 0 : .5 });
  if (n === 'llegan') { const v = 98, e = Math.min(t, M.cruce1 - .55) - M.A, x = sx - 415 + v * e, an = t < M.cruce1 - .55; treTajoSK(t); treMorSK(t, 'amarra', -640, 640, { anim: 'jarras', dir: 1, y: 110, pos: false }); treSkiSK(t, x, sz, { anim: an ? 'andar' : 'reposo', recorrido: an ? e * v : undefined, dir: 1 }); trePliSK(t, x + px - sx, pz, { anim: an ? 'saltitos' : 'reposo', dir: 1 }); treBruSK(t, x + bx - sx, bz, { anim: an ? 'andar' : 'quieta', dir: 1 }); return cierra(); }
  if (n === 'cruce1' || n === 'cruce2') { const uno = n === 'cruce1', h = uno ? M.h1 : M.h2, medio = uno ? 70.2 : (M.h2E + M.c2) / 2, K = trePasoSK(t, uno ? 'fardo' : 'anda', 1), v = K ? K.v : uno ? 82 : 92, e = t - medio, paso = K ? K.paso : 2000 + v * e, canta = treCantaSK(t) !== null || undefined /* antes de decirlo hablando, lo cantan */, c = -45, z = uno ? 455 : 640, an = uno ? 'fardo' : 'anda', q = uno ? [2, 6] : [1, 4], s = uno ? 96 : 150;
    /* se cruzan sin pararse; con fardos y por delante, son un telón: detrás aparecen los tres, mirando. Luego, otras dos por detrás: un partido de tenis */
    treTajoSK(t, { sin: [q[0], q[1], 2, 6, 10, 11, uno ? -1 : 8] }); treMorSK(t, q[0], c + v * e, z, { anim: an, dir: 1, paso, quien: 'morsa', habla: canta, sem: 1 }); treMorSK(t, q[1], c - v * e, z + (uno ? -8 : 14), { anim: an, dir: -1, paso, quien: 'morsa2', habla: canta, sem: 2 });
    const der = uno ? t > M.c1E ? 1 : 1 : 0, giro = r => uno ? (e < .3 + r ? -1 : 1) : t < M.c2 + .12 + r ? -1 : 1; void der; void s; treSkiSK(t, sx, sz, { anim: 'reposo', dir: giro(0), expr: uno ? 'neutro' : 'sarcasmo' }); trePliSK(t, px, pz, { anim: 'reposo', dir: giro(.14) }); treBruSK(t, bx, bz, { anim: 'quieta', dir: giro(.28) }); return cierra(); }
  /* desde que doña Amarra baja de la caja, está con ellos */
  const amBaja = (o = {}) => treMorSK(t, 'amarra', ax, az, { dir: 1, pos: false, ...o }), boya = (x, z, o) => treMorSK(t, 'boya', x, z, { pos: false, ...o });
  if (n === 'metidos' || n === 'saber') { treTajoSK(t, { sin: [1, 2, 6, 10, 11] }); const s = n === 'saber', x7 = 60; treMorSK(t, 1, x7, 640, { anim: 'saluda', dir: -1, sem: 4 }); if (s) treMorSK(t, 6, -250, 640, { anim: 'saluda', dir: 1, sem: 6 }); treSkiSK(t, sx + 10, sz, { anim: s ? 'reposo' : 'cuchichea', dir: 1, expr: s ? 'lado' : undefined }); trePliSK(t, px, pz, { anim: treHablaSK('pliego', t) ? 'susurra' : 'reposo', dir: -1 }); treBruSK(t, bx, bz, { anim: 'quieta', dir: -1 }); return cierra(); }
  if (n === 'baja') { const u = treU(t, B.cae, B.cae + 1.7), x = lerp(-640, ax, treS(u, .1, .52)); treTajoSK(t, { sin: [2, 6, 10, 11], pasan: true }); if (t < B.cae) treMorSK(t, 'amarra', -640, 640, { anim: 'jarras', dir: 1, y: 110, pos: false }); else treMorSK(t, 'amarra', x, lerp(640, az, treU(u, .1, .5)), { anim: 'baja', u, alto: 110, luego: 'jarras', dir: 1, pos: false });
    const mira = t > B.toca - .3 ? -1 : 1; treSkiSK(t, sx, sz, { anim: 'reposo', dir: mira, y: sal, expr: t > B.toca ? 'alarma' : undefined }); trePliSK(t, px, pz, { anim: sal ? 'asustado' : 'reposo', dir: t > B.toca - .3 ? -1 : -1, y: sal * 1.3 }); treBruSK(t, bx, bz, { anim: 'quieta', dir: -1, y: sal * .7 }); cierra(); treOnoSK('¡BUM!', t, B.toca, ax + 20, -34, 500, { k: 1.8, rot: -.05, dur: .8, sube: 10 }); return; }
  if (n === 'barcos') { /* los barcos presos en el hielo, y una cría que los mira */ const co = t - (P.b - .75); if (co < 0) boya(-1335, 560, { anim: 'reposo', dir: -1 }); else boya(-1335 + 180 * co, 560, { anim: 'corre', dir: 1, vel: 3, paso: 60 * co }); return cierra(); }
  if (n === 'gag' || n === 'asienten') { const L = treFilaSK(), as = n === 'asienten'; if (as) { L.forEach((g, i) => treMorSK(t, g.q, g.x, g.z, { ...g, cae: undefined, anim: 'asiente', antes: 'reposo', luego: 'reposo', t0: B.nudos, sem: i })); amBaja({ anim: 'asiente', antes: 'jarras', luego: 'jarras', t0: B.nudos }); boya(-505, 510, t < B.nudos + .95 ? { anim: 'reposo', dir: 1 } : { anim: 'salta', dir: 1, t0: B.nudos + .95 }); }
    else { morArribaSK(put, t, L.map(g => ({ ...g, ...luzActorSK(g.x, g.z, t) })), B.mira, {}); amBaja({ anim: 'arriba', antes: 'jarras', luego: 'gorraPecho', t0: B.mira }); boya(-505, 510, { anim: 'arriba', antes: 'reposo', luego: 'reposo', t0: B.mira, dir: 1 }); }
    treSkiSK(t, -40, 450, as ? { anim: 'reposo', dir: t < B.nudos + .3 ? 1 : -1 } : t < M.trampaE ? { anim: 'charla10', dir: -1 } : { anim: 'bizquea', dir: -1, expr: undefined }); trePliSK(t, 75, 470, { anim: as ? 'reposo' : 'lenguaTiesa', dir: -1 }); treBruSK(t, 215, 480, { anim: 'quieta', dir: -1 }); cierra(); if (!as) treOnoSK('pof', t, gorra, L[10].x - 40, 0, 480, { k: 1, dur: .6, rot: 0, sube: 12 }); return; }
  /* los de charla: Amarra a la izquierda, los tres a la derecha */
  const trabaja = n === 'nosomos' || n === 'faro' || n === 'ustedes' || n === 'llevar'; const S = { anim: 'reposo', dir: -1 }, L = { anim: 'reposo', dir: -1 }, Bq = { anim: 'quieta', dir: -1 }, A = { anim: 'jarras' }; let Bo = null;
  if (n === 'clara') { /* al fondo, once que silban y una sin gorra */ const C = treCompasSK(t); [[0, -395, 640], [7, -290, 672], [1, -20, 672], [3, 95, 640], [2, 235, 650]].forEach(([q, x, z], i) => treMorSK(t, q, x, z, { anim: 'silba', dir: i % 2 ? 1 : -1, sem: i, gorra: q === 2 ? false : undefined, ...(C ? { t0: C.T0, vel: morDuraSK('silba', q) / (4 * C.q), fase: i % 2 * 8 } : {}) })); } else if (ps < 3.2 || trabaja) treTajoSK(t, { sin: [2, 6, 10, 11] });
  if (n === 'hablar') { A.anim = 'habla'; Object.assign(S, { expr: 'arriba9' }); }
  else if (n === 'pregunta') S.expr = 'lado';
  else if (n === 'sabe') { L.anim = 'hablar'; S.expr = 'sarcasmo'; }
  else if (n === 'faro') A.anim = treHablaSK('amarra', t) ? 'habla' : 'jarras';
  else if (n === 'llevar') { A.anim = 'habla'; const u = t < P.a + .5 ? 0 : 1; Bo = [ax - 112 + 18 * treS(t, P.a + .3, P.a + .7), 600, { anim: u ? 'miraB' in MOR_ANIM_SK ? 'mira' : 'reposo' : 'reposo', dir: 1 }]; }
  else if (n === 'ustedes') { S.anim = 'senala'; S.dir = 1; S.t0 = P.a + .5; L.dir = -1; treMorSK(t, 1, 30, 640, { anim: 'reposo', dir: -1 }); treMorSK(t, 2, 215, 650, { anim: 'reposo', dir: -1 }); }
  else if (n === 'nosomos') A.anim = 'habla';
  else if (n === 'clara') { S.anim = 'senalaAtras'; S.expr = 'sarcasmo'; S.t0 = P.a + .1; }
  else if (n === 'redacta') { L.anim = 'redactaTiesa'; }
  else if (n === 'solouno') { L.anim = 'contrato'; S.expr = 'lado'; }
  else if (n === 'grande') A.anim = 'habla';
  else if (n === 'cumplo') S.expr = 'risa';
  if (n === 'notrampa') { morTapaSK(put, t, ax, az, { t0: M.aleta, dir: 1, sep: 132, ...luzActorSK(ax, az, t) }); S.dir = t < P.a + .45 ? 1 : -1; S.expr = t < P.a + .45 ? undefined : 'lado'; }
  else if (n !== 'clara' && n !== 'metidos') amBaja(A);
  if (Bo) boya(...Bo); treSkiSK(t, sx, sz, S); trePliSK(t, px, pz, L); treBruSK(t, bx, bz, Bq); cierra(); void bota; void trabaja; }

/* =====================================================================
   3 · LOS INSTANTES (para la música) y la carga
   ===================================================================== */
function treTiemposSK() { const N = SKNVE, M = SKMUL, T = TRE_T_SK, F = T.plof, B = TRE_B_SK, m = B.mira, G = MOR_ARRIBA_SK, pm = treMulPlanosSK(), pl = n => pm.find(q => q[1] === n)[0]; return {
  SKNVE: { plof: [F.ski, F.brusca, F.pliego, F.pelusa],                       // los cuatro golpes en la nieve; el cuarto es un «plif»
    manos: [T.trepa + .17, T.trepa + .75], trepa: T.trepa + 1.9,              // SKI sale: la primera mano, la segunda, y el cuerpo entero
    salta: T.pliegoSale, sacude: [N.frio1 - .15, N.para],                     // Pliego sale de un salto · SKI se sacude la nieve hasta que se para todo
    mastica: [N.para + .2, N.para + .7, N.para + 1.2, N.para + 1.65], calla: T.deja,   // Brusca mastica en el silencio, y deja de masticar
    tapa: N.para + .85,                                                      // Pliego cierra la tapa despacio
    ojos: N.metros - .05, fila: N.yaE + .05 },                               // se encienden los ojos en el agujero · echan a andar
  SKMUL: { llegan: [M.A, M.cruce1 - .55], baja: [B.toca, B.toca + .34, B.toca + .62],  // andando por las tablas · doña Amarra toca el suelo (y las cajas vuelven a caer)
    asienten: B.nudos + .3, boya: B.nudos + .95,                             // las doce a la vez · Boya, tarde y saltando
    arriba: m + G.sube, bajan: m + G.baja, quitan: m + G.quita, gorra: m + 2.48,   // levantan la cabeza · la bajan · se quitan la gorra · y a una se le cae
    silban: M.clara - .1, aleta: M.aleta + .12, pluma: M.firma + 1.9,        // disimulan silbando · la aleta en la boca · el tink de la pluma
    sacude: pl('sacude') + TRE_HELADA_SK.sacude } }; }
const treNombrePlanoSK = t => t < SKMUL.A ? trePlanoSK(t, treNvePlanosSK()).n : trePlanoSK(t, treMulPlanosSK()).n;
/* el ensayo: las dos escenas en seco (sin pintar el cuadro) para que cada postura, con su luz, esté hecha antes del primer corte */
let TRE_MS_SK = 0;
function treEnsayaSK(L, capa, ahora) { const c0 = performance.now(), f0 = flush, l0 = lightsComp, p0 = repPintaSK, pos = POS, cam = { ...CAM }, d0 = DLIST; POS = {}; DLIST = []; /* lista aparte: si no, lo ensayado se pinta en el cuadro de verdad */ flush = () => { if (capa) for (const [z, f] of DLIST) if (z === 2e6) f(); DLIST = []; }; lightsComp = () => {}; repPintaSK = function (put_, id, f, x, z, o, c) { const r = p0(put_, id, f, x, z, o, c); if (ELENCO[id]) elencoCanvas(id, f); return r; }; ctx.save();
  try { for (const t of L) { if (t < SKMUL.A ? trePlanoSK(t, treNvePlanosSK()).A === null || t < SKNVE.plof : !trePlanoSK(t, treMulPlanosSK()).A) continue; luzEmpiezaSK(t); (t < SKMUL.A ? treNvePintaSK : treMuellePintaSK)(t); } } finally { ctx.restore(); flush = f0; lightsComp = l0; repPintaSK = p0; DLIST = d0; POS = pos; Object.assign(CAM, cam); luzEmpiezaSK(ahora ?? 0); TRE_MS_SK += performance.now() - c0; } }
/* EL PRIMER CUADRO DE UN PLANO costaba el doble o el triple: había que trazar el fondo quieto y hacer las posturas nuevas. Ahora se hacen antes del corte, en dos cuadros distintos del plano que
   acaba: en uno, las posturas; en el siguiente, el fondo, en una copia aparte que se cambia por la buena al cortar. No cambia nada de lo que se ve: si se salta a mitad (o cambia el tamaño), se traza como siempre */
const TRE_ADE_SK = { b: -1, paso: 0, id: null, L: null };
function treAdelantaSK(t) { const A = TRE_ADE_SK, nve = t < SKMUL.A, P = trePlanoSK(t, nve ? treNvePlanosSK() : treMulPlanosSK()), b = nve ? Math.min(P.b, SKMUL.A) : P.b; if (A.L && t >= A.b && t < A.b + .3 && A.paso === 2) { const o = PUE_SK.capa[A.id]; PUE_SK.capa[A.id] = A.L; A.L = o || null; A.paso = 3; }
  if (b >= SKMUL.END - .01 || t < b - .24) return; if (A.b !== b) { A.b = b; A.paso = 0; } if (A.paso > 1) return; const s = b + .04; if (!trePlanoSK(s, s < SKMUL.A ? treNvePlanosSK() : treMulPlanosSK()).A) { A.paso = 3; return; }
  if (A.paso === 0) { A.paso = 1; treEnsayaSK([s], false, t); return; }
  const id = s < SKMUL.A ? 'agujeros' : 'muelle', c0 = pueCapaSK, o = PUE_SK.capa[id]; PUE_SK.capa[id] = A.L || {}; pueCapaSK = (i, k, f) => { pueTrazaSK(i, k, f); }; try { treEnsayaSK([s], true, t); } finally { pueCapaSK = c0; A.L = PUE_SK.capa[id]; A.id = id; if (o) PUE_SK.capa[id] = o; else delete PUE_SK.capa[id]; } A.paso = 2; }
LOAD_SK.push(['Haciendo cuatro agujeros…', () => { sk10HornoSK(SKNVE.A, ['caeFila', 'charla10', 'reposo'].map(anim => ({ anim }))); treEnsayaSK(treNvePlanosSK().map(q => q[0] + .04)); }],
  ['Repitiendo que hace frío…', () => treEnsayaSK(treMulPlanosSK().map(q => q[0] + .04))], ['Diciendo que no hay trampa…', () => { const M = SKMUL, L = []; for (const [a, b] of [[M.asienten + .1, M.asienten + 1.1], [M.arriba, M.arriba + .5], [M.arriba + 1.75, M.arriba + 2.5]]) for (let t = a; t < b; t += .08) L.push(t); treEnsayaSK(L); }], ['Contando hasta tres…', () => { const f0 = UTD_SK.fijando; UTD_SK.fijando = true; try { for (let n = 0; n < 7; n++) utdSiluetaSK(treDedoLzSK(n)); for (let n = 0; n < 6; n++) utdSiluetaSK(treHeladaLzSK(n)); treMascaraSK(SKMUL.trampa, { R: 62, cx: 224, cy: 70 }); treMascaraSK(SKMUL.trampa, { R: 62, cx: 92, cy: 72 }); } finally { UTD_SK.fijando = f0; } }]);
