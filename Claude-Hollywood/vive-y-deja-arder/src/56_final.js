/* =====================================================================
   VIVE Y DEJA ARDER · EL CORAZÓN Y EL FINAL (agente F)
   Diez segundos (OCDIE: la cerilla dentro de Caudal, Rosa de rodillas, la vela de Teo), La Noche de las Velas (OCVEL), Piloto (OCNAV:
   la llama piloto, la llamarada, la mesa larga, el paraguas, la venda), La bóveda (OCJUN: la Junta en catres y el siseo) y el cartel (OCCAR).
   Las cosas del agente A (velaOC, velaManoOC, pilotoOC, ELENCO.octavo) se llaman siempre con su guarda: si no existen, no se dibujan.
   Las ayudas de aquí llevan «FinOC» al final (para no chocar con los módulos que se escriben en paralelo).
   ===================================================================== */
LOAD_MO.push(['Encendiendo la Noche de las Velas…', () => {
  if (typeof EQX !== 'undefined' && !EQX.snow) estanquePaint();
  if (typeof KIX !== 'undefined' && !KIX.floor) cocinaPaint();
  if (typeof BRX !== 'undefined' && !BRX.suelo) brumaPaint();
  if (typeof BVX !== 'undefined' && !BVX.suelo) bovedaPaint(); }]);
/* dónde está cada uno (cm). La orilla del estanque: Caudal donde se quedó al cerrar la puerta (−700, 560) */
const DIE_OC = { cau: [-700, 560], rosa: [-585, 525], teo: [-815, 525], ram: [-470, 735], lina: [-350, 800], fer: [-215, 650], pipa: [-940, 720], pro: [-1070, 800], pat: [[-1180, 640], [-1250, 705], [-1320, 625]],
  BOCA: { x: 0, z: 1000 } };
/* ---------- ayudas ---------- */
const hayFinOC = n => typeof globalThis[n] === 'function';
const fundeFinOC = (t, S, fi = .8, fo = .8) => { fadeTo('#000', 1 - seg(t, S.A, S.A + fi)); if (fo > 0 && t > S.END - fo) fadeTo('#000', seg(t, S.END - fo, S.END)); };
/* la cara de la cerilla, cuantizada (elencoCanvas guarda un lienzo por combinación) */
const cerillaFinOC = (t, o = {}) => ({ ph: Math.floor(t * 10) % 4, palo: .1, ...o, llama: Math.round(clamp(o.llama ?? .25) * 20) / 20 });
/* el vaho: bocanadas blancas que salen del pico con el frío (en pantalla, desde la caja del sprite) */
function vahoFinOC(id, f, x, y, z, t, o = {}) { const C = coronaTP(id, f, x, y, z, o), c = C.cell, side = o.flip ? -1 : 1, bx = C.x + side * C.w * c * (o.ex ?? .42), by = C.y + C.h * c * (o.ey ?? .36), k = o.k ?? 1;
  ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0);
  for (let i = 0; i < 3; i++) { const P = 2.2 + hsh(i, 3) * .6, u = ((t + (o.seed ?? 0) * .37 + i * P / 3) % P) / P; if (u > .55) continue; const v = u / .55, px = bx + side * v * c * 9, py = by - v * c * 5 + Math.sin(v * 5 + i) * c, r = c * (1.4 + v * 4.5);
    const g = ctx.createRadialGradient(px, py, 0, px, py, r); g.addColorStop(0, `rgba(236,242,255,${(.5 * k * Math.sin(v * PI)).toFixed(3)})`); g.addColorStop(1, 'rgba(236,242,255,0)'); ctx.fillStyle = g; ctx.fillRect(px - r, py - r, 2 * r, 2 * r); }
  ctx.restore(); T0(); }
/* de rodillas: el sprite se hunde en la nieve hasta un 14 % de su alto (las patas) y se corta en el suelo; un montoncito de nieve tapa las rodillas */
function rodillaFinOC(put_, t, id, f, x, z, k, o = {}) { const E = ELENCO[id], c = elencoCanvas(id, f), hcm = c.height * E.cell, d = hcm * .14 * clamp(k), rows = c.height - d / E.cell;
  put_(o.zs ?? z - .3, () => { pxShadow(id, x, z, 0); pxDraw(id, f, x, -d, z, { flip: o.flip, crop: rows }); posMark(id, x, -d, z, ALTO[id] ?? 70);
    if (k > .05) { const p = PJ(x, 0, z - 4), s = PS(z); ctx.fillStyle = 'rgb(236,242,250)'; ctx.beginPath(); ctx.ellipse(p[0], p[1], 30 * s, 6 * s * clamp(k * 2), 0, PI, TAU); ctx.fill(); }
    if (o.after) o.after(-d); }); }
/* un sprite inclinado sin despegar el pie (pxBlit gira sobre el 45 % del alto): devuelve [x, y] (y negativa arriba) de la coronilla */
function inclinaFinOC(id, f, x, y, z, rot, o = {}) { const c = elencoCanvas(id, f), hs = c.height * ELENCO[id].cell * (o.k ?? 1), hp = hs * .45;
  pxDraw(id, f, x + hp * Math.sin(rot), y - hp * (1 - Math.cos(rot)), z, { k: o.k, rot, flip: o.flip }); return [x + hs * Math.sin(rot), -y - hs * Math.cos(rot)]; }
/* dónde quedó la cabeza de la cerilla en el primer plano (para su brillo en la capa de luz) */
const CAB_FIN_OC = [0, 0];
/* la cara y la boca de quien está de rodillas (como vecTP) */
const caraFinOC = (t, id, f, x, z) => ({ blink: blinkAt(t, x * .013 + z * .007), talk: hablaTP(id, t), ...f });
/* las farolas del estanque, dibujadas aquí para poder apagarlas (en la noche sin fuego de Almagre están apagadas); on(i) 0…1 */
function farolasFinOC(put_, on, sin = []) { EQ_LAMPS_FIN.forEach(([x, z], i) => { if (!sin.includes(i)) put_(z, () => { bill(EQX.lamp, x, 0, z); const k = on ? on(i) : 0;
  if (k > .02) { const p = PJ(x, -354, z), s = PS(z); LGT(p[0], p[1], 340 * s, '255,200,130', .6 * k); LGT(p[0], PJ(x, 0, z)[1], 300 * s, '255,190,120', .35 * k); LGF(p[0], p[1], 30 * s, '255,236,190', .7 * k); } }); }); }
const EQ_LAMPS_FIN = typeof EQ !== 'undefined' ? EQ.LAMPS.slice() : [];
/* el estanque de noche sin las farolas del decorado (las pone farolasFinOC) */
function estanqueFinOC(t, o) { const L0 = EQ.LAMPS; EQ.LAMPS = []; try { drawEstanque(t, o); } finally { EQ.LAMPS = L0; } }
/* la luz de una vela sobre lo que tiene alrededor (además de la suya pequeña): k 0…1, r en cm */
function luzVelaFinOC(x, y, z, k, r = 220, col = '255,190,110') { if (k < .01 || z - CAM.z < 20) return; const p = PJ(x, y, z), s = PS(z), q = Math.min(1, 1.4 / s), R = Math.min(r * s * q, 240), a = k * Math.pow(q, .9) * .8, fl = .9 + .1 * Math.sin(T_TP * 13 + x) * Math.sin(T_TP * 5.3);
  /* en los primeros planos la luz no crece con el zoom (o lava la imagen) */ LGT(p[0], p[1], R, col, .55 * a * fl); LGT(p[0], p[1], R * .35, '255,226,170', .3 * a * fl); }
/* un hilo de humo que sube desde (x, y, z) y se deshace: u 0…1 desde que se apagó */
function humoHiloFinOC(t, x, y, z, u, k = 1) { if (u <= 0 || u >= 1 || z - CAM.z < 6) return; const s = PS(z), a = (1 - u) * k, L = 20 + u * 50;
  ctx.save(); ctx.strokeStyle = `rgba(214,214,222,${(.8 * a).toFixed(3)})`; ctx.lineWidth = Math.max(.8, .9 * s); ctx.lineCap = 'round'; ctx.beginPath();
  for (let i = 0; i <= 24; i++) { const v = i / 24, p = PJ(x + Math.sin(v * 7 - t * 2.2) * 3 * v + v * v * 5, y - v * L, z); i ? ctx.lineTo(p[0], p[1]) : ctx.moveTo(p[0], p[1]); } ctx.stroke(); ctx.restore(); }
