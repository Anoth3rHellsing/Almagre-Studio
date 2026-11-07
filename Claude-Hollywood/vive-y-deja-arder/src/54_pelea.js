/* =====================================================================
   VIVE Y DEJA ARDER · LA PELEA DE JEFE (agente E): las tres fases y el HUD
   FASE 1 · LO QUE QUEMA (OCFU1, la plaza nevada de noche): el Incendio agarra un puesto; la cadena de regalos hasta Caudal; la fuente se
        derrite; los tres cubetazos de Rosa; los golpes de Ramiro (pretil, ¡PAF!, ¡PUM!, la rama, la rueda, ¡ZAS!, el barrido, la bola de
        fuego, el combo); se encoge; el Barón sopla (¡PFFF!) y el Incendio pasa la torre del reloj; mira hacia el parque y se va.
   FASE 2 · EL CALOR (OCFU2, el estanque helado de noche): Ramiro corre por el hielo; el gigante lo sigue, el hielo cruje bajo cada paso y
        se abre en el lado fino, junto al pantalán; el TSSSS; la cerilla sale girando de la nube; el paraguas de Lina; Ramiro salta.
   FASE 3 · EL AIRE (OCFU3, el mismo estanque): el duelo del pato empapado contra la cerilla; la fedora que vuelve ardiendo; la venda; los
        juncos; la patada al junco; Caudal abre la puerta, el golpe de ala a cámara lenta, ¡CLONC!, la nieve.
   hudOC(t): las bandas «¡CUIDADO! JEFE» y el termómetro del jefe SOLO entre OCNOC.cuidado y OCFU3.nieve + 2.
   Las cosas del agente A (incendioOC, puestoOC, cuboOC…) se llaman siempre protegidas con typeof: este archivo construye sin ellas.
   Todo es función de t: las tablas de abajo son la coreografía (marcas de 07_dialogos.js). Ayudas propias con «Pe…OC».
   ===================================================================== */
LOAD_MO.push(['Encendiendo la pelea…', () => { if (typeof PZX !== 'undefined' && !PZX.cob) plazaPaint(); plazaNievePaint(); if (typeof EQX !== 'undefined' && !EQX.ice) estanquePaint(); }]);
/* ---------- ayudas de la pelea ---------- */
/* claves suaves: [[t, valor | [valores]]…] */
function curvaPeOC(K, t) { if (t <= K[0][0]) return K[0][1]; for (let i = 0; i < K.length - 1; i++) { const [a, va] = K[i], [b, vb] = K[i + 1]; if (t < b) { const u = sm((t - a) / (b - a)); return Array.isArray(va) ? va.map((v, j) => lerp(v, vb[j], u)) : lerp(va, vb, u); } } return K[K.length - 1][1]; }
/* el temblor de 0,15 s de cada golpe (y el empujón de cámara): L = [{t, pw}…] */
function tiemblaPeOC(c, t, L, k = 1) { let a = 0, z = 0; for (const h of L) { const d = t - h.t; if (d < 0 || d > .5) continue; if (d < .15) a = Math.max(a, (h.pw ?? 1) * (1 - d / .15)); z += .03 * (h.pw ?? 1) * Math.exp(-d * 10); }
  if (a <= 0 && z < .002) return c; const q = Math.floor(t * 60), kz = 1 + Math.min(z, .16);
  return { ...c, zoom: c.zoom * kz, tx: (c.tx ?? 0) * kz + (hsh(q, 1) - .5) * 26 * a * k, ty: (c.ty ?? 0) * kz + (hsh(q, 2) - .5) * 18 * a * k }; }
/* la parada de golpe: la acción se queda quieta un instante en los golpes fuertes */
function paradaPeOC(t, L) { for (const h of L) if ((h.pw ?? 1) >= 2 && t >= h.t && t < h.t + .03 + .025 * h.pw) return h.t; return t; }
/* cámara lenta: dentro de [a, b] la acción corre a f; el corte de salida la devuelve a su sitio */
const lentoPeOC = (t, a, b, f) => t >= a && t < b ? a + (t - a) * f : t;
/* las líneas de foco del cuadro de impacto, hacia (cx, cy) en px */
function focoPeOC(cx, cy, a) { if (a <= .01) return; ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.fillStyle = `rgba(14,8,10,${.5 * a})`; const R = Math.hypot(W, H), r0 = H * .17;
  for (let i = 0; i < 44; i++) { const an = i / 44 * TAU + hsh(i, 3) * .1, w = .012 + hsh(i, 5) * .018, r1 = r0 * (1 + hsh(i, 7) * .9); ctx.beginPath(); ctx.moveTo(cx + Math.cos(an) * r1, cy + Math.sin(an) * r1); ctx.lineTo(cx + Math.cos(an - w) * R, cy + Math.sin(an - w) * R); ctx.lineTo(cx + Math.cos(an + w) * R, cy + Math.sin(an + w) * R); ctx.closePath(); ctx.fill(); }
  ctx.restore(); T0(); }
/* las franjas de la cámara lenta y su viñeta fría */
function franjasPeOC(t, a, b) { if (t < a - .05 || t > b) return; const k = clamp((t - a) / .15) * (1 - seg(t, b - .1, b)); ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0);
  ctx.globalCompositeOperation = 'multiply'; ctx.fillStyle = `rgba(170,184,220,${.3 * k})`; ctx.fillRect(0, 0, W, H); ctx.globalCompositeOperation = 'source-over'; ctx.fillStyle = `rgba(0,0,0,${k})`; const h = H * .085 * k; ctx.fillRect(0, 0, W, h); ctx.fillRect(0, H - h, W, h); ctx.restore(); T0(); }
/* un golpe de la lista: onomatopeya grande en pantalla (sobre el punto del golpe), chispa y destello; los fuertes, cuadro de impacto */
function onoPeOC(t, I) { const a = t - I.t; if (a < -.01 || a > 1) return; const p = toPx(PJ(I.x, -I.y, I.z));
  if (I.ono) onomaGO(t, I.t, I.ono, clamp(p[0] / W + (I.ox ?? 0), .14, .86), clamp(p[1] / H - .12 + (I.oy ?? 0), .2, .8), I.col ?? '255,220,80');
  if (I.chispa !== false) { chispaGolpe(t, I.t, I.x, I.y, I.z, I.cc ?? '255,250,220'); chispaGolpe(t, I.t + .05, I.x, I.y, I.z - 2, '255,180,90'); }
  if ((I.pw ?? 1) >= 2.5 && a < .3) { if (a < .06) tint('255,250,236', .4, 'screen'); focoPeOC(p[0], p[1], a < .06 ? 1 : 1 - (a - .06) / .24); } }
/* el destello «golpe» del Incendio (0…1): cada golpe que encaja lo pone blanco un momento */
const destelloPeOC = (t, L) => { let g = 0; for (const h of L) if (h.jefe) { const d = t - h.t; if (d >= 0 && d < .4) g = Math.max(g, Math.exp(-d * 9)); } return g; };
/* un vecino con parpadeo y boca que también se agacha (sy) o se aplasta: como vecTP pero con luchador */
function vecPeOC(put_, t, id, f, x, z, o = {}) { const ff = { blink: blinkAt(t, x * .013 + z * .007), talk: hablaTP(o.who ?? id, t), ...f };
  luchador(put_, id, ff, x, o.y ?? 0, z, { flip: o.flip, sx: o.sx, sy: o.sy, rot: o.rot, after: o.after ? () => o.after(ff) : undefined }); return ff; }
/* Ramiro de cuac-fu con gabardina: R = {x, y, z, p, rot, sx, sy, flip, eye, beak, wet, hat, a, chamusca}; con la venda, las gotas si está empapado */
function ramPeOC(put_, t, R) { const f = { p: R.p || 'guard', coat: 1, hat: R.hat === false ? 0 : 1, eye: R.eye || 'f', beak: R.beak || hablaTP('ramiro', t) ? 1 : 0, wet: R.wet ? 1 : 0, ph: Math.floor(t * 7) % 4 };
  const recto = Math.abs(R.rot || 0) < .35;
  luchador(put_, 'ramiroKF', f, R.x, R.y || 0, R.z, { rot: R.rot || 0, flip: !!R.flip, sx: R.sx ?? 1, sy: R.sy ?? 1, noMark: true, shadow: R.shadow, after: () => {
    posMark('ramiro', R.x, R.y || 0, R.z, 46);
    if (recto) { vendaGE('ramiroKF', f, R.x, R.y || 0, R.z, { flip: !!R.flip }); if (R.wet) empapadoPQ('ramiroKF', f, R.x, R.y || 0, R.z, t, { flip: !!R.flip }); }
    if ((R.chamusca ?? 0) > .01 && typeof chamuscaOC === 'function') chamuscaOC('ramiroKF', f, R.x, R.y || 0, R.z, t, { k: R.chamusca, flip: !!R.flip, lado: R.flip ? 1 : -1, alto: .5 });
    if (R.after) R.after(f); } }); return f; }
/* las cosas del agente A, protegidas (si aún no existen no se dibuja nada) */
const incPeOC = (t, x, z, o) => { if (typeof incendioOC === 'function') incendioOC(t, x, z, o); };

/* =====================================================================
   FASE 1 · LO QUE QUEMA · la plaza nevada de noche
   ===================================================================== */
const F1_OC = (() => { const S = OCFU1;
  /* la planta: Rosa con el cubo, Caudal con la puerta abierta, Beige con el megáfono, el pueblo y la cadena de regalos */
  const P = { RO: [-330, 760], FU: [-215, 812], CA: [-560, 860], BE: [-860, 700], TA: [-1100, 420], LI: [-640, 500], TE: [-1360, 430], LO: [-1500, 1250], BO: [1180, 600], CL: [880, 520],
    RIM: [150, 50, 838], GX: 450, GZ: 1150 };
  const CAD = ['hortensia', 'tito', 'teo', 'valeria', 'fermin', 'pipa', 'prospero', 'severino', 'tetera', 'duplex'].map((id, i) => ({ id, x: -2080 + i * 150, z: 905 + (i % 2) * 26 }));
  /* el barrido: una ola de brasas que cruza la plaza a ras de suelo */
  const BAR = { t0: S.salta - .41, v: 1571, x0: 700, z: 840 };
  /* la bola de fuego: sale de la mano derecha y la apaga el agua de Rosa */
  const BOLA = { sale: S.bola + .7, choca: S.chof3 + .19 };
  /* los golpes: t, punto (x, altura, z), fuerza, onomatopeya y color; jefe = lo encaja el Incendio */
  const G = [
    { t: S.chof1 + .35, x: -60, y: 40, z: 720, pw: 1, ono: '¡CHOF!', col: '160,220,255', cc: '200,236,255' },
    { t: S.paf, en: 'L', pw: 2, ono: '¡PAF!', jefe: 1 },
    { t: S.pum, en: 'L', dy: -20, pw: 2, ono: '¡PUM!', jefe: 1 },
    { t: S.rama + .45, x: 120, y: 60, z: 860, pw: 2.5, ono: '¡BRUMM!', col: '255,150,70' },
    { t: S.chof2 + .35, x: -70, y: 40, z: 730, pw: 1, ono: '¡CHOF!', col: '160,220,255', cc: '200,236,255' },
    { t: S.zas, en: 'cab', dy: 60, pw: 3, ono: '¡ZAS!', jefe: 1 },
    { t: BOLA.choca, x: 170, y: 130, z: 820, pw: 2.5, ono: '¡TSSSS!', col: '230,240,255', cc: '230,240,255' },
    { t: S.combo + .04, en: 'pie', dy: 40, pw: 1.5, ono: '¡PAF!', jefe: 1, ox: -.08 },
    { t: S.combo + .36, en: 'pie', dy: 75, pw: 1.5, ono: '¡PAF!', jefe: 1, ox: .02, oy: -.06 },
    { t: S.combo + .72, en: 'pie', dy: 110, pw: 3, ono: '¡PUM!', jefe: 1, ox: .1, oy: -.1 }];
  return { S, P, CAD, BAR, BOLA, G }; })();
