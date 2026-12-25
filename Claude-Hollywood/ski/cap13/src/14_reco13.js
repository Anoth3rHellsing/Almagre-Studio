/* =====================================================================
   SKI · CAPÍTULO 13 «EL DESAGÜE» · K29 · LA RECOLECTORA en su casa, sin chistera, en el agujero y en brazos · prefijo rc13 / RC13_
   Es la del capítulo 5 (../src/15_recolectora.js: mismos bultos, misma luz, misma celda) con pintor propio: puede ir sin
   chistera, despeinada, con dedal, vacía, cortada por el borde del agujero o metida en un molde. Todo es función de t.

   ELLA      R = reco13SK(put, t, x, z, { anim, …luzActorSK(x, z, t), … })      cm de mundo; o.y sube (en brazos)
     anim    casa      despeinada · chisteraMano · llenaPuerta · cuentaSellos · enTarro · tapaSal · escudo · quitaChistera ·
                       pesa (gesto 1 = Merma) · apunta · miraMascara · pone · sin · seVa · desliza · hablar · reposo
             agujero   encajada · habla · cierraAntenas · miraSombrero · noDice · cuentaSixten · insoportable · quita ·
                       tapona (3 s) · fuera · miraOtro · agarrada
             arriba    mojada · amable · calla (4,5 s, tres miradas) · te · tiembla · noPuede · sacaCopia · inclina · pregunta ·
                       mediotaza · miraPliego · bebe · umbral · tacha · escribe · lapiz · quitaDedal · despide · espera
             Un gesto del capítulo 5 que no esté aquí se lo pasa a recolectoraSK.
     tiempo  u (0…1, a mano)  |  t0 y dur (s). Sin nada: en reposo si es un bucle, acabado si es un gesto.
     lleva   chistera 'puesta' | 'mano' | false · dedal 0/1 · despeinada 0…1 · vacia 0…1 (los frascos) · mojada · copia · taza · llena
             De serie salen de chisteraSK(t), dedalSK(t) y rc13VaciaSK(t): solo hay que decirlos para llevar la contraria.
     mira    hacia [cm por delante, cm de alto]  |  haciaM [x, y, z] de mundo  |  puntos / puntosM [tres] (calla)
     más     arco (cm que baja el borde de delante del agujero, 12) · molde [ancho, alto] (llenaPuerta 136 × 244; umbral 104 × 214; carro 290 × 226) ·
             aguja y gesto 0…1 (pesa) · habla · opaca 0…1 (,75: cuánto tapa lo de detrás) · dir ±1 · k · y · rot · a · luz · borde · sombra · zs · q · despues(g)
     R       puntos [x, alto, z]: pies cabeza ojos ojosDos boca mano chistera copa (donde va el dedal) dedal platillo aguja etiqueta
             lapiz taza plato frasco sellos tarro costado (de donde la coge SKI) dedo caja; en tapona, fuera (dónde acaba: sigue ahí)
             avisos: puesta (tapona u ≥ ,9: el clop, la chistera ya es del decorado) · coge (quitaChistera u ≥ ,4: SKI deja de llevarla)
   PUERTA    llenaPuerta y umbral van unos cm POR DELANTE del marco (z 896 en el almacén), no detrás: lo que rebosa pisa la madera.
             reco13SK(put, t, -150, 896, { ...D.opcSK(-144, 944), anim: 'llenaPuerta' })   con la D de esjPuertaSK
   PLATILLO  rc13PlatilloSK(put, R.platillo, z, o): el labio de delante, por encima del pequeño que se pesa
   SITIO     el agujero mide 2 × 45,5 cm (RC13_AGUJERO_SK × 2,6). El suelo y la boca los pone el decorado; ella se corta en su borde.

   PRIMER PLANO   A = rc13CaraSK(t, cual, { t0, u, habla, vacia, dir, a, pan, sube, fondo })   pinta el cuadro entero (320 × 180)
     cual    igual 3,2 s · encajada 4 · dieron 5 · quita 4,8 · amable 4,2 · calla 4,5 · quede 6,6 · broma 4 · cuidese 3,6
             Cada uno cuelga de su marca (RC13_PP_SK[cual].mar, y empieza `antes` segundos antes); al acabar se queda en su último gesto.
     A       { ojos, boca } en px de pantalla. Bocadillo: en los tres del agujero vale el de siempre, centrado; en los demás taparía la boca: estrecho 170, a la izquierda.
   RETRATO   el del bocadillo cambia solo: sin chistera, con dedal, despeinada o vacía según el segundo de la línea.
   ===================================================================== */
/* =====================================================================
   1 · LAS CUENTAS Y EL TIEMPO
   ===================================================================== */
const RC13_CM_SK = REC_CM_SK, RC13_T_SK = REC_T_SK, RC13_BUCLE_SK = 60, RC13_HZ_SK = 10;
const rc13ClSK = (v, a = 0, b = 1) => v < a ? a : v > b ? b : v;
const rc13SuSK = u => { u = rc13ClSK(u); return u * u * (3 - 2 * u); };
const rc13TrSK = (u, a, b) => rc13SuSK((u - a) / Math.max(1e-6, b - a));
const rc13LeSK = (a, b, k) => a + (b - a) * k;
const rc13PtSK = (a, b, k) => [a[0] + (b[0] - a[0]) * k, a[1] + (b[1] - a[1]) * k];
const rc13MzSK = (a, b, k) => [a[0] + (b[0] - a[0]) * k, a[1] + (b[1] - a[1]) * k, a[2] + (b[2] - a[2]) * k];
/* claves [[u, valor | [valores]], …] con entrada y salida suaves */
function rc13KeySK(u, K) { if (u <= K[0][0]) return K[0][1]; for (let i = 1; i < K.length; i++) if (u < K[i][0]) { const k = rc13SuSK((u - K[i - 1][0]) / (K[i][0] - K[i - 1][0])), a = K[i - 1][1], b = K[i][1]; return Array.isArray(a) ? a.map((v, j) => v + (b[j] - v) * k) : a + (b - a) * k; } return K[K.length - 1][1]; }
const RC13_CACHE_SK = new Map();
function rc13CacheSK(key, hazlo, max = 420) { let c = RC13_CACHE_SK.get(key); if (c) return c; c = hazlo(); if (RC13_CACHE_SK.size >= max) { let n = 40; for (const k of RC13_CACHE_SK.keys()) { if (k[0] === '!') continue; RC13_CACHE_SK.delete(k); if (--n <= 0) break; } } RC13_CACHE_SK.set(key, c); return c; }   /* lo que empieza por «!» (los primeros planos y sus fondos) no se tira nunca */

/* =====================================================================
   2 · EL PINTOR · el mismo gel de ../../src/15_recolectora.js (gotas que se funden, luz de gelatina, lo de dentro refractado) a cualquier tamaño: e = px por píxel de SKI
     S: { blobs, frascos: [{ x, y, ang, esc, nivel 0…1, copia }], frente: [lo de delante, en orden], suelo (null: sin suelo), molde(x, y) → lo que falta hasta la pared que la aprieta (px suyos),
          desp 0…1 (el brillo, con rayas), brilla 0…1 (luz propia), mojada 0…1, tinte { mul, rim: [[dx, dy, col, a, ancho]] }, bis (lo redondo que es el borde, 15) }
   ===================================================================== */
/* un frasco de cerca: corcho, cuello, cristal, etiqueta y el éter hasta donde llegue. (u, v): −4…4 a lo ancho, 0 arriba … 12 abajo */
function rc13FrascoPxSK(u, v, F, dth) { const au = Math.abs(u), C = REC_FRASCO_SK.pal; if (v < 0 || v > 12) return null;
  if (v < 2) { if (au > 2.05) return null; return au > 1.75 || v < .28 ? [84, 58, 40] : u < -.7 ? [196, 152, 104] : u > .9 ? [126, 90, 60] : ((u * 3 + v * 5) | 0) % 4 === 0 ? [146, 108, 72] : [170, 128, 84]; }
  const hw = v < 3.4 ? 2.4 + 1.6 * Math.sqrt(rc13ClSK((v - 2) / 1.4)) : v > 11 ? 4 - (v - 11) * (v - 11) * .9 : 4; if (au > hw) return null;
  if (au > hw - .42 || v > 11.62) return u < 0 ? C.G : [146, 184, 178];
  const vL = 3.9 + (1 - F.nivel) * 7.8, lab = v > 6.7 && v < 10 && au < 3.1;
  if (lab) { if (v < 6.95 || v > 9.75 || au > 2.85) return [176, 160, 126]; const r = (v - 7.35) / .82, k = Math.floor(r); if (k >= 0 && k < 3 && r - k < .36 && u > -2.3 && u < [2.2, 1.6, .6][k] && Math.sin(u * 7 + k * 3) > -.72) return [104, 86, 84]; return C.L; }
  if (F.copia) { if (v > 4.4 && v < 11 && Math.abs(u + (v - 7.6) * .16) < 1.75) { const q = u + (v - 7.6) * .16; return v > 7 && v < 8.4 ? (Math.abs(q) < .5 ? [236, 92, 88] : [196, 56, 60]) : q < -1 ? [255, 250, 230] : q > .9 ? [198, 184, 150] : [246, 238, 212]; } }
  else if (F.nivel > .02 && v > vL) { if (v < vL + .34) return [92, 58, 160]; if (u < -2.4 && u > -3.1 && v > vL + .8 && v < 11) return [186, 166, 255]; if (u > 2.5 && v > 10.3) return [92, 58, 160]; return Math.sin(u * 2.1 + v * 1.3) > .93 - dth * .1 ? [44, 28, 78] : [16, 10, 28]; }
  if (u < -2.3 && u > -2.95 && v > 4 && v < 11) return [246, 255, 250]; return v < 4 ? [206, 230, 222] : u > 2 ? [162, 196, 188] : [178, 210, 202]; }
/* el frasco del mundo: el de la serie, con la etiqueta más alta y en blanco; los dos renglones, desiguales, se trazan encima de un tirón (con dos puntos, o rotos por el giro, parecía una cara) */
const RC13_FRP_SK = {}, RC13_FRPAT_SK = REC_FRASCO_SK.pat.map((r, j) => ({ 7: 'gLLLLLeg', 8: 'gLLLLLEg', 9: 'gLLLLLEg', 10: 'gLLLLLeg' }[j] || r)), RC13_FRPAL_SK = { ...REC_FRASCO_SK.pal, l: [158, 140, 116] };
function rc13FrascoPatSK(n) { const k = Math.round(n * 4); return RC13_FRP_SK[k] || (RC13_FRP_SK[k] = RC13_FRPAT_SK.map((r, j) => { if (j < 4 || j > 10 || k === 4) return r; const lim = 4 + [7, 5.2, 3.4, 1.6, 0][k]; return j < lim ? r.replace(/[Eqe]/g, '.') : r; })); }
function rc13RenderSK(S, w, h, AX, AY, e) {
  const n = w * h, T = RC13_T_SK; let M = REC_BUF_SK['rc13' + n]; if (!M) M = REC_BUF_SK['rc13' + n] = { F: new Float32Array(n), V: new Float32Array(n), In: new Uint8ClampedArray(n * 4) };
  const F = M.F, V = M.V, In = M.In; F.fill(0); In.fill(0); V.fill(0); const D = new Uint8ClampedArray(n * 4), C = { w, h, ax: AX, ay: AY, F };
  let bx0 = w, bx1 = 0, by0 = h, by1 = 0;
  for (const b of S.blobs) { if (!(b[2] > .3 && b[3] > .3)) continue; recBlobSK(C, b[0] * e, b[1] * e, b[2] * e, b[3] * e, b[4]); const r = Math.max(b[2], b[3]) * e * 1.5 + 2; bx0 = Math.min(bx0, AX + b[0] * e - r); bx1 = Math.max(bx1, AX + b[0] * e + r); by0 = Math.min(by0, AY - b[1] * e - r); by1 = Math.max(by1, AY - b[1] * e + r); }
  bx0 = Math.max(1, Math.floor(bx0)); by0 = Math.max(1, Math.floor(by0)); bx1 = Math.min(w - 2, Math.ceil(bx1)); by1 = Math.min(h - 2, Math.ceil(by1));
  const ySuelo = S.suelo === null || S.suelo === undefined || S.base ? h : Math.round(AY - S.suelo * e), mo = S.molde, yB = S.base ? Float32Array.from({ length: w }, (_, x) => AY - S.base((x - AX) / e) * e) : null;
  for (let y = Math.max(0, by0 - 1); y <= by1 + 1; y++) { const yu = (AY - y) / e; for (let x = Math.max(0, bx0 - 1); x <= bx1 + 1; x++) { const i = y * w + x; if (F[i] <= 1e-5) continue; let v = Math.cbrt(F[i]);
      if (mo && v > T) { const d = mo((x - AX) / e, yu); if (d < 40) { const a = v - T, b = d * .034, q = Math.max(.1 - Math.abs(a - b), 0) / .1; v = T + Math.min(a, b) - q * q * .025; } }
      V[i] = y > ySuelo || (yB && y > yB[x]) ? 0 : v; } }
  const K = Math.max(1, e * .62), pat = (q, f) => recEstampaSK(In, w, h, q, f.pal, AX + f.x * e, AY - f.y * e, -f.ang, f.esc * e, 255);
  for (const f of S.frascos) { if (f.esc * e < 2.2) { if (f.copia) pat(REC5_COPIA_SK.pat, { ...f, pal: REC5_COPIA_SK.pal }); else pat(rc13FrascoPatSK(f.nivel ?? 1), { ...f, pal: RC13_FRPAL_SK }); if (!f.copia) { const k = f.esc * e, ca = Math.cos(f.ang), sa = Math.sin(f.ang), P = (u, v) => [AX + f.x * e + (u * ca + v * sa) * k, AY - f.y * e + (v * ca - u * sa) * k], gr = Math.max(1, Math.round(k * .8));
        for (const [v, u0, u1] of [[2, -2.3, 1.3], [4.1, -2.3, -.4]]) { const A = P(u0, v), B = P(u1, v), n = Math.max(1, Math.round(Math.max(Math.abs(B[0] - A[0]), Math.abs(B[1] - A[1])))); for (let i = 0; i <= n; i++) for (let j = 0; j < gr; j++) { const X = Math.floor(A[0] + (B[0] - A[0]) * i / n), Y = Math.floor(A[1] + (B[1] - A[1]) * i / n) + j; if (X < 0 || Y < 0 || X >= w || Y >= h) continue; In.set(RC13_FRPAL_SK.l, (Y * w + X) * 4); } } } continue; }
    const s = f.esc * e, cx = AX + f.x * e, cy = AY - f.y * e, R = Math.ceil(7.3 * s) + 1, ca = Math.cos(-f.ang), sa = Math.sin(-f.ang), g = { nivel: f.nivel ?? 1, copia: f.copia };
    for (let y = Math.max(0, Math.floor(cy - R)); y <= Math.min(h - 1, Math.ceil(cy + R)); y++) for (let x = Math.max(0, Math.floor(cx - R)); x <= Math.min(w - 1, Math.ceil(cx + R)); x++) { const dx = x - cx, dy = y - cy, col = rc13FrascoPxSK((dx * ca + dy * sa) / s, (dy * ca - dx * sa) / s + 6, g, REC_BAYER_SK[((y & 3) << 2) + (x & 3)]); if (!col) continue; const k = (y * w + x) * 4; In[k] = col[0]; In[k + 1] = col[1]; In[k + 2] = col[2]; In[k + 3] = 255; } }
  const G = REC_GEL_SK, Lx = -.52, Ly = .68, Lz = .52, Hx = -.31, Hy = .4, Hz = .86, bis = (S.bis || 15) * e, bri = S.brilla || 0, moj = S.mojada || 0, des = S.desp || 0, q0 = (S.q || 0) / RC13_BUCLE_SK * TAU, ti = S.tinte, tm = ti && ti.mul, rim = ti && ti.rim, fino = 2.6 * K, B2 = e >= 2;
  /* el fondo del cuerpo: verde botella hondo con su silueta exacta, horneado debajo del gel. S.opaca 0…1 (.75): con eso, de lo de detrás se intuye un 10 % */
  const opa = rc13ClSK(S.opaca ?? .75), HO = [[44, 80, 74], [15, 36, 40]].map(q => q.map((v, i) => (v + bri * [10, 34, 26][i]) * (tm ? tm[i] : 1)));
  const pon = (k, col, a, nx, ny, dist) => { let r = col[0], g = col[1], b = col[2]; if (tm) { r *= tm[0]; g *= tm[1]; b *= tm[2]; } if (rim && nx !== undefined) for (const R of rim) { const m = nx * R[0] + ny * R[1]; if (m < .18 || dist > R[4] * e) continue; const a2 = R[3] * Math.min(1, (m - .18) / .4) * (1 - dist / (R[4] * e) * .6); r += (R[2][0] - r) * a2; g += (R[2][1] - g) * a2; b += (R[2][2] - b) * a2; } if (opa) { const f = opa * (1 - a / 255), o = a / 255 + f, m = dist === undefined || dist > bis ? 1 : dist / bis; if (f > 0) { r = (r * a / 255 + (HO[0][0] + (HO[1][0] - HO[0][0]) * m) * f) / o; g = (g * a / 255 + (HO[0][1] + (HO[1][1] - HO[0][1]) * m) * f) / o; b = (b * a / 255 + (HO[0][2] + (HO[1][2] - HO[0][2]) * m) * f) / o; a = o * 255; } } D[k] = r; D[k + 1] = g; D[k + 2] = b; D[k + 3] = a; };
  for (let y = by0; y <= by1; y++) for (let x = bx0; x <= bx1; x++) { const i = y * w + x, v = V[i]; if (v < T) continue; const k = i * 4, vl = V[i - 1], vr = V[i + 1], vu = V[i - w], vd = y >= ySuelo || (yB && y + 1 > yB[x]) ? v : V[i + w];
    let bor = (vl < T && !(yB && y > yB[x - 1])) || (vr < T && !(yB && y > yB[x + 1])) || vu < T || (vd < T && y < ySuelo); if (!bor && B2) bor = V[i - 2] < T || V[i + 2] < T || (y > 1 && V[i - 2 * w] < T);
    if (bor) { pon(k, REC_COL_SK.borde, 235); continue; }
    let gx = (vr - vl) * .5, gy = (vu - vd) * .5; const gm = Math.hypot(gx, gy) + 1e-6, dist = (v - T) / gm, nx = -gx / gm, ny = -gy / gm, s = dist > bis ? 1 : dist / bis, nz = Math.sqrt(s * (2 - s)), nq = Math.sqrt(1 - nz * nz), X3 = nx * nq, Y3 = ny * nq;
    const dif = Math.max(0, X3 * Lx + Y3 * Ly + nz * Lz), sp = Math.max(0, X3 * Hx + Y3 * Hy + nz * Hz), tras = Math.max(0, -(nx * Lx + ny * Ly)) * nq, yl = (AY - y) / e, xl = (x - AX) / e;
    let val = .38 + .62 * (dif - .52) + .3 * tras * recSmSK(dist / (4 * K)) + .16 * ((S.suelo === undefined || S.suelo === null ? S.altoMedio ?? 47 : yl) / 105 - .45) - .07 * s + (dist < fino && nx * Lx + ny * Ly > .1 ? .22 : 0) + bri * (.16 + .12 * s);
    if (S.suelo !== null && S.suelo !== undefined && yl < 9) val -= .16 * (1 - yl / 9);
    let esp = Math.pow(sp, B2 ? 40 : 34) * (1 + .25 * moj); if (des > 0) { const r = Math.sin(xl * 1.15 + yl * .42 + 1.7 * Math.sin(yl * .23)); if (r < -.1 + .5 * (1 - des)) esp *= 1 - .85 * des; else if (r > .75 && sp > .8) esp += .16 * des; }
    const dth = REC_BAYER_SK[((y & 3) << 2) + (x & 3)]; if (esp > .42 + dth * .3) { pon(k, REC_COL_SK.brillo, 250); continue; }
    val = rc13ClSK(val); const q = val * (G.length - 1), qi = Math.floor(q), tono = G[Math.min(G.length - 1, (q - qi - .5) * 2.6 + .5 > dth ? qi + 1 : qi)];
    const rx = Math.round(x + nx * nq * 7 * e + Math.sin(y / e * .21 + 2 * q0) * .9 * K), ry = Math.round(y - ny * nq * 6 * e + Math.sin(x / e * .17 + q0) * .7 * K), ki = (rc13ClSK(ry, 0, h - 1) * w + rc13ClSK(rx, 0, w - 1)) * 4;
    if (In[ki + 3] > 0 && dist > 2.5 * K) { const m = Math.min(.9, (B2 ? .14 : .2) + .18 * (1 - s) + (S.tenue || 0)); pon(k, [In[ki] * (1 - m) + tono[0] * m, In[ki + 1] * (1 - m) + tono[1] * m, In[ki + 2] * (1 - m) + tono[2] * m], 250, nx, ny, dist); }
    else pon(k, tono, dist < fino ? 228 : Math.round(Math.min(250, (S.alfa ?? 212) - 62 * s + (val > .62 ? 30 : 0))), nx, ny, dist); }
  const Z = { w, h, AX, AY, e, D, V, T, tm, G, K, set(x, y, col, a = 255) { x = Math.round(x); y = Math.round(y); if (x < 0 || y < 0 || x >= w || y >= h) return; const k = (y * w + x) * 4, a1 = (col[3] ?? 255) * a / 255; let r = col[0], g = col[1], b = col[2]; if (tm) { r *= tm[0]; g *= tm[1]; b *= tm[2]; } if (a1 >= 250 || !D[k + 3]) { D[k] = r; D[k + 1] = g; D[k + 2] = b; D[k + 3] = a1; } else { const m = a1 / 255; D[k] += (r - D[k]) * m; D[k + 1] += (g - D[k + 1]) * m; D[k + 2] += (b - D[k + 2]) * m; D[k + 3] = Math.max(D[k + 3], a1); } },
    dentro(x, y, m = .12) { x = Math.round(x); y = Math.round(y); return x > 1 && y > 1 && x < w - 2 && y < h - 2 && V[y * w + x] > T + m; },
    /* una caja girada: (u, v) desde (cx, cy) en px suyos; fn → color | null */
    caja(cx, cy, a, u0, u1, v0, v1, fn, piso) { const ca = Math.cos(a), sa = Math.sin(a), Rm = Math.hypot(Math.max(Math.abs(u0), Math.abs(u1)), Math.max(Math.abs(v0), Math.abs(v1))) * e + 2, bx = AX + cx * e, by = AY - cy * e;
      for (let y = Math.max(0, Math.floor(by - Rm)); y <= Math.min(h - 1, Math.ceil(by + Rm)); y++) { if (piso !== undefined && (AY - y) / e < piso) break; for (let x = Math.max(0, Math.floor(bx - Rm)); x <= Math.min(w - 1, Math.ceil(bx + Rm)); x++) { const dx = (x - bx) / e, dy = (by - y) / e, u = dx * ca + dy * sa, v = dy * ca - dx * sa; if (u < u0 || u > u1 || v < v0 || v > v1) continue; const col = fn(u, v, x, y); if (col) Z.set(x, y, col); } } },
    linea(x0, y0, x1, y1, col, gr = 1, a = 255) { const L = Math.max(1, Math.ceil(Math.hypot(x1 - x0, y1 - y0) * e * 1.2)); for (let i = 0; i <= L; i++) { const x = AX + (x0 + (x1 - x0) * i / L) * e, y = AY - (y0 + (y1 - y0) * i / L) * e; for (let j = 0; j < gr; j++) for (let k = 0; k < gr; k++) Z.set(x + j - (gr >> 1), y + k - (gr >> 1), col, a); } },
    pat(p, pal, cx, cy, a = 0, esc = 1) { recEstampaSK(D, w, h, p, tm ? Object.fromEntries(Object.entries(pal).map(([k, c]) => [k, c.map((v, i) => i < 3 ? v * tm[i] : v)])) : pal, AX + cx * e, AY - cy * e, -a, esc * e, 255); } };
  /* burbujas de dentro: suben despacio (en el bucle) */
  if (S.burbujas !== 0) for (let b = 0; b < 16; b++) { const alto = S.altoB || 110, vu = 1 + Math.floor(recHashSK(b, 32) * 2), px = (S.xB ?? -96) + recHashSK(b, 31) * (S.anB || 170), py = ((recHashSK(b, 33) + vu * (S.q || 0) / RC13_BUCLE_SK * .5 * 2) % 1) * alto + (S.yB || 0), r = recHashSK(b, 34) < .4 ? 1 : 0, x = AX + (px + Math.sin(q0 * 2 + b) * 1.6) * e, y = AY - py * e;
    if (!Z.dentro(x, y) || !Z.dentro(x + 2 * K, y - 2 * K)) continue; if (B2) { const rr = (r ? 1.5 : .9) * e * .62; for (let j = -Math.ceil(rr); j <= rr; j++) for (let i = -Math.ceil(rr); i <= rr; i++) { const d = Math.hypot(i, j); if (d <= rr && (d > rr - 1.1 || (i < 0 && j < 0 && d > rr - 2.4 && d < rr - 1))) Z.set(x + i, y + j, i + j < 0 ? G[5] : G[2], 190); } continue; }
    if (r) { Z.set(x, y - 1, G[5], 220); Z.set(x - 1, y, G[4], 200); Z.set(x + 1, y, G[2], 200); Z.set(x, y + 1, G[2], 200); } else Z.set(x, y, G[5], 230); }
  for (const f of S.frente) RC13_FRENTE_SK[f.q](Z, f, S);
  return { w, h, d: D }; }