/* ---------- la boca de Caudal por dentro: el suelo de acero junto a la puerta (decorado propio, alrededor de DIE_OC.BOCA) ----------
   caja de acero x −62…62, techo y −64, de z 935 (el umbral) a 1060 (el fondo, con el arco pequeño de la bóveda al fondo).
   o.azul (0…1 la luz azul de la cerilla), o.calida (0…1 la de la vela), o.items(put_) */
function bocaFinOC(t, o = {}) { const B = DIE_OC.BOCA, X = B.x, Z0 = B.z - 65, Z1 = B.z + 60, Y = -64; lightsBegin(); T0(); fill('#07080c');
  const pq = (pts, col) => { const P = poly3(pts); if (P) { ctx.fillStyle = col; ctx.fill(P); } return P; };
  /* el fondo, con el arco que lleva a la bóveda (allí dentro, el oro a oscuras) */
  pq([[X - 62, Y, Z1], [X + 62, Y, Z1], [X + 62, 0, Z1], [X - 62, 0, Z1]], 'rgb(30,36,40)');
  { const c = PJ(X - 22, -18, Z1 - .5), s = PS(Z1); ctx.fillStyle = 'rgb(10,10,12)'; ctx.beginPath(); ctx.moveTo(c[0] - 13 * s, c[1] + 18 * s); ctx.lineTo(c[0] - 13 * s, c[1]); ctx.arc(c[0], c[1], 13 * s, PI, TAU); ctx.lineTo(c[0] + 13 * s, c[1] + 18 * s); ctx.closePath(); ctx.fill();
    const g = ctx.createRadialGradient(c[0], c[1] + 10 * s, 0, c[0], c[1] + 10 * s, 14 * s); g.addColorStop(0, 'rgba(206,160,70,.35)'); g.addColorStop(1, 'rgba(206,160,70,0)'); ctx.fillStyle = g; ctx.fillRect(c[0] - 14 * s, c[1] - 4 * s, 28 * s, 24 * s); }
  for (const y of [Y + 8, -8]) for (let x = X - 54; x <= X + 54; x += 12) { const p = PJ(x, y, Z1 - .5), s = PS(Z1); ctx.fillStyle = 'rgb(52,60,66)'; ctx.beginPath(); ctx.arc(p[0], p[1], 1.4 * s, 0, TAU); ctx.fill(); }
  /* las paredes de los lados y el techo (de acero, más oscuros), y el suelo de chapa con sus juntas */
  pq([[X - 62, Y, Z0], [X - 62, Y, Z1], [X - 62, 0, Z1], [X - 62, 0, Z0]], 'rgb(22,26,30)'); pq([[X + 62, Y, Z1], [X + 62, Y, Z0], [X + 62, 0, Z0], [X + 62, 0, Z1]], 'rgb(22,26,30)');
  pq([[X - 62, Y, Z0], [X + 62, Y, Z0], [X + 62, Y, Z1], [X - 62, Y, Z1]], 'rgb(16,18,22)');
  { const P = pq([[X - 62, 0, Z0], [X + 62, 0, Z0], [X + 62, 0, Z1], [X - 62, 0, Z1]], 'rgb(58,66,72)'); if (P) { ctx.save(); ctx.clip(P);
    for (let x = X - 60; x <= X + 60; x += 30) { const a = PJ(x, 0, Z0), b = PJ(x, 0, Z1); ctx.strokeStyle = 'rgba(20,24,28,.8)'; ctx.lineWidth = Math.max(1, .6 * PS(B.z)); ctx.beginPath(); ctx.moveTo(a[0], a[1]); ctx.lineTo(b[0], b[1]); ctx.stroke(); }
    /* el reflejo frío de la luna que entra por la rendija, en el umbral */ const a = PJ(X - 62, 0, Z0), b = PJ(X + 62, 0, Z0 + 35), g = ctx.createLinearGradient(0, a[1], 0, b[1]); g.addColorStop(0, 'rgba(150,180,230,.35)'); g.addColorStop(1, 'rgba(150,180,230,0)'); ctx.fillStyle = g; ctx.fillRect(a[0] - 2000, b[1], 4000, a[1] - b[1]); ctx.restore(); } }
  /* el marco de la puerta: el umbral de latón y el canto verde de Caudal */
  pq([[X - 70, 0, Z0], [X + 70, 0, Z0], [X + 70, 0, Z0 - 6], [X - 70, 0, Z0 - 6]], 'rgb(196,156,70)'); pq([[X - 70, 0, Z0 - 6], [X + 70, 0, Z0 - 6], [X + 70, 18, Z0 - 6], [X - 70, 18, Z0 - 6]], 'rgb(30,72,54)');
  if (o.items) o.items(put); flush();
  /* la luz: azul de la cerilla, cálida de la vela */
  if (o.luz) o.luz();
  lightsComp(0); lightsComp(1); }