/* el Incendio en la fase 1: dónde está y cómo va */
function incF1OC(t) { const { S, P, G } = F1_OC;
  const X = [[S.A, 0], [S.agarra, 0], [S.agarra + 1.3, 300], [S.derrite, P.GX], [S.anda, P.GX], [S.END, 4200]], Z = [[S.A, 1420], [S.agarra + 1.3, 1250], [S.derrite, P.GZ], [S.anda, P.GZ], [S.END, 1050]];
  const x = curvaPeOC(X, t), z = curvaPeOC(Z, t), anda = (t > S.agarra && t < S.derrite) || t > S.anda;
  const h = curvaPeOC([[S.A, 800], [S.agarra + .3, 800], [S.agarra + 1.8, 950], [S.pfff + .2, 950], [S.crece + 2.6, 1600]], t);
  const enc = curvaPeOC([[S.A, 0], [S.paf, 0], [S.paf + .3, .04], [S.pum + .3, .08], [S.zas + .3, .14], [S.combo + .9, .24], [S.encoge + .1, .24], [S.encoge + 2.6, .6], [S.pfff + .1, .6], [S.crece + 1.6, 0]], t);
  /* los brazos: [ángulo, extensión] (0 = horizontal hacia fuera, −π/2 = arriba) */
  const idle = ph => [.85 + .12 * Math.sin(t * 1.3 + ph), .8];
  let L = idle(0), R = idle(2);
  if (win(t, S.agarra, S.cadena + 1)) R = [lerp(.85, .45, seg(t, S.agarra, S.agarra + .7)), 1];
  if (win(t, S.pretil, S.paf + .2)) L = [lerp(.85, 1.3, seg(t, S.pretil, S.paf - .3)), .95];
  if (win(t, S.paf, S.rama)) L = [1.3 - .5 * Math.exp(-(t - S.paf) * 4) - (t > S.pum ? .4 * Math.exp(-(t - S.pum) * 4) : 0), .9];
  if (win(t, S.rama, S.rama + 1.2)) L = t < S.rama + .3 ? [lerp(1.0, -1.3, seg(t, S.rama, S.rama + .3)), 1] : [lerp(-1.3, 1.45, sm(seg(t, S.rama + .3, S.rama + .45))), 1];
  if (win(t, S.barre, F1_OC.BAR.t0 + 1.5)) L = t < F1_OC.BAR.t0 - .3 ? [lerp(.9, -.8, seg(t, S.barre, S.barre + .6)), 1] : [lerp(2.5, .45, sm(seg(t, F1_OC.BAR.t0 - .3, F1_OC.BAR.t0 + 1.3))), 1];
  if (win(t, S.bola, F1_OC.BOLA.sale + .6)) R = t < F1_OC.BOLA.sale ? [lerp(.85, -1.4, seg(t, S.bola, S.bola + .5)), 1] : [lerp(-1.4, .25, seg(t, F1_OC.BOLA.sale, F1_OC.BOLA.sale + .15)), 1];
  if (win(t, S.combo, S.encoge + 3)) { const d = seg(t, S.encoge, S.encoge + 2); L = [lerp(.9, 1.35, d) + Math.sin(t * 9) * .08 * (1 - d), lerp(.85, .6, d)]; R = [lerp(.9, 1.35, d) + Math.sin(t * 8 + 1) * .08 * (1 - d), lerp(.85, .6, d)]; }
  if (win(t, S.pfff, S.mira)) { const u = seg(t, S.crece, S.crece + 2); L = [lerp(1.2, -.7 + Math.sin(t * 3) * .1, u), lerp(.7, 1, u)]; R = [lerp(1.2, -.7 + Math.sin(t * 3 + 1) * .1, u), lerp(.7, 1, u)]; }
  if (win(t, S.mira, S.anda + .4)) R = [lerp(.8, -.2, seg(t, S.mira, S.mira + .8)), 1];
  if (t > S.anda) { L = [1.0 + Math.sin(t * 4.2) * .3, .9]; R = [1.0 - Math.sin(t * 4.2) * .3, .9]; }
  return { x, z, o: { h, k: 1 - enc * .45, paso: anda ? (t * 1.15) % 1 : 0, golpe: destelloPeOC(t, G), encoge: enc, arbol: .55, brazoL: L, brazoR: R, cara: { angry: !win(t, S.crece, S.ups), wide: win(t, S.crece, S.ups) || G.some(g => g.jefe && t > g.t && t < g.t + .3), talk: hablaTP('octavo', t) } } }; }
/* los golpes contra el gigante caen donde está de verdad su mano, su cara o su pie (manoIncendioOC del agente A) */
{ const pt = (t, en) => { const I = incF1OC(t), o = I.o, hE = o.h * (1 - .6 * o.encoge); if (en === 'cab') return [I.x, .8 * hE, I.z - 60]; if (en === 'pie') return [I.x - .17 * hE, 0, I.z - 60];
    const m = typeof manoIncendioOC === 'function' ? manoIncendioOC(I.x, I.z, o, en === 'L' ? -1 : 1) : [I.x, -.5 * hE]; return [m[0], -m[1], I.z - 50]; };
  for (const g of F1_OC.G) if (g.en) { const [x, y, z] = pt(g.t - .001, g.en); Object.assign(g, { x: x + (g.dx ?? 0), y: y + (g.dy ?? 0), z }); }
  const S = OCFU1; F1_OC.T = { paf: pt(S.paf - .001, 'L'), pum: pt(S.pum - .001, 'L'), cara: pt(S.zas - .001, 'cab'), pie: pt(S.combo, 'pie') }; F1_OC.T.pum[1] -= 20; F1_OC.T.cara[1] -= 20; }
/* Ramiro en la fase 1 */
function ramF1OC(t) { const { S, P } = F1_OC, RIM = P.RIM, R = { x: -60, y: 0, z: 720, p: 'guard', eye: 'f', wet: t >= S.chof1 + .35, rot: 0, sx: 1, sy: 1, flip: false, lin: 0 };
  const ramTope = q => [q[0] - 30, Math.max(0, q[1] - 30), q[2]], salto = (a, b, u, hgt) => ({ x: lerp(a[0], b[0], u), y: lerp(a[1], b[1], u) + Math.sin(u * PI) * hgt, z: lerp(a[2], b[2], u) });
  if (t < S.chof1 + .3) return { ...R, p: t < S.agarra + 1 ? 'stand' : 'guard', eye: win(t, S.agarra, S.cadena) ? 'w' : 'f' };
  if (t < S.pretil) { const sac = win(t, S.chof1 + .35, S.chof1 + .95); return { ...R, p: sac ? (Math.floor(t * 16) % 2 ? 'shake' : 'shake2') : 'guard', eye: sac ? 's' : 'f', rot: sac ? Math.sin(t * 60) * .15 : 0 }; }
  /* sube por el pretil de la fuente: corre y salta al borde */
  if (t < S.pretil + 1.0) { const u = seg(t, S.pretil, S.pretil + .7), j = seg(t, S.pretil + .55, S.pretil + 1.0); if (j <= 0) return { ...R, x: lerp(-60, 60, u), z: lerp(720, 800, u), p: Math.floor(t * 8) % 2 ? 'walk0' : 'walk1', lin: 1 };
    const q = salto([60, 0, 800], RIM, j, 60); return { ...R, ...q, p: j < 1 ? 'tuck' : 'guard' }; }
  /* ¡PAF! salta a la mano · ¡PUM! el codazo */
  const golpeAire = (h, pose, top) => { const u = seg(t, h - .28, h), v = seg(t, h + .1, h + .6); if (t < h) return { ...R, ...salto(RIM, top, sm(u), 20), p: u < .6 ? 'tuck' : pose, lin: 1 }; if (t < h + .1) return { ...R, x: top[0], y: top[1], z: top[2], p: pose }; return { ...R, ...salto(top, RIM, v, 40), p: v < 1 ? 'float' : 'guard' }; };
  if (t < S.pum - .3) return t < S.paf - .3 ? { ...R, x: RIM[0], y: RIM[1], z: RIM[2], p: t > S.paf - .6 ? 'crouch' : 'guard' } : golpeAire(S.paf, 'punchN', ramTope(F1_OC.T.paf));
  if (t < S.rama) return golpeAire(S.pum, 'punchF', ramTope(F1_OC.T.pum));
  /* la rama encendida baja: salta hacia atrás del pretil y cae en la nieve */
  if (t < S.rueda) { const u = seg(t, S.rama + .25, S.rama + .85); return u <= 0 ? { ...R, x: RIM[0], y: RIM[1], z: RIM[2], p: 'guard', eye: t > S.rama + .05 ? 'w' : 'f' } : { ...R, ...salto(RIM, [0, 0, 740], u, 120), p: u < 1 ? 'tuck' : 'crouch', rot: -u * TAU, flip: false }; }
  /* rueda por la nieve hasta Rosa */
  if (t < S.chof2 + .3) { const u = seg(t, S.rueda, S.rueda + .9); return { ...R, x: lerp(0, -70, u), z: lerp(740, 730, u), p: u < 1 ? 'tuck' : 'guard', rot: u < 1 ? -u * TAU * 2 : 0, sy: u < 1 ? .85 : 1, lin: u < 1 ? -1 : 0 }; }
  if (t < S.cobro + .5) { const sac = win(t, S.chof2 + .35, S.chof2 + .9); return { ...R, x: -70, z: 730, p: sac ? (Math.floor(t * 16) % 2 ? 'shake' : 'shake2') : 'guard', eye: sac ? 's' : 'f' }; }
  /* ¡ZAS!: corre, sube al pretil y vuela a la cara del gigante */
  if (t < S.zas - .3) { const u = seg(t, S.cobro + .5, S.zas - 1.1), j = seg(t, S.zas - 1.1, S.zas - .75); if (j <= 0) return { ...R, x: lerp(-70, 60, u), z: lerp(730, 800, u), p: Math.floor(t * 8) % 2 ? 'walk0' : 'walk1', lin: 1 };
    const q = salto([60, 0, 800], RIM, j, 60); return { ...R, ...q, p: j < 1 ? 'tuck' : 'crouch', sy: j >= 1 ? .8 : 1 }; }
  const cara = ramTope(F1_OC.T.cara);
  if (t < S.zas) { const u = seg(t, S.zas - .3, S.zas); return { ...R, ...salto(RIM, cara, u, 40), p: 'kick', rot: -.3, lin: 1 }; }
  if (t < S.barre) { const u = seg(t, S.zas + .06, S.zas + 1.1); return { ...R, ...salto(cara, [60, 0, 760], u, 80), p: u < 1 ? 'tuck' : 'guard', rot: u < 1 ? -u * TAU * 2 : 0 }; }
  /* el barrido: lo salta */
  if (t < S.bola) { const u = seg(t, S.salta - .25, S.salta + .3); return { ...R, x: 60, z: 760, y: Math.sin(u * PI) * 130, p: u > 0 && u < 1 ? 'tuck' : 'guard', rot: u > 0 && u < 1 ? -u * TAU : 0, eye: t > S.barre + .4 ? 'w' : 'f' }; }
  /* la bola de fuego: se agacha; Rosa se pone delante */
  if (t < S.siga) return { ...R, x: 60, z: 760, p: win(t, F1_OC.BOLA.sale, F1_OC.BOLA.choca + .3) ? 'crouch' : 'guard', eye: win(t, F1_OC.BOLA.sale, F1_OC.BOLA.choca + .6) ? 'w' : 'f' };
  /* el combo: corre al pie del gigante, ¡PAF! ¡PAF! ¡PUM!, y vuelve de un salto */
  if (t < S.combo) { const u = seg(t, S.siga + .2, S.combo - .1); const pie = F1_OC.T.pie; return { ...R, x: lerp(60, pie[0] - 70, u), z: lerp(760, pie[2], u), p: u < 1 ? (Math.floor(t * 8) % 2 ? 'walk0' : 'walk1') : 'guard', lin: u > 0 && u < 1 ? 1 : 0 }; }
  if (t < S.combo + .95) { const c = t < S.combo + .3 ? 'punchN' : t < S.combo + .62 ? 'punchF' : 'kick'; const pie = F1_OC.T.pie; return { ...R, x: pie[0] - 70 + (t > S.combo + .62 ? 15 : 0), z: pie[2], y: t > S.combo + .62 ? 40 * Math.sin(seg(t, S.combo + .55, S.combo + .95) * PI) : 0, p: c, sx: 1.08 }; }
  if (t < S.baron) { const u = seg(t, S.combo + .95, S.combo + 1.6); const pie = F1_OC.T.pie; return { ...R, ...salto([pie[0] - 55, 0, pie[2]], [130, 0, 800], u, 110), p: u < 1 ? 'tuck' : 'guard', rot: u < 1 ? -u * TAU : 0, eye: t > S.encoge + .5 ? 'o' : 'f' }; }
  /* el Barón: lo mira; después el gigante crece: retrocede */
  if (t < S.anda) { const u = seg(t, S.crece, S.crece + 1.2); return { ...R, x: lerp(130, -40, u), z: lerp(800, 740, u), p: t > S.pfff ? 'guard' : 'stand', eye: t > S.pfff ? 'w' : 'o', flip: win(t, S.baron, S.pfff) }; }
  return { ...R, x: -40, z: 740, p: 'guard', eye: 'f' }; }