/* =====================================================================
   3 · LO DE DELANTE: la chistera, el dedal, los ojos, la boca, el lazo y lo que lleva en la mano
   ===================================================================== */
/* el latón del dedal: el de Neto (PEQ_COL_SK.laton, en 12_peques.js) */
const RC13_LATON_SK = { K: [92, 52, 40], d: [150, 92, 48], h: [188, 126, 58], s: [204, 142, 64], S: [240, 192, 96], W: [255, 238, 172] };
const RC13_DEDAL_SK = ['..KKK..', '.KWSsK.', '.KWhsK.', '.KWSsK.', 'KWWShsK', 'KKKKKKK'];
const RC13_FRENTE_SK = {
  /* la chistera. a: ladeo · k: tamaño · pelo 0…1 (el pelo, sin peinar) · vuelta (copa abajo: a = π) · piso: por debajo de ahí no se ve (dentro del agujero) */
  chistera(Z, f) { const k = f.k || 1, B = Z.e >= 2, pel = f.pelo || 0; Z.caja(f.x, f.y, f.a, -16.5 * k, 16.5 * k, -1.6 * k, 24.5 * k, (u, v) => { u /= k; v /= k;
      if (!B) { const copa = 9.4 + Math.max(0, v - 4) * .085; if (Math.abs(u) > 15 || v < -.5 || v > 23.5) return null; if (v < 2.6) return Math.abs(u) > 14.4 || v < .4 ? [10, 9, 16] : v > 1.7 ? [78, 74, 98] : [28, 26, 38]; if (Math.abs(u) > copa) return pel > .4 && Math.abs(u) < copa + 1 && Math.sin(v * 2.4 + u) > .75 ? [46, 42, 60] : null; if (Math.abs(u) > copa - 1 || v > 22.4) return [10, 9, 16];
        if (v < 6.4) return v > 5.4 ? [168, 138, 220] : u < -5 ? [150, 118, 204] : u > 5 ? [78, 56, 122] : [116, 86, 168]; if (v > 21.2) return [70, 66, 90]; if (pel > .4 && Math.sin(u * 1.9 + v * 1.3) > .82) return [70, 66, 90]; return u > -7.2 && u < -5 ? [96, 92, 122] : u > -4.4 && u < -3.6 ? [62, 58, 80] : u > 5.5 ? [18, 16, 26] : [32, 30, 44]; }
      /* de cerca: el ala curvada, el pelo de seda, la cinta con su lazada */
      const cu = -.0052 * u * u + .5, w = v - cu * 1.1, an = Math.sin(u * 9.7 + v * .6) * .5 + Math.sin(u * 4.1 - v * .35) * .5, copa = 9.5 + Math.max(0, v - 4) * .085 + pel * .35 * Math.sin(v * 5.3 + u * .4);
      if (w > -.75 && w < 1.75 && Math.abs(u) < 15.6) { const o = Math.abs(u) > 15.2 || w < -.4 || w > 1.42 && Math.abs(u) > copa; return o ? [10, 9, 16] : w > .85 ? (u < -4 && u > -12 ? [134, 128, 164] : [86, 82, 108]) : w > .2 ? [48, 45, 62] : [26, 24, 36]; }
      if (v < 1 || Math.abs(u) > copa + (pel ? .9 * pel * Math.max(0, Math.sin(v * 3.1 + (u > 0 ? 2 : 0))) : 0) || v > 23.4 + .25 * Math.cos(u * .3)) return null;
      if (Math.abs(u) > copa - .5 || v > 23.1) return [10, 9, 16]; if (v < 6.6 && v > cu) { if (v > 6.2) return [66, 48, 104]; const s = -u / copa; return v > 5.6 ? [176, 146, 226] : s > .3 && s < .72 ? [160, 128, 214] : s < -.55 ? [74, 54, 118] : Math.floor(v * 1.6) % 2 ? [112, 84, 164] : [122, 92, 176]; }
      if (v > 22.2) return u < 2 ? [92, 88, 116] : [58, 54, 76]; if (pel > .05 && Math.sin(u * 3.4 + v * .9 + 2.2 * Math.sin(v * .5)) > 1 - .16 * pel && Math.sin(v * 1.7 + u * .8) > -.2) return u < 3 ? [84, 80, 108] : [48, 44, 62];
      const s = u / copa; if (s > -.76 && s < -.5) return an > .35 ? [150, 146, 178] : [112, 107, 140]; if (s > -.44 && s < -.36) return [70, 66, 90]; if (s > .42 && s < .52) return an > 0 ? [50, 47, 66] : [40, 37, 54]; if (s > .66) return an > .3 ? [24, 22, 34] : [18, 16, 26]; return an > .55 ? [42, 39, 56] : [32, 30, 44]; }, f.piso);
    if (f.cose) { } },
  /* el dedal de Neto: chiquito, de plata, con sus hoyitos */
  dedal(Z, f) { const k = f.k || 1; if (f.posa) { const X = Math.round(Z.AX + f.x * Z.e); for (let y = 1; y < Z.h; y++) if (Z.V[y * Z.w + X] >= Z.T) { f = { ...f, y: (Z.AY - y) / Z.e - f.posa }; break; } } if (Z.e < 2) { const N = RC13_DEDAL_SK, an = f.a || 0; if (Math.abs(an) > .75) { Z.pat(N, RC13_LATON_SK, f.x, f.y + 2.5, an, k); return; }
      /* ladeado, se corre fila a fila: girado, a seis píxeles, se deshace */ const X = Math.round(Z.AX + f.x), Y = Math.round(Z.AY - f.y), G = k > 1.4 ? 2 : 1; for (let j = 0; j < 6 * G; j++) for (let i = 0; i < 7 * G; i++) { const c = RC13_LATON_SK[N[5 - Math.floor(j / G)][Math.floor(i / G)]]; if (c) Z.set(X - Math.round(3.5 * G - .5) + i - Math.round(Math.sin(an) * j * .6), Y - j, c); } return; }
    Z.caja(f.x, f.y, f.a || 0, -3.4 * k, 3.4 * k, -.2, 5.4 * k, (u, v) => { u /= k; v /= k; const hw = v < .95 ? 2.95 : 2.62 - .13 * v - (v > 4 ? (v - 4) * (v - 4) * .8 : 0), s = u / hw; if (Math.abs(s) > 1 || v > 5) return null; if (Math.abs(s) > 1 - .3 / hw || v > 4.82 || v < .14) return RC13_LATON_SK.K;
      const L = RC13_LATON_SK, base = s < -.62 ? L.S : s < -.24 ? L.W : s < .22 ? L.S : s < .68 ? L.s : L.d; if (v < .95) return v > .78 ? L.d : base; const a = Math.asin(rc13ClSK(s, -1, 1)) * 3.1, r = (v - 1.15) / .72, ho = Math.hypot((a + (Math.floor(r) & 1 ? .5 : 0)) - Math.round(a + (Math.floor(r) & 1 ? .5 : 0)), (r - Math.floor(r) - .5) * .9); return ho < .27 ? rc13MzSK(base, L.K, .66) : base; }); },
  /* el ojo. mx, my: adónde mira · lid 0…1: el párpado de arriba · lid2: el de abajo · ce: ladeo del párpado · de cerca: iris, pup (tamaños), refl(u, v) → lo que se refleja en la pupila · nuca: visto por detrás */
  ojo(Z, f) { const { e, G } = Z, bx = Z.AX + f.x * e, by = Z.AY - f.y * e;
    if (e < 2) { const X = Math.round(bx), Y = Math.round(by); for (let j = -5; j <= 5; j++) for (let i = -5; i <= 5; i++) { const d2 = i * i + j * j; if (d2 > 26) continue; if (d2 > 17) { Z.set(X + i, Y + j, REC_COL_SK.borde, 245); continue; } if (f.nuca) { Z.set(X + i, Y + j, i < -1 && j < -1 ? G[5] : i > 1 || j > 2 ? G[2] : G[3], 250); continue; }
          const L = -5 + 10 * (f.lid || 0) + (f.ce || 0) * i, L2 = 5 - 10 * (f.lid2 || 0); if (j < L - .5 || (f.lid || 0) > .92) { Z.set(X + i, Y + j, j > L - 1.6 || (f.lid > .92 && j === 1) ? G[0] : i < -1 && j < -1 ? G[4] : G[3], 250); continue; } if (j > L2) { Z.set(X + i, Y + j, G[2], 250); continue; }
          const px = Math.round(f.mx * 1.7), py = Math.round(-f.my * 1.6) + (f.lid > .3 ? 1 : 0), di = i - px, dj = j - py; Z.set(X + i, Y + j, di * di + dj * dj <= 2 ? (di === -1 && dj === -1 ? [250, 255, 250] : [18, 22, 30]) : i > 2 || j > 2 ? [196, 214, 196] : [240, 246, 232], 255); } return; }
    const r = (f.r || 5.4) * e, ir = r * .56 * (f.iris || 1), pu = ir * .54 * (f.pup || 1), cx = f.mx * r * .4, cy = f.my * r * .4, sf = 1 - 2 * rc13ClSK(f.lid || 0), sf2 = 1 - 2 * rc13ClSK(f.lid2 || 0), ce = f.ce || 0, g1 = Math.max(1, Math.round(e * .34));
    for (let j = -Math.ceil(r); j <= r; j++) for (let i = -Math.ceil(r); i <= r; i++) { const d = Math.hypot(i, j); if (d > r) continue; const x = Math.round(bx) + i, y = Math.round(by) + j, v = -j, dth = REC_BAYER_SK[((y & 3) << 2) + (x & 3)], nX = i / r, nY = v / r, nZ = Math.sqrt(Math.max(0, 1 - nX * nX - nY * nY)), lu = nX * -.5 + nY * .62 + nZ * .6, sem = Math.sqrt(Math.max(0, r * r - i * i));
      if (d > r - g1 - .3) { Z.set(x, y, [22, 36, 44], 250); continue; }
      const up = sf * sem + ce * i, lo = -sf2 * sem + ce * i * .3;
      if (v > up || sf <= -.98) { const bor = v < up + g1 + .6 && sf > -.98; if (bor) { Z.set(x, y, [22, 36, 44], 255); continue; } const pl = v < up + e * 1.5 && v > up + e * 1.15 && sf > -.6 ? .1 : 0; let vv = .3 + .62 * lu - pl + (dth - .5) * .12; Z.set(x, y, lu > .93 && nX < -.1 ? REC_COL_SK.brillo : G[rc13ClSK(Math.round(vv * 5), 1, 5)], 250); if (sf <= -.98 && Math.abs(v + r * .28 - .1 * i * i / r) < g1) Z.set(x, y, [22, 36, 44], 255); continue; }
      if (v < lo) { const bor = v > lo - g1 - .2; Z.set(x, y, bor ? [22, 36, 44] : G[rc13ClSK(Math.round((.28 + .5 * lu + (dth - .5) * .12) * 5), 1, 4)], 252); continue; }
      const som = v > up - e * 1.3 ? .26 : 0, a = i - cx, b = v - cy, q = Math.hypot(a, b);
      if (q < ir) { if (q < pu) { let col = [13, 11, 24]; if (f.refl) { const z = f.refl(a / pu, b / pu); if (z) col = z; } Z.set(x, y, col); continue; }
        const an = Math.atan2(b, a), fib = .5 + .5 * Math.sin(an * 17 + 3 * Math.sin(an * 5)), kk = (q - pu) / (ir - pu); let col = q > ir - g1 * 1.1 ? [50, 36, 92] : q > ir - g1 * 2.4 ? [116, 90, 184] : rc13MzSK([34, 62, 82], rc13MzSK([84, 142, 150], [168, 214, 204], rc13ClSK(-b / ir * .9 + .1)), rc13ClSK(.25 + .5 * kk + .34 * (fib - .5) + (dth - .5) * .3)); if (q < pu + g1) col = [26, 36, 58]; if (som) col = rc13MzSK(col, [16, 20, 40], .4); Z.set(x, y, col); continue; }
      const sh = rc13ClSK(.36 + .72 * lu - som + (dth - .5) * .13), t = sh > .82 ? [250, 252, 242] : sh > .62 ? [232, 240, 228] : sh > .44 ? [202, 218, 208] : sh > .3 ? [166, 188, 186] : [134, 158, 164]; Z.set(x, y, t); }
    /* los brillos: una ventana y su eco */
    if (sf > -.5) { const hx = Math.round(bx + cx * .75 - r * .38), hy = Math.round(by - cy * .75 - r * .36), s = Math.max(2, Math.round(r * .16)), up = v => v; for (let j = 0; j < s; j++) for (let i = 0; i < s; i++) { const di = hx + i - bx, v = by - hy - j; if (v < sf * Math.sqrt(Math.max(0, r * r - di * di)) + ce * di - g1) Z.set(hx + i, hy + j, [255, 255, 255]); } const s2 = Math.max(1, Math.round(r * .08)); for (let j = 0; j < s2; j++) for (let i = 0; i < s2; i++) Z.set(bx + cx * .9 + ir * .42 + i, by - cy * .9 + ir * .4 + j, [214, 236, 240]); } },
  /* la boca. abre 0…1 · c: curva (+ sonríe) · w: ancho · seria */
  boca(Z, f) { const { e, G } = Z, bx = Z.AX + f.x * e, by = Z.AY - f.y * e; if (e < 2) { const X = Math.round(bx), Y = Math.round(by); if (f.abre) { for (let j = -1; j <= 2; j++) for (let i = -3; i <= 2; i++) if ((i + .5) * (i + .5) / 9 + (j - .5) * (j - .5) / 4 <= 1) Z.set(X + i, Y + j, j === 2 ? [70, 40, 60] : [24, 34, 40], 245); return; }
      const c = f.c ?? 1; for (let i = -4; i <= 3; i++) Z.set(X + i, Y - (c > 0 && (i === -4 || i === 3) ? 1 : 0) + (c < 0 && (i === -4 || i === 3) ? 1 : 0), [28, 46, 50], 235); if (c > 0) Z.set(X + 4, Y - 2, [28, 46, 50], 220); for (let i = -3; i <= 2; i++) Z.set(X + i, Y + 1, G[4], 110); return; }
    const w = (f.w || 9) * e / 2, a = (f.abre || 0) * e * 2.6, c = (f.c ?? .4) * e, la = f.a || 0, g = Math.max(3, Math.round(e * .9)); for (let i = -Math.round(w); i <= w; i++) { const s = i / w, yb = by - c * (s * s) + c * .5 - i * la, m = Math.sqrt(1 - s * s); if (a < .6) { for (let j = 0; j < (Math.abs(s) > .82 ? g - 1 : g); j++) Z.set(bx + i, yb + j, [22, 38, 44], 250); for (let j = 0; j < 2; j++) Z.set(bx + i, yb + g + j, G[5], j ? 70 : 150); }
      else { const y0 = yb - a * .5 * m, y1 = yb + a * m; for (let y = Math.floor(y0) - 1; y <= y1 + 1; y++) Z.set(bx + i, y, y < y0 || y > y1 ? [22, 38, 44] : y > y1 - a * .5 ? [104, 58, 92] : [24, 22, 40], 255); Z.set(bx + i, y1 + 2, G[4], 130); } }
    /* las comisuras: dos hoyuelos */ for (const s of [-1, 1]) { const x = bx + s * (w + 1), y = by - c * .5 - s * w * la; for (let j = -1; j <= 1; j++) Z.set(x + (j === 0 ? s : 0), y + j - (f.c > 0 ? 1 : 0), [40, 62, 66], 230); } },
  /* el lazo de raso */
  lazo(Z, f) { if (Z.e < 2) { Z.pat(['wW..m..Ww', 'WWW.M.WWW', 'WwWMMMWwW', 'WWW.M.WWW', 'wW..m..Ww'], { W: [54, 34, 84], w: [34, 22, 56], M: [96, 68, 150], m: [70, 46, 110] }, f.x, f.y, f.a || 0, 1); return; }
    const k = f.k || 1; Z.caja(f.x, f.y, f.a || 0, -7.4 * k, 7.4 * k, -4 * k, 4 * k, (u, v) => { u /= k; v /= k; const au = Math.abs(u); if (au < 1.35 && Math.abs(v) < 1.55) return au > 1.05 || Math.abs(v) > 1.25 ? [24, 16, 42] : u < -.2 && v > .1 ? [164, 134, 222] : [104, 76, 160]; if (au < 1) return null; const h = .9 + (au - 1) * .46 - (au > 6 ? (au - 6) * (au - 6) * 1.2 : 0); if (Math.abs(v) > h || au > 7) return null; if (Math.abs(v) > h - .4 || au > 6.65) return [24, 16, 42]; const pl = Math.sin(v * 2.2 * (1 - au * .06) + (u > 0 ? .6 : 2)); return v > h * .35 && au > 2 ? [98, 70, 154] : pl > .55 ? [78, 52, 122] : au < 2.4 ? [40, 26, 64] : [58, 38, 92]; }); },
  /* los pelillos de la baba, de punta (despeinada) */
  mechon(Z, f) { const n = 6; for (let i = 0; i < n; i++) { const s = i / n; Z.linea(f.x + f.dx * s + Math.sin(s * 3) * f.c, f.y + f.dy * s, f.x + f.dx * (s + 1 / n) + Math.sin((s + 1 / n) * 3) * f.c, f.y + f.dy * (s + 1 / n), i < 4 ? REC_GEL_SK[2] : REC_GEL_SK[4], Math.max(1, Math.round(Z.e * (1 - s) * .7)), 240); } },
  /* la marca que deja un sombrero de toda la vida */
  marca(Z, f) { const e = Z.e, n = Math.round(f.w * e); for (let i = -n; i <= n; i++) { const s = i / n, x = Z.AX + f.x * e + i, y = Z.AY - (f.y - (1 - s * s) * f.h - i / e * (f.a || 0)) * e; if (!Z.dentro(x, y, .02)) continue; const a = (1 - Math.abs(s) ** 4) * 150; for (let j = 0; j < Math.max(1, Math.round(e * .5)); j++) Z.set(x, y + j, REC_GEL_SK[1], a); Z.set(x, y + Math.max(1, Math.round(e * .5)), REC_GEL_SK[5], a * .8); } },
  /* gotas que resbalan (mojada) */
  gota(Z, f) { const e = Z.e, r = Math.max(1, Math.round(e * .7)); if (e < 2) { Z.set(Z.AX + f.x, Z.AY - f.y, [236, 250, 246], 240); Z.set(Z.AX + f.x, Z.AY - f.y + 1, [150, 206, 204], 230); return; } for (let j = -r; j <= r * 1.6; j++) for (let i = -r; i <= r; i++) { const m = j < 0 ? 1 + j / r * .8 : 1; if (Math.hypot(i, Math.max(0, j)) <= r * Math.max(.3, m)) Z.set(Z.AX + f.x * e + i, Z.AY - f.y * e + j, i < 0 && j < r ? [240, 252, 250] : [150, 206, 210], 235); } },
  /* una antena vista de frente, por delante del cuerpo */
  tallo(Z, f) { const e = Z.e, L = Math.hypot(f.x2 - f.x, f.y2 - f.y), n = Math.ceil(L * e * 1.5), cx = (f.x + f.x2) / 2 + (f.y2 - f.y) * f.codo, cy = (f.y + f.y2) / 2 - (f.x2 - f.x) * f.codo; for (const [r, k, d] of [[2.4, 0, 0], [1.6, 3, 0], [.6, 5, -.7]]) for (let i = 0; i <= n; i++) { const s = i / n, q = 1 - s, x = q * q * f.x + 2 * q * s * cx + s * s * f.x2 + d, y = q * q * f.y + 2 * q * s * cy + s * s * f.y2, R = Math.max(.5, r * e); for (let j = -Math.floor(R); j <= R; j++) for (let m = -Math.floor(R); m <= R; m++) if (j * j + m * m <= R * R) Z.set(Z.AX + x * e + m, Z.AY - y * e + j, k ? Z.G[k] : REC_COL_SK.borde, 250); } },
  hilo(Z, f) { Z.linea(f.x, f.y, f.x2, f.y2, f.col || [20, 14, 34], Math.max(1, Math.round(Z.e * .5)), f.al || 235); if (f.brillo) Z.linea(f.x - .3, rc13LeSK(f.y, f.y2, f.brillo), f.x2 - .3, rc13LeSK(f.y, f.y2, Math.min(1, f.brillo + .18)), [186, 166, 255], 1); },
  pat(Z, f) { Z.pat(f.p, f.pal, f.x, f.y, f.a || 0, f.k || 1); },
  /* el lápiz: la punta en (x, y), el otro extremo hacia (dx, dy) */
  lapiz(Z, f) { const L = Math.hypot(f.dx, f.dy), ux = f.dx / L, uy = f.dy / L, e = Z.e, g = e < 2 ? 2 : Math.round(e * 1.5); for (let q = 0; q <= 15; q += .4 / e) { const col = q < 1.2 ? [30, 28, 36] : q < 3.2 ? [214, 180, 130] : q > 13.2 ? [226, 120, 140] : q > 11.6 ? [170, 170, 180] : [236, 190, 60], w = q < 1.2 ? 1 : g; for (let j = 0; j < w; j++) Z.set(Z.AX + (f.x + ux * q) * e - uy * (j - w / 2), Z.AY - (f.y + uy * q) * e - ux * (j - w / 2), j > w / 2 ? col.map(v => v * .8) : col); } },
  /* la romana: la anilla en la mano, la esfera con su aguja, dos cadenas y el platillo */
  romana(Z, f) { const M = [150, 118, 74], N = [84, 62, 48], O = [226, 192, 124], x = f.x, y = f.y; Z.linea(x, y, x, y - 3, N, 1); Z.caja(x, y - 8, 0, -5.6, 5.6, -5.6, 5.6, (u, v) => { const d = Math.hypot(u, v); return d > 5.4 ? null : d > 4.2 ? (u + v * -1 < -2 ? O : d > 5 ? N : M) : d > 3.3 && Math.abs(Math.sin(Math.atan2(v, u) * 6)) > .8 ? [120, 104, 96] : [240, 232, 206]; });
    const a = -2.2 + 4.4 * (f.aguja ?? .5); Z.linea(x, y - 8, x + Math.sin(a) * 3.6, y - 8 + Math.cos(a) * 3.6, [168, 44, 48], 1); Z.set(Z.AX + x * Z.e, Z.AY - (y - 8) * Z.e, N); const py = f.py, w = f.pw; Z.linea(x, y - 13.5, x, y - 16, N, 1); for (const s of [-1, 1]) { const n = 10; for (let i = 0; i <= n * 2; i++) { const q = i / (n * 2); if (i % 2) Z.set(Z.AX + (x + (f.px + s * (w - 1) - x) * q) * Z.e, Z.AY - (y - 16 + (py + 1 - y + 16) * q) * Z.e, i % 4 === 1 ? O : N); } } },
  platillo(Z, f) { const w = f.pw, M = [150, 118, 74], N = [84, 62, 48], O = [236, 204, 138]; Z.caja(f.px, f.py, 0, -w - 1, w + 1, -4, 1.5, (u, v) => { const s = Math.abs(u) / w; if (v > 0) return s <= 1.03 ? (v > .5 ? O : M) : null; const h = -3 * Math.sqrt(Math.max(0, 1 - s * s)); return v < h ? null : v < h + .8 ? N : u < -w * .3 ? O : M; }); },
  /* unas pizcas: lo que se desprende del pelo al peinarlo */
  pizca(Z, f) { Z.set(Z.AX + f.x * Z.e, Z.AY - f.y * Z.e, f.col, f.al || 220); if (Z.e >= 2) Z.set(Z.AX + f.x * Z.e + 1, Z.AY - f.y * Z.e, f.col, f.al || 220); },
  /* cualquier cosa hecha a mano (primeros planos) */
  fn(Z, f, S) { f.f(Z, S); } };