/* ---------- DIEZ SEGUNDOS ---------- */
function sceneDiezOC(t) { T_TP = t; SOL.on = 0; const S = OCDIE, D = DIE_OC, [cx, cz] = D.cau, abre = t > S.rendija + .9, kneel = sm(seg(t, S.rodillas + .2, S.rodillas + 1.4)),
    corre = sm(seg(t, S.teo + .2, S.esperad + .9)), tx = lerp(-1560, D.teo[0], corre), tz = lerp(470, D.teo[1], corre), tkneel = sm(seg(t, S.ofrece + .1, S.ofrece + 1.1)),
    lean = sm(seg(t, S.inclina + .3, S.inclina + 2.0)), lit = sm(seg(t, S.prende + .2, S.prende + 1.0)), apaga = seg(t, S.humo + .2, S.humo + .9), ojos = t > S.ojos + .8,
    llama = t < S.azul ? .62 : t < S.teo ? lerp(.62, .52, seg(t, S.azul, S.teo)) : t < S.humo ? .52 + .04 * Math.sin(t * 3) : .52 * (1 - apaga),
    dentro = (win(t, S.azul, S.rodillas) || win(t, S.porque, S.siete) || win(t, S.anio, S.teo) || win(t, S.inclina, S.prende + 1.3) || win(t, S.humo, S.tieneojos)),
    fm = { miedo: t < S.ami || win(t, S.inclina, S.inclina + .4), sad: win(t, S.ami, S.inclina), wide: win(t, S.esperad, S.inclina) || win(t, S.prende, S.humo), happy: win(t, S.prende + .6, S.humo), talk: hablaTP('octavo', t), blink: blinkAt(t, 5) || t > S.humo + .4, azul: true },
    fcer = cerillaFinOC(t, { ...fm, llama }), velaO = { lit, ojos, k: 1 };
  if (dentro) { /* el primer plano a ras de suelo, dentro de la boca de Caudal */ const B = D.BOCA, mx = B.x - 4, mz = B.z, vx = B.x + 30, vz = B.z - 6, ver = t > S.inclina;
    const cer = cEnc(mx, mz, 11.5, -17, 70, mz - 150, -12), cerC = cEnc(mx + 2, mz, 15, -22, 40, mz - 120, -14), dos = cEnc(mx + 17, mz, 10, -18, 60, mz - 150, -12), vela = cEnc(vx, vz, 14, -30, 40, vz - 130, -18);
    camSet(planoTP(t, [[S.azul, t2 => camKeys(t2, [[S.azul, cer], [S.rodillas, push(cer, 1.12)]])], [S.porque, cerC], [S.anio, t2 => camKeys(t2, [[S.anio, cerC], [S.teo, push(cerC, 1.1)]])], [S.inclina, dos], [S.humo, t2 => camKeys(t2, [[S.humo, dos], [S.ojos, push(dos, 1.06)]])], [S.ojos, t2 => camKeys(t2, [[S.ojos, vela], [S.tieneojos, push(vela, 1.1)]])]]));
    bocaFinOC(t, { items: put_ => {
      put_(mz - .3, () => { const p = PJ(mx, 0, mz), s = PS(mz); ctx.fillStyle = 'rgba(70,110,200,.18)'; ctx.beginPath(); ctx.ellipse(p[0], p[1], 16 * s, 3 * s, 0, 0, TAU); ctx.fill();
        const [hx, hy] = inclinaFinOC('octavo', fcer, mx, 0, mz, lean * .95); CAB_FIN_OC[0] = hx; CAB_FIN_OC[1] = hy; posMark('octavo', mx, 0, mz, 34);
        /* la llamita azul: su luz tiembla en el acero */ const hp = PJ(hx, hy + 4, mz); if (llama > .02) brilloGE(hp[0], hp[1], 26 * s, '120,160,255', .35 * llama / .62);
        if (t > S.humo + .3) humoHiloFinOC(t, hx, hy + 6, mz, seg(t, S.humo + .3, S.humo + 4.5), 1); });
      if (ver) put_(vz - .3, () => { if (hayFinOC('velaOC')) velaOC(t, vx, 0, vz, velaO); });
    }, luz: () => { const p = PJ(mx, -26, mz), s = PS(mz); if (llama > .02) LGT(p[0], p[1], 90 * s, '110,150,255', .55 * llama / .62);
      /* una luz fría de relleno sobre el palo quemado y un brillo en la cabeza que atraviesa el velo: sin ellos la cerilla era una silueta negra
         contra el acero oscuro y no se le leían los ojos, en el plano que más importa de la película */
      { const q = PJ(mx, -14, mz); LGT(q[0], q[1], 70 * s, '150,175,235', .32); const h = PJ(CAB_FIN_OC[0], CAB_FIN_OC[1] + 3, mz); if (llama > .02) { LGF(h[0], h[1], 9 * s, '225,236,255', .4 * Math.min(1, llama / .4)); LGF(h[0], h[1], 22 * s, '140,170,255', .22 * Math.min(1, llama / .4)); } } if (ver) { const q = PJ(vx, -30, vz); LGT(q[0], q[1], 120 * s * (.4 + .6 * lit), '255,180,100', .45 * lit); } } });
    postFx(t, { tone: lit > .3 ? [240, 222, 214] : [196, 206, 255], vig: .72 }); fundeFinOC(t, S, .8, 1.2); return; }
  /* la orilla, de noche: el pueblo en corro alrededor de Caudal */
  const kr = kneel * 11, kt = tkneel * 13, wide = cEnc(-760, 640, 1.45, -50, 230, 640 - 760, -110), cau = cEnc(cx, cz, 4.2, -42, 70, cz - 300, -50), dos = cEnc(cx + 50, cz, 5.0, -36, 150, cz - 260, -34),
    ros = cEnc(D.rosa[0] - 30, D.rosa[1], 7.0, -(50 - kr), 40, D.rosa[1] - 200, -(48 - kr)), teoW = cEnc(-1130, 600, 1.9, -50, 190, 600 - 520, -100), teoC = cEnc(D.teo[0] + 30, D.teo[1], 5.6, -(60 - kt), 70, D.teo[1] - 220, -(55 - kt)),
    tres = cEnc(cx, cz, 3.8, -38, 140, cz - 300, -40), pipa = cEnc(D.pipa[0] + 25, D.pipa[1], 5.2, -52, 50, D.pipa[1] - 240, -55), corro = cEnc(-760, 640, 2.0, -45, 190, 640 - 560, -80);
  camSet(planoTP(t, [[S.A, t2 => camKeys(t2, [[S.A, push(wide, .96)], [S.rendija, wide]])], [S.rendija, t2 => camKeys(t2, [[S.rendija, cau], [S.azul, push(cau, 1.06)]])], [S.rodillas, dos], [S.ami, t2 => camKeys(t2, [[S.ami, ros], [S.porque, push(ros, 1.05)]])], [S.siete, t2 => camKeys(t2, [[S.siete, ros], [S.anio, push(ros, 1.1)]])],
    [S.teo, teoW], [S.ofrece, tres], [S.vela, teoC], [S.prende + 1.3, t2 => camKeys(t2, [[S.prende + 1.3, tres], [S.humo, push(tres, 1.05)]])], [S.tieneojos, pipa], [S.tieneojosE, t2 => camKeys(t2, [[S.tieneojosE, corro], [S.END, push(corro, .95)]])]]));
  fill('#000');
  const vx = D.teo[0] + 56, vz = D.teo[1] - 4, enBoca = t > S.inclina, velaP = enBoca ? [cx + 14, -18, cz - 2] : null;
  estanqueFinOC(t, { night: 1, snow: .22, items: put_ => {
    farolasFinOC(put_, null, t > S.tieneojos && t < S.tieneojosE ? [1] : []);
    actor(put_, 'caudal', { open: abre ? 1 : 0, sad: t > S.anio && t < S.prende, happy: t > S.prende + .6, blink: blinkAt(t, 9) }, cx, 0, cz, {});
    /* dentro de la puerta, pequeña, la cerilla con su llamita azul */ if (abre) put_(cz - .6, () => { const p = PJ(cx, -27, cz - 1), s = PS(cz); inclinaFinOC('octavo', fcer, cx - 4, 15, cz - 1, lean * .9, { k: .45 }); if (llama > .02) LGT(p[0], p[1], 120 * s, '110,150,255', .5 * llama / .62);
      if (velaP && hayFinOC('velaOC')) velaOC(t, velaP[0], velaP[1], velaP[2], { ...velaO, k: .5 }); if (t > S.humo + .3) humoHiloFinOC(t, cx + 4, -24, cz - 1.5, seg(t, S.humo + .3, S.humo + 4.5), .8); });
    /* Rosa, de rodillas delante de la puerta */ const fr = caraFinOC(t, 'rosa', { sad: win(t, S.azul, S.prende), tired: win(t, S.siete, S.anio + 1), happy: t > S.prende + .4, wide: win(t, S.esperad, S.ofrece) }, ...D.rosa);
    rodillaFinOC(put_, t, 'rosa', fr, D.rosa[0], D.rosa[1], kneel, { flip: true, after: dy => { vahoFinOC('rosa', fr, D.rosa[0], dy, D.rosa[1], t, { flip: true, seed: 1 }); if (t > S.siete) lagrimaTP('rosa', fr, D.rosa[0], dy, D.rosa[1], t - S.siete, { vel: .35, flip: true }); } });
    /* Teo: llega corriendo por la orilla con la vela y se arrodilla al otro lado */ if (t > S.teo) { const ft = caraFinOC(t, 'teo', { wide: win(t, S.esperad, S.vela), happy: t > S.prende + .4, ...(corre > 0 && corre < 1 ? andarTP(t, .14) : {}) }, ...D.teo);
      const mano = dy => { vahoFinOC('teo', ft, tx, dy, tz, t, { flip: false, seed: 2, k: corre < 1 ? 1.4 : 1 }); if (!enBoca && hayFinOC('velaManoOC')) velaManoOC('teo', ft, tx, dy, tz, t, { lit: 0 }); };
      if (tkneel > 0) rodillaFinOC(put_, t, 'teo', ft, tx, tz, tkneel, { flip: false, after: mano }); else vecTP(put_, t, 'teo', ft, tx, tz, { flip: false, y: corre > 0 && corre < 1 ? Math.abs(Math.sin(t * 22)) * 4 : 0, after: () => mano(0) }); }
    /* el corro: Ramiro empapado y con la venda, Lina, Fermín, Pipa, Próspero y los patitos */ const fR = ramTP(t, { wide: win(t, S.prende, S.ojos) }); vecTP(put_, t, 'ramiro', fR, ...D.ram, { flip: true, after: () => { vendaGE('ramiro', fR, D.ram[0], 0, D.ram[1], { flip: true }); placaTP(D.ram[0] - 4, 20, D.ram[1] - 1, 1); empapadoPQ('ramiro', fR, D.ram[0], 0, D.ram[1], t); vahoFinOC('ramiro', fR, D.ram[0], 0, D.ram[1], t, { flip: true, seed: 3, k: .7 }); } });
    vecTP(put_, t, 'linaI', { sad: t < S.prende, wide: win(t, S.ojos, S.END), happy: win(t, S.prende + .4, S.ojos) }, ...D.lina, { flip: true, who: 'lina' });
    vecTP(put_, t, 'fermin', { worry: t < S.prende, happy: t > S.prende + .4 }, ...D.fer, { flip: true });
    vecTP(put_, t, 'pipa', { sad: t < S.prende, wide: t > S.ojos }, ...D.pipa, { flip: false, after: () => vahoFinOC('pipa', {}, D.pipa[0], 0, D.pipa[1], t, { seed: 4, k: .7 }) });
    vecTP(put_, t, 'prospero', { sad: t < S.prende, happy: t > S.prende + .6 }, ...D.pro, { flip: false });
    D.pat.forEach(([x, z], i) => actor(put_, 'patitoKF', { blink: blinkAt(t, i + 20), wide: t > S.ojos }, x, 0, z, { flip: false }));
    /* la luz de la vela, cuando prende, en las caras de alrededor */ if (lit > 0) put_(cz - 3, () => luzVelaFinOC(velaP ? velaP[0] : vx, -30, cz - 3, lit, 300));
  } });
  postFx(t, { tone: lit > .3 ? [236, 222, 236] : [196, 206, 255], vig: .66 }); fundeFinOC(t, S, 1.4, 1.2); }
