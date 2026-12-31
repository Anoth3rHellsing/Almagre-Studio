/* =====================================================================
   SKI · CAPÍTULO 8 «LA FACTURA» · 60_salto.js · ESCENA 9 · EL SIGUIENTE SALTO (SKSAL) · segunda vuelta
   Los tres se van delante de los nueve Huecos. «¿Listo?» (nadie se lo había preguntado). Ganga, en alto: la hoja da la nota y la luz de la nave, que era de
   hielo, prende en los nueve. El suelo brilla en verde y, cuando Grímr dice «Se anota.», se vuelve de oro. El suelo se cae a trozos y los deja en tres islas
   de tabla; SKI no espera a caerse: SALTA él. Brusca va detrás (masca). Pliego va detrás (grita). El agujero desde arriba, el túnel, y los tres juntos.
   sceneSaltoSK(t) · sitEstSalSK (el estado) · sitSalPlanosSK (los planos) · sitTunelSK (la caída, en 2D: cenital → los dos → SKI → los tres)
   Las poses nuevas de SKI (alzaGanga, enAlto, alViento, tomaImpulso, saltaPie, vuela, caeAbierto, caePicado) y la luz (aire8SK…) son de 11_salto8.js.
   ===================================================================== */
const SAL_VERDE_SK = [140, 255, 190], SAL_ORO_SK = [255, 176, 70];
/* cuánto oro hay ya en la luz (0 verde … 1 oro): entra con «Se anota.» */
const salOroSK = t => sm(sitTSK(t, SKSAL.seanota + .5, SKSAL.seanota + 1.9));
const salLuzColSK = t => { const k = Math.round(salOroSK(t) * 12) / 12; return SAL_VERDE_SK.map((v, i) => Math.round(lerp(v, SAL_ORO_SK[i], k))); };
/* el destello de Ganga al dar la nota (0…1…, y se queda en un rescoldo) */
const salDestelloSK = t => { const e = t - SKSAL.nota - .95; return e < 0 ? 0 : e < .12 ? e / .12 : .22 + .78 * Math.exp(-(e - .12) * 2.2); };
const sitBajaSK = () => SKSAL.depie;
function sitEstSalSK(t) { const Z = SKSAL, Q = SIT_SK, S = Q.salto, tb = sitBajaSK(), st = { huecos: true, runa: { colgada: true }, pelusas: { esconde: Z.brilla }, corro: {} };
  const verde = salLuzColSK(t), kb = sitTSK(t, Z.brilla, Z.brilla + 1.6), abajo = kb > .01 ? { col: verde, a: .25 + .6 * kb, lado: 'abajo' } : null;
  /* SKI: sentado, baja, se va delante de los nueve; ¿Listo? (quieto); el diálogo corto; desenvaina, la alza; el viento; y salta */
  const s = { x: Q.borde[0], z: Q.borde[1], y: Q.Y, dir: -1, anim: 'sentadoBalda', expr: 'risa' }, ti = tb + 1.6, lle = ti + (Q.baja[0] - S.ski[0]) / 82;
  if (sitEnSK(t, tb, ti)) { s.anim = 'bajaBalda'; s.u = sitTSK(t, tb, tb + 1.5); s.x = Q.baja[0]; s.z = Q.baja[1]; s.y = typeof skiBajaYSK === 'function' ? skiBajaYSK(s.u, Q.Y) : Q.Y * (1 - s.u); s.dir = 1; delete s.expr; }
  else if (t >= ti) { const u = sitTSK(t, ti, lle); s.y = 0; delete s.expr; s.x = lerp(Q.baja[0], S.ski[0], u); s.z = lerp(Q.baja[1], S.ski[1], Math.min(1, u * 2)); s.dir = u < 1 ? -1 : 1; s.anim = u < 1 ? 'andar' : 'reposo';
    if (sitEnSK(t, Z.quieto, Z.quehay)) { s.anim = 'listo'; s.t0 = Z.quieto; }
    else if (sitEnSK(t, Z.quehay, Z.desenvaina)) s.expr = t < Z.peligro ? 'neutro' : t < Z.cual ? 'alarma' : t < Z.comoencasa ? 'neutro' : 'risa';
    else if (sitEnSK(t, Z.desenvaina, Z.nota)) { s.anim = 'desenvaina'; s.u = sitTSK(t, Z.desenvaina, Z.desenvaina + 1.15); }
    else if (sitEnSK(t, Z.nota, Z.nota + 1.05)) { s.anim = 'alzaGanga'; s.u = sitTSK(t, Z.nota, Z.nota + 1.0); }
    else if (sitEnSK(t, Z.nota, Z.brilla)) { s.anim = 'enAlto'; s.t0 = Z.nota; }
    else if (sitEnSK(t, Z.brilla, Z.salta)) { s.anim = 'alViento'; s.t0 = Z.brilla; s.expr = t < Z.deverdad ? 'abajo' : t < Z.seanota ? 'neutro' : t < Z.seanotaE ? 'arriba' : t < Z.abre + .9 ? 'abajo' : 'risa'; if (t > Z.deverdad && Math.floor(t * 9) % 31 === 0) s.expr = 'parpadeo'; }
    else if (t >= Z.salta) { const e = t - Z.salta; if (e < .36) { s.anim = 'tomaImpulso'; s.u = e / .34; }
      else { const v = (e - .36) / 1.14; s.anim = v < .5 ? 'saltaPie' : 'vuela'; s.u = v / .5; s.t0 = Z.salta; s.y = 38 * Math.sin(Math.min(1, v) * 2.1); s.z = S.ski[1] - 290 * v; s.x = S.ski[0] + 10 * v; s.sombra = false; } } }
  if (sitEnSK(t, Z.seanota + .4, Z.abre)) s.runas = .9 * sitTSK(t, Z.seanota + .4, Z.seanota + 1.4);   /* las runas de la máscara: es Grímr, que lo firma */
  st.ski = s;
  /* Brusca: tumbada; se levanta, su lametón de despedida; una pelusa se le sube al lomo; va a su sitio, pasando por detrás de él; salta sin dejar de mascar */
  const b = { x: Q.brusca[0], z: Q.brusca[1], y: 0, dir: -1, anim: 'tumbada' }, tb2 = Z.brusca;
  if (sitEnSK(t, tb2, tb2 + 1.5)) { b.anim = 'lameton'; b.t0 = tb2; }
  else if (t >= tb2 + 1.5) { const u = sitTSK(t, tb2 + 1.5, tb2 + 4.6); b.x = lerp(Q.brusca[0], S.brusca[0], u); b.z = lerp(Q.brusca[1], S.brusca[1], u); b.anim = u < 1 ? 'andar' : t > Z.abre + .9 ? 'mirar' : t > Z.brilla ? 'olfatea' : 'reposo'; }
  if (t >= tb2 + 1.05) b.pelusa = { tam: 1, sem: 61 };
  st.brusca = b;
  st.corro = { adios: tb2 + .2, falta: t >= tb2 + 1.05 ? 0 : -1, esconde: Z.brilla - .4 };
  /* Pliego: se va a su sitio a saltitos; guarda los dos contratos; mira la luz; tiembla cuando se abre el suelo; y salta, porque los otros han saltado */
  const p = { x: Q.pliego[0], z: Q.pliego[1], y: 0, dir: 1, anim: 'reposo' }, tp = tb + .2;
  if (t >= tp) { const u = sitTSK(t, tp, tp + 3.2); p.x = lerp(Q.pliego[0], S.pliego[0], u); p.z = lerp(Q.pliego[1], S.pliego[1], u); if (u < 1) { p.anim = 'andar'; p.dir = -1; } }
  if (sitEnSK(t, Z.contratos, Z.contratos + 1.5)) { p.anim = 'guardaDos'; p.t0 = Z.contratos; }
  else if (sitEnSK(t, Z.contratos + 1.5, Z.listo)) p.anim = 'cerrado';
  else if (sitEnSK(t, Z.brilla, Z.abre)) { p.anim = t < Z.deverdad ? 'asustado' : 'reposo'; p.t0 = Z.brilla; }
  else if (t >= Z.abre) p.anim = 'tiembla';
  if (t >= Z.salta) { const f = (q, d, h, dz) => { const e = t - Z.salta - d; if (e <= 0) return; const v = e / 1.05; q.y = h * Math.sin(v * 2.4); q.z -= dz * v; q.sombra = false; };
    f(b, .5, 84, 110); f(p, .64, 70, 90); if (t > Z.salta + .4) { b.anim = 'topetazo'; b.t0 = Z.salta + .4; } if (t > Z.salta + .5) { p.anim = 'asustado'; p.t0 = Z.salta + .5; } }
  st.pliego = p;
  /* la luz: de abajo (verde y luego oro) y el destello de Ganga */
  const de = salDestelloSK(t);
  for (const q of [s, b, p]) if (abajo) { q.borde = [{ col: [200, 224, 255], a: .3, lado: 'arriba' }, abajo]; q.luz = 1; }
  if (de > .03 && !abajo) { s.borde = [{ col: [255, 246, 214], a: .5 + .5 * de, lado: 'arriba' }]; }
  /* los nueve: el canto se les enciende de izquierda a derecha con el destello y se les queda el color del suelo */
  st.hueco = {}; for (let i = 0; i < 9; i++) { const d = Math.abs(i - 6.5) * .07, e = t - Z.nota - 1 - d, k = e < 0 ? 0 : clamp(e / .1) * (.35 + .65 * Math.exp(-e * 1.3)); if (k > .02 || kb > .02) st.hueco[i] = { borde: [{ col: kb > .3 ? verde : [255, 240, 200], a: Math.max(k, .75 * kb), lado: kb > .3 ? 'abajo' : 'der' }] }; }
  st.extra = (put_, tt, D, R) => {
    aire8SK(put_, 1649, -110, 215, 520, kb > .02 ? mixc([96, 124, 190], verde, .55 * kb).map(Math.round) : [96, 124, 190], .5, 230);   /* detrás de los nueve: sus siluetas se leen */
    aire8SK(put_, 1556, -110, 70, 420, kb > .02 ? mixc([70, 92, 150], verde, .6 * kb).map(Math.round) : [70, 92, 150], .42 + .25 * kb, 150);        /* y debajo de la balda, detrás de los tres */
    if (de > .02) aire8SK(put_, 1470, S.ski[0], 235, 150 + 420 * de, [255, 240, 205], .75 * de);
    if (kb > .01) put_(1500, () => salGradoSK(t, kb));   /* detrás de los tres: ellos se quedan con sus colores y el canto de oro */
    if (typeof domBrillaSK === 'function') R.brilla = domBrillaSK((z, f) => put_(z, () => { if (!lca) return f(); lca.save(); lca.globalAlpha = .3; try { f(); } finally { lca.restore(); } }), tt, { x: S.c[0], z: S.c[1], R: 205, col: verde, durAbre: 2.2, zPutHaz: 1474, cae: Z.salta + 1.1, motas: 46, quedan: [[S.ski[0], S.ski[1], 34], [S.brusca[0], S.brusca[1], 48], [S.pliego[0], S.pliego[1], 32]] }); };
  return st; }