/* la taza (con su té o sin él), el plato, el frasquito con el papel, los sellos, el tarro boca abajo y la etiqueta */
const RC13_PAT_SK = {
  taza: { p: ['WWWWWWWw..', 'WwwwwwwwWw', 'WWWWWWww.w', 'WVVVVVvwWw', '.WWWWww...', '..WWww....'], pal: { W: [246, 246, 250], w: [186, 194, 214], V: [122, 92, 186], v: [84, 62, 132] } },
  tazaLlena: { p: ['WtttttTw..', 'WwwwwwwwWw', 'WWWWWWww.w', 'WVVVVVvwWw', '.WWWWww...', '..WWww....'], pal: { W: [246, 246, 250], w: [186, 194, 214], V: [122, 92, 186], v: [84, 62, 132], t: [196, 128, 72], T: [150, 88, 52] } },
  plato: { p: ['WWWWWWWWWWWWWw', '.WVVVVVVVVVvw.', '...wwwwwwww...'], pal: { W: [246, 246, 250], w: [168, 176, 200], V: [122, 92, 186], v: [84, 62, 132] } },
  sellos: { p: ['.wrrrw.....', '.wrrrwbbbw.', 'waaawwbbbw.', 'waaawyyyww.', 'wwwwwyyywgg', '.wbbbwwwwgg', '.wbbbwrrrww', '.wwwwwrrrw.'], pal: { w: [246, 241, 222], r: [184, 74, 74], b: [63, 122, 140], y: [200, 154, 60], a: [138, 90, 166], g: [106, 138, 82] } },
  tarro: { p: ['...GGGGGG...', '..G......g..', '.G........g.', 'G.W........g', 'G.W........g', 'G.W........g', 'G.W........g', 'G.W........g', 'G.W........g', 'G...........', '.G........g.', '..GGGGGGGG..', '..Ggggggg...', '.GGGGGGGGGG.'], pal: { G: [226, 244, 236], g: [150, 190, 186], '.': null, W: [250, 255, 250] } },
  etiqueta: { p: ['...K......', '..PPPPPPP.', '.PP.llll.P'.replace('.P', 'PP'), 'PPPPPPPPPP', 'PPllllllPP', 'PPPPPPPPPP', 'PPlllPPPPP', 'PPPPPPPPPp', 'pppppppppp'], pal: { P: [240, 232, 206], p: [190, 176, 140], l: [96, 92, 104], '.': null, K: [120, 96, 70] } } };

/* =====================================================================
   4 · LA POSE: de (gesto, fase, tic del bucle) a gotas, frascos, objetos y anclas. En px suyos (2,6 cm): x hacia donde mira, y hacia arriba, desde el centro de su base
   ===================================================================== */
/* dónde flotan los frascos y en qué orden se vacían */
const RC13_ORDEN_SK = [4, 0, 7, 2, 9, 5, 1, 6, 10, 3, 8, 11];
const rc13NivelSK = (v, i, n) => rc13ClSK(1 - (v * n - i));
/* gesto → de serie: { m: 'pie' | 'agujero' | 'brazo' | 'puerta' | 'tarro', u: fase si no se da, sin, dedal, mano (la chistera en la mano), moja, agua, desp } */
const RC13_GESTO_SK = {
  reposo: { u: 0 }, desliza: { u: 0 }, hablar: { u: 0 }, despeinada: { u: 0, desp: 1 }, chisteraMano: { hat: 'mano' }, sin: { u: 0, hat: '' }, llenaPuerta: { m: 'puerta' }, puerta: { m: 'puerta' }, umbral: { m: 'puerta' },
  cuentaSellos: {}, enTarro: { m: 'tarro', u: 0 }, tapaSal: {}, escudo: {}, quitaChistera: { hat: 'coge' }, pesa: {}, apunta: {}, miraMascara: {}, pone: { hat: 'pone' }, seVa: {}, tarjeta: {}, examina: {},
  encajada: { m: 'agujero', u: 0 }, habla: { m: 'agujero', u: 0 }, cierraAntenas: { m: 'agujero' }, miraSombrero: { m: 'agujero' }, noDice: { m: 'agujero' }, cuentaSixten: { m: 'agujero' }, insoportable: { m: 'agujero' }, quita: { m: 'agujero', hat: 'peina' }, tapona: { m: 'agujero', hat: 'tapon' },
  fuera: { u: 0, hat: '', agua: 1 }, miraOtro: { hat: '', agua: 1 }, agarrada: { m: 'brazo', u: 0, hat: '', agua: 1 },
  mojada: { u: 0, moja: 1 }, amable: {}, calla: {}, te: { u: 0, taza: 1 }, tiembla: { taza: 1 }, noPuede: { taza: 1 }, sacaCopia: {}, inclina: { taza: .5 }, pregunta: { taza: .5 }, mediotaza: { taza: 1 }, miraPliego: { taza: 1 }, bebe: { taza: 1 },
  espera: { u: 0 }, tacha: {}, escribe: {}, quitaDedal: {}, despide: {}, lapiz: {} };
const RC13_CAJA_SK = { pie: [330, 206, 140, 190], agujero: [230, 170, 90, 126], brazo: [270, 190, 140, 104], puerta: [120, 150, 60, 134], tarro: [120, 170, 60, 152] };