/* ---------- LA NOCHE DE LAS VELAS ---------- */
/* la fila de la orilla (de izquierda a derecha) y en qué orden se encienden: lit[id] = la marca en que prende su vela */
const VEL_OC = { teo: [-900, 520], rosa: [-770, 515], ram: [-650, 528], lina: [-540, 520], fer: [-400, 528], pipa: [-1060, 565], pat: [[-1170, 548], [-1240, 590], [-1310, 545]], pro: [-1460, 590], val: [-1610, 560], tem: [-1780, 640],
  bar: [-240, 565], cau: [-90, 640], lola: [60, 560], tito: [190, 590], sev: [340, 610], hor: [490, 570], tar: [660, 610], bei: [830, 640], tet: [990, 580], clv: [1150, 650], bot: [1320, 600], dup: [1490, 640] };
/* el gentío del hielo y de la otra orilla: siluetas con su vela (x, z, alto, cuándo prende: una ola de izquierda a derecha) */
const GENTIO_OC = Array.from({ length: 64 }, (_, i) => { const far = i >= 50, x = far ? -2600 + (i - 50) * 380 + hsh(i, 3) * 120 : -2100 + hsh(i, 1) * 3700, z = far ? 2380 + hsh(i, 4) * 160 : 780 + hsh(i, 2) * 1100;
  return { x, z, h: 48 + hsh(i, 5) * 40, w: 26 + hsh(i, 6) * 14, d: (x + 2600) / 4400 + hsh(i, 7) * .15 }; });
/* las chimeneas de los tejados de Almagre (las mismas cuentas que paintAlmagreNieve, para que el humo salga de su sitio) */
let CHIM_OC = null;
function chimeneasFinOC() { if (CHIM_OC) return CHIM_OC; const r = mulberry32(77), L = [];
  for (let i = 0; i < 46; i++) { const x = -6000 + i * 262 + r() * 60, w = 200 + r() * 140, h = 500 + r() * 700; r(); r(); if (r() < .6) { const cx = x + w * (.2 + r() * .5); L.push([cx + 15, -h - 206]); } }
  return (CHIM_OC = L); }