/* Rosa y su cubo en la fase 1: [x, z], cara, el cubo (altura y lleno) y adónde mira */
function rosaF1OC(t) { const { S, P, BOLA } = F1_OC; let x = P.RO[0], z = P.RO[1], cy = 30, lleno = 0, f = {}, mira = 1;
  const va = (a, b, t0, t1) => { const u = sm(seg(t, t0, t1)); return [lerp(a[0], b[0], u), lerp(a[1], b[1], u)]; };
  if (t > S.derrite) [x, z] = va(P.RO, P.FU, S.derrite + .2, S.derrite + 1.0);
  if (win(t, S.derrite + 1.0, S.lagos)) { cy = 10; lleno = seg(t, S.derrite + 1.1, S.lagos); f = { wide: false }; }
  else if (t >= S.lagos) lleno = 1;
  if (t > S.chof1) lleno = 1 - seg(t, S.chof1, S.chof1 + .2);
  if (win(t, S.rueda, S.chof2)) { cy = 10; lleno = seg(t, S.rueda + .1, S.chof2 - .3); }
  if (t > S.chof2) lleno = 1 - seg(t, S.chof2, S.chof2 + .2);
  if (win(t, S.salta, BOLA.sale)) { cy = 10; lleno = seg(t, S.salta, BOLA.sale - .3); }
  if (t > BOLA.sale) { [x, z] = va(P.FU, [175, 850], BOLA.sale, BOLA.choca - .25); lleno = t < BOLA.choca - .18 ? 1 : 1 - seg(t, BOLA.choca - .18, BOLA.choca); cy = t > BOLA.choca - .3 ? 70 : 30; f = { angry: true }; }
  if (t > S.siga + .9) { [x, z] = va([175, 850], P.FU, S.siga + .9, S.combo + .6); cy = 30; lleno = 0; f = {}; }
  if (win(t, S.encoge, S.pfff)) lleno = seg(t, S.encoge + .4, S.encoge + 1.4);
  if (t > S.crece) f = { wide: true };
  if (t > S.anda) f = { worry: true };
  if ((t > S.chof1 - .25 && t < S.chof1 + .3) || (t > S.chof2 - .25 && t < S.chof2 + .3)) cy = 70;
  return { x, z, f, cubo: { y: cy, lleno }, flip: false }; }
/* la cadena de regalos: cada regalo pasa de mano en mano (0,5 s por salto) hasta la puerta de Caudal */
function cadenaPeOC(put_, t) { const { S, CAD, P } = F1_OC, T0_ = S.cadena + .4, T1 = S.encoge - .2, HOP = .5, N = CAD.length;
  const quien = new Map();
  if (t > T0_) { const k1 = Math.floor((Math.min(t, T1) - T0_) / .55), k0 = Math.max(0, Math.floor((t - T0_ - (N + 1) * HOP) / .55));
    for (let k = k0; k <= k1; k++) { const s = T0_ + k * .55, u = (t - s) / HOP; if (u < 0) continue; const i = Math.floor(u), f = u - i, tipo = k % 4;
      if (i < N - 1) { if (f < .3) { quien.set(i, tipo); continue; } const a = CAD[i], b = CAD[i + 1], v = (f - .3) / .7; put_(lerp(a.z, b.z, v) - 2, () => typeof regaloOC === 'function' && regaloOC(lerp(a.x, b.x, v) + 20, -(52 + 40 * Math.sin(v * PI)), lerp(a.z, b.z, v) - 2, .9, tipo)); }
      else if (i === N - 1) { if (f < .3) { quien.set(i, tipo); continue; } const a = CAD[i], v = (f - .3) / .7, cx = P.CA[0], cz = P.CA[1]; put_(lerp(a.z, cz, v) - 3, () => typeof regaloOC === 'function' && regaloOC(lerp(a.x + 20, cx, v), -(52 + 60 * Math.sin(v * PI) - 10 * v), lerp(a.z, cz - 4, v), .9 * (1 - .4 * v), tipo)); } } }
  const agacha = i => { const d = (t - (F1_OC.BAR.t0 + (F1_OC.BAR.x0 - CAD[i].x) / F1_OC.BAR.v)); return d > -.35 && d < .45 ? .62 : 1; };
  CAD.forEach((c, i) => { const tipo = quien.get(i), arrancan = t > S.cadena - .3;
    vecPeOC(put_, t, c.id, { wide: win(t, S.crece, S.mira), happy: t > S.cadena + 1 && t < S.barre }, c.x, c.z, { flip: !arrancan, sy: agacha(i), after: ff => { if (tipo !== undefined && typeof regaloManoOC === 'function') regaloManoOC(c.id, ff, c.x, 0, c.z, tipo, {}); } }); }); }
/* la fuente se derrite: agua en el pilón con el reflejo del fuego, la taza que gotea y el vapor */
function fuenteDeshieloOC(t, k) { if (k < .01) return; const F = PZ.FU, inn = octo(F.x, F.z, F.r - 24, -F.h + 6), P = poly3(inn), s = PS(F.z);
  ctx.save(); ctx.globalAlpha = k; if (P) { ctx.fillStyle = 'rgb(40,62,86)'; ctx.fill(P); ctx.globalCompositeOperation = 'lighter'; const c = PJ(F.x + 60, -F.h, F.z + 60); const g = ctx.createRadialGradient(c[0], c[1], 0, c[0], c[1], 240 * s); g.addColorStop(0, 'rgba(255,140,60,.45)'); g.addColorStop(1, 'rgba(255,140,60,0)'); ctx.fillStyle = g; ctx.fill(P); ctx.globalCompositeOperation = 'source-over';
    ctx.strokeStyle = 'rgba(255,200,140,.5)'; ctx.lineWidth = Math.max(1, 1.5 * s); for (let i = 0; i < 4; i++) { const r = ((t * .5 + i / 4) % 1) * (F.r - 30), q = poly3(octo(F.x - 40, F.z, r, -F.h + 5)); if (q) { ctx.globalAlpha = k * (1 - r / F.r) * .8; ctx.stroke(q); } } }
  ctx.globalAlpha = k; for (let i = 0; i < 7; i++) { const u = (t * 1.6 + hsh(i, 4)) % 1, p = PJ(F.x - 60 + i * 20, -166 + u * 120, F.z - 28); ctx.fillStyle = `rgba(190,226,250,${.9 * (1 - u)})`; ctx.fillRect(p[0] - 1.5 * s, p[1], 3 * s, 7 * s); }
  ctx.restore(); vaporGE(t, Math.floor(t / 3) * 3, F.x, -F.h, F.z - 10, 280, .55 * k, 3.4); vaporGE(t, Math.floor(t / 3 + .5) * 3 - 1.5, F.x - 50, -F.h, F.z - 30, 220, .45 * k, 3.4); }
/* la ola de brasas del barrido (a ras de suelo), con las lenguas que deja */
function oleadaPeOC(t) { const B = F1_OC.BAR, a = t - B.t0; if (a < 0 || a > 1.9) return; const x = B.x0 - a * B.v, al = 1 - seg(a, 1.4, 1.9);
  for (let i = 0; i < 5; i++) { const xx = x + i * 120, k = al * (1 - i * .17) * clamp((B.x0 - xx) / 200 + 1); fuegoGE(t, xx, 0, B.z + (i % 2) * 40, 220, 120 - i * 15, k, 40 + i, { direct: true }); }
  brasasGE(t, x + 200, -20, B.z, 600, 220, al, 26, 9); }
/* la bola de fuego: sale de la mano y vuela hacia Ramiro; el agua de Rosa la apaga a medio camino */
function bolaPeOC(t, inc) { const { BOLA } = F1_OC; if (t < BOLA.sale - .55 || t > BOLA.choca) return null; const m = typeof manoIncendioOC === 'function' ? manoIncendioOC(inc.x, inc.z, inc.o, 1) : [0, -600], a = [m[0], -m[1], inc.z - 30], b = [170, 130, 820];
  if (t < BOLA.sale) return { x: a[0], y: a[1], z: a[2], r: 40 + 40 * seg(t, BOLA.sale - .55, BOLA.sale) };
  const u = (t - BOLA.sale) / (BOLA.choca - BOLA.sale); return { x: lerp(a[0], b[0], u), y: lerp(a[1], b[1], u) + Math.sin(u * PI) * 120, z: lerp(a[2], b[2], u), r: 80 }; }
/* las ondas de calor del Barón: franjas que tiemblan entre dos puntos de pantalla (px) */
function ondasCalorOC(t, A, B, k) { if (k < .02) return; ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.lineCap = 'round'; const dx = B[0] - A[0], dy = B[1] - A[1], L = Math.hypot(dx, dy), nx = -dy / L, ny = dx / L;
  for (let i = 0; i < 18; i++) { const ph = (t * 1.8 + i / 18) % 1, w = (40 + ph * 260) * U * (hsh(i, 2) - .5) * 2, cx = A[0] + dx * ph + nx * w, cy = A[1] + dy * ph + ny * w;
    ctx.strokeStyle = `rgba(255,${200 + 40 * hsh(i, 3) | 0},150,${.45 * k * Math.sin(ph * PI)})`; ctx.lineWidth = (3 + 5 * ph) * U; ctx.beginPath();
    for (let j = 0; j <= 8; j++) { const v = (j / 8 - .5) * (60 + ph * 120) * U, q = Math.sin(j * 1.4 + t * 18 + i) * 7 * U; const px = cx + dx / L * v + nx * q, py = cy + dy / L * v + ny * q; j ? ctx.lineTo(px, py) : ctx.moveTo(px, py); } ctx.stroke(); }
  ctx.restore(); T0(); }