let SIT_SAL_K_SK = null;
function sitSalPlanosSK() { const Z = SKSAL; return SIT_SAL_K_SK || (SIT_SAL_K_SK = [
  [Z.A, 'baja', 1.02], [Z.brusca + .1, 'brusca', 1.04], [Z.contratos - .1, 'pliS', 1.04], [Z.listo - .3, 'nueve', 1.03], [Z.quieto - .1, 'mascara', 1],
  [Z.quehay - .05, 'skiB', 1.03], [Z.peligro - .05, 'losNueve', 1], [Z.cual - .05, 'skiB', 1.05], [Z.todos - .05, 'heroeL', 1.03], [Z.comoencasa - .05, 'cara', 1.05],
  [Z.desenvaina - .1, 'mano', 1.05], [Z.nota - .02, 'heroe', 1], [Z.brilla, 'botas', 1.05], [Z.brilla + 1.15, 'miran', 1.03], [Z.deverdad - .1, 'intimo', 1],
  [Z.seanota - .05, 'runas', 1], [Z.abre, 'tablas', 1.06], [Z.abre + .95, 'islas', 1], [Z.salta, 'salto', 1], [Z.cae, 'tunel', 1]]); }
const SAL_X_SK = SIT_SK.salto.ski[0];
const SIT_SAL_CAM_SK = {
  baja: (t, P) => [lerp(170, 60, sm(sitTSK(t, SKSAL.depie + 1.3, P.b))), 1520, 2.3, -112, 30, 800, -100], brusca: (t, P) => { const b = lerp(330, 250, sm(sitTSK(t, P.a + 1.4, P.b))); return [b - 12, 1410, 3.4, -44, 50, 1040, -40]; }, pliS: [-228, 1455, 4.0, -45, 40, 1100, -34],
  nueve: [SAL_X_SK, 1452, 2.0, 0, 262, 860, -20], heroeL: [SAL_X_SK, 1452, 2.05, 0, 280, 850, -14],
  heroe: (t, P) => [SAL_X_SK + 6, 1452, lerp(2.5, 3.15, sm(P.u)), 0, lerp(300, 336, sm(P.u)), 850, -12],
  mascara: (t, P) => [SAL_X_SK, 1452, lerp(4.4, 8.6, sm(P.u)), -122, lerp(-20, 0, P.u), 1080, -96], skiB: [SAL_X_SK, 1452, 3.6, -100, 0, 1000, -56, -150], cara: [SAL_X_SK, 1452, 6.4, -120, -30, 1130, -92, 60],
  losNueve: (t, P) => [lerp(-560, -330, sm(P.u)), 1622, 3.5, -232, -40, 1000, -170], mano: [SAL_X_SK + 4, 1452, 9, -72, 30, 1180, -66], botas: [SAL_X_SK + 4, 1452, 8.4, -10, 120, 1180, -24], miran: [SAL_X_SK, 1452, 2.7, -60, 70, 900, -60],
  intimo: (t, P) => { const u = sm(P.u); return [SAL_X_SK, 1452, lerp(3.9, 4.5, u), -112, lerp(10, 20, u), 1235, -70, lerp(-300, -330, u)]; },
  runas: (t, P) => [SAL_X_SK, 1452, lerp(8.2, 10.4, sm(P.u)), -120, -40, 1200, -112], tablas: [SAL_X_SK, 1452, 5.2, 0, 90, 1130, -62],
  islas: (t, P) => [SAL_X_SK, 1450, lerp(2.0, 2.9, sm(P.u)), -40, lerp(70, 110, P.u), 700, lerp(-210, -120, sm(P.u))],
  salto: (t, P) => [SAL_X_SK + 8, 1452, 2.5, 0, lerp(306, 330, P.u), 800, lerp(-10, -84, sm(sitTSK(P.u, .25, 1)))] };