/* la vela en la mano de un personaje (guarda: velaManoOC es del agente A) + su luz cálida en la cara */
function manoVelaFinOC(id, f, x, y, z, t, lit, o = {}) { const lado = o.lado ?? (o.flip ? -1 : 1); if (hayFinOC('velaManoOC')) velaManoOC(id, f, x, y, z, t, { lit, flip: o.flip, lado, ojos: o.ojos }); if (lit > .02) luzVelaFinOC(x + lado * 22, -(y + (o.hy ?? 42)), z - 2, lit, o.r ?? 170); }
function sceneVelasOC(t) { T_TP = t; SOL.on = 0; const S = OCVEL, V = VEL_OC, P = [S.pasa1, S.pasa2, S.pasa3, S.pasa4], cat = k => sm(seg(t, k + 1.0, k + 1.5)), ola = seg(t, S.pasa4 + 1.0, S.todos + 1.2),
    lit = { teo: 1, rosa: cat(P[0]), ramiro: cat(P[1]), lina: cat(P[2]), fermin: cat(P[3]), pipa: cat(S.patitos - 1.2), pat0: cat(S.patitos - .4), pat1: cat(S.patitos + .3), pat2: cat(S.patitos + 1.0) },
    acerca = (k, i) => Math.sin(PI * seg(t, k + .2, k + 1.9)) * 34 * (i ?? 1), chim = seg(t, S.chimeneas, S.END - .6), torre = t < S.pasa1;
  const litX = x => sm(clamp((ola * 1.25 - (x + 2600) / 4400) / .1)), todosL = n => Math.max(lit[n] ?? 0, 0);
  const dos = (a, b, ps = 4.0) => cEnc((a[0] + b[0]) / 2, (a[1] + b[1]) / 2, ps, -48, 110, (a[1] + b[1]) / 2 - 260, -60),
    tor = cEnc(-420, 9000, .16, -1450, -170, -300, -150), wide = cEnc(-250, 1000, .62, -40, 230, 1000 - 1650, -320), pueblo = cEnc(-150, 9000, .19, -1250, 20, -650, -320),
    fer = dos(V.lina, V.fer, 4.2), pat = cEnc(-1180, 560, 3.6, -40, 140, 560 - 300, -50), pro = cEnc(V.pro[0] + 20, V.pro[1], 2.5, -110, 30, V.pro[1] - 320, -110), bar = cEnc(V.bar[0], V.bar[1], 3.6, -55, 60, V.bar[1] - 260, -60),
    barC = cEnc(V.bar[0] + 10, V.bar[1], 5.4, -60, 50, V.bar[1] - 200, -62), ros = cEnc(V.rosa[0] - 10, V.rosa[1], 5.2, -50, 50, V.rosa[1] - 200, -50);
  camSet(planoTP(t, [[S.A, t2 => camKeys(t2, [[S.A, tor], [S.pasa1, push(tor, 1.08)]])], [P[0], dos(V.teo, V.rosa)], [P[1], dos(V.rosa, V.ram, 4.4)], [P[2], dos(V.ram, V.lina, 4.4)], [P[3], dos(V.lina, V.fer, 4.2)], [S.notiemblo, t2 => camKeys(t2, [[S.notiemblo, fer], [S.patitos, push(fer, 1.08)]])],
    [S.patitos, t2 => camKeys(t2, [[S.patitos, pat], [S.nosegasta, push(pat, 1.06)]])], [S.nosegasta, pro], [S.secamanos, bar], [S.soplar, barC], [S.no, ros], [S.todos, t2 => camKeys(t2, [[S.todos, wide], [S.chimeneas, push(wide, 1.05)]])], [S.chimeneas, t2 => camKeys(t2, [[S.chimeneas, push(wide, 1.05)], [S.chimeneas + 3.0, pueblo], [S.END, push(pueblo, 1.04)]])]]));
  fill('#000');
  estanqueFinOC(t, { night: 1, snow: .14, items: put_ => {
    farolasFinOC(put_, i => seg(t, S.chimeneas + .5 + i * .45, S.chimeneas + .9 + i * .45), t < S.todos ? [1] : []);
    /* las chimeneas de Almagre vuelven a echar humo, una a una */ if (chim > 0) put_(8990, () => chimeneasFinOC().forEach(([x, y], i) => { const k = seg(t, S.chimeneas + .3 + hsh(i, 9) * 3.2, S.chimeneas + 1.4 + hsh(i, 9) * 3.2); if (k > 0) humoGE(t, x, y, 8990, 90, 600, k, i * 3, [200, 204, 220], 5); }));
    /* el gentío: siluetas con su vela */ for (const G of GENTIO_OC) put_(G.z, () => { if (G.z - CAM.z < 40) return; const p = PJ(G.x, 0, G.z), s = PS(G.z); ctx.fillStyle = 'rgb(46,44,60)'; ctx.beginPath(); ctx.moveTo(p[0] - G.w / 2 * s, p[1]); ctx.lineTo(p[0] - G.w * .38 * s, p[1] - G.h * .72 * s); ctx.lineTo(p[0] + G.w * .38 * s, p[1] - G.h * .72 * s); ctx.lineTo(p[0] + G.w / 2 * s, p[1]); ctx.fill();
      ctx.beginPath(); ctx.arc(p[0], p[1] - G.h * .86 * s, G.w * .3 * s, 0, TAU); ctx.fill(); ctx.fillStyle = cssc([[170, 60, 60], [60, 110, 150], [200, 150, 60], [90, 130, 80]][Math.floor(hsh(G.x, 8) * 4)]); ctx.fillRect(p[0] - G.w * .4 * s, p[1] - G.h * .74 * s, G.w * .8 * s, G.h * .08 * s);
      const k = litX(G.x - G.d * 300); if (k > .02) luzVelaFinOC(G.x + G.w * .5, -G.h * .7, G.z - 1, k * .8, 110); });
    /* la fila de la orilla */ const pr = (id, A, f, o = {}) => { const [x, z] = A, L = o.lit ?? litX(x); vecTP(put_, t, id, f, x + (o.dx ?? 0), z, { flip: o.flip ?? x > -700, who: o.who, after: () => { manoVelaFinOC(id, f, x + (o.dx ?? 0), 0, z, t, L, { flip: o.flip ?? x > -700, hy: o.hy }); if (o.after) o.after(); } }); };
    pr('teo', V.teo, { happy: true }, { lit: 1, flip: false, dx: acerca(P[0]) });
    pr('rosa', V.rosa, { happy: t > P[0] + 1.2 }, { lit: lit.rosa, flip: t < P[1], dx: -acerca(P[0]) * .3 + acerca(P[1]) * .8 });
    const fR = ramTP(t, { happy: t > P[1] + 1.2 }); pr('ramiro', V.ram, fR, { lit: lit.ramiro, flip: t < P[2], hy: 24, dx: -acerca(P[1]) * .4 + acerca(P[2]) * .6, after: () => { vendaGE('ramiro', fR, V.ram[0], 0, V.ram[1], { flip: t < P[2] }); placaTP(V.ram[0], 20, V.ram[1] - 1, 1); } });
    pr('linaI', V.lina, { happy: t > P[2] + 1.2, blush: t > P[3] + 1.2 }, { lit: lit.lina, flip: t < P[3], who: 'lina', dx: -acerca(P[2]) * .4 + acerca(P[3]) * .6 });
    pr('fermin', V.fer, { happy: t > P[3] + 1.2, worry: t < P[3] }, { lit: lit.fermin, flip: true, dx: -acerca(P[3]) * .4 });
    pr('pipa', V.pipa, { happy: t > S.patitos - .2, wide: win(t, S.sepasa, S.sepasaE) }, { lit: lit.pipa, flip: true });
    V.pat.forEach(([x, z], i) => { const L = lit['pat' + i], f = { blink: blinkAt(t, i + 20), happy: L > .5 }; actor(put_, 'patitoKF', f, x, 0, z, { flip: true, after: () => manoVelaFinOC('patitoKF', f, x, 0, z, t, L, { flip: true, hy: 18, r: 110 }) }); });
    pr('prospero', V.pro, { happy: true, sash: true }, { lit: litX(V.pro[0]) || (t > S.patitos + 1.6 ? 1 : 0), flip: false, hy: 70 });
    pr('valeria', V.val, { happy: true }, { flip: false }); pr('tempano', V.tem, { happy: true }, { flip: false, hy: 70 });
    pr('secamanos', V.bar, { wide: win(t, S.soplar, S.no), sad: win(t, S.no, S.todos), happy: t > S.todos }, { flip: true, lit: Math.max(litX(V.bar[0]), t > S.secamanos ? 1 : 0) });
    actor(put_, 'caudal', { happy: true, blink: blinkAt(t, 9) }, ...[V.cau[0], 0, V.cau[1]], {});
    pr('lola', V.lola, { happy: true, phones: true }, { flip: true }); pr('tito', V.tito, { happy: true }, {}); pr('severino', V.sev, { card: false, happy: true }, {}); pr('hortensia', V.hor, { happy: true }, {});
    pr('tarifa', V.tar, { happy: true }, { hy: 70 }); pr('beige', V.bei, { happy: true }, { hy: 50 }); pr('tetera', V.tet, { happy: true }, {}); pr('clavija', V.clv, { happy: true }, { hy: 60 }); pr('botones', V.bot, { happy: true }, { hy: 60 }); pr('duplex', V.dup, { happy: true }, {});
  }, fx: () => {
    /* lo que brilla, encima del velo: la llamita de cada vela del gentío y su reflejo en el hielo; las ventanas que se encienden */
    for (const G of GENTIO_OC) { if (G.z - CAM.z < 40) continue; const k = litX(G.x - G.d * 300); if (k < .02) continue; const p = PJ(G.x + G.w * .5, -G.h * .7 - 6, G.z), s = PS(G.z), fl = .85 + .15 * Math.sin(t * 12 + G.x);
      ctx.fillStyle = `rgba(255,226,150,${k})`; ctx.beginPath(); ctx.ellipse(p[0], p[1], Math.max(.8, 2.2 * s), Math.max(1.2, 4 * s * fl), 0, 0, TAU); ctx.fill(); brilloGE(p[0], p[1], Math.max(4, 22 * s), '255,190,110', .45 * k);
      if (iceIn(G.x, G.z)) { const q = PJ(G.x + G.w * .5, 0, G.z), g = ctx.createLinearGradient(0, q[1], 0, q[1] + 40 * s); g.addColorStop(0, `rgba(255,190,110,${.35 * k})`); g.addColorStop(1, 'rgba(255,190,110,0)'); ctx.fillStyle = g; ctx.fillRect(q[0] - 2.5 * s, q[1], 5 * s, 40 * s); } }
    if (chim > 0) { const Sx = EQX.town, s = PS(9000); Sx.wins.forEach((q, i) => { if (hsh(i, 41) < .55) return; const k = seg(t, S.chimeneas + .4 + hsh(i, 43) * 4, S.chimeneas + .6 + hsh(i, 43) * 4); if (k <= 0) return; const a = PJ(q[0], q[1], 8999); ctx.fillStyle = `rgba(255,206,130,${.9 * k})`; ctx.fillRect(a[0], a[1], q[2] * s, q[3] * s); }); }
  } });
  if (torre && t > S.campanas) { const n = Math.floor((t - S.campanas) / .6); if (n < 4) onomaGO(t, S.campanas + n * .6, '¡DONG!', .62 + (n % 2) * .06, .2, '255,226,120'); }
  postFx(t, { tone: [214, 214, 244], vig: .6 }); fundeFinOC(t, S, .6, .6); }