function rc13PoseSK(P) {
  const { an, u, q } = P, W6 = TAU * q / RC13_BUCLE_SK, s = (n, f = 0) => Math.sin(n * W6 + f), e = rc13SuSK(u), D = RC13_GESTO_SK[an] || RC13_GESTO_SK.reposo, m = D.m || 'pie', sm = rc13TrSK;
  const S = { blobs: [], frascos: [], frente: [], anc: {}, suelo: 0, q, caja: RC13_CAJA_SK[m], desp: P.desp, mojada: P.moja, brilla: P.brilla }, A = S.anc, B = (x, y, rx, ry, a) => { S.blobs.push([x, y, rx, ry ?? rx, a || 0]); };
  const agua = P.agua, H = P.hacia, tras = [];   /* tras: lo que va delante de todo, al final */
  /* lo que cambia cada gesto */
  const K = { lx: 0, ly: 0, la: 0, fl: P.moja ? .55 : P.vacia * .25, cae: 0, abre: 0, lid: .1, lid2: 0, ce: 0, c: .5, mira: null, alza: 0, curva: 0, fijo: 0, len: 1 };
  /* un seudópodo: cadena de gotas por una curva; devuelve la punta */
  const pod = (ox, oy, tx, ty, ex, r0 = 7.2, r1 = 3.4, sag = 0) => { if (ex <= .01) return [ox, oy]; const L = Math.hypot(tx - ox, ty - oy), n = Math.max(2, Math.ceil(L / 3)), cx = (ox + tx) / 2, cy = (oy + ty) / 2 - sag; let px = ox, py = oy;
    for (let i = 0; i <= n; i++) { const k = i / n * ex, a = 1 - k; px = a * a * ox + 2 * a * k * cx + k * k * tx; py = a * a * oy + 2 * a * k * cy + k * k * ty; const r = r0 + (r1 - r0) * (i / n); B(px, py, r); } B(px, py, r1 + 1.3); return [px, py]; };
  if (m === 'agujero') return rc13AgujeroSK(P, S, K, { s, e, sm, B, pod });
  if (m === 'brazo') return rc13BrazoSK(P, S, K, { s, e, sm, B, pod });
  if (m === 'puerta' || m === 'tarro') return rc13MoldeSK(P, S, K, { s, e, sm, B, pod, m });
  /* ---- la cabeza y el ánimo de cada gesto ---- */
  const des = an === 'desliza' || an === 'seVa' ? 1 : 0, br = s(1), br2 = s(1, -1.2);
  if (an === 'hablar') { K.ly = s(2) * 1.2; K.la = s(1, .6) * .04; }
  else if (an === 'desliza') { K.lx = 5; K.la = -.05; K.abre = .06; }
  else if (an === 'despeinada') { K.lx = 3 + s(2) * 2; K.ly = s(3) * .8; K.lid = 0; K.c = .1; K.mira = [s(1, .8) > .2 ? .9 : -.7, -.1]; }
  else if (an === 'cuentaSellos') { K.lx = 9 * e; K.ly = -6 * e; K.la = -.16 * e; K.mira = [.7, -.8 * e]; K.lid = .22 * e; }
  else if (an === 'tapaSal') { const f = sm(u, .3, .62); K.lx = 14 * e; K.ly = -4 * e - 12 * f; K.la = -.12 * e - .22 * f; K.mira = [.8, -.9 * e]; K.c = .5 - .9 * sm(u, .1, .5) * (1 - sm(u, .75, 1)); K.lid = .12; K.abre = -.1 * f; }
  else if (an === 'escudo') { K.alza = e; K.lx = 10 * e; K.ly = 9 * e; K.la = -.08 * e; K.lid = .3 * e; K.ce = -.28 * e; K.c = -.5 * e + .2; K.abre = -.08 * e; K.len = 1 + .1 * e; }
  else if (an === 'quitaChistera') { const f = sm(u, 0, .4) * (1 - sm(u, .55, 1)); K.lx = 12 * f; K.ly = -7 * f; K.la = -.2 * f; K.lid = .3 * f + .08; K.c = .8; }
  else if (an === 'pesa') { const g = P.gesto || 0; K.lx = 4 * e; K.ly = -2 * e; K.la = -.06 * e; K.mira = [.75, -.55 - .2 * g]; K.lid = .16 * e + .16 * g; K.c = .5 - .7 * g; K.cae = .25 * g; }
  else if (an === 'apunta' || an === 'lapiz') { K.lx = 7 * e; K.ly = -5 * e; K.la = -.14 * e; K.mira = [.7, -.7]; K.lid = .26 * e; }
  else if (an === 'miraMascara') { K.lx = 9 * e; K.ly = -3 * e; K.la = -.08 * e; K.lid = .3 * e; K.lid2 = .14 * e; K.c = .5 - .6 * e; K.abre = -.1 * e; K.fijo = 1; }
  else if (an === 'pone') { const f = sm(u, .1, .6) * (1 - sm(u, .75, 1)); K.ly = -4 * f; K.la = .06 * f; K.lid = .35 * f; }
  else if (an === 'seVa') { const b = Math.exp(-Math.pow((u - .06) / .05, 2)); K.lx = 8; K.ly = -9 * b; K.la = -.06; K.mira = [1, 0]; K.fijo = 1; K.c = .1; K.vuelve = sm(u, .3, .46) * (1 - sm(u, .56, .74)); K.fl += .5 * b; }
  else if (an === 'examina') { K.lx = 20 * e; K.ly = -10 * e; K.la = -.26 * e; K.lid = .12; }
  else if (an === 'fuera') { K.ly = 2 + s(3) * 2; K.lx = s(2, .8) * 2; K.lid = 0; K.c = -.2; K.abre = .1; }
  else if (an === 'miraOtro') { K.lx = -7 * e; K.la = .16 * e; K.mira = [-.95 * e, .1 + .35 * e]; K.lid = .34 * e; K.c = .1; K.gira = e; }
  else if (an === 'mojada') { K.ly = -4; K.lid = .3; K.cae = .5; K.c = 0; }
  else if (an === 'amable') { const f = sm(u, 0, .3) * (1 - sm(u, .55, .95)); K.lx = 9 * f; K.ly = -13 * f; K.la = -.3 * f; K.lid = .16 + .5 * f; K.cae = .12 * f; K.c = .75; }
  else if (an === 'calla') { K.fijo = 1; K.c = 0; K.lid = .16; const f = sm(u, .62, .72); K.lid = .14 + .22 * f; K.lid2 = .1 * f; K.abre = -.12 * f; K.lx = 7 * f; K.ly = -3 * f; K.la = -.1 * f; }
  else if (an === 'te') { K.lid = .14; K.mira = K.mira || null; }
  else if (an === 'tiembla') { K.mira = [.7, -.75]; K.lid = .1; K.c = -.15; K.cae = .1; }
  else if (an === 'noPuede') { K.ly = -6 * e; K.la = -.12 * e; K.mira = [.55, -.95]; K.lid = .16 + .26 * e; K.cae = .42 * e; K.c = -.35 * e; }
  else if (an === 'sacaCopia') { const f = sm(u, .1, .5); K.lx = 4 * f; K.ly = -4 * f; K.la = -.1 * f; K.mira = [.8, -.6 * f]; K.lid = .16; K.c = .2; }
  else if (an === 'inclina' || an === 'pregunta') { const f = an === 'pregunta' ? 1 : e; K.lx = 25 * f; K.ly = -22 * f; K.la = -.42 * f; K.lid = an === 'pregunta' ? .04 : .14; K.c = .1; K.fijo = an === 'pregunta' ? 1 : 0; K.abre = -.06 * f; }
  else if (an === 'mediotaza') { K.lid = .06; K.c = 0; K.fijo = 1; K.la = -.04; }
  else if (an === 'miraPliego') { K.lx = 3 * e; K.lid = .3 * e; K.c = .15; K.la = .05 * e; K.abre = -.08 * e; }
  else if (an === 'bebe') { const f = sm(u, 0, .4) * (1 - sm(u, .8, 1)); K.ly = -2 * f; K.la = .1 * f; K.lid = .16 + .84 * sm(u, .25, .42) * (1 - sm(u, .72, .84)); K.c = .2; }
  else if (an === 'espera') { K.lid = .2; K.c = .3; K.lx = s(1) * 1.5; }
  else if (an === 'tacha' || an === 'escribe') { K.lx = 11 * e; K.ly = -7 * e; K.la = -.2 * e; K.mira = [.8, -.5]; K.lid = .24 * e; K.c = .1; K.cae = (P.gesto || 0) * .4; }
  else if (an === 'quitaDedal' || an === 'despide') { const f = an === 'despide' ? 1 : sm(u, .4, .8); K.lx = 6 * f; K.ly = -11 * f - (an === 'despide' ? 4 * Math.sin(e * Math.PI) : 0); K.la = -.24 * f - (an === 'despide' ? .1 * Math.sin(e * Math.PI) : 0); K.lid = .18 + .3 * f; K.cae = .2 * f; K.c = .5; }
  
  if (H && !K.mira && an !== 'seVa') K.mira = 'hacia';
  const { lx, ly, la, fl, alza } = K;
  /* ---- el cuerpo ---- */
  const w = f => s(des ? 3 : 1, -f) * (des ? 1 : .25), hum = agua ? 1.8 : 1;
  B(-12, 9 - 1.5 * fl, 84 + 7 * fl, 15 - 3 * fl);
  const G = {}; G.r = [-40 + 1.5 * w(1.4), 31 - 7 * fl + 6 * alza + .7 * br2 + 1.6 * w(1.6), 56 + 3 * fl, 33 - 7 * fl + 6 * alza + br2 + 1.4 * w(1.6)]; B(...G.r);
  G.c = [14 + lx * .25 + 1.5 * w(.4), 47 - 5 * fl + 5 * alza + br * hum + ly * .15 + 1.4 * w(.6), 47 + 2 * fl + 3 * alza, 45 - 5 * fl + 6 * alza + 1.2 * br * hum + 1.2 * w(.6)]; B(...G.c);
  B(26 + lx * .6, 66 - 5 * fl + 6 * alza + br + ly * .5, 27, 27);
  const hx = 38 + lx + 1.2 * w(0), hy = 81 - 6 * fl + 6 * alza + 1.5 * br + ly + w(-.3);
  for (let i = 0; i <= 6; i++) { const k = i / 6; B(-80 - k * 42 + alza * k * k * 34, 13 - k * 8 * (1 - alza) + alza * k * k * 40 + (agua ? k * k * 12 : 0) + s(des ? 3 : 1, -2.6 - i * .9) * (des ? 2.4 : agua ? 3 : .8) * k, 17 - k * 11, 15 - k * 10); }
  for (let i = 0; i < 13; i++) { const f = s(des ? 3 : 1, -i * 1.1); B(-98 + i * 14 + f * (des ? 3 : 1), 2.5, 9, 4.5 + Math.max(0, f) * (des ? 2 : .6)); }
  if (P.moja) { B(-10, 1.5, 104, 5); B(60, 1, 34, 4); }
  /* ---- los frascos ---- */
  REC_DESPENSA_SK.forEach(([k, fx, fy, esc, ph], i) => { if (k === 'h' && (an === 'inclina' || an === 'pregunta')) return; const g = k === 'h' ? [hx, hy, 27, 24] : G[k], n = rc13NivelSK(P.vacia, RC13_ORDEN_SK.indexOf(i), 12); S.frascos.push({ x: g[0] + fx * g[2] * .66 + s(1, ph) * 1.8, y: g[1] + fy * g[3] * .62 + s(1, ph * 1.7) * 1.5 + (1 - n) * 3, ang: s(1, ph * 2.3) * .09 + Math.sin(ph * 5) * .12, esc, nivel: n, copia: i === 4 && P.copia ? 1 : 0 }); });
  S.frascos.push({ x: -84, y: 13 + (alza * 6), ang: 1.2 + s(1) * .06, esc: 1, nivel: rc13NivelSK(P.vacia, 11, 12) });
  /* ---- lo que lleva en la mano ---- */
  const pecho = [46 + lx * .3, 52 - 5 * fl + br], F = S.frente; A.costado = [G.c[0] + 49, G.c[1] - 6]; let hat = P.hat === 'puesta' ? 'puesta' : null;
  const enMano = (cx, cy, a, kk = 1) => { F.push({ q: 'chistera', x: cx, y: cy, a, pelo: P.desp, k: kk }); A.chistera = [cx, cy + 11]; };
  const sob = rc13AlaSK(hx, hy, la);
  if (P.hat === 'mano' && !['pone', 'quitaChistera'].includes(an)) { const k = an === 'chisteraMano' ? e : 1, ocupa = ['pesa', 'apunta', 'miraMascara', 'escribe', 'tacha', 'cuentaSellos', 'tapaSal', 'tarjeta'].includes(an), cx = (ocupa ? 46 : 76) + lx * .4, cy = (ocupa ? 11 : 34) + s(1, .5) * .8, x = sob[0] + (cx - sob[0]) * k + Math.sin(k * Math.PI) * 12, y = sob[1] + (cy - sob[1]) * k; A.mano = ocupa ? pod(pecho[0] + 4, pecho[1] - 16, x + 13, y + 5, 1, 6, 3, -8) : pod(pecho[0] - 4, pecho[1] - 2, x - 9, y + 1, 1, 7, 3.4, 4); if (ocupa) F.push({ q: 'chistera', x, y, a: .12, pelo: P.desp }); else tras.push(() => enMano(x, y, -.16 * k + .1 * (1 - k))); }
  if (an === 'quitaChistera') { const T = H || [84, 42], ex = sm(u, 0, .34), v = sm(u, .44, .9), C = [74, 36], x = T[0] + (C[0] - T[0]) * v, y = T[1] + (C[1] - T[1]) * v + Math.sin(v * Math.PI) * 15; A.mano = pod(pecho[0], pecho[1] + 2, x - 8, y + 3, ex, 7, 3.3, -9); S.coge = u >= .4; if (S.coge) tras.push(() => enMano(x, y, -.2 * v + .24 * Math.sin(v * Math.PI))); }
  if (an === 'pone') { const v = sm(u, .08, .82), C = [76, 34], x = C[0] + (sob[0] - C[0]) * v + Math.sin(v * Math.PI) * 16, y = C[1] + (sob[1] + 14 * sm(u, .4, .7) * (1 - sm(u, .72, .86)) - C[1]) * v, a = -.16 + (la + .1 + .16) * v, suel = 1 - sm(u, .88, 1); A.mano = pod(pecho[0] - 4, pecho[1] + 6, x + Math.cos(a) * 12, y + 1, Math.max(.02, suel), 6.8, 3.3, -8 - 8 * v); tras.push(() => enMano(x, y, a)); }
  if (an === 'cuentaSellos') { const T = H || [88, 6], v = sm(u, .15, .7); A.mano = pod(pecho[0], pecho[1] - 6, T[0] - 6, T[1] + 6 + 10 * (1 - v), Math.max(.3, e), 7, 3.4, -5); tras.push(() => F.push({ q: 'pat', ...RC13_PAT_SK.sellos, x: T[0], y: T[1] + 4 + 12 * (1 - v), a: .06 })); A.sellos = [T[0], T[1]]; }
  if (an === 'tapaSal') { const T = H || [92, 0], f = sm(u, .34, .62), v = sm(u, 0, .3), y = T[1] + 34 * (1 - f) + 7, x = T[0] - 14 * (1 - v); A.mano = pod(pecho[0], pecho[1] + 4, x, y + 9, .4 + .6 * v, 7, 3.6, -10); S.tapado = u > .62; tras.push(() => F.push({ q: 'pat', ...RC13_PAT_SK.tarro, x, y, a: -.22 * (1 - f) })); A.tarro = [x, y - 7]; }
  if (an === 'pesa') { const T = [90, 86], v = e, x = pecho[0] + (T[0] - pecho[0]) * v, y = pecho[1] + (T[1] - pecho[1]) * v, px = s(1, .9) * .9, py = y - 56; A.mano = pod(pecho[0], pecho[1] + 4, x, y, 1, 7.2, 3.6, -6); if (v > .4) tras.push(() => F.push({ q: 'romana', x, y: y - 1, px: x + px, py, pw: 11, aguja: P.aguja }, { q: 'platillo', px: x + px, py, pw: 11 })); A.platillo = [x + px, py]; A.aguja = [x, y - 9]; }
  if (an === 'apunta') { const E = [82, 44], ex = e; A.etiqueta = E; pod(pecho[0], pecho[1] - 10, E[0] - 5, E[1] - 3, ex, 6.8, 3.2, 3); const tx = E[0] - 2 + ((q * 7) % 11) * .5 * e, ty = E[1] + 1 + s(12) * .7; A.mano = pod(pecho[0], pecho[1] + 10, tx + 7, ty + 9, ex, 6.4, 3, -8); if (e > .3) tras.push(() => F.push({ q: 'pat', ...RC13_PAT_SK.etiqueta, x: E[0], y: E[1], a: .08 }, { q: 'lapiz', x: tx, y: ty, dx: 7, dy: 9 })); }
  if (an === 'tacha' || an === 'escribe' || an === 'lapiz') { const T = H || [92, 40], esc = rc13ClSK((u - .18) / .7), on = sm(u, .02, .18) * (1 - sm(u, .92, 1)), x = T[0] + (an === 'tacha' ? -8 + 16 * esc : -8 + ((esc * 24) % 8) * 2 % 16), y = T[1] + (an === 'tacha' ? Math.sin(esc * 9) * .6 : Math.sin(esc * 60) * 1.4); A.mano = pod(pecho[0], pecho[1] + 4, x - 7, y + 7, Math.max(.25, on), 7, 3.2, -7); A.lapiz = [x, y]; S.escribe = esc; tras.push(() => F.push({ q: 'lapiz', x: A.mano[0] + 7, y: A.mano[1] - 7, dx: -7, dy: 8 })); }
  if (an === 'sacaCopia') { const T = H || [84, 47], v = sm(u, .25, .8), O = [30, 44], x = O[0] + (T[0] - O[0]) * v, y = O[1] + (T[1] - O[1]) * v; A.mano = pod(pecho[0] - 10, pecho[1] - 6, x - 5, y - 4, 1, 7.4, 3.8, 2); A.frasco = [x, y]; if (x > 62) tras.push(() => F.push({ q: 'pat', p: REC5_COPIA_SK.pat, pal: REC5_COPIA_SK.pal, x: x + 1, y: y + 3, a: -.1, k: 1.25 })); else S.frascos.push({ x, y, ang: 0, esc: 1.5, copia: 1 }); }
  if (an === 'quitaDedal' || an === 'despide') { const f = an === 'despide' ? 1 : sm(u, .12, .8), t0 = rc13CopaSK(hx, hy, la), C = [76, 46], x = t0[0] + (C[0] - t0[0]) * f + Math.sin(f * Math.PI) * 12, y = t0[1] + (C[1] - t0[1]) * f + Math.sin(f * Math.PI) * 3; A.mano = pod(pecho[0] - 2, pecho[1] + 6, x - 1, y - 1, an === 'despide' ? 1 : Math.max(.05, sm(u, 0, .12)), 6.8, 3, -6 * (1 - f)); A.dedal = [x, y]; if (P.dedal) tras.push(() => F.push({ q: 'dedal', x, y: y + 2, a: .1 })); P.dedal = 0; }
  if (P.taza) { const baj = an === 'inclina' ? e : an === 'pregunta' ? 1 : 0, tie = an === 'tiembla' ? (q % 2 ? 1 : -1) * (q % 5 === 0 ? 1.3 : .8) * (1 - .4 * sm(u, .8, 1)) : 0, bo = rc13RotSK(hx, hy, la, 17, -6), med = an === 'mediotaza' || an === 'miraPliego' ? .52 : an === 'bebe' ? sm(u, 0, .3) * (1 - sm(u, .78, 1)) * .48 + .52 * (1 - sm(u, .78, 1)) : 0;
    const Pl = [80 + lx * .15, 49 - 6 * baj + br * .5], C0 = [Pl[0] + 1, Pl[1] + 6], C1 = [bo[0] + 12, bo[1] - 1], c = rc13PtSK(C0, C1, med), inc = an === 'bebe' ? .5 * sm(u, .22, .4) * (1 - sm(u, .7, .82)) : 0;
    pod(pecho[0], pecho[1] - 10, Pl[0] - 6, Pl[1] - 3, 1, 7, 3.4, 3); A.mano = med > .02 ? pod(pecho[0] + 2, pecho[1] + 10, c[0] + 5, c[1] - 1, 1, 6.2, 2.7, 7) : [Pl[0] - 4, Pl[1]]; A.plato = Pl; A.taza = [c[0], c[1] + 3];
    tras.push(() => { F.push({ q: 'pat', ...RC13_PAT_SK.plato, x: Pl[0], y: Pl[1] + (tie ? tie * .5 : 0) }, { q: 'pat', ...(P.taza === 2 ? RC13_PAT_SK.taza : RC13_PAT_SK.tazaLlena), x: c[0] + tie, y: c[1], a: inc }); if (tie && q % 6 < 2) F.push({ q: 'pizca', x: c[0] - 5, y: c[1] + 6, col: [196, 128, 72] }); }); }
  /* ---- la cabeza ---- */
  if (H && K.mira === 'hacia') K.mira = [rc13ClSK((H[0] - hx - 14) / 55, -1, 1), rc13ClSK((H[1] - hy - 30) / 50, -1, 1)];
  if (an === 'calla') { const T = P.puntos || [[64, 10], [96, 40], [100, 88]], i = u < .3 ? 0 : u < .62 ? 1 : 2, k = i === 0 ? sm(u, 0, .1) : i === 1 ? sm(u, .3, .38) : sm(u, .62, .7), f = p => [rc13ClSK((p[0] - hx - 14) / 55, -1, 1), rc13ClSK((p[1] - hy - 30) / 50, -1, 1)], a = i ? f(T[i - 1]) : [.4, 0], b = f(T[i]); K.mira = rc13PtSK(a, b, k); }
  rc13CabezaSK(S, P, K, { hx, hy, la, B, s, hat });
  /* ---- el agua que le escurre ---- */
  if (P.moja) for (let i = 0; i < 9; i++) { const f = (recHashSK(i, 71) + (1 + (i % 2)) * q / RC13_BUCLE_SK) % 1, x = -70 + recHashSK(i, 72) * 130, y0 = x < -20 ? 46 : 74, y = y0 - f * f * (y0 - 4); F.push({ q: 'gota', x, y }); }
  for (const f of tras) f();
  S.hx = hx; S.hy = hy; return S; }