const SIT_SAL_POS_SK = { brusca: .7, pliS: .7 };
/* ---------- LA CAÍDA, en 2D ---------- */
const SAL_LIT_SK = new WeakMap();
/* el sprite con la luz de abajo puesta (para girarlo y escalarlo a gusto) */
function salLitSK(c) { let m = SAL_LIT_SK.get(c); if (m) return m; m = mk(c.width, c.height); const g = m.getContext('2d'); g.drawImage(c, 0, 0);
  const tin = (lado, col, a) => { const q = mk(c.width, c.height), h = q.getContext('2d'); h.drawImage(repBordeSK(c, lado), 0, 0); h.globalCompositeOperation = 'source-in'; h.fillStyle = col; h.fillRect(0, 0, c.width, c.height); g.globalAlpha = a; g.drawImage(q, 0, 0); };
  tin('abajo', 'rgb(255,220,140)', .8); tin('der', 'rgb(255,240,200)', .4); g.globalAlpha = 1; g.globalCompositeOperation = 'source-atop'; const gr = g.createLinearGradient(0, 0, 0, c.height); gr.addColorStop(0, 'rgba(255,214,140,0)'); gr.addColorStop(1, 'rgba(255,214,140,.3)'); g.fillStyle = gr; g.fillRect(0, 0, c.width, c.height);
  SAL_LIT_SK.set(c, m); return m; }