/* ---------- EL CARTEL ---------- */
function sceneCartelOC(t) { T_TP = t; SOL.on = 0; const S = OCCAR, a = t - S.A, k = insK(); lightsBegin(); fill('#0b0a10');
  /* un mundo plano con la cámara quieta: la vela de Piloto delante, a z 200 */ camSet({ x: 0, y: 0, z: 0, zoom: 1, tx: 0, ty: 0 }); T0();
  /* las brasas que suben por detrás del título (en pantalla) */ ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalCompositeOperation = 'lighter';
  for (let i = 0; i < 110; i++) { const P = 5 + hsh(i, 1) * 5, u = ((a + hsh(i, 2) * P) % P) / P, x = W * (.18 + hsh(i, 3) * .64) + Math.sin(a * 1.3 + i) * 18 * k, y = H * (.62 - u * .6), r = (1.2 + hsh(i, 4) * 2.4) * k * (1 - u * .6), al = clamp(a / 1.5) * Math.sin(u * PI) * (.5 + .5 * Math.sin(a * 9 + i));
    ctx.fillStyle = `rgba(255,${150 + hsh(i, 5) * 80 | 0},70,${al.toFixed(3)})`; ctx.beginPath(); ctx.arc(x, y, r, 0, TAU); ctx.fill(); }
  { const g = ctx.createRadialGradient(W / 2, H * .3, 0, W / 2, H * .3, H * .5); g.addColorStop(0, `rgba(255,120,40,${(.16 * clamp(a / 1.5)).toFixed(3)})`); g.addColorStop(1, 'rgba(255,120,40,0)'); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H); }
  ctx.restore(); T0();
  ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.globalAlpha = clamp(a / .8); ctx.fillStyle = 'rgb(255,214,150)'; ctx.font = `${170 * k}px "Bebas Neue", sans-serif`; ctx.shadowColor = 'rgba(255,110,30,.6)'; ctx.shadowBlur = 24 * k; ctx.fillText('VIVE Y DEJA ARDER', W / 2, H * .27); ctx.shadowBlur = 0;
  ctx.globalAlpha = clamp((a - 2.6) / .8); ctx.font = `600 ${48 * k}px "Caveat", cursive`; ctx.fillStyle = 'rgb(255,190,140)'; ctx.fillText('«El fuego bueno es el que se deja cuidar.»', W / 2, H * .43);
  ctx.globalAlpha = clamp((a - 1.2) / .8); pxPantallaMO('linaI', { happy: true }, W * .27, H * .86, H * .2); pxPantallaMO('ramiro', { spy: true, feet: true }, W * .38, H * .86, H * .18); pxPantallaMO('rosa', { happy: true }, W * .62, H * .86, H * .22); pxPantallaMO('teo', { happy: true }, W * .73, H * .86, H * .27);
  ctx.globalAlpha = clamp((a - 5.0) / .8); ctx.font = `${32 * k}px "Bebas Neue", sans-serif`; ctx.fillStyle = 'rgb(200,200,210)'; ctx.fillText('RAMIRO LAGOS VOLVERÁ EN «LAS BURBUJAS SON ETERNAS»', W / 2, H * .95);
  ctx.globalAlpha = clamp((a - 7.0) / .8); ctx.font = `${26 * k}px "Bebas Neue", sans-serif`; ctx.fillStyle = 'rgb(150,150,165)'; ctx.fillText('ALMAGRE STUDIOS', W / 2, H * .08);
  ctx.restore(); T0();
  /* la vela encendida con sus dos ojos (Piloto), en medio de los cuatro */ { const z = 200, s = FOC / z, y = 360 / s, on = clamp((a - 1.6) / 1.0);
    if (hayFinOC('velaOC')) velaOC(t, 0, y, z, { lit: on, ojos: a > 3.2, k: 1.9 }); if (on > 0) { const p = PJ(0, y - 30, z); LGT(p[0], p[1], 220, '255,170,90', .45 * on); } }
  lightsComp(0); lightsComp(1);
  if (t > S.END - 2.4) fadeTo('#000', seg(t, S.END - 2.4, S.END)); }
/* ---------- PILOTO: Navidad en Brasa y Bruma ---------- */
/* la cocina (cámara alta, como en «Entre el Vapor y el Bit»: se ve por encima del pase) y la sala con la mesa larga */
const NAV_OC = { teo: [140, 660], teoF: [-190, 665], rosa: [-40, 655], val: [-420, 665], ram: [640, 430], lina: [-600, 440], PIL: [260, -40, 690],
  MESA: { x0: -450, x1: 450, z0: 470, z1: 540, top: -64 }, ZS: 585, ZB: 745 };
/* quién se sienta a la mesa larga (z NAV_OC.ZS) y quién está de pie detrás (z NAV_OC.ZB) o en las cabeceras */
const MESA_OC = [['linaI', -385, 'lina'], ['fermin', -272], ['pipa', -162], ['tito', -55], ['rosa', 55], ['ramiro', 165], ['lola', 278], ['hortensia', 392]];
const FONDO_OC = [['prospero', -335], ['tempano', -150], ['tarifa', 40], ['beige', 225], ['clavija', 400]];
/* el paraguas rosa nuevo: cerrado (u 0) en la mano o abierto (u 1) sobre la cabeza; (x, y, z) es la contera (y negativa arriba) */
function paraguasFinOC(x, y, z, u, rot = 0) { if (z - CAM.z < 15) return; const p = PJ(x, y, z), s = PS(z); ctx.save(); ctx.translate(p[0], p[1]); ctx.rotate(rot);
  ctx.strokeStyle = 'rgb(90,60,50)'; ctx.lineWidth = Math.max(1, 2.2 * s); ctx.beginPath(); ctx.moveTo(0, -4 * s); ctx.lineTo(0, 58 * s); ctx.arc(5 * s, 58 * s, 5 * s, PI, 0, true); ctx.stroke();
  const w = lerp(5, 46, u), h = lerp(40, 22, u); ctx.fillStyle = 'rgb(236,110,160)'; ctx.beginPath(); ctx.moveTo(0, -4 * s);
  if (u < .5) { ctx.quadraticCurveTo(w * s, h * .5 * s, 0, h * s); ctx.quadraticCurveTo(-w * s, h * .5 * s, 0, -4 * s); } else { ctx.quadraticCurveTo(w * s, 0, w * s, h * s); for (let i = 0; i < 4; i++) { const a = w - (i + .5) * w / 2; ctx.quadraticCurveTo((a + w / 4) * s, (h - 5) * s, (a - w / 4) * s, h * s); } ctx.quadraticCurveTo(-w * s, 0, 0, -4 * s); }
  ctx.fill(); ctx.strokeStyle = 'rgb(196,70,120)'; ctx.lineWidth = Math.max(.8, 1.2 * s); ctx.stroke(); ctx.restore(); }
/* la mesa larga con su mantel hasta el suelo, platos, el pavo y velas */
function mesaLargaFinOC(t) { const M = NAV_OC.MESA, Y = M.top;
  box3({ x0: M.x0, x1: M.x1, y0: Y, y1: 0, z0: M.z0, z1: M.z1 }, { front: [236, 228, 214], top: [248, 245, 236], left: [214, 206, 192], right: [214, 206, 192] });
  { const a = PJ(M.x0, Y + 6, M.z0 - .5), b = PJ(M.x1, Y + 12, M.z0 - .5); ctx.fillStyle = 'rgb(176,40,52)'; ctx.fillRect(a[0], a[1], b[0] - a[0], b[1] - a[1]); }
  for (const [, x] of MESA_OC) { const p = PJ(x, Y - .5, M.z0 + 30), s = PS(M.z0 + 30); ctx.fillStyle = 'rgb(255,255,255)'; ctx.beginPath(); ctx.ellipse(p[0], p[1], 15 * s, 4 * s, 0, 0, TAU); ctx.fill(); ctx.fillStyle = 'rgb(206,140,90)'; ctx.beginPath(); ctx.ellipse(p[0], p[1] - s, 7 * s, 2 * s, 0, 0, TAU); ctx.fill(); }
  { const p = PJ(0, Y - 1, M.z0 + 35), s = PS(M.z0 + 35); ctx.fillStyle = 'rgb(230,226,214)'; ctx.beginPath(); ctx.ellipse(p[0], p[1], 34 * s, 9 * s, 0, 0, TAU); ctx.fill(); ctx.fillStyle = 'rgb(170,92,40)'; ctx.beginPath(); ctx.ellipse(p[0], p[1] - 8 * s, 22 * s, 11 * s, 0, 0, TAU); ctx.fill(); ctx.fillStyle = 'rgb(214,140,70)'; ctx.beginPath(); ctx.ellipse(p[0] - 6 * s, p[1] - 12 * s, 9 * s, 4 * s, -.3, 0, TAU); ctx.fill(); }
  if (hayFinOC('velaOC')) for (const x of [-220, 220]) { velaOC(t, x, Y - 1, M.z0 + 35, { lit: 1, k: .8 }); } }