/* el Barón en la fase 1: entra volando por la izquierda, sopla y se queda con cara de «…ups» */
function baronF1OC(t) { const S = OCFU1, u = sm(seg(t, S.baron, S.baron + 1.3)); return { x: lerp(-2000, -430, u), y: lerp(280, 170, u) + (u < 1 ? Math.sin(u * PI) * 60 : 0), z: 700, on: t > S.baron }; }
function sceneFase1OC(t) { T_TP = t; const { S, P, G } = F1_OC, tf = paradaPeOC(t, G), inc = incF1OC(tf), R = ramF1OC(tf), Ro = rosaF1OC(tf), B = baronF1OC(t), N = 1;
  const gx = inc.x, gz = inc.z, h = inc.o.h * (1 - .6 * inc.o.encoge);
  /* los planos: general, contrapicado bajo el gigante, laterales en cada golpe, un cenital en el combo */
  /* cEnc(x, z, ps, yc, sy, cz, cy): el punto (x, yc, z) cae en (0, sy) de la pantalla con ps unidades por cm; la cámara en (cz, cy) */
  const wide = cEnc(200, 1300, .63, -420, 0, 0, -120), bajo = (x, z, ps, yc, cz = z - 750) => cEnc(x, z, ps, yc, -40, cz, -20);
  const lado = (x, z, ps, yc = -60, d = 420) => cEnc(x, z, ps, yc, 20, z - d, yc - 20), ram = (k = .8, sy = -30) => cuTP('ramiro', R.x, R.z, k, { y: R.y, sy, d: 260 });
  const rosaCU = cuTP('rosa', Ro.x, Ro.z, .8, { sy: -30, d: 280 });
  const cam = planoTP(tf, [[S.A, t2 => camKeys(t2, [[S.A, wide], [S.agarra, push(wide, 1.04)]])], [S.agarra, bajo(600, 1200, .6, -480, 250)], [S.boveda, cuTP('beige', P.BE[0], P.BE[1], .75, { sy: -30, d: 300 })],
    [S.cadena, t2 => camKeys(t2, [[S.cadena, cEnc(-1850, 905, 1.4, -70, 0, 600, -110)], [S.lista, cEnc(-1050, 905, 1.4, -70, 0, 600, -110)]])], [S.lista, cEnc(-700, 860, 1.4, -70, -20, 520, -100)],
    [S.custodia, cuTP('caudal', P.CA[0], P.CA[1], .7, { sy: -40, d: 300 })], [S.derrite, cEnc(-60, 1000, 1.4, -110, 30, 400, -200)],
    [S.lagos, rosaCU], [S.chof1 - .2, lado(-140, 770, 3.0, -50, 450)], [S.mojese, rosaCU],
    [S.pretil, lado(60, 800, 2.2, -80, 450)], [S.paf - .3, cEnc(230, 1100, .85, -380, 0, 0, -200)], [S.paf + .08, t2 => cuTP('ramiro', ramF1OC(t2).x, ramF1OC(t2).z, .7, { y: ramF1OC(t2).y, sy: -20, d: 220 })],
    [S.pum - .15, cEnc(150, 1100, .75, -400, 20, -200, -350)], [S.pum + .08, t2 => cuTP('ramiro', ramF1OC(t2).x, ramF1OC(t2).z, .75, { y: ramF1OC(t2).y, sy: -20, d: 200, dx: 20 })], [S.rama, cEnc(150, 950, .9, -300, 30, 0, -150)],
    [S.rueda, t2 => cEnc(ramF1OC(t2).x - 30, 750, 3.0, -30, 60, 350, -25)], [S.chof2 - .2, cEnc(-140, 760, 2.6, -50, 30, 300, -140)], [S.cobro, cuTP('tarifa', P.TA[0], P.TA[1], .65, { sy: -40, d: 380 })],
    [S.zas - 1.2, lado(90, 820, 2.2, -80, 450)], [S.zas - .3, bajo(380, 1090, .62, -560, 200)], [S.zas + .5, cEnc(250, 1100, .55, -450, 30, -300, -180)],
    [S.barre, cEnc(-300, 900, .7, -150, 80, -200, -60)], [S.salta - .5, lado(60, 760, 2.5, -70, 430)], [S.bola, cEnc(300, 1000, .7, -400, 30, -100, -150)], [F1_OC.BOLA.choca - .45, lado(140, 820, 2.0, -90, 440)],
    [S.siga, rosaCU], [S.combo - .2, cEnc(F1_OC.T.pie[0] - 70, F1_OC.T.pie[2], 2.6, -60, 50, F1_OC.T.pie[2] - 360, -380)], [S.combo + .74, t2 => cuTP('ramiro', ramF1OC(t2).x, ramF1OC(t2).z, .75, { y: ramF1OC(t2).y, sy: -20, d: 200 })], [S.encoge, cEnc(300, 1150, .7, -350, 30, 0, -150)],
    [S.seencoge, cuTP('linaI', P.LI[0], P.LI[1], .75, { sy: -30, d: 300 })], [S.baron, t2 => cEnc(baronF1OC(t2).x + 150, 700, 1.6, -170, 0, 530, -170)], [S.ayudo, cuTP('secamanos', B.x, B.z, .6, { y: B.y, sy: -40, d: 300 })],
    [S.pfff, cEnc(0, 1000, .55, -300, 30, -200, -200)], [S.crece, t2 => camKeys(t2, [[S.crece, cEnc(gx, gz, .62, -800, 0, 100, -10)], [S.crece + 3, cEnc(gx, gz, .54, -900, -20, 100, -10)]])],
    [S.aireno, rosaCU], [S.ups, cuTP('secamanos', B.x, B.z, .65, { y: B.y, sy: -40, d: 300 })], [S.mira, cEnc(gx + 300, gz, .45, -900, 0, -800, -150)],
    [S.estanque, t2 => cEnc(gx, gz, 2.6, -(h * .87 + 40), -60, gz - 420, -(h * .87 + 20))], [S.anda, cEnc(1400, 1100, .45, -700, 40, -900, -200)], [S.puente, ram(.85, -30)]]);
  camSet(tiemblaPeOC(t > S.crece && t < S.mira ? shake(cam, t, .25 * seg(t, S.crece, S.crece + .5)) : cam, t, G.concat(t > S.anda ? [0, 1, 2, 3, 4, 5, 6].map(i => ({ t: S.anda + .2 + i * .87, pw: .6 })) : [])));
  fill('#000');
  plazaSinHorizonteTP(t, { night: N, snow: 1, hour: 23.9, lit: .25, fiesta: false,
    items: put_ => {
      /* el árbol quemado no se ve: el Incendio es el árbol (o.arbol) */
      /* los puestos: el 1 arde (lo agarra el gigante), el 0 y el 3 se vacían con la cadena, el 2 también */
      if (typeof puestoOC === 'function') [0, 1, 2, 3].forEach(i => put_(FERIA_OC[i].z, () => puestoOC(t, i, { nieve: 1, vacio: i === 1 ? 0 : seg(t, S.cadena + (i === 2 ? 1 : 0), S.encoge), fuego: i === 1 ? seg(t, S.agarra + .3, S.agarra + 1.2) * (1 - seg(t, S.combo, S.encoge + 1)) : 0, quemado: i === 1 ? seg(t, S.zas, S.encoge + 1) : 0 })));
      /* la fuente que se derrite */ put_(PZ.FU.z - .5, () => fuenteDeshieloOC(t, seg(t, S.derrite, S.derrite + 1.6)));
      /* el Incendio */ put_(gz, () => incPeOC(t, gx, gz, inc.o));
      /* la cadena y la gente */ cadenaPeOC(put_, t);
      vecPeOC(put_, t, 'caudal', { open: t > S.cadena - .4 ? 1 : 0, happy: win(t, S.custodia, S.barre), wide: win(t, S.crece, S.mira) }, P.CA[0], P.CA[1], { flip: true });
      const bf = vecPeOC(put_, t, 'beige', { party: false }, P.BE[0], P.BE[1], { sy: win(t, F1_OC.BAR.t0 + .5, F1_OC.BAR.t0 + 1.3) ? .65 : 1, after: () => { if (t < S.custodia + 1) megafono(P.BE[0] + 26, 84, P.BE[1] - 3, false); } });
      vecPeOC(put_, t, 'tarifa', { angry: win(t, S.cobro, S.cobroE), smirk: !win(t, S.cobro, S.cobroE) }, P.TA[0], P.TA[1], { flip: false });
      vecPeOC(put_, t, 'linaI', { wide: t > S.agarra && t < S.cadena || win(t, S.seencoge, S.seencogeE) || win(t, S.crece, S.mira), happy: win(t, S.seencogeE, S.baron) }, P.LI[0], P.LI[1], { flip: false });
      vecPeOC(put_, t, 'tempano', { angry: t > S.anda }, P.TE[0], P.TE[1], { flip: false });
      vecPeOC(put_, t, 'lola', { wide: t > S.agarra && t < S.cadena + 2 }, P.LO[0], P.LO[1], { y: 70, flip: false });
      vecPeOC(put_, t, 'botones', { wide: true }, P.BO[0], P.BO[1], { flip: true, sy: win(t, F1_OC.BAR.t0 - .1, F1_OC.BAR.t0 + .5) ? .6 : 1 });
      vecPeOC(put_, t, 'clavija', { wide: t > S.crece }, P.CL[0], P.CL[1], { flip: true });
      /* Rosa con el cubo */ vecPeOC(put_, t, 'rosa', Ro.f, Ro.x, Ro.z, { flip: Ro.x > R.x, after: () => { if (typeof cuboOC === 'function') cuboOC(Ro.x + (Ro.x > R.x ? -26 : 26), -Ro.cubo.y, Ro.z - 3, 1, { lleno: Ro.cubo.lleno }); } });
      /* Ramiro */ ramPeOC(put_, tf, R);
      /* el Barón */ if (B.on) put_(B.z, () => baronDraw(t, B.x, B.y, B.z, { happy: win(t, S.baron, S.aireno), sad: t > S.ups - .2, wide: win(t, S.aireno, S.ups) }, { flip: false, jet: .35 }));
      /* la bola de fuego */ const bo = bolaPeOC(tf, inc); if (bo) put_(bo.z, () => { fuegoGE(t, bo.x, -bo.y + bo.r * .4, bo.z, bo.r * 1.2, bo.r * 1.4, 1, 61, { direct: true }); brasasGE(t, bo.x, -bo.y, bo.z, bo.r, 160, 1, 14, 3); const c = PJ(bo.x, -bo.y, bo.z); brilloGE(toPx(c)[0], toPx(c)[1], bo.r * 1.6 * PS(bo.z) * U, '255,170,80', .6); T0(); });
    },
    fx: () => {
      /* los cubetazos de Rosa: el agua del cubo vuela hasta Ramiro (y el tercero, hasta la bola) */
      if (typeof cubetazoOC === 'function') { cubetazoOC(t, S.chof1, [Ro.x + 26, -70, Ro.z - 3], [R.x, -40, R.z - 2]); cubetazoOC(t, S.chof2, [Ro.x + 26, -70, Ro.z - 3], [-70, -40, 728]); cubetazoOC(t, F1_OC.BOLA.choca - .35, [Ro.x + 20, -80, Ro.z - 3], [170, -130, 818]); }
      vaporGE(t, F1_OC.BOLA.choca, 170, -130, 816, 260, 1, 2.6);
      oleadaPeOC(tf);
    } });
  /* lo que va en pantalla, encima del velo de la noche (en drawPlaza, o.fx va antes del velo) */
  if (win(t, S.pfff, S.crece + 1.6)) { const k = seg(t, S.pfff, S.pfff + .3) * (1 - seg(t, S.crece + .8, S.crece + 1.6)), A = toPx(PJ(B.x + 50, -B.y - 30, B.z)), Bq = toPx(PJ(gx - 100, -h * .45, gz)); blastPx(t, A, Bq, k, 1.4); ondasCalorOC(t, A, Bq, k); }
  if (R.lin) lineasPeOC(tf, R.x, R.y, R.z, R.lin > 0 ? 1 : -1);
  for (const I of G) onoPeOC(tf, I);
  onomaGO(t, F1_OC.BAR.t0 - .1, '¡FUUUM!', .62, .32, '255,160,70'); onomaGO(t, S.pfff + .1, '¡PFFF!', .3, .34, '255,214,160');
  if (t > S.crece) onomaGO(t, S.crece + .3, '¡FUOOOM!', .5, .2, '255,120,60');
  nieve(t, .35, { camx: CAM.x * PS(1000) * U * .2 });
  postFx(t, { tone: [255, 226, 210], vig: .6 });
}
/* las líneas de velocidad detrás de quien corre o vuela (dir = hacia dónde va) */
function lineasPeOC(t, x, y, z, dir, k = 1) { const s = PS(z); ctx.save(); ctx.lineCap = 'round';
  for (let i = 0; i < 7; i++) { const yy = -y - 8 - hsh(i, 1) * 44, len = (60 + hsh(i, 2) * 120) * k, ph = (t * 7 + hsh(i, 3)) % 1, a = PJ(x - dir * (24 + ph * 30), yy, z), b = PJ(x - dir * (24 + ph * 30 + len), yy, z);
    ctx.strokeStyle = `rgba(240,248,255,${.7 * k * (1 - ph * .6)})`; ctx.lineWidth = Math.max(1, (1.5 + hsh(i, 4) * 2.5) * s); ctx.beginPath(); ctx.moveTo(a[0], a[1]); ctx.lineTo(b[0], b[1]); ctx.stroke(); } ctx.restore(); }

/* =====================================================================
   HUD · las bandas «¡CUIDADO! JEFE» y el termómetro (°C) del contrato
   ===================================================================== */
/* los grados en cada marca (interpola suave entre ellas) */
const GRADOS_OC = (() => { const N = OCNOC, A = OCFU1, B = OCFU2, C = OCFU3; return [[N.cuidado + 1.5, 900], [A.agarra, 900], [A.agarra + 1, 1000], [A.paf, 1000], [A.paf + .3, 950], [A.pum, 950], [A.pum + .3, 900], [A.zas, 900], [A.zas + .3, 820],
  [A.combo, 820], [A.combo + .1, 780], [A.combo + .4, 740], [A.combo + .8, 700], [A.encoge, 700], [A.encoge + .8, 600], [A.encoge + 2.6, 400], [A.pfff, 400], [A.crece + 1.8, 1200],
  [B.crac1, 1200], [B.crac1 + .5, 1100], [B.crac2, 1100], [B.crac2 + .5, 1000], [B.crac3, 1000], [B.crac3 + .5, 900], [B.hunde, 900], [B.tsss + .6, 600], [B.baja, 300], [B.baja + 1.8, 50],
  [B.gira, 50], [B.gira + .6, 300], [C.salta1, 300], [C.salta1 + .3, 290], [C.bloquea, 290], [C.bloquea + .3, 260], [C.arde, 260], [C.arde + .3, 300], [C.apaga, 300], [C.apaga + .3, 260],
  [C.venda, 260], [C.venda + .3, 285], [C.patada, 285], [C.patada + .3, 260], [C.golpe, 260], [C.golpe + .3, 250], [C.clonc, 250], [C.clonc + 2, 0]]; })();