const rc13RotSK = (hx, hy, la, dx, dy) => { const c = Math.cos(la), s = Math.sin(la); return [hx + dx * c - dy * s, hy + dx * s + dy * c]; };
function rc13AlaSK(hx, hy, la) { return rc13RotSK(hx, hy, la, -5, 21.5); }
const rc13CopaSK = (hx, hy, la) => rc13RotSK(hx, hy, la, -3, 21.5);
/* una antena: de la raíz b a la punta p, con su curva (codo: cuánto se dobla) */
function rc13AntenaSK(B, b, p, codo, r0 = 2.9, r1 = 2.2) { const L = Math.hypot(p[0] - b[0], p[1] - b[1]), n = Math.max(3, Math.ceil(L / 2.2)), cx = (b[0] + p[0]) / 2 - (p[1] - b[1]) * codo, cy = (b[1] + p[1]) / 2 + (p[0] - b[0]) * codo; for (let k = 0; k <= n; k++) { const s = k / n, q = 1 - s; B(q * q * b[0] + 2 * q * s * cx + s * s * p[0], q * q * b[1] + 2 * q * s * cy + s * s * p[1], r0 + (r1 - r0) * s); } }
/* LA CABEZA, igual en todos los gestos (y en los primeros planos). Q: { hx, hy, la, hat: 'puesta' | null, rx, ry, bases, largos, ojo (radio), encaja } */
function rc13CabezaSK(S, P, K, Q) {
  const { hx, hy, la, B, s } = Q, F = S.frente, A = S.anc, des = P.desp || 0, sin = Q.hat !== 'puesta', rx = Q.rx || 27, ry = (Q.ry || 24) - (sin ? 1.6 : 0), R = (x, y) => rc13RotSK(hx, hy, la, x, y), agua = P.agua ? 1 : 0, q = S.q;
  if (!Q.sincabeza) { B(hx, hy, rx, ry, la); if (sin) { const c = R(-5, ry * .5); B(c[0], c[1], rx * .74, ry * .56, la); } }
  /* las antenas-ojo: despeinadas, una se va para arriba y la otra para donde quiere */
  const mira = Array.isArray(K.mira) ? K.mira : [.55, -.05], ojos = [], N = Q.antenas || [[10, 18, 23, .3], [18, 13, 19, .52]];
  N.forEach(([bx, by, len, a0], i) => { const b = R(bx, by), sa = i ? 1 : -1, vu = i ? 0 : (K.vuelve || 0);
    let a = a0 - la * .5 + s(1, i * 2.1) * (agua ? .2 : .1) + sa * (K.abre || 0) + des * (i ? .5 : -.42) + K.cae * (i ? .75 : .95) - (K.gira || 0) * (i ? 1.15 : .8) - vu * 1.25 + (P.habla ? s(3, i * 2) * .05 : 0), l = len * (K.len || 1) * (1 + des * (i ? -.12 : .16)) * (agua ? 1.06 : 1) * (Q.kl || 1);
    const p = [b[0] + Math.sin(a) * l, b[1] + Math.cos(a) * l - K.cae * (i ? 2 : 3)], codo = (i ? -.04 : .14) + des * (i ? -.55 : .5) + K.cae * .34 - vu * .3 + (agua ? s(2, i) * .1 : 0); rc13AntenaSK(B, b, p, codo); B(p[0], p[1], Q.ojo || 5.4); ojos.push(p);
    const par = K.fijo ? 0 : (i ? q === 21 || q === 47 : q === 20 || q === 46) ? 1 : 0; F.push({ q: 'ojo', i, x: p[0], y: p[1], r: Q.ojo || 5.4, mx: rc13ClSK(mira[0] + (i ? .06 : -.04), -1, 1), my: mira[1], lid: par ? 1 : rc13ClSK(K.lid), lid2: par ? 0 : rc13ClSK(K.lid2 || 0), ce: (K.ce || 0) * (i ? -1 : 1) * 1, refl: K.refl, pup: K.pup });
    if (des > .3 && !Q.sinPelillos) for (const [k, dx, dy] of [[.3, 7, 3], [.62, -6, 4]]) F.push({ q: 'mechon', x: b[0] + (p[0] - b[0]) * k, y: b[1] + (p[1] - b[1]) * k, dx: sa * dx * des, dy: dy * des, c: sa * 1.2 }); });
  S.ojos = ojos; A.ojos = [(ojos[0][0] + ojos[1][0]) / 2, (ojos[0][1] + ojos[1][1]) / 2];
  if (des > .3 && !Q.sinMechon) for (const [x, y, dx, dy, c] of [[-20, 16, -9, 9, 1.6], [-25, 8, -11, 3, -1.4], [-13, 21, -3, 11, 1.6], [2, 23, 3, 9, -1.4], [-23, 12, -12, 7, 1.2]]) { if (Q.hat === 'puesta' && x > -19) continue; const b = R(x * rx / 27, y * ry / 24); F.push({ q: 'mechon', x: b[0], y: b[1], dx: dx * des, dy: dy * des, c }); }
  { const b = R(...(Q.boca || [17, -6])); F.push({ q: 'boca', x: b[0], y: b[1], abre: P.habla ? 1 : 0, c: K.c, a: la, w: Q.wboca }); A.boca = b; if (!Q.sinLazo) { const l = R(...(Q.lazo || [9, -24])); F.push({ q: 'lazo', x: l[0], y: l[1], a: la * .6, k: 1 }); } }
  const h = R(...(Q.ala || [-5, 21.5])); A.sombrero = h; A.copa = R(-3, ry - 1);
  if (!sin) { F.push({ q: 'chistera', x: h[0], y: h[1], a: la + .1 - (P.agua ? .02 * s(1) : 0), pelo: des, k: Q.kh || 1 }); A.chistera = [h[0], h[1] + 11]; }
  else { const m = R(-5, ry - 4.6); F.push({ q: 'marca', x: m[0], y: m[1], w: rx * .56, h: 3.2, a: Math.tan(la) * -1 }); if (P.dedal) { const c = R(-4, ry + .6); F.push({ q: 'dedal', x: c[0], y: c[1], a: la + .12 + s(1) * .03, posa: .4 }); A.dedal = c; } }
  A.cabeza = [hx, hy + ry]; }

/* EN EL AGUJERO (0, 0 = el centro del agujero, en la línea del suelo). P.arco: lo que baja la boca del agujero por delante, en px (según la cámara). P.vacia: los frascos, uno a uno */
const RC13_AGUJERO_SK = 17.5;
function rc13AgujeroSK(P, S, K, T) { const { s, e, sm, B, pod } = T, { an, u, q } = P, R0 = RC13_AGUJERO_SK, arco = P.arco, F = S.frente, A = S.anc, br = s(2); S.base = x => Math.abs(x) < R0 ? -arco * Math.sqrt(1 - x * x / (R0 * R0)) : 0; S.altoMedio = 40; S.brilla = P.brilla ?? .5; S.desp = P.desp * .3; S.xB = -20; S.anB = 40; S.altoB = 22; S.yB = -4;
  let la = 0, sube = 0; K.lid = .1; K.c = .1; K.mira = P.hacia ? [rc13ClSK((P.hacia[0] - 20) / 60, -1, 1), rc13ClSK((P.hacia[1] - 34) / 45, -1, 1)] : [.75, .35]; const tap = an === 'tapona', kt = tap ? u : 0;
  if (an === 'cierraAntenas') { K.lid = .1 + .34 * e; K.lid2 = .12 * e; K.cae = .55 * e; K.abre = -.16 * e; K.c = .1 - .4 * e; sube = -1.5 * e; }
  else if (an === 'miraSombrero') { K.mira = rc13PtSK(K.mira, [-.95, .8], e); K.lid = .02; K.gira = .35 * e; K.c = 0; }
  else if (an === 'noDice') { K.mira = rc13PtSK(K.mira, [-.5, -.5], e); K.lid = .1 + .3 * e; K.c = -.6 * e; la = .07 * e; K.abre = -.2 * e; K.cae = .1 * e; }
  else if (an === 'cuentaSixten') { K.mira = rc13PtSK(K.mira, [.25, .95], e); K.lid = .16 * e; K.c = .1 + .5 * e; K.len = 1.05; }
  else if (an === 'insoportable') { K.lid = .1 + .38 * e; K.c = .1 + .7 * e; K.fijo = 1; K.cae = .1 * e; la = -.05 * e; }
  else if (an === 'quita') { const f = sm(u, .42, .6); K.mira = rc13PtSK(K.mira, [.62, -.8], sm(u, .26, .5)); K.lid = .1 + .26 * f; K.c = .25; K.cae = .25 * f; }
  const hy = -5 + sube + br * .7, ho = P.hat === 'puesta';
  const enc = 1 - (tap ? sm(kt, .16, .52) : 0);
  if (enc > .02) { B(0, hy + 15, 26 * enc, 13.5 * enc); B(-1, hy + 22, 20 * enc, 12 * enc, la); B(-17, 8 + br * .2, 11 * enc, 7 * enc + br * .3); B(17, 8 + br * .2, 11 * enc, 7 * enc + br * .3); B(0, -arco - 1, 19 * enc, 7 * enc); B(0, 2, 17 * enc, 8 * enc); }
  /* los frascos, apretados unos contra otros: se vacían de uno en uno */
  const f5 = [[-17, 9, -.3, .95], [-7.5, 14, .08, 1.05], [-9, 1, .3, .95], [3.5, 11, -.1, 1], [1.5, -1.5, -.15, .95]]; f5.forEach(([x, y, a, k], i) => S.frascos.push({ x: x + s(1, i) * .5, y: (y + hy * .2 + 1) * enc - 8 * (1 - enc), ang: a + s(1, i * 2) * .04, esc: k * (.4 + .6 * enc), nivel: rc13NivelSK(P.vacia, i, 5) }));
  const Q = { hx: -1, hy: hy + 6, la, B, s, hat: ho ? 'puesta' : null, rx: 23, ry: 24.5, sincabeza: true, sinLazo: true, boca: [16, 9], ala: [-6, 22.5], antenas: [[9, 20.5, 22, .22], [16, 16, 18, .62]] };
  if (!tap) { rc13CabezaSK(S, P, K, Q); const br2 = 0; }
  if (an === 'quita') { /* la chistera: un seudópodo la levanta, la baja delante de ella; con un dedo que no tiene, la peina */
    const lev = sm(u, .14, .32), baj = sm(u, .3, .46), O = rc13RotSK(Q.hx, Q.hy, la, ...Q.ala), C = [47, 5], x = O[0] + (C[0] - O[0]) * baj + Math.sin(baj * Math.PI) * 7, y = O[1] + 19 * lev * (1 - baj) + (C[1] - O[1]) * baj + Math.sin(baj * Math.PI) * 9, a = .1 - .16 * lev * (1 - baj) - .1 * baj, ex = sm(u, 0, .13), pe = rc13ClSK((u - .5) / .46), trazo = pe * 4 % 1, enp = u > .5;
    A.mano = pod(-19 + 34 * baj, 9, x - 13 * (1 - baj) - 4 * baj, y + (baj > .9 ? -.5 : .5), Math.max(.05, ex), 5.6, 3, -7 * (1 - baj) + 2); F.push({ q: 'chistera', x, y, a, pelo: P.desp * (1 - pe) }); A.chistera = [x, y + 11];
    if (enp || u > .46) { const tx = x - 9.5 + (Math.floor(pe * 4) % 2) * 5 + 4 * Math.sin(trazo * Math.PI), ty = y + 24 - 19 * trazo; A.dedo = pod(10, 22, tx - 2, ty + 2, sm(u, .44, .52) * (1 - sm(u, .96, 1)), 4.6, 2.1, -9); if (pe > 0 && pe < 1) for (let i = 0; i < 3; i++) { const g = (trazo + i * .3) % 1; F.push({ q: 'pizca', x: tx + 6 + g * 10 + i, y: ty - 2 + g * 7, col: [150, 146, 178], al: 230 * (1 - g) }); } } }
  if (tap) return rc13TaponaSK(P, S, K, T, Q);
  S.hx = -1; S.hy = hy + 6; A.cabeza = [0, 28]; A.costado = [-18, 9]; return S; }
/* se escurre fuera (hacia atrás) y la pone: copa abajo. En u = 1 queda de pie a R.fuera, como en 'fuera'; el clop, en u = .9 */
const RC13_CLOP_SK = .9, RC13_FUERA_SK = -100;
function rc13TaponaSK(P, S, K, T, Q) { const { s, sm, B, pod } = T, u = P.u, F = S.frente, A = S.anc, X = RC13_FUERA_SK, N = rc13PoseSK({ ...P, an: 'fuera', hat: '', moja: 0 }), arco = P.arco; S.caja = [350, 200, 250, 158];
  for (const b of N.blobs) { const r = rc13ClSK((62 - b[0]) / 180), k = sm(u, .02 + .22 * r, .28 + .3 * r), z = .4 + .6 * k; if (k < .015) continue; S.blobs.push([(b[0] + X) * k, -7 + (b[1] + 7) * k + Math.sin(k * Math.PI) * 9 * (1 - r), b[2] * z, b[3] * z, b[4]]); }
  N.frascos.forEach(f => { const r = rc13ClSK((62 - f.x) / 180), k = sm(u, .02 + .22 * r, .28 + .3 * r); if (k > .3) S.frascos.push({ ...f, x: (f.x + X) * k, y: -7 + (f.y + 7) * k, esc: f.esc * (.6 + .4 * k) }); });
  const k0 = sm(u, .02, .28), H = N.anc;
  /* la cabeza vuelve a tener antenas y ojos en todo momento: de los del agujero a los de fuera */
  const zz = { ...K, mira: rc13PtSK([.62, -.6], [.9, -.75], k0), lid: .16, c: .1 }, D = { blobs: [], frente: [], anc: {}, q: S.q }, hx = Q.hx + (N.hx + X - Q.hx) * k0, hy = Q.hy + (N.hy - Q.hy) * k0 + Math.sin(k0 * Math.PI) * 9, m = (a, b) => a.map((v, i) => v + (b[i] - v) * k0);
  rc13CabezaSK(D, P, zz, { hx, hy, la: 0, B, s, hat: null, rx: 23 + 4 * k0, ry: 24.5 - .5 * k0, sincabeza: k0 < .05, sinLazo: k0 < .5, boca: m(Q.boca, [17, -6]), antenas: [m(Q.antenas[0], [10, 18, 23, .3]), m(Q.antenas[1], [18, 13, 19, .52])], sinMechon: true }); F.push(...D.frente); Object.assign(A, D.anc); S.ojos = D.ojos;
  /* la chistera: en alto, se da la vuelta y… */
  const sub = sm(u, .04, .3), gir = sm(u, .4, .68), ba = sm(u, .76, RC13_CLOP_SK), x = 47 - 47 * sm(u, .3, .62), y = 5 + 34 * sub + (gir > 0 ? 6 * Math.sin(gir * Math.PI) : 0) - ba * (39 - 1.4), a = -.1 * (1 - gir) + Math.PI * gir, P0 = [hx + 8, hy - 24 + 10 * (1 - k0)];
  A.mano = pod(P0[0], P0[1], x - 12 * (1 - gir) - 13 * gir, y + (gir > .5 ? 1.5 : 0), 1 - sm(u, .95, 1), 6.4, 3, -12 * gir * (1 - ba)); if (u < 1) F.push({ q: 'chistera', x, y, a, pelo: 0, k: 1 + .12 * gir, piso: ba > 0 ? -arco * .8 : undefined }); S.puesta = u >= RC13_CLOP_SK; A.chistera = [x, y]; A.fuera = [X, 0]; S.hx = hx; S.hy = hy; A.cabeza = [hx, hy + 22]; return S; }

/* EN BRAZOS (0, 0 = por donde la coge el brazo): blanda, enorme, doblada como un colchón */
function rc13BrazoSK(P, S, K, T) { const { s, e, sm, B, pod } = T, F = S.frente, A = S.anc, br = s(1), on = (x, f) => s(1, -Math.abs(x) * .03 + f) * Math.abs(x) * .05; S.suelo = null; S.altoMedio = 48; S.xB = -70; S.anB = 130; S.yB = -40; S.altoB = 60; S.brilla = P.brilla ?? .35;
  B(0, -4, 27, 17 + br * .6); B(3, -17, 24, 12); B(24, -13 + on(25, 0), 28, 22, -.5); B(42, -29 + on(43, 0), 24, 25, -.3); B(-24, -12 + on(-25, 1), 29, 20, .5); B(-42, -29 + on(-44, 1), 25, 21, .7); B(30, -42 + on(30, 0), 20, 12);
  for (let i = 0; i <= 8; i++) { const k = i / 8, x = -53 - k * 27, y = -40 - k * 42; B(x + s(1, -i * .5) * 5 * k, y + s(1, 1 - i * .5) * 2 * k, 17 - k * 13, 16 - k * 12); }
  /* los pliegues del pie, por debajo: festones que cuelgan */ for (let i = 0; i < 9; i++) { const x = -40 + i * 10; B(x, -26 - Math.abs(x) * .55 + s(1, i * .9) * 1.6, 6.5, 6); }
  const hx = 58 + on(59, 0) * .4, hy = -28 + on(59, 0), la = -.36 + s(1, .4) * .03;
  [[-8, -8, .2, 1.6], [12, -14, -.4, 1.4], [30, -24, -.3, 1.7], [-28, -20, .6, 1.5], [-45, -36, .9, 1.2], [42, -42, -.6, 1.1]].forEach(([x, y, a, k], i) => S.frascos.push({ x, y: y + on(x, 0), ang: a + s(1, i) * .06, esc: k, nivel: rc13NivelSK(P.vacia, i, 6) }));
  K.lid = .3; K.c = 0; K.cae = -.1; K.mira = P.hacia ? [rc13ClSK((P.hacia[0] - hx) / 55, -1, 1), rc13ClSK((P.hacia[1] - hy - 20) / 50, -1, 1)] : [.5, .5]; if (P.habla) K.lid = .16;
  rc13CabezaSK(S, { ...P, agua: 1 }, K, { hx, hy, la, B, s, hat: P.hat === 'puesta' ? 'puesta' : null, rx: 25, ry: 22 });
  A.costado = [0, 6]; A.cabeza = [hx, hy + 22]; S.hx = hx; S.hy = hy; return S; }