function scenePilotoOC(t) { T_TP = t; SOL.on = 0; const S = OCNAV, N = NAV_OC, enSala = t >= S.sala - .2;
  if (!enSala) { /* la cocina de Brasa y Bruma, día de Navidad */
    const acerca = sm(seg(t, S.horno + .2, S.horno + 1.8)), tx = t < S.fuego + .3 ? lerp(N.teo[0] - 60, N.teo[0], acerca) : N.teoF[0], tz = t < S.fuego + .3 ? N.teo[1] : N.teoF[1], salta = seg(t, S.pasa + .2, S.pasa + .8), pil = t > S.pasa + .5,
      fl = t > S.llamarada - .1 ? Math.sin(PI * seg(t, S.llamarada - .1, S.llamarada + 2.0)) ** .7 : 0, P = N.PIL;
    /* dentro del pasillo entre el pase y el fogón (la cámara detrás del pase, que así no tapa a nadie) */
    const wide = cEnc(60, 430, 1.0, -70, 150, -400, -170), pilC = cEnc(P[0], P[2], 7.0, P[1], 30, 668, -45), teoC = cEnc(N.teo[0] + 30, N.teo[1], 4.0, -60, 60, 565, -70), dos = cEnc(N.teo[0] + 60, N.teo[1], 2.8, -50, 90, 565, -70),
      ros = cEnc(N.rosa[0], N.rosa[1], 4.4, -48, 50, 565, -60), teoF = cEnc(N.teoF[0] + 20, N.teoF[1], 3.0, -70, 70, 565, -80), fuegoW = cEnc(-100, 680, 1.8, -90, 110, 565, -110);
    camSet(planoTP(t, [[S.A, t2 => camKeys(t2, [[S.A, push(wide, .95)], [S.horno, wide]])], [S.horno, dos], [S.pasa, t2 => camKeys(t2, [[S.pasa, pilC], [S.piloto, push(pilC, 1.06)]])], [S.piloto, teoC], [S.nombre, ros], [S.llamaban, pilC], [S.aqui, ros], [S.fuego, teoF], [S.llamarada, fuegoW], [S.asi, pilC], [S.asi2, teoF]]));
    const sh = fl > .4 ? fl : 0; if (sh) { SHX = Math.sin(t * 53) * 3 * sh * (H / 720); SHY = Math.cos(t * 41) * 2 * sh * (H / 720); }
    fill('#aab0b8');
    try { drawCocina(t, { burner: () => 1, clock: () => [10, 30 + (t - S.A) * .5], flare: () => fl, flareX: N.teoF[0] + 10,
      onRange: t2 => { if (t2 > S.fuego) { castIron3D(N.teoF[0] + 10, 750, t2, {}); flame3D(t2, N.teoF[0] + 10, 750, fl); } },
      items: put_ => {
        put_(P[2] - 1, () => { if (hayFinOC('pilotoOC')) pilotoOC(t, P[0], P[1], P[2], { ojos: pil, k: pil ? 1 : .35, happy: t > S.aqui, blink: blinkAt(t, 12) }); posMark('octavo', P[0], 40, P[2], 24);
          /* la llama salta de la vela a la ventanita */ if (salta > 0 && salta < 1) { const a = [tx + 40, -64, tz - 2], u = sm(salta), q = PJ(lerp(a[0], P[0], u), lerp(a[1], P[1], u) - Math.sin(u * PI) * 22, lerp(a[2], P[2], u)), s = PS(P[2]); brilloGE(q[0], q[1], 22 * s, '255,200,120', .8); ctx.fillStyle = 'rgb(255,236,170)'; ctx.beginPath(); ctx.arc(q[0], q[1], 3 * s, 0, TAU); ctx.fill(); }
          const q = PJ(P[0], P[1], P[2]); LGT(q[0], q[1], 90 * PS(P[2]) * Math.min(1, 1.6 / PS(P[2])), '120,170,255', pil ? .45 : .15); });
        const ft = { happy: t > S.piloto, wide: win(t, S.pasa, S.piloto) || win(t, S.llamarada, S.llamarada + .8), ...(acerca > 0 && acerca < 1 ? andarTP(t) : {}) };
        vecTP(put_, t, 'teo', ft, tx, tz, { flip: false, after: () => { if (t < S.fuego + .3) manoVelaFinOC('teo', ft, tx, 0, tz, t, 1, { lado: 1, ojos: t < S.pasa + .3, hy: 60, r: 120 }); } });
        vecTP(put_, t, 'rosa', { happy: t > S.nombre, sad: win(t, S.llamaban, S.aqui) }, ...N.rosa, { flip: false });
        vecTP(put_, t, 'valeria', { happy: true, wide: win(t, S.llamarada, S.asi) }, ...N.val, { flip: false });
        const fR = ramTP(t, { wide: win(t, S.llamarada, S.asi) }); vecTP(put_, t, 'ramiro', fR, ...N.ram, { flip: true, after: () => { vendaGE('ramiro', fR, N.ram[0], 0, N.ram[1], { flip: true }); placaTP(N.ram[0] - 4, 20, N.ram[1] - 1, 1); } });
        vecTP(put_, t, 'linaI', { happy: true, wide: win(t, S.llamarada, S.asi) }, ...N.lina, { flip: false, who: 'lina' });
      } }); } finally { SHX = 0; SHY = 0; }
    if (win(t, S.llamarada - .1, S.llamarada + .9)) onomaGO(t, S.llamarada - .1, '¡FUUUSH!', .4, .3, '255,200,90');
    postFx(t, { tone: [255, 240, 226], vig: .5 }); fadeTo('#000', 1 - seg(t, S.A, S.A + .8)); fadeTo('#000', corteGE(t, S.sala - .2)); return; }
  /* la sala de Brasa y Bruma: todo el pueblo en una mesa larga */
  const M = N.MESA, abre = sm(seg(t, S.ignifuga + .8, S.ignifuga + 1.6)), da = sm(seg(t, S.regalo + .3, S.regalo + 1.3)), cambia = seg(t, S.venda + .4, S.venda + 1.6),
    wide = cEnc(0, 620, 1.55, -95, 120, 40, -150), pro = cEnc(-335, N.ZB, 2.5, -120, 40, 380, -150), dosL = cEnc(-328, N.ZS, 4.2, -80, 60, 280, -95), dosR = cEnc(110, N.ZS, 4.6, -80, 60, 300, -95);
  camSet(planoTP(t, [[S.sala - .2, t2 => camKeys(t2, [[S.sala, push(wide, .96)], [S.navidad, wide]])], [S.navidad, pro], [S.regalo, dosL], [S.venda, dosR], [S.esnoE - .4, t2 => camKeys(t2, [[S.esnoE - .4, dosR], [S.END, push(wide, 1.0)]])]]));
  fill('#000'); const B0 = SALA_B.MESAS; SALA_B.MESAS = [];
  try { drawBrasaSala(t, { hour: 14, items: put_ => {
    put_(M.z0, () => mesaLargaFinOC(t));
    for (const [id, x] of FONDO_OC) vecTP(put_, t, id, { happy: true, sash: id === 'prospero', talk: hablaTP(id, t) }, x, N.ZB, { flip: x > 0, y: win(t, S.navidad, S.navidad + 1.2) ? Math.abs(Math.sin(t * 9 + x)) * 8 : 0 });
    for (const [id, x, who] of MESA_OC) { const c = elencoCanvas(id, {}), hcm = c.height * ELENCO[id].cell, y = clamp(102 - hcm, 0, 60), z = N.ZS, flip = x > 0;
      let f = { happy: true }; if (id === 'linaI') f = { happy: t > S.fermin, blush: t > S.regalo + 1, wide: win(t, S.regalo + .5, S.ignifuga) }; if (id === 'fermin') f = { happy: true, blush: win(t, S.regalo, S.venda) };
      if (id === 'rosa') f = { happy: t < S.avisa || t > S.esno, tired: win(t, S.avisa, S.esno) }; if (id === 'ramiro') f = ramTP(t, { nohat: false, blink: blinkAt(t, 2) });
      /* el respaldo de la silla */ put_(z + 12, () => { box3({ x0: x - 26, x1: x + 26, y0: -(y + 70), y1: 0, z0: z + 10, z1: z + 16 }, { front: [92, 54, 36], top: [120, 74, 50] }); });
      vecTP(put_, t, id, f, x, z, { flip: id === 'linaI' ? false : id === 'fermin' ? true : id === 'rosa' ? false : id === 'ramiro' ? true : flip, y, who, after: () => {
        if (id === 'ramiro') { if (cambia < .3 || cambia > .7) vendaGE('ramiro', f, x, y, z, { flip: true }); if (cambia > .7 && cambia < 1) signoTP('ramiro', f, x, y, z, '+', 1 - cambia, '255,255,255', { flip: true }); placaTP(x - 4, y + 20, z - 1, 1); }
        if (id === 'fermin' && da < 1) { const a = [x - 30, -(y + 40), z - 4], b = [-385 + 22, -(21 + 40), z - 4]; paraguasFinOC(lerp(a[0], b[0], da), lerp(a[1], b[1], da), z - 4, 0, .5); }
        if (id === 'linaI' && t > S.regalo + 1.3) paraguasFinOC(x + 6 - abre * 4, -(y + 40) - abre * 52, z - 4, abre, lerp(.5, 0, abre));
        if (win(t, S.fermin, S.venda + 1) && (id === 'linaI' || id === 'fermin')) corazonesTP(t, x, -(y + 80), z - 3, S.fermin, .6); } }); }
    vecTP(put_, t, 'teo', { happy: true }, -560, 520, { flip: false }); vecTP(put_, t, 'valeria', { happy: true }, 560, 520, { flip: true });
  } }); } finally { SALA_B.MESAS = B0; }
  postFx(t, { tone: [255, 232, 206], vig: .5 }); fadeTo('#000', corteGE(t, S.sala - .2)); if (t > S.END - .8) fadeTo('#000', seg(t, S.END - .8, S.END)); }