const gradosOC = t => curvaPeOC(GRADOS_OC, t);
/* ¿hay una caja de diálogo arriba? (el que habla está en la mitad de abajo): entonces el termómetro se aparta */
function cajaArribaOC(t) { if (typeof DLG === 'undefined') return 0; let k = 0; for (const d of DLG) { if (t < d.t - .3 || t > (d.end ?? d.t + 2) + .4) continue; if ((POS[d.who] ?? 0) > H * .5) k = Math.max(k, Math.min(clamp((t - (d.t - .3)) / .25), clamp(((d.end ?? d.t + 2) + .4 - t) / .25))); } return k; }
/* los golpes de las tres fases (para que tiemble el número) */
const GOLPES_HUD_OC = () => F1_OC.G.filter(g => g.jefe).map(g => g.t).concat(typeof F2_OC !== 'undefined' ? F2_OC.G.map(g => g.t) : [], typeof F3_OC !== 'undefined' ? F3_OC.G.map(g => g.t) : []);
let GHUD_OC = null;
function hudOC(t) { if (t < OCNOC.cuidado || t > OCFU3.nieve + 2) return;
  if (typeof cuidadoJefeOC === 'function') cuidadoJefeOC(t, OCNOC.cuidado);
  if (t < OCNOC.cuidado + 1.5) return;
  if (!GHUD_OC) GHUD_OC = GOLPES_HUD_OC();
  const tiembla = GHUD_OC.some(h => t >= h && t < h + .35), a = clamp((t - (OCNOC.cuidado + 1.5)) / .4) * (1 - seg(t, OCFU3.nieve + 1.4, OCFU3.nieve + 2)) * (1 - .85 * cajaArribaOC(t)) * (1 - .9 * pulsoTP(t, OCFU2.A + .4, OCFU2.A + 4.3, .25, .35));
  if (a > .01 && typeof termometroHudOC === 'function') termometroHudOC(t, Math.round(gradosOC(t)), { tiembla, a }); }

/* =====================================================================
   FASE 2 · EL CALOR · el estanque helado de noche (drawEstanque, servicio-secreto/20_estanque.js)
   Planta: el pueblo en la orilla de acá (z 380…600); el gigante entra por la izquierda, pisa el hielo en (−1500, 860) y sigue a Ramiro
   hacia el lado fino, junto al pantalán (x 1500…1840, z 820…1240): allí se abre el hielo (1150, 1160). Lina en el hielo (−300, 900).
   ===================================================================== */
const F2_OC = (() => { const S = OCFU2;
  /* los pasos del gigante: [x, z, t] (cada uno deja su charco humeante); el último abre el agujero */
  const PASOS = [[-1500, 860, S.pisa + .2], [-1150, 960, S.pisa + 1.2], [-800, 1060, S.pisa + 2.2], [-480, 1120, S.pisa + 3.1], [-250, 1060, S.golpe - .2],
    [80, 1150, S.crac1], [460, 1160, S.crac2], [820, 1165, S.crac3], [1150, 1160, S.hunde]];
  const HOYO = { x: 1150, z: 1160, rx: 380, rz: 150 }, MANO = { t: S.esquiva, x: 700, z: 1000 }, LINA = [-300, 900], CER = [-60, 900], MUELLE = [1620, 36, 990];
  const G = [{ t: S.pisa + .2, x: -1500, y: 20, z: 850, pw: 1.5, ono: '¡TSSS!', col: '230,240,255', cc: '230,240,255', chispa: false },
    { t: MANO.t, x: MANO.x, y: 30, z: MANO.z, pw: 2.5, ono: '¡BRAUM!', col: '255,150,70' },
    { t: S.crac1, x: 80, y: 10, z: 1140, pw: 2, ono: '¡CRAC!', col: '220,240,255', cc: '230,246,255' },
    { t: S.crac2, x: 460, y: 10, z: 1150, pw: 2, ono: '¡CRAC!', col: '220,240,255', cc: '230,246,255' },
    { t: S.crac3, x: 820, y: 10, z: 1155, pw: 2.5, ono: '¡CRAAC!', col: '220,240,255', cc: '230,246,255' },
    { t: S.hunde, x: 1150, y: 10, z: 1150, pw: 3, ono: '¡CRASH!', col: '220,240,255', cc: '230,246,255' },
    { t: S.cae, x: CER[0], y: 4, z: CER[1], pw: 1, ono: '¡TIC!', col: '255,200,120', chispa: true },
    { t: S.fuss, x: LINA[0] + 60, y: 70, z: LINA[1] - 6, pw: 1.5, ono: '¡FUSS!', col: '255,140,70' },
    { t: S.salta + .5, x: -180, y: 10, z: 905, pw: 1, ono: '', chispa: false }];
  return { S, PASOS, HOYO, MANO, LINA, CER, MUELLE, G }; })();
/* el gigante en la fase 2: dónde está, el balanceo, los brazos y cómo se hunde */
function incF2OC(t) { const { S, PASOS, MANO, G } = F2_OC, K = [[S.A, [-3400, 520]], [S.llega, [-2700, 600]], [S.pisa, [-1700, 820]]];
  for (let i = 0; i < PASOS.length; i++) { const [x, z, t0] = PASOS[i]; K.push([t0 - .05, [x, z]]); if (i < PASOS.length - 1) K.push([PASOS[i + 1][2] - .75, [x, z]]); }
  const [x, z] = curvaPeOC(K, t), moving = K.some((k, i) => i < K.length - 1 && t > k[0] && t < K[i + 1][0] && (k[1][0] !== K[i + 1][1][0]));
  const hun = sm(seg(t, S.hunde + .15, S.hunde + 2.3)), enc = curvaPeOC([[S.A, 0], [S.crac1, 0], [S.crac1 + .4, .05], [S.crac2 + .4, .1], [S.crac3 + .4, .16]], t);
  let L = [.8 + .1 * Math.sin(t * 1.3), .85], R = [.8 + .1 * Math.sin(t * 1.1 + 2), .85];
  if (win(t, S.golpe, MANO.t + .6)) R = t < MANO.t - .25 ? [lerp(.8, -1.3, seg(t, S.golpe, S.golpe + .7)), 1] : [lerp(-1.3, 1.25, seg(t, MANO.t - .25, MANO.t)), 1];
  if (win(t, S.crac3, S.hunde + 2.5)) R = [lerp(.8, .2, seg(t, S.crac3, S.hunde)) + (t > S.hunde ? Math.sin(t * 9) * .25 : 0), 1];
  if (t > S.hunde) L = [-.9 + Math.sin(t * 8) * .3, 1];
  return { x, z, o: { h: 1600, k: 1, paso: moving ? (t * 1.0) % 1 : 0, golpe: destelloPeOC(t, G.filter(g => g.t >= S.crac1 && g.t <= S.hunde).map(g => ({ ...g, jefe: 1 }))), encoge: enc, arbol: .4, hunde: hun, agua: hun > 0 ? 0 : undefined, brazoL: L, brazoR: R,
    cara: { angry: !win(t, S.hunde, S.tsss + 3), wide: win(t, S.hunde, S.tsss + 3), miedo: win(t, S.hunde + .5, S.tsss + 3), talk: hablaTP('octavo', t) } } }; }
/* Ramiro en la fase 2 */
function ramF2OC(t) { const { S, MANO, MUELLE, LINA, CER } = F2_OC, R = { x: 300, y: 0, z: 960, p: 'guard', eye: 'f', wet: true, flip: true, rot: 0, sx: 1, sy: 1, lin: 0 };
  const corre = (a, b, t0, t1) => { const u = seg(t, t0, t1); return { x: lerp(a[0], b[0], u), z: lerp(a[1], b[1], u), p: u > 0 && u < 1 ? (Math.floor(t * 9) % 2 ? 'walk0' : 'walk1') : 'guard', lin: u > 0 && u < 1 ? Math.sign(b[0] - a[0]) : 0, flip: u > 0 && u < 1 ? b[0] < a[0] : true }; };
  if (t < S.aqui) return { ...R, ...corre([-1100, 760], [300, 960], S.A, S.aqui - .2), eye: 'f' };
  if (t < S.mas + .7) return { ...R, p: hablaTP('ramiro', t) ? 'chopUp' : 'guard' };
  if (t < MANO.t - .3) return { ...R, ...corre([300, 960], [MANO.x, MANO.z], S.mas + .7, S.masE) };
  /* el manotazo: se desliza por el hielo (cuac-fu en patines) */
  if (t < S.crac1) { const u = seg(t, MANO.t - .3, MANO.t + .75); return { ...R, x: lerp(MANO.x, 1300, sm(u)), z: lerp(MANO.z, 1000, u), p: u > 0 && u < 1 ? 'crouch' : 'guard', sx: u > 0 && u < 1 ? 1.25 : 1, sy: u > 0 && u < 1 ? .66 : 1, rot: u > 0 && u < 1 ? .15 : 0, lin: u > 0 && u < 1 ? 1 : 0, flip: !(u > 0 && u < 1), desliza: u > 0 && u < 1, eye: 'f' }; }
  if (t < S.hunde + .1) return { ...R, x: 1300, z: 1000, p: hablaTP('ramiro', t) ? 'chopUp' : 'guard', eye: win(t, S.crac3, S.hunde) ? 'w' : 'f' };
  /* el hielo se abre: salta al pantalán */
  if (t < S.gira + .4) { const u = seg(t, S.hunde + .1, S.hunde + .7); return { ...R, x: lerp(1300, MUELLE[0], u), y: lerp(0, MUELLE[1], u) + Math.sin(u * PI) * 110, z: lerp(1000, MUELLE[2], u), p: u > 0 && u < 1 ? 'tuck' : t > S.baja ? 'stand' : 'guard', rot: u > 0 && u < 1 ? u * TAU : 0, eye: win(t, S.tsss, S.silencio) ? 'w' : 'f' }; }
  /* la cerilla vuela hacia Lina: baja del pantalán y corre por el hielo */
  if (t < S.salta) { const j = seg(t, S.gira + .4, S.gira + .8), u = seg(t, S.gira + .8, S.salta - .05); if (j < 1) return { ...R, x: lerp(MUELLE[0], 1450, j), y: lerp(MUELLE[1], 0, j) + Math.sin(j * PI) * 50, z: MUELLE[2], p: 'tuck', eye: 'w' };
    return { ...R, x: lerp(1450, 150, u), z: lerp(990, 935, u), p: Math.floor(t * 10) % 2 ? 'walk0' : 'walk1', lin: -1, flip: true, eye: 'f' }; }
  /* salta entre los dos: queda a 120 de cada uno, mirando a la cerilla */
  if (t < S.conla) { const u = seg(t, S.salta, S.salta + .55); return { ...R, x: lerp(150, LINA[0] + 120, u), y: Math.sin(u * PI) * 120, z: lerp(935, 905, u), p: u < 1 ? 'kick' : 'guard', flip: u < .5, rot: u < 1 ? -.2 : 0, eye: 'f' }; }
  return { ...R, x: LINA[0] + 120, z: 905, p: 'guard', flip: false, eye: 'f' }; }
/* la cerilla sola: sale girando de la nube y cae junto a Lina; salta al paraguas y vuelve */
function cerF2OC(t) { const { S, HOYO, CER, LINA } = F2_OC; if (t < S.gira) return null; const C = { x: CER[0], y: 0, z: CER[1], rot: 0, f: { angry: true }, flip: true };
  if (t < S.cae) { const u = seg(t, S.gira, S.cae); return { ...C, x: lerp(HOYO.x, CER[0], u), y: lerp(900, 0, u * u) + Math.sin(u * PI) * 350, z: lerp(HOYO.z, CER[1], u), rot: u * TAU * 4, f: { wide: true } }; }
  if (t < S.cae + .3) { const u = seg(t, S.cae, S.cae + .3); return { ...C, y: Math.sin(u * PI) * 25, rot: (1 - u) * .6 }; }
  /* salta al paraguas (y vuelve a su sitio) */
  if (win(t, S.fuss - .35, S.fuss + .45)) { const u = seg(t, S.fuss - .35, S.fuss), v = seg(t, S.fuss, S.fuss + .45); const P = [LINA[0] + 70, 70, LINA[1] - 8];
    return t < S.fuss ? { ...C, x: lerp(CER[0], P[0], u), y: lerp(0, P[1], u) + Math.sin(u * PI) * 50, z: lerp(CER[1], P[2], u), rot: -u * 1.2, f: { angry: true } } : { ...C, x: lerp(P[0], CER[0], v), y: lerp(P[1], 0, v) + Math.sin(v * PI) * 40, z: lerp(P[2], CER[1], v), rot: (1 - v) * 1.2, f: { angry: true } }; }
  return { ...C, f: { angry: !win(t, S.salta, S.salta + .6), wide: win(t, S.salta, S.salta + .6), talk: hablaTP('octavo', t) }, flip: t < S.salta }; }