/* un personaje suelto: centro (x, y) en fracción de pantalla, e px por píxel de dibujo a 720, rot, flip */
function salFigSK(id, f, x, y, e, rot = 0, flip = false, a = 1) { const c = elencoCanvas(id, f), m = salLitSK(c), k = e * H / 720, cy = id === 'ski4' ? 62 : c.height * .55, cx = (c.foot ?? c.width / 2) + .5;
  ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.imageSmoothingEnabled = false; ctx.globalAlpha = a; ctx.translate(x * W, y * H); ctx.rotate(rot); ctx.scale(flip ? -k : k, k); ctx.drawImage(m, -cx, -cy); ctx.restore(); T0(); }
function salSkiFSK(t, anim, i, expr) { const E = skiEstadoSK(t), f = { vista: 'tres4', anim, i, espada: 'ganga', sk8Templada: 1, lazo: Math.floor(t * 7) % 6 / 6, parches: 'pecho,brazo' }; for (const p of E.parches) if (p !== 'pecho' && p !== 'brazo') f[p] = 1; if (expr) f.expr = expr; return f; }
const SAL_BRU_SK = ['hundirse'], salCicloSK = (t, n, T) => Math.floor(t / T) % n;
/* el suelo de la nave visto desde arriba, con el agujero (se pinta una vez, a 640 × 360 y con el agujero en el centro) */
function salSueloSK() { if (LUZ8_SK.suelo) return LUZ8_SK.suelo; const w = 640, h = 360, R0 = 84;
  return (LUZ8_SK.suelo = decPixSK(w, h, (x, y) => { const fila = Math.floor((y + 4) / 14), dx = x - w / 2, off = hsh(fila, 7) * 90, tab = Math.floor((x + off) / 92), jx = ((x + off) % 92 + 92) % 92, jy = ((y + 4) % 14 + 14) % 14;
    const borde = R0 + 26 * (hsh(fila, 11) - .35) + (Math.abs(dx) > 0 ? 9 * (hsh(fila, dx > 0 ? 3 : 5) - .5) : 0), cyf = (fila * 14 + 3) - h / 2, medio = Math.sqrt(Math.max(0, borde * borde - cyf * cyf)); if (Math.abs(cyf) < borde && Math.abs(dx) < medio) return null;
    const d = Math.hypot(dx, y - h / 2) - R0, luz = Math.exp(-Math.max(0, d) / 62), v = hsh(tab, fila + 40) * .22 + FBM(x * .02, y * .2, 2) * .3; let c = mixc([30, 34, 52], [72, 78, 104], v + .1);
    if (jy === 0 || jx === 0) c = mixc([10, 10, 18], [255, 214, 130], .75 * luz); else if (jy === 1) c = shc(c, .14); else if (jy === 13) c = shc(c, -.2); if ((jx === 3 || jx === 89) && (jy === 4 || jy === 9)) c = [16, 16, 26];
    if (Math.abs(cyf) < borde + 14 && Math.abs(Math.abs(dx) - medio) < 3) c = [255, 232, 170];
    return mixc(c, [255, 206, 120], .62 * luz * (.7 + .3 * hsh(x >> 1, y >> 1))).map(Math.round); })); }