/* AMOLDADA: 'puerta' (de frente, llenando el hueco: P.molde = [medio ancho, alto]) y 'tarro' (dentro de su tarro con ruedas, que lo pinta K30 con `dentro`) */
function rc13MoldeSK(P, S, K, T) { const { s, e, sm, B, pod, m, } = T, F = S.frente, A = S.anc, br = s(1), [hw, al] = P.molde || (m === 'puerta' ? (P.an === 'llenaPuerta' ? [26, 94] : [20, 82]) : [55, 88]); S.altoMedio = undefined;
  if (m === 'tarro') { const r = 9; S.caja = [Math.ceil(hw) * 2 + 40, Math.ceil(al) + 100, Math.ceil(hw) + 14, Math.ceil(al) + 86]; S.molde = (x, y) => { if (y > al - 1) return 99; const a = hw - Math.abs(x); return y < r && a < r ? r - Math.hypot(r - y, r - a) : Math.min(a, y + .5); };
    for (let i = -2; i <= 2; i++) for (let j = 0; j < 4; j++) B(i * hw * .42, 8 + j * (al - 26) / 3, hw * .36, al * .24); B(0, al - 13 + br, hw * .72, 15); B(12, al - 4 + br * .8, 34, 19); const hx = 20 + s(2, .4) * .5, hy = al + 12 + br;
    const n = 12; for (let i = 0; i < n; i++) { const c = i % 4, f = Math.floor(i / 4); S.frascos.push({ x: (c - 1.5) * hw * .46 + (f % 2 ? 6 : -4) + s(1, i) * 1.2, y: 16 + f * (al - 34) / 2.4 + s(1, i * 2) * 1.2, ang: s(1, i * 1.7) * .06 + Math.sin(i * 5) * .2, esc: [2, 1.5, 1.75][i % 3], nivel: rc13NivelSK(P.vacia, RC13_ORDEN_SK.indexOf(i), n) }); }
    K.mira = P.hacia ? [rc13ClSK((P.hacia[0] - hx) / 60, -1, 1), rc13ClSK((P.hacia[1] - hy - 30) / 50, -1, 1)] : [.8, 0]; rc13CabezaSK(S, P, K, { hx, hy, la: s(2) * .02, B, s, hat: P.hat === 'puesta' ? 'puesta' : null, lazo: [9, -21] });
    if (P.hat === 'mano') { A.mano = pod(40, al - 6, 60, al + 12, 1, 6.8, 3.3, -5); F.push({ q: 'chistera', x: 62, y: al + 11, a: -.2, pelo: P.desp }); A.chistera = [62, al + 22]; }
    A.costado = [hw, al * .5]; S.hx = hx; S.hy = hy; return S; }
  /* LA PUERTA: gelatina apretada contra el marco. Coronilla en curva, hombros redondos, costados que se abomban y se salen
     por encima de la madera, y el pie derramado por el umbral. Va DELANTE del marco (unos cm), o el hueco le corta lo que rebosa */
  const pr = P.an === 'llenaPuerta', rp = pr ? 4 : 1, re = s(rp), top = al - (pr ? 10 : 14) + re * .7, y0 = al * .57, ho = (y, c, d) => Math.exp(-(((y - c) / d) ** 2)), pi = y => y < 10 ? 13 * Math.pow(1 - y / 10, 1.7) : 0;
  const wi = y => hw - 1.2 + (3.8 + re * .7) * ho(y, al * .45, 9) + 2.6 * ho(y, al * .2, 6) + pi(y), wd = y => hw - 1.2 + (4.4 - re * .7) * ho(y, al * .33, 9) + 2.4 * ho(y, al * .56, 6) + pi(y) * 1.15;
  S.caja = [Math.ceil(hw) * 2 + 60, Math.ceil(al) + 26, Math.ceil(hw) + 30, Math.ceil(al) + 16]; S.xB = -hw; S.anB = hw * 2; S.altoB = al * .8; S.bis = 17; S.alfa = 292;
  S.molde = (x, y) => { const Y = Math.min(y, y0), w = x < 0 ? wi(Y) : wd(Y), ax = Math.abs(x) / w; if (y < y0) return w - Math.abs(x); const ay = (y - y0) / (top - y0); return (1 - Math.pow(Math.pow(ax, 2.35) + Math.pow(ay, 2.35), 1 / 2.35)) * Math.min(w, (top - y0) * 1.1); };
  for (let j = 0; j < 6; j++) { const y = 7 + j * (top - 12) / 5; B(-hw * .5, y, hw, 15); B(hw * .5, y, hw, 15); } B(0, 2, hw + 20, 9);
  /* los frascos, a la deriva y tenues: ni parejas ni columnas, que de frente hacían de brazos y piernas */
  S.tenue = .3; [[-.72, .5, .9, 1], [.7, .37, -1.3, 1.15], [-.78, .24, 2.2, .85], [.74, .07, -.6, .95], [.72, .66, .3, .75]].forEach(([x, y, a, k], i) => S.frascos.push({ x: x * hw + s(1, i) * .9, y: y * al + s(1, i * 2) * 1.1, ang: a + s(1, i * 3) * .07, esc: k, nivel: rc13NivelSK(P.vacia, i, 5), copia: 0 }));
  /* el brillo largo, que sigue el hombro y baja por el costado; y su eco, flojo, al otro lado */
  const br3 = (pts, r0, col, al2, r1 = .5) => F.push({ q: 'fn', f: Z => { const [p0, p1, p2] = pts, n = 60; for (let i = 0; i <= n; i++) { const u = i / n, v = 1 - u, x = v * v * p0[0] + 2 * v * u * p1[0] + u * u * p2[0], y = v * v * p0[1] + 2 * v * u * p1[1] + u * u * p2[1], r = r1 + (r0 - r1) * Math.sin(Math.PI * Math.pow(u, .8)); if (u > .74 && u < .81) continue; for (let j = -2; j <= 2; j++) for (let k = -2; k <= 2; k++) if (j * j + k * k <= r * r) Z.set(Z.AX + x * Z.e + k, Z.AY - y * Z.e + j, col, al2); } } });
  br3([[-hw * .12, top - 4.5], [-hw * .92, top - 4], [-hw * .8 - re * .4, al * .4]], 1.9, REC_COL_SK.brillo, 250); br3([[hw * .84, al * .54], [hw * .98, al * .36], [hw * .78, al * .2]], 1.2, REC_GEL_SK[5], 170);
  const by = y0 + (P.hat === 'mano' ? 3 : 0), H = P.hacia, mi = H ? [rc13ClSK(H[0] / 70, -1, 1), rc13ClSK((H[1] - top) / 55, -1, 1)] : [pr ? .62 : .1, pr ? -.62 : -.5]; K.mira = mi; K.lid = pr ? .06 : .22;
  /* las antenas salen de la coronilla y se doblan bajo el dintel; con prisa, una se asoma por fuera de la jamba */
  const O = pr ? [[-hw * .68, al - 6 + s(2) * .6], [hw + 2, al - 13 + s(2, 2) * 1.1]] : [[-hw * .6, al - 5 + s(1) * .5], [hw * .56, al - 7 + s(1, 2) * .5]];
  O.forEach((p, i) => { F.push({ q: 'tallo', x: i ? hw * .34 : -hw * .2, y: top - 2.5, x2: p[0] - (i ? 1.5 : -1.5), y2: p[1] - 1.5, codo: i ? (pr ? -.34 : .3) : (pr ? .12 : -.3) }); const par = i ? S.q === 21 || S.q === 47 : S.q === 20 || S.q === 46; F.push({ q: 'ojo', i, x: p[0], y: p[1], mx: mi[0], my: mi[1], lid: par ? 1 : K.lid, lid2: 0 }); });
  if (P.desp > .2) for (const [x, dx, dy] of [[-.9, -8, 4], [-.79, -7, 7], [-.1, -4, 8], [.04, 1, 9], [.17, 5, 7], [.86, 8, 5], [.95, 8, 1]]) F.push({ q: 'mechon', x: x * hw, y: y0 + (top - y0) * Math.pow(1 - Math.pow(Math.abs(x), 2.35), 1 / 2.35) - 1, dx: dx * P.desp, dy: dy * P.desp + re * .5, c: 1.4 });
  if (!P.habla) F.push({ q: 'boca', x: 1, y: by + 1, abre: 0, c: Math.max(.6, K.c), a: 0, w: 8 }); F.push({ q: 'boca', x: 1, y: by, abre: P.habla ? 1 : 0, c: Math.max(.6, K.c), a: 0, w: 8 }, { q: 'lazo', x: 0, y: by - 9, a: 0 }); A.boca = [1, by]; A.ojos = [0, al - 10]; A.ojosDos = O;
  if (P.hat === 'mano') { /* la chistera, ladeada, en un pliegue de su propio cuerpo */ const x = 5, y = al * .16 + 1 + re * .5, a = -.13; F.push({ q: 'fn', f: Z => Z.caja(x + 1.5, y + 7, a, -17, 17, -9, 14, (u, v) => Math.hypot(u / 15, (v - 1) / 11) < 1 ? [...REC_GEL_SK[1], 120] : null) }, { q: 'chistera', x, y, a, pelo: P.desp },
      { q: 'fn', f: Z => Z.caja(x, y, a, -17, 17, -9, 4, (u, v, px, py) => { /* el labio que la sujeta: del tono del cuerpo, con la luz arriba y su sombra debajo */ const w = 15, yo = -2.2 - 3.6 * Math.sqrt(Math.max(0, 1 - (u / w) ** 2)), yi = .8 - 1.6 * Math.sqrt(Math.max(0, 1 - (u / w) ** 2)), k = Math.abs(u) / w; if (k > 1) return null; if (v > yi + k * 1.6) return null; const d = yi + k * 1.6 - v; if (v < yo) return v > yo - 1.6 ? [...REC_GEL_SK[1], 150 * (1 - k)] : null; return d < 1.1 ? REC_GEL_SK[5] : d < 2.8 ? REC_GEL_SK[4] : [...REC_GEL_SK[3], 235]; }) });  A.mano = [x, y - 2]; A.chistera = [x, y + 11]; }
  else if (P.hat === 'puesta') F.push({ q: 'chistera', x: -2, y: top - 1, a: .05, pelo: P.desp }); if (P.dedal && P.hat !== 'puesta') { F.push({ q: 'dedal', x: -1, y: top - .8, a: .06, posa: .4 }); A.dedal = [-1, top]; }
  A.copa = [-1, top]; A.cabeza = [0, top]; A.costado = [hw, al * .5]; S.hx = 0; S.hy = top - 24; return S; }

/* =====================================================================
   5 · EN EL MUNDO
   ===================================================================== */
const rc13FaseSK = t => Math.floor(Math.max(0, t) * RC13_HZ_SK + 1e-6) % RC13_BUCLE_SK;
/* lo que se sabe sin preguntar: dónde está la chistera, de quién es el dedal, cuánto se ha vaciado */
const rc13VaciaSK = t => b13Keys([[SKCAD.ella - 1, 0], [SKTAL.quita, .8], [SKCAR.A, .84]], t);
function rc13ParamSK(t, o = {}) { const an = RC13_GESTO_SK[o.anim] ? o.anim : ({ sentada: 'reposo', chistera: 'pone', paga: 'cuentaSellos' }[o.anim] || 'reposo'), D = RC13_GESTO_SK[an], cm = RC13_CM_SK, Z = v => [Math.round(v[0] / cm), Math.round(v[1] / cm)];
  const u = o.u !== undefined ? o.u : o.t0 !== undefined ? (t - o.t0) / (o.dur || 1.6) : (D.u ?? 1), es = chisteraSK(t), P = { an, u: Math.round(rc13ClSK(u) * 48) / 48, q: o.q ?? rc13FaseSK(t) };
  P.hat = D.hat !== undefined ? D.hat : o.sin || o.chistera === false ? '' : o.chistera === 'mano' ? 'mano' : o.chistera === true || o.chistera === 'puesta' ? 'puesta' : es === 'mano' ? 'mano' : es === 'puesta' ? 'puesta' : ''; if (an === 'miraSombrero' && P.hat === 'mano') P.hat = 'puesta';
  P.dedal = P.hat === 'puesta' || P.hat === 'mano' ? 0 : (o.dedal ?? (dedalSK(t) === 'recolectora')) ? 1 : 0; P.desp = Math.round(4 * rc13ClSK(+(o.despeinada ?? D.desp ?? (t < SKENT.END ? 1 : D.moja ? .5 : t < SKCAR.A ? .5 : 0)))) / 4;
  P.vacia = Math.round(40 * rc13ClSK(o.vacia ?? rc13VaciaSK(t))) / 40; if (D.moja || o.mojada) P.moja = 1; if (D.agua || o.agua) P.agua = 1; if (D.taza || o.taza) P.taza = (o.llena ?? true) ? 1 : 2; if (D.taza === .5 && o.taza === false) P.taza = 0; if (o.copia) P.copia = 1;
  if (D.m === 'agujero') P.arco = Math.round((o.arco ?? 12) / cm * 2) / 2; if (o.molde) P.molde = [o.molde[0] / 2 / cm, o.molde[1] / cm]; if (o.brilla !== undefined) P.brilla = Math.round(o.brilla * 10) / 10; if (o.opaca !== undefined) P.opaca = Math.round(rc13ClSK(o.opaca) * 20) / 20;
  if (o.habla ?? repHablaSK('recolectora', t)) { if (Math.floor(t * 7) % 2 === 0) P.habla = 1; if (an === 'reposo') P.an = 'hablar'; }
  if (o.hacia) P.hacia = Z(o.hacia); if (o.puntos && an === 'calla') P.puntos = o.puntos.map(Z); if (an === 'pesa') { P.aguja = Math.round(rc13ClSK(o.aguja ?? .5) * 16) / 16; P.gesto = Math.round(rc13ClSK(o.gesto ?? 0) * 8) / 8; } else if (o.gesto) P.gesto = Math.round(o.gesto * 8) / 8;
  return P; }
/* el sprite de un estado, recortado a lo pintado; en S, las anclas */
function rc13SpriteSK(P) { return rc13CacheSK(JSON.stringify(P), () => { const S = rc13PoseSK({ ...P }), [w, h, ax, ay] = S.caja; S.opaca = P.opaca; const r = rc13RenderSK(S, w, h, ax, ay, 1), d = r.d; let x0 = w, y0 = h, x1 = 0, y1 = 0; for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) if (d[(y * w + x) * 4 + 3]) { if (x < x0) x0 = x; if (x > x1) x1 = x; if (y < y0) y0 = y; if (y > y1) y1 = y; }
    if (x1 < x0) { x0 = y0 = 0; x1 = y1 = 1; } const cw = x1 - x0 + 1, ch = y1 - y0 + 1, c = mk(cw, ch), g = c.getContext('2d'), im = g.createImageData(cw, ch); for (let y = 0; y < ch; y++) im.data.set(d.subarray(((y + y0) * w + x0) * 4, ((y + y0) * w + x0 + cw) * 4), y * cw * 4); g.putImageData(im, 0, 0); return { c, ax: ax - x0, ay: ay - y0, S: { anc: S.anc, hx: S.hx, hy: S.hy, puesta: S.puesta, coge: S.coge, tapado: S.tapado, escribe: S.escribe, ojos: S.ojos } }; }, 260); }
/* su silueta opaca y el filo de un lado (para la luz de la escena) */
function rc13SilSK(Q) { if (Q.sil) return Q.sil; const c = Q.c, m = mk(c.width, c.height), g = m.getContext('2d', { willReadFrequently: true }); let flojo = 0; g.drawImage(c, 0, 0); const im = g.getImageData(0, 0, c.width, c.height), d = im.data; for (let i = 0; i < d.length; i += 4) { if (d[i + 3] && d[i + 3] <= 120) flojo = 1; d[i + 3] = d[i + 3] > 120 ? 255 : 0; d[i] = d[i + 1] = d[i + 2] = 255; } g.putImageData(im, 0, 0); Q.flojo = flojo; return Q.sil = m; }
const RC13_DIR_SK = { izq: [1, 0], der: [-1, 0], arriba: [0, 1], abajo: [0, -1], arribaIzq: [1, 1], arribaDer: [-1, 1], abajoIzq: [1, -1], abajoDer: [-1, -1] };
function rc13FiloSK(Q, lado, n) { const k = lado + n; Q.filo = Q.filo || {}; if (Q.filo[k]) return Q.filo[k]; const s = rc13SilSK(Q), m = mk(s.width, s.height), g = m.getContext('2d'), d = RC13_DIR_SK[lado] || [0, 1]; g.drawImage(s, 0, 0); g.globalCompositeOperation = 'destination-out'; g.drawImage(s, d[0] * n, d[1] * n); return Q.filo[k] = m; }
const RC13_TMP_SK = [];
function rc13TmpSK(i, w, h) { let c = RC13_TMP_SK[i]; if (!c || c.width < w || c.height < h) { c = RC13_TMP_SK[i] = mk(Math.max(w, 340), Math.max(h, 210)); c.g = c.getContext('2d'); } c.g.setTransform(1, 0, 0, 1, 0, 0); c.g.globalAlpha = 1; c.g.globalCompositeOperation = 'source-over'; c.g.clearRect(0, 0, c.width, c.height); return c; }
/* la luz: { luz, borde } de luzActorSK (número, { col, a, modo }); se compone a su tamaño, una vez */
function rc13LuzSK(Q, flip, o) { const L = [].concat(o.luz ?? []), E = [].concat(o.borde ?? []).filter(b => b && (b.a ?? .7) > .02); if (!L.length && !E.length) return Q.c; const w = Q.c.width, h = Q.c.height, T = rc13TmpSK(0, w, h), g = T.g; g.drawImage(Q.c, 0, 0);
  for (const l of L) { let col, a, mo; if (typeof l === 'number') { if (l >= .99) continue; col = [6, 8, 20]; a = 1 - l; mo = 'source-over'; } else if (l && l.col) { col = l.col; a = l.a ?? .4; mo = l.modo || 'screen'; } else continue; if (a < .02) continue; g.globalCompositeOperation = mo; g.globalAlpha = Math.min(1, a); g.fillStyle = `rgb(${col[0] | 0},${col[1] | 0},${col[2] | 0})`; g.fillRect(0, 0, w, h); }
  for (const b of E) { let la = b.lado || 'arriba'; if (flip) la = la.includes('zq') || la.includes('izq') ? la.replace('Izq', 'Der').replace('izq', 'der') : la.replace('Der', 'Izq').replace('der', 'izq'); const X = rc13TmpSK(1, w, h), q = X.g; q.drawImage(rc13FiloSK(Q, la, b.grosor || 1), 0, 0); q.globalCompositeOperation = 'source-in'; const c = b.col || [255, 255, 255]; q.fillStyle = `rgb(${c[0] | 0},${c[1] | 0},${c[2] | 0})`; q.fillRect(0, 0, w, h); g.globalCompositeOperation = b.modo || 'screen'; g.globalAlpha = Math.min(1, b.a ?? .7); g.drawImage(X, 0, 0, w, h, 0, 0, w, h); }
  /* se recorta con la silueta, no con ella misma: si no, el alfa se multiplica dos veces y bajo los focos se vuelve de humo */
  g.globalAlpha = 1; g.globalCompositeOperation = 'destination-in'; g.drawImage(rc13SilSK(Q), 0, 0); if (Q.flojo) { g.globalCompositeOperation = 'destination-over'; g.drawImage(Q.c, 0, 0); } return T; }

function reco13SK(put_, t, x, z, o = {}) {
  if (o.anim && !RC13_GESTO_SK[o.anim] && REC5_ANIM_SK.includes(o.anim)) return recolectoraSK(put_, t, x, z, { ...o, chistera: o.chistera === false || o.sin ? false : chisteraSK(t) === 'puesta', luz: undefined, borde: undefined });   /* los gestos del capítulo 5, tal cual */
  if (o.haciaM) o = rec5HaciaSK(x, z, o); if (o.puntosM && !o.pantalla) o = { ...o, puntos: o.puntosM.map(M => rec5HaciaSK(x, z, { ...o, haciaM: M }).hacia) };
  const P = rc13ParamSK(t, o), Q = rc13SpriteSK(P), S = Q.S, k = o.k ?? 1, cm = RC13_CM_SK * k, dir = o.dir === -1 ? -1 : 1, y = o.y ?? 0, A = S.anc, M = p => p ? [x + dir * p[0] * cm, y + p[1] * cm, z] : undefined, R = { pies: [x, y, z] };
  for (const key in A) R[key] = M(A[key]); if (A.fuera) R.fuera = M(A.fuera); for (const key of ['puesta', 'coge', 'tapado', 'escribe']) if (S[key] !== undefined) R[key] = S[key];
  R.cabeza = [x + dir * S.hx * cm, y + (A.cabeza[1] + (P.hat === 'puesta' ? 22 : 4)) * cm, z]; R.ojosDos = (S.ojos || []).map(M); R.caja = [x + (dir > 0 ? -124 : -110) * cm, y, x + (dir > 0 ? 110 : 124) * cm, y + 130 * cm];
  if (!o.pantalla && typeof POS !== 'undefined' && o.pos !== false && z - CAM.z > 15) POS[o.quien || 'recolectora'] = toPx(PJ(R.cabeza[0], -R.cabeza[1], z))[1]; if (!o.pantalla && z - CAM.z < 15) return R;
  const m = RC13_GESTO_SK[P.an].m || 'pie', pinta = () => { const cell = recCeldaSK(z, o), [fx, fy] = o.pantalla ? o.pantalla : toPx(PJ(x, -y, z)), a = o.a ?? 1; ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.imageSmoothingEnabled = false;
    if (o.sombra !== false && m === 'pie') { ctx.fillStyle = `rgba(${o.sombraCol || '10,8,24'},${(o.sombraA ?? .34) * a})`; for (const [x0, x1, j] of [[-118, 80, 0], [-104, 72, 1], [-80, 56, 2]]) ctx.fillRect(Math.round(fx + (dir > 0 ? x0 : -x1) * cell), Math.round(fy + (j - .5) * cell), (x1 - x0) * cell, cell); }
    ctx.globalAlpha = a; ctx.translate(Math.round(fx), Math.round(fy)); if (o.rot) ctx.rotate(o.rot * dir); if (dir < 0) ctx.scale(-1, 1); const c = rc13LuzSK(Q, dir < 0, o), w = Q.c.width, h = Q.c.height; ctx.drawImage(c, 0, 0, w, h, -Math.round((Q.ax + .5) * cell), -Math.round((Q.ay + 1) * cell), w * cell, h * cell); ctx.restore(); T0();
    if (o.despues) o.despues(R, { fx, fy, cell }); };
  if (put_) put_(o.zs ?? z - .3, pinta); else pinta(); return R; }
/* el labio de delante del platillo, para pintarlo encima de quien se pesa: rc13PlatilloSK(put_, R.platillo, z) */
function rc13PlatilloSK(put_, p, z, o = {}) { if (!p) return; put_(o.zs ?? z - .6, () => { if (z - CAM.z < 15) return; const cell = recCeldaSK(z, o), [fx, fy] = toPx(PJ(p[0], -p[1], z)); ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); const R = (x, y, w, h, c) => { ctx.fillStyle = c; ctx.fillRect(Math.round(fx + x * cell), Math.round(fy - y * cell), w * cell, h * cell); }; R(-11, 1, 23, 1, 'rgb(236,204,138)'); R(-11, 0, 23, 1, 'rgb(150,118,74)'); R(-9, -1, 19, 1, 'rgb(190,154,96)'); R(-6, -2, 13, 1, 'rgb(84,62,48)'); ctx.restore(); T0(); }); }

/* =====================================================================
   6 · LOS PRIMEROS PLANOS · rejilla propia de 320 × 180, el mismo pintor a escala 2,3–3. En cerca las antenas se acortan: los ojos y la boca caben juntos y la cara se lee
   ===================================================================== */