/* el agujero grande en el lado fino: agua negra, el borde roto y los témpanos que flotan (u 0…1 se abre) */
function agujeroGrandeOC(t, x, z, rx, rz, u) { if (u < .01) return; const n = 26, pts = []; for (let i = 0; i < n; i++) { const a = i / n * TAU, r = (.78 + .3 * hsh(i, 71)) * u; pts.push([x + Math.cos(a) * rx * r, -.6, z + Math.sin(a) * rz * r]); }
  const P = poly3(pts); if (!P) return; ctx.save(); ctx.fillStyle = 'rgb(14,26,40)'; ctx.fill(P); ctx.strokeStyle = 'rgba(236,246,255,.9)'; ctx.lineWidth = Math.max(1.5, 7 * PS(z)); ctx.stroke(P);
  /* el brillo de la luna y el resplandor del fuego que se ahoga en el agua */ ctx.clip(P); const c = PJ(x - rx * .2, -.6, z - rz * .2), s = PS(z); ctx.globalCompositeOperation = 'lighter';
  for (let i = 0; i < 5; i++) { const ph = (t * .3 + i / 5) % 1; ctx.strokeStyle = `rgba(160,190,230,${.25 * (1 - ph)})`; ctx.lineWidth = Math.max(1, 2 * s); ctx.beginPath(); ctx.ellipse(c[0], c[1], rx * ph * s, rz * ph * s, 0, 0, TAU); ctx.stroke(); }
  ctx.restore();
  /* los témpanos rotos que flotan y cabecean */ for (let i = 0; i < 9; i++) { const a = hsh(i, 72) * TAU, r = (.35 + hsh(i, 73) * .45) * u, px = x + Math.cos(a) * rx * r, pz = z + Math.sin(a) * rz * r, w = 30 + hsh(i, 74) * 60, bob = Math.sin(t * 2 + i) * 2;
    const q = poly3([[px - w, -2 + bob, pz - w * .3], [px + w * .7, -2 - bob, pz - w * .35], [px + w, -2 + bob, pz + w * .25], [px - w * .6, -2, pz + w * .3]]); if (q) { ctx.fillStyle = 'rgb(214,232,246)'; ctx.fill(q); ctx.strokeStyle = 'rgba(255,255,255,.9)'; ctx.lineWidth = 1; ctx.stroke(q); } } }
/* el pueblo en la orilla de acá: miran, se asustan, se abrazan */
function orillaPeOC(put_, t, f = {}) { const S = OCFU2, susto = win(t, S.llega, S.galleta) ? 1 : 0;
  const L = [['rosa', -420, 470], ['tempano', -1100, 520], ['caudal', -700, 560], ['beige', -1450, 560], ['fermin', -250, 430], ['teo', 60, 470], ['valeria', 220, 440], ['pipa', 360, 480], ['tito', -1250, 600], ['tarifa', -1750, 460]];
  for (const [id, x0, z0] of L) { const { pos, ...o } = f[id] || {}, [x, z] = pos || [x0, z0], ff = { wide: susto && id !== 'tempano', worry: id === 'fermin' || id === 'rosa', ...o };
    vecPeOC(put_, t, id, ff, x, z, { flip: x > 0 || (pos && pos[2]), after: id === 'rosa' && typeof cuboOC === 'function' ? () => cuboOC(x + (pos && pos[2] ? -26 : 26), -30, z - 3, 1, { lleno: 0 }) : undefined }); } }
function sceneFase2OC(t) { T_TP = t; const { S, PASOS, HOYO, MANO, LINA, MUELLE, G } = F2_OC, tf = paradaPeOC(t, G), inc = incF2OC(tf), R = ramF2OC(tf), C = cerF2OC(tf), gx = inc.x, gz = inc.z, hE = 1600 * (1 - .6 * inc.o.encoge);
  const ram = (k = .8, sy = -30, d = 260) => cuTP('ramiro', R.x, R.z, k, { y: R.y, sy, d });
  const cam = planoTP(tf, [[S.A, t2 => camKeys(t2, [[S.A, cEnc(-200, 1300, .36, -300, 0, -1800, -300)], [S.corre, cEnc(0, 1300, .4, -300, 0, -1800, -300)]])],
    [S.corre + .6, t2 => { const r = ramF2OC(t2); return cEnc(r.x + 80, r.z, 2.4, -40, 40, r.z - 420, -60); }], [S.aqui, ram(.8, -30)], [S.llega, cEnc(-1500, 900, .42, -700, 20, -1300, -250)],
    [S.pisa, cEnc(-1450, 880, 1.3, -120, 60, 620, -30)], [S.mas, cuTP('tempano', -1100, 520, .7, { sy: -30, d: 300 })], [S.masE, t2 => { const r = ramF2OC(t2); return cEnc(r.x - 300, 1050, .45, -650, 20, -800, -200); }],
    [MANO.t - .4, t2 => { const r = ramF2OC(t2); return cEnc(r.x + 40, r.z, 2.2, -40, 50, r.z - 450, -40); }], [S.crac1 - .3, cEnc(80, 1150, 1.2, -150, 80, 620, -20)], [S.crac2 - .3, cEnc(400, 1150, .6, 0, 120, 450, -1200)],
    [S.huyes, t2 => cEnc(incF2OC(t2).x, incF2OC(t2).z, 1.6, -(hE * .88 + 40), -60, incF2OC(t2).z - 700, -(hE * .88))], [S.espero, ram(.8, -30)], [S.crac3 - .3, cEnc(820, 1160, 1.2, -150, 80, 620, -20)],
    [S.galleta, cuTP('tempano', -1100, 520, .7, { sy: -30, d: 300 })], [S.hunde, cEnc(1000, 1150, .4, -650, 30, -900, -200)], [S.tsss, t2 => camKeys(t2, [[S.tsss, cEnc(-95, 1150, .4, -1125, -100, -2000, -200)], [S.baja, cEnc(-60, 1150, .38, -1150, -100, -2000, -200)]])],
    [S.baja, cEnc(-600, 500, 1.4, -80, 0, 100, -110)], [S.silencio, cEnc(700, 1100, .55, -300, 30, -600, -200)], [S.gira, t2 => { const c = cerF2OC(t2); return cEnc(c.x, c.z, 2.0, -c.y - 20, 0, Math.max(620, c.z - 500), -c.y - 40); }],
    [S.cae - .1, cEnc(-130, 900, 3.0, -35, 30, 620, -30)], [S.ardes, t2 => { const c = cerF2OC(t2); return cEnc(c.x - 20, c.z, 8, -20, -30, c.z - 200, -22); }],
    [S.abre, cEnc(-180, 900, 3.0, -45, 20, 520, -55)], [S.fuss - .4, cEnc(-230, 895, 3.6, -70, 20, 580, -75)], [S.paraguas, cuTP('linaI', LINA[0], LINA[1], .8, { sy: -30, d: 280 })],
    [S.suelta, cEnc(-180, 900, 3.0, -45, 20, 520, -55)], [S.salta - .3, cEnc(-100, 910, 2.4, -50, 30, 480, -60)], [S.conla, cuTP('ramiro', R.x, R.z, .75, { y: R.y, sy: -30, d: 260, dx: 60 })]]);
  camSet(tiemblaPeOC(win(t, S.hunde, S.baja) ? shake(cam, t, .3 * (1 - seg(t, S.tsss + 1, S.baja))) : cam, t, G.concat(PASOS.slice(0, -1).map(p => ({ t: p[2], pw: .7 })))));
  fill('#000');
  const grietas_ = [[MANO.x, MANO.z, seg(tf, MANO.t, MANO.t + .5), 11]].concat(PASOS.slice(5).map(([x, z, t0], i) => [x, z - 10, seg(tf, t0, t0 + .6) * (1 + i * .25), 20 + i]));
  drawEstanque(t, { night: 1, snow: .5, cracks: grietas_, hole: tf > S.hunde ? [HOYO.x, HOYO.z] : null,
    items: put_ => {
      /* el agujero y los charcos de las pisadas, a ras del hielo (antes que nadie) */
      put_(HOYO.z + HOYO.rz + 5, () => agujeroGrandeOC(t, HOYO.x, HOYO.z, HOYO.rx, HOYO.rz, sm(seg(tf, S.hunde, S.hunde + .6))));
      if (typeof pisadasFuegoOC === 'function') pisadasFuegoOC(t, PASOS.slice(0, -1).map(([x, z, t0], i) => [x + (i % 2 ? 90 : -90), z, t0]), { put: put_, hielo: true, k: 4, dur: 2.2 });
      /* el fuego del manotazo cae sobre el hielo */ if (win(tf, MANO.t - .1, MANO.t + 2.2)) put_(MANO.z, () => { const a = tf - MANO.t; if (a > 0) { fuegoGE(t, MANO.x, 0, MANO.z, 260, 200, 1 - seg(a, .6, 2.2), 71, { direct: true }); brasasGE(t, MANO.x, -20, MANO.z, 260, 300, 1 - seg(a, .5, 2), 20, 7); } });
      /* el Incendio */ put_(gz, () => incPeOC(t, gx, gz, inc.o));
      /* Ramiro, Lina y la cerilla */ ramPeOC(put_, tf, { ...R, after: R.desliza ? () => { const s = PS(R.z); for (let i = 0; i < 10; i++) { const u = (tf * 3 + i / 10) % 1, p = PJ(R.x - 30 - u * 120, -6 - Math.sin(u * PI) * 30, R.z); ctx.fillStyle = `rgba(220,240,255,${.7 * (1 - u)})`; ctx.fillRect(p[0], p[1], (2 + u * 4) * s, (2 + u * 4) * s); } } : undefined });
      const lf = { wide: win(t, S.cae, S.abre) || win(t, S.fuss, S.suelta + .5), sad: t > S.suelta + .6, angry: false };
      vecPeOC(put_, t, 'linaI', lf, LINA[0], LINA[1], { flip: false, after: () => { const abre = clamp((tf - S.abre) / .25);
        if (tf < S.abre) { const p = PJ(LINA[0] + 30, -20, LINA[1] - 3), q = PJ(LINA[0] + 40, -78, LINA[1] - 3), s = PS(LINA[1]); ctx.strokeStyle = 'rgb(232,110,150)'; ctx.lineWidth = Math.max(2, 7 * s); ctx.beginPath(); ctx.moveTo(p[0], p[1]); ctx.lineTo(q[0], q[1]); ctx.stroke(); }
        else if (tf < S.suelta && typeof paraguasArdeOC === 'function') paraguasArdeOC(t, S.fuss, LINA[0] + 62, -78, LINA[1] - 6, { rot: 1.05, k: lerp(.3, .85, abre), lado: 1 }); } });
      if (tf >= S.suelta && typeof paraguasArdeOC === 'function') { const u = seg(tf, S.suelta, S.suelta + .5); put_(LINA[1] - 20, () => paraguasArdeOC(t, S.fuss, LINA[0] + lerp(62, 110, u), lerp(-78, -4, u * u), LINA[1] - 20, { rot: lerp(1.05, 1.5, u), k: .85, lado: 1 })); }
      if (C) luchador(put_, 'octavo', { ph: Math.floor(t * 10) % 4, llama: 1, ...C.f }, C.x, C.y, C.z, { rot: C.rot, flip: C.flip, k: 1, after: () => { const p = PJ(C.x, -C.y - 30, C.z), s = PS(C.z); LGT(p[0], p[1], 260 * s / Math.max(1, CAM.zoom * .5), '255,170,80', .55); LGF(p[0], p[1], 40 * s, '255,230,170', .4); } });
      /* el pueblo en la orilla */ orillaPeOC(put_, t, { tempano: { happy: win(t, S.galleta, S.tsss) || win(t, S.baja, S.gira), talk: hablaTP('tempano', t) } });
    },
    fx: () => {
      if (typeof columnaVaporOC === 'function') columnaVaporOC(t, S.tsss, HOYO.x, HOYO.z, { dur: 9.5, k: 1, h: 3000 });
      if (C && t < S.cae) brasasGE(t, C.x, -C.y, C.z, 40, 160, 1, 12, 4);
      for (const I of G) onoPeOC(tf, I);
      if (t > S.tsss) onomaGO(t, S.tsss + .1, '¡TSSSSSSSSS!', .5, .3, '236,244,255');
      if (t > S.salta && t < S.salta + 1) onomaGO(t, S.salta + .45, '¡HUP!', .46, .3, '255,240,200');
      if (R.lin) lineasPeOC(tf, R.x, R.y, R.z, R.lin);
    } });
  postFx(t, { tone: [214, 222, 255], vig: .62 }); }