function sitTunelSK(t, t0) { const Z = SKSAL, a = t - t0, P = [1.75, 3.0, 4.5], dur = Math.max(.6, Z.END - t0), S = U; let foco = [.5, .5];
  if (a < P[0]) { /* 1 · DESDE ARRIBA: el agujero y los tres, que se van para abajo. La cámara se tira detrás */
    const u = a / P[0], v = u * u * (3 - 2 * u); domTunelSK(t, t0 - .4, { dur: dur + 2, vel: .55 });
    const z = lerp(1.16, 3.5, Math.pow(u, 2.1)), im = salSueloSK(), k = z * H / 360, gi = .05 + .1 * u; ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0);
    /* la sombra del canto, dentro del pozo */ const g = ctx.createRadialGradient(W / 2, H / 2, 40 * k, W / 2, H / 2, 96 * k); g.addColorStop(0, 'rgba(60,36,20,0)'); g.addColorStop(1, 'rgba(60,36,20,.55)'); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
    ctx.imageSmoothingEnabled = false; ctx.translate(W / 2, H / 2); ctx.rotate(gi); ctx.scale(k, k); ctx.drawImage(im, -320, -180); ctx.restore(); T0();
    /* tablas que caen con ellos */
    for (let i = 0; i < 16; i++) { const h = q => hsh(i, q + 300), an = h(1) * TAU, e = clamp((a - h(2) * .7) / 1.2), r = lerp(.3, .05, sm(e)) * z / 1.6, sz = lerp(1.5, .25, e) * H / 720; if (e >= 1) continue; ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.translate(W / 2 + Math.cos(an) * r * H, H / 2 + Math.sin(an) * r * H); ctx.rotate(h(3) * 6 + a * (h(4) - .5) * 9); ctx.fillStyle = 'rgb(58,48,52)'; ctx.fillRect(-46 * sz, -7 * sz, 92 * sz, 14 * sz); ctx.fillStyle = 'rgb(255,214,140)'; ctx.fillRect(-46 * sz, 5 * sz, 92 * sz, 2 * sz); ctx.restore(); }
    T0(); const e1 = lerp(4.8, 1.5, sm(u)); foco = [.5, .5];
    salFigSK('pliego', { anim: 'asustado', i: salCicloSK(t, REP_ANIM_SK.pliego.asustado.length, .1) }, .5 - .13 * lerp(1.1, .8, u), .5 - .1, e1 * .85, -.5 - a * 1.6);
    salFigSK('brusca', { anim: 'masticar', i: salCicloSK(t, REP_ANIM_SK.brusca.masticar.length, .14) }, .5 + .14 * lerp(1.2, .8, u), .5 + .07, e1 * .85, .35 + a * .7);
    salFigSK('ski4', salSkiFSK(t, 'caeAbierto', salCicloSK(t, 8, .09)), .5 - .015, .5 + .02 * Math.sin(a * 3), e1, -.25 + a * .35); }
  else if (a < P[1]) { /* 2 · Brusca masca. La pelusa del lomo se entera ahora. Pliego grita */
    const e = a - P[0]; domTunelSK(t, t0 - .4, { dur: dur + 2, vel: .8, cx: .62, cy: .3 }); foco = [.62, .3];
    const bx = .31 + .02 * Math.sin(e * 3), by = .58 + .03 * Math.sin(e * 5), br = .16 + .12 * Math.sin(e * 2.2), be = 7.6;
    salFigSK('brusca', { anim: 'masticar', i: salCicloSK(t, REP_ANIM_SK.brusca.masticar.length, .16) }, bx, by, be, br);
    { const fb = { anim: 'masticar', i: 0 }, c = elencoCanvas('brusca', fb), L = sk8LomoSK(fb), sue = ELENCO.brusca.suelo ?? c.height - 1, lx = L[0] * be, ly = (sue + 1 - L[1] - c.height * .55) * be, qx = (bx - .5) * W / S + lx * Math.cos(br) - ly * Math.sin(br), qy = (by - .5) * H / S + lx * Math.sin(br) + ly * Math.cos(br);
      camSet(cEnc(0, 1000, 1, 0, 0, 0, 0)); huePelusaSK((z, f_) => f_(), t, qx, 1000, { tam: 2, sem: 61, y: -qy - 4 + 5 * Math.abs(Math.sin(e * 9)), k: 2.9, ojos: 's', mira: 1, sombra: false, osc: 0 }); }
    salFigSK('pliego', { anim: 'asustado', i: salCicloSK(t, REP_ANIM_SK.pliego.asustado.length, .08) }, .77 + .012 * Math.sin(e * 30), lerp(.2, .72, sm(e / 1.25)), 5.6, -.3 + .5 * Math.sin(e * 4));
    for (let i = 0; i < 5; i++) { const h = q => hsh(i, q + 330), y = ((h(1) + 1 - e * (.8 + h(2))) % 1 + 1) % 1; ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.translate((.55 + .42 * h(3)) * W, y * H); ctx.rotate(h(4) * 6 + e * 5 * (h(5) - .5)); ctx.scale(1, .5 + .5 * Math.abs(Math.sin(e * 6 + i))); const q = H / 720; ctx.fillStyle = 'rgb(150,124,80)'; ctx.fillRect(-19 * q, -26 * q, 38 * q, 52 * q); ctx.fillStyle = 'rgb(244,232,196)'; ctx.fillRect(-17 * q, -24 * q, 34 * q, 48 * q); ctx.fillStyle = 'rgb(120,96,70)'; for (let l = 0; l < 5; l++) ctx.fillRect(-12 * q, (-17 + l * 8) * q, (15 + 9 * h(l + 9)) * q, 2.4 * q); ctx.restore(); } T0(); }
  else if (a < P[2]) { /* 3 · SKI, entero, con la capa arriba: se ríe */
    const e = a - P[1], u = e / (P[2] - P[1]); domTunelSK(t, t0 - .4, { dur: dur + 2, vel: .8, cx: .42, cy: .3 }); foco = [.42, .3];
    rayos8SK(W * .44, H * .36, W * .7, [255, 214, 130], .5, t, 12, .3);
    salFigSK('ski4', salSkiFSK(t, 'caeAbierto', salCicloSK(t, 8, .1), sitEnSK(e, .5, .62) ? 'parpadeo' : 'risa'), lerp(.47, .52, u), lerp(.6, .55, sm(u)) + .012 * Math.sin(e * 6), lerp(6.2, 7.6, sm(u)), -.16 + .14 * Math.sin(e * 1.8)); }
  else { /* 4 · los tres, juntos, hacia la luz: SKI de punta, Ganga por delante */
    const e = a - P[2], D4 = dur - P[2], u = clamp(e / D4), v = Math.pow(u, 1.7), k = lerp(1, .1, v), cx = lerp(.36, .5, v), cy = lerp(.36, .5, v); domTunelSK(t, t0 - .4, { dur: dur + 2, vel: 1.15 }); foco = [.5, .5];
    const G = [255, 236, 180]; ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalCompositeOperation = 'lighter'; ctx.drawImage(blob8SK(G), cx * W - 420 * k * S, cy * H - 420 * k * S, 840 * k * S, 840 * k * S); ctx.restore(); T0();
    salFigSK('pliego', { anim: 'tiembla', i: salCicloSK(t, 6, .07) }, cx - .2 * k, cy - .16 * k + .01 * Math.sin(e * 7), 5 * k, -.35 + .2 * Math.sin(e * 3));
    salFigSK('brusca', { anim: 'masticar', i: salCicloSK(t, REP_ANIM_SK.brusca.masticar.length, .14) }, cx - .04 * k, cy + .27 * k + .012 * Math.sin(e * 5), 5 * k, .32 + .08 * Math.sin(e * 2.6));
    salFigSK('ski4', salSkiFSK(t, 'caePicado', salCicloSK(t, 6, .08)), cx + .15 * k, cy + .02 * k, 6.4 * k, .22 + .06 * Math.sin(e * 3)); }
  tinte8SK([255, 200, 110], .16, 1); }