/* lo que se le refleja en la pupila: (a, b) de −1 a 1, b hacia arriba */
const RC13_REFL_SK = {
  ski: (a, b) => { const m = Math.hypot(a / .4, (b - .1) / .46); if (m < 1) { if (Math.abs(Math.abs(a) - .17) < .1 && Math.abs(b - .14) < .12) return [255, 156, 58]; return m > .8 ? [170, 166, 176] : [240, 236, 226]; } if (Math.hypot(a / .66, (b - .06) / .82) < 1 && b > -.7) return [66, 54, 104]; return b < -.4 && Math.abs(a) < .8 + b * .2 ? [50, 42, 84] : null; },
  mascara: (a, b) => { const m = Math.hypot(a / .58, (b - .02) / (b < 0 ? .84 : .66)); if (m > 1) return null; if (Math.abs(Math.abs(a) - .26) < .14 && Math.abs(b - .08) < .15) return Math.abs(Math.abs(a) - .26) < .07 ? [255, 224, 140] : [255, 146, 40]; return m > .84 ? [158, 152, 164] : a > .2 ? [212, 206, 200] : [244, 240, 230]; },
  aguja: (a, b) => { const d = Math.hypot(a, b - .08); if (d > .76) return null; if (d > .58) return [206, 168, 98]; const t = -1.9, x = Math.sin(t), y = Math.cos(t), p = a * x + (b - .08) * y, q = Math.abs(-a * y + (b - .08) * x); return p > -.06 && q < .11 ? [186, 44, 48] : [240, 232, 206]; },
  sombrero: (a, b) => { if (Math.abs(b + .5) < .12 && Math.abs(a) < .78) return [150, 146, 178]; if (Math.abs(a) < .46 && b > -.5 && b < .62) return b < -.18 ? [160, 128, 214] : a < -.18 ? [130, 126, 160] : [62, 58, 80]; return null; },
  peques: (a, b) => { for (const [x, y, r, c] of [[-.52, -.34, .27, [84, 176, 164]], [-.06, -.52, .2, [104, 150, 236]], [.3, -.44, .2, [206, 224, 116]], [.58, -.26, .15, [206, 186, 250]]]) { if (Math.hypot(a - x, (b - y) * .86) < r) return c; if (Math.hypot(Math.abs(a - x) - r * .5, b - y - r * 1.25) < .075) return [236, 246, 236]; } return b < -.6 ? [92, 84, 122] : null; } };
/* la taza de cerca: porcelana, la franja de violetas y el té; ta: ladeo */
RC13_FRENTE_SK.tazon = (Z, f) => { const k = f.k || 1; Z.caja(f.x, f.y, f.a || 0, -17 * k, 23 * k, -17 * k, 6 * k, (u, v, x, y) => { u /= k; v /= k; const dth = REC_BAYER_SK[((y & 3) << 2) + (x & 3)], el = Math.hypot(u / 13.4, v / 3.4), P = s => { s += (dth - .5) * .16; return s > .74 ? [255, 253, 248] : s > .5 ? [232, 230, 240] : s > .28 ? [190, 192, 216] : s > .1 ? [142, 144, 180] : [102, 100, 142]; };
    if (el < 1) { if (el > .86) return v > 0 ? P(.5 - u * .02) : [255, 253, 248]; const s = Math.hypot((u + 4) / 5, (v - .6) / 1); return s < 1 ? [236, 184, 120] : v > 1.4 ? [112, 62, 42] : [172, 104, 62]; }
    if (v < 0) { const h = -v, hw = h < 11 ? 13.4 - 4.6 * Math.pow(h / 11, 2.3) : h < 13 ? 8.8 - (h - 11) * 2 : h < 15.4 ? 5.6 + (h - 13) * .5 : 0; if (Math.abs(u) < hw) { const s = .62 - u / hw * .34 - (Math.abs(u / hw) > .84 ? .24 : 0) + (u / hw < -.42 && u / hw > -.62 ? .3 : 0); if (h > 4.6 && h < 5.3 || h > 9.2 && h < 9.9) return u < 3 ? [122, 92, 186] : [84, 62, 132]; if (h > 5.3 && h < 9.2) { const q = ((u + 40) % 5.4) - 2.7, d = Math.hypot(q, h - 7.2); if (d < 1.4) return d < .5 ? [250, 206, 110] : [148, 116, 214]; if (Math.abs(q) > 2.2 && Math.abs(h - 7.8) < .7) return [110, 146, 110]; } return P(s); } }
    const r = Math.hypot((u - 13) / 7.4, (v + 5.4) / 4.9); return u > 11.6 && r < 1 && r > .62 ? P(.66 - (u - 13) * .03 + (v + 5.4) * .05) : null; }); };
/* cada plano: { mar: de qué marca cuelga, antes, dur (s), fondo, e, X, Y (dónde cae el centro de la cabeza, en px), hat, dedal, dir, cara(u, s) → lo que hace } */
const RC13_PP_SK = {
  igual: { txt: '«...Igual.» (la mentira)', mar: ['SKENT', 'igual'], antes: 1.4, dur: 3.2, fondo: 'casa', e: 2.95, X: 126, Y: 124, desp: 1, llena: 1, uv: .3,
    cara: (u, s) => { const v = rc13TrSK(u, .44, .54), w = rc13TrSK(u, .7, .92); return { mira: rc13PtSK([.55, -.9], [-.62, .12], v), lid: .2 + .1 * v + .1 * w, lid2: .06, cae: .16 * w + .06, c: -.1 - .3 * w, la: -.05 + .05 * v, fijo: u < .4 || u > .56, par: u > .455 && u < .5, refl: v < .5 ? 'aguja' : null, pup: 1 + .1 * (1 - v), ce: -.05 - .08 * w, romana: 1 }; } },
  encajada: { txt: 'encajada, mirando a SKI', mar: ['SKTAL', 'quehecho'], antes: .4, dur: 4, fondo: 'hondo', e: 2.3, X: 150, Y: 152, hoyo: 1, hat: 1, desp: .5, dir: -1, uv: 1,
    cara: (u, s) => { const v = rc13TrSK(u, .62, .84); return { mira: [.62 - .05 * v, -.1], lid: .02 + .3 * v, lid2: .1 * v, cae: .4 * v, abre: -.06 * v, c: -.05 - .25 * v, refl: 'ski', ce: -.1 * v }; } },
  dieron: { txt: '«Eso me lo dieron.»', mar: ['SKTAL', 'dieron'], antes: .2, dur: 5, fondo: 'hondo', e: 2.3, X: 150, Y: 152, hoyo: 1, hat: 1, desp: .5, dir: -1, uv: .75,
    cara: (u, s) => { const v = rc13TrSK(u, .34, .52), w = rc13TrSK(u, .86, .97); return { mira: rc13PtSK([.55, -.05], [-.7, .72], v), lid: .16 + .06 * v + .1 * w, cae: -.05 * v, gira: .02 * v, c: .1 + .35 * v, refl: v > .5 ? 'sombrero' : 'ski', toca: rc13TrSK(u, .3, .5), la: .04 * v }; } },
  quita: { txt: 'se la quita', mar: ['SKTAL', 'quita'], antes: 0, dur: 4.8, fondo: 'hondo', e: 2.3, X: 98, Y: 152, hoyo: 1, hat: 'peina', desp: .75, dir: -1, uv: .62,
    cara: (u, s) => { const a = rc13TrSK(u, .1, .3), b = rc13TrSK(u, .3, .46), f = rc13TrSK(u, .5, .7); return { mira: rc13PtSK(rc13PtSK([.5, -.05], [.1, .9], a), [.92, -.32], b), lid: .1 + .16 * f, c: .05 + .3 * f, cae: .1 * f, refl: b > .5 ? 'sombrero' : null, la: -.04 * b }; } },
  amable: { txt: '«Muy amable.»', mar: ['SKCAR', 'amable'], antes: 1.7, dur: 4.2, fondo: 'orilla', e: 2.95, X: 140, Y: 127, dedal: 1, moja: 1, desp: .5, uv: .8,
    cara: (u, s) => { const a = rc13TrSK(u, .06, .16) * (1 - rc13TrSK(u, .3, .4)), b = rc13TrSK(u, .3, .4), n = Math.sin(rc13ClSK((u - .4) / .22) * Math.PI); return { mira: rc13PtSK([.2 - .75 * a, .95 * a], [.42, -.66], b), lid: .1 + .1 * b + .34 * n, lid2: .08 * b, c: .1 + .7 * b, la: -.02 - .12 * n, baja: 5 * n, gira: .1 * a, refl: b > .5 ? 'peques' : null, ta: .14 * a }; } },
  calla: { txt: 'calla (la vara, SKI, la máscara)', mar: ['SKCAR', 'calla'], antes: 0, dur: 4.5, fondo: 'orilla', e: 2.95, X: 140, Y: 127, dedal: 1, uv: .9,
    cara: (u, s) => { const a = rc13TrSK(u, .26, .32), b = rc13TrSK(u, .56, .61), c = rc13TrSK(u, .66, .82); return { mira: rc13PtSK(rc13PtSK([.05, -.95], [.6, -.1], a), [.74, .14], b), lid: .2 - .1 * a + .2 * c, lid2: .16 * c, c: -.05 - .15 * c, abre: -.12 * c, la: -.05 * c, adel: 3 * c, refl: b > .5 ? 'mascara' : a > .5 ? 'ski' : null, pup: 1 + .12 * b, apaga: .4 * c, fijo: 1, par: u > .27 && u < .295 }; } },
  quede: { txt: '«¿De quién será lo que quede?»', mar: ['SKCAR', 'pregunta'], antes: .2, dur: 6.6, fondo: 'te', e: 3.12, X: 144, Y: 126, dedal: 1, uv: 1,
    cara: (u, s) => { const a = rc13TrSK(u, 0, .4), b = rc13TrSK(u, .5, .62), c = rc13TrSK(u, .8, 1); return { mira: rc13PtSK([.42, -.42], [.3, -.12], a), lid: .2 - .14 * b + .06 * c, lid2: .05 * c, c: -.02 - .1 * b, la: -.1 - .05 * a, baja: 3 * a, adel: 2 * a, abre: -.05 * b, refl: 'ski', pup: 1.1 + .22 * b, iris: 1.06, apaga: .62 * rc13TrSK(u, .42, .8), fijo: 1, par: u > .44 && u < .465, quieta: b }; } },
  broma: { txt: '«Qué broma tan bien redactada.»', mar: ['SKCAR', 'redactada'], antes: .5, dur: 4, fondo: 'te', e: 2.95, X: 112, Y: 123, dedal: 1, taza: 1, uv: .8,
    cara: (u, s) => { const a = rc13TrSK(u, .12, .3), b = rc13TrSK(u, .62, .76); return { mira: rc13PtSK(rc13PtSK([.7, .1], [.55, -.85], a), [.86, .06], b), lid: .16 + .2 * a + .06 * b, lid2: .1 * b, c: .02 - .12 * b, cae: .05 * a, la: -.05 * a, refl: b > .5 ? 'mascara' : null, fijo: u > .6, tz: .3 }; } },
  cuidese: { txt: '«Cuídese.»', mar: ['SKMEL', 'cuidese'], antes: .9, dur: 3.6, fondo: 'alcoba', e: 2.95, X: 128, Y: 122, dedalMano: 1, uv: .55,
    cara: (u, s) => { const a = rc13TrSK(u, 0, .24), c = rc13TrSK(u, .62, .9); return { mira: rc13PtSK([.8, -.5], [.56, -.05], a), lid: .16 + .1 * c, lid2: .06 * c, c: .12 + .2 * a, la: -.06 - .03 * c, cae: .1 * a + .14 * c, refl: 'ski', pup: 1.08, fijo: u > .5, abre: -.04 }; } } };

/* la luz de cada sitio sobre ella: { mul, rim: [[dx, dy (de dónde viene), color, fuerza, ancho]], brilla } */
const RC13_LUZPP_SK = {
  casa: { mul: [1.02, .95, .88], rim: [[-.8, .5, [255, 206, 136], .8, 3.6], [.9, -.1, [120, 140, 214], .5, 3]], brilla: .1 },
  hondo: { mul: [.8, .92, 1.04], rim: [[-.6, .7, [196, 180, 255], .6, 3], [.2, -.9, [150, 246, 226], .55, 4.5]], brilla: .5 },
  orilla: { mul: [.92, .96, 1.04], rim: [[-.5, .8, [206, 216, 255], .7, 3], [.7, -.5, [140, 226, 216], .4, 3.4]], brilla: .12 },
  te: { mul: [1.04, .95, .86], rim: [[.85, .4, [255, 200, 124], .85, 3.8], [-.9, -.1, [120, 214, 214], .5, 3.4]], brilla: .14 },
  alcoba: { mul: [.88, .8, .84], rim: [[.8, -.2, [255, 190, 112], .85, 4], [-.7, .5, [126, 116, 206], .5, 3]], brilla: 0 } };
/* los fondos, desenfocados y con trama */
function rc13FondoPpSK(cual) { return rc13CacheSK('!fondo' + cual, () => { const S = { casa: 3, hondo: 9, orilla: 14, te: 21, alcoba: 28 }[cual], hs = (i, j) => recHashSK(i * 1.7 + S, S + j), mz = rc13MzSK, su = rc13SuSK, B = [], O = [], cl = rc13ClSK;
    /* las bolas de luz y los bultos redondos */
    if (cual === 'casa' || cual === 'te') { for (let i = 0; i < 9; i++) B.push([170 + hs(i, 0) * 150, 8 + hs(i, 1) * 90, 5 + hs(i, 2) * 12, .1 + hs(i, 3) * .16, i % 3 ? [126, 214, 214] : [176, 160, 250]]); for (let i = 0; i < 7; i++) O.push([20 + i * 50 + hs(i, 4) * 14, 76 + hs(i, 5) * 6, 13 + hs(i, 6) * 7, [[88, 112, 128], [122, 96, 84], [90, 84, 128], [116, 124, 118]][i % 4]]); }
    if (cual === 'orilla') for (let i = 0; i < 46; i++) { const y = 2 + Math.pow(hs(i, 1), 1.5) * 84; B.push([hs(i, 0) * 330 - 5, y, 14 - y * .13 + hs(i, 2) * 3, .16 + hs(i, 3) * .22, i % 9 === 0 ? [126, 232, 214] : i % 7 === 0 ? [186, 166, 255] : [176, 184, 226]]); }
    if (cual === 'hondo') for (let i = 0; i < 15; i++) B.push([hs(i, 0) * 320, hs(i, 1) * 104, 1.5 + hs(i, 2) * 5, .16 + hs(i, 3) * .24, i % 3 ? [126, 232, 214] : [186, 166, 255]]);
    if (cual === 'alcoba') for (let i = 0; i < 5; i++) O.push([16 + i * 74 + hs(i, 4) * 10, 104, 20, [[52, 58, 98], [60, 52, 96], [48, 66, 96], [70, 60, 90], [54, 50, 88]][i]]);
    const base = (x, y) => { let p; const v = y / 180;
      if (cual === 'casa' || cual === 'te') { const lx = cual === 'casa' ? 34 : 268; p = mz([74, 58, 78], [46, 34, 52], su(v)); p = mz(p, [44, 54, 100], .7 * su((cual === 'casa' ? x - 150 : 190 - x) / 90) * su((118 - y) / 50)); for (const Y of [36, 92]) p = mz(p, Y === 92 ? [112, 78, 62] : [92, 66, 60], .75 * su((7 - Math.abs(y - Y)) / 4)); p = mz(p, [92, 64, 58], .8 * su((y - 138) / 12)); p = mz(p, [255, 182, 98], .66 * Math.exp(-((x - lx) ** 2 + (y - 50) ** 2) / 3000)); p = mz(p, [255, 236, 186], .95 * su((15 - Math.hypot((x - lx) / .8, y - 50)) / 6)); }
      else if (cual === 'hondo') { p = mz([16, 14, 40], [40, 36, 92], su(v * 1.1)); const d = Math.hypot((x - 160) / 1.9, (y - 142) / .8), a = Math.atan2((y - 142) / .8, (x - 160) / 1.9), w = Math.sin(a * 2 + d * .1); p = mz(p, [86, 90, 168], .34 * su((w - .35) / .6) * su((y - 92) / 40)); p = mz(p, [104, 170, 184], .36 * Math.exp(-((x - 160) ** 2 / 9000 + (y - 150) ** 2 / 1700))); const ra = Math.abs((x - 84) - (y - 10) * .22); p = mz(p, [120, 132, 206], .16 * su((26 - ra) / 26) * su((120 - y) / 110)); }
      else if (cual === 'orilla') { const ho = 104; p = y < ho ? mz([66, 70, 114], [128, 134, 178], su(y / ho)) : mz([112, 104, 134], [84, 76, 110], su((y - ho) / 50)); if (y >= ho && y < ho + 13) p = mz(p, [40, 34, 88], .85 * su((13 - (y - ho)) / 5)); if (y > ho && y < ho + 12) { const f = Math.floor((y - ho) / 3), gx = (x + recHashSK(f, 71) * 60) / 34, j = Math.floor(gx), an = .18 + .3 * recHashSK(j, 72 + f), c = Math.abs(gx - j - .5) / an; if (c < 1 && (y - ho) % 3 === 1 && recHashSK(j, 80 + f) > .35) p = mz(p, f % 3 === 2 ? [186, 166, 255] : [126, 232, 214], .55 * (1 - c * c)); } p = mz(p, [176, 182, 216], .4 * Math.exp(-((y - ho) ** 2) / 400)); }
      else { p = mz([34, 28, 58], [26, 20, 42], su(v)); p = mz(p, [70, 52, 74], .8 * su((6 - Math.abs(y - 128)) / 4)); p = mz(p, [255, 170, 88], .5 * Math.exp(-((x - 292) ** 2 + (y - 104) ** 2) / 4200)); p = mz(p, [255, 226, 160], .95 * su((9 - Math.hypot((x - 292) / .6, y - 98)) / 4)); }
      for (const [ox, oy, r, co] of O) { const d = Math.max(Math.abs(x - ox) * 1.15, Math.abs(y - oy)), rr = r; if (d < rr + 4) { const lu = .74 + .34 * ((ox - x) / rr) * (cual === 'casa' ? 1 : -1); p = mz(p, co.map(z => z * lu), su((rr + 4 - d) / 8) * .72); } }
      for (const [bx, by, r, al, co] of B) { const d = Math.hypot(x - bx, y - by); if (d < r + 1) p = mz(p, co, al * cl(r + 1 - d) * (d > r - 2 ? 1.3 : .8)); }
      const vi = Math.hypot((x - 160) / 200, (y - 90) / 128); return p.map(z => z * (1 - .34 * vi * vi)); };
    return decPixSK(320, 180, (x, y) => { const b = (REC_BAYER_SK[((y & 3) << 2) + (x & 3)] - .5) * 11; return base(x, y).map(v => rc13ClSK(Math.round((v + b) / 11) * 11, 0, 255)); }); }); }
/* el agujero de cerca: el suelo de piedra y barro, la boca y su canto */
function rc13HoyoPpSK(cx, cy, rx, ry) { return rc13CacheSK(['!hoyo', cx, cy, rx, ry].join(), () => decPixSK(320, 180, (x, y) => { const d = Math.hypot((x - cx) / rx, (y - cy) / ry), su0 = cy - ry * .9 - 20 + Math.abs(x - cx) * -.03, dth = REC_BAYER_SK[((y & 3) << 2) + (x & 3)] - .5; if (y < su0 + dth * 10) return null; if (d < 1) { const k = rc13ClSK(-(y - cy) / ry); return rc13MzSK([10, 8, 22], [46, 44, 92], k * .8 + dth * .1); }
    const gr = Math.sin(x * .09 + Math.sin(y * .21) * 2) * .5 + Math.sin(y * .5 + x * .03) * .5, a = Math.atan2(y - cy, x - cx), v = rc13ClSK(.36 + .2 * gr * .5 + (y - su0) / 120 + (d < 1.24 ? .3 * (1.24 - d) / .24 : 0) + dth * .2), R = [[42, 38, 76], [60, 54, 100], [84, 76, 126], [116, 108, 158], [160, 156, 204]]; let c = R[Math.floor(rc13ClSK(v, 0, .99) * 5)]; if (d < 1.055) c = y > cy ? [196, 200, 236] : [104, 100, 152]; return c; })); }