/* un charco de deshielo en el hielo (la huella del gigante que se quedó en agua): agua negra con el borde blanco */
function charcoHieloOC(t, x, z, r, k = 1) { if (k < .01 || z - CAM.z < 20) return; const P = poly3(Array.from({ length: 14 }, (_, i) => { const a = i / 14 * TAU, rr = r * (.85 + .25 * hsh(i, x * .01)); return [x + Math.cos(a) * rr, -.5, z + Math.sin(a) * rr * .42]; }));
  if (!P) return; ctx.save(); ctx.globalAlpha = k; ctx.fillStyle = 'rgb(22,40,60)'; ctx.fill(P); ctx.strokeStyle = 'rgba(230,244,255,.8)'; ctx.lineWidth = Math.max(1, 3 * PS(z)); ctx.stroke(P);
  const c = PJ(x - r * .2, -.5, z), s = PS(z); ctx.fillStyle = 'rgba(170,200,240,.25)'; ctx.beginPath(); ctx.ellipse(c[0], c[1], r * .4 * s, r * .08 * s, 0, 0, TAU); ctx.fill(); ctx.restore(); }

/* =====================================================================
   FASE 3 · EL AIRE · el duelo en el hielo: un pato empapado contra una cerilla del tamaño de su ala
   Ramiro (−180, 905) entre Lina (que se aparta a (−430, 830)) y la cerilla (−60, 900); el charco de la huella (−340, 1060);
   los juncos helados de la orilla izquierda (x −1700…−1250, z 820…960); Caudal en la orilla (−700, 560).
   ===================================================================== */
const F3_OC = (() => { const S = OCFU3;
  const R0 = [-180, 905], C0 = [-60, 900], LINA = [-560, 800], POZA = [-340, 1060], JUNCO = [-1480, 880, 175], CAE = [-1360, 862], CAU = [-700, 560];
  const FED = { t0: S.fedora + .05, dur: 1.95, A: [-150, -45, 902], B: [260, -95, 980], prende: S.fedora + .9 };
  /* juncos helados: [x, z, alto, semilla]; el último es el alto, el que corta la patada */
  const JUNCOS = Array.from({ length: 22 }, (_, i) => [-1720 + hsh(i, 81) * 460, 800 + hsh(i, 82) * 170, 70 + hsh(i, 83) * 70, i]).concat([[JUNCO[0], JUNCO[1], JUNCO[2], 99]]);
  const G = [{ t: S.bloquea, x: -150, y: 40, z: 900, pw: 2, ono: '¡TSSS!', col: '230,240,255', cc: '230,240,255' },
    { t: FED.prende, x: 0, y: 80, z: 940, pw: 1, ono: '¡FUSS!', col: '255,140,70', chispa: false },
    { t: S.apaga + .5, x: POZA[0], y: 20, z: POZA[1], pw: 1.5, ono: '¡TSSS!', col: '230,240,255', cc: '230,240,255' },
    { t: S.venda + .35, x: -170, y: 30, z: 900, pw: 1.5, ono: '¡FSST!', col: '255,170,90' },
    { t: S.patada, x: JUNCO[0] + 20, y: 100, z: JUNCO[1] - 4, pw: 2, ono: '¡CHAS!' },
    { t: S.golpe, x: CAE[0] + 30, y: 55, z: CAE[1] - 4, pw: 2.4, ono: '¡PAF!' },
    { t: S.clonc, x: CAU[0], y: 60, z: CAU[1] - 30, pw: 3, ono: '¡CLONC!', col: '230,230,236', cc: '230,230,236' }];
  return { S, R0, C0, LINA, POZA, JUNCO, CAE, CAU, FED, JUNCOS, G }; })();
/* Ramiro en la fase 3 (siempre empapado) */
function ramF3OC(t) { const { S, R0, POZA, JUNCO, CAE, FED } = F3_OC, R = { x: R0[0], y: 0, z: R0[1], p: 'guard', eye: 'f', wet: true, flip: false, rot: 0, sx: 1, sy: 1, lin: 0, hat: true, chamusca: 0 };
  const va = (a, b, t0, t1, alto = 0) => { const u = seg(t, t0, t1); return { x: lerp(a[0], b[0], u), z: lerp(a[1], b[1], u), y: Math.sin(u * PI) * alto, u }; };
  R.hat = !win(t, S.fedora + .05, S.apaga + .9); R.chamusca = t > S.venda + .35 ? 1 - seg(t, S.venda + 1.5, S.juncos + 2.6) * .7 : 0;
  if (t < S.bloquea - .25) return { ...R, p: 'guard' };
  if (t < S.fedora) return { ...R, p: t < S.bloquea + .5 ? 'block' : 'guard', eye: win(t, S.bloquea, S.bloquea + .4) ? 's' : 'f', rot: t < S.bloquea + .5 ? -.12 * Math.exp(-Math.max(0, t - S.bloquea) * 5) : 0 };
  if (t < S.arde) return { ...R, p: t < S.fedora + .35 ? 'chopUp' : 'guard', eye: 'f' };
  if (t < S.apaga) return { ...R, p: t > FED.t0 + FED.dur - .2 ? 'reach' : 'guard', eye: 'w' };
  /* corre al charco y apaga la fedora en el agua */
  if (t < S.nueve) { const m = va(R0, [POZA[0] + 70, POZA[1] - 40], S.apaga, S.apaga + .45), b = va([POZA[0] + 70, POZA[1] - 40], R0, S.apaga + 1.0, S.nueve - .1);
    if (t < S.apaga + .45) return { ...R, x: m.x, z: m.z, p: Math.floor(t * 9) % 2 ? 'walk0' : 'walk1', flip: true, lin: -1 };
    if (t < S.apaga + 1.0) return { ...R, x: POZA[0] + 70, z: POZA[1] - 40, p: 'crouch', flip: true, eye: 's' };
    return { ...R, x: b.x, z: b.z, p: b.u < 1 ? (Math.floor(t * 9) % 2 ? 'walk0' : 'walk1') : 'guard', flip: b.u < 1 }; }
  /* la venda chamuscada: da un salto */
  if (t < S.juncos) { const u = seg(t, S.venda + .35, S.venda + 1.0); return { ...R, p: u > 0 && u < 1 ? (Math.floor(t * 16) % 2 ? 'shake' : 'shake2') : 'guard', y: Math.sin(u * PI) * 40, eye: u > 0 && u < 1 ? 'w' : 'f', flip: t > S.venda + .6 }; }
  /* la persecución entre los juncos */
  if (t < S.patada - .35) { const u = seg(t, S.juncos, S.arriba + .2), x = lerp(R0[0], JUNCO[0] + 130, u), z = lerp(R0[1], JUNCO[1] + 5, u); return { ...R, x, z, y: Math.abs(Math.sin(u * PI * 5)) * 18 * (u < 1 ? 1 : 0), p: u < 1 ? (Math.floor(t * 11) % 2 ? 'walk0' : 'walk1') : 'guard', flip: true, lin: u < 1 ? -1 : 0, eye: 'f' }; }
  /* la patada que corta el junco */
  if (t < S.cae) { const u = seg(t, S.patada - .35, S.patada + .1); return { ...R, x: JUNCO[0] + 130 - Math.sin(u * PI) * 60, z: JUNCO[1] + 5, y: Math.sin(u * PI) * 90, p: u > .3 && u < 1 ? 'kick' : 'guard', flip: true, rot: u > .3 && u < 1 ? .25 : 0 }; }
  /* espera a la cerilla, llama a Caudal, la golpea con el ala */
  const pos = [CAE[0] - 120, CAE[1] + 4];
  if (t < S.golpe - .3) { const u = seg(t, S.cae, S.cae + .5); return { ...R, x: lerp(JUNCO[0] + 130, pos[0], u), z: lerp(JUNCO[1] + 5, pos[1], u), p: 'guard', flip: false, beak: hablaTP('ramiro', t), eye: 'f' }; }
  if (t < S.entra) { const u = seg(t, S.golpe - .3, S.golpe); return { ...R, x: pos[0] + u * 40, z: pos[1], p: t < S.golpe ? 'chopUp' : 'punchN', sx: t > S.golpe && t < S.golpe + .4 ? 1.1 : 1, flip: false, rot: t < S.golpe ? .1 : -.08 }; }
  const u = seg(t, S.clonc + 1.2, S.nieve + 2.4), x = lerp(pos[0] + 40, -1060, u), z = lerp(pos[1], 700, u);
  return { ...R, x, z, p: u > 0 && u < 1 ? (Math.floor(t * 6) % 2 ? 'walk0' : 'walk1') : t > S.clonc ? 'stand' : 'guard', flip: false, eye: t > S.nieve + 2.6 && blinkAt(t, 3) ? 's' : t > S.clonc + .5 ? 'o' : 'f' }; }
/* la cerilla en la fase 3 (null cuando ya está dentro de Caudal) */
function cerF3OC(t) { const { S, C0, R0, JUNCO, CAE, CAU, FED } = F3_OC, C = { x: C0[0], y: 0, z: C0[1], rot: 0, f: { angry: true }, flip: true, llama: 1 };
  const arco = (a, b, t0, t1, alto) => { const u = seg(t, t0, t1); return { x: lerp(a[0], b[0], u), y: lerp(a[1], b[1], u) + Math.sin(u * PI) * alto, z: lerp(a[2], b[2], u), u }; };
  C.f.talk = hablaTP('octavo', t);
  if (t < S.bloquea - .4) { const h = Math.abs(Math.sin((t - S.A) * PI / .45)) * 26; return { ...C, x: C0[0] + Math.sin((t - S.A) * 3) * 25, y: t > S.salta1 ? h : 0 }; }
  if (t < S.bloquea) { const q = arco([C0[0], 0, C0[1]], [R0[0] + 30, 40, R0[1] - 3], S.bloquea - .4, S.bloquea, 60); return { ...C, ...q, rot: -q.u * 1.4, f: { angry: true } }; }
  if (t < S.bloquea + .55) { const q = arco([R0[0] + 30, 40, R0[1] - 3], [C0[0] + 20, 0, C0[1]], S.bloquea, S.bloquea + .55, 50); return { ...C, ...q, rot: q.u * TAU, f: { hit: q.u < .5, angry: q.u >= .5 }, llama: .75 + .25 * q.u }; }
  /* la fedora: salta y la toca al pasar (la prende) */
  if (win(t, FED.prende - .3, FED.prende + .35)) { const q = arco([C0[0] + 20, 0, C0[1]], [C0[0] + 20, 0, C0[1]], FED.prende - .3, FED.prende + .35, 95); return { ...C, ...q, rot: Math.sin(q.u * PI) * .6, f: { angry: true, wide: false } }; }
  /* la venda: salta al ala y huye hacia los juncos */
  if (t >= S.venda && t < S.juncos) { if (t < S.venda + .35) { const q = arco([C0[0] + 20, 0, C0[1]], [R0[0] + 25, 32, R0[1] - 3], S.venda, S.venda + .35, 40); return { ...C, ...q, rot: -q.u }; }
    const q = arco([R0[0] + 25, 32, R0[1] - 3], [-430, 0, 880], S.venda + .35, S.venda + .9, 70); return { ...C, ...q, rot: q.u * TAU, f: { angry: true, talk: false } }; }
  if (t >= S.juncos && t < S.arriba) { const u = seg(t, S.juncos, S.arriba - .1), x = lerp(-430, JUNCO[0] + 40, u), z = lerp(880, JUNCO[1], u); return { ...C, x, z, y: Math.abs(Math.sin(u * PI * 7)) * 30, flip: true, f: { angry: true } }; }
  /* arriba del junco alto; la patada lo corta y el trozo cae con ella; luego cae girando al hielo */
  if (t >= S.arriba && t < S.cae) { const q = arco([JUNCO[0] + 40, 0, JUNCO[1]], [JUNCO[0], JUNCO[2], JUNCO[1] - 2], S.arriba, S.arriba + .4, 30), ca = seg(t, S.patada, S.cae), tip = juncoTipOC(t);
    if (t < S.patada) return { ...C, ...q, flip: false, f: { angry: q.u < 1, happy: false, talk: false } };
    return { ...C, x: tip[0], y: tip[1], z: tip[2], rot: ca * 1.2, f: { wide: true } }; }
  if (t >= S.cae && t < S.golpe - .45) { const tip = juncoTipOC(S.cae), q = arco([tip[0], tip[1], tip[2]], [CAE[0], 0, CAE[1]], S.cae, S.cae + .5, 40); return { ...C, ...q, rot: q.u < 1 ? q.u * TAU * 2 : 0, f: { hit: q.u < 1, angry: q.u >= 1 }, flip: true }; }
  /* salta a por Ramiro y el ala la manda a la caja fuerte (empieza lenta: la cámara lenta) */
  if (t >= S.golpe - .45 && t < S.golpe) { const q = arco([CAE[0], 0, CAE[1]], [CAE[0] - 20, 55, CAE[1] - 2], S.golpe - .45, S.golpe, 20); return { ...C, ...q, flip: true, f: { angry: true } }; }
  if (t >= S.golpe && t < S.entra) { const u = Math.pow(seg(t, S.golpe, S.entra), 2.2); return { ...C, x: lerp(CAE[0] - 20, CAU[0], u), y: lerp(55, 50, u) + Math.sin(u * PI) * 160, z: lerp(CAE[1] - 2, CAU[1] - 12, u), rot: u * TAU * 5, f: { hit: true }, flip: false, k: 1 - .25 * u }; }
  if (t >= S.entra) return null;
  return C; }