/* el túnel de siempre, en crudo */
function domTunelSK(t, t0, o) { if (typeof domCaidaSK === 'function') domCaidaSK(t, t0, { ...o, flores: false }); else fill('rgb(250,248,240)'); }
/* el grado de color: la nave, de hielo, se oscurece por arriba para que mande la luz del suelo; y con el oro, el azul se apaga (multiplica) */
function salGradoSK(t, kb) { const o = salOroSK(t), c = mixc(mixc([255, 255, 255], [206, 236, 226], kb), [255, 202, 138], o * .92), d = mixc([255, 255, 255], mixc([96, 132, 150], [120, 78, 70], o), .8 * kb);
  ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalCompositeOperation = 'multiply'; const g = ctx.createLinearGradient(0, 0, 0, H); g.addColorStop(0, cssc(d)); g.addColorStop(.6, cssc(c)); g.addColorStop(1, cssc(c)); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H); ctx.restore(); T0(); }
function sceneSaltoSK(t) { const Z = SKSAL, P = sitPlanoSK(t, sitSalPlanosSK()), n = P.n; SHX = 0; SHY = 0;
  if (n === 'tunel') sitTunelSK(t, Z.cae);
  else { const st = sitEstSalSK(t), tie = sitEnSK(t, Z.abre, Z.salta) ? 2.2 : sitEnSK(t, Z.brilla, Z.abre) ? .5 : 0;
    if (n === 'botas' || n === 'tablas' || n === 'mano') { st.corro = null; st.pelusas = false; }
    const cam = sitCamSK(t, P, SIT_SAL_CAM_SK, { tiembla: tie }), de = salDestelloSK(t), col = salLuzColSK(t), R = sitNaveSK(t, cam, st, { vista: 'balda', lampara: .5, rendija: .4 }), kb = R.brilla ? R.brilla.k : 0;
    /* la hoja: el destello y sus rayos */
    if (de > .05 && (n === 'heroe') && R.ski && R.ski.punta) { const p = toPx(PJ(R.ski.punta[0], -R.ski.punta[1], R.ski.punta[2])); rayos8SK(p[0], p[1], H * (.35 + .75 * de), [255, 216, 140], .85 * de, t, 16, .25);
      ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.fillStyle = `rgba(255,255,244,${de})`; const l = H * .16 * de, w = Math.max(2, H * .006); ctx.fillRect(p[0] - l, p[1] - w / 2, l * 2, w); ctx.fillRect(p[0] - w / 2, p[1] - l, w, l * 2); ctx.restore(); T0(); }
    if (kb > .02) { tinte8SK(col, .08 * kb, .5); }
    if (n === 'salto') { const e = t - Z.salta; tinte8SK(col, .16 * sm(e / 1.2), 1); fadeTo('#fff', Math.pow(sitTSK(t, Z.cae - .22, Z.cae), 2)); }
    if (n === 'mascara') sitFocoSK(R.ski && R.ski.cara, .5 * sitTSK(t, P.a, P.a + 1.4), .6); }
  POS.ski = POS.grimr = POS.recolectora = POS.pliego = H * (SIT_SAL_POS_SK[n] ?? .3);
  if (n === 'tunel') { fadeTo('#fff', 1 - sitTSK(t, Z.cae, Z.cae + .22)); fadeTo('#fff', Math.pow(sitTSK(t, Z.END - .7, Z.END - .1), 2)); } }