/* el cuadro: todo lo de ella en una rejilla de 320 × 180 */
function rc13PpPoseSK(cual, u, q, P) { const D = RC13_PP_SK[cual], C = D.cara(u, q), W6 = TAU * q / RC13_BUCLE_SK, cal = 1 - (C.quieta || 0), s = (n, f = 0) => Math.sin(n * W6 + f) * cal, S = { blobs: [], frascos: [], frente: [], anc: {}, suelo: null, q, desp: (D.desp || 0) * .8, mojada: D.moja, altoMedio: 50, bis: 20, alfa: 236 }, B = (x, y, rx, ry, a) => { S.blobs.push([x, y, rx, ry ?? rx, a || 0]); }, L = RC13_LUZPP_SK[D.fondo];
  S.tinte = { mul: L.mul, rim: L.rim }; S.brilla = L.brilla; const br = s(1) * .5, F = S.frente;
  const K = { cae: 0, abre: 0, lid: .1, lid2: 0, ce: 0, c: .2, ...C, refl: C.refl ? RC13_REFL_SK[C.refl] : null }, la = C.la || 0, pod = (ox, oy, tx, ty, r0, r1, sag = 0) => { const n = Math.max(3, Math.ceil(Math.hypot(tx - ox, ty - oy) / 4)), cx = (ox + tx) / 2, cy = (oy + ty) / 2 - sag; for (let i = 0; i <= n; i++) { const k = i / n, a = 1 - k, r = r0 + (r1 - r0) * k; B(a * a * ox + 2 * a * k * cx + k * k * tx, a * a * oy + 2 * a * k * cy + k * k * ty, r); } B(tx, ty, r1 + 1.6); };
  let hx, hy, Q;
  if (D.hoyo) { hx = 0; hy = 13 + br; const R0 = 31, ar = 9; S.base = x => Math.abs(x) < R0 ? -ar * Math.sqrt(1 - x * x / (R0 * R0)) : 0; S.xB = -36; S.anB = 72; S.altoB = 34; S.yB = -6;
    B(0, hy - 1, 43, 18); B(-1, hy + 7, 33, 16, la); B(-29, 8 + br, 17, 8.6); B(29, 8 + br, 17, 8.6); B(0, -9, 32, 12); B(0, 2, 29, 12);
    [[-27, 14, -.3, 1.5], [-9, 20, .08, 1.75], [-13, -1, .4, 1.35], [8, 2, -.2, 1.5]].forEach(([x, y, a, k], i) => S.frascos.push({ x: x + s(1, i) * .6, y: y + br, ang: a + s(1, i * 2) * .03, esc: k, nivel: rc13NivelSK(P.vacia, i, 4) }));
    Q = { hx, hy: hy + 2, rx: 36, ry: 20.5, sincabeza: true, antenas: [[13, 17, 11.5, .1], [31, 11.5, 11, .62]], ojo: 10.4, boca: [23, -1.5], wboca: 13, ala: [-9, 20], kh: 1.2, sinPelillos: 1 }; }
  else { hx = (C.adel || 0); hy = br - (C.baja || 0); B(hx, hy, 35, 21, la); B(hx - 3, hy - 9, 37, 21, la); B(-12, -34 + br * .5, 50, 24); B(-46, -40, 46, 26); B(-86, -50, 46, 28); B(30, -52, 40, 22); S.xB = -60; S.anB = 110; S.altoB = 70; S.yB = -56;
    const vv = D.llena ? 0 : P.vacia; [[-34, -24, .2, 2.2], [-58, -44, -.3, 2.5], [2, -44, .12, 2.1], [-14, -4, -.18, 1.5]].forEach(([x, y, a, k], i) => { if (D.fondo === 'te' && i === 3) return; S.frascos.push({ x: x + s(1, i) * .8, y: y + br, ang: a + s(1, i * 2) * .03, esc: k, nivel: rc13NivelSK(vv, i, 4) }); });
    Q = { hx, hy, rx: 34, ry: 22, sincabeza: true, antenas: [[8, 17, 13, .02], [27, 12, 12.5, .56]], ojo: 10.6, boca: [18, -5], wboca: 15, ala: [-9, 20], lazo: [12, -27], sinPelillos: 1 }; }
  K.fijo = K.fijo || cual === 'calla'; rc13CabezaSK(S, { ...P, desp: D.desp || 0, agua: 0, dedal: 0 }, { ...K, mira: K.mira }, { ...Q, la, B, s, hat: D.hat === 1 ? 'puesta' : null, sinLazo: !!D.hoyo });
  const nL = F.findIndex(f => f.q === 'lazo'); if (nL >= 0) F[nL].k = 1.7; for (const f of F) { if (f.q === 'ojo') { if (C.par) f.lid = 1; f.iris = C.iris; } if (f.q === 'mechon') { f.dx *= 1.25; f.dy *= 1.25; } if (f.q === 'boca') f.c = K.c * 1.6; if (f.q === 'marca') { f.w = 23; f.h = 5; f.y += 1.5; } }
  const top = rc13RotSK(Q.hx, Q.hy, la, -12, Q.ry + (D.hoyo ? 0 : 1)); S.anc.copa = top;
  if (D.dedal) F.push({ q: 'dedal', x: top[0], y: top[1] - .6, a: la + .1 + (C.ta || 0) + s(1) * .02, k: 2.7, posa: 1.3 });
  if (D.dedalMano) { const p = rc13ClSK(u / .26), k = rc13SuSK(p), x = 52, y = -15 + 3 * k - 3 * rc13TrSK(u, .6, .9) + s(1, 1) * .5; pod(30, -40, x - 1, y - 2, 11, 5, -4); F.push({ q: 'dedal', x, y: y + 2.5, a: .12, k: 2.7 }); }
  if (D.taza) { const x = 47, y = -8 + s(1, .6) * .7 + 7 * (C.tz || 0); pod(24, -52, x + 14, y - 10, 11, 4.6, -6); F.push({ q: 'tazon', x, y, a: -.03, k: 1.1 }); S.vapor = [x, y + 3]; }
  if (C.romana) { /* la esfera de la romana, abajo, en primer término: la aguja, por debajo de la raya */ F.push({ q: 'fn', f: Z => Z.caja(59, -14, .05, -16, 16, -16, 30, (a, b, x, y) => { const d = Math.hypot(a, b), M = [[84, 62, 48], [128, 98, 62], [176, 140, 86], [224, 190, 122], [250, 228, 174]], dth = REC_BAYER_SK[((y & 3) << 2) + (x & 3)] - .5; if (d > 15) return Math.abs(a) < 2.2 && b > 0 ? M[a < 0 ? 3 : 1] : null; if (d > 14.6) return [40, 28, 34]; if (d > 11.6) return M[Math.floor(rc13ClSK(.5 + (b - a) / 40 + dth * .2, 0, .99) * 5)]; if (d > 11.1) return [60, 44, 44]; const an = Math.atan2(a, b), t = -1.72 + .03 * Math.sin(W6 * 3), p = a * Math.sin(t) + b * Math.cos(t), k = Math.abs(a * Math.cos(t) - b * Math.sin(t)); if (d < 1.8) return [84, 62, 48]; if (p > 0 && p < 9.4 && k < (p < 7 ? .8 : 1.7 - (p - 7) * .6)) return [178, 40, 46]; if (d > 8.6 && Math.abs(Math.sin(an * 6)) < .13) return [104, 88, 92]; if (d > 8 && d < 11 && Math.abs(an) < .07) return [178, 40, 46]; return a + b > 4 ? [226, 214, 184] : [246, 238, 212]; }) }); pod(38, -48, 59, 16, 0.1, 0.1); }
  if (C.toca) { const h = S.anc.sombrero, k = C.toca, x = h[0] - 15, y = h[1] + 1.5; if (k > .05) pod(-36, 14, rc13LeSK(-38, x - 5, k), rc13LeSK(12, y + .5, k), 7, 3.6, -9 * k); }
  if (D.hat === 'peina') { /* se la quita: arriba, a un lado, y la peina con un dedo que no tiene */
    const O = rc13RotSK(Q.hx, Q.hy, la, ...Q.ala), a = rc13TrSK(u, .1, .3), b = rc13TrSK(u, .28, .46), Cx = [66, 0], x = O[0] + (Cx[0] - O[0]) * b + Math.sin(b * Math.PI) * 8, y = O[1] + 16 * a * (1 - b) + (Cx[1] - O[1]) * b + Math.sin(b * Math.PI) * 12, pe = rc13ClSK((u - .5) / .46), tz = pe * 4 % 1; const s0 = rc13TrSK(u, 0, .09), A0 = [-30 + 62 * b, 10 - b]; pod(...A0, rc13LeSK(A0[0], x - 20 * (1 - b) - 6 * b, s0), rc13LeSK(A0[1], y + 1 - 2.5 * b, s0), 8.5, 4.2, -8 * (1 - b) * s0); F.push({ q: 'chistera', x, y, a: .1 - .2 * a * (1 - b) - .12 * b, pelo: (D.desp + .25) * (1 - pe), k: 1.2 });
    if (u > .45) { const ex = rc13TrSK(u, .45, .52) * (1 - rc13TrSK(u, .96, 1)), tx = x - 14 + (Math.floor(pe * 4) % 2) * 8 + 6 * Math.sin(tz * Math.PI), ty = y + 32 - 25 * tz, px = rc13LeSK(40, tx, ex), py = rc13LeSK(5, ty, ex); F.push({ q: 'dedo', x: 34, y: 5, x2: px, y2: py, codo: -.1, ex }); if (pe > 0 && pe < 1) for (let i = 0; i < 5; i++) { const g = (tz + i * .21) % 1; F.push({ q: 'pizca', x: tx + 3 + g * 15 + i, y: ty - 1 + g * 9 - i, col: [170, 166, 200], al: 240 * (1 - g) }); } } }
  if (D.moja) for (let i = 0; i < 6; i++) { const f = (recHashSK(i, 91) + q / RC13_BUCLE_SK) % 1, x = -30 + recHashSK(i, 92) * 58, y = 14 - f * f * 56; F.push({ q: 'gota', x, y }); }
  return S; }
RC13_FRENTE_SK.dedo = (Z, f) => { if (f.ex < .03) return; const e = Z.e, L = Math.hypot(f.x2 - f.x, f.y2 - f.y), n = Math.ceil(L * e), cx = (f.x + f.x2) / 2 - (f.y2 - f.y) * f.codo, cy = (f.y + f.y2) / 2 + (f.x2 - f.x) * f.codo; for (const [r0, r1, k, dx, dy] of [[4, 2.6, 0, 0, 0], [3.5, 2.1, 2, 0, 0], [2.7, 1.5, 3, -.4, .4], [1.1, .7, 5, -1.1, .9]]) for (let i = k ? 0 : Math.ceil(n * .3); i <= n; i++) { const s = i / n, q = 1 - s, x = q * q * f.x + 2 * q * s * cx + s * s * f.x2 + dx * (1 - s * .4), y = q * q * f.y + 2 * q * s * cy + s * s * f.y2 + dy * (1 - s * .4), R = (r0 + (r1 - r0) * s) * e; for (let j = -Math.ceil(R); j <= R; j++) for (let m = -Math.ceil(R); m <= R; m++) if (j * j + m * m <= R * R) Z.set(Z.AX + x * e + m, Z.AY - y * e + j, k ? Z.G[k] : REC_COL_SK.borde, 249 * Math.min(1, .05 + s * 3.4)); } };
function rc13PpLienzoSK(cual, u, q, P, fijo) { const D = RC13_PP_SK[cual]; return rc13CacheSK((fijo ? '!' : '') + ['pp', cual, u.toFixed(3), q, P.vacia, P.habla || 0].join('|'), () => { const S = rc13PpPoseSK(cual, u, q, P), r = rc13RenderSK(S, 320, 180, D.X, D.Y, D.e), c = mk(320, 180), g = c.getContext('2d'), im = g.createImageData(320, 180); im.data.set(r.d); g.putImageData(im, 0, 0); return c; }, 260); }

/* EL PLANO. cual: igual | encajada | dieron | quita | amable | calla | quede | broma | cuidese. o: { t0 (cuándo empieza; de serie, su marca), u 0…1 (a mano), habla, vacia, dir (1 | −1: hacia dónde mira), a, pan, sube (px a 720), fondo } */
function rc13CaraSK(t, cual, o = {}) { const D = RC13_PP_SK[cual] || RC13_PP_SK.quede, id = RC13_PP_SK[cual] ? cual : 'quede', E = { SKENT, SKTAL, SKCAR, SKMEL }, t0 = o.t0 ?? E[D.mar[0]][D.mar[1]] - D.antes, n = Math.max(0, Math.floor((t - t0) * RC13_HZ_SK + 1e-6)), N = Math.round(D.dur * RC13_HZ_SK), u = o.u !== undefined ? Math.round(rc13ClSK(o.u) * N) / N : Math.min(1, n / N), q = n % RC13_BUCLE_SK, al = o.a ?? 1; if (al <= 0) return null;
  const P = { vacia: Math.round(20 * rc13ClSK(o.vacia ?? rc13VaciaSK(t))) / 20 }; if (o.habla ?? repHablaSK('recolectora', t)) P.habla = [1, 0, 1, 1, 0][Math.floor(t * 7) % 5] || undefined; const c = rc13PpLienzoSK(id, u, q, P), e = Math.max(1, Math.ceil(Math.max(H / 180, W / 320) - .01)), dir = o.dir ?? D.dir ?? 1, X = Math.round(W / 2 - 160 * e), Y = Math.round(H / 2 - 90 * e), px = Math.round((o.pan || 0) / 4) * e, py = Math.round((o.sube || 0) / 4) * e, fo = o.fondo || D.fondo;
  ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.imageSmoothingEnabled = false; ctx.globalAlpha = al; if (dir < 0) { ctx.translate(W, 0); ctx.scale(-1, 1); } const X2 = dir < 0 ? W - X - 320 * e : X; ctx.drawImage(rc13FondoPpSK(fo), X2, Y, 320 * e, 180 * e);
  const G = (x, y, w, h, col, a) => { if (a < .01) return; ctx.globalAlpha = al * Math.min(1, a); ctx.fillStyle = col; ctx.fillRect(X2 + Math.round(x) * e, Y + Math.round(y) * e, w * e, h * e); };
  if (D.hoyo) { ctx.drawImage(rc13HoyoPpSK(D.X, D.Y, Math.round(31 * D.e), Math.round(9 * D.e)), X2, Y, 320 * e, 180 * e); }
  const ap = D.cara(u, q).apaga || 0; if (ap) G(0, 0, 320, 180, 'rgb(14,10,26)', ap);
  /* motas: polvo de luz en casa; en el agua, van hacia el agujero */
  for (let i = 0; i < 14; i++) { const h = j => recHashSK(i, 50 + j), f = fo === 'hondo' ? (h(0) + t * (.05 + .05 * h(1))) % 1 : 0; let x, y; if (fo === 'hondo') { const a = h(2) * TAU + f * 5, r = 190 * (1 - f); x = D.X + Math.cos(a) * r; y = D.Y - 26 - 90 * (1 - f) * h(3) + Math.sin(a) * r * .2; } else { x = (h(0) * 340 + t * 5 * (h(1) - .4) + 3400) % 340 - 10; y = (h(2) * 200 - t * 4 * (.4 + h(1)) + 20000) % 200 - 10; } G(x, y, h(4) > .7 ? 2 : 1, h(4) > .7 ? 2 : 1, fo === 'hondo' || fo === 'orilla' ? (i % 3 ? 'rgb(126,232,214)' : 'rgb(186,166,255)') : 'rgb(255,220,160)', .2 + .5 * Math.abs(Math.sin(t * .9 + i * 2))); }
  ctx.globalAlpha = al; ctx.drawImage(c, X2 + px * dir, Y + py, 320 * e, 180 * e);
  if (D.taza) for (let i = 0; i < 9; i++) { const f = (t * .22 + i / 9) % 1, x = D.X + 47 * D.e + Math.sin(f * 6 + i * 2 + t * .5) * (3 + 9 * f), y = D.Y + 14 - f * 84; G(x - 3 - 3 * f, y, 6 + 6 * f, 3, 'rgb(255,244,226)', .17 * Math.sin(f * Math.PI)); }
  ctx.restore(); T0(); const pt = (x, y) => { const X3 = X + (D.X + x * D.e) * e; return [Math.round((dir < 0 ? W - X3 : X3) + px), Math.round(Y + (D.Y - y * D.e) * e + py)]; }; return { ojos: D.hoyo ? pt(32, 28) : pt(27, 23), boca: D.hoyo ? pt(23, 13) : pt(18, -5) }; }

/* =====================================================================
   7 · SU RETRATO, sin chistera y con el dedal, y LA CARGA
   ===================================================================== */
function rc13RetratoSK(o) { const k = 'rc13' + (o.boca ? 'b' : 'a') + (o.dedal ? 'd' : '') + (o.desp ? 'p' : ''), M = REC_RETRATO_SK; if (M[k]) return M[k]; const S = { blobs: [[0, -14, 30, 20, 0], [1, 10.5, 15.5, 12.6, -.08], [-3, 17, 11, 6, 0]], frascos: [{ x: -11, y: -8, ang: .25, esc: 1, nivel: o.vacio ? .15 : 1 }, { x: 9, y: -9, ang: -.2, esc: 1, nivel: o.vacio ? 0 : 1 }], frente: [], suelo: -2, q: 0, burbujas: 0, opaca: 0 }, B = (x, y, r) => S.blobs.push([x, y, r, r, 0]), dp = o.desp ? 1 : 0;
  [[5, 20, 7 - 3 * dp, 33], [11, 17, 16.5 + 1.5 * dp, 28 - 3 * dp]].forEach(([bx, by, tx, ty], i) => { rc13AntenaSK((x, y, r) => B(x, y, r), [bx, by], [tx, ty], (i ? -.3 : .3) * dp, 2.3, 1.9); B(tx, ty, 4.4); S.frente.push({ q: 'ojo', x: tx, y: ty, mx: .6, my: -.4, lid: .16, lid2: 0 }); });
  if (dp) for (const [x, y, dx, dy] of [[-10, 19, -5, 6], [-14, 12, -6, 3], [-3, 22, -1, 7]]) S.frente.push({ q: 'mechon', x, y, dx, dy, c: 1 }); if (o.dedal) S.frente.push({ q: 'dedal', x: -6, y: 22.5, a: .1, k: 1.75 }); S.frente.push({ q: 'boca', x: 9, y: 7, abre: o.boca ? 1 : 0, c: .6 }, { q: 'lazo', x: 5, y: -3, a: 0 });
  const w = 49, h = 54, d = rc13RenderSK(S, w, h, 20, 51, 1).d, g = []; for (let y = 0; y < h; y++) { const row = []; for (let x = 0; x < w; x++) { const i = (y * w + x) * 4; if (d[i + 3] < 30) { row.push('.'); continue; } const id = (d[i] >> 2) + '_' + (d[i + 1] >> 2) + '_' + (d[i + 2] >> 2); let ch = M.idx[id]; if (!ch) { ch = M.idx[id] = 'c' + (M.n++); M.pal[ch] = [d[i], d[i + 1], d[i + 2], Math.max(210, d[i + 3])]; } row.push(ch); } g.push(row); } return M[k] = g; }
if (typeof ELENCO !== 'undefined' && ELENCO.recolectora) { const con = ELENCO.recolectora.frame; ELENCO.recolectora.frame = function (o = {}) { return o.sin ? rc13RetratoSK(o) : con.call(this, o); }; }
/* cada línea suya, con lo que lleva puesto en ese momento */
if (typeof DLG !== 'undefined') for (const d of DLG) if (d.who === 'recolectora' && d.face !== false && chisteraSK(d.t) !== 'puesta') d.face = { ...d.face, sin: 1, ...(dedalSK(d.t) === 'recolectora' ? { dedal: 1 } : {}), ...(d.t < SKENT.END ? { desp: 1 } : {}), ...(d.t > SKTAL.quita ? { vacio: 1 } : {}) };
function rc13CargaSK() { for (const f of ['casa', 'hondo', 'orilla', 'te', 'alcoba']) rc13FondoPpSK(f); for (const k in RC13_PP_SK) { const D = RC13_PP_SK[k]; if (D.hoyo) rc13HoyoPpSK(D.X, D.Y, Math.round(31 * D.e), Math.round(9 * D.e)); /* dos cuadros de cada uno: que el primero en pantalla no pague el arranque */ for (const u of [0, .5]) rc13PpLienzoSK(k, u, 0, { vacia: .8 }); } }
if (typeof LOAD_SK !== 'undefined') LOAD_SK.push(['Quitándole la chistera…', () => rc13CargaSK()]);