/* el junco alto: la punta (donde se sube la cerilla); la patada lo corta y el trozo de arriba cae hacia la izquierda */
function juncoTipOC(t) { const { S, JUNCO } = F3_OC, ca = sm(seg(t, S.patada, S.cae)), corte = 95, L = JUNCO[2] - corte, an = ca * 1.35; return [JUNCO[0] - Math.sin(an) * L, corte * (1 - ca * .9) + Math.cos(an) * L * (1 - ca * .2), JUNCO[1] - 2]; }
/* un junco helado: tallo, la espiga marrón y su gorro de nieve; el alto, cortado por la patada */
function juncoPeOC(t, x, z, h, seed) { const s = PS(z), b = PJ(x, 0, z); if (z - CAM.z < 20) return; const corta = seed === 99 && t > F3_OC.S.patada, sw = Math.sin(t * 1.4 + seed) * 3;
  ctx.lineCap = 'round'; ctx.strokeStyle = 'rgb(126,110,74)'; ctx.lineWidth = Math.max(1, 3 * s);
  const tallo = (x0, y0, x1, y1) => { const p = PJ(x0, -y0, z), q = PJ(x1, -y1, z); ctx.beginPath(); ctx.moveTo(p[0], p[1]); ctx.lineTo(q[0], q[1]); ctx.stroke(); };
  const espiga = (xx, yy, an) => { const p = PJ(xx, -yy, z); ctx.save(); ctx.translate(p[0], p[1]); ctx.rotate(an); ctx.fillStyle = 'rgb(112,72,42)'; ctx.fillRect(-3 * s, -22 * s, 6 * s, 22 * s); ctx.fillStyle = 'rgb(246,250,255)'; ctx.fillRect(-3.5 * s, -24 * s, 7 * s, 4 * s); ctx.restore(); };
  if (!corta) { tallo(x, 0, x + sw, h); espiga(x + sw, h, 0); for (const d of [-1, 1]) { const q = PJ(x + d * 18 + sw * .5, -(h * .55), z); ctx.beginPath(); ctx.moveTo(b[0], b[1]); ctx.quadraticCurveTo(b[0] + d * 6 * s, (b[1] + q[1]) / 2, q[0], q[1]); ctx.stroke(); } return; }
  tallo(x, 0, x, 95); const tp = juncoTipOC(t), an = sm(seg(t, F3_OC.S.patada, F3_OC.S.cae)) * 1.35; tallo(tp[0] + Math.sin(an) * (h - 95), tp[1] - Math.cos(an) * (h - 95) * (1 - an / 1.35 * .2), tp[0], tp[1]); espiga(tp[0], tp[1], -an); }
function sceneFase3OC(t) { T_TP = t; const { S, R0, LINA, POZA, JUNCO, CAE, CAU, FED, JUNCOS, G } = F3_OC, tf = paradaPeOC(t, G), R = ramF3OC(tf), C = cerF3OC(tf);
  const ram = (k = .8, sy = -30, d = 260, dx = 0) => cuTP('ramiro', R.x, R.z, k, { y: R.y, sy, d, dx }), cerCU = t2 => { const c = cerF3OC(t2) || { x: CAE[0], y: 0, z: CAE[1] }; return cEnc(c.x + 10, c.z, 9, -c.y - 22, -70, c.z - 180, -c.y - 24); };
  const lat = t2 => { const r = ramF3OC(t2); return cEnc(r.x - 120, r.z, 2.4, -45, 40, 640, -50); }, latB = t2 => { const r = ramF3OC(t2); return cEnc(r.x - 160, r.z, 1.8, -60, 60, 620, -160); }, latC = t2 => { const r = ramF3OC(t2); return cEnc(r.x - 100, r.z, 3.0, -30, 40, 660, -18); };
  const cam = planoTP(tf, [[S.A, cEnc(-140, 905, 3.0, -45, 20, 525, -50)], [S.bloquea - .1, cEnc(-150, 902, 4.8, -40, 20, 660, -45)], [S.secaras, cerCU], [S.fedora, cEnc(40, 940, 1.6, -80, 40, 420, -110)],
    [S.arde, cEnc(-120, 920, 2.6, -70, 30, 560, -80)], [S.apaga, cEnc(POZA[0] + 40, POZA[1] - 20, 3.0, -30, 40, 700, -40)], [S.nueve, cerCU], [S.venda, ram(.8, -20, 260)],
    [S.juncos, lat], [S.juncos + .9, latB], [S.juncos + 1.8, latC], [S.arriba, cEnc(JUNCO[0] + 40, JUNCO[1], 4.0, -130, 40, 640, -10)], [S.patada - .4, cEnc(JUNCO[0] + 60, JUNCO[1], 3.0, -90, 30, 620, -80)],
    [S.cae, cEnc(CAE[0] - 40, CAE[1], 2.6, -50, 40, 620, -60)], [S.llama, ram(.8, -30, 260)], [S.caudal, cuTP('caudal', CAU[0], CAU[1], .7, { sy: -40, d: 300 })],
    [S.golpe - .5, cEnc(CAE[0] - 60, CAE[1], 3.0, -50, 30, 620, -55)], [S.golpe + .62, cEnc(-1020, 720, 1.2, -90, 30, 100, -110)], [S.entra - .15, cEnc(CAU[0], CAU[1], 3.2, -60, 30, CAU[1] - 300, -70)],
    [S.custodia, cuTP('caudal', CAU[0], CAU[1], .7, { sy: -40, d: 300 })], [S.clonc - .1, cEnc(CAU[0], CAU[1], 2.2, -60, 30, CAU[1] - 380, -80)],
    [S.nieve, t2 => camKeys(t2, [[S.nieve, cEnc(-800, 690, 1.05, -110, 70, -150, -230)], [S.END, cEnc(-860, 700, 1.3, -80, 70, -150, -230)]])]]);
  camSet(tiemblaPeOC(cam, t, G));
  fill('#000');
  const H2 = F2_OC.HOYO, lento = win(t, S.golpe, S.golpe + .7);
  drawEstanque(t, { night: 1, snow: t > S.nieve ? .9 : .45, hole: [H2.x, H2.z], cracks: F2_OC.PASOS.slice(5).map(([x, z], i) => [x, z - 10, 1 + i * .25, 20 + i]),
    items: put_ => {
      put_(H2.z + H2.rz + 5, () => agujeroGrandeOC(t, H2.x, H2.z, H2.rx, H2.rz, 1));
      F2_OC.PASOS.slice(0, -1).forEach(([x, z], i) => put_(z + 40, () => charcoHieloOC(t, x + (i % 2 ? 90 : -90), z, i === 4 ? 120 : 80)));
      /* el vapor que aún sale del agujero */ put_(H2.z, () => vaporGE(t, Math.floor(t / 3.4) * 3.4, H2.x, -10, H2.z, 420, .5, 3.4));
      /* los juncos helados */ for (const [x, z, h, sd] of JUNCOS) put_(z, () => juncoPeOC(t, x, z, h, sd));
      /* Ramiro, la fedora, la cerilla, Lina, Caudal y el pueblo */
      ramPeOC(put_, tf, R);
      if (C) luchador(put_, 'octavo', { ph: Math.floor(t * 10) % 4, llama: Math.round(C.llama * 4) / 4, ...C.f }, C.x, C.y, C.z, { rot: C.rot, flip: C.flip, k: C.k ?? 1, after: () => { const p = PJ(C.x, -C.y - 30, C.z), s = PS(C.z); LGT(p[0], p[1], 260 * s / Math.max(1, CAM.zoom * .5), '255,170,80', .55); LGF(p[0], p[1], 40 * s, '255,230,170', .4); } });
      const li = sm(seg(t, S.clonc + 1.4, S.nieve + 2.6)), lx = lerp(lerp(-300, LINA[0], seg(t, S.A, S.salta1 + .5)), -820, li), lz = lerp(lerp(900, LINA[1], seg(t, S.A, S.salta1 + .5)), 770, li);
      vecPeOC(put_, t, 'linaI', { wide: win(t, S.bloquea, S.secaras) || win(t, S.venda, S.juncos + 1) || win(t, S.golpe, S.clonc + .5), sad: win(t, S.A, S.bloquea), happy: t > S.clonc + .8 }, lx, lz, { flip: false });
      const ro = sm(seg(t, S.clonc + 1.6, S.nieve + 2.8)); orillaPeOC(put_, t, { caudal: { open: t > S.caudal + .15 && t < S.clonc ? 1 : 0, happy: win(t, S.custodia, S.END) && !win(t, S.clonc, S.clonc + .4), wide: win(t, S.entra - .2, S.custodia) }, rosa: { worry: t < S.clonc, happy: t > S.nieve + 2.4, pos: [lerp(-420, -930, ro), lerp(470, 660, ro), ro > .02] } });
    },
    fx: () => {
      /* la fedora bumerán: se va, la cerilla la toca y vuelve ardiendo; Ramiro la apaga */
      const P = fedoraVueloGE(tf, FED.t0, FED.dur, FED.A, FED.B, 50); if (P && tf > FED.prende) { fuegoGE(t, P[0], P[1] + 10, P[2], 50, 70, 1, 91, { direct: true }); brasasGE(t, P[0], P[1], P[2], 40, 120, 1, 10, 6); }
      if (win(tf, FED.t0 + FED.dur, S.apaga + .5)) { const r = ramF3OC(tf), p = toPx(PJ(r.x + (r.flip ? -24 : 24), -40 - r.y, r.z - 3)); fedoraPx(p[0], p[1], 34 * PS(r.z) * U, .3); T0(); fuegoGE(t, r.x + (r.flip ? -24 : 24), -50 - r.y, r.z - 3, 50, 60, 1 - seg(tf, S.apaga + .45, S.apaga + .55), 92, { direct: true }); }
      vaporGE(t, S.apaga + .5, POZA[0], -10, POZA[1] - 30, 160, 1, 2.4); vaporGE(t, S.bloquea, -150, -40, 898, 90, .9, 1.8);
      for (const I of G) onoPeOC(tf, I);
      if (lento) { franjasPeOC(t, S.golpe, S.golpe + .7); const p = toPx(PJ(CAE[0] + 10, -55, CAE[1])); focoPeOC(p[0], p[1], .6 * (1 - seg(t, S.golpe, S.golpe + .7))); }
      if (R.lin) lineasPeOC(tf, R.x, R.y, R.z, R.lin);
      if (C && C.f.hit && tf > S.golpe) brasasGE(t, C.x, -C.y, C.z, 30, 90, 1, 10, 8);
    } });
  if (t > S.nieve - .2) nieve(t, .5 * seg(t, S.nieve - .2, S.nieve + 1), { big: 1.3, speed: .7, camx: CAM.x * PS(1000) * U * .2 });
  postFx(t, { tone: [214, 222, 255], vig: .62 }); }