/* ---------- LA BÓVEDA: la Junta en sus catres, dentro de Caudal; el Club; el siseo ---------- */
const JUN_OC = { xs: [-240, 0, 240], z: 700, SIFON: [690, -30, 1250] };
function catreFinOC(x, z, ante) { const Y = -38; if (!ante) { for (const dx of [-60, 60]) for (const dz of [-22, 22]) box3({ x0: x + dx - 3, x1: x + dx + 3, y0: Y, y1: 0, z0: z + dz - 3, z1: z + dz + 3 }, { front: [60, 56, 54] });
    box3({ x0: x - 66, x1: x + 66, y0: Y - 8, y1: Y, z0: z - 28, z1: z + 28 }, { front: [110, 104, 96], top: [150, 144, 132] }); return; }
  /* la manta de cuadros por delante */ box3({ x0: x - 62, x1: x + 62, y0: Y - 44, y1: Y + 6, z0: z - 31, z1: z - 27 }, { front: [86, 70, 92], top: [104, 86, 110] });
  for (let i = 0; i < 5; i++) { const a = PJ(x - 62 + i * 31, Y - 44, z - 31.5), b = PJ(x - 62 + i * 31 + 4, Y + 6, z - 31.5); ctx.fillStyle = 'rgba(150,120,90,.5)'; ctx.fillRect(a[0], a[1], b[0] - a[0], b[1] - a[1]); } }
function sceneJuntaOC(t) { T_TP = t; SOL.on = 0; const S = OCJUN, J = JUN_OC, pssh = t > S.pssh, osc = seg(t, S.pssh - .4, S.pssh + .4);
  const wide = cEnc(0, J.z, 1.35, -90, 170, J.z - 760, -150), jun = cEnc(0, J.z, 2.0, -110, 150, J.z - 420, -120), esq = cEnc(J.SIFON[0] - 120, J.SIFON[2], 1.8, -60, 40, J.SIFON[2] - 700, -120);
  camSet(planoTP(t, [[S.A, t2 => camKeys(t2, [[S.A, push(wide, .95)], [S.catres, wide]])], [S.catres, t2 => camKeys(t2, [[S.catres, wide], [S.apagado, jun]])], [S.apagado, jun], [S.pausa, t2 => camKeys(t2, [[S.pausa, jun], [S.clubE, push(jun, 1.12)]])], [S.pssh, esq]]));
  fill('#000');
  drawGaleria(t, { statue: false, clock: '00:41', items: put_ => {
    J.xs.forEach((x, i) => { put_(J.z + 30, () => catreFinOC(x, J.z, false)); actor(put_, 'junta', { talk: hablaTP('junta', t) && i === 1 }, x, 46, J.z, { shadow: false, zs: J.z }); put_(J.z - 31, () => catreFinOC(x, J.z, true)); });
  } });
  /* poca luz: la bóveda a oscuras, con una bombilla sobre los catres; con el siseo, negro casi del todo */
  ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalCompositeOperation = 'multiply'; ctx.fillStyle = `rgb(${lerp(70, 26, osc) | 0},${lerp(64, 26, osc) | 0},${lerp(86, 40, osc) | 0})`; ctx.fillRect(0, 0, W, H); ctx.restore(); T0();
  { const p = PJ(0, -300, J.z), s = PS(J.z); brilloGE(p[0], p[1] + 120 * s, 420 * s, '255,200,130', .6 * (1 - osc)); ctx.fillStyle = `rgba(255,230,170,${1 - osc})`; ctx.beginPath(); ctx.arc(p[0], p[1], 5 * s, 0, TAU); ctx.fill(); }
  /* el siseo en la esquina: un brillo de vidrio verde y burbujas que suben (el Conde Burbuja, sin enseñarlo) */
  if (pssh) { const a = t - S.pssh, [x, y, z] = J.SIFON, p = PJ(x, y, z), s = PS(z), g = clamp(a / .3) * (.75 + .25 * Math.sin(a * 5));
    brilloGE(p[0], p[1], 70 * s, '90,255,150', .5 * g); ctx.strokeStyle = `rgba(200,255,220,${.9 * g})`; ctx.lineWidth = Math.max(1, 2 * s); ctx.beginPath(); ctx.moveTo(p[0] - 6 * s, p[1] - 22 * s); ctx.quadraticCurveTo(p[0] - 10 * s, p[1], p[0] - 6 * s, p[1] + 20 * s); ctx.stroke();
    for (let i = 0; i < 14; i++) { const P = 1.2 + hsh(i, 1) * 1.2, u = ((a + hsh(i, 2) * P) % P) / P; if (a < hsh(i, 3) * .6) continue; const q = PJ(x + (hsh(i, 4) - .5) * 30 + Math.sin(a * 4 + i) * 4, y - 20 - u * 160, z), r = (2 + hsh(i, 5) * 4) * s;
      ctx.strokeStyle = `rgba(170,255,210,${(.8 * (1 - u) * g).toFixed(3)})`; ctx.lineWidth = Math.max(.8, s * .8); ctx.beginPath(); ctx.arc(q[0], q[1], r, 0, TAU); ctx.stroke(); ctx.fillStyle = `rgba(255,255,255,${(.7 * (1 - u) * g).toFixed(3)})`; ctx.fillRect(q[0] - r * .4, q[1] - r * .5, Math.max(1, r * .3), Math.max(1, r * .3)); }
    if (a < .9) onomaGO(t, S.pssh, 'psshh', .62, .62, '150,255,190'); }
  postFx(t, { tone: [200, 200, 226], vig: .8 }); fadeTo('#000', 1 - seg(t, S.A, S.A + 1.0)); fadeTo('#000', corteGE(t, S.pssh)); if (t > S.END - .9) fadeTo('#000', seg(t, S.END - .9, S.END)); }
